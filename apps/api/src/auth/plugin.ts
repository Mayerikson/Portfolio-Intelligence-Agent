import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { LoginRequestSchema, SessionResponseSchema, type Principal } from "@pia/contracts";
import { clearSessionCookie, parseCookies, serializeSessionCookie, sessionCookieName } from "./cookies.js";
import { safeEqual } from "./crypto-utils.js";
import { createLoginLimiter } from "./login-limiter.js";
import { createSessionService } from "./session-service.js";
import type { ActiveSession, AuthOptions } from "./types.js";

declare module "fastify" {
  interface FastifyRequest {
    principal: Principal | null;
    authSession: ActiveSession | null;
  }
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<unknown>;
  }
}

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export function registerAuth(app: FastifyInstance, options: AuthOptions): void {
  const now = options.now ?? (() => new Date());
  const sessions = createSessionService({ store: options.store, adapter: options.adapter, policy: options.policy, now });
  const limiter = createLoginLimiter({ maxFailures: 5, windowMs: 60_000, now });
  const cookieName = sessionCookieName(options.cookieSecure);
  const maxAgeSeconds = Math.floor(options.policy.absoluteTtlMs / 1000);

  app.decorateRequest("principal", null);
  app.decorateRequest("authSession", null);

  app.decorate("authenticate", async (request: FastifyRequest, reply: FastifyReply) => {
    reply.header("cache-control", "no-store");
    const token = parseCookies(request.headers.cookie).get(cookieName);
    const session = token ? await sessions.resolve(token) : null;
    if (!session) return reply.code(401).send({ error: "UNAUTHENTICATED" });

    if (!SAFE_METHODS.has(request.method)) {
      const header = request.headers["x-csrf-token"];
      if (typeof header !== "string" || !safeEqual(header, session.csrfToken)) {
        return reply.code(403).send({ error: "FORBIDDEN" });
      }
    }

    request.principal = session.principal;
    request.authSession = session;
    return undefined;
  });

  app.post("/auth/login", async (request, reply) => {
    reply.header("cache-control", "no-store");
    const origin = request.headers.origin;
    if (typeof origin === "string" && !options.allowedOrigins.includes(origin)) {
      return reply.code(403).send({ error: "FORBIDDEN" });
    }

    const parsed = LoginRequestSchema.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: "VALIDATION_ERROR" });

    const limiterKey = request.ip;
    if (limiter.isBlocked(limiterKey)) return reply.code(429).send({ error: "RATE_LIMITED" });

    const principal = await options.adapter.authenticate(parsed.data);
    if (!principal) {
      limiter.recordFailure(limiterKey);
      return reply.code(401).send({ error: "INVALID_CREDENTIALS" });
    }

    limiter.reset(limiterKey);
    const issued = await sessions.issue(principal);
    reply.header("set-cookie", serializeSessionCookie(cookieName, issued.token, options.cookieSecure, maxAgeSeconds));
    const body = SessionResponseSchema.parse({
      principal,
      csrfToken: issued.csrfToken,
      expiresAt: issued.expiresAt.toISOString()
    });
    return reply.code(200).send(body);
  });

  app.get("/auth/me", { preHandler: app.authenticate }, async (request, reply) => {
    const session = request.authSession;
    if (!session) return reply.code(401).send({ error: "UNAUTHENTICATED" });
    const body = SessionResponseSchema.parse({
      principal: session.principal,
      csrfToken: session.csrfToken,
      expiresAt: session.expiresAt.toISOString()
    });
    return reply.code(200).send(body);
  });

  app.post("/auth/logout", { preHandler: app.authenticate }, async (request, reply) => {
    const token = parseCookies(request.headers.cookie).get(cookieName);
    if (token) await sessions.revoke(token);
    reply.header("set-cookie", clearSessionCookie(cookieName, options.cookieSecure));
    return reply.code(204).send();
  });
}
