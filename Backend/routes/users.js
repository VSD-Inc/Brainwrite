/** @format */

import express from "express";
import { signin, signup, googleAuth } from "../controllers/users.js";

const router = express();

router.post("/signin", signin);
router.post("/signup", signup);
router.post("/google-auth", googleAuth);

export default router;
