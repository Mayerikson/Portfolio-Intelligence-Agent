import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { randomBytes, randomUUID, scryptSync } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import pg from "pg";

const id = randomBytes(6).toString("hex");
const container = "pia-validation-" + id;
const secret = () => randomBytes(24).toString("hex");
const admin = secret(), app = secret(), migrator = secret(), retention = secret();
const password = secret(), salt = randomBytes(16);
const hash = ["scrypt", 16384, 8, 1, salt.toString("base64url"),
  scryptSync(password, salt, 64).toString("base64url")].join(":");
const principal = "00000000-0000-4000-8000-000000000001";
const oldAudit = "00000000-0000-4000-8000-000000000002";
const docker = (args, input, env = {}) =>
  execFileSync("docker", args, { input, env: { ...process.env, ...env }, stdio: ["pipe", "pipe", "pipe"] });
const database = (name, sql) =>
  docker(["exec", "-i", container, "psql", "-XqAt", "-v", "ON_ERROR_STOP=1", "-U", "bootstrap", "-d", name], sql).toString().trim();
const eventually = async (fn) => {
  for (let i = 0; i < 60; i++) {
    try { if (await fn()) return; } catch { /* readiness is retried while starting */ }
    await delay(500);
  }
  throw new Error("Readiness did not reach the expected state");
};
async function availablePort() {
  const reservation = createServer();
  reservation.listen(0, "127.0.0.1");
  await once(reservation, "listening");
  const port = reservation.address().port;
  await new Promise(resolve => reservation.close(resolve));
  return port;
}
const pass = (label) => console.log("PASS " + label);
let server;
let started = false;
let phase = "prepare";
try {
  const pgPort = await availablePort();
  docker(["run", "-d", "--name", container, "-e", "POSTGRES_USER=bootstrap", "-e", "POSTGRES_PASSWORD",
    "-p", `127.0.0.1:${pgPort}:5432`, "postgres:17-alpine"], undefined, { POSTGRES_PASSWORD: admin });
  started = true;
  const ready = () => docker(["exec", container, "pg_isready", "-h", "127.0.0.1", "-U", "bootstrap"]).length > 0;
  await eventually(ready);
  const url = (role, pw, db) => `postgresql://${role}:${pw}@127.0.0.1:${pgPort}/${db}`;
  const env = (db, migrationRole = "bootstrap", migrationSecret = admin) => ({
    ...process.env, DATABASE_URL: url("pia_app", app, db),
    PIA_MIGRATION_DATABASE_URL: url(migrationRole, migrationSecret, db),
    PIA_RETENTION_DATABASE_URL: url("pia_retention", retention, db),
    PIA_LOCAL_OWNER_PASSWORD_HASH: hash, PIA_LOCAL_OWNER_ID: principal,
    PIA_LOCAL_OWNER_USERNAME: "owner", HOST: "127.0.0.1"
  });
  const run = (file, db, args = [], variables = env(db)) =>
    execFileSync(process.execPath, ["apps/api/dist/" + file, ...args],
      { env: variables, stdio: ["ignore", "pipe", "pipe"] }).toString();
  const as = async (role, pw, db, work) => {
    const client = new pg.Client({ connectionString: url(role, pw, db) });
    await client.connect();
    try { return await work(client); } finally { await client.end(); }
  };

  phase = "fresh install";
  database("postgres", "CREATE DATABASE pia_fresh; CREATE DATABASE pia_legacy; CREATE DATABASE pia_restore;");
  assert.match(database("postgres", "SHOW server_version"), /^17\./);
  console.log("PostgreSQL " + database("postgres", "SHOW server_version"));
  docker(["exec", "-i", "-e", "PIA_APP_DB_PASSWORD", "-e", "PIA_MIGRATOR_DB_PASSWORD", "-e", "PIA_RETENTION_DB_PASSWORD",
    container, "psql", "-Xq", "-U", "bootstrap", "-d", "pia_fresh"],
    readFileSync("apps/api/operations/provision-roles.sql"), {
      PIA_APP_DB_PASSWORD: app, PIA_MIGRATOR_DB_PASSWORD: migrator, PIA_RETENTION_DB_PASSWORD: retention
    });
  assert.match(run("migrate.js", "pia_fresh"), /Applied 0005/);
  assert.doesNotMatch(run("migrate.js", "pia_fresh", [], env("pia_fresh", "pia_migrator", migrator)), /Applied /);
  pass("fresh migrations 0001–0005 and repeat with pia_migrator");

  phase = "upgrade and backup";
  database("pia_legacy", "CREATE TABLE schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now());");
  for (const migration of ["0001_auth_sessions", "0002_access_grants", "0003_audit_events", "0004_catalog"]) {
    database("pia_legacy", "BEGIN;\n" + readFileSync(`apps/api/migrations/${migration}.sql`, "utf8")
      + `\nINSERT INTO schema_migrations(name) VALUES ('${migration}.sql'); COMMIT;`);
  }
  database("pia_legacy", `
    INSERT INTO access_grants VALUES ('${principal}','${principal}','workspace','${principal}',ARRAY['portfolio:create'],'${principal}',now(),NULL);
    INSERT INTO auth_sessions VALUES ('synthetic-digest','${principal}','synthetic-csrf', now(),now(),now()+interval '1 day',NULL);
    INSERT INTO portfolios VALUES ('${principal}','Legacy portfolio','legacy-portfolio',NULL,'${principal}','active','Synthetic fixture','internal',now(),now(),NULL);
    INSERT INTO projects VALUES ('${oldAudit}','${principal}','Legacy project','legacy-project',NULL,'${principal}','planned','Synthetic fixture','internal',now(),now(),NULL);
    INSERT INTO audit_events(id,occurred_at,correlation_id,action,result,reason)
      VALUES ('${oldAudit}',now()-interval '45 days','${oldAudit}','auth.login','failure','synthetic');
  `);
  const snapshot = (db) => ["auth_sessions", "access_grants", "portfolios", "projects", "audit_events", "schema_migrations"].map(table =>
    database(db, `SELECT md5(string_agg(row_to_json(t)::text, ',' ORDER BY row_to_json(t)::text)) FROM public.${table} t` +
      (table === "schema_migrations" ? " WHERE name < '0005'" : "")));
  const before = snapshot("pia_legacy");
  const backup = docker(["exec", container, "pg_dump", "-U", "bootstrap", "-Fc", "pia_legacy"]);
  assert.ok(backup.length > 0);
  if (process.env.PIA_VALIDATION_BACKUP) {
    writeFileSync(process.env.PIA_VALIDATION_BACKUP, backup, { flag: "wx", mode: 0o600 });
  }
  docker(["exec", "-i", container, "pg_restore", "-U", "bootstrap", "--exit-on-error", "-d", "pia_restore"], backup);
  assert.deepEqual(snapshot("pia_restore"), before);
  assert.match(run("migrate.js", "pia_restore"), /Applied 0005/);
  assert.deepEqual(snapshot("pia_restore"), before);
  assert.doesNotMatch(run("migrate.js", "pia_restore", [], env("pia_restore", "pia_migrator", migrator)), /Applied /);
  pass("backup restored into disposable database and upgrade preserved every fixture row");

  phase = "effective permissions";
  await as("pia_app", app, "pia_restore", async client => {
    const { rows: [role] } = await client.query(`SELECT current_user = 'pia_app' AND NOT rolsuper
      AND NOT pg_has_role(current_user, 'pia_migrator', 'MEMBER')
      AND NOT pg_has_role(current_user, 'pia_audit_purger', 'MEMBER')
      AND NOT pg_has_role(current_user, 'pia_retention', 'MEMBER')
      AND (SELECT pg_get_userbyid(relowner) <> current_user FROM pg_class WHERE oid='public.audit_events'::regclass)
      AS restricted FROM pg_roles WHERE rolname=current_user`);
    assert.equal(role.restricted, true);
    for (const sql of ["UPDATE audit_events SET reason='bad'", "DELETE FROM audit_events", "TRUNCATE audit_events",
      "ALTER TABLE audit_events DISABLE TRIGGER USER", "ALTER TABLE audit_events ADD COLUMN bad text",
      "CREATE TABLE public.unapproved(id int)", "SELECT public.pia_purge_audit(30,gen_random_uuid())"]) {
      await assert.rejects(client.query(sql), { code: "42501" });
    }
  });
  pass("runtime role denies audit mutations, trigger changes, DDL and purge");
  phase = "retention atomicity";
  await as("pia_retention", retention, "pia_restore", async client => {
    for (const sql of ["SELECT * FROM audit_events", "DELETE FROM audit_events", "SELECT * FROM portfolios"]) {
      await assert.rejects(client.query(sql), { code: "42501" });
    }
    await assert.rejects(client.query("SELECT public.pia_purge_audit(29,gen_random_uuid())"), { code: "22023" });
    database("pia_restore", "ALTER TABLE audit_events ADD CONSTRAINT test_reject_marker CHECK (action <> 'audit.purged')");
    await assert.rejects(client.query("SELECT public.pia_purge_audit(30,gen_random_uuid())"), { code: "23514" });
    assert.equal(database("pia_restore", `SELECT count(*) FROM audit_events WHERE id='${oldAudit}'`), "1");
    database("pia_restore", "ALTER TABLE audit_events DROP CONSTRAINT test_reject_marker");
  });
  assert.equal(JSON.parse(run("tools/audit.js", "pia_restore", ["purge", "--days", "30"])).deleted, 1);
  assert.equal(database("pia_restore", "SELECT count(*) FROM audit_events WHERE action='audit.purged' AND metadata->>'databaseRole'='pia_retention'"), "1");
  assert.equal(database("pia_restore", `SELECT count(*) FROM audit_events WHERE id='${oldAudit}'`), "0");
  pass("retention minimum and atomic deletion plus audit record");

  phase = "interrupted transaction";
  const { createDatabase, inTransaction } = await import("../apps/api/dist/database.js");
  const transactionPool = createDatabase(url("pia_app", app, "pia_fresh"), "pia_app").pool;
  const interruptedAudit = randomUUID();
  try {
    await assert.rejects(inTransaction(transactionPool, async client => {
      const { rows: [{ pid }] } = await client.query("SELECT pg_backend_pid() AS pid");
      await client.query(
        "INSERT INTO audit_events (id,occurred_at,correlation_id,action,result,reason) VALUES ($1,now(),$1,'auth.login','failure','interrupted')",
        [interruptedAudit]
      );
      await as("bootstrap", admin, "pia_fresh", async control => {
        await control.query("SELECT pg_terminate_backend($1,5000)", [pid]);
      });
      await client.query("SELECT 1");
    }));
    assert.equal(await transactionPool.query("SELECT 1").then(r => r.rowCount), 1);
    assert.equal(database("pia_fresh", `SELECT count(*) FROM audit_events WHERE id='${interruptedAudit}'`), "0");
  } finally {
    await transactionPool.end();
  }
  pass("interrupted transaction rolled back and pool accepted a new connection");

  phase = "HTTP and recovery";
  const port = await availablePort();
  const spawnApi = () => spawn(process.execPath, ["apps/api/dist/server.js"], {
    env: { ...env("pia_fresh"), PORT: String(port), LOG_LEVEL: "silent" }, stdio: ["ignore", "ignore", "pipe"]
  });
  const request = (path, options) => fetch(`http://127.0.0.1:${port}${path}`, { ...options, signal: AbortSignal.timeout(6_000) });
  const login = (candidate = password, origin) => request("/auth/login", {
    method: "POST", headers: { "content-type": "application/json", ...(origin ? { origin } : {}) },
    body: JSON.stringify({ username: "owner", password: candidate })
  });
  server = spawnApi();
  let poolError = false;
  server.stderr.setEncoding("utf8").on("data", data => { if (data.includes("postgres.pool_connection_error")) poolError = true; });
  const pid = server.pid;
  await eventually(async () => (await request("/health/ready")).status === 200);
  phase = "HTTP during warm PostgreSQL outage";
  docker(["stop", container]);
  const unavailable = await request("/health/ready");
  assert.equal(unavailable.status, 503);
  assert.equal((await unavailable.json()).status, "not_ready");
  assert.equal((await request("/health/live")).status, 200);
  assert.equal(server.exitCode, null);
  phase = "HTTP after PostgreSQL started again";
  docker(["start", container]);
  await eventually(async () => (await request("/health/ready")).status === 200);
  assert.equal(server.pid, pid);
  assert.equal(server.exitCode, null);
  assert.equal(poolError, true);
  pass("same API PID, live 200, ready 200 -> 503 -> 200 after warm pool outage");

  phase = "sessions and persistence";
  assert.equal((await request("/auth/me")).status, 401);
  assert.equal((await login(password, "https://invalid.example")).status, 403);
  for (let i = 0; i < 5; i++) assert.equal((await login("invalid-synthetic-password")).status, 401);
  assert.equal((await login()).status, 429);
  await delay(61_000);
  const auth = await login();
  assert.equal(auth.status, 200);
  const cookieHeader = auth.headers.get("set-cookie");
  assert.match(cookieHeader, /HttpOnly/i);
  const { csrfToken } = await auth.json();
  const headers = { cookie: cookieHeader.split(";")[0], "x-csrf-token": csrfToken, "content-type": "application/json" };
  assert.equal(JSON.parse(run("tools/grants.js", "pia_fresh", ["bootstrap"])).status, "granted");
  const portfolio = (slug) => ({ name: "Recovery evidence", slug, purpose: "Synthetic persistence verification", accessClassification: "internal" });
  const call = (path, method = "GET", body) => request(path, {
    method, headers, ...(body ? { body: JSON.stringify(body) } : {})
  });
  const base = "/v1/portfolios";
  const withoutCsrf = await request(base, { method: "POST", headers: {
    cookie: headers.cookie, "content-type": "application/json"
  }, body: JSON.stringify(portfolio("without-csrf")) });
  assert.equal(withoutCsrf.status, 403);
  const created = await call(base, "POST", portfolio("recovery-evidence"));
  assert.equal(created.status, 201);
  const main = base + "/" + (await created.json()).data.id;
  assert.equal((await call(base, "POST", portfolio("recovery-evidence"))).status, 409);
  const another = await call(base, "POST", portfolio("revoked-evidence"));
  assert.equal(another.status, 201);
  const anotherId = (await another.json()).data.id;
  const grants = JSON.parse(run("tools/grants.js", "pia_fresh", ["list", principal]));
  const grant = grants.find(item => item.scope.id === anotherId);
  assert.equal(JSON.parse(run("tools/grants.js", "pia_fresh", ["revoke", grant.id])).status, "revoked");
  assert.equal((await call(base + "/" + anotherId)).status, 404);
  assert.deepEqual((await (await call(base)).json()).data.map(item => item.slug), ["recovery-evidence"]);
  const project = await call(main + "/projects", "POST", {
    name: "Private fixture", slug: "private-fixture", purpose: "Synthetic project validation", accessClassification: "private"
  });
  assert.equal(project.status, 201);
  const projectPath = "/v1/projects/" + (await project.json()).data.id;
  assert.equal((await call(projectPath, "PATCH", { status: "active" })).status, 200);
  assert.equal((await call(main + "/archive", "POST")).status, 422);
  assert.equal((await call(projectPath + "/archive", "POST")).status, 200);
  const trail = JSON.parse(run("tools/audit.js", "pia_fresh", ["list", "--limit", "500"]));
  assert.ok(trail.some(event => event.action === "grant.revoked" && event.correlationId));
  assert.ok(trail.some(event => event.action === "catalog.project_archived"));
  for (const value of [password, headers.cookie.split("=")[1], csrfToken, hash]) {
    assert.equal(JSON.stringify(trail).includes(value), false);
  }
  pass("authentication, throttling, CSRF, scoped grants, catalog and audit secrecy");
  const exited = once(server, "exit");
  server.kill("SIGTERM");
  await exited;
  server = spawnApi();
  server.stderr.resume();
  await eventually(async () => (await request("/health/ready")).status === 200);
  const catalog = await request("/v1/portfolios", { headers });
  assert.equal(catalog.status, 200);
  assert.equal((await catalog.json()).data[0].slug, "recovery-evidence");
  assert.equal((await call("/auth/logout", "POST")).status, 204);
  assert.equal((await call("/auth/me")).status, 401);
  pass("authenticated write, session/catalog after restart and logout revocation");
} catch (error) {
  console.error("FAIL " + phase + " (" + (error.code ?? error.name) + ")");
  if (error instanceof assert.AssertionError && typeof error.actual === "number") {
    console.error("Observed status: " + error.actual + ", expected: " + error.expected);
  }
  process.exitCode = 1;
} finally {
  if (server && server.exitCode === null && server.signalCode === null) {
    const exited = once(server, "exit");
    server.kill("SIGTERM");
    await exited;
  }
  if (started) {
    docker(["stop", container]);
    console.log("Stopped disposable test container: " + container);
  }
}
