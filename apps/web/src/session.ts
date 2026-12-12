import { useCallback, useEffect, useState } from "react";
import { api, setCsrfToken } from "./api";

export interface SessionPrincipal {
  id: string;
  displayName: string;
}

interface SessionPayload {
  principal: SessionPrincipal;
  csrfToken: string;
  expiresAt: string;
}

export type SessionState =
  | { status: "checking" }
  | { status: "anonymous" }
  | { status: "authenticated"; principal: SessionPrincipal };

export function useSession() {
  const [state, setState] = useState<SessionState>({ status: "checking" });

  const accept = useCallback((payload: SessionPayload) => {
    setCsrfToken(payload.csrfToken);
    setState({ status: "authenticated", principal: payload.principal });
  }, []);

  const expire = useCallback(() => {
    setCsrfToken(null);
    setState({ status: "anonymous" });
  }, []);

  useEffect(() => {
    let active = true;
    api<SessionPayload>("/auth/me")
      .then((payload) => { if (active) accept(payload); })
      .catch(() => { if (active) expire(); });
    return () => { active = false; };
  }, [accept, expire]);

  const login = useCallback(async (username: string, password: string) => {
    accept(await api<SessionPayload>("/auth/login", { method: "POST", body: { username, password } }));
  }, [accept]);

  const logout = useCallback(async () => {
    try {
      await api<void>("/auth/logout", { method: "POST" });
    } finally {
      expire();
    }
  }, [expire]);

  return { state, login, logout, expire };
}
