CREATE TABLE auth_sessions (
  token_hash text PRIMARY KEY,
  principal_id uuid NOT NULL,
  csrf_token text NOT NULL,
  created_at timestamptz NOT NULL,
  last_seen_at timestamptz NOT NULL,
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz NULL
);

CREATE INDEX auth_sessions_principal_idx ON auth_sessions (principal_id);
CREATE INDEX auth_sessions_expires_idx ON auth_sessions (expires_at);
