/** @format */

import ActiveSession from "../models/session.js";
import User from "../models/user.js";

import { io, userSocketMap } from "../sockets/sessions.js"; // Import io and userSocketMap
import { setupVote } from "./setupVoteUtils.js";
import mongoose from "mongoose";

let timers = {}; // Store timers for each room
const roundsMultiplier = 1;
const submitCooldown = 5000;
/**
 * Submits ideas for a given user in a specific room/session.
 * @param {String} userId - ID of the user submitting ideas.
 * @param {String} roomCode - Code of the room/session.
 * @param {Array} ideaTexts - Array of idea texts submitted by the user.
 * @returns {Object} - Object containing whether all users have submitted and the current round number.
 * @throws {Error} - Throws an error if the session is not found or any other error occurs.
 */
export const submitIdeasUtil = async (
  userId,
  roomCode,
  ideaTexts,
  auto = false
) => {
  // console.log("submit called");
  // console.log("User id: ", userId);
  // console.log("roomCode", roomCode);
  // console.log("ideaTexts:", ideaTexts);

  try {
    let session = await ActiveSession.findOne({ roomCode });

    if (!session) {
      throw new Error("Session not found");
    }

    // Check if 5 seconds have passed since the last submission
    const currentTime = Date.now();
    const lastSubmissionTime =
      session.lastSubmissionTimestamps.get(userId) || 0;
    if (currentTime - lastSubmissionTime < submitCooldown) {
      throw new Error("Submission cooldown in effect. Please wait.");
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
    const ideaChainsUpdate = ideaTexts.map((ideaText, index) => {
      if (ideaText != "") {
        const newContribution = {
          _id: new mongoose.Types.ObjectId(), // Create a new ObjectId for the contribution
          userId,
          ideaText,
          contributedAt: new Date(),
        };

        // Update the links map with the new contribution ID
        session.links.set(newContribution._id, []);

        return {
          contributions: [newContribution],
          createdAt: userIdeas.ideaChains[index]?.createdAt || new Date(),
        };
      }
      return {
        contributions: [],
        createdAt: userIdeas.ideaChains[index]?.createdAt || new Date(),
      };
    });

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

    session.lastSubmissionTimestamps.set(userId, currentTime);
    await session.save();

    const submissionCount = session.submittedUsers.length;
    io.to(roomCode).emit("userSubmitted", {
      submissionCount,
      socketRoomCode: roomCode,
    });

    // Check if all participants have submitted their ideas
    const allSubmitted = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );

    if (allSubmitted && auto) {
      const res = await rotateIdeasUtil(session.roomCode);
      if (res?.done) {
        return { allSubmitted: true, round: -1 };
      }
    }

    // Update the session document in the database
    session = await ActiveSession.findOneAndUpdate(
      { roomCode },
      {
        $set: {
          userIdeas: session.userIdeas,
          submittedUsers: session.submittedUsers,
          links: session.links, // Ensure the links map is also saved
        },
      },
      { new: true, useFindAndModify: false }
    );
    await session.save();

    return { allSubmitted, round: session.currentRound };
  } catch (error) {
    throw error;
  }
};

const processIdeaText = (ideaText) => {
  // Check if ideaText is undefined or not an array, or has less than 3 elements
  if (!Array.isArray(ideaText) || ideaText.length < 3) {
    ideaText = ideaText || [];
    while (ideaText.length < 3) {
      ideaText.push("404: No Submission");
    }
  }

  // Replace empty, undefined, or null elements with "404: No Submission"
  for (let i = 0; i < ideaText.length; i++) {
    if (!ideaText[i]) {
      ideaText[i] = "404: No Submission";
    }
  }

  return ideaText;
};

export const addToExistingChainsUtil = async (
  userId,
  roomCode,
  ideaSubmissions,
  auto = false
) => {
  // console.log("add to existing chains called");
  // console.log("User id: ", userId);
  // console.log("roomCode", roomCode);
  // console.log("ideaSubmissions:", ideaSubmissions);

  try {
    let session = await ActiveSession.findOne({ roomCode });

    if (!session) {
      throw new Error("Session not found");
    }

    // Check if 5 seconds have passed since the last submission
    const currentTime = Date.now();
    const lastSubmissionTime =
      session.lastSubmissionTimestamps.get(userId) || 0;
    if (currentTime - lastSubmissionTime < submitCooldown) {
      throw new Error("Submission cooldown in effect. Please wait.");
    }
    if (session.submittedUsers.includes(userId)) {
      throw new Error("User has already submitted ideas for this round");
    }

    let userIdeas = session.userIdeas;
    let validChainIdFound = false;

    // Update each idea chain with the new contributions
    for (const { ideaText, chainId, linkId } of ideaSubmissions) {
      let chainUpdated = false;

      // Loop through all user ideas
      for (const userIdea of userIdeas) {
        const chainIndex = userIdea.ideaChains.findIndex((chain) => {
          // console.log("chain: ", chain);
          // console.log("chain id: ", chain._id);
          // console.log("chain id toString: ", chain._id.toString());
          return chain._id.toString() === chainId;
        });
        //(chain) => chain._id.toString() === chainId;

        if (chainIndex !== -1 && ideaText != "") {
          // Create the new contribution
          const newContribution = {
            _id: new mongoose.Types.ObjectId(), // Create a new ObjectId for the contribution
            userId,
            ideaText,
            contributedAt: new Date(),
            isParent: linkId === "" || !linkId,
          };

          // Add the new contribution to the chain
          userIdea.ideaChains[chainIndex].contributions.push(newContribution);

          // Update links based on linkId
          if (linkId === "") {
            // Create a new key in session.links with the new contribution's _id
            session.links.set(newContribution._id.toString(), []);
          } else {
            // Add the new contribution's _id to the existing list in session.links
            const existingLinks = session.links.get(linkId) || [];
            existingLinks.push(newContribution._id);
            session.links.set(linkId, existingLinks);
          }

          chainUpdated = true;
          validChainIdFound = true;
          break; // Exit the inner loop once we've found and updated the chain
        }
      }

      // if (!chainUpdated) {
      //   throw new Error("Invalid chainId provided");
      // }
    }

    // if (!validChainIdFound) {
    //   throw new Error("No valid chainId found in user ideas");
    // }

    // Push the userId to submittedUsers
    session.submittedUsers.push(userId);
    session.lastSubmissionTimestamps.set(userId, currentTime);
    session = await ActiveSession.findOneAndUpdate(
      { roomCode },
      {
        $set: {
          userIdeas: session.userIdeas,
          submittedUsers: session.submittedUsers,
          links: session.links, // Update the links in the database
        },
      },
      { new: true, useFindAndModify: false }
    );
    await session.save();

    const submissionCount = session.submittedUsers.length;
    // console.log("Sending users submission count: ", submissionCount);
    io.to(roomCode).emit("userSubmitted", {
      submissionCount,
      socketRoomCode: roomCode,
    });

    // Check if all participants have submitted their ideas
    const allSubmitted = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );

    // Add logging
    // console.log(`All participants submitted: ${allSubmitted}`);
    // console.log(`Session round before rotation: ${session.currentRound}`);

    if (allSubmitted && auto) {
      // console.log("All submitted, rotating ideas.");
      const res = await rotateIdeasUtil(session.roomCode);
      if (res?.done) {
        return { allSubmitted: true, round: -1 };
      }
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
    // await session.save();

    // console.log("Session after save:", JSON.stringify(session, null, 2));

    return { allSubmitted, round: session.currentRound };
  } catch (error) {
    throw error;
  }
};

export const handleRoundEnd = async (roomCode) => {
  try {
    console.log(`handleRoundEnd called for room ${roomCode}`);
    let session = await ActiveSession.findOne({ roomCode });
    if (!session) {
      throw new Error("Session not found");
    }

    console.log(
      `Initial state: Round ${session.currentRound}, Submitted users: ${session.submittedUsers.length}/${session.rotation.length}`
    );

    await new Promise((resolve) => setTimeout(resolve, 5000)); // 5 seconds wait

    // Fetch the updated session after waiting
    session = await ActiveSession.findOne({ roomCode });
    console.log(
      `After wait: Round ${session.currentRound}, Submitted users: ${session.submittedUsers.length}/${session.rotation.length}`
    );

    const everyoneSubmitted = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );
    console.log(`Everyone submitted: ${everyoneSubmitted}`);

    if (!everyoneSubmitted) {
      for (const participantId of session.rotation) {
        if (!session.submittedUsers.includes(participantId)) {
          console.log(`Auto-submitting for user ${participantId}`);
          const userSentChains = session.sentIdeaChains.find(
            (chain) => chain.userId.toString() === participantId
          );

          if (userSentChains && userSentChains.ideaChains.length > 0) {
            const ideaSubmissions = userSentChains.ideaChains.map((chain) => ({
              chainId: chain._id.toString(),
              ideaText: "",
            }));
            console.log(`Adding to existing chains for user ${participantId}`);
            await addToExistingChainsUtil(
              participantId,
              roomCode,
              ideaSubmissions,
              false
            );
          } else {
            console.log(`Submitting new ideas for user ${participantId}`);
            await submitIdeasUtil(participantId, roomCode, ["", "", ""], false);
          }

          // Refetch session after each auto-submission
          session = await ActiveSession.findOne({ roomCode });
          console.log(
            `After auto-submit for ${participantId}: Round ${session.currentRound}, Submitted users: ${session.submittedUsers.length}/${session.rotation.length}`
          );
        }
      }
    }

    // Check again if everyone has submitted after auto-submissions
    const allSubmittedAfterAuto = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );
    console.log(
      `All submitted after auto-submissions: ${allSubmittedAfterAuto}`
    );

    if (allSubmittedAfterAuto) {
      console.log("Calling rotateIdeasUtil");
      const res = await rotateIdeasUtil(roomCode);
      if (res?.done) {
        return { round: -1 };
      }
      newRound = res.round;
      console.log(`Rotation complete. New round: ${newRound}`);

      // Reset submitted users for the next round
      session = await ActiveSession.findOneAndUpdate(
        { roomCode },
        { $set: { submittedUsers: [] } },
        { new: true }
      );
      console.log(
        `After reset: Round ${session.currentRound}, Submitted users: ${session.submittedUsers.length}/${session.rotation.length}`
      );
    } else {
      console.log(
        "Not all users submitted after auto-submission. Skipping rotation."
      );
    }

    return { round: session.currentRound };
  } catch (error) {
    console.error("Error handling round end:", error);
    throw error;
  }
};

export const startTimer = (roomCode, duration) => {
  if (timers[roomCode]) {
    clearTimeout(timers[roomCode]);
  }
  console.log(
    "Starting timer with duration: ",
    duration / (60 * 1000),
    "minutes"
  );
  timers[roomCode] = setTimeout(async () => {
    try {
      const session = await ActiveSession.findOne({ roomCode });
      if (!session) {
        throw new Error("Session not found");
      }

      const currentTime = Date.now();
      console.log("Timer has ended!");
      // console.log(currentTime);
      // console.log(session.endTime);
      // console.log(session.endTime - currentTime);
      const tolerance = 5000; // 5 seconds tolerance window
      if (Math.abs(currentTime - session.endTime) <= tolerance) {
        await handleRoundEnd(roomCode);
      }
    } catch (error) {
      console.error("Error handling round end:", error);
    }
  }, duration);
};

/**
 * Rotates to the next round in a specific room/session, resetting the list of submitted users.
 * @param {Object} session - The session object to rotate.
 * @returns {void}
 * @throws {Error} - Throws an error if any issues occur during rotation.
 */
const rotateIdeas = async (session) => {
  if (!session) {
    throw new Error("Session not found");
  }

  // Check if 10 seconds have passed since the last rotation
  const currentTime = Date.now();
  if (
    session.lastRotationTimestamp &&
    currentTime - session.lastRotationTimestamp < 10000
  ) {
    console.log("Rotation cooldown in effect. Please wait.");
    return { round: session.currentRound, rotated: false };
  }

  console.log("Rotating!");
  // console.log("Current round before increment:", session.currentRound);
  session.submittedUsers = []; // reset for the next round
  await session.save();

  // Increment the current round
  session.currentRound += 1;

  // console.log("Current round after increment:", session.currentRound);

  // Create a deep copy of the current idea chains
  const currentIdeaChains = JSON.parse(
    JSON.stringify(
      session.userIdeas.map((ui) => ({
        userId: ui.userId,
        ideaChains: ui.ideaChains.map((chain) => ({
          ...chain,
          contributions: [...chain.contributions],
        })),
      }))
    )
  );

  // Rotate idea chains
  session.userIdeas.forEach((userIdeas, index) => {
    const nextUserIndex = (index + 1) % session.userIdeas.length;
    userIdeas.ideaChains = currentIdeaChains[nextUserIndex].ideaChains;
  });

  const rotatedSentIdeaChains = [...session.sentIdeaChains];
  const lastSentChain = rotatedSentIdeaChains.pop();
  rotatedSentIdeaChains.unshift(lastSentChain);

  session.sentIdeaChains = rotatedSentIdeaChains;
  console.log("Session sentData after (pre-save):", getUserChains(session));

  await session.save();
};

export const rotateIdeasUtil = async (roomCode) => {
  try {
    const session = await ActiveSession.findOne({ roomCode });

    if (!session) {
      throw new Error("Session not found");
    }
    // Check if 10 seconds have passed since the last rotation
    const currentTime = Date.now();
    if (
      session.lastRotationTimestamp &&
      currentTime - session.lastRotationTimestamp < 10000
    ) {
      console.log("Rotation cooldown in effect. Please wait.");
      return { round: session.currentRound, rotated: false };
    }
    console.log("almost rotating!");

    console.log("Calling rotateIdeas function");
    await console.log("Session sentData before:", getUserChains(session));

    await rotateIdeas(session);

    if (session.currentRound > session.totalRounds * roundsMultiplier) {
      //TODO:
      //Session is done. We need to stop listening for submissions, and stop timer.
      //The rest will be handled in setupVote.

      console.log("Session over");

      if (timers[roomCode]) {
        clearTimeout(timers[roomCode]);
        delete timers[roomCode];
      }
      // io.to(roomCode).emit("sessionOver");

      // Update session status in the database
      session.status = "voting";
      await session.save();

      await setupVote(session);
      return { done: true };
    }
    // Update the lastRotationTimestamp
    session.lastRotationTimestamp = currentTime;
    const endTime = currentTime + session.settings.timePerRound * 60 * 1000;

    // Prepare the data to be sent and stored
    const sentData = session.userIdeas.map((userIdeas) => ({
      userId: userIdeas.userId,
      ideaChains: userIdeas.ideaChains.map((chain) => ({
        _id: chain._id,
        contributions: chain.contributions.map((contribution) => {
          // const userInfo = getUserInfo(contribution.userId);
          const participantNumber =
            session.rotation.indexOf(contribution.userId) + 1;
          const alias = "Participant " + participantNumber;
          const userInfo = session.userInfoMap.get(contribution.userId);
          console.log("userInfo: ", userInfo);
          return {
            _id: contribution._id,
            userInfo: session.settings.anonymity ? { hidden: true } : userInfo,
            alias,
            ideaText: contribution.ideaText,
            isParent: ![...session.links.values()].some((linkedIds) =>
              linkedIds.includes(contribution._id)
            ),
          };
        }),
      })),
    }));

    // Emit new idea chains to each user and store the same data in the DB
    session.sentIdeaChains = sentData;
    session.endTime = endTime;
    console.log(
      "Session sentData after (post-save 1):",
      getUserChains(session)
    );

    await session.save();
    console.log(
      "Session sentData after (post-save 2):",
      getUserChains(session)
    );

    // console.log(
    //   "Session after rotation and save:",
    //   JSON.stringify(session, null, 2)
    // );

    // Emit the data
    sentData.forEach((userIdeas) => {
      const userSocketId = userSocketMap[userIdeas.userId];
      if (userSocketId) {
        io.to(userSocketId).emit("ideasRotated", {
          round: session.currentRound,
          ideaChains: userIdeas.ideaChains,
          endTime: session.endTime,
          socketRoomCode: session.roomCode,
          links: session.links,
        });
      }
    });
    const duration = endTime - Date.now();
    //io.to(roomCode).emit("startTimer", { roomCode, duration });
    startTimer(roomCode, duration);

    return { round: session.currentRound };
  } catch (error) {
    console.error("Error in rotateIdeasUtil:", error);
    throw error;
  }
};
//
//
//
//
//
//UTIL OF A UTIL
const getUserChains = (session) => {
  //return res.status(500).json({ message: "locked" });
  //UNCOMMENT ABOVE LINE TO LOCK ENDPOINT

  if (!session) {
    return "Session not found";
  }
  try {
    const participantsArray = Array.from(session.participants.values());
    const userCurrentChains = participantsArray.map((p) => {
      const email = p.email;
      const u_id = p.id;
      const sentIdeaChains = session.sentIdeaChains.find(
        (sc) => sc.userId.toString() === u_id.toString()
      );
      const userChainIDs = sentIdeaChains.ideaChains
        ? sentIdeaChains.ideaChains.map((c) => {
            const c_id = c._id.toString();
            // Return only the last two characters of c_id
            return c_id.slice(-2);
            // const c_u_id = session.
          })
        : "";
      return { email, userChainIDs };
    });

    // Send the idea chains in the response
    return userCurrentChains;
  } catch (error) {
    return "No chains yet";
  }
};
