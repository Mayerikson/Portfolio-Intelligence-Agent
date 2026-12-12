import { z } from "zod";

export const WORKSPACE_ID = "00000000-0000-4000-8000-0000000000ff" as const;

export const AccessClassificationSchema = z.enum(["internal", "restricted", "private"]);
export type AccessClassification = z.infer<typeof AccessClassificationSchema>;

export const ActionSchema = z.enum([
  "portfolio:create",
  "portfolio:read",
  "portfolio:update",
  "portfolio:archive",
  "project:create",
  "project:read",
  "project:update",
  "project:archive"
]);
export type Action = z.infer<typeof ActionSchema>;

export const ScopeSchema = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("workspace"), id: z.literal(WORKSPACE_ID) }),
  z.strictObject({ type: z.literal("portfolio"), id: z.uuid() }),
  z.strictObject({ type: z.literal("project"), id: z.uuid() })
]);
export type Scope = z.infer<typeof ScopeSchema>;

export const ResourceRefSchema = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("workspace"), id: z.literal(WORKSPACE_ID) }),
  z.strictObject({ type: z.literal("portfolio"), id: z.uuid() }),
  z.strictObject({
    type: z.literal("project"),
    id: z.uuid(),
    portfolioId: z.uuid(),
    classification: AccessClassificationSchema
  })
]);
export type ResourceRef = z.infer<typeof ResourceRefSchema>;

export const GrantSchema = z.object({
  id: z.uuid(),
  principalId: z.uuid(),
  scope: ScopeSchema,
  actions: z.array(ActionSchema).min(1),
  grantedBy: z.uuid(),
  grantedAt: z.iso.datetime(),
  revokedAt: z.iso.datetime().nullable()
});
export type GrantView = z.infer<typeof GrantSchema>;

export const DecisionSchema = z.object({
  effect: z.enum(["allow", "deny"]),
  reason: z.enum(["granted", "inherited_portfolio_grant", "no_principal", "invalid_request", "no_grant", "policy_error", "audit_unavailable"])
});
export type Decision = z.infer<typeof DecisionSchema>;
