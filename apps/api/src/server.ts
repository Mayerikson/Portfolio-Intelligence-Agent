import { buildApp } from "./app.js";
import { PgAuditStore } from "./audit/pg-store.js";
import { PgCatalogRepository } from "./catalog/pg-repository.js";
import { createLocalAuthAdapter } from "./auth/local-adapter.js";
import { PgSessionStore } from "./auth/pg-store.js";
import { parseEnvironment } from "./config.js";
import { createDatabase } from "./database.js";
import { PgGrantStore } from "./policy/pg-store.js";

async function main(): Promise<void> {
  const environment = parseEnvironment(process.env);
  const database = createDatabase(environment.DATABASE_URL, "pia_app");
  const app = buildApp({
    healthProbe: async () => { await database.pool.query({ text: "SELECT 1", query_timeout: 2_000 } as import("pg").QueryConfig); },
    auth: {
      adapter: createLocalAuthAdapter({
        id: environment.PIA_LOCAL_OWNER_ID,
        username: environment.PIA_LOCAL_OWNER_USERNAME,
        displayName: environment.PIA_LOCAL_OWNER_DISPLAY_NAME,
        passwordHash: environment.PIA_LOCAL_OWNER_PASSWORD_HASH ?? null
      }),
      store: new PgSessionStore(database.pool),
      policy: {
        absoluteTtlMs: environment.PIA_SESSION_ABSOLUTE_TTL_MINUTES * 60_000,
        idleTtlMs: environment.PIA_SESSION_IDLE_TTL_MINUTES * 60_000
      },
      cookieSecure: environment.PIA_COOKIE_SECURE,
      allowedOrigins: environment.PIA_ALLOWED_ORIGINS
    },
    policy: { grants: new PgGrantStore(database.pool) },
    audit: { store: new PgAuditStore(database.pool) },
    catalog: { repository: new PgCatalogRepository(database.pool) },
    logger: {
      level: environment.LOG_LEVEL,
      redact: {
        paths: [
          "req.headers.authorization",
          "req.headers.cookie",
          "req.headers.x-api-key",
          "req.headers[\"x-csrf-token\"]",
          "res.headers[\"set-cookie\"]"
        ],
        censor: "[REDACTED]"
      }
    }
  });

  if (!environment.PIA_LOCAL_OWNER_PASSWORD_HASH) {
    app.log.warn("PIA_LOCAL_OWNER_PASSWORD_HASH is not set: login is disabled");
  }

  app.addHook("onClose", async () => { await database.pool.end(); });

  let shuttingDown = false;
  const shutdown = async (signal: string): Promise<void> => {
    if (shuttingDown) return;
    shuttingDown = true;
    app.log.info({ signal }, "Graceful shutdown requested");
    try {
      await app.close();
    } catch (error) {
      app.log.error({ err: error }, "Graceful shutdown failed");
      process.exitCode = 1;
    }
  };

  process.once("SIGINT", () => void shutdown("SIGINT"));
  process.once("SIGTERM", () => void shutdown("SIGTERM"));

  try {
    await app.listen({ host: environment.HOST, port: environment.PORT });
  } catch (error) {
    app.log.error({ err: error }, "API failed to start");
    await app.close();
    process.exitCode = 1;
  }
}

void main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown startup error";
  process.stderr.write("PIA API startup failed: " + message + "\n");
  process.exitCode = 1;
});
