/** @format */

import express from "express";
import {
  signin,
  signup,
  googleAuth,
  getAllSavedRooms,
  updateProfile,
  uploadProfilePhoto,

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
router.get("/:id/getAllSavedRooms", auth, getAllSavedRooms);
router.patch("/:id/updateProfile", auth, uploadProfilePhoto, updateProfile);

export default router;
