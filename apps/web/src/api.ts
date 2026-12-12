export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    readonly reason: string | null
  ) {
    super(code);
  }
}

let csrfToken: string | null = null;

export function setCsrfToken(token: string | null): void {
  csrfToken = token;
}

interface ApiOptions {
  method?: string;
  body?: unknown;
}

export async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = { accept: "application/json" };
  if (options.body !== undefined) headers["content-type"] = "application/json";
  if (method !== "GET" && csrfToken) headers["x-csrf-token"] = csrfToken;

  const init: RequestInit = { method, headers, credentials: "same-origin" };
  if (options.body !== undefined) init.body = JSON.stringify(options.body);

  const response = await fetch("/api" + path, init);
  if (response.status === 204) return undefined as T;
  const payload = (await response.json().catch(() => null)) as { error?: string; reason?: string } | null;
  if (!response.ok) throw new ApiError(response.status, payload?.error ?? "UNKNOWN", payload?.reason ?? null);
  return payload as T;
}
