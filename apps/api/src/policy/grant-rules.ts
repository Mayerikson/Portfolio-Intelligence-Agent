import type { Action, Scope } from "@pia/contracts";

const ALLOWED_ACTIONS: Record<Scope["type"], readonly Action[]> = {
  workspace: ["portfolio:create"],
  portfolio: ["portfolio:read", "portfolio:update", "portfolio:archive", "project:create", "project:read"],
  project: ["project:read", "project:update", "project:archive"]
};

export function invalidActionsForScope(scopeType: Scope["type"], actions: readonly Action[]): Action[] {
  const allowed = ALLOWED_ACTIONS[scopeType];
  return actions.filter((action) => !allowed.includes(action));
}
