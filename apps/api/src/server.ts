import { buildApp } from "./app.js";
import { parseEnvironment } from "./config.js";
import { createDatabase } from "./database.js";

async function main(): Promise<void> {
  const environment = parseEnvironment(process.env);
  const database = createDatabase(environment.DATABASE_URL);
  const app = buildApp({
    healthProbe: async () => { await database.pool.query("SELECT 1"); },
    logger: {
      level: environment.LOG_LEVEL,
      redact: {
        paths: ["req.headers.authorization", "req.headers.cookie", "req.headers.x-api-key"],
        censor: "[REDACTED]"
      }
    }
  });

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
