/** @format */

import Room from "../models/room.js";
import User from "../models/user.js"; // Ensure you import the User model

const generateRoomCode = () => {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

export const startRoom = async (req, res) => {
  if (!req.userId) {
    return res.json({ message: "Missing user info" });
  }
  //console.log("User authenticated");
  const _id = req.userId;
  //console.log(_id);

  try {
    const userInfo = await User.findOne({ _id });
    //console.log("User info:");
    //console.log(userInfo);
    const email = userInfo.email;
    const fullName = userInfo.fullName;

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
        timeJoined: new Date(),
      },
      participants: {
        [req.userId]: {
          id: req.userId,
          email,
          fullName,
          timeJoined: new Date(),
        },
      },
      settings: {},
      createdAt: new Date(),
    });

    await newRoom.save();

    res.status(201).json(newRoom);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
};
export const openRoom = async (req, res) => {
  console.log("Opening room");
  if (!req.userId) {
    return res.json({ message: "Missing user info" });
  }
  const _id = req.userId;
  console.log(req.body);

  try {
    const roomCode = req.body.roomCode;
    const room = await Room.findOne({ roomCode });
    if (room.owner.id == _id) {
      room.settings = req.body.settings;
      await room.save();
      const userInfo = await User.findOne({ _id });
      userInfo.currentRoom = roomCode;
      await userInfo.save();

      res.status(201).json({ message: "Room opened" });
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
  console.log(req.body);
  const roomCode = req.body.roomCode;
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

    if (!room.participants.has(_id)) {
      room.participants.set(_id, {
        id: _id,
        email: userInfo.email,
        fullName: userInfo.fullName,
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
  const userId = req.userId.toString(); // Convert userId to string
  const roomCode = req.params.roomCode;

  try {
    const room = await Room.findOne({ roomCode }).populate(
      "participants",
      "email"
    );

    if (!room) {
      // console.log("Didnt find a room");
      // console.log(roomCode);
      // console.log(req.body);
      return res.status(404).json({ message: "Room not found" });
    }
    const participantsArray = Array.from(room.participants.values());
    // console.log("User ID: ", userId);
    // console.log("Participant IDs: ");
    // participantsArray.forEach((participant) => {
    //   console.log(participant.id);
    // });

    const isParticipant = participantsArray.some(
      (participant) => participant.id === userId
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const participantEmails = participantsArray.map((user) => user.email);
    res.status(200).json(participantEmails);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error });
  }
};
