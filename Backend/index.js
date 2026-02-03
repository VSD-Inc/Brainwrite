/** @format */

import http from "http";
import fs from "fs";
import { connect, disconnect } from "./database/mongoDBServer.js";
import setupSessionSocket from "./sockets/sessions.js";
import app from "./app.js";

const DOMAIN = "brainwrite.io";
const port = process.env.PORT || 4000;
let server;

try {
  const options = {
    key: fs.readFileSync(`/etc/letsencrypt/live/${DOMAIN}/privkey.pem`),
    cert: fs.readFileSync(`/etc/letsencrypt/live/${DOMAIN}/fullchain.pem`),
  };
  const https = (await import("https")).default;
  server = https.createServer(options, app);
} catch {
  server = http.createServer(app);
}

setupSessionSocket(server);

await connect()
  .then(() => {
    server.listen(port, () => {
      console.log(`Server running on https://${DOMAIN}:${port}`);
    });
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

export async function start() {
  if (server.listening) return;
  await connect().then(() => {
    server.listen(port, () => {
      console.log(`App is running on port ${port}`);
    });
  });
}

export async function stop() {
  if (server?.listening) {
    server.close(() => {
      disconnect();
      console.log("Server stopped.");
    });
  }
}
