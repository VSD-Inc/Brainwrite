/** @format */

import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
dotenv.config();

export const signin = async (req, res) => {
  const [email, password] = req.body;
  try {
    const foundUser = await User.findOne({ email });
    if (!foundUser) {
      return res.status(404).json({ message: "User doesn't exist." });
    }
    const isPasswordCorrect = await bcrypt.compare(
      password,
      foundUser.password
    );
    if (!isPasswordCorrect) {
      return res.status(500).json({ message: "Invalid credentials." });
    }
    const token = jwt.sign(
      { email: foundUser.email, id: foundUser._id },
      process.env.TOKEN_KEY,
      {
        expiresIn: "1h", //Probably should change this later...
      }
    );
    res.status(200).json({ result: foundUser, token });
  } catch (error) {
    res.status(500).json({ message: error });
  }
};

export const signup = async (req, res) => {
  const [email, password, fullName] = req.body;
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
    res.status(500).json({ message: error });
  }
};
