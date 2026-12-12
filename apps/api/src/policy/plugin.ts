import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { createPolicyService, type PolicyService } from "./policy-service.js";
import type { PolicyOptions } from "./types.js";

export type ResourceResolver = (request: FastifyRequest) => Promise<unknown> | unknown;

declare module "fastify" {
  interface FastifyInstance {
    policy: PolicyService;
    authorize: (action: string, resolveResource: ResourceResolver) => (request: FastifyRequest, reply: FastifyReply) => Promise<unknown>;
  }
}

export function registerPolicy(app: FastifyInstance, options: PolicyOptions): void {
  const policy = createPolicyService(options);
  app.decorate("policy", policy);

  app.decorate("authorize", (action: string, resolveResource: ResourceResolver) => {
    return async (request: FastifyRequest, reply: FastifyReply) => {
      const principal = request.principal;
      if (!principal) return reply.code(401).send({ error: "UNAUTHENTICATED" });

      let resource: unknown = null;
      try {
        resource = await resolveResource(request);
      } catch {
        resource = null;
      }

      const decision = await policy.decide(principal, action, resource);
      if (decision.effect !== "allow") return reply.code(404).send({ error: "NOT_FOUND" });
      return undefined;
    };
  });
}
