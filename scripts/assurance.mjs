#!/usr/bin/env node
// Verificações determinísticas da fiscalização: sem IA, sem dependências e sem escrever nos projetos auditados.
// O registro de achados é um CSV privado, fora de qualquer repositório.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const REPOS = {
  AVP: "Mayerikson/ai-venture-powerhouse", BIBLR: "Mayerikson/Biblr",
  ICS: "Mayerikson/intelligence-commerce-studio", PIA: "Mayerikson/Portfolio-Intelligence-Agent"
};
export const FIELDS = ["id", "projeto", "achado", "natureza", "severidade", "sha_auditado", "evidencia", "contraprova",
  "acao", "responsavel", "prazo", "estado", "prova", "sha_correcao", "corrigido_por", "revalidado_por", "revalidado_em", "resultado"];
const ENUMS = {
  projeto: [...Object.keys(REPOS), "PORTFOLIO"], natureza: ["FATO", "INFERENCIA", "NAO_VERIFICADO"],
  severidade: ["CRITICA", "ALTA", "MEDIA", "BAIXA"], estado: ["ABERTO", "CORRIGIDO", "FECHADO", "ACEITO"]
};
const SHA = /^[0-9a-f]{7,40}$/;
const isDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text) && new Date(text + "T00:00:00Z").toJSON()?.slice(0, 10) === text;

// O Excel em português pode regravar o arquivo em Windows-1252 e as datas como DD/MM/AAAA.
export function decode(bytes) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(bytes); } catch { return new TextDecoder("windows-1252").decode(bytes); }
}
const isoDate = (text) => text.replace(/^(\d{2})\/(\d{2})\/(\d{4})$/, "$3-$2-$1");

export function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  text = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  if (!text.endsWith("\n")) text += "\n";
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = false;
    } else if (c === '"' && cell === "") quoted = true;
    else if (c === ";" || c === "\n") {
      row.push(cell.trim()); cell = "";
      if (c === "\n") { if (row.some(Boolean)) rows.push(row); row = []; }
    } else cell += c;
  }
  if (quoted) throw new Error("aspas sem fechamento no CSV");
  return rows;
}

// Prova: PROJETO caminho /regex/ presente|ausente. Diz quando o defeito AINDA existe naquele arquivo.
export function parseProof(text) {
  const match = /^(AVP|BIBLR|ICS|PIA) (\S+) \/(.+)\/([ims]*) (presente|ausente)$/.exec(text);
  if (!match) throw new Error("prova deve ser: PROJETO caminho /regex/ presente|ausente");
  return { project: match[1], path: match[2], regex: new RegExp(match[3], match[4]), when: match[5] };
}

export function validate(rows) {
  const errors = [], seen = new Set();
  const [header, ...body] = rows;
  if (header?.join() !== FIELDS.join()) return { errors: ["cabeçalho diferente do esperado; gere um registro com init"], findings: [] };
  const findings = body.map((cells) => Object.fromEntries(FIELDS.map((name, i) => [name, cells[i] ?? ""])));
  for (const f of findings) { f.prazo = isoDate(f.prazo); f.revalidado_em = isoDate(f.revalidado_em); }
  body.forEach((cells, i) => {
    const f = findings[i], fail = (message) => errors.push(`${f.id || "linha " + (i + 2)}: ${message}`);
    if (cells.length !== FIELDS.length) fail("número de colunas diferente do cabeçalho");
    if (!f.id) fail("id é obrigatório"); else if (seen.has(f.id)) fail("id repetido");
    seen.add(f.id);
    for (const [name, allowed] of Object.entries(ENUMS)) if (!allowed.includes(f[name])) fail(`${name} deve ser ${allowed.join(", ")}`);
    for (const name of ["achado", "evidencia", "acao"]) if (!f[name]) fail(name + " é obrigatório");
    if (!f.sha_auditado || !f.sha_auditado.split(/[ ,]+/).every((sha) => SHA.test(sha))) fail("sha_auditado exige um ou mais SHAs");
    if (["CRITICA", "ALTA"].includes(f.severidade)) {
      for (const name of ["contraprova", "responsavel", ...(["ABERTO", "CORRIGIDO"].includes(f.estado) ? ["prazo"] : [])]) if (!f[name]) fail(`severidade ${f.severidade} exige ${name}`);
    }
    if (f.prazo && !isDate(f.prazo)) fail("prazo deve ser AAAA-MM-DD");
    if (f.prova) try { parseProof(f.prova); } catch (error) { fail(error.message); }
    if (["CORRIGIDO", "FECHADO"].includes(f.estado) && !(SHA.test(f.sha_correcao) && f.corrigido_por)) fail(f.estado + " exige sha_correcao e corrigido_por");
    if (["FECHADO", "ACEITO"].includes(f.estado)) {
      if (!f.revalidado_por || !isDate(f.revalidado_em) || !f.resultado) fail(f.estado + " exige revalidado_por, revalidado_em e resultado");
      if (f.estado === "ACEITO" && f.revalidado_por.toLowerCase() !== "founder") fail("só o Founder aceita um risco");
      if (f.estado === "FECHADO" && f.revalidado_por.toLowerCase() === f.corrigido_por.toLowerCase()) fail("quem corrigiu não revalida");
      if (f.projeto === "PIA" && /^pia\b/i.test(f.revalidado_por)) fail("o PIA não revalida achado sobre si mesmo");
    }
  });
  return { errors, findings };
}

export function reproduce(proof, content) {
  if (content === null) return "ARQUIVO_AUSENTE";
  return proof.regex.test(content) === (proof.when === "presente") ? "REPRODUZ" : "NAO_REPRODUZ";
}

export function verify(findings, read) {
  let failed = false;
  const lines = findings.filter((f) => f.prova).map((f) => {
    const proof = parseProof(f.prova);
    let result, note = "";
    try { result = reproduce(proof, read(proof.project, proof.path)); } catch { result = "NAO_VERIFICADO"; }
    if (f.estado === "FECHADO" && result === "REPRODUZ") { note = "REGRESSÃO: reabrir"; failed = true; }
    else if (f.estado === "CORRIGIDO" && result === "REPRODUZ") { note = "a correção não eliminou o defeito"; failed = true; }
    else if (f.estado !== "FECHADO" && result === "NAO_REPRODUZ") note = "pedir revalidação; não fechar automaticamente";
    else if (result === "ARQUIVO_AUSENTE") note = "arquivo movido ou removido: conferir à mão";
    return `${f.id.padEnd(12)} ${f.estado.padEnd(10)} ${result.padEnd(15)} ${note}`.trimEnd();
  });
  return { lines, failed, withoutProof: findings.filter((f) => !f.prova && f.estado !== "FECHADO").map((f) => f.id) };
}

// Estado do CI no instante do merge, não o estado atual.
export function ciAtMerge(mergedAt, checks) {
  if (checks.length === 0) return "SEM_CHECK";
  if (checks.some((c) => ["failure", "cancelled", "timed_out"].includes(c.conclusion))) return "FALHOU";
  if (checks.some((c) => !c.completed_at || c.completed_at > mergedAt)) return "ANTES_DO_FIM";
  return "VERDE";
}

export function wipReport(state, merges) {
  const active = (state.active_deliveries ?? []).filter((d) => d.status !== "DONE");
  const problems = active.length === 1 ? [] : [`há ${active.length} entregas ativas`];
  for (const { project, status } of state.portfolio_states ?? []) {
    if (/PAUSED|FROZEN/.test(status) && merges[project] > 0) problems.push(`${project} está ${status} e recebeu ${merges[project]} merges`);
  }
  return { active: active.map((d) => d.id).join(", ") || "nenhuma", problems };
}

const git = (dir, ...args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 64 << 20 });

function openRepos() {
  const base = mkdtempSync(join(tmpdir(), "pia-")), opened = {};
  const dir = (project) => {
    if (!opened[project]) {
      const target = join(base, project);
      execFileSync("git", ["clone", "-q", "--bare", "--filter=blob:none", "--single-branch", "--branch", "main",
        `https://github.com/${REPOS[project]}.git`, target], { stdio: "ignore", timeout: 300_000 });
      opened[project] = target;
    }
    return opened[project];
  };
  return {
    sha: (project) => git(dir(project), "rev-parse", "main").trim(),
    read: (project, path) => {
      const found = git(dir(project), "ls-tree", "--name-only", "main", "--", path).trim();
      return found === path ? git(dir(project), "show", "main:" + path) : null;
    },
    merges: (project, day) => git(dir(project), "log", "--first-parent", "--format=%H", `--since=${day}T23:59:59-03:00`, "main").split("\n").filter(Boolean).length,
    close: () => rmSync(base, { recursive: true, force: true })
  };
}

async function api(path) {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch("https://api.github.com/" + path, {
    headers: { accept: "application/vnd.github+json", "user-agent": "pia-assurance", ...(token ? { authorization: "Bearer " + token } : {}) },
    signal: AbortSignal.timeout(20_000), redirect: "error"
  });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

export async function pullReport(repository, since, get = api, limit = 10) {
  const recent = (await get(`repos/${repository}/pulls?state=closed&sort=updated&direction=desc&per_page=100`))
    .filter((p) => p.merged_at && p.merged_at >= since).sort((a, b) => b.merged_at.localeCompare(a.merged_at));
  const lines = [];
  for (const pull of recent.slice(0, limit)) {
    const { check_runs: checks } = await get(`repos/${repository}/commits/${pull.head.sha}/check-runs?per_page=100`);
    lines.push({ number: pull.number, ci: ciAtMerge(pull.merged_at, checks) });
  }
  return { lines, omitted: Math.max(0, recent.length - limit) };
}

async function snapshot(days) {
  const repos = openRepos(), since = new Date(Date.now() - days * 86_400_000).toISOString();
  let attention = false;
  try {
    for (const [project, repository] of Object.entries(REPOS)) {
      let sha = "NÃO VERIFICADO";
      try { sha = repos.sha(project); } catch { /* informado como não verificado */ }
      console.log(`\n${project} ${sha}`);
      try {
        const { protected: guarded } = await api(`repos/${repository}/branches/main`);
        console.log(`  main protegida: ${guarded ? "sim" : "NÃO"}`);
        attention ||= !guarded;
        const { lines, omitted } = await pullReport(repository, since);
        for (const { number, ci } of lines) { console.log(`  PR #${number}: CI no merge ${ci}`); attention ||= ci !== "VERDE"; }
        if (!lines.length) console.log(`  nenhuma PR integrada em ${days} dias`);
        if (omitted) console.log(`  ${omitted} PRs não conferidas (limite por execução)`);
      } catch (error) { console.log(`  API do GitHub: NÃO VERIFICADO (${error.message})`); attention = true; }
    }
    try {
      const state = JSON.parse(repos.read("AVP", "portfolio/active-delivery.yml"));
      const merges = Object.fromEntries(Object.keys(REPOS).map((p) => [p, repos.merges(p, state.reprioritization.date)]));
      const wip = wipReport(state, merges);
      console.log(`\nEntrega ativa: ${wip.active}. Merges desde o dia seguinte a ${state.reprioritization.date}: ${JSON.stringify(merges)}`);
      for (const problem of wip.problems) console.log("  DESVIO: " + problem);
      attention ||= wip.problems.length > 0;
    } catch { console.log("\nGovernança do AVP: NÃO VERIFICADO"); attention = true; }
  } finally { repos.close(); }
  return attention ? 2 : 0;
}

export function insideGit(path) {
  for (let dir = dirname(resolve(path)); ; dir = dirname(dir)) {
    if (existsSync(join(dir, ".git"))) return true;
    if (dir === dirname(dir)) return false;
  }
}

const HELP = `Uso: node scripts/assurance.mjs <comando>
  init <registro.csv>      cria um registro privado vazio
  check <registro.csv>     valida achados, responsáveis e revalidações
  verify <registro.csv>    repete as provas na main atual dos projetos
  snapshot [dias]          SHAs, proteção, CI no momento do merge e WIP (padrão: 14 dias)
Saída: 0 sem pendência, 1 registro inválido ou regressão, 2 algo exige atenção no snapshot`;

export async function main([command, argument]) {
  if (command === "snapshot") {
    const days = Number(argument ?? 14);
    if (!Number.isInteger(days) || days < 1 || days > 90) throw new Error("dias deve ficar entre 1 e 90");
    return snapshot(days);
  }
  if (!["init", "check", "verify"].includes(command) || !argument) { console.log(HELP); return 1; }
  if (insideGit(argument)) throw new Error("guarde o registro fora de qualquer repositório Git");
  if (command === "init") {
    writeFileSync(argument, "\uFEFF" + FIELDS.join(";") + "\r\n", { flag: "wx", mode: 0o600 });
    console.log("Criado: " + argument);
    return 0;
  }
  const { errors, findings } = validate(parseCsv(decode(readFileSync(argument))));
  if (errors.length) { console.error(errors.join("\n")); return 1; }
  const open = findings.filter((f) => ["ABERTO", "CORRIGIDO"].includes(f.estado));
  const today = new Date().toISOString().slice(0, 10), late = open.filter((f) => f.prazo && f.prazo < today);
  console.log(`${findings.length} achados válidos; ${open.length} em aberto; ${late.length} com prazo vencido${late.length ? ": " + late.map((f) => f.id).join(", ") : ""}`);
  if (command === "check") return 0;
  const repos = openRepos();
  try {
    const { lines, failed, withoutProof } = verify(findings, repos.read);
    console.log(lines.join("\n"));
    if (withoutProof.length) console.log("Conferência humana: " + withoutProof.join(", "));
    return failed ? 1 : 0;
  } finally { repos.close(); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then((code) => { process.exitCode = code; }, (error) => { console.error("ERRO: " + error.message); process.exitCode = 1; });
}
