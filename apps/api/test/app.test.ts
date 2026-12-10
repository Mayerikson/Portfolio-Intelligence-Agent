import { afterEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/app.js";

describe("health endpoints", () => {
  let app: FastifyInstance | undefined;

  afterEach(async () => {
    await app?.close();
    app = undefined;
  });

  it("reports liveness without exposing infrastructure details", async () => {
    app = buildApp({ healthProbe: async () => undefined });
    const response = await app.inject({ method: "GET", url: "/health/live" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ok", service: "pia-api" });
  });

  it("reports readiness when the database probe succeeds", async () => {
    app = buildApp({ healthProbe: async () => undefined });
    const response = await app.inject({ method: "GET", url: "/health/ready" });
    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: "ready", service: "pia-api" });
  });

  it("returns a generic 503 when a dependency is unavailable", async () => {
    app = buildApp({
      healthProbe: async () => { throw new Error("sensitive database connection details"); }
    });
    const response = await app.inject({ method: "GET", url: "/health/ready" });
    expect(response.statusCode).toBe(503);
    expect(response.json()).toEqual({ status: "not_ready", service: "pia-api" });
    expect(response.body).not.toContain("sensitive database");
  });
});
