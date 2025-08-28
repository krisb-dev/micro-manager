import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import express from "express";

import { app } from "../../..";

describe("Projects Service Routes", () => {
  describe("Main Routes", () => {
    it("Should handle GET /api/v1/projects", async () => {
      const response = await request(app.getApp())
        .get("/api/v1/projects")
        .expect(200);

      expect(response.body).toBeDefined();
    });
  });

  describe("Error Handling", () => {
    it("Should handle invalid routes with a 404", async () => {
      const response = await request(app.getApp())
        .get("/api/v1/invalid-route")
        .expect(404);
    });

    // it("Should handle a malormed JSON", async () => {
    //   const response = await request(app.getApp())
    //     .post("/api/v1/projects")
    //     .set("Content-Type", "application/json")
    //     .send("{ invalid json }")
    //     .expect(400);
    // });
  });
});
