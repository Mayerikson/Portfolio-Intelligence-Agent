import { createAuditService, type AuditService } from "../audit/audit-service.js";
import type { AuditInput, AuditStore } from "../audit/types.js";
import type { AccessGrant, GrantStore } from "../policy/types.js";
import { CatalogError } from "./errors.js";
import type {
  CatalogReader,
  CatalogRepository,
  CatalogWriter,
  PortfolioRecord,
  ProjectFilter,
  ProjectRecord
} from "./types.js";

function byName<T extends { name: string; id: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}

class MemoryOps implements CatalogWriter {
  constructor(
    private readonly portfolios: Map<string, PortfolioRecord>,
    private readonly projects: Map<string, ProjectRecord>,
    private readonly stagedGrants: AccessGrant[],
    private readonly auditService: AuditService | null
  ) {}

  async listPortfolios(ids: string[], includeArchived: boolean): Promise<PortfolioRecord[]> {
    const wanted = new Set(ids);
    return byName([...this.portfolios.values()].filter((item) => wanted.has(item.id) && (includeArchived || item.archivedAt === null))).map((item) => ({ ...item }));
  }

  async findPortfolio(id: string): Promise<PortfolioRecord | null> {
    const found = this.portfolios.get(id);
    return found ? { ...found } : null;
  }

  async listProjects(portfolioId: string, filter: ProjectFilter): Promise<ProjectRecord[]> {
    const inPortfolio = [...this.projects.values()].filter((item) => item.portfolioId === portfolioId);
    if (filter.mode === "all") return byName(inPortfolio).map((item) => ({ ...item }));
    const ids = new Set(filter.projectIds);
    const visible = inPortfolio.filter((item) => (filter.viaPortfolio && item.accessClassification === "internal") || ids.has(item.id));
    return byName(visible).map((item) => ({ ...item }));
  }

  async findProject(id: string): Promise<ProjectRecord | null> {
    const found = this.projects.get(id);
    return found ? { ...found } : null;
  }

  async insertPortfolio(record: PortfolioRecord): Promise<void> {
    const taken = [...this.portfolios.values()].some((item) => item.archivedAt === null && item.slug === record.slug);
    if (taken) throw new CatalogError("CONFLICT", "slug_taken");
    this.portfolios.set(record.id, { ...record });
  }

  async updatePortfolio(record: PortfolioRecord): Promise<void> {
    this.portfolios.set(record.id, { ...record });
  }

  async insertProject(record: ProjectRecord): Promise<void> {
    const taken = [...this.projects.values()].some(
      (item) => item.archivedAt === null && item.portfolioId === record.portfolioId && item.slug === record.slug
    );
    if (taken) throw new CatalogError("CONFLICT", "slug_taken");
    this.projects.set(record.id, { ...record });
  }

  async updateProject(record: ProjectRecord): Promise<void> {
    this.projects.set(record.id, { ...record });
  }

  async createGrants(grants: AccessGrant[]): Promise<void> {
    this.stagedGrants.push(...grants);
  }

  async audit(input: AuditInput): Promise<void> {
    if (!this.auditService) throw new Error("Audit is not available in a read-only context");
    await this.auditService.record(input);
  }
}

export class MemoryCatalogRepository implements CatalogRepository {
  private portfolios = new Map<string, PortfolioRecord>();
  private projects = new Map<string, ProjectRecord>();

  constructor(
    private readonly grants: GrantStore,
    private readonly auditStore: AuditStore,
    private readonly now: () => Date
  ) {}

  get read(): CatalogReader {
    return new MemoryOps(this.portfolios, this.projects, [], null);
  }

  async transaction<T>(work: (tx: CatalogWriter) => Promise<T>): Promise<T> {
    const stagedPortfolios = new Map([...this.portfolios].map(([key, value]) => [key, { ...value }]));
    const stagedProjects = new Map([...this.projects].map(([key, value]) => [key, { ...value }]));
    const stagedGrants: AccessGrant[] = [];
    const audit = createAuditService({ store: this.auditStore, now: this.now });
    const result = await work(new MemoryOps(stagedPortfolios, stagedProjects, stagedGrants, audit));
    this.portfolios = stagedPortfolios;
    this.projects = stagedProjects;
    for (const grant of stagedGrants) await this.grants.create(grant);
    return result;
  }

  size(): { portfolios: number; projects: number } {
    return { portfolios: this.portfolios.size, projects: this.projects.size };
  }
}
