import { randomUUID } from "node:crypto";
import {
  CreatePortfolioSchema,
  CreateProjectSchema,
  UpdatePortfolioSchema,
  UpdateProjectSchema,
  type Action,
  type PortfolioView,
  type ProjectView
} from "@pia/contracts";
import { grantCreatedInput } from "../audit/grant-events.js";
import type { AuditInput } from "../audit/types.js";
import type { AccessGrant } from "../policy/types.js";
import type { PolicyService } from "../policy/policy-service.js";
import { isAtLeast } from "./classification.js";
import { CatalogError } from "./errors.js";
import type { CatalogRepository, CatalogWriter, PortfolioRecord, ProjectRecord, RequestContext } from "./types.js";

const PORTFOLIO_CREATOR_ACTIONS: Action[] = ["portfolio:read", "portfolio:update", "portfolio:archive", "project:create", "project:read"];
const PROJECT_CREATOR_ACTIONS: Action[] = ["project:read", "project:update", "project:archive"];

export interface CatalogServiceDeps {
  repo: CatalogRepository;
  policy: PolicyService;
  now: () => Date;
}

function changedList(fields: string[]): string {
  return fields.join(",");
}

export function createCatalogService(deps: CatalogServiceDeps) {
  const { repo, policy, now } = deps;

  async function capabilities(principalId: string) {
    const principal = { id: principalId, kind: "user" as const, displayName: "caller", status: "active" as const };
    const [portfolioUpdate, portfolioArchive, projectCreate, projectUpdate, projectArchive] = await Promise.all([
      policy.scopesFor(principal, "portfolio:update"),
      policy.scopesFor(principal, "portfolio:archive"),
      policy.scopesFor(principal, "project:create"),
      policy.scopesFor(principal, "project:update"),
      policy.scopesFor(principal, "project:archive")
    ]);
    return {
      portfolioUpdate: new Set(portfolioUpdate.portfolioIds),
      portfolioArchive: new Set(portfolioArchive.portfolioIds),
      projectCreate: new Set(projectCreate.portfolioIds),
      projectUpdate: new Set(projectUpdate.projectIds),
      projectArchive: new Set(projectArchive.projectIds)
    };
  }

  type Capabilities = Awaited<ReturnType<typeof capabilities>>;

  function portfolioView(record: PortfolioRecord, caps: Capabilities): PortfolioView {
    const open = record.archivedAt === null;
    return {
      id: record.id,
      name: record.name,
      slug: record.slug,
      description: record.description,
      ownerId: record.ownerId,
      status: record.status,
      purpose: record.purpose,
      accessClassification: record.accessClassification,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
      archivedAt: record.archivedAt ? record.archivedAt.toISOString() : null,
      permissions: {
        update: open && caps.portfolioUpdate.has(record.id),
        archive: open && caps.portfolioArchive.has(record.id),
        createProject: open && caps.projectCreate.has(record.id)
      }
    };
  }

  function projectView(record: ProjectRecord, caps: Capabilities): ProjectView {
    const open = record.archivedAt === null;
    return {
      id: record.id,
      portfolioId: record.portfolioId,
      name: record.name,
      slug: record.slug,
      description: record.description,
      ownerId: record.ownerId,
      status: record.status,
      purpose: record.purpose,
      accessClassification: record.accessClassification,
      createdAt: record.createdAt.toISOString(),
      updatedAt: record.updatedAt.toISOString(),
      archivedAt: record.archivedAt ? record.archivedAt.toISOString() : null,
      permissions: {
        update: open && caps.projectUpdate.has(record.id),
        archive: open && caps.projectArchive.has(record.id)
      }
    };
  }

  function newGrant(principalId: string, scope: AccessGrant["scope"], actions: Action[], at: Date): AccessGrant {
    return { id: randomUUID(), principalId, scope, actions, grantedBy: principalId, grantedAt: at, revokedAt: null };
  }

  async function recordGrant(tx: CatalogWriter, ctx: RequestContext, grant: AccessGrant): Promise<void> {
    await tx.createGrants([grant]);
    await tx.audit(grantCreatedInput(grant, ctx.principalId, ctx.correlationId));
  }

  function catalogAudit(ctx: RequestContext, action: AuditInput["action"], reason: string, target: { type: string; id: string }, fields: string[]): AuditInput {
    return {
      correlationId: ctx.correlationId,
      actorId: ctx.principalId,
      action,
      result: "success",
      reason,
      target,
      scope: target,
      metadata: { changedFields: changedList(fields) }
    };
  }

  return {
    async listPortfolios(ctx: RequestContext, includeArchived: boolean): Promise<PortfolioView[]> {
      const principal = { id: ctx.principalId, kind: "user" as const, displayName: "caller", status: "active" as const };
      const scopes = await policy.scopesFor(principal, "portfolio:read");
      const records = await repo.read.listPortfolios(scopes.portfolioIds, includeArchived);
      const caps = await capabilities(ctx.principalId);
      return records.map((record) => portfolioView(record, caps));
    },

    async getPortfolio(ctx: RequestContext, id: string): Promise<PortfolioView> {
      const record = await repo.read.findPortfolio(id);
      if (!record) throw new CatalogError("NOT_FOUND", "portfolio_not_found");
      return portfolioView(record, await capabilities(ctx.principalId));
    },

    async createPortfolio(ctx: RequestContext, input: unknown): Promise<PortfolioView> {
      const parsed = CreatePortfolioSchema.safeParse(input);
      if (!parsed.success) throw new CatalogError("VALIDATION_ERROR", "invalid_payload");
      const at = now();
      const record: PortfolioRecord = {
        id: randomUUID(),
        name: parsed.data.name,
        slug: parsed.data.slug,
        description: parsed.data.description ?? null,
        ownerId: ctx.principalId,
        status: "active",
        purpose: parsed.data.purpose,
        accessClassification: parsed.data.accessClassification,
        createdAt: at,
        updatedAt: at,
        archivedAt: null
      };
      await repo.transaction(async (tx) => {
        await tx.insertPortfolio(record);
        await recordGrant(tx, ctx, newGrant(ctx.principalId, { type: "portfolio", id: record.id }, PORTFOLIO_CREATOR_ACTIONS, at));
        await tx.audit(catalogAudit(ctx, "catalog.portfolio_created", "created", { type: "portfolio", id: record.id }, ["name", "slug", "purpose", "accessClassification"]));
      });
      return portfolioView(record, await capabilities(ctx.principalId));
    },

    async updatePortfolio(ctx: RequestContext, id: string, input: unknown): Promise<PortfolioView> {
      const parsed = UpdatePortfolioSchema.safeParse(input);
      if (!parsed.success) throw new CatalogError("VALIDATION_ERROR", "invalid_payload");
      const patch = parsed.data;
      const saved = await repo.transaction(async (tx) => {
        const current = await tx.findPortfolio(id);
        if (!current) throw new CatalogError("NOT_FOUND", "portfolio_not_found");
        if (current.archivedAt !== null) throw new CatalogError("CONFLICT", "portfolio_archived");

        const next: PortfolioRecord = { ...current };
        const changed: string[] = [];
        if (patch.name !== undefined && patch.name !== current.name) { next.name = patch.name; changed.push("name"); }
        if (patch.description !== undefined) {
          const description = patch.description === "" ? null : patch.description;
          if (description !== current.description) { next.description = description; changed.push("description"); }
        }
        if (patch.purpose !== undefined && patch.purpose !== current.purpose) { next.purpose = patch.purpose; changed.push("purpose"); }
        if (patch.status !== undefined && patch.status !== current.status) { next.status = patch.status; changed.push("status"); }
        if (patch.accessClassification !== undefined && patch.accessClassification !== current.accessClassification) {
          const projects = await tx.listProjects(id, { mode: "all" });
          const violates = projects.some((project) => project.archivedAt === null && !isAtLeast(project.accessClassification, patch.accessClassification as typeof current.accessClassification));
          if (violates) throw new CatalogError("DOMAIN_RULE_VIOLATION", "project_classification_below_portfolio");
          next.accessClassification = patch.accessClassification;
          changed.push("accessClassification");
        }
        if (changed.length === 0) return current;

        next.updatedAt = now();
        await tx.updatePortfolio(next);
        await tx.audit(catalogAudit(ctx, "catalog.portfolio_updated", "updated", { type: "portfolio", id }, changed));
        return next;
      });
      return portfolioView(saved, await capabilities(ctx.principalId));
    },

    async archivePortfolio(ctx: RequestContext, id: string): Promise<PortfolioView> {
      const saved = await repo.transaction(async (tx) => {
        const current = await tx.findPortfolio(id);
        if (!current) throw new CatalogError("NOT_FOUND", "portfolio_not_found");
        if (current.archivedAt !== null) throw new CatalogError("CONFLICT", "already_archived");
        const projects = await tx.listProjects(id, { mode: "all" });
        if (projects.some((project) => project.archivedAt === null)) throw new CatalogError("DOMAIN_RULE_VIOLATION", "has_active_projects");
        const at = now();
        const next: PortfolioRecord = { ...current, status: "archived", archivedAt: at, updatedAt: at };
        await tx.updatePortfolio(next);
        await tx.audit(catalogAudit(ctx, "catalog.portfolio_archived", "archived", { type: "portfolio", id }, ["status"]));
        return next;
      });
      return portfolioView(saved, await capabilities(ctx.principalId));
    },

    async listProjects(ctx: RequestContext, portfolioId: string, includeArchived: boolean): Promise<ProjectView[]> {
      const principal = { id: ctx.principalId, kind: "user" as const, displayName: "caller", status: "active" as const };
      const scopes = await policy.scopesFor(principal, "project:read");
      const viaPortfolio = scopes.portfolioIds.includes(portfolioId);
      if (!viaPortfolio && scopes.projectIds.length === 0) return [];
      const records = await repo.read.listProjects(portfolioId, { mode: "scoped", viaPortfolio, projectIds: scopes.projectIds });
      const caps = await capabilities(ctx.principalId);
      return records.filter((record) => includeArchived || record.archivedAt === null).map((record) => projectView(record, caps));
    },

    async getProject(ctx: RequestContext, id: string): Promise<ProjectView> {
      const record = await repo.read.findProject(id);
      if (!record) throw new CatalogError("NOT_FOUND", "project_not_found");
      return projectView(record, await capabilities(ctx.principalId));
    },

    async createProject(ctx: RequestContext, portfolioId: string, input: unknown): Promise<ProjectView> {
      const parsed = CreateProjectSchema.safeParse(input);
      if (!parsed.success) throw new CatalogError("VALIDATION_ERROR", "invalid_payload");
      const at = now();
      const record = await repo.transaction(async (tx) => {
        const portfolio = await tx.findPortfolio(portfolioId);
        if (!portfolio) throw new CatalogError("NOT_FOUND", "portfolio_not_found");
        if (portfolio.archivedAt !== null) throw new CatalogError("DOMAIN_RULE_VIOLATION", "portfolio_archived");
        const classification = parsed.data.accessClassification ?? portfolio.accessClassification;
        if (!isAtLeast(classification, portfolio.accessClassification)) throw new CatalogError("DOMAIN_RULE_VIOLATION", "classification_below_portfolio");
        const created: ProjectRecord = {
          id: randomUUID(),
          portfolioId,
          name: parsed.data.name,
          slug: parsed.data.slug,
          description: parsed.data.description ?? null,
          ownerId: ctx.principalId,
          status: parsed.data.status ?? "planned",
          purpose: parsed.data.purpose,
          accessClassification: classification,
          createdAt: at,
          updatedAt: at,
          archivedAt: null
        };
        await tx.insertProject(created);
        await recordGrant(tx, ctx, newGrant(ctx.principalId, { type: "project", id: created.id }, PROJECT_CREATOR_ACTIONS, at));
        await tx.audit(catalogAudit(ctx, "catalog.project_created", "created", { type: "project", id: created.id }, ["name", "slug", "purpose", "accessClassification"]));
        return created;
      });
      return projectView(record, await capabilities(ctx.principalId));
    },

    async updateProject(ctx: RequestContext, id: string, input: unknown): Promise<ProjectView> {
      const parsed = UpdateProjectSchema.safeParse(input);
      if (!parsed.success) throw new CatalogError("VALIDATION_ERROR", "invalid_payload");
      const patch = parsed.data;
      const saved = await repo.transaction(async (tx) => {
        const current = await tx.findProject(id);
        if (!current) throw new CatalogError("NOT_FOUND", "project_not_found");
        if (current.archivedAt !== null) throw new CatalogError("CONFLICT", "project_archived");

        const next: ProjectRecord = { ...current };
        const changed: string[] = [];
        if (patch.name !== undefined && patch.name !== current.name) { next.name = patch.name; changed.push("name"); }
        if (patch.description !== undefined) {
          const description = patch.description === "" ? null : patch.description;
          if (description !== current.description) { next.description = description; changed.push("description"); }
        }
        if (patch.purpose !== undefined && patch.purpose !== current.purpose) { next.purpose = patch.purpose; changed.push("purpose"); }
        if (patch.status !== undefined && patch.status !== current.status) { next.status = patch.status; changed.push("status"); }
        if (patch.accessClassification !== undefined && patch.accessClassification !== current.accessClassification) {
          const portfolio = await tx.findPortfolio(current.portfolioId);
          if (!portfolio) throw new CatalogError("NOT_FOUND", "portfolio_not_found");
          if (!isAtLeast(patch.accessClassification, portfolio.accessClassification)) throw new CatalogError("DOMAIN_RULE_VIOLATION", "classification_below_portfolio");
          next.accessClassification = patch.accessClassification;
          changed.push("accessClassification");
        }
        if (changed.length === 0) return current;

        next.updatedAt = now();
        await tx.updateProject(next);
        await tx.audit(catalogAudit(ctx, "catalog.project_updated", "updated", { type: "project", id }, changed));
        return next;
      });
      return projectView(saved, await capabilities(ctx.principalId));
    },

    async archiveProject(ctx: RequestContext, id: string): Promise<ProjectView> {
      const saved = await repo.transaction(async (tx) => {
        const current = await tx.findProject(id);
        if (!current) throw new CatalogError("NOT_FOUND", "project_not_found");
        if (current.archivedAt !== null) throw new CatalogError("CONFLICT", "already_archived");
        const at = now();
        const next: ProjectRecord = { ...current, status: "archived", archivedAt: at, updatedAt: at };
        await tx.updateProject(next);
        await tx.audit(catalogAudit(ctx, "catalog.project_archived", "archived", { type: "project", id }, ["status"]));
        return next;
      });
      return projectView(saved, await capabilities(ctx.principalId));
    }
  };
}

export type CatalogService = ReturnType<typeof createCatalogService>;
