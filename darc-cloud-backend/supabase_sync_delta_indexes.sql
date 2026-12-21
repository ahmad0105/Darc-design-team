-- ============================================================================
-- DARC Design Team — Delta Sync Performance Indexes
-- Supports fast index-only/index-scan queries for GET /api/sync/delta
-- Idempotent: safe to run multiple times in Supabase SQL Editor.
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_tasks_project_updated
  ON public.tasks (project_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_documents_project_updated
  ON public.documents (project_id, updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_comments_updated
  ON public.comments (updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_projects_updated
  ON public.projects (updated_at DESC);

CREATE INDEX IF NOT EXISTS idx_notifications_user_created
  ON public.notifications (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_notifications_user_read
  ON public.notifications (user_id, read_at DESC)
  WHERE read_at IS NOT NULL;
