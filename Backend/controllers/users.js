/** @format */

import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import ActiveSession from "../models/session.js";
import SavedRoom from "../models/savedroom.js";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import multer from "multer";
import multerS3 from "multer-s3";

dotenv.config();

// import nodemailer from "nodemailer";
// import crypto from "crypto";

// export const signup = async (req, res) => {
//   const { email, password, fullName } = req.body;
//   try {
//     const foundUser = await User.findOne({ email });
//     if (foundUser) {
//       return res.status(500).json({ message: "User already exists." });
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const verificationToken = crypto.randomBytes(32).toString("hex");

//     const transporter = nodemailer.createTransport({
//       service: "Gmail",
//       auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//       },
//     });

//     const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: email,
//       subject: "Email Verification",
//       text: `Please verify your email by clicking on the following link: ${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`,
//     };

//     transporter.sendMail(mailOptions, (error, info) => {
//       if (error) {
//         console.log(error);
//         return res
//           .status(500)
//           .json({ message: "Failed to send verification email." });
//       } else {
//         const result = User.create({
//           email,
//           password: hashedPassword,
//           fullName,
//           google: false,
//           currentRoom: "",
//           isVerified: false,
//           verificationToken,
//         });
//         res.status(200).json({
//           result,
//           message:
//             "Signup successful! Please check your email to verify your account.",
//         });
//       }
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Internal server error." });
//   }
// };

// export const verifyEmail = async (req, res) => {
//   const { token } = req.query;
//   try {
//     const user = await User.findOne({ verificationToken: token });

//     if (!user) {
//       return res.status(400).json({ message: "Invalid or expired token." });
//     }

//     user.isVerified = true;
//     user.verificationToken = null;
//     await user.save();

//     res.status(200).json({ message: "Email verified successfully!" });
//   } catch (error) {
//     res.status(500).json({ message: "Internal server error." });
//   }
// };

export const signin = async (req, res) => {
  //console.log(req.body);
  const { email, password } = req.body;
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
    res.status(200).json({ result: foundUser, token });
  } catch (error) {
    res.status(500).json({ message: "Internal server error." });
  }
};

export const signup = async (req, res) => {
  console.log("Signup called!");
  const { email, password, fullName } = req.body;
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
    res.status(200).json({ result, token });
  } catch (error) {
    console.log(error);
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
      googleId: profile.id, // Add Google ID to the user profile
      google: true,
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
    const savedRooms = userInfo?.savedRooms;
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
  const { profilePhoto, companyName, fullName, password } = req.body;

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
    if (password) user.password = await bcrypt.hash(password, 12);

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
