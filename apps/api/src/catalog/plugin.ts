import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { WORKSPACE_ID } from "@pia/contracts";
import { CatalogError, ERROR_STATUS } from "./errors.js";
import { createCatalogService } from "./service.js";
import type { CatalogRepository, RequestContext } from "./types.js";

const isUuid = (value: unknown): boolean => z.uuid().safeParse(value).success;

export function registerCatalog(app: FastifyInstance, repo: CatalogRepository, now: () => Date): void {
  const service = createCatalogService({ repo, policy: app.policy, now });

  const contextOf = (request: FastifyRequest): RequestContext | null =>
    request.principal ? { principalId: request.principal.id, correlationId: request.id } : null;

  async function respond(request: FastifyRequest, reply: FastifyReply, status: number, work: (ctx: RequestContext) => Promise<unknown>) {
    const ctx = contextOf(request);
    if (!ctx) return reply.code(401).send({ error: "UNAUTHENTICATED" });
    try {
      const data = await work(ctx);
      return reply.code(status).send({ data });
    } catch (error) {
      if (error instanceof CatalogError) return reply.code(ERROR_STATUS[error.code]).send({ error: error.code, reason: error.reason });
      throw error;
    }
  }

  const portfolioIdOf = (request: FastifyRequest): string => (request.params as { portfolioId: string }).portfolioId;
  const projectIdOf = (request: FastifyRequest): string => (request.params as { projectId: string }).projectId;

  const workspaceResource = () => ({ type: "workspace", id: WORKSPACE_ID });
  const portfolioResource = (request: FastifyRequest) => ({ type: "portfolio", id: portfolioIdOf(request) });
  const projectResource = async (request: FastifyRequest) => {
    const id = projectIdOf(request);
    if (!isUuid(id)) return null;
    const record = await repo.read.findProject(id);
    return record ? { type: "project", id: record.id, portfolioId: record.portfolioId, classification: record.accessClassification } : null;
  };

  const includeArchived = (request: FastifyRequest): boolean => (request.query as { includeArchived?: string }).includeArchived === "true";

  app.get("/v1/portfolios", { preHandler: app.authenticate }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.listPortfolios(ctx, includeArchived(request)))
  );

  app.post("/v1/portfolios", { preHandler: [app.authenticate, app.authorize("portfolio:create", workspaceResource)] }, (request, reply) =>
    respond(request, reply, 201, (ctx) => service.createPortfolio(ctx, request.body))
  );

  app.get("/v1/portfolios/:portfolioId", { preHandler: [app.authenticate, app.authorize("portfolio:read", portfolioResource)] }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.getPortfolio(ctx, portfolioIdOf(request)))
  );

  app.patch("/v1/portfolios/:portfolioId", { preHandler: [app.authenticate, app.authorize("portfolio:update", portfolioResource)] }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.updatePortfolio(ctx, portfolioIdOf(request), request.body))
  );

  app.post("/v1/portfolios/:portfolioId/archive", { preHandler: [app.authenticate, app.authorize("portfolio:archive", portfolioResource)] }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.archivePortfolio(ctx, portfolioIdOf(request)))
  );

  app.get("/v1/portfolios/:portfolioId/projects", { preHandler: app.authenticate }, (request, reply) => {
    const portfolioId = portfolioIdOf(request);
    if (!isUuid(portfolioId)) return reply.code(404).send({ error: "NOT_FOUND", reason: "portfolio_not_found" });
    return respond(request, reply, 200, (ctx) => service.listProjects(ctx, portfolioId, includeArchived(request)));
  });

  app.post("/v1/portfolios/:portfolioId/projects", { preHandler: [app.authenticate, app.authorize("project:create", portfolioResource)] }, (request, reply) =>
    respond(request, reply, 201, (ctx) => service.createProject(ctx, portfolioIdOf(request), request.body))
  );

  app.get("/v1/projects/:projectId", { preHandler: [app.authenticate, app.authorize("project:read", projectResource)] }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.getProject(ctx, projectIdOf(request)))
  );

  app.patch("/v1/projects/:projectId", { preHandler: [app.authenticate, app.authorize("project:update", projectResource)] }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.updateProject(ctx, projectIdOf(request), request.body))
  );

  app.post("/v1/projects/:projectId/archive", { preHandler: [app.authenticate, app.authorize("project:archive", projectResource)] }, (request, reply) =>
    respond(request, reply, 200, (ctx) => service.archiveProject(ctx, projectIdOf(request)))
  );
}
