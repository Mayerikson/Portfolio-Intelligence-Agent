-- This one-time cutover is run by the bootstrap administrator after provisioning.
DO $$
BEGIN
  IF EXISTS (
    SELECT FROM pg_roles
    WHERE rolname IN ('pia_app', 'pia_migrator', 'pia_retention', 'pia_audit_purger')
      AND (rolsuper OR rolcreaterole OR rolcreatedb OR rolreplication OR rolbypassrls
           OR rolcanlogin <> (rolname <> 'pia_audit_purger')
           OR EXISTS (SELECT FROM pg_auth_members WHERE member = pg_roles.oid))
  ) THEN
    RAISE EXCEPTION 'PIA database roles must be dedicated and unprivileged';
  END IF;
END;
$$;

REVOKE CREATE ON SCHEMA public FROM PUBLIC, pia_app, pia_retention, pia_audit_purger;
GRANT USAGE ON SCHEMA public TO pia_migrator, pia_app, pia_retention, pia_audit_purger;
GRANT CREATE ON SCHEMA public TO pia_migrator;
REVOKE ALL ON TABLE public.audit_events, public.schema_migrations, public.auth_sessions,
  public.access_grants, public.portfolios, public.projects FROM PUBLIC, pia_app, pia_retention, pia_audit_purger;
ALTER TABLE public.audit_events OWNER TO pia_migrator;
ALTER TABLE public.schema_migrations OWNER TO pia_migrator;
ALTER TABLE public.auth_sessions OWNER TO pia_migrator;
ALTER TABLE public.access_grants OWNER TO pia_migrator;
ALTER TABLE public.portfolios OWNER TO pia_migrator;
ALTER TABLE public.projects OWNER TO pia_migrator;

GRANT SELECT, INSERT, UPDATE ON public.auth_sessions, public.access_grants, public.portfolios, public.projects TO pia_app;
GRANT SELECT, INSERT ON public.audit_events TO pia_app;
GRANT SELECT (occurred_at), DELETE, INSERT ON public.audit_events TO pia_audit_purger;

CREATE OR REPLACE FUNCTION public.audit_events_guard() RETURNS trigger
LANGUAGE plpgsql SET search_path = pg_catalog, pg_temp AS $$
BEGIN
  IF TG_OP = 'DELETE' AND current_user = 'pia_audit_purger' THEN
    RETURN OLD;
  END IF;
  IF TG_OP = 'INSERT' AND (NEW.action <> 'audit.purged' OR current_user = 'pia_audit_purger') THEN
    RETURN NEW;
  END IF;
  RAISE EXCEPTION 'audit_events is append-only';
END;
$$;
ALTER FUNCTION public.audit_events_guard() OWNER TO pia_migrator;
REVOKE ALL ON FUNCTION public.audit_events_guard() FROM PUBLIC;
CREATE TRIGGER audit_events_protect_retention_record
  BEFORE INSERT ON public.audit_events FOR EACH ROW EXECUTE FUNCTION public.audit_events_guard();

CREATE FUNCTION public.pia_purge_audit(days integer, correlation uuid) RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
DECLARE
  cutoff timestamptz;
  deleted integer;
BEGIN
  IF days IS NULL OR days < 30 OR correlation IS NULL THEN
    RAISE EXCEPTION 'Retention requires at least 30 days and a correlation ID' USING ERRCODE = '22023';
  END IF;
  cutoff := statement_timestamp() - make_interval(days => days);
  DELETE FROM public.audit_events WHERE occurred_at < cutoff;
  GET DIAGNOSTICS deleted = ROW_COUNT;
  INSERT INTO public.audit_events (id, occurred_at, correlation_id, action, result, reason, metadata)
    VALUES (gen_random_uuid(), statement_timestamp(), correlation, 'audit.purged', 'success', 'retention',
      jsonb_build_object('deletedCount', deleted, 'olderThanDays', days, 'cutoff', cutoff, 'databaseRole', session_user));
  RETURN deleted;
END;
$$;
ALTER FUNCTION public.pia_purge_audit(integer, uuid) OWNER TO pia_audit_purger;
REVOKE ALL ON FUNCTION public.pia_purge_audit(integer, uuid) FROM PUBLIC, pia_app;
GRANT EXECUTE ON FUNCTION public.pia_purge_audit(integer, uuid) TO pia_retention;
