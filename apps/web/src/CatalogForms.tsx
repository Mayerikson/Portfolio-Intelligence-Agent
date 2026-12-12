import { useState, type FormEvent, type ReactNode } from "react";
import { api } from "./api";
import { describeError } from "./errors";
import {
  CLASSIFICATION_LABEL,
  CLASSIFICATION_RANK,
  type Classification,
  type PortfolioView,
  type ProjectView
} from "./types";

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CLASSIFICATIONS: Classification[] = ["internal", "restricted", "private"];

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

interface CommonFields {
  name: string;
  slug: string;
  description: string;
  purpose: string;
  classification: Classification;
}

function validate(fields: CommonFields, needsSlug: boolean): string[] {
  const problems: string[] = [];
  if (fields.name.trim().length < 3) problems.push("O nome precisa ter ao menos 3 caracteres.");
  if (needsSlug && !SLUG_PATTERN.test(fields.slug)) problems.push("O identificador (slug) deve usar letras minúsculas, números e hífens.");
  if (fields.purpose.trim().length < 10) problems.push("O propósito precisa ter ao menos 10 caracteres.");
  return problems;
}

function ClassificationSelect({ value, minimum, onChange }: { value: Classification; minimum: Classification; onChange: (value: Classification) => void }) {
  return (
    <select value={value} onChange={(event) => onChange(event.target.value as Classification)}>
      {CLASSIFICATIONS.filter((item) => CLASSIFICATION_RANK[item] >= CLASSIFICATION_RANK[minimum]).map((item) => (
        <option value={item} key={item}>{CLASSIFICATION_LABEL[item]}</option>
      ))}
    </select>
  );
}

interface FormShellProps {
  title: string;
  submitLabel: string;
  problems: string[];
  serverError: string | null;
  busy: boolean;
  onSubmit: () => void;
  onCancel: () => void;
  children: ReactNode;
}

function FormShell({ title, submitLabel, problems, serverError, busy, onSubmit, onCancel, children }: FormShellProps) {
  const [touched, setTouched] = useState(false);
  return (
    <form
      className="catalog-form"
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        setTouched(true);
        if (problems.length === 0) onSubmit();
      }}
    >
      <h3>{title}</h3>
      {children}
      {touched && problems.length > 0 && <ul className="form-error" role="alert">{problems.map((item) => <li key={item}>{item}</li>)}</ul>}
      {serverError && <p className="form-error" role="alert">{serverError}</p>}
      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel} disabled={busy}>Cancelar</button>
        <button type="submit" className="btn primary" disabled={busy}>{busy ? "Salvando…" : submitLabel}</button>
      </div>
    </form>
  );
}

export function PortfolioForm({ initial, onSaved, onCancel }: { initial: PortfolioView | null; onSaved: (view: PortfolioView) => void; onCancel: () => void }) {
  const editing = initial !== null;
  const [fields, setFields] = useState<CommonFields>({
    name: initial?.name ?? "",
    slug: initial?.slug ?? "",
    description: initial?.description ?? "",
    purpose: initial?.purpose ?? "",
    classification: initial?.accessClassification ?? "internal"
  });
  const [status, setStatus] = useState<"active" | "paused">(initial?.status === "paused" ? "paused" : "active");
  const [slugEdited, setSlugEdited] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const patch = (changes: Partial<CommonFields>) => setFields((current) => ({ ...current, ...changes }));

  const submit = async () => {
    setBusy(true);
    setServerError(null);
    try {
      const description = fields.description.trim();
      const response = initial !== null
        ? await api<{ data: PortfolioView }>("/v1/portfolios/" + initial.id, {
            method: "PATCH",
            body: { name: fields.name.trim(), description: description === "" ? null : description, purpose: fields.purpose.trim(), accessClassification: fields.classification, status }
          })
        : await api<{ data: PortfolioView }>("/v1/portfolios", {
            method: "POST",
            body: { name: fields.name.trim(), slug: fields.slug, ...(description === "" ? {} : { description }), purpose: fields.purpose.trim(), accessClassification: fields.classification }
          });
      onSaved(response.data);
    } catch (error) {
      setServerError(describeError(error));
      setBusy(false);
    }
  };

  return (
    <FormShell
      title={editing ? "Editar portfólio" : "Novo portfólio"}
      submitLabel={editing ? "Salvar alterações" : "Criar portfólio"}
      problems={validate(fields, !editing)}
      serverError={serverError}
      busy={busy}
      onSubmit={() => void submit()}
      onCancel={onCancel}
    >
      <label>Nome<input value={fields.name} onChange={(event) => patch({ name: event.target.value, ...(editing || slugEdited ? {} : { slug: slugify(event.target.value) }) })} maxLength={120} /></label>
      {!editing && <label>Identificador (slug)<input value={fields.slug} onChange={(event) => { setSlugEdited(true); patch({ slug: event.target.value }); }} maxLength={80} /></label>}
      <label>Propósito<textarea value={fields.purpose} onChange={(event) => patch({ purpose: event.target.value })} maxLength={1000} rows={3} /></label>
      <label>Descrição (opcional)<textarea value={fields.description} onChange={(event) => patch({ description: event.target.value })} maxLength={2000} rows={2} /></label>
      <label>Classificação de acesso<ClassificationSelect value={fields.classification} minimum="internal" onChange={(value) => patch({ classification: value })} /></label>
      {editing && (
        <label>Situação
          <select value={status} onChange={(event) => setStatus(event.target.value as "active" | "paused")}>
            <option value="active">Ativo</option>
            <option value="paused">Pausado</option>
          </select>
        </label>
      )}
    </FormShell>
  );
}

export function ProjectForm({ portfolio, initial, onSaved, onCancel }: { portfolio: PortfolioView; initial: ProjectView | null; onSaved: (view: ProjectView) => void; onCancel: () => void }) {
  const editing = initial !== null;
  const [fields, setFields] = useState<CommonFields>({
    name: initial?.name ?? "",
    slug: initial?.slug ?? "",
    description: initial?.description ?? "",
    purpose: initial?.purpose ?? "",
    classification: initial?.accessClassification ?? portfolio.accessClassification
  });
  const [status, setStatus] = useState<"planned" | "active" | "paused" | "completed">(
    initial && initial.status !== "archived" ? initial.status : "planned"
  );
  const [slugEdited, setSlugEdited] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const patch = (changes: Partial<CommonFields>) => setFields((current) => ({ ...current, ...changes }));

  const submit = async () => {
    setBusy(true);
    setServerError(null);
    try {
      const description = fields.description.trim();
      const response = initial !== null
        ? await api<{ data: ProjectView }>("/v1/projects/" + initial.id, {
            method: "PATCH",
            body: { name: fields.name.trim(), description: description === "" ? null : description, purpose: fields.purpose.trim(), accessClassification: fields.classification, status }
          })
        : await api<{ data: ProjectView }>("/v1/portfolios/" + portfolio.id + "/projects", {
            method: "POST",
            body: { name: fields.name.trim(), slug: fields.slug, ...(description === "" ? {} : { description }), purpose: fields.purpose.trim(), accessClassification: fields.classification, status }
          });
      onSaved(response.data);
    } catch (error) {
      setServerError(describeError(error));
      setBusy(false);
    }
  };

  return (
    <FormShell
      title={editing ? "Editar projeto" : "Novo projeto"}
      submitLabel={editing ? "Salvar alterações" : "Criar projeto"}
      problems={validate(fields, !editing)}
      serverError={serverError}
      busy={busy}
      onSubmit={() => void submit()}
      onCancel={onCancel}
    >
      <label>Nome<input value={fields.name} onChange={(event) => patch({ name: event.target.value, ...(editing || slugEdited ? {} : { slug: slugify(event.target.value) }) })} maxLength={120} /></label>
      {!editing && <label>Identificador (slug)<input value={fields.slug} onChange={(event) => { setSlugEdited(true); patch({ slug: event.target.value }); }} maxLength={80} /></label>}
      <label>Propósito<textarea value={fields.purpose} onChange={(event) => patch({ purpose: event.target.value })} maxLength={1000} rows={3} /></label>
      <label>Descrição (opcional)<textarea value={fields.description} onChange={(event) => patch({ description: event.target.value })} maxLength={2000} rows={2} /></label>
      <label>Classificação de acesso<ClassificationSelect value={fields.classification} minimum={portfolio.accessClassification} onChange={(value) => patch({ classification: value })} /></label>
      <label>Situação
        <select value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
          <option value="planned">Planejado</option>
          <option value="active">Ativo</option>
          <option value="paused">Pausado</option>
          <option value="completed">Concluído</option>
        </select>
      </label>
    </FormShell>
  );
}
