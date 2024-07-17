/** @format */

import express from "express";
import { startRoom } from "../controllers/rooms.js";
import auth from "../middleware/auth.js";

const router = express();

router.post("/:id/startRoom", auth, startRoom);

export default router;
