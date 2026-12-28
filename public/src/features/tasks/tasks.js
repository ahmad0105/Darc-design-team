
import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { getTaskStatusStyle, esc, choose, avatar, icon, can, isAdmin, t, statusText, formatDateTime, getActiveCalendarSystem, isOverdue, isDueSoon, getTaskDueTier, priorityText, dateLabel, isTaskAssignedToUser, canUserMoveTask, setSavedTaskSort, normalizeArabic } from '../../core/utils.js';
import { showToast, modalShell, closeModal } from '../../shared/ui.js';
import { isDemoSession } from '../../core/realtime.js';
import { renderDocThumbnail } from '../documents/doc-helpers.js';

export { canUserMoveTask, setSavedTaskSort } from '../../core/utils.js';

export function renderTaskAssignees(task) {
  const users = state.data?.users || [];
  const userMap = state._userMap || new Map(users.map(u => [u.id, u]));
  const primaryUser = task.assignee || userMap.get(task.assigneeId);
  const rawAdditional = task.customFields?.additionalAssignees || task.customFields?.additional_assignees || [];
  const additionalIds = Array.isArray(rawAdditional) ? rawAdditional : [];
  const additionalUsers = additionalIds.map(id => userMap.get(id)).filter(Boolean);
  const rawExternal = task.customFields?.externalAssignees || task.customFields?.external_assignees || [];
  const externalNames = Array.isArray(rawExternal) ? rawExternal : [];
  const primaryName = primaryUser ? choose(primaryUser.name, primaryUser.nameEn || primaryUser.name) : '';

  let html = `<div class="task-assignees-wrap task-assignee" style="display:flex;align-items:center;gap:6px;flex-wrap:${externalNames.length ? 'wrap' : 'nowrap'};min-width:0;flex:1;overflow:hidden;"${primaryName ? ` title="${esc(primaryName)}"` : ''}>`;

  if (primaryUser || additionalUsers.length) {
    html += '<div class="avatar-stack" style="display:flex;align-items:center;flex-shrink:0;">';
    if (primaryUser) {
      html += `<span title="${esc(primaryName)}">${avatar(primaryUser, 'mini-avatar')}</span>`;
    }
    additionalUsers.slice(0, 2).forEach(u => {
      html += `<span title="${esc(choose(u.name, u.nameEn || u.name))}" style="margin-inline-start:-8px;">${avatar(u, 'mini-avatar')}</span>`;
    });
    if (additionalUsers.length > 2) {
      html += `<span class="avatar-more" style="margin-inline-start:-8px;background:var(--surface-soft);border:1px solid var(--line);border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;font-size:9px;font-weight:bold;color:var(--ink-soft);" title="${additionalUsers.slice(2).map(u => esc(choose(u.name, u.nameEn || u.name))).join('، ')}">+${additionalUsers.length - 2}</span>`;
    }
    html += '</div>';
    if (primaryUser) {
      html += `<span class="task-primary-name" title="${esc(primaryName)}">${esc(primaryName)}</span>`;
    }
  } else if (!externalNames.length) {
    html += `<span class="task-unassigned" style="font-size:11px;color:var(--muted);">—</span>`;
  }

  if (externalNames.length) {
    externalNames.slice(0, 2).forEach(name => {
      html += `<span class="external-assignee-badge" title="${esc(name)}">${icon('globe', 11)} <span class="ext-assignee-label">${esc(name)}</span> <small style="opacity:0.8;flex-shrink:0;">(${choose('خارجي', 'Ext')})</small></span>`;
    });
    if (externalNames.length > 2) {
      html += `<span style="font-size:10px;color:var(--amber);flex-shrink:0;" title="${externalNames.slice(2).map(esc).join('، ')}">+${externalNames.length - 2}</span>`;
    }
  }

  html += '</div>';
  return html;
}



/**
 * Validates if the current user has permission to upload engineering files/drawings to a specific task
 */
export function canUserUploadToTask(task) {
  if (!task) return false;
  if (isAdmin()) return true;
  if (!can('upload_documents') && !can('edit_tasks')) return false;

  const userId = state.data?.user?.id;
  if (!userId) return false;

  if (canUserMoveTask(task)) return true;

  const projectId = task.projectId || task.project_id;
  if (projectId && Array.isArray(state.data?.projects)) {
    const proj = state.data.projects.find(p => p.id === projectId);
    if (proj) {
      const pm = proj.managerId || proj.manager_id;
      const owner = proj.ownerId || proj.owner_id || proj.leadId || proj.lead_id || proj.createdById || proj.created_by;
      if (pm === userId || owner === userId) return true;
      if (Array.isArray(proj.members) && proj.members.some(m => (m.userId || m.id || m) === userId)) return true;
      if (Array.isArray(proj.memberIds) && proj.memberIds.includes(userId)) return true;
    }
  }

  return false;
}

export function renderTaskMetaRow(task, canEditTask = true) {
  const isPending = !!task._isOfflinePending;
  const tplCode = esc(task.templateId ? task.templateId.replace('tpl-', '#') : '#CUSTOM');
  return `
    <div class="task-card-meta-line">
      <div class="task-card-code-wrap">
        ${canEditTask ? `<span class="task-drag-handle" title="${choose('اسحب لتحريك المهمة', 'Drag to reorder')}" aria-hidden="true"><span class="drag-handle-dots">⋮⋮</span></span>` : ''}
        <span class="task-code">${tplCode}</span>
      </div>
      ${isPending ? `<span class="badge badge-amber badge-offline-pending" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;border-radius:4px;white-space:nowrap;line-height:1.2;" title="${choose('بانتظار المزامنة مع السيرفر', 'Pending cloud sync')}">${icon('hourglass', 10)} <span>${choose('معلقة', 'Pending')}</span></span>` : ''}
    </div>
  `;
}

export function renderTaskBadgesRow(task, commentCount = 0, docCount = 0, dueBadge = '') {
  const priorityHtml = task.priority ? `<span class="priority-badge ${esc(task.priority)}">${esc(priorityText(task.priority))}</span>` : '';
  const countersHtml = (commentCount > 0 || docCount > 0) ? `
    <div class="task-card-counters" style="display:inline-flex;align-items:center;gap:4px;margin-inline-start:auto;">
      ${commentCount > 0 ? `<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${commentCount} ${choose('تعليقات', 'comments')}">${icon('chat', 11)} ${commentCount}</span>` : ''}
      ${docCount > 0 ? `<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${docCount} ${choose('مرفقات', 'attachments')}">${icon('link', 11)} ${docCount}</span>` : ''}
    </div>
  ` : '';

  return `
    <div class="task-card-badges-line">
      ${priorityHtml}
      ${dueBadge || ''}
      ${countersHtml}
    </div>
  `;
}

export function taskCard(task) {
  const dueTier = getTaskDueTier(task);
  const overdue = dueTier === 'overdue' || isOverdue(task);
  let dueBadge = '';
  let dueClass = '';

  if (dueTier === 'overdue') {
    dueClass = 'is-overdue';
    dueBadge = `<span class="overdue-tag" style="display:inline-flex;align-items:center;gap:3px;color:var(--red);background:var(--red-soft);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;white-space:nowrap;">${icon('alert', 11)} ${choose('متأخرة', 'Overdue')}</span>`;
  } else if (dueTier === 'due_24h') {
    dueClass = 'is-due-24h';
    dueBadge = `<span class="due-tag-24h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${choose('متبقي أقل من 24 ساعة على موعد التسليم', 'Due in less than 24 hours')}">${icon('clock', 11)} ${choose('خلال 24 ساعة', 'Due in 24h')}</span>`;
  } else if (dueTier === 'due_48h') {
    dueClass = 'is-due-48h';
    dueBadge = `<span class="due-tag-48h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${choose('متبقي أقل من 48 ساعة على موعد التسليم', 'Due within 48 hours')}">${icon('clock', 11)} ${choose('خلال 48 ساعة', 'Due in 48h')}</span>`;
  } else if (dueTier === 'due_72h') {
    dueClass = 'is-due-72h';
    dueBadge = `<span class="due-tag-72h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${choose('متبقي أقل من 72 ساعة على موعد التسليم', 'Due within 72 hours')}">${icon('clock', 11)} ${choose('خلال 72 ساعة', 'Due in 72h')}</span>`;
  }

  const dueDateColor = overdue
    ? 'var(--red)'
    : dueTier === 'due_24h'
      ? '#ea580c'
      : dueTier === 'due_48h'
        ? '#d97706'
        : dueTier === 'due_72h'
          ? '#0284c7'
          : 'var(--muted)';

  const commentCount = state._commentCounts ? (state._commentCounts[task.id] || 0) : (state.data?.comments || []).filter(c => (c.taskId === task.id || c.task_id === task.id) && !c.deletedAt && !c.deleted_at).length;
  const docCount = state._docCounts ? (state._docCounts[task.id] || 0) : (state.data?.documents || []).filter(d => (d.taskId === task.id || d.task_id === task.id) && !d.deletedAt && !d.deleted_at).length;

  const progress = Math.max(0, Math.min(100, Number(task.progress) || 0));
  const barColor = progress === 100
    ? 'var(--mint-strong)'
    : progress >= 80
      ? 'var(--amber)'
      : progress > 0
        ? 'var(--blue)'
        : 'var(--line)';

  const canEditTask = canUserMoveTask(task);
  const taskTitle = choose(task.titleAr, task.titleEn);

  return `<article class="task-card ${dueClass} ${!canEditTask ? 'not-draggable' : ''}" draggable="false" tabindex="0" role="button"${canEditTask ? ' aria-roledescription="sortable task card"' : ''} aria-label="${esc(taskTitle)}" data-action="open-task" data-task-id="${esc(task.id)}">
    <header class="task-card-header">
      ${renderTaskMetaRow(task, canEditTask)}
      ${renderTaskBadgesRow(task, commentCount, docCount, dueBadge)}
    </header>
    <h4 class="task-card-title">${esc(taskTitle)}</h4>
    ${(() => {
      const rawDesc = String(choose(task.descriptionAr || task.description, task.descriptionEn || task.description) || '').replace(/\s+/g, ' ').trim();
      if (!rawDesc) return '';
      const snippet = rawDesc.length > 120 ? rawDesc.substring(0, 120).trim() + '...' : rawDesc;
      return `<p class="task-card-desc" style="margin:3px 0 8px;font-size:11px;color:var(--ink-soft);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;" title="${esc(rawDesc)}">${esc(snippet)}</p>`;
    })()}
    <div class="task-meta-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px;color:var(--ink-soft);min-width:0;">
      <span class="task-category" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(choose(task.categoryAr, task.categoryEn) || '')}</span>
      ${task.dueDate ? `<span class="task-due-date" style="display:inline-flex;align-items:center;gap:3px;flex-shrink:0;white-space:nowrap;color:${dueDateColor};font-weight:${overdue || dueTier ? '700' : '500'};">${icon('calendar', 11)} ${dateLabel(task.dueDate)}</span>` : ''}
    </div>
    <div class="task-card-foot">
      ${renderTaskAssignees(task)}
      <span class="task-progress" style="font-size:11px;font-weight:700;flex-shrink:0;color:${progress === 100 ? 'var(--mint-strong)' : 'var(--teal)'};">${progress}%</span>
    </div>
    <!-- Mini progress bar -->
    <div class="task-card-mini-bar" style="height:3px;background:var(--line);border-radius:2px;overflow:hidden;margin-top:8px;">
      <div style="height:100%;width:${progress}%;background:${barColor};border-radius:2px;transition:width .3s;"></div>
    </div>
  </article>`;
}

export function getTaskSortOrder(task) {
  if (!task || typeof task !== 'object') return 999999;
  const candidates = [
    task.sortOrder,
    task.sort_order,
    task.customFields?.sortOrder,
    task.customFields?.sort_order,
    task.custom_fields?.sortOrder,
    task.custom_fields?.sort_order
  ];
  for (const val of candidates) {
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    if (typeof val === 'string' && val.trim() !== '') {
      const parsed = Number(val);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 999999;
}

const PRIORITY_RANK = { urgent: 4, high: 3, medium: 2, low: 1 };

function parseTaskDueTimestamp(dueDate) {
  if (!dueDate) return null;
  const raw = String(dueDate).trim();
  if (!raw) return null;
  const datePart = raw.split('T')[0];
  const m = datePart.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const ms = m
    ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 23, 59, 59, 999).getTime()
    : new Date(raw).getTime();
  return Number.isFinite(ms) ? ms : null;
}

function compareLocalizedTitles(a, b) {
  const locale = state.lang === 'ar' ? 'ar' : 'en';
  const aTitle = choose(a?.titleAr, a?.titleEn) || '';
  const bTitle = choose(b?.titleAr, b?.titleEn) || '';
  const cmp = aTitle.localeCompare(bTitle, locale);
  if (cmp !== 0) return cmp;
  return String(a?.id || '').localeCompare(String(b?.id || ''));
}

function compareTaskTieBreakers(a, b, includeOrder = true) {
  if (includeOrder) {
    const aOrder = getTaskSortOrder(a);
    const bOrder = getTaskSortOrder(b);
    if (aOrder !== bOrder) return aOrder - bOrder;
  }
  const aPrio = PRIORITY_RANK[a?.priority] || 2;
  const bPrio = PRIORITY_RANK[b?.priority] || 2;
  if (aPrio !== bPrio) return bPrio - aPrio;
  return compareLocalizedTitles(a, b);
}

export function sortTasksByImportance(tasks = []) {
  const now = Date.now();

  return [...tasks].sort((a, b) => {
    // 1. Blocked status (needs immediate attention)
    const aBlocked = a.status === 'blocked' ? 1 : 0;
    const bBlocked = b.status === 'blocked' ? 1 : 0;
    if (aBlocked !== bBlocked) return bBlocked - aBlocked;

    // 2. Overdue tasks (due date past and not done/canceled) - highest urgency
    const aDueTime = parseTaskDueTimestamp(a.dueDate);
    const bDueTime = parseTaskDueTimestamp(b.dueDate);
    const aClosed = ['done', 'completed', 'canceled'].includes(a.status);
    const bClosed = ['done', 'completed', 'canceled'].includes(b.status);

    const aOverdue = aDueTime !== null && aDueTime < now && !aClosed ? 1 : 0;
    const bOverdue = bDueTime !== null && bDueTime < now && !bClosed ? 1 : 0;
    if (aOverdue !== bOverdue) return bOverdue - aOverdue;

    // 3. Priority ranking (urgent > high > medium > low)
    const aPrio = PRIORITY_RANK[a.priority] || 2;
    const bPrio = PRIORITY_RANK[b.priority] || 2;
    if (aPrio !== bPrio) return bPrio - aPrio;

    // 4. Proximity of due date (earliest deadline first)
    if (aDueTime !== null && bDueTime !== null) {
      if (aDueTime !== bDueTime) return aDueTime - bDueTime;
    } else if (aDueTime !== null && bDueTime === null) {
      return -1;
    } else if (aDueTime === null && bDueTime !== null) {
      return 1;
    }

    // 5. Deterministic tie-breakers: custom sort order -> localized title -> id
    const aOrder = getTaskSortOrder(a);
    const bOrder = getTaskSortOrder(b);
    if (aOrder !== bOrder) return aOrder - bOrder;
    return compareLocalizedTitles(a, b);
  });
}

export function getSavedTaskSort() {
  try {
    return localStorage.getItem('darc_task_sort_pref') || 'custom';
  } catch (e) {
    return 'custom';
  }
}



export function renderTaskSortSelect(currentSort, actionName = 'sort-project-tasks') {
  const activeSort = currentSort || getSavedTaskSort();
  return `
    <div class="sort-box">
      <span>${choose('الترتيب:', 'Sort:')}</span>
      <select class="filter-select select-compact" data-action="${actionName}" aria-label="${choose('ترتيب المهام', 'Sort tasks')}">
        <option value="custom" ${activeSort === 'custom' ? 'selected' : ''}>${choose('ترتيب مخصص (السحب والإسقاط)', 'Custom (Drag & Drop)')}</option>
        <option value="importance" ${activeSort === 'importance' ? 'selected' : ''}>${choose('حسب الأهمية والأولوية', 'By Importance & Priority')}</option>
        <option value="deadline" ${activeSort === 'deadline' ? 'selected' : ''}>${choose('الأقرب استحقاقاً', 'Earliest Deadline')}</option>
        <option value="alpha" ${activeSort === 'alpha' ? 'selected' : ''}>${choose('أبجدياً', 'Alphabetical')}</option>
      </select>
    </div>
  `;
}

export function sortTasks(tasks = [], mode = getSavedTaskSort()) {
  if (mode === 'deadline') {
    return [...tasks].sort((a, b) => {
      const aTime = parseTaskDueTimestamp(a.dueDate);
      const bTime = parseTaskDueTimestamp(b.dueDate);
      if (aTime !== null && bTime !== null) {
        if (aTime !== bTime) return aTime - bTime;
      } else if (aTime !== null && bTime === null) {
        return -1;
      } else if (aTime === null && bTime !== null) {
        return 1;
      }
      return compareTaskTieBreakers(a, b, true);
    });
  }
  if (mode === 'custom') {
    return [...tasks].sort((a, b) => {
      const diff = getTaskSortOrder(a) - getTaskSortOrder(b);
      if (diff !== 0) return diff;
      return compareTaskTieBreakers(a, b, false);
    });
  }
  if (mode === 'alpha') {
    return [...tasks].sort((a, b) => compareLocalizedTitles(a, b));
  }
  return sortTasksByImportance(tasks);
}

export function renderBoard(tasks, sortMode = getSavedTaskSort()) {
  const safeTasks = Array.isArray(tasks) ? tasks : [];
  // Pre-index users, comment counts, and document counts for fast O(1) card rendering
  const users = state.data?.users || [];
  state._userMap = new Map(users.map(u => [u.id, u]));
  const commentCounts = {};
  for (const c of (state.data?.comments || [])) {
    if (c.deletedAt || c.deleted_at) continue;
    const tid = c.taskId || c.task_id;
    if (tid) commentCounts[tid] = (commentCounts[tid] || 0) + 1;
  }
  const docCounts = {};
  for (const d of (state.data?.documents || [])) {
    if (d.deletedAt || d.deleted_at) continue;
    const tid = d.taskId || d.task_id;
    if (tid) docCounts[tid] = (docCounts[tid] || 0) + 1;
  }
  state._commentCounts = commentCounts;
  state._docCounts = docCounts;

  const columns = [
    { key: 'not_started', dot: '', label: t('notStarted') },
    { key: 'in_progress', dot: 'blue', label: t('inProgress') },
    { key: 'review', dot: 'amber', label: choose('مراجعة / اعتماد', 'Review / approval'), statuses: ['review', 'approval', 'blocked'] },
    { key: 'done', dot: 'green', label: t('done') }
  ];
  const hasCanceled = safeTasks.some(task => task.status === 'canceled') || state.taskFilter === 'canceled';
  if (hasCanceled) {
    columns.push({ key: 'canceled', dot: 'muted', label: t('canceled') });
  }
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => {
      verifyBoardSymmetry();
    });
  }
  return `<div class="board">${columns.map((column) => {
    const rawMatches = safeTasks.filter((task) => (column.statuses || [column.key]).includes(task.status));
    const sortedMatches = sortTasks(rawMatches, sortMode);
    return `<section class="board-column" data-status="${column.key}"><div class="board-column-head"><div class="board-column-title"><span class="column-dot ${column.dot}"></span>${column.label}</div><span class="board-count">${sortedMatches.length}</span></div><div class="board-cards">${sortedMatches.map(taskCard).join('')}<div class="empty" style="min-height:150px;pointer-events:none;${sortedMatches.length ? 'display:none;' : ''}">${t('noTasks')}</div></div></section>`;
  }).join('')}</div>`;
}

/**
 * Self-healing layout auditor: Pure CSS Grid (@media min-width: 881px) and Flex Carousel
 * (@media max-width: 880px) natively maintain 100% mathematical symmetry without forcing
 * synchronous layout recalculations (Zero Reflow Thrashing).
 */
export function verifyBoardSymmetry() {
  if (typeof document === 'undefined') return;
  const board = document.querySelector('.board, .tasks-board');
  if (!board) return;

  // If inline styles were previously injected, reset them to let native CSS engine govern layout
  if (board.style.display || board.style.gridTemplateColumns) {
    board.style.display = '';
    board.style.gridTemplateColumns = '';
    board.style.gridAutoColumns = '';
    const columns = board.querySelectorAll('.board-column');
    columns.forEach(col => {
      col.style.width = '';
      col.style.minWidth = '';
      col.style.maxWidth = '';
      col.style.flex = '';
    });
  }
}

// Dynamic window resize binding: seamlessly adapts board between desktop grid and mobile carousel
if (typeof window !== 'undefined' && !window._boardResizeBound) {
  window._boardResizeBound = true;
  let _boardResizeRaf = null;
  window.addEventListener('resize', () => {
    if (_boardResizeRaf) cancelAnimationFrame(_boardResizeRaf);
    _boardResizeRaf = requestAnimationFrame(() => {
      verifyBoardSymmetry();
    });
  }, { passive: true });
}

if (typeof window !== 'undefined') {
  window.verifyBoardSymmetry = verifyBoardSymmetry;
}

function parseCalendarDayKey(dateStr) {
  if (!dateStr) return null;
  const part = String(dateStr).trim().split('T')[0];
  const m = part.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parseLocalNoonDate(dateStr) {
  const key = parseCalendarDayKey(dateStr);
  if (!key) return null;
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function renderCalendar(tasks, project) {
  const currentDate = state.calendarDate ? new Date(state.calendarDate) : new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const calSystem = getActiveCalendarSystem();

  const monthNamesAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  const monthNamesEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const gregLabel = `${state.lang === 'ar' ? monthNamesAr[month] : monthNamesEn[month]} ${year}`;
  let monthLabel = gregLabel;
  if (calSystem === 'hijri') {
    try {
      const midMonth = new Date(year, month, 15, 12, 0, 0);
      const hijriLocale = state.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura';
      const hijriMonth = new Intl.DateTimeFormat(hijriLocale, { month: 'long', year: 'numeric' }).format(midMonth);
      monthLabel = `${hijriMonth} <span style="font-size:11px;color:var(--muted);font-weight:500;">(${gregLabel})</span>`;
    } catch (_) {}
  }

  const weekdaysAr = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weekdays = state.lang === 'ar' ? weekdaysAr : weekdaysEn;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  let daysHtml = '';
  for (let i = 0; i < firstDay; i++) {
    daysHtml += `<div class="calendar-day empty" style="min-height:85px;background:var(--surface-soft);opacity:0.25;border:1px solid var(--line);border-radius:6px;"></div>`;
  }

  const activeTasks = sortTasks((tasks || []).filter(t => !t.deletedAt && !t.deleted_at));

  const hijriFormatter = calSystem === 'hijri'
    ? (() => {
      try {
        const hLoc = state.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura';
        return new Intl.DateTimeFormat(hLoc, { day: 'numeric', month: 'short' });
      } catch (_) {
        return null;
      }
    })()
    : null;
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = isCurrentMonth && today.getDate() === day;
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    let hijriDayBadge = '';
    if (hijriFormatter) {
      try {
        const dObj = new Date(year, month, day, 12, 0, 0);
        hijriDayBadge = `<span style="font-size:9px;color:var(--teal);font-weight:600;">${hijriFormatter.format(dObj)}</span>`;
      } catch (_) {}
    }

    const dayTasks = activeTasks.filter(t => {
      const start = parseCalendarDayKey(t.startDate);
      const due = parseCalendarDayKey(t.dueDate);
      if (!start && !due) return false;
      if (start && due && start <= due) {
        return dateStr >= start && dateStr <= due;
      }
      return due === dateStr || start === dateStr;
    });

    daysHtml += `
      <div class="calendar-day ${isToday ? 'is-today' : ''}" style="min-height:95px;min-width:0;overflow:hidden;border:1px solid ${isToday ? 'var(--teal)' : 'var(--line)'};border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;font-weight:${isToday ? 'bold' : '600'};color:${isToday ? 'var(--teal)' : 'var(--ink)'};">
          <span>${day}</span>
          ${hijriDayBadge}
          ${isToday ? `<span style="font-size:9px;background:var(--teal);color:#fff;border-radius:4px;padding:1px 4px;">${choose('اليوم', 'Today')}</span>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;overflow-y:auto;max-height:85px;">
          ${dayTasks.map(t => {
      const style = getTaskStatusStyle(t);
      return `
              <div class="calendar-task-pill status-${esc(t.status || 'not_started')}" data-action="open-task" data-task-id="${esc(t.id)}" style="--pill-bg:${style.bgColor};--pill-border:${style.borderColor};--pill-accent:${style.color};--pill-ink:${style.textColor};" title="${esc(choose(t.titleAr, t.titleEn))} — ${esc(style.label)}">
                <span style="font-weight:700;">${esc(choose(t.titleAr, t.titleEn))}</span>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  }

  return `
    <div class="calendar-outer" style="background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;">
      <div class="calendar-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <h3 style="margin:0;font-size:15px;color:var(--ink);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${icon('calendar', 16)} <span>${monthLabel}</span>
        </h3>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="btn btn-ghost btn-sm" data-action="prev-calendar-month" style="font-size:11px;">${icon(state.lang === 'ar' ? 'arrow' : 'arrowLeft', 12)} ${choose('السابق', 'Prev')}</button>
          <button class="btn btn-soft btn-sm" data-action="today-calendar-month" style="font-size:11px;">${choose('اليوم', 'Today')}</button>
          <button class="btn btn-ghost btn-sm" data-action="next-calendar-month" style="font-size:11px;">${choose('التالي', 'Next')} ${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrow', 12)}</button>
        </div>
      </div>
      <div class="calendar-wrapper" style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <div style="min-width:540px;">
          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;text-align:center;margin-bottom:6px;font-size:11px;font-weight:700;color:var(--ink-soft);">
            ${weekdays.map(d => `<div style="padding:6px 0;background:var(--surface-soft);border-radius:6px;border:1px solid var(--line);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${d}</div>`).join('')}
          </div>

          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;">
            ${daysHtml}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderTimeline(tasks) {
  const scheduledTasks = (tasks || [])
    .filter(t => !t.deletedAt && !t.deleted_at)
    .map(t => ({ task: t, startObj: parseLocalNoonDate(t.startDate), dueObj: parseLocalNoonDate(t.dueDate) }))
    .filter(item => item.startObj && item.dueObj)
    .sort((a, b) => {
      const diff = a.startObj.getTime() - b.startObj.getTime();
      if (diff !== 0) return diff;
      return compareTaskTieBreakers(a.task, b.task, true);
    });
  if (!scheduledTasks.length) return `<div class="empty" style="min-height:300px">${icon('calendar', 24)}<span>${choose('لا توجد مهام مجدولة زمنياً في هذا المشروع.', 'No scheduled tasks in this project.')}</span></div>`;

  let minTime = Math.min(...scheduledTasks.map(item => item.startObj.getTime()));
  let maxTime = Math.max(...scheduledTasks.map(item => item.dueObj.getTime()));

  const totalRawDays = Math.max(7, Math.ceil((maxTime - minTime) / 86400000));
  const scale = state.timelineScale || (totalRawDays > 45 ? 'month' : (totalRawDays > 14 ? 'week' : 'day'));
  const calSystem = getActiveCalendarSystem();
  const calLocale = calSystem === 'hijri'
    ? (state.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura' : 'en-u-ca-islamic-umalqura')
    : (state.lang === 'ar' ? 'ar-u-ca-gregory' : 'en-GB-u-ca-gregory');

  let headerHtml = '';
  let gridColumnsCss = '';
  let minGridWidth = 600;
  let getTaskStartCol = () => 1;
  let getTaskDurationCols = () => 1;

  if (scale === 'month') {
    const startD = new Date(minTime);
    startD.setDate(1);
    const endD = new Date(maxTime);
    endD.setMonth(endD.getMonth() + 1);
    endD.setDate(0);

    const months = [];
    const cur = new Date(startD);
    while (cur <= endD) {
      months.push(new Date(cur));
      cur.setMonth(cur.getMonth() + 1);
    }
    const totalMonths = Math.max(1, months.length);
    gridColumnsCss = `repeat(${totalMonths}, minmax(90px, 1fr))`;
    minGridWidth = totalMonths * 90;

    headerHtml = months.map((m, colIdx) => {
      const label = new Intl.DateTimeFormat(calLocale, { month: 'short', year: 'numeric' }).format(m);
      return `<div class="timeline-col-head" style="grid-row:1;grid-column:${colIdx + 1};">${esc(label)}</div>`;
    }).join('');

    getTaskStartCol = (startObj) => {
      const mDiff = (startObj.getFullYear() - startD.getFullYear()) * 12 + (startObj.getMonth() - startD.getMonth());
      return Math.max(1, mDiff + 1);
    };
    getTaskDurationCols = (startObj, dueObj) => {
      const mDiff = (dueObj.getFullYear() - startObj.getFullYear()) * 12 + (dueObj.getMonth() - startObj.getMonth());
      return Math.max(1, mDiff + 1);
    };
  } else if (scale === 'week') {
    const padding = 7 * 86400000;
    minTime -= padding;
    maxTime += padding;
    const totalWeeks = Math.max(4, Math.ceil((maxTime - minTime) / (7 * 86400000)));
    gridColumnsCss = `repeat(${totalWeeks}, minmax(70px, 1fr))`;
    minGridWidth = totalWeeks * 70;

    for (let i = 0; i < totalWeeks; i++) {
      const d = new Date(minTime + i * 7 * 86400000);
      const monthShort = new Intl.DateTimeFormat(calLocale, { month: 'short', day: 'numeric' }).format(d);
      headerHtml += `<div class="timeline-col-head" style="grid-row:1;grid-column:${i + 1};"><span>${choose('أسبوع', 'W')} ${i + 1}</span><span style="font-size:9px;color:var(--muted);">${esc(monthShort)}</span></div>`;
    }

    getTaskStartCol = (startObj) => Math.max(1, Math.floor((startObj.getTime() - minTime) / (7 * 86400000)) + 1);
    getTaskDurationCols = (startObj, dueObj) => Math.max(1, Math.ceil((Math.max(0, dueObj.getTime() - startObj.getTime()) + 86400000) / (7 * 86400000)));
  } else {
    const padding = 3 * 86400000;
    minTime -= padding;
    maxTime += padding;
    const totalDays = Math.max(7, Math.ceil((maxTime - minTime) / 86400000));
    gridColumnsCss = `repeat(${totalDays}, minmax(44px, 1fr))`;
    minGridWidth = totalDays * 44;

    for (let i = 0; i < totalDays; i++) {
      const d = new Date(minTime + i * 86400000);
      const isWeekend = d.getDay() === 5 || d.getDay() === 6;
      const dayNum = new Intl.DateTimeFormat(calLocale, { day: 'numeric' }).format(d);
      const monthShort = new Intl.DateTimeFormat(calLocale, { month: 'short' }).format(d);
      headerHtml += `<div class="timeline-col-head" style="grid-row:1;grid-column:${i + 1};background:${isWeekend ? 'var(--surface-soft)' : 'transparent'};"><span>${esc(dayNum)}</span><span style="font-size:9px;color:var(--muted);">${esc(monthShort)}</span></div>`;
    }

    getTaskStartCol = (startObj) => Math.max(1, Math.floor((startObj.getTime() - minTime) / 86400000) + 1);
    getTaskDurationCols = (startObj, dueObj) => Math.max(1, Math.round(Math.max(0, dueObj.getTime() - startObj.getTime()) / 86400000) + 1);
  }

  const leftItemsHtml = scheduledTasks.map(({ task }) => {
    const style = getTaskStatusStyle(task);
    return `
      <div class="timeline-task-cell" data-action="open-task" data-task-id="${esc(task.id)}" style="height:48px;padding:6px 12px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;cursor:pointer;background:var(--surface);box-sizing:border-box;" title="${esc(choose(task.titleAr, task.titleEn))}">
        <span style="width:8px;height:8px;border-radius:50%;background:${style.color};flex-shrink:0;"></span>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;">
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">${esc(task.templateId ? task.templateId.replace('tpl-', '#') : '#')}</span>
            <span style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);">${esc(choose(task.titleAr, task.titleEn))}</span>
          </div>
          <span style="font-size:9px;color:var(--muted);">${esc(style.label)}</span>
        </div>
      </div>
    `;
  }).join('');

  // Explicit grid-row prevents CSS Grid auto-placement from splitting row divider & bar onto separate 48px tracks
  const rowsHtml = scheduledTasks.map(({ task, startObj, dueObj }, index) => {
    const startCol = getTaskStartCol(startObj);
    const duration = getTaskDurationCols(startObj, dueObj);
    const endCol = startCol + duration;
    const gridRow = index + 2;
    const style = getTaskStatusStyle(task);

    return `<div style="display:contents" class="timeline-row" data-task-id="${esc(task.id)}" data-row="${index}">
      <div style="grid-row:${gridRow};grid-column:1 / -1;height:48px;border-bottom:1px solid var(--line);pointer-events:none;box-sizing:border-box;"></div>
      <div class="timeline-bar" data-action="open-task" data-task-id="${esc(task.id)}" style="grid-row:${gridRow};grid-column:${startCol} / ${endCol};align-self:center;margin:0 4px;height:32px;display:flex;align-items:center;background:${style.color};border:1px solid ${style.borderColor};border-radius:6px;padding:4px 10px;color:#fff;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.12);position:relative;z-index:2;transition:transform 0.2s, opacity 0.2s;box-sizing:border-box;" title="${esc(choose(task.titleAr, task.titleEn))} — ${esc(style.label)}">
        <span style="font-weight:700;opacity:0.95;margin-inline-end:4px;">${esc(task.templateId ? task.templateId.replace('tpl-', '#') : '#')}</span> ${esc(choose(task.titleAr, task.titleEn))}
        ${(task.dependencies || task.customFields?.dependencies || []).length ? `<span style="margin-inline-start:auto;opacity:0.85">${icon('link', 10)}</span>` : ''}
      </div>
    </div>`;
  }).join('');

  return `
    <div class="timeline-split-wrapper">
      <div class="timeline-left-column">
        <div class="timeline-left-head">
          <span>${choose('المهام والجدول', 'Tasks & Timeline')}</span>
          <span class="badge badge-sm" style="font-size:10px;">${scheduledTasks.length}</span>
        </div>
        <div style="overflow-y:hidden;">
          ${leftItemsHtml}
        </div>
      </div>

      <div class="timeline-container" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;position:relative;">
        <div style="display:grid;grid-template-columns:${gridColumnsCss};grid-auto-rows:48px;min-width:${minGridWidth}px;position:relative;">
          ${headerHtml}
          ${rowsHtml}
          <svg class="timeline-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg>
        </div>
      </div>
    </div>
  `;
}

export function renderTimelinePanel(tasks, project) {
  const currentMode = state.timelineView || 'gantt';
  const currentScale = state.timelineScale || 'month';

  return `
    <div class="panel">
      <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 class="panel-title">${choose('المخطط الزمني والتقويم', 'Timeline & Calendar')}</h2>
          <p class="panel-subtitle">${choose('متابعة تسلسل المهام ومواعيد التسليم وفق المعايير المعمارية العالمية.', 'Track task flow and milestone deadlines using global engineering standards.')}</p>
        </div>
        
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${currentMode === 'gantt' ? `
            <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:2px;gap:2px;">
              <button class="btn btn-xs ${currentScale === 'day' ? 'btn-primary' : 'btn-ghost'}" data-action="toggle-timeline-scale" data-scale="day" style="font-size:10px;padding:3px 8px;">
                ${choose('يومي', 'Day')}
              </button>
              <button class="btn btn-xs ${currentScale === 'week' ? 'btn-primary' : 'btn-ghost'}" data-action="toggle-timeline-scale" data-scale="week" style="font-size:10px;padding:3px 8px;">
                ${choose('أسبوعي', 'Week')}
              </button>
              <button class="btn btn-xs ${currentScale === 'month' ? 'btn-primary' : 'btn-ghost'}" data-action="toggle-timeline-scale" data-scale="month" style="font-size:10px;padding:3px 8px;">
                ${choose('شهري', 'Month')}
              </button>
            </div>
          ` : ''}

          <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:3px;gap:3px;">
            <button class="btn btn-sm ${currentMode === 'gantt' ? 'btn-primary' : 'btn-ghost'}" data-action="toggle-timeline-view" data-view-mode="gantt" style="font-size:11px;padding:4px 10px;">
              ${icon('clock', 12)} ${choose('مخطط جانت', 'Gantt Chart')}
            </button>
            <button class="btn btn-sm ${currentMode === 'calendar' ? 'btn-primary' : 'btn-ghost'}" data-action="toggle-timeline-view" data-view-mode="calendar" style="font-size:11px;padding:4px 10px;">
              ${icon('calendar', 12)} ${choose('عرض التقويم', 'Calendar View')}
            </button>
          </div>
        </div>
      </div>
      
      ${currentMode === 'calendar' ? renderCalendar(tasks, project) : renderTimeline(tasks)}
    </div>
  `;
}
if (typeof window !== 'undefined') {
  window.__timelineExports = { renderTimelinePanel, renderCalendar, renderTimeline };
}

export function filterTasks(tasks) {
  const query = normalizeArabic(state.searches?.tasks || '');
  return tasks.filter((task) => {
    const matchesQuery = !query || normalizeArabic(`${task.titleAr || ''} ${task.titleEn || ''} ${task.categoryAr || ''} ${task.categoryEn || ''}`).includes(query);
    const matchesFilter = state.taskFilter === 'all' || (state.taskFilter === 'mine' && isTaskAssignedToUser(task, state.data?.user?.id)) || (state.taskFilter === 'due_soon' && isDueSoon(task)) || (state.taskFilter === 'overdue' && isOverdue(task)) || (state.taskFilter === 'blocked' && task.status === 'blocked') || (state.taskFilter === 'canceled' && task.status === 'canceled');
    const matchesProject = !state.taskProjectFilter || state.taskProjectFilter === 'all' || task.projectId === state.taskProjectFilter;
    const matchesPriority = !state.taskPriorityFilter || state.taskPriorityFilter === 'all' || task.priority === state.taskPriorityFilter;
    return matchesQuery && matchesFilter && matchesProject && matchesPriority;
  });
}

export function renderTasks() {
  const allActiveTasks = (state.data?.tasks || []).filter(t => !t.deletedAt && !t.deleted_at);
  const tasks = filterTasks(allActiveTasks);
  const tabs = [
    ['all', t('all')],
    ['mine', choose('مسندة لي', 'Assigned to me')],
    ['due_soon', choose('تستحق قريباً', 'Due soon')],
    ['overdue', t('overdue')],
    ['blocked', t('blocked')],
    ['canceled', t('canceled')]
  ];
  const currentSort = state.myTaskSort || getSavedTaskSort();
  const hasActiveFilter = Boolean(
    (state.searches?.tasks && state.searches.tasks.trim()) ||
    (state.taskFilter && state.taskFilter !== 'all') ||
    (state.taskProjectFilter && state.taskProjectFilter !== 'all') ||
    (state.taskPriorityFilter && state.taskPriorityFilter !== 'all')
  );
  return `
    <div class="page-head">
      <div>
        <p class="eyebrow">${choose('حركة التنفيذ', 'EXECUTION')}</p>
        <h1>${t('myTasks')}</h1>
        <p>${choose('نظّم العمل حسب الحالة، الموعد، والمسؤولية.', 'Organize work by status, deadline, and ownership.')}</p>
      </div>
      <div class="page-actions">
        ${can('create_tasks') ? `<button class="btn btn-primary" data-action="new-task">${icon('plus', 15)} ${t('addTask')}</button>` : ''}
      </div>
    </div>

    <div class="tasks-toolbar">
      <div class="tasks-toolbar-row tasks-toolbar-row-top">
        <div class="segmented-control" role="tablist">
          ${tabs.map(([key, label]) => `
            <button class="segmented-tab ${state.taskFilter === key ? 'active' : ''}" data-action="task-filter" data-filter="${key}" role="tab" aria-selected="${state.taskFilter === key ? 'true' : 'false'}">
              ${label}
            </button>
          `).join('')}
        </div>
        <div class="search-box tasks-search-box">
          ${icon('search', 15)}
          <input data-search="tasks" value="${esc(state.searches?.tasks || '')}" placeholder="${choose('بحث في المهام...', 'Search tasks...')}" />
        </div>
      </div>
      <div class="tasks-toolbar-row tasks-toolbar-row-bottom">
        <div class="tasks-toolbar-filters">
          <select class="filter-select select-compact tasks-project-select" data-action="task-project-filter" aria-label="${choose('تصفية حسب المشروع', 'Filter by project')}">
            <option value="all">${choose('كل المشاريع', 'All Projects')}</option>
            ${(state.data?.projects || []).filter(p => !p.deletedAt && !p.deleted_at).map((project) => `<option value="${esc(project.id)}" ${state.taskProjectFilter === project.id ? 'selected' : ''}>${esc(choose(project.nameAr, project.nameEn))}</option>`).join('')}
          </select>
          <select class="filter-select select-compact tasks-priority-select" data-action="task-priority-filter" aria-label="${choose('تصفية حسب الأولوية', 'Filter by priority')}">
            <option value="all">${choose('كل الأولويات', 'All Priorities')}</option>
            <option value="urgent" ${state.taskPriorityFilter === 'urgent' ? 'selected' : ''}>${choose('عاجلة', 'Urgent')}</option>
            <option value="high" ${state.taskPriorityFilter === 'high' ? 'selected' : ''}>${choose('عالية', 'High')}</option>
            <option value="medium" ${state.taskPriorityFilter === 'medium' ? 'selected' : ''}>${choose('متوسطة', 'Medium')}</option>
            <option value="low" ${state.taskPriorityFilter === 'low' ? 'selected' : ''}>${choose('منخفضة', 'Low')}</option>
          </select>
        </div>
        <div class="tasks-toolbar-sort">
          ${renderTaskSortSelect(currentSort, 'sort-my-tasks')}
        </div>
      </div>
    </div>

    ${(!tasks.length && hasActiveFilter) ? `
      <div class="tasks-empty-filter-banner" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 16px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:12px;">
        <span style="font-size:12px;color:var(--ink-soft);display:inline-flex;align-items:center;gap:6px;">${icon('checklist', 15)} ${choose('لا توجد مهام تطابق الفلاتر المحددة حالياً.', 'No tasks match the active filters.')}</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="clear-task-filters">${icon('close', 12)} ${choose('مسح الفلاتر', 'Clear filters')}</button>
      </div>
    ` : ''}
    ${renderBoard(tasks, currentSort)}
  `;
}

export function formatRemindAtDate(isoStr) {
  return formatDateTime(isoStr, { includeSeconds: false }).full;
}

export function buildAssigneeChipsHtml(selectedUserIds = [], selectedExternals = [], canEdit = true) {
  const users = state.data?.users || [];
  let html = '';

  selectedUserIds.forEach(uid => {
    const u = users.find(x => x.id === uid) || { name: uid, id: uid };
    html += `
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--ink);">
        ${avatar(u, 'mini-avatar')}
        <span style="font-weight:500;">${esc(choose(u.name, u.nameEn || u.name))}</span>
        ${canEdit ? `<button type="button" class="btn-remove-chip-user" data-action="task-remove-collaborator" data-uid="${esc(uid)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:13px;line-height:1;" title="${choose('إزالة', 'Remove')}">×</button>` : ''}
      </span>
    `;
  });

  selectedExternals.forEach(ext => {
    html += `
      <span class="chip-item chip-item-external" style="display:inline-flex;align-items:center;gap:5px;background:var(--teal-soft);border:1px solid var(--teal);border-radius:16px;padding-block:2px;padding-inline:4px 8px;font-size:11px;color:var(--teal);min-height:30px;box-sizing:border-box;">
        <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${icon('globe', 12)}</span>
        <span style="font-weight:600;">${esc(ext)}</span>
        <span style="font-size:9px;background:var(--teal);color:#fff;border-radius:8px;padding:1px 5px;">${choose('خارجي', 'Ext')}</span>
        ${canEdit ? `<button type="button" class="btn-remove-chip-ext" data-action="task-remove-external" data-ext="${esc(ext)}" style="border:none;background:none;cursor:pointer;color:var(--teal);padding:0 2px;font-size:13px;line-height:1;" title="${choose('إزالة', 'Remove')}">×</button>` : ''}
      </span>
    `;
  });

  return html;
}

export function renderPrimaryAssigneeDropdownHtml(users = [], selectedAssigneeId = '', searchTerm = '') {
  const term = (searchTerm || '').trim().toLowerCase();
  const filteredUsers = users.filter(u => {
    if (!u || (u.status === 'inactive' && u.id !== selectedAssigneeId)) return false;
    if (!term) return true;
    const n1 = (u.name || '').toLowerCase();
    const n2 = (u.nameEn || '').toLowerCase();
    const email = (u.email || '').toLowerCase();
    return n1.includes(term) || n2.includes(term) || email.includes(term);
  });

  let html = `
    <button type="button" class="combobox-user-row ${!selectedAssigneeId ? 'is-selected' : ''}" data-action="task-set-assignee" data-user-id="">
      <div class="combobox-user-text">
        <strong>${choose('— بدون تحديد —', '— Unassigned —')}</strong>
        <span>${choose('إزالة المسؤول الأساسي', 'Clear primary assignee')}</span>
      </div>
      ${!selectedAssigneeId ? `<span class="combobox-user-check">${icon('check', 14)}</span>` : ''}
    </button>
  `;

  filteredUsers.forEach(u => {
    const isSel = selectedAssigneeId === u.id;
    html += `
      <button type="button" class="combobox-user-row ${isSel ? 'is-selected' : ''}" data-action="task-set-assignee" data-user-id="${esc(u.id)}">
        ${avatar(u, 'mini-avatar')}
        <div class="combobox-user-text">
          <strong>${esc(choose(u.name, u.nameEn || u.name))}</strong>
          <span>${esc(choose(u.jobTitleAr, u.jobTitleEn) || u.email || '')}</span>
        </div>
        ${isSel ? `<span class="combobox-user-check">${icon('check', 14)}</span>` : ''}
      </button>
    `;
  });

  if (!filteredUsers.length && term) {
    html += `<div class="task-library-empty">${choose('لا توجد نتائج مطابقة', 'No matching users')}</div>`;
  }
  return html;
}

export function renderCollaboratorDropdownHtml(users = [], selectedUserIds = [], primaryAssigneeId = '', searchTerm = '') {
  const term = (searchTerm || '').trim().toLowerCase();
  const filteredUsers = users.filter(u => {
    if (!u || u.status === 'inactive' || u.id === primaryAssigneeId) return false;
    if (!term) return true;
    const n1 = (u.name || '').toLowerCase();
    const n2 = (u.nameEn || '').toLowerCase();
    const email = (u.email || '').toLowerCase();
    return n1.includes(term) || n2.includes(term) || email.includes(term);
  });

  let itemsHtml = '';
  if (term) {
    itemsHtml += `
      <div class="dropdown-ext-action" data-action="task-add-external" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--teal-soft);color:var(--teal);border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-bottom:4px;">
        <span style="display:flex;align-items:center;gap:4px;">${icon('plus', 11)} <span>${choose('إضافة مسؤول خارجي:', 'Add external assignee:')} "${esc(searchTerm.trim())}"</span></span>
        <span style="font-size:10px;background:var(--teal);color:#fff;border-radius:4px;padding:2px 6px;">${choose('إضافة سريعة', 'Quick Add')}</span>
      </div>
    `;
  }

  if (filteredUsers.length === 0 && !term) {
    itemsHtml += `<div style="padding:10px;font-size:11px;color:var(--muted);text-align:center;">${choose('لا يوجد مستخدمين آخرين', 'No other users')}</div>`;
  } else {
    filteredUsers.forEach(u => {
      const isChecked = selectedUserIds.includes(u.id);
      itemsHtml += `
        <button type="button" class="combobox-user-row ${isChecked ? 'is-selected' : ''}" data-action="task-pick-collaborator" data-uid="${esc(u.id)}">
          <input type="checkbox" class="user-chk" data-uid="${esc(u.id)}" ${isChecked ? 'checked' : ''} tabindex="-1" />
          ${avatar(u, 'mini-avatar')}
          <div class="combobox-user-text">
            <strong>${esc(choose(u.name, u.nameEn || u.name))}</strong>
            <span>${esc(choose(u.jobTitleAr, u.jobTitleEn) || u.email || '')}</span>
          </div>
          ${isChecked ? `<span class="combobox-user-check">${icon('check', 14)}</span>` : ''}
        </button>
      `;
    });
  }
  return itemsHtml;
}

export function renderLibraryDropdownHtml(templates = [], selectedTemplateId = '', searchTerm = '') {
  const term = normalizeArabic((searchTerm || '').trim());
  const customRow = `
    <button type="button" class="task-library-option ${!selectedTemplateId ? 'is-selected' : ''}" data-action="select-task-template" data-template-id="">
      <div class="task-library-option-main">
        <strong>${choose('مهمة مخصصة (بدون قالب)', 'Custom Task (No Template)')}</strong>
        <span>${choose('إدخال يدوي حر للاسم والوزن', 'Manual title and custom workflow')}</span>
      </div>
      ${!selectedTemplateId ? `<span class="task-library-check">${icon('check', 13)}</span>` : ''}
    </button>
  `;
  const matching = templates.filter(item => {
    if (!term) return true;
    const hay = normalizeArabic(`${item.code || ''} ${item.nameAr || ''} ${item.nameEn || ''} ${item.typeAr || ''} ${item.typeEn || ''}`);
    return hay.includes(term);
  });
  const rows = matching.map(item => {
    const isSel = selectedTemplateId === item.id;
    return `
      <button type="button" class="task-library-option ${isSel ? 'is-selected' : ''}" data-action="select-task-template" data-template-id="${esc(item.id)}">
        <div class="task-library-option-main">
          <strong><span class="task-library-code">${esc(item.code || 'STD')}</span> ${esc(choose(item.nameAr, item.nameEn || item.nameAr))}</strong>
          ${item.nameEn && item.nameAr ? `<span>${esc(state.lang === 'ar' ? item.nameEn : item.nameAr)}</span>` : ''}
        </div>
        ${isSel ? `<span class="task-library-check">${icon('check', 13)}</span>` : ''}
      </button>
    `;
  }).join('');
  return customRow + (rows || `<div class="task-library-empty">${choose('لا توجد نتائج مطابقة في المكتبة', 'No matching library items')}</div>`);
}

export function buildRemindersListHtml(activeReminders = [], canEdit = true) {
  if (!activeReminders.length) {
    return `<div style="font-size:11px;color:var(--muted);padding:6px;text-align:center;">${choose('لا توجد مواعيد تذكير مجدولة لهذه المهمة', 'No scheduled reminders for this task')}</div>`;
  }
  return activeReminders.map((r, idx) => `
    <div class="reminder-card-row" data-idx="${idx}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;">
      <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
        <span style="color:var(--teal);display:inline-flex;align-items:center;">${icon('clock', 14)}</span>
        <strong style="color:var(--ink);">${esc(formatRemindAtDate(r.remindAt))}</strong>
        ${r.noteAr ? `<span style="color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${esc(r.noteAr)}">(${esc(r.noteAr)})</span>` : ''}
      </div>
      ${canEdit ? `
        <button type="button" class="btn-delete-reminder" data-idx="${idx}" data-rem-id="${esc(r.id || '')}" style="border:none;background:none;cursor:pointer;color:var(--red);padding:2px 6px;border-radius:4px;display:flex;align-items:center;transition:opacity 0.15s;" title="${choose('حذف التذكير', 'Delete reminder')}">
          ${icon('trash', 13)}
        </button>
      ` : ''}
    </div>
  `).join('');
}

export function renderTaskComments(task) {
  if (!task) return '';
  const comments = (state.data?.comments || [])
    .filter(c => (c.taskId === task.id || c.task_id === task.id) && !c.deletedAt && !c.deleted_at)
    .sort((a, b) => (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0));
  if (!comments.length) return `<div class="empty" style="padding:40px 10px;min-height:auto;">${icon('chat', 18)}<span style="font-size:12px;">${choose('لا توجد تعليقات', 'No comments yet')}</span></div>`;
  return `<div style="display:flex;flex-direction:column;gap:12px;">${comments.map(c => {
    const user = c.user || (state.data?.users || []).find(u => u.id === c.userId) || state.data?.user || { name: 'DARC Member', id: '' };
    const isMe = Boolean(user.id && state.data?.user?.id && user.id === state.data?.user?.id);
    const canManage = isMe || (typeof isAdmin === 'function' && isAdmin());
    const content = esc(c.content).replace(/@([\p{L}\p{N}_.\-]+)/gu, '<strong class="comment-mention">@$1</strong>');
    const createdStr = formatDateTime(c.createdAt, { includeSeconds: false }).full || dateLabel(c.createdAt, true);
    return `
      <div class="task-comment-item ${isMe ? 'is-me' : 'is-other'}" data-comment-id="${esc(c.id)}" style="display:flex;gap:10px;flex-direction:${isMe ? 'row-reverse' : 'row'};">
        ${avatar(user)}
        <div style="display:flex;flex-direction:column;align-items:${isMe ? 'flex-end' : 'flex-start'};max-width:85%;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:var(--ink);">${esc(choose(user.name, user.nameEn || user.name))}</strong>
            <span style="font-size:10px;color:var(--muted);">${esc(createdStr)}</span>
            ${canManage ? `
              <div class="comment-item-actions" style="display:inline-flex;align-items:center;gap:3px;margin-inline-start:6px;">
                <button type="button" class="btn-comment-action btn-comment-edit" data-action="edit-task-comment" data-comment-id="${esc(c.id)}" data-task-id="${esc(task.id)}" title="${choose('تعديل التعليق', 'Edit comment')}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;">
                  ${icon('edit', 12)}
                </button>
                <button type="button" class="btn-comment-action btn-comment-delete" data-action="delete-task-comment" data-comment-id="${esc(c.id)}" data-task-id="${esc(task.id)}" title="${choose('حذف التعليق', 'Delete comment')}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;">
                  ${icon('trash', 12)}
                </button>
              </div>
            ` : ''}
          </div>
          <div id="comment-bubble-${esc(c.id)}" class="task-comment-bubble ${isMe ? 'is-me' : 'is-other'}">${content}</div>
        </div>
      </div>
    `;
  }).join('')}</div>`;
}

export function renderTaskDocuments(task) {
  if (!task) return '';
  const docs = (state.data?.documents || [])
    .filter(d => (d.taskId === task.id || d.task_id === task.id) && !d.deletedAt && !d.deleted_at)
    .sort((a, b) => (new Date(b.createdAt).getTime() || 0) - (new Date(a.createdAt).getTime() || 0));
  if (!docs.length) return `<div class="empty" style="padding:20px 10px;min-height:auto;">${icon('document', 18)}<span style="font-size:12px;">${choose('لا توجد ملفات مرفوعة', 'No documents uploaded')}</span></div>`;
  const canManageDocs = canUserUploadToTask(task);
  return `<div class="doc-list" style="display:flex;flex-direction:column;gap:8px;">${docs.map(doc => `
    <div class="doc-item" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;transition:background 0.15s ease;flex-wrap:wrap;gap:8px;">
      <div style="display:flex;align-items:center;gap:10px;overflow:hidden;flex:1;min-width:160px;cursor:pointer;" data-action="preview-doc" data-doc-id="${esc(doc.id)}">
        ${renderDocThumbnail(doc, null, 'mini')}
        <div style="display:flex;flex-direction:column;overflow:hidden;flex:1;min-width:0;">
          <strong style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;color:var(--ink);" title="${esc(doc.originalName)}">${esc(doc.originalName)}</strong>
          <span style="font-size:11px;color:var(--muted);">${dateLabel(doc.createdAt, true)} · ${esc(doc.user ? choose(doc.user.name, doc.user.nameEn || doc.user.name) : 'Team Member')} · ${(doc.size || 0) > 1024 * 1024 ? ((doc.size || 0) / (1024 * 1024)).toFixed(1) + 'MB' : Math.round((doc.size || 0) / 1024) + 'KB'}</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="copy-doc-link" data-doc-id="${esc(doc.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${choose('نسخ رابط Google Drive', 'Copy Drive link')}">${icon('link', 14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="preview-doc" data-doc-id="${esc(doc.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${choose('معاينة المخطط في نافذة منبثقة', 'Preview in popup modal')}">${icon('eye', 14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="download-doc" data-doc-id="${esc(doc.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--blue);display:inline-flex;align-items:center;justify-content:center;" title="${choose('تحميل المخطط', 'Download')}">${icon('download', 14)}</button>
        ${(canManageDocs && (can('review_tasks') || can('approve_tasks') || can('upload_documents') || isAdmin())) ? `
          <select class="doc-status-select select-compact" data-doc-id="${esc(doc.id)}" style="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;min-height:32px;">
            <option value="draft" ${doc.status === 'draft' ? 'selected' : ''}>${choose('مسودة', 'Draft')}</option>
            ${(can('review_tasks') || isAdmin()) ? `<option value="review" ${doc.status === 'review' ? 'selected' : ''}>${choose('مراجعة', 'Review')}</option>` : ''}
            ${(can('approve_tasks') || isAdmin()) ? `<option value="approved" ${doc.status === 'approved' ? 'selected' : ''}>${choose('معتمد', 'Approved')}</option>` : ''}
            <option value="superseded" ${doc.status === 'superseded' ? 'selected' : ''}>${choose('ملغى', 'Superseded')}</option>
          </select>
        ` : ''}
        ${(canManageDocs && (can('upload_documents') || isAdmin())) ? `<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="rename-doc" data-doc-id="${esc(doc.id)}" style="padding:6px;min-width:34px;min-height:34px;" title="${choose('إعادة تسمية', 'Rename')}">${icon('edit', 14)}</button>` : ''}
        ${(canManageDocs && (can('delete_documents') || isAdmin())) ? `<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="delete-doc" data-doc-id="${esc(doc.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--red);" title="${choose('حذف', 'Delete')}">${icon('trash', 14)}</button>` : ''}
      </div>
    </div>
  `).join('')}</div>`;
}

export function STATUS_OPTIONS() { return [['not_started', t('notStarted')], ['in_progress', t('inProgress')], ['review', t('review')], ['approval', t('approval')], ['done', t('done')], ['blocked', t('blocked')], ['canceled', t('canceled')]]; }


let _lastArrowsFingerprint = '';

export function drawTimelineArrows() {
  const container = document.querySelector('.timeline-container > div');
  const svg = document.querySelector('.timeline-svg');
  if (!container || !svg) return;

  const bars = Array.from(document.querySelectorAll('.timeline-bar'));
  const containerRect = container.getBoundingClientRect();
  const taskMap = new Map((state.data?.tasks || []).map(t => [t.id, t]));
  const barSig = bars.map(b => {
    const id = b.dataset.taskId;
    const t = taskMap.get(id);
    const deps = (t?.dependencies || t?.customFields?.dependencies || []).join(',');
    return `${id}:${t?.startDate || ''}:${t?.dueDate || ''}:${deps}`;
  }).join('|');
  const fingerprint = `${Math.round(containerRect.width)}_${state.lang}_${barSig}`;
  if (fingerprint === _lastArrowsFingerprint && svg.hasChildNodes()) {
    return;
  }
  _lastArrowsFingerprint = fingerprint;

  // Clear existing lines
  svg.innerHTML = '';

  const taskRects = {};
  bars.forEach(bar => {
    const rect = bar.getBoundingClientRect();
    taskRects[bar.dataset.taskId] = {
      left: rect.left - containerRect.left,
      right: rect.right - containerRect.left,
      top: rect.top - containerRect.top,
      bottom: rect.bottom - containerRect.top,
      width: rect.width,
      height: rect.height,
      center: (rect.top - containerRect.top) + (rect.height / 2)
    };
  });

  let paths = '';
  const isRtl = state.lang === 'ar';

  bars.forEach(bar => {
    const taskId = bar.dataset.taskId;
    const task = taskMap.get(taskId);
    const deps = task?.dependencies || task?.customFields?.dependencies || [];
    if (!task || !deps.length) return;

    const dest = taskRects[taskId];
    if (!dest) return;

    deps.forEach(depId => {
      const source = taskRects[depId];
      if (!source) return; // Maybe dependency isn't scheduled

      // Draw from source end to dest start
      const startX = isRtl ? source.left : source.right;
      const startY = source.center;
      const endX = isRtl ? dest.right : dest.left;
      const endY = dest.center;

      // SVG Path (curve)
      const cpX = startX + (isRtl ? -20 : 20); // Control point x

      paths += `<path d="M ${startX} ${startY} C ${cpX} ${startY}, ${cpX} ${endY}, ${endX} ${endY}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead)" opacity="0.6"/>`;
    });
  });

  svg.innerHTML = `
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--ink-soft)" />
      </marker>
    </defs>
    ${paths}
  `;
}

