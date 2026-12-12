export function parseCookies(header: string | undefined): Map<string, string> {
  const cookies = new Map<string, string>();
  if (!header) return cookies;
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index <= 0) continue;
    const name = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (name && !cookies.has(name)) cookies.set(name, value);
  }
  return cookies;
}

export function sessionCookieName(secure: boolean): string {
  return secure ? "__Host-pia_session" : "pia_session";
}

export function serializeSessionCookie(name: string, value: string, secure: boolean, maxAgeSeconds: number): string {
  const attributes = [name + "=" + value, "Path=/", "HttpOnly", "SameSite=Lax", "Max-Age=" + String(maxAgeSeconds)];
  if (secure) attributes.push("Secure");
  return attributes.join("; ");
}

export function clearSessionCookie(name: string, secure: boolean): string {
  return serializeSessionCookie(name, "", secure, 0);
}
