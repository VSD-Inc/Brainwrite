/** @format */

import express from "express";
import {
  signin,
  signup,
  googleAuth,
  //verifyEmail,
} from "../controllers/users.js";
import auth from "../middleware/auth.js";

const router = express();

router.post("/signin", signin);
router.post("/signup", signup);
router.post("/google-auth", googleAuth);
// routes/authCheck.js
router.get("/:id/", auth, (req, res) => {
  console.log("Middleware called");
  res
    .status(200)
    .json({ message: "User is authenticated", userId: req.userId });
});
//router.get("/verify-email", verifyEmail);

export default router;
