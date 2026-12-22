import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Hono } from 'hono';

// Mock localStorage before importing modules that read it at top-level or inside helpers
const mockStorage = new Map();
globalThis.localStorage = {
  getItem: (k) => (mockStorage.has(k) ? mockStorage.get(k) : null),
  setItem: (k, v) => mockStorage.set(k, String(v)),
  removeItem: (k) => mockStorage.delete(k),
  clear: () => mockStorage.clear()
};

const { state } = await import('../public/src/core/state.js');
const {
  canUserMoveTask,
  getTaskSortOrder,
  hasFiniteTaskSortOrder,
  matchesTaskFilters,
  isDueSoon,
  getTaskStatusStyle
} = await import('../public/src/core/utils.js');
const {
  sortTasks,
  renderBoard,
  renderCalendar,
  renderTimeline
} = await import('../public/src/features/tasks/tasks.js');
const {
  enqueueOfflineMutation,
  simulateOfflineMutation,
  getPendingMutations,
  clearPendingMutations
} = await import('../public/src/core/offline.js');
const { applyGranularDelta } = await import('../public/src/core/realtime.js');

const { default: tasksApp } = await import('../darc-cloud-backend/src/features/tasks/tasks.routes.js');
const { default: remindersApp } = await import('../darc-cloud-backend/src/features/reminders/reminders.routes.js');
const { invalidateRolesCache } = await import('../darc-cloud-backend/src/utils/permissions.js');
const {
  resetDemoPayload,
  getDemoPayload,
  createDemoTask,
  deleteDemoTask,
  applyDemoTasksReorder,
  createDemoReminder,
  listDemoReminders,
  deleteDemoReminder
} = await import('../darc-cloud-backend/src/features/demo/demo.service.js');

function createTasksBackendMockSupabase({
  tasks = [],
  projects = [],
  members = [],
  roles = [],
  users = [],
  templates = [],
  reminders = [],
  failTaskUpdateIds = []
} = {}) {
  const updatedPayloads = [];
  const auditInserts = [];
  const deletedReminderCalls = [];
  const insertedReminders = [];

  const db = {
    from(table) {
      const filters = { eq: {}, in: {}, is: {}, neq: {} };
      let mode = 'select';
      let payload = null;

      const matchRow = (row) => {
        for (const [k, v] of Object.entries(filters.eq)) {
          if (row[k] !== v) return false;
        }
        for (const [k, vals] of Object.entries(filters.in)) {
          if (!vals.includes(row[k])) return false;
        }
        for (const [k, v] of Object.entries(filters.is)) {
          if (v === null && row[k] !== null && row[k] !== undefined) return false;
        }
        for (const [k, v] of Object.entries(filters.neq)) {
          if (row[k] === v) return false;
        }
        return true;
      };

      const sourceRows = () => {
        if (table === 'tasks') return tasks;
        if (table === 'projects') return projects;
        if (table === 'project_members') return members;
        if (table === 'roles') return roles;
        if (table === 'users') return users;
        if (table === 'templates') return templates;
        if (table === 'reminders') return reminders;
        return [];
      };

      const execute = async () => {
        if (mode === 'insert') {
          if (table === 'audit_logs') {
            auditInserts.push(payload);
            return { data: payload, error: null };
          }
          if (table === 'tasks') {
            const row = Array.isArray(payload) ? payload[0] : payload;
            const created = { id: row.id || 'tsk_created_1', created_at: new Date().toISOString(), ...row };
            tasks.push(created);
            return { data: created, error: null };
          }
          if (table === 'reminders') {
            const row = Array.isArray(payload) ? payload[0] : payload;
            insertedReminders.push(row);
            reminders.push(row);
            return { data: row, error: null };
          }
          return { data: payload, error: null };
        }
        if (mode === 'update') {
          if (table === 'tasks') {
            const targetId = filters.eq.id;
            if (targetId && failTaskUpdateIds.includes(targetId)) {
              return { data: null, error: { message: 'Simulated DB failure' } };
            }
            const matched = tasks.filter(matchRow);
            matched.forEach((row) => {
              Object.assign(row, payload);
              updatedPayloads.push({ id: row.id, ...payload });
            });
            return { data: matched[0] || null, error: null };
          }
          return { data: null, error: null };
        }
        if (mode === 'delete') {
          if (table === 'reminders') {
            deletedReminderCalls.push({ ...filters });
            return { data: null, error: null };
          }
          return { data: null, error: null };
        }
        return { data: sourceRows().filter(matchRow), error: null };
      };

      const builder = {
        select() { return builder; },
        insert(data) { mode = 'insert'; payload = data; return builder; },
        update(data) { mode = 'update'; payload = data; return builder; },
        delete() { mode = 'delete'; return builder; },
        eq(k, v) { filters.eq[k] = v; return builder; },
        in(k, v) { filters.in[k] = v; return builder; },
        is(k, v) { filters.is[k] = v; return builder; },
        neq(k, v) { filters.neq[k] = v; return builder; },
        order() { return builder; },
        limit() { return builder; },
        async maybeSingle() {
          const res = await execute();
          if (res.error) return res;
          const row = Array.isArray(res.data) ? (res.data[0] || null) : res.data;
          return { data: row, error: null };
        },
        async single() {
          const res = await execute();
          if (res.error) return res;
          const row = Array.isArray(res.data) ? (res.data[0] || null) : res.data;
          return { data: row, error: row ? null : { code: 'PGRST116', message: 'No rows' } };
        },
        then(resolve, reject) {
          return execute().then(resolve, reject);
        }
      };
      return builder;
    }
  };

  return { db, updatedPayloads, auditInserts, deletedReminderCalls, insertedReminders };
}

function mountTasksRouteApp({ userId = 'usr_pm', roleId = 'project_manager', supabase, isDemo = false }) {
  const app = new Hono();
  app.use('*', async (c, next) => {
    c.set('userId', userId);
    c.set('roleId', roleId);
    c.set('supabase', supabase);
    c.set('isDemo', isDemo);
    await next();
  });
  app.route('/api/tasks', tasksApp);
  app.route('/api/reminders', remindersApp);
  return {
    request: (url, init) => app.fetch(new Request(url, init), { _db: supabase })
  };
}

test('--- Drag & Drop, Task Views, Realtime, Offline & Reorder API Regression Suite ---', async (t) => {
  await t.test('1. canUserMoveTask Permission Matrix (Demo, Admin, Assignees, Project Roles, Unauthorized)', () => {
    state.data = {
      isDemo: true,
      user: { id: 'usr_demo', roleId: 'admin' },
      role: { id: 'admin', permissions: ['*'] },
      projects: [{ id: 'prj_demo_villa', nameAr: 'فيلا نخلة جميرا' }]
    };
    const demoTask = { id: 'tsk_demo_01', projectId: 'prj_demo_villa', assigneeId: 'usr_demo_arch', status: 'in_progress' };
    assert.equal(canUserMoveTask(demoTask), true);

    state.data.isDemo = false;
    assert.equal(canUserMoveTask(demoTask), true);

    state.data = {
      isDemo: false,
      user: { id: 'usr_real_admin', roleId: 'admin' },
      role: { id: 'admin', permissions: ['*'] },
      projects: []
    };
    const realTask = { id: 'tsk_real_01', projectId: 'prj_real_01', assigneeId: 'usr_other', status: 'in_progress' };
    assert.equal(canUserMoveTask(realTask), true);

    // Primary assignee & additional collaborator allowed even without global edit_tasks
    state.data = {
      isDemo: false,
      user: { id: 'usr_assignee', roleId: 'viewer' },
      role: { id: 'viewer', permissions: ['view_projects'] },
      projects: []
    };
    assert.equal(canUserMoveTask({ id: 'tsk_assigned', projectId: 'prj_01', assigneeId: 'usr_assignee', status: 'in_progress' }), true);
    assert.equal(canUserMoveTask({
      id: 'tsk_additional',
      projectId: 'prj_01',
      assigneeId: 'usr_other',
      customFields: { additionalAssignees: ['usr_assignee'] },
      status: 'in_progress'
    }), true);

    // Project member role check (viewer member denied, edit_tasks member allowed, PM allowed)
    state.data = {
      isDemo: false,
      user: { id: 'usr_member', roleId: 'team_member' },
      role: { id: 'team_member', permissions: ['edit_tasks'] },
      roles: [
        { id: 'team_member', permissions: ['edit_tasks'] },
        { id: 'viewer', permissions: ['view_projects'] }
      ],
      projects: [
        {
          id: 'prj_01',
          managerId: 'usr_pm',
          members: [
            { userId: 'usr_member', roleId: 'team_member' },
            { userId: 'usr_viewer_mem', roleId: 'viewer' }
          ],
          memberIds: ['usr_pm', 'usr_member', 'usr_viewer_mem']
        }
      ]
    };
    const projTask = { id: 'tsk_proj', projectId: 'prj_01', assigneeId: 'usr_other', status: 'in_progress' };
    assert.equal(canUserMoveTask(projTask), true);
    state.data.user = { id: 'usr_viewer_mem', roleId: 'team_member' };
    assert.equal(canUserMoveTask(projTask), false);
    state.data.user = { id: 'usr_pm', roleId: 'team_member' };
    assert.equal(canUserMoveTask(projTask), true);

    state.data.user = { id: 'usr_stranger', roleId: 'team_member' };
    assert.equal(canUserMoveTask(projTask), false);
    assert.equal(canUserMoveTask(null), false);
    assert.equal(canUserMoveTask(undefined), false);
  });

  await t.test('2. sortOrder 0 / NaN / Infinity / nested customFields & deterministic sortTasks', () => {
    assert.equal(getTaskSortOrder({ sortOrder: 0 }), 0);
    assert.equal(hasFiniteTaskSortOrder({ sortOrder: 0 }), true);
    assert.equal(getTaskSortOrder({ sortOrder: NaN, customFields: { sortOrder: 120 } }), 120);
    assert.equal(getTaskSortOrder({ sortOrder: Infinity }), 999999);
    assert.equal(hasFiniteTaskSortOrder({ sortOrder: NaN }), false);
    assert.equal(hasFiniteTaskSortOrder({}), false);

    // deadline sort handles unscheduled & invalid dates without NaN instability
    const deadlineSorted = sortTasks([
      { id: 'tsk_b', titleAr: 'ب', titleEn: 'B', priority: 'medium', dueDate: null },
      { id: 'tsk_a', titleAr: 'أ', titleEn: 'A', priority: 'high', dueDate: 'invalid-date' },
      { id: 'tsk_c', titleAr: 'ج', titleEn: 'C', priority: 'low', dueDate: '2026-12-20' }
    ], 'deadline');
    assert.equal(deadlineSorted[0].id, 'tsk_c');
    assert.equal(deadlineSorted[1].id, 'tsk_a'); // priority high > medium tie-breaker

    // custom sort breaks ties on 0 deterministically
    const customSorted = sortTasks([
      { id: 'tsk_2', titleAr: 'ب', titleEn: 'Beta', sortOrder: 0, priority: 'medium' },
      { id: 'tsk_1', titleAr: 'أ', titleEn: 'Alpha', sortOrder: 0, priority: 'urgent' }
    ], 'custom');
    assert.deepEqual(customSorted.map((x) => x.id), ['tsk_1', 'tsk_2']);
  });

  await t.test('3. matchesTaskFilters, isDueSoon(withinDays) & dark-mode-safe getTaskStatusStyle', () => {
    const prevLang = state.lang;
    const prevView = state.view;
    state.lang = 'ar';
    state.view = 'tasks';
    state.data = {
      user: { id: 'usr_1' },
      users: [{ id: 'usr_1', name: 'أحمد الهاشمي', nameEn: 'Ahmad' }],
      projects: [{ id: 'prj_1', nameAr: 'فيلا', nameEn: 'Villa' }],
      tasks: []
    };
    state.searches = { tasks: 'معماري' };
    state.taskFilter = 'canceled';
    state.taskProjectFilter = 'prj_1';
    state.taskPriorityFilter = 'high';

    assert.equal(matchesTaskFilters({
      id: 'tsk_hit',
      projectId: 'prj_1',
      priority: 'high',
      status: 'canceled',
      titleAr: 'مخطط معماري للدور الأول'
    }), true);
    assert.equal(matchesTaskFilters({
      id: 'tsk_deleted',
      projectId: 'prj_1',
      priority: 'high',
      status: 'canceled',
      titleAr: 'مخطط معماري',
      deletedAt: '2026-12-01T00:00:00Z'
    }), false);
    assert.equal(matchesTaskFilters({
      id: 'tsk_wrong_status',
      projectId: 'prj_1',
      priority: 'high',
      status: 'in_progress',
      titleAr: 'مخطط معماري'
    }), false);

    // isDueSoon honors custom withinDays window
    const fiveDaysOut = new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0];
    assert.equal(isDueSoon({ status: 'in_progress', dueDate: fiveDaysOut }, 3), false);
    assert.equal(isDueSoon({ status: 'in_progress', dueDate: fiveDaysOut }, 7), true);
    assert.equal(getTaskStatusStyle({ status: 'canceled' }).label, 'ملغاة');

    state.searches.tasks = '';
    state.taskFilter = 'all';
    state.taskProjectFilter = 'all';
    state.taskPriorityFilter = 'all';
    state.lang = prevLang;
    state.view = prevView;
  });

  await t.test('4. Kanban, Calendar & Timeline HTML Contracts (Empty States, Read-Only Handle, Gantt Grid Row)', () => {
    state.data = {
      isDemo: false,
      user: { id: 'usr_viewer', roleId: 'viewer' },
      role: { id: 'viewer', permissions: ['view_projects'] },
      users: [{ id: 'usr_1', name: 'سالم', nameEn: 'Salem' }],
      projects: [{ id: 'prj_1', code: 'DARC-26-001', nameAr: 'مشروع', nameEn: 'Project' }],
      documents: [
        { id: 'doc_active', taskId: 'tsk_1', originalName: 'A1.pdf' },
        { id: 'doc_deleted', taskId: 'tsk_1', originalName: 'A2.pdf', deletedAt: '2026-12-01T00:00:00Z' }
      ],
      comments: [],
      tasks: []
    };

    const boardHtml = renderBoard([
      {
        id: 'tsk_1',
        projectId: 'prj_1',
        titleAr: 'مهمة 1',
        titleEn: 'Task 1',
        status: 'in_progress',
        priority: 'medium',
        assigneeId: 'usr_1',
        progress: 50
      }
    ], 'custom');

    assert.equal(boardHtml.includes('class="task-card-title"'), true);
    assert.equal(boardHtml.includes('class="task-assignees-wrap task-assignee"'), true);
    assert.equal(boardHtml.includes('class="empty"'), true);
    assert.equal(boardHtml.includes('task-drag-handle'), false, 'Read-only card must omit interactive drag handle');
    assert.equal(boardHtml.includes('not-draggable'), true);

    const calHtml = renderCalendar([{ id: 'tsk_1', titleAr: 'مهمة 1', status: 'in_progress', startDate: '2026-12-01', dueDate: '2026-12-05' }]);
    assert.ok(calHtml.indexOf('class="calendar-header"') < calHtml.indexOf('class="calendar-wrapper"'), '.calendar-header must sit outside scroll wrapper');

    const timelineHtml = renderTimeline([
      { id: 'tsk_1', titleAr: 'مهمة 1', status: 'in_progress', startDate: '2026-12-01', dueDate: '2026-12-05' },
      { id: 'tsk_2', titleAr: 'مهمة 2', status: 'done', startDate: '2026-12-02', dueDate: '2026-12-06' }
    ]);
    assert.equal(timelineHtml.includes('grid-row:2;'), true, 'Gantt row 0 must pin both strip & bar to grid-row:2');
    assert.equal(timelineHtml.includes('grid-row:3;'), true, 'Gantt row 1 must pin both strip & bar to grid-row:3');
    const workspaceCss = fs.readFileSync('public/src/styles/workspace.css', 'utf8');
    assert.equal(workspaceCss.includes('.timeline-col-head'), true);
    assert.equal(workspaceCss.includes('border-inline-end'), true);
  });

  await t.test('5. Offline Reorder Coalescing, Local DELETE Scrubbing, sortOrder=0 & Realtime Guard', () => {
    clearPendingMutations();
    state.data = {
      user: { id: 'usr_1' },
      tasks: [{ id: 'tsk_1', status: 'not_started', sortOrder: 100, customFields: { sortOrder: 100, dependencies: ['tsk_0'] } }],
      projects: [],
      comments: [],
      documents: []
    };

    // 1. Causal barrier: Reorder -> PATCH tsk_1 -> Reorder keeps barrier order, while consecutive reorders coalesce
    enqueueOfflineMutation({ path: '/api/tasks/reorder', method: 'PATCH', body: { items: [{ id: 'tsk_1', status: 'in_progress', sortOrder: 0 }] } });
    enqueueOfflineMutation({ path: '/api/tasks/tsk_1', method: 'PATCH', body: { titleAr: 'تحديث', customFields: { note: 'hi' } } });
    enqueueOfflineMutation({ path: '/api/tasks/reorder', method: 'PATCH', body: { items: [{ id: 'tsk_1', status: 'done', sortOrder: 0 }] } });
    enqueueOfflineMutation({ path: '/api/tasks/reorder', method: 'PATCH', body: { items: [{ id: 'tsk_1', status: 'done', sortOrder: 65536 }] } });

    const q = getPendingMutations();
    assert.equal(q.length, 3, 'Trailing consecutive reorders coalesce without jumping earlier causal barrier');
    assert.equal(q[0].path, '/api/tasks/reorder');
    assert.equal(q[1].path, '/api/tasks/tsk_1');
    assert.equal(q[2].path, '/api/tasks/reorder');
    assert.equal(q[2].body.items[0].sortOrder, 65536);

    // 2. Local DELETE scrubs deleted task ID from queued reorder items
    enqueueOfflineMutation({ path: '/api/tasks', method: 'POST', body: { id: 'tsk_local', titleAr: 'جديد' } });
    enqueueOfflineMutation({ path: '/api/tasks/reorder', method: 'PATCH', body: { items: [{ id: 'tsk_local', status: 'in_progress', sortOrder: 65536 }] } });
    enqueueOfflineMutation({ path: '/api/tasks/tsk_local', method: 'DELETE' });
    const qAfterDel = getPendingMutations();
    const reorderAfterDel = qAfterDel.find((m) => m.path === '/api/tasks/reorder');
    assert.equal(reorderAfterDel.body.items.some((it) => it.id === 'tsk_local'), false);

    // 3. Offline simulation preserves sortOrder: 0 and deep-merges customFields
    simulateOfflineMutation('/api/tasks/tsk_1', 'PATCH', { customFields: { note: 'ok' } }, state);
    assert.deepEqual(state.data.tasks[0].customFields.dependencies, ['tsk_0']);
    simulateOfflineMutation('/api/tasks/reorder', 'PATCH', { items: [{ id: 'tsk_1', status: 'not_started', sortOrder: 0 }] }, state);
    assert.equal(state.data.tasks[0].sortOrder, 0);

    // 4. Realtime OCC guard ignores stale echoes for _recentlyMovedTasks without crashing in Node
    globalThis.window = {
      _recentlyMovedTasks: new Map([['tsk_1', { status: 'done', sortOrder: 65536, timestamp: Date.now() }]])
    };
    try {
      state.data.tasks[0].status = 'done';
      state.data.tasks[0].sortOrder = 65536;
      const changed = applyGranularDelta({
        table: 'tasks',
        eventType: 'UPDATE',
        record: { id: 'tsk_1', status: 'not_started', sortOrder: 0 }
      });
      assert.equal(changed, false);
      assert.equal(state.data.tasks[0].status, 'done');
    } finally {
      delete globalThis.window;
    }

    // Verify dragdrop.js contract strings
    const dragdropSrc = fs.readFileSync('public/src/core/dragdrop.js', 'utf8');
    assert.equal(dragdropSrc.includes('window._activeDraggedTaskId'), true);
    assert.equal(dragdropSrc.includes('pendingRollbackSnapshots'), true);
    assert.equal(dragdropSrc.includes('res?.items'), true);
  });

  await t.test('6. Backend PATCH /api/tasks/reorder: Validation, RBAC, Dependencies, Atomicity & Side Effects', async () => {
    invalidateRolesCache();
    const makeFixtures = (extra = {}) => createTasksBackendMockSupabase({
      roles: [
        { id: 'project_manager', permissions: ['view_projects', 'edit_projects', 'edit_tasks', 'approve_tasks', 'manage_reminders'] },
        { id: 'viewer', permissions: ['view_projects'] }
      ],
      projects: [{ id: 'prj_1', manager_id: 'usr_pm', deleted_at: null }],
      members: [
        { project_id: 'prj_1', user_id: 'usr_pm', role_id: 'project_manager' },
        { project_id: 'prj_1', user_id: 'usr_viewer', role_id: 'viewer' }
      ],
      tasks: [
        {
          id: 'tsk_dep',
          project_id: 'prj_1',
          status: 'in_progress',
          progress: 50,
          assignee_id: 'usr_pm',
          custom_fields: { sortOrder: 100 },
          deleted_at: null
        },
        {
          id: 'tsk_1',
          project_id: 'prj_1',
          status: 'done',
          progress: 100,
          assignee_id: 'usr_pm',
          title_ar: 'مهمة رئيسية',
          custom_fields: { sortOrder: 200, sort_order: 200, reminders: [{ id: 'rem_keep' }], dependencies: ['tsk_dep'] },
          deleted_at: null
        }
      ],
      ...extra
    });

    // a) Non-finite sortOrder rejected with 400
    {
      const { db } = makeFixtures();
      const app = mountTasksRouteApp({ supabase: db });
      const res = await app.request('http://localhost/api/tasks/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: 'tsk_1', sortOrder: 'not-a-number' }] })
      });
      assert.equal(res.status, 400);
    }

    // b) Unauthorized caller returns 403 with rejectedIds
    {
      const { db } = makeFixtures();
      const app = mountTasksRouteApp({ userId: 'usr_viewer', roleId: 'viewer', supabase: db });
      const res = await app.request('http://localhost/api/tasks/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: 'tsk_1', status: 'in_progress', sortOrder: 50 }] })
      });
      assert.equal(res.status, 403);
      const data = await res.json();
      assert.deepEqual(data.rejectedIds, ['tsk_1']);
    }

    // c) Incomplete dependency blocks moving task to 'done'
    {
      const { db } = makeFixtures();
      const app = mountTasksRouteApp({ supabase: db });
      const res = await app.request('http://localhost/api/tasks/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: 'tsk_dep', status: 'in_progress' }, { id: 'tsk_1', status: 'in_progress' }] })
      });
      assert.equal(res.status, 200);
      const depBlockRes = await app.request('http://localhost/api/tasks/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: 'tsk_1', status: 'done' }] })
      });
      assert.equal(depBlockRes.status, 400);
      const errBody = await depBlockRes.json();
      assert.equal(errBody.code, 'INCOMPLETE_DEPENDENCIES');
    }

    // d) Status-only move preserves existingSortOrder, rejects incomingCF clobber, sets done->blocked = 80, returns full item metadata
    {
      const { db, updatedPayloads } = makeFixtures();
      const app = mountTasksRouteApp({ supabase: db });
      const res = await app.request('http://localhost/api/tasks/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: [{
            id: 'tsk_1',
            status: 'blocked',
            customFields: { reminders: [], injectedEvil: true }
          }]
        })
      });
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.items.length, 1);
      assert.equal(data.items[0].sortOrder, 200);
      assert.equal(data.items[0].progress, 80);
      assert.equal(data.items[0].projectId, 'prj_1');
      assert.ok(data.items[0].updatedAt);
      assert.deepEqual(updatedPayloads[0].custom_fields.reminders, [{ id: 'rem_keep' }]);
      assert.equal(updatedPayloads[0].custom_fields.injectedEvil, undefined);
    }

    // e) DB update error triggers atomic 500 instead of silent 200
    {
      const { db } = makeFixtures({ failTaskUpdateIds: ['tsk_1'] });
      const app = mountTasksRouteApp({ supabase: db });
      const res = await app.request('http://localhost/api/tasks/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ id: 'tsk_1', status: 'in_progress', sortOrder: 300 }] })
      });
      assert.equal(res.status, 500);
    }
  });

  await t.test('7. Backend Task Date/Progress Guards, Reminders RBAC & Demo Parity', async () => {
    invalidateRolesCache();
    const { db } = createTasksBackendMockSupabase({
      roles: [
        { id: 'project_manager', permissions: ['view_projects', 'create_tasks', 'edit_tasks', 'approve_tasks', 'manage_reminders'] },
        { id: 'viewer', permissions: ['view_projects'] }
      ],
      projects: [{ id: 'prj_1', manager_id: 'usr_pm', deleted_at: null }],
      members: [
        { project_id: 'prj_1', user_id: 'usr_pm', role_id: 'project_manager' },
        { project_id: 'prj_1', user_id: 'usr_viewer', role_id: 'viewer' }
      ],
      users: [{ id: 'usr_pm', status: 'active', deleted_at: null }],
      tasks: [{
        id: 'tsk_active',
        project_id: 'prj_1',
        status: 'in_progress',
        progress: 50,
        assignee_id: 'usr_pm',
        title_ar: 'مهمة',
        custom_fields: {},
        deleted_at: null
      }]
    });

    const pmApp = mountTasksRouteApp({ supabase: db });
    const viewerApp = mountTasksRouteApp({ userId: 'usr_viewer', roleId: 'viewer', supabase: db });

    // POST /api/tasks rejects dueDate < startDate and boolean progress
    const badDateRes = await pmApp.request('http://localhost/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: 'prj_1', titleAr: 'مهمة', startDate: '2026-12-10', dueDate: '2026-12-05' })
    });
    assert.equal(badDateRes.status, 400);

    const badProgRes = await pmApp.request('http://localhost/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: 'prj_1', titleAr: 'مهمة', status: 'done', progress: false })
    });
    assert.equal(badProgRes.status, 400);

    const emptyProgRes = await pmApp.request('http://localhost/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: 'prj_1', titleAr: 'مهمة مكتملة', status: 'done', progress: '' })
    });
    assert.equal(emptyProgRes.status, 201);
    const createdData = await emptyProgRes.json();
    assert.equal(createdData.task.progress, 100, 'Empty progress string must delegate to auto-progress');

    // POST /api/reminders rejects viewer without manage_reminders & rejects past remindAt
    const futureIso = new Date(Date.now() + 3600000).toISOString();
    const pastIso = new Date(Date.now() - 3600000).toISOString();

    const viewerRemRes = await viewerApp.request('http://localhost/api/reminders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ taskId: 'tsk_active', remindAt: futureIso })
    });
    assert.equal(viewerRemRes.status, 403);

    const pastRemRes = await pmApp.request('http://localhost/api/reminders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ taskId: 'tsk_active', remindAt: pastIso })
    });
    assert.equal(pastRemRes.status, 400);

    // Demo parity: reorder, reminder store, deleteDemoTask cancels & cleans reminders
    resetDemoPayload();
    const demoTask = createDemoTask({ projectId: getDemoPayload().projects[0].id, titleAr: 'تجربة', status: 'in_progress' });
    const remRes = createDemoReminder({ taskId: demoTask.id, remindAt: futureIso, noteAr: 'تذكير' });
    assert.equal(remRes.status, 201);
    assert.ok(remRes.reminder?.id);
    assert.equal(listDemoReminders(demoTask.id).length, 1);

    const demoReorder = applyDemoTasksReorder([{ id: demoTask.id, status: 'done', sortOrder: 131072 }]);
    assert.equal(demoReorder.ok, true);
    assert.equal(demoReorder.items[0].progress, 100);
    assert.ok(demoReorder.items[0].updatedAt);

    assert.equal(deleteDemoTask(demoTask.id), true);
    assert.equal(listDemoReminders(demoTask.id).length, 0);
    const trashed = getDemoPayload().trash.find((x) => x.id === demoTask.id);
    assert.equal(trashed.status, 'canceled');
    assert.equal(deleteDemoReminder('nonexistent_rem').ok, false);
  });

  await t.test('13. Task reorder v3: self-drop off-by-one fixed, non-custom normalize, keyboard explicitInsertIdx, DOUBLE PRECISION safety, and sortOrder parity', async () => {
    const dndSrc = fs.readFileSync(new URL('../public/src/core/dragdrop.js', import.meta.url), 'utf8');
    // 1. Self-drop guard must NOT cancel 1-slot downward moves (insertIdx === currentCardIdx + 1)
    assert.doesNotMatch(dndSrc, /insertIdx === currentCardIdx \+ 1/);
    assert.match(dndSrc, /!options\?\.skipSelfDropGuard && isStatusSame && currentCardIdx !== -1 && insertIdx === currentCardIdx/);
    // 2. Switching from non-custom sort triggers normalize on movable column
    assert.match(dndSrc, /if \(!wasCustomSort && allVisibleMovable && newColumnTaskIds\.length > 1\)/);
    // 3. Keyboard Enter passes explicitInsertIdx & skipSelfDropGuard
    assert.match(dndSrc, /explicitInsertIdx:\s*droppedDomIdx >= 0 \? droppedDomIdx : undefined/);
    assert.match(dndSrc, /skipSelfDropGuard:\s*true/);
    // 4. WYSIWYG placeholder column preferred over elUnder
    assert.match(dndSrc, /placeholder && placeholder\.parentNode \? placeholder\.closest\('\.board-column'\) : null/);
    // 5. Non-colliding midpoint helper & movable filter on hiddenSameColIds
    assert.match(dndSrc, /function findNonCollidingMidpoint\(/);
    assert.match(dndSrc, /canUserMoveTask\(t\)/);

    // 6. tasks.js sortTasks parses numeric string sortOrder consistently with utils.js
    const sorted = sortTasks([
      { id: 't_b', titleAr: 'ب', sortOrder: '131072' },
      { id: 't_a', titleAr: 'أ', sortOrder: '65536' }
    ], 'custom');
    assert.deepEqual(sorted.map((x) => x.id), ['t_a', 't_b']);

    // 7. Backend POST /api/tasks starts first project task at 65536 (not 0) & PATCH /reorder persists sort_order when DB column was null
    const tasks = [
      { id: 'tsk_null_sort', project_id: 'prj_1', title_ar: 'مهمة قديمة', status: 'not_started', sort_order: null, progress: 0, custom_fields: {} }
    ];
    const projects = [{ id: 'prj_1', manager_id: 'usr_pm', name_ar: 'مشروع 1' }];
    const { db, updatedPayloads } = createTasksBackendMockSupabase({ tasks, projects });
    const app = mountTasksRouteApp({ userId: 'usr_pm', roleId: 'admin', supabase: db });

    // Create first task in an empty project -> sortOrder must be 65536
    const projects2 = [...projects, { id: 'prj_empty', manager_id: 'usr_pm', name_ar: 'مشروع جديد' }];
    const mock2 = createTasksBackendMockSupabase({ tasks: [], projects: projects2 });
    const app2 = mountTasksRouteApp({ userId: 'usr_pm', roleId: 'admin', supabase: mock2.db });
    const createRes = await app2.request('http://localhost/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId: 'prj_empty', titleAr: 'أول مهمة' })
    });
    assert.equal(createRes.status, 201);
    const createdJson = await createRes.json();
    assert.equal(createdJson.task.sortOrder, 65536);

    // Reorder task with DB sort_order: null to 0 -> must still write to DB (not skipped)
    const reorderRes = await app.request('http://localhost/api/tasks/reorder', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: [{ id: 'tsk_null_sort', status: 'not_started', sortOrder: 0 }] })
    });
    assert.equal(reorderRes.status, 200);
    assert.equal(updatedPayloads.length, 1);
    assert.equal(updatedPayloads[0].sort_order, 0);
  });
});
