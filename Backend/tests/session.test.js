/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";
import User from "../models/user.js";
import Room from "../models/room.js";
import ActiveSession from "../models/session.js";
import SavedRoom from "../models/savedroom.js";
import { createTestUser, authHeader } from "./helpers.js";

describe("Session endpoints", () => {
  describe("GET /session/:id/getSession", () => {
    it("returns 400 when user has no current room", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/session/${user._id}/getSession`)
        .set(authHeader(token));

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("not in any room");
    });

    it("returns 400 when session not found for room", async () => {
      const { user, token } = await createTestUser();
      await User.findByIdAndUpdate(user._id, { currentRoom: "fake1" });
      const res = await request(app)
        .get(`/session/${user._id}/getSession`)
        .set(authHeader(token));

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Session not found");
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app).get(`/session/${user._id}/getSession`);

      expect(res.status).toBe(401);
    });
  });

  describe("GET /session/:roomCode/getUserChains", () => {
    it("returns 400 when session not found", async () => {
      const res = await request(app).get("/session/nonexistent/getUserChains");

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("Session not found");
    });

    it("returns 400 or 404 when room code missing or invalid", async () => {
      const res = await request(app).get("/session//getUserChains");
      expect([400, 404]).toContain(res.status);
    });

    it("returns 200 with userCurrentChains when valid session exists", async () => {
      const { user } = await createTestUser({ email: "chains@example.com" });
      const userIdStr = user._id.toString();
      const session = await ActiveSession.create({
        roomCode: "test",
        participants: new Map([
          [
            userIdStr,
            {
              id: userIdStr,
              email: "chains@example.com",
              fullName: "Chains User",
              profilePhoto: "",
              colorIndex: 0,
              timeJoined: new Date(),
            },
          ],
        ]),
        sentIdeaChains: [
          {
            userId: user._id,
            ideaChains: [
              { contributions: [], createdAt: new Date() },
              { contributions: [], createdAt: new Date() },
              { contributions: [], createdAt: new Date() },
            ],
          },
        ],
      });

      const res = await request(app).get("/session/test/getUserChains");

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty("userCurrentChains");
      expect(Array.isArray(res.body.userCurrentChains)).toBe(true);
      expect(res.body.userCurrentChains.length).toBe(1);
      expect(res.body.userCurrentChains[0].email).toBe("chains@example.com");
      expect(res.body.userCurrentChains[0]).toHaveProperty("userChainIDs");
    });

    it("returns 200 for session with empty sentIdeaChains (no crash)", async () => {
      const { user } = await createTestUser({
        email: "empty-chains@example.com",
      });
      const userIdStr = user._id.toString();
      await ActiveSession.create({
        roomCode: "empty",
        participants: new Map([
          [
            userIdStr,
            {
              id: userIdStr,
              email: "empty-chains@example.com",
              fullName: "Empty",
              profilePhoto: "",
              colorIndex: 0,
              timeJoined: new Date(),
            },
          ],
        ]),
        sentIdeaChains: [],
      });

      const res = await request(app).get("/session/empty/getUserChains");

      expect(res.status).toBe(200);
      expect(res.body.userCurrentChains.length).toBe(1);
    });
  });

  describe("GET /session/:id/getVoterIdeas", () => {
    it("returns 400 when user has no current room", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/session/${user._id}/getVoterIdeas`)
        .set(authHeader(token));

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("not in any room");
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app).get(`/session/${user._id}/getVoterIdeas`);

      expect(res.status).toBe(401);
    });
  });

  describe("GET /session/:id/getLeaderboard", () => {
    it("returns 400 when user has no current room", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/session/${user._id}/getLeaderboard`)
        .set(authHeader(token));

      expect(res.status).toBe(400);
      expect(res.body.message).toContain("not in any room");
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app).get(`/session/${user._id}/getLeaderboard`);

      expect(res.status).toBe(401);
    });
  });

  describe("GET /session/:id/:roomId/getSavedRoom", () => {
    it("returns 400 or 404 when room ID missing", async () => {
      const { user, token } = await createTestUser();
      const res = await request(app)
        .get(`/session/${user._id}//getSavedRoom`)
        .set(authHeader(token));

      expect([400, 404]).toContain(res.status);
    });

    it("returns 403 when user does not have room in savedRooms", async () => {
      const { user, token } = await createTestUser();
      const fakeRoomId = "507f1f77bcf86cd799439011";
      const res = await request(app)
        .get(`/session/${user._id}/${fakeRoomId}/getSavedRoom`)
        .set(authHeader(token));

      expect(res.status).toBe(403);
      expect(res.body.message).toContain("Unauthorized");
    });

    it("returns 401 when no token provided", async () => {
      const { user } = await createTestUser();
      const res = await request(app).get(
        `/session/${user._id}/507f1f77bcf86cd799439011/getSavedRoom`
      );

      expect(res.status).toBe(401);
    });
  });
});
