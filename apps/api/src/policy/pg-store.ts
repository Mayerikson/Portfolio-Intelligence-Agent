import type { Pool } from "pg";
import { ActionSchema, ScopeSchema, type Action } from "@pia/contracts";
import type { AccessGrant, GrantStore } from "./types.js";

interface GrantRow {
  id: string;
  principal_id: string;
  scope_type: string;
  scope_id: string;
  actions: string[];
  granted_by: string;
  granted_at: Date;
  revoked_at: Date | null;
}

function toGrant(row: GrantRow): AccessGrant | null {
  const scope = ScopeSchema.safeParse({ type: row.scope_type, id: row.scope_id });
  if (!scope.success) return null;
  const actions: Action[] = [];
  for (const raw of row.actions) {
    const parsed = ActionSchema.safeParse(raw);
    if (parsed.success) actions.push(parsed.data);
  }
  if (actions.length === 0) return null;
  return {
    id: row.id,
    principalId: row.principal_id,
    scope: scope.data,
    actions,
    grantedBy: row.granted_by,
    grantedAt: row.granted_at,
    revokedAt: row.revoked_at
  };
}

export class PgGrantStore implements GrantStore {
  constructor(private readonly pool: Pool) {}

  async create(grant: AccessGrant): Promise<void> {
    await this.pool.query(
      "INSERT INTO access_grants (id, principal_id, scope_type, scope_id, actions, granted_by, granted_at, revoked_at) VALUES ($1, $2, $3, $4, $5::text[], $6, $7, $8)",
      [grant.id, grant.principalId, grant.scope.type, grant.scope.id, grant.actions, grant.grantedBy, grant.grantedAt, grant.revokedAt]
    );
  }

  async revoke(grantId: string, at: Date): Promise<boolean> {
    const result = await this.pool.query("UPDATE access_grants SET revoked_at = $2 WHERE id = $1 AND revoked_at IS NULL", [grantId, at]);
    return (result.rowCount ?? 0) > 0;
  }

  async listForPrincipal(principalId: string, options: { includeRevoked: boolean }): Promise<AccessGrant[]> {
    const filter = options.includeRevoked ? "" : " AND revoked_at IS NULL";
    const result = await this.pool.query<GrantRow>(
      "SELECT id, principal_id, scope_type, scope_id, actions, granted_by, granted_at, revoked_at FROM access_grants WHERE principal_id = $1" +
        filter +
        " ORDER BY granted_at",
      [principalId]
    );
    const grants: AccessGrant[] = [];
    for (const row of result.rows) {
      const grant = toGrant(row);
      if (grant) grants.push(grant);
    }
    return grants;
  }

  async findById(grantId: string): Promise<AccessGrant | null> {
    const result = await this.pool.query<GrantRow>(
      "SELECT id, principal_id, scope_type, scope_id, actions, granted_by, granted_at, revoked_at FROM access_grants WHERE id = $1",
      [grantId]
    );
    const row = result.rows[0];
    return row ? toGrant(row) : null;
  }
}
