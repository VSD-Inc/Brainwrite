/** @format */

import express from "express";
import { getSession } from "../controllers/sessions.js";
import auth from "../middleware/auth.js";

const router = express();

router.get("/:id/getSession", auth, getSession);
//router.get("/verify-email", verifyEmail);

export default router;
