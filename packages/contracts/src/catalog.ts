import { z } from "zod";
import { AccessClassificationSchema } from "./policy.js";

export const PortfolioStatusSchema = z.enum(["active", "paused", "archived"]);
export type PortfolioStatus = z.infer<typeof PortfolioStatusSchema>;

export const ProjectStatusSchema = z.enum(["planned", "active", "paused", "completed", "archived"]);
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

export const SlugSchema = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

const NameSchema = z.string().trim().min(3).max(120);
const PurposeSchema = z.string().trim().min(10).max(1000);
const DescriptionSchema = z.string().trim().max(2000);
const EditableProjectStatusSchema = z.enum(["planned", "active", "paused", "completed"]);

export const CreatePortfolioSchema = z.strictObject({
  name: NameSchema,
  slug: SlugSchema,
  description: DescriptionSchema.optional(),
  purpose: PurposeSchema,
  accessClassification: AccessClassificationSchema
});
export type CreatePortfolioInput = z.infer<typeof CreatePortfolioSchema>;

export const UpdatePortfolioSchema = z
  .strictObject({
    name: NameSchema.optional(),
    description: DescriptionSchema.nullable().optional(),
    purpose: PurposeSchema.optional(),
    accessClassification: AccessClassificationSchema.optional(),
    status: z.enum(["active", "paused"]).optional()
  })
  .refine((value) => Object.keys(value).length > 0, { message: "empty_update" });
export type UpdatePortfolioInput = z.infer<typeof UpdatePortfolioSchema>;

export const CreateProjectSchema = z.strictObject({
  name: NameSchema,
  slug: SlugSchema,
  description: DescriptionSchema.optional(),
  purpose: PurposeSchema,
  accessClassification: AccessClassificationSchema.optional(),
  status: EditableProjectStatusSchema.optional()
});
export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;

export const UpdateProjectSchema = z
  .strictObject({
    name: NameSchema.optional(),
    description: DescriptionSchema.nullable().optional(),
    purpose: PurposeSchema.optional(),
    accessClassification: AccessClassificationSchema.optional(),
    status: EditableProjectStatusSchema.optional()
  })
  .refine((value) => Object.keys(value).length > 0, { message: "empty_update" });
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;

export const PortfolioViewSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  ownerId: z.uuid(),
  status: PortfolioStatusSchema,
  purpose: z.string(),
  accessClassification: AccessClassificationSchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  archivedAt: z.iso.datetime().nullable(),
  permissions: z.object({ update: z.boolean(), archive: z.boolean(), createProject: z.boolean() })
});
export type PortfolioView = z.infer<typeof PortfolioViewSchema>;

export const ProjectViewSchema = z.object({
  id: z.uuid(),
  portfolioId: z.uuid(),
  name: z.string(),
  slug: z.string(),
  description: z.string().nullable(),
  ownerId: z.uuid(),
  status: ProjectStatusSchema,
  purpose: z.string(),
  accessClassification: AccessClassificationSchema,
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
  archivedAt: z.iso.datetime().nullable(),
  permissions: z.object({ update: z.boolean(), archive: z.boolean() })
});
export type ProjectView = z.infer<typeof ProjectViewSchema>;

export const ApiErrorSchema = z.object({
  error: z.enum(["VALIDATION_ERROR", "NOT_FOUND", "CONFLICT", "DOMAIN_RULE_VIOLATION"]),
  reason: z.string().regex(/^[a-z_]{1,64}$/).optional()
});
export type ApiError = z.infer<typeof ApiErrorSchema>;
