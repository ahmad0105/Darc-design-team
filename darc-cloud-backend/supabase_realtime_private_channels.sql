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
      OR realtime.topic() = ('user:' || (SELECT auth.uid())::text)
      OR (
        realtime.topic() LIKE 'project:%'
        AND (
          auth_helpers.is_admin()
          OR EXISTS (
            SELECT 1
            FROM public.projects p
            LEFT JOIN public.project_members pm
              ON pm.project_id = p.id
             AND pm.user_id = (SELECT auth.uid())::text
            WHERE p.deleted_at IS NULL
              AND p.id = substring(realtime.topic() FROM 9)
              AND (pm.user_id IS NOT NULL OR p.manager_id = (SELECT auth.uid())::text)
          )
        )
      )
    )
  );

COMMIT;
