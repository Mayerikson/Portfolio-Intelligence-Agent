import { randomUUID } from "node:crypto";
import type { Pool } from "pg";
import { AuditActionSchema } from "@pia/contracts";
import { createAuditService } from "../audit/audit-service.js";
import { PgAuditStore } from "../audit/pg-store.js";
import type { AuditFilter } from "../audit/types.js";
import { parseEnvironment } from "../config.js";
import { createDatabase } from "../database.js";

const MIN_RETENTION_DAYS = 30;
const USAGE = [
  "Uso:",
  "  npm run audit:events -- list [--correlation UUID] [--actor UUID] [--action ACAO] [--limit N]",
  "  npm run audit:events -- purge --days N   (minimo " + String(MIN_RETENTION_DAYS) + " dias; a propria limpeza e registrada)"
].join("\n");

function flag(args: string[], name: string): string | undefined {
  const index = args.indexOf("--" + name);
  return index >= 0 ? args[index + 1] : undefined;
}

async function purge(pool: Pool, days: number, actorId: string): Promise<number> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('pia.audit_purge', 'on', true)");
    const cutoff = new Date(Date.now() - days * 86_400_000);
    const result = await client.query("DELETE FROM audit_events WHERE occurred_at < $1", [cutoff]);
    const deleted = result.rowCount ?? 0;
    const audit = createAuditService({ store: new PgAuditStore(client as unknown as Pool), now: () => new Date() });
    await audit.record({
      correlationId: randomUUID(),
      actorId,
      action: "audit.purged",
      result: "success",
      reason: "retention",
      metadata: { deletedCount: deleted, olderThanDays: days }
    });
    await client.query("COMMIT");
    return deleted;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function main(): Promise<void> {
  const [command, ...args] = process.argv.slice(2);
  const environment = parseEnvironment(process.env);
  const database = createDatabase(environment.DATABASE_URL);

  try {
    if (command === "list") {
      const filter: AuditFilter = { limit: Number(flag(args, "limit") ?? "50") };
      const correlation = flag(args, "correlation");
      const actor = flag(args, "actor");
      const action = flag(args, "action");
      if (correlation) filter.correlationId = correlation;
      if (actor) filter.actorId = actor;
      if (action) filter.action = AuditActionSchema.parse(action);
      const records = await new PgAuditStore(database.pool).list(filter);
      process.stdout.write(JSON.stringify(records, null, 2) + "\n");
    } else if (command === "purge") {
      const days = Number(flag(args, "days"));
      if (!Number.isInteger(days) || days < MIN_RETENTION_DAYS) throw new Error("Informe --days com no minimo " + String(MIN_RETENTION_DAYS));
      const deleted = await purge(database.pool, days, environment.PIA_LOCAL_OWNER_ID);
      process.stdout.write(JSON.stringify({ status: "purged", deleted, olderThanDays: days }) + "\n");
    } else {
      process.stdout.write(USAGE + "\n");
      process.exitCode = 1;
    }
  } finally {
    await database.pool.end();
  }
}

void main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Erro desconhecido";
  process.stderr.write("audit falhou: " + message + "\n");
  process.exitCode = 1;
});
