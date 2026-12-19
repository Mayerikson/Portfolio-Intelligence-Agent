import { drizzle } from "drizzle-orm/node-postgres";
import { Pool, type PoolClient } from "pg";

export class CommitOutcomeUnknownError extends Error {
  constructor() {
    super("Database transaction outcome could not be confirmed");
  }
}

function logConnectionError(event: string, error: Error & { code?: string }): void {
  const code = error.code && /^[A-Z0-9_]{1,24}$/.test(error.code) ? error.code : "UNKNOWN";
  process.stderr.write(JSON.stringify({ event, code }) + "\n");
}

export async function inTransaction<T>(pool: Pool, work: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  let discard = false;
  let committing = false;
  const onClientError = (error: Error) => {
    discard = true;
    logConnectionError("postgres.transaction_connection_error", error);
  };
  client.on("error", onClientError);
  try {
    await client.query("BEGIN");
    const result = await work(client);
    committing = true;
    await client.query("COMMIT");
    return result;
  } catch (error) {
    if (committing) {
      discard = true;
      throw new CommitOutcomeUnknownError();
    }
    try {
      await client.query("ROLLBACK");
    } catch {
      discard = true;
    }
    throw error;
  } finally {
    client.removeListener("error", onClientError);
    client.release(discard);
  }
}

export function createDatabase(connectionString: string, expectedRole?: "pia_app" | "pia_retention") {
  const pool = new Pool({
    connectionString,
    max: 5,
    connectionTimeoutMillis: 2_000,
    idleTimeoutMillis: 30_000,
    ...(expectedRole ? {
      onConnect: async (client) => {
        const { rows: [role] } = await client.query<{ allowed: boolean }>(
          "SELECT current_user = $1 AND session_user = $1 AND NOT rolsuper AS allowed FROM pg_roles WHERE rolname = current_user",
          [expectedRole]
        );
        if (!role?.allowed) throw new Error("Unexpected database role");
      }
    } : {})
  });
  pool.on("error", (error) => logConnectionError("postgres.pool_connection_error", error));
  const orm = drizzle(pool);
  return { pool, orm };
}
