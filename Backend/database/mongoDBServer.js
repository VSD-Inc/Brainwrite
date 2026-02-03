/** @format */

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // This should load environment variables from .env file

const username = process.env.DB_USERNAME;
const password = process.env.DB_PASSWORD;
const cluster = process.env.DB_CLUSTER;
const dbName = process.env.DB_NAME;

const uri =
  process.env.MONGO_URI ||
  `mongodb+srv://${username}:${password}@${cluster}/${dbName}?retryWrites=true&w=majority`;

async function connect() {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`Connected to MongoDB using database ${dbName}`);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

async function disconnect() {
  try {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error disconnecting from MongoDB:", error);
  }
}

export { connect, disconnect };
