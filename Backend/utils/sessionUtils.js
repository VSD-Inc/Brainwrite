/** @format */

import ActiveSession from "../models/session.js";
import { io, userSocketMap } from "../sockets/sessions.js"; // Import io and userSocketMap

/**
 * Submits ideas for a given user in a specific room/session.
 * @param {String} userId - ID of the user submitting ideas.
 * @param {String} roomCode - Code of the room/session.
 * @param {Array} ideaTexts - Array of idea texts submitted by the user.
 * @returns {Object} - Object containing whether all users have submitted and the current round number.
 * @throws {Error} - Throws an error if the session is not found or any other error occurs.
 */
export const submitIdeasUtil = async (userId, roomCode, ideaTexts) => {
  console.log("submit called");
  console.log("User id: ", userId);
  console.log("roomCode", roomCode);
  console.log("ideaTexts:", ideaTexts);

  try {
    let session = await ActiveSession.findOne({ roomCode });

    if (!session) {
      throw new Error("Session not found");
    }

    if (session.submittedUsers.includes(userId)) {
      throw new Error("User has already submitted ideas for this round");
    }

    let userIdeas = session.userIdeas.find(
      (ui) => ui.userId.toString() === userId
    );

    if (!userIdeas) {
      userIdeas = {
        userId,
        ideaChains: [
          { contributions: [], createdAt: new Date() },
          { contributions: [], createdAt: new Date() },
          { contributions: [], createdAt: new Date() },
        ],
      };
      session.userIdeas.push(userIdeas);
    }

    // Prepare the contributions array update
    const ideaChainsUpdate = ideaTexts.map((ideaText, index) => ({
      contributions: [{ userId, ideaText, contributedAt: new Date() }],
      createdAt: userIdeas.ideaChains[index]?.createdAt || new Date(),
    }));

    // Find the index of the userIdeas in the session.userIdeas array
    const userIdeasIndex = session.userIdeas.findIndex(
      (ui) => ui.userId.toString() === userId
    );

    if (userIdeasIndex !== -1) {
      session.userIdeas[userIdeasIndex].ideaChains = ideaChainsUpdate;
    } else {
      session.userIdeas.push({
        userId,
        ideaChains: ideaChainsUpdate,
      });
    }

    // Push the userId to submittedUsers
    session.submittedUsers.push(userId);

    // Check if all participants have submitted their ideas
    const allSubmitted = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );

    if (allSubmitted) {
      console.log("All submitted");
      await rotateIdeasUtil(session.roomCode);
    }

    // Update the session document in the database
    session = await ActiveSession.findOneAndUpdate(
      { roomCode },
      {
        $set: {
          userIdeas: session.userIdeas,
          submittedUsers: session.submittedUsers,
        },
      },
      { new: true, useFindAndModify: false }
    );

    console.log("Session after save:", JSON.stringify(session, null, 2));

    return { allSubmitted, round: session.currentRound };
  } catch (error) {
    throw error;
  }
};

export const addToExistingChainsUtil = async (
  userId,
  roomCode,
  ideaSubmissions
) => {
  console.log("add to existing chains called");
  console.log("User id: ", userId);
  console.log("roomCode", roomCode);
  console.log("ideaSubmissions:", ideaSubmissions);

  try {
    let session = await ActiveSession.findOne({ roomCode });

    if (!session) {
      throw new Error("Session not found");
    }

    if (session.submittedUsers.includes(userId)) {
      throw new Error("User has already submitted ideas for this round");
    }

    let userIdeas = session.userIdeas.find(
      (ui) => ui.userId.toString() === userId
    );

    if (!userIdeas) {
      throw new Error("User's idea chains not found");
    }

    // Update each idea chain with the new contributions
    ideaSubmissions.forEach(({ ideaText, chainId }) => {
      const chainIndex = userIdeas.ideaChains.findIndex(
        (chain) => chain._id.toString() === chainId
      );

      if (chainIndex !== -1) {
        userIdeas.ideaChains[chainIndex].contributions.push({
          userId,
          ideaText,
          contributedAt: new Date(),
        });
      } else {
        throw new Error("Invalid chainId provided");
      }
    });

    // Push the userId to submittedUsers
    session.submittedUsers.push(userId);

    // Check if all participants have submitted their ideas
    const allSubmitted = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );

    if (allSubmitted) {
      console.log("All submitted");
      await rotateIdeasUtil(session.roomCode);
    }

    // Update the session document in the database
    session = await ActiveSession.findOneAndUpdate(
      { roomCode },
      {
        $set: {
          userIdeas: session.userIdeas,
          submittedUsers: session.submittedUsers,
        },
      },
      { new: true, useFindAndModify: false }
    );

    console.log("Session after save:", JSON.stringify(session, null, 2));

    return { allSubmitted, round: session.currentRound };
  } catch (error) {
    throw error;
  }
};

/**
 * Forces submission of ideas for users who haven't submitted yet and rotates to the next round.
 * @param {String} roomCode - Code of the room/session.
 * @returns {Object} - Object containing the current round number.
 * @throws {Error} - Throws an error if the session is not found or any other error occurs.
 */
export const autoSubmitIdeas = async (roomCode) => {
  // To be implemented later
};

/**
 * Rotates to the next round in a specific room/session, resetting the list of submitted users.
 * @param {Object} session - The session object to rotate.
 * @returns {void}
 * @throws {Error} - Throws an error if any issues occur during rotation.
 */
const rotateIdeas = async (session) => {
  console.log("Rotating!");
  session.submittedUsers = []; // reset for the next round

  // Create a copy of the current idea chains
  const currentIdeaChains = session.userIdeas.map((ui) => ({
    userId: ui.userId,
    ideaChains: [...ui.ideaChains],
  }));

  // Rotate idea chains
  currentIdeaChains.forEach((userIdeas, index) => {
    const nextUserIndex = (index + 1) % session.userIdeas.length;
    session.userIdeas[nextUserIndex].ideaChains = userIdeas.ideaChains;
  });

  await session.save();
};

export const rotateIdeasUtil = async (roomCode) => {
  console.log("almost rotating!");
  try {
    const session = await ActiveSession.findOne({ roomCode });

    if (!session) {
      throw new Error("Session not found");
    }

    await rotateIdeas(session);

    // Calculate the endTime based on the current time and room settings
    const currentTime = Date.now();
    const endTime = currentTime + session.settings.timePerRound * 60 * 1000;

    // Prepare the data to be sent and stored
    const sentData = session.userIdeas.map((userIdeas) => ({
      userId: userIdeas.userId,
      ideaChains: userIdeas.ideaChains.map((chain) => ({
        _id: chain._id,
        contributions: chain.contributions.map((contribution) => ({
          userId: contribution.userId,
          ideaText: contribution.ideaText,
        })),
      })),
    }));

    // Emit new idea chains to each user and store the same data in the DB
    session.sentIdeaChains = sentData;

    await session.save();

    // Emit the data
    sentData.forEach((userIdeas) => {
      const userSocketId = userSocketMap[userIdeas.userId];
      if (userSocketId) {
        io.to(userSocketId).emit("ideasRotated", {
          round: session.currentRound,
          ideaChains: userIdeas.ideaChains,
          endTime,
        });
      }
    });

    return { round: session.currentRound };
  } catch (error) {
    throw error;
  }
};
