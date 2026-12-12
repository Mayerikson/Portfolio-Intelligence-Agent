import type { Pool } from "pg";
import type { AccessClassification, PortfolioStatus, ProjectStatus } from "@pia/contracts";
import { createAuditService, type AuditService } from "../audit/audit-service.js";
import { PgAuditStore } from "../audit/pg-store.js";
import type { AuditInput } from "../audit/types.js";
import { PgGrantStore } from "../policy/pg-store.js";
import type { AccessGrant } from "../policy/types.js";
import { CatalogError } from "./errors.js";
import type {
  CatalogReader,
  CatalogRepository,
  CatalogWriter,
  PortfolioRecord,
  ProjectFilter,
  ProjectRecord
} from "./types.js";

interface PortfolioRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  owner_id: string;
  status: PortfolioStatus;
  purpose: string;
  access_classification: AccessClassification;
  created_at: Date;
  updated_at: Date;
  archived_at: Date | null;
}

interface ProjectRow extends PortfolioRow {
  portfolio_id: string;
}

const PORTFOLIO_COLUMNS = "id, name, slug, description, owner_id, status, purpose, access_classification, created_at, updated_at, archived_at";
const PROJECT_COLUMNS = "id, portfolio_id, name, slug, description, owner_id, status, purpose, access_classification, created_at, updated_at, archived_at";

function toPortfolio(row: PortfolioRow): PortfolioRecord {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    ownerId: row.owner_id,
    status: row.status,
    purpose: row.purpose,
    accessClassification: row.access_classification,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    archivedAt: row.archived_at
  };
}

function toProject(row: ProjectRow): ProjectRecord {
  return { ...toPortfolio(row), portfolioId: row.portfolio_id, status: row.status as ProjectStatus };
}

function isUniqueViolation(error: unknown): boolean {
  return typeof error === "object" && error !== null && (error as { code?: string }).code === "23505";
}

class PgCatalogQueries implements CatalogReader {
  constructor(protected readonly db: Pool) {}

  async listPortfolios(ids: string[], includeArchived: boolean): Promise<PortfolioRecord[]> {
    if (ids.length === 0) return [];
    const result = await this.db.query<PortfolioRow>(
      "SELECT " + PORTFOLIO_COLUMNS + " FROM portfolios WHERE id = ANY($1::uuid[])" + (includeArchived ? "" : " AND archived_at IS NULL") + " ORDER BY name, id",
      [ids]
    );
    return result.rows.map(toPortfolio);
  }

  async findPortfolio(id: string): Promise<PortfolioRecord | null> {
    const result = await this.db.query<PortfolioRow>("SELECT " + PORTFOLIO_COLUMNS + " FROM portfolios WHERE id = $1", [id]);
    const row = result.rows[0];
    return row ? toPortfolio(row) : null;
  }

  async listProjects(portfolioId: string, filter: ProjectFilter): Promise<ProjectRecord[]> {
    if (filter.mode === "all") {
      const all = await this.db.query<ProjectRow>("SELECT " + PROJECT_COLUMNS + " FROM projects WHERE portfolio_id = $1 ORDER BY name, id", [portfolioId]);
      return all.rows.map(toProject);
    }
    const scoped = await this.db.query<ProjectRow>(
      "SELECT " + PROJECT_COLUMNS + " FROM projects WHERE portfolio_id = $1 AND (($2::boolean AND access_classification = 'internal') OR id = ANY($3::uuid[])) ORDER BY name, id",
      [portfolioId, filter.viaPortfolio, filter.projectIds]
    );
    return scoped.rows.map(toProject);
  }

  async findProject(id: string): Promise<ProjectRecord | null> {
    const result = await this.db.query<ProjectRow>("SELECT " + PROJECT_COLUMNS + " FROM projects WHERE id = $1", [id]);
    const row = result.rows[0];
    return row ? toProject(row) : null;
  }
}

class PgCatalogWriter extends PgCatalogQueries implements CatalogWriter {
  private readonly auditService: AuditService;

  constructor(db: Pool) {
    super(db);
    this.auditService = createAuditService({ store: new PgAuditStore(db), now: () => new Date() });
  }

  async insertPortfolio(record: PortfolioRecord): Promise<void> {
    try {
      await this.db.query(
        "INSERT INTO portfolios (" + PORTFOLIO_COLUMNS + ") VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)",
        [record.id, record.name, record.slug, record.description, record.ownerId, record.status, record.purpose, record.accessClassification, record.createdAt, record.updatedAt, record.archivedAt]
      );
    } catch (error) {
      if (isUniqueViolation(error)) throw new CatalogError("CONFLICT", "slug_taken");
      throw error;
    }
  }

  async updatePortfolio(record: PortfolioRecord): Promise<void> {
    await this.db.query(
      "UPDATE portfolios SET name = $2, description = $3, status = $4, purpose = $5, access_classification = $6, updated_at = $7, archived_at = $8 WHERE id = $1",
      [record.id, record.name, record.description, record.status, record.purpose, record.accessClassification, record.updatedAt, record.archivedAt]
    );
  }

  async insertProject(record: ProjectRecord): Promise<void> {
    try {
      await this.db.query(
        "INSERT INTO projects (" + PROJECT_COLUMNS + ") VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)",
        [record.id, record.portfolioId, record.name, record.slug, record.description, record.ownerId, record.status, record.purpose, record.accessClassification, record.createdAt, record.updatedAt, record.archivedAt]
      );
    } catch (error) {
      if (isUniqueViolation(error)) throw new CatalogError("CONFLICT", "slug_taken");
      throw error;
    }
  }

  async updateProject(record: ProjectRecord): Promise<void> {
    await this.db.query(
      "UPDATE projects SET name = $2, description = $3, status = $4, purpose = $5, access_classification = $6, updated_at = $7, archived_at = $8 WHERE id = $1",
      [record.id, record.name, record.description, record.status, record.purpose, record.accessClassification, record.updatedAt, record.archivedAt]
    );
  }

  async createGrants(grants: AccessGrant[]): Promise<void> {
    const store = new PgGrantStore(this.db);
    for (const grant of grants) await store.create(grant);
  }

  async audit(input: AuditInput): Promise<void> {
    await this.auditService.record(input);
  }
}

export class PgCatalogRepository implements CatalogRepository {
  readonly read: CatalogReader;

  constructor(private readonly pool: Pool) {
    this.read = new PgCatalogQueries(pool);
  }

  async transaction<T>(work: (tx: CatalogWriter) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");
      // The client exposes the same query() used by the stores; the cast keeps a single SQL path.
      const result = await work(new PgCatalogWriter(client as unknown as Pool));
      await client.query("COMMIT");
      return result;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }
}
