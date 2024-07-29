/** @format */

// socket.js
import { Server } from "socket.io";
import {
  submitIdeasUtil,
  rotateIdeasUtil,
  autoSubmitIdeas,
  addToExistingChainsUtil,
} from "../utils/sessionUtils.js";
import ActiveSession from "../models/session.js";

let io; // Declare io at the top
let userSocketMap = {}; // Map to store user IDs and socket IDs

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
      origin: ["http://localhost:3000", "https://www.brainwrite.io"],
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("a user connected");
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
      console.log("JOIN ROOM SOCKET CALL");
      socket.join(roomCode);
      io.to(roomCode).emit("userJoined", { email });
    });

    /**
     * Event handler for submitting ideas.
     * - Submits ideas for the current user in the specified room.
     * - Emits ideaSubmitted or ideasRotated event based on whether all users have submitted their ideas.
     * @param {Object} param0 - Object containing room code and idea texts.
     */
    // socket.js

    socket.on("submitIdeas", async ({ userId, roomCode, ideaSubmissions }) => {
      try {
        const areAllChainsNew = ideaSubmissions.every(
          (submission) => !submission.chainId
        );

        if (areAllChainsNew) {
          console.log("Making new chains");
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
          console.log("Adding to existing chains");

          const { allSubmitted, round } = await addToExistingChainsUtil(
            userId,
            roomCode,
            ideaSubmissions
          );
          if (allSubmitted) {
            const { round: newRound } = await rotateIdeasUtil(roomCode);
            // The rotation happens and the users will be notified through the ideasRotated event
          }
        }
      } catch (error) {
        console.error("Error submitting ideas:", error);
      }
    });

    /**
     * Event handler for starting a timer.
     * - Starts a timer for auto-submitting ideas after the specified duration.
     * - Clears any existing timer for the room before starting a new one.
     * @param {Object} param0 - Object containing room code and duration of the timer.
     */
    socket.on("startTimer", ({ roomCode, duration }) => {
      if (timers[roomCode]) {
        clearTimeout(timers[roomCode]);
      }

      timers[roomCode] = setTimeout(async () => {
        try {
          const session = await ActiveSession.findOne({ roomCode });

          // Force submit ideas for users who haven't submitted yet
          for (let userId of session.rotation) {
            if (!session.submittedUsers.includes(userId)) {
              io.to(roomCode).emit("forceSubmit", { userId });
              // Wait for client to submit their ideas
              await new Promise((resolve) => {
                setTimeout(resolve, 1000); // Adjust the delay as needed
              });
            }
          }

          const { round } = await autoSubmitIdeas(roomCode);
          io.to(roomCode).emit("ideasRotated", {
            round,
            ideas: session.ideas[round],
          });
        } catch (error) {
          console.error("Error auto-submitting ideas:", error);
        }
      }, duration);
    });

    /**
     * Event handler for user disconnection.
     * - Logs a message when a user disconnects and removes their socket ID from the userSocketMap.
     */
    socket.on("disconnect", () => {
      console.log("user disconnected");
      for (let userId in userSocketMap) {
        if (userSocketMap[userId] === socket.id) {
          delete userSocketMap[userId];
          break;
        }
      }
    });
  });
};

export { setupSocket, io, userSocketMap }; // Export io and userSocketMap

export default setupSocket;
