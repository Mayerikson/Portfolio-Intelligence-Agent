import { useEffect, useState } from "react";
import "./catalog.css";
import { CatalogPage } from "./CatalogPage";
import { LoginForm } from "./LoginForm";
import { useSession } from "./session";

type ApiState = "checking" | "ready" | "unavailable";
type Route = "overview" | "portfolio";
const nav = [
  ["OV", "Visão geral", "overview"],
  ["PF", "Portfólio", "portfolio"],
  ["OP", "Oportunidades", "opportunities"],
  ["EX", "Operações", "operations"],
  ["AI", "PIA Chat", "chat"]
] as const;

function currentRoute(): Route {
  return window.location.hash === "#portfolio" ? "portfolio" : "overview";
}

function App() {
  const [apiState, setApiState] = useState<ApiState>("checking");
  const [route, setRoute] = useState<Route>(currentRoute);
  const { state: session, login, logout, expire } = useSession();

  useEffect(() => {
    let active = true;
    fetch("/api/health/ready", { headers: { accept: "application/json" } })
      .then((response) => {
        if (!response.ok) throw new Error("API not ready");
        return response.json() as Promise<{ status?: string }>;
      })
      .then((payload) => {
        if (active) setApiState(payload.status === "ready" ? "ready" : "unavailable");
      })
      .catch(() => { if (active) setApiState("unavailable"); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const onHashChange = () => setRoute(currentRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const statusLabel = apiState === "ready" ? "API conectada" :
    apiState === "checking" ? "Verificando API" : "API indisponível";

  const ownerName = session.status === "authenticated" ? session.principal.displayName : "Sem sessão";
  const ownerHint = session.status === "authenticated" ? "Sessão ativa neste ambiente local" : "Entre para acessar o catálogo";

  const portfolioRoute = session.status === "checking"
    ? <p className="muted">Verificando sessão…</p>
    : session.status === "anonymous"
      ? <LoginForm onLogin={login} />
      : <CatalogPage onUnauthorized={expire} />;

  return <div className="shell">
    <aside className="sidebar">
      <a className="brand" href="#overview"><span className="brand-mark">P</span><span><b>PIA</b><small>PORTFOLIO INTELLIGENCE</small></span></a>
      <p className="nav-caption">WORKSPACE</p>
      <div className="workspace"><span className="workspace-avatar">M</span><span><b>Meu portfólio</b><small>Ambiente local</small></span></div>
      <nav aria-label="Navegação principal">
        {nav.map(([mark, label, id]) => {
          const contents = <><span>{mark}</span>{label}{id === "chat" && <i>IA</i>}</>;
          return id === "overview" || id === "portfolio"
            ? <a className={"nav-link" + (route === id ? " active" : "")} href={"#" + id} key={id}>{contents}</a>
            : <button className="nav-link disabled" type="button" disabled aria-disabled="true" title="Disponível em uma próxima etapa" key={id}>{contents}</button>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="autonomy"><span className="green-dot" /><div><b>Autonomia assistida</b><small>Princípio de produto e governança</small></div></div>
        <div className="owner"><span className="owner-avatar">{ownerName.slice(0, 1).toUpperCase()}</span><div><b>{ownerName}</b><small>{ownerHint}</small></div>{session.status === "authenticated" && <button className="link-button" type="button" onClick={() => void logout()}>Sair</button>}</div>
      </div>
    </aside>
    <main className="content" id="overview">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> <b>{route === "portfolio" ? "Portfólio" : "Visão geral"}</b></div><div className="top-actions"><span className="preview">FOUNDATION PREVIEW</span><span className={"api-state " + apiState}><i />{statusLabel}</span></div></header>
      {route === "portfolio" ? portfolioRoute : <>
      <section className="heading"><div><p className="eyebrow">PORTFOLIO INTELLIGENCE SYSTEM</p><h1>Visão geral</h1><p>Inteligência, contexto e controle para decisões melhores em todo o portfólio.</p></div><span className="version">◷ &nbsp;Fundação v0.2.0</span></section>
      <section className="hero">
        <div className="hero-copy"><span className="hero-label"><i /> FUNDAÇÃO DO SISTEMA</span><h2>Seu portfólio.<br /><em>Uma visão inteligente.</em></h2><p>O ambiente inicial do PIA está preparado. As capacidades de portfólio serão ativadas por etapas, com evidências, permissões e aprovação humana.</p><div className="hero-foot"><span>✓</span> Governança assistida definida como regra de produto</div></div>
        <div className="orbital" aria-hidden="true"><div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" /><div className="core">P</div><span className="sat sat-a">PI</span><span className="sat sat-b">OL</span><span className="sat sat-c">EX</span><small>CONNECTED INTELLIGENCE</small></div>
      </section>
      <section className="section-title"><div><h2>Estado da fundação</h2><p>Conectividade e capacidades atualmente disponíveis.</p></div><span>S0 / FOUNDATION</span></section>
      <section className="cards" aria-label="Estado da fundação">
        <article className="status-card"><div className="card-top"><span className="icon purple">PF</span><small>DISPONÍVEL</small></div><h3>Portfólio</h3><p>Catálogo interno de portfólios e projetos, com acesso controlado e auditoria.</p><footer><a href="#portfolio">Abrir o catálogo</a></footer></article>
        <article className="status-card"><div className="card-top"><span className="icon mint">EV</span><small>AGUARDANDO</small></div><h3>Fontes e evidências</h3><p>Nenhuma fonte externa está conectada ou autorizada.</p><footer>Conectores dependem de aprovação</footer></article>
        <article className="status-card"><div className="card-top"><span className="icon violet">EX</span><small>EM CONSTRUÇÃO</small></div><h3>API e infraestrutura</h3><p>{apiState === "ready" ? "API e banco responderam ao health check." : "Verificação de disponibilidade da API e do banco."}</p><footer>{statusLabel}</footer></article>
      </section>
      <section className="lower">
        <article className="panel" id="operations"><div className="panel-head"><div><h2>Próximas etapas</h2><p>Sequência de implementação aprovada.</p></div><span>S0–S7</span></div>
          <div className="stage"><b>00</b><div><strong>Fundação do software</strong><small>Workspace, CI, containers e health checks</small></div><i>CONCLUÍDA</i></div>
          <div className="stage"><b>01</b><div><strong>Identidade e segurança</strong><small>Autenticação, autorização e isolamento</small></div><i>ATUAL</i></div>
          <div className="stage"><b>02</b><div><strong>Portfolio Intelligence Core</strong><small>Catálogo e trilha de auditoria</small></div><i>EM REVISÃO</i></div>
        </article>
        <article className="panel"><div className="panel-head"><div><h2>Princípios operacionais</h2><p>Limites ativos em todas as fases.</p></div><span>◇</span></div><ul className="principles"><li>✓ Evidência antes de recomendação</li><li>✓ Acesso negado por padrão</li><li>✓ Dados isolados por projeto</li><li>✓ Aprovação humana para ações</li><li>✓ Nenhuma escrita externa no MVP</li></ul></article>
      </section>
      </>}
      <footer className="page-footer"><span>PIA v0.2.0 · Software Foundation</span><span>Assisted autonomy · Independent identity</span></footer>
    </main>
  </div>;
}

export default App;
