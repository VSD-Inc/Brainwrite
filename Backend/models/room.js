/** @format */

import mongoose from "mongoose";

const settingSchema = new mongoose.Schema({
  anonymous: {
    type: Boolean,
    // required: true,
  },
  votingMethod: {
    type: Number,
    // required: true,
  },
  numRounds: {
    type: Number,
    // required: true,
  },
  numIdeas: {
    type: Number,
    // required: true,
  },
  timer: {
    type: Number,
    // required: true,
  },
});

const participantSchema = new mongoose.Schema({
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
  },
  id: {
    type: String,
  },
});

const Room = mongoose.model("Room", roomSchema);
export default Room;
