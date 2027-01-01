import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { choose, esc, icon, avatar, statusText, priorityText, canUserMoveTask, t, can, isAdmin } from '../../core/utils.js';
import { isDemoSession } from '../../core/realtime.js';
import { showToast, modalShell } from '../../shared/ui.js';
import { canUserUploadToTask, buildAssigneeChipsHtml, renderPrimaryAssigneeDropdownHtml, renderLibraryDropdownHtml, buildRemindersListHtml, renderTaskComments, renderTaskDocuments, STATUS_OPTIONS } from './tasks.js';

/** Lazy-loaded Task creation/edit modal & widgets (split from tasks.js to shrink initial bundle). */
export function openTaskModal(task = null, presetTemplateId = null, presetProjectId = null) {
  const template = state.data?.templates?.find((item) => item.id === (presetTemplateId || task?.templateId));
  const activeProjects = (state.data?.projects || []).filter(p => !p.deletedAt && !p.deleted_at);
  const projectId = task?.projectId || presetProjectId || state.activeProjectId || activeProjects[0]?.id || '';
  const canEditTask = !task || canUserMoveTask(task);
  const canManageAssignees = !task || isAdmin() || can('assign_tasks', projectId) || can('edit_projects', projectId) || can('manage_project_members', projectId);
  const canManageReminders = !task || isAdmin() || can('manage_reminders', projectId);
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
    if (key === 'review') return can('review_tasks', projectId) || can('edit_tasks', projectId) || isAdmin() || !task?.reviewerId || task?.reviewerId === currentUserId;
    if (key === 'approval') return can('approve_tasks', projectId) || can('edit_tasks', projectId) || isAdmin() || !task?.approverId || task?.approverId === currentUserId;
    if (key === 'done') return isAdmin() || can('approve_tasks', projectId) || (Boolean(task?.approverId) && task.approverId === currentUserId);
    return true;
  };

  const quickStatusKeys = ['not_started', 'in_progress', 'review', 'done'];
  if (activeStatus === 'approval' || can('approve_tasks', projectId) || isAdmin()) {
    quickStatusKeys.splice(3, 0, 'approval');
  }

  const hasChips = additionalAssigneeIds.length > 0 || externalAssigneesList.length > 0;
  const initialChipsHtml = hasChips ? buildAssigneeChipsHtml(additionalAssigneeIds, externalAssigneesList, canEditTask) : '';
  const initialRemindersHtml = buildRemindersListHtml(taskReminders, canEditTask);
  const docsCount = task ? (state.data?.documents || []).filter(d => (d.taskId === task.id || d.task_id === task.id) && !d.deletedAt && !d.deleted_at).length : 0;
  const commentsCount = task ? (state.data?.comments || []).filter(c => (c.taskId === task.id || c.task_id === task.id) && !c.deletedAt && !c.deleted_at).length : 0;
  const canViewSuppliers = Boolean(task && (can('view_suppliers') || can('send_rfq') || can('manage_suppliers') || isAdmin()));
  const cachedTaskSuppliers = task && Array.isArray(state.taskSuppliersCache?.[task.id]) ? state.taskSuppliersCache[task.id] : [];
  const suppliersCount = cachedTaskSuppliers.length;
  const extraCount = (task?.reviewerId ? 1 : 0) + (task?.approverId ? 1 : 0) + taskReminders.length;
  const suggestedApproverId = task?.approverId || activeProject?.managerId || '';

  const libraryTriggerLabel = template
    ? `${template.code || 'STD'} — ${choose(template.nameAr, template.nameEn || template.nameAr)}`
    : choose('مهمة مخصصة (أو اختر من المكتبة القياسية)', 'Custom task (or pick from library)');

  const taskForm = `<form id="task-form" data-task-id="${esc(task?.id || '')}" data-initial-progress="${esc(String(currentProgress))}" data-expected-updated-at="${esc(task?.updatedAt || task?.updated_at || '')}" data-readonly="${canEditTask ? 'false' : 'true'}"${presetTemplateId ? ' data-template-selected="true"' : ''}>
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

        ${(canEditTask && canManageAssignees) ? `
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
          ${(canEditTask && canManageReminders) ? `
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
          ${canViewSuppliers ? `<button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="suppliers">${choose('الموردون', 'Suppliers')} <span id="task-tab-suppliers-count">(${suppliersCount})</span></button>` : ''}
        </nav>
      ` : ''}
    </header>
  `;

  const stickyFooter = `
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${task && (can('delete_tasks', projectId) || isAdmin()) ? `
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

              ${canViewSuppliers ? `
              <div class="task-suppliers-section task-side-card" data-task-panel="suppliers" data-task-id="${esc(task.id)}" data-project-id="${esc(projectId)}">
                <div class="task-side-card-head" style="min-height:32px;">
                  <h3 style="display:inline-flex;align-items:center;gap:6px;">${icon('store', 14)} <span>${choose('الموردون', 'Suppliers')}</span> <span class="task-side-count">(${suppliersCount})</span></h3>
                  <span style="font-size:11px;color:var(--muted);">${choose('جاري التحميل...', 'Loading...')}</span>
                </div>
              </div>
              ` : ''}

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
      if (taskFormEl) taskFormEl.dataset.dirty = 'true';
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
          if (taskFormEl) taskFormEl.dataset.dirty = 'true';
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
  if (task && task.id && (can('view_suppliers') || can('send_rfq') || can('manage_suppliers') || isAdmin())) {
    import('../suppliers/suppliers.js').then((mod) => {
      const panel = document.querySelector('[data-task-panel="suppliers"]');
      if (!panel || document.getElementById('task-form')?.dataset?.taskId !== task.id) return;
      if (typeof mod.renderTaskSuppliersCard === 'function') {
        panel.innerHTML = mod.renderTaskSuppliersCard(task.id, task.projectId || '');
      }
      if (typeof mod.loadTaskSuppliers === 'function') {
        mod.loadTaskSuppliers(task.id);
      }
    }).catch(() => {});
  }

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
          const mergedCount = (state.data?.comments || []).filter(c => (c.taskId || c.task_id) === task.id && !c.deletedAt && !c.deleted_at).length;
          const tabCountEl = document.getElementById('task-tab-comments-count');
          if (tabCountEl) tabCountEl.textContent = `(${mergedCount})`;
          const sideCountEl = document.querySelector('.task-comments-section .task-side-count');
          if (sideCountEl) sideCountEl.textContent = `(${mergedCount})`;
        }
      }
    }).catch(() => {});
  }
}

