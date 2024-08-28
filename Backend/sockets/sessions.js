/** @format */

// socket.js
import { Server } from "socket.io";
import {
  submitIdeasUtil,
  rotateIdeasUtil,
  handleRoundEnd,
  addToExistingChainsUtil,
} from "../utils/sessionUtils.js";
import { submitVote } from "../utils/setupVoteUtils.js";

import ActiveSession from "../models/session.js";
import SavedRoom from "../models/savedroom.js";

let io; // Declare io at the top
let userSocketMap = {}; // Map to store user IDs and socket IDs
let roomUserMap = {}; // Map to track users in each room

/**
 * Sets up the Socket.io server and handles various socket events.
 * - Initializes the Socket.io server with CORS settings.
 * - Handles user connections and disconnections.
 * - Manages events for joining rooms, submitting ideas, starting timers, and rotating ideas.
 * @param {Object} server - The HTTP server instance.
 */
const setupSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: [
        "http://localhost:3000",
        "https://www.brainwrite.io",
        "https://brainwrite.io",
      ],
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("userDetails", ({ userId }) => {
      userSocketMap[userId] = socket.id;
    });

    let timers = {}; // Store timers for each room

    /**
     * Event handler for joining a room.
     * - Joins the specified room and emits a userJoined event to the room.
     * @param {Object} param0 - Object containing user email and room code.
     */
    socket.on("joinRoom", ({ email, roomCode }) => {
      // Leave all previously joined rooms
      const rooms = Array.from(socket.rooms);
      //console.log("Previous rooms", rooms);

      rooms.forEach((room) => {
        if (room !== socket.id) {
          socket.leave(room);
          removeFromRoomUserMap(room, socket.id);
        }
      });

      // Join the new room
      socket.join(roomCode);
      addToRoomUserMap(roomCode, socket.id);
      io.to(roomCode).emit("userJoined", { email });
    });

    /**
     * Event handler for submitting ideas.
     * - Submits ideas for the current user in the specified room.
     * - Emits ideaSubmitted or ideasRotated event based on whether all users have submitted their ideas.
     * @param {Object} param0 - Object containing room code and idea texts.
     */
    // socket.on(
    //   "returnSubmissions",
    //   async ({ userId, roomCode, ideaSubmissions }) => {
    //     //console.log("Return submissions received");
    //     //console.log("Response:", userId, roomCode, ideaSubmissions);
    //     // Uncomment the below code if needed for handling return submissions
    //     // try {
    //     //   const areAllChainsNew = ideaSubmissions.every(
    //     //     (submission) => !submission.chainId
    //     //   );
    //     //   if (areAllChainsNew) {
    //     //     const ideaTexts = ideaSubmissions.map(
    //     //       (submission) => submission.ideaText
    //     //     );
    //     //     const { allSubmitted, round } = await submitIdeasUtil(
    //     //       userId,
    //     //       roomCode,
    //     //       ideaTexts
    //     //     );
    //     //     if (allSubmitted) {
    //     //       // const { round: newRound } = await rotateIdeasUtil(roomCode);
    //     //       // The rotation happens and the users will be notified through the ideasRotated event
    //     //     }
    //     //   } else {
    //     //     const { allSubmitted, round } = await addToExistingChainsUtil(
    //     //       userId,
    //     //       roomCode,
    //     //       ideaSubmissions
    //     //     );
    //     //     if (allSubmitted) {
    //     //       // const { round: newRound } = await rotateIdeasUtil(roomCode);
    //     //       // The rotation happens and the users will be notified through the ideasRotated event
    //     //     }
    //     //   }
    //     // } catch (error) {
    //     //   console.error("Error submitting ideas:", error);
    //     // }
    //   }
    // );

    socket.on(
      "submitIdeas",
      async ({ userId, roomCode, ideaSubmissions, newLinks }) => {
        try {
          const areAllChainsNew = ideaSubmissions.every(
            (submission) => !submission.chainId
          );

          if (areAllChainsNew) {
            console.log("All Chains New!");
            const ideaTexts = ideaSubmissions.map(
              (submission) => submission.ideaText
            );
            const { allSubmitted, round } = await submitIdeasUtil(
              userId,
              roomCode,
              ideaTexts
            );
            if (allSubmitted) {
              const { round: newRound } = await rotateIdeasUtil(roomCode);
              // The rotation happens and the users will be notified through the ideasRotated event
            }
          } else {
            // Combine newLinks into ideaSubmissions
            console.log("Session.js ideaSubmissions: ", ideaSubmissions);
            console.log("Session.js newLinks: ", newLinks);

            const combinedSubmissions = ideaSubmissions.map(
              (submission, index) => ({
                ...submission,
                linkId: newLinks[index],
              })
            );

            const { allSubmitted, round } = await addToExistingChainsUtil(
              userId,
              roomCode,
              combinedSubmissions // Use the combined submissions here
            );
            if (allSubmitted) {
              const { round: newRound } = await rotateIdeasUtil(roomCode);
              // The rotation happens and the users will be notified through the ideasRotated event
            }
          }
        } catch (error) {
          console.error("Error submitting ideas:", error);
        }
      }
    );
    // socket.on("sessionOver", ({ roomCode }) => {
    //   // Remove all listeners for this room
    //   socket.leave(roomCode);
    //   removeFromRoomUserMap(roomCode, socket.id);

    //   // Optionally, you can emit an event to the client to update their UI
    //   socket.emit("sessionOverAcknowledged");
    // });

    socket.on(
      "submitVotes",
      async ({ roomCode, userId, contributionIds, votes }) => {
        console.log("Submit votes socket called");
        submitVote(roomCode, userId, contributionIds, votes);
      }
    );

    socket.on("ideaDragging", async (data) => {
      console.log("ideaDragging");
      // Broadcast the drag position to all connected clients except the one who initiated it
      socket.broadcast.emit("ideaDragging", data);
    });

    socket.on("updateState", (data) => {
      console.log("Received updated state:", data);
      updateLeaderboardUtil(
        data?.roomCode,
        data?.ideas,
        data?.categories,
        data?.sessionName
      );
      // Broadcast the updated state to all other connected clients
      socket.broadcast.emit("updateState", {
        ...data,
        socketRoomCode: data?.roomCode,
      });
    });

    socket.on("disconnect", () => {
      console.log("User disconnected");
      for (let userId in userSocketMap) {
        if (userSocketMap[userId] === socket.id) {
          delete userSocketMap[userId];
          break;
        }
      }

      // Remove from roomUserMap
      for (let room in roomUserMap) {
        removeFromRoomUserMap(room, socket.id);
      }
    });
  });
};

/**
 * Adds a user to a room in the roomUserMap.
 * @param {string} room - The room code.
 * @param {string} socketId - The socket ID of the user.
 */
const addToRoomUserMap = (room, socketId) => {
  if (!roomUserMap[room]) {
    roomUserMap[room] = new Set();
  }
  roomUserMap[room].add(socketId);
};

/**
 * Removes a user from a room in the roomUserMap.
 * Deletes the room from the map if it becomes empty.
 * @param {string} room - The room code.
 * @param {string} socketId - The socket ID of the user.
 */
const removeFromRoomUserMap = (room, socketId) => {
  if (roomUserMap[room]) {
    roomUserMap[room].delete(socketId);
    if (roomUserMap[room].size === 0) {
      delete roomUserMap[room];
    }
  }
};

const updateLeaderboardUtil = async (
  roomCode,
  ideas,
  categories,
  sessionName
) => {
  if (roomCode) {
    const updateObj = {};
    if (ideas) updateObj.ideaBoard = ideas;
    if (categories) updateObj.categories = categories;
    if (sessionName) updateObj.sessionName = sessionName;

    await SavedRoom.findOneAndUpdate(
      { roomCode },
      { $set: updateObj },
      { new: true, upsert: true }
    );
  }
};

export { setupSocket, io, userSocketMap };

export default setupSocket;
