-- ============================================================================
-- DARC Design Team — RLS Scope Hardening & Least-Privilege Grants
-- Remediation for SECURITY-REVIEW.md Finding #4
-- ============================================================================
-- Architecture note:
--   The Cloudflare Worker backend authenticates users via internal HttpOnly JWTs
--   and queries Supabase using `service_role` (which bypasses RLS).
--   This migration ensures that if PostgREST is ever accessed directly by
--   `authenticated` or `anon`, overly broad USING (true) policies and CRUD grants
--   cannot leak comments, task_history, or user records across projects.
--
-- Idempotent: safe to run multiple times in Supabase SQL Editor.
-- ============================================================================

BEGIN;

-- 1. Revoke broad default CRUD grants from anon and authenticated on public tables
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON ALL TABLES IN SCHEMA public FROM authenticated;
-- Prevent direct PostgREST reads of sensitive company settings (e.g., WhatsApp API keys)
REVOKE SELECT ON TABLE public.company FROM anon, authenticated;

-- 2. Drop overly permissive policies on users, comments & task_history (if present)
DROP POLICY IF EXISTS "Allow read comments" ON public.comments;
DROP POLICY IF EXISTS "comments_select_all" ON public.comments;
DROP POLICY IF EXISTS "comments_select_policy" ON public.comments;
DROP POLICY IF EXISTS "Allow authenticated read task_history" ON public.task_history;
DROP POLICY IF EXISTS "task_history_select_all" ON public.task_history;
DROP POLICY IF EXISTS "task_history_select_policy" ON public.task_history;
DROP POLICY IF EXISTS "users_select_all" ON public.users;
DROP POLICY IF EXISTS "Allow read users" ON public.users;
DROP POLICY IF EXISTS "users_select_policy" ON public.users;

-- 3. Ensure RLS is enabled on sensitive tables
ALTER TABLE public.company ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_members ENABLE ROW LEVEL SECURITY;

-- 3b. Company: restrict direct SELECT to admins / service_role (settings may contain API keys)
DROP POLICY IF EXISTS "company_select_policy" ON public.company;
DROP POLICY IF EXISTS "company_select_admin_only" ON public.company;
CREATE POLICY "company_select_admin_only"
  ON public.company
  FOR SELECT
  TO authenticated
  USING (
    auth_helpers.is_admin() OR (SELECT auth.role()) = 'service_role'
  );

-- 4. Users: authenticated role may only read its own row (never full directory with sensitive columns)
DROP POLICY IF EXISTS "users_select_self_only" ON public.users;
CREATE POLICY "users_select_self_only"
  ON public.users
  FOR SELECT
  TO authenticated
  USING (id = auth.uid()::text);

-- 5. Comments: scoped strictly to project members / project manager
DROP POLICY IF EXISTS "comments_select_project_members" ON public.comments;
CREATE POLICY "comments_select_project_members"
  ON public.comments
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.tasks t
      LEFT JOIN public.project_members pm
        ON pm.project_id = t.project_id
       AND pm.user_id = auth.uid()::text
      LEFT JOIN public.projects p
        ON p.id = t.project_id
      WHERE t.id = comments.task_id
        AND (pm.user_id IS NOT NULL OR p.manager_id = auth.uid()::text)
    )
  );

-- 6. Task History: scoped strictly to project members / project manager
DROP POLICY IF EXISTS "task_history_select_project_members" ON public.task_history;
CREATE POLICY "task_history_select_project_members"
  ON public.task_history
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.tasks t
      LEFT JOIN public.project_members pm
        ON pm.project_id = t.project_id
       AND pm.user_id = auth.uid()::text
      LEFT JOIN public.projects p
        ON p.id = t.project_id
      WHERE t.id = task_history.task_id
        AND (pm.user_id IS NOT NULL OR p.manager_id = auth.uid()::text)
    )
  );

-- 7. Preserve full backend Worker access via service_role
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO service_role;

COMMIT;
