export type Classification = "internal" | "restricted" | "private";
export type PortfolioStatus = "active" | "paused" | "archived";
export type ProjectStatus = "planned" | "active" | "paused" | "completed" | "archived";

export interface PortfolioView {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  ownerId: string;
  status: PortfolioStatus;
  purpose: string;
  accessClassification: Classification;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
  permissions: { update: boolean; archive: boolean; createProject: boolean };
}

export interface ProjectView {
  id: string;
  portfolioId: string;
  name: string;
  slug: string;
  description: string | null;
  ownerId: string;
  status: ProjectStatus;
  purpose: string;
  accessClassification: Classification;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
  permissions: { update: boolean; archive: boolean };
}

export const CLASSIFICATION_LABEL: Record<Classification, string> = {
  internal: "Interno",
  restricted: "Restrito",
  private: "Privado"
};

export const CLASSIFICATION_RANK: Record<Classification, number> = { internal: 0, restricted: 1, private: 2 };

export const PORTFOLIO_STATUS_LABEL: Record<PortfolioStatus, string> = { active: "Ativo", paused: "Pausado", archived: "Arquivado" };

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  planned: "Planejado",
  active: "Ativo",
  paused: "Pausado",
  completed: "Concluído",
  archived: "Arquivado"
};
