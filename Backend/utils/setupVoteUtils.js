/** @format */
import SavedRoom from "../models/savedroom.js";
import User from "../models/user.js";

import ActiveSession from "../models/session.js";

import { io, userSocketMap } from "../sockets/sessions.js"; // Import io and userSocketMap

async function getAllContributions(session) {
  try {
    if (!session) {
      throw new Error("Session not found");
    }

    let allContributions = [];

    session.userIdeas.forEach((userIdea) => {
      userIdea.ideaChains.forEach((ideaChain) => {
        ideaChain.contributions.forEach((contribution) => {
          allContributions.push(contribution);
        });
      });
    });

    return allContributions;
  } catch (error) {
    console.error("Error getting contributions:", error);
    throw error;
  }
}

async function distributeContributions(session) {
  const contributions = await getAllContributions(session);
  const participants = Array.from(session.participants.values());
  const n = participants.length;

  // Create a map to store the distributions
  const distributionMap = new Map(participants.map((p) => [p.id, []]));

  if (n === 1) {
    console.log("One participant");
    // If there's only one participant, assign them all their own ideas
    distributionMap.get(participants[0].id).push(...contributions);
    for (const [userId, contributions] of distributionMap) {
      const filteredContributions = contributions.filter(
        (contribution) => contribution.ideaText !== ""
      );
      distributionMap.set(userId, filteredContributions);
    }

    console.log("Distribution map: ", distributionMap);

    return distributionMap;
  } else if (n === 2) {
    console.log("Two participants");

    // If there are two participants, give them each other's ideas
    const [p1, p2] = participants;
    contributions.forEach((contribution) => {
      if (contribution.userId.toString() === p1.id) {
        distributionMap.get(p2.id).push(contribution);
      } else {
        distributionMap.get(p1.id).push(contribution);
      }
    });
    for (const [userId, contributions] of distributionMap) {
      const filteredContributions = contributions.filter(
        (contribution) => contribution.ideaText !== ""
      );
      distributionMap.set(userId, filteredContributions);
    }

    return distributionMap;
  } else if (n === 3) {
    console.log("Three participants");

    // If there are three participants, give each idea to the two participants who didn't create it
    contributions.forEach((contribution) => {
      participants.forEach((participant) => {
        if (participant.id !== contribution.userId.toString()) {
          distributionMap.get(participant.id).push(contribution);
        }
      });
    });
    return distributionMap;
  } else {
    // For 4 or more participants, use the original distribution logic
    const shuffledContributions = shuffleArray(contributions);

    for (let i = 0; i < shuffledContributions.length; i++) {
      const contribution = shuffledContributions[i];
      const eligibleParticipants = participants.filter(
        (p) =>
          p.id !== contribution.userId.toString() &&
          distributionMap.get(p.id).length < 6 * n
      );

      if (eligibleParticipants.length < 2) {
        throw new Error("Unable to distribute contributions fairly");
      }

      const selectedParticipants = shuffleArray(eligibleParticipants).slice(
        0,
        2
      );

      selectedParticipants.forEach((p) => {
        distributionMap.get(p.id).push(contribution);
      });
    }
  }

  console.log("Distribution map: ", distributionMap);
  selectedParticipants.forEach((p) => {
    console.log("Individiaul map value: ", distributionMap.get(p.id));
    // distributionMap.get(p.id).push(contribution);
  });

  // Verify distribution
  // for (const [participantId, assignedContributions] of distributionMap) {
  //   const expectedCount = n < 4 ? 3 * n : 6 * n;
  //   if (assignedContributions.length !== expectedCount) {
  //     throw new Error(`Uneven distribution for participant ${participantId}`);
  //   }
  // }
  for (const [userId, contributions] of distributionMap) {
    const filteredContributions = contributions.filter(
      (contribution) => contribution.ideaText !== ""
    );
    distributionMap.set(userId, filteredContributions);
  }

  return distributionMap;
}

// Helper function to shuffle an array (unchanged)
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

async function setupVote(session) {
  try {
    const contributionDetailsArray = [];
    const allContributions = await getAllContributions(session);

    // Iterate through the links map
    for (const [key, value] of session.links.entries()) {
      // Create an array to hold the contributions
      const contributionsArray = [];

      // Find the contribution with the ID of the key
      const keyContribution = allContributions.find(
        (contribution) => contribution._id.toString() === key.toString()
      );

      // Only push keyContribution if it exists
      if (keyContribution) {
        contributionsArray.push({
          contribution: keyContribution,
          score: 0, // or any default value for the parent contribution
        });
      } else {
        console.warn(`Key contribution not found for key: ${key}`);
      }

      // Find the contributions with the IDs in the list of values
      for (const valueId of value) {
        const valueContribution = allContributions.find(
          (contribution) => contribution._id.toString() === valueId.toString()
        );
        if (valueContribution) {
          contributionsArray.push({
            contribution: valueContribution,
            score: 0,
          });
        } else {
          console.warn(`Value contribution not found for valueId: ${valueId}`);
        }
      }

      // Only add contributionsArray if it contains valid entries
      if (contributionsArray.length > 0) {
        contributionDetailsArray.push(contributionsArray);
      }
    }

    // Now, populate the contributionDetails in the session
    session.contributionDetails = contributionDetailsArray;

    // Save the session with the new contribution details
    await session.save();

    // Emit events to participants
    for (const participantId of session.rotation) {
      const socketId = userSocketMap[participantId];
      if (socketId) {
        io.to(socketId).emit("assignedContributions", {
          socketRoomCode: session.roomCode,
        });
      }
    }
  } catch (error) {
    console.error("Error setting up vote:", error);
    throw error;
  }
}

const submitVote = async (roomCode, userId, votes) => {
  try {
    // if (contributionIds.length !== votes.length) {
    //   throw new Error("Contributions and votes length mismatch");
    // }

    const session = await ActiveSession.findOne({ roomCode });
    console.log("votes", votes);
    console.log("ContributionDetails", session.contributionDetails);

    if (!session) {
      throw new Error("Session not found");
    }

    if (!session.rotation.includes(userId)) {
      throw new Error("User has no assigned contributions to vote on");
    }
    if (session.submittedUsers.includes(userId)) {
      throw new Error("User has already voted.");
    }

    // Ensure the user hasn't already voted
    if (!session.votedUsers) {
      session.votedUsers = new Map();
    }
    if (session.votedUsers.has(userId)) {
      throw new Error("User has already submitted votes");
    }
    // Add one to the score of any contribution detail where vote has the corresponding contribution as liked
    // If Marius saw this for-loop, I do truly believe he would
    votes.forEach((voteArray) => {
      voteArray.forEach((vote) => {
        if (vote.liked) {
          session.contributionDetails.forEach((detailArray) => {
            detailArray.forEach((detail) => {
              if (detail.contribution._id.toString() === vote.contributionID) {
                detail.score += 1;
              }
            });
          });
        }
      });
    });

    session.votedUsers.set(userId, true);
    session.submittedUsers.push(userId);
    const submissionCount = session.submittedUsers.length;

    await session.save();
    io.to(roomCode).emit("userSubmittedVotes", {
      submissionCount,
      socketRoomCode: roomCode,
    });
    const everyoneSubmitted = session.rotation.every((participantId) =>
      session.submittedUsers.includes(participantId)
    );
    if (everyoneSubmitted) {
      handleVoteEnd(roomCode);
    }

    return { success: true, message: "Votes submitted successfully" };
  } catch (error) {
    console.error("Error submitting votes:", error);
    return { success: false, message: error.message };
  }
};

export const handleVoteEnd = async (roomCode) => {
  //TODO:
  //Session is done. We need to stop listening for submissions, and stop timer.
  //The rest will be handled in setupVote.
  const session = await ActiveSession.findOne({ roomCode });
  const participants = Array.from(session.participants.values());
  const participantIds = participants.map((p) => p.id);

  console.log("Vote over");

  // io.to(roomCode).emit("sessionOver");

  // Update session status in the database
  session.status = "leaderboard";
  const contributionDetails = session.contributionDetails;

  const ideaBoard = [];
  contributionDetails.map((contributionLink) => {
    contributionLink.map((d) => {
      ideaBoard.push({ text: d.contribution.ideaText, score: d.score });
    });
  });
  console.log("ideaBoard: ", ideaBoard);

  const newSavedRoom = new SavedRoom({
    roomCode,
    ideaBoard,
    links: session.links,
    teamQuestion: session.teamQuestion,
    categories: [
      { id: "category1", title: "", color: "bg-graybrown150", ideas: [] },
      { id: "category2", title: "", color: "bg-graybrown150", ideas: [] },
      { id: "category3", title: "", color: "bg-graybrown150", ideas: [] },
    ],
  });
  await newSavedRoom.save();

  const newSavedRoomEntry = {
    roomId: newSavedRoom._id,
    alias: roomCode, // You can change this to whatever alias you want to use
    date: new Date(),
  };
  const sessionToBeDeleted = await ActiveSession.findOne({ roomCode });
  await sessionToBeDeleted.deleteOne();

  for (const participantId of participantIds) {
    try {
      // Update the user's savedRooms array
      const updatedUser = await User.findByIdAndUpdate(
        participantId,
        { $addToSet: { savedRooms: newSavedRoomEntry } },
        { new: true }
      );
    } catch (error) {
      console.error(`Error updating user ${participantId}:`, error);
    }

    const socketId = userSocketMap[participantId]; // Access socketId from userSocketMap
    if (socketId) {
      io.to(socketId).emit("voteComplete", { socketRoomCode: roomCode });
    }
  }

  return { done: true };
};

export { setupVote, submitVote };
