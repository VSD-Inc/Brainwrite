/** @format */

import { submitIdeasUtil, rotateIdeasUtil } from "../utils/sessionUtils.js";
import Room from "../models/room.js";
import User from "../models/user.js"; // Ensure you import the User model
import ActiveSession from "../models/session.js";
import SavedRoom from "../models/savedroom.js";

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
  // console.log("Get session called");
  if (!req.userId) {
    return res.status(400).json({ message: "Missing user info" });
  }

  try {
    // Find the user to get the current room
    // console.log("ID: ", req.userId);
    const user = await User.findById(req.userId);
    if (!user || !user.currentRoom) {
      return res.status(400).json({ message: "User not in any room" });
    }

    const { currentRoom } = user;
    // console.log("Room: ", currentRoom);
    // Find the active session for the room
    const session = await ActiveSession.findOne({ roomCode: currentRoom });
    if (!session) {
      return res.status(400).json({ message: "Session not found" });
    }
    // console.log("Session found");
    // Find the user's idea chains
    const _id = req.userId.toString();
    if (!session.participants.has(_id)) {
      // console.log("Non-participant");
      return res
        .status(400)
        .json({ message: "User not a session participant" });
    }
    // console.log("Session.sentIdeaChains: ", session.sentIdeaChains);

    // Use mongoose.Types.ObjectId to convert the string id to ObjectId
    const sentIdeaChains = session.sentIdeaChains.find(
      (ui) => ui.userId.toString() === req.userId.toString()
    );

    // console.log("User ideas: ", sentIdeaChains);

    // const userSubmitted = session.submittedUsers.includes(userId);
    const roomEssentials = {
      teamQuestion: session.teamQuestion,
      endTime: session.endTime,
      totalRounds: session.totalRounds,
      currentRound: session.currentRound,
      userSubmitted: session.submittedUsers.includes(req.userId.toString()),
      submissionCount: session.submittedUsers.length,
      links: session.links,
    };
    if (!sentIdeaChains) {
      // console.log("No ideas found");
      return res.status(200).json({ found: false, ...roomEssentials });
    }

    // Send the idea chains in the response
    // console.log("Returning the actual ideaChains");
    res.status(200).json({
      found: true,
      ideaChains: sentIdeaChains.ideaChains,
      ...roomEssentials,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const getUserChains = async (req, res) => {
  //return res.status(500).json({ message: "locked" });
  //UNCOMMENT ABOVE LINE TO LOCK ENDPOINT

  //console.log("get UC called. Req: ", req);
  if (!req.params.roomCode) {
    return res.status(400).json({ message: "Missing room code" });
  }
  try {
    // Find the user to get the current room
    //console.log("Room code: ", req.userId);

    // Find the active session for the room
    const session = await ActiveSession.findOne({
      roomCode: req.params.roomCode,
    });
    if (!session) {
      return res.status(400).json({ message: "Session not found" });
    }
    // console.log("Session found");
    // Find the user's idea chains
    // console.log("participants: ", session.participants);
    const participantsArray = Array.from(session.participants.values());
    const sentIdeaChainsList = session.sentIdeaChains || [];

    const userCurrentChains = participantsArray.map((p) => {
      const email = p.email;
      const u_id = p.id;
      const sentIdeaChains = sentIdeaChainsList.find(
        (sc) => sc.userId.toString() === u_id.toString()
      );
      const ideaChains = sentIdeaChains?.ideaChains ?? [];
      const userChainIDs = ideaChains.map((c) => {
        const c_id = c._id.toString();
        return c_id.slice(-2);
      });
      return { email, userChainIDs };
    });

    // Send the idea chains in the response
    // console.log("Returning the actual ideaChains");
    res.status(200).json({
      userCurrentChains,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
const getVoterIdeas = async (req, res) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(400).json({ message: "Missing user info" });
  }

  try {
    // Find the active session for the user
    const user = await User.findById(req.userId);
    if (!user || !user.currentRoom) {
      return res.status(400).json({ message: "User not in any room" });
    }

    const { currentRoom } = user;

    // Find the active session for the room
    const session = await ActiveSession.findOne({ roomCode: currentRoom });
    if (!session) {
      return res.status(400).json({ message: "Session not found" });
    }

    // Retrieve and modify the user's contributions from voterIdeas
    const voterIdeas = session.contributionDetails.map((voterIdea) =>
      voterIdea.map((idea) => ({
        contributionID: idea.contribution._id,
        liked: false,
        text: idea.contribution.ideaText,
        //userInfo:,
      }))
    );
    console.log("VoterIdeas: ", voterIdeas);
    // voterIdeas.map((voterIdea) => {
    //   console.log(
    //     "VoterIdea contributione example: ",
    //     voterIdea[0].contribution
    //   );
    // });

    if (!voterIdeas) {
      return res.status(404).json({ message: "No contributions found" });
    }

    const participants = Array.from(session.participants.values());
    const submissionCount = session.submittedUsers.length;
    const totalParticipants = participants.length;

    return res.status(200).json({
      totalParticipants,
      voterIdeas,
      userSubmitted: session.submittedUsers.includes(userId),
      submissionCount,
    });
  } catch (error) {
    console.error("Error retrieving voter ideas:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// const getVoterIdeas = async (req, res) => {
//   const userId = req.userId;

//   if (!userId) {
//     return res.status(400).json({ message: "Missing user info" });
//   }

//   try {
//     // Find the active session for the user
//     const user = await User.findById(req.userId);
//     if (!user || !user.currentRoom) {
//       return res.status(400).json({ message: "User not in any room" });
//     }

//     const { currentRoom } = user;
//     // console.log("Room: ", currentRoom);
//     // Find the active session for the room
//     const session = await ActiveSession.findOne({ roomCode: currentRoom });
//     if (!session) {
//       return res.status(400).json({ message: "Session not found" });
//     }

//     // Retrieve the user's contributions from voterIdeas
//     const voterIdeas = session.voterIdeas.get(userId.toString());

//     if (!voterIdeas) {
//       return res
//         .status(404)
//         .json({ message: "No contributions found for user" });
//     }
//     const participants = Array.from(session.participants.values());
//     const submissionCount = session.submittedUsers.length;

//     const totalParticipants = participants.length;
//     return res.status(200).json({
//       totalParticipants,
//       voterIdeas,
//       userSubmitted: session.submittedUsers.includes(userId),
//       submissionCount,
//     });
//   } catch (error) {
//     console.error("Error retrieving voter ideas:", error);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

const getLeaderboard = async (req, res) => {
  const userId = req.userId;

  if (!userId) {
    return res.status(400).json({ message: "Missing user info" });
  }

  try {
    // Find the active session for the user
    const user = await User.findById(req.userId);
    if (!user || !user.currentRoom) {
      return res.status(400).json({ message: "User not in any room" });
    }

    const { currentRoom } = user;
    // console.log("Room: ", currentRoom);
    // Find the active session for the room
    const session = await SavedRoom.findOne({ roomCode: currentRoom });
    if (!session) {
      return res.status(400).json({ message: "Session not found" });
    }
    if (!session.status == "leaderboard") {
      return res.status(404).json({ message: "Vote has not ended" });
    }

    const ideaBoard = session.ideaBoard;

    if (!ideaBoard) {
      return res.status(404).json({ message: "Server error" });
    }

    const categories = session.categories;
    if (!categories) {
      return res.status(404).json({ message: "Server error" });
    }
    const sessionName = session.sessionName;

    const data = {
      ideas: ideaBoard,
      categories,
      sessionName,
      links: session.links,
      teamQuestion: session.teamQuestion,
    };
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error retrieving voter ideas:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const getSavedRoom = async (req, res) => {
  console.log("Get saved room endpoint reached");
  const userId = req.userId;

  if (!userId) {
    return res.status(400).json({ message: "Missing user info" });
  }
  const roomId = req.params.roomId;
  if (!roomId) {
    return res.status(400).json({ message: "Missing room ID" });
  }
  console.log("Room ID: ", roomId, " User ID:", userId);

  try {
    // Find the active session for the user
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const roomExists = user.savedRooms.some(
      (savedRoom) => savedRoom.roomId.toString() == roomId
    );
    if (!roomExists) {
      console.log("User does not have access");
      return res
        .status(403)
        .json({ message: "Unauthorized access to the room" });
    }

    // console.log("Room: ", currentRoom);
    // Find the active session for the room
    const savedRoom = await SavedRoom.findOne({ _id: roomId });
    if (!savedRoom) {
      return res.status(400).json({ message: "Room not found" });
    }
    const ideaBoard = savedRoom.ideaBoard;

    if (!ideaBoard) {
      return res.status(404).json({ message: "Server error" });
    }

    const categories = savedRoom.categories;
    if (!categories) {
      return res.status(404).json({ message: "Server error" });
    }
    const sessionName = savedRoom.sessionName;

    const data = { ideas: ideaBoard, categories, sessionName };
    return res.status(200).json(data);
  } catch (error) {
    console.error("Error retrieving voter ideas:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export {
  getSession,
  getUserChains,
  getVoterIdeas,
  getLeaderboard,
  getSavedRoom,
};
