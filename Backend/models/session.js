/** @format */

import mongoose from "mongoose";
import { settingSchema } from "./room.js";
//A contribution would be one idea (Or, one add-on to an idea).
//A contribution tracks the contribution that was written, and the user who wrote it.
const contributionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  ideaText: { type: String, required: true },
  contributedAt: { type: Date, default: Date.now },
});

//A chain has a list of contributions
const ideaChainSchema = new mongoose.Schema({
  contributions: [contributionSchema],
  createdAt: { type: Date, default: Date.now },
});
//Each user has three idea-chains. These chains are built upon by other uses,
//the userId here represents the user who started the chain.
const userIdeasSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ideaChains: {
    type: [ideaChainSchema],
    default: () => [
      { contributions: [], createdAt: new Date() },
      { contributions: [], createdAt: new Date() },
      { contributions: [], createdAt: new Date() },
    ],
  },
});
const activeSessionSchema = new mongoose.Schema({
  roomCode: { type: String, required: true },
  userIdeas: [userIdeasSchema],
  currentRound: { type: Number, default: 0 },
  rotation: [String],
  settings: {
    type: settingSchema,
  },
  createdAt: { type: Date, default: Date.now },
  submittedUsers: { type: [String], default: [] },
});
const ActiveSession = mongoose.model("ActiveSession", activeSessionSchema);

export default ActiveSession;
