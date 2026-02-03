/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import User from "../models/user.js";
import { createTestUser, createToken, authHeader } from "./helpers.js";

describe("User endpoints", () => {
  describe("POST /user/signup", () => {
    it("returns 200 and creates user with token", async () => {
      const res = await request(app).post("/user/signup").send({
        email: "newuser@example.com",
        password: "SecurePass123!",
        fullName: "New User",
      });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("result");
      expect(res.body).toHaveProperty("token");
      expect(res.body.result.email).toBe("newuser@example.com");
      expect(res.body.result.fullName).toBe("New User");
    });

    it("returns 500 when user already exists", async () => {
      await createTestUser({ email: "dup@example.com" });
      const res = await request(app).post("/user/signup").send({
        email: "dup@example.com",
        password: "Pass123!",
        fullName: "Duplicate",
      });

      expect(res.status).toBe(500);
      expect(res.body.message).toContain("already exists");
    });
  });

  describe("POST /user/signin", () => {
    it("returns 200 and token for valid credentials", async () => {
      await createTestUser({
        email: "signin@example.com",
        password: "MyPass123!",
      });
      const res = await request(app).post("/user/signin").send({
        email: "signin@example.com",
        password: "MyPass123!",
      });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("token");
      expect(res.body).toHaveProperty("result");
    });

    it("returns 404 when user does not exist", async () => {
      const res = await request(app).post("/user/signin").send({
        email: "nonexistent@example.com",
        password: "AnyPass123!",
      });

      expect(res.status).toBe(404);
      expect(res.body.message).toContain("exist");
    });

    it("returns 500 for wrong password", async () => {
      await createTestUser({ email: "wrongpass@example.com" });
      const res = await request(app).post("/user/signin").send({
        email: "wrongpass@example.com",
        password: "WrongPassword",
      });

      expect(res.status).toBe(500);
      expect(res.body.message).toContain("Invalid");
    });
  });

  describe("GET /user/:id/", () => {
    it("returns 200 when valid token provided", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/user/${user._id}/`)
        .set(authHeader(token));

      expect(res.status).toBe(200);
      expect(res.body.message).toContain("authenticated");
      expect(res.body.userId).toBe(user._id.toString());
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app).get(`/user/${user._id}/`);

      expect(res.status).toBe(401);
      expect(res.body.message).toContain("token");
    });
  });

  describe("GET /user/:id/getAllSavedRooms", () => {
    it("returns 200/201 with empty array when user has no saved rooms", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/user/${user._id}/getAllSavedRooms`)
        .set(authHeader(token));

      expect([200, 201]).toContain(res.status);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body).toHaveLength(0);
    });
  });

  describe("GET /user/:id/checkVerification", () => {
    it("returns 200 with verified:false for unverified user", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/user/${user._id}/checkVerification`)
        .set(authHeader(token));

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("verified");
      expect(res.body.verified).toBe(false);
    });

    it("returns 200 with verified:true for verified user", async () => {
      const { user, token } = await createTestUser();
      await User.findByIdAndUpdate(user._id, { isVerified: true });
      const res = await request(app)
        .get(`/user/${user._id}/checkVerification`)
        .set(authHeader(token));

      expect(res.status).toBe(200);
      expect(res.body.verified).toBe(true);
    });
  });

  describe("POST /user/:id/verify-code", () => {
    it("returns 200 when valid token provided in body", async () => {
      const { user, token } = await createTestUser();
      const verifyToken = "test-verify-token-123";
      await User.findByIdAndUpdate(user._id, {
        verificationToken: verifyToken,
        verificationExpires: Date.now() + 3600000,
        isVerified: false,
      });

      const res = await request(app)
        .post(`/user/${user._id}/verify-code`)
        .set(authHeader(token))
        .send({ token: verifyToken });

      expect(res.status).toBe(200);
      expect(res.body.message).toContain("verified");
    });

    it("returns 400 for invalid token", async () => {
      const { user, token } = await createTestUser();
      await User.findByIdAndUpdate(user._id, {
        verificationToken: "real-token",
        verificationExpires: Date.now() + 3600000,
      });

      const res = await request(app)
        .post(`/user/${user._id}/verify-code`)
        .set(authHeader(token))
        .send({ token: "wrong-token" });

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Invalid");
    });
  });
});
