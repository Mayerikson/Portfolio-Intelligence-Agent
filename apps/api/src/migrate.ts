import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parseEnvironment } from "./config.js";
import { createDatabase, inTransaction } from "./database.js";

async function main(): Promise<void> {
  const environment = parseEnvironment(process.env);
  if (!environment.PIA_MIGRATION_DATABASE_URL) throw new Error("PIA_MIGRATION_DATABASE_URL is required");
  const database = createDatabase(environment.PIA_MIGRATION_DATABASE_URL);
  const directory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../migrations");
  try {
    await database.pool.query(
      "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())"
    );
    const files = (await readdir(directory)).filter((file) => file.endsWith(".sql")).sort();
    for (const file of files) {
      const applied = await database.pool.query("SELECT 1 FROM schema_migrations WHERE name = $1", [file]);
      if (applied.rowCount) continue;
      const sql = await readFile(path.join(directory, file), "utf8");
      await inTransaction(database.pool, async (client) => {
        await client.query(sql);
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
      });
      process.stdout.write("Applied " + file + "\n");
    }
    process.stdout.write("Migrations up to date\n");
  } finally {
    await database.pool.end();
  }
}

void main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Unknown migration error";
  process.stderr.write("Migration failed: " + message + "\n");
  process.exitCode = 1;
});
