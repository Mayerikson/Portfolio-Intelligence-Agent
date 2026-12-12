export type CatalogErrorCode = "VALIDATION_ERROR" | "NOT_FOUND" | "CONFLICT" | "DOMAIN_RULE_VIOLATION";

export class CatalogError extends Error {
  constructor(
    readonly code: CatalogErrorCode,
    readonly reason: string
  ) {
    super(code + ":" + reason);
  }
}

export const ERROR_STATUS: Record<CatalogErrorCode, number> = {
  VALIDATION_ERROR: 400,
  NOT_FOUND: 404,
  CONFLICT: 409,
  DOMAIN_RULE_VIOLATION: 422
};
