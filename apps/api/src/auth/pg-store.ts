import type { Pool } from "pg";
import type { SessionRecord, SessionStore } from "./types.js";

interface SessionRow {
  token_hash: string;
  principal_id: string;
  csrf_token: string;
  created_at: Date;
  last_seen_at: Date;
  expires_at: Date;
  revoked_at: Date | null;
}

export class PgSessionStore implements SessionStore {
  constructor(private readonly pool: Pool) {}

  async create(record: SessionRecord): Promise<void> {
    await this.pool.query(
      "INSERT INTO auth_sessions (token_hash, principal_id, csrf_token, created_at, last_seen_at, expires_at, revoked_at) VALUES ($1, $2, $3, $4, $5, $6, $7)",
      [record.tokenHash, record.principalId, record.csrfToken, record.createdAt, record.lastSeenAt, record.expiresAt, record.revokedAt]
    );
  }

  async findByTokenHash(tokenHash: string): Promise<SessionRecord | null> {
    const result = await this.pool.query<SessionRow>(
      "SELECT token_hash, principal_id, csrf_token, created_at, last_seen_at, expires_at, revoked_at FROM auth_sessions WHERE token_hash = $1",
      [tokenHash]
    );
    const row = result.rows[0];
    if (!row) return null;
    return {
      tokenHash: row.token_hash,
      principalId: row.principal_id,
      csrfToken: row.csrf_token,
      createdAt: row.created_at,
      lastSeenAt: row.last_seen_at,
      expiresAt: row.expires_at,
      revokedAt: row.revoked_at
    };
  }

  async touch(tokenHash: string, lastSeenAt: Date): Promise<void> {
    await this.pool.query("UPDATE auth_sessions SET last_seen_at = $2 WHERE token_hash = $1 AND revoked_at IS NULL", [tokenHash, lastSeenAt]);
  }

  async revoke(tokenHash: string, at: Date): Promise<void> {
    await this.pool.query("UPDATE auth_sessions SET revoked_at = $2 WHERE token_hash = $1 AND revoked_at IS NULL", [tokenHash, at]);
  }

  async revokeAllForPrincipal(principalId: string, at: Date): Promise<void> {
    await this.pool.query("UPDATE auth_sessions SET revoked_at = $2 WHERE principal_id = $1 AND revoked_at IS NULL", [principalId, at]);
  }
}
