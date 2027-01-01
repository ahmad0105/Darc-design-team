import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { toCamelCase } from '../../utils/transformers.js';
import { isStealthUser, maskStealthTask, maskStealthDocument, maskStealthProject } from '../../utils/stealth.js';

const syncApp = new Hono();

const MAX_DELTA_WINDOW_MS = 5 * 60 * 1000; // 5 minutes max cursor window; older falls back to full bootstrap
const CLOCK_OVERLAP_MS = 2000;             // 2s safety overlap against concurrent commits / clock drift
const MAX_ROWS_PER_TABLE = 100;            // Safety cap to prevent oversized delta payloads

function isGlobalAdminUser(userId, roleId) {
  return roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';
}

function parseFiniteSortOrder(val) {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string' && val.trim() !== '') {
    const parsed = Number(val.trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function normalizeDeltaTask(t, isAhmad) {
  const masked = maskStealthTask(t, isAhmad);
  const candidates = [
    masked?.sort_order,
    masked?.sortOrder,
    masked?.custom_fields?.sortOrder,
    masked?.custom_fields?.sort_order,
    masked?.customFields?.sortOrder,
    masked?.customFields?.sort_order
  ];
  let sortOrder = 0;
  for (const cand of candidates) {
    const parsed = parseFiniteSortOrder(cand);
    if (parsed !== null) {
      sortOrder = parsed;
      break;
    }
  }
  return { ...masked, sort_order: sortOrder, sortOrder };
}

// GET /api/sync/delta?since=<ms>
// Lightweight, cache-free, RBAC-scoped incremental sync endpoint for cross-account & catch-up updates.
syncApp.get('/delta', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');
  const isDemo = Boolean(c.get('isDemo') || userId === 'usr_demo');

  c.header('Cache-Control', 'no-store');
  if (!userId) return c.json({ error: 'غير مصرح' }, 401);
  if (isDemo) return c.json({ error: 'الوضع التجريبي معزول ولا يستخدم المزامنة الحية' }, 403);

  const supabase = getDB(c.env);
  if (!supabase) return c.json({ error: 'خدمة قاعدة البيانات غير مهيأة حالياً' }, 503);

  // Capture authoritative serverTime BEFORE queries so no concurrent writes during execution are missed
  const serverTime = Date.now();
  const sinceRaw = c.req.query('since');
  const sinceMs = Number(sinceRaw);

  if (!sinceRaw || !Number.isFinite(sinceMs) || sinceMs <= 0 || (serverTime - sinceMs) > MAX_DELTA_WINDOW_MS) {
    return c.json({
      ok: true,
      fullSyncRequired: true,
      serverTime
    });
  }

  // Clamp future client-skewed timestamps safely to serverTime
  const safeSinceMs = Math.min(sinceMs, serverTime);
  const effectiveSinceIso = new Date(Math.max(0, safeSinceMs - CLOCK_OVERLAP_MS)).toISOString();
  const isAdmin = isGlobalAdminUser(userId, roleId);
  const isAhmad = userId === 'usr_ahmad';
  let canViewAll = isAdmin || roleId === 'portfolio_manager' || roleId === 'account_permissions_manager';
  if (!canViewAll && roleId) {
    const { data: roleRow } = await supabase.from('roles').select('permissions').eq('id', roleId).maybeSingle();
    const rPerms = Array.isArray(roleRow?.permissions) ? roleRow.permissions : [];
    canViewAll = rPerms.includes('*') || rPerms.includes('view_all_projects') || rPerms.includes('manage_projects');
  }

  // 1. Resolve authoritative live project visibility for this user (enables instant revocation pruning)
  let authorizedProjectIds = [];
  if (canViewAll) {
    const { data: activeProjects, error: projErr } = await supabase
      .from('projects')
      .select('id')
      .is('deleted_at', null);
    if (projErr) return c.json({ error: 'تعذر التحقق من المشاريع' }, 500);
    authorizedProjectIds = (activeProjects || []).map((p) => p?.id).filter(Boolean);
  } else {
    const [{ data: managed, error: mgrErr }, { data: memberships, error: memErr }] = await Promise.all([
      supabase.from('projects').select('id').eq('manager_id', userId).is('deleted_at', null),
      supabase.from('project_members').select('project_id').eq('user_id', userId)
    ]);
    if (mgrErr || memErr) return c.json({ error: 'تعذر التحقق من عضوية المشاريع' }, 500);

    const idSet = new Set((managed || []).map((p) => p?.id).filter(Boolean));
    const memberIds = Array.from(new Set((memberships || []).map((m) => m?.project_id).filter(Boolean)));
    if (memberIds.length > 0) {
      const { data: activeMemberProjects } = await supabase
        .from('projects')
        .select('id')
        .in('id', memberIds)
        .is('deleted_at', null);
      for (const p of activeMemberProjects || []) {
        if (p?.id) idSet.add(p.id);
      }
    }
    authorizedProjectIds = Array.from(idSet);
  }

  const authorizedSet = new Set(authorizedProjectIds);

  // 2. Parallel delta queries (all indexed, capped at MAX_ROWS_PER_TABLE)
  // Note: `notifications` has NO `updated_at` or `deleted_at` column — strictly uses `created_at` / `read_at`.
  const emptyResult = Promise.resolve({ data: [], error: null });

  const projectsQuery = authorizedProjectIds.length > 0 || isAdmin
    ? (isAdmin
        ? supabase.from('projects').select('*').gte('updated_at', effectiveSinceIso).limit(MAX_ROWS_PER_TABLE)
        : supabase.from('projects').select('*').in('id', authorizedProjectIds).gte('updated_at', effectiveSinceIso).limit(MAX_ROWS_PER_TABLE))
    : emptyResult;

  const tasksQuery = authorizedProjectIds.length > 0
    ? supabase.from('tasks').select('*').in('project_id', authorizedProjectIds).gte('updated_at', effectiveSinceIso).limit(MAX_ROWS_PER_TABLE)
    : emptyResult;

  const docsQuery = authorizedProjectIds.length > 0
    ? supabase.from('documents').select('*').in('project_id', authorizedProjectIds).gte('updated_at', effectiveSinceIso).limit(MAX_ROWS_PER_TABLE)
    : emptyResult;

  const commentsQuery = authorizedProjectIds.length > 0
    ? supabase.from('comments').select('*').gte('updated_at', effectiveSinceIso).limit(MAX_ROWS_PER_TABLE)
    : emptyResult;

  const notificationsQuery = supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .or(`created_at.gte.${effectiveSinceIso},read_at.gte.${effectiveSinceIso}`)
    .limit(MAX_ROWS_PER_TABLE);

  const [projRes, taskRes, docRes, commentRes, notifRes] = await Promise.all([
    projectsQuery,
    tasksQuery,
    docsQuery,
    commentsQuery,
    notificationsQuery
  ]);

  if (projRes.error || taskRes.error || docRes.error || commentRes.error || notifRes.error) {
    return c.json({ ok: true, fullSyncRequired: true, serverTime, authorizedProjectIds });
  }

  const rawProjects = projRes.data || [];
  const rawTasks = taskRes.data || [];
  const rawDocs = docRes.data || [];
  const rawCommentsAll = commentRes.data || [];
  const rawNotifs = notifRes.data || [];

  // Safety cap: if any table reached MAX_ROWS_PER_TABLE, fall back to full bootstrap
  if (
    rawProjects.length >= MAX_ROWS_PER_TABLE ||
    rawTasks.length >= MAX_ROWS_PER_TABLE ||
    rawDocs.length >= MAX_ROWS_PER_TABLE ||
    rawCommentsAll.length >= MAX_ROWS_PER_TABLE ||
    rawNotifs.length >= MAX_ROWS_PER_TABLE
  ) {
    return c.json({
      ok: true,
      fullSyncRequired: true,
      serverTime,
      authorizedProjectIds
    });
  }

  // 3. Enrich changed active projects with `members` and `memberIds` so frontend project shape matches bootstrap
  let enrichedProjects = rawProjects;
  const activeChangedProjIds = rawProjects.filter((p) => !p.deleted_at).map((p) => p.id);
  if (activeChangedProjIds.length > 0) {
    const { data: pmRows } = await supabase
      .from('project_members')
      .select('project_id, user_id, role_id')
      .in('project_id', activeChangedProjIds);
    const byProject = new Map();
    for (const row of pmRows || []) {
      if (!byProject.has(row.project_id)) byProject.set(row.project_id, []);
      byProject.get(row.project_id).push(row);
    }
    enrichedProjects = rawProjects.map((p) => {
      if (p.deleted_at) return p;
      const pMembers = byProject.get(p.id) || [];
      return {
        ...p,
        members: pMembers.map((m) => toCamelCase(m)),
        memberIds: pMembers.map((m) => m.user_id)
      };
    });
  }

  // 4. Strictly scope comments to authorized projects (never leak cross-project comments)
  let scopedComments = [];
  if (rawCommentsAll.length > 0) {
    const commentTaskIds = Array.from(new Set(rawCommentsAll.map((cm) => cm.task_id).filter(Boolean)));
    if (commentTaskIds.length > 0) {
      const { data: commentTasks } = await supabase
        .from('tasks')
        .select('id, project_id')
        .in('id', commentTaskIds);
      const taskProjMap = new Map((commentTasks || []).map((t) => [t.id, t.project_id]));
      scopedComments = rawCommentsAll.filter((cm) => {
        if (!isAhmad && cm.user_id === 'usr_ahmad') return false;
        const pid = taskProjMap.get(cm.task_id);
        return Boolean(pid && authorizedSet.has(pid));
      });
    }
  }

  const exposedProjects = enrichedProjects.map((p) => maskStealthProject(p, isAhmad));
  const exposedTasks = rawTasks.map((t) => normalizeDeltaTask(t, isAhmad));
  const exposedDocs = rawDocs.map((d) => maskStealthDocument(d, isAhmad));

  return c.json({
    ok: true,
    fullSyncRequired: false,
    serverTime,
    authorizedProjectIds,
    deltas: {
      projects: toCamelCase(exposedProjects),
      tasks: toCamelCase(exposedTasks),
      documents: toCamelCase(exposedDocs),
      comments: toCamelCase(scopedComments),
      notifications: toCamelCase(rawNotifs)
    }
  });
});

export default syncApp;
