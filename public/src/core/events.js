
import { state } from './state.js';
import { api, API_BASE, invalidateBootstrapEtag, markPendingLogout, clearPendingLogout, flushPendingLogout, PENDING_LOGOUT_KEY, clearAllClientSessionData } from './api.js';
import { switchView, refreshView, renderView, renderApp, canAccessView, getFirstAllowedView, loadData, resetPrefetchSchedule } from './router.js';
import { openOmnisearch, closeOmnisearch, openShortcutsCheatsheet } from '../features/dashboard/omnisearch.js';
import { playSuccessChime, savePreferencesCookies, choose, esc, icon, t, can, isAdmin, avatar, isNotificationRead, hasSessionIndicator, setSessionIndicator, canAccessSettingsSection, docBlobManager, docDiskCache, matchesTaskFilters, normalizeArabic, isDangerousClientFile, isCacheablePreviewBlob, resolveAuthHashRoute } from './utils.js';
import { showToast, closeModal, renderLoading } from '../shared/ui.js';
import { setSavedTaskSort, renderTaskDocuments, canUserUploadToTask, renderTaskComments, drawTimelineArrows, buildAssigneeChipsHtml, renderCollaboratorDropdownHtml, renderLibraryDropdownHtml, renderPrimaryAssigneeDropdownHtml } from '../features/tasks/tasks.js';
import { getPendingMutations, syncPendingMutations, getOfflineBootstrap, clearOfflineBootstrap, saveOfflineBootstrap } from './offline.js';
import { renderActivation, renderLogin, renderResetPassword, openForcePasswordModal, getPendingActivationToken, getPendingResetToken, clearPendingAuthTokens } from '../features/auth/auth.js';
import { registerAdminPasskey } from '../features/auth/passkey-client.js';
import { playNotificationChime, isDemoSession, ensureRealtimeConnected, updateNotificationDotInDom, notifyStateMutation, recordRecentLocalMutation } from './realtime.js';
import { openTemplateModal, getNextAvailableTemplateCode, isTemplateCodeReserved } from '../features/templates/templates.js';
import { showNotifications } from '../features/notifications/notifications.js';
import { requestUniversalNotificationPermission, dispatchUniversalNotification, showIOSNotificationGuide } from '../features/notifications/notification-manager.js';

// On-demand dynamic module loaders (Zero initial bundle drag)
const getSettings = () => import('../features/settings/settings.js');
const getAnalytics = () => import('../features/settings/analytics.js');
const getDiagnostics = () => import('../features/settings/diagnostics.js');
const getVault = () => import('../features/settings/vault.js');
const getReports = () => import('../features/reports/reports.js');
const getDocViewer = () => import('../features/documents/doc-viewer.js');
const getDocuments = () => import('../features/documents/documents.js');
const getProjectExports = () => import('../features/projects/project-exports.js');
const getProjectModals = () => import('../features/projects/project-modals.js');
const getTaskModal = () => import('../features/tasks/task-modal.js');
const getSuppliers = () => import('../features/suppliers/suppliers.js');

const _lazyModalLoads = new Set();
async function loadAndInvokeLazyModal(key, loader, invoke) {
  if (_lazyModalLoads.has(key)) return;
  _lazyModalLoads.add(key);
  try {
    const mod = await loader();
    invoke(mod);
  } catch (err) {
    console.warn(`[LazyModal] Failed to load "${key}":`, err);
    showToast(choose('تعذر تحميل النافذة — تحقق من الاتصال أو أعد تحميل الصفحة.', 'Failed to load dialog — check your connection or reload.'), true);
  } finally {
    _lazyModalLoads.delete(key);
  }
}

export { matchesTaskFilters };

const _inFlightTaskActions = new Set();

function resetSessionWorkspaceFilters() {
  state.taskFilter = 'all';
  state.taskProjectFilter = 'all';
  state.taskPriorityFilter = 'all';
  state.docTaskFilter = 'all';
  state.docProjectFilter = 'all';
  state.docDisciplineFilter = 'all';
  state.docStatusFilter = 'all';
  state.docSortOrder = 'newest';
  state.searches = { projects: '', tasks: '', templates: '', documents: '', suppliers: '' };
  state.suppliersTab = 'directory';
  state.suppliersCache = null;
  state.taskSuppliersCache = {};
  state.calendarDate = null;
  state._activeDeepLinkTaskId = null;
  if (typeof localStorage !== 'undefined') {
    try { localStorage.removeItem('darc_calendar_system'); } catch (e) {}
  }
  if (typeof sessionStorage !== 'undefined') {
    try { sessionStorage.removeItem('darc_trash_cache'); } catch (e) {}
  }
}

async function openDeepLinkedTask(taskId) {
  if (!taskId || !/^[a-zA-Z0-9_-]{3,64}$/.test(taskId)) return;
  state._activeDeepLinkTaskId = taskId;
  let task = (state.data?.tasks || []).find(t => t.id === taskId && !t.deletedAt && !t.deleted_at);
  if (!task) {
    try {
      const fetched = await api(`/api/tasks/${encodeURIComponent(taskId)}`);
      if (fetched && fetched.id) {
        if (!state.data.tasks) state.data.tasks = [];
        if (!state.data.tasks.some(t => t.id === fetched.id)) state.data.tasks.push(fetched);
        task = fetched;
      } else {
        showToast(choose('تعذر العثور على المهمة أو تم نقلها لسلة المهملات.', 'Task not found or moved to trash.'), true);
        state._activeDeepLinkTaskId = null;
        return;
      }
    } catch (e) {
      showToast(e?.message || choose('تعذر فتح المهمة المطلوبة أو لا تملك صلاحية الوصول إليها.', 'Could not open linked task or access denied.'), true);
      state._activeDeepLinkTaskId = null;
      return;
    }
  }
  if (task) { await loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(task)); }
}

export async function handleSubmit(event) {
  const form = event.target;
  if (form?.dataset?.form?.startsWith('sup-')) {
    event.preventDefault();
    getSuppliers()
      .then((m) => m.handleSuppliersSubmit?.(form, event))
      .catch((err) => showToast(err?.message || choose('تعذر تنفيذ العملية.', 'Operation failed.'), true));
    return;
  }
  if (!['project-form', 'task-form', 'user-form', 'role-form', 'activation-form', 'task-comment-form', 'template-form', 'force-password-form'].includes(form.id) && !form.dataset.action) return;
  event.preventDefault();
  if (form.dataset.submitting === 'true') return;
  form.dataset.submitting = 'true';
  const values = Object.fromEntries(new FormData(form).entries());
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.classList.add('is-loading');
  }
  try {
    if (form.id === 'activation-form') {
      if (values.password !== values.passwordConfirm) throw new Error(choose('كلمتا المرور غير متطابقتين.', 'Passwords do not match.'));
      delete values.passwordConfirm;
      await api('/api/auth/activate', { method: 'POST', body: JSON.stringify(values) });
      try { await clearOfflineBootstrap(); } catch (e) {}
      invalidateBootstrapEtag();
      setSessionIndicator(true);
      window.history.replaceState({}, '', window.location.pathname);
      renderLoading();
      await loadData();
      if (state.data?.user?.customFields?.calendarSystem) {
        state.calendarSystem = state.data.user.customFields.calendarSystem;
        try { localStorage.setItem('darc_calendar_system', state.calendarSystem); } catch (e) {}
      }
      renderApp();
      ensureRealtimeConnected();
      startLiveSync();
      return;
    }
    if (form.id === 'project-form') {
      if (!values.startDate) values.startDate = null;
      if (!values.dueDate) values.dueDate = null;
      const isEdit = !!form.dataset.projectId;
      const canManageMembers = !isEdit || isAdmin() || can('manage_project_members', form.dataset.projectId);
      if (canManageMembers) {
        if (!values.managerId) values.managerId = null;
        let memberIds = [];
        try {
          if (values.memberIds) memberIds = JSON.parse(values.memberIds);
        } catch (e) {}
        if (values.managerId && !memberIds.includes(values.managerId)) {
          memberIds.push(values.managerId);
        }
        values.memberIds = memberIds;
      } else {
        delete values.memberIds;
        delete values.managerId;
      }
      const res = await api(isEdit ? `/api/projects/${form.dataset.projectId}` : '/api/projects', { method: isEdit ? 'PATCH' : 'POST', body: JSON.stringify(values) });
      const existingProj = isEdit
        ? (state.data.projects || []).find(p => p.id === (res?.project?.id || form.dataset.projectId))
        : null;
      const savedProject = {
        ...(res?.project || {}),
        id: res?.project?.id || form.dataset.projectId || `prj_${Date.now()}`,
        nameAr: values.nameAr,
        nameEn: res?.project?.nameEn || values.nameEn || existingProj?.nameEn || values.nameAr,
        code: res?.project?.code || values.code,
        clientAr: values.clientAr,
        clientEn: values.clientEn || values.clientAr,
        managerId: values.managerId,
        priority: values.priority || 'medium',
        lifecycle: values.lifecycle || 'active',
        startDate: values.startDate,
        dueDate: values.dueDate,
        descriptionAr: values.descriptionAr,
        health: res?.project?.health || 'on_track',
        progress: res?.project?.progress !== undefined ? res.project.progress : 0,
        memberIds: (res?.project?.memberIds && res.project.memberIds.length) ? res.project.memberIds : values.memberIds
      };
      if (!state.data.projects) state.data.projects = [];
      if (isEdit) {
        const idx = state.data.projects.findIndex(p => p.id === (res?.project?.id || form.dataset.projectId));
        if (idx !== -1) {
          state.data.projects[idx] = { ...state.data.projects[idx], ...savedProject };
        }
      } else {
        const existingIdx = state.data.projects.findIndex(p => p.id === savedProject.id);
        if (existingIdx !== -1) {
          state.data.projects[existingIdx] = { ...state.data.projects[existingIdx], ...savedProject };
        } else {
          state.data.projects.unshift(savedProject);
        }
      }
      closeModal();
      renderView();
      showToast(choose('تم حفظ المشروع.', 'Project saved.'));
      return;
    }
    if (form.id === 'task-form') {
      const taskId = form.dataset.taskId;
      const reminderAt = values.remindAt; delete values.remindAt;
      values.templateId = values.templateId || null;
      values.typeAr = values.typeAr || (values.templateId ? 'مخطط' : null);
      values.typeEn = values.typeEn || (values.templateId ? 'Drawing' : null);
      if (!values.startDate) values.startDate = null;
      if (!values.dueDate) values.dueDate = null;
      if (!values.assigneeId) values.assigneeId = null;
      if (!values.reviewerId) values.reviewerId = null;

      // Collect multiple additional assignees (supports JSON from combobox or fallback to select options)
      let additionalAssignees = [];
      try {
        additionalAssignees = JSON.parse(values.additionalAssignees || '[]');
      } catch (e) {
        additionalAssignees = [...form.querySelectorAll('select[name="additionalAssignees"] option:checked')].map(opt => opt.value);
      }
      
      // Collect external assignees (supports JSON from combobox or comma string)
      let externalAssignees = [];
      try {
        externalAssignees = JSON.parse(values.externalAssignees || '[]');
      } catch (e) {
        const rawExternal = String(values.externalAssignees || '').trim();
        externalAssignees = rawExternal ? rawExternal.split(/[,،]+/).map(s => s.trim()).filter(Boolean) : [];
      }

      // Collect multiple reminders (kept transactional via /api/reminders, never storing rem_temp_* in customFields)
      let reminders = [];
      try {
        reminders = JSON.parse(values.remindersJson || '[]');
      } catch (e) {
        reminders = [];
      }
      let deletedReminderIds = [];
      try {
        deletedReminderIds = JSON.parse(values.deletedReminderIdsJson || '[]');
      } catch (e) {
        deletedReminderIds = [];
      }

      delete values.additionalAssignees;
      delete values.externalAssignees;
      delete values.remindersJson;
      delete values.deletedReminderIdsJson;
      delete values.dependencies;
      delete values.weight;
      delete values.progress;

      values.customFields = {
        additional_assignees: additionalAssignees,
        external_assignees: externalAssignees
      };

      if (!values.projectId) {
        const activeProject = (state.data?.projects || []).find(p => !p.deletedAt && !p.deleted_at);
        values.projectId = state.activeProjectId || activeProject?.id;
      }

      const isEdit = !!taskId;
      if (isEdit) {
        const existing = (state.data?.tasks || []).find(t => t.id === taskId);
        // Prefer the timestamp snapshot captured when the modal opened so background deltas can't bypass 409 OCC
        const expectedAt = form.dataset.expectedUpdatedAt || existing?.updatedAt;
        if (expectedAt) {
          values.expectedUpdatedAt = expectedAt;
        }
      }

      let result;
      try {
        result = await api(isEdit ? `/api/tasks/${encodeURIComponent(taskId)}` : '/api/tasks', { method: isEdit ? 'PATCH' : 'POST', body: JSON.stringify(values) });
      } catch (err) {
        if (err.status === 409 || err.code === 'CONCURRENT_MODIFICATION_CONFLICT' || (err.message && err.message.includes('تعارض'))) {
          await refreshView(true);
          if (isEdit && !form.querySelector('.realtime-stale-banner')) {
            const banner = document.createElement('div');
            banner.className = 'realtime-stale-banner';
            banner.style.cssText = 'grid-column:1/-1;padding:10px 12px;margin-bottom:10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);color:var(--ink);font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';
            banner.innerHTML = `<span>${choose('قام عضو آخر بتحديث هذه المهمة أثناء تعديلك لها.', 'Another team member updated this task while you are editing.')}</span><button type="button" class="btn btn-soft btn-sm" data-action="open-task" data-task-id="${esc(taskId)}">${choose('تحديث النموذج', 'Reload')}</button>`;
            form.prepend(banner);
          }
          showToast(err.message || choose('تم تعديل هذه المهمة من قبل مستخدم آخر، يرجى إعادة المحاولة.', 'Task was modified concurrently. Please review and try again.'), true);
          return;
        }
        throw err;
      }
      if (result.task) {
        if (!state.data.tasks) state.data.tasks = [];
        if (isEdit) {
          const idx = state.data.tasks.findIndex(t => t.id === result.task.id);
          if (idx !== -1) state.data.tasks[idx] = { ...state.data.tasks[idx], ...result.task };
        } else {
          const existingIdx = state.data.tasks.findIndex(t => t.id === result.task.id);
          if (existingIdx !== -1) {
            state.data.tasks[existingIdx] = { ...state.data.tasks[existingIdx], ...result.task };
          } else {
            state.data.tasks.unshift(result.task);
          }

          // Auto-adjust filters so the newly created task is immediately visible to the user
          if (state.view === 'tasks') {
            if (state.taskProjectFilter !== 'all' && state.taskProjectFilter !== result.task.projectId) {
              state.taskProjectFilter = result.task.projectId;
            }
            if (state.taskFilter === 'mine' && result.task.assigneeId !== state.data.user?.id) {
              state.taskFilter = 'all';
            }
          }
        }

        // Synchronize queued reminder deletions and newly added reminders transactionally on save
        let reminderSyncFailures = 0;
        if (Array.isArray(deletedReminderIds) && deletedReminderIds.length > 0) {
          for (const remId of deletedReminderIds) {
            if (!remId || String(remId).startsWith('rem_temp_')) continue;
            try {
              await api(`/api/reminders/${encodeURIComponent(remId)}`, { method: 'DELETE' });
              if (Array.isArray(state.data.reminders)) {
                state.data.reminders = state.data.reminders.filter(r => r.id !== remId);
              }
            } catch (err) {
              reminderSyncFailures++;
              console.warn('[Reminder delete sync]', err);
            }
          }
        }
        if (Array.isArray(reminders) && reminders.length > 0) {
          if (!Array.isArray(state.data.reminders)) state.data.reminders = [];
          for (const rem of reminders) {
            if (!rem.id || String(rem.id).startsWith('rem_temp_')) {
              const remindTime = rem.remindAt ? new Date(rem.remindAt) : null;
              if (!remindTime || isNaN(remindTime.getTime())) continue;
              try {
                const remRes = await api('/api/reminders', {
                  method: 'POST',
                  body: JSON.stringify({
                    taskId: result.task.id,
                    remindAt: remindTime.toISOString(),
                    noteAr: rem.noteAr || values.titleAr || 'تذكير لمتابعة المهمة'
                  })
                });
                const savedRem = remRes?.reminder || remRes?.data || (remRes?.id ? remRes : null);
                if (savedRem && savedRem.id && !state.data.reminders.some(r => r.id === savedRem.id)) {
                  state.data.reminders.push(savedRem);
                }
              } catch (err) {
                reminderSyncFailures++;
                console.warn('[Reminder create sync]', err);
              }
            }
          }
        }
        if (reminderSyncFailures > 0) {
          showToast(choose('تم حفظ المهمة، لكن تعذر مزامنة بعض التذكيرات.', 'Task saved, but some reminders failed to sync.'), true);
        }
      }
      state._activeDeepLinkTaskId = null;
      delete form.dataset.dirty;
      closeModal();
      if (result.task) {
        if (result.task.projectId && typeof window !== 'undefined' && typeof window.recalculateProjectProgressInMemory === 'function') {
          window.recalculateProjectProgressInMemory(result.task.projectId);
        }
        if (result.offline) {
          if (typeof window.recordRecentLocalMutation === 'function') {
            window.recordRecentLocalMutation(result.task.id);
          }
          if (typeof window.notifyStateMutation === 'function') {
            window.notifyStateMutation({
              table: 'tasks',
              action: isEdit ? 'UPDATE' : 'INSERT',
              record: result.task
            });
          }
        }
      }
      renderView();
      showToast(choose('تم حفظ المهمة بنجاح.', 'Task saved successfully.'));
      return;
    }
    if (form.id === 'task-comment-form') {
      const taskId = form.dataset.taskId;
      if (!taskId) return;
      const res = await api(`/api/tasks/${encodeURIComponent(taskId)}/comments`, { method: 'POST', body: JSON.stringify(values) });
      form.reset();
      if (res.comment) {
        if (!state.data.comments) state.data.comments = [];
        if (!state.data.comments.some(c => c.id === res.comment.id)) {
          state.data.comments.push(res.comment);
        }
      }
      const task = (state.data.tasks || []).find(t => t.id === taskId) || { id: taskId };
      const listEl = document.getElementById('task-comments-list');
      if (listEl) {
        listEl.innerHTML = renderTaskComments(task);
        listEl.scrollTop = listEl.scrollHeight;
      }
      updateTaskSideCounts(taskId);
      return;
    }
    
    if (form.id === 'force-password-form') {
      if (!isAdmin() && !can('manage_users')) {
        throw new Error(choose('غير مصرح لك بتعيين كلمة مرور للمستخدمين.', 'Permission denied to set user password.'));
      }
      const userId = form.dataset.userId;
      const isPending = form.dataset.isPending === 'true';
      await api(`/api/users/${userId}/force-password`, { method: 'POST', body: JSON.stringify(values) });
      const localUser = state.data.users.find(u => u.id === userId);
      if (localUser) localUser.status = 'active';
      closeModal(); 
      renderView();
      showToast(isPending ? choose('تم تفعيل الحساب بنجاح.', 'Account activated successfully.') : choose('تم تغيير كلمة المرور وطرد المستخدم بنجاح.', 'Password changed and user kicked successfully.'));
      if (submitButton) submitButton.disabled = false;
      return;
    }
    if (form.id === 'user-form') {
      const userId = form.dataset.userId;
      const isEdit = !!userId;
      if (!isEdit && !isAdmin() && !can('manage_users')) {
        throw new Error(choose('غير مصرح لك بإضافة مستخدمين جدد.', 'Permission denied to create new users.'));
      }
      if (isEdit && !isAdmin() && !can('manage_users') && !can('manage_existing_account_permissions')) {
        throw new Error(choose('غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.', 'Permission denied to edit user accounts or permissions.'));
      }
      const res = await api(isEdit ? `/api/users/${userId}` : '/api/users', { method: isEdit ? 'PATCH' : 'POST', body: JSON.stringify(values) });
      if (res.user) {
        if (!state.data.users) state.data.users = [];
        if (isEdit) {
          const idx = state.data.users.findIndex(u => u.id === res.user.id);
          if (idx !== -1) state.data.users[idx] = { ...state.data.users[idx], ...res.user };
        } else {
          state.data.users.unshift(res.user);
        }
      }
      closeModal();
      renderView();
      showToast(choose('تم حفظ حساب العضو.', 'Member account saved.'));
      return;
    }
    if (form.id === 'role-form') {
      if (!isAdmin() && !can('manage_roles')) {
        throw new Error(choose('غير مصرح لك بإدارة وتعديل الأدوار.', 'Permission denied to manage roles.'));
      }
      const roleId = form.dataset.roleId;
      const checkedPerms = [...form.querySelectorAll('input[name="permissions"]:checked')].map((el) => el.value);
      const isEdit = !!roleId;
      const knownCatalogIds = new Set([...form.querySelectorAll('input[name="permissions"]')].map((el) => el.value));
      const existingRole = isEdit ? (state.data?.roles || []).find(r => r.id === roleId) : null;
      const preservedUnknown = (existingRole?.permissions || []).filter(p => p !== '*' && !knownCatalogIds.has(p));
      const permissions = Array.from(new Set([...checkedPerms, ...preservedUnknown]));
      const res = await api(isEdit ? `/api/roles/${roleId}` : '/api/roles', { method: isEdit ? 'PATCH' : 'POST', body: JSON.stringify({ ...values, permissions }) });
      if (res.role) {
        if (!state.data.roles) state.data.roles = [];
        if (isEdit) {
          const idx = state.data.roles.findIndex(r => r.id === res.role.id);
          if (idx !== -1) state.data.roles[idx] = { ...state.data.roles[idx], ...res.role };
        } else {
          state.data.roles.push(res.role);
        }
      }
      closeModal();
      renderView();
      showToast(choose('تم حفظ الدور بنجاح.', 'Role saved.'));
      return;
    }
    if (form.id === 'template-form') {
      const templateId = form.dataset.templateId;
      const isEdit = !!templateId;

      if (!isEdit) {
        values.code = getNextAvailableTemplateCode(state.data?.templates || []);
      } else {
        const cleanCode = (values.code || '').trim();
        if (!cleanCode) {
          throw new Error(choose('الرمز / الكود مطلوب', 'Template code is required'));
        }
        if (isTemplateCodeReserved(cleanCode, templateId, state.data?.templates || [])) {
          const codeInput = form.querySelector('input[name="code"]');
          if (codeInput) {
            codeInput.focus();
            codeInput.classList.add('input-error');
          }
          throw new Error(choose('الرمز / الكود محجوز من قبل', 'This code is already reserved by another template'));
        }
        values.code = cleanCode;
      }

      const res = await api(isEdit ? `/api/templates/${templateId}` : '/api/templates', { method: isEdit ? 'PATCH' : 'POST', body: JSON.stringify(values) });
      const existingTpl = isEdit
        ? (state.data.templates || []).find(t => t.id === (res.template?.id || templateId))
        : null;
      const savedTemplate = res.template || {
        id: templateId || `tpl_${Date.now()}`,
        nameAr: values.nameAr,
        nameEn: values.nameEn || existingTpl?.nameEn || values.nameAr,
        code: values.code,
        categoryId: values.categoryId,
        typeAr: values.typeAr,
        typeEn: values.typeEn || existingTpl?.typeEn || values.typeAr,
        defaultWeight: Number(values.defaultWeight) || 1,
        defaultDuration: Number(values.defaultDuration) || 5
      };

      if (!state.data.templates) state.data.templates = [];
      if (isEdit) {
        const idx = state.data.templates.findIndex(t => t.id === (res.template?.id || templateId));
        if (idx !== -1) state.data.templates[idx] = { ...state.data.templates[idx], ...savedTemplate };
      } else {
        state.data.templates.push(savedTemplate);
      }
      closeModal();
      renderView();
      showToast(choose('تم حفظ القالب بنجاح.', 'Template saved.'));
      return;
    }
    if (form.dataset.action === 'update-profile') {
      if (values.calendarSystem) {
        state.calendarSystem = values.calendarSystem;
        try { localStorage.setItem('darc_calendar_system', values.calendarSystem); } catch (e) {}
      }
      const res = await api('/api/users/me', { method: 'PATCH', body: JSON.stringify(values) });
      if (res.user) {
        state.data.user = { ...state.data.user, ...res.user };
        const idx = (state.data.users || []).findIndex(u => u.id === state.data.user.id);
        if (idx !== -1) state.data.users[idx] = { ...state.data.users[idx], ...res.user };
      }
      renderView();
      showToast(choose('تم حفظ وتحديث الملف الشخصي بنجاح.', 'Profile updated successfully.'));
      if (submitButton) submitButton.disabled = false;
      return;
    }
    if (form.dataset.action === 'update-company') {
      if (!isAdmin() && !can('manage_settings')) {
        throw new Error(choose('غير مصرح لك بتحديث إعدادات الشركة.', 'Permission denied to update company settings.'));
      }
      const res = await api('/api/company', { method: 'PATCH', body: JSON.stringify(values) });
      if (res.company) state.data.company = { ...state.data.company, ...res.company };
      renderView();
      showToast(choose('تم تحديث بيانات الشركة.', 'Company data updated.'));
      if (submitButton) submitButton.disabled = false;
      return;
    }
    if (form.dataset.action === 'update-whatsapp') {
      if (!isAdmin() && !can('manage_settings')) {
        throw new Error(choose('غير مصرح لك بتحديث إعدادات التنبيهات.', 'Permission denied to update alert settings.'));
      }
      const isEnabled = form.querySelector('input[name="enabled"]')?.checked || false;
      const config = {
        enabled: isEnabled,
        provider: values.provider || 'evolution',
        instanceName: values.instanceName || 'darc-workspace',
        serverUrl: values.serverUrl || '',
        apiKey: values.apiKey || '',
        recipient: values.recipient || '',
        notifyOnBlocked: form.querySelector('input[name="notifyOnBlocked"]')?.checked || false,
        notifyOnApproval: form.querySelector('input[name="notifyOnApproval"]')?.checked || false,
        notifyOnDrawing: form.querySelector('input[name="notifyOnDrawing"]')?.checked || false,
        notifyOnCollectiveMention: form.querySelector('input[name="notifyOnCollectiveMention"]')?.checked !== false,
        sendGroupBroadcast: form.querySelector('input[name="sendGroupBroadcast"]')?.checked || false
      };
      const res = await api('/api/whatsapp/config', { method: 'POST', body: JSON.stringify({ config }) });
      if (res.config) {
        if (!state.data.company) state.data.company = {};
        if (!state.data.company.customFields) state.data.company.customFields = {};
        state.data.company.customFields.whatsapp = res.config;
        if (state.data.company.custom_fields) {
          state.data.company.custom_fields.whatsapp = res.config;
        }
      }
      showToast(choose('تم حفظ إعدادات تنبيهات واتساب بنجاح', 'WhatsApp alert settings saved successfully'));
      renderView();
      if (submitButton) submitButton.disabled = false;
      return;
    }
    if (form.dataset.action === 'change-password') {
      if (values.newPassword.length < 10) throw new Error(choose('كلمة المرور يجب أن تكون 10 أحرف على الأقل.', 'Password must be at least 10 characters.'));
      await api('/api/auth/change-password', { method: 'POST', body: JSON.stringify(values) });
      form.reset(); showToast(choose('تم تغيير كلمة المرور بنجاح. تم تسجيل الخروج من باقي الأجهزة.', 'Password changed successfully. Signed out of other devices.'));
      if (submitButton) submitButton.disabled = false;
      return;
    }
  } catch (error) {
    if (form.id === 'activation-form') renderActivation(values.token, error.message);
    else showToast(error.message, true);
  } finally {
    delete form.dataset.submitting;
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.classList.remove('is-loading');
    }
  }
}



const TASK_HELPER_INPUT_IDS = new Set([
  'task-library-search',
  'primary-assignee-search',
  'assignee-combobox-search',
  'new-reminder-datetime',
  'new-reminder-note'
]);

function markTaskFormDirty(form = document.getElementById('task-form')) {
  if (form && form.dataset.readonly !== 'true') {
    form.dataset.dirty = 'true';
  }
}

function confirmCloseDirtyTaskModal() {
  if (typeof document === 'undefined') return true;
  const form = document.getElementById('task-form');
  if (!form || form.dataset.readonly === 'true' || form.dataset.dirty !== 'true') return true;
  const ok = window.confirm(choose(
    'لديك تغييرات غير محفوظة في هذه المهمة. هل تريد إغلاق النافذة وتجاهل التعديلات؟',
    'You have unsaved task changes. Discard changes and close?'
  ));
  if (ok) {
    delete form.dataset.dirty;
  }
  return ok;
}

function updateTaskSideCounts(taskId) {
  if (typeof document === 'undefined' || !taskId) return;
  const docsCount = (state.data?.documents || []).filter(d => (d.taskId === taskId || d.task_id === taskId) && !d.deletedAt && !d.deleted_at).length;
  const commentsCount = (state.data?.comments || []).filter(c => (c.taskId === taskId || c.task_id === taskId) && !c.deletedAt && !c.deleted_at).length;
  const filesTabCount = document.getElementById('task-tab-files-count');
  const commentsTabCount = document.getElementById('task-tab-comments-count');
  const filesSideCount = document.querySelector('.task-documents-section .task-side-count');
  const commentsSideCount = document.querySelector('.task-comments-section .task-side-count');
  if (filesTabCount) filesTabCount.textContent = `(${docsCount})`;
  if (filesSideCount) filesSideCount.textContent = `(${docsCount})`;
  if (commentsTabCount) commentsTabCount.textContent = `(${commentsCount})`;
  if (commentsSideCount) commentsSideCount.textContent = `(${commentsCount})`;
}

function syncTaskProgressUI(form, statusValue) {
  const badge = document.querySelector('#task-auto-progress-badge');
  const fill = document.getElementById('task-header-progress-fill');
  const pMap = { not_started: 0, in_progress: 50, review: 80, approval: 80, done: 100 };
  let pct = pMap[statusValue];
  if (pct === undefined) {
    const taskId = form?.dataset?.taskId;
    const currentTask = taskId ? (state.data?.tasks || []).find(t => t.id === taskId) : null;
    pct = Number(badge?.dataset?.initialProgress ?? form?.dataset?.initialProgress ?? currentTask?.progress ?? 0);
  }
  pct = Math.max(0, Math.min(100, Number(pct) || 0));
  if (badge) badge.textContent = `(${pct}%)`;
  if (fill) fill.style.width = `${pct}%`;
}

function syncTaskStatusUI(form, statusKey) {
  const selectEl = form?.querySelector('#task-status-select');
  if (selectEl && statusKey !== undefined) {
    selectEl.value = statusKey;
  }
  document.querySelectorAll('.task-seg-pill[data-action="task-set-status"]').forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.status === statusKey);
  });
  syncTaskProgressUI(form, statusKey);
}

function syncTaskPriorityUI(form, priorityKey) {
  const selectEl = form?.querySelector('#task-priority-select');
  if (selectEl && priorityKey !== undefined) {
    selectEl.value = priorityKey;
  }
  document.querySelectorAll('.task-seg-pill[data-action="task-set-priority"]').forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.priority === priorityKey);
  });
}

function readTaskCollaborators() {
  const addInput = document.getElementById('task-additional-assignees-input');
  const extInput = document.getElementById('task-external-assignees-input');
  let selectedUserIds = [];
  let selectedExternals = [];
  try {
    selectedUserIds = JSON.parse(addInput?.value || '[]');
  } catch (_) {}
  try {
    selectedExternals = JSON.parse(extInput?.value || '[]');
  } catch (_) {}
  return {
    selectedUserIds: Array.isArray(selectedUserIds) ? selectedUserIds : [],
    selectedExternals: Array.isArray(selectedExternals) ? selectedExternals : []
  };
}

function renderTaskCollaboratorDropdown(searchTerm = '') {
  const form = document.getElementById('task-form');
  const dropdown = document.getElementById('assignee-combobox-dropdown');
  if (!dropdown || form?.dataset?.readonly === 'true') return;
  const { selectedUserIds } = readTaskCollaborators();
  const primaryId = document.getElementById('task-primary-assignee')?.value || '';
  const users = state.data?.users || [];
  dropdown.innerHTML = renderCollaboratorDropdownHtml(users, selectedUserIds, primaryId, searchTerm);
  dropdown.style.display = 'block';
}

function writeTaskCollaborators(selectedUserIds, selectedExternals, shouldMarkDirty = true) {
  const form = document.getElementById('task-form');
  const canEdit = form?.dataset?.readonly !== 'true';
  const addInput = document.getElementById('task-additional-assignees-input');
  const extInput = document.getElementById('task-external-assignees-input');
  const chipsContainer = document.getElementById('assignees-chips-container');
  const dropdown = document.getElementById('assignee-combobox-dropdown');
  const searchInput = document.getElementById('assignee-combobox-search');

  if (addInput) addInput.value = JSON.stringify(selectedUserIds);
  if (extInput) extInput.value = JSON.stringify(selectedExternals);
  if (chipsContainer) {
    if (selectedUserIds.length === 0 && selectedExternals.length === 0) {
      chipsContainer.style.display = 'none';
      chipsContainer.innerHTML = '';
    } else {
      chipsContainer.style.display = 'flex';
      chipsContainer.innerHTML = buildAssigneeChipsHtml(selectedUserIds, selectedExternals, canEdit);
    }
  }
  if (dropdown && dropdown.style.display === 'block') {
    renderTaskCollaboratorDropdown(searchInput?.value || '');
  }
  if (shouldMarkDirty) markTaskFormDirty(form);
}

function renderPrimaryAssigneeDropdown(searchTerm = '') {
  const form = document.getElementById('task-form');
  const dropdown = document.getElementById('primary-assignee-dropdown');
  const selectEl = document.getElementById('task-primary-assignee');
  if (!dropdown || form?.dataset?.readonly === 'true' || selectEl?.disabled) return;
  const users = (state.data?.users || []).filter(u => u.status !== 'inactive' || (selectEl?.value && u.id === selectEl.value));
  dropdown.innerHTML = renderPrimaryAssigneeDropdownHtml(users, selectEl?.value || '', searchTerm);
  dropdown.style.display = 'block';
}

function syncTaskAssigneeUI(form, userId) {
  const selectEl = form?.querySelector('#task-primary-assignee') || document.getElementById('task-primary-assignee');
  if (selectEl && userId !== undefined) {
    selectEl.value = userId || '';
  }
  const avatarWrap = document.getElementById('primary-assignee-avatar');
  const searchInput = document.getElementById('primary-assignee-search');
  const primaryDropdown = document.getElementById('primary-assignee-dropdown');
  const user = userId ? (state.data?.users || []).find(u => u.id === userId) : null;
  if (avatarWrap) {
    avatarWrap.innerHTML = user
      ? avatar(user, 'mini-avatar')
      : `<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${icon('user', 13)}</span>`;
  }
  if (searchInput) {
    searchInput.value = user ? choose(user.name, user.nameEn || user.name) : '';
  }
  if (primaryDropdown) {
    primaryDropdown.style.display = 'none';
  }
  if (userId) {
    const { selectedUserIds, selectedExternals } = readTaskCollaborators();
    if (selectedUserIds.includes(userId)) {
      writeTaskCollaborators(selectedUserIds.filter(id => id !== userId), selectedExternals, false);
    } else {
      const dropdown = document.getElementById('assignee-combobox-dropdown');
      const collabSearch = document.getElementById('assignee-combobox-search');
      if (dropdown && dropdown.style.display === 'block') {
        renderTaskCollaboratorDropdown(collabSearch?.value || '');
      }
    }
  }
}

function computeLocalDateOffsetIso(offsetKey) {
  const daysMap = { today: 0, tomorrow: 1, '+3d': 3, '+7d': 7 };
  const days = Object.prototype.hasOwnProperty.call(daysMap, offsetKey)
    ? daysMap[offsetKey]
    : (Number.isFinite(Number(offsetKey)) ? Number(offsetKey) : null);
  if (days === null) return '';
  const d = new Date();
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function syncTaskQuickDatesActive(currentDateValue) {
  document.querySelectorAll('#task-quick-dates .task-quick-chip').forEach((chip) => {
    const chipIso = computeLocalDateOffsetIso(chip.dataset.dateOffset);
    chip.classList.toggle('is-active', Boolean(currentDateValue) && chipIso === currentDateValue);
  });
}

function applyTaskTemplateSelection(form, templateId) {
  const templates = state.data?.templates || [];
  const selectEl = form?.querySelector('#task-template-select');
  const triggerEl = document.getElementById('task-library-trigger');
  const triggerTextEl = triggerEl?.querySelector('.task-library-trigger-text');
  const dropdownEl = document.getElementById('task-library-dropdown');
  const optionsEl = document.getElementById('task-library-options');
  const searchEl = document.getElementById('task-library-search');

  const template = templates.find(t => t.id === templateId) || null;
  if (selectEl) selectEl.value = template ? template.id : '';
  if (triggerTextEl) {
    triggerTextEl.textContent = template
      ? `${template.code || 'STD'} — ${choose(template.nameAr, template.nameEn || template.nameAr)}`
      : choose('مهمة مخصصة (بدون قالب)', 'Custom Task (No Template)');
  }
  if (optionsEl) {
    optionsEl.innerHTML = renderLibraryDropdownHtml(templates, template?.id || '', searchEl?.value || '');
  }
  if (dropdownEl) dropdownEl.style.display = 'none';
  if (triggerEl) triggerEl.setAttribute('aria-expanded', 'false');

  const titleArInput = form?.querySelector('input[name="titleAr"]');
  const titleEnInput = form?.querySelector('input[name="titleEn"]');
  const typeArInput = form?.querySelector('#task-type-ar');
  const typeEnInput = form?.querySelector('#task-type-en');
  const descInput = form?.querySelector('textarea[name="descriptionAr"]');
  const headerTitle = document.getElementById('task-header-title');

  if (template) {
    if (titleArInput && (!titleArInput.value || form.dataset.templateSelected === 'true')) {
      titleArInput.value = template.nameAr;
    }
    if (titleEnInput && (!titleEnInput.value || form.dataset.templateSelected === 'true')) {
      titleEnInput.value = template.nameEn || '';
    }
    if (typeArInput) typeArInput.value = template.typeAr || 'مخطط';
    if (typeEnInput) typeEnInput.value = template.typeEn || 'Drawing';
    if (descInput && (!descInput.value || form.dataset.templateSelected === 'true')) {
      descInput.value = template.descriptionAr || '';
    }
    if (form) form.dataset.templateSelected = 'true';
    if (headerTitle) {
      headerTitle.textContent = choose(titleArInput?.value || template.nameAr, titleEnInput?.value || template.nameEn || template.nameAr);
    }
  } else {
    if (typeArInput) typeArInput.value = '';
    if (typeEnInput) typeEnInput.value = '';
    if (form) delete form.dataset.templateSelected;
  }
}

function addExternalCollaboratorFromSearch() {
  const searchInput = document.getElementById('assignee-combobox-search');
  const addExternalBtn = document.getElementById('btn-add-external-quick');
  const dropdown = document.getElementById('assignee-combobox-dropdown');
  const val = searchInput?.value?.trim() || '';
  if (!val) return false;
  const { selectedUserIds, selectedExternals } = readTaskCollaborators();
  if (!selectedExternals.includes(val)) {
    writeTaskCollaborators(selectedUserIds, [...selectedExternals, val], true);
  }
  if (searchInput) searchInput.value = '';
  if (addExternalBtn) addExternalBtn.style.display = 'none';
  if (dropdown) dropdown.style.display = 'none';
  return true;
}

function refreshOpenNotificationsModal() {
  if (typeof document !== 'undefined' && document.querySelector('.modal[data-modal="notifications"], .modal-notifications')) {
    showNotifications();
  }
}

async function syncNotificationsFromServer() {
  const lockKey = 'notif_sync_list';
  if (_inFlightTaskActions.has(lockKey)) return;
  _inFlightTaskActions.add(lockKey);
  try {
    const res = await api('/api/notifications', { silent: true });
    if (Array.isArray(res?.notifications) && state.data) {
      const prev = state.data.notifications || [];
      const next = res.notifications;
      const changed = prev.length !== next.length || next.some((n, idx) => {
        const p = prev[idx];
        return !p || p.id !== n.id || isNotificationRead(p) !== isNotificationRead(n);
      });
      if (changed) {
        state.data.notifications = next;
        updateNotificationDotInDom();
        refreshOpenNotificationsModal();
        saveOfflineBootstrap(state.data);
      }
    }
  } catch (_) {
    // Non-fatal silent background refresh
  } finally {
    _inFlightTaskActions.delete(lockKey);
  }
}

export async function handleClick(event) {
  const dropdown = document.getElementById('mention-dropdown');
  const projectMenu = document.getElementById('project-menu');
  if (dropdown && !event.target.closest('#mention-dropdown') && !event.target.closest('[name="content"]')) {
    dropdown.style.display = 'none';
  }
  if (event.target.closest('#btn-add-reminder, .btn-delete-reminder')) {
    markTaskFormDirty();
  }
  if (projectMenu && !event.target.closest('#project-menu') && !event.target.closest('[data-action="toggle-project-menu"]')) {
    projectMenu.style.display = 'none';
  }
  const libraryDropdown = document.getElementById('task-library-dropdown');
  const libraryTrigger = document.getElementById('task-library-trigger');
  if (libraryDropdown && libraryDropdown.style.display !== 'none' && !event.target.closest('#task-library-dropdown') && !event.target.closest('#task-library-trigger')) {
    libraryDropdown.style.display = 'none';
    if (libraryTrigger) libraryTrigger.setAttribute('aria-expanded', 'false');
  }
  const collabDropdown = document.getElementById('assignee-combobox-dropdown');
  if (collabDropdown && collabDropdown.style.display !== 'none' && !event.target.closest('#assignee-combobox-dropdown') && !event.target.closest('#assignee-combobox-search') && !event.target.closest('#btn-add-external-quick')) {
    collabDropdown.style.display = 'none';
  }
  const primaryDropdown = document.getElementById('primary-assignee-dropdown');
  if (primaryDropdown && primaryDropdown.style.display !== 'none' && !event.target.closest('#primary-assignee-dropdown') && !event.target.closest('#primary-assignee-combobox')) {
    primaryDropdown.style.display = 'none';
  }
  if (event.target.classList.contains('modal-backdrop')) {
    if (!confirmCloseDirtyTaskModal()) return;
    state._activeDeepLinkTaskId = null;
    closeModal();
    return;
  }

  // Trigger file picker when task-dropzone is clicked
  const dropzoneEl = event.target.closest('#task-dropzone');
  if (dropzoneEl && event.target.id !== 'task-upload-input') {
    const progress = document.getElementById('upload-progress-container');
    if (!progress || progress.style.display === 'none') {
      const uploadInput = document.getElementById('task-upload-input');
      if (uploadInput) uploadInput.click();
    }
    return;
  }

  const target = event.target.closest('[data-action], [data-view]');
  if (!target) return;
  const action = target.dataset.action;

  if (action && action.startsWith('sup-')) {
    getSuppliers()
      .then((m) => m.handleSuppliersAction?.(action, target, event))
      .catch((err) => showToast(err?.message || choose('تعذر تنفيذ العملية.', 'Operation failed.'), true));
    return;
  }

  if (action === 'test-whatsapp') {
    const btn = target.closest('[data-action="test-whatsapp"]');
    if (btn) btn.disabled = true;
    showToast(choose('جاري إرسال تنبيه تجريبي للواتساب...', 'Sending test WhatsApp alert...'));
    try {
      const serverUrl = document.querySelector('input[name="serverUrl"]')?.value || '';
      const apiKey = document.querySelector('input[name="apiKey"]')?.value || '';
      const recipient = document.querySelector('input[name="recipient"]')?.value || '';
      const instanceName = document.querySelector('input[name="instanceName"]')?.value || 'darc-workspace';
      const provider = document.querySelector('select[name="provider"]')?.value || 'evolution';

      const res = await api('/api/whatsapp/test', {
        method: 'POST',
        body: JSON.stringify({ config: { serverUrl, apiKey, recipient, instanceName, provider } })
      });
      showToast(res.message || choose('تم إرسال الرسالة بنجاح!', 'Test message sent successfully!'));
    } catch (err) {
      showToast(err.message || choose('فشل إرسال رسالة الاختبار، تحقق من صحة البيانات.', 'Failed to send test alert.'), true);
    } finally {
      if (btn) btn.disabled = false;
    }
    return;
  }

  if (target.classList.contains('menu-item')) {
    const pMenu = target.closest('.dropdown-menu');
    if (pMenu) pMenu.style.display = 'none';
  }

  if (target.dataset.view) {
    switchView(target.dataset.view, target.dataset.projectId || undefined);
    return;
  }

  if (action === 'retry-view') {
    switchView(target.dataset.view || state.view);
    return;
  }

  if (action === 'trigger-avatar-upload') {
    const input = document.getElementById('user-avatar-file-input');
    if (input) input.click();
    return;
  }

  if (action === 'trigger-company-logo-upload') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بتغيير شعار الشركة.', 'Permission denied to change company logo.'), true);
      return;
    }
    const input = document.getElementById('company-logo-file-input');
    if (input) input.click();
    return;
  }

  if (action === 'toggle-theme') {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    savePreferencesCookies({ theme: state.theme });
    document.documentElement.dataset.theme = state.theme;
    document.querySelectorAll('[data-action="toggle-theme"]').forEach(btn => {
      btn.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 18);
    });
    return;
  }
  if (action === 'toggle-lang') {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    savePreferencesCookies({ lang: state.lang });
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.body.classList.toggle('is-ltr', state.lang === 'en');
    if (state.data?.user || hasSessionIndicator()) { 
      renderApp(); 
    } else {
      const authRoute = resolveAuthHashRoute(window.location.hash);
      if (authRoute?.mode === 'activate') renderActivation(authRoute.token || getPendingActivationToken());
      else if (authRoute?.mode === 'reset') renderResetPassword(authRoute.token || getPendingResetToken());
      else {
        const currentEmail = document.getElementById('login-email')?.value || '';
        const currentPass = document.getElementById('login-password')?.value || '';
        const isForgot = !!document.getElementById('forgot-form');
        renderLogin('', isForgot ? 'forgot' : 'login');
        if (currentEmail) {
          const newEmail = document.getElementById('login-email');
          if (newEmail) newEmail.value = currentEmail;
        }
        if (currentPass) {
          const newPass = document.getElementById('login-password');
          if (newPass) newPass.value = currentPass;
        }
      }
    }
    return;
  }
  if (action === 'quick-fill-login') {
    const btn = target.closest('[data-action="quick-fill-login"]');
    const emailInput = document.getElementById('login-email');
    const passInput = document.getElementById('login-password');
    const emailVal = btn?.dataset?.email || 'demo@darc-design.bond';
    const passVal = btn?.dataset?.pass || 'demo123456';
    if (emailInput) {
      emailInput.value = emailVal;
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      emailInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (passInput) {
      passInput.value = passVal;
      passInput.dispatchEvent(new Event('input', { bubbles: true }));
      passInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (btn?.dataset?.autosubmit === 'true') {
      const loginForm = document.getElementById('login-form');
      if (loginForm) {
        if (typeof loginForm.requestSubmit === 'function') {
          loginForm.requestSubmit();
        } else {
          loginForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        }
      }
    }
    return;
  }
  if (action === 'goto-forgot') { 
    event.preventDefault(); 
    if (typeof history !== 'undefined' && history.replaceState) {
      history.replaceState(null, '', '#forgot');
    }
    renderLogin('', 'forgot'); 
    return; 
  }
  if (action === 'goto-login') { 
    event.preventDefault(); 
    if (typeof history !== 'undefined' && history.replaceState) {
      history.replaceState(null, '', '#login');
    }
    renderLogin(); 
    return; 
  }
  if (action === 'toggle-password-visibility') {
    event.preventDefault();
    const btn = target.closest('[data-action="toggle-password-visibility"]');
    const targetId = btn?.dataset.target;
    if (targetId) {
      const input = document.getElementById(targetId);
      if (input) {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        btn.innerHTML = isPassword
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
      }
    }
    return;
  }
  if (action === 'reset-demo-sandbox') {
    try {
      showToast(choose('جاري إعادة ضبط بيانات العرض التجريبي...', 'Resetting demo sandbox...'), false);
      const res = await api('/api/demo/reset', { method: 'POST' });
      if (res && res.data) {
        state.data = res.data;
        saveOfflineBootstrap(res.data);
        renderApp();
        showToast(choose('تمت إعادة ضبط البيانات بنجاح', 'Demo data reset successfully'), false);
      }
    } catch (e) {
      showToast(e.message, true);
    }
    return;
  }
  if (action === 'toggle-sidebar') {
    state.sidebarOpen = !state.sidebarOpen;
    document.querySelector('.sidebar')?.classList.toggle('open', state.sidebarOpen);
    document.querySelector('.sidebar-backdrop')?.classList.toggle('visible', state.sidebarOpen);
    return;
  }
  if (action === 'logout') {
    if (typeof window !== 'undefined') window._darcLogoutInProgress = true;
    try {
      if (typeof window !== 'undefined' && typeof window.disconnectSupabaseRealtime === 'function') {
        window.disconnectSupabaseRealtime('logout');
      }
      let logoutSynced = false;
      try {
        await api('/api/auth/logout', { method: 'POST' });
        logoutSynced = true;
      } catch (_) {}
      if (logoutSynced) clearPendingLogout();
      else {
        markPendingLogout('logout');
        showToast(choose('أنت دون اتصال: سيتم إنهاء الجلسة على الخادم تلقائياً عند عودة الإنترنت.', 'Offline: server session revocation queued and will run on reconnect.'), false);
      }
      await clearAllClientSessionData({ broadcast: true, reason: 'logout' });
      resetPrefetchSchedule();
      resetSessionWorkspaceFilters();
      clearPendingAuthTokens();
      if (typeof history !== 'undefined' && history.replaceState) {
        history.replaceState(null, '', '#login');
      } else if (typeof window !== 'undefined') {
        window._isInternalNav = true;
        window.location.hash = '#login';
      }
      renderLogin();
    } finally {
      if (typeof window !== 'undefined') window._darcLogoutInProgress = false;
    }
    return;
  }
  if (action === 'register-admin-passkey') {
    if (!isAdmin() || isDemoSession()) return;
    const defaultName = (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.userAgent || ''))
      ? 'Apple Passkey'
      : 'Device Passkey';
    try {
      const res = await registerAdminPasskey(defaultName);
      if (res?.passkey) {
        state._adminPasskeys = [...(state._adminPasskeys || []), res.passkey];
        renderView();
        showToast(choose('تم تسجيل Apple Passkey بنجاح.', 'Apple Passkey registered successfully.'));
      }
    } catch (err) {
      showToast(err?.message || choose('فشل تسجيل Apple Passkey.', 'Failed to register Apple Passkey.'), true);
    }
    return;
  }
  if (action === 'delete-admin-passkey') {
    if (!isAdmin() || isDemoSession()) return;
    const credId = target.dataset.credId;
    if (!credId) return;
    try {
      const res = await api(`/api/auth/passkeys/${encodeURIComponent(credId)}`, { method: 'DELETE' });
      state._adminPasskeys = (state._adminPasskeys || []).filter((pk) => pk.id !== credId);
      if (typeof res?.requirePasskey2fa === 'boolean') state._requirePasskey2fa = res.requirePasskey2fa;
      renderView();
      showToast(choose('تم حذف مفتاح المرور.', 'Passkey removed.'));
    } catch (err) {
      showToast(err?.message || choose('تعذر حذف مفتاح المرور.', 'Failed to remove passkey.'), true);
    }
    return;
  }
  if (action === 'toggle-passkey-2fa') {
    if (!isAdmin() || isDemoSession()) return;
    const nextVal = Boolean(target.checked);
    try {
      const res = await api('/api/auth/passkeys/settings', {
        method: 'PATCH',
        body: JSON.stringify({ requirePasskey2fa: nextVal })
      });
      state._requirePasskey2fa = Boolean(res?.requirePasskey2fa);
      showToast(state._requirePasskey2fa
        ? choose('تم تفعيل التحقق الثنائي بـ Apple Passkey.', 'Apple Passkey 2FA enabled.')
        : choose('تم إيقاف التحقق الثنائي بـ Apple Passkey.', 'Apple Passkey 2FA disabled.'));
    } catch (err) {
      target.checked = !nextVal;
      showToast(err?.message || choose('تعذر تحديث إعداد التحقق الثنائي.', 'Failed to update 2FA setting.'), true);
    }
    return;
  }
  if (action === 'logout-all') {
    if (typeof window !== 'undefined') window._darcLogoutInProgress = true;
    try {
      if (typeof window !== 'undefined' && typeof window.disconnectSupabaseRealtime === 'function') {
        window.disconnectSupabaseRealtime('logout_all');
      }
      let logoutAllSynced = false;
      try {
        await api('/api/auth/logout-all', { method: 'POST' });
        logoutAllSynced = true;
      } catch (_) {}
      if (logoutAllSynced) clearPendingLogout();
      else {
        markPendingLogout('logout-all');
        showToast(choose('أنت دون اتصال: سيتم إنهاء جلسات كافة الأجهزة تلقائياً عند عودة الإنترنت.', 'Offline: sign-out-all queued and will revoke all devices on reconnect.'), false);
      }
      await clearAllClientSessionData({ broadcast: true, reason: 'logout_all' });
      resetPrefetchSchedule();
      resetSessionWorkspaceFilters();
      clearPendingAuthTokens();
      if (typeof history !== 'undefined' && history.replaceState) {
        history.replaceState(null, '', '#login');
      } else if (typeof window !== 'undefined') {
        window._isInternalNav = true;
        window.location.hash = '#login';
      }
      renderLogin();
    } finally {
      if (typeof window !== 'undefined') window._darcLogoutInProgress = false;
    }
    return;
  }
  if (action === 'open-omnisearch') { openOmnisearch(); return; }
  if (action === 'close-omnisearch') { closeOmnisearch(); return; }
  if (action === 'open-cheatsheet') {
    const existing = document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet');
    if (existing) closeModal();
    else openShortcutsCheatsheet();
    return;
  }
  if (action === 'close-modal') {
    if (!confirmCloseDirtyTaskModal()) return;
    state._activeDeepLinkTaskId = null;
    closeModal();
    return;
  }
  if (action === 'task-set-status') {
    if (target.disabled) return;
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    const statusKey = target.dataset.status;
    if (!statusKey) return;
    syncTaskStatusUI(form, statusKey);
    markTaskFormDirty(form);
    return;
  }
  if (action === 'task-set-priority') {
    if (target.disabled) return;
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    const priorityKey = target.dataset.priority;
    if (!priorityKey) return;
    syncTaskPriorityUI(form, priorityKey);
    markTaskFormDirty(form);
    return;
  }
  if (action === 'task-set-assignee') {
    if (target.disabled) return;
    const form = document.getElementById('task-form');
    const selectEl = document.getElementById('task-primary-assignee');
    if (!form || form.dataset.readonly === 'true' || selectEl?.disabled) return;
    const uid = target.dataset.userId ?? '';
    syncTaskAssigneeUI(form, uid);
    markTaskFormDirty(form);
    return;
  }
  if (action === 'task-assign-me') {
    const form = document.getElementById('task-form');
    const selectEl = document.getElementById('task-primary-assignee');
    const myId = state.data?.user?.id;
    if (!form || form.dataset.readonly === 'true' || selectEl?.disabled || !myId) return;
    syncTaskAssigneeUI(form, myId);
    markTaskFormDirty(form);
    return;
  }
  if (action === 'task-quick-date') {
    const form = document.getElementById('task-form');
    const dueInput = document.getElementById('task-due-date');
    const startInput = document.getElementById('task-start-date');
    if (!form || form.dataset.readonly === 'true' || !dueInput || dueInput.disabled) return;
    const offsetKey = target.dataset.dateOffset;
    let isoDate = computeLocalDateOffsetIso(offsetKey);
    if (!isoDate) return;
    if (startInput?.value && isoDate < startInput.value) {
      isoDate = startInput.value;
    }
    dueInput.value = isoDate;
    syncTaskQuickDatesActive(isoDate);
    markTaskFormDirty(form);
    return;
  }
  if (action === 'toggle-task-library') {
    if (target.disabled) return;
    const dropdownEl = document.getElementById('task-library-dropdown');
    const triggerEl = document.getElementById('task-library-trigger');
    const optionsEl = document.getElementById('task-library-options');
    const searchEl = document.getElementById('task-library-search');
    const selectEl = document.getElementById('task-template-select');
    if (!dropdownEl || !triggerEl) return;
    const isOpen = dropdownEl.style.display !== 'none' && dropdownEl.style.display !== '';
    if (isOpen) {
      dropdownEl.style.display = 'none';
      triggerEl.setAttribute('aria-expanded', 'false');
    } else {
      if (optionsEl) {
        optionsEl.innerHTML = renderLibraryDropdownHtml(state.data?.templates || [], selectEl?.value || '', searchEl?.value || '');
      }
      dropdownEl.style.display = 'block';
      triggerEl.setAttribute('aria-expanded', 'true');
      if (searchEl) {
        searchEl.focus();
      }
    }
    return;
  }
  if (action === 'select-task-template') {
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    const templateId = target.dataset.templateId ?? '';
    applyTaskTemplateSelection(form, templateId);
    markTaskFormDirty(form);
    return;
  }
  if (action === 'task-pick-collaborator') {
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    const uid = target.dataset.uid;
    if (!uid) return;
    const { selectedUserIds, selectedExternals } = readTaskCollaborators();
    const nextIds = selectedUserIds.includes(uid)
      ? selectedUserIds.filter(id => id !== uid)
      : [...selectedUserIds, uid];
    writeTaskCollaborators(nextIds, selectedExternals, true);
    return;
  }
  if (action === 'task-add-external') {
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    addExternalCollaboratorFromSearch();
    return;
  }
  if (action === 'task-remove-collaborator') {
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    const uid = target.dataset.uid;
    if (!uid) return;
    const { selectedUserIds, selectedExternals } = readTaskCollaborators();
    writeTaskCollaborators(selectedUserIds.filter(id => id !== uid), selectedExternals, true);
    return;
  }
  if (action === 'task-remove-external') {
    const form = document.getElementById('task-form');
    if (!form || form.dataset.readonly === 'true') return;
    const ext = target.dataset.ext;
    if (!ext) return;
    const { selectedUserIds, selectedExternals } = readTaskCollaborators();
    writeTaskCollaborators(selectedUserIds, selectedExternals.filter(x => x !== ext), true);
    return;
  }
  if (action === 'toggle-task-extra-options') {
    const box = document.getElementById('task-extra-options');
    const toggleBtn = document.getElementById('task-extra-options-toggle') || target;
    if (!box) return;
    const isOpen = box.style.display !== 'none' && box.style.display !== '';
    box.style.display = isOpen ? 'none' : 'block';
    toggleBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
    return;
  }
  if (action === 'switch-task-modal-tab') {
    const tab = target.dataset.tab;
    const shell = document.getElementById('task-modal-shell');
    if (!tab || !shell) return;
    shell.dataset.activeTab = tab;
    document.querySelectorAll('#task-modal-tabs .task-modal-tab').forEach((btn) => {
      const active = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    shell.querySelectorAll('[data-task-panel]').forEach((panel) => {
      panel.classList.toggle('is-tab-active', panel.dataset.taskPanel === tab);
    });
    return;
  }

  if (action === 'show-notifications') {
    const existing = document.querySelector('.modal[data-modal="notifications"], .modal-notifications');
    if (existing) {
      closeModal();
    } else {
      showNotifications();
      if (!isDemoSession() && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        syncNotificationsFromServer();
      }
    }
    return;
  }
  if (action === 'delete-notification') {
    event.stopPropagation();
    const notifId = target.dataset.notificationId || target.closest('[data-notification-id]')?.dataset.notificationId;
    if (!notifId) return;
    const lockKey = `notif_del_${notifId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    _inFlightTaskActions.add(lockKey);

    const list = state.data?.notifications || [];
    const prevIdx = list.findIndex(n => n.id === notifId);
    const removedNotif = prevIdx !== -1 ? list[prevIdx] : null;
    if (state.data?.notifications) {
      state.data.notifications = list.filter(n => n.id !== notifId);
    }
    updateNotificationDotInDom();
    refreshOpenNotificationsModal();

    api(`/api/notifications/${encodeURIComponent(notifId)}`, { method: 'DELETE', skipCrossTabBroadcast: true })
      .then(() => {
        recordRecentLocalMutation(notifId);
        notifyStateMutation({ table: 'notifications', action: 'DELETE', record: { id: notifId, userId: state.data?.user?.id } });
      })
      .catch((err) => {
        console.warn('[Notifications] Failed to delete notification:', err);
        if (removedNotif && state.data) {
          if (!Array.isArray(state.data.notifications)) state.data.notifications = [];
          if (!state.data.notifications.some(n => n.id === notifId)) {
            state.data.notifications.splice(Math.min(prevIdx, state.data.notifications.length), 0, removedNotif);
          }
          updateNotificationDotInDom();
          refreshOpenNotificationsModal();
        }
        showToast(err.message || choose('تعذر حذف الإشعار.', 'Failed to delete notification.'), true);
      })
      .finally(() => {
        _inFlightTaskActions.delete(lockKey);
      });
    return;
  }
  if (action === 'clear-read-notifications') {
    event.stopPropagation();
    const readCount = (state.data?.notifications || []).filter(n => isNotificationRead(n)).length;
    if (!readCount) return;
    const lockKey = 'notif_clear_read';
    if (_inFlightTaskActions.has(lockKey)) return;
    _inFlightTaskActions.add(lockKey);

    const prevNotifications = [...(state.data?.notifications || [])];
    if (state.data?.notifications) {
      state.data.notifications = prevNotifications.filter(n => !isNotificationRead(n));
    }
    updateNotificationDotInDom();
    refreshOpenNotificationsModal();

    api('/api/notifications/clear-read', { method: 'POST', skipCrossTabBroadcast: true })
      .then(() => {
        notifyStateMutation({ table: 'notifications', action: 'CLEAR_READ', record: { userId: state.data?.user?.id } });
        showToast(choose('تم مسح التنبيهات المقروءة بنجاح.', 'Read notifications cleared successfully.'));
      })
      .catch((err) => {
        console.warn('[Notifications] Failed to clear read notifications:', err);
        if (state.data) {
          state.data.notifications = prevNotifications;
          updateNotificationDotInDom();
          refreshOpenNotificationsModal();
        }
        showToast(err.message || choose('تعذر مسح التنبيهات المقروءة.', 'Failed to clear read notifications.'), true);
      })
      .finally(() => {
        _inFlightTaskActions.delete(lockKey);
      });
    return;
  }
  if (action === 'filter-notifications') {
    event.stopPropagation();
    state.notificationTab = target.dataset.tab || target.closest('[data-tab]')?.dataset.tab || 'all';
    showNotifications();
    return;
  }
  if (action === 'toggle-notification-read') {
    event.stopPropagation();
    const notifId = target.dataset.notificationId || target.closest('[data-notification-id]')?.dataset.notificationId;
    if (!notifId) return;
    const lockKey = `notif_toggle_${notifId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    const notif = (state.data?.notifications || []).find(n => n.id === notifId);
    if (!notif) return;
    _inFlightTaskActions.add(lockKey);

    const prevRead = notif.read;
    const prevReadAt = notif.readAt;
    const currentRead = isNotificationRead(notif);
    const newRead = !currentRead;
    notif.read = newRead;
    notif.readAt = newRead ? new Date().toISOString() : null;

    updateNotificationDotInDom();
    refreshOpenNotificationsModal();

    api(`/api/notifications/${encodeURIComponent(notifId)}`, {
      method: 'PATCH',
      skipCrossTabBroadcast: true,
      body: JSON.stringify({ read: newRead })
    })
      .then((res) => {
        if (res?.notification) Object.assign(notif, res.notification);
        recordRecentLocalMutation(notifId);
        notifyStateMutation({ table: 'notifications', action: 'UPDATE', record: res?.notification || notif });
        updateNotificationDotInDom();
        refreshOpenNotificationsModal();
      })
      .catch((err) => {
        console.warn('[Notifications] Failed to toggle read status in background:', err);
        notif.read = prevRead;
        notif.readAt = prevReadAt;
        updateNotificationDotInDom();
        refreshOpenNotificationsModal();
        showToast(err.message || choose('تعذر تحديث حالة الإشعار.', 'Failed to update notification status.'), true);
      })
      .finally(() => {
        _inFlightTaskActions.delete(lockKey);
      });
    return;
  }
  if (action === 'enable-browser-notifications') {
    event.stopPropagation();
    requestUniversalNotificationPermission().then(res => {
      if (res.status === 'granted') {
        showToast(choose('تم تفعيل إشعارات المتصفح بنجاح!', 'Browser notifications enabled successfully!'));
        dispatchUniversalNotification({
          title: choose('فريق دارك للتصميم', 'DARC Design Team'),
          body: choose('إشعارات المتصفح والنظام تعمل بنجاح الآن على هذا الجهاز.', 'Browser & system notifications are now active on this device.'),
          icon: '/favicon.ico'
        });
      } else if (res.status === 'denied') {
        showToast(choose('تم حظر الإشعارات في إعدادات المتصفح. يمكنك السماح بها من أيقونة إعدادات الموقع/القفل.', 'Notifications are blocked in browser settings. You can allow them via the lock icon beside the address bar.'), true);
      } else if (res.status === 'ios_guide_shown') {
        // iOS Safari guidance modal presented
      } else {
        // Universal in-app alerts active
        showToast(choose('التنبيهات التفاعلية والصوتية مفعلة بنجاح على هذا المتصفح', 'Interactive in-app alerts and sounds are active on this browser'));
        dispatchUniversalNotification({
          title: choose('فريق دارك للتصميم', 'DARC Design Team'),
          body: choose('تم تفعيل التنبيهات الصوتية والتفاعلية بنجاح على هذا الجهاز.', 'Interactive alerts & sound notifications active on this device.'),
          icon: '/favicon.ico'
        });
      }
      if (document.querySelector('.modal[data-modal="notifications"], .modal-notifications')) {
        showNotifications();
      } else if (state.view === 'settings') {
        renderView();
      }
    });
    return;
  }
  if (action === 'show-ios-notification-guide') {
    event.stopPropagation();
    showIOSNotificationGuide();
    return;
  }
  if (action === 'test-in-app-notification') {
    event.stopPropagation();
    dispatchUniversalNotification({
      title: choose('تنبيه فحص النظام الصوتي', 'Audio & Haptic System Test'),
      body: choose('النغمة التنبيهية والاهتزاز يعملان بنجاح على هذا الهاتف!', 'Chime and haptic vibration operating smoothly on this phone!'),
      icon: '/favicon.ico'
    });
    return;
  }
  if (action === 'send-test-notification') {
    event.stopPropagation();
    const activeLang = state.lang === 'en' ? 'en' : 'ar';
    showToast(choose('جاري إرسال إشعار تجريبي من السيرفر...', 'Sending test notification from server...'));
    api('/api/notifications/test', {
      method: 'POST',
      skipCrossTabBroadcast: true,
      body: JSON.stringify({
        lang: activeLang,
        titleAr: 'إشعار فحص النظام المباشر',
        titleEn: 'Live System Test',
        messageAr: 'إشعار فحص النظام المباشر — السيرفر والربط اللحظي يعملان بكفاءة',
        messageEn: 'Live System Test — Backend and Realtime are operating smoothly'
      })
    }).then(async (res) => {
      showToast(choose('تم إرسال الإشعار من السيرفر بنجاح!', 'Test notification dispatched from server!'));

      const notif = res?.notification;
      const testTitle = activeLang === 'ar'
        ? (notif?.titleAr || notif?.titleEn || 'إشعار فحص النظام المباشر')
        : (notif?.titleEn || notif?.titleAr || 'Live System Test');
      const testBody = activeLang === 'ar'
        ? (notif?.messageAr || notif?.bodyAr || notif?.content || notif?.messageEn || 'السيرفر والربط اللحظي يعملان بكفاءة على كافة الأجهزة!')
        : (notif?.messageEn || notif?.bodyEn || (notif?.content !== notif?.titleAr && notif?.content !== notif?.messageAr ? notif?.content : '') || notif?.messageAr || 'Backend and realtime operating smoothly on all devices!');

      // Universal Device Notification (Web Audio + Haptics + ServiceWorker / Notification API / Toast)
      dispatchUniversalNotification({
        title: testTitle,
        body: testBody,
        icon: '/favicon.ico'
      });

      if (res && res.notification) {
        if (!state.data.notifications) state.data.notifications = [];
        if (!state.data.notifications.some(n => n.id === res.notification.id)) {
          state.data.notifications.unshift(res.notification);
        }
        if (state.notificationTab === 'read') state.notificationTab = 'all';
        recordRecentLocalMutation(res.notification.id);
        notifyStateMutation({ table: 'notifications', action: 'INSERT', record: res.notification });
        updateNotificationDotInDom();
        refreshOpenNotificationsModal();
      } else {
        if (state.notificationTab === 'read') state.notificationTab = 'all';
        await syncNotificationsFromServer();
      }
    }).catch(err => {
      showToast(err.message || choose('فشل إرسال الإشعار التجريبي', 'Failed to send test notification'), true);
    });
    return;
  }
  if (action === 'play-test-chime') {
    event.stopPropagation();
    playNotificationChime();
    showToast(choose('تم تشغيل النغمة التنبيهية', 'Notification chime played'));
    return;
  }
  if (action === 'refresh-notification-channels') {
    event.stopPropagation();
    try {
      const { fetchNotificationChannelsStatus } = await getSettings();
      await fetchNotificationChannelsStatus(true);
      showToast(choose('تم تحديث حالة قنوات الإرسال بنجاح.', 'Notification channel status refreshed.'));
    } catch (e) {
      showToast(e?.message || choose('تعذر فحص حالة القنوات.', 'Failed to check channel status.'), true);
    }
    return;
  }
  if (action === 'refresh-auth-devices') {
    event.stopPropagation();
    try {
      const { fetchAuthDevices } = await getSettings();
      await fetchAuthDevices(true);
      showToast(choose('تم تحديث قائمة الأجهزة النشطة.', 'Recent login devices refreshed.'));
    } catch (e) {
      showToast(e?.message || choose('تعذر تحديث قائمة الأجهزة.', 'Failed to refresh devices.'), true);
    }
    return;
  }
  if (action === 'revoke-auth-device') {
    event.stopPropagation();
    const deviceId = target.dataset.deviceId;
    if (!deviceId) return;
    try {
      const { revokeAuthDevice } = await getSettings();
      await revokeAuthDevice(deviceId);
      showToast(choose('تم إنهاء جلسة الجهاز بنجاح.', 'Device session revoked successfully.'));
    } catch (e) {
      showToast(e?.message || choose('تعذر إنهاء جلسة الجهاز.', 'Failed to revoke device session.'), true);
    }
    return;
  }
  if (action === 'test-browser-notification') {
    event.stopPropagation();
    dispatchUniversalNotification({
      title: choose('فريق دارك للتصميم — فحص التنبيه', 'DARC Design Team — Alert Test'),
      body: choose('هذا اختبار لإشعار المتصفح والجوال — يعمل بنجاح فائق!', 'This is a test notification for browser & mobile — working smoothly!'),
      icon: '/favicon.ico'
    }).then(() => {
      showToast(choose('تم إرسال إشعار الفحص بنجاح على هذا الجهاز!', 'Test alert dispatched successfully on this device!'));
    });
    return;
  }
  if (action === 'read-notification') {
    if (target.dataset.action === 'delete-notification' || target.closest('[data-action="delete-notification"]')) return;
    if (target.dataset.action === 'toggle-notification-read' || target.closest('[data-action="toggle-notification-read"]')) return;
    const notifId = target.dataset.notificationId || target.closest('[data-notification-id]')?.dataset.notificationId;
    const notif = (state.data?.notifications || []).find(n => n.id === notifId);

    // 1. Optimistic instant DOM update (update dot in-place without tearing down modal shell)
    if (notif && !isNotificationRead(notif)) {
      const prevRead = notif.read;
      const prevReadAt = notif.readAt;
      notif.read = true;
      notif.readAt = new Date().toISOString();
      updateNotificationDotInDom();

      if (notifId) {
        api(`/api/notifications/${encodeURIComponent(notifId)}`, {
          method: 'PATCH',
          skipCrossTabBroadcast: true,
          body: JSON.stringify({ read: true })
        })
          .then((res) => {
            if (res?.notification) Object.assign(notif, res.notification);
            recordRecentLocalMutation(notifId);
            notifyStateMutation({ table: 'notifications', action: 'UPDATE', record: res?.notification || notif });
            updateNotificationDotInDom();
          })
          .catch((err) => {
            console.warn('[Notifications] Failed to patch read status in background:', err);
            notif.read = prevRead;
            notif.readAt = prevReadAt;
            updateNotificationDotInDom();
            refreshOpenNotificationsModal();
            showToast(err.message || choose('تعذر تحديث حالة الإشعار.', 'Failed to update notification status.'), true);
          });
      }
    }

    // 2. استخراج المعرفات المستهدفة (مهمة، مستند/مخطط، أو مشروع)
    const taskId = target.dataset.taskId || notif?.taskId;
    const docId = target.dataset.documentId || notif?.documentId;
    const projectId = target.dataset.projectId || notif?.projectId;
    const notifType = target.dataset.type || notif?.type;

    // 0. تنبيه تقني خاص بالمبرمج -> التوجه مباشرة لمركز تشخيص الأعطال مع تحديد البلاغ المرتبط
    if (notifType === 'developer_tech_alert') {
      closeModal(true);
      const rawBody = `${notif?.messageAr || ''} ${notif?.messageEn || ''} ${notif?.content || ''}`;
      const incMatch = rawBody.match(/\binc_[a-zA-Z0-9_-]+\b/);
      state._targetDiagnosticIncidentId = incMatch ? incMatch[0] : null;
      state._forceDiagnosticsRefresh = true;
      state.settingsSection = 'diagnostics';
      switchView('settings');
      getSettings()
        .then((s) => s?.focusDiagnosticIncident?.(state._targetDiagnosticIncidentId))
        .catch(() => {});
      return;
    }

    // إذا كان الإشعار عاماً لا يرتبط بعنصر محدد، يتم تحديث واجهة الإشعارات للبقاء فيها دون إغلاق المودال
    if (!taskId && !docId && !projectId) {
      showNotifications();
      return;
    }

    // إغلاق فوري نظيف لمودال الإشعارات عند التوجه للهدف
    closeModal(true);

    // A. إذا كان الإشعار يشير لمستند/مخطط محدد
    if (docId) {
      const { openDocumentPreviewModal } = await import('../features/documents/doc-viewer.js');
      openDocumentPreviewModal(docId);
      return;
    }

    // B. إذا كان الإشعار يشير لمهمة
    if (taskId) {
      let task = (state.data?.tasks || []).find(t => t.id === taskId);
      if (task) {
        if (task.projectId) state.activeProjectId = task.projectId;
        await loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(task));
        return;
      }

      // إذا لم تكن المهمة محملة مسبقاً في الذاكرة (مثلاً مسندة حديثاً أو بمشروع آخر)، يتم جلبها فوراً من الخادم
      try {
        const fetchedTask = await api(`/api/tasks/${taskId}`);
        if (fetchedTask && fetchedTask.id) {
          if (!state.data.tasks) state.data.tasks = [];
          state.data.tasks.push(fetchedTask);
          if (fetchedTask.projectId) state.activeProjectId = fetchedTask.projectId;
          await loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(fetchedTask));
          return;
        }
      } catch (err) {
        console.warn('[Notifications] Failed to fetch task on demand:', err);
      }
    }

    // C. إذا كان الإشعار مراجعة مخططات عامة داخل مشروع
    if (notifType === 'document_review' && projectId) {
      state.activeProjectId = projectId;
      state.projectTab = 'drawings';
      switchView('project-detail', projectId);
      return;
    }

    // D. إذا كان الإشعار مرتبطاً بمشروع
    if (projectId) {
      state.activeProjectId = projectId;
      switchView('project-detail', projectId);
      return;
    }

    await refreshView();
    return;
  }
  if (action === 'mark-all-notifications-read') {
    event.stopPropagation();
    const lockKey = 'notif_read_all';
    if (_inFlightTaskActions.has(lockKey)) return;
    _inFlightTaskActions.add(lockKey);
    const list = state.data?.notifications || [];
    const prevSnapshots = list.map(n => ({ n, read: n.read, readAt: n.readAt }));
    const nowIso = new Date().toISOString();
    list.forEach(n => { n.read = true; n.readAt = n.readAt || nowIso; });
    updateNotificationDotInDom();
    refreshOpenNotificationsModal();
    try {
      await api('/api/notifications/read-all', { method: 'POST', skipCrossTabBroadcast: true });
      notifyStateMutation({ table: 'notifications', action: 'MARK_ALL_READ', record: { userId: state.data?.user?.id, readAt: nowIso } });
      showToast(choose('تم تحديد كافة التنبيهات كمقروءة.', 'All notifications marked as read.'));
    } catch (e) {
      prevSnapshots.forEach(({ n, read, readAt }) => {
        n.read = read;
        n.readAt = readAt;
      });
      updateNotificationDotInDom();
      refreshOpenNotificationsModal();
      showToast(e.message || choose('تعذر تحديد التنبيهات كمقروءة.', 'Failed to mark notifications as read.'), true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
    }
    return;
  }
  if (action === 'toggle-project-menu') {
    if (projectMenu) projectMenu.style.display = projectMenu.style.display === 'none' ? 'block' : 'none';
    return;
  }
  if (action === 'toggle-doc-view') {
    const mode = target.dataset.viewMode || (state.docViewMode === 'grid' ? 'table' : 'grid');
    state.docViewMode = mode;
    try { localStorage.setItem('darc_doc_view_mode', mode); } catch (_) {}
    renderView();
    return;
  }
  if (action === 'preview-doc') {
    const docId = target.dataset.docId || target.closest('[data-doc-id]')?.dataset.docId;
    if (docId) {
      const lockKey = `preview_doc_${docId}`;
      if (_inFlightTaskActions.has(lockKey)) return;
      _inFlightTaskActions.add(lockKey);
      try {
        const { openDocumentPreviewModal } = await getDocViewer();
        await openDocumentPreviewModal(docId);
      } finally {
        _inFlightTaskActions.delete(lockKey);
      }
    }
    return;
  }
  if (action === 'copy-doc-link') {
    const docId = target.dataset.docId || target.closest('[data-doc-id]')?.dataset.docId;
    const doc = state.data?.documents?.find(d => d.id === docId);
    if (doc) {
      const btn = target.closest('button') || target;
      const { handleCopyDocLink } = await getDocViewer();
      await handleCopyDocLink(doc, btn);
    }
    return;
  }
  if (action === 'download-doc') {
    const docId = target.dataset.docId || target.closest('[data-doc-id]')?.dataset.docId;
    if (docId) {
      const lockKey = `download_doc_${docId}`;
      if (_inFlightTaskActions.has(lockKey)) return;
      _inFlightTaskActions.add(lockKey);
      try {
        const { downloadDocument } = await getDocViewer();
        await downloadDocument(docId);
      } finally {
        _inFlightTaskActions.delete(lockKey);
      }
    }
    return;
  }
  if (action === 'trigger-upload') {
    const progress = document.getElementById('upload-progress-container');
    if (!progress || progress.style.display === 'none') {
      const uploadInput = document.getElementById('task-upload-input');
      if (uploadInput) uploadInput.click();
    }
    return;
  }
  if (action === 'open-upload-drawing-modal') {
    const { openUploadDrawingModal } = await import('../features/documents/documents.js');
    openUploadDrawingModal(target.dataset.projectId || null);
    return;
  }
  if (action === 'sync-drive-documents') {
    const lockKey = 'sync_drive_documents';
    if (_inFlightTaskActions.has(lockKey)) return;
    _inFlightTaskActions.add(lockKey);
    const origHtml = target.innerHTML;
    target.disabled = true;
    target.style.opacity = '0.65';
    target.innerHTML = `${icon('refresh', 14)} <span>${choose('جاري المزامنة...', 'Syncing...')}</span>`;
    try {
      const res = await api('/api/documents/sync-drive', { method: 'POST' });
      const checked = Number(res?.checked || 0);
      const removed = Number(res?.removed || 0);
      if (removed > 0) {
        const removedSet = new Set(res?.removedIds || []);
        if (Array.isArray(state.data?.documents)) {
          state.data.documents = state.data.documents.filter(d => !removedSet.has(d.id));
        }
        showToast(choose(
          `تمت المزامنة: تم فحص ${checked} ملف وإزالة ${removed} سجل محذوف من Google Drive.`,
          `Synced: checked ${checked} files and removed ${removed} deleted Drive records.`
        ));
        renderApp();
      } else {
        showToast(choose(
          `جميع الملفات متزامنة (${checked} ملف سليم في Google Drive).`,
          `All files are in sync (${checked} healthy files in Google Drive).`
        ));
      }
    } catch (err) {
      showToast(err?.message || choose('تعذر إتمام المزامنة مع Google Drive', 'Google Drive sync failed'), true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      if (target && target.isConnected) {
        target.disabled = false;
        target.style.opacity = '';
        target.innerHTML = origHtml;
      }
    }
    return;
  }
  if (action === 'new-project') {
    if (!can('create_projects') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لإنشاء مشروع جديد.', 'You do not have permission to create a project.'), true);
      return;
    }
    const existing = document.querySelector('.modal[data-modal="project"], #project-form');
    if (existing) closeModal();
    else { await loadAndInvokeLazyModal('project-modal', getProjectModals, ({ openProjectModal }) => openProjectModal()); }
    return;
  }
  if (action === 'edit-project') {
    if (!can('edit_projects') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتعديل المشروع.', 'You do not have permission to edit projects.'), true);
      return;
    }
    const project = state.data.projects.find((item) => item.id === target.dataset.projectId);
    if (project) { await loadAndInvokeLazyModal('project-modal', getProjectModals, ({ openProjectModal }) => openProjectModal(project)); }
    return;
  }
  if (action === 'clone-project') {
    if (!can('create_projects') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لاستنساخ المشاريع.', 'You do not have permission to clone projects.'), true);
      return;
    }
    const project = state.data.projects.find((item) => item.id === target.dataset.projectId);
    if (project) { await loadAndInvokeLazyModal('clone-modal', getProjectModals, ({ openCloneModal }) => openCloneModal(project)); }
    return;
  }
  if (action === 'rename-doc') {
    const docId = target.dataset.docId;
    if (!docId) return;
    const lockKey = `rename_doc_${docId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    const doc = state.data?.documents?.find(d => d.id === docId);
    if (!doc) return;
    const newName = window.prompt(choose('أدخل الاسم الجديد:', 'Enter new name:'), doc.originalName);
    if (newName === null) return;
    const trimmedName = newName.trim();
    if (!trimmedName || trimmedName === doc.originalName) return;
    if (isDangerousClientFile(trimmedName)) {
      showToast(choose('صيغة أو اسم الملف غير مسموح به لأسباب أمنية.', 'File name or extension is not permitted for security reasons.'), true);
      return;
    }
    _inFlightTaskActions.add(lockKey);
    const prevName = doc.originalName;
    target.disabled = true;
    try {
      const res = await api(`/api/documents/${encodeURIComponent(docId)}`, { method: 'PATCH', body: JSON.stringify({ originalName: trimmedName }) });
      doc.originalName = res?.document?.originalName || trimmedName;
      docBlobManager.revoke(prevName);
      docBlobManager.revoke(docId);
      if (res?.queued) saveOfflineBootstrap(state.data);
      await refreshView(true);
      const taskId = doc.taskId || doc.task_id;
      const task = taskId ? state.data?.tasks?.find(t => t.id === taskId) : null;
      if (task) {
        const list = document.getElementById('task-documents-list');
        if (list) {
          list.innerHTML = renderTaskDocuments(task);
        }
      }
      showToast(choose('تمت إعادة تسمية المستند بنجاح.', 'Document renamed successfully.'));
    } catch (e) {
      doc.originalName = prevName;
      showToast(e.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      target.disabled = false;
    }
    return;
  }
  
  if (action === 'go-to-trash') {
    if (!canAccessSettingsSection('trash')) {
      showToast(choose('غير مصرح لك بالوصول إلى سلة المهملات.', 'Permission denied to access trash.'), true);
      return;
    }
    state.settingsSection = 'trash';
    state.trashLoaded = false;
    switchView('settings');
    return;
  }

  if (action === 'delete-doc') {
    const docId = target.dataset.docId;
    if (!docId) return;
    const lockKey = `delete_doc_${docId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    if (!window.confirm(choose('هل أنت متأكد من نقل هذا المستند إلى سلة المهملات؟ يمكنك استعادته خلال 30 يوماً.', 'Are you sure you want to move this document to trash? You can restore it within 30 days.'))) return;
    _inFlightTaskActions.add(lockKey);
    const docIdx = (state.data?.documents || []).findIndex(d => d.id === docId);
    const removedDoc = docIdx !== -1 ? state.data.documents[docIdx] : null;
    const taskId = removedDoc?.taskId || removedDoc?.task_id;
    target.disabled = true;
    try {
      const res = await api(`/api/documents/${encodeURIComponent(docId)}`, { method: 'DELETE' });
      if (state.data?.documents) {
        state.data.documents = state.data.documents.filter(d => d.id !== docId);
      }
      docBlobManager.revoke(docId);
      if (removedDoc?.originalName) docBlobManager.revoke(removedDoc.originalName);
      if (res?.queued) saveOfflineBootstrap(state.data);
      state.trashLoaded = false;
      await refreshView(true);
      showToast(choose('تم نقل المستند إلى سلة المهملات بنجاح.', 'Document moved to trash successfully.'));
      if (taskId) {
        const task = state.data?.tasks?.find(t => t.id === taskId);
        if (task) {
          const list = document.getElementById('task-documents-list');
          if (list) {
            list.innerHTML = renderTaskDocuments(task);
          }
          updateTaskSideCounts(taskId);
        }
      }
    } catch (e) {
      if (removedDoc && Array.isArray(state.data?.documents) && !state.data.documents.some(d => d.id === docId)) {
        state.data.documents.splice(Math.min(docIdx, state.data.documents.length), 0, removedDoc);
      }
      showToast(e.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      target.disabled = false;
    }
    return;
  }

  if (action === 'delete-project') {
    const projectId = target.dataset.projectId;
    if (!isAdmin() && !can('delete_projects', projectId)) {
      showToast(choose('غير مصرح لك بحذف هذا المشروع.', 'Permission denied to delete this project.'), true);
      return;
    }
    if (!window.confirm(choose('هل أنت متأكد من رغبتك بحذف هذا المشروع؟ سيتم أرشفته.', 'Are you sure you want to delete this project? It will be archived.'))) return;
    // Optimistic UI update for instant feedback
    const originalProjects = [...(state.data.projects || [])];
    state.data.projects = state.data.projects.filter(p => p.id !== target.dataset.projectId);
    closeModal();
    switchView('projects');
    showToast(choose('جاري حذف المشروع...', 'Deleting project...'));
    
    try {
      await api(`/api/projects/${target.dataset.projectId}`, { method: 'DELETE' });
      state.trashLoaded = false;
      if (typeof navigator !== 'undefined' && navigator.onLine) await refreshView(true);
      showToast(choose('تم حذف المشروع بنجاح.', 'Project deleted successfully.'));
    } catch (error) { 
      // Revert if failed
      state.data.projects = originalProjects;
      renderView();
      showToast(error.message, true); 
    }
    return;
  }
  if (action === 'delete-task') {
    const taskId = target.dataset.taskId;
    if (!taskId) return;
    const taskObj = (state.data?.tasks || []).find(t => t.id === taskId);
    if (!isAdmin() && !can('delete_tasks', taskObj?.projectId || taskObj?.project_id)) {
      showToast(choose('غير مصرح لك بحذف هذه المهمة.', 'Permission denied to delete this task.'), true);
      return;
    }
    const lockKey = `delete_task_${taskId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    if (!window.confirm(choose('هل أنت متأكد من حذف هذه المهمة؟ سيتم نقلها لسلة المهملات.', 'Are you sure you want to delete this task? It will be moved to trash.'))) return;
    _inFlightTaskActions.add(lockKey);
    const taskIdx = (state.data.tasks || []).findIndex(t => t.id === taskId);
    const removedTask = taskIdx !== -1 ? state.data.tasks[taskIdx] : null;
    state.data.tasks = (state.data.tasks || []).filter(t => t.id !== taskId);
    if (removedTask?.projectId && typeof window !== 'undefined' && typeof window.recalculateProjectProgressInMemory === 'function') {
      window.recalculateProjectProgressInMemory(removedTask.projectId);
    }
    state._activeDeepLinkTaskId = null;
    const openForm = document.getElementById('task-form');
    if (openForm) delete openForm.dataset.dirty;
    closeModal();
    renderView();
    showToast(choose('جاري حذف المهمة...', 'Deleting task...'));
    try {
      await api(`/api/tasks/${encodeURIComponent(taskId)}`, { method: 'DELETE' });
      state.trashLoaded = false;
      if (typeof navigator !== 'undefined' && navigator.onLine) await refreshView(true);
      showToast(choose('تم حذف المهمة بنجاح.', 'Task deleted successfully.'));
    } catch (error) {
      if (removedTask) {
        if (!Array.isArray(state.data.tasks)) state.data.tasks = [];
        if (!state.data.tasks.some(t => t.id === taskId)) {
          state.data.tasks.splice(Math.min(taskIdx, state.data.tasks.length), 0, removedTask);
        }
      }
      if (removedTask?.projectId && typeof window !== 'undefined' && typeof window.recalculateProjectProgressInMemory === 'function') {
        window.recalculateProjectProgressInMemory(removedTask.projectId);
      }
      renderView();
      showToast(error.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
    }
    return;
  }
  if (action === 'edit-task-comment') {
    const commentId = target.dataset.commentId;
    const taskId = target.dataset.taskId;
    if (!commentId || !taskId) return;
    const lockKey = `edit_comment_${commentId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    const comment = (state.data.comments || []).find(c => c.id === commentId);
    if (!comment) return;
    const newContent = window.prompt(choose('تعديل التعليق:', 'Edit comment:'), comment.content);
    if (newContent === null) return;
    const trimmed = newContent.trim();
    if (!trimmed) {
      showToast(choose('لا يمكن ترك التعليق فارغاً.', 'Comment cannot be empty.'), true);
      return;
    }
    if (trimmed === comment.content) return;
    _inFlightTaskActions.add(lockKey);
    target.disabled = true;
    target.classList.add('is-loading');
    try {
      const res = await api(`/api/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ content: trimmed })
      });
      if (res.comment) {
        const idx = (state.data.comments || []).findIndex(c => c.id === commentId);
        if (idx !== -1) state.data.comments[idx] = res.comment;
        const task = (state.data.tasks || []).find(t => t.id === taskId) || { id: taskId };
        const listEl = document.getElementById('task-comments-list');
        if (listEl) {
          listEl.innerHTML = renderTaskComments(task);
        }
        showToast(choose('تم تعديل التعليق بنجاح.', 'Comment updated successfully.'));
      }
    } catch (err) {
      showToast(err.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      target.disabled = false;
      target.classList.remove('is-loading');
    }
    return;
  }
  if (action === 'delete-task-comment') {
    const commentId = target.dataset.commentId;
    const taskId = target.dataset.taskId;
    if (!commentId || !taskId) return;
    const lockKey = `delete_comment_${commentId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    if (!window.confirm(choose('هل أنت متأكد من حذف هذا التعليق؟', 'Are you sure you want to delete this comment?'))) return;
    _inFlightTaskActions.add(lockKey);
    target.disabled = true;
    target.classList.add('is-loading');
    try {
      await api(`/api/tasks/${encodeURIComponent(taskId)}/comments/${encodeURIComponent(commentId)}`, { method: 'DELETE' });
      if (state.data.comments) {
        state.data.comments = state.data.comments.filter(c => c.id !== commentId);
      }
      const task = (state.data.tasks || []).find(t => t.id === taskId) || { id: taskId };
      const listEl = document.getElementById('task-comments-list');
      if (listEl) {
        listEl.innerHTML = renderTaskComments(task);
      }
      updateTaskSideCounts(taskId);
      showToast(choose('تم حذف التعليق بنجاح.', 'Comment deleted successfully.'));
    } catch (err) {
      showToast(err.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      target.disabled = false;
      target.classList.remove('is-loading');
    }
    return;
  }
  if (action === 'manual-sync') {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      showToast(choose('أنت في وضع عدم الاتصال حالياً. كافة العمليات محفوظة محلياً وستُرفع تلقائياً عند عودة الاتصال.', 'You are currently offline. Changes are saved locally and will auto-sync on reconnect.'), false);
      return;
    }
    const pending = getPendingMutations();
    if (!pending.length) {
      showToast(choose('جميع البيانات متزامنة ومحدثة بالكامل مع الخادم السحابي.', 'All data is completely synchronized with cloud server.'), false);
      return;
    }
    showToast(choose(`جاري مزامنة ${pending.length} عمليات معلقة مع السيرفر...`, `Syncing ${pending.length} pending actions with server...`), false);
    const res = await syncPendingMutations(api);
    if (res.synced > 0) {
      showToast(choose(`تمت مزامنة ${res.synced} عمليات بنجاح!`, `Successfully synced ${res.synced} actions!`), false);
      await loadData(); 
    if (state.data?.user?.customFields?.calendarSystem) {
      state.calendarSystem = state.data.user.customFields.calendarSystem;
      try { localStorage.setItem('darc_calendar_system', state.calendarSystem); } catch (e) {}
    }
    } else if (res.failed > 0) {
      showToast(choose(`فشلت مزامنة ${res.failed} عمليات، يرجى المحاولة لاحقاً.`, `Failed to sync ${res.failed} actions, please try again.`), true);
    } else if (res.deadLettered > 0) {
      showToast(choose(`تعذر مزامنة ${res.deadLettered} عمليات لرفضها من الخادم وتم نقلها لسجل العمليات المرفوضة.`, `${res.deadLettered} action(s) were rejected by the server and moved to the dead-letter log.`), true);
    }
    return;
  }
  if (action === 'new-task') {
    if (!can('create_tasks') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لإنشاء مهمة جديدة.', 'You do not have permission to create a task.'), true);
      return;
    }
    const existing = document.querySelector('.modal[data-modal="task"], #task-form');
    if (existing) {
      if (confirmCloseDirtyTaskModal()) closeModal();
    } else {
      await loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(null, null, target.dataset.projectId));
    }
    return;
  }
  if (action === 'new-user') {
    if (!isAdmin() && !can('manage_users')) {
      showToast(choose('غير مصرح لك بإضافة مستخدمين جدد.', 'Permission denied to create new users.'), true);
      return;
    }
    const { openUserModal } = await import('../features/settings/settings.js');
    openUserModal();
    return;
  }
  if (action === 'new-role') {
    if (!isAdmin() && !can('manage_roles')) {
      showToast(choose('غير مصرح لك بإنشاء أدوار جديدة.', 'Permission denied to create new roles.'), true);
      return;
    }
    const { openRoleModal } = await import('../features/settings/settings.js');
    openRoleModal();
    return;
  }
  if (action === 'new-template') { openTemplateModal(); return; }
  if (action === 'edit-template') { const template = state.data.templates.find((item) => item.id === target.dataset.templateId); if (template) openTemplateModal(template); return; }
  if (action === 'delete-template') { 
    if (!isAdmin() && !can('manage_templates')) {
      showToast(choose('غير مصرح لك بحذف القوالب.', 'Permission denied to delete templates.'), true);
      return;
    }
    if (!window.confirm(choose('هل أنت متأكد من حذف هذا القالب؟', 'Are you sure you want to delete this template?'))) return; 
    
    const originalTemplates = [...(state.data.templates || [])];
    state.data.templates = state.data.templates.filter(t => t.id !== target.dataset.templateId);
    renderView();
    closeModal();
    
    try { 
      await api(`/api/templates/${target.dataset.templateId}`, { method: 'DELETE' }); 
      await refreshView(true); 
      showToast(choose('تم حذف القالب.', 'Template deleted.')); 
    } catch (error) { 
      state.data.templates = originalTemplates;
      renderView();
      showToast(error.message, true); 
    } 
    return; 
  }
  if (action === 'open-project') { 
    state.projectTab = 'tasks'; 
    state.projectMemberFilter = null; 
    switchView('project-detail', target.dataset.projectId); 
    return; 
  }
  if (action === 'filter-by-member') {
    const memberId = target.dataset.memberId;
    state.projectMemberFilter = state.projectMemberFilter === memberId ? null : memberId;
    state.projectTab = 'tasks';
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'clear-member-filter') {
    state.projectMemberFilter = null;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'back-to-projects') { 
    state.projectMemberFilter = null;
    switchView('projects', null); 
    return; 
  }
  if (action === 'project-tab') {
    state.projectTab = target.dataset.tab;
    try {
      if (typeof window !== 'undefined' && state.activeProjectId) {
        window._isInternalNav = true;
        window.location.hash = `project-detail?id=${encodeURIComponent(state.activeProjectId)}&tab=${encodeURIComponent(state.projectTab)}`;
      }
      if (typeof sessionStorage !== 'undefined') {
        const saved = sessionStorage.getItem('darc_last_route');
        const parsed = saved ? JSON.parse(saved) : {};
        parsed.view = 'project-detail';
        parsed.activeProjectId = state.activeProjectId;
        parsed.projectTab = state.projectTab;
        sessionStorage.setItem('darc_last_route', JSON.stringify(parsed));
      }
    } catch (e) {}
    target.closest('.detail-tabs')?.querySelectorAll('.detail-tab').forEach(b => b.classList.toggle('active', b === target));
    const main = document.getElementById('main-content');
    if (main) main.scrollTop = 0;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'report-tab') {
    state.reportsTab = target.dataset.tab;
    target.closest('.detail-tabs')?.querySelectorAll('.detail-tab').forEach(b => b.classList.toggle('active', b === target));
    const main = document.getElementById('main-content');
    if (main) main.scrollTop = 0;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'toggle-timeline-view') {
    state.timelineView = target.dataset.viewMode || 'gantt';
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'toggle-timeline-scale') {
    state.timelineScale = target.dataset.scale || 'month';
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'prev-calendar-month') {
    const d = state.calendarDate ? new Date(state.calendarDate) : new Date();
    d.setMonth(d.getMonth() - 1);
    state.calendarDate = d;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'next-calendar-month') {
    const d = state.calendarDate ? new Date(state.calendarDate) : new Date();
    d.setMonth(d.getMonth() + 1);
    state.calendarDate = d;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'today-calendar-month') {
    state.calendarDate = new Date();
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'open-task') {
    if (window._isDraggingTask || (window._justDroppedAt && (Date.now() - window._justDroppedAt < 400))) {
      return; // Ignore synthetic click caused by mouse release on drop
    }
    const taskId = target.dataset.taskId || target.closest('[data-task-id]')?.dataset.taskId;
    if (!taskId) return;
    let task = (state.data?.tasks || []).find((item) => item.id === taskId);
    if (task) {
      await loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(task));
      return;
    }
    api(`/api/tasks/${encodeURIComponent(taskId)}`).then((fetched) => {
      if (fetched && fetched.id) {
        if (!state.data.tasks) state.data.tasks = [];
        if (!state.data.tasks.some(t => t.id === fetched.id)) {
          state.data.tasks.push(fetched);
        }
        loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(fetched));
      } else {
        showToast(choose('تعذر العثور على المهمة أو تم نقلها لسلة المهملات.', 'Task not found or was moved to trash.'), true);
      }
    }).catch((err) => {
      showToast(choose('تعذر فتح المهمة: ' + err.message, 'Could not open task: ' + err.message), true);
    });
    return;
  }
  if (action === 'clear-task-filters') {
    state.taskFilter = 'all';
    state.taskProjectFilter = 'all';
    state.taskPriorityFilter = 'all';
    if (state.searches) state.searches.tasks = '';
    renderView();
    return;
  }
  if (action === 'task-filter') {
    state.taskFilter = target.dataset.filter;
    const tabGroup = target.closest('.segmented-control, .view-toolbar-start');
    tabGroup?.querySelectorAll('.segmented-tab, .filter-tab').forEach(b => {
      const isSelected = b === target;
      b.classList.toggle('active', isSelected);
      if (b.getAttribute('role') === 'tab') {
        b.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      }
    });

    // Surgical In-Place DOM Filtering unified across all active filters & search query
    const board = document.querySelector('.board, .tasks-board, .board-columns');
    if (board && (state.view === 'tasks' || state.view === 'project-detail')) {
      const cards = board.querySelectorAll('.task-card');
      if (cards.length) {
        const taskMap = new Map((state.data?.tasks || []).map(t => [t.id, t]));
        cards.forEach(card => {
          const task = taskMap.get(card.dataset.taskId);
          if (!task) return;
          card.style.display = matchesTaskFilters(task) ? '' : 'none';
        });
        board.querySelectorAll('.board-column').forEach(col => {
          const visibleCards = col.querySelectorAll('.task-card:not([style*="display: none"])');
          const countEl = col.querySelector('.board-count');
          if (countEl) countEl.textContent = String(visibleCards.length);
          const emptyEl = col.querySelector('.empty');
          if (emptyEl) emptyEl.style.display = visibleCards.length === 0 ? '' : 'none';
        });
        return;
      }
    }
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'template-category') {
    state.templateCategory = target.dataset.category;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'use-template') {
    if (!can('create_tasks') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لإنشاء مهمة من قالب.', 'You do not have permission to create a task from a template.'), true);
      return;
    }
    if (!state.data.projects.length) return showToast(t('noProjects'), true);
    await loadAndInvokeLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(null, target.dataset.templateId, state.activeProjectId));
    return;
  }
  if (action === 'open-user-profile') {
    state.settingsSection = 'profile';
    switchView('settings');
    return;
  }
  if (action === 'open-user') {
    if (!isAdmin() && !can('manage_users') && !can('manage_existing_account_permissions')) {
      showToast(choose('غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.', 'Permission denied to edit user accounts or permissions.'), true);
      return;
    }
    const user = state.data.users.find((item) => item.id === target.dataset.userId);
    if (user) {
      const { openUserModal } = await import('../features/settings/settings.js');
      openUserModal(user);
    }
    return;
  }
  if (action === 'impersonate-user') {
    if (isDemoSession()) {
      showToast(choose('خاصية تقمص الحسابات معطلة في بيئة العرض التجريبية لحماية الأمان.', 'Impersonation is disabled in demo sandbox mode.'), true);
      return;
    }
    if (!isAdmin()) {
      showToast(choose('هذه الصلاحية خاصة بمدير النظام فقط.', 'Impersonation is restricted to system admin only.'), true);
      return;
    }
    if (!window.confirm(choose('هل أنت متأكد أنك تريد الدخول كـ هذا الحساب؟ للعودة ستحتاج لتسجيل الخروج والدخول بحسابك مجدداً.', 'Are you sure you want to impersonate this account? You will need to sign out and sign back in to return.'))) return;
    try {
      await api(`/api/users/${target.dataset.userId}/impersonate`, { method: 'POST' });
      setSessionIndicator(true);
      docBlobManager.clear();
      try { await docDiskCache.clear(); } catch (e) {}
      invalidateBootstrapEtag();
      try { await clearOfflineBootstrap(); } catch (e) {}
      window.location.reload();
    } catch(e) { showToast(e.message, true); }
    return;
  }
  if (action === 'force-password-user') {
    if (!isAdmin() && !can('manage_users')) {
      showToast(choose('غير مصرح لك بتعيين كلمة مرور للمستخدمين.', 'Permission denied to set user password.'), true);
      return;
    }
    const user = state.data.users.find((item) => item.id === target.dataset.userId);
    if (user) openForcePasswordModal(user);
    return;
  }

  if (action === 'invite-user') {
    if (!isAdmin() && !can('manage_users')) {
      showToast(choose('غير مصرح لك بإرسال دعوات للمستخدمين.', 'Permission denied to invite users.'), true);
      return;
    }
    try {
      const result = await api(`/api/users/${target.dataset.userId}/invite`, { method: 'POST' });
      await refreshView();
      if (result?.emailSent) {
        showToast(choose('تم إرسال الدعوة إلى بريد المستخدم بنجاح.', 'Invitation email sent successfully.'));
      } else if (result?.emailConfigured) {
        const reason = result?.emailError ? ` (${result.emailError})` : '';
        showToast(
          choose(
            `تم تجهيز رابط الدعوة، لكن فشل إرسال البريد عبر Resend${reason}.`,
            `Invite prepared, but email delivery via Resend failed${reason}.`
          ),
          true
        );
      } else {
        showToast(choose('تم تجهيز الدعوة، لكن مزود البريد غير مكوّن.', 'Invite prepared, but the email provider is not configured.'));
      }
    } catch (error) {
      showToast(error.message, true);
    }
    return;
  }
  if (action === 'deactivate-user') { 
    if (!isAdmin() && !can('manage_users')) {
      showToast(choose('غير مصرح لك بتعطيل حسابات المستخدمين.', 'Permission denied to deactivate users.'), true);
      return;
    }
    if (!window.confirm(t('confirmDeactivate'))) return; 
    
    const userId = target.dataset.userId;
    const user = state.data.users.find(u => u.id === userId);
    const originalStatus = user ? user.status : null;
    if (user) user.status = 'inactive';
    renderView();
    closeModal();

    try { 
      await api(`/api/users/${userId}`, { method: 'DELETE' }); 
      await refreshView(true); 
      showToast(choose('تم تعطيل الحساب.', 'Account deactivated.')); 
    } catch (error) { 
      if (user) user.status = originalStatus;
      renderView();
      showToast(error.message, true); 
    } 
    return; 
  }
  if (action === 'settings-section') { 
    const requested = target.dataset.section || 'profile';
    if (!canAccessSettingsSection(requested)) {
      showToast(choose('غير مصرح لك بالوصول لهذا القسم من الإعدادات.', 'Access denied to this settings section.'), true);
      return;
    }
    state.settingsSection = requested; 
    try {
      if (typeof window !== 'undefined') {
        window._isInternalNav = true;
        window.location.hash = `settings?section=${encodeURIComponent(state.settingsSection)}`;
      }
      if (typeof sessionStorage !== 'undefined') {
        const saved = sessionStorage.getItem('darc_last_route');
        const parsed = saved ? JSON.parse(saved) : {};
        parsed.view = 'settings';
        parsed.settingsSection = state.settingsSection;
        sessionStorage.setItem('darc_last_route', JSON.stringify(parsed));
      }
    } catch (e) {}
    const clickedNav = target.closest('.settings-nav');
    const savedNavScrollLeft = clickedNav ? clickedNav.scrollLeft : null;
    clickedNav?.querySelectorAll('button').forEach(b => b.classList.toggle('active', b === target));

    // Reset vertical scroll of page/main content when switching settings section,
    // while preserving the horizontal scroll position of .settings-nav.
    const resetScroll = () => {
      const main = document.getElementById('main-content');
      if (main) {
        main.scrollTop = 0;
        main.scrollLeft = 0;
      }
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0);
      }
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
      if (savedNavScrollLeft !== null) {
        const nav = document.querySelector('.settings-nav');
        if (nav) {
          nav.scrollLeft = savedNavScrollLeft;
          const activeBtn = nav.querySelector('button.active');
          if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
            try { activeBtn.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'nearest' }); } catch (_) {}
          }
        }
      }
    };

    resetScroll();

    if (state.settingsSection === 'security') {
      getSettings().then(({ ensureAdminPasskeysLoaded, fetchAuthDevices }) => {
        if (isAdmin() && !isDemoSession()) ensureAdminPasskeysLoaded(false);
        fetchAuthDevices(false);
      }).catch(() => {});
    }
    if (state.settingsSection === 'notifications') {
      getSettings().then(({ fetchNotificationChannelsStatus }) => {
        fetchNotificationChannelsStatus(false);
      }).catch(() => {});
    }
    if (state.settingsSection === 'analytics') {
      // Stale-while-revalidate: patches #analytics-dashboard-root in-place without tearing down DOM or resetting scroll
      getAnalytics().then(({ fetchAnalyticsData }) => {
        fetchAnalyticsData(false).catch(() => {});
      }).catch(() => {});
    }
    if (state.settingsSection === 'diagnostics') {
      getDiagnostics().then(({ fetchDiagnosticsData }) => {
        fetchDiagnosticsData(false).catch(() => {});
      }).catch(() => {});
    }
    if (state.settingsSection === 'vault') {
      getVault().then(({ fetchVaultData, attachVaultEvents }) => {
        fetchVaultData(true).then(() => {
          renderView();
          resetScroll();
          attachVaultEvents();
        }).catch(() => {});
      }).catch(() => {});
    }
    if (state.settingsSection === 'trash' && !state.trashLoaded) {
      api('/api/trash').then(data => {
        state.trash = Array.isArray(data) ? data : (data.trash || [
          ...(data.projects || []).map(p => ({...p, type:'project'})),
          ...(data.tasks || []).map(t => ({...t, type:'task'})),
          ...(data.documents || []).map(d => ({...d, type:'document'})),
          ...(data.suppliers || []).map(s => ({...s, type:'supplier'}))
        ]);
        state.trashLoaded = true;
        try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('darc_trash_cache', JSON.stringify(state.trash)); } catch (e) {}
        renderView();
        resetScroll();
      }).catch(e => console.error(e));
    }
    requestAnimationFrame(() => {
      renderView();
      resetScroll();
    }); 
    return; 
  }
  if (action === 'refresh-analytics') {
    if (!canAccessSettingsSection('analytics')) {
      showToast(choose('غير مصرح لك بعرض وتحديث التحليلات والمراقبة.', 'Permission denied to view and refresh analytics.'), true);
      return;
    }
    try {
      const { fetchAnalyticsData } = await getAnalytics();
      await fetchAnalyticsData(true);
      showToast(choose('تم تحديث مؤشرات التحليلات والمراقبة الحية بنجاح.', 'Live observability and analytics refreshed successfully.'));
    } catch (e) {
      showToast(e.message, true);
    }
    return;
  }
  if (action === 'test-anomaly-alert') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بإجراء محاكاة التنبيهات.', 'Permission denied to simulate anomaly alert.'), true);
      return;
    }
    try {
      const res = await api('/api/telemetry/test-anomaly', { method: 'POST' });
      const { fetchAnalyticsData } = await getAnalytics();
      await fetchAnalyticsData(true);
      await loadData(true);
      renderApp();
      showToast(choose('تم رصد استهلاك زائد بنجاح وإرسال إشعار فوري لمركز التنبيهات!', 'Anomaly detected! Alert notification dispatched to Notification Center!'));
    } catch (e) {
      showToast(e.message, true);
    }
    return;
  }
  if (action === 'goto-diagnostics') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بالوصول لتشخيص الأعطال.', 'Permission denied to access diagnostics.'), true);
      return;
    }
    state.settingsSection = 'diagnostics';
    if (typeof history !== 'undefined' && history.replaceState) {
      history.replaceState(null, '', '#settings?section=diagnostics');
    }
    renderView();
    return;
  }
  if (action === 'refresh-diagnostics') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بتحديث سجل الأعطال.', 'Permission denied to refresh diagnostics.'), true);
      return;
    }
    try {
      const { fetchDiagnosticsData } = await getDiagnostics();
      await fetchDiagnosticsData(true);
      showToast(choose('تم تحديث سجل الأخطاء وتشخيصات المستخدمين بنجاح.', 'Diagnostics and incidents refreshed successfully.'));
    } catch (e) {
      showToast(e.message, true);
    }
    return;
  }
  if (action === 'test-incident-simulate') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بإجراء محاكاة للأعطال.', 'Permission denied to simulate error incidents.'), true);
      return;
    }
    try {
      const res = await api('/api/telemetry/test-error', { method: 'POST' });
      const { fetchDiagnosticsData } = await getDiagnostics();
      await fetchDiagnosticsData(true);
      await loadData(true);
      renderView();
      showToast(choose('تم رصد الخطأ وتوثيق خطوات المستخدم وإرسال بريد تنبيه للإدارة بنجاح!', 'Incident recorded with stack trace and alert email sent to admin!'));
    } catch (e) {
      showToast(e.message, true);
    }
    return;
  }
  if (action === 'test-diagnostic-email') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك باختبار إرسال البريد.', 'Permission denied to test alert email.'), true);
      return;
    }
    try {
      const res = await api('/api/telemetry/test-email', { method: 'POST' });
      if (res?.ok === false || res?.success === false) {
        showToast(
          res?.error || choose('تعذر إرسال رسالة الاختبار البريدية عبر مزود البريد.', 'Failed to dispatch test alert email via email provider.'),
          true
        );
      } else if (res?.simulated === true) {
        showToast(
          choose(
            'تمت محاكاة بريد التنبيه في وضع الساندبوكس فقط لأن مفتاح RESEND_API_KEY غير مهيّأ على الخادم.',
            'Test email was simulated in sandbox mode because RESEND_API_KEY is not configured on the server.'
          ),
          false
        );
      } else {
        showToast(choose('تم إرسال رسالة اختبار التنبيهات البريدية للإدارة بنجاح!', 'Test alert email dispatched to admin inbox successfully!'));
      }
    } catch (e) {
      showToast(e.message, true);
    }
    return;
  }
  if (action === 'filter-diagnostics-user') {
    const userId = target.dataset.userId || 'all';
    const { setDiagnosticsUserFilter } = await getDiagnostics();
    setDiagnosticsUserFilter(userId);
    renderView();
    return;
  }
  if (action === 'clear-diagnostics-user-filter') {
    const { setDiagnosticsUserFilter } = await getDiagnostics();
    setDiagnosticsUserFilter('all');
    renderView();
    return;
  }
  if (action === 'resolve-diagnostic-incident') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بمعالجة بلاغات الأعطال.', 'Permission denied to resolve incidents.'), true);
      return;
    }
    const incId = target.dataset.incidentId;
    if (incId) {
      try {
        await api(`/api/telemetry/incidents/${incId}/resolve`, { method: 'PATCH' });
        const { fetchDiagnosticsData } = await getDiagnostics();
        await fetchDiagnosticsData(true);
        renderView();
        showToast(choose('تم تحديد المشكلة كمعالجة بنجاح', 'Incident marked as resolved'));
      } catch (e) {
        showToast(e.message, true);
      }
    }
    return;
  }
  if (action === 'copy-debug-bundle') {
    const bundle = target.dataset.bundle;
    if (bundle && typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(bundle).then(() => {
        showToast(choose('تم نسخ تقرير المشكلة الفني بالكامل للحافظة.', 'Full debug bundle copied to clipboard.'));
      }).catch(() => {
        showToast(choose('فشل النسخ التلقائي للحافظة', 'Failed to copy to clipboard'), true);
      });
    }
    return;
  }
  if (action === 'restore-item') {
    if (!isAdmin() && !can('manage_trash')) {
      showToast(choose('غير مصرح لك باستعادة العناصر المحذوفة.', 'Permission denied to restore deleted items.'), true);
      return;
    }
    const itemType = target.dataset.type;
    const itemId = target.dataset.id;
    if (!itemType || !itemId) return;
    const lockKey = `restore_${itemType}_${itemId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    _inFlightTaskActions.add(lockKey);
    target.disabled = true;
    try {
      await api(`/api/restore/${encodeURIComponent(itemType)}/${encodeURIComponent(itemId)}`, { method: 'POST' });
      const data = await api('/api/trash');
      state.trash = Array.isArray(data) ? data : (data.trash || [
        ...(data.projects || []).map(p => ({...p, type:'project'})),
        ...(data.tasks || []).map(t => ({...t, type:'task'})),
        ...(data.documents || []).map(d => ({...d, type:'document'})),
        ...(data.suppliers || []).map(s => ({...s, type:'supplier'}))
      ]);
      if (itemType === 'supplier') {
        getSuppliers().then((m) => m.invalidateSuppliersCache?.()).catch(() => {});
      }
      try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('darc_trash_cache', JSON.stringify(state.trash)); } catch (e) {}
      await refreshView();
      showToast(choose('تمت الاستعادة بنجاح.', 'Restored successfully.'));
    } catch(e) {
      showToast(e.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      target.disabled = false;
    }
    return;
  }
  if (action === 'filter-trash') {
    if (!isAdmin() && !can('manage_trash')) return;
    state.trashFilter = target.dataset.filter;
    requestAnimationFrame(() => renderView());
    return;
  }
  if (action === 'purge-trash-item') {
    if (!isAdmin() && !can('manage_trash')) {
      showToast(choose('غير مصرح لك بحذف العناصر نهائياً من سلة المهملات.', 'Permission denied to permanently delete trash items.'), true);
      return;
    }
    const type = target.dataset.type;
    const id = target.dataset.id;
    if (!type || !id) return;
    const lockKey = `purge_${type}_${id}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    if (!window.confirm(choose('هل أنت متأكد من الحذف النهائي لهذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.', 'Are you sure you want to permanently delete this item? This action cannot be undone.'))) return;
    _inFlightTaskActions.add(lockKey);
    target.disabled = true;
    try {
      await api(`/api/trash/${encodeURIComponent(type)}/${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await api('/api/trash');
      state.trash = Array.isArray(data) ? data : (data.trash || [
        ...(data.projects || []).map(p => ({...p, type:'project'})),
        ...(data.tasks || []).map(t => ({...t, type:'task'})),
        ...(data.documents || []).map(d => ({...d, type:'document'})),
        ...(data.suppliers || []).map(s => ({...s, type:'supplier'}))
      ]);
      try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('darc_trash_cache', JSON.stringify(state.trash)); } catch (e) {}
      renderView();
      showToast(choose('تم حذف العنصر نهائياً بنجاح.', 'Item permanently deleted.'));
    } catch(e) {
      showToast(e.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      target.disabled = false;
    }
    return;
  }
  if (action === 'empty-trash') {
    if (!isAdmin() && !can('manage_trash')) {
      showToast(choose('غير مصرح لك بإفراغ سلة المهملات.', 'Permission denied to empty trash.'), true);
      return;
    }
    if (!window.confirm(choose('هل أنت متأكد تماماً من إفراغ سلة المهملات بالكامل؟ سيتم مسح كافة العناصر المحذوفة نهائياً ولا يمكن استرجاعها.', 'Are you sure you want to empty the entire recycle bin? All items will be permanently erased.'))) return;
    try {
      await api('/api/trash/empty', { method: 'DELETE' });
      state.trash = [];
      try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem('darc_trash_cache', '[]'); } catch (e) {}
      renderView();
      showToast(choose('تم إفراغ سلة المهملات بالكامل بنجاح.', 'Trash bin emptied successfully.'));
    } catch(e) { showToast(e.message, true); }
    return;
  }
  if (action === 'open-role') {
    if (!isAdmin() && !can('manage_roles')) {
      showToast(choose('غير مصرح لك بتعديل الأدوار والصلاحيات.', 'Permission denied to modify roles.'), true);
      return;
    }
    const role = state.data.roles.find((item) => item.id === target.dataset.roleId);
    if (role) {
      const { openRoleModal } = await import('../features/settings/settings.js');
      openRoleModal(role);
    }
    return;
  }
  if (action === 'delete-role') { 
    if (!isAdmin() && !can('manage_roles')) {
      showToast(choose('غير مصرح لك بحذف الأدوار.', 'Permission denied to delete roles.'), true);
      return;
    }
    if (!window.confirm(t('confirmDeleteRole'))) return; 
    
    const roleId = target.dataset.roleId;
    const originalRoles = [...(state.data.roles || [])];
    state.data.roles = state.data.roles.filter(r => r.id !== roleId);
    renderView();
    closeModal();
    
    try { 
      await api(`/api/roles/${roleId}`, { method: 'DELETE' }); 
      await refreshView(true); 
      showToast(choose('تم حذف الدور.', 'Role deleted.')); 
    } catch (error) { 
      state.data.roles = originalRoles;
      renderView();
      showToast(error.message, true); 
    } 
    return; 
  }
  if (action === 'export-csv') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    await loadAndInvokeLazyModal('export-portfolio-xls', getProjectExports, ({ exportPortfolioXLS }) => exportPortfolioXLS());
    return;
  }
  if (action === 'print-portfolio-pdf') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لطباعة التقارير.', 'You do not have permission to print reports.'), true);
      return;
    }
    await loadAndInvokeLazyModal('export-portfolio-pdf', getProjectExports, ({ exportPortfolioPDF }) => exportPortfolioPDF());
    return;
  }
  if (action === 'export-disciplines-excel') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    await loadAndInvokeLazyModal('export-disciplines-excel', getReports, ({ exportDisciplinesExcel }) => exportDisciplinesExcel());
    return;
  }
  if (action === 'export-team-workload-excel') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    await loadAndInvokeLazyModal('export-team-workload-excel', getReports, ({ exportTeamWorkloadExcel }) => exportTeamWorkloadExcel());
    return;
  }
  if (action === 'export-risks-excel') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    await loadAndInvokeLazyModal('export-risks-excel', getReports, ({ exportRisksExcel }) => exportRisksExcel());
    return;
  }
  if (action === 'export-drawings-excel') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    await loadAndInvokeLazyModal('export-drawings-excel', getReports, ({ exportDrawingsExcel }) => exportDrawingsExcel());
    return;
  }
  if (action === 'export-project') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    const projectId = target.dataset.projectId;
    await loadAndInvokeLazyModal('export-project-xls', getProjectExports, ({ exportProjectXLS }) => exportProjectXLS(projectId));
    return;
  }
  if (action === 'export-project-pdf') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    const projectId = target.dataset.projectId;
    await loadAndInvokeLazyModal('export-project-pdf', getProjectExports, ({ exportProjectPDF }) => exportProjectPDF(projectId, false));
    return;
  }
  if (action === 'export-project-client-pdf') {
    if (!can('export_reports') && !isAdmin()) {
      showToast(choose('ليس لديك صلاحية لتصدير التقارير.', 'You do not have permission to export reports.'), true);
      return;
    }
    const projectId = target.dataset.projectId;
    await loadAndInvokeLazyModal('export-project-client-pdf', getProjectExports, ({ exportProjectPDF }) => exportProjectPDF(projectId, true));
    return;
  }
  if (action === 'export-audit-xls') {
    if (!isAdmin() && !(can('view_audit_logs') && can('export_reports'))) {
      showToast(choose('ليس لديك صلاحية لتصدير سجل الرقابة.', 'You do not have permission to export audit logs.'), true);
      return;
    }
    const { exportAuditLogsXLS } = await getSettings();
    exportAuditLogsXLS();
    return;
  }
  if (action === 'print-audit-pdf') {
    if (!isAdmin() && !(can('view_audit_logs') && can('export_reports'))) {
      showToast(choose('ليس لديك صلاحية لطباعة سجل الرقابة.', 'You do not have permission to print audit logs.'), true);
      return;
    }
    const { printAuditReport } = await getSettings();
    printAuditReport();
    return;
  }
  if (action === 'load-full-audit') {
    if (!isAdmin() && !can('view_audit_logs')) {
      showToast(choose('غير مصرح لك باستعراض سجل التدقيق الكامل.', 'Permission denied to view full audit logs.'), true);
      return;
    }
    const { fetchFullAuditHistory } = await getSettings();
    fetchFullAuditHistory();
    return;
  }
  if (action === 'reset-audit-filters') {
    state.auditFilterAction = 'all';
    state.auditFilterEntity = 'all';
    state.auditFilterUser = 'all';
    state.auditSearchQuery = '';
    renderView();
    return;
  }
}

let _searchDebounceTimer = null;

export function handleInput(event) {
  const targetEl = event.target;
  if (targetEl?.hasAttribute?.('data-sup-filter') || targetEl?.hasAttribute?.('data-sup-search')) {
    getSuppliers()
      .then((m) => m.handleSuppliersInput?.(targetEl, event))
      .catch(() => {});
    return;
  }
  const dirtyTaskForm = targetEl.closest?.('#task-form');
  if (dirtyTaskForm && !TASK_HELPER_INPUT_IDS.has(targetEl.id)) {
    markTaskFormDirty(dirtyTaskForm);
  }
  if (targetEl.id === 'task-library-search') {
    const optionsEl = document.getElementById('task-library-options');
    const selectEl = document.getElementById('task-template-select');
    if (optionsEl) {
      optionsEl.innerHTML = renderLibraryDropdownHtml(state.data?.templates || [], selectEl?.value || '', targetEl.value || '');
    }
    return;
  }
  if (targetEl.id === 'primary-assignee-search') {
    renderPrimaryAssigneeDropdown(targetEl.value || '');
    return;
  }
  if (targetEl.id === 'assignee-combobox-search') {
    const val = targetEl.value.trim();
    renderTaskCollaboratorDropdown(val);
    const addExternalBtn = document.getElementById('btn-add-external-quick');
    if (addExternalBtn) {
      addExternalBtn.style.display = val.length > 1 ? 'inline-flex' : 'none';
    }
    return;
  }
  if (targetEl.id === 'task-title-ar' && dirtyTaskForm) {
    const titleEnInput = dirtyTaskForm.querySelector('#task-title-en');
    if (titleEnInput) titleEnInput.value = '';
    const headerTitle = document.getElementById('task-header-title');
    if (headerTitle) {
      const arVal = targetEl.value?.trim() || '';
      headerTitle.textContent = arVal || choose('مهمة هندسية جديدة', 'New Engineering Task');
    }
  }
  if (event.target.name === 'content' && event.target.closest('#task-comment-form')) {
    const val = event.target.value;
    const match = val.match(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/);
    const dropdown = document.getElementById('mention-dropdown');
    if (match) {
      const query = match[1].toLowerCase();
      const users = (state.data?.users || []).filter(u => u.status !== 'inactive');
      const filtered = users.filter(u => `${u.name || ''} ${u.nameEn || ''} ${u.email || ''}`.toLowerCase().includes(query));

      const matchesCollective = !query || 'all'.startsWith(query) || 'الكل'.startsWith(query) || 'everyone'.startsWith(query) || 'الجميع'.startsWith(query) || 'فريق'.startsWith(query);
      let itemsHtml = '';

      if (matchesCollective) {
        itemsHtml += `
          <div class="mention-option collective-mention" data-username="all" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);background:rgba(20,184,166,0.06);">
            <div style="width:28px;height:28px;border-radius:50%;background:var(--brand-teal);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">${icon('megaphone', 14)}</div>
            <div style="display:flex;flex-direction:column;gap:1px;text-align:start;">
              <strong style="font-size:12px;color:var(--brand-teal);">@all · ${choose('الكل / الجميع (منشن لكافة الفريق والمدير)', 'Everyone (Team & Management)')}</strong>
              <span style="font-size:10px;color:var(--muted);">${choose('إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة عبر واتساب', 'Direct WhatsApp alert to all project members & managers')}</span>
            </div>
          </div>
        `;
      }

      if (filtered.length) {
        itemsHtml += filtered.map(u => {
          const rawName = u.name || u.nameEn || u.email || 'user';
          const username = rawName.trim().split(/\s+/)[0];
          return `
            <div class="mention-option" data-username="${esc(username)}" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line);">
              ${avatar(u, 'avatar-sm')}
              <span style="font-size:12px;">${esc(choose(u.name, u.nameEn || u.name))}</span>
            </div>
          `;
        }).join('');
      }

      if (itemsHtml) {
        dropdown.innerHTML = itemsHtml;
        dropdown.style.display = 'block';
        
        const options = dropdown.querySelectorAll('.mention-option');
        options.forEach(opt => {
          opt.onclick = () => {
            const username = opt.dataset.username;
            event.target.value = val.replace(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/, `@${username} `);
            dropdown.style.display = 'none';
            event.target.focus();
          };
        });
      } else {
        dropdown.style.display = 'none';
      }
    } else {
      dropdown.style.display = 'none';
    }
  }

  if (event.target.dataset.action === 'search-trash-input') {
    state.trashQuery = event.target.value;
    const query = (event.target.value || '').trim().toLowerCase();
    const items = document.querySelectorAll('.trash-card, .trash-item, .trash-row, .table-trash tbody tr');
    if (items.length) {
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = (!query || text.includes(query)) ? '' : 'none';
      });
      return;
    }
    const cursor = event.target.selectionStart;
    clearTimeout(_searchDebounceTimer);
    _searchDebounceTimer = setTimeout(() => {
      renderView();
      const next = document.querySelector('[data-action="search-trash-input"]');
      if (next) {
        next.focus({ preventScroll: true });
        try { next.setSelectionRange(cursor, cursor); } catch (_) {}
      }
    }, 180);
    return;
  }

  if (event.target.dataset.action === 'search-audit-input') {
    state.auditSearchQuery = event.target.value;
    const query = (event.target.value || '').trim().toLowerCase();
    const rows = document.querySelectorAll('.audit-row, .table-audit tbody tr');
    if (rows.length) {
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = (!query || text.includes(query)) ? '' : 'none';
      });
      return;
    }
    const cursor = event.target.selectionStart;
    clearTimeout(_searchDebounceTimer);
    _searchDebounceTimer = setTimeout(() => {
      renderView();
      const next = document.querySelector('[data-action="search-audit-input"]');
      if (next) {
        next.focus({ preventScroll: true });
        try { next.setSelectionRange(cursor, cursor); } catch (_) {}
      }
    }, 180);
    return;
  }

  const search = event.target.dataset.search || (event.target.dataset.action === 'search-documents' ? 'documents' : null);
  if (!search) return;
  const query = (event.target.value || '').trim().toLowerCase();
  state.searches[search] = event.target.value;

  // Instant In-Place DOM Filtering unified with active tabs/project/priority filters
  if (search === 'tasks') {
    const queryNorm = normalizeArabic(query);
    const taskMap = new Map((state.data?.tasks || []).map(t => [t.id, t]));
    const cards = document.querySelectorAll('.task-card');
    cards.forEach(card => {
      const task = taskMap.get(card.dataset.taskId);
      if (task) {
        card.style.display = matchesTaskFilters(task) ? '' : 'none';
        return;
      }
      if (!queryNorm) {
        card.style.display = '';
        return;
      }
      const title = normalizeArabic(card.querySelector('h4, .task-card-title, strong')?.textContent || '');
      const code = normalizeArabic(card.querySelector('.task-code, .badge')?.textContent || '');
      const assigneeEl = card.querySelector('.task-primary-name, .task-assignee, .avatar');
      const assignee = normalizeArabic(assigneeEl?.getAttribute('title') || assigneeEl?.textContent || '');
      const match = title.includes(queryNorm) || code.includes(queryNorm) || assignee.includes(queryNorm);
      card.style.display = match ? '' : 'none';
    });
    // Update column counters smoothly
    document.querySelectorAll('.board-column').forEach(col => {
      const visibleCards = col.querySelectorAll('.task-card:not([style*="display: none"])');
      const countEl = col.querySelector('.board-count');
      if (countEl) countEl.textContent = String(visibleCards.length);
      const emptyEl = col.querySelector('.empty');
      if (emptyEl) emptyEl.style.display = visibleCards.length === 0 ? '' : 'none';
    });
    return;
  }

  if (search === 'documents') {
    const items = document.querySelectorAll('.doc-row, .documents-table tbody tr, .doc-blueprint-card');
    if (!items.length) {
      // Previously empty state (0 cards/rows rendered): fall through to debounced renderView preserving focus
      const cursor = event.target.selectionStart;
      clearTimeout(_searchDebounceTimer);
      _searchDebounceTimer = setTimeout(() => {
        renderView();
        const next = document.querySelector('[data-search="documents"], [data-action="search-documents"]');
        if (next) {
          next.focus({ preventScroll: true });
          try { next.setSelectionRange(cursor, cursor); } catch (_) {}
        }
      }, 200);
      return;
    }
    const qNorm = normalizeArabic(query);
    const docMap = new Map((state.data?.documents || []).map(d => [d.id, d]));
    const projMap = new Map((state.data?.projects || []).map(p => [p.id, p]));
    const projFilter = state.docProjectFilter || 'all';
    const statusFilter = state.docStatusFilter || 'all';
    let visibleCount = 0;
    let approvedCount = 0;
    let reviewCount = 0;

    items.forEach(item => {
      const docId = item.dataset.docId || item.querySelector('[data-doc-id]')?.dataset?.docId;
      const doc = docId ? docMap.get(docId) : null;
      let match = !qNorm || normalizeArabic(item.textContent || '').includes(qNorm);
      if (doc && match) {
        if (projFilter !== 'all' && doc.projectId !== projFilter) match = false;
        if (statusFilter !== 'all' && (doc.status || 'draft') !== statusFilter) match = false;
        if (match && qNorm) {
          const proj = projMap.get(doc.projectId);
          const hay = normalizeArabic(
            `${doc.originalName || doc.name || ''} ${proj?.code || ''} ${proj?.nameAr || ''} ${proj?.nameEn || ''} ${item.textContent || ''}`
          );
          match = hay.includes(qNorm);
        }
      }
      item.style.display = match ? '' : 'none';
      if (match) {
        visibleCount++;
        const st = doc?.status || 'draft';
        if (st === 'approved') approvedCount++;
        else if (st === 'review') reviewCount++;
      }
    });

    const statsNums = document.querySelectorAll('.documents-stats-strip strong');
    if (statsNums.length >= 2) {
      statsNums[0].textContent = String(approvedCount);
      statsNums[1].textContent = String(reviewCount);
    }
    const headerCount = document.querySelector('.page-actions .badge-pulse span');
    if (headerCount) {
      headerCount.textContent = `${visibleCount} ${choose('مخرج', 'files')}`;
    }

    const host = document.querySelector('.documents-grid, .documents-table');
    if (host) {
      let emptyBanner = document.getElementById('documents-search-empty');
      if (visibleCount === 0) {
        if (!emptyBanner) {
          emptyBanner = document.createElement('div');
          emptyBanner.id = 'documents-search-empty';
          emptyBanner.className = 'empty';
          emptyBanner.style.cssText = 'grid-column:1/-1;padding:32px 16px;text-align:center;';
          emptyBanner.innerHTML = `${icon('document', 20)}<span>${choose('لا توجد ملفات مطابقة للبحث الحالي.', 'No documents match your current search.')}</span>`;
          host.appendChild(emptyBanner);
        }
        emptyBanner.style.display = '';
      } else if (emptyBanner) {
        emptyBanner.style.display = 'none';
      }
    }
    return;
  }

  if (search === 'projects') {
    const cards = document.querySelectorAll('.project-card, .project-row');
    cards.forEach(card => {
      if (!query) {
        card.style.display = '';
        return;
      }
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
    return;
  }

  if (search === 'templates') {
    const items = document.querySelectorAll('.template-item');
    items.forEach(item => {
      if (!query) {
        item.style.display = '';
        return;
      }
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) ? '' : 'none';
    });
    return;
  }

  const cursor = event.target.selectionStart;
  clearTimeout(_searchDebounceTimer);
  _searchDebounceTimer = setTimeout(() => {
    renderView();
    const next = document.querySelector(`[data-search="${search}"], [data-action="search-documents"]`);
    if (next) {
      next.focus({ preventScroll: true });
      try { next.setSelectionRange(cursor, cursor); } catch (_) {}
    }
  }, 250);
}

export async function handleChange(event) {
  if (event.target?.hasAttribute?.('data-sup-filter') || event.target?.hasAttribute?.('data-sup-search')) {
    getSuppliers()
      .then((m) => m.handleSuppliersInput?.(event.target, event))
      .catch(() => {});
    return;
  }
  if (event.target.dataset.action === 'toggle-browser-notifications') {
    const wantsEnable = Boolean(event.target.checked);
    const { setBrowserNotificationsPref } = await getSettings();
    const isIOSNonPwa = (typeof navigator !== 'undefined' && (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)))
      && !(typeof window !== 'undefined' && ((typeof window.matchMedia === 'function' && window.matchMedia('(display-mode: standalone)').matches) || window.navigator?.standalone === true));

    if (!wantsEnable) {
      setBrowserNotificationsPref(false);
      showToast(choose('تم إيقاف إشعارات المتصفح على هذا الجهاز.', 'Browser notifications paused on this device.'));
      if (state.view === 'settings' && state.settingsSection === 'notifications') renderView();
      return;
    }

    if (isIOSNonPwa) {
      event.target.checked = false;
      showIOSNotificationGuide();
      return;
    }

    const currentPerm = (typeof window !== 'undefined' && 'Notification' in window && window.Notification)
      ? window.Notification.permission
      : 'default';

    if (currentPerm === 'denied') {
      event.target.checked = false;
      setBrowserNotificationsPref(false);
      showToast(choose('الإشعارات محظورة من إعدادات المتصفح. اسمح بها من أيقونة القفل بجانب شريط العنوان.', 'Notifications are blocked in browser settings. Allow them via the lock icon beside the address bar.'), true);
      return;
    }

    if (currentPerm === 'granted') {
      setBrowserNotificationsPref(true);
      showToast(choose('تم تفعيل إشعارات المتصفح بنجاح.', 'Browser notifications enabled on this device.'));
      if (state.view === 'settings' && state.settingsSection === 'notifications') renderView();
      return;
    }

    const res = await requestUniversalNotificationPermission();
    if (res?.status === 'granted') {
      setBrowserNotificationsPref(true);
      showToast(choose('تم تفعيل إشعارات المتصفح بنجاح!', 'Browser notifications enabled successfully!'));
      dispatchUniversalNotification({
        title: choose('فريق دارك للتصميم', 'DARC Design Team'),
        body: choose('إشعارات المتصفح والنظام تعمل بنجاح الآن على هذا الجهاز.', 'Browser & system notifications are now active on this device.'),
        icon: '/favicon.ico'
      });
    } else {
      event.target.checked = false;
      setBrowserNotificationsPref(false);
      if (res?.status === 'denied') {
        showToast(choose('تم رفض صلاحية الإشعارات من المتصفح.', 'Notification permission was denied by the browser.'), true);
      }
    }
    if (state.view === 'settings' && state.settingsSection === 'notifications') renderView();
    return;
  }
  if (event.target.dataset.action === 'filter-diagnostics-severity') {
    const { setDiagnosticsSeverityFilter } = await getDiagnostics();
    setDiagnosticsSeverityFilter(event.target.value);
    renderView();
    return;
  }
  if (event.target.dataset.action === 'filter-diagnostics-status') {
    const { setDiagnosticsStatusFilter } = await getDiagnostics();
    setDiagnosticsStatusFilter(event.target.value);
    renderView();
    return;
  }
  if (event.target.dataset.action === 'filter-diagnostics-service') {
    const { setDiagnosticsServiceFilter } = await getDiagnostics();
    setDiagnosticsServiceFilter(event.target.value);
    renderView();
    return;
  }
  if (event.target.dataset.action === 'change-doc-status' || event.target.classList.contains('doc-status-select')) {
    const selectEl = event.target;
    const docId = selectEl.dataset.docId;
    const newStatus = selectEl.value;
    if (!docId) return;
    const doc = state.data?.documents?.find(d => d.id === docId);
    const lockKey = `doc_status_${docId}`;
    if (_inFlightTaskActions.has(lockKey)) return;
    const prevStatus = doc?.status || 'draft';
    _inFlightTaskActions.add(lockKey);
    selectEl.disabled = true;
    try {
      const res = await api(`/api/documents/${encodeURIComponent(docId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus })
      });
      if (doc) {
        doc.status = res?.document?.status || newStatus;
      }
      if (res?.queued) saveOfflineBootstrap(state.data);
      await refreshView(true);
      showToast(choose('تم تحديث حالة المخطط بنجاح', 'Drawing status updated'));
    } catch (err) {
      selectEl.value = prevStatus;
      if (doc) doc.status = prevStatus;
      showToast(err.message, true);
    } finally {
      _inFlightTaskActions.delete(lockKey);
      selectEl.disabled = false;
    }
    return;
  }

  if (event.target.dataset.action === 'filter-report-project') {
    state.reportProjectFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'filter-report-timeframe') {
    state.reportTimeframe = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'doc-project-filter') {
    state.docProjectFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'doc-discipline-filter') {
    state.docDisciplineFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'doc-status-filter') {
    state.docStatusFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'doc-sort-order') {
    state.docSortOrder = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'filter-project-docs-task') {
    state.docTaskFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'filter-audit-action') {
    state.auditFilterAction = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'filter-audit-entity') {
    state.auditFilterEntity = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'filter-audit-user') {
    state.auditFilterUser = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'sort-project-tasks' || event.target.dataset.action === 'sort-my-tasks') {
    setSavedTaskSort(event.target.value);
    renderView();
    return;
  }

  if (event.target.form?.id === 'task-form' && !TASK_HELPER_INPUT_IDS.has(event.target.id)) {
    markTaskFormDirty(event.target.form);
  }

  if (event.target.name === 'templateId' && event.target.form?.id === 'task-form') {
    applyTaskTemplateSelection(event.target.form, event.target.value);
    return;
  }

  if (event.target.name === 'status' && event.target.form?.id === 'task-form') {
    syncTaskStatusUI(event.target.form, event.target.value);
    return;
  }

  if (event.target.name === 'priority' && event.target.form?.id === 'task-form') {
    syncTaskPriorityUI(event.target.form, event.target.value);
    return;
  }

  if (event.target.name === 'assigneeId' && event.target.form?.id === 'task-form') {
    syncTaskAssigneeUI(event.target.form, event.target.value);
    return;
  }

  if (event.target.id === 'task-due-date' && event.target.form?.id === 'task-form') {
    syncTaskQuickDatesActive(event.target.value);
    return;
  }

  if (event.target.id === 'task-project-select' && event.target.form?.id === 'task-form') {
    const projBadge = document.getElementById('task-header-project-badge');
    const proj = (state.data?.projects || []).find(p => p.id === event.target.value);
    if (projBadge && proj) {
      projBadge.textContent = `${proj.code} · ${choose(proj.nameAr, proj.nameEn)}`;
    }
    return;
  }

  if (event.target.dataset.action === 'task-project-filter') {
    state.taskProjectFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.dataset.action === 'task-priority-filter') {
    state.taskPriorityFilter = event.target.value;
    renderView();
    return;
  }

  if (event.target.id === 'sort-projects' || event.target.dataset?.action === 'sort-projects') {
    state.projectSort = event.target.value;
    renderView();
    return;
  }
  
  if (event.target.id === 'task-upload-input') {
    const files = event.target.files;
    if (!files || !files.length) return;
    const taskId = event.target.dataset.taskId;
    try {
      await uploadTaskFiles(files, taskId);
    } finally {
      event.target.value = '';
    }
    return;
  }

  if (event.target.id === 'user-avatar-file-input') {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      showToast(choose('حجم الصورة كبير جداً، الحد الأقصى المسموح به هو 2 ميغابايت.', 'Image is too large. Maximum allowed size is 2MB.'), true);
      event.target.value = '';
      return;
    }
    if (!file.type.startsWith('image/')) {
      showToast(choose('يرجى اختيار ملف صورة صالح (JPG, PNG, WebP).', 'Please select a valid image file (JPG, PNG, WebP).'), true);
      event.target.value = '';
      return;
    }
    try {
      showToast(choose('جاري معالجة ورفع صورتك الشخصية...', 'Processing & uploading avatar...'));
      const dataUrl = await fileToDataUrl(file, 256, 256);
      const res = await api('/api/users/me', { method: 'PATCH', body: JSON.stringify({ avatarUrl: dataUrl }) });
      if (res.user) {
        state.data.user = { ...state.data.user, ...res.user };
        const idx = (state.data.users || []).findIndex(u => u.id === state.data.user.id);
        if (idx !== -1) state.data.users[idx] = { ...state.data.users[idx], ...res.user };
      }
      event.target.value = '';
      renderApp();
      playSuccessChime();
      showToast(choose('تم تحديث صورتك الشخصية وتثبيتها بنجاح!', 'Avatar updated successfully!'));
    } catch (err) {
      event.target.value = '';
      showToast(err.message, true);
    }
    return;
  }

  if (event.target.id === 'company-logo-file-input') {
    if (!isAdmin() && !can('manage_settings')) {
      showToast(choose('غير مصرح لك بتغيير شعار الشركة.', 'Permission denied to change company logo.'), true);
      event.target.value = '';
      return;
    }
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      showToast(choose('حجم الشعار كبير جداً، الحد الأقصى هو 3 ميغابايت.', 'Logo is too large. Maximum allowed size is 3MB.'), true);
      event.target.value = '';
      return;
    }
    if (!file.type.startsWith('image/')) {
      showToast(choose('يرجى اختيار ملف صورة أو شعار صالح.', 'Please select a valid logo image file.'), true);
      event.target.value = '';
      return;
    }
    try {
      showToast(choose('جاري معالجة ورفع شعار الشركة...', 'Uploading company logo...'));
      const dataUrl = await fileToDataUrl(file, 400, 400);
      const res = await api('/api/company', { method: 'PATCH', body: JSON.stringify({ logoUrl: dataUrl }) });
      if (res.company) {
        state.data.company = { ...state.data.company, ...res.company };
        if (typeof localStorage !== 'undefined' && res.company.logoUrl) {
          const key = isDemoSession() ? 'darc_demo_company_logo' : 'darc_company_logo';
          try { localStorage.setItem(key, res.company.logoUrl); } catch (e) {}
        }
        if (state.data) saveOfflineBootstrap(state.data);
      }
      event.target.value = '';
      renderApp();
      playSuccessChime();
      showToast(choose('تم تحديث وتثبيت شعار مساحة العمل بنجاح!', 'Company logo updated successfully!'));
    } catch (err) {
      event.target.value = '';
      showToast(err.message, true);
    }
    return;
  }
}

function fileToDataUrl(file, maxWidth = 300, maxHeight = 300) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(choose('فشل قراءة ملف الصورة.', 'Failed to read image file.')));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error(choose('صيغة الصورة تالفة أو غير صالحة.', 'Corrupted or invalid image format.')));
      img.onload = () => {
        try {
          const natW = img.naturalWidth || img.width;
          const natH = img.naturalHeight || img.height;

          // 1. Guard against Image Decompression Bombs & Pixel Flood attacks
          if (natW > 4096 || natH > 4096 || (natW * natH > 16000000)) {
            reject(new Error(choose('أبعاد الصورة ضخمة جداً وغير آمنة (Pixel Flood Blocked). يرجى اختيار صورة قياسية.', 'Image dimensions too large (Pixel Flood Blocked). Please select a standard image.')));
            return;
          }

          let width = natW;
          let height = natH;
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);

          // 2. Compress to modern lightweight WebP (or JPEG fallback)
          let outputFormat = 'image/webp';
          let dataUrl = canvas.toDataURL(outputFormat, 0.82);
          if (!dataUrl.startsWith('data:image/webp')) {
            outputFormat = 'image/jpeg';
            dataUrl = canvas.toDataURL(outputFormat, 0.82);
          }

          // 3. Enforce strict Base64 payload limit to eliminate Database Bloat
          if (dataUrl.length > 180 * 1024) {
            dataUrl = canvas.toDataURL(outputFormat, 0.65);
          }

          resolve(dataUrl);
        } catch (e) {
          reject(new Error(choose('تعذر معالجة وضغط الصورة.', 'Failed to process and compress image.')));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

const SMALL_PARALLEL_UPLOAD_LIMIT_BYTES = 25 * 1024 * 1024;
const DIRECT_MAX_CHUNK_BYTES = 16 * 1024 * 1024;
const PROXY_MAX_CHUNK_BYTES = 8 * 1024 * 1024;
const SMALL_FILE_CONCURRENCY = 3;

let _preferProxyUpload = false;
let _activeUploadAbortController = null;

function createUploadAbortError(message = 'Upload cancelled') {
  const err = new Error(message);
  err.name = 'AbortError';
  return err;
}

function isAbortError(err) {
  return Boolean(err && (err.name === 'AbortError' || err.code === 'ABORT_ERR'));
}

function getUploadChunkSize(fileSize, useProxy) {
  const cap = useProxy ? PROXY_MAX_CHUNK_BYTES : DIRECT_MAX_CHUNK_BYTES;
  if (fileSize <= PROXY_MAX_CHUNK_BYTES) return fileSize;
  if (useProxy) return PROXY_MAX_CHUNK_BYTES;
  if (fileSize <= 100 * 1024 * 1024) return PROXY_MAX_CHUNK_BYTES;
  return cap;
}

function abortableSleep(ms, signal) {
  if (signal?.aborted) return Promise.reject(createUploadAbortError());
  return new Promise((resolve, reject) => {
    let timer = null;
    let onAbort = null;
    onAbort = () => {
      clearTimeout(timer);
      reject(createUploadAbortError());
    };
    timer = setTimeout(() => {
      if (signal && onAbort) signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }
  });
}

function formatUploadBytes(bytes) {
  const n = Math.max(0, Number(bytes) || 0);
  if (n >= 1024 * 1024 * 1024) {
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  }
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function formatUploadEta(etaSeconds, compact = false) {
  const sec = Math.max(0, Math.round(Number(etaSeconds) || 0));
  if (sec < 60) {
    return compact ? `${sec} s` : `${sec} ${choose('ثانية', 's')}`;
  }
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  if (compact) return `${mins}m`;
  return `${mins}:${String(rem).padStart(2, '0')} ${choose('دقيقة', 'min')}`;
}

// Helper for performing chunk upload via XMLHttpRequest with byte-level progress & abort support
function uploadChunkXHR({ url, chunk, contentRange, headers = {}, onProgress, signal = null }) {
  if (signal?.aborted) {
    return Promise.reject(createUploadAbortError());
  }
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    let settled = false;
    const onAbort = () => {
      if (!settled) {
        try { xhr.abort(); } catch (_) {}
      }
    };
    const cleanup = () => {
      settled = true;
      if (signal) {
        signal.removeEventListener('abort', onAbort);
      }
    };
    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }

    xhr.open('PUT', url, true);
    if (url.includes('/api/')) {
      xhr.withCredentials = true;
    }
    for (const [k, v] of Object.entries(headers)) {
      xhr.setRequestHeader(k, v);
    }
    if (contentRange) {
      xhr.setRequestHeader('Content-Range', contentRange);
    }
    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(e.loaded);
      };
    }
    xhr.onload = () => {
      cleanup();
      resolve({
        status: xhr.status,
        ok: xhr.status >= 200 && xhr.status < 300,
        headers: {
          get: (name) => xhr.getResponseHeader(name)
        },
        responseText: xhr.responseText,
        json: () => {
          try { return JSON.parse(xhr.responseText); } catch (e) { return {}; }
        }
      });
    };
    xhr.onabort = () => {
      cleanup();
      reject(createUploadAbortError());
    };
    xhr.onerror = () => {
      cleanup();
      reject(new Error('Network connection error'));
    };
    xhr.ontimeout = () => {
      cleanup();
      reject(new Error('Upload chunk timeout'));
    };
    xhr.timeout = 180000; // 3 minutes per chunk
    xhr.send(chunk);
  });
}

// Helper to query Google Drive for the current received range on resume
async function queryGDriveStatus(sessionUrl, fileSize, isProxy = false, signal = null) {
  if (isProxy || signal?.aborted) return null;
  try {
    const res = await uploadChunkXHR({
      url: sessionUrl,
      chunk: new Blob([]),
      contentRange: `bytes */${fileSize}`,
      signal
    });
    if (res.status === 308) {
      const range = res.headers.get('Range');
      if (range) {
        const m = range.match(/bytes=0-(\d+)/);
        if (m && m[1]) return parseInt(m[1], 10) + 1;
      }
      return 0;
    }
    if (res.ok) {
      const data = typeof res.json === 'function' ? await Promise.resolve(res.json()) : {};
      return { completed: true, data };
    }
  } catch (e) {
    if (isAbortError(e)) throw e;
  }
  return null;
}

let _floatingUploadTimeout = null;
let _floatingUploadRemoveTimeout = null;
let _activeFloatingUploadJob = null;

export function getOrCreateFloatingUploadWidget({ projectName, taskName, totalFiles, jobId = null }) {
  if (_floatingUploadTimeout) {
    clearTimeout(_floatingUploadTimeout);
    _floatingUploadTimeout = null;
  }
  if (_floatingUploadRemoveTimeout) {
    clearTimeout(_floatingUploadRemoveTimeout);
    _floatingUploadRemoveTimeout = null;
  }
  let widget = document.getElementById('floating-upload-manager');
  if (!widget) {
    widget = document.createElement('div');
    widget.id = 'floating-upload-manager';
    widget.setAttribute('dir', state.lang === 'ar' ? 'rtl' : 'ltr');
    widget.style.cssText = `
      position: fixed;
      bottom: 24px;
      inset-inline-start: 24px;
      z-index: 99999;
      width: 360px;
      max-width: calc(100vw - 48px);
      background: var(--surface);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--line);
      border-radius: var(--radius-md, 14px);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22), 0 0 0 1px var(--line);
      color: var(--ink);
      font-family: inherit;
      overflow: hidden;
      transition: transform 0.25s ease, opacity 0.25s ease;
    `;

    widget.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:var(--surface-soft);border-bottom:1px solid var(--line);">
        <div style="display:flex;align-items:center;gap:8px;">
          <span id="fum-indicator" class="toast-icon-badge upload" style="width:26px;height:26px;min-width:26px;border-radius:8px;">
            ${icon('upload', 14)}
          </span>
          <strong id="fum-header-title" style="font-size:12.5px;color:var(--ink);">${choose('رفع الملفات في الخلفية', 'Background File Upload')}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button id="fum-cancel-btn" type="button" style="background:var(--red-soft);border:1px solid var(--red);color:var(--red);cursor:pointer;padding:2px 8px;font-size:11px;font-weight:700;line-height:1.3;border-radius:6px;" title="${choose('إلغاء الرفع', 'Cancel upload')}">${choose('إلغاء', 'Cancel')}</button>
          <button id="fum-minimize-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;" title="${choose('تصغير / توسيع', 'Minimize / Expand')}">—</button>
          <button id="fum-close-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;display:none;" title="${choose('إغلاق', 'Close')}">${icon('close', 13)}</button>
        </div>
      </div>
      <div id="fum-body" style="padding:12px 14px;display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:var(--ink-soft);">
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${choose('المشروع:', 'Project:')}</span>
            <span id="fum-proj-text" style="color:var(--ink);font-weight:600;">${esc(projectName || '—')}</span>
          </div>
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${choose('المهمة:', 'Task:')}</span>
            <span id="fum-task-text" style="color:var(--ink-soft);">${esc(taskName || '—')}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
          <span id="fum-file-text" style="color:var(--ink);font-weight:600;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">...</span>
          <span id="fum-count-text" style="color:var(--muted);font-size:11px;">(1/${totalFiles})</span>
        </div>
        <div style="width:100%;height:6px;background:var(--line);border-radius:999px;overflow:hidden;">
          <div id="fum-progress-fill" style="width:0%;height:100%;background:var(--teal);border-radius:999px;transition:width 0.15s ease;"></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--ink-soft);">
          <span id="fum-pct-text" style="font-weight:700;color:var(--teal);">0%</span>
          <span id="fum-speed-text">0 MB / 0 MB</span>
          <span id="fum-eta-text" style="color:var(--muted);">—</span>
        </div>
        <div id="fum-status-badge" style="display:none;font-size:11px;padding:4px 8px;border-radius:6px;"></div>
      </div>
    `;

    document.body.appendChild(widget);

    const minBtn = widget.querySelector('#fum-minimize-btn');
    const fumBody = widget.querySelector('#fum-body');
    minBtn.addEventListener('click', () => {
      const isHidden = fumBody.style.display === 'none';
      fumBody.style.display = isHidden ? 'flex' : 'none';
      minBtn.textContent = isHidden ? '—' : '+';
    });

    const cancelBtn = widget.querySelector('#fum-cancel-btn');
    cancelBtn.addEventListener('click', () => {
      if (_activeUploadAbortController) {
        cancelBtn.disabled = true;
        cancelBtn.textContent = choose('جاري الإلغاء...', 'Cancelling...');
        _activeUploadAbortController.abort();
      }
    });

    const closeBtn = widget.querySelector('#fum-close-btn');
    closeBtn.addEventListener('click', () => {
      widget.remove();
    });
  } else {
    widget.style.opacity = '1';
    widget.style.transform = 'none';
    const projEl = widget.querySelector('#fum-proj-text');
    const taskEl = widget.querySelector('#fum-task-text');
    const indicator = widget.querySelector('#fum-indicator');
    const headerTitle = widget.querySelector('#fum-header-title');
    const cancelBtn = widget.querySelector('#fum-cancel-btn');
    const closeBtn = widget.querySelector('#fum-close-btn');
    const fill = widget.querySelector('#fum-progress-fill');
    const pctText = widget.querySelector('#fum-pct-text');
    const badge = widget.querySelector('#fum-status-badge');
    if (projEl && projectName) projEl.textContent = projectName;
    if (taskEl && taskName) taskEl.textContent = taskName;
    if (indicator) {
      indicator.className = 'toast-icon-badge upload';
      indicator.innerHTML = icon('upload', 14);
    }
    if (headerTitle) headerTitle.textContent = choose('رفع الملفات في الخلفية', 'Background File Upload');
    if (cancelBtn) {
      cancelBtn.style.display = 'inline-block';
      cancelBtn.disabled = false;
      cancelBtn.textContent = choose('إلغاء', 'Cancel');
    }
    if (closeBtn) closeBtn.style.display = 'none';
    if (fill) fill.style.width = '0%';
    if (pctText) pctText.textContent = '0%';
    if (badge) badge.style.display = 'none';
  }
  return widget;
}

export function updateFloatingUploadWidget({
  fileName,
  fileIndex,
  totalFiles,
  pct,
  loadedMB,
  fileSizeMB,
  speedMBs,
  etaText,
  statusNote,
  isError,
  isCancelled,
  isDone,
  jobId = null
}) {
  if (jobId && _activeFloatingUploadJob && jobId !== _activeFloatingUploadJob) return;
  const widget = document.getElementById('floating-upload-manager');
  if (!widget) return;

  const fileText = widget.querySelector('#fum-file-text');
  const countText = widget.querySelector('#fum-count-text');
  const fill = widget.querySelector('#fum-progress-fill');
  const pctText = widget.querySelector('#fum-pct-text');
  const speedText = widget.querySelector('#fum-speed-text');
  const etaEl = widget.querySelector('#fum-eta-text');
  const badge = widget.querySelector('#fum-status-badge');
  const indicator = widget.querySelector('#fum-indicator');
  const headerTitle = widget.querySelector('#fum-header-title');
  const cancelBtn = widget.querySelector('#fum-cancel-btn');
  const closeBtn = widget.querySelector('#fum-close-btn');

  if (fileName && fileText) fileText.textContent = fileName;
  if (countText && fileIndex && totalFiles) countText.textContent = `(${fileIndex}/${totalFiles})`;
  if (fill && typeof pct === 'number') fill.style.width = `${pct}%`;
  if (pctText && typeof pct === 'number') pctText.textContent = `${pct}%`;
  if (speedText && loadedMB !== undefined && fileSizeMB !== undefined) {
    speedText.textContent = `${loadedMB} / ${fileSizeMB} • ${speedMBs || '0.0'} MB/s`;
  }
  if (etaEl && etaText) etaEl.textContent = `${choose('متبقي:', 'ETA:')} ${etaText}`;

  if (statusNote && badge) {
    badge.style.display = 'block';
    badge.textContent = statusNote;
    badge.style.background = isError ? 'var(--red-soft)' : 'var(--amber-soft)';
    badge.style.color = isError ? 'var(--red)' : 'var(--amber)';
    badge.style.border = isError ? '1px solid var(--red)' : '1px solid var(--amber)';
  } else if (!isError && !isDone && !isCancelled && badge) {
    badge.style.display = 'none';
  }

  if (isDone) {
    if (indicator) {
      indicator.className = 'toast-icon-badge success';
      indicator.innerHTML = icon('check', 14);
    }
    if (headerTitle) headerTitle.textContent = choose('اكتمل الرفع بنجاح!', 'Upload Complete!');
    if (pctText) pctText.textContent = '100%';
    if (fill) fill.style.width = '100%';
    if (cancelBtn) cancelBtn.style.display = 'none';
    if (closeBtn) closeBtn.style.display = 'inline-block';
    if (badge) {
      badge.style.display = 'block';
      badge.style.background = 'var(--mint)';
      badge.style.color = 'var(--teal-dark)';
      badge.style.border = '1px solid var(--mint-strong)';
      badge.textContent = choose('تم التوثيق والرفع إلى الخادم بنجاح.', 'Document saved & uploaded to server.');
    }
    _floatingUploadTimeout = setTimeout(() => {
      if (widget && widget.parentNode) {
        widget.style.opacity = '0';
        widget.style.transform = 'translateY(12px)';
        _floatingUploadRemoveTimeout = setTimeout(() => {
          _floatingUploadRemoveTimeout = null;
          widget.remove();
        }, 300);
      }
    }, 4500);
  } else if (isCancelled) {
    if (indicator) {
      indicator.className = 'toast-icon-badge warning';
      indicator.innerHTML = icon('alert', 14);
    }
    if (headerTitle) headerTitle.textContent = choose('تم إلغاء الرفع', 'Upload Cancelled');
    if (cancelBtn) cancelBtn.style.display = 'none';
    if (closeBtn) closeBtn.style.display = 'inline-block';
  } else if (isError) {
    if (indicator) {
      indicator.className = 'toast-icon-badge error';
      indicator.innerHTML = icon('alert', 14);
    }
    if (headerTitle) headerTitle.textContent = choose('فشل في الرفع', 'Upload Failed');
    if (cancelBtn) cancelBtn.style.display = 'none';
    if (closeBtn) closeBtn.style.display = 'inline-block';
  }
}

export async function uploadTaskFiles(files, taskId) {
  if (!files || !files.length || !taskId) return;
  const task = state.data?.tasks?.find(t => t.id === taskId);
  return uploadDirectFiles({
    files,
    taskId,
    projectId: task?.projectId,
    status: 'draft',
    isTaskModal: true
  });
}

function registerConfirmedUploadedDoc(savedDoc, file) {
  if (!savedDoc || !savedDoc.id) return;
  state.data = state.data || {};
  state.data.documents = Array.isArray(state.data.documents) ? state.data.documents : [];
  const existingIdx = state.data.documents.findIndex(d => d.id === savedDoc.id);
  if (existingIdx !== -1) {
    state.data.documents[existingIdx] = { ...state.data.documents[existingIdx], ...savedDoc };
  } else {
    state.data.documents.unshift(savedDoc);
  }
  invalidateBootstrapEtag();
  if (typeof window !== 'undefined' && window.__docBlobCache && file) {
    const fileName = file.name || savedDoc.originalName || '';
    const fileType = file.type || savedDoc.mimeType || '';
    const fileSize = file.size ?? savedDoc.size ?? 0;
    if (isCacheablePreviewBlob(fileName, fileType, fileSize)) {
      try {
        const localBlobUrl = URL.createObjectURL(file);
        window.__docBlobCache.set(savedDoc.id, localBlobUrl, fileSize);
      } catch (_) {}
    }
  }
}

export async function uploadDirectFiles({ files, projectId = null, taskId = null, discipline = 'عام', status = 'draft', isTaskModal = false }) {
  if (!files || !files.length) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    showToast(choose('لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.', 'Cannot upload drawings or files while offline. Please connect to the internet first.'), true);
    return;
  }
  const task = taskId ? state.data?.tasks?.find(t => t.id === taskId) : null;
  if (task && !canUserUploadToTask(task)) {
    showToast(choose('ليس لديك صلاحية لرفع أو إرفاق ملفات في هذه المهمة.', 'You do not have permission to attach files to this task.'), true);
    return;
  }
  if (!task && !isAdmin() && !can('upload_documents') && !can('edit_tasks')) {
    showToast(choose('ليس لديك صلاحية لرفع المخططات والملفات.', 'You do not have permission to upload documents.'), true);
    return;
  }
  const targetProjectId = projectId || task?.projectId;
  const project = targetProjectId ? state.data?.projects?.find(p => p.id === targetProjectId) : null;
  const existingDocs = state.data?.documents ? state.data.documents.filter(d => (!d.deletedAt && !d.deleted_at) && (taskId ? (d.taskId || d.task_id) === taskId : d.projectId === targetProjectId)) : [];

  const projName = project ? (project.nameEn || project.nameAr || 'Project') : 'Project';
  const taskName = task ? (task.titleEn || task.titleAr || 'General') : (discipline || 'General');
  const displayProjName = project ? choose(project.nameAr, project.nameEn || project.nameAr) : 'Project';
  const displayTaskName = task ? choose(task.titleAr, task.titleEn || task.titleAr) : (discipline || 'General');

  const nextVersions = {};
  const getNextVersion = (safeBase, ext) => {
    const key = `${(safeBase || '').toLowerCase()}|${(ext || '').toLowerCase()}`;
    if (nextVersions[key] !== undefined) {
      nextVersions[key] += 1;
      return nextVersions[key];
    }
    let maxV = 0;
    const baseNeedle = (safeBase || '').toLowerCase();
    existingDocs.forEach(d => {
      const orig = (d.originalName || '').toLowerCase();
      if (orig.endsWith(ext) && (!baseNeedle || orig.includes(baseNeedle))) {
        const match = orig.match(/_v(\d+)\./);
        if (match && parseInt(match[1], 10) > maxV) maxV = parseInt(match[1], 10);
      }
    });
    nextVersions[key] = maxV + 1;
    return nextVersions[key];
  };

  const isSameTaskModalOpen = () => {
    if (!isTaskModal || !taskId) return false;
    const dz = document.getElementById('task-dropzone');
    const inp = document.getElementById('task-upload-input');
    return (dz?.dataset?.taskId === taskId) || (inp?.dataset?.taskId === taskId);
  };

  const progressContainer = isSameTaskModalOpen() ? document.getElementById('upload-progress-container') : null;
  const dropzone = isSameTaskModalOpen() ? document.getElementById('task-dropzone') : null;

  if (progressContainer) progressContainer.style.display = 'block';
  if (dropzone) dropzone.style.pointerEvents = 'none';

  const uploadJobId = Symbol('uploadJob');
  _activeFloatingUploadJob = uploadJobId;

  // Initialize Persistent Floating Upload Widget on document.body
  getOrCreateFloatingUploadWidget({
    projectName: displayProjName,
    taskName: displayTaskName,
    totalFiles: files.length,
    jobId: uploadJobId
  });

  // Screen WakeLock & Tab Close Protection for large engineering files
  let wakeLock = null;
  const preventTabClose = (e) => {
    e.preventDefault();
    e.returnValue = choose('جاري رفع ملفات هندسية كبيرة. مغادرة الصفحة ستوقف الرفع.', 'Uploading large engineering files. Leaving will abort upload.');
    return e.returnValue;
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', preventTabClose);
    if ('wakeLock' in navigator) {
      try { navigator.wakeLock.request('screen').then(wl => { wakeLock = wl; }).catch(() => {}); } catch (e) {}
    }
  }

  const isDemo = Boolean(
    state.data?.isDemo ||
    state.data?.user?.id === 'usr_demo' ||
    (typeof localStorage !== 'undefined' && localStorage.getItem('darc_user_id') === 'usr_demo')
  );
  const maxFileBytes = isDemo ? (10 * 1024 * 1024) : (10 * 1024 * 1024 * 1024);

  const sanitizePart = (s) => (s || '').replace(/[/\\:*?"<>|\x00-\x1f\x7f-\x9f\u202A-\u202E\u2066-\u2069]/g, '-').replace(/\s+/g, '_').trim();
  const safeProj = sanitizePart(projName) || 'Project';
  const safeTask = sanitizePart(taskName) || 'General';

  const validEntries = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    if (!file.size || file.size === 0) {
      showToast(choose(`الملف "${file.name}" فارغ لا يحتوي على بيانات.`, `File "${file.name}" is empty.`), true);
      continue;
    }
    if (file.size > maxFileBytes) {
      const limitLabel = isDemo ? '10MB' : '10GB';
      showToast(choose(`حجم الملف "${file.name}" يتجاوز الحد الأقصى المسموح (${limitLabel}).`, `File "${file.name}" exceeds ${limitLabel} limit.`), true);
      continue;
    }
    if (isDangerousClientFile(file)) {
      showToast(choose(`صيغة الملف "${file.name}" غير مسموح بها لأسباب أمنية.`, `File type for "${file.name}" is not permitted for security reasons.`), true);
      continue;
    }
    const lastDot = file.name.lastIndexOf('.');
    const ext = lastDot !== -1 ? file.name.substring(lastDot).toLowerCase() : '';
    const baseName = lastDot !== -1 ? file.name.substring(0, lastDot) : file.name;
    const safeBase = sanitizePart(baseName) || 'Drawing';
    const v = getNextVersion(safeBase, ext);
    validEntries.push({
      index: validEntries.length,
      file,
      compiledName: `${safeProj}_${safeTask}_${safeBase}_v${v}${ext}`
    });
  }

  const batchAbortController = typeof AbortController !== 'undefined' ? new AbortController() : { signal: { aborted: false }, abort() { this.signal.aborted = true; } };
  _activeUploadAbortController = batchAbortController;

  const syncUploadedDocumentsUI = () => {
    renderView(true);
    if (isSameTaskModalOpen() && taskId) {
      const updatedTask = state.data?.tasks?.find(t => t.id === taskId);
      const docListEl = document.getElementById('task-documents-list');
      if (docListEl && updatedTask) {
        docListEl.innerHTML = renderTaskDocuments(updatedTask);
      }
      updateTaskSideCounts(taskId);
    }
  };

  try {
    if (!validEntries.length) {
      updateFloatingUploadWidget({
        jobId: uploadJobId,
        isError: true,
        statusNote: choose('لم يتم رفع أي ملف.', 'No valid files were uploaded.')
      });
      return;
    }

    const totalBatchBytes = validEntries.reduce((sum, entry) => sum + entry.file.size, 0);
    const totalBatchSizeFormatted = formatUploadBytes(totalBatchBytes);
    const uploadedBytesByIndex = new Array(validEntries.length).fill(0);
    let completedCount = 0;
    let emaBps = 0;
    let lastTickTime = Date.now();
    let lastTickBytes = 0;
    let lastUiRenderTime = 0;

    const reportBatchProgress = ({ activeFileName = null, statusNote = null, force = false } = {}) => {
      const now = Date.now();
      const batchUploaded = uploadedBytesByIndex.reduce((sum, b, idx) => sum + Math.min(b, validEntries[idx].file.size), 0);
      const dtSec = (now - lastTickTime) / 1000;
      const dBytes = batchUploaded - lastTickBytes;
      if (dtSec >= 0.25 && dBytes > 0) {
        const instantBps = dBytes / dtSec;
        emaBps = emaBps > 0 ? (0.3 * instantBps + 0.7 * emaBps) : instantBps;
        lastTickTime = now;
        lastTickBytes = batchUploaded;
      }
      if (!force && !statusNote && now - lastUiRenderTime < 120) return;
      lastUiRenderTime = now;

      const pct = Math.min(100, Math.round((batchUploaded / Math.max(totalBatchBytes, 1)) * 100));
      const loadedFormatted = formatUploadBytes(batchUploaded);
      const effectiveBps = emaBps > 0 ? emaBps : (batchUploaded / Math.max((now - lastTickTime) / 1000, 0.25));
      const speedMBs = (Math.max(effectiveBps, 0) / (1024 * 1024)).toFixed(1);
      const remainingBytes = Math.max(0, totalBatchBytes - batchUploaded);
      const hasSpeedSample = effectiveBps > 1;
      const etaSeconds = hasSpeedSample ? Math.round(remainingBytes / effectiveBps) : 0;
      const modalEta = hasSpeedSample ? formatUploadEta(etaSeconds, false) : '...';
      const widgetEta = hasSpeedSample ? formatUploadEta(etaSeconds, true) : '...';
      const displayCount = Math.min(validEntries.length, completedCount + 1);

      if (isSameTaskModalOpen()) {
        const bar = document.getElementById('upload-progress-bar');
        const pPercent = document.getElementById('upload-progress-percent');
        const pText = document.getElementById('upload-progress-text');
        const pContainer = document.getElementById('upload-progress-container');
        if (pContainer) pContainer.style.display = 'block';
        if (bar) bar.style.width = `${pct}%`;
        if (pPercent) pPercent.textContent = `${pct}%`;
        if (pText) {
          const labelName = activeFileName || validEntries[Math.min(completedCount, validEntries.length - 1)]?.file?.name || '';
          pText.textContent = `${choose('رفع إلى الخادم', 'Uploading to server')} (${displayCount}/${validEntries.length}): ${labelName} — ${loadedFormatted} / ${totalBatchSizeFormatted} (${pct}%) • ${speedMBs} MB/s • ${choose('متبقي:', 'ETA:')} ${modalEta}`;
        }
      }

      updateFloatingUploadWidget({
        jobId: uploadJobId,
        fileName: activeFileName || validEntries[Math.min(completedCount, validEntries.length - 1)]?.file?.name,
        fileIndex: displayCount,
        totalFiles: validEntries.length,
        pct,
        loadedMB: loadedFormatted,
        fileSizeMB: totalBatchSizeFormatted,
        speedMBs,
        etaText: widgetEta,
        statusNote
      });
    };

    reportBatchProgress({
      activeFileName: validEntries[0].file.name,
      statusNote: isDemo
        ? choose('جاري توثيق الملفات في بيئة العرض...', 'Registering demo files...')
        : choose('بدء جلسة الرفع المستأنف...', 'Starting resumable session...'),
      force: true
    });

    const uploadSingleFile = async (entry) => {
      const { file, index, compiledName } = entry;
      if (batchAbortController.signal.aborted) {
        throw createUploadAbortError();
      }

      const finalizeDemoEntry = async () => {
        const finDemo = await api('/api/documents/finalize', {
          method: 'POST',
          signal: batchAbortController.signal,
          body: JSON.stringify({
            driveFileId: `demo_${Date.now()}_${index}`,
            projectId: targetProjectId,
            taskId,
            compiledName,
            mimeType: file.type || 'application/octet-stream',
            size: file.size,
            status
          })
        });
        const demoDoc = finDemo?.document;
        if (!demoDoc || !demoDoc.id) {
          throw new Error(choose('فشل حفظ المستند في بيئة العرض.', 'Failed to register demo document.'));
        }
        uploadedBytesByIndex[index] = file.size;
        completedCount++;
        registerConfirmedUploadedDoc(demoDoc, file);
        syncUploadedDocumentsUI();
        reportBatchProgress({ activeFileName: file.name, force: true });
      };

      // Demo sandbox fast-path: skip /api/documents/session completely and register directly via /finalize
      if (isDemo) {
        await finalizeDemoEntry();
        return;
      }

      // 1. Request Resumable Session with Google Drive (skip cross-tab broadcast churn)
      const sessionData = await api('/api/documents/session', {
        method: 'POST',
        signal: batchAbortController.signal,
        skipCrossTabBroadcast: true,
        skipBootstrapInvalidation: true,
        body: JSON.stringify({
          compiledName,
          mimeType: file.type || 'application/octet-stream',
          projectId: targetProjectId,
          taskId,
          size: file.size
        })
      });
      if (sessionData?.isDemo) {
        await finalizeDemoEntry();
        return;
      }

      const sessionUrl = sessionData?.sessionUrl;
      const uploadToken = sessionData?.uploadToken || '';
      if (!sessionUrl) {
        throw new Error(choose('تعذر إنشاء جلسة رفع على الخادم.', 'Failed to create upload session.'));
      }

      // 2. Stream Chunks (Direct to Drive up to 16 MiB; Proxy fallback capped at 8 MiB)
      let offset = 0;
      let driveFileId = null;
      let uploadedDoc = null;
      let fallbackToProxy = _preferProxyUpload;

      while (offset < file.size) {
        if (batchAbortController.signal.aborted) {
          throw createUploadAbortError();
        }
        let chunkRetries = 0;
        let chunkSuccess = false;

        while (!chunkSuccess && chunkRetries < 5) {
          if (batchAbortController.signal.aborted) {
            throw createUploadAbortError();
          }
          try {
            let res;
            if (!fallbackToProxy) {
              const directEnd = Math.min(offset + getUploadChunkSize(file.size, false), file.size);
              const directChunk = file.slice(offset, directEnd);
              const directRange = `bytes ${offset}-${directEnd - 1}/${file.size}`;
              try {
                res = await uploadChunkXHR({
                  url: sessionUrl,
                  chunk: directChunk,
                  contentRange: directRange,
                  headers: {},
                  signal: batchAbortController.signal,
                  onProgress: (loaded) => {
                    uploadedBytesByIndex[index] = Math.min(file.size, offset + loaded);
                    reportBatchProgress({ activeFileName: file.name });
                  }
                });
              } catch (netErr) {
                if (isAbortError(netErr)) throw netErr;
                console.warn('[Upload] Direct GDrive upload failed, trying backend proxy:', netErr.message);
                fallbackToProxy = true;
                if (typeof navigator === 'undefined' || navigator.onLine !== false) {
                  _preferProxyUpload = true;
                }
              }
            }

            if (fallbackToProxy) {
              const proxyEnd = Math.min(offset + getUploadChunkSize(file.size, true), file.size);
              const proxyChunk = file.slice(offset, proxyEnd);
              const proxyRange = `bytes ${offset}-${proxyEnd - 1}/${file.size}`;
              const docMeta = { projectId: targetProjectId, taskId, compiledName, mimeType: file.type, size: file.size, status };
              const proxyHeaders = {
                'x-session-url': sessionUrl,
                'x-doc-meta': encodeURIComponent(JSON.stringify(docMeta))
              };
              if (uploadToken) {
                proxyHeaders['x-upload-token'] = uploadToken;
              }
              res = await uploadChunkXHR({
                url: `${API_BASE}/api/documents/chunk`,
                chunk: proxyChunk,
                contentRange: proxyRange,
                headers: proxyHeaders,
                signal: batchAbortController.signal,
                onProgress: (loaded) => {
                  uploadedBytesByIndex[index] = Math.min(file.size, offset + loaded);
                  reportBatchProgress({ activeFileName: file.name });
                }
              });
            }

            const sentEnd = Math.min(offset + getUploadChunkSize(file.size, fallbackToProxy), file.size);
            if (res.status === 308) {
              const rangeHeader = res.headers.get('Range');
              if (rangeHeader) {
                const match = rangeHeader.match(/bytes=0-(\d+)/);
                offset = match && match[1] ? parseInt(match[1], 10) + 1 : sentEnd;
              } else {
                offset = sentEnd;
              }
              uploadedBytesByIndex[index] = offset;
              reportBatchProgress({ activeFileName: file.name });
              chunkSuccess = true;
            } else if (res.ok) {
              const driveData = typeof res.json === 'function' ? await Promise.resolve(res.json()) : {};
              driveFileId = driveData.id || driveData.document?.id || null;
              if (driveData.document?.id) uploadedDoc = driveData.document;
              uploadedBytesByIndex[index] = file.size;
              offset = file.size;
              chunkSuccess = true;
              break;
            } else {
              const httpErr = new Error(`Upload returned status ${res.status}`);
              httpErr.status = res.status;
              if (res.status >= 400 && res.status < 500 && res.status !== 408 && res.status !== 429) {
                httpErr.nonRetryable = true;
              }
              throw httpErr;
            }
          } catch (chunkErr) {
            if (isAbortError(chunkErr) || chunkErr.nonRetryable || batchAbortController.signal.aborted) {
              throw chunkErr;
            }
            chunkRetries++;
            reportBatchProgress({
              activeFileName: file.name,
              statusNote: `${choose('إعادة المحاولة', 'Retrying')} (${chunkRetries}/5)...`,
              force: true
            });
            if (chunkRetries >= 5) {
              throw new Error(`${choose('فشل الرفع بعد محاولات متعددة', 'Upload failed after multiple retries')}: ${chunkErr.message}`);
            }

            await abortableSleep(1000 * Math.pow(2, chunkRetries - 1), batchAbortController.signal);

            const statusCheck = await queryGDriveStatus(sessionUrl, file.size, fallbackToProxy, batchAbortController.signal);
            if (typeof statusCheck === 'number' && statusCheck > offset) {
              offset = statusCheck;
              uploadedBytesByIndex[index] = offset;
              reportBatchProgress({ activeFileName: file.name, force: true });
              break;
            } else if (statusCheck && statusCheck.completed) {
              driveFileId = statusCheck.data?.id || statusCheck.data?.document?.id || null;
              if (statusCheck.data?.document?.id) uploadedDoc = statusCheck.data.document;
              uploadedBytesByIndex[index] = file.size;
              offset = file.size;
              chunkSuccess = true;
              break;
            }
          }
        }
      }

      // 3. Finalize in Supabase (required unless PUT /chunk already persisted doc_*)
      if (driveFileId && !String(driveFileId).startsWith('doc_')) {
        const finRes = await api('/api/documents/finalize', {
          method: 'POST',
          signal: batchAbortController.signal,
          ...(uploadToken ? { headers: { 'x-upload-token': uploadToken } } : {}),
          body: JSON.stringify({
            driveFileId,
            projectId: targetProjectId,
            taskId,
            compiledName,
            mimeType: file.type,
            size: file.size,
            status,
            sessionUrl,
            ...(uploadToken ? { uploadToken } : {})
          })
        });
        if (finRes?.document?.id) {
          uploadedDoc = finRes.document;
        }
      }

      if (!uploadedDoc || !uploadedDoc.id) {
        throw new Error(choose('تعذر تأكيد حفظ المستند على الخادم.', 'Could not verify saved document record on server.'));
      }
      uploadedBytesByIndex[index] = file.size;
      completedCount++;
      registerConfirmedUploadedDoc(uploadedDoc, file);
      syncUploadedDocumentsUI();
      reportBatchProgress({ activeFileName: file.name, force: true });
    };

    const smallOrMediumEntries = validEntries.filter(e => e.file.size <= SMALL_PARALLEL_UPLOAD_LIMIT_BYTES);
    const largeEntries = validEntries.filter(e => e.file.size > SMALL_PARALLEL_UPLOAD_LIMIT_BYTES);

    if (smallOrMediumEntries.length > 0) {
      let nextSmallIdx = 0;
      const workerCount = Math.min(SMALL_FILE_CONCURRENCY, smallOrMediumEntries.length);
      const workers = Array.from({ length: workerCount }, async () => {
        while (nextSmallIdx < smallOrMediumEntries.length) {
          if (batchAbortController.signal.aborted) {
            throw createUploadAbortError();
          }
          const idx = nextSmallIdx++;
          await uploadSingleFile(smallOrMediumEntries[idx]);
        }
      });
      await Promise.all(workers);
    }

    for (const largeEntry of largeEntries) {
      if (batchAbortController.signal.aborted) {
        throw createUploadAbortError();
      }
      await uploadSingleFile(largeEntry);
    }

    // Play success luxury chime
    playSuccessChime();

    // Mark floating widget as done
    updateFloatingUploadWidget({
      jobId: uploadJobId,
      fileIndex: validEntries.length,
      totalFiles: validEntries.length,
      pct: 100,
      loadedMB: totalBatchSizeFormatted,
      fileSizeMB: totalBatchSizeFormatted,
      isDone: true
    });

    showToast(choose('تم رفع المخطط وتوثيقه بنجاح إلى الخادم', 'Drawing uploaded & registered successfully'), 'upload');
  } catch (err) {
    if (!batchAbortController.signal.aborted && typeof batchAbortController.abort === 'function') {
      batchAbortController.abort();
    }
    if (isAbortError(err)) {
      const cancelMsg = choose('تم إلغاء عملية الرفع.', 'Upload cancelled.');
      updateFloatingUploadWidget({
        jobId: uploadJobId,
        isCancelled: true,
        statusNote: cancelMsg
      });
      showToast(cancelMsg);
    } else {
      updateFloatingUploadWidget({
        jobId: uploadJobId,
        isError: true,
        statusNote: err.message
      });
      showToast(err.message, true);
    }
  } finally {
    if (_activeUploadAbortController === batchAbortController) {
      _activeUploadAbortController = null;
    }
    if (_activeFloatingUploadJob === uploadJobId) {
      _activeFloatingUploadJob = null;
    }
    if (typeof window !== 'undefined') {
      window.removeEventListener('beforeunload', preventTabClose);
    }
    if (wakeLock) {
      try { wakeLock.release(); } catch (e) {}
      wakeLock = null;
    }
    if (isSameTaskModalOpen()) {
      const pContainer = document.getElementById('upload-progress-container');
      const bar = document.getElementById('upload-progress-bar');
      const dz = document.getElementById('task-dropzone');
      if (pContainer) pContainer.style.display = 'none';
      if (bar) bar.style.width = '0%';
      if (dz) dz.style.pointerEvents = 'auto';
      const input = document.getElementById('task-upload-input');
      if (input) input.value = '';
    }
  }
}

// Global Drag & Drop handler for task dropzone & Window-level File Drop Navigation Shield
function bindDropzoneListeners() {
  if (typeof window === 'undefined' || window._taskDropzoneListenersSet) return;
  window._taskDropzoneListenersSet = true;

  // Window-level shield: Prevent accidental browser navigation when a file is dropped outside dropzones
  window.addEventListener('dragover', (e) => {
    const el = (e.target instanceof Element) ? e.target : e.target?.parentElement;
    if (!el || !el.closest('#task-dropzone, #drawing-dropzone')) {
      e.preventDefault();
    }
  });
  window.addEventListener('drop', (e) => {
    const el = (e.target instanceof Element) ? e.target : e.target?.parentElement;
    if (!el || !el.closest('#task-dropzone, #drawing-dropzone, .task-card')) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragover', (e) => {
    const el = (e.target instanceof Element) ? e.target : e.target?.parentElement;
    if (!el) return;
    const dropzone = el.closest('#task-dropzone');
    if (dropzone) {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--brand-teal)';
      dropzone.style.background = 'var(--teal-soft)';
      return;
    }
    const taskCard = el.closest('.task-card');
    if (taskCard && e.dataTransfer?.types?.includes('Files')) {
      const taskId = taskCard.dataset.taskId;
      const task = taskId ? (state.data?.tasks || []).find(t => t.id === taskId) : null;
      if (!task || !canUserUploadToTask(task)) {
        e.dataTransfer.dropEffect = 'none';
        return;
      }
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      document.querySelectorAll('.task-card.is-file-drag-over').forEach(cardEl => {
        if (cardEl !== taskCard) cardEl.classList.remove('is-file-drag-over');
      });
      taskCard.classList.add('is-file-drag-over');
    }
  });

  document.addEventListener('dragleave', (e) => {
    const el = (e.target instanceof Element) ? e.target : e.target?.parentElement;
    if (!el) return;
    const dropzone = el.closest('#task-dropzone');
    if (dropzone) {
      dropzone.style.borderColor = 'var(--border)';
      dropzone.style.background = 'var(--surface-soft)';
      return;
    }
    const taskCard = el.closest('.task-card');
    if (taskCard) {
      const rel = e.relatedTarget;
      if (!rel || !taskCard.contains(rel)) {
        taskCard.classList.remove('is-file-drag-over');
      }
    }
  });

  document.addEventListener('drop', (e) => {
    const el = (e.target instanceof Element) ? e.target : e.target?.parentElement;
    if (!el) return;
    const dropzone = el.closest('#task-dropzone');
    if (dropzone) {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--border)';
      dropzone.style.background = 'var(--surface-soft)';
      const taskId = dropzone.dataset.taskId;
      const task = taskId ? (state.data?.tasks || []).find(t => t.id === taskId) : null;
      if (task && !canUserUploadToTask(task)) {
        showToast(choose('ليس لديك صلاحية لإرفاق ملفات في هذه المهمة.', 'You do not have permission to attach files to this task.'), true);
        return;
      }
      const files = e.dataTransfer?.files;
      if (files && files.length) {
        uploadTaskFiles(files, taskId);
      }
      return;
    }
    const taskCard = el.closest('.task-card');
    if (taskCard && e.dataTransfer?.files?.length) {
      e.preventDefault();
      taskCard.classList.remove('is-file-drag-over');
      const taskId = taskCard.dataset.taskId;
      const task = (state.data?.tasks || []).find(t => t.id === taskId);
      if (!task) return;

      if (!canUserUploadToTask(task)) {
        return showToast(choose('ليس لديك صلاحية لإرفاق ملفات في هذه المهمة أو المشروع.', 'You do not have permission to attach files to this task.'), true);
      }
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        return showToast(choose('لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.', 'Cannot upload drawings or files while offline. Please connect to the internet first.'), true);
      }

      const rawFiles = Array.from(e.dataTransfer.files);
      const cleanFiles = [];
      let blockedCount = 0;

      for (const f of rawFiles) {
        if (isDangerousClientFile(f)) {
          blockedCount++;
        } else {
          cleanFiles.push(f);
        }
      }

      if (blockedCount > 0) {
        showToast(choose(`تم حظر ${blockedCount} ملف(ات) غير مصرح بها لأسباب أمنية.`, `Blocked ${blockedCount} file(s) for security reasons.`), true);
      }

      if (cleanFiles.length > 0) {
        showToast(choose(`جاري رفع ${cleanFiles.length} ملف(ات) وإرفاقها بالمهمة...`, `Uploading ${cleanFiles.length} file(s) to task...`));
        uploadDirectFiles({
          files: cleanFiles,
          projectId: task.projectId,
          taskId: taskId,
          discipline: choose(task.categoryAr, task.categoryEn || task.categoryAr) || 'عام',
          status: 'draft',
          isTaskModal: false
        });
      }
    }
  });
}

export function bindSystemThemeListener() {
  if (typeof window !== 'undefined' && window.matchMedia && !window._darcThemeListenerBound) {
    window._darcThemeListenerBound = true;
    try {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        try {
          const explicit = localStorage.getItem('darc-theme');
          if (!explicit) {
            state.theme = e.matches ? 'dark' : 'light';
            document.documentElement.dataset.theme = state.theme;
            const themeBtn = document.querySelector('[data-action="toggle-theme"]');
            if (themeBtn) themeBtn.innerHTML = icon(state.theme === 'dark' ? 'sun' : 'moon', 18);
          }
        } catch (err) {}
      });
    } catch (err) {}
  }
}

export function hydrateWorkspacePreferences() {
  savePreferencesCookies({ theme: state.theme, lang: state.lang });
  try {
    const userCal = state.data?.user?.customFields?.calendarSystem;
    if (userCal) {
      state.calendarSystem = userCal;
      localStorage.setItem('darc_calendar_system', userCal);
    } else {
      state.calendarSystem = localStorage.getItem('darc_calendar_system') || state.calendarSystem || 'gregorian';
    }
  } catch (e) {}
  if (typeof navigator !== 'undefined' && navigator.onLine && state.data?.user && getPendingMutations().length > 0) {
    syncPendingMutations(api).catch(() => {});
  }
}

export async function init() {
  hydrateWorkspacePreferences();
  bindSystemThemeListener();

  if (typeof localStorage !== 'undefined' && localStorage.getItem(PENDING_LOGOUT_KEY) && typeof navigator !== 'undefined' && navigator.onLine) {
    await flushPendingLogout();
  }

  const rawHash = typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';
  const rawSearch = typeof window !== 'undefined' ? (window.location.search || '') : '';
  const authRoute = resolveAuthHashRoute(rawHash, rawSearch);
  const hasActiveSession = hasSessionIndicator() && !(typeof localStorage !== 'undefined' && localStorage.getItem(PENDING_LOGOUT_KEY));
  if (authRoute?.mode === 'activate') return renderActivation(authRoute.token);
  if (authRoute?.mode === 'reset') return renderResetPassword(authRoute.token);
  if (authRoute?.mode === 'forgot' && !hasActiveSession) return renderLogin('', 'forgot');
  if (authRoute?.mode === 'login' && !hasActiveSession) return renderLogin();

  // Zero-Trust Session Verification: If session cookie indicator is absent (or offline logout is pending),
  // immediately purge stale offline tokens, state, or ghost caches and render login.
  if (!hasActiveSession) {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('darc_user_id');
    }
    try { clearOfflineBootstrap(); } catch (e) {}
    state.data = null;
    state.view = 'login';
    if (typeof history !== 'undefined' && history.replaceState) {
      history.replaceState(null, '', '#login');
    } else if (typeof window !== 'undefined') {
      window.location.hash = '#login';
    }
    renderLogin();
    return;
  }

  // Restore route from hash or session storage on refresh BEFORE initial paint
  let pendingDeepLinkTaskId = null;
  try {
    if (rawHash) {
      const [viewPart, queryPart] = rawHash.split('?');
      const validViews = ['dashboard', 'projects', 'tasks', 'documents', 'suppliers', 'templates', 'team', 'reports', 'settings', 'project-detail'];
      if (validViews.includes(viewPart)) {
        state.view = viewPart;
        if (queryPart) {
          const q = new URLSearchParams(queryPart);
          const rawId = q.get('id');
          if (rawId && /^[a-zA-Z0-9_-]{3,64}$/.test(rawId)) state.activeProjectId = rawId;
          const rawTab = q.get('tab');
          if (rawTab && ['overview', 'tasks', 'drawings', 'documents', 'timeline', 'activity'].includes(rawTab)) state.projectTab = rawTab;
          const rawSection = q.get('section');
          if (rawSection && ['profile', 'company', 'roles', 'accounts', 'whatsapp', 'security', 'notifications', 'audit', 'trash', 'analytics', 'diagnostics', 'vault'].includes(rawSection)) state.settingsSection = rawSection;
          const rawTask = q.get('task');
          if (rawTask && /^[a-zA-Z0-9_-]{3,64}$/.test(rawTask)) pendingDeepLinkTaskId = rawTask;
        }
      }
    } else if (typeof sessionStorage !== 'undefined') {
      const saved = sessionStorage.getItem('darc_last_route');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.view) state.view = parsed.view;
        if (parsed.activeProjectId) state.activeProjectId = parsed.activeProjectId;
        if (parsed.projectTab) state.projectTab = parsed.projectTab;
        if (parsed.settingsSection) state.settingsSection = parsed.settingsSection;
      }
    }
  } catch (e) {}

  if (state.view === 'settings' && !state.settingsSection) {
    state.settingsSection = 'profile';
  }

  if ((authRoute?.mode === 'login' || authRoute?.mode === 'forgot') && typeof window !== 'undefined') {
    const targetView = (!state.view || state.view === 'login' || state.view === 'forgot') ? 'dashboard' : state.view;
    state.view = targetView;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${targetView}`);
    } else {
      window.location.hash = `#${targetView}`;
    }
  }

  // Only pre-paint offline bootstrap synchronously when genuinely offline;
  // when online, render neutral loading shell until /api/bootstrap verifies the HttpOnly session
  const isOfflineStart = typeof navigator !== 'undefined' && !navigator.onLine;
  const cachedData = isOfflineStart ? getOfflineBootstrap() : null;
  let deepLinkOpened = false;
  if (cachedData && cachedData.user) {
    state.data = cachedData;
    if (!canAccessView(state.view)) {
      state.view = getFirstAllowedView();
    }
    renderApp();
    if (pendingDeepLinkTaskId && (state.data.tasks || []).some(t => t.id === pendingDeepLinkTaskId && !t.deletedAt && !t.deleted_at)) {
      deepLinkOpened = true;
      openDeepLinkedTask(pendingDeepLinkTaskId);
    }
  } else {
    renderLoading();
  }

  try { 
    // Replay any pending mutations from previous offline sessions before loading fresh bootstrap
    if (typeof navigator !== 'undefined' && navigator.onLine) {
      if (getPendingMutations().length > 0) {
        await syncPendingMutations(api);
      }
    }
    await loadData();
    if (state.view === 'settings' && state.settingsSection && !canAccessSettingsSection(state.settingsSection)) {
      state.settingsSection = 'profile';
      renderView(true);
    }
    if (pendingDeepLinkTaskId && (!deepLinkOpened || !document.getElementById('task-form'))) {
      openDeepLinkedTask(pendingDeepLinkTaskId);
    }
    if (state.data?.user?.customFields?.calendarSystem) {
      state.calendarSystem = state.data.user.customFields.calendarSystem;
      try { localStorage.setItem('darc_calendar_system', state.calendarSystem); } catch (e) {}
    }

    startLiveSync();
  } catch (e) { 
    if (typeof window !== 'undefined') {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#login');
      } else {
        window.location.hash = '#login';
      }
    }
    renderLogin(); 
  }
}

export function startLiveSync() {
  if (typeof window === 'undefined' || window._darcPollingActive) return;
  window._darcPollingActive = true;
  let _pollTimer = null;
  let _pollFailures = 0;
  let _isPollInFlight = false;
  let _lastActivityTime = Date.now();
  let _lastPollTime = 0;
  let runPoll = null;

  const markUserActive = () => {
    const wasIdle = (Date.now() - _lastActivityTime) > 45000;
    _lastActivityTime = Date.now();
    if (wasIdle && (Date.now() - _lastPollTime) > 4000 && !_isPollInFlight && runPoll) {
      runPoll();
    }
  };

  let _throttleActive = 0;
  const onUserGesture = () => {
    const now = Date.now();
    if (now - _throttleActive > 5000) {
      _throttleActive = now;
      markUserActive();
    }
  };
  window.addEventListener('click', onUserGesture, { passive: true });
  window.addEventListener('keydown', onUserGesture, { passive: true });
  window.addEventListener('touchstart', onUserGesture, { passive: true });
  window.addEventListener('scroll', onUserGesture, { passive: true });

  const scheduleNextPoll = () => {
    if (_pollTimer) clearTimeout(_pollTimer);
    const isWsAlive = typeof window.isRealtimeConnected === 'function' && window.isRealtimeConnected();
    const isUserIdle = (Date.now() - _lastActivityTime) > 45000;

    let baseDelay;
    if (isWsAlive) {
      baseDelay = isUserIdle ? 120000 : 60000;
    } else {
      baseDelay = isUserIdle ? 25000 : 12000;
    }
    const delay = _pollFailures > 0 ? Math.min(60000, baseDelay * Math.pow(2, _pollFailures)) : baseDelay;
    _pollTimer = setTimeout(runPoll, delay);
  };

  runPoll = async () => {
    if (
      (typeof document !== 'undefined' && (document.hidden || document.visibilityState !== 'visible')) ||
      (typeof navigator !== 'undefined' && !navigator.onLine)
    ) {
      if (_pollTimer) {
        clearTimeout(_pollTimer);
        _pollTimer = null;
      }
      return;
    }
    if (!state.data?.user || !state.view || state.view === 'login') {
      scheduleNextPoll();
      return;
    }
    if (!hasSessionIndicator()) {
      if (state.data?.user && !window._darcLogoutInProgress) {
        await clearAllClientSessionData({ broadcast: true, reason: 'cookie_deleted_poll' });
        resetPrefetchSchedule();
        resetSessionWorkspaceFilters();
        if (typeof history !== 'undefined' && history.replaceState) {
          history.replaceState(null, '', '#login');
        } else {
          window._isInternalNav = true;
          window.location.hash = '#login';
        }
        renderLogin();
        scheduleNextPoll();
        return;
      }
      scheduleNextPoll();
      return;
    }
    if (_isPollInFlight) {
      scheduleNextPoll();
      return;
    }

    _isPollInFlight = true;
    _lastPollTime = Date.now();
    try {
      if (typeof navigator !== 'undefined' && navigator.onLine && getPendingMutations().length > 0) {
        await syncPendingMutations(api).catch(() => {});
      }
      await loadData(true);
      _pollFailures = 0;
    } catch (e) {
      _pollFailures++;
    } finally {
      _isPollInFlight = false;
      scheduleNextPoll();
    }
  };

  scheduleNextPoll();

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && state.data?.user && state.view && state.view !== 'login') {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return;
        markUserActive();
        // Enforce 20s cooldown on tab return so rapid tab switching never triggers bootstrap bursts
        if ((Date.now() - _lastPollTime) > 20000) {
          runPoll();
        } else if (!_pollTimer) {
          scheduleNextPoll();
        }
      }
    });
  }

  if (typeof window.cookieStore !== 'undefined' && typeof window.cookieStore.addEventListener === 'function' && !window._darcCookieListenerBound) {
    window._darcCookieListenerBound = true;
    try {
      window.cookieStore.addEventListener('change', async (event) => {
        if (window._darcLogoutInProgress) return;
        const deleted = event.deleted || [];
        const isSessionCleared = deleted.some(c => c.name === 'darc_logged_in' || c.name === 'darc_session' || c.name === '__Host-darc_session');
        if (isSessionCleared || !hasSessionIndicator()) {
          if (state.data?.user) {
            await clearAllClientSessionData({ broadcast: true, reason: 'cookie_deleted_event' });
            resetPrefetchSchedule();
            resetSessionWorkspaceFilters();
            if (typeof history !== 'undefined' && history.replaceState) {
              history.replaceState(null, '', '#login');
            } else {
              window._isInternalNav = true;
              window.location.hash = '#login';
            }
            renderLogin();
          }
        }
      });
    } catch (e) {}
  }
}

if (typeof window !== 'undefined') {
  window.startLiveSync = startLiveSync;
}

// Route synchronization, modal shortcuts & timeline resize (bound explicitly by initWorkspaceRuntime, never on idle prefetch)
export function bindWorkspaceDomListeners() {
  bindDropzoneListeners();

  if (typeof window !== 'undefined' && !window._hashChangeListenerSet) {
    window._hashChangeListenerSet = true;
    window.addEventListener('hashchange', () => {
      if (window._isInternalNav) {
        window._isInternalNav = false;
        return;
      }
      const rawHash = window.location.hash.replace(/^#/, '');
      if (!rawHash) return;
      const authRoute = resolveAuthHashRoute(rawHash, window.location.search || '');
    const hasActiveSession = hasSessionIndicator() && !(typeof localStorage !== 'undefined' && localStorage.getItem(PENDING_LOGOUT_KEY));
    if (authRoute?.mode === 'login' || authRoute?.mode === 'forgot') {
      if (hasActiveSession) {
        if (state.data?.user) {
          const targetView = (state.view && state.view !== 'login' && canAccessView(state.view))
            ? state.view
            : getFirstAllowedView();
          switchView(targetView);
        } else {
          init();
        }
        return;
      }
      renderLogin('', authRoute.mode === 'forgot' ? 'forgot' : 'login');
      return;
    }
    if (authRoute?.mode === 'activate') {
      renderActivation(authRoute.token);
      return;
    }
    if (authRoute?.mode === 'reset') {
      renderResetPassword(authRoute.token);
      return;
    }
    const [viewPart, queryPart] = rawHash.split('?');
    const validViews = ['dashboard', 'projects', 'tasks', 'documents', 'suppliers', 'templates', 'team', 'reports', 'settings', 'project-detail'];
    if (validViews.includes(viewPart)) {
      if (!hasSessionIndicator() || !state.data?.user) {
        if (typeof history !== 'undefined' && history.replaceState) {
          history.replaceState(null, '', '#login');
        } else if (typeof window !== 'undefined') {
          window.location.hash = '#login';
        }
        renderLogin();
        return;
      }
      if (state.data && !canAccessView(viewPart)) {
        switchView(getFirstAllowedView());
        return;
      }
      let pid = state.activeProjectId;
      let deepLinkTaskId = null;
      if (queryPart) {
        const q = new URLSearchParams(queryPart);
        const rawId = q.get('id');
        if (rawId && /^[a-zA-Z0-9_-]{3,64}$/.test(rawId)) pid = rawId;
        const rawTab = q.get('tab');
        if (rawTab && ['overview', 'tasks', 'drawings', 'documents', 'timeline', 'activity'].includes(rawTab)) state.projectTab = rawTab;
        const rawTask = q.get('task');
        if (rawTask && /^[a-zA-Z0-9_-]{3,64}$/.test(rawTask)) deepLinkTaskId = rawTask;
        if (q.get('section')) {
          const reqSec = q.get('section');
          const allowedSections = ['profile', 'company', 'roles', 'accounts', 'whatsapp', 'security', 'notifications', 'audit', 'trash', 'analytics', 'diagnostics', 'vault'];
          if (viewPart === 'settings' && (!allowedSections.includes(reqSec) || (state.data && !canAccessSettingsSection(reqSec)))) {
            state.settingsSection = 'profile';
            if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
              window.history.replaceState(null, '', '#settings?section=profile');
            }
          } else {
            state.settingsSection = reqSec;
          }
        }
      } else if (viewPart === 'settings' && state.data && !canAccessSettingsSection(state.settingsSection)) {
        state.settingsSection = 'profile';
      }
      if (state.view !== viewPart || state.activeProjectId !== pid) {
        switchView(viewPart, pid, { deepLinkTaskId });
      } else {
        if (deepLinkTaskId !== undefined) state._activeDeepLinkTaskId = deepLinkTaskId || null;
        renderView();
        if (viewPart === 'settings') {
          const main = document.getElementById('main-content');
          if (main) {
            main.scrollTop = 0;
            main.scrollLeft = 0;
          }
          if (typeof window !== 'undefined') {
            window.scrollTo(0, 0);
          }
          if (document.documentElement) document.documentElement.scrollTop = 0;
          if (document.body) document.body.scrollTop = 0;
        }
      }
      if (deepLinkTaskId) {
        openDeepLinkedTask(deepLinkTaskId);
      }
    }
  });
}

// Task Modal Shortcuts, Collaborator Combobox Focus & Unsaved Changes Esc Guard
if (typeof document !== 'undefined' && !window._taskModalInteractionsSet) {
  window._taskModalInteractionsSet = true;

  document.addEventListener('focusin', (e) => {
    if (e.target?.id === 'primary-assignee-search') {
      renderPrimaryAssigneeDropdown('');
      try { e.target.select(); } catch (_) {}
      return;
    }
    if (e.target?.id === 'assignee-combobox-search') {
      renderTaskCollaboratorDropdown(e.target.value || '');
    }
  });

  document.addEventListener('keydown', (e) => {
    const taskForm = document.getElementById('task-form');
    if (!taskForm) return;

    // 1. Cmd / Ctrl + Enter -> Save task changes immediately
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      if (taskForm.dataset.readonly !== 'true' && typeof taskForm.requestSubmit === 'function') {
        e.preventDefault();
        e.stopImmediatePropagation();
        taskForm.requestSubmit();
      }
      return;
    }

    // 2. Enter in collaborator search -> add typed name as external collaborator
    if (e.key === 'Enter' && e.target?.id === 'assignee-combobox-search') {
      e.preventDefault();
      addExternalCollaboratorFromSearch();
      return;
    }

    // 3. Enter in comments textarea -> submit comment (Shift + Enter inserts newline)
    if (e.key === 'Enter' && e.target?.closest?.('#task-comment-form') && e.target.name === 'content') {
      if (e.shiftKey || e.isComposing) return;
      const mentionDropdown = document.getElementById('mention-dropdown');
      if (mentionDropdown && mentionDropdown.style.display === 'block') {
        const firstOpt = mentionDropdown.querySelector('.mention-option');
        if (firstOpt) {
          e.preventDefault();
          firstOpt.click();
          return;
        }
      }
      e.preventDefault();
      const commentForm = e.target.closest('#task-comment-form');
      if (commentForm && typeof commentForm.requestSubmit === 'function') {
        commentForm.requestSubmit();
      }
      return;
    }

    // 4. Esc: close active inline picker first, else guard unsaved changes before app.js closes modal
    if (e.key === 'Escape') {
      const libDropdown = document.getElementById('task-library-dropdown');
      if (libDropdown && libDropdown.style.display !== 'none' && libDropdown.style.display !== '') {
        e.preventDefault();
        e.stopImmediatePropagation();
        libDropdown.style.display = 'none';
        document.getElementById('task-library-trigger')?.setAttribute('aria-expanded', 'false');
        return;
      }
      const collabDropdown = document.getElementById('assignee-combobox-dropdown');
      if (collabDropdown && collabDropdown.style.display !== 'none' && collabDropdown.style.display !== '') {
        e.preventDefault();
        e.stopImmediatePropagation();
        collabDropdown.style.display = 'none';
        return;
      }
      const primaryDropdown = document.getElementById('primary-assignee-dropdown');
      if (primaryDropdown && primaryDropdown.style.display !== 'none' && primaryDropdown.style.display !== '') {
        e.preventDefault();
        e.stopImmediatePropagation();
        primaryDropdown.style.display = 'none';
        return;
      }
      const mentionDropdown = document.getElementById('mention-dropdown');
      if (mentionDropdown && mentionDropdown.style.display === 'block') {
        e.preventDefault();
        e.stopImmediatePropagation();
        mentionDropdown.style.display = 'none';
        return;
      }
      if (!confirmCloseDirtyTaskModal()) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }
  }, true);
}

  // UI-03: Auto-update timeline arrows on window resize (zero scroll thrashing)
  if (typeof window !== 'undefined' && !window._timelineScrollListenerSet) {
    window._timelineScrollListenerSet = true;
    let _timelineRafScheduled = false;
    window.addEventListener('resize', () => {
      if (state.view === 'project-detail' && state.projectTab === 'timeline') {
        if (!_timelineRafScheduled) {
          _timelineRafScheduled = true;
          requestAnimationFrame(() => {
            if (typeof drawTimelineArrows === 'function') drawTimelineArrows();
            _timelineRafScheduled = false;
          });
        }
      }
    }, { passive: true });
  }
}
