-- ============================================================================
-- DARC Design Team — Supabase Realtime Private Channel Authorization
-- Remediation for SECURITY-REVIEW.md Finding #2 (Per-Project Isolation)
-- ============================================================================
-- Idempotent migration for `realtime.messages` broadcast authorization.
--
-- Topic naming convention:
--   - `project:<projectId>` -> project members, project manager, or global admin only
--   - `user:<userId>`       -> that exact authenticated user only
--   - `org_global`          -> any authenticated workspace user
--
-- Note: Only turn OFF "Allow public access to channels" in Supabase Realtime
-- Settings AFTER `SUPABASE_JWT_SECRET` is configured in Cloudflare Worker and
-- the updated Worker + frontend are deployed.
-- ============================================================================

BEGIN;

CREATE SCHEMA IF NOT EXISTS auth_helpers;
GRANT USAGE ON SCHEMA auth_helpers TO authenticated, service_role, postgres;

-- Text-safe JWT subject extractor (DARC user IDs are prefixed text strings like `usr_ahmad`,
-- whereas Supabase's built-in `auth.uid()` casts `sub` to `uuid` and throws 22P02 on text IDs).
CREATE OR REPLACE FUNCTION auth_helpers.current_user_id()
RETURNS text
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT COALESCE(
    NULLIF(current_setting('request.jwt.claim.sub', true), ''),
    (NULLIF(current_setting('request.jwt.claims', true), '')::jsonb ->> 'sub')
  );
$$;

GRANT EXECUTE ON FUNCTION auth_helpers.current_user_id() TO authenticated, service_role, postgres;

CREATE OR REPLACE FUNCTION auth_helpers.is_admin()
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  uid text := auth_helpers.current_user_id();
BEGIN
  IF uid IS NULL OR uid = '' THEN
    RETURN false;
  END IF;
  RETURN EXISTS (
    SELECT 1
    FROM public.users
    WHERE id = uid
      AND (role_id IN ('admin', 'owner', 'superadmin') OR id = 'usr_ahmad')
  );
END;
$$;

CREATE OR REPLACE FUNCTION auth_helpers.is_project_member(p_id text)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path TO 'public', 'pg_temp'
AS $$
DECLARE
  uid text := auth_helpers.current_user_id();
BEGIN
  IF uid IS NULL OR uid = '' THEN
    RETURN false;
  END IF;
  RETURN EXISTS (
    SELECT 1
    FROM public.project_members
    WHERE project_id = p_id
      AND user_id = uid
  );
END;
$$;

GRANT EXECUTE ON FUNCTION auth_helpers.is_admin() TO authenticated, service_role, postgres;
GRANT EXECUTE ON FUNCTION auth_helpers.is_project_member(text) TO authenticated, service_role, postgres;

-- Note: `realtime.messages` is owned by `supabase_realtime_admin` and already
-- has RLS enabled by Supabase. Only create/drop policies here (no ALTER/GRANT).
DROP POLICY IF EXISTS "darc_realtime_private_select" ON realtime.messages;
CREATE POLICY "darc_realtime_private_select"
  ON realtime.messages
  FOR SELECT
  TO authenticated
  USING (
    realtime.messages.extension = 'broadcast'
    AND (
      realtime.topic() = 'org_global'
      OR (realtime.topic() = 'admin_all' AND auth_helpers.is_admin())
      OR realtime.topic() = ('user:' || (SELECT auth_helpers.current_user_id()))
      OR (
        realtime.topic() LIKE 'project:%'
        AND (
          auth_helpers.is_admin()
          OR EXISTS (
            SELECT 1
            FROM public.projects p
            LEFT JOIN public.project_members pm
              ON pm.project_id = p.id
             AND pm.user_id = (SELECT auth_helpers.current_user_id())
            WHERE p.deleted_at IS NULL
              AND p.id = substring(realtime.topic() FROM 9)
              AND (pm.user_id IS NOT NULL OR p.manager_id = (SELECT auth_helpers.current_user_id()))
          )
        )
      )
    )
  );

COMMIT;
