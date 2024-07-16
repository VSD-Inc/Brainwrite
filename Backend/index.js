/** @format */

import express from "express";
import cors from "cors";
import { connect, disconnect } from "./database/mongoDBServer.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/users.js";
import roomRoutes from "./routes/rooms.js";

dotenv.config();

const app = express();

const corsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // Allow credentials (cookies, authorization headers, etc.)
};

app.use(cors(corsOptions));

app.use(express.json());
const port = process.env.PORT || 4000;

//DELETE LATER - LANDING PAGE EMAIL FORM COLLECTION:

////////////////////////////

const emailSchema = new mongoose.Schema({ email: String });
const Email = mongoose.model("Email", emailSchema);

app.post("/api/postEmail", async (req, res) => {
  console.log("Received POST request to /api/postEmail with body:", req.query);
  const email = req.query.email;

  console.log(req.query.email);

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

////////////////////////////

app.use((error, req, res, next) => {
  const msg =
    error.message !== undefined ? error.message : "Something went wrong.";
  const status = error.status !== undefined ? error.status : 700;
  console.error("Unhandled error:", error);
  res.status(status).send(msg);
});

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

app.use(cookieParser());
app.use("/user", userRoutes);
app.use("/room", roomRoutes);

await start();
