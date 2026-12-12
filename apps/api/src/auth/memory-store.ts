import type { SessionRecord, SessionStore } from "./types.js";

export class MemorySessionStore implements SessionStore {
  private readonly records = new Map<string, SessionRecord>();

  async create(record: SessionRecord): Promise<void> {
    this.records.set(record.tokenHash, { ...record });
  }

  async findByTokenHash(tokenHash: string): Promise<SessionRecord | null> {
    const record = this.records.get(tokenHash);
    return record ? { ...record } : null;
  }

  async touch(tokenHash: string, lastSeenAt: Date): Promise<void> {
    const record = this.records.get(tokenHash);
    if (record) record.lastSeenAt = lastSeenAt;
  }

  async revoke(tokenHash: string, at: Date): Promise<void> {
    const record = this.records.get(tokenHash);
    if (record && record.revokedAt === null) record.revokedAt = at;
  }

  async revokeAllForPrincipal(principalId: string, at: Date): Promise<void> {
    for (const record of this.records.values()) {
      if (record.principalId === principalId && record.revokedAt === null) record.revokedAt = at;
    }
  }

  storedHashes(): string[] {
    return [...this.records.keys()];
  }
}
