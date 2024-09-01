/** @format */
import mongoose from "mongoose";

const contributionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  ideaText: { type: String, default: "" },
  contributedAt: { type: Date, default: Date.now },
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

const savedRoomSchema = new mongoose.Schema({
  roomCode: { type: String, required: true },
  contributionDetails: [contributionDetailSchema],
  ideaBoard: { type: Array, of: boardIdeaSchema, default: [] },
  categories: { type: Array, of: categorySchema, default: [] },
  teamQuestion: { type: String, default: "" },
  sessionName: { type: String, default: "Untitled" },
  links: {
    type: Map,
    of: [mongoose.Schema.Types.ObjectId], // Map of arrays, each containing contributionSchema IDs
    default: new Map(),
  },
  createdAt: {
    type: Date,
    default: new Date(),
  },
});
const SavedRoom = mongoose.model("SavedRoom", savedRoomSchema);

export default SavedRoom;
