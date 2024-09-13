/** @format */

import express from "express";
import {
  getSession,
  getUserChains,
  getVoterIdeas,
  getLeaderboard,
  getSavedRoom,
} from "../controllers/sessions.js";
import auth from "../middleware/auth.js";

const router = express();

/**
 * @swagger
 * components:
 *   schemas:
 *     Setting:
 *       type: object
 *       properties:
 *         anonymity:
 *           type: boolean
 *         selectedVotingMethod:
 *           type: string
 *         numberOfRounds:
 *           type: integer
 *         ideasPerRound:
 *           type: integer
 *         timePerRound:
 *           type: integer
 *
 *     Participant:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         email:
 *           type: string
 *         fullName:
 *           type: string
 *         profilePhoto:
 *           type: string
 *         colorIndex:
 *           type: integer
 *         timeJoined:
 *           type: string
 *           format: date-time
 *
 *     Room:
 *       type: object
 *       properties:
 *         roomCode:
 *           type: string
 *         owner:
 *           $ref: '#/components/schemas/Participant'
 *         settings:
 *           $ref: '#/components/schemas/Setting'
 *         participants:
 *           type: object
 *           additionalProperties:
 *             $ref: '#/components/schemas/Participant'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         id:
 *           type: string
 *         rotation:
 *           type: array
 *           items:
 *             type: string
 *
 *     Contribution:
 *       type: object
 *       properties:
 *         userId:
 *           type: string
 *         ideaText:
 *           type: string
 *         contributedAt:
 *           type: string
 *           format: date-time
 *
 *     ContributionDetail:
 *       type: object
 *       properties:
 *         contribution:
 *           $ref: '#/components/schemas/Contribution'
 *         score:
 *           type: integer
 *
 *     BoardIdea:
 *       type: object
 *       properties:
 *         text:
 *           type: string
 *         score:
 *           type: integer
 *
 *     Category:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         title:
 *           type: string
 *         color:
 *           type: string
 *         ideas:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/BoardIdea'
 *
 *     SavedRoom:
 *       type: object
 *       properties:
 *         roomCode:
 *           type: string
 *         contributionDetails:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/ContributionDetail'
 *         ideaBoard:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/BoardIdea'
 *         categories:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Category'
 *         teamQuestion:
 *           type: string
 *         sessionName:
 *           type: string
 *         links:
 *           type: object
 *           additionalProperties:
 *             type: array
 *             items:
 *               type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *
 *     UserInfo:
 *       type: object
 *       properties:
 *         profilePhoto:
 *           type: string
 *         companyName:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         fullName:
 *           type: string
 *         hidden:
 *           type: boolean
 *
 *     IdeaChain:
 *       type: object
 *       properties:
 *         contributions:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Contribution'
 *         createdAt:
 *           type: string
 *           format: date-time
 *
 *     UserIdeas:
 *       type: object
 *       properties:
 *         userId:
 *           type: string
 *         ideaChains:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/IdeaChain'
 *
 *     SentIdeaChains:
 *       type: object
 *       properties:
 *         userId:
 *           type: string
 *         ideaChains:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/IdeaChain'
 *
 *     ActiveSession:
 *       type: object
 *       properties:
 *         roomCode:
 *           type: string
 *         userIdeas:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/UserIdeas'
 *         sentIdeaChains:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/SentIdeaChains'
 *         currentRound:
 *           type: integer
 *         rotation:
 *           type: array
 *           items:
 *             type: string
 *         settings:
 *           $ref: '#/components/schemas/Setting'
 *         createdAt:
 *           type: string
 *           format: date-time
 *         submittedUsers:
 *           type: array
 *           items:
 *             type: string
 *         participants:
 *           type: object
 *           additionalProperties:
 *             $ref: '#/components/schemas/Participant'
 *         endTime:
 *           type: string
 *           format: date-time
 *         teamQuestion:
 *           type: string
 *         totalRounds:
 *           type: integer
 *         rotationInProgress:
 *           type: boolean
 *         lastRotationTimestamp:
 *           type: string
 *           format: date-time
 *         lastSubmissionTimestamps:
 *           type: object
 *           additionalProperties:
 *             type: integer
 *         status:
 *           type: string
 *           enum:
 *             - active
 *             - leaderboard
 *             - voting
 *         voterIdeas:
 *           type: object
 *           additionalProperties:
 *             type: array
 *             items:
 *               $ref: '#/components/schemas/Contribution'
 *         contributionDetails:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/ContributionDetail'
 *         ideaBoard:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/BoardIdea'
 *         categories:
 *           type: array
 *           items:
 *             $ref: '#/components/schemas/Category'
 *         links:
 *           type: object
 *           additionalProperties:
 *             type: array
 *             items:
 *               type: string
 *         userInfoMap:
 *           type: object
 *           additionalProperties:
 *             $ref: '#/components/schemas/UserInfo'
 *
 *     User:
 *       type: object
 *       properties:
 *         email:
 *           type: string
 *         password:
 *           type: string
 *         fullName:
 *           type: string
 *         createdAt:
 *           type: string
 *           format: date-time
 *         google:
 *           type: boolean
 *         isVerified:
 *           type: boolean
 *         verificationCode:
 *           type: integer
 *         verificationToken:
 *           type: string
 *         googleId:
 *           type: string
 *         currentRoom:
 *           type: string
 *         savedRooms:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               roomId:
 *                 type: string
 *               alias:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *         profilePhoto:
 *           type: string
 *         companyName:
 *           type: string
 */

/**
 * @swagger
 * /session/{id}/getSession:
 *   get:
 *     summary: Get session details
 *     tags: [Sessions]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Session details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ActiveSession'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Session not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id/getSession", auth, getSession);

/**
 * @swagger
 * /session/{roomCode}/getUserChains:
 *   get:
 *     summary: Get user chains for a session
 *     tags: [Sessions]
 *     parameters:
 *       - in: path
 *         name: roomCode
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User chains for the session
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UserIdeas'
 *       404:
 *         description: Session not found
 *       500:
 *         description: Internal server error
 */
router.get("/:roomCode/getUserChains", getUserChains);

/**
 * @swagger
 * /session/{id}/getVoterIdeas:
 *   get:
 *     summary: Get voter ideas for a session
 *     tags: [Sessions]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Voter ideas for the session
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/VoterIdeas'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Session not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id/getVoterIdeas", auth, getVoterIdeas);

/**
 * @swagger
 * /session/{id}/getLeaderboard:
 *   get:
 *     summary: Get leaderboard for a session
 *     tags: [Sessions]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Leaderboard for the session
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Leaderboard'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Session not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id/getLeaderboard", auth, getLeaderboard);

/**
 * @swagger
 * /session/{id}/{roomId}/getSavedRoom:
 *   get:
 *     summary: Get details of a saved room
 *     tags: [Sessions]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: roomId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Saved room details
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SavedRoom'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Saved room not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id/:roomId/getSavedRoom", auth, getSavedRoom);

export default router;
