/** @format */

import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../app.js";

describe("POST /api/postEmail", () => {
  it("returns 201 and saves valid email", async () => {
    const res = await request(app)
      .post("/api/postEmail")
      .send({ email: "valid@example.com" });

    expect(res.status).toBe(201);
    expect(res.text).toBe("Email saved successfully");
  });

  it("returns 400 for missing email", async () => {
    const res = await request(app).post("/api/postEmail").send({});

    expect(res.status).toBe(400);
    expect(res.text).toBe("Invalid email format");
  });

  it("returns 400 for invalid email format", async () => {
    const res = await request(app)
      .post("/api/postEmail")
      .send({ email: "not-an-email" });

    expect(res.status).toBe(400);
    expect(res.text).toBe("Invalid email format");
  });

  it("returns 400 for empty email", async () => {
    const res = await request(app).post("/api/postEmail").send({ email: "" });

    expect(res.status).toBe(400);
  });
});
