import { randomUUID } from "node:crypto";
import { AuditActionSchema } from "@pia/contracts";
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

async function main(): Promise<void> {
  const [command, ...args] = process.argv.slice(2);
  const environment = parseEnvironment(process.env);
  const retention = command === "purge";
  const connectionString = retention ? environment.PIA_RETENTION_DATABASE_URL : environment.DATABASE_URL;
  if (!connectionString) throw new Error("PIA_RETENTION_DATABASE_URL is required");
  const database = createDatabase(connectionString, retention ? "pia_retention" : "pia_app");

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
      const { rows: [result] } = await database.pool.query<{ deleted: number }>(
        "SELECT public.pia_purge_audit($1, $2) AS deleted", [days, randomUUID()]
      );
      if (!result) throw new Error("Missing retention result");
      const deleted = result.deleted;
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
