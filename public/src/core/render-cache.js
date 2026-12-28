/**
 * ==============================================================================
 * DARC Design Team — Universal Render Cache & DOM Memoization Engine
 * ==============================================================================
 * Architecture: Clean, modular, standalone render lifecycle governor.
 * Purpose:
 *   1. Eliminates redundant DOM innerHTML destruction during polling & events.
 *   2. Enforces container mount invariants (prevents blank screen regressions).
 *   3. Preserves horizontal & vertical scroll positions across same-view updates.
 *   4. Gathers telemetry on prevented CPU cycles and DOM layout reflows.
 * ==============================================================================
 */

export class RenderCacheEngine {
  constructor() {
    this._lastView = null;
    this._lastHtml = '';
    this._lastRenderTs = 0;
    this._metrics = {
      totalRenders: 0,
      bypassedRenders: 0,
      forcedRenders: 0
    };
  }

  /**
   * Evaluates whether the requested view render can be safely skipped.
   * Guarantees that empty or newly mounted containers are NEVER skipped.
   *
   * @param {string} view - The target view key (e.g. 'tasks', 'projects')
   * @param {string} html - The newly generated HTML string
   * @param {HTMLElement|null} container - The DOM container element (#main-content)
   * @param {boolean} force - Force re-render bypass flag
   * @returns {boolean} True if the render should be skipped (fast-path)
   */
  shouldSkipRender(view, html, container, force = false) {
    if (force) return false;
    if (!container) return true;

    // Safety Invariant: Empty container must ALWAYS receive its HTML without forcing innerHTML serialization
    if (!container.hasChildNodes()) {
      return false;
    }
    if (typeof container.childElementCount === 'number') {
      if (container.childElementCount === 0 && !(container.textContent || '').trim()) {
        return false;
      }
    } else if (container.innerHTML.trim() === '') {
      return false;
    }

    const isSameView = this._lastView === view;
    const isIdenticalHtml = this._lastHtml === html;

    if (isSameView && isIdenticalHtml) {
      this._metrics.bypassedRenders++;
      return true;
    }

    return false;
  }

  /**
   * Captures scroll offsets from the container and nested board / navigation elements.
   *
   * @param {HTMLElement|null} container - The container element
   * @param {boolean} isSameView - Whether navigating within the same view
   * @returns {{scrollTop: number, scrollLeft: number, boardScrollLeft: number|null, settingsNavScrollLeft: number|null, reportTabsScrollLeft: number|null, templateSidebarScrollLeft: number|null, templateSidebarScrollTop: number|null}}
   */
  captureScrollState(container, isSameView) {
    if (!container || !isSameView) {
      return {
        scrollTop: 0,
        scrollLeft: 0,
        boardScrollLeft: null,
        settingsNavScrollLeft: null,
        reportTabsScrollLeft: null,
        templateSidebarScrollLeft: null,
        templateSidebarScrollTop: null
      };
    }
    const board = container.querySelector('.board, .tasks-board, .board-columns');
    const settingsNav = container.querySelector('.settings-nav');
    const reportTabs = container.querySelector('.report-tabs');
    const templateSidebar = container.querySelector('.template-sidebar');
    return {
      scrollTop: container.scrollTop || 0,
      scrollLeft: container.scrollLeft || 0,
      boardScrollLeft: board ? board.scrollLeft : null,
      settingsNavScrollLeft: settingsNav ? settingsNav.scrollLeft : null,
      reportTabsScrollLeft: reportTabs ? reportTabs.scrollLeft : null,
      templateSidebarScrollLeft: templateSidebar ? templateSidebar.scrollLeft : null,
      templateSidebarScrollTop: templateSidebar ? templateSidebar.scrollTop : null
    };
  }

  /**
   * Restores captured scroll coordinates after the DOM has been updated.
   *
   * @param {HTMLElement|null} container - The container element
   * @param {{scrollTop: number, scrollLeft: number, boardScrollLeft: number|null, settingsNavScrollLeft: number|null, reportTabsScrollLeft: number|null, templateSidebarScrollLeft: number|null, templateSidebarScrollTop: number|null}} scrollState
   */
  restoreScrollState(container, scrollState) {
    if (!container || !scrollState) return;

    if (scrollState.scrollTop) {
      container.scrollTop = scrollState.scrollTop;
    }
    if (scrollState.scrollLeft) {
      container.scrollLeft = scrollState.scrollLeft;
    }

    if (scrollState.boardScrollLeft !== null && scrollState.boardScrollLeft !== undefined) {
      const newBoard = container.querySelector('.board, .tasks-board, .board-columns');
      if (newBoard) {
        newBoard.style.scrollSnapType = 'none';
        newBoard.scrollLeft = scrollState.boardScrollLeft;
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            if (newBoard && !(typeof window !== 'undefined' && window._isDraggingTask)) {
              newBoard.style.scrollSnapType = '';
            }
          });
        }
      }
    }

    if (scrollState.settingsNavScrollLeft !== null && scrollState.settingsNavScrollLeft !== undefined) {
      const newNav = container.querySelector('.settings-nav');
      if (newNav) {
        newNav.scrollLeft = scrollState.settingsNavScrollLeft;
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            const nav = container.querySelector('.settings-nav');
            if (nav && nav.scrollLeft !== scrollState.settingsNavScrollLeft) {
              nav.scrollLeft = scrollState.settingsNavScrollLeft;
            }
          });
        }
      }
    }

    if (scrollState.reportTabsScrollLeft !== null && scrollState.reportTabsScrollLeft !== undefined) {
      const newReportTabs = container.querySelector('.report-tabs');
      if (newReportTabs) {
        newReportTabs.scrollLeft = scrollState.reportTabsScrollLeft;
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            const tabs = container.querySelector('.report-tabs');
            if (tabs && tabs.scrollLeft !== scrollState.reportTabsScrollLeft) {
              tabs.scrollLeft = scrollState.reportTabsScrollLeft;
            }
          });
        }
      }
    }

    if (
      (scrollState.templateSidebarScrollLeft !== null && scrollState.templateSidebarScrollLeft !== undefined) ||
      (scrollState.templateSidebarScrollTop !== null && scrollState.templateSidebarScrollTop !== undefined)
    ) {
      const newSidebar = container.querySelector('.template-sidebar');
      if (newSidebar) {
        if (scrollState.templateSidebarScrollLeft !== null && scrollState.templateSidebarScrollLeft !== undefined) {
          newSidebar.scrollLeft = scrollState.templateSidebarScrollLeft;
        }
        if (scrollState.templateSidebarScrollTop !== null && scrollState.templateSidebarScrollTop !== undefined) {
          newSidebar.scrollTop = scrollState.templateSidebarScrollTop;
        }
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            const sidebar = container.querySelector('.template-sidebar');
            if (!sidebar) return;
            if (scrollState.templateSidebarScrollLeft !== null && scrollState.templateSidebarScrollLeft !== undefined && sidebar.scrollLeft !== scrollState.templateSidebarScrollLeft) {
              sidebar.scrollLeft = scrollState.templateSidebarScrollLeft;
            }
            if (scrollState.templateSidebarScrollTop !== null && scrollState.templateSidebarScrollTop !== undefined && sidebar.scrollTop !== scrollState.templateSidebarScrollTop) {
              sidebar.scrollTop = scrollState.templateSidebarScrollTop;
            }
          });
        }
      }
    }
  }

  /**
   * Commits the view and its HTML content into the cache after a successful render.
   *
   * @param {string} view - The rendered view key
   * @param {string} html - The rendered HTML string
   * @param {boolean} force - Whether this render was forced
   */
  commit(view, html, force = false) {
    this._lastView = view;
    this._lastHtml = html;
    this._lastRenderTs = Date.now();
    this._metrics.totalRenders++;
    if (force) {
      this._metrics.forcedRenders++;
    }
  }

  /**
   * Completely purges the cache.
   * Must be called whenever the app shell is remounted or on auth state changes.
   */
  invalidate() {
    this._lastView = null;
    this._lastHtml = '';
  }

  /**
   * Returns current render performance and efficiency telemetry.
   *
   * @returns {{totalRenders: number, bypassedRenders: number, forcedRenders: number, lastView: string|null, lastRenderTs: number, efficiencyRatio: number}}
   */
  getMetrics() {
    const total = this._metrics.totalRenders + this._metrics.bypassedRenders;
    const efficiencyRatio = total > 0 ? Math.round((this._metrics.bypassedRenders / total) * 100) : 0;
    return {
      ...this._metrics,
      lastView: this._lastView,
      lastRenderTs: this._lastRenderTs,
      efficiencyRatio
    };
  }
}

// Universal Singleton Instance
export const renderCache = new RenderCacheEngine();
