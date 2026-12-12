import { useCallback, useEffect, useMemo, useState } from "react";
import { api, ApiError } from "./api";
import { PortfolioForm } from "./CatalogForms";
import { describeError } from "./errors";
import { PortfolioDetail } from "./PortfolioDetail";
import {
  CLASSIFICATION_LABEL,
  PORTFOLIO_STATUS_LABEL,
  type Classification,
  type PortfolioStatus,
  type PortfolioView
} from "./types";

type Load<T> = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; data: T };

export function CatalogPage({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [portfolios, setPortfolios] = useState<Load<PortfolioView[]>>({ status: "loading" });
  const [includeArchived, setIncludeArchived] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | PortfolioStatus>("all");
  const [classificationFilter, setClassificationFilter] = useState<"all" | Classification>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    setPortfolios((current) => (current.status === "ready" ? current : { status: "loading" }));
    try {
      const response = await api<{ data: PortfolioView[] }>("/v1/portfolios" + (includeArchived ? "?includeArchived=true" : ""));
      setPortfolios({ status: "ready", data: response.data });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        onUnauthorized();
        return;
      }
      setPortfolios({ status: "error", message: describeError(error) });
    }
  }, [includeArchived, onUnauthorized]);

  useEffect(() => {
    void load();
  }, [load]);

  const visible = useMemo(() => {
    if (portfolios.status !== "ready") return [];
    const term = search.trim().toLowerCase();
    return portfolios.data.filter(
      (item) =>
        (term === "" || item.name.toLowerCase().includes(term)) &&
        (statusFilter === "all" || item.status === statusFilter) &&
        (classificationFilter === "all" || item.accessClassification === classificationFilter)
    );
  }, [portfolios, search, statusFilter, classificationFilter]);

  const selected = portfolios.status === "ready" ? portfolios.data.find((item) => item.id === selectedId) ?? null : null;

  const changed = (message: string) => {
    setNotice(message);
    void load();
  };

  return (
    <>
      <section className="heading">
        <div>
          <p className="eyebrow">CATÁLOGO INTERNO</p>
          <h1>Portfólio</h1>
          <p>Portfólios e projetos com acesso, classificação e histórico de alterações.</p>
        </div>
        <button type="button" className="btn primary" onClick={() => { setCreating(true); setNotice(null); }}>Novo portfólio</button>
      </section>

      {notice && <p className="notice" role="status">{notice}</p>}

      {creating && (
        <section className="panel">
          <PortfolioForm
            initial={null}
            onCancel={() => setCreating(false)}
            onSaved={(view) => {
              setCreating(false);
              setSelectedId(view.id);
              changed("Portfólio criado.");
            }}
          />
        </section>
      )}

      <section className="toolbar" aria-label="Filtros">
        <input type="search" placeholder="Buscar por nome" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Buscar por nome" />
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "all" | PortfolioStatus)} aria-label="Filtrar por situação">
          <option value="all">Todas as situações</option>
          <option value="active">Ativo</option>
          <option value="paused">Pausado</option>
          <option value="archived">Arquivado</option>
        </select>
        <select value={classificationFilter} onChange={(event) => setClassificationFilter(event.target.value as "all" | Classification)} aria-label="Filtrar por classificação">
          <option value="all">Todas as classificações</option>
          <option value="internal">Interno</option>
          <option value="restricted">Restrito</option>
          <option value="private">Privado</option>
        </select>
        <label className="check"><input type="checkbox" checked={includeArchived} onChange={(event) => setIncludeArchived(event.target.checked)} /> Incluir arquivados</label>
      </section>

      {portfolios.status === "loading" && <div className="skeleton" aria-busy="true" aria-label="Carregando portfólios"><i /><i /><i /></div>}

      {portfolios.status === "error" && (
        <div className="state error" role="alert">
          <p>{portfolios.message}</p>
          <button type="button" className="btn" onClick={() => void load()}>Tentar novamente</button>
        </div>
      )}

      {portfolios.status === "ready" && portfolios.data.length === 0 && (
        <div className="state empty">
          <h3>Nenhum portfólio acessível</h3>
          <p>Crie o primeiro portfólio para começar. Se o botão for recusado, o owner ainda não tem permissão de criação.</p>
          <small>Na primeira execução, rode <code>npm run grants -- bootstrap</code> no terminal.</small>
        </div>
      )}

      {portfolios.status === "ready" && portfolios.data.length > 0 && visible.length === 0 && (
        <div className="state empty"><p>Nenhum portfólio corresponde aos filtros.</p></div>
      )}

      {visible.length > 0 && (
        <ul className="rows">
          {visible.map((item) => (
            <li key={item.id} className={(item.archivedAt ? "row archived " : "row ") + (item.id === selectedId ? "selected" : "")}>
              <div>
                <b>{item.name}</b>
                <small>{item.purpose}</small>
              </div>
              <span className="tag">{PORTFOLIO_STATUS_LABEL[item.status]}</span>
              <span className="tag soft">{CLASSIFICATION_LABEL[item.accessClassification]}</span>
              <div className="row-actions">
                <button type="button" className="btn small" onClick={() => setSelectedId(item.id === selectedId ? null : item.id)}>
                  {item.id === selectedId ? "Ocultar" : "Abrir"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {selected && (
        <PortfolioDetail
          key={selected.id}
          portfolio={selected}
          onClose={() => setSelectedId(null)}
          onChanged={changed}
          onUnauthorized={onUnauthorized}
        />
      )}
    </>
  );
}
