import { z } from "zod";

export const PrincipalSchema = z.object({
  id: z.uuid(),
  kind: z.literal("user"),
  displayName: z.string().min(1).max(120),
  status: z.literal("active")
});
export type Principal = z.infer<typeof PrincipalSchema>;

export const LoginRequestSchema = z.strictObject({
  username: z.string().trim().min(1).max(120),
  password: z.string().min(1).max(256)
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const SessionResponseSchema = z.object({
  principal: PrincipalSchema,
  csrfToken: z.string().min(16),
  expiresAt: z.iso.datetime()
});
export type SessionResponse = z.infer<typeof SessionResponseSchema>;

export const AuthErrorSchema = z.object({
  error: z.enum(["UNAUTHENTICATED", "INVALID_CREDENTIALS", "VALIDATION_ERROR", "FORBIDDEN", "RATE_LIMITED", "NOT_FOUND", "UNAVAILABLE"])
});
export type AuthError = z.infer<typeof AuthErrorSchema>;
