/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import Room from "../models/room.js";
import { createTestUser, authHeader } from "./helpers.js";

describe("Room endpoints", () => {
  describe("POST /room/:id/openRoom", () => {
    it("returns 201 and creates room with roomCode", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .post(`/room/${user._id}/openRoom`)
        .set(authHeader(token));

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty("roomCode");
      expect(typeof res.body.roomCode).toBe("string");
      expect(res.body.roomCode).toHaveLength(4);
      expect(res.body).toHaveProperty("owner");
      expect(res.body.owner.email).toBe(user.email);
      expect(res.body).toHaveProperty("participants");
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app).post(`/room/${user._id}/openRoom`);

      expect(res.status).toBe(401);
      expect(res.body.message).toContain("token");
    });
  });

  describe("POST /room/:id/joinRoom", () => {
    it("returns 200 when joining existing room", async () => {
      const { user: owner, token: ownerToken } = await createTestUser();
      const { user: joiner, token: joinerToken } = await createTestUser({
        email: "joiner@example.com",
      });

      const openRes = await request(app)
        .post(`/room/${owner._id}/openRoom`)
        .set(authHeader(ownerToken));
      const roomCode = openRes.body.roomCode;

      const res = await request(app)
        .post(`/room/${joiner._id}/joinRoom`)
        .set(authHeader(joinerToken))
        .send({ roomCode });

      expect(res.status).toBe(200);
      expect(res.body.message).toContain("joined");
      expect(res.body.data.roomCode).toBe(roomCode);
    });

    it("returns 400 when roomCode missing", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .post(`/room/${user._id}/joinRoom`)
        .set(authHeader(token))
        .send({});

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Room code");
    });

    it("returns 404 when room does not exist", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .post(`/room/${user._id}/joinRoom`)
        .set(authHeader(token))
        .send({ roomCode: "xxxx" });

      expect(res.status).toBe(404);
      expect(res.body.message).toContain("Room not found");
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app)
        .post(`/room/${user._id}/joinRoom`)
        .send({ roomCode: "abcd" });

      expect(res.status).toBe(401);
    });
  });

  describe("GET /room/:id/:roomCode/getParticipants", () => {
    it("returns 200 with participants list for room member", async () => {
      const { user: owner, token: ownerToken } = await createTestUser();
      const { user: joiner, token: joinerToken } = await createTestUser({
        email: "participant@example.com",
      });

      const openRes = await request(app)
        .post(`/room/${owner._id}/openRoom`)
        .set(authHeader(ownerToken));
      const roomCode = openRes.body.roomCode;

      await request(app)
        .post(`/room/${joiner._id}/joinRoom`)
        .set(authHeader(joinerToken))
        .send({ roomCode });

      const res = await request(app)
        .get(`/room/${joiner._id}/${roomCode}/getParticipants`)
        .set(authHeader(joinerToken));

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBeGreaterThanOrEqual(2);
      expect(res.body[0]).toHaveProperty("email");
      expect(res.body[0]).toHaveProperty("fullName");
      expect(res.body[0]).toHaveProperty("colorIndex");
    });

    it("returns 404 when room not found", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/room/${user._id}/none/getParticipants`)
        .set(authHeader(token));

      expect(res.status).toBe(404);
      expect(res.body.message).toContain("Room not found");
    });

    it("returns 403 when user is not participant", async () => {
      const { user: owner, token: ownerToken } = await createTestUser();
      const { user: outsider, token: outsiderToken } = await createTestUser({
        email: "outsider@example.com",
      });

      const openRes = await request(app)
        .post(`/room/${owner._id}/openRoom`)
        .set(authHeader(ownerToken));
      const roomCode = openRes.body.roomCode;

      const res = await request(app)
        .get(`/room/${outsider._id}/${roomCode}/getParticipants`)
        .set(authHeader(outsiderToken));

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("Not authorized");
    });
  });
});
