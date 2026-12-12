import type { Pool } from "pg";
import { AuditActionSchema, AuditResultSchema } from "@pia/contracts";
import type { AuditFilter, AuditRecord, AuditStore } from "./types.js";

interface AuditRow {
  id: string;
  occurred_at: Date;
  correlation_id: string;
  actor_id: string | null;
  action: string;
  result: string;
  reason: string;
  target_type: string | null;
  target_id: string | null;
  scope_type: string | null;
  scope_id: string | null;
  metadata: Record<string, string | number | boolean>;
}

function toRecord(row: AuditRow): AuditRecord | null {
  const action = AuditActionSchema.safeParse(row.action);
  const result = AuditResultSchema.safeParse(row.result);
  if (!action.success || !result.success) return null;
  return {
    id: row.id,
    occurredAt: row.occurred_at,
    correlationId: row.correlation_id,
    actorId: row.actor_id,
    action: action.data,
    result: result.data,
    reason: row.reason,
    target: row.target_type && row.target_id ? { type: row.target_type, id: row.target_id } : null,
    scope: row.scope_type && row.scope_id ? { type: row.scope_type, id: row.scope_id } : null,
    metadata: row.metadata
  };
}

export class PgAuditStore implements AuditStore {
  constructor(private readonly pool: Pool) {}

  async append(record: AuditRecord): Promise<void> {
    await this.pool.query(
      "INSERT INTO audit_events (id, occurred_at, correlation_id, actor_id, action, result, reason, target_type, target_id, scope_type, scope_id, metadata) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb)",
      [
        record.id,
        record.occurredAt,
        record.correlationId,
        record.actorId,
        record.action,
        record.result,
        record.reason,
        record.target?.type ?? null,
        record.target?.id ?? null,
        record.scope?.type ?? null,
        record.scope?.id ?? null,
        JSON.stringify(record.metadata)
      ]
    );
  }

  async list(filter: AuditFilter): Promise<AuditRecord[]> {
    const conditions: string[] = [];
    const values: unknown[] = [];
    if (filter.correlationId) {
      values.push(filter.correlationId);
      conditions.push("correlation_id = $" + String(values.length));
    }
    if (filter.actorId) {
      values.push(filter.actorId);
      conditions.push("actor_id = $" + String(values.length));
    }
    if (filter.action) {
      values.push(filter.action);
      conditions.push("action = $" + String(values.length));
    }
    values.push(Math.min(Math.max(Math.trunc(filter.limit), 1), 500));
    const where = conditions.length > 0 ? " WHERE " + conditions.join(" AND ") : "";
    const result = await this.pool.query<AuditRow>(
      "SELECT id, occurred_at, correlation_id, actor_id, action, result, reason, target_type, target_id, scope_type, scope_id, metadata FROM audit_events" +
        where +
        " ORDER BY occurred_at DESC LIMIT $" +
        String(values.length),
      values
    );
    const records: AuditRecord[] = [];
    for (const row of result.rows) {
      const record = toRecord(row);
      if (record) records.push(record);
    }
    return records.reverse();
  }
}
