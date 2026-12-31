'use strict';

import { state } from './state.js';
import { api } from './api.js';
import * as UI from '../shared/ui.js';
import { showToast, closeModal } from '../shared/ui.js';
import * as Navbar from '../shared/navbar.js';
import * as Sidebar from '../shared/sidebar.js';
import * as Auth from '../features/auth/auth.js';
import * as Dashboard from '../features/dashboard/dashboard.js';
import * as Projects from '../features/projects/projects.js';
import * as Tasks from '../features/tasks/tasks.js';
import * as Templates from '../features/templates/templates.js';
import * as Notifications from '../features/notifications/notifications.js';
import * as Router from './router.js';
import { loadData, renderApp, schedulePermissionGatedPrefetch, ensureWorkspaceCss } from './router.js';
import * as Events from './events.js';
import { handleClick, handleSubmit, handleInput, handleChange, init, bindWorkspaceDomListeners, bindSystemThemeListener, hydrateWorkspacePreferences } from './events.js';
import * as Utils from './utils.js';
import { setupGlobalShortcuts } from '../features/dashboard/omnisearch.js';
import { initRealtimeConnection, ensureRealtimeConnected } from './realtime.js';
import { recordBreadcrumb, reportClientError } from './telemetry.js';

// Enterprise Modular Registry: cleanly encapsulate all sub-modules
export const DarcApp = Object.freeze({
  UI, Navbar, Sidebar, Auth, Dashboard, Projects, Tasks,
  Templates, Notifications,
  Router, Events, Utils, state, api
});

// Non-enumerable, tamper-resistant internal namespace for telemetry & debugging
if (typeof window !== 'undefined' && !('__darc' in window)) {
  Object.defineProperty(window, '__darc', {
    value: DarcApp,
    writable: false,
    configurable: false,
    enumerable: false
  });
}

// Dual-layer Bridge: non-enumerable fallback access to prevent legacy DOM breakage
// while eliminating global enumerable pollution and third-party extension harvesting.
const _legacyBridge = {
  ...UI, ...Navbar, ...Sidebar, ...Auth, ...Dashboard, ...Projects, ...Tasks,
  ...Templates, ...Notifications,
  ...Router, ...Events, ...Utils
};

if (typeof window !== 'undefined') {
  for (const [key, value] of Object.entries(_legacyBridge)) {
    if (!(key in window)) {
      Object.defineProperty(window, key, {
        value,
        writable: true,
        configurable: true,
        enumerable: false
      });
    }
  }
}

let _workspaceRuntimeInitialized = false;
export function initWorkspaceRuntime({ runInit = false } = {}) {
  if (_workspaceRuntimeInitialized) {
    hydrateWorkspacePreferences();
    if (runInit) init();
    return;
  }

  if (typeof window !== 'undefined') {
    window._recentlyMovedTasks = window._recentlyMovedTasks || new Map();
  }

  setupGlobalShortcuts();
  bindWorkspaceDomListeners();
  bindSystemThemeListener();
  hydrateWorkspacePreferences();

  if (typeof document !== 'undefined') {
    document.addEventListener('click', (event) => {
      if (typeof handleClick === 'function') {
        handleClick(event).catch((error) => {
          reportClientError(error, { source: 'handleClick' });
          if (typeof showToast === 'function') showToast(error.message, true);
        });
      }
    });

    document.addEventListener('submit', (event) => {
      const formId = event.target.id || event.target.dataset.action || 'form';
      recordBreadcrumb('form.submit', `إرسال نموذج: ${formId}`);
      if (typeof handleSubmit === 'function') {
        handleSubmit(event).catch((error) => {
          reportClientError(error, { source: 'handleSubmit' });
          if (typeof showToast === 'function') showToast(error.message, true);
        });
      }
    });

    document.addEventListener('input', (e) => {
      try {
        if (typeof handleInput === 'function') handleInput(e);
      } catch (error) {
        reportClientError(error, { source: 'handleInput' });
      }
    });

    document.addEventListener('change', (e) => {
      if (typeof handleChange === 'function') {
        Promise.resolve(handleChange(e)).catch((error) => {
          reportClientError(error, { source: 'handleChange' });
          if (typeof showToast === 'function') showToast(error.message, true);
        });
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && typeof closeModal === 'function') closeModal();
    });
  }

  _workspaceRuntimeInitialized = true;
  if (typeof window !== 'undefined') {
    window.__darcWorkspaceBooted = true;
  }

  initRealtimeConnection();
  if (runInit) init();
  schedulePermissionGatedPrefetch();
}

export { loadData, renderApp, ensureRealtimeConnected, ensureWorkspaceCss, hydrateWorkspacePreferences, init };
