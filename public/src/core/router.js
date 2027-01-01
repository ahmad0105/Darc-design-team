import { state } from './state.js';
import { api, invalidateBootstrapEtag } from './api.js';
import { can, isAdmin, choose, esc, icon, currentViewTitle, hasSessionIndicator, applyCompanyFavicon } from './utils.js';
import { saveOfflineBootstrap, getOfflineBootstrap, getOfflineBootstrapAsync, clearOfflineBootstrap, getPendingMutations } from './offline.js';
import { showToast, hideSplashScreen } from '../shared/ui.js';
import { recordBreadcrumb } from './telemetry.js';
import { renderNavbar, initSyncIndicatorListener } from '../shared/navbar.js';
import { renderSidebar, renderSidebarBackdrop } from '../shared/sidebar.js';
import { renderCache } from './render-cache.js';

export function canAccessView(view) {
  if (!state.data) return true;
  if (view === 'dashboard') return can('view_dashboard');
  if (view === 'projects' || view === 'project-detail') return can('view_projects');
  if (view === 'tasks') return can('create_tasks') || can('edit_tasks') || can('delete_tasks') || can('assign_tasks') || can('review_tasks') || can('approve_tasks') || can('manage_reminders') || can('view_projects') || isAdmin();
  if (view === 'documents') return can('upload_documents') || can('delete_documents') || can('view_projects') || can('review_tasks') || can('approve_tasks') || can('edit_tasks') || isAdmin();
  if (view === 'suppliers') return can('view_suppliers') || can('send_rfq') || can('manage_suppliers') || isAdmin();
  if (view === 'templates') return can('manage_templates') || isAdmin();
  if (view === 'team') return isAdmin() || can('manage_users');
  if (view === 'reports') return can('view_reports') || isAdmin();
  if (view === 'settings') return true;
  return false;
}

export function getFirstAllowedView() {
  const order = ['dashboard', 'projects', 'tasks', 'documents', 'team', 'reports', 'templates', 'suppliers', 'settings'];
  for (const v of order) {
    if (canAccessView(v)) return v;
  }
  return 'dashboard';
}

initSyncIndicatorListener();

let _dragDropLoaded = false;
function ensureDragDropLoaded() {
  if (_dragDropLoaded || typeof window === 'undefined') return;
  _dragDropLoaded = true;
  import('./dragdrop.js')
    .then((mod) => {
      if (mod && typeof mod.bindDragDropRouter === 'function') {
        mod.bindDragDropRouter(renderView);
      }
    })
    .catch(() => {
      _dragDropLoaded = false;
    });
}

let _workspaceCssReady = false;
let _workspaceCssPromise = null;
function positionWorkspaceCssBeforeOverrides() {
  if (typeof document === 'undefined') return;
  try {
    const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    const wsLink = links.find((l) => (l.getAttribute('href') || '').includes('workspace-bundle'));
    const overrideLink = links.find((l) => {
      const h = l.getAttribute('href') || '';
      return h.includes('/main-') || h.endsWith('/styles.css');
    });
    if (wsLink && overrideLink && overrideLink.parentNode && wsLink !== overrideLink) {
      overrideLink.parentNode.insertBefore(wsLink, overrideLink);
    }
  } catch (_) {}
}

export function ensureWorkspaceCss() {
  if (_workspaceCssReady || typeof document === 'undefined') return Promise.resolve();
  if (!_workspaceCssPromise) {
    _workspaceCssPromise = import('../styles/workspace-bundle.css')
      .then(() => {
        positionWorkspaceCssBeforeOverrides();
        _workspaceCssReady = true;
        if (state.view === 'project-detail' && state.projectTab === 'timeline' && typeof window !== 'undefined' && typeof window.drawTimelineArrows === 'function') {
          window._lastArrowsFingerprint = null;
          requestAnimationFrame(() => window.drawTimelineArrows());
        }
      })
      .catch(() => { _workspaceCssPromise = null; });
  }
  return _workspaceCssPromise;
}

if (typeof window !== 'undefined' && !window._darcCssOnlineRetryBound) {
  window._darcCssOnlineRetryBound = true;
  window.addEventListener('online', () => {
    if (!_workspaceCssReady && state.data?.user) {
      ensureWorkspaceCss();
    }
  });
}

export function renderApp() {
  applyCompanyFavicon();
  if (!_workspaceCssReady && typeof document !== 'undefined') {
    ensureWorkspaceCss().then(() => {
      if (_workspaceCssReady) hideSplashScreen();
    });
  }
  if (state.data && !canAccessView(state.view)) {
    state.view = getFirstAllowedView();
  }

  // Synchronize URL hash when entering authenticated workspace from #login, #forgot, or empty hash
  if (typeof window !== 'undefined') {
    const currentHash = window.location.hash.replace(/^#/, '');
    if (!currentHash || currentHash === 'login' || currentHash === 'forgot') {
      let targetHash = state.view;
      if (state.view === 'project-detail' && state.activeProjectId) {
        targetHash = `project-detail?id=${encodeURIComponent(state.activeProjectId)}${state.projectTab ? `&tab=${encodeURIComponent(state.projectTab)}` : ''}`;
      } else if (state.view === 'settings' && state.settingsSection) {
        targetHash = `settings?section=${encodeURIComponent(state.settingsSection)}`;
      }
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `#${targetHash}`);
      } else {
        window._isInternalNav = true;
        window.location.hash = `#${targetHash}`;
      }
    }
  }

  if (typeof window !== 'undefined' && typeof window.cleanupTurnstile === 'function') {
    window.cleanupTurnstile();
  }

  document.body.classList.add('in-app');
  document.body.classList.toggle('is-ltr', state.lang === 'en');
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';

  if (_workspaceCssReady) {
    hideSplashScreen();
  } else {
    setTimeout(hideSplashScreen, 1500);
  }
  document.getElementById('app').innerHTML = `
    <div class="app-shell ${state.lang === 'en' ? 'is-ltr' : ''}">
      ${renderSidebarBackdrop()}
      ${renderSidebar()}
      <section class="workspace">
        ${(state.data?.isDemo || state.data?.user?.id === 'usr_demo') ? `
        <div class="demo-showcase-banner">
          <div class="demo-showcase-content">
            <span class="demo-showcase-badge">${choose('بيئة عرض تجريبية', 'DEMO SHOWCASE')}</span>
            <span class="demo-showcase-timer" style="display:inline-flex;align-items:center;gap:4px;">${icon('clock', 12)} ${choose('تنظيف ذاتي كل 15 دقيقة', 'Auto-resets every 15m')}</span>
            <span class="demo-showcase-desc">${choose('مساحة تفاعلية مخصصة لاستعراض قدرات المنصة — تُحذف الملفات والتعديلات تلقائياً كل 15 دقيقة لحماية السيرفر ونظافة العرض.', 'Interactive sandbox showcasing DARC capabilities — all demo changes & uploads automatically purge every 15 minutes.')}</span>
          </div>
          <div class="demo-showcase-actions">
            <button class="btn btn-xs demo-showcase-btn" data-action="reset-demo-sandbox" style="display:inline-flex;align-items:center;gap:5px;">
              <span>${icon('refresh', 12)}</span>
              <span>${choose('إعادة ضبط الآن', 'Reset Now')}</span>
            </button>
          </div>
        </div>` : ''}
        ${renderNavbar()}
        <main id="main-content" class="workspace-content"></main>
      </section>
    </div>
    <div id="modal-root"></div>`;
  renderCache.invalidate();
  renderView(true);
  ensureDragDropLoaded();
  schedulePermissionGatedPrefetch();
}

let _prefetchScheduled = false;
const _loadedModules = new Set();

export function resetPrefetchSchedule() {
  _prefetchScheduled = false;
}

export function schedulePermissionGatedPrefetch() {
  if (typeof window === 'undefined' || !state.data?.user) return;
  if (_prefetchScheduled) return;
  _prefetchScheduled = true;

  const executePrefetch = () => {
    if (!state.data?.user) return;
    const tasks = [];

    // Settings (Profile & Personal preferences) is accessible to all authenticated team members
    if (canAccessView('settings') && !_loadedModules.has('settings')) {
      tasks.push(ensureViewLoaded('settings'));
    }

    // Reports: Gated dynamically by live role permissions (can('view_reports') or isAdmin)
    if (canAccessView('reports') && !_loadedModules.has('reports')) {
      tasks.push(ensureViewLoaded('reports'));
    }

    // Documents: Gated dynamically by upload/delete permissions or isAdmin
    if (canAccessView('documents') && !_loadedModules.has('documents')) {
      tasks.push(ensureViewLoaded('documents'));
    }

    // Warm core offline modal chunks quietly into Service Worker cache once idle
    if (canAccessView('tasks')) {
      tasks.push(import('../features/tasks/task-modal.js'));
    }
    if (canAccessView('projects')) {
      tasks.push(import('../features/projects/project-modals.js'));
    }

    if (tasks.length) {
      Promise.allSettled(tasks).catch(() => {});
    }
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(executePrefetch, { timeout: 3500 });
  } else {
    setTimeout(executePrefetch, 2000);
  }
}

const _viewLoaders = {
  reports: () => import('../features/reports/reports.js'),
  settings: () => import('../features/settings/settings.js'),
  team: () => import('../features/settings/settings.js'),
  documents: () => import('../features/documents/documents.js'),
  suppliers: () => import('../features/suppliers/suppliers.js'),
};

const _loadingPromises = new Map();

export async function ensureViewLoaded(view) {
  if (_loadedModules.has(view)) return;
  if (_loadingPromises.has(view)) return _loadingPromises.get(view);

  const loader = _viewLoaders[view];
  if (!loader) return;

  const loadTask = (async () => {
    try {
      const mod = await loader();
      _loadedModules.add(view);
      if (view === 'settings') _loadedModules.add('team');
      if (view === 'team') _loadedModules.add('settings');
      for (const [key, value] of Object.entries(mod)) {
        if (!(key in window) || window[key] === undefined) {
          Object.defineProperty(window, key, {
            value,
            writable: true,
            configurable: true,
            enumerable: false
          });
        }
      }
    } catch (err) {
      console.error('[Router] Failed to load module for view:', view, err);
      throw err;
    } finally {
      _loadingPromises.delete(view);
    }
  })();

  _loadingPromises.set(view, loadTask);
  return loadTask;
}

export function renderView(force = false) {
  if (!force && (window._isDraggingTask || window._isKeyboardDraggingTask || window._isTouchHoldingTask)) {
    window._pendingRenderAfterDrag = true;
    return;
  }
  const main = document.getElementById('main-content');
  if (!main) return;
  if (!canAccessView(state.view)) {
    state.view = getFirstAllowedView();
  }

  // Preserve scroll states across re-renders of the same view
  const isSameView = renderCache._lastView === state.view;
  const scrollState = renderCache.captureScrollState(main, isSameView);

  let html = '';
  if (state.view === 'dashboard' && typeof window.renderDashboard === 'function') html = window.renderDashboard();
  if (state.view === 'projects' && typeof window.renderProjects === 'function') html = window.renderProjects();
  if (state.view === 'tasks' && typeof window.renderTasks === 'function') html = window.renderTasks();
  if (state.view === 'documents' && typeof window.renderDocuments === 'function') html = window.renderDocuments();
  if (state.view === 'suppliers' && typeof window.renderSuppliers === 'function') html = window.renderSuppliers();
  if (state.view === 'templates' && typeof window.renderTemplates === 'function') html = window.renderTemplates();
  if (state.view === 'team' && typeof window.renderTeam === 'function') html = window.renderTeam();
  if (state.view === 'reports' && typeof window.renderReports === 'function') html = window.renderReports();
  if (state.view === 'settings' && typeof window.renderSettings === 'function') html = window.renderSettings();
  if (state.view === 'project-detail' && typeof window.renderProjectDetail === 'function') html = window.renderProjectDetail();

  if (_viewLoaders[state.view] && !_loadedModules.has(state.view)) {
    ensureViewLoaded(state.view)
      .then(() => {
        renderView(true);
      })
      .catch(() => {
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
          showToast(choose('تعذر فتح هذه الصفحة أثناء انقطاع الاتصال.', 'Unable to load this view while offline.'), true);
        }
      });
    if (!html) {
      html = `<div class="loading-state" style="display:flex;justify-content:center;align-items:center;min-height:300px;"><div class="spinner"></div></div>`;
    }
  }

  // Fast-path memoization: delegate to renderCache
  if (renderCache.shouldSkipRender(state.view, html, main, force)) {
    return;
  }

  renderCache.commit(state.view, html, force);
  main.innerHTML = html;

  // Restore scroll positions so user stays exactly where they were
  renderCache.restoreScrollState(main, scrollState);
  
  if (state.view === 'tasks' || state.view === 'project-detail') {
    requestAnimationFrame(() => {
      if (typeof window.verifyBoardSymmetry === 'function') {
        window.verifyBoardSymmetry();
      }
    });
  }
  
  if (state.view === 'project-detail' && state.projectTab === 'timeline') {
    requestAnimationFrame(() => {
      if (typeof window.drawTimelineArrows === 'function') window.drawTimelineArrows();
    });
  }
}

export function switchView(view, projectId = undefined, options = {}) {
  if (!_workspaceCssReady && state.data?.user) {
    ensureWorkspaceCss();
  }
  if (state.data && !canAccessView(view)) {
    view = getFirstAllowedView();
  }
  recordBreadcrumb('navigation', `الانتقال إلى واجهة #${view}${projectId ? ` (مشروع: ${projectId})` : ''}`);
  state.view = view;
  if (projectId !== undefined) state.activeProjectId = projectId;
  if (view === 'settings' && !state.settingsSection) state.settingsSection = 'profile';
  if (options && Object.prototype.hasOwnProperty.call(options, 'deepLinkTaskId')) {
    state._activeDeepLinkTaskId = options.deepLinkTaskId || null;
  } else if (view !== 'tasks' && view !== 'project-detail') {
    state._activeDeepLinkTaskId = null;
  }
  state.sidebarOpen = false;
  document.querySelector('.sidebar')?.classList.remove('open');
  document.querySelector('.sidebar-backdrop')?.classList.remove('visible');

  // Instant 0ms visual feedback on navigation buttons
  document.querySelectorAll('.nav-item').forEach((btn) => {
    const v = btn.dataset.view;
    const isActive = v === view || (v === 'projects' && view === 'project-detail');
    btn.classList.toggle('active', isActive);
  });

  const titleEl = document.querySelector('.topbar-title');
  if (titleEl) titleEl.textContent = currentViewTitle();

  try {
    let hashStr = view;
    const preservedTaskId = options?.deepLinkTaskId || (state._activeDeepLinkTaskId && document.getElementById('task-form')?.dataset?.taskId === state._activeDeepLinkTaskId ? state._activeDeepLinkTaskId : null);
    if (view === 'project-detail' && state.activeProjectId) {
      hashStr = `project-detail?id=${encodeURIComponent(state.activeProjectId)}${state.projectTab ? `&tab=${encodeURIComponent(state.projectTab)}` : ''}${preservedTaskId ? `&task=${encodeURIComponent(preservedTaskId)}` : ''}`;
    } else if (view === 'tasks' && preservedTaskId) {
      hashStr = `tasks?task=${encodeURIComponent(preservedTaskId)}`;
    } else if (view === 'settings' && state.settingsSection) {
      hashStr = `settings?section=${encodeURIComponent(state.settingsSection)}`;
    }
    if (typeof window !== 'undefined' && window.location.hash.replace(/^#/, '') !== hashStr) {
      window._isInternalNav = true;
      window.location.hash = hashStr;
    }
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('darc_last_route', JSON.stringify({
        view: state.view,
        activeProjectId: state.activeProjectId,
        projectTab: state.projectTab,
        settingsSection: state.settingsSection
      }));
    }
  } catch (e) {}

  const resetScroll = () => {
    const main = document.getElementById('main-content');
    if (main) {
      main.scrollTop = 0;
      main.scrollLeft = 0;
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  };

  if (_viewLoaders[view] && !_loadedModules.has(view)) {
    requestAnimationFrame(() => {
      renderView();
      resetScroll();
    });
    ensureViewLoaded(view)
      .then(() => {
        renderView(true);
      })
      .catch(() => {
        const main = document.getElementById('main-content');
        if (main && state.view === view) {
          main.innerHTML = `
            <div class="empty" style="padding:48px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
              <span>${icon('alert', 24)}</span>
              <strong>${choose('تعذر تحميل الواجهة', 'Failed to load view')}</strong>
              <span style="color:var(--ink-soft);font-size:13px;">${choose('يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.', 'Please check your connection and try again.')}</span>
              <button class="btn btn-primary btn-sm" data-action="retry-view" data-view="${esc(view)}" style="margin-top:8px;">
                ${choose('إعادة المحاولة', 'Retry')}
              </button>
            </div>
          `;
        }
      });
    return;
  }

  requestAnimationFrame(() => {
    renderView();
    resetScroll();
  });
}

export async function refreshView(silent = false) { try { await loadData(silent); } catch (error) { showToast(error.message, true); } }

let _inFlightLoadData = null;

export async function loadData(silent = false) {
  // Pause silent background bootstrap refreshes when tab is hidden or browser is offline
  if (silent) {
    if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
      return state.data;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      return state.data;
    }
  }

  // Deduplicate concurrent loadData() calls so rapid navigation/focus never bursts /api/bootstrap
  if (_inFlightLoadData) {
    return _inFlightLoadData;
  }

  _inFlightLoadData = _loadDataImpl(silent).finally(() => {
    _inFlightLoadData = null;
  });
  return _inFlightLoadData;
}

async function _loadDataImpl(silent = false) {
  try {
    const hasSession = hasSessionIndicator();
    if (!hasSession) {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('darc_user_id');
      }
      try { clearOfflineBootstrap(); } catch (e) {}
      resetPrefetchSchedule();
      state.data = null;
      state.view = 'login';
      const unauthErr = new Error('No session');
      unauthErr.status = 401;
      throw unauthErr;
    }

    // SWR (Stale-While-Revalidate): Pre-paint from local cache ONLY when offline
    // (online cold boot waits for /api/bootstrap to preserve Zero-Trust and avoid double renderApp)
    if (!state.data && typeof navigator !== 'undefined' && navigator.onLine === false) {
      const cached = getOfflineBootstrap();
      if (cached && cached.user) {
        state.data = cached;
        if (state.view === 'login' || !canAccessView(state.view)) {
          state.view = getFirstAllowedView();
        }
        requestAnimationFrame(() => renderApp());
      }
    }

    // Preload drag-and-drop in parallel with bootstrap when session is active
    ensureDragDropLoaded();

    const isTrashSection = state.view === 'settings' && state.settingsSection === 'trash';
    const trashPromise = isTrashSection && !state.trashLoaded
      ? api('/api/trash', { silent: true }).catch(() => null)
      : null;

    let payload = await api('/api/bootstrap', { silent });
    if (payload === null) {
      // HTTP 304 Not Modified
      if (state.data && state.data.user) {
        // Cache is completely identical and data is in memory: 0ms CPU & 0 DOM ops
        if (getPendingMutations().length === 0) {
          let hadPending = false;
          ['tasks', 'projects', 'comments', 'documents'].forEach(key => {
            if (Array.isArray(state.data[key])) {
              state.data[key].forEach(e => {
                if (e._isOfflinePending) {
                  delete e._isOfflinePending;
                  hadPending = true;
                }
              });
            }
          });
          if (hadPending) {
            saveOfflineBootstrap(state.data);
            if (typeof document !== 'undefined') {
              document.querySelectorAll('.badge-offline-pending').forEach(badge => badge.remove());
            }
          }
        }
        return;
      }
      // Memory is empty (fresh page load or hard reload): recover from offline storage
      const offline = await getOfflineBootstrapAsync();
      if (offline && offline.user) {
        payload = offline;
      } else {
        invalidateBootstrapEtag();
        payload = await api('/api/bootstrap', { silent: false, headers: { 'Cache-Control': 'no-cache, no-store' } });
      }
      if (!payload || !payload.user) return;
    }
    
    // Invariant guard: If outbox is empty, wipe any orphan pending badges
    if (getPendingMutations().length === 0) {
      ['tasks', 'projects', 'comments', 'documents'].forEach(key => {
        if (Array.isArray(payload?.[key])) {
          payload[key].forEach(e => {
            if (e._isOfflinePending) delete e._isOfflinePending;
          });
        }
      });
      if (typeof document !== 'undefined') {
        document.querySelectorAll('.badge-offline-pending').forEach(badge => badge.remove());
      }
    }

    // Save to offline storage non-blockingly for instant access when offline
    saveOfflineBootstrap(payload);
    state.isOffline = false;

    // Resolve pre-fetched trash if on recycle bin section
    if (trashPromise) {
      try {
        const trashData = await trashPromise;
        if (trashData) {
          state.trash = Array.isArray(trashData) ? trashData : (trashData.trash || [
            ...(trashData.projects || []).map(p => ({...p, type:'project'})),
            ...(trashData.tasks || []).map(t => ({...t, type:'task'})),
            ...(trashData.documents || []).map(d => ({...d, type:'document'})),
            ...(trashData.suppliers || []).map(s => ({...s, type:'supplier'}))
          ]);
          state.trashLoaded = true;
          if (typeof sessionStorage !== 'undefined') {
            sessionStorage.setItem('darc_trash_cache', JSON.stringify(state.trash));
          }
        }
      } catch (e) {}
    }

    // Optimistic Preservation Guard: Only preserve genuinely unsynced offline creations & still-newer drag moves
    // (Never resurrect tasks/projects deleted by this or another user!)
    const pendingMutations = getPendingMutations();
    const pendingTaskCreateIds = new Set(
      pendingMutations.filter(m => m?.method === 'POST' && m?.path === '/api/tasks' && m?.body?.id).map(m => m.body.id)
    );
    const pendingProjCreateIds = new Set(
      pendingMutations.filter(m => m?.method === 'POST' && m?.path === '/api/projects' && m?.body?.id).map(m => m.body.id)
    );
    const pendingTaskDeleteIds = new Set(
      pendingMutations.filter(m => m?.method === 'DELETE' && typeof m?.path === 'string' && m.path.startsWith('/api/tasks/') && !m.path.includes('/comments/')).map(m => m.path.split('/')[3])
    );

    if (state.data?.tasks && payload?.tasks) {
      const now = Date.now();
      if (pendingTaskDeleteIds.size > 0) {
        payload.tasks = payload.tasks.filter(t => !pendingTaskDeleteIds.has(t.id));
      }
      const payloadTaskIds = new Set(payload.tasks.map(t => t.id));
      for (const localTask of state.data.tasks) {
        if (!payloadTaskIds.has(localTask.id)) {
          if (localTask._isOfflinePending || pendingTaskCreateIds.has(localTask.id)) {
            payload.tasks.unshift(localTask);
            payloadTaskIds.add(localTask.id);
          }
        } else {
          // Only preserve optimistic drag move if server record is NOT strictly newer than the local drag gesture
          const movedInfo = window._recentlyMovedTasks?.get(localTask.id);
          if (movedInfo && (now - movedInfo.timestamp < 20000)) {
            const targetInPayload = payload.tasks.find(t => t.id === localTask.id);
            const serverTs = targetInPayload?.updatedAt ? new Date(targetInPayload.updatedAt).getTime() : NaN;
            if (targetInPayload && (isNaN(serverTs) || serverTs <= movedInfo.timestamp + 1500)) {
              targetInPayload.status = movedInfo.status;
              if (movedInfo.progress !== undefined) {
                targetInPayload.progress = movedInfo.progress;
              }
              if (movedInfo.sortOrder !== undefined) {
                targetInPayload.sortOrder = movedInfo.sortOrder;
                targetInPayload.sort_order = movedInfo.sortOrder;
                if (!targetInPayload.customFields) targetInPayload.customFields = {};
                targetInPayload.customFields.sortOrder = movedInfo.sortOrder;
                targetInPayload.customFields.sort_order = movedInfo.sortOrder;
                if (!targetInPayload.custom_fields) targetInPayload.custom_fields = {};
                targetInPayload.custom_fields.sortOrder = movedInfo.sortOrder;
                targetInPayload.custom_fields.sort_order = movedInfo.sortOrder;
              }
            } else if (!isNaN(serverTs) && serverTs > movedInfo.timestamp + 1500) {
              window._recentlyMovedTasks?.delete(localTask.id);
            }
          }
        }
      }
    }

    if (state.data?.projects && payload?.projects) {
      const payloadProjIds = new Set(payload.projects.map(p => p.id));
      for (const localProj of state.data.projects) {
        if (!payloadProjIds.has(localProj.id)) {
          if (localProj._isOfflinePending || pendingProjCreateIds.has(localProj.id)) {
            payload.projects.unshift(localProj);
            payloadProjIds.add(localProj.id);
          }
        }
      }
    }
    
    // Deep entity check: Ensure reorders, status, metadata, comments, notifications & reminders trigger re-render
    let hasEntityChanged = false;
    if (state.data && payload) {
      if (state.data.updatedAt !== payload.updatedAt) {
        hasEntityChanged = true;
      } else if (state.data.tasks?.length !== payload.tasks?.length || state.data.projects?.length !== payload.projects?.length) {
        hasEntityChanged = true;
      } else {
        const oldTasks = state.data.tasks || [];
        const newTasks = payload.tasks || [];
        for (let i = 0; i < newTasks.length; i++) {
          const nt = newTasks[i], ot = oldTasks[i];
          if (
            !ot ||
            ot.id !== nt.id ||
            ot.status !== nt.status ||
            (ot.sortOrder ?? ot.sort_order) !== (nt.sortOrder ?? nt.sort_order) ||
            ot.progress !== nt.progress ||
            ot.titleAr !== nt.titleAr ||
            ot.titleEn !== nt.titleEn ||
            ot.descriptionAr !== nt.descriptionAr ||
            ot.priority !== nt.priority ||
            ot.assigneeId !== nt.assigneeId ||
            ot.dueDate !== nt.dueDate ||
            (ot.updatedAt || ot.updated_at) !== (nt.updatedAt || nt.updated_at)
          ) {
            hasEntityChanged = true;
            break;
          }
        }
        if (!hasEntityChanged) {
          const oldProjs = state.data.projects || [];
          const newProjs = payload.projects || [];
          for (let i = 0; i < newProjs.length; i++) {
            const np = newProjs[i], op = oldProjs[i];
            if (!op || op.id !== np.id || op.lifecycle !== np.lifecycle || op.health !== np.health || op.progress !== np.progress || (op.updatedAt || op.updated_at) !== (np.updatedAt || np.updated_at)) {
              hasEntityChanged = true;
              break;
            }
          }
        }
        if (!hasEntityChanged) {
          const oldDocs = state.data.documents || [];
          const newDocs = payload.documents || [];
          if (oldDocs.length !== newDocs.length) {
            hasEntityChanged = true;
          } else {
            for (let i = 0; i < newDocs.length; i++) {
              const nd = newDocs[i], od = oldDocs[i];
              if (
                !od ||
                od.id !== nd.id ||
                od.status !== nd.status ||
                od.originalName !== nd.originalName ||
                (od.supersededBy || od.superseded_by) !== (nd.supersededBy || nd.superseded_by) ||
                (od.updatedAt || od.updated_at) !== (nd.updatedAt || nd.updated_at) ||
                (od.deletedAt || od.deleted_at) !== (nd.deletedAt || nd.deleted_at)
              ) {
                hasEntityChanged = true;
                break;
              }
            }
          }
        }
        if (!hasEntityChanged) {
          const oldComments = state.data.comments || [];
          const newComments = payload.comments || [];
          if (oldComments.length !== newComments.length) {
            hasEntityChanged = true;
          } else {
            for (let i = 0; i < newComments.length; i++) {
              const nc = newComments[i], oc = oldComments[i];
              if (!oc || oc.id !== nc.id || oc.content !== nc.content || (oc.updatedAt || oc.updated_at) !== (nc.updatedAt || nc.updated_at)) {
                hasEntityChanged = true;
                break;
              }
            }
          }
        }
        if (!hasEntityChanged) {
          const oldNotifs = state.data.notifications || [];
          const newNotifs = payload.notifications || [];
          if (oldNotifs.length !== newNotifs.length) {
            hasEntityChanged = true;
          } else {
            for (let i = 0; i < newNotifs.length; i++) {
              const nn = newNotifs[i], on = oldNotifs[i];
              if (!on || on.id !== nn.id || Boolean(on.read || on.readAt) !== Boolean(nn.read || nn.readAt)) {
                hasEntityChanged = true;
                break;
              }
            }
          }
        }
      }
    }

    const isDataChanged = !state.data || hasEntityChanged ||
      state.data.comments?.length !== payload.comments?.length ||
      state.data.documents?.length !== payload.documents?.length ||
      state.data.users?.length !== payload.users?.length ||
      state.data.auditLogs?.length !== payload.auditLogs?.length ||
      state.data.notifications?.length !== payload.notifications?.length ||
      state.data.reminders?.length !== payload.reminders?.length;
    
    if (isDataChanged || state.view === 'login') {
      if (payload && payload.user) {
        state.data = payload;
      }
      if (state.view === 'login' || !canAccessView(state.view)) {
        state.view = getFirstAllowedView();
      }
      const hasOpenModal = Boolean(document.getElementById('modal-root')?.children?.length);
      const isDragging = Boolean(
        window._isDraggingTask ||
        window._isTouchHoldingTask ||
        window._isKeyboardDraggingTask ||
        document.querySelector('.is-dragging') ||
        document.querySelector('.touch-dragging') ||
        document.querySelector('.drag-placeholder')
      );
      const isTyping = Boolean(
        document.activeElement && 
        ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) &&
        document.getElementById('main-content')?.contains(document.activeElement)
      );

      // Do not disrupt ongoing touch/mouse drags or active typing during silent background sync
      if (silent && (isDragging || isTyping)) {
        return;
      }

      if (!silent && !hasOpenModal) {
        requestAnimationFrame(() => renderApp());
      } else {
        requestAnimationFrame(() => renderView());
      }
    } else {
      // Just update state silently without re-rendering the DOM
      if (payload && payload.user) {
        state.data = payload; 
      } 
      if (!canAccessView(state.view)) {
        state.view = getFirstAllowedView();
        requestAnimationFrame(() => renderView());
      }
    }
  } catch (error) {
    // If unauthorized or forbidden, do NOT fallback to previous user's offline cache
    if (error && (error.status === 401 || error.status === 403)) {
      throw error;
    }
    const cachedData = await getOfflineBootstrapAsync();
    if (cachedData) {
      state.data = cachedData;
      if (!canAccessView(state.view)) {
        state.view = getFirstAllowedView();
      }
      state.isOffline = true;
      const hasOpenModal = Boolean(document.getElementById('modal-root')?.children?.length);
      if (!silent && !hasOpenModal) renderApp();
      else renderView();
      return;
    }
    throw error;
  }
}

if (typeof window !== 'undefined') {
  window.renderApp = renderApp;
  window.renderView = renderView;
  window.renderCache = renderCache;
}
