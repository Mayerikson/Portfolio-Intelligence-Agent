import { z } from "zod";

export * from "./audit.js";
export * from "./auth.js";
export * from "./catalog.js";
export * from "./policy.js";

export const HealthResponseSchema = z.object({
  status: z.enum(["ok", "ready", "not_ready"]),
  service: z.literal("pia-api")
});

export type HealthResponse = z.infer<typeof HealthResponseSchema>;
