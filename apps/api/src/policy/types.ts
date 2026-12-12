import type { Action, Decision, Principal, Scope } from "@pia/contracts";

export interface AccessGrant {
  id: string;
  principalId: string;
  scope: Scope;
  actions: Action[];
  grantedBy: string;
  grantedAt: Date;
  revokedAt: Date | null;
}

export interface GrantStore {
  create(grant: AccessGrant): Promise<void>;
  revoke(grantId: string, at: Date): Promise<boolean>;
  listForPrincipal(principalId: string, options: { includeRevoked: boolean }): Promise<AccessGrant[]>;
}

export interface DecisionEvent {
  principalId: string | null;
  action: string;
  resourceType: string | null;
  resourceId: string | null;
  effect: Decision["effect"];
  reason: Decision["reason"];
}

export type DecisionListener = (event: DecisionEvent) => void;

export interface PolicyOptions {
  grants: GrantStore;
  onDecision?: DecisionListener;
}

export interface AuthorizedScopes {
  workspace: boolean;
  portfolioIds: string[];
  projectIds: string[];
}

export type PolicyPrincipal = Principal | null;
