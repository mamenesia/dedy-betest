import { describe, it, expect, beforeAll, afterAll } from "bun:test";
import request from "supertest";
import app from "../server";
import { connectDB } from "../config/database";
import mongoose from "mongoose";

let token: string;
let createdUserId: string;

beforeAll(async () => {
  await connectDB();

  const res = await request(app).post("/auth/token").send({ userId: "123" });

  const body = await res.body;
  token = body.token;
});

afterAll(async () => {
  if (createdUserId) {
    await request(app)
      .delete(`/users/${createdUserId}`)
      .set("Authorization", `Bearer ${token}`);
  }
  await mongoose.disconnect();
});

describe("Auth", () => {
  it("should generate a token", async () => {
    const res = await request(app).post("/auth/token").send({ userId: "123" });
    const body = await res.body;

    expect(body.token).toBeDefined();
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
  });

  it("should reject missing token", async () => {
    // 1. Call GET /users/123 WITHOUT Authorization header
    const res = await request(app).get("/users/123");

    // 2. Expect status 401
    expect(res.status).toBe(401);
  });

  it("should reject invalid token", async () => {
    // 1. Call GET /users/123 with Authorization: "Bearer faketoken"
    const res = await request(app)
      .get("/users/123")
      .set("Authorization", "Bearer faketoken");

    // 2. Expect status 401
    expect(res.status).toBe(401);
  });
});

describe("Users CRUD", () => {
  it("should reject create with missing userName", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${token}`)
      .send({
        accountNumber: "ACC999",
        emailAddress: "bad@test.com",
        identityNumber: "IDN999",
        // userName missing
      });
    expect(res.status).toBe(400);
  });

  it("should create a user", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${token}`)
      .send({
        userName: "testuser",
        accountNumber: "ACC001",
        emailAddress: "test@test.com",
        identityNumber: "IDN001",
      });

    const body = await res.body;
    createdUserId = body.data._id;

    expect(res.status).toBe(201);
    expect(body.success).toBe(true);
    expect(body.data.userName).toBe("testuser");
  });

  it("should reject duplicate accountNumber", async () => {
    const res = await request(app)
      .post("/users")
      .set("Authorization", `Bearer ${token}`)
      .send({
        userName: "another",
        accountNumber: "ACC001", // already exists
        emailAddress: "another@test.com",
        identityNumber: "IDN002",
      });
    expect(res.status).toBe(409);
  });

  it("should get user by id", async () => {
    // 1. GET /users/:id using createdUserId
    const res = await request(app)
      .get(`/users/${createdUserId}`)
      .set("Authorization", `Bearer ${token}`);

    // 2. Expect status 200
    expect(res.status).toBe(200);

    // 3. Expect returned user matches
    const body = await res.body;
    expect(body.data._id).toBe(createdUserId);
  });

  it("should get user by accountNumber", async () => {
    // 1. GET /users/account/ACC001
    const res = await request(app)
      .get("/users/account/ACC001")
      .set("Authorization", `Bearer ${token}`);
    // 2. Expect status 200
    expect(res.status).toBe(200);
    // 3. Expect returned accountNumber is "ACC001"
    const body = await res.body;
    expect(body.data.accountNumber).toBe("ACC001");
  });

  it("should get user by identityNumber", async () => {
    // 1. GET /users/identity/IDN001
    const res = await request(app)
      .get("/users/identity/IDN001")
      .set("Authorization", `Bearer ${token}`);
    // 2. Expect status 200
    expect(res.status).toBe(200);
    // 3. Expect returned identityNumber is "IDN001"
    const body = await res.body;
    expect(body.data.identityNumber).toBe("IDN001");
  });

  it("should return 404 for non-existent id", async () => {
    // 1. GET /users/000000000000000000000000
    const res = await request(app)
      .get("/users/000000000000000000000000")
      .set("Authorization", `Bearer ${token}`);
    // 2. Expect status 404
    expect(res.status).toBe(404);
  });

  it("should update a user", async () => {
    // 1. PUT /users/:id with { userName: "updateduser" }
    const res = await request(app)
      .put(`/users/${createdUserId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        userName: "updateduser",
      });
    // 2. Expect status 200
    expect(res.status).toBe(200);
    // 3. Expect body.data.userName is "updateduser"
    const body = await res.body;
    expect(body.data.userName).toBe("updateduser");
  });

  it("should return 404 when updating non-existent user", async () => {
    const res = await request(app)
      .put("/users/000000000000000000000000")
      .set("Authorization", `Bearer ${token}`)
      .send({ userName: "nobody" });
    expect(res.status).toBe(404);
  });

  it("should delete a user", async () => {
    // 1. DELETE /users/:id
    const res = await request(app)
      .delete(`/users/${createdUserId}`)
      .set("Authorization", `Bearer ${token}`);
    // 2. Expect status 200
    expect(res.status).toBe(200);
    // 3. Verify deletion: GET /users/:id → 404
    const getRes = await request(app)
      .get(`/users/${createdUserId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(getRes.status).toBe(404);
  });

  it("should return 404 when deleting non-existent user", async () => {
    const res = await request(app)
      .delete("/users/000000000000000000000000")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(404);
  });
});
