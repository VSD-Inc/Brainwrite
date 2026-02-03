/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import User from "../models/user.js";
import { createTestUser, authHeader } from "./helpers.js";

describe("Business rule tests", () => {
  describe("POST /user/signin - Google user must use Google", () => {
    it("returns 500 when Google user tries password signin", async () => {
      const { user } = await createTestUser({
        email: "googleuser@example.com",
      });
      await User.findByIdAndUpdate(user._id, { google: true });

      const res = await request(app).post("/user/signin").send({
        email: "googleuser@example.com",
        password: "TestPassword123!",
      });

      expect(res.status).toBe(500);
      expect(res.body.message).toMatch(/google/i);
    });
  });

  describe("POST /user/:id/verify-code - Already verified user", () => {
    it("returns 400 when user is already verified", async () => {
      const { user, token } = await createTestUser();
      await User.findByIdAndUpdate(user._id, {
        isVerified: true,
        verificationToken: "some-token",
        verificationExpires: Date.now() + 3600000,
      });

      const res = await request(app)
        .post(`/user/${user._id}/verify-code`)
        .set(authHeader(token))
        .send({ token: "some-token" });

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/already verified/i);
    });
  });

  describe("POST /user/:id/verify-code - Expired verification", () => {
    it("returns 400 when verification code is expired", async () => {
      const { user, token } = await createTestUser();
      await User.findByIdAndUpdate(user._id, {
        verificationToken: "expired-token",
        verificationExpires: Date.now() - 3600000,
        verificationCode: 123456,
        isVerified: false,
      });

      const res = await request(app)
        .post(`/user/${user._id}/verify-code`)
        .set(authHeader(token))
        .send({ code: "123456" });

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/expired/i);
    });
  });

  describe("GET /user/:id/send-verification-email - Already verified", () => {
    it("returns 400 when user is already verified", async () => {
      const { user, token } = await createTestUser();
      await User.findByIdAndUpdate(user._id, { isVerified: true });

      const res = await request(app)
        .get(`/user/${user._id}/send-verification-email`)
        .set(authHeader(token));

      expect(res.status).toBe(400);
      expect(res.body.message).toMatch(/already verified/i);
    });
  });
});
