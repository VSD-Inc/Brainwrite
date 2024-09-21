/** @format */

// middleware/auth.js

import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import axios from "axios";
import User from "../models/user.js"; // Update the import path as necessary

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      // console.log("No token", req.headers);

      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    // Check if the token has three parts separated by dots
    const isCustomAuth = token.split(".").length === 3;

    let decodedData;

    if (isCustomAuth) {
      // Custom JWT token
      decodedData = jwt.verify(token, process.env.TOKEN_KEY);
      req.userId = decodedData?.id;
      // const user = await User.findById(req.userId);
      // if (!user.verified) {
      //   return res.status(401).json({ message: "Invalid Google access token" });
      // }
    } else {
      if (token.startsWith("ya29.")) {
        // Google OAuth access token
        try {
          const response = await axios.get(
            `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${token}`
          );
          decodedData = response.data;

          // console.log("Decoded Google Access Token Data: ", decodedData);

          // Check if the user exists in your database, if not, create one
          let user = await User.findOne({ googleId: decodedData.id });
          if (!user) {
            user = new User({
              googleId: decodedData.id,
              email: decodedData.email,
              name: decodedData.name,
              given_name: decodedData.given_name,
              family_name: decodedData.family_name,
              picture: decodedData.picture,
              // other fields...
            });
            await user.save();
          }

          req.userId = user._id; // Use MongoDB _id
        } catch (error) {
          // console.log(
          //   "Google access token verification failed: ",
          //   error.response?.data || error.message
          // );
          return res
            .status(401)
            .json({ message: "Invalid Google access token" });
        }
      } else {
        // Google ID token
        try {
          const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID,
          });
          decodedData = ticket.getPayload();

          // console.log("Decoded Google ID Token Data: ", decodedData);

          // Check if the user exists in your database, if not, create one
          let user = await User.findOne({ googleId: decodedData.sub });
          if (!user) {
            user = new User({
              googleId: decodedData.sub,
              email: decodedData.email,
              fullName: decodedData.name,
              given_name: decodedData.given_name,
              family_name: decodedData.family_name,
              profilePhoto: decodedData.picture,
              verified: true,
              // other fields...
            });
            await user.save();
          }

          req.userId = user._id; // Use MongoDB _id
        } catch (error) {
          // console.log("Google ID token verification failed: ", error.message);
          return res.status(401).json({ message: "Invalid Google ID token" });
        }
      }
    }
    // console.log("Succesfully authenticated");
    next();
  } catch (error) {
    // console.log("Authentication error: ", error);
    res.status(401).json({ message: "Authentication failed" });
  }
};

export default auth;
