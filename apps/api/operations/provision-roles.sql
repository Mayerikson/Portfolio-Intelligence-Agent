-- Run with psql as the bootstrap administrator on the target PIA database.
\set ON_ERROR_STOP on
\getenv app_password PIA_APP_DB_PASSWORD
\getenv migrator_password PIA_MIGRATOR_DB_PASSWORD
\getenv retention_password PIA_RETENTION_DB_PASSWORD
BEGIN;
SELECT format('CREATE ROLE %I LOGIN PASSWORD %L', role_name, password)
FROM (VALUES ('pia_app', :'app_password'), ('pia_migrator', :'migrator_password'),
             ('pia_retention', :'retention_password')) AS roles(role_name, password)
WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = role_name)
\gexec
SELECT 'CREATE ROLE pia_audit_purger NOLOGIN'
WHERE NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'pia_audit_purger')
\gexec
COMMIT;
