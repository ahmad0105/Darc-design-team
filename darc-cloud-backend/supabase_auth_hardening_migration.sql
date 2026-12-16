-- ==============================================================================
-- DARC DESIGN TEAM — AUTH & SESSION HARDENING MIGRATION (B1, B3, B6)
-- Idempotent | Supabase Linter Clean | Postgres Best Practices Compliant
-- ==============================================================================

BEGIN;

-- 1. Dedicated atomic token_version column on users (replaces JSONB read-modify-write race)
ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 1;

UPDATE public.users
SET token_version = GREATEST(1, COALESCE((custom_fields->>'tokenVersion')::INTEGER, 1))
WHERE custom_fields ? 'tokenVersion'
  AND (custom_fields->>'tokenVersion') ~ '^[0-9]+$'
  AND token_version < GREATEST(1, (custom_fields->>'tokenVersion')::INTEGER);

-- 2. Dedicated durable revoked_sessions table (replaces 25-entry JSONB array cap)
CREATE TABLE IF NOT EXISTS public.revoked_sessions (
  jti TEXT PRIMARY KEY,
  sid VARCHAR(64),
  user_id VARCHAR(50) REFERENCES public.users(id) ON DELETE CASCADE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (NOW() + INTERVAL '30 days'),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_revoked_sessions_user_expires
  ON public.revoked_sessions (user_id, expires_at DESC);

CREATE INDEX IF NOT EXISTS idx_revoked_sessions_sid
  ON public.revoked_sessions (sid)
  WHERE sid IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_revoked_sessions_expires_at
  ON public.revoked_sessions (expires_at);

ALTER TABLE public.revoked_sessions ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE public.revoked_sessions TO service_role;

-- 3. Dedicated single-use WebAuthn / MFA challenge consumption table (prevents cookie replay)
CREATE TABLE IF NOT EXISTS public.webauthn_used_challenges (
  cid VARCHAR(64) PRIMARY KEY,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT (NOW() + INTERVAL '10 minutes'),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_webauthn_used_challenges_expires_at
  ON public.webauthn_used_challenges (expires_at);

ALTER TABLE public.webauthn_used_challenges ENABLE ROW LEVEL SECURITY;
GRANT ALL ON TABLE public.webauthn_used_challenges TO service_role;

-- 4. Stable session family ID (sid) on user_login_devices so sliding refresh preserves single-device revocation
ALTER TABLE public.user_login_devices
  ADD COLUMN IF NOT EXISTS sid VARCHAR(64);

CREATE INDEX IF NOT EXISTS idx_user_login_devices_sid
  ON public.user_login_devices (sid)
  WHERE sid IS NOT NULL AND revoked_at IS NULL;

COMMIT;
