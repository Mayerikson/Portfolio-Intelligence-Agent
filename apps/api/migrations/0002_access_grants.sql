CREATE TABLE access_grants (
  id uuid PRIMARY KEY,
  principal_id uuid NOT NULL,
  scope_type text NOT NULL CHECK (scope_type IN ('workspace', 'portfolio', 'project')),
  scope_id uuid NOT NULL,
  actions text[] NOT NULL CHECK (cardinality(actions) > 0),
  granted_by uuid NOT NULL,
  granted_at timestamptz NOT NULL,
  revoked_at timestamptz NULL
);

CREATE INDEX access_grants_principal_active_idx ON access_grants (principal_id) WHERE revoked_at IS NULL;
CREATE INDEX access_grants_scope_idx ON access_grants (scope_type, scope_id);
