/** @format */

import express from "express";
import { signin, signup } from "../controllers/users.js";

const router = express();

router.post("/signin", signin);
router.post("/signup", signup);

export default router;
