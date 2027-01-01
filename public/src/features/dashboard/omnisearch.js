import { state } from '../../core/state.js';
import { choose, esc, icon, dateLabel, roleName, can, isAdmin, normalizeArabic } from '../../core/utils.js';
import { switchView, canAccessView } from '../../core/router.js';
import { modalShell, closeModal, showToast } from '../../shared/ui.js';
import { showNotifications } from '../notifications/notifications.js';

const getTaskModal = () => import('../tasks/task-modal.js');
const getProjectModals = () => import('../projects/project-modals.js');
const _omniModalLocks = new Set();
function openLazyModal(key, loader, invoke) {
  if (_omniModalLocks.has(key)) return;
  _omniModalLocks.add(key);
  loader()
    .then((mod) => invoke(mod))
    .catch((err) => {
      console.warn(`[Omnisearch] Failed to load "${key}":`, err);
      showToast(choose('تعذر تحميل النافذة — تحقق من الاتصال أو أعد تحميل الصفحة.', 'Failed to load dialog — check your connection or reload.'), true);
    })
    .finally(() => {
      _omniModalLocks.delete(key);
    });
}

function getActiveNonDeletedProject() {
  const projects = (state.data?.projects || []).filter(p => !p.deletedAt && !p.deleted_at);
  return projects.find(p => p.id === (state.activeProjectId || state.lastActiveProjectId)) || projects[0] || null;
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
export const SHORTCUT_KEY = isMac ? '⌘K' : 'Ctrl+K';

let selectedIndex = 0;
let currentResults = [];

export function openOmnisearch() {
  const existing = document.getElementById('omnisearch-modal');
  if (existing) existing.remove();

  document.body.style.overflow = 'hidden';

  const placeholderText = choose(`ابحث في المشاريع، المهام، والأعضاء... (${SHORTCUT_KEY})`, `Search projects, tasks, team... (${SHORTCUT_KEY})`);

  const modalHtml = `
    <div id="omnisearch-modal" class="omnisearch-backdrop">
      <div class="omnisearch-box">
        <div class="omnisearch-input-wrap">
          <span style="color:var(--teal);display:flex;">${icon('search', 18)}</span>
          <input 
            id="omnisearch-input" 
            type="text" 
            autocomplete="off" 
            placeholder="${esc(placeholderText)}" 
          />
          <button class="btn btn-ghost btn-sm" data-action="close-omnisearch" style="padding:4px 8px;">
            <kbd class="shortcut-kbd">ESC</kbd>
          </button>
        </div>
        <div id="omnisearch-results-container" class="omnisearch-results">
          ${renderOmnisearchResults('')}
        </div>
        <div class="omnisearch-foot">
          <div class="omni-shortcuts-hint">
            <span><kbd class="shortcut-kbd">↑</kbd> <kbd class="shortcut-kbd">↓</kbd> ${choose('للتنقل', 'to navigate')}</span>
            <span><kbd class="shortcut-kbd">↵</kbd> ${choose('للاختيار', 'to select')}</span>
            <span><kbd class="shortcut-kbd">ESC</kbd> ${choose('للإغلاق', 'to close')}</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-action="open-cheatsheet" style="font-size:11px;padding:2px 6px;">
            ${icon('sparkles', 12)} ${choose('دليل الاختصارات (?)', 'Shortcuts (?)')}
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  const modalEl = document.getElementById('omnisearch-modal');
  if (modalEl) {
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) closeOmnisearch();
    });
  }

  const resultsContainer = document.getElementById('omnisearch-results-container');
  if (resultsContainer) {
    resultsContainer.addEventListener('click', (e) => {
      const itemEl = e.target.closest('.omni-item[data-omni-index]');
      if (!itemEl) return;
      const idx = Number(itemEl.dataset.omniIndex);
      if (Number.isInteger(idx) && currentResults[idx]) {
        executeResult(currentResults[idx]);
      }
    });
  }

  const input = document.getElementById('omnisearch-input');
  if (input) {
    input.addEventListener('focus', () => {
      input.placeholder = '';
    });
    input.addEventListener('blur', () => {
      if (!input.value) input.placeholder = placeholderText;
    });
    input.focus();
    let searchRaf = null;
    input.addEventListener('input', (e) => {
      selectedIndex = 0;
      if (searchRaf) cancelAnimationFrame(searchRaf);
      const val = e.target.value;
      searchRaf = requestAnimationFrame(() => {
        const container = document.getElementById('omnisearch-results-container');
        if (container) container.innerHTML = renderOmnisearchResults(val);
      });
    });
    input.addEventListener('keydown', handleOmnisearchKeydown);
  }
}

export function closeOmnisearch() {
  const modal = document.getElementById('omnisearch-modal');
  if (modal) modal.remove();
  if (!document.querySelector('.modal-backdrop')) {
    document.body.style.overflow = '';
  }
}

function handleOmnisearchKeydown(e) {
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (currentResults.length > 0) {
      selectedIndex = (selectedIndex + 1) % currentResults.length;
      updateSelection();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (currentResults.length > 0) {
      selectedIndex = (selectedIndex - 1 + currentResults.length) % currentResults.length;
      updateSelection();
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (currentResults[selectedIndex]) {
      executeResult(currentResults[selectedIndex]);
    }
  } else if (e.key === 'Escape') {
    closeOmnisearch();
  }
}

function updateSelection() {
  document.querySelectorAll('.omni-item').forEach((el, idx) => {
    el.classList.toggle('selected', idx === selectedIndex);
    if (idx === selectedIndex) {
      el.scrollIntoView({ block: 'nearest' });
    }
  });
}

function executeResult(item) {
  closeOmnisearch();
  if (item.type === 'action') {
    if (item.id === 'new-task') {
      if (!can('create_tasks') && !isAdmin()) return;
      const activePrj = getActiveNonDeletedProject();
      openLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(null, null, item.targetProjectId || activePrj?.id));
    }
    else if (item.id === 'new-project') {
      if (!can('create_projects') && !isAdmin()) return;
      openLazyModal('project-modal', getProjectModals, ({ openProjectModal }) => openProjectModal());
    }
    else if (item.id === 'go-suppliers') {
      if (canAccessView('suppliers')) switchView('suppliers');
    }
    else if (item.id === 'cheatsheet') openShortcutsCheatsheet();
    else if (item.id === 'show-notifications') showNotifications();
  } else if (item.type === 'supplier') {
    if (canAccessView('suppliers')) {
      state.suppliersTab = 'directory';
      if (state.searches) state.searches.suppliers = item.title || '';
      switchView('suppliers');
    }
  } else if (item.type === 'project') {
    state.projectTab = 'tasks';
    state.lastActiveProjectId = item.id;
    switchView('project-detail', item.id);
  } else if (item.type === 'task') {
    const task = state.data?.tasks?.find(t => t.id === item.id);
    if (task) openLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(task));
  } else if (item.type === 'user') {
    const user = state.data?.users?.find(u => u.id === item.id);
    if (user) {
      if (typeof window.openUserModal === 'function') {
        window.openUserModal(user);
      } else {
        import('../settings/settings.js')
          .then(({ openUserModal }) => openUserModal?.(user))
          .catch(() => {});
      }
    }
  }
}

export function renderOmnisearchResults(rawQuery) {
  const q = normalizeArabic(rawQuery);
  const results = [];
  
  // 1. Quick Actions
  const activePrj = getActiveNonDeletedProject();
  const prjName = activePrj ? choose(activePrj.nameAr, activePrj.nameEn) : '';

  const actions = [];
  if (can('create_tasks') || isAdmin()) {
    actions.push({ 
      type: 'action', 
      id: 'new-task', 
      targetProjectId: activePrj?.id,
      title: choose('إضافة مهمة جديدة', 'Create new task'), 
      sub: activePrj ? choose(`في مشروع: ${prjName}`, `In project: ${prjName}`) : choose('إجراء سريع', 'Quick action'), 
      icon: 'plus', 
      keywords: 'new task مهمة إضافة عمل جديد' 
    });
  }
  if (can('create_projects') || isAdmin()) {
    actions.push({ 
      type: 'action', 
      id: 'new-project', 
      title: choose('إنشاء مشروع جديد', 'Create new project'), 
      sub: choose('إجراء سريع', 'Quick action'), 
      icon: 'building', 
      keywords: 'new project مشروع إنشاء جديد' 
    });
  }
  if (canAccessView('suppliers')) {
    actions.push({
      type: 'action',
      id: 'go-suppliers',
      title: choose('الموردين', 'Suppliers'),
      sub: choose('الانتقال إلى دليل الموردين وطلبات التسعير', 'Open Suppliers directory & RFQs'),
      icon: 'store',
      keywords: 'suppliers procurement rfq catalog موردين موردون مشتريات تسعير كتالوج'
    });
  }
  actions.push({ 
    type: 'action', 
    id: 'cheatsheet', 
    title: choose('عرض دليل اختصارات لوحة المفاتيح', 'View keyboard shortcuts guide'), 
    sub: choose('مساعدة', 'Help'), 
    icon: 'sparkles', 
    keywords: 'shortcuts اختصارات كيبورد مساعدة' 
  });
  actions.push({ 
    type: 'action', 
    id: 'show-notifications', 
    title: choose('مركز التنبيهات والإشعارات', 'Notifications Center'), 
    sub: choose('عرض الإشعارات والتنبيهات الحديثة', 'View recent notifications & alerts'), 
    icon: 'bell', 
    keywords: 'notifications alerts إشعارات تنبيهات رنين تنبيه' 
  });

  for (const act of actions) {
    if (!q || normalizeArabic(act.keywords).includes(q) || normalizeArabic(act.title).includes(q)) {
      results.push(act);
    }
  }

  // 2. Projects (Only if permitted)
  if (results.length < 20 && (can('view_projects') || isAdmin())) {
    const projects = state.data?.projects || [];
    for (const p of projects) {
      if (results.length >= 20) break;
      const target = normalizeArabic(`${p.nameAr || ''} ${p.nameEn || ''} ${p.code || ''} ${p.clientAr || ''} ${p.clientEn || ''}`);
      const match = !q || target.includes(q);
      if (match) {
        results.push({
          type: 'project',
          id: p.id,
          title: choose(p.nameAr, p.nameEn),
          sub: `${p.code} · ${choose(p.clientAr, p.clientEn) || ''}`,
          badge: `${Number(p.progress) || 0}%`,
          icon: 'building'
        });
        if (!q && results.length >= 5) break; // In empty query state, limit top suggestions
      }
    }
  }

  // 3. Tasks (Only if permitted)
  if (results.length < 20 && canAccessView('tasks')) {
    const tasks = state.data?.tasks || [];
    for (const t of tasks) {
      if (results.length >= 20) break;
      const target = normalizeArabic(`${t.titleAr || ''} ${t.titleEn || ''} ${t.categoryAr || ''} ${t.categoryEn || ''}`);
      const match = !q || target.includes(q);
      if (match) {
        results.push({
          type: 'task',
          id: t.id,
          title: choose(t.titleAr, t.titleEn),
          sub: t.dueDate ? `${dateLabel(t.dueDate)}` : (choose(t.categoryAr, t.categoryEn) || ''),
          badge: `${Number(t.progress) || 0}%`,
          icon: 'checklist'
        });
        if (!q && results.length >= 10) break;
      }
    }
  }

  // 4. Cached Suppliers (Only if permitted & already loaded)
  if (results.length < 20 && canAccessView('suppliers') && Array.isArray(state.suppliersCache?.suppliers)) {
    for (const s of state.suppliersCache.suppliers) {
      if (results.length >= 20) break;
      const tagsStr = Array.isArray(s.tags) ? s.tags.join(' ') : '';
      const target = normalizeArabic(`${s.nameAr || ''} ${s.nameEn || ''} ${s.city || ''} ${s.district || ''} ${s.phone || ''} ${tagsStr}`);
      const match = !q || target.includes(q);
      if (match) {
        results.push({
          type: 'supplier',
          id: s.id,
          title: choose(s.nameAr || s.nameEn || '', s.nameEn || s.nameAr || ''),
          sub: [s.city, s.district, s.phone].filter(Boolean).join(' · '),
          badge: s.city || choose('مورد', 'Supplier'),
          icon: 'store'
        });
        if (!q && results.length >= 13) break;
      }
    }
  }

  // 5. Team Members (Only if permitted)
  if (results.length < 20 && (isAdmin() || can('manage_users') || can('manage_existing_account_permissions'))) {
    const users = state.data?.users || [];
    for (const u of users) {
      if (results.length >= 20) break;
      const target = normalizeArabic(`${u.name || ''} ${u.nameEn || ''} ${u.email || ''} ${u.jobTitleAr || ''}`);
      const match = !q || target.includes(q);
      if (match) {
        results.push({
          type: 'user',
          id: u.id,
          title: choose(u.name, u.nameEn || u.name),
          sub: u.email || '',
          badge: roleName(u),
          icon: 'user'
        });
        if (!q && results.length >= 15) break;
      }
    }
  }

  // Cap results at 15 for top performance
  currentResults = results.slice(0, 15);

  if (!currentResults.length) {
    return `
      <div class="empty" style="padding:30px 10px;text-align:center;">
        <span style="color:var(--muted);display:block;margin-bottom:6px;">${icon('search', 24)}</span>
        <strong style="color:var(--ink);">${choose('لا توجد نتائج مطابقة', 'No matching results')}</strong>
        <p style="color:var(--muted);font-size:12px;margin:4px 0 0;">${choose('جرب البحث بكلمات أخرى أو رمز المشروع.', 'Try different keywords or project code.')}</p>
      </div>
    `;
  }

  let currentCategory = '';
  return currentResults.map((item, idx) => {
    let categoryHeader = '';
    const catTitle = item.type === 'action' ? choose('إجراءات سريعة', 'Quick Actions')
      : item.type === 'project' ? choose('المشاريع', 'Projects')
      : item.type === 'task' ? choose('المهام والمخرجات', 'Tasks & Deliverables')
      : item.type === 'supplier' ? choose('الموردون', 'Suppliers')
      : choose('فريق العمل', 'Team');

    if (catTitle !== currentCategory) {
      currentCategory = catTitle;
      categoryHeader = `<div class="omni-group-title">${catTitle}</div>`;
    }

    return `
      ${categoryHeader}
      <div class="omni-item ${idx === selectedIndex ? 'selected' : ''}" data-omni-index="${idx}">
        <div class="omni-item-left">
          <span style="color:var(--teal);display:flex;">${icon(item.icon, 15)}</span>
          <div style="display:flex;flex-direction:column;line-height:1.2;">
            <strong style="font-size:13px;">${esc(item.title)}</strong>
            ${item.sub ? `<span style="font-size:11px;color:var(--muted);">${esc(item.sub)}</span>` : ''}
          </div>
        </div>
        ${item.badge ? `<span class="omni-badge">${esc(item.badge)}</span>` : ''}
      </div>
    `;
  }).join('');
}


export function openShortcutsCheatsheet() {
  closeOmnisearch();
  const formHtml = `
    <div style="padding:4px 0;">
      <p style="color:var(--ink-soft);font-size:13px;margin:0 0 16px 0;">${choose('استخدم هذه الاختصارات لزيادة سرعة عملك وإدارة المهام باحترافية كاملة بدون لمس الفأرة:', 'Use these shortcuts to navigate the workspace and manage tasks at full speed without a mouse:')}</p>
      
      <!-- القسم الأول: التنقل العام والإجراءات السريعة -->
      <div class="cheatsheet-section" style="margin-top:0;">
        <div class="cheatsheet-section-title">
          <span style="display:flex;color:var(--teal);">${icon('search', 14)}</span>
          <span>${choose('التنقل العام والإجراءات السريعة', 'General & Navigation')}</span>
        </div>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${choose('البحث الشامل والأوامر السريعة', 'Omnisearch & Quick Commands')}</span>
            <kbd class="shortcut-kbd">${SHORTCUT_KEY}</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('مركز الإشعارات (فتح / إغلاق)', 'Notifications (Toggle Open/Close)')}</span>
            <kbd class="shortcut-kbd">B</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('إضافة مهمة سريعة (فتح / إغلاق)', 'Quick New Task (Toggle Open/Close)')}</span>
            <kbd class="shortcut-kbd">N</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('إنشاء مشروع جديد (فتح / إغلاق)', 'New Project (Toggle Open/Close)')}</span>
            <kbd class="shortcut-kbd">P</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('دليل الاختصارات (فتح / إغلاق)', 'Shortcuts Guide (Toggle)')}</span>
            <kbd class="shortcut-kbd">? / ؟</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('إغلاق أي نافذة منبثقة أو بحث', 'Close modal or search')}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('التنقل بين نتائج البحث والقوائم', 'Navigate search & lists')}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('تأكيد واختيار العنصر', 'Confirm & select item')}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
        </div>
      </div>

      <!-- القسم الثاني: لوحة المهام وإعادة الترتيب بالكيبورد -->
      <div class="cheatsheet-section">
        <div class="cheatsheet-section-title" style="display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="display:flex;color:var(--teal);">${icon('grid', 14)}</span>
            <span>${choose('لوحة المهام والسحب والإفلات بالكيبورد', 'Kanban Board & Keyboard Drag-and-Drop')}</span>
          </div>
        </div>
        <p style="font-size:11px;color:var(--muted);margin:0 0 10px 0;">
          ${choose('حدد أي كرت مهمة عبر مفتاح Tab، ثم تحكم به بالكامل فوراً بدون فأرة:', 'Focus any task card using Tab, then move and drop it without a mouse:')}
        </p>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${choose('إمساك الكرت / تحريره في مكانه', 'Grab card / Release in place')}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">Space</kbd>
              <span style="font-size:10px;color:var(--muted);">${choose('أو', 'or')}</span>
              <kbd class="shortcut-kbd">Alt + M</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('تحريك لأعلى / لأسفل بالعمود', 'Move up / down in column')}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('نقل بين الأعمدة (يمين / يسار)', 'Move between columns')}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">←</kbd>
              <kbd class="shortcut-kbd">→</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('تأكيد الإفلات وحفظ الترتيب', 'Confirm drop & save order')}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${choose('إلغاء النقل وإرجاع المهمة', 'Cancel move & revert')}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
        </div>
      </div>

      <div class="modal-actions" style="margin-top:24px;">
        <button type="button" class="btn btn-primary" data-action="close-modal">${choose('فهمت ذلك', 'Got it')}</button>
      </div>
    </div>
  `;

  document.getElementById('modal-root').innerHTML = modalShell(
    choose('دليل اختصارات لوحة المفاتيح', 'Keyboard Shortcuts Guide'),
    choose('طرق سريعة للتنقل وإنجاز العمل وسحب وإفلات المهام بكفاءة عالية', 'Work faster with productivity hotkeys & accessible task reordering'),
    formHtml,
    'cheatsheet',
    'modal-cheatsheet'
  );
}

export function setupGlobalShortcuts() {
  if (typeof window === 'undefined' || window._darcGlobalShortcutsBound) return;
  window._darcGlobalShortcutsBound = true;
  window.addEventListener('keydown', (e) => {
    if (!state.data?.user || state.view === 'login') return;
    const activeEl = document.activeElement;
    const isInput = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT' || activeEl.isContentEditable);

    // 1. Omnisearch shortcut (Cmd+K / Ctrl+K) - works in both English & Arabic keyboards
    const isKeyK = e.code === 'KeyK' || e.key?.toLowerCase() === 'k' || e.key === 'ن';
    if ((e.metaKey || e.ctrlKey) && isKeyK) {
      e.preventDefault();
      const existing = document.getElementById('omnisearch-modal');
      if (existing) closeOmnisearch();
      else openOmnisearch();
      return;
    }

    // 2. Open / Toggle Cheatsheet on '?' or '؟' or Shift+/
    const isQuestion = e.key === '?' || e.key === '؟' || (e.code === 'Slash' && e.shiftKey);
    if (isQuestion && !isInput) {
      e.preventDefault();
      if (document.querySelector('.modal.is-closing')) return;
      const cheatsheetModal = document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet');
      if (cheatsheetModal) {
        closeModal();
      } else {
        openShortcutsCheatsheet();
      }
      return;
    }

    // 3. New Task on 'N' (Toggle open/close) when not typing
    const isKeyN = e.code === 'KeyN' || e.key?.toLowerCase() === 'n' || e.key === 'ى';
    if (isKeyN && !isInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (!can('create_tasks') && !isAdmin()) return;
      e.preventDefault();
      if (document.querySelector('.modal.is-closing')) return;
      const taskModal = document.querySelector('.modal[data-modal="task"], #task-form');
      if (taskModal) {
        if (typeof window.confirmCloseDirtyTaskModal === 'function' && !window.confirmCloseDirtyTaskModal()) return;
        closeModal();
      } else {
        const otherModal = document.querySelector('.modal:not([data-modal="task"])');
        if (!otherModal) {
          const activePrj = getActiveNonDeletedProject();
          openLazyModal('task-modal', getTaskModal, ({ openTaskModal }) => openTaskModal(null, null, activePrj?.id));
        }
      }
      return;
    }

    // 4. New Project on 'P' (Toggle open/close) when not typing
    const isKeyP = e.code === 'KeyP' || e.key?.toLowerCase() === 'p' || e.key === 'ح';
    if (isKeyP && !isInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (!can('create_projects') && !isAdmin()) return;
      e.preventDefault();
      if (document.querySelector('.modal.is-closing')) return;
      const projectModal = document.querySelector('.modal[data-modal="project"], #project-form');
      if (projectModal) {
        closeModal();
      } else {
        const otherModal = document.querySelector('.modal:not([data-modal="project"])');
        if (!otherModal) {
          openLazyModal('project-modal', getProjectModals, ({ openProjectModal }) => openProjectModal());
        }
      }
      return;
    }

    // 5. Open / Toggle Notifications on 'B' when not typing
    const isKeyB = e.code === 'KeyB' || e.key?.toLowerCase() === 'b' || e.key === 'لا';
    if (isKeyB && !isInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      if (document.querySelector('.modal.is-closing')) return;
      const notifModal = document.querySelector('.modal[data-modal="notifications"], .modal-notifications');
      if (notifModal) {
        closeModal();
      } else {
        const otherModal = document.querySelector('.modal:not(.modal-notifications):not([data-modal="notifications"])');
        if (!otherModal) {
          showNotifications();
        }
      }
      return;
    }

    // 6. ESC to close Omnisearch
    if (e.key === 'Escape') {
      const omni = document.getElementById('omnisearch-modal');
      if (omni) {
        e.preventDefault();
        closeOmnisearch();
        return;
      }
    }
  });
}
