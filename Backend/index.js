/** @format */

import express from "express";
import cors from "cors";
import { connect, disconnect } from "./Database/mongoDBServer.js";
import mongoose from "mongoose";

const app = express();
app.use(cors());
const port = process.env.PORT || 4000;

// Define the Email schema and model
const emailSchema = new mongoose.Schema({ email: String });
const Email = mongoose.model("Email", emailSchema);

app.get("/", (request, response) => {
  response.send({ worked: true });
});

/**
 * Checks if all query fields are present.
 * @param {Array} queryList - List of query fields to be validated.
 * @returns {boolean} - Returns true if all query fields are present, false otherwise.
 */
function isValidQuery(queryList) {
  return queryList.every((field) => field !== undefined);
}

// Endpoint to get the first email
app.get("/api/getFirstEmail", async (req, res) => {
  try {
    const firstEmail = await Email.findOne().exec();
    if (firstEmail) {
      res.send(firstEmail.email);
    } else {
      res.status(404).send("No emails found");
    }
  } catch (error) {
    console.error("Error fetching the first email:", error);
    res.status(500).send("Internal Server Error");
  }
});
app.post("/api/postEmail", async (req, res) => {
  const { email } = req.body;

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return res.status(400).send("Invalid email format");
  }

  try {
    const newEmail = new Email({ email });
    await newEmail.save();
    res.status(201).send("Email saved successfully");
  } catch (error) {
    console.error("Error saving email:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Handles errors thrown to Express
app.use((error, req, res, next) => {
  const msg =
    error.message !== undefined ? error.message : "Something went wrong.";
  const status = error.status !== undefined ? error.status : 700;
  console.error(error);
  res.status(status).send(msg);
});

// Launch server
let server;

export async function start() {
  console.log("Starting...");
  if (server) return;
  await connect();
  server = app.listen(port, () =>
    console.log(`App is running on port ${port}`)
  );
}

export async function stop() {
  server.close();
  await disconnect();
}

await start();
