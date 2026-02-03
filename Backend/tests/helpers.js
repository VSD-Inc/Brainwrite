/** @format */

import request from "supertest";
import jwt from "jsonwebtoken";
import app from "../app.js";
import User from "../models/user.js";

/**
 * Create a test user via signup and return { user, token }
 */
export async function createTestUser(payload = {}) {
  const { email, password, fullName } = {
    email: `test-${Date.now()}@example.com`,
    password: "TestPassword123!",
    fullName: "Test User",
    ...payload,
  };
  const res = await request(app).post("/user/signup").send({
    email,
    password,
    fullName,
  });
  if (res.status !== 200) {
    throw new Error(`signup failed: ${res.status} ${JSON.stringify(res.body)}`);
  }
  return { user: res.body.result, token: res.body.token };
}

/**
 * Create a JWT for a given user ID (useful when you need a token without full signup flow)
 */
export function createToken(userId) {
  return jwt.sign(
    { email: "test@test.com", id: userId },
    process.env.TOKEN_KEY || "test-token-key",
    { expiresIn: "1h" }
  );
}

/**
 * Auth header for requests
 */
export function authHeader(token) {
  return { Authorization: `Bearer ${token}` };
}

/**
 * Create an expired JWT for a user ID
 */
export function createExpiredToken(userId) {
  return jwt.sign(
    { email: "test@test.com", id: userId },
    process.env.TOKEN_KEY || "test-token-key",
    { expiresIn: "-1h" }
  );
}

/**
 * Create a JWT signed with wrong secret (tampered)
 */
export function createTamperedToken(userId) {
  return jwt.sign({ email: "test@test.com", id: userId }, "wrong-secret-key", {
    expiresIn: "1h",
  });
}
