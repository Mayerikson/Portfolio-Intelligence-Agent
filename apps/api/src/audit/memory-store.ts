import type { AuditFilter, AuditRecord, AuditStore } from "./types.js";

export class MemoryAuditStore implements AuditStore {
  private readonly records: AuditRecord[] = [];

  async append(record: AuditRecord): Promise<void> {
    this.records.push({ ...record, metadata: { ...record.metadata } });
  }

  async list(filter: AuditFilter): Promise<AuditRecord[]> {
    return this.records
      .filter((record) => (filter.correlationId ? record.correlationId === filter.correlationId : true))
      .filter((record) => (filter.actorId ? record.actorId === filter.actorId : true))
      .filter((record) => (filter.action ? record.action === filter.action : true))
      .slice(-filter.limit)
      .map((record) => ({ ...record, metadata: { ...record.metadata } }));
  }

  all(): AuditRecord[] {
    return this.records.map((record) => ({ ...record, metadata: { ...record.metadata } }));
  }
}
