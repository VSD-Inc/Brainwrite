/** @format */

import express from "express";
import {
  startRoom,
  openRoom,
  joinRoom,
  getParticipants,
} from "../controllers/rooms.js";
import auth from "../middleware/auth.js";

const router = express();

router.post("/:id/startRoom", auth, startRoom);
router.post("/:id/openRoom", auth, openRoom);
router.post("/:id/joinRoom", auth, joinRoom);
router.get("/:id/:roomCode/getParticipants", auth, getParticipants);

export default router;
