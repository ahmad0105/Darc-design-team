const DEFAULT_PERMISSIONS_CATALOG = [
  // 🏢 المشاريع والفرق (Projects & Teams)
  { id: 'view_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'عرض المشاريع', nameEn: 'View Projects' },
  { id: 'view_all_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'عرض كافة مشاريع المنظمة', nameEn: 'View All Organization Projects' },
  { id: 'manage_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'إدارة كافة مشاريع المنظمة', nameEn: 'Manage All Organization Projects' },
  { id: 'create_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'إنشاء المشاريع', nameEn: 'Create Projects' },
  { id: 'edit_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'تعديل المشاريع', nameEn: 'Edit Projects' },
  { id: 'delete_projects', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'حذف المشاريع', nameEn: 'Delete Projects' },
  { id: 'manage_project_members', category: 'projects', categoryAr: 'المشاريع والفرق', categoryEn: 'Projects & Teams', nameAr: 'إدارة أعضاء المشروع', nameEn: 'Manage Project Members' },

  // 📋 المهام والتنفيذ (Tasks & Execution)
  { id: 'create_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'إنشاء المهام', nameEn: 'Create Tasks' },
  { id: 'edit_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'تعديل المهام', nameEn: 'Edit Tasks' },
  { id: 'delete_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'حذف المهام', nameEn: 'Delete Tasks' },
  { id: 'assign_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'إسناد المهام للمنفذين', nameEn: 'Assign Tasks' },
  { id: 'review_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'مراجعة المخرجات الهندسية', nameEn: 'Review Deliverables' },
  { id: 'approve_tasks', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'اعتماد المخرجات الهندسية', nameEn: 'Approve Deliverables' },
  { id: 'manage_reminders', category: 'tasks', categoryAr: 'المهام والتنفيذ', categoryEn: 'Tasks & Execution', nameAr: 'إدارة التذكيرات', nameEn: 'Manage Reminders' },

  // 📐 المخططات والمكتبة القياسية (Drawings & Deliverables Library)
  { id: 'upload_documents', category: 'documents', categoryAr: 'المخططات والمكتبة', categoryEn: 'Drawings & Library', nameAr: 'رفع المخططات والمستندات', nameEn: 'Upload Documents' },
  { id: 'delete_documents', category: 'documents', categoryAr: 'المخططات والمكتبة', categoryEn: 'Drawings & Library', nameAr: 'حذف المخططات والمستندات', nameEn: 'Delete Documents' },
  { id: 'manage_templates', category: 'documents', categoryAr: 'المخططات والمكتبة', categoryEn: 'Drawings & Library', nameAr: 'إدارة مكتبة القوالب والمخرجات', nameEn: 'Manage Templates Library' },

  // 📊 المؤشرات والتقارير (Analytics & Reports)
  { id: 'view_dashboard', category: 'reports', categoryAr: 'المؤشرات والتقارير', categoryEn: 'Analytics & Reports', nameAr: 'عرض لوحة التحكم والمؤشرات', nameEn: 'View Dashboard' },
  { id: 'view_reports', category: 'reports', categoryAr: 'المؤشرات والتقارير', categoryEn: 'Analytics & Reports', nameAr: 'عرض صفحة التقارير والمؤشرات', nameEn: 'View Reports & Analytics' },
  { id: 'export_reports', category: 'reports', categoryAr: 'المؤشرات والتقارير', categoryEn: 'Analytics & Reports', nameAr: 'تصدير التقارير (Excel)', nameEn: 'Export Reports (Excel)' },

  // الموردون والمشتريات (Suppliers & Procurement)
  { id: 'view_suppliers', category: 'suppliers', categoryAr: 'الموردون والمشتريات', categoryEn: 'Suppliers & Procurement', nameAr: 'عرض دليل الموردين والأسعار', nameEn: 'View Suppliers & Catalog' },
  { id: 'send_rfq', category: 'suppliers', categoryAr: 'الموردون والمشتريات', categoryEn: 'Suppliers & Procurement', nameAr: 'إرسال طلبات التسعير وربط المهام', nameEn: 'Send RFQs & Link Task Suppliers' },
  { id: 'manage_suppliers', category: 'suppliers', categoryAr: 'الموردون والمشتريات', categoryEn: 'Suppliers & Procurement', nameAr: 'إدارة الموردين والكتالوج والترسية', nameEn: 'Manage Suppliers, Catalog & Awards' },

  // 🛡️ النظام والأمان (Administration & Governance)
  { id: 'manage_users', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة حسابات المستخدمين', nameEn: 'Manage Users' },
  { id: 'manage_existing_account_permissions', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'تعديل صلاحيات الحسابات الموجودة', nameEn: 'Manage Existing Account Permissions' },
  { id: 'view_user_activity', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'متابعة أوقات دخول ونشاط المستخدمين', nameEn: 'View User Logins & Activity Timestamps' },
  { id: 'manage_roles', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة الأدوار والصلاحيات', nameEn: 'Manage Roles & Permissions' },
  { id: 'manage_settings', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة إعدادات النظام والشركة', nameEn: 'Manage Company & Settings' },
  { id: 'manage_trash', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'إدارة سلة المهملات', nameEn: 'Manage Trash' },
  { id: 'view_audit_logs', category: 'admin', categoryAr: 'النظام والأمان', categoryEn: 'Administration & Governance', nameAr: 'استعراض سجل الرقابة والعمليات', nameEn: 'View Audit Logs' }
];

import { Hono } from 'hono';
import { getDB } from '../../core/db.js';
import { getBootstrapCache, setBootstrapCache, fetchBootstrapWithCoalescing, getCachedRoles, getCachedTemplates, getCachedUsers, getCachedCompany, getCacheVersion } from '../../core/cache.js';
import { getDemoPayload, getDemoVersion } from '../demo/demo.service.js';
import { toCamelCase, sanitizeUserCustomFields } from '../../utils/transformers.js';
import { isEmailGatewayConfigured } from '../email/email.service.js';
import { maskStealthTask, maskStealthDocument, maskStealthProject } from '../../utils/stealth.js';
import { isGlobalAdmin } from '../../utils/permissions.js';

const app = new Hono();

export async function generateBootstrapPayloadForUser(env, userId, roleId) {
  // Isolated Showcase Demo Sandbox (100% Shielded from Production DB)
  if (userId === 'usr_demo') {
    const demoPayload = getDemoPayload();
    const demoVer = getDemoVersion();
    const notifCount = demoPayload.notifications?.length || 0;
    const unreadNotifCount = (demoPayload.notifications || []).filter(n => !(n.read || n.readAt)).length;
    const projCount = demoPayload.projects?.length || 0;
    const taskCount = demoPayload.tasks?.length || 0;
    const demoEtag = `W/"demo-v${demoVer}-n${notifCount}-u${unreadNotifCount}-p${projCount}-t${taskCount}"`;
    return { responsePayload: demoPayload, etag: demoEtag };
  }

  const cacheKey = `${userId}:${roleId}`;

  // 1. High-Performance In-Memory Micro-Cache: Serves sub-5ms responses during active sessions
  const cached = getBootstrapCache(cacheKey);
  if (cached) {
    return { responsePayload: cached.payload, etag: cached.etag };
  }

  const supabase = getDB(env);
  if (!supabase) {
    throw new Error('Database is not configured');
  }

  return await fetchBootstrapWithCoalescing(cacheKey, async () => {
    const callerIsAdmin = isGlobalAdmin(userId, roleId);

    let roles, templates, activeUsers, company, projectsRes, tasksRes, docsRes, membersRes, commentsRes, auditRes, notifRes, remindersRes;

    const PROJECT_COLUMNS = 'id, code, name_ar, name_en, client_ar, client_en, description_ar, description_en, lifecycle, health, start_date, due_date, manager_id, progress, progress_mode, demo, custom_fields, created_at, updated_at';
    const TASK_COLUMNS = 'id, project_id, title_ar, title_en, description_ar, description_en, status, priority, category_ar, category_en, type_ar, type_en, weight, progress, assignee_id, reviewer_id, approver_id, parent_task_id, start_date, due_date, template_id, sort_order, custom_fields, created_at, updated_at';
    const MEMBER_COLUMNS = 'project_id, user_id, role_id';
    const NOTIFICATION_COLUMNS = 'id, user_id, type, title_ar, title_en, message_ar, message_en, body_ar, body_en, content, task_id, project_id, read, read_at, created_at';
    const DOCUMENT_COLUMNS = 'id, project_id, task_id, uploader_id, original_name, disk_filename, drive_file_id, mime_type, size, status, superseded_by, created_at, updated_at, deleted_at';
    const LEGACY_DOCUMENT_COLUMNS = 'id, project_id, task_id, uploader_id, original_name, disk_filename, mime_type, size, status, superseded_by, created_at, updated_at, deleted_at';
    const COMMENT_COLUMNS = 'id, task_id, user_id, content, created_at, updated_at, deleted_at';

    const queryDocumentsWithDriveFallback = async (applyFilter) => {
      const res = await applyFilter(supabase.from('documents').select(DOCUMENT_COLUMNS).is('deleted_at', null));
      if (res?.error && (
        res.error.code === '42703' ||
        res.error.code === 'PGRST204' ||
        String(res.error.message || '').includes('drive_file_id')
      )) {
        return await applyFilter(supabase.from('documents').select(LEGACY_DOCUMENT_COLUMNS).is('deleted_at', null));
      }
      return res;
    };

    // Single-batch parallel execution (eliminates sequential round-trips & lean projections)
    if (callerIsAdmin) {
      [roles, templates, activeUsers, company, projectsRes, tasksRes, docsRes, membersRes, commentsRes, auditRes, notifRes, remindersRes] = await Promise.all([
        getCachedRoles(supabase),
        getCachedTemplates(supabase),
        getCachedUsers(supabase),
        getCachedCompany(supabase),
        supabase.from('active_projects').select(PROJECT_COLUMNS),
        supabase.from('active_tasks').select(TASK_COLUMNS),
        queryDocumentsWithDriveFallback((q) => q),
        supabase.from('project_members').select(MEMBER_COLUMNS),
        supabase.from('comments').select(COMMENT_COLUMNS).is('deleted_at', null).order('created_at', { ascending: false }).limit(35),
        supabase.from('audit_logs').select('id, user_id, action, entity_type, entity_id, details, created_at').order('created_at', { ascending: false }).limit(35),
        supabase.from('notifications').select(NOTIFICATION_COLUMNS).eq('user_id', userId).order('created_at', { ascending: false }).limit(20),
        supabase.from('reminders').select('*').eq('user_id', userId).is('sent_at', null).order('remind_at', { ascending: true }).limit(50)
      ]);
    } else {
      const initialProjReq = supabase.from('active_projects').select(`${PROJECT_COLUMNS}, project_members!inner(user_id)`).eq('project_members.user_id', userId);
      const managedProjReq = supabase.from('active_projects').select(PROJECT_COLUMNS).eq('manager_id', userId);
      const auditLogsReq = supabase.from('audit_logs').select('id, user_id, action, entity_type, entity_id, details, created_at').eq('user_id', userId).order('created_at', { ascending: false }).limit(35);
      const notifReq = supabase.from('notifications').select(NOTIFICATION_COLUMNS).eq('user_id', userId).order('created_at', { ascending: false }).limit(20);
      const remindersReq = supabase.from('reminders').select('*').eq('user_id', userId).is('sent_at', null).order('remind_at', { ascending: true }).limit(50);

      const [r, t, u, comp, userProjRes, managedProjRes, auditLogsRes, nr, remRes] = await Promise.all([
        getCachedRoles(supabase),
        getCachedTemplates(supabase),
        getCachedUsers(supabase),
        getCachedCompany(supabase),
        initialProjReq,
        managedProjReq,
        auditLogsReq,
        notifReq,
        remindersReq
      ]);

      roles = r;
      templates = t;
      activeUsers = u;
      company = comp;
      auditRes = auditLogsRes;
      notifRes = nr;
      remindersRes = remRes;

      const userRole = roles.find(role => role.id === roleId);
      const canViewAll = roleId === 'account_permissions_manager' ||
        roleId === 'portfolio_manager' ||
        userRole?.permissions?.includes('*') ||
        userRole?.permissions?.includes('view_all_projects');

      const seenProj = new Map();
      for (const p of (userProjRes.data || [])) {
        const copy = { ...p };
        delete copy.project_members;
        seenProj.set(copy.id, copy);
      }
      for (const p of (managedProjRes.data || [])) {
        if (!seenProj.has(p.id)) seenProj.set(p.id, p);
      }
      let userProjects = Array.from(seenProj.values());
      
      if (canViewAll) {
        const { data: allProj } = await supabase.from('active_projects').select(PROJECT_COLUMNS);
        if (allProj) userProjects = allProj;
      }
      
      projectsRes = { data: userProjects };
      const visibleIds = userProjects.map(p => p.id);

      if (visibleIds.length > 0) {
        let standaloneDocsRes;
        [tasksRes, docsRes, standaloneDocsRes, membersRes] = await Promise.all([
          supabase.from('active_tasks').select(TASK_COLUMNS).in('project_id', visibleIds),
          queryDocumentsWithDriveFallback((q) => q.in('project_id', visibleIds)),
          queryDocumentsWithDriveFallback((q) => q.is('project_id', null).eq('uploader_id', userId)),
          supabase.from('project_members').select(MEMBER_COLUMNS).in('project_id', visibleIds)
        ]);
        const mergedDocsMap = new Map();
        for (const d of (docsRes?.data || [])) mergedDocsMap.set(d.id, d);
        for (const d of (standaloneDocsRes?.data || [])) mergedDocsMap.set(d.id, d);
        docsRes = { data: Array.from(mergedDocsMap.values()) };

        const visibleTaskIds = (tasksRes?.data || []).map(t => t.id);
        if (visibleTaskIds.length > 0) {
          commentsRes = await supabase.from('comments').select(COMMENT_COLUMNS).in('task_id', visibleTaskIds).is('deleted_at', null).order('created_at', { ascending: false }).limit(35);
        } else {
          commentsRes = { data: [] };
        }
      } else {
        const standaloneDocsRes = await queryDocumentsWithDriveFallback((q) => q.is('project_id', null).eq('uploader_id', userId));
        tasksRes = { data: [] }; docsRes = { data: standaloneDocsRes?.data || [] }; membersRes = { data: [] }; commentsRes = { data: [] };
      }
    }

    let projects = (projectsRes?.data || []).filter(p => !p.demo && !String(p.id).startsWith('prj_demo_'));
    const tasks = (tasksRes?.data || []).filter(t => !String(t.id).startsWith('tsk_demo_') && !String(t.project_id).startsWith('prj_demo_'));
    const documents = (docsRes?.data || []).filter(d => !String(d.id).startsWith('doc_demo_') && !String(d.project_id).startsWith('prj_demo_'));
    const members = membersRes?.data || [];
    const comments = commentsRes?.data || [];
    const auditLogs = auditRes?.data || [];
    const notifications = (notifRes?.data || []).filter((n) => n.type !== 'developer_tech_alert' || userId === 'usr_ahmad');
    const reminders = remindersRes?.data || [];

    const userRole = roles.find(r => r.id === roleId);

    // Fast O(N) indexing for project enrichment
    const userMap = new Map();
    for (const u of activeUsers) userMap.set(u.id, u);

    const memberCountMap = new Map();
    const projectMembersMap = new Map();
    for (const m of members) {
      memberCountMap.set(m.project_id, (memberCountMap.get(m.project_id) || 0) + 1);
      let mList = projectMembersMap.get(m.project_id);
      if (!mList) { mList = []; projectMembersMap.set(m.project_id, mList); }
      mList.push(m);
    }

    const projectTasksMap = new Map();
    for (const t of tasks) {
      if (t.deleted_at) continue;
      let list = projectTasksMap.get(t.project_id);
      if (!list) { list = []; projectTasksMap.set(t.project_id, list); }
      list.push(t);
    }

    const isAhmad = (userId === 'usr_ahmad');

    // Single-pass project enrichment
    projects = projects.map(p => {
      const pTasks = projectTasksMap.get(p.id) || [];
      const nonCanceledTasks = pTasks.filter(t => t.status !== 'canceled');
      let totalWeight = 0;
      let weightedProgress = 0;
      for (const t of nonCanceledTasks) {
        const w = Number(t.weight) || 1;
        const taskProg = Number(t.progress) || (t.status === 'done' || t.status === 'completed' ? 100 : 0);
        totalWeight += w;
        weightedProgress += w * (taskProg / 100);
      }
      const progress = totalWeight > 0 ? Math.round((weightedProgress / totalWeight) * 100) : (Number(p.progress) || 0);
      const mgr = userMap.get(p.manager_id);
      let managerInfo = null;
      let managerId = p.manager_id;
      if (mgr) {
        if (!isAhmad && mgr.id === 'usr_ahmad') {
          managerInfo = null;
          managerId = null;
        } else {
          managerInfo = { id: mgr.id, name: mgr.name, nameEn: mgr.name_en };
        }
      }
      const hasTasks = nonCanceledTasks.length > 0;
      const allDone = hasTasks && nonCanceledTasks.every(t => t.status === 'done' || t.status === 'completed');
      let lifecycle = p.lifecycle || 'active';
      if (hasTasks && allDone && progress === 100) {
        lifecycle = 'completed';
      } else if (lifecycle === 'completed' && (!allDone || progress < 100)) {
        lifecycle = 'active';
      }

      const pMembers = projectMembersMap.get(p.id) || [];
      const pMemberIds = pMembers.map(m => m.user_id);

      return {
        ...p,
        lifecycle,
        manager_id: managerId,
        progress,
        totalWeight,
        memberCount: memberCountMap.get(p.id) || 0,
        manager: managerInfo,
        members: pMembers.map(m => toCamelCase(m)),
        memberIds: pMemberIds
      };
    });

    // High-performance single-pass stats calculation without Date object allocations
    const nowMs = Date.now();
    const in7DaysMs = nowMs + 7 * 86400000;
    let activeProjects = 0, delayedProjects = 0, completedProjects = 0;
    for (const p of projects) {
      if (p.lifecycle === 'active') activeProjects++;
      if (p.health === 'delayed') delayedProjects++;
      if (p.lifecycle === 'completed') completedProjects++;
    }

    let tasksInProgress = 0, overdueTasks = 0, unassignedTasks = 0, completedTasks = 0, activeTasks = 0, pendingApprovals = 0;
    let dueSoon = 0, myTasks = 0;
    for (const t of tasks) {
      const isDone = t.status === 'done' || t.status === 'completed';
      const isCanceled = t.status === 'canceled';
      if (t.status === 'in_progress') tasksInProgress++;
      if (!isDone && !isCanceled && t.due_date) {
        const dueMs = Date.parse(t.due_date);
        if (dueMs < nowMs) overdueTasks++;
        else if (dueMs <= in7DaysMs) dueSoon++;
      }
      if (!isDone && !isCanceled && t.assignee_id === userId) myTasks++;
      if (!isDone && !isCanceled && !t.assignee_id) unassignedTasks++;
      if (isDone) completedTasks++;
      if (!isDone && !isCanceled) activeTasks++;
      if (t.status === 'review' || t.status === 'approval') pendingApprovals++;
    }

    let rawCurrentUser = userMap.get(userId);
    if (!rawCurrentUser) {
      const { data: freshUser } = await supabase.from('users').select('*').eq('id', userId).maybeSingle();
      if (freshUser) {
        rawCurrentUser = {
          id: freshUser.id,
          name: freshUser.name,
          name_en: freshUser.name_en,
          email: freshUser.email,
          status: freshUser.status,
          role_id: freshUser.role_id,
          avatar_color: freshUser.avatar_color,
          job_title_ar: freshUser.job_title_ar || '',
          job_title_en: freshUser.job_title_en || '',
          specialty: freshUser.specialty || freshUser.custom_fields?.specialty || '',
          avatar_url: freshUser.avatar_url || freshUser.custom_fields?.avatarUrl || null,
          phone: freshUser.phone || freshUser.custom_fields?.phone || null,
          custom_fields: sanitizeUserCustomFields(freshUser.custom_fields),
          last_login_at: freshUser.last_login_at || freshUser.custom_fields?.lastLoginAt || null,
          last_active_at: freshUser.last_active_at || freshUser.custom_fields?.lastActiveAt || null
        };
        userMap.set(userId, rawCurrentUser);
      }
    }
    const currentUser = { ...(rawCurrentUser || { id: userId, role_id: roleId }) };
    currentUser.phone = currentUser.phone || currentUser.custom_fields?.phone || null;
    currentUser.custom_fields = sanitizeUserCustomFields(currentUser.custom_fields);

    // Activity Permission Guard: only users with view_user_activity, manage_users, or admin can see login/active times
    const canViewActivity = callerIsAdmin ||
      userRole?.permissions?.includes('view_user_activity') ||
      userRole?.permissions?.includes('manage_users') ||
      userRole?.permissions?.includes('*');

    // Stealth Super Admin: Ahmad is completely invisible to any other user across the entire system
    const exposedUsers = (isAhmad ? activeUsers : activeUsers.filter(u => u.id !== 'usr_ahmad')).map(u => {
      const copy = { ...u };
      copy.phone = copy.phone || copy.custom_fields?.phone || null;
      copy.custom_fields = sanitizeUserCustomFields(copy.custom_fields);
      if (!canViewActivity) {
        delete copy.last_login_at;
        delete copy.last_active_at;
      }
      return toCamelCase(copy);
    });
    const parseFiniteSortOrder = (val) => {
      if (typeof val === 'number' && Number.isFinite(val)) return val;
      if (typeof val === 'string' && val.trim() !== '') {
        const parsed = Number(val.trim());
        if (Number.isFinite(parsed)) return parsed;
      }
      return null;
    };
    const exposedTasks = tasks.map(t => maskStealthTask(t, isAhmad)).map(t => {
      const candidates = [t.sort_order, t.sortOrder, t.custom_fields?.sortOrder, t.custom_fields?.sort_order];
      let sortOrder = 0;
      for (const cand of candidates) {
        const parsed = parseFiniteSortOrder(cand);
        if (parsed !== null) {
          sortOrder = parsed;
          break;
        }
      }
      return { ...t, sort_order: sortOrder, sortOrder };
    });
    const exposedAuditLogs = (isAhmad ? auditLogs : auditLogs.filter(a => a.user_id !== 'usr_ahmad' && a.entity_id !== 'usr_ahmad')).map(log => {
      const author = userMap.get(log.user_id);
      return {
        ...log,
        user: author ? {
          id: author.id,
          name: author.name,
          name_ar: author.name,
          name_en: author.name_en || author.name,
          role_id: author.role_id,
          avatar_url: author.avatar_url || author.custom_fields?.avatarUrl || author.custom_fields?.avatar_url || null
        } : null
      };
    });

    const activeTaskIdSet = new Set(tasks.map(t => t.id));
    const activeProjectIdSet = new Set(projects.map(p => p.id));
    const activeDocuments = documents.filter(d => {
      if (d.deleted_at) return false;
      if (d.project_id && !activeProjectIdSet.has(d.project_id)) return false;
      if (!d.project_id && !callerIsAdmin && d.uploader_id !== userId) return false;
      if (d.task_id && !activeTaskIdSet.has(d.task_id)) return false;
      // Strict Sandbox Guard: Real production accounts must NEVER see demo documents or demo projects
      if (d.id && String(d.id).startsWith('doc_demo_')) return false;
      if (d.project_id && String(d.project_id).startsWith('prj_demo_')) return false;
      if (d.uploader_id && String(d.uploader_id).startsWith('usr_demo')) return false;
      return true;
    });

    let maxUpdatedAt = 0;
    for (const t of tasks) {
      if (t.updated_at) {
        const time = Date.parse(t.updated_at);
        if (time > maxUpdatedAt) maxUpdatedAt = time;
      }
    }
    for (const p of projects) {
      if (p.updated_at) {
        const time = Date.parse(p.updated_at);
        if (time > maxUpdatedAt) maxUpdatedAt = time;
      }
    }
    for (const d of documents) {
      const docTs = d.updated_at || d.created_at;
      if (docTs) {
        const time = Date.parse(docTs);
        if (time > maxUpdatedAt) maxUpdatedAt = time;
      }
    }
    const computedUpdatedAt = maxUpdatedAt ? new Date(maxUpdatedAt).toISOString() : new Date().toISOString();

    // Sensitive Information Disclosure Prevention (CWE-200 / CWE-319):
    // Always strip internal whatsapp_queue / whatsappQueue from exposed company payload,
    // and mask sensitive integration secrets (like WhatsApp API keys) for non-administrative roles.
    const canManageSettings = callerIsAdmin ||
      userRole?.permissions?.includes('manage_settings') ||
      userRole?.permissions?.includes('manage_company') ||
      userRole?.permissions?.includes('*');
    const stripCompanyQueue = (obj) => {
      if (!obj || typeof obj !== 'object') return obj;
      const copy = { ...obj };
      delete copy.whatsapp_queue;
      delete copy.whatsappQueue;
      return copy;
    };
    let exposedCompany = company ? {
      ...company,
      settings: company.settings ? stripCompanyQueue(company.settings) : undefined,
      custom_fields: company.custom_fields ? stripCompanyQueue(company.custom_fields) : undefined
    } : { name: 'DARC Design Team', nameAr: 'فريق دارك للتصميم', nameEn: 'DARC Design Team' };
    if (!canManageSettings && exposedCompany) {
      exposedCompany = {
        ...exposedCompany,
        settings: exposedCompany.settings ? {
          ...exposedCompany.settings,
          whatsapp: exposedCompany.settings.whatsapp ? { ...exposedCompany.settings.whatsapp, apiKey: '••••••••' } : undefined
        } : undefined,
        custom_fields: exposedCompany.custom_fields ? {
          ...exposedCompany.custom_fields,
          whatsapp: exposedCompany.custom_fields.whatsapp ? { ...exposedCompany.custom_fields.whatsapp, apiKey: '••••••••' } : undefined
        } : undefined
      };
    }

    const responsePayload = {
      serverTime: Date.now(),
      updatedAt: computedUpdatedAt,
      company: toCamelCase(exposedCompany),
      user: toCamelCase(currentUser),
      role: toCamelCase(userRole || {}),
      projects: toCamelCase(projects.map(p => maskStealthProject(p, isAhmad))),
      tasks: toCamelCase(exposedTasks),
      documents: toCamelCase(activeDocuments.map(d => maskStealthDocument(d, isAhmad))),
      comments: toCamelCase(isAhmad ? comments : comments.filter(cm => cm.user_id !== 'usr_ahmad')),
      templates: toCamelCase(templates),
      users: exposedUsers,
      roles: toCamelCase(roles),
      notifications: toCamelCase(notifications),
      reminders: toCamelCase(reminders),
      emailConfigured: isEmailGatewayConfigured(env),
      stats: {
        activeProjects,
        delayedProjects,
        completedProjects,
        projectCount: projects.length,
        openTasks: activeTasks,
        activeTasks,
        tasksInProgress,
        tasksDueSoon: dueSoon,
        dueSoon,
        myTasks,
        overdueTasks,
        unassignedTasks,
        completedTasks,
        pendingApprovals
      },
      auditLogs: toCamelCase(exposedAuditLogs)
    };

    const unreadNotifCount = notifications.filter(n => !(n.read || n.read_at)).length;
    const etag = `W/"${computedUpdatedAt}-${projects.length}-${tasks.length}-${activeDocuments.length}-${comments.length}-${notifications.length}-${unreadNotifCount}-${reminders.length}-${auditLogs.length}-${getCacheVersion()}"`;
    setBootstrapCache(cacheKey, responsePayload, etag);

    return { responsePayload, etag };
  });
}

app.get('/', async (c) => {
  const userId = c.get('userId');
  const roleId = c.get('roleId');

  const clientEtag = c.req.header('if-none-match');
  const cacheControl = (c.req.header('cache-control') || '').toLowerCase();
  const bypassEtag = cacheControl.includes('no-cache') || cacheControl.includes('no-store');

  // Ultra-Fast 304 Not Modified Pre-check: Serves in sub-0.5ms directly from memory with 0 DB calls
  if (!bypassEtag && clientEtag) {
    const cacheKey = `${userId}:${roleId}`;
    const cached = getBootstrapCache(cacheKey);
    if (cached && cached.etag === clientEtag) {
      c.header('ETag', cached.etag);
      c.header('Cache-Control', 'private, no-cache');
      return c.body(null, 304);
    }
  }

  try {
    const { responsePayload, etag } = await generateBootstrapPayloadForUser(c.env, userId, roleId);

    c.header('ETag', etag);
    c.header('Cache-Control', 'private, no-cache');

    if (!bypassEtag && clientEtag && clientEtag === etag) {
      return c.body(null, 304);
    }

    return c.json(responsePayload);
  } catch (error) {
    console.error('[Bootstrap] Error:', error.message);
    return c.json({ error: 'Internal Server Error' }, 500);
  }
});

export default app;
