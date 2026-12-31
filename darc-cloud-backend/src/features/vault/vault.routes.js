import { Hono } from 'hono';
import { fetchVaultBackups, triggerDisasterRecovery, triggerDisasterBackup, getVaultWorkflowRuns } from './vault.service.js';
import { getDB } from '../../core/db.js';
import { logAudit } from '../../core/audit.js';

const vaultApp = new Hono();

// Middleware: Strictly enforce SuperAdmin permission for all Vault operations
vaultApp.use('*', async (c, next) => {
  const isDemo = c.get('isDemo');
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isAhmad = userId === 'usr_ahmad';
  const isAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || isAhmad || c.get('isAdmin');

  const traceId = c.req.header('x-darc-trace-id') || `darc_vault_${Date.now()}`;
  c.set('traceId', traceId);
  c.header('x-darc-trace-id', traceId);

  if (!isDemo && (c.get('isImpersonating') || c.get('impersonatedBy'))) {
    return c.json({
      error: 'غير مصرح: لا يمكن الوصول إلى مركز النسخ الاحتياطي أثناء جلسة انتحال الشخصية',
      code: 'VAULT_E02_IMPERSONATION_BLOCKED',
      traceId
    }, 403);
  }

  if (!isDemo && !isAdmin) {
    return c.json({
      error: 'غير مصرح: الوصول لمركز النسخ الاحتياطي والتعافي محصور بمدير النظام فقط',
      code: 'VAULT_E01_UNAUTHORIZED',
      traceId
    }, 403);
  }

  await next();
});

// GET /api/vault/backups - Fetch list of verified backups from Google Drive
vaultApp.get('/backups', async (c) => {
  const isDemo = c.get('isDemo');
  const force = c.req.query('force') === 'true';

  if (isDemo) {
    return c.json({
      total: 3,
      latestBackup: {
        id: 'demo_file_001',
        filename: 'darc_backup_demo_latest.sql.gz.enc',
        sizeFormatted: '184.50 KB',
        createdAt: new Date().toISOString(),
        hasSha256Checksum: true,
        cipher: 'AES-256-CBC (PBKDF2 100k rounds)',
        provider: 'Google Drive 5TB Vault (Demo)'
      },
      backups: [
        {
          id: 'demo_file_001',
          filename: 'darc_backup_demo_latest.sql.gz.enc',
          sizeFormatted: '184.50 KB',
          createdAt: new Date().toISOString(),
          hasSha256Checksum: true,
          cipher: 'AES-256-CBC (PBKDF2 100k rounds)',
          provider: 'Google Drive 5TB Vault (Demo)'
        },
        {
          id: 'demo_file_002',
          filename: 'darc_backup_demo_yesterday.sql.gz.enc',
          sizeFormatted: '182.10 KB',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          hasSha256Checksum: true,
          cipher: 'AES-256-CBC (PBKDF2 100k rounds)',
          provider: 'Google Drive 5TB Vault (Demo)'
        }
      ]
    });
  }

  try {
    const data = await fetchVaultBackups(c.env, force);
    return c.json(data);
  } catch (err) {
    console.error('[Vault API Error]:', err);
    return c.json({
      error: 'فشل في استرجاع قائمة النسخ الاحتياطية',
      code: 'VAULT_E03_DRIVE_UNREACHABLE'
    }, 500);
  }
});

// POST /api/vault/backup-now - Trigger instant database backup to Google Drive
vaultApp.post('/backup-now', async (c) => {
  const isDemo = c.get('isDemo');
  const userId = c.get('userId') || 'system';
  const traceId = c.get('traceId');

  if (isDemo) {
    return c.json({
      ok: true,
      traceId,
      message: 'تم إطلاق النسخ الاحتياطي في بيئة العرض (محاكاة)'
    });
  }

  try {
    const result = await triggerDisasterBackup(c.env);

    // Audit Log recording (non-blocking)
    const supabase = getDB(c.env);
    if (supabase) {
      logAudit(supabase, {
        userId,
        action: 'instant_backup_dispatched',
        entityType: 'vault',
        entityId: 'db_backup',
        payload: { traceId, dispatchedAt: result.dispatchedAt }
      }).catch(() => {});
    }

    return c.json({ ...result, traceId });
  } catch (err) {
    console.error('[Vault Backup Error]:', err);
    return c.json({
      error: err.message || 'فشل في إطلاق مسار النسخ الاحتياطي',
      code: 'VAULT_E08_BACKUP_DISPATCH_FAILED',
      traceId
    }, 500);
  }
});

// POST /api/vault/restore - Trigger automated disaster recovery / dry-run
vaultApp.post('/restore', async (c) => {
  const isDemo = c.get('isDemo');
  const userId = c.get('userId') || 'system';
  const traceId = c.get('traceId');
  const body = await c.req.json().catch(() => ({}));
  const { backupFilename, dryRun, confirmationPhrase } = body;

  if (isDemo) {
    return c.json({
      ok: true,
      dryRun: Boolean(dryRun),
      backupFilename: backupFilename || 'latest',
      traceId,
      message: 'تمت المحاكاة التجريبية بنجاح في جلسة العرض (Demo)'
    });
  }

  const cleanFilename = (backupFilename === undefined || backupFilename === null || backupFilename === '')
    ? 'latest'
    : (typeof backupFilename === 'string' ? backupFilename.trim() : '');
  if (cleanFilename !== 'latest' && !/^[a-zA-Z0-9._-]+\.sql\.gz\.enc$/.test(cleanFilename)) {
    return c.json({
      error: 'اسم ملف النسخة الاحتياطية غير صالح.',
      code: 'VAULT_E02_CONFIRMATION_INVALID',
      traceId
    }, 400);
  }

  if (!dryRun && confirmationPhrase !== 'RESTORE_PRODUCTION_DATABASE') {
    return c.json({
      error: 'عبارة التأكيد غير صحيحة. لحماية النظام، يجب كتابة: RESTORE_PRODUCTION_DATABASE',
      code: 'VAULT_E02_CONFIRMATION_INVALID',
      traceId
    }, 400);
  }

  try {
    const result = await triggerDisasterRecovery(c.env, {
      backupFilename: cleanFilename,
      dryRun: Boolean(dryRun),
      confirmationPhrase: dryRun ? '' : confirmationPhrase
    });

    // Audit Log recording (non-blocking)
    const supabase = getDB(c.env);
    if (supabase) {
      logAudit(supabase, {
        userId,
        action: dryRun ? 'disaster_recovery_rehearsal' : 'disaster_recovery_live',
        entityType: 'vault',
        entityId: cleanFilename,
        payload: { traceId, backupFilename: cleanFilename, dryRun: Boolean(dryRun), dispatchedAt: result.dispatchedAt }
      }).catch(() => {});
    }

    return c.json({ ...result, traceId });
  } catch (err) {
    console.error('[Vault Restore Error]:', err);
    return c.json({
      error: err.message || 'فشل في إطلاق مسار التعافي من الكوارث',
      code: 'VAULT_E07_RESTORE_FAILED',
      traceId
    }, 500);
  }
});

// GET /api/vault/runs - Live status of GitHub Actions backup & restore workflows
vaultApp.get('/runs', async (c) => {
  const isDemo = c.get('isDemo');
  if (isDemo) {
    return c.json({
      ok: true,
      runs: [
        {
          id: 1,
          name: 'Daily Encrypted Database Backup to Google Drive',
          status: 'completed',
          conclusion: 'success',
          event: 'schedule',
          createdAt: new Date().toISOString(),
          htmlUrl: 'https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-backup.yml'
        }
      ]
    });
  }

  try {
    const result = await getVaultWorkflowRuns(c.env);
    return c.json(result);
  } catch (err) {
    return c.json({ ok: false, error: err.message }, 500);
  }
});

export default vaultApp;
