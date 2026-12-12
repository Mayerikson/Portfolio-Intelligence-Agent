import { randomUUID } from "node:crypto";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { WORKSPACE_ID, type Action, type Principal, type Scope } from "@pia/contracts";
import { buildApp } from "../src/app.js";
import { createLocalAuthAdapter } from "../src/auth/local-adapter.js";
import { MemorySessionStore } from "../src/auth/memory-store.js";
import { hashPassword } from "../src/auth/password.js";
import { invalidActionsForScope } from "../src/policy/grant-rules.js";
import { MemoryGrantStore } from "../src/policy/memory-store.js";
import { createPolicyService } from "../src/policy/policy-service.js";
import type { AccessGrant, DecisionEvent, GrantStore } from "../src/policy/types.js";

const OWNER_ID = "00000000-0000-4000-8000-000000000001";
const PASSWORD = "correct horse battery staple";

function principal(id: string = randomUUID()): Principal {
  return { id, kind: "user", displayName: "Tester", status: "active" };
}

async function grant(store: MemoryGrantStore, principalId: string, scope: Scope, actions: Action[]): Promise<AccessGrant> {
  const record: AccessGrant = {
    id: randomUUID(),
    principalId,
    scope,
    actions,
    grantedBy: principalId,
    grantedAt: new Date("2026-12-11T12:00:00.000Z"),
    revokedAt: null
  };
  await store.create(record);
  return record;
}

const project = (id: string, portfolioId: string, classification: "internal" | "restricted" | "private" = "internal") => ({
  type: "project" as const,
  id,
  portfolioId,
  classification
});

describe("policy service (deny by default)", () => {
  it("denies everything without grants", async () => {
    const policy = createPolicyService({ grants: new MemoryGrantStore() });
    const user = principal();
    const portfolioId = randomUUID();
    expect((await policy.decide(user, "portfolio:read", { type: "portfolio", id: portfolioId })).effect).toBe("deny");
    expect((await policy.decide(user, "project:read", project(randomUUID(), portfolioId))).reason).toBe("no_grant");
    expect((await policy.decide(user, "portfolio:create", { type: "workspace", id: WORKSPACE_ID })).effect).toBe("deny");
  });

  it("denies when there is no principal", async () => {
    const policy = createPolicyService({ grants: new MemoryGrantStore() });
    const decision = await policy.decide(null, "portfolio:read", { type: "portfolio", id: randomUUID() });
    expect(decision).toEqual({ effect: "deny", reason: "no_principal" });
  });

  it("does not let a grant on project A open project B", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const portfolioId = randomUUID();
    const projectA = randomUUID();
    const projectB = randomUUID();
    await grant(store, user.id, { type: "project", id: projectA }, ["project:read"]);
    expect((await policy.decide(user, "project:read", project(projectA, portfolioId, "private"))).effect).toBe("allow");
    expect((await policy.decide(user, "project:read", project(projectB, portfolioId, "private"))).effect).toBe("deny");
  });

  it("does not grant actions that were not listed", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const projectId = randomUUID();
    await grant(store, user.id, { type: "project", id: projectId }, ["project:read"]);
    expect((await policy.decide(user, "project:update", project(projectId, randomUUID()))).effect).toBe("deny");
    expect((await policy.decide(user, "project:archive", project(projectId, randomUUID()))).effect).toBe("deny");
  });

  it("does not leak grants between principals", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const alice = principal();
    const bob = principal();
    const projectId = randomUUID();
    await grant(store, alice.id, { type: "project", id: projectId }, ["project:read"]);
    expect((await policy.decide(bob, "project:read", project(projectId, randomUUID()))).effect).toBe("deny");
  });

  it("lets a portfolio grant inherit read only for internal projects of that portfolio", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const portfolioId = randomUUID();
    await grant(store, user.id, { type: "portfolio", id: portfolioId }, ["portfolio:read", "project:read"]);

    const internal = await policy.decide(user, "project:read", project(randomUUID(), portfolioId, "internal"));
    expect(internal).toEqual({ effect: "allow", reason: "inherited_portfolio_grant" });
    expect((await policy.decide(user, "project:read", project(randomUUID(), portfolioId, "restricted"))).effect).toBe("deny");
    expect((await policy.decide(user, "project:read", project(randomUUID(), portfolioId, "private"))).effect).toBe("deny");
    expect((await policy.decide(user, "project:update", project(randomUUID(), portfolioId, "internal"))).effect).toBe("deny");
    expect((await policy.decide(user, "project:read", project(randomUUID(), randomUUID(), "internal"))).effect).toBe("deny");
  });

  it("requires a workspace grant to create portfolios and a portfolio grant to create projects", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const portfolioId = randomUUID();
    const workspace = { type: "workspace" as const, id: WORKSPACE_ID };
    expect((await policy.decide(user, "portfolio:create", workspace)).effect).toBe("deny");
    await grant(store, user.id, { type: "workspace", id: WORKSPACE_ID }, ["portfolio:create"]);
    expect((await policy.decide(user, "portfolio:create", workspace)).effect).toBe("allow");

    expect((await policy.decide(user, "project:create", { type: "portfolio", id: portfolioId })).effect).toBe("deny");
    await grant(store, user.id, { type: "portfolio", id: portfolioId }, ["project:create"]);
    expect((await policy.decide(user, "project:create", { type: "portfolio", id: portfolioId })).effect).toBe("allow");
  });

  it("takes effect immediately when a grant is revoked", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const projectId = randomUUID();
    const record = await grant(store, user.id, { type: "project", id: projectId }, ["project:read"]);
    expect((await policy.decide(user, "project:read", project(projectId, randomUUID()))).effect).toBe("allow");
    expect(await store.revoke(record.id, new Date())).toBe(true);
    expect((await policy.decide(user, "project:read", project(projectId, randomUUID()))).effect).toBe("deny");
  });

  it("denies invalid, ambiguous or mismatched requests", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const portfolioId = randomUUID();
    await grant(store, user.id, { type: "portfolio", id: portfolioId }, ["portfolio:read", "project:read"]);
    const invalid: Array<[unknown, unknown]> = [
      ["portfolio:read", null],
      ["portfolio:read", { type: "portfolio", id: "not-a-uuid" }],
      ["portfolio:read", { type: "project", id: randomUUID(), portfolioId, classification: "internal" }],
      ["project:read", { type: "project", id: randomUUID() }],
      ["project:read", { type: "portfolio", id: portfolioId }],
      ["portfolio:read", { type: "portfolio", id: portfolioId, extra: true }],
      ["portfolio:delete", { type: "portfolio", id: portfolioId }],
      [undefined, { type: "portfolio", id: portfolioId }]
    ];
    for (const [action, resource] of invalid) {
      const decision = await policy.decide(user, action, resource);
      expect(decision).toEqual({ effect: "deny", reason: "invalid_request" });
    }
  });

  it("denies when the grant store fails", async () => {
    const failing: GrantStore = {
      create: async () => undefined,
      revoke: async () => false,
      listForPrincipal: async () => { throw new Error("database down"); }
    };
    const policy = createPolicyService({ grants: failing });
    const decision = await policy.decide(principal(), "portfolio:read", { type: "portfolio", id: randomUUID() });
    expect(decision).toEqual({ effect: "deny", reason: "policy_error" });
  });

  it("ignores grants that the store wrongly returns as revoked", async () => {
    const user = principal();
    const projectId = randomUUID();
    const leaky: GrantStore = {
      create: async () => undefined,
      revoke: async () => false,
      listForPrincipal: async () => [{
        id: randomUUID(),
        principalId: user.id,
        scope: { type: "project", id: projectId },
        actions: ["project:read"],
        grantedBy: user.id,
        grantedAt: new Date(),
        revokedAt: new Date()
      }]
    };
    const policy = createPolicyService({ grants: leaky });
    expect((await policy.decide(user, "project:read", project(projectId, randomUUID()))).effect).toBe("deny");
  });

  it("returns authorized scopes for pre-query filtering", async () => {
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store });
    const user = principal();
    const portfolioId = randomUUID();
    const projectId = randomUUID();
    await grant(store, user.id, { type: "portfolio", id: portfolioId }, ["project:read"]);
    await grant(store, user.id, { type: "project", id: projectId }, ["project:read"]);
    const scopes = await policy.scopesFor(user, "project:read");
    expect(scopes).toEqual({ workspace: false, portfolioIds: [portfolioId], projectIds: [projectId] });
    expect(await policy.scopesFor(user, "project:update")).toEqual({ workspace: false, portfolioIds: [], projectIds: [] });
    expect(await policy.scopesFor(null, "project:read")).toEqual({ workspace: false, portfolioIds: [], projectIds: [] });
  });

  it("reports decisions without secrets and survives a failing listener", async () => {
    const events: DecisionEvent[] = [];
    const store = new MemoryGrantStore();
    const policy = createPolicyService({ grants: store, onDecision: (event) => { events.push(event); } });
    const user = principal();
    await policy.decide(user, "portfolio:read", { type: "portfolio", id: randomUUID() });
    expect(events).toHaveLength(1);
    expect(Object.keys(events[0] ?? {}).sort()).toEqual(["action", "effect", "principalId", "reason", "resourceId", "resourceType"]);

    const broken = createPolicyService({ grants: store, onDecision: () => { throw new Error("listener failed"); } });
    expect((await broken.decide(user, "portfolio:read", { type: "portfolio", id: randomUUID() })).effect).toBe("deny");
  });

  it("only accepts actions that make sense for each grant scope", () => {
    expect(invalidActionsForScope("workspace", ["portfolio:create"])).toEqual([]);
    expect(invalidActionsForScope("workspace", ["portfolio:read"])).toEqual(["portfolio:read"]);
    expect(invalidActionsForScope("project", ["project:read", "project:create"])).toEqual(["project:create"]);
    expect(invalidActionsForScope("portfolio", ["project:update"])).toEqual(["project:update"]);
  });
});

describe("policy enforcement over HTTP", () => {
  let passwordHash = "";
  const apps: FastifyInstance[] = [];

  beforeAll(async () => {
    passwordHash = await hashPassword(PASSWORD);
  });

  afterEach(async () => {
    while (apps.length > 0) await apps.pop()?.close();
  });

  function harness() {
    const grants = new MemoryGrantStore();
    const events: DecisionEvent[] = [];
    const portfolioId = randomUUID();
    const projectA = randomUUID();
    const projectB = randomUUID();
    const catalog = new Map<string, { portfolioId: string; classification: "private" }>([
      [projectA, { portfolioId, classification: "private" as const }],
      [projectB, { portfolioId, classification: "private" as const }]
    ]);

    const app = buildApp({
      healthProbe: async () => undefined,
      auth: {
        adapter: createLocalAuthAdapter({ id: OWNER_ID, username: "owner", displayName: "Owner", passwordHash }),
        store: new MemorySessionStore(),
        policy: { absoluteTtlMs: 480 * 60_000, idleTtlMs: 30 * 60_000 },
        cookieSecure: false,
        allowedOrigins: ["http://localhost:5173"]
      },
      policy: { grants, onDecision: (event) => { events.push(event); } }
    });

    const resolveProject = (request: { params: unknown }) => {
      const { projectId } = request.params as { projectId: string };
      const entry = catalog.get(projectId);
      return entry ? { type: "project", id: projectId, portfolioId: entry.portfolioId, classification: entry.classification } : null;
    };

    app.get(
      "/test/projects/:projectId",
      { preHandler: [app.authenticate, app.authorize("project:read", resolveProject)] },
      async (request) => ({ ok: true, projectId: (request.params as { projectId: string }).projectId })
    );
    app.post(
      "/test/projects/:projectId/update",
      { preHandler: [app.authenticate, app.authorize("project:update", resolveProject)] },
      async () => ({ updated: true })
    );
    apps.push(app);
    return { app, grants, events, projectA, projectB };
  }

  async function session(app: FastifyInstance) {
    const response = await app.inject({ method: "POST", url: "/auth/login", payload: { username: "owner", password: PASSWORD } });
    const cookie = String(response.headers["set-cookie"]).split(";")[0] ?? "";
    return { cookie, csrf: response.json<{ csrfToken: string }>().csrfToken };
  }

  it("returns 401 without a session and 404 without a grant", async () => {
    const { app, projectA } = harness();
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectA })).statusCode).toBe(401);
    const { cookie } = await session(app);
    const denied = await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });
    expect(denied.statusCode).toBe(404);
    expect(denied.json()).toEqual({ error: "NOT_FOUND" });
  });

  it("allows only the granted project and treats unknown projects like denied ones", async () => {
    const { app, grants, projectA, projectB } = harness();
    await grant(grants, OWNER_ID, { type: "project", id: projectA }, ["project:read"]);
    const { cookie } = await session(app);
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } })).statusCode).toBe(200);
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectB, headers: { cookie } })).statusCode).toBe(404);
    expect((await app.inject({ method: "GET", url: "/test/projects/" + randomUUID(), headers: { cookie } })).statusCode).toBe(404);
  });

  it("stops serving the project right after the grant is revoked", async () => {
    const { app, grants, projectA } = harness();
    const record = await grant(grants, OWNER_ID, { type: "project", id: projectA }, ["project:read"]);
    const { cookie } = await session(app);
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } })).statusCode).toBe(200);
    await grants.revoke(record.id, new Date());
    expect((await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } })).statusCode).toBe(404);
  });

  it("checks CSRF first and then the action grant on writes", async () => {
    const { app, grants, projectA } = harness();
    await grant(grants, OWNER_ID, { type: "project", id: projectA }, ["project:read"]);
    const { cookie, csrf } = await session(app);
    const url = "/test/projects/" + projectA + "/update";
    expect((await app.inject({ method: "POST", url, headers: { cookie } })).statusCode).toBe(403);
    expect((await app.inject({ method: "POST", url, headers: { cookie, "x-csrf-token": csrf } })).statusCode).toBe(404);
    await grant(grants, OWNER_ID, { type: "project", id: projectA }, ["project:update"]);
    expect((await app.inject({ method: "POST", url, headers: { cookie, "x-csrf-token": csrf } })).statusCode).toBe(200);
  });

  it("records a decision event for every authorization check", async () => {
    const { app, events, projectA } = harness();
    const { cookie } = await session(app);
    await app.inject({ method: "GET", url: "/test/projects/" + projectA, headers: { cookie } });
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ principalId: OWNER_ID, action: "project:read", effect: "deny", reason: "no_grant", resourceId: projectA });
  });
});
