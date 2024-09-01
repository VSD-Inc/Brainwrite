/** @format */

// /** @format */
// import SavedRoom from "../models/savedroom.js";
// import User from "../models/user.js";

// import ActiveSession from "../models/session.js";

// import { io, userSocketMap } from "../sockets/sessions.js"; // Import io and userSocketMap

// async function getAllContributions(session) {
//   try {
//     if (!session) {
//       throw new Error("Session not found");
//     }

//     let allContributions = [];

//     session.userIdeas.forEach((userIdea) => {
//       userIdea.ideaChains.forEach((ideaChain) => {
//         ideaChain.contributions.forEach((contribution) => {
//           allContributions.push(contribution);
//         });
//       });
//     });

//     return allContributions;
//   } catch (error) {
//     console.error("Error getting contributions:", error);
//     throw error;
//   }
// }

// async function distributeContributions(session) {
//   const contributions = await getAllContributions(session);
//   const participants = Array.from(session.participants.values());
//   const n = participants.length;

//   // Create a map to store the distributions
//   const distributionMap = new Map(participants.map((p) => [p.id, []]));

//   if (n === 1) {
//     console.log("One participant");
//     // If there's only one participant, assign them all their own ideas
//     distributionMap.get(participants[0].id).push(...contributions);
//     for (const [userId, contributions] of distributionMap) {
//       const filteredContributions = contributions.filter(
//         (contribution) => contribution.ideaText !== ""
//       );
//       distributionMap.set(userId, filteredContributions);
//     }

//     console.log("Distribution map: ", distributionMap);

//     return distributionMap;
//   } else if (n === 2) {
//     console.log("Two participants");

//     // If there are two participants, give them each other's ideas
//     const [p1, p2] = participants;
//     contributions.forEach((contribution) => {
//       if (contribution.userId.toString() === p1.id) {
//         distributionMap.get(p2.id).push(contribution);
//       } else {
//         distributionMap.get(p1.id).push(contribution);
//       }
//     });
//     for (const [userId, contributions] of distributionMap) {
//       const filteredContributions = contributions.filter(
//         (contribution) => contribution.ideaText !== ""
//       );
//       distributionMap.set(userId, filteredContributions);
//     }

//     return distributionMap;
//   } else if (n === 3) {
//     console.log("Three participants");

//     // If there are three participants, give each idea to the two participants who didn't create it
//     contributions.forEach((contribution) => {
//       participants.forEach((participant) => {
//         if (participant.id !== contribution.userId.toString()) {
//           distributionMap.get(participant.id).push(contribution);
//         }
//       });
//     });
//     return distributionMap;
//   } else {
//     // For 4 or more participants, use the original distribution logic
//     const shuffledContributions = shuffleArray(contributions);

//     for (let i = 0; i < shuffledContributions.length; i++) {
//       const contribution = shuffledContributions[i];
//       const eligibleParticipants = participants.filter(
//         (p) =>
//           p.id !== contribution.userId.toString() &&
//           distributionMap.get(p.id).length < 6 * n
//       );

//       if (eligibleParticipants.length < 2) {
//         throw new Error("Unable to distribute contributions fairly");
//       }

//       const selectedParticipants = shuffleArray(eligibleParticipants).slice(
//         0,
//         2
//       );

//       selectedParticipants.forEach((p) => {
//         distributionMap.get(p.id).push(contribution);
//       });
//     }
//   }

//   console.log("Distribution map: ", distributionMap);
//   selectedParticipants.forEach((p) => {
//     console.log("Individiaul map value: ", distributionMap.get(p.id));
//     // distributionMap.get(p.id).push(contribution);
//   });

//   // Verify distribution
//   // for (const [participantId, assignedContributions] of distributionMap) {
//   //   const expectedCount = n < 4 ? 3 * n : 6 * n;
//   //   if (assignedContributions.length !== expectedCount) {
//   //     throw new Error(`Uneven distribution for participant ${participantId}`);
//   //   }
//   // }
//   for (const [userId, contributions] of distributionMap) {
//     const filteredContributions = contributions.filter(
//       (contribution) => contribution.ideaText !== ""
//     );
//     distributionMap.set(userId, filteredContributions);
//   }

//   return distributionMap;
// }

// // Helper function to shuffle an array (unchanged)
// function shuffleArray(array) {
//   const shuffled = [...array];
//   for (let i = shuffled.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
//   }
//   return shuffled;
// }

// async function setupVote(session) {
//   try {
//     const distributionMap = await distributeContributions(session);

//     const contributionDetails = new Map();

//     for (const [participantId, assignedContributions] of distributionMap) {
//       const socketId = userSocketMap[participantId]; // Access socketId from userSocketMap
//       if (socketId) {
//         io.to(socketId).emit("assignedContributions", {
//           ideas: assignedContributions,
//           socketRoomCode: session.roomCode,
//         });
//       }

//       // Update the voterIdeas map within the session
//       if (!session.voterIdeas) {
//         session.voterIdeas = new Map();
//       }
//       session.voterIdeas.set(participantId, assignedContributions);

//       // Add contribution details to the contributionDetails map
//       assignedContributions.forEach((contribution) => {
//         if (!contributionDetails.has(contribution.id)) {
//           contributionDetails.set(contribution.id, {
//             contribution,
//             sentToUsers: [],
//             score: 0,
//           });
//         }
//         contributionDetails
//           .get(contribution.id)
//           .sentToUsers.push(participantId);
//       });
//     }

//     // Update the session with the sent idea chains
//     session.sentIdeaChains = Array.from(distributionMap).map(
//       ([userId, contributions]) => ({
//         userId,
//         ideaChains: [{ contributions }],
//       })
//     );

//     // Save the contribution details in the session
//     session.contributionDetails = Array.from(contributionDetails.values());

//     // Save the updated session
//     await session.save();
//   } catch (error) {
//     console.error("Error setting up vote:", error);
//     throw error;
//   }
// }

// const submitVote = async (roomCode, userId, contributionIds, votes) => {
//   try {
//     if (contributionIds.length !== votes.length) {
//       throw new Error("Contributions and votes length mismatch");
//     }

//     const session = await ActiveSession.findOne({ roomCode });
//     if (!session) {
//       throw new Error("Session not found");
//     }

//     if (!session.voterIdeas.has(userId)) {
//       throw new Error("User has no assigned contributions to vote on");
//     }
//     if (session.submittedUsers.includes(userId)) {
//       throw new Error("User has already voted.");
//     }

//     const assignedContributions = session.voterIdeas.get(userId);
//     const assignedContributionIds = assignedContributions.map((contrib) =>
//       contrib._id.toString()
//     );

//     // Ensure all contributionIds are within the assigned contributions
//     for (const contribId of contributionIds) {
//       if (!assignedContributionIds.includes(contribId)) {
//         throw new Error(
//           `User does not have access to contribution ${contribId}`
//         );
//       }
//     }

//     // Ensure the user hasn't already voted
//     if (!session.votedUsers) {
//       session.votedUsers = new Map();
//     }
//     if (session.votedUsers.has(userId)) {
//       throw new Error("User has already submitted votes");
//     }

//     // Update the scores of the contributions
//     contributionIds.forEach((contribId, index) => {
//       const contributionDetail = session.contributionDetails.find(
//         (detail) => detail.contribution._id.toString() === contribId
//       );
//       if (contributionDetail) {
//         contributionDetail.score += votes[index];
//       }
//     });

//     // Mark the user as having voted
//     session.votedUsers.set(userId, true);
//     session.submittedUsers.push(userId);
//     // Save the session
//     const submissionCount = session.submittedUsers.length;

//     await session.save();
//     io.to(roomCode).emit("userSubmittedVotes", {
//       submissionCount,
//       socketRoomCode: roomCode,
//     });
//     const everyoneSubmitted = session.rotation.every((participantId) =>
//       session.submittedUsers.includes(participantId)
//     );
//     if (everyoneSubmitted) {
//       handleVoteEnd(roomCode);
//     }

//     return { success: true, message: "Votes submitted successfully" };
//   } catch (error) {
//     console.error("Error submitting votes:", error);
//     return { success: false, message: error.message };
//   }
// };

// export const handleVoteEnd = async (roomCode) => {
//   //TODO:
//   //Session is done. We need to stop listening for submissions, and stop timer.
//   //The rest will be handled in setupVote.
//   const session = await ActiveSession.findOne({ roomCode });
//   const participants = Array.from(session.participants.values());
//   const participantIds = participants.map((p) => p.id);

//   console.log("Vote over");

//   // io.to(roomCode).emit("sessionOver");

//   // Update session status in the database
//   session.status = "leaderboard";
//   const contributionDetails = session.contributionDetails;

//   const ideaBoard = contributionDetails.map((d) => {
//     return { text: d.contribution.ideaText, score: d.score };
//   });
//   console.log("ideaBoard: ", ideaBoard);

//   const newSavedRoom = new SavedRoom({
//     roomCode,
//     ideaBoard,
//     categories: [
//       { id: "category1", title: "", color: "bg-graybrown150", ideas: [] },
//       { id: "category2", title: "", color: "bg-graybrown150", ideas: [] },
//       { id: "category3", title: "", color: "bg-graybrown150", ideas: [] },
//     ],
//   });
//   await newSavedRoom.save();

//   const newSavedRoomEntry = {
//     roomId: newSavedRoom._id,
//     alias: roomCode, // You can change this to whatever alias you want to use
//     date: new Date(),
//   };

//   for (const participantId of participantIds) {
//     try {
//       // Update the user's savedRooms array
//       const updatedUser = await User.findByIdAndUpdate(
//         participantId,
//         { $addToSet: { savedRooms: newSavedRoomEntry } },
//         { new: true }
//       );
//     } catch (error) {
//       console.error(`Error updating user ${participantId}:`, error);
//     }

//     const socketId = userSocketMap[participantId]; // Access socketId from userSocketMap
//     if (socketId) {
//       io.to(socketId).emit("voteComplete", { socketRoomCode: roomCode });
//     }
//   }

//   return { done: true };
// };

// export { setupVote, submitVote };
