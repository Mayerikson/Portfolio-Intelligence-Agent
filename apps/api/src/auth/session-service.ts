import type { Principal } from "@pia/contracts";
import { randomToken, sha256Hex } from "./crypto-utils.js";
import type { ActiveSession, AuthAdapter, SessionPolicy, SessionStore } from "./types.js";

export interface IssuedSession {
  token: string;
  csrfToken: string;
  expiresAt: Date;
}

export interface SessionServiceDeps {
  store: SessionStore;
  adapter: AuthAdapter;
  policy: SessionPolicy;
  now: () => Date;
}

export function createSessionService(deps: SessionServiceDeps) {
  const { store, adapter, policy, now } = deps;

  return {
    async issue(principal: Principal): Promise<IssuedSession> {
      const token = randomToken(32);
      const csrfToken = randomToken(24);
      const createdAt = now();
      const expiresAt = new Date(createdAt.getTime() + policy.absoluteTtlMs);
      await store.create({
        tokenHash: sha256Hex(token),
        principalId: principal.id,
        csrfToken,
        createdAt,
        lastSeenAt: createdAt,
        expiresAt,
        revokedAt: null
      });
      return { token, csrfToken, expiresAt };
    },

    async resolve(token: string): Promise<ActiveSession | null> {
      const tokenHash = sha256Hex(token);
      const record = await store.findByTokenHash(tokenHash);
      if (!record || record.revokedAt !== null) return null;
      const current = now();
      if (current.getTime() >= record.expiresAt.getTime()) return null;
      if (current.getTime() - record.lastSeenAt.getTime() >= policy.idleTtlMs) return null;
      const principal = await adapter.getPrincipal(record.principalId);
      if (!principal || principal.status !== "active") {
        await store.revoke(tokenHash, current);
        return null;
      }
      await store.touch(tokenHash, current);
      return { principal, csrfToken: record.csrfToken, tokenHash, expiresAt: record.expiresAt };
    },

    async revoke(token: string): Promise<void> {
      await store.revoke(sha256Hex(token), now());
    }
  };
}

export type SessionService = ReturnType<typeof createSessionService>;
