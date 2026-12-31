import { CommitOutcomeUnknownError } from "./database.js";
import { randomUUID } from "node:crypto";
import Fastify, { LogController, type FastifyInstance, type FastifyServerOptions } from "fastify";
import { HealthResponseSchema } from "@pia/contracts";
import { createAuditService, type AuditService } from "./audit/audit-service.js";
import { MemoryAuditStore } from "./audit/memory-store.js";
import type { AuditStore } from "./audit/types.js";
import { registerAuth } from "./auth/plugin.js";
import { registerCatalog } from "./catalog/plugin.js";
import type { CatalogRepository } from "./catalog/types.js";
import type { AuthOptions } from "./auth/types.js";
import { MemoryGrantStore } from "./policy/memory-store.js";
import { registerPolicy } from "./policy/plugin.js";
import type { PolicyOptions } from "./policy/types.js";

declare module "fastify" {
  interface FastifyInstance {
    audit: AuditService;
  }
}

export interface BuildAppOptions {
  healthProbe: () => Promise<void>;
  logger?: FastifyServerOptions["logger"];
  auth?: AuthOptions;
  policy?: PolicyOptions;
  audit?: { store: AuditStore };
  catalog?: { repository: CatalogRepository };
}

export function buildApp(options: BuildAppOptions): FastifyInstance {
  const app = Fastify({
    logger: options.logger ?? false,
    logController: new LogController({ disableRequestLogging: true }),
    bodyLimit: 1_048_576,
    genReqId: () => randomUUID(),
    requestIdHeader: false
  });

  app.setErrorHandler((error, request, reply) => {
    if (error instanceof CommitOutcomeUnknownError) {
      request.log.warn({ event: "postgres.commit_outcome_unknown" }, "Database commit could not be confirmed");
      return reply.code(503).send({ error: "COMMIT_OUTCOME_UNKNOWN" });
    }
    return reply.send(error);
  });

  app.addHook("onSend", async (request, reply, payload) => {
    reply.header("x-correlation-id", request.id);
    return payload;
  });

  app.get("/health/live", async (_request, reply) => {
    const response = HealthResponseSchema.parse({ status: "ok", service: "pia-api" });
    return reply.code(200).send(response);
  });

  app.get("/health/ready", async (_request, reply) => {
    try {
      await options.healthProbe();
      const response = HealthResponseSchema.parse({ status: "ready", service: "pia-api" });
      return reply.code(200).send(response);
    } catch {
      const response = HealthResponseSchema.parse({ status: "not_ready", service: "pia-api" });
      return reply.code(503).send(response);
    }
  });

  if (options.auth) {
    const audit = createAuditService({
      store: options.audit?.store ?? new MemoryAuditStore(),
      now: options.auth.now ?? (() => new Date())
    });
    app.decorate("audit", audit);
    registerAuth(app, options.auth, audit);
    registerPolicy(app, options.policy ?? { grants: new MemoryGrantStore() }, audit);
    if (options.catalog) registerCatalog(app, options.catalog.repository, options.auth.now ?? (() => new Date()));
  }

  return app;
}
