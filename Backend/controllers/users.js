/** @format */

import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
dotenv.config();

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
    res.status(500).json({ message: error });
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
    res.status(500).json({ message: error });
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
