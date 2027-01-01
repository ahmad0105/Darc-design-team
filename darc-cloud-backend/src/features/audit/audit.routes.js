import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { getDemoPayload } from '../demo/demo.service.js';
import { toCamelCase } from '../../utils/transformers.js';
import { getCachedUsers } from '../../core/cache.js';
import { hasPermission } from '../../utils/permissions.js';
import { logAudit } from '../../core/audit.js';

const auditApp = new Hono();

// Helper to escape CSV cell contents and neutralize Spreadsheet Formula Injection (CWE-1236)
function escapeCSV(val) {
  if (val === null || val === undefined) return '""';
  let str = typeof val === 'object' ? JSON.stringify(val) : String(val);
  const trimmed = str.trimStart();
  if (/^[=+@\-]/.test(trimmed) || /^[\t\r\n]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

// GET /api/audit or /api/audit/logs - Fetch audit logs with rich filters
auditApp.get('/', async (c) => {
  const isDemo = c.get('isDemo');
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isAhmad = userId === 'usr_ahmad';
  const isAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || isAhmad;

  const url = new URL(c.req.url);
  const rawLimit = parseInt(url.searchParams.get('limit') || '50', 10);
  const rawOffset = parseInt(url.searchParams.get('offset') || '0', 10);
  const limit = Math.min(Math.max(Number.isFinite(rawLimit) ? rawLimit : 50, 1), 2000);
  const offset = Math.max(Number.isFinite(rawOffset) ? rawOffset : 0, 0);
  const search = (url.searchParams.get('search') || '').trim().toLowerCase();
  const filterAction = url.searchParams.get('action');
  const filterEntityType = url.searchParams.get('entityType');
  const filterUserId = url.searchParams.get('userId');
  const startDate = url.searchParams.get('startDate');
  const endDate = url.searchParams.get('endDate');

  if (startDate && isNaN(new Date(startDate).getTime())) {
    return c.json({ error: 'تاريخ البدء غير صالح' }, 400);
  }
  if (endDate && isNaN(new Date(endDate).getTime())) {
    return c.json({ error: 'تاريخ النهاية غير صالح' }, 400);
  }

  if (isDemo) {
    const demoData = getDemoPayload();
    let logs = (demoData.auditLogs || []).map(log => {
      const u = demoData.users.find(usr => usr.id === log.userId);
      return {
        ...log,
        user: u ? { id: u.id, name: u.name, nameEn: u.nameEn, roleId: u.roleId, avatarColor: u.avatarColor, avatarUrl: u.avatarUrl } : null
      };
    });

    if (search) {
      logs = logs.filter(l => 
        (l.action && l.action.toLowerCase().includes(search)) ||
        (l.entityType && l.entityType.toLowerCase().includes(search)) ||
        (l.entityId && l.entityId.toLowerCase().includes(search)) ||
        (l.user && ((l.user.name && l.user.name.toLowerCase().includes(search)) || (l.user.nameEn && l.user.nameEn.toLowerCase().includes(search)))) ||
        JSON.stringify(l.details || {}).toLowerCase().includes(search)
      );
    }
    if (filterAction && filterAction !== 'all') {
      logs = logs.filter(l => l.action === filterAction);
    }
    if (filterEntityType && filterEntityType !== 'all') {
      logs = logs.filter(l => l.entityType === filterEntityType);
    }
    if (filterUserId && filterUserId !== 'all') {
      logs = logs.filter(l => l.userId === filterUserId);
    }
    if (startDate) {
      const startMs = new Date(startDate).getTime();
      logs = logs.filter(l => new Date(l.createdAt).getTime() >= startMs);
    }
    if (endDate) {
      const endMs = new Date(endDate).getTime();
      logs = logs.filter(l => new Date(l.createdAt).getTime() <= endMs);
    }

    const total = logs.length;
    const paged = logs.slice(offset, offset + limit);

    return c.json({
      ok: true,
      logs: paged,
      total,
      limit,
      offset
    });
  }

  const supabase = getDB(c.env);
  if (!supabase) {
    return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  }

  // Stealth Super Admin: never expose usr_ahmad existence via filtered total counts
  if (!isAhmad && filterUserId === 'usr_ahmad') {
    return c.json({ ok: true, logs: [], total: 0, limit, offset });
  }

  // Check permissions: Non-admins without view_audit_logs permission only see their own logs
  let effectiveUserId = null;
  if (!isAdmin) {
    const hasAuditPerm = await hasPermission(supabase, userId, roleId, 'view_audit_logs');
    if (!hasAuditPerm) {
      effectiveUserId = userId;
    }
  }

  // Fetch users for joining via in-memory cache (eliminates redundant DB query)
  const dbUsers = await getCachedUsers(supabase);
  const userMap = new Map((dbUsers || []).map(u => [u.id, {
    id: u.id,
    name: u.name,
    nameEn: u.nameEn || u.name_en || u.name,
    roleId: u.role_id,
    avatarColor: u.avatar_color,
    avatarUrl: u.avatar_url
  }]));

  let query = supabase.from('audit_logs').select('id, user_id, action, entity_type, entity_id, details, created_at', { count: 'exact' });
  if (!isAhmad) {
    query = query.neq('user_id', 'usr_ahmad').neq('entity_id', 'usr_ahmad');
  }

  if (effectiveUserId) {
    query = query.eq('user_id', effectiveUserId);
  } else if (filterUserId && filterUserId !== 'all') {
    query = query.eq('user_id', filterUserId);
  }

  if (filterAction && filterAction !== 'all') {
    query = query.eq('action', filterAction);
  }

  if (filterEntityType && filterEntityType !== 'all') {
    query = query.eq('entity_type', filterEntityType);
  }

  if (startDate) {
    query = query.gte('created_at', startDate);
  }

  if (endDate) {
    query = query.lte('created_at', endDate);
  }

  query = query.order('created_at', { ascending: false }).range(offset, offset + limit - 1);

  const { data: dbLogs, count, error } = await query;
  if (error) {
    console.error('[Audit Query Error]', error.message);
    return c.json({ error: 'فشل استرجاع سجل العمليات، يرجى المحاولة لاحقاً.' }, 500);
  }

  // Filter sensitive logs if not root admin
  const exposed = (isAhmad ? (dbLogs || []) : (dbLogs || []).filter(a => a.user_id !== 'usr_ahmad' && a.entity_id !== 'usr_ahmad')).map(log => ({
    ...toCamelCase(log),
    user: userMap.get(log.user_id) || null
  }));

  // Client-side search in details if search is present
  let finalLogs = exposed;
  if (search) {
    finalLogs = exposed.filter(l => 
      (l.action && l.action.toLowerCase().includes(search)) ||
      (l.entityType && l.entityType.toLowerCase().includes(search)) ||
      (l.entityId && l.entityId.toLowerCase().includes(search)) ||
      (l.user && ((l.user.name && l.user.name.toLowerCase().includes(search)) || (l.user.nameEn && l.user.nameEn.toLowerCase().includes(search)))) ||
      JSON.stringify(l.details || {}).toLowerCase().includes(search)
    );
  }

  return c.json({
    ok: true,
    logs: finalLogs,
    total: count || finalLogs.length,
    limit,
    offset
  });
});

// GET /api/audit/export - Stream CSV with UTF-8 BOM
auditApp.get('/export', async (c) => {
  const isDemo = c.get('isDemo');
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isAhmad = userId === 'usr_ahmad';
  const isAdmin = roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || isAhmad;
  const url = new URL(c.req.url);
  const calendarPref = url.searchParams.get('calendar') || 'gregorian';

  let effectiveUserId = null;
  const supabase = isDemo ? null : getDB(c.env);
  if (!isDemo && !supabase) {
    return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  }

  if (!isAdmin && !isDemo) {
    const hasAuditPerm = await hasPermission(supabase, userId, roleId, 'view_audit_logs');
    const hasExportPerm = await hasPermission(supabase, userId, roleId, 'export_reports');
    if (!hasAuditPerm && !hasExportPerm) {
      return c.json({ error: 'غير مصرح لك بتصدير سجل الرقابة' }, 403);
    }
    if (!hasAuditPerm) {
      effectiveUserId = userId;
    }
  } else if (!isAdmin && isDemo) {
    effectiveUserId = userId;
  }

  let logs = [];
  if (isDemo) {
    const demoData = getDemoPayload();
    let rawList = demoData.auditLogs || [];
    if (effectiveUserId) {
      rawList = rawList.filter(l => l.userId === effectiveUserId);
    }
    logs = rawList.map(log => {
      const u = demoData.users.find(usr => usr.id === log.userId);
      return {
        ...log,
        user: u ? { name: u.name, nameEn: u.nameEn, roleId: u.roleId } : null
      };
    });
  } else {
    const dbUsers = await getCachedUsers(supabase);
    const userMap = new Map((dbUsers || []).map(u => [u.id, {
      name: u.name,
      nameEn: u.name_en || u.name,
      roleId: u.role_id
    }]));

    let logQuery = supabase.from('audit_logs')
      .select('id, user_id, action, entity_type, entity_id, details, created_at')
      .order('created_at', { ascending: false })
      .limit(3000);

    if (effectiveUserId) {
      logQuery = logQuery.eq('user_id', effectiveUserId);
    }

    const { data: rawLogs } = await logQuery;

    const safeLogs = isAhmad ? (rawLogs || []) : (rawLogs || []).filter(a => a.user_id !== 'usr_ahmad' && a.entity_id !== 'usr_ahmad');
    logs = safeLogs.map(l => ({
      ...toCamelCase(l),
      user: userMap.get(l.user_id) || null
    }));
  }

  const csvRows = [];
  // UTF-8 BOM
  csvRows.push('\uFEFF');
  // Header row
  csvRows.push([
    escapeCSV('المعرف (ID)'),
    escapeCSV('التاريخ والوقت (Date & Time)'),
    escapeCSV('اسم المستخدم (User / Actor)'),
    escapeCSV('الدور الوظيفي (Role)'),
    escapeCSV('نوع الإجراء (Action)'),
    escapeCSV('نوع العنصر (Entity Type)'),
    escapeCSV('معرف العنصر (Entity ID)'),
    escapeCSV('التفاصيل والتغييرات (Details)')
  ].join(','));

  logs.forEach(log => {
    const userName = log.user ? `${log.user.name || ''} (${log.user.nameEn || ''})`.trim() : 'النظام / System';
    const userRole = log.user ? log.user.roleId : '—';
    const calLocale = calendarPref === 'hijri' ? 'ar-SA-u-ca-islamic-umalqura' : 'ar-u-ca-gregory';
    const dtMs = log.createdAt ? Date.parse(log.createdAt) : NaN;
    const dt = Number.isFinite(dtMs) ? new Date(dtMs).toLocaleString(calLocale, { dateStyle: 'short', timeStyle: 'medium' }) : '—';
    const detailText = typeof log.details === 'object' ? JSON.stringify(log.details) : String(log.details || '');

    csvRows.push([
      escapeCSV(log.id),
      escapeCSV(dt),
      escapeCSV(userName),
      escapeCSV(userRole),
      escapeCSV(log.action),
      escapeCSV(log.entityType),
      escapeCSV(log.entityId || '—'),
      escapeCSV(detailText)
    ].join(','));
  });

  const csvContent = csvRows.join('\r\n');
  const dateStr = new Date().toISOString().split('T')[0];

  return new Response(csvContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="DARC_Audit_Logs_${dateStr}.csv"`,
      'Cache-Control': 'no-store'
    }
  });
});

const CLIENT_ALLOWED_AUDIT_ACTIONS = new Set(['export_report', 'print_report', 'view_report']);

// POST /api/audit - Insert a client-side audit entry (strictly allowlisted)
auditApp.post('/', async (c) => {
  const userId = c.get('userId');
  if (!userId) return c.json({ error: 'غير مصرح' }, 401);
  const isDemo = c.get('isDemo');

  if (isDemo) {
    return c.json({ ok: true, isDemo: true });
  }

  const body = await c.req.json().catch(() => ({}));
  const supabase = getDB(c.env);
  if (!supabase) {
    return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);
  }

  const action = String(body.action || '').trim().slice(0, 100);
  if (!CLIENT_ALLOWED_AUDIT_ACTIONS.has(action)) {
    return c.json({ error: 'إجراء التدقيق غير مسموح من العميل' }, 403);
  }
  const entityType = String(body.entityType || 'report').trim().slice(0, 100);
  const entityId = body.entityId ? String(body.entityId).trim().slice(0, 100) : null;
  const rawDetails = (body.details && typeof body.details === 'object' && !Array.isArray(body.details)) ? body.details : {};
  const detailsStr = JSON.stringify(rawDetails);
  const safeDetails = detailsStr.length > 50000 ? { summary: 'Payload exceeded size limit' } : rawDetails;

  await logAudit(supabase, {
    userId,
    action,
    entityType,
    entityId,
    payload: safeDetails
  });

  return c.json({ ok: true });
});

export default auditApp;
