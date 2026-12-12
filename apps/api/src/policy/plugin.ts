import { randomUUID } from "node:crypto";
import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import type { AuditService } from "../audit/audit-service.js";
import { createPolicyService, type PolicyService } from "./policy-service.js";
import type { DecisionRecorder, PolicyOptions } from "./types.js";

export type ResourceResolver = (request: FastifyRequest) => Promise<unknown> | unknown;

declare module "fastify" {
  interface FastifyInstance {
    policy: PolicyService;
    authorize: (action: string, resolveResource: ResourceResolver) => (request: FastifyRequest, reply: FastifyReply) => Promise<unknown>;
  }
}

export function registerPolicy(app: FastifyInstance, options: PolicyOptions, audit: AuditService): void {
  const recorder: DecisionRecorder = async (event, context) => {
    const reference = event.resourceType && event.resourceId ? { type: event.resourceType, id: event.resourceId } : null;
    await audit.record({
      correlationId: context.correlationId ?? randomUUID(),
      actorId: event.principalId,
      action: "authz.decision",
      result: event.effect,
      reason: event.reason,
      target: reference,
      scope: reference,
      metadata: { requestedAction: event.action }
    });
  };

  const policy = createPolicyService({ ...options, recorder });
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

      const decision = await policy.decide(principal, action, resource, { correlationId: request.id });
      if (decision.reason === "audit_unavailable") return reply.code(503).send({ error: "UNAVAILABLE" });
      if (decision.effect !== "allow") return reply.code(404).send({ error: "NOT_FOUND" });
      return undefined;
    };
  });
}
