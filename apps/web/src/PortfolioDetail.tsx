import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "./api";
import { ProjectForm, PortfolioForm } from "./CatalogForms";
import { describeError } from "./errors";
import {
  CLASSIFICATION_LABEL,
  PORTFOLIO_STATUS_LABEL,
  PROJECT_STATUS_LABEL,
  type PortfolioView,
  type ProjectView
} from "./types";

type Load<T> = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; data: T };
type Mode =
  | { kind: "none" }
  | { kind: "edit-portfolio" }
  | { kind: "new-project" }
  | { kind: "edit-project"; project: ProjectView }
  | { kind: "confirm-portfolio" }
  | { kind: "confirm-project"; project: ProjectView };

interface Props {
  portfolio: PortfolioView;
  onClose: () => void;
  onChanged: (message: string) => void;
  onUnauthorized: () => void;
}

export function PortfolioDetail({ portfolio, onClose, onChanged, onUnauthorized }: Props) {
  const [projects, setProjects] = useState<Load<ProjectView[]>>({ status: "loading" });
  const [mode, setMode] = useState<Mode>({ kind: "none" });
  const [actionError, setActionError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadProjects = useCallback(async () => {
    setProjects({ status: "loading" });
    try {
      const response = await api<{ data: ProjectView[] }>("/v1/portfolios/" + portfolio.id + "/projects?includeArchived=true");
      setProjects({ status: "ready", data: response.data });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        onUnauthorized();
        return;
      }
      setProjects({ status: "error", message: describeError(error) });
    }
  }, [portfolio.id, onUnauthorized]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  const archive = async (path: string, successMessage: string) => {
    setBusy(true);
    setActionError(null);
    try {
      await api<unknown>(path, { method: "POST" });
      setMode({ kind: "none" });
      onChanged(successMessage);
      await loadProjects();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        onUnauthorized();
        return;
      }
      setActionError(describeError(error));
    } finally {
      setBusy(false);
    }
  };

  const afterSave = (message: string) => {
    setMode({ kind: "none" });
    onChanged(message);
    void loadProjects();
  };

  return (
    <section className="panel detail" aria-label={"Portfólio " + portfolio.name}>
      <div className="panel-head">
        <div>
          <h2>{portfolio.name}</h2>
          <p>{portfolio.purpose}</p>
        </div>
        <button type="button" className="btn" onClick={onClose}>Fechar</button>
      </div>

      <dl className="facts">
        <div><dt>Situação</dt><dd>{PORTFOLIO_STATUS_LABEL[portfolio.status]}</dd></div>
        <div><dt>Classificação</dt><dd>{CLASSIFICATION_LABEL[portfolio.accessClassification]}</dd></div>
        <div><dt>Identificador</dt><dd>{portfolio.slug}</dd></div>
        <div><dt>Atualizado</dt><dd>{new Date(portfolio.updatedAt).toLocaleString("pt-BR")}</dd></div>
      </dl>
      {portfolio.description && <p className="muted">{portfolio.description}</p>}

      <div className="actions-row">
        {portfolio.permissions.update && <button type="button" className="btn" onClick={() => setMode({ kind: "edit-portfolio" })}>Editar portfólio</button>}
        {portfolio.permissions.archive && <button type="button" className="btn danger" onClick={() => setMode({ kind: "confirm-portfolio" })}>Arquivar portfólio</button>}
      </div>

      {actionError && <p className="form-error" role="alert">{actionError}</p>}

      {mode.kind === "edit-portfolio" && (
        <PortfolioForm initial={portfolio} onCancel={() => setMode({ kind: "none" })} onSaved={() => afterSave("Portfólio atualizado.")} />
      )}

      {mode.kind === "confirm-portfolio" && (
        <div className="confirm" role="alertdialog" aria-label="Confirmar arquivamento">
          <p>Arquivar o portfólio <b>{portfolio.name}</b>? Ele deixa de aceitar novos projetos e sai da lista padrão. Não há exclusão definitiva.</p>
          <div className="form-actions">
            <button type="button" className="btn" onClick={() => setMode({ kind: "none" })} disabled={busy}>Cancelar</button>
            <button type="button" className="btn danger" disabled={busy} onClick={() => void archive("/v1/portfolios/" + portfolio.id + "/archive", "Portfólio arquivado.")}>Confirmar arquivamento</button>
          </div>
        </div>
      )}

      <div className="section-row">
        <h3>Projetos</h3>
        {portfolio.permissions.createProject && <button type="button" className="btn primary" onClick={() => setMode({ kind: "new-project" })}>Novo projeto</button>}
      </div>

      {mode.kind === "new-project" && (
        <ProjectForm portfolio={portfolio} initial={null} onCancel={() => setMode({ kind: "none" })} onSaved={() => afterSave("Projeto criado.")} />
      )}
      {mode.kind === "edit-project" && (
        <ProjectForm portfolio={portfolio} initial={mode.project} onCancel={() => setMode({ kind: "none" })} onSaved={() => afterSave("Projeto atualizado.")} />
      )}
      {mode.kind === "confirm-project" && (
        <div className="confirm" role="alertdialog" aria-label="Confirmar arquivamento do projeto">
          <p>Arquivar o projeto <b>{mode.project.name}</b>? Ele deixa de aceitar edições.</p>
          <div className="form-actions">
            <button type="button" className="btn" onClick={() => setMode({ kind: "none" })} disabled={busy}>Cancelar</button>
            <button type="button" className="btn danger" disabled={busy} onClick={() => void archive("/v1/projects/" + mode.project.id + "/archive", "Projeto arquivado.")}>Confirmar arquivamento</button>
          </div>
        </div>
      )}

      {projects.status === "loading" && <div className="skeleton" aria-busy="true" aria-label="Carregando projetos"><i /><i /><i /></div>}
      {projects.status === "error" && (
        <div className="state error" role="alert">
          <p>{projects.message}</p>
          <button type="button" className="btn" onClick={() => void loadProjects()}>Tentar novamente</button>
        </div>
      )}
      {projects.status === "ready" && projects.data.length === 0 && (
        <div className="state empty">
          <p>Nenhum projeto visível neste portfólio.</p>
          <small>Projetos restritos ou privados aparecem apenas para quem tem acesso direto a eles.</small>
        </div>
      )}
      {projects.status === "ready" && projects.data.length > 0 && (
        <ul className="rows">
          {projects.data.map((project) => (
            <li key={project.id} className={project.archivedAt ? "row archived" : "row"}>
              <div>
                <b>{project.name}</b>
                <small>{project.purpose}</small>
              </div>
              <span className="tag">{PROJECT_STATUS_LABEL[project.status]}</span>
              <span className="tag soft">{CLASSIFICATION_LABEL[project.accessClassification]}</span>
              <div className="row-actions">
                {project.permissions.update && <button type="button" className="btn small" onClick={() => setMode({ kind: "edit-project", project })}>Editar</button>}
                {project.permissions.archive && <button type="button" className="btn small danger" onClick={() => setMode({ kind: "confirm-project", project })}>Arquivar</button>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
