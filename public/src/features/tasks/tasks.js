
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

export function openTaskModal(task = null, presetTemplateId = null, presetProjectId = null) {
  const template = state.data?.templates?.find((item) => item.id === (presetTemplateId || task?.templateId));
  const activeProjects = (state.data?.projects || []).filter(p => !p.deletedAt && !p.deleted_at);
  const projectId = task?.projectId || presetProjectId || state.activeProjectId || activeProjects[0]?.id || '';
  const canEditTask = !task || canUserMoveTask(task);
  const canManageAssignees = !task || isAdmin() || can('edit_tasks');
  const readOnlyAttr = canEditTask ? '' : 'disabled';
  const currentUserId = state.data?.user?.id;

  const additionalAssigneeIds = Array.isArray(task?.customFields?.additionalAssignees)
    ? task.customFields.additionalAssignees
    : (Array.isArray(task?.customFields?.additional_assignees) ? task.customFields.additional_assignees : []);

  const externalAssigneesList = Array.isArray(task?.customFields?.externalAssignees)
    ? task.customFields.externalAssignees
    : (Array.isArray(task?.customFields?.external_assignees) ? task.customFields.external_assignees : []);

  const reminderMap = new Map();
  if (task?.id && Array.isArray(state.data?.reminders)) {
    for (const r of state.data.reminders) {
      if ((r.taskId === task.id || r.task_id === task.id) && r.id) {
        reminderMap.set(r.id, r);
      }
    }
  }
  if (Array.isArray(task?.customFields?.reminders)) {
    for (const r of task.customFields.reminders) {
      if (r && r.remindAt && (!r.id || !reminderMap.has(r.id))) {
        const key = r.id || `cf_${r.remindAt}_${r.noteAr || ''}`;
        if (!reminderMap.has(key)) reminderMap.set(key, r);
      }
    }
  }
  let taskReminders = Array.from(reminderMap.values());
  if (!taskReminders.length && task?.remindAt) {
    taskReminders = [{ id: 'rem_' + Math.random().toString(36).substring(2, 11), remindAt: task.remindAt, noteAr: '' }];
  }

  const currentProgress = task?.progress !== undefined ? task.progress : (task?.status === 'done' ? 100 : (task?.status === 'review' || task?.status === 'approval' ? 80 : (task?.status === 'in_progress' ? 50 : 0)));
  const activeProject = activeProjects.find(p => p.id === projectId) || activeProjects[0] || null;
  const activeUsers = (state.data?.users || []).filter(user => user.status !== 'inactive' || (task && task.assigneeId === user.id));
  const selectedAssigneeId = task ? (task.assigneeId || '') : (currentUserId || '');
  const selectedTemplateId = task?.templateId || presetTemplateId || '';
  const activeStatus = task?.status || 'not_started';
  const activePriority = task?.priority || 'medium';
  const templatesList = state.data?.templates || [];

  const selectedAssigneeUser = activeUsers.find(u => u.id === selectedAssigneeId) || null;
  const selectedAssigneeLabel = selectedAssigneeUser
    ? choose(selectedAssigneeUser.name, selectedAssigneeUser.nameEn || selectedAssigneeUser.name)
    : '';

  const canSelectStatus = (key) => {
    if (task?.status === key) return true;
    if (key === 'review') return can('review_tasks') || can('edit_tasks') || isAdmin() || !task?.reviewerId || task?.reviewerId === currentUserId;
    if (key === 'approval') return can('approve_tasks') || can('edit_tasks') || isAdmin() || !task?.approverId || task?.approverId === currentUserId;
    if (key === 'done') return can('approve_tasks') || can('edit_tasks') || isAdmin() || !task?.approverId || task?.approverId === currentUserId;
    return true;
  };

  const quickStatusKeys = ['not_started', 'in_progress', 'review', 'done'];
  if (activeStatus === 'approval' || can('approve_tasks') || isAdmin()) {
    quickStatusKeys.splice(3, 0, 'approval');
  }

  const hasChips = additionalAssigneeIds.length > 0 || externalAssigneesList.length > 0;
  const initialChipsHtml = hasChips ? buildAssigneeChipsHtml(additionalAssigneeIds, externalAssigneesList, canEditTask) : '';
  const initialRemindersHtml = buildRemindersListHtml(taskReminders, canEditTask);
  const docsCount = task ? (state.data?.documents || []).filter(d => (d.taskId === task.id || d.task_id === task.id) && !d.deletedAt && !d.deleted_at).length : 0;
  const commentsCount = task ? (state.data?.comments || []).filter(c => (c.taskId === task.id || c.task_id === task.id) && !c.deletedAt && !c.deleted_at).length : 0;
  const extraCount = (task?.reviewerId ? 1 : 0) + (task?.approverId ? 1 : 0) + taskReminders.length;
  const suggestedApproverId = task?.approverId || activeProject?.managerId || '';

  const libraryTriggerLabel = template
    ? `${template.code || 'STD'} — ${choose(template.nameAr, template.nameEn || template.nameAr)}`
    : choose('مهمة مخصصة (أو اختر من المكتبة القياسية)', 'Custom task (or pick from library)');

  const taskForm = `<form id="task-form" data-task-id="${esc(task?.id || '')}" data-initial-progress="${esc(String(currentProgress))}" data-readonly="${canEditTask ? 'false' : 'true'}"${presetTemplateId ? ' data-template-selected="true"' : ''}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${esc(task?.typeAr || template?.typeAr || (template ? 'مخطط' : ''))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${esc(task?.typeEn || template?.typeEn || (template ? 'Drawing' : ''))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${esc(JSON.stringify(additionalAssigneeIds))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${esc(JSON.stringify(externalAssigneesList))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${esc(JSON.stringify(taskReminders))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${!canEditTask ? `
      <div class="task-readonly-banner">
        ${icon('lock', 14)} <span>${choose('عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.', 'Read-only view — editing this task is restricted to assignees and managers.')}</span>
      </div>
    ` : ''}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${icon('checklist', 14)} <span>${choose('المعلومات الأساسية والمكتبة القياسية', 'Basic Info & Standard Library')}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${choose('المشروع', 'Project')} *</label>
          <select name="projectId" id="task-project-select" required ${readOnlyAttr}>
            ${activeProjects.map((p) => `<option value="${esc(p.id)}" ${(p.id === projectId) ? 'selected' : ''}>${esc(choose(p.nameAr, p.nameEn))} (${esc(p.code)})</option>`).join('')}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${t('addFromLibrary')}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${readOnlyAttr}>
            <option value="">${choose('مهمة مخصصة', 'Custom task')}</option>
            ${templatesList.map((item) => `<option value="${esc(item.id)}" ${selectedTemplateId === item.id ? 'selected' : ''}>${esc(item.code)} — ${esc(choose(item.nameAr, item.nameEn))}</option>`).join('')}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${readOnlyAttr}>
            <span class="task-library-trigger-text">${esc(libraryTriggerLabel)}</span>
            <span class="task-library-chevron">${icon('chevron', 14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${icon('search', 13)}
              <input type="search" id="task-library-search" placeholder="${choose('ابحث بالكود أو الاسم بالعربية أو الإنجليزية...', 'Search by code or AR/EN name...')}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${renderLibraryDropdownHtml(templatesList, selectedTemplateId)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${t('taskTitle')} *</label>
          <input name="titleAr" id="task-title-ar" value="${esc(task?.titleAr || template?.nameAr || '')}" placeholder="${choose('اسم المخرج أو المهمة بالعربية', 'Deliverable or task name')}" required ${readOnlyAttr} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${esc(task?.titleEn || template?.nameEn || '')}" />

        <div class="field full">
          <label>${t('description')}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${choose('ما المطلوب؟ وما معيار الإغلاق؟', 'What is required and what defines completion?')}" ${readOnlyAttr}>${esc(task?.descriptionAr || '')}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${icon('users', 14)} <span>${choose('الفريق والمسؤولية', 'Ownership & Team')}</span></span>
        ${(canEditTask && canManageAssignees && currentUserId) ? `
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${icon('user', 12)} <span>${choose('عيّن لي', 'Assign to me')}</span>
          </button>
        ` : ''}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${choose('المسؤول الأساسي', 'Primary Assignee')}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${(!canEditTask || !canManageAssignees) ? 'disabled' : ''}>
          <option value="">${choose('بدون تحديد', 'Unassigned')}</option>
          ${activeUsers.map((user) => `<option value="${esc(user.id)}" ${selectedAssigneeId === user.id ? 'selected' : ''}>${esc(choose(user.name, user.nameEn || user.name))}${user.status === 'inactive' ? ` (${t('inactiveAccount')})` : ''}</option>`).join('')}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${selectedAssigneeUser ? avatar(selectedAssigneeUser, 'mini-avatar') : `<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${icon('user', 13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${esc(selectedAssigneeLabel)}" placeholder="${choose('ابحث عن المسؤول الأساسي...', 'Search primary assignee...')}" autocomplete="off" ${(!canEditTask || !canManageAssignees) ? 'disabled' : ''} />
        </div>
        ${(canEditTask && canManageAssignees) ? `
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${renderPrimaryAssigneeDropdownHtml(activeUsers, selectedAssigneeId, '')}
          </div>
        ` : ''}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${choose('المتعاونون والأسماء الخارجية', 'Collaborators & External')}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${choose('اختر من القائمة أو اكتب اسماً واضغط Enter', 'Pick from list or type name + Enter')}</span>
        </label>

        <div id="assignees-chips-container" style="display:${hasChips ? 'flex' : 'none'};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${initialChipsHtml}
        </div>

        ${canEditTask ? `
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${choose('ابحث عن عضو أو اكتب اسماً خارجياً...', 'Search team member or type external name...')}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${icon('plus', 11)} <span>${choose('إضافة خارجي', 'Add external')}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        ` : ''}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${icon('clock', 14)} <span>${choose('الجدولة والموعد النهائي', 'Scheduling & Due Date')}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${t('dueDate')}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${esc((task?.dueDate || '').split('T')[0])}" min="${esc((task?.startDate || '').split('T')[0])}" ${readOnlyAttr} />
        </div>
        <div class="field">
          <label>${t('startDate')}</label>
          <input type="date" name="startDate" id="task-start-date" value="${esc((task?.startDate || '').split('T')[0])}" ${readOnlyAttr} />
        </div>
        ${canEditTask ? `
          <div class="field full">
            <div class="task-quick-dates" id="task-quick-dates">
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="today">${choose('اليوم', 'Today')}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="tomorrow">${choose('غداً', 'Tomorrow')}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+3d">${choose('+3 أيام', '+3 Days')}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+7d">${choose('الأسبوع القادم', 'Next Week')}</button>
            </div>
          </div>
        ` : ''}
      </div>
    </section>

    <!-- Collapsible Extra Options (Reviewer/Approver, Full Status/Priority, Reminders, Description) -->
    <div class="task-extra-wrap">
      <button type="button" id="task-extra-options-toggle" class="task-extra-toggle" data-action="toggle-task-extra-options" aria-expanded="false">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          ${icon('plus', 13)}
          <span>${choose('خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)', 'More Options (Reviewer, Approver, Reminders, Notes)')}</span>
          ${extraCount > 0 ? `<span class="task-extra-count">${extraCount}</span>` : ''}
        </span>
        <span class="task-extra-chevron">${icon('chevron', 14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${choose('المراجع الفني', 'Technical Reviewer')}</label>
            <select name="reviewerId" id="task-reviewer-select" ${(!canEditTask || !canManageAssignees) ? 'disabled' : ''}>
              <option value="">${choose('بدون مراجع محدد', 'No specific reviewer')}</option>
              ${activeUsers.map((u) => `<option value="${esc(u.id)}" ${(task?.reviewerId || '') === u.id ? 'selected' : ''}>${esc(choose(u.name, u.nameEn || u.name))}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>${choose('المعتمد النهائي', 'Final Approver')}</label>
            <select name="approverId" id="task-approver-select" ${(!canEditTask || !canManageAssignees) ? 'disabled' : ''}>
              <option value="">${choose('مدير المشروع / الافتراضي', 'Project Manager / Default')}</option>
              ${activeUsers.map((u) => `<option value="${esc(u.id)}" ${suggestedApproverId === u.id ? 'selected' : ''}>${esc(choose(u.name, u.nameEn || u.name))}${activeProject?.managerId === u.id ? ` (${choose('مدير المشروع', 'PM')})` : ''}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>${t('status')}</label>
            <select name="status" id="task-status-select" ${readOnlyAttr}>${STATUS_OPTIONS().map(([key, label]) => {
              const canSel = canSelectStatus(key);
              return `<option value="${key}" ${activeStatus === key ? 'selected' : ''}${canSel ? '' : ' disabled'}>${label}</option>`;
            }).join('')}</select>
          </div>
          <div class="field">
            <label>${t('priority')}</label>
            <select name="priority" id="task-priority-select" ${readOnlyAttr}>${['low', 'medium', 'high', 'urgent'].map((key) => `<option value="${key}" ${activePriority === key ? 'selected' : ''}>${priorityText(key)}</option>`).join('')}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${icon('bell', 13)} ${choose('تذكيرات المهمة (إشعار + بريد إلكتروني)', 'Task Reminders (System + Email)')}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${initialRemindersHtml}
          </div>
          ${canEditTask ? `
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${choose('ملاحظة التذكير (اختياري)...', 'Reminder note (optional)...')}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${icon('plus', 11)} <span>${choose('إضافة تذكير', 'Add Reminder')}</span>
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  </form>`;

  const stickyHeader = `
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${activeProject ? `<span id="task-header-project-badge" class="task-modal-project-badge">${esc(activeProject.code)} · ${esc(choose(activeProject.nameAr, activeProject.nameEn))}</span>` : ''}
            ${(task?.weight || template?.weight) ? `<span class="task-modal-weight-badge">${choose('الوزن:', 'Weight:')} ${esc(String(task?.weight || template?.weight))}</span>` : ''}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${task ? esc(choose(task.titleAr, task.titleEn || task.titleAr)) : choose('مهمة هندسية جديدة', 'New Engineering Task')}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${choose('إغلاق', 'Close')}">
          ${icon('close', 15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${t('status')}">
          ${quickStatusKeys.map(key => {
            const canSel = canSelectStatus(key);
            return `
              <button type="button" class="task-seg-pill status-${esc(key)} ${activeStatus === key ? 'is-active' : ''}" data-action="task-set-status" data-status="${esc(key)}" ${(!canEditTask || !canSel) ? 'disabled' : ''}>
                ${esc(statusText(key))}
              </button>
            `;
          }).join('')}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${t('priority')}">
            ${['low', 'medium', 'high', 'urgent'].map(key => `
              <button type="button" class="task-seg-pill priority-${esc(key)} ${activePriority === key ? 'is-active' : ''}" data-action="task-set-priority" data-priority="${esc(key)}" ${readOnlyAttr}>
                ${esc(priorityText(key))}
              </button>
            `).join('')}
          </div>
          <div class="task-header-progress" title="${choose('نسبة الإنجاز', 'Completion Progress')}">
            <span id="task-auto-progress-badge" class="task-progress-pill" data-initial-progress="${esc(String(currentProgress))}">(${currentProgress}%)</span>
            <div class="task-header-progress-track">
              <div id="task-header-progress-fill" style="width:${Math.max(0, Math.min(100, currentProgress))}%;"></div>
            </div>
          </div>
        </div>
      </div>

      ${task ? `
        <nav id="task-modal-tabs" class="task-modal-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" class="task-modal-tab is-active" data-action="switch-task-modal-tab" data-tab="details">${choose('التفاصيل', 'Details')}</button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${choose('الملفات', 'Files')} <span id="task-tab-files-count">(${docsCount})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${choose('التعليقات', 'Comments')} <span id="task-tab-comments-count">(${commentsCount})</span></button>
        </nav>
      ` : ''}
    </header>
  `;

  const stickyFooter = `
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${task && (can('delete_tasks') || isAdmin()) ? `
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${esc(task.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${choose('حذف المهمة ونقلها لسلة المهملات', 'Delete task and move to trash')}">
            ${icon('trash', 14)} <span>${choose('حذف المهمة', 'Delete Task')}</span>
          </button>
        ` : ''}
      </div>
      <div class="task-footer-actions">
        ${canEditTask ? `<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>` : ''}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${canEditTask ? t('cancel') : t('close')}</button>
        ${canEditTask ? `<button type="submit" form="task-form" class="btn btn-primary btn-sm">${icon('check', 14)} <span>${task ? choose('حفظ التغييرات', 'Save Changes') : choose('إنشاء المهمة', 'Create Task')}</span></button>` : ''}
      </div>
    </footer>
  `;

  let modalBody = '';
  const extraClass = task ? 'modal-lg modal-task' : 'modal-task modal-task-create';
  if (task) {
    const canUpload = canUserUploadToTask(task);
    modalBody = `
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${stickyHeader}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${taskForm}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${choose('الملفات والمرفقات', 'Documents & Attachments')} <span class="task-side-count">(${docsCount})</span></h3>
                  ${canUpload ? `
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${icon('plus', 12)} <span>${choose('اختيار ملفات', 'Choose Files')}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${esc(task.id)}" style="display:none;" />
                    </label>
                  ` : ''}
                </div>
                ${canUpload ? `
                  <div id="task-dropzone" class="task-dropzone ${docsCount > 0 ? 'is-compact' : ''}" data-action="trigger-upload" data-task-id="${esc(task.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${icon('upload', docsCount > 0 ? 18 : 22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${choose('اسحب الملفات هنا أو انقر للرفع', 'Drag & drop files here or click to browse')}</div>
                        <div style="font-size:10px;color:var(--muted);">${choose(`CAD, PDF, 3D, Images — حتى ${isDemoSession() ? '10MB' : '10GB'}`, `CAD, PDF, 3D, Images — up to ${isDemoSession() ? '10MB' : '10GB'}`)}</div>
                      </div>
                    </div>
                    <div id="upload-progress-container" style="display:none;margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;text-align:start;">
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink);margin-bottom:6px;gap:8px;">
                        <span id="upload-progress-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${choose('جاري الرفع...', 'Uploading...')}</span>
                        <strong id="upload-progress-percent" style="color:var(--teal);font-variant-numeric:tabular-nums;flex-shrink:0;">0%</strong>
                      </div>
                      <div style="height:6px;background:var(--line);border-radius:3px;overflow:hidden;position:relative;">
                        <div id="upload-progress-bar" style="width:0%;height:100%;background:var(--teal);border-radius:3px;transition:width 0.15s ease;"></div>
                      </div>
                    </div>
                  </div>
                ` : `
                  <div class="task-readonly-banner" style="margin-bottom:10px;">
                    ${icon('lock', 13)} <span>${choose('إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.', 'Attachments restricted to project managers and task assignees.')}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${renderTaskDocuments(task)}</div>
              </div>

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${choose('التعليقات والمناقشة', 'Discussion & Comments')} <span class="task-side-count">(${commentsCount})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${renderTaskComments(task)}</div>
                <form id="task-comment-form" data-task-id="${esc(task.id)}" class="task-comment-sticky-form">
                  <textarea name="content" id="task-comment-input" rows="1" autocomplete="off" placeholder="${choose('اكتب تعليقاً... (@ للذكر)', 'Write a comment... (@ to mention)')}" required></textarea>
                  <button type="submit" class="btn btn-primary btn-sm" style="flex-shrink:0;">${choose('إرسال', 'Send')}</button>
                  <div id="mention-dropdown" class="task-mention-dropdown" style="display:none;"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
        ${stickyFooter}
      </div>
    `;
  } else {
    modalBody = `
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${stickyHeader}
        <div class="task-modal-scroll-body">
          ${taskForm}
        </div>
        ${stickyFooter}
      </div>
    `;
  }

  document.getElementById('modal-root').innerHTML = modalShell(task ? choose('تعديل المهمة', 'Edit task') : t('addTask'), choose('المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.', 'A task is the unit of execution; link a standard deliverable and add a reminder.'), modalBody, 'task', extraClass);

  initTaskModalWidgets(task);
}

export function initTaskModalWidgets(task) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;
  const taskFormEl = modalRoot.querySelector('#task-form');
  const canEditTask = taskFormEl?.dataset?.readonly !== 'true';

  // Sync start/due date constraints cleanly without inline HTML attributes
  const startDateInput = modalRoot.querySelector('#task-start-date');
  const dueDateInput = modalRoot.querySelector('#task-due-date');
  if (startDateInput && dueDateInput) {
    startDateInput.addEventListener('change', () => {
      dueDateInput.min = startDateInput.value || '';
      if (dueDateInput.value && startDateInput.value && startDateInput.value > dueDateInput.value) {
        dueDateInput.value = startDateInput.value;
      }
    });
    dueDateInput.addEventListener('change', () => {
      if (startDateInput.value && dueDateInput.value && dueDateInput.value < startDateInput.value) {
        dueDateInput.value = startDateInput.value;
      }
    });
  }

  // Collaborator combobox & chip events are handled via delegation in core/events.js
  const addAssigneesInput = modalRoot.querySelector('#task-additional-assignees-input');
  const extAssigneesInput = modalRoot.querySelector('#task-external-assignees-input');
  const searchInput = modalRoot.querySelector('#assignee-combobox-search');
  const dropdown = modalRoot.querySelector('#assignee-combobox-dropdown');
  const addExternalBtn = modalRoot.querySelector('#btn-add-external-quick');
  if (addAssigneesInput && !addAssigneesInput.value) addAssigneesInput.value = '[]';
  if (extAssigneesInput && !extAssigneesInput.value) extAssigneesInput.value = '[]';

  // 4. أداة التذكيرات المتعددة التفاعلية
  const remindersInput = modalRoot.querySelector('#task-reminders-input');
  const deletedRemindersInput = modalRoot.querySelector('#task-deleted-reminders-input');
  const remindersListEl = modalRoot.querySelector('#task-reminders-list');
  const newReminderDatetime = modalRoot.querySelector('#new-reminder-datetime');
  const newReminderNote = modalRoot.querySelector('#new-reminder-note');
  const btnAddReminder = modalRoot.querySelector('#btn-add-reminder');

  let activeReminders = [];
  try {
    activeReminders = JSON.parse(remindersInput?.value || '[]');
  } catch (e) {
    activeReminders = [];
  }
  if (!Array.isArray(activeReminders)) activeReminders = [];
  const deletedReminderIds = [];

  function renderReminders() {
    if (!remindersListEl) return;
    if (remindersInput) remindersInput.value = JSON.stringify(activeReminders);
    if (deletedRemindersInput) deletedRemindersInput.value = JSON.stringify(deletedReminderIds);
    remindersListEl.innerHTML = buildRemindersListHtml(activeReminders, canEditTask);
  }

  if (btnAddReminder && canEditTask) {
    btnAddReminder.addEventListener('click', () => {
      const dtVal = newReminderDatetime?.value;
      if (!dtVal) {
        showToast(choose('يرجى اختيار تاريخ ووقت التذكير.', 'Please pick a reminder date & time.'), true);
        return;
      }
      const parsedDt = new Date(dtVal);
      if (isNaN(parsedDt.getTime())) {
        showToast(choose('صيغة التاريخ والوقت غير صالحة.', 'Invalid reminder date & time.'), true);
        return;
      }
      const noteVal = newReminderNote?.value.trim() || '';
      const newRem = {
        id: 'rem_temp_' + Math.random().toString(36).substring(2, 11),
        remindAt: parsedDt.toISOString(),
        noteAr: noteVal
      };
      activeReminders.push(newRem);
      if (newReminderDatetime) newReminderDatetime.value = '';
      if (newReminderNote) newReminderNote.value = '';
      renderReminders();
      showToast(choose('تمت إضافة موعد التذكير للقائمة.', 'Reminder added to list.'));
    });
  }

  if (remindersListEl && canEditTask) {
    remindersListEl.addEventListener('click', (e) => {
      const delBtn = e.target.closest('.btn-delete-reminder');
      if (delBtn) {
        const idx = Number(delBtn.dataset.idx);
        const remId = delBtn.dataset.remId;
        if (!isNaN(idx) && idx >= 0 && idx < activeReminders.length) {
          activeReminders.splice(idx, 1);
          if (remId && !remId.startsWith('rem_temp_') && !deletedReminderIds.includes(remId)) {
            deletedReminderIds.push(remId);
          }
          renderReminders();
          showToast(choose('سيتم حذف التذكير عند حفظ التغييرات.', 'Reminder marked for deletion on save.'));
        }
      }
    });
  }

  // Attach click-outside handler to the ephemeral form node (never leaks onto persistent #modal-root)
  if (taskFormEl) {
    taskFormEl.addEventListener('mousedown', (e) => {
      if (
        dropdown?.contains(e.target) ||
        searchInput?.contains(e.target) ||
        addExternalBtn?.contains(e.target)
      ) return;
      if (dropdown) dropdown.style.display = 'none';
      if (addExternalBtn) addExternalBtn.style.display = 'none';
    });
  }

  // 6. Intelligent Background Lazy Loading: Fetch full thread for this specific task on demand
  if (task && task.id && !task.id.startsWith('demo_')) {
    api(`/api/tasks/${encodeURIComponent(task.id)}/comments`, { silent: true }).then((res) => {
      if (res && Array.isArray(res.comments)) {
        if (state.data && !state.data.comments) state.data.comments = [];
        // Non-destructive idempotent merge: preserve any local optimistic or concurrent comments
        const commentMap = new Map((state.data?.comments || []).map(c => [c.id, c]));
        for (const c of res.comments) {
          commentMap.set(c.id, c);
        }
        if (state.data) state.data.comments = Array.from(commentMap.values());
        const commentsListEl = document.getElementById('task-comments-list');
        if (commentsListEl && document.getElementById('task-comment-form')?.dataset?.taskId === task.id) {
          commentsListEl.innerHTML = renderTaskComments(task);
        }
      }
    }).catch(() => {});
  }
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

