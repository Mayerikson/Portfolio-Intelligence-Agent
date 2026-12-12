import Fastify, { LogController, type FastifyInstance, type FastifyServerOptions } from "fastify";
import { HealthResponseSchema } from "@pia/contracts";
import { registerAuth } from "./auth/plugin.js";
import type { AuthOptions } from "./auth/types.js";
import { MemoryGrantStore } from "./policy/memory-store.js";
import { registerPolicy } from "./policy/plugin.js";
import type { PolicyOptions } from "./policy/types.js";

export interface BuildAppOptions {
  healthProbe: () => Promise<void>;
  logger?: FastifyServerOptions["logger"];
  auth?: AuthOptions;
  policy?: PolicyOptions;
}

export function buildApp(options: BuildAppOptions): FastifyInstance {
  const app = Fastify({
    logger: options.logger ?? false,
    logController: new LogController({ disableRequestLogging: true }),
    bodyLimit: 1_048_576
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
    registerAuth(app, options.auth);
    registerPolicy(app, options.policy ?? { grants: new MemoryGrantStore() });
  }

  return app;
}
