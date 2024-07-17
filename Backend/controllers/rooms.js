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
  console.log("Miraculously made it here!");
  if (!req.userId) {
    return res.json({ message: "User unauthenticated" });
  }
  console.log("User authenticated");
  const _id = req.userId;
  const roomId = req.params.id;
  console.log(_id);

  try {
    const userInfo = await User.findOne({ _id });
    console.log("User info:");
    console.log(userInfo);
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
      //id: roomId, // Use the provided ID
    });

    await newRoom.save();

    res.status(201).json(newRoom);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
