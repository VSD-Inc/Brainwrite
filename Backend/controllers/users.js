/** @format */

import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import ActiveSession from "../models/session.js";
import SavedRoom from "../models/savedroom.js";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import aws from "aws-sdk";

import { Upload } from "@aws-sdk/lib-storage";
import multer from "multer";
import multerS3 from "multer-s3";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";

dotenv.config();
// Use AWS SDK v2
// Maybe change this to another IAM or dont use IAM access keys??
aws.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION,
});

export const sendVerificationEmail = async (req, res) => {
  console.log("Sending email");

  const _id = req.userId;
  console.log("User ID: ", _id);
  let foundUser = await User.findOne({ _id });
  console.log("User: ", foundUser);

  if (!foundUser) {
    return res.status(404).json({ message: "User not found" });
  }

  const email = foundUser.email;

  if (foundUser.isVerified) {
    return res.status(400).json({ message: "User is already verified" });
  }

  const verificationCode = Math.floor(100000 + Math.random() * 900000); //six digits
  const verificationToken = crypto.randomBytes(32).toString("hex");

  foundUser.verificationCode = verificationCode;
  foundUser.verificationToken = verificationToken;
  foundUser.verificationExpires = Date.now() + 30 * 60 * 1000; // Set expiration for 30 minutes

  await foundUser.save();

  const verificationLink = `${process.env.CLIENT_URL}/signup/verify?token=${verificationToken}`;

  const transporter = nodemailer.createTransport({
    SES: new aws.SES({ apiVersion: "2010-12-01" }), // Use AWS SES with the correct API version
  });

  const mailOptions = {
    from: `"Brainwrite Team" <no-reply@brainwrite.io>`, // Set the sender name and email
    to: email,
    subject: `${verificationCode} is your Verification Code`,
    html: `
<html>
<head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400&display=swap'); /* Import Poppins font */
    body {
      font-family: 'Poppins', 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif; /* Use Poppins, with solid fallbacks */
      background-color: #F6F4F3;
      margin: 0;
      padding: 20px;
    }
    .container {
      max-width: 520px;
      margin: 0 auto;
      background-color: #FFFFFF;
      border: 0.6px solid #ABA5A1;
      padding-bottom: 12px;
      border-radius: 8px;
    }
    .header {
      padding: 0 20px;
    }
    h1 {
      font-size: 2rem;
      font-weight: 400;
      margin-top: 10px;
      text-align: left;
    }
    .divider {
      width: 100%;
      height: 1px;
      background-color: #ABA5A1;
      margin-top: 10px;
    }
    .highlight {
      width: 168px;
      height: 1px;
      background-color: #E0752D;
      margin-left: 20px;
      margin-top: -1px;
    }
    .content {
      padding: 0 20px;
      color: #000000;
    }
    .text {
      margin-top: 16px;
      font-size: 1rem;
      text-align: left;
      max-width: 380px;
      color: #000000;
    }
    .code-box {
      margin-top: 32px;
      text-align: center;
      font-size: 1.5rem;
      padding: 8px;
      border: 1px solid #ABA5A1;
      border-radius: 8px;
    }
    .action-text {
      margin-top: 24px;
      font-size: 1rem;
      text-align: left;
      color: #000000;
    }
    .highlight-text {
      color: #E0752D;
      font-weight: 600;
    }
    .button-container {
      margin-top: 16px;
      text-align: left;
    }
    .button {
      display: inline-block;
      background-color: #E0752D;
      color: #FFFFFF;
      border-radius: 8px;
      font-size: 1rem;
      padding: 16px;
      text-decoration: none;
      text-align: center;
    }
    .logo-container {
      text-align: center;
      margin-bottom: 16px;
    }
    .logo {
      max-width: 150px;
    }
  </style>
</head>
<body>
  <div class="logo-container">
    <img src="https://brainwrite-assets.s3.amazonaws.com/BW-Logo-plus-text.svg" alt="Brainwrite Logo" class="logo"/>
  </div>
  <div class="container">
    <div class="header">
      <h1>Almost Ready!</h1>
    </div>
    <div class="divider"></div>
    <div class="highlight"></div>
    <div class="content">
      <p class="text">
        To verify your email, please go back to the browser window where you began setting up your Brainwrite.io account and input this code:
      </p>
      <div class="code-box">${verificationCode}</div>
      <div class="action-text">
        <span class="highlight-text">Or</span> press the button below to activate your account faster:
      </div>
      <div class="button-container">
        <a href="${verificationLink}" class="button">Confirm your email</a>
      </div>
    </div>
  </div>
</body>
</html>
`,
  };
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Error sending email:", error);
      return res.status(500).json({ message: "Failed to send email." });
    }
    res.status(200).json({ message: "Verification email sent!" });
  });
};

export const verifyCode = async (req, res) => {
  const { code, token } = req.body;
  const _id = req.userId;
  // console.log("Req.userId", _id);
  // console.log();
  let foundUser = await User.findOne({ _id });
  if (!foundUser) {
    return res.status(404).json({ message: "User not found" });
  }

  if (foundUser.isVerified) {
    return res.status(400).json({ message: "User is already verified" });
  }

  if (foundUser.verificationExpires < Date.now()) {
    return res.status(400).json({ message: "Verification code expired" });
  }

  if (code && parseInt(code) === foundUser.verificationCode) {
    foundUser.isVerified = true;
    foundUser.verificationCode = undefined;
    foundUser.verificationToken = undefined;
    foundUser.verificationExpires = undefined;
    await foundUser.save();
    return res.status(200).json({ message: "Email successfully verified" });
  }

  if (token && token === foundUser.verificationToken) {
    foundUser.isVerified = true;
    foundUser.verificationCode = undefined;
    foundUser.verificationToken = undefined;
    foundUser.verificationExpires = undefined;
    await foundUser.save();
    console.log("Verified user: ", foundUser.email);
    return res.status(200).json({ message: "Email successfully verified" });
  }
  console.log("Bad code or token: ", foundUser.email);

  return res.status(400).json({ message: "Invalid code or token" });
};

export const checkVerification = async (req, res) => {
  console.log("Checking verification");
  try {
    const _id = req.userId;
    // console.log("Req.userId", _id);
    // console.log();
    let foundUser = await User.findOne({ _id });

    if (!foundUser) {
      console.log("verification Success");

      return res
        .status(404)
        .json({ message: "User not found", verified: false });
    }
    if (foundUser.isVerified) {
      console.log("verification Success");
      return res.status(200).json({ verified: true });
    } else {
      console.log("verification fail");
      return res.status(200).json({ verified: false });
    }
  } catch (error) {
    console.log(error);
    return res.status(404).json({ message: error, verified: false });
  }
};

export const signin = async (req, res) => {
  //console.log(req.body);
  const { email, password } = req.body;
  if (!process.env.TOKEN_KEY) {
    console.error("Missing TOKEN_KEY env var");
    return res
      .status(500)
      .json({ message: "Server misconfigured: TOKEN_KEY missing" });
  }
  try {
    //console.log("here 1");
    const foundUser = await User.findOne({ email });
    if (!foundUser) {
      return res.status(404).json({ message: "User doesn't exist." });
    }
    //console.log("here 2");
    //console.log(password);
    const hashedPassword = await bcrypt.hash(password, 12);
    //console.log(hashedPassword);

    //console.log(foundUser.password);

    //console.log();
    const isPasswordCorrect = await bcrypt.compare(
      password,
      foundUser.password
    );
    //console.log("here 3");
    if (foundUser.google) {
      return res.status(500).json({
        message: "Please sign in with google.",
      });
    }
    if (!isPasswordCorrect) {
      //console.log("Password wrong!!!!");

      return res.status(500).json({ message: "Invalid credentials." });
    }
    //console.log("here 4");

    const token = jwt.sign(
      { email: foundUser.email, id: foundUser._id },
      process.env.TOKEN_KEY,
      {
        expiresIn: "30d", //Probably should change this later...
      }
    );
    console.log("foundUser: ", foundUser);
    let verificationSent = false;
    if (!foundUser.isVerified) {
      // Create a new request object with the user's ID
      const verificationReq = {
        userId: foundUser._id.toString(),
      };

      try {
        // Call sendVerificationEmail with the new request object
        const res = await sendVerificationEmail(verificationReq, {
          status: () => ({ json: () => {} }), // Mock response object
        });
        verificationSent = true;
      } catch (verificationError) {
        console.error("Error sending verification email:", verificationError);
        // We'll continue with the sign-in process even if sending the email fails
      }
    }

    res.status(200).json({
      result: foundUser,
      token,
      verificationSent,
      message: verificationSent
        ? "Verification email sent. Please check your inbox."
        : undefined,
      isVerified: foundUser.isVerified,
    });
  } catch (error) {
    console.error("Signin error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const signup = async (req, res) => {
  console.log("Signup called!");
  const { email, password, fullName } = req.body;
  if (!process.env.TOKEN_KEY) {
    console.error("Missing TOKEN_KEY env var");
    return res
      .status(500)
      .json({ message: "Server misconfigured: TOKEN_KEY missing" });
  }
  console.log(req.body);
  try {
    const foundUser = await User.findOne({ email });
    if (foundUser) {
      return res.status(500).json({ message: "User already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const result = await User.create({
      email: email,
      password: hashedPassword,
      fullName: fullName,
      google: false,
      currentRoom: "",
    });
    const token = jwt.sign(
      { email: result.email, id: result._id },
      process.env.TOKEN_KEY,
      {
        expiresIn: "1h", //Probably should change this later...
      }
    );
    let verificationSent = false;
    // Create a new request object with the user's ID
    const verificationReq = {
      userId: result._id.toString(),
    };
    try {
      // Call sendVerificationEmail with the new request object
      const res = await sendVerificationEmail(verificationReq, {
        status: () => ({ json: () => {} }), // Mock response object
      });
      verificationSent = true;
    } catch (verificationError) {
      console.error("Error sending verification email:", verificationError);
      // We'll continue with the sign-in process even if sending the email fails
    }
    res.status(200).json({
      result,
      token,
      verificationSent,
      message: verificationSent
        ? "Verification email sent. Please check your inbox."
        : undefined,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Internal server error." });
  }
};

export const googleAuth = async (req, res) => {
  const { tokenInput, profile } = req.body;
  //console.log("TOKEN KEY: ", process.env.TOKEN_KEY);
  //console.log("TOKEN INPUT: ", tokenInput);
  //console.log("PROFILE: ", profile);

  if (!tokenInput || !profile) {
    return res
      .status(400)
      .json({ message: "Token input and profile are required" });
  }

  try {
    const foundUser = await User.findOne({
      googleId: profile.id,
    });

    const foundNonGoogleUser = await User.findOne({
      email: profile.email,
      google: false,
    });

    if (foundUser) {
      return res.status(200).json({ result: foundUser, token: tokenInput });
    }

    if (foundNonGoogleUser) {
      return res.status(400).json({
        message: "A non-Google account exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(tokenInput, 12);
    const result = await User.create({
      email: profile.email,
      password: hashedPassword,
      fullName: profile.name,
      profilePhoto: profile.picture,
      googleId: profile.id, // Add Google ID to the user profile
      google: true,
      isVerified: true,
      currentRoom: "",
    });

    // Return the Google token directly
    return res.status(200).json({ result, token: tokenInput });
  } catch (error) {
    //console.log(`ERROR: ${error.message}`);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllSavedRooms = async (req, res) => {
  if (!req.userId) {
    return res.json({ message: "Missing user info" });
  }
  const _id = req.userId;

  try {
    const userInfo = await User.findOne({ _id });
    if (!userInfo) {
      return res.status(404).json({ message: "User not found" });
    }
    const savedRooms = userInfo.savedRooms || [];
    const roomData = await Promise.all(
      savedRooms.map(async (room) => {
        const sessionName = await getRoomName(room.roomId);
        return { sessionName, date: room.date, id: room.roomId.toString() };
      })
    );
    res.status(201).json(roomData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error });
  }
};

const getRoomName = async (id) => {
  const savedRoom = await SavedRoom.findOne({ _id: id });
  return savedRoom.sessionName;
};
const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const upload = multer({
  storage: multerS3({
    s3: s3Client,
    bucket: process.env.AWS_S3_BUCKET_NAME,
    metadata: function (req, file, cb) {
      cb(null, { fieldName: file.fieldname });
    },
    key: function (req, file, cb) {
      cb(null, `profilePhotos/${Date.now().toString()}_${file.originalname}`);
    },
  }),
});

export const updateProfile = async (req, res) => {
  console.log("Updating profile");
  if (!req.userId) {
    return res.status(400).json({ message: "Missing user info" });
  }
  const { profilePhoto, companyName, fullName } = req.body;

  try {
    const user = await User.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    let profilePhotoUrl;
    if (req.file) {
      profilePhotoUrl = req.file.location;
      user.profilePhoto = profilePhotoUrl;
    }

    if (companyName) user.companyName = companyName;
    if (fullName) user.fullName = fullName;
    // if (password) user.password = await bcrypt.hash(password, 12);

    const updatedUser = await user.save();

    res.status(200).json({
      message: "Profile updated successfully",
      result: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const uploadProfilePhoto = upload.single("profileImage");
