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
  verificationCode: { type: Number },
  verificationToken: { type: String },
  verificationExpires: { type: Date },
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
  savedRooms: {
    type: [
      {
        roomId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "SavedRoom",
        },
        alias: String,
        date: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    default: [], // This sets the default value to an empty array
  },
  profilePhoto: { type: String },
  companyName: { type: String },
});

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
