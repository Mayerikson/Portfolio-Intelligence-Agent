import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import type { Action, Scope } from "@pia/contracts";
import { buildApp } from "../src/app.js";
import { createAuditService } from "../src/audit/audit-service.js";
import { grantCreatedInput, grantRevokedInput } from "../src/audit/grant-events.js";
import { MemoryAuditStore } from "../src/audit/memory-store.js";
import { sanitizeMetadata } from "../src/audit/sanitize.js";
import type { AuditFilter, AuditRecord, AuditStore } from "../src/audit/types.js";
import { createLocalAuthAdapter } from "../src/auth/local-adapter.js";
import { MemorySessionStore } from "../src/auth/memory-store.js";
import { hashPassword } from "../src/auth/password.js";
import { MemoryGrantStore } from "../src/policy/memory-store.js";
import type { AccessGrant, GrantStore } from "../src/policy/types.js";

const OWNER_ID = "00000000-0000-4000-8000-000000000001";
const PASSWORD = "correct horse battery staple";
const MINUTE = 60_000;

class ToggleAuditStore implements AuditStore {
  failing = false;
  readonly inner = new MemoryAuditStore();

  async append(record: AuditRecord): Promise<void> {
    if (this.failing) throw new Error("audit store unavailable");
    await this.inner.append(record);
  }

  async list(filter: AuditFilter): Promise<AuditRecord[]> {
    return this.inner.list(filter);
  }
}

let passwordHash = "";
const apps: FastifyInstance[] = [];

beforeAll(async () => {
  passwordHash = await hashPassword(PASSWORD);
});

afterEach(async () => {
  while (apps.length > 0) await apps.pop()?.close();
});

function harness(options: { brokenGrants?: boolean } = {}) {
  let current = new Date("2026-12-11T12:00:00.000Z");
  const auditStore = new ToggleAuditStore();
  const grants = new MemoryGrantStore();
  const brokenStore: GrantStore = {
    create: async () => undefined,
    revoke: async () => false,
    listForPrincipal: async () => { throw new Error("grant store down"); }
  };
  const portfolioId = randomUUID();
  const projectA = randomUUID();
  const projectB = randomUUID();
  const catalog = new Map<string, string>([
    [projectA, portfolioId],
    [projectB, portfolioId]
  ]);

  const app = buildApp({
    healthProbe: async () => undefined,
    auth: {
      adapter: createLocalAuthAdapter({ id: OWNER_ID, username: "owner", displayName: "Owner", passwordHash }),
      store: new MemorySessionStore(),
      policy: { absoluteTtlMs: 480 * MINUTE, idleTtlMs: 30 * MINUTE },
      cookieSecure: false,
      allowedOrigins: ["http://localhost:5173"],
      now: () => new Date(current)
    },
    policy: { grants: options.brokenGrants ? brokenStore : grants },
    audit: { store: auditStore }
  });

  app.get(
    "/test/projects/:projectId",
    {
      preHandler: [
        app.authenticate,
        app.authorize("project:read", (request) => {
          const { projectId } = request.params as { projectId: string };
          const parent = catalog.get(projectId);
          return parent ? { type: "project", id: projectId, portfolioId: parent, classification: "private" } : null;
        })
      ]
    },
    async () => ({ ok: true })
  );
  apps.push(app);

  const events = () => auditStore.inner.all();
  const byAction = (action: string) => events().filter((event) => event.action === action);
  return { app, auditStore, grants, projectA, projectB, events, byAction, advance: (ms: number) => { current = new Date(current.getTime() + ms); } };
}

async function login(app: FastifyInstance, password = PASSWORD, username = "owner") {
  return app.inject({ method: "POST", url: "/auth/login", payload: { username, password } });
}

async function session(app: FastifyInstance) {
  const response = await login(app);
  const cookie = String(response.headers["set-cookie"]).split(";")[0] ?? "";
  return { cookie, csrf: response.json<{ csrfToken: string }>().csrfToken, response };
}

async function allow(store: MemoryGrantStore, scope: Scope, actions: Action[]): Promise<AccessGrant> {
  const grant: AccessGrant = {
    id: randomUUID(),
    principalId: OWNER_ID,
    scope,
    actions,
    grantedBy: OWNER_ID,
    grantedAt: new Date("2026-12-11T12:00:00.000Z"),
    revokedAt: null
  };
  await store.create(grant);
  return grant;
}

describe("authentication events", () => {
  it("records a login without any secret", async () => {
    const { app, byAction, events } = harness();
    const { cookie, csrf, response } = await session(app);
    const [event] = byAction("auth.login");
    expect(event).toMatchObject({ result: "success", reason: "authenticated", actorId: OWNER_ID });
    expect(event?.correlationId).toBe(response.headers["x-correlation-id"]);
    const dump = JSON.stringify(events());
    for (const secret of [PASSWORD, passwordHash, cookie.split("=")[1] ?? "", csrf]) expect(dump).not.toContain(secret);
  });

  it("records failed logins without storing the attempted username or password", async () => {
    const { app, byAction, events } = harness();
    await login(app, "wrong password!!");
    await login(app, PASSWORD, "intruder");
    const failures = byAction("auth.login");
    expect(failures).toHaveLength(2);
    expect(failures.every((event) => event.result === "failure" && event.reason === "invalid_credentials" && event.actorId === null)).toBe(true);
    const dump = JSON.stringify(events());
    expect(dump).not.toContain("intruder");
    expect(dump).not.toContain("wrong password!!");
  });

  it("records rate limiting, validation errors and rejected origins", async () => {
    const { app, byAction } = harness();
    await app.inject({ method: "POST", url: "/auth/login", payload: { username: "owner" } });
    await app.inject({ method: "POST", url: "/auth/login", headers: { origin: "https://evil.example" }, payload: { username: "owner", password: PASSWORD } });
    for (let attempt = 0; attempt < 5; attempt += 1) await login(app, "wrong password!!");
    await login(app);
    const reasons = byAction("auth.login").map((event) => event.reason);
    expect(reasons).toContain("validation_error");
    expect(reasons).toContain("origin_rejected");
    expect(reasons).toContain("rate_limited");
  });

  it("records logout and CSRF failures on protected writes", async () => {
    const { app, byAction } = harness();
    const { cookie, csrf } = await session(app);
    await app.inject({ method: "POST", url: "/auth/logout", headers: { cookie } });
    await app.inject({ method: "POST", url: "/auth/logout", headers: { cookie, "x-csrf-token": csrf } });
    expect(byAction("auth.session_rejected").map((event) => event.reason)).toEqual(["csrf_failed"]);
    expect(byAction("auth.logout")).toHaveLength(1);
    expect(byAction("auth.logout")[0]).toMatchObject({ result: "success", actorId: OWNER_ID });
  });

  it("records missing, forged and expired sessions without storing the cookie value", async () => {
    const { app, byAction, events, advance } = harness();
    await app.inject({ method: "GET", url: "/auth/me" });
    await app.inject({ method: "GET", url: "/auth/me", headers: { cookie: "pia_session=forged-value-123" } });
    const { cookie } = await session(app);
    advance(31 * MINUTE);
    await app.inject({ method: "GET", url: "/auth/me", headers: { cookie } });
    expect(byAction("auth.session_rejected").map((event) => event.reason)).toEqual(["no_session", "invalid_or_expired", "invalid_or_expired"]);
    const dump = JSON.stringify(events());
    expect(dump).not.toContain("forged-value-123");
    expect(dump).not.toContain(cookie.split("=")[1] ?? "");
  });
});

describe("authorization events", () => {
  it("records allow, cross-project (IDOR) deny and post-revocation deny", async () => {
    const { app, grants, projectA, projectB, byAction } = harness();
    const record = await allow(grants, { type: "project", id: harness_projectScope(projectA) }, ["project:read"]);
    const { cookie } = await session(app);
    await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });
    await app.inject({ method: "GET", url: "/test/projects/" + projectB, headers: { cookie } });
    await grants.revoke(record.id, new Date());
    await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });

    const decisions = byAction("authz.decision");
    expect(decisions.map((event) => event.result)).toEqual(["allow", "deny", "deny"]);
    expect(decisions.map((event) => event.reason)).toEqual(["granted", "no_grant", "no_grant"]);
    expect(decisions.map((event) => event.target?.id)).toEqual([projectA, projectB, projectA]);
    expect(decisions.every((event) => event.metadata.requestedAction === "project:read" && event.actorId === OWNER_ID)).toBe(true);
  });

  it("records a policy failure as a verifiable deny", async () => {
    const { app, projectA, byAction } = harness({ brokenGrants: true });
    const { cookie } = await session(app);
    const response = await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });
    expect(response.statusCode).toBe(404);
    expect(byAction("authz.decision")[0]).toMatchObject({ result: "deny", reason: "policy_error" });
  });

  it("records unknown resources as denied requests", async () => {
    const { app, byAction } = harness();
    const { cookie } = await session(app);
    await app.inject({ method: "GET", url: "/test/projects/" + randomUUID(), headers: { cookie } });
    expect(byAction("authz.decision")[0]).toMatchObject({ result: "deny", reason: "invalid_request", target: null });
  });

  it("correlates every event of one request and uses a new id per request", async () => {
    const { app, projectA, events } = harness();
    const { cookie } = await session(app);
    const first = await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });
    const second = await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });
    const firstId = String(first.headers["x-correlation-id"]);
    const secondId = String(second.headers["x-correlation-id"]);
    expect(firstId).not.toBe(secondId);
    expect(events().filter((event) => event.correlationId === firstId)).toHaveLength(1);
    expect(events().filter((event) => event.correlationId === secondId)).toHaveLength(1);
  });

  it("ignores a client supplied correlation header", async () => {
    const { app } = harness();
    const forged = randomUUID();
    const response = await app.inject({ method: "GET", url: "/auth/me", headers: { "request-id": forged, "x-correlation-id": forged } });
    expect(response.headers["x-correlation-id"]).not.toBe(forged);
  });
});

describe("fail-closed behaviour", () => {
  it("refuses to open a session when the login cannot be audited", async () => {
    const { app, auditStore } = harness();
    auditStore.failing = true;
    const response = await login(app);
    expect(response.statusCode).toBe(503);
    expect(response.headers["set-cookie"]).toBeUndefined();
    expect(response.json()).toEqual({ error: "UNAVAILABLE" });
  });

  it("turns an unauditable allow into 503 but keeps denials as 404", async () => {
    const { app, grants, auditStore, projectA, projectB } = harness();
    await allow(grants, { type: "project", id: projectA }, ["project:read"]);
    const { cookie } = await session(app);
    auditStore.failing = true;
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } })).statusCode).toBe(503);
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectB, headers: { cookie } })).statusCode).toBe(404);
  });
});

describe("audit trail integrity", () => {
  it("drops forbidden metadata keys, secret-like values and long strings", () => {
    const clean = sanitizeMetadata({
      source: "abc123",
      password: "hunter2",
      token: "abc",
      cookie: "pia_session=abc",
      authorization: "Bearer abc",
      csrf: "xyz",
      route: "Bearer abcdefghijkl",
      requestedAction: "x".repeat(500),
      statusCode: 404,
      nested: { a: 1 }
    });
    expect(Object.keys(clean).sort()).toEqual(["requestedAction", "source", "statusCode"]);
    expect(String(clean.requestedAction)).toHaveLength(120);
  });

  it("rejects events with an invalid reason or action", async () => {
    const audit = createAuditService({ store: new MemoryAuditStore(), now: () => new Date() });
    const base = { correlationId: randomUUID(), actorId: null, result: "failure" as const };
    await expect(audit.record({ ...base, action: "auth.login", reason: "Has Spaces" })).rejects.toThrow();
    await expect(audit.record({ ...base, action: "auth.hack" as never, reason: "ok" })).rejects.toThrow();
  });

  it("describes grants and revocations with subject and actions only", async () => {
    const store = new MemoryAuditStore();
    const audit = createAuditService({ store, now: () => new Date() });
    const grant: AccessGrant = {
      id: randomUUID(),
      principalId: randomUUID(),
      scope: { type: "project", id: randomUUID() },
      actions: ["project:read", "project:update"],
      grantedBy: OWNER_ID,
      grantedAt: new Date(),
      revokedAt: null
    };
    await audit.record(grantCreatedInput(grant, OWNER_ID, randomUUID()));
    await audit.record(grantRevokedInput(grant, OWNER_ID, randomUUID()));
    const [created, revoked] = store.all();
    expect(created).toMatchObject({ action: "grant.created", target: { type: "grant", id: grant.id }, scope: { type: "project", id: grant.scope.id } });
    expect(created?.metadata).toEqual({ subjectId: grant.principalId, grantedActions: "project:read,project:update" });
    expect(revoked).toMatchObject({ action: "grant.revoked", reason: "revoked" });
  });

  it("exposes no application endpoint to read or change the trail", async () => {
    const { app } = harness();
    const { cookie, csrf } = await session(app);
    for (const method of ["GET", "POST", "PUT", "PATCH", "DELETE"] as const) {
      for (const url of ["/audit", "/audit/events", "/auth/audit", "/admin/audit"]) {
        const response = await app.inject({ method, url, headers: { cookie, "x-csrf-token": csrf } });
        expect(response.statusCode).toBe(404);
      }
    }
  });

  it("keeps the database trail append-only", async () => {
    const sql = await readFile(new URL("../migrations/0003_audit_events.sql", import.meta.url), "utf8");
    expect(sql).toContain("BEFORE UPDATE OR DELETE ON audit_events");
    expect(sql).toContain("BEFORE TRUNCATE ON audit_events");
    expect(sql).toContain("pia.audit_purge");
    expect(sql).toContain("audit_events is append-only");
  });
});

function harness_projectScope(projectId: string): string {
  return projectId;
}
