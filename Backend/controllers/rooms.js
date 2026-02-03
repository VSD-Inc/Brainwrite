/** @format */

import Room from "../models/room.js";
import User from "../models/user.js"; // Ensure you import the User model
import ActiveSession from "../models/session.js";
import { io } from "../sockets/sessions.js"; // Adjust the import path as needed
import { startTimer } from "../utils/sessionUtils.js";

const generateRoomCode = () => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export const openRoom = async (req, res) => {
  if (!req.userId) {
    return res.json({ message: "Missing user info" });
  }
  const _id = req.userId;

  try {
    const userInfo = await User.findOne({ _id });
    if (!userInfo) {
      return res.status(404).json({ message: "User not found" });
    }
    const email = userInfo.email;
    const fullName = userInfo.fullName;
    const profilePhoto = userInfo.profilePhoto;

    let roomCode;
    let roomExists = true;

    while (roomExists) {
      roomCode = generateRoomCode();
      const existingRoom = await Room.findOne({ roomCode });
      if (!existingRoom) {
        roomExists = false;
      }
    }

    const newRoom = new Room({
      roomCode,
      owner: {
        id: req.userId,
        email,
        fullName,
        profilePhoto,
        colorIndex: 0,
        timeJoined: new Date(),
      },
      participants: {
        [req.userId]: {
          id: req.userId,
          email,
          fullName,
          profilePhoto,
          colorIndex: 0,
          timeJoined: new Date(),
        },
      },
      settings: {},
      createdAt: new Date(),
    });
    userInfo.currentRoom = roomCode;
    await userInfo.save();

    await newRoom.save();

    res.status(201).json(newRoom);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
};

export const startRoom = async (req, res) => {
  console.log("Opening room");
  if (!req.userId) {
    return res.json({ message: "Missing user info" });
  }
  const _id = req.userId;

  try {
    const roomCode = req.body.roomCode;
    const room = await Room.findOne({ roomCode });

    if (room.owner.id == _id) {
      const participantIDs = Array.from(room.participants.keys());
      const shuffledParticipantIDs = shuffleArray(participantIDs);

      room.settings = req.body.settings;
      room.rotation = shuffledParticipantIDs;
      await room.save();

      const userInfo = await User.findOne({ _id });
      userInfo.currentRoom = roomCode;
      await userInfo.save();
      const currentTime = Date.now();

      const endTime = currentTime + req.body.settings.timePerRound * 60 * 1000;
      const userInfoMap = new Map(
        await Promise.all(
          participantIDs.map(async (userId) => {
            const user = await User.findById(userId);

            return [
              userId,
              {
                fullName: user.fullName,
                profilePhoto: user.profilePhoto,
                email: user.email,
                hidden: false,
              },
            ];
          })
        )
      );

      const newSession = new ActiveSession({
        roomCode,
        ideas: [],
        rotation: shuffledParticipantIDs,
        settings: room.settings,
        createdAt: new Date(),
        participants: room.participants,
        endTime,
        totalRounds: participantIDs.length,
        teamQuestion: req.body.teamQuestion,
        userInfoMap,
      });

      await newSession.save();

      io.to(roomCode).emit("roomStarted");
      const duration = endTime - Date.now();

      startTimer(roomCode, duration);
      const roomToBeDeleted = await Room.findOne({ roomCode });
      await roomToBeDeleted.deleteOne();
      res.status(201).json(newSession);
    } else {
      res
        .status(500)
        .json({ message: "User does not have permission to open this room" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
};
export const joinRoom = async (req, res) => {
  if (!req.userId) {
    return res.json({ message: "Missing user info" });
  }

  const _id = req.userId;
  const rawRoomCode = req.body?.roomCode;
  if (!rawRoomCode || typeof rawRoomCode !== "string") {
    return res.status(400).json({ message: "Room code is required" });
  }
  const roomCode = rawRoomCode.toLowerCase().replace(/\s+/g, "");
  console.log("Joining room:", roomCode);

  try {
    const userInfo = await User.findOne({ _id });
    if (!userInfo) {
      return res.status(404).json({ message: "User not found" });
    }

    const room = await Room.findOne({ roomCode });
    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    const colorIndex = room.participants.size;

    if (!room.participants.has(_id)) {
      room.participants.set(_id, {
        id: _id,
        email: userInfo.email,
        fullName: userInfo.fullName,
        profilePhoto: userInfo.profilePhoto,
        colorIndex, // Assign the calculated colorIndex
        timeJoined: new Date(),
      });
      await room.save();
    }

    userInfo.currentRoom = roomCode;
    await userInfo.save();
    const data = { roomCode: room.roomCode };
    res
      .status(200)
      .json({ message: "User joined the room successfully", data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export const getParticipants = async (req, res) => {
  console.log("Getting participants");
  const userId = req.userId.toString();
  const roomCode = req.params.roomCode;

  try {
    const room = await Room.findOne({ roomCode }).populate(
      "participants",
      "email"
    );

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }
    const participantsArray = Array.from(room.participants.values());

    const isParticipant = participantsArray.some(
      (participant) => participant.id === userId
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const participantData = participantsArray.map((user) => {
      return {
        email: user.email,
        fullName: user.fullName,
        profilePhoto: user.profilePhoto,
        colorIndex: user.colorIndex,
      };
    });
    res.status(200).json(participantData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};
