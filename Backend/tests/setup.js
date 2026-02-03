/** @format */

import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

let mongoServer;

beforeAll(async () => {
  process.env.TOKEN_KEY =
    process.env.TOKEN_KEY || "test-token-key-for-unit-tests";

  mongoServer = await MongoMemoryServer.create({
    instance: { dbName: "brainwrite-test" },
  });
  const uri = mongoServer.getUri();
  process.env.MONGO_URI = uri;
  await mongoose.connect(uri);
}, 90000);

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
});
