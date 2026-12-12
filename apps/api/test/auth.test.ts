import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "../src/app.js";
import { createLocalAuthAdapter } from "../src/auth/local-adapter.js";
import { MemorySessionStore } from "../src/auth/memory-store.js";
import { hashPassword, verifyPassword } from "../src/auth/password.js";

const OWNER_ID = "00000000-0000-4000-8000-000000000001";
const PASSWORD = "correct horse battery staple";
const MINUTE = 60_000;

let passwordHash = "";
const apps: FastifyInstance[] = [];

beforeAll(async () => {
  passwordHash = await hashPassword(PASSWORD);
});

afterEach(async () => {
  while (apps.length > 0) await apps.pop()?.close();
});

function harness(overrides: { cookieSecure?: boolean; passwordHash?: string | null } = {}) {
  let current = new Date("2026-12-11T12:00:00.000Z");
  const store = new MemorySessionStore();
  const app = buildApp({
    healthProbe: async () => undefined,
    auth: {
      adapter: createLocalAuthAdapter({
        id: OWNER_ID,
        username: "owner",
        displayName: "Owner",
        passwordHash: overrides.passwordHash === undefined ? passwordHash : overrides.passwordHash
      }),
      store,
      policy: { absoluteTtlMs: 480 * MINUTE, idleTtlMs: 30 * MINUTE },
      cookieSecure: overrides.cookieSecure ?? false,
      allowedOrigins: ["http://localhost:5173"],
      now: () => new Date(current)
    }
  });
  apps.push(app);
  return {
    app,
    store,
    advance: (ms: number) => { current = new Date(current.getTime() + ms); }
  };
}

function cookiePair(header: string | string[] | number | undefined): string {
  const raw = Array.isArray(header) ? header[0] : header;
  return String(raw ?? "").split(";")[0] ?? "";
}

async function login(app: FastifyInstance, password = PASSWORD, username = "owner") {
  return app.inject({ method: "POST", url: "/auth/login", payload: { username, password } });
}

describe("password hashing", () => {
  it("verifies the right password and rejects others", async () => {
    expect(await verifyPassword(PASSWORD, passwordHash)).toBe(true);
    expect(await verifyPassword("wrong password!!", passwordHash)).toBe(false);
    expect(await verifyPassword(PASSWORD, "not-a-hash")).toBe(false);
  });
});

describe("login", () => {
  it("creates a session with a hardened cookie", async () => {
    const { app } = harness();
    const response = await login(app);
    expect(response.statusCode).toBe(200);
    const setCookie = String(response.headers["set-cookie"]);
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("SameSite=Lax");
    expect(setCookie).toContain("Path=/");
    expect(setCookie).not.toContain("Secure");
    expect(response.headers["cache-control"]).toBe("no-store");
    const body = response.json<{ principal: { id: string }; csrfToken: string }>();
    expect(body.principal.id).toBe(OWNER_ID);
    expect(body.csrfToken.length).toBeGreaterThanOrEqual(16);
    expect(JSON.stringify(body)).not.toContain(passwordHash);
  });

  it("uses the __Host- prefix and Secure when configured", async () => {
    const { app } = harness({ cookieSecure: true });
    const response = await login(app);
    const setCookie = String(response.headers["set-cookie"]);
    expect(setCookie.startsWith("__Host-pia_session=")).toBe(true);
    expect(setCookie).toContain("Secure");
  });

  it("rejects a wrong password and a wrong username without a cookie", async () => {
    const { app } = harness();
    const badPassword = await login(app, "wrong password!!");
    const badUser = await login(app, PASSWORD, "intruder");
    expect(badPassword.statusCode).toBe(401);
    expect(badUser.statusCode).toBe(401);
    expect(badPassword.headers["set-cookie"]).toBeUndefined();
    expect(badUser.headers["set-cookie"]).toBeUndefined();
  });

  it("denies every login when no password hash is configured", async () => {
    const { app } = harness({ passwordHash: null });
    expect((await login(app)).statusCode).toBe(401);
  });

  it("rejects invalid payloads and foreign origins", async () => {
    const { app } = harness();
    const invalid = await app.inject({ method: "POST", url: "/auth/login", payload: { username: "owner" } });
    const foreign = await app.inject({
      method: "POST",
      url: "/auth/login",
      headers: { origin: "https://evil.example" },
      payload: { username: "owner", password: PASSWORD }
    });
    expect(invalid.statusCode).toBe(400);
    expect(foreign.statusCode).toBe(403);
  });

  it("rate limits repeated failures, even with the right password", async () => {
    const { app } = harness();
    for (let attempt = 0; attempt < 5; attempt += 1) await login(app, "wrong password!!");
    expect((await login(app)).statusCode).toBe(429);
  });
});

describe("protected routes", () => {
  it("denies requests without a principal or with a forged cookie", async () => {
    const { app } = harness();
    expect((await app.inject({ method: "GET", url: "/auth/me" })).statusCode).toBe(401);
    const forged = await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: "pia_session=forged" } });
    expect(forged.statusCode).toBe(401);
  });

  it("returns the principal for a valid session and stores only a token hash", async () => {
    const { app, store } = harness();
    const response = await login(app);
    const pair = cookiePair(response.headers["set-cookie"]);
    const me = await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } });
    expect(me.statusCode).toBe(200);
    expect(me.json<{ principal: { id: string } }>().principal.id).toBe(OWNER_ID);
    const token = pair.split("=")[1] ?? "";
    expect(store.storedHashes()).not.toContain(token);
  });

  it("expires sessions after the idle timeout", async () => {
    const { app, advance } = harness();
    const pair = cookiePair((await login(app)).headers["set-cookie"]);
    advance(31 * MINUTE);
    expect((await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } })).statusCode).toBe(401);
  });

  it("expires sessions at the absolute timeout even when active", async () => {
    const { app, advance } = harness();
    const pair = cookiePair((await login(app)).headers["set-cookie"]);
    for (let step = 0; step < 23; step += 1) {
      advance(20 * MINUTE);
      expect((await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } })).statusCode).toBe(200);
    }
    advance(20 * MINUTE);
    expect((await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } })).statusCode).toBe(401);
  });

  it("denies revoked sessions immediately", async () => {
    const { app, store } = harness();
    const pair = cookiePair((await login(app)).headers["set-cookie"]);
    await store.revokeAllForPrincipal(OWNER_ID, new Date("2026-12-11T12:00:01.000Z"));
    expect((await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } })).statusCode).toBe(401);
  });
});

describe("logout", () => {
  it("requires the CSRF token, then revokes the session and clears the cookie", async () => {
    const { app } = harness();
    const loginResponse = await login(app);
    const pair = cookiePair(loginResponse.headers["set-cookie"]);
    const csrfToken = loginResponse.json<{ csrfToken: string }>().csrfToken;

    const withoutCsrf = await app.inject({ method: "POST", url: "/auth/logout", headers: { cookie: pair } });
    expect(withoutCsrf.statusCode).toBe(403);
    expect((await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } })).statusCode).toBe(200);

    const logout = await app.inject({
      method: "POST",
      url: "/auth/logout",
      headers: { cookie: pair, "x-csrf-token": csrfToken }
    });
    expect(logout.statusCode).toBe(204);
    expect(String(logout.headers["set-cookie"])).toContain("Max-Age=0");
    expect((await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: pair } })).statusCode).toBe(401);
  });
});
