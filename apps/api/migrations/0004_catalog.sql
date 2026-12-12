CREATE TABLE portfolios (
  id uuid PRIMARY KEY,
  name varchar(120) NOT NULL,
  slug varchar(80) NOT NULL,
  description text NULL,
  owner_id uuid NOT NULL,
  status text NOT NULL CHECK (status IN ('active', 'paused', 'archived')),
  purpose text NOT NULL,
  access_classification text NOT NULL CHECK (access_classification IN ('internal', 'restricted', 'private')),
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  archived_at timestamptz NULL,
  CHECK ((status = 'archived') = (archived_at IS NOT NULL))
);

CREATE UNIQUE INDEX portfolios_slug_active_uidx ON portfolios (slug) WHERE archived_at IS NULL;
CREATE INDEX portfolios_owner_idx ON portfolios (owner_id);
CREATE INDEX portfolios_status_idx ON portfolios (status);

CREATE TABLE projects (
  id uuid PRIMARY KEY,
  portfolio_id uuid NOT NULL REFERENCES portfolios (id),
  name varchar(120) NOT NULL,
  slug varchar(80) NOT NULL,
  description text NULL,
  owner_id uuid NOT NULL,
  status text NOT NULL CHECK (status IN ('planned', 'active', 'paused', 'completed', 'archived')),
  purpose text NOT NULL,
  access_classification text NOT NULL CHECK (access_classification IN ('internal', 'restricted', 'private')),
  created_at timestamptz NOT NULL,
  updated_at timestamptz NOT NULL,
  archived_at timestamptz NULL,
  CHECK ((status = 'archived') = (archived_at IS NOT NULL))
);

CREATE UNIQUE INDEX projects_slug_active_uidx ON projects (portfolio_id, slug) WHERE archived_at IS NULL;
CREATE INDEX projects_portfolio_idx ON projects (portfolio_id);
CREATE INDEX projects_owner_idx ON projects (owner_id);
CREATE INDEX projects_status_idx ON projects (status);
