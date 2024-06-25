/** @format */

import express from "express";
import cors from "cors";
import { connect, disconnect } from "./Database/mongoDBServer.js";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 4000;

// Define the Email schema and model
const emailSchema = new mongoose.Schema({ email: String });
const Email = mongoose.model("Email", emailSchema);

app.get("/", (request, response) => {
  response.send({ worked: true });
});

// Endpoint to get the first email
app.get("/api/getFirstEmail", async (req, res) => {
  console.log("Received GET request to /api/getFirstEmail");
  try {
    const firstEmail = await Email.findOne().exec();
    if (firstEmail) {
      console.log("First email found:", firstEmail.email);
      res.send(firstEmail.email);
    } else {
      console.log("No emails found");
      res.status(404).send("No emails found");
    }
  } catch (error) {
    console.error("Error fetching the first email:", error);
    res.status(500).send("Internal Server Error");
  }
});

// Endpoint to post an email
app.post("/api/postEmail", async (req, res) => {
  console.log("Received POST request to /api/postEmail with body:", req.body);
  const { email } = req.body;

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    console.error("Invalid email format:", email);
    return res.status(400).send("Invalid email format");
  }

  try {
    const newEmail = new Email({ email });
    await newEmail.save();
    console.log("Email saved successfully:", email);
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
  console.error("Unhandled error:", error);
  res.status(status).send(msg);
});

// Launch server
let server;

export async function start() {
  console.log("Starting server...");
  if (server) return;
  await connect();
  server = app.listen(port, () =>
    console.log(`App is running on port ${port}`)
  );
}

export async function stop() {
  console.log("Stopping server...");
  if (server) {
    server.close();
    await disconnect();
    server = null;
  }
}

await start();
