import type { AccessClassification } from "@pia/contracts";

const RANK: Record<AccessClassification, number> = { internal: 0, restricted: 1, private: 2 };

export function isAtLeast(candidate: AccessClassification, minimum: AccessClassification): boolean {
  return RANK[candidate] >= RANK[minimum];
}
