/** @format */

import express from "express";
import {
  getSession,
  getUserChains,
  getVoterIdeas,
  getLeaderboard,
  getSavedRoom,
} from "../controllers/sessions.js";
import auth from "../middleware/auth.js";

const router = express();

router.get("/:id/getSession", auth, getSession);
router.get("/:roomCode/getUserChains", getUserChains);
router.get("/:id/getVoterIdeas", auth, getVoterIdeas);
router.get("/:id/getLeaderboard", auth, getLeaderboard);
router.get("/:id/:roomId/getSavedRoom", auth, getSavedRoom);

//router.get("/verify-email", verifyEmail);

export default router;
