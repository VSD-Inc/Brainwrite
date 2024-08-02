/** @format */

import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, "Your email address is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  fullName: {
    type: String,
    required: [true, "Your full name is required"],
  },
  createdAt: {
    type: Date,
    default: new Date(),
  },
  google: {
    type: Boolean,
    required: true,
  },
  isVerified: { type: Boolean, default: false },
  verificationToken: { type: String },

  googleId: {
    type: String,
    // unique: true,
    sparse: true, // This will ensure `googleId` is unique but allow multiple `null` values.
  },
  currentRoom: {
    type: String,
    // required: true,
  },
});

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
