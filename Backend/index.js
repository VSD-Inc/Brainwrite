/** @format */

import express from "express";
import cors from "cors";
import { connect, disconnect } from "./database/mongoDBServer.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/users.js";
import roomRoutes from "./routes/rooms.js";
import fs from "fs";
import https from "https";
import http from "https";

import { Server } from "socket.io";

dotenv.config();

const app = express();
const deployment = process.env.TOKEN_KEY;
try {
  const deployment = process.env.TOKEN_KEY.trim();
} catch (error) {
  const deployment = process.env.TOKEN_KEY;
}

// if (deployment == "TRUE") {
console.log("HTTPS");
const options = {
  key: fs.readFileSync("/etc/ssl/certs/privkey.pem"),
  cert: fs.readFileSync("/etc/ssl/certs/fullchain.pem"),
};

console.log(options);

const server = https.createServer(options, app);
// const server = http.createServer(app);

console.log(options);
//}

// const server =
//   deployment == "TRUE"
//     ? https.createServer(options, app)
//     : http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

const corsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true, // Allow credentials (cookies, authorization headers, etc.)
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use("/user", userRoutes);
app.use("/room", roomRoutes);

const port = process.env.PORT || 4000;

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

await connect();
server.listen(port, () => console.log(`App is running on port ${port}`));

// DELETE LATER - LANDING PAGE EMAIL FORM COLLECTION:

////////////////////////////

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
