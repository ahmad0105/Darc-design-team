-- ==============================================================================
-- DARC DESIGN TEAM — RECENT LOGIN DEVICES, PHONE COLUMN & PERFORMANCE INDEXES
-- Idempotent | Supabase Linter Clean | Postgres Best Practices Compliant
-- Target Project: yjfmrpwkjstxldnwegob
-- ==============================================================================

BEGIN;

-- 1. Dedicated phone and last_active_at columns on users (backfills phone from custom_fields->>'phone')
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS phone TEXT;

ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS last_active_at TIMESTAMP WITH TIME ZONE;

UPDATE public.users
SET phone = LEFT(custom_fields->>'phone', 32)
WHERE phone IS NULL
  AND custom_fields ? 'phone'
  AND NULLIF(TRIM(custom_fields->>'phone'), '') IS NOT NULL;

-- 2. Dedicated user_login_devices table (per-account recent login sessions)
--    Admin impersonation sessions are strictly excluded at the application layer
--    and never inserted into this table.
CREATE TABLE IF NOT EXISTS public.user_login_devices (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  device_key VARCHAR(64) NOT NULL,
  device_type VARCHAR(20) NOT NULL DEFAULT 'desktop' CHECK (device_type IN ('desktop', 'mobile', 'tablet')),
  os VARCHAR(60) NOT NULL DEFAULT 'Unknown',
  browser VARCHAR(60) NOT NULL DEFAULT 'Unknown',
  device_label VARCHAR(120) NOT NULL DEFAULT 'Unknown Device',
  masked_ip VARCHAR(64) NOT NULL DEFAULT '***',
  country VARCHAR(10),
  city VARCHAR(80),
  auth_method VARCHAR(32) NOT NULL DEFAULT 'password',
  session_id_hash VARCHAR(64) NOT NULL,
  jti VARCHAR(80),
  first_seen_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  last_seen_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Enforce one active row per (user_id, device_key) for clean upsert without duplicate device spam
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_login_devices_user_key
  ON public.user_login_devices (user_id, device_key);

-- Fast per-user ordered fetch for GET /api/auth/devices
CREATE INDEX IF NOT EXISTS idx_user_login_devices_user_last_seen
  ON public.user_login_devices (user_id, last_seen_at DESC)
  WHERE revoked_at IS NULL;

-- Auto-update updated_at trigger
DROP TRIGGER IF EXISTS trg_user_login_devices_updated_at ON public.user_login_devices;
CREATE TRIGGER trg_user_login_devices_updated_at
  BEFORE UPDATE ON public.user_login_devices
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Enable RLS (Supabase security best practice: TO authenticated + InitPlan (SELECT auth.uid()) + WITH CHECK)
ALTER TABLE public.user_login_devices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS user_login_devices_select_self ON public.user_login_devices;
CREATE POLICY user_login_devices_select_self
  ON public.user_login_devices
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid())::text = user_id);

DROP POLICY IF EXISTS user_login_devices_delete_self ON public.user_login_devices;
CREATE POLICY user_login_devices_delete_self
  ON public.user_login_devices
  FOR DELETE
  TO authenticated
  USING ((SELECT auth.uid())::text = user_id);

DROP POLICY IF EXISTS user_login_devices_update_self ON public.user_login_devices;
CREATE POLICY user_login_devices_update_self
  ON public.user_login_devices
  FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid())::text = user_id)
  WITH CHECK ((SELECT auth.uid())::text = user_id);

GRANT ALL ON TABLE public.user_login_devices TO service_role;
GRANT SELECT, UPDATE, DELETE ON TABLE public.user_login_devices TO authenticated;

-- 3. Missing High-Impact Query Performance Indexes (Identified via Query Audit)

-- Telemetry/Diagnostics incident feed: .eq('entity_type','incident').eq('action','error_incident').order('created_at', desc)
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity_action_created
  ON public.audit_logs (entity_type, action, created_at DESC);

-- Remove duplicate notifications index flagged by Supabase Performance Advisor
DROP INDEX IF EXISTS public.idx_notifications_user_created;

-- Bootstrap recent comments feed: .is('deleted_at', null).order('created_at', desc).limit(35)
CREATE INDEX IF NOT EXISTS idx_comments_active_created_desc
  ON public.comments (created_at DESC)
  WHERE deleted_at IS NULL;

-- Bootstrap user pending reminders: .eq('user_id', uid).is('sent_at', null).order('remind_at', asc)
CREATE INDEX IF NOT EXISTS idx_reminders_user_pending_remind_at
  ON public.reminders (user_id, remind_at ASC)
  WHERE sent_at IS NULL;

-- Invite activation lookup: .in('invite_token', [...])
CREATE INDEX IF NOT EXISTS idx_users_invite_token_active
  ON public.users (invite_token)
  WHERE invite_token IS NOT NULL;

-- Active user presence / telemetry lookup
CREATE INDEX IF NOT EXISTS idx_users_active_last_active
  ON public.users (last_active_at DESC)
  WHERE status = 'active';

COMMIT;
