/** @format */
import Room from "../models/room.js";
//import { v4 as uuidv4 } from "uuid";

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
  const userId = req.userId;

  //Will need to change this, and instead fetch the UUID.
  try {
    const userInfo = User.findOne({ userId });
    const email = userInfo.email;
    const fullName = userInfo.fullName;
  } catch (error) {
    res.status(500).json({ message: error });
  }
  try {
    let roomCode;
    let roomExists = true;

    //Try codes till you find one that is unique (Id bet my $10 it will be the first try!)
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
      //id: uuidv4(),
    });

    await newRoom.save();

    res.status(201).json(newRoom);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};
