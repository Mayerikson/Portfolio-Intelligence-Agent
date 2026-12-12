import {
  ActionSchema,
  ResourceRefSchema,
  type Action,
  type Decision,
  type ResourceRef,
  type Scope
} from "@pia/contracts";
import type { AccessGrant, AuthorizedScopes, DecisionContext, DecisionEvent, PolicyOptions, PolicyPrincipal } from "./types.js";

function deny(reason: Decision["reason"]): Decision {
  return { effect: "deny", reason };
}

function requiredScope(action: Action, resource: ResourceRef): Scope | null {
  switch (action) {
    case "portfolio:create":
      return resource.type === "workspace" ? { type: "workspace", id: resource.id } : null;
    case "portfolio:read":
    case "portfolio:update":
    case "portfolio:archive":
    case "project:create":
      return resource.type === "portfolio" ? { type: "portfolio", id: resource.id } : null;
    case "project:read":
    case "project:update":
    case "project:archive":
      return resource.type === "project" ? { type: "project", id: resource.id } : null;
    default:
      return null;
  }
}

function matches(grant: AccessGrant, scope: Scope, action: Action): boolean {
  return grant.scope.type === scope.type && grant.scope.id === scope.id && grant.actions.includes(action);
}

export function createPolicyService(options: PolicyOptions) {
  async function activeGrants(principalId: string): Promise<AccessGrant[]> {
    const grants = await options.grants.listForPrincipal(principalId, { includeRevoked: false });
    return grants.filter((grant) => grant.revokedAt === null && grant.principalId === principalId);
  }

  async function evaluate(principal: PolicyPrincipal, action: unknown, resource: unknown): Promise<Decision> {
    try {
      if (!principal || principal.status !== "active") return deny("no_principal");
      const parsedAction = ActionSchema.safeParse(action);
      const parsedResource = ResourceRefSchema.safeParse(resource);
      if (!parsedAction.success || !parsedResource.success) return deny("invalid_request");

      const scope = requiredScope(parsedAction.data, parsedResource.data);
      if (!scope) return deny("invalid_request");

      const grants = await activeGrants(principal.id);
      if (grants.some((grant) => matches(grant, scope, parsedAction.data))) {
        return { effect: "allow", reason: "granted" };
      }

      const target = parsedResource.data;
      if (parsedAction.data === "project:read" && target.type === "project" && target.classification === "internal") {
        const portfolioScope: Scope = { type: "portfolio", id: target.portfolioId };
        if (grants.some((grant) => matches(grant, portfolioScope, "project:read"))) {
          return { effect: "allow", reason: "inherited_portfolio_grant" };
        }
      }

      return deny("no_grant");
    } catch {
      return deny("policy_error");
    }
  }

  return {
    async decide(
      principal: PolicyPrincipal,
      action: unknown,
      resource: unknown,
      context: DecisionContext = { correlationId: null }
    ): Promise<Decision> {
      let decision = await evaluate(principal, action, resource);
      const parsedResource = ResourceRefSchema.safeParse(resource);
      const buildEvent = (current: Decision): DecisionEvent => ({
        principalId: principal?.id ?? null,
        action: typeof action === "string" ? action : "invalid",
        resourceType: parsedResource.success ? parsedResource.data.type : null,
        resourceId: parsedResource.success ? parsedResource.data.id : null,
        effect: current.effect,
        reason: current.reason
      });

      if (options.recorder) {
        try {
          await options.recorder(buildEvent(decision), context);
        } catch {
          // Fail closed: an allow that cannot be audited is not an allow.
          if (decision.effect === "allow") decision = deny("audit_unavailable");
        }
      }

      if (options.onDecision) {
        try {
          options.onDecision(buildEvent(decision));
        } catch {
          // A failing listener must never change the authorization outcome.
        }
      }
      return decision;
    },

    async scopesFor(principal: PolicyPrincipal, action: unknown): Promise<AuthorizedScopes> {
      const empty: AuthorizedScopes = { workspace: false, portfolioIds: [], projectIds: [] };
      try {
        if (!principal || principal.status !== "active") return empty;
        const parsedAction = ActionSchema.safeParse(action);
        if (!parsedAction.success) return empty;
        const grants = (await activeGrants(principal.id)).filter((grant) => grant.actions.includes(parsedAction.data));
        return {
          workspace: grants.some((grant) => grant.scope.type === "workspace"),
          portfolioIds: grants.filter((grant) => grant.scope.type === "portfolio").map((grant) => grant.scope.id),
          projectIds: grants.filter((grant) => grant.scope.type === "project").map((grant) => grant.scope.id)
        };
      } catch {
        return empty;
      }
    }
  };
}

export type PolicyService = ReturnType<typeof createPolicyService>;
