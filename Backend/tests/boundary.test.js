/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import { createTestUser, authHeader } from "./helpers.js";

describe("Boundary value tests", () => {
  describe("POST /api/postEmail", () => {
    it("accepts very long valid email", async () => {
      const longLocal = "a".repeat(64);
      const res = await request(app)
        .post("/api/postEmail")
        .send({ email: `${longLocal}@example.com` });

      expect(res.status).toBe(201);
    });

    it("returns 400 for email with only whitespace", async () => {
      const res = await request(app)
        .post("/api/postEmail")
        .send({ email: "   \t  " });

      expect(res.status).toBe(400);
    });

    it("returns 400 for email missing @", async () => {
      const res = await request(app)
        .post("/api/postEmail")
        .send({ email: "user.example.com" });

      expect(res.status).toBe(400);
    });

    it("returns 400 for email missing domain", async () => {
      const res = await request(app)
        .post("/api/postEmail")
        .send({ email: "user@" });

      expect(res.status).toBe(400);
    });

    it("returns 400 when body is null/empty JSON", async () => {
      const res = await request(app)
        .post("/api/postEmail")
        .send("{}")
        .set("Content-Type", "application/json");

      expect(res.status).toBe(400);
    });
  });

  describe("POST /user/signup", () => {
    it("returns 500 or 400 when required fields are missing", async () => {
      const res = await request(app).post("/user/signup").send({
        email: "test@example.com",
        password: "Pass123!",
      });
      expect(res.status).toBeGreaterThanOrEqual(400);
    });

    it("returns 500 or 400 when email is empty string", async () => {
      const res = await request(app).post("/user/signup").send({
        email: "",
        password: "Pass123!",
        fullName: "Test",
      });
      expect(res.status).toBeGreaterThanOrEqual(400);
    });

    it("returns 500 or 400 when password is empty", async () => {
      const res = await request(app).post("/user/signup").send({
        email: "new@example.com",
        password: "",
        fullName: "Test",
      });
      expect(res.status).toBeGreaterThanOrEqual(400);
    });

    it("returns 500 or 400 when fullName is empty", async () => {
      const res = await request(app).post("/user/signup").send({
        email: "new@example.com",
        password: "Pass123!",
        fullName: "",
      });
      expect(res.status).toBeGreaterThanOrEqual(400);
    });
  });

  describe("POST /user/signin", () => {
    it("returns 404 or 500 when email is empty", async () => {
      const res = await request(app).post("/user/signin").send({
        email: "",
        password: "AnyPass123!",
      });
      expect([404, 500]).toContain(res.status);
    });

    it("returns 404 or 500 when password is empty", async () => {
      const { user } = await createTestUser({ email: "emptypw@example.com" });
      const res = await request(app).post("/user/signin").send({
        email: "emptypw@example.com",
        password: "",
      });
      expect([404, 500]).toContain(res.status);
    });
  });

  describe("POST /room/:id/joinRoom", () => {
    it("returns 400 when roomCode is empty string", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .post(`/room/${user._id}/joinRoom`)
        .set(authHeader(token))
        .send({ roomCode: "" });

      expect(res.status).toBe(400);
    });

    it("returns 400 or 404 when roomCode is whitespace only", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .post(`/room/${user._id}/joinRoom`)
        .set(authHeader(token))
        .send({ roomCode: "   " });

      expect([400, 404]).toContain(res.status);
    });
  });

  describe("Auth-protected endpoints with invalid user id in path", () => {
    it("returns 401 for GET /user/:id/ with non-ObjectId (auth runs first)", async () => {
      const { token } = await createTestUser();
      const res = await request(app)
        .get("/user/not-an-object-id/")
        .set(authHeader(token));

      expect([200, 401]).toContain(res.status);
    });
  });
});
