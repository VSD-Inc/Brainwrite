/** @format */

import express from "express";
import {
  signin,
  signup,
  googleAuth,
  getAllSavedRooms,
  updateProfile,
  uploadProfilePhoto,
  sendVerificationEmail,
  verifyCode,
  checkVerification,
} from "../controllers/users.js";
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
 * /user/signin:
 *   post:
 *     summary: Sign in a user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Successful sign in
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   $ref: '#/components/schemas/User'
 *                 token:
 *                   type: string
 *       404:
 *         description: User not found
 *       500:
 *         description: Invalid credentials or internal server error
 */
router.post("/signin", signin);

/**
 * @swagger
 * /user/signup:
 *   post:
 *     summary: Sign up a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *               - fullName
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               fullName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Successful sign up
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   $ref: '#/components/schemas/User'
 *                 token:
 *                   type: string
 *       500:
 *         description: User already exists or internal server error
 */
router.post("/signup", signup);

/**
 * @swagger
 * /user/google-auth:
 *   post:
 *     summary: Authenticate user with Google
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tokenInput
 *               - profile
 *             properties:
 *               tokenInput:
 *                 type: string
 *               profile:
 *                 type: object
 *     responses:
 *       200:
 *         description: Successful authentication
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 result:
 *                   $ref: '#/components/schemas/User'
 *                 token:
 *                   type: string
 *       400:
 *         description: Bad request or non-Google account exists with this email
 *       500:
 *         description: Internal server error
 */
router.post("/google-auth", googleAuth);

/**
 * @swagger
 * /user/{id}:
 *   get:
 *     summary: Check if user is authenticated
 *     tags: [Users]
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
 *         description: User is authenticated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 userId:
 *                   type: string
 */
router.get("/:id/", auth, (req, res) => {
  console.log("Middleware called");
  res
    .status(200)
    .json({ message: "User is authenticated", userId: req.userId });
});

/**
 * @swagger
 * /user/{id}/getAllSavedRooms:
 *   get:
 *     summary: Get all saved rooms for a user
 *     tags: [Users]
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
 *         description: List of saved rooms
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   sessionName:
 *                     type: string
 *                   date:
 *                     type: string
 *                   id:
 *                     type: string
 *       500:
 *         description: Internal server error
 */
router.get("/:id/getAllSavedRooms", auth, getAllSavedRooms);

/**
 * @swagger
 * /user/{id}/updateProfile:
 *   patch:
 *     summary: Update user profile
 *     tags: [Users]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               profileImage:
 *                 type: string
 *                 format: binary
 *               companyName:
 *                 type: string
 *               fullName:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 result:
 *                   $ref: '#/models/user.js'
 *       400:
 *         description: Missing user info
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal server error
 */
router.patch("/:id/updateProfile", auth, uploadProfilePhoto, updateProfile);

/**
 * @swagger
 * /user/{id}/send-verification-email:
 *   get:
 *     summary: Send verification email to user
 *     tags: [Users]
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
 *         description: Verification email sent
 *       404:
 *         description: User not found
 *       500:
 *         description: Failed to send email
 */
router.get("/:id/send-verification-email", auth, sendVerificationEmail);

/**
 * @swagger
 * /user/{id}/verify-code:
 *   post:
 *     summary: Verify user's email with code
 *     tags: [Users]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Email successfully verified
 *       400:
 *         description: Invalid code or token, or user already verified
 *       404:
 *         description: User not found
 */
router.post("/:id/verify-code", auth, verifyCode);

/**
 * @swagger
 * /user/{id}/checkVerification:
 *   get:
 *     summary: Check if user's email is verified
 *     tags: [Users]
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
 *         description: Verification status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 verified:
 *                   type: boolean
 *       404:
 *         description: User not found
 */
router.get("/:id/checkVerification", auth, checkVerification);

export default router;
