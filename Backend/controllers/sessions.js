/** @format */

import { submitIdeasUtil, rotateIdeasUtil } from "../utils/sessionUtils.js";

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
