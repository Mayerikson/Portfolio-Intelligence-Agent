import type { AccessClassification, PortfolioStatus, ProjectStatus } from "@pia/contracts";
import type { AuditInput } from "../audit/types.js";
import type { AccessGrant } from "../policy/types.js";

export interface PortfolioRecord {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  ownerId: string;
  status: PortfolioStatus;
  purpose: string;
  accessClassification: AccessClassification;
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
}

export interface ProjectRecord {
  id: string;
  portfolioId: string;
  name: string;
  slug: string;
  description: string | null;
  ownerId: string;
  status: ProjectStatus;
  purpose: string;
  accessClassification: AccessClassification;
  createdAt: Date;
  updatedAt: Date;
  archivedAt: Date | null;
}

export type ProjectFilter =
  | { mode: "all" }
  | { mode: "scoped"; viaPortfolio: boolean; projectIds: string[] };

export interface CatalogReader {
  listPortfolios(ids: string[], includeArchived: boolean): Promise<PortfolioRecord[]>;
  findPortfolio(id: string): Promise<PortfolioRecord | null>;
  listProjects(portfolioId: string, filter: ProjectFilter): Promise<ProjectRecord[]>;
  findProject(id: string): Promise<ProjectRecord | null>;
}

export interface CatalogWriter extends CatalogReader {
  insertPortfolio(record: PortfolioRecord): Promise<void>;
  updatePortfolio(record: PortfolioRecord): Promise<void>;
  insertProject(record: ProjectRecord): Promise<void>;
  updateProject(record: ProjectRecord): Promise<void>;
  createGrants(grants: AccessGrant[]): Promise<void>;
  audit(input: AuditInput): Promise<void>;
}

export interface CatalogRepository {
  readonly read: CatalogReader;
  transaction<T>(work: (tx: CatalogWriter) => Promise<T>): Promise<T>;
}

export interface RequestContext {
  principalId: string;
  correlationId: string;
}
