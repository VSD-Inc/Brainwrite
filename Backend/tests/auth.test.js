/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import {
  createTestUser,
  createToken,
  createExpiredToken,
  createTamperedToken,
  authHeader,
} from "./helpers.js";

describe("Auth edge cases", () => {
  describe("Protected endpoint GET /user/:id/", () => {
    it("returns 401 when Authorization header is missing", async () => {
      const { user } = await createTestUser();
      const res = await request(app).get(`/user/${user._id}/`);
      expect(res.status).toBe(401);
      expect(res.body.message).toMatch(/token/i);
    });

    it("returns 401 when Authorization header is malformed (no Bearer prefix)", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/user/${user._id}/`)
        .set({ Authorization: token });

      expect(res.status).toBe(401);
    });

    it("returns 401 when Authorization header has empty token (Bearer only)", async () => {
      const { user } = await createTestUser();
      const res = await request(app)
        .get(`/user/${user._id}/`)
        .set({ Authorization: "Bearer " });

      expect(res.status).toBe(401);
    });

    it("returns 401 when token is expired", async () => {
      const { user } = await createTestUser();
      const expiredToken = createExpiredToken(user._id);
      const res = await request(app)
        .get(`/user/${user._id}/`)
        .set(authHeader(expiredToken));

      expect(res.status).toBe(401);
      expect(res.body.message).toMatch(/fail|invalid|expired|token/i);
    });

    it("returns 401 when token is tampered (wrong secret)", async () => {
      const { user } = await createTestUser();
      const tamperedToken = createTamperedToken(user._id);
      const res = await request(app)
        .get(`/user/${user._id}/`)
        .set(authHeader(tamperedToken));

      expect(res.status).toBe(401);
      expect(res.body.message).toMatch(/fail|invalid|token/i);
    });

    it("returns 401 when token is garbage string", async () => {
      const { user } = await createTestUser();
      const res = await request(app)
        .get(`/user/${user._id}/`)
        .set({ Authorization: "Bearer not.a.valid.jwt" });

      expect(res.status).toBe(401);
    });
  });
});
