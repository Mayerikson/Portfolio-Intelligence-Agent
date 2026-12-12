import type { Principal } from "@pia/contracts";

export interface Credentials {
  username: string;
  password: string;
}

export interface AuthAdapter {
  authenticate(credentials: Credentials): Promise<Principal | null>;
  getPrincipal(principalId: string): Promise<Principal | null>;
}

export interface SessionRecord {
  tokenHash: string;
  principalId: string;
  csrfToken: string;
  createdAt: Date;
  lastSeenAt: Date;
  expiresAt: Date;
  revokedAt: Date | null;
}

export interface SessionStore {
  create(record: SessionRecord): Promise<void>;
  findByTokenHash(tokenHash: string): Promise<SessionRecord | null>;
  touch(tokenHash: string, lastSeenAt: Date): Promise<void>;
  revoke(tokenHash: string, at: Date): Promise<void>;
  revokeAllForPrincipal(principalId: string, at: Date): Promise<void>;
}

export interface SessionPolicy {
  absoluteTtlMs: number;
  idleTtlMs: number;
}

export interface ActiveSession {
  principal: Principal;
  csrfToken: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface AuthOptions {
  adapter: AuthAdapter;
  store: SessionStore;
  policy: SessionPolicy;
  cookieSecure: boolean;
  allowedOrigins: string[];
  now?: () => Date;
}
