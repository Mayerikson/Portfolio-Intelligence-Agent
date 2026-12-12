import { randomUUID } from "node:crypto";
import { AuditEventInputSchema } from "@pia/contracts";
import { sanitizeMetadata } from "./sanitize.js";
import type { AuditInput, AuditStore } from "./types.js";

export interface AuditServiceDeps {
  store: AuditStore;
  now: () => Date;
}

export function createAuditService(deps: AuditServiceDeps) {
  async function record(input: AuditInput): Promise<void> {
    const parsed = AuditEventInputSchema.parse({
      correlationId: input.correlationId,
      actorId: input.actorId,
      action: input.action,
      result: input.result,
      reason: input.reason,
      target: input.target ?? null,
      scope: input.scope ?? null,
      metadata: sanitizeMetadata(input.metadata ?? {})
    });
    await deps.store.append({ id: randomUUID(), occurredAt: deps.now(), ...parsed });
  }

  async function recordSafely(input: AuditInput): Promise<boolean> {
    try {
      await record(input);
      return true;
    } catch {
      return false;
    }
  }

  return { record, recordSafely, store: deps.store };
}

export type AuditService = ReturnType<typeof createAuditService>;
