import { randomUUID } from "node:crypto";
import type { Pool } from "pg";
import { ActionSchema, ScopeSchema, WORKSPACE_ID, type Scope } from "@pia/contracts";
import { createAuditService } from "../audit/audit-service.js";
import { grantCreatedInput, grantRevokedInput } from "../audit/grant-events.js";
import { PgAuditStore } from "../audit/pg-store.js";
import { parseEnvironment } from "../config.js";
import { createDatabase } from "../database.js";
import { invalidActionsForScope } from "../policy/grant-rules.js";
import { PgGrantStore } from "../policy/pg-store.js";
import type { AccessGrant } from "../policy/types.js";

const USAGE = [
  "Uso:",
  "  npm run grants -- bootstrap",
  "  npm run grants -- list <principalId>",
  "  npm run grants -- grant <principalId> <workspace|portfolio:UUID|project:UUID> <acao,acao>",
  "  npm run grants -- revoke <grantId>"
].join("\n");

function parseScope(raw: string): Scope | null {
  if (raw === "workspace") return { type: "workspace", id: WORKSPACE_ID };
  const [type, id] = raw.split(":");
  const parsed = ScopeSchema.safeParse({ type, id });
  return parsed.success ? parsed.data : null;
}

function out(value: unknown): void {
  process.stdout.write(JSON.stringify(value, null, 2) + "\n");
}

// The client exposes the same query() used by the stores; the cast keeps one SQL path for grants and audit.
async function inTransaction<T>(pool: Pool, work: (db: Pool) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await work(client as unknown as Pool);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function createAudited(pool: Pool, grant: AccessGrant, actorId: string): Promise<void> {
  await inTransaction(pool, async (db) => {
    const audit = createAuditService({ store: new PgAuditStore(db), now: () => new Date() });
    await new PgGrantStore(db).create(grant);
    await audit.record(grantCreatedInput(grant, actorId, randomUUID()));
  });
}

async function main(): Promise<void> {
  const [command, ...args] = process.argv.slice(2);
  const environment = parseEnvironment(process.env);
  const database = createDatabase(environment.DATABASE_URL);
  const store = new PgGrantStore(database.pool);
  const ownerId = environment.PIA_LOCAL_OWNER_ID;

  try {
    if (command === "bootstrap") {
      const existing = await store.listForPrincipal(ownerId, { includeRevoked: false });
      if (existing.some((grant) => grant.scope.type === "workspace" && grant.actions.includes("portfolio:create"))) {
        out({ status: "already_granted", principalId: ownerId });
        return;
      }
      const grant: AccessGrant = {
        id: randomUUID(),
        principalId: ownerId,
        scope: { type: "workspace", id: WORKSPACE_ID },
        actions: ["portfolio:create"],
        grantedBy: ownerId,
        grantedAt: new Date(),
        revokedAt: null
      };
      await createAudited(database.pool, grant, ownerId);
      out({ status: "granted", grantId: grant.id, principalId: ownerId });
    } else if (command === "list" && args[0]) {
      out(await store.listForPrincipal(args[0], { includeRevoked: true }));
    } else if (command === "grant" && args[0] && args[1] && args[2]) {
      const scope = parseScope(args[1]);
      const actions = args[2].split(",").map((item) => ActionSchema.safeParse(item.trim()));
      if (!scope || actions.some((item) => !item.success)) throw new Error("Escopo ou acao invalidos");
      const parsedActions = actions.flatMap((item) => (item.success ? [item.data] : []));
      const invalid = invalidActionsForScope(scope.type, parsedActions);
      if (invalid.length > 0) throw new Error("Acoes nao permitidas para o escopo " + scope.type + ": " + invalid.join(", "));
      const grant: AccessGrant = {
        id: randomUUID(),
        principalId: args[0],
        scope,
        actions: parsedActions,
        grantedBy: ownerId,
        grantedAt: new Date(),
        revokedAt: null
      };
      await createAudited(database.pool, grant, ownerId);
      out({ status: "granted", grantId: grant.id });
    } else if (command === "revoke" && args[0]) {
      const grantId = args[0];
      const status = await inTransaction(database.pool, async (db) => {
        const grants = new PgGrantStore(db);
        const existing = await grants.findById(grantId);
        if (!existing || !(await grants.revoke(grantId, new Date()))) return "not_found_or_already_revoked";
        const audit = createAuditService({ store: new PgAuditStore(db), now: () => new Date() });
        await audit.record(grantRevokedInput(existing, ownerId, randomUUID()));
        return "revoked";
      });
      out({ status });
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
  process.stderr.write("grants falhou: " + message + "\n");
  process.exitCode = 1;
});
