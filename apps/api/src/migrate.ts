import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parseEnvironment } from "./config.js";
import { createDatabase } from "./database.js";

async function main(): Promise<void> {
  const environment = parseEnvironment(process.env);
  const database = createDatabase(environment.DATABASE_URL);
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
      const client = await database.pool.connect();
      try {
        await client.query("BEGIN");
        await client.query(sql);
        await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
        await client.query("COMMIT");
        process.stdout.write("Applied " + file + "\n");
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      } finally {
        client.release();
      }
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
