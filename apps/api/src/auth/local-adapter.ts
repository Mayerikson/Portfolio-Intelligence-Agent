import type { Principal } from "@pia/contracts";
import { safeEqual } from "./crypto-utils.js";
import { verifyPassword } from "./password.js";
import type { AuthAdapter } from "./types.js";

export interface LocalOwnerConfig {
  id: string;
  username: string;
  displayName: string;
  passwordHash: string | null;
}

export function createLocalAuthAdapter(config: LocalOwnerConfig): AuthAdapter {
  const principal: Principal = { id: config.id, kind: "user", displayName: config.displayName, status: "active" };

  return {
    async authenticate(credentials) {
      if (config.passwordHash === null) return null;
      const passwordOk = await verifyPassword(credentials.password, config.passwordHash);
      const usernameOk = safeEqual(credentials.username, config.username);
      return passwordOk && usernameOk ? principal : null;
    },
    async getPrincipal(principalId) {
      return principalId === config.id ? principal : null;
    }
  };
}
