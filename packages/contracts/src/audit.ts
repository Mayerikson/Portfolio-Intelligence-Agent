import { z } from "zod";

export const AuditActionSchema = z.enum([
  "auth.login",
  "auth.logout",
  "auth.session_rejected",
  "authz.decision",
  "grant.created",
  "grant.revoked",
  "audit.purged",
  "catalog.portfolio_created",
  "catalog.portfolio_updated",
  "catalog.portfolio_archived",
  "catalog.project_created",
  "catalog.project_updated",
  "catalog.project_archived"
]);
export type AuditAction = z.infer<typeof AuditActionSchema>;

export const AuditResultSchema = z.enum(["success", "failure", "allow", "deny"]);
export type AuditResult = z.infer<typeof AuditResultSchema>;

export const AuditReasonSchema = z.string().regex(/^[a-z0-9_]{1,64}$/);

export const AuditRefSchema = z.strictObject({
  type: z.string().regex(/^[a-z_]{1,32}$/),
  id: z.uuid()
});
export type AuditRef = z.infer<typeof AuditRefSchema>;

export const AuditMetadataSchema = z.record(z.string(), z.union([z.string().max(120), z.number(), z.boolean()]));

export const AuditEventInputSchema = z.strictObject({
  correlationId: z.uuid(),
  actorId: z.uuid().nullable(),
  action: AuditActionSchema,
  result: AuditResultSchema,
  reason: AuditReasonSchema,
  target: AuditRefSchema.nullable(),
  scope: AuditRefSchema.nullable(),
  metadata: AuditMetadataSchema
});

export const AuditEventSchema = AuditEventInputSchema.extend({
  id: z.uuid(),
  occurredAt: z.iso.datetime()
});
export type AuditEventView = z.infer<typeof AuditEventSchema>;
