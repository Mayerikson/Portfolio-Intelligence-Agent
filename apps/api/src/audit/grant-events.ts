import type { AccessGrant } from "../policy/types.js";
import type { AuditInput } from "./types.js";

export function grantCreatedInput(grant: AccessGrant, actorId: string, correlationId: string): AuditInput {
  return {
    correlationId,
    actorId,
    action: "grant.created",
    result: "success",
    reason: "granted",
    target: { type: "grant", id: grant.id },
    scope: { type: grant.scope.type, id: grant.scope.id },
    metadata: { subjectId: grant.principalId, grantedActions: grant.actions.join(",") }
  };
}

export function grantRevokedInput(grant: AccessGrant, actorId: string, correlationId: string): AuditInput {
  return {
    correlationId,
    actorId,
    action: "grant.revoked",
    result: "success",
    reason: "revoked",
    target: { type: "grant", id: grant.id },
    scope: { type: grant.scope.type, id: grant.scope.id },
    metadata: { subjectId: grant.principalId, grantedActions: grant.actions.join(",") }
  };
}
