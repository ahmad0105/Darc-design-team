import { state } from '../../core/state.js';
import { api } from '../../core/api.js';
import { choose, esc, icon, avatar, t, can, isAdmin } from '../../core/utils.js';
import { showToast, modalShell, closeModal } from '../../shared/ui.js';
import { refreshView } from '../../core/router.js';
import { getNextAvailableProjectCode, buildProjectMemberChipsHtml, getProjectTeamData } from './projects.js';

/** Lazy-loaded Project creation/edit/clone modals (split from projects.js to shrink initial bundle). */
export function openProjectModal(project = null) {
  if (!state.trashLoaded && typeof window !== 'undefined') {
    api('/api/trash', { silent: true }).then(data => {
      if (data) {
        state.trash = Array.isArray(data) ? data : (data.trash || [
          ...(data.projects || []).map(p => ({ ...p, type: 'project' })),
          ...(data.tasks || []).map(t => ({ ...t, type: 'task' })),
          ...(data.documents || []).map(d => ({ ...d, type: 'document' }))
        ]);
        state.trashLoaded = true;
      }
    }).catch(() => {});
  }
  const defaultCode = project?.code || getNextAvailableProjectCode();
  const existingTeam = project ? getProjectTeamData(project).internalMembers.map(m => m.id) : [];
  const currentMemberIds = existingTeam.length > 0 ? existingTeam : [state.data?.user?.id].filter(Boolean);
  const activeLifecycle = project?.lifecycle || 'active';
  const activePriority = project?.priority || project?.customFields?.priority || 'medium';
  const lifecycleOptions = [
    { key: 'active', label: choose('نشط', 'Active') },
    { key: 'planning', label: choose('تخطيط', 'Planning') },
    { key: 'on_hold', label: choose('معلّق', 'On Hold') },
    { key: 'completed', label: choose('مكتمل', 'Completed') },
    { key: 'archived', label: choose('مؤرشف', 'Archived') }
  ];
  const priorityOptions = [
    { key: 'low', label: choose('منخفضة', 'Low') },
    { key: 'medium', label: choose('متوسطة', 'Medium') },
    { key: 'high', label: choose('عالية', 'High') },
    { key: 'urgent', label: choose('عاجلة', 'Urgent') }
  ];

  const stickyHeader = `
    <header class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mini-badge" style="font-family:monospace;font-weight:700;letter-spacing:0.03em;color:var(--teal);">${esc(defaultCode)}</span>
            <span style="font-size:11px;color:var(--muted);font-weight:600;">${choose('تلقائي · Auto ISO', 'Auto ISO')}</span>
          </div>
          <h2 style="margin:0;font-size:18px;font-weight:800;">${project ? choose('تعديل بيانات المشروع', 'Edit Project') : t('addProject')}</h2>
          <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);">${choose('إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.', 'Manage project details, schedule, and workflow health.')}</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${choose('إغلاق', 'Close')}">${icon('close', 15)}</button>
      </div>

      <div class="task-modal-decision-bar">
        <div class="task-pill-group" role="group" aria-label="${choose('حالة المشروع', 'Project Status')}">
          ${lifecycleOptions.map(opt => `
            <button type="button" class="task-seg-pill ${activeLifecycle === opt.key ? 'is-active' : ''}" data-project-set-lifecycle="${esc(opt.key)}">
              ${esc(opt.label)}
            </button>
          `).join('')}
        </div>
        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${choose('أولوية المشروع', 'Project Priority')}">
            ${priorityOptions.map(opt => `
              <button type="button" class="task-seg-pill priority-${esc(opt.key)} ${activePriority === opt.key ? 'is-active' : ''}" data-project-set-priority="${esc(opt.key)}">
                ${esc(opt.label)}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </header>
  `;

  const canManageMembers = !project || isAdmin() || can('manage_project_members', project.id);
  const form = `
    <form id="project-form" data-project-id="${esc(project?.id || '')}">
      ${canManageMembers ? `<input type="hidden" name="memberIds" id="project-members-input" value="${esc(JSON.stringify(currentMemberIds))}" />` : ''}
      <input type="hidden" name="code" id="project-code-input" value="${esc(defaultCode)}" />
      <input type="hidden" name="lifecycle" id="project-lifecycle-input" value="${esc(activeLifecycle)}" />
      <input type="hidden" name="priority" id="project-priority-input" value="${esc(activePriority)}" />

      <!-- Card 1: Core Project Information -->
      <section class="task-modal-card">
        <div class="task-modal-card-title">
          ${icon('building', 14)} <span>${choose('البيانات الأساسية للمشروع', 'Core Project Information')}</span>
        </div>
        <div class="form-grid">
          <div class="field full">
            <label>${t('nameAr')} *</label>
            <input name="nameAr" value="${esc(project?.nameAr || '')}" placeholder="${choose('مثال: فيلا النخيل — التصميم الداخلي', 'e.g. Al Nakheel Villa — Interior Design')}" required />
          </div>
          <div class="field full">
            <label>${t('client')}</label>
            <input name="clientAr" value="${esc(project?.clientAr || '')}" placeholder="${choose('اسم العميل أو الجهة المالكة', 'Client or owning entity')}" />
          </div>
          <div class="field full" style="margin-bottom:0;">
            <label>${choose('وصف ونطاق المشروع', 'Project Scope & Description')}</label>
            <textarea name="descriptionAr" rows="2" placeholder="${choose('وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...', 'Brief description of scope, design criteria, and special notes...')}">${esc(project?.descriptionAr || '')}</textarea>
          </div>
        </div>
      </section>

      ${canManageMembers ? `
      <!-- Card 2: Management & Team -->
      <section class="task-modal-card">
        <div class="task-modal-card-title" style="justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">${icon('users', 14)} <span>${choose('مدير المشروع والفريق', 'Manager & Project Team')}</span></span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${choose('اختر من الفريق لإعطائهم حق الوصول للمشروع', 'Select team members who can access this project')}</span>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>${t('manager')}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${choose('بدون تحديد', 'Unassigned')}</option>
            ${(state.data?.users || []).map((user) => `<option value="${esc(user.id)}" ${(project ? project.managerId === user.id : state.data?.user?.id === user.id) ? 'selected' : ''}>${esc(choose(user.name, user.nameEn || user.name))}</option>`).join('')}
          </select>
        </div>
        <div class="field" style="position:relative;margin-bottom:0;">
          <label>${choose('أعضاء فريق المشروع والمشاركون', 'Project Team Members & Collaborators')}</label>
          <div id="project-members-chips-container" style="display:${currentMemberIds.length ? 'flex' : 'none'};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${buildProjectMemberChipsHtml(currentMemberIds)}
          </div>
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${choose('ابحث عن عضو لإضافته لفريق المشروع...', 'Search team member to add to project team...')}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>
      </section>
      ` : ''}

      <!-- Card 3: Schedule -->
      <section class="task-modal-card" style="margin-bottom:0;">
        <div class="task-modal-card-title">
          ${icon('calendar', 14)} <span>${choose('الجدول الزمني', 'Schedule')}</span>
        </div>
        <div class="form-grid">
          <div class="field" style="margin-bottom:0;">
            <label>${t('startDate')}</label>
            <input type="date" name="startDate" id="project-start-date" value="${esc((project?.startDate || '').split('T')[0])}" />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>${t('dueDate')}</label>
            <input type="date" name="dueDate" id="project-due-date" value="${esc((project?.dueDate || '').split('T')[0])}" />
          </div>
        </div>
      </section>
    </form>
  `;

  const stickyFooter = `
    <footer class="task-modal-sticky-footer">
      <div>
        ${project && (can('delete_projects', project.id) || isAdmin()) ? `
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-project" data-project-id="${esc(project.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${choose('حذف المشروع ونقله لسلة المهملات', 'Delete project and move to trash')}">
            ${icon('trash', 14)} <span>${choose('حذف المشروع', 'Delete Project')}</span>
          </button>
        ` : ''}
      </div>
      <div class="task-footer-actions">
        <span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${t('cancel')}</button>
        <button type="submit" form="project-form" class="btn btn-primary btn-sm">${icon('check', 14)} <span>${project ? choose('حفظ التغييرات', 'Save Changes') : choose('إنشاء المشروع', 'Create Project')}</span></button>
      </div>
    </footer>
  `;

  const modalBody = `
    <div class="task-modal-shell is-create-mode">
      ${stickyHeader}
      <div class="task-modal-scroll-body">
        ${form}
      </div>
      ${stickyFooter}
    </div>
  `;

  document.getElementById('modal-root').innerHTML = modalShell(
    project ? choose('تعديل بيانات المشروع', 'Edit Project') : t('addProject'),
    choose('إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.', 'Manage project details, schedule, and workflow health.'),
    modalBody,
    'project',
    'modal-task modal-task-create'
  );

  // Wire header status/priority segmented pills, date bounds, and Ctrl/Cmd+Enter submit synchronously (zero 50ms race)
  const modalRoot = document.getElementById('modal-root');
  const lifecycleInput = document.getElementById('project-lifecycle-input');
  const priorityInput = document.getElementById('project-priority-input');
  const projectFormEl = document.getElementById('project-form');
  const startInput = document.getElementById('project-start-date');
  const dueInput = document.getElementById('project-due-date');

  modalRoot?.querySelectorAll('[data-project-set-lifecycle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-project-set-lifecycle');
      if (lifecycleInput && val) lifecycleInput.value = val;
      modalRoot.querySelectorAll('[data-project-set-lifecycle]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  modalRoot?.querySelectorAll('[data-project-set-priority]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-project-set-priority');
      if (priorityInput && val) priorityInput.value = val;
      modalRoot.querySelectorAll('[data-project-set-priority]').forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  if (startInput && dueInput) {
    startInput.addEventListener('change', () => {
      dueInput.min = startInput.value || '';
      if (dueInput.value && startInput.value && startInput.value > dueInput.value) {
        dueInput.value = startInput.value;
      }
    });
  }

  if (projectFormEl) {
    projectFormEl.addEventListener('keydown', (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') {
        ev.preventDefault();
        if (typeof projectFormEl.requestSubmit === 'function') projectFormEl.requestSubmit();
      }
    });
  }

  // Wire interactive member chips and search dropdown synchronously
  const searchInput = document.getElementById('project-member-search');
  const dropdown = document.getElementById('project-member-dropdown');
  const chipsContainer = document.getElementById('project-members-chips-container');
  const hiddenInput = document.getElementById('project-members-input');
  const managerSelect = document.getElementById('project-manager-select');
  if (searchInput && dropdown && chipsContainer && hiddenInput) {
    let selectedIds = [...currentMemberIds];

    function updateChips() {
      chipsContainer.innerHTML = buildProjectMemberChipsHtml(selectedIds);
      chipsContainer.style.display = selectedIds.length ? 'flex' : 'none';
      hiddenInput.value = JSON.stringify(selectedIds);

      chipsContainer.querySelectorAll('.btn-remove-project-member').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const uid = btn.dataset.uid;
          selectedIds = selectedIds.filter(id => id !== uid);
          updateChips();
        });
      });
    }

    if (managerSelect) {
      managerSelect.addEventListener('change', () => {
        const mgrId = managerSelect.value;
        if (mgrId && !selectedIds.includes(mgrId)) {
          selectedIds.push(mgrId);
          updateChips();
        }
      });
    }

    function renderDropdown(filterText = '') {
      const q = filterText.toLowerCase().trim();
      const allUsers = state.data?.users || [];
      const available = allUsers.filter(u => !selectedIds.includes(u.id) && (
        !q ||
        (u.name && u.name.toLowerCase().includes(q)) ||
        (u.nameEn && u.nameEn.toLowerCase().includes(q)) ||
        (u.email && u.email.toLowerCase().includes(q))
      ));

      if (!available.length) {
        dropdown.innerHTML = `<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${choose('لا يوجد أعضاء مطابقون', 'No matching members')}</div>`;
      } else {
        dropdown.innerHTML = available.map(u => `
          <div class="project-member-opt" data-uid="${esc(u.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${avatar(u, 'mini-avatar')}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${esc(choose(u.name, u.nameEn || u.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${esc(u.roleId || '')}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${icon('plus', 11)} ${choose('إضافة', 'Add')}</span>
          </div>
        `).join('');

        dropdown.querySelectorAll('.project-member-opt').forEach(opt => {
          opt.addEventListener('mouseenter', () => opt.style.background = 'var(--surface-soft)');
          opt.addEventListener('mouseleave', () => opt.style.background = 'transparent');
          opt.addEventListener('click', () => {
            const uid = opt.dataset.uid;
            if (uid && !selectedIds.includes(uid)) {
              selectedIds.push(uid);
              updateChips();
              searchInput.value = '';
              dropdown.style.display = 'none';
            }
          });
        });
      }
      dropdown.style.display = 'block';
    }

    searchInput.addEventListener('focus', () => renderDropdown(searchInput.value));
    searchInput.addEventListener('input', () => renderDropdown(searchInput.value));
    const handleDocClick = (e) => {
      if (!searchInput.isConnected) {
        document.removeEventListener('click', handleDocClick);
        return;
      }
      if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = 'none';
      }
    };
    document.addEventListener('click', handleDocClick);

    updateChips();
  }
}

export function openCloneModal(project) {
  const formStr = `
    <form id="clone-form" data-project-id="${esc(project.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${choose('أنت على وشك استنساخ المشروع:', 'You are about to clone the project:')} <strong style="color:var(--ink)">${esc(choose(project.nameAr, project.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${t('nameAr')}</label>
          <input name="nameAr" value="${esc(project.nameAr)} (${choose('نسخة', 'Copy')})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${choose('تاريخ التسليم المتوقع', 'Expected Due Date')}</label>
        <input name="dueDate" type="date" value="${esc((project.dueDate || '').split('T')[0])}" />
      </div>

      <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:15px;margin-top:20px;display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:13px">${choose('إعدادات النسخ المتقدمة', 'Advanced Clone Settings')}</strong>
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneTasks" checked style="width:16px;height:16px;margin:0">
          ${choose('نسخ جميع المهام والهيكلة (Tasks)', 'Clone all tasks & structure')}
        </label>
        
        <div style="padding-inline-start:26px">
          <label style="display:flex;align-items:center;gap:8px;font-weight:400;color:var(--ink-soft);cursor:pointer">
            <input type="checkbox" name="keepAssignees" style="width:14px;height:14px;margin:0">
            ${choose('الاحتفاظ بالمسند إليهم (Keep Assignees)', 'Keep Task Assignees')}
          </label>
        </div>
        
        <hr style="border:0;border-top:1px solid var(--border);margin:4px 0" />
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneMembers" checked style="width:16px;height:16px;margin:0">
          ${choose('استنساخ أعضاء فريق العمل (Team)', 'Clone team members')}
        </label>
      </div>
      
      <div class="modal-actions" style="margin-top:24px">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${t('cancel')}</button>
        <button type="submit" class="btn btn-primary">${icon('document', 14)} ${choose('استنساخ المشروع', 'Clone Project')}</button>
      </div>
    </form>
  `;

  document.getElementById('modal-root').innerHTML = modalShell(choose('استنساخ المشروع', 'Clone Project'), choose('أداة إنشاء قوالب المشاريع السريعة', 'Rapid project templating tool'), formStr, 'clone');

  const form = document.getElementById('clone-form');
  const cloneTasksCheckbox = form.querySelector('input[name="cloneTasks"]');
  const keepAssigneesCheckbox = form.querySelector('input[name="keepAssignees"]');

  cloneTasksCheckbox.addEventListener('change', (e) => {
    keepAssigneesCheckbox.disabled = !e.target.checked;
    if (!e.target.checked) keepAssigneesCheckbox.checked = false;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      const data = {
        nameAr: form.nameAr.value,
        nameEn: form.nameEn?.value || (project.nameEn ? `${project.nameEn} (Copy)` : form.nameAr.value),
        dueDate: form.dueDate?.value || '',
        cloneTasks: Boolean(form.cloneTasks?.checked),
        keepAssignees: Boolean(form.keepAssignees?.checked),
        cloneMembers: Boolean(form.cloneMembers?.checked)
      };
      const res = await api(`/api/projects/${project.id}/clone`, { method: 'POST', body: JSON.stringify(data) });
      closeModal();
      if (res?.project?.id) {
        state.view = 'project-detail';
        state.activeProjectId = res.project.id;
      }
      await refreshView();
      showToast(choose('تم استنساخ المشروع بنجاح.', 'Project cloned successfully.'));
    } catch (error) {
      showToast(error.message, true);
      btn.disabled = false;
    }
  });
}
