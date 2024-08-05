/** @format */

import express from "express";
import { getUserIdeaChains } from "../controllers/sessions.js";
import auth from "../middleware/auth.js";

const router = express();

router.get("/:id/getSession", auth, getUserIdeaChains);
//router.get("/verify-email", verifyEmail);

export default router;
