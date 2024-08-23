/** @format */

import mongoose from "mongoose";
// const EXPIRATION_TIME = 10; // 24 hours

export const settingSchema = new mongoose.Schema({
  anonymity: {
    type: Boolean,
    // required: true,
  },
  selectedVotingMethod: {
    type: String,
    // required: true,
  },
  numberOfRounds: {
    type: Number,
    // required: true,
  },
  ideasPerRound: {
    type: Number,
    // required: true,
  },
  timePerRound: {
    type: Number,
    // required: true,
  },
});

export const participantSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  fullName: {
    type: String,
    required: true,
  },
  profilePhoto: {
    type: String,
  },
  colorIndex: {
    type: Number,
    required: true,
  },
  timeJoined: {
    type: Date,
    default: new Date(),
  },
});

const roomSchema = new mongoose.Schema({
  roomCode: {
    type: String,
    required: true,
    unique: true,
  },
  owner: {
    type: participantSchema,
    required: true,
    unique: true,
  },
  settings: {
    type: settingSchema,
  },
  participants: {
    type: Map,
    of: participantSchema,
    default: {},
  },
  createdAt: {
    type: Date,
    default: new Date(),
    expires: 3600, // Expiration time in seconds
  },
  id: {
    type: String,
  },
  rotation: {
    type: [String],
  },
});

const Room = mongoose.model("Room", roomSchema);
export default Room;
