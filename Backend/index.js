/** @format */

import express from "express";
import cors from "cors";
import { connect, disconnect } from "./database/mongoDBServer.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/users.js";
import roomRoutes from "./routes/rooms.js";
import https from "https";
import http from "http";

import fs from "fs";

import { Server } from "socket.io";

dotenv.config();

const app = express();
const DOMAIN = "brainwrite.io";

// Define your routes here
const port = process.env.PORT || 4000;
let server;

try {
  const options = {
    key: fs.readFileSync(`/etc/letsencrypt/live/${DOMAIN}/privkey.pem`),
    cert: fs.readFileSync(`/etc/letsencrypt/live/${DOMAIN}/fullchain.pem`),
  };

  server = https.createServer(options, app);
} catch (error) {
  server = http.createServer(app);
}

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:3000", "https://www.brainwrite.io"],
    methods: ["GET", "POST"],
  },
});

const corsOptions = {
  origin: ["http://localhost:3000", "https://www.brainwrite.io"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // Allow credentials (cookies, authorization headers, etc.)
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use("/user", userRoutes);
app.use("/room", roomRoutes);

io.on("connection", (socket) => {
  console.log("a user connected");

  socket.on("joinRoom", ({ email, roomCode }) => {
    console.log("JOIN ROOM SOCKET CALL");
    socket.join(roomCode);
    io.to(roomCode).emit("userJoined", { email });
  });

  socket.on("disconnect", () => {
    console.log("user disconnected");
  });
});

app.use((error, req, res, next) => {
  const msg =
    error.message !== undefined ? error.message : "Something went wrong.";
  const status = error.status !== undefined ? error.status : 700;
  console.error("Unhandled error:", error);
  res.status(status).send(msg);
});

await connect()
  .then(() => {
    server.listen(port, () => {
      console.log(`Server running on https://${DOMAIN}:${port}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

// DELETE LATER - LANDING PAGE EMAIL FORM COLLECTION:
const emailSchema = new mongoose.Schema({ email: String });
const Email = mongoose.model("Email", emailSchema);

app.post("/api/postEmail", async (req, res) => {
  console.log("Received POST request to /api/postEmail with body:", req.body);
  const email = req.body.email;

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

export async function start() {
  console.log("Starting server...");
  if (server.listening) return;
  await connect()
    .then(() => {
      server.listen(port, () => {
        console.log(`App is running on port ${port}`);
      });
    })
    .catch((error) => {
      console.error("Error connecting to MongoDB:", error);
    });
}

export async function stop() {
  console.log("Stopping server...");
  if (server.listening) {
    server.close(() => {
      disconnect();
      console.log("Server stopped.");
    });
  }
}
