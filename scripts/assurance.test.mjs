import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { ciAtMerge, decode, FIELDS, insideGit, main, parseCsv, parseProof, pullReport, reproduce, validate, verify, wipReport } from "./assurance.mjs";

const base = {
  id: "T-01", projeto: "BIBLR", achado: "Exemplo sintético", natureza: "FATO", severidade: "ALTA", sha_auditado: "c05449a6",
  evidencia: "arquivo.py:10", contraprova: "nenhuma", acao: "corrigir", responsavel: "Founder", prazo: "2027-01-31", estado: "ABERTO",
  prova: "BIBLR vbp/a.py /defeito/ presente", sha_correcao: "", corrigido_por: "", revalidado_por: "", revalidado_em: "", resultado: ""
};
const closed = { estado: "FECHADO", sha_correcao: "abcdef1", corrigido_por: "Agente A", revalidado_por: "Agente B", revalidado_em: "2027-02-01", resultado: "não reproduz" };
const errorsOf = (...changes) => validate([FIELDS, ...changes.map((c) => FIELDS.map((k) => ({ ...base, ...c })[k]))]).errors.join("\n");

test("aceita um achado completo e um fechado por outra pessoa", () => {
  assert.equal(errorsOf({}, { id: "T-02", ...closed }), "");
});

test("recusa registros sem evidência, SHA, responsável ou estado válidos", () => {
  for (const [change, message] of [
    [{ evidencia: "" }, /evidencia é obrigatório/], [{ sha_auditado: "main" }, /sha_auditado/], [{ responsavel: "" }, /exige responsavel/],
    [{ contraprova: "" }, /exige contraprova/], [{ severidade: "URGENTE" }, /severidade deve ser/], [{ prazo: "2027-02-30" }, /prazo/],
    [{ prova: "olhar o código" }, /prova deve ser/], [{ estado: "CORRIGIDO" }, /exige sha_correcao/]
  ]) assert.match(errorsOf(change), message);
  assert.match(errorsOf({}, {}), /id repetido/);
});

test("separa quem corrige de quem revalida", () => {
  assert.match(errorsOf({ ...closed, revalidado_por: "agente a" }), /quem corrigiu não revalida/);
  assert.match(errorsOf({ ...closed, projeto: "PIA", revalidado_por: "PIA sessão 2" }), /não revalida achado sobre si mesmo/);
  assert.match(errorsOf({ ...closed, estado: "ACEITO" }), /só o Founder/);
  assert.equal(errorsOf({ ...closed, estado: "ACEITO", revalidado_por: "Founder", prazo: "" }), "");
  assert.match(errorsOf({ prazo: "" }), /exige prazo/);
});

test("lê CSV com aspas, ponto e vírgula, BOM e quebra do Windows", () => {
  assert.deepEqual(parseCsv('\uFEFFa;b\r\n"x; ""y""\r\nz";2\r\n;\r\n'), [["a", "b"], ['x; "y"\nz', "2"]]);
  assert.throws(() => parseCsv('a\n"x'), /aspas/);
  assert.equal(decode(Buffer.from("correção", "latin1")), "correção");
  assert.equal(decode(Buffer.from("correção", "utf8")), "correção");
  assert.equal(errorsOf({ prazo: "31/01/2027" }), "");
});

test("a prova reproduz conforme o texto está presente ou ausente", () => {
  assert.equal(reproduce(parseProof("ICS a/b.yml /REDIRECT/ ausente"), "outra coisa"), "REPRODUZ");
  assert.equal(reproduce(parseProof("ICS a/b.yml /redirect/i ausente"), "REDIRECT"), "NAO_REPRODUZ");
  assert.equal(reproduce(parseProof("ICS a/b.yml /x/ presente"), null), "ARQUIVO_AUSENTE");
});

test("verify acusa regressão e nunca fecha sozinho", () => {
  const run = (finding, content) => verify([{ ...base, ...finding }], () => { if (content instanceof Error) throw content; return content; });
  assert.equal(run(closed, "defeito").failed, true);
  assert.match(run(closed, "defeito").lines[0], /REGRESSÃO/);
  assert.match(run({}, "limpo").lines[0], /pedir revalidação/);
  assert.equal(run({}, "limpo").failed, false);
  assert.match(run({}, new Error("rede")).lines[0], /NAO_VERIFICADO/);
  assert.deepEqual(run({ prova: "" }, "").withoutProof, ["T-01"]);
});

test("CI vale pelo instante do merge", () => {
  const merged = "2026-12-12T00:48:02Z", check = (conclusion, completed_at) => ({ conclusion, completed_at });
  assert.equal(ciAtMerge(merged, []), "SEM_CHECK");
  assert.equal(ciAtMerge(merged, [check("success", "2026-12-12T00:47:00Z")]), "VERDE");
  assert.equal(ciAtMerge(merged, [check("success", "2026-12-12T00:49:00Z")]), "ANTES_DO_FIM");
  assert.equal(ciAtMerge(merged, [check("failure", "2026-12-12T00:48:24Z")]), "FALHOU");
  assert.equal(ciAtMerge(merged, [check(null, null)]), "ANTES_DO_FIM");
});

test("relatório de PRs ignora as não integradas e informa o que ficou de fora", async () => {
  const pull = (number, merged_at) => ({ number, merged_at, head: { sha: "s" + number } });
  const get = async (path) => path.includes("/pulls?") ? [pull(1, null), pull(2, "2027-01-02T00:00:00Z"), pull(3, "2027-01-03T00:00:00Z"), pull(4, "2026-01-01T00:00:00Z")] : { check_runs: [] };
  assert.deepEqual(await pullReport("x/y", "2027-01-01T00:00:00Z", get, 1), { lines: [{ number: 3, ci: "SEM_CHECK" }], omitted: 1 });
});

test("WIP acusa projeto pausado com atividade e mais de uma entrega", () => {
  const state = { active_deliveries: [{ id: "A", status: "ACTIVE" }], portfolio_states: [{ project: "BIBLR", status: "PAUSED_NOT_ACTIVE" }, { project: "AVP", status: "GOVERNANCE_CONTROL_PLANE" }] };
  assert.deepEqual(wipReport(state, { BIBLR: 0, AVP: 9 }).problems, []);
  assert.match(wipReport(state, { BIBLR: 2, AVP: 9 }).problems.join(), /BIBLR/);
  assert.match(wipReport({ ...state, active_deliveries: [] }, {}).problems.join(), /há 0 entregas/);
});

test("init cria fora de repositório, não sobrescreve e recusa dentro", async () => {
  const dir = mkdtempSync(join(tmpdir(), "pia-teste-")), file = join(dir, "achados.csv");
  try {
    assert.equal(await main(["init", file]), 0);
    assert.equal(await main(["check", file]), 0);
    await assert.rejects(main(["init", file]), /EEXIST/);
    mkdirSync(join(dir, ".git"));
    assert.equal(insideGit(file), true);
    await assert.rejects(main(["check", file]), /fora de qualquer repositório/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
