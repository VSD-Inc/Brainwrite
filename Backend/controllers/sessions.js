/** @format */

import { submitIdeasUtil, rotateIdeasUtil } from "../utils/sessionUtils.js";
import Room from "../models/room.js";
import User from "../models/user.js"; // Ensure you import the User model
import ActiveSession from "../models/session.js";

/**
 * Handles the submission of ideas from a user.
 * - Validates if the userId is present in the request.
 * - Extracts room code and idea texts from the request body.
 * - Utilizes submitIdeasUtil to process the ideas submission.
 * - Returns a success response with the submission status and current round, or an error message if an error occurs.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
export const submitIdeas = async (req, res) => {
  if (!req.userId) {
    return res.status(400).json({ message: "Missing user info" });
  }

  const { roomCode, ideaTexts } = req.body;

  if (!roomCode || !ideaTexts || !Array.isArray(ideaTexts)) {
    return res.status(400).json({ message: "Invalid request data" });
  }

  try {
    const { allSubmitted, round } = await submitIdeasUtil(
      req.userId,
      roomCode,
      ideaTexts
    );
    res
      .status(201)
      .json({ message: "Ideas submitted successfully", allSubmitted, round });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Handles the manual rotation of ideas to the next round.
 * - Validates if the userId is present in the request.
 * - Extracts room code from the request body.
 * - Utilizes rotateIdeasUtil to process the rotation.
 * - Returns a success response with the new round number, or an error message if an error occurs.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
export const rotateIdeas = async (req, res) => {
  if (!req.userId) {
    return res.status(400).json({ message: "Missing user info" });
  }

  const { roomCode } = req.body;

  if (!roomCode) {
    return res.status(400).json({ message: "Invalid request data" });
  }

  try {
    const { round } = await rotateIdeasUtil(roomCode);
    res.status(200).json({ message: "Ideas rotated successfully", round });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * Handles retrieving idea chains for the user.
 * - Validates if the userId is present in the request.
 * - Finds the current room for the user.
 * - Retrieves the active session for the room.
 * - Sends the user's idea chains in the response, or an error message if an error occurs.
 * @param {Object} req - Express request object.
 * @param {Object} res - Express response object.
 */
const getSession = async (req, res) => {
  console.log("Get session called");
  if (!req.userId) {
    return res.status(400).json({ message: "Missing user info" });
  }

  try {
    // Find the user to get the current room
    console.log("ID: ", req.userId);
    const user = await User.findById(req.userId);
    if (!user || !user.currentRoom) {
      return res.status(400).json({ message: "User not in any room" });
    }

    const { currentRoom } = user;
    console.log("Room: ", currentRoom);
    // Find the active session for the room
    const session = await ActiveSession.findOne({ roomCode: currentRoom });
    if (!session) {
      return res.status(400).json({ message: "Session not found" });
    }
    console.log("Session found");
    // Find the user's idea chains
    const _id = req.userId.toString();
    if (!session.participants.has(_id)) {
      console.log("Non-participant");
      return res
        .status(400)
        .json({ message: "User not a session participant" });
    }
    console.log("Session.userIdeas: ", session.userIdeas);

    // Use mongoose.Types.ObjectId to convert the string id to ObjectId
    const userIdeas = session.userIdeas.find(
      (ui) => ui.userId.toString() === req.userId.toString()
    );

    console.log("User ideas: ", userIdeas);
    if (!userIdeas) {
      console.log("No ideas found");
      return res.status(200).json({ found: false });
    }

    // Send the idea chains in the response
    console.log("Returning the actual ideaChains");
    res.status(200).json({ found: true, ideaChains: userIdeas.ideaChains });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

export { getSession };
