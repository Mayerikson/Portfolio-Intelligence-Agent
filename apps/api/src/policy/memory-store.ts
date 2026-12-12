import type { AccessGrant, GrantStore } from "./types.js";

export class MemoryGrantStore implements GrantStore {
  private readonly grants = new Map<string, AccessGrant>();

  async create(grant: AccessGrant): Promise<void> {
    this.grants.set(grant.id, { ...grant, actions: [...grant.actions] });
  }

  async revoke(grantId: string, at: Date): Promise<boolean> {
    const grant = this.grants.get(grantId);
    if (!grant || grant.revokedAt !== null) return false;
    grant.revokedAt = at;
    return true;
  }

  async listForPrincipal(principalId: string, options: { includeRevoked: boolean }): Promise<AccessGrant[]> {
    return [...this.grants.values()]
      .filter((grant) => grant.principalId === principalId && (options.includeRevoked || grant.revokedAt === null))
      .map((grant) => ({ ...grant, actions: [...grant.actions] }));
  }
}
