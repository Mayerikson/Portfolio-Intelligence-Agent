import type { AuditAction, AuditRef, AuditResult } from "@pia/contracts";

export interface AuditRecord {
  id: string;
  occurredAt: Date;
  correlationId: string;
  actorId: string | null;
  action: AuditAction;
  result: AuditResult;
  reason: string;
  target: AuditRef | null;
  scope: AuditRef | null;
  metadata: Record<string, string | number | boolean>;
}

export interface AuditInput {
  correlationId: string;
  actorId: string | null;
  action: AuditAction;
  result: AuditResult;
  reason: string;
  target?: AuditRef | null;
  scope?: AuditRef | null;
  metadata?: Record<string, unknown>;
}

export interface AuditFilter {
  correlationId?: string;
  actorId?: string;
  action?: AuditAction;
  limit: number;
}

export interface AuditStore {
  append(record: AuditRecord): Promise<void>;
  list(filter: AuditFilter): Promise<AuditRecord[]>;
}
