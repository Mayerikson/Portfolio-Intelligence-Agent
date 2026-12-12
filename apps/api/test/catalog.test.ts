import { randomUUID } from "node:crypto";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { WORKSPACE_ID, type Action, type Scope } from "@pia/contracts";
import { buildApp } from "../src/app.js";
import { MemoryAuditStore } from "../src/audit/memory-store.js";
import type { AuditFilter, AuditRecord, AuditStore } from "../src/audit/types.js";
import { createLocalAuthAdapter } from "../src/auth/local-adapter.js";
import { MemorySessionStore } from "../src/auth/memory-store.js";
import { hashPassword } from "../src/auth/password.js";
import { MemoryCatalogRepository } from "../src/catalog/memory-repository.js";
import { createCatalogService } from "../src/catalog/service.js";
import { MemoryGrantStore } from "../src/policy/memory-store.js";
import { createPolicyService } from "../src/policy/policy-service.js";

const OWNER_ID = "00000000-0000-4000-8000-000000000001";
const PASSWORD = "correct horse battery staple";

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

async function grantTo(store: MemoryGrantStore, scope: Scope, actions: Action[]): Promise<void> {
  await store.create({
    id: randomUUID(),
    principalId: OWNER_ID,
    scope,
    actions,
    grantedBy: OWNER_ID,
    grantedAt: new Date("2026-12-11T12:00:00.000Z"),
    revokedAt: null
  });
}

async function revokeScope(store: MemoryGrantStore, scopeType: Scope["type"], scopeId: string): Promise<void> {
  const active = await store.listForPrincipal(OWNER_ID, { includeRevoked: false });
  for (const grant of active) {
    if (grant.scope.type === scopeType && grant.scope.id === scopeId) await store.revoke(grant.id, new Date());
  }
}

async function harness(options: { withWorkspaceGrant?: boolean } = {}) {
  const now = () => new Date("2026-12-11T12:00:00.000Z");
  const grants = new MemoryGrantStore();
  const auditStore = new ToggleAuditStore();
  const repo = new MemoryCatalogRepository(grants, auditStore, now);
  if (options.withWorkspaceGrant ?? true) await grantTo(grants, { type: "workspace", id: WORKSPACE_ID }, ["portfolio:create"]);

  const app = buildApp({
    healthProbe: async () => undefined,
    auth: {
      adapter: createLocalAuthAdapter({ id: OWNER_ID, username: "owner", displayName: "Owner", passwordHash }),
      store: new MemorySessionStore(),
      policy: { absoluteTtlMs: 480 * 60_000, idleTtlMs: 30 * 60_000 },
      cookieSecure: false,
      allowedOrigins: ["http://localhost:5173"],
      now
    },
    policy: { grants },
    audit: { store: auditStore },
    catalog: { repository: repo }
  });
  apps.push(app);

  const login = await app.inject({ method: "POST", url: "/auth/login", payload: { username: "owner", password: PASSWORD } });
  const cookie = String(login.headers["set-cookie"]).split(";")[0] ?? "";
  const csrf = login.json<{ csrfToken: string }>().csrfToken;

  const call = (method: "GET" | "POST" | "PATCH", url: string, payload?: unknown, withCsrf = true) =>
    app.inject({
      method,
      url,
      headers: withCsrf ? { cookie, "x-csrf-token": csrf } : { cookie },
      ...(payload === undefined ? {} : { payload: payload as object })
    });

  const events = () => auditStore.inner.all();
  return { app, grants, repo, auditStore, call, events };
}

type Harness = Awaited<ReturnType<typeof harness>>;

const portfolioBody = (overrides: Record<string, unknown> = {}) => ({
  name: "Portfolio Alpha",
  slug: "portfolio-alpha",
  purpose: "Organizar as iniciativas estrategicas",
  accessClassification: "internal",
  ...overrides
});

const projectBody = (overrides: Record<string, unknown> = {}) => ({
  name: "Projeto Um",
  slug: "projeto-um",
  purpose: "Entregar o primeiro marco do portfolio",
  ...overrides
});

async function createPortfolio(h: Harness, overrides: Record<string, unknown> = {}): Promise<string> {
  const response = await h.call("POST", "/v1/portfolios", portfolioBody(overrides));
  expect(response.statusCode).toBe(201);
  return response.json<{ data: { id: string } }>().data.id;
}

async function createProject(h: Harness, portfolioId: string, overrides: Record<string, unknown> = {}): Promise<string> {
  const response = await h.call("POST", "/v1/portfolios/" + portfolioId + "/projects", projectBody(overrides));
  expect(response.statusCode).toBe(201);
  return response.json<{ data: { id: string } }>().data.id;
}

describe("portfolios", () => {
  it("denies creation without a workspace grant and lists nothing", async () => {
    const h = await harness({ withWorkspaceGrant: false });
    expect((await h.call("POST", "/v1/portfolios", portfolioBody())).statusCode).toBe(404);
    const list = await h.call("GET", "/v1/portfolios");
    expect(list.statusCode).toBe(200);
    expect(list.json()).toEqual({ data: [] });
  });

  it("creates a portfolio, grants the creator access and audits both", async () => {
    const h = await harness();
    const response = await h.call("POST", "/v1/portfolios", portfolioBody());
    expect(response.statusCode).toBe(201);
    const body = response.json<{ data: { ownerId: string; status: string; permissions: Record<string, boolean> } }>();
    expect(body.data.ownerId).toBe(OWNER_ID);
    expect(body.data.status).toBe("active");
    expect(body.data.permissions).toEqual({ update: true, archive: true, createProject: true });
    expect((await h.call("GET", "/v1/portfolios")).json<{ data: unknown[] }>().data).toHaveLength(1);
    const actions = h.events().map((event) => event.action);
    expect(actions).toContain("catalog.portfolio_created");
    expect(actions).toContain("grant.created");
  });

  it("rejects invalid input with a validation error", async () => {
    const h = await harness();
    const bad = [
      portfolioBody({ slug: "Bad Slug" }),
      portfolioBody({ purpose: "curto" }),
      portfolioBody({ extra: true }),
      portfolioBody({ accessClassification: "public" })
    ];
    for (const payload of bad) {
      const response = await h.call("POST", "/v1/portfolios", payload);
      expect(response.statusCode).toBe(400);
      expect(response.json()).toMatchObject({ error: "VALIDATION_ERROR" });
    }
  });

  it("keeps slugs unique among active portfolios only", async () => {
    const h = await harness();
    const first = await createPortfolio(h);
    const duplicate = await h.call("POST", "/v1/portfolios", portfolioBody());
    expect(duplicate.statusCode).toBe(409);
    expect(duplicate.json()).toMatchObject({ error: "CONFLICT", reason: "slug_taken" });
    expect((await h.call("POST", "/v1/portfolios/" + first + "/archive")).statusCode).toBe(200);
    expect((await h.call("POST", "/v1/portfolios", portfolioBody())).statusCode).toBe(201);
  });

  it("requires the CSRF token on writes", async () => {
    const h = await harness();
    expect((await h.call("POST", "/v1/portfolios", portfolioBody(), false)).statusCode).toBe(403);
  });

  it("updates fields, audits only what changed and ignores no-op edits", async () => {
    const h = await harness();
    const id = await createPortfolio(h);
    const update = await h.call("PATCH", "/v1/portfolios/" + id, { name: "Portfolio Beta", status: "paused" });
    expect(update.statusCode).toBe(200);
    expect(update.json<{ data: { name: string; status: string } }>().data).toMatchObject({ name: "Portfolio Beta", status: "paused" });
    const updated = h.events().filter((event) => event.action === "catalog.portfolio_updated");
    expect(updated).toHaveLength(1);
    expect(updated[0]?.metadata.changedFields).toBe("name,status");
    expect((await h.call("PATCH", "/v1/portfolios/" + id, { name: "Portfolio Beta" })).statusCode).toBe(200);
    expect(h.events().filter((event) => event.action === "catalog.portfolio_updated")).toHaveLength(1);
    expect((await h.call("PATCH", "/v1/portfolios/" + id, {})).statusCode).toBe(400);
  });

  it("refuses to edit or archive an archived portfolio again", async () => {
    const h = await harness();
    const id = await createPortfolio(h);
    expect((await h.call("POST", "/v1/portfolios/" + id + "/archive")).statusCode).toBe(200);
    expect((await h.call("PATCH", "/v1/portfolios/" + id, { name: "Outro nome" })).statusCode).toBe(409);
    expect((await h.call("POST", "/v1/portfolios/" + id + "/archive")).statusCode).toBe(409);
    expect((await h.call("GET", "/v1/portfolios")).json<{ data: unknown[] }>().data).toHaveLength(0);
    expect((await h.call("GET", "/v1/portfolios?includeArchived=true")).json<{ data: unknown[] }>().data).toHaveLength(1);
  });

  it("hides a portfolio everywhere once its grants are revoked", async () => {
    const h = await harness();
    const a = await createPortfolio(h);
    const b = await createPortfolio(h, { name: "Portfolio Beta", slug: "portfolio-beta" });
    await revokeScope(h.grants, "portfolio", b);
    const list = await h.call("GET", "/v1/portfolios");
    expect(list.json<{ data: Array<{ id: string }> }>().data.map((item) => item.id)).toEqual([a]);
    expect((await h.call("GET", "/v1/portfolios/" + b)).statusCode).toBe(404);
    expect((await h.call("PATCH", "/v1/portfolios/" + b, { name: "Invasao" })).statusCode).toBe(404);
    expect((await h.call("POST", "/v1/portfolios/" + b + "/archive")).statusCode).toBe(404);
    expect((await h.call("GET", "/v1/portfolios/" + b + "/projects")).json()).toEqual({ data: [] });
  });

  it("treats malformed identifiers as not found", async () => {
    const h = await harness();
    expect((await h.call("GET", "/v1/portfolios/not-a-uuid")).statusCode).toBe(404);
    expect((await h.call("GET", "/v1/projects/not-a-uuid")).statusCode).toBe(404);
    expect((await h.call("GET", "/v1/portfolios/not-a-uuid/projects")).statusCode).toBe(404);
  });
});

describe("projects", () => {
  it("inherits the portfolio classification and gives the creator access", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h, { accessClassification: "restricted" });
    const response = await h.call("POST", "/v1/portfolios/" + portfolioId + "/projects", projectBody());
    expect(response.statusCode).toBe(201);
    const data = response.json<{ data: { accessClassification: string; status: string; permissions: Record<string, boolean> } }>().data;
    expect(data.accessClassification).toBe("restricted");
    expect(data.status).toBe("planned");
    expect(data.permissions).toEqual({ update: true, archive: true });
    expect(h.events().map((event) => event.action)).toContain("catalog.project_created");
  });

  it("rejects projects less restrictive than their portfolio", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h, { accessClassification: "private" });
    const response = await h.call("POST", "/v1/portfolios/" + portfolioId + "/projects", projectBody({ accessClassification: "internal" }));
    expect(response.statusCode).toBe(422);
    expect(response.json()).toMatchObject({ error: "DOMAIN_RULE_VIOLATION", reason: "classification_below_portfolio" });
  });

  it("does not accept projects in an archived portfolio", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h);
    await h.call("POST", "/v1/portfolios/" + portfolioId + "/archive");
    const response = await h.call("POST", "/v1/portfolios/" + portfolioId + "/projects", projectBody());
    expect(response.statusCode).toBe(422);
    expect(response.json()).toMatchObject({ reason: "portfolio_archived" });
  });

  it("keeps slugs unique per portfolio", async () => {
    const h = await harness();
    const first = await createPortfolio(h);
    const second = await createPortfolio(h, { name: "Portfolio Beta", slug: "portfolio-beta" });
    await createProject(h, first);
    const duplicate = await h.call("POST", "/v1/portfolios/" + first + "/projects", projectBody());
    expect(duplicate.statusCode).toBe(409);
    expect((await h.call("POST", "/v1/portfolios/" + second + "/projects", projectBody())).statusCode).toBe(201);
  });

  it("keeps private projects out of portfolio-wide reads", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h);
    const internalId = await createProject(h, portfolioId);
    const privateId = await createProject(h, portfolioId, { name: "Projeto Privado", slug: "projeto-privado", accessClassification: "private" });
    await revokeScope(h.grants, "project", privateId);

    const list = await h.call("GET", "/v1/portfolios/" + portfolioId + "/projects");
    expect(list.json<{ data: Array<{ id: string }> }>().data.map((item) => item.id)).toEqual([internalId]);
    expect((await h.call("GET", "/v1/projects/" + privateId)).statusCode).toBe(404);

    await revokeScope(h.grants, "project", internalId);
    expect((await h.call("GET", "/v1/projects/" + internalId)).statusCode).toBe(200);
    expect((await h.call("PATCH", "/v1/projects/" + internalId, { status: "active" })).statusCode).toBe(404);
  });

  it("scopes writes to the project's own grant", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h);
    const projectId = await createProject(h, portfolioId);
    await revokeScope(h.grants, "project", projectId);
    expect((await h.call("PATCH", "/v1/projects/" + projectId, { status: "active" })).statusCode).toBe(404);
    expect((await h.call("POST", "/v1/projects/" + projectId + "/archive")).statusCode).toBe(404);
  });

  it("updates and archives projects and then blocks further edits", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h);
    const projectId = await createProject(h, portfolioId);
    const update = await h.call("PATCH", "/v1/projects/" + projectId, { status: "active", description: "Em andamento" });
    expect(update.statusCode).toBe(200);
    expect(update.json<{ data: { status: string; description: string } }>().data).toMatchObject({ status: "active", description: "Em andamento" });
    expect((await h.call("POST", "/v1/projects/" + projectId + "/archive")).statusCode).toBe(200);
    expect((await h.call("PATCH", "/v1/projects/" + projectId, { status: "paused" })).statusCode).toBe(409);
    expect((await h.call("POST", "/v1/projects/" + projectId + "/archive")).statusCode).toBe(409);
    const actions = h.events().map((event) => event.action);
    expect(actions).toContain("catalog.project_updated");
    expect(actions).toContain("catalog.project_archived");
  });

  it("refuses to archive a portfolio that still has active projects", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h);
    const projectId = await createProject(h, portfolioId);
    const blocked = await h.call("POST", "/v1/portfolios/" + portfolioId + "/archive");
    expect(blocked.statusCode).toBe(422);
    expect(blocked.json()).toMatchObject({ reason: "has_active_projects" });
    await h.call("POST", "/v1/projects/" + projectId + "/archive");
    expect((await h.call("POST", "/v1/portfolios/" + portfolioId + "/archive")).statusCode).toBe(200);
  });

  it("blocks raising a portfolio classification above its active projects", async () => {
    const h = await harness();
    const portfolioId = await createPortfolio(h);
    const projectId = await createProject(h, portfolioId);
    const blocked = await h.call("PATCH", "/v1/portfolios/" + portfolioId, { accessClassification: "private" });
    expect(blocked.statusCode).toBe(422);
    expect(blocked.json()).toMatchObject({ reason: "project_classification_below_portfolio" });
    await h.call("POST", "/v1/projects/" + projectId + "/archive");
    expect((await h.call("PATCH", "/v1/portfolios/" + portfolioId, { accessClassification: "private" })).statusCode).toBe(200);
  });
});

describe("atomicity", () => {
  it("rolls back the portfolio and its grants when the audit cannot be written", async () => {
    const grants = new MemoryGrantStore();
    const auditStore = new ToggleAuditStore();
    const now = () => new Date("2026-12-11T12:00:00.000Z");
    const repo = new MemoryCatalogRepository(grants, auditStore, now);
    const service = createCatalogService({ repo, policy: createPolicyService({ grants }), now });
    auditStore.failing = true;
    await expect(service.createPortfolio({ principalId: OWNER_ID, correlationId: randomUUID() }, portfolioBody())).rejects.toThrow();
    expect(repo.size()).toEqual({ portfolios: 0, projects: 0 });
    expect(await grants.listForPrincipal(OWNER_ID, { includeRevoked: true })).toHaveLength(0);
  });
});
