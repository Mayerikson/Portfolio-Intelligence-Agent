const ALLOWED_METADATA_KEYS = new Set([
  "source",
  "method",
  "route",
  "statusCode",
  "subjectId",
  "grantedActions",
  "requestedAction",
  "deletedCount",
  "olderThanDays",
  "changedFields"
]);

const SECRET_LIKE = /(bearer\s+\S+|eyJ[\w-]{10,}|scrypt:\d|password\s*[=:]|token\s*[=:]|cookie\s*[=:]|secret\s*[=:])/i;
const MAX_STRING_LENGTH = 120;

export function sanitizeMetadata(raw: Record<string, unknown>): Record<string, string | number | boolean> {
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(raw)) {
    if (!ALLOWED_METADATA_KEYS.has(key)) continue;
    if (typeof value === "number" && Number.isFinite(value)) clean[key] = value;
    else if (typeof value === "boolean") clean[key] = value;
    else if (typeof value === "string" && !SECRET_LIKE.test(value)) clean[key] = value.slice(0, MAX_STRING_LENGTH);
  }
  return clean;
}
