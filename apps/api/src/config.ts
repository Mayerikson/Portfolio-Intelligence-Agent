import { z } from "zod";

const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "::1"]);

const BooleanFlag = z
  .enum(["true", "false"])
  .default("false")
  .transform((value) => value === "true");

const EnvironmentSchema = z.object({
  HOST: z.string().default("127.0.0.1"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3001),
  DATABASE_URL: z.string().url(),
  PIA_MIGRATION_DATABASE_URL: z.string().url().optional(),
  PIA_RETENTION_DATABASE_URL: z.string().url().optional(),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
  PIA_AUTH_MODE: z.enum(["local"]).default("local"),
  PIA_LOCAL_OWNER_ID: z.uuid().default("00000000-0000-4000-8000-000000000001"),
  PIA_LOCAL_OWNER_USERNAME: z.string().min(1).max(120).default("owner"),
  PIA_LOCAL_OWNER_DISPLAY_NAME: z.string().min(1).max(120).default("Owner"),
  PIA_LOCAL_OWNER_PASSWORD_HASH: z.string().min(1).optional(),
  PIA_SESSION_ABSOLUTE_TTL_MINUTES: z.coerce.number().int().min(5).max(10080).default(480),
  PIA_SESSION_IDLE_TTL_MINUTES: z.coerce.number().int().min(1).max(1440).default(30),
  PIA_COOKIE_SECURE: BooleanFlag,
  PIA_ALLOWED_ORIGINS: z
    .string()
    .default("http://localhost:5173,http://127.0.0.1:5173")
    .transform((value) => value.split(",").map((item) => item.trim()).filter(Boolean))
});

export type ApiEnvironment = z.infer<typeof EnvironmentSchema>;

function dropEmpty(source: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  const cleaned: NodeJS.ProcessEnv = {};
  for (const [key, value] of Object.entries(source)) {
    if (value !== undefined && value !== "") cleaned[key] = value;
  }
  return cleaned;
}

export function parseEnvironment(source: NodeJS.ProcessEnv): ApiEnvironment {
  const result = EnvironmentSchema.safeParse(dropEmpty(source));
  if (!result.success) {
    const invalidKeys = result.error.issues.map((issue) => issue.path.join(".")).filter(Boolean);
    throw new Error("Invalid API environment configuration: " + invalidKeys.join(", "));
  }
  if (result.data.PIA_AUTH_MODE === "local" && !LOOPBACK_HOSTS.has(result.data.HOST)) {
    throw new Error("Local authentication mode may only bind to a loopback HOST");
  }
  return result.data;
}
