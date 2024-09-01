/** @format */

import mongoose from "mongoose";
import { settingSchema, participantSchema } from "./room.js";
const userInfoSchema = new mongoose.Schema({
  profilePhoto: { type: String },
  companyName: { type: String },
  email: { type: String },
  password: { type: String },
  fullName: { type: String },
  hidden: { type: Boolean, default: false }, //This tag will save me some time later
});

// A contribution would be one idea (Or, one add-on to an idea).
// A contribution tracks the contribution that was written, and the user who wrote it.
const contributionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  ideaText: { type: String, default: "" },
  contributedAt: { type: Date, default: Date.now },
  isParent: {
    type: Boolean,
    default: true, // Default to true until proven otherwise
  },
  userInfo: { type: userInfoSchema },
  alias: { type: String },
});

// A chain has a list of contributions
const ideaChainSchema = new mongoose.Schema({
  contributions: [contributionSchema],
  createdAt: { type: Date, default: Date.now },
});

// Each user has three idea-chains. These chains are built upon by other users,
// the userId here represents the user who started the chain.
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

// Schema for tracking the sent idea chains
const sentIdeaChainsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ideaChains: {
    type: [ideaChainSchema],
    default: [],
  },
});

const contributionDetailSchema = new mongoose.Schema({
  contribution: {
    type: contributionSchema,
    required: true,
  },
  // sentToUsers: [
  //   {
  //     type: mongoose.Schema.Types.ObjectId,
  //     ref: "User",
  //     required: true,
  //   },
  // ],
  score: {
    type: Number,
    default: 0,
  },
});
const boardIdeaSchema = new mongoose.Schema({
  text: { type: String, default: "" },
  score: { type: String, default: 0 },
});

const categorySchema = new mongoose.Schema({
  id: { type: String, default: "" },
  title: { type: String, default: "" },
  color: { type: String },
  ideas: { type: Array, of: boardIdeaSchema, default: [] },
});

boardIdeaSchema;
const activeSessionSchema = new mongoose.Schema({
  roomCode: { type: String, required: true },
  userIdeas: [userIdeasSchema],
  sentIdeaChains: [sentIdeaChainsSchema], // New field to track sent data
  currentRound: { type: Number, default: 1 },
  rotation: [String],
  settings: {
    type: settingSchema,
  },
  createdAt: {
    type: Date,
    default: new Date(),
    expires: 18000, // Expiration time in seconds
  },
  submittedUsers: { type: [String], default: [] },
  participants: {
    type: Map,
    of: participantSchema,
    default: {},
  },
  endTime: { type: Date, default: Date.now },
  teamQuestion: { type: String, default: "" },
  totalRounds: { type: Number, default: 0 },
  rotationInProgress: {
    type: Boolean,
    default: false,
  },
  lastRotationTimestamp: { type: Date, default: null },
  lastSubmissionTimestamps: {
    type: Map,
    of: Number,
    default: new Map(),
  },
  status: {
    type: String,
    enum: ["active", "leaderboard", "voting"],
    default: "active",
  },
  voterIdeas: {
    type: Map,
    of: [contributionSchema], // Using contributionSchema to define the structure of contributions
    default: {},
  },
  contributionDetails: {
    type: Array,
    of: [contributionDetailSchema],
    default: [],
  },
  ideaBoard: { type: Array, of: boardIdeaSchema, default: [] },
  categories: { type: Array, of: categorySchema, default: [] },
  links: {
    type: Map,
    of: [mongoose.Schema.Types.ObjectId], // Map of arrays, each containing contributionSchema IDs
    default: new Map(),
  },
  userInfoMap: {
    type: Map,
    of: userInfoSchema, // Using contributionSchema to define the structure of contributions
    default: {},
  },
});

const ActiveSession = mongoose.model("ActiveSession", activeSessionSchema);

export default ActiveSession;
