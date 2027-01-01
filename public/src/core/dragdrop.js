import { state } from './state.js';
import { api } from './api.js';
import { showToast } from '../shared/ui.js';
import { choose, esc, setSavedTaskSort, canUserMoveTask, getTaskSortOrder, hasFiniteTaskSortOrder } from '../core/utils.js';

let _renderViewRef = null;
export function bindDragDropRouter(renderViewFn) {
  if (typeof renderViewFn === 'function') _renderViewRef = renderViewFn;
}
function renderView(force = false) {
  if (typeof _renderViewRef === 'function') return _renderViewRef(force);
  if (typeof window !== 'undefined' && typeof window.renderView === 'function') return window.renderView(force);
}

let placeholder = null;
let activeDraggedTaskId = null;
let draggedCardHeight = 64;
let autoScrollRaf = null;
let currentMouseX = -1;
let currentMouseY = -1;
let prevMouseX = -1;
let currentTilt = 0;
let isDraggingActive = false;

// Active Unified Pointer Drag State (Mouse + Touch + Stylus)
let dragCard = null;
let dragGhost = null;
let dragStartX = 0;
let dragStartY = 0;
let dragOffsetX = 0;
let dragOffsetY = 0;
let isPointerDragging = false;
let isFinalizingDrop = false;
let activePointerId = null;
let activeTouchId = null;
let touchHoldTimer = null;
let currentPointerType = 'mouse';
let lastWindowWidth = typeof window !== 'undefined' ? window.innerWidth : 0;

// Per-task rollback snapshots & serialized reorder queue
const pendingRollbackSnapshots = new Map();
let reorderRequestChain = Promise.resolve();
const SORT_STEP = 65536;

function isCardHidden(el) {
  if (!el) return true;
  if (el.style?.display === 'none') return true;
  if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
    const cs = window.getComputedStyle(el);
    if (cs && cs.display === 'none') return true;
  }
  return false;
}

function isSameBoardColumn(taskStatus, colStatus) {
  if (colStatus === 'review') return ['review', 'approval', 'blocked'].includes(taskStatus);
  return taskStatus === colStatus;
}

function syncColumnUiMeta(column) {
  if (!column) return;
  const cardsContainer = column.querySelector('.board-cards');
  if (!cardsContainer) return;
  const visibleCards = Array.from(cardsContainer.querySelectorAll('.task-card')).filter(c => !isCardHidden(c));
  const countEl = column.querySelector('.board-count');
  if (countEl) countEl.textContent = String(visibleCards.length);
  const emptyEl = cardsContainer.querySelector('.empty');
  if (emptyEl) {
    emptyEl.style.display = visibleCards.length === 0 ? '' : 'none';
  }
}

// Accessible Keyboard Drag State
let keyboardDraggedTaskId = null;
let keyboardDraggedCard = null;
let keyboardOriginalStatus = null;
let keyboardOriginalSortOrder = null;
let keyboardOriginalColumn = null;
let keyboardOriginalIndex = -1;

function findNonCollidingMidpoint(low, high, occupiedOrders) {
  if (!Number.isFinite(low) || !Number.isFinite(high) || high <= low) return null;
  if (high - low > 1) {
    const intMid = Math.floor((low + high) / 2);
    if (intMid > low && intMid < high && !occupiedOrders.has(intMid)) {
      return intMid;
    }
  }
  let lo = low;
  let hi = high;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (!(mid > lo && mid < hi)) break;
    if (!occupiedOrders.has(mid)) return mid;
    lo = mid;
  }
  lo = low;
  hi = high;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (!(mid > lo && mid < hi)) break;
    if (!occupiedOrders.has(mid)) return mid;
    hi = mid;
  }
  return null;
}

// Screen Reader Live Region Announcer
function announceDnd(message) {
  let announcer = document.getElementById('dnd-live-announcer');
  if (!announcer) {
    announcer = document.createElement('div');
    announcer.id = 'dnd-live-announcer';
    announcer.className = 'sr-only';
    announcer.setAttribute('aria-live', 'assertive');
    announcer.setAttribute('aria-atomic', 'true');
    document.body.appendChild(announcer);
  }
  announcer.textContent = '';
  setTimeout(() => { announcer.textContent = message; }, 40);
}

// Dynamic High-Fidelity Placeholder with Adaptive Height & Smooth Snapping
function getOrCreatePlaceholder(height) {
  if (!placeholder) {
    placeholder = document.createElement('div');
    placeholder.className = 'drag-placeholder';
  }
  const h = Math.max(48, Math.min(220, height || draggedCardHeight || 64));
  placeholder.style.height = `${h}px`;
  placeholder.innerHTML = `<span>↓ ${choose('الموضع الجديد للمهمة', 'Drop position')}</span>`;
  return placeholder;
}

function removePlaceholder() {
  if (placeholder && placeholder.parentNode) {
    placeholder.parentNode.removeChild(placeholder);
  }
}

// Gold-Standard Nearest Element Algorithm (Linear / Atlassian Pragmatic DND Standard)
// Calculates exact distance offset from cursor center to each card center to eliminate jitter & jumping
function getDragAfterElement(cardsContainer, clientY) {
  const cards = Array.from(cardsContainer.querySelectorAll('.task-card:not(.is-dragging):not(#active-drag-ghost)'))
    .filter(c => !isCardHidden(c));
  if (cards.length === 0) return null;

  return cards.reduce((closest, card) => {
    const box = card.getBoundingClientRect();
    const offset = clientY - (box.top + box.height / 2);
    // Elements below cursor have negative offset (closer to 0 is the immediate next card)
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: card };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Universal Multi-Engine RTL Scroll Type Detector
function getRtlScrollType() {
  if (typeof window === 'undefined') return 'reverse';
  if (window.__rtlScrollType) return window.__rtlScrollType;
  try {
    const def = document.createElement('div');
    def.dir = 'rtl';
    def.style.width = '4px';
    def.style.height = '4px';
    def.style.position = 'absolute';
    def.style.top = '-9999px';
    def.style.overflow = 'scroll';
    document.body.appendChild(def);
    let type = 'reverse';
    if (def.scrollLeft > 0) {
      type = 'default';
    } else {
      def.scrollLeft = 1;
      if (def.scrollLeft === 0) type = 'negative';
    }
    document.body.removeChild(def);
    window.__rtlScrollType = type;
    return type;
  } catch (e) {
    return 'reverse';
  }
}

// Interactive Visual Edge Hotzones for Mobile & Narrow Viewports
let leftEdgeHotzone = null;
let rightEdgeHotzone = null;

// Interactive Mobile & Tablet Quick-Column Drag Dock
let columnDock = null;
let activeDockStatus = null;

function showColumnDock() {
  if (typeof document === 'undefined') return;
  const isMobileOrTouch = window.innerWidth <= 880 || currentPointerType === 'touch';
  if (!isMobileOrTouch) return;
  if (columnDock && columnDock.parentNode) return;

  const boardCols = Array.from(document.querySelectorAll('.board-column'));
  if (!boardCols.length) return;

  columnDock = document.createElement('div');
  columnDock.id = 'dnd-column-dock';
  columnDock.className = 'dnd-column-dock';
  columnDock.setAttribute('role', 'toolbar');
  columnDock.setAttribute('aria-label', choose('التنقل السريع بين الأعمدة', 'Quick column navigator'));

  let pillsHtml = '';
  boardCols.forEach(col => {
    const status = col.dataset.status;
    const titleEl = col.querySelector('.board-column-title');
    const dotEl = col.querySelector('.column-dot');
    const dotClass = dotEl ? dotEl.className : 'column-dot';
    const countEl = col.querySelector('.board-count');
    const title = titleEl ? titleEl.innerText.trim() : status;
    const count = countEl ? countEl.innerText.trim() : '0';

    pillsHtml += `
      <div class="dock-column-pill" data-dock-status="${esc(status)}">
        <span class="${esc(dotClass)}" style="width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0;"></span>
        <span class="dock-pill-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:85px;">${esc(title)}</span>
        <span class="dock-pill-count">${esc(count)}</span>
      </div>
    `;
  });

  columnDock.innerHTML = pillsHtml;
  document.body.appendChild(columnDock);

  requestAnimationFrame(() => {
    columnDock?.classList.add('is-visible');
  });
}

function hideColumnDock() {
  activeDockStatus = null;
  if (columnDock) {
    columnDock.classList.remove('is-visible');
    const el = columnDock;
    columnDock = null;
    setTimeout(() => {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }, 220);
  }
}

function showEdgeHotzones() {
  if (typeof document === 'undefined') return;
  if (!leftEdgeHotzone) {
    leftEdgeHotzone = document.createElement('div');
    leftEdgeHotzone.className = 'dnd-edge-hotzone left';
    document.body.appendChild(leftEdgeHotzone);
  }
  if (!rightEdgeHotzone) {
    rightEdgeHotzone = document.createElement('div');
    rightEdgeHotzone.className = 'dnd-edge-hotzone right';
    document.body.appendChild(rightEdgeHotzone);
  }
}

function hideEdgeHotzones() {
  if (leftEdgeHotzone && leftEdgeHotzone.parentNode) {
    leftEdgeHotzone.parentNode.removeChild(leftEdgeHotzone);
    leftEdgeHotzone = null;
  }
  if (rightEdgeHotzone && rightEdgeHotzone.parentNode) {
    rightEdgeHotzone.parentNode.removeChild(rightEdgeHotzone);
    rightEdgeHotzone = null;
  }
}

let lastPlaceholderY = -1;
let lastPlaceholderColumn = null;
let lastHapticColIndex = -1;

// Dynamic Placeholder & Dropzone Hit-Testing with Spatial Hysteresis Deadband
function updatePlaceholderPosition(clientX, clientY) {
  if (!isDraggingActive || clientX < 0 || clientY < 0) return;

  const elUnder = document.elementFromPoint(clientX, clientY);
  let column = elUnder?.closest('.board-column');

  // If outside all columns, snap to nearest column if within vertical bounds of board
  // (Tolerant edge detection: guarantees placeholder stays active even at mobile screen edges)
  const boardEl = document.querySelector('.board, .tasks-board, .board-columns');
  if (!column && boardEl) {
    const bRect = boardEl.getBoundingClientRect();
    if (clientY >= bRect.top - 80 && clientY <= bRect.bottom + 80) {
      const columns = Array.from(document.querySelectorAll('.board-column'));
      if (columns.length > 0) {
        column = columns.reduce((closest, col) => {
          const rect = col.getBoundingClientRect();
          const dist = Math.abs(clientX - (rect.left + rect.width / 2));
          return dist < closest.dist ? { col, dist } : closest;
        }, { col: null, dist: Infinity }).col;
      }
    }
  }

  // If completely outside the board, clean drag-over and exit cleanly without jumping
  if (!column) {
    document.querySelectorAll('.board-column').forEach(col => col.classList.remove('drag-over'));
    return;
  }

  document.querySelectorAll('.board-column').forEach(col => col.classList.toggle('drag-over', col === column));

  const cardsContainer = column.querySelector('.board-cards');
  if (cardsContainer) {
    // Spatial Hysteresis Buffer (14px): If same column and vertical movement is within deadband, avoid DOM churn
    if (lastPlaceholderColumn === column && lastPlaceholderY >= 0 && Math.abs(clientY - lastPlaceholderY) < 14) {
      return;
    }
    lastPlaceholderColumn = column;
    lastPlaceholderY = clientY;

    const ph = getOrCreatePlaceholder(draggedCardHeight);
    const afterCard = getDragAfterElement(cardsContainer, clientY);
    if (afterCard == null) {
      if (!cardsContainer.contains(ph) || cardsContainer.lastElementChild !== ph) {
        cardsContainer.appendChild(ph);
      }
    } else {
      if (ph.nextElementSibling !== afterCard) {
        cardsContainer.insertBefore(ph, afterCard);
      }
    }
  }
}

// Continuous Velocity-Based Proportional Auto-Scroller via requestAnimationFrame (Universal Dual-Zone Engine)
function startContinuousAutoScroll() {
  if (autoScrollRaf) return;

  function step() {
    if (!isDraggingActive) {
      autoScrollRaf = null;
      return;
    }

    if (currentMouseX >= 0 && currentMouseY >= 0) {
      let didScroll = false;

      // ── 1. HORIZONTAL BOARD AUTO-SCROLL (Universal RTL & Multi-Engine Aware) ──
      const boardEl = document.querySelector('.board, .board-columns, .tasks-board, [data-board]');
      const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
      const hEdgeMargin = isMobile ? 75 : 85;
      const maxHScrollSpeed = isMobile ? 24 : 28;

      if (boardEl) {
        let hDelta = 0;
        const screenW = (typeof window !== 'undefined' && window.visualViewport?.width) || window.innerWidth;
        const ghostRect = dragGhost ? dragGhost.getBoundingClientRect() : null;

        // Dual-zone detection: checks both finger touch coordinate and floating card bounding box
        const isLeftZone = (currentMouseX < hEdgeMargin) || (ghostRect && ghostRect.left < 35);
        const isRightZone = (currentMouseX > screenW - hEdgeMargin) || (ghostRect && ghostRect.right > screenW - 35);

        if (isLeftZone) {
          const edgeDist = Math.max(0, currentMouseX < hEdgeMargin ? (hEdgeMargin - currentMouseX) : 35);
          const factor = Math.min(1.5, Math.max(0.15, edgeDist / hEdgeMargin));
          const speed = Math.max(4, Math.round(Math.pow(factor, 1.3) * maxHScrollSpeed));
          hDelta = -speed;
        } else if (isRightZone) {
          const edgeDist = Math.max(0, currentMouseX > screenW - hEdgeMargin ? (currentMouseX - (screenW - hEdgeMargin)) : 35);
          const factor = Math.min(1.5, Math.max(0.15, edgeDist / hEdgeMargin));
          const speed = Math.max(4, Math.round(Math.pow(factor, 1.3) * maxHScrollSpeed));
          hDelta = speed;
        }

        if (hDelta !== 0) {
          const prevLeft = boardEl.scrollLeft;
          try {
            boardEl.scrollBy({ left: hDelta, behavior: 'instant' });
          } catch (e) {}
          if (boardEl.scrollLeft === prevLeft) {
            const isRtlDir = document.documentElement.dir === 'rtl' || (typeof getComputedStyle === 'function' && getComputedStyle(boardEl).direction === 'rtl');
            const rtlMultiplier = (isRtlDir && getRtlScrollType() === 'reverse') ? -1 : 1;
            boardEl.scrollLeft += hDelta * rtlMultiplier;
          }
          if (boardEl.scrollLeft !== prevLeft) {
            didScroll = true;
          }

          // Dynamic Active Glow on Edge Hotzones
          if (didScroll) {
            if (hDelta < 0) {
              leftEdgeHotzone?.classList.add('is-active');
              rightEdgeHotzone?.classList.remove('is-active');
            } else {
              rightEdgeHotzone?.classList.add('is-active');
              leftEdgeHotzone?.classList.remove('is-active');
            }
          } else {
            // Hit boundary wall: remove active glow
            leftEdgeHotzone?.classList.remove('is-active');
            rightEdgeHotzone?.classList.remove('is-active');
          }

          // Haptic tick when crossing columns on touch devices
          if (isMobile) {
            const centerEl = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
            const activeCol = centerEl?.closest('.board-column');
            if (activeCol) {
              const allCols = Array.from(document.querySelectorAll('.board-column'));
              const colIdx = allCols.indexOf(activeCol);
              if (colIdx !== -1 && colIdx !== lastHapticColIndex) {
                lastHapticColIndex = colIdx;
                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                  try { navigator.vibrate(12); } catch (e) {}
                }
              }
            }
          }
        } else {
          leftEdgeHotzone?.classList.remove('is-active');
          rightEdgeHotzone?.classList.remove('is-active');
        }
      }

      // ── 2. VERTICAL PAGE & WORKSPACE AUTO-SCROLL (Downwards & Upwards) ──
      const vEdgeMargin = 95;
      const maxVScrollSpeed = 26;

      const mainContent = document.getElementById('main-content') || document.querySelector('.workspace-content');
      const mainRect = mainContent ? mainContent.getBoundingClientRect() : null;

      // Top Boundary: Near top of viewport or top of workspace container
      const topBoundary = mainRect ? Math.max(60, mainRect.top + 60) : 80;
      // Bottom Boundary: Near bottom of viewport or bottom edge of workspace container
      const bottomBoundary = mainRect ? Math.min(window.innerHeight - 30, mainRect.bottom - 60) : (window.innerHeight - 80);

      if (currentMouseY > bottomBoundary) {
        const factor = Math.min(1.5, Math.max(0.2, (currentMouseY - bottomBoundary) / vEdgeMargin));
        const speed = Math.max(4, Math.round(factor * maxVScrollSpeed));

        if (mainContent && mainContent.scrollHeight > mainContent.clientHeight) {
          const prev = mainContent.scrollTop;
          mainContent.scrollTop += speed;
          if (mainContent.scrollTop !== prev) didScroll = true;
        }
        if (document.documentElement.scrollHeight > window.innerHeight) {
          const prev = window.scrollY;
          window.scrollBy({ top: speed, behavior: 'instant' });
          if (window.scrollY !== prev) didScroll = true;
        }
      } else if (currentMouseY < topBoundary) {
        const factor = Math.min(1.5, Math.max(0.2, (topBoundary - currentMouseY) / vEdgeMargin));
        const speed = -Math.max(4, Math.round(factor * maxVScrollSpeed));

        if (mainContent && mainContent.scrollHeight > mainContent.clientHeight) {
          const prev = mainContent.scrollTop;
          mainContent.scrollTop += speed;
          if (mainContent.scrollTop !== prev) didScroll = true;
        }
        if (document.documentElement.scrollHeight > window.innerHeight) {
          const prev = window.scrollY;
          window.scrollBy({ top: speed, behavior: 'instant' });
          if (window.scrollY !== prev) didScroll = true;
        }
      }

      // ── 3. NESTED COLUMN AUTO-SCROLL (For long task lists inside individual column) ──
      const elUnder = document.elementFromPoint(currentMouseX, currentMouseY);
      const cardsCol = elUnder?.closest('.board-cards') || elUnder?.closest('.board-column')?.querySelector('.board-cards');
      if (cardsCol && cardsCol.scrollHeight > cardsCol.clientHeight) {
        const cRect = cardsCol.getBoundingClientRect();
        const vMargin = 60;
        if (currentMouseY > cRect.top && currentMouseY < cRect.top + vMargin) {
          const vFactor = (vMargin - (currentMouseY - cRect.top)) / vMargin;
          cardsCol.scrollTop -= Math.max(3, Math.round(vFactor * 18));
          didScroll = true;
        } else if (currentMouseY < cRect.bottom && currentMouseY > cRect.bottom - vMargin) {
          const vFactor = (currentMouseY - (cRect.bottom - vMargin)) / vMargin;
          cardsCol.scrollTop += Math.max(3, Math.round(vFactor * 18));
          didScroll = true;
        }
      }

      // If page or column scrolled, re-evaluate placeholder position under current cursor
      if (didScroll) {
        updatePlaceholderPosition(currentMouseX, currentMouseY);
      }
    }

    autoScrollRaf = requestAnimationFrame(step);
  }

  autoScrollRaf = requestAnimationFrame(step);
}

function stopContinuousAutoScroll() {
  if (autoScrollRaf) {
    cancelAnimationFrame(autoScrollRaf);
    autoScrollRaf = null;
  }
}

// Unified Drop Handler (shared by Mouse, Touch & Keyboard/API)
async function handleTaskDrop(column, clientY, explicitTaskId = null, options = {}) {
  if (!column) {
    cleanDragState();
    return;
  }
  column.classList.remove('drag-over');

  const taskId = explicitTaskId || activeDraggedTaskId;
  activeDraggedTaskId = null;
  const newStatus = column.dataset.status;

  if (!taskId || !newStatus) {
    cleanDragState();
    return;
  }

  const task = (state.data?.tasks || []).find(t => t.id === taskId);
  if (!task) {
    cleanDragState();
    return;
  }

  const cardsContainer = column.querySelector('.board-cards');
  if (!cardsContainer) {
    cleanDragState();
    return;
  }

  // 1. Dependency Validation: Cannot complete task before dependencies
  const isStatusSame = task.status === newStatus || (newStatus === 'review' && ['review', 'approval', 'blocked'].includes(task.status));
  if (!isStatusSame && newStatus === 'done' && task.dependencies && task.dependencies.length) {
    const incomplete = task.dependencies.filter(depId => {
      const dep = state.data.tasks.find(t => t.id === depId);
      return dep && dep.status !== 'done' && dep.status !== 'completed';
    });
    if (incomplete.length) {
      cleanDragState();
      return showToast(choose('لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها.', 'Cannot complete task before its dependencies.'), true);
    }
  }

  // 2. Identify all visible cards in this target column (excluding the dragged card)
  const existingCards = Array.from(cardsContainer.querySelectorAll('.task-card'))
    .filter(c => c.dataset.taskId !== taskId && !isCardHidden(c));
  const existingTaskIds = existingCards.map(c => c.dataset.taskId).filter(Boolean);

  // 3. Determine exact insertion index (0 = very top/first, length = very bottom/last)
  let insertIdx = existingTaskIds.length; // default to end

  if (typeof options?.explicitInsertIdx === 'number' && Number.isFinite(options.explicitInsertIdx)) {
    insertIdx = Math.max(0, Math.min(existingTaskIds.length, options.explicitInsertIdx));
  } else if (placeholder && placeholder.parentNode === cardsContainer) {
    // Exact WYSIWYG: Placeholder is positioned directly inside the column
    let prevVisible = placeholder.previousElementSibling;
    while (
      prevVisible &&
      (prevVisible.classList?.contains('empty') ||
        prevVisible.dataset?.taskId === taskId ||
        prevVisible.classList?.contains('is-dragging') ||
        isCardHidden(prevVisible))
    ) {
      prevVisible = prevVisible.previousElementSibling;
    }
    if (!prevVisible) {
      insertIdx = 0; // Guaranteed TOP of the column
    } else {
      let cur = placeholder.nextElementSibling;
      while (
        cur &&
        (!cur.classList?.contains('task-card') ||
          cur.dataset?.taskId === taskId ||
          cur.classList?.contains('is-dragging') ||
          isCardHidden(cur))
      ) {
        cur = cur.nextElementSibling;
      }
      if (cur && cur.dataset?.taskId && cur.dataset.taskId !== taskId) {
        const idx = existingTaskIds.indexOf(cur.dataset.taskId);
        insertIdx = (idx !== -1) ? idx : existingTaskIds.length;
      } else {
        insertIdx = existingTaskIds.length;
      }
    }
  } else if (existingCards.length > 0) {
    // Fallback if placeholder was detached right before drop: calculate via clientY / currentMouseY
    const effectiveY = (clientY && clientY > 0) ? clientY : (currentMouseY > 0 ? currentMouseY : 0);
    const firstRect = existingCards[0].getBoundingClientRect();
    const lastRect = existingCards[existingCards.length - 1].getBoundingClientRect();

    if (effectiveY <= firstRect.top + firstRect.height * 0.45) {
      insertIdx = 0; // Guaranteed TOP of the column
    } else if (effectiveY >= lastRect.bottom - lastRect.height * 0.45) {
      insertIdx = existingTaskIds.length; // Guaranteed BOTTOM of the column
    } else {
      const afterCard = getDragAfterElement(cardsContainer, effectiveY);
      if (afterCard && afterCard.dataset.taskId !== taskId) {
        const idx = existingTaskIds.indexOf(afterCard.dataset.taskId);
        if (idx !== -1) insertIdx = idx;
      }
    }
  } else {
    // Column is currently empty
    insertIdx = 0;
  }

  // 4. Atlassian Self-Drop Guard: If dropped in the EXACT same spot, cancel mutation with 0 state churn
  // Note: existingTaskIds already excludes taskId, so splice(insertIdx, 0, taskId) is a no-op ONLY when insertIdx === currentCardIdx
  const visibleColumnCards = Array.from(cardsContainer.querySelectorAll('.task-card')).filter(c => !isCardHidden(c));
  const currentCardIdx = visibleColumnCards.findIndex(c => c.dataset.taskId === taskId);
  if (!options?.skipSelfDropGuard && isStatusSame && currentCardIdx !== -1 && insertIdx === currentCardIdx) {
    cleanDragState();
    return;
  }

  const prevSortMode = state.view === 'project-detail'
    ? (state.projectTaskSort || state.taskSortPref)
    : (state.myTaskSort || state.taskSortPref);
  const wasCustomSort = prevSortMode === 'custom';
  const liveDraggedCard = document.querySelector(`.board-column .task-card[data-task-id="${taskId}"]`);
  const sourceColEl = liveDraggedCard ? liveDraggedCard.closest('.board-column') : null;

  // Clean up drag visuals immediately
  cleanDragState();

  // 5. Build the final ordered list of task IDs for this column
  const newColumnTaskIds = [...existingTaskIds];
  newColumnTaskIds.splice(insertIdx, 0, taskId);

  // 7. Calculate Midpoint Fractional sortOrder (O(1) update) before mutating state
  const allTasks = state.data?.tasks || [];
  const taskById = new Map(allTasks.map(x => [x.id, x]));
  const occupiedOrders = new Set();
  allTasks.forEach(t => {
    if (!t || t.id === taskId || t.deletedAt || t.deleted_at) return;
    if (isSameBoardColumn(t.status, newStatus) && hasFiniteTaskSortOrder(t)) {
      occupiedOrders.add(getTaskSortOrder(t));
    }
  });
  const allVisibleMovable = newColumnTaskIds.every(id => {
    const t = taskById.get(id);
    return !t || canUserMoveTask(t);
  });

  let newSortOrder = SORT_STEP;
  let needsBatchNormalize = false;

  if (!wasCustomSort && allVisibleMovable && newColumnTaskIds.length > 1) {
    // Switching from Importance/Deadline/Alpha to Custom: normalize visible column order so cards never jump
    needsBatchNormalize = true;
  } else if (newColumnTaskIds.length <= 1) {
    newSortOrder = SORT_STEP;
    while (occupiedOrders.has(newSortOrder)) newSortOrder += SORT_STEP;
  } else if (insertIdx === 0) {
    const nextTask = taskById.get(newColumnTaskIds[1]);
    if (!hasFiniteTaskSortOrder(nextTask)) {
      if (allVisibleMovable) {
        needsBatchNormalize = true;
      } else {
        newSortOrder = 0;
        while (occupiedOrders.has(newSortOrder)) newSortOrder -= SORT_STEP;
      }
    } else {
      const nextOrder = getTaskSortOrder(nextTask);
      const midTop = nextOrder > 1 ? findNonCollidingMidpoint(0, nextOrder, occupiedOrders) : null;
      if (midTop !== null) {
        newSortOrder = midTop;
      } else if (allVisibleMovable) {
        needsBatchNormalize = true;
      } else {
        // Mixed-permission column for non-admin: DOUBLE PRECISION negative order avoids 403 on unmovable neighbors
        newSortOrder = nextOrder - SORT_STEP;
        while (occupiedOrders.has(newSortOrder)) newSortOrder -= SORT_STEP;
      }
    }
  } else if (insertIdx === newColumnTaskIds.length - 1) {
    const prevTask = taskById.get(newColumnTaskIds[newColumnTaskIds.length - 2]);
    if (!hasFiniteTaskSortOrder(prevTask)) {
      if (allVisibleMovable) {
        needsBatchNormalize = true;
      } else {
        newSortOrder = SORT_STEP;
        while (occupiedOrders.has(newSortOrder)) newSortOrder += SORT_STEP;
      }
    } else {
      newSortOrder = getTaskSortOrder(prevTask) + SORT_STEP;
      while (occupiedOrders.has(newSortOrder)) newSortOrder += SORT_STEP;
    }
  } else {
    const prevTask = taskById.get(newColumnTaskIds[insertIdx - 1]);
    const nextTask = taskById.get(newColumnTaskIds[insertIdx + 1]);
    if (!hasFiniteTaskSortOrder(prevTask) || !hasFiniteTaskSortOrder(nextTask)) {
      if (allVisibleMovable) {
        needsBatchNormalize = true;
      } else {
        newSortOrder = SORT_STEP;
        while (occupiedOrders.has(newSortOrder)) newSortOrder += SORT_STEP;
      }
    } else {
      const prevOrder = getTaskSortOrder(prevTask);
      const nextOrder = getTaskSortOrder(nextTask);
      const midBetween = findNonCollidingMidpoint(prevOrder, nextOrder, occupiedOrders);
      if (midBetween !== null) {
        newSortOrder = midBetween;
      } else if (allVisibleMovable) {
        needsBatchNormalize = true;
      } else {
        newSortOrder = prevOrder + 0.001;
        while (occupiedOrders.has(newSortOrder)) newSortOrder += 0.001;
      }
    }
  }

  // Collect hidden same-column tasks (movable only) so filtered-out cards are preserved deterministically after visible ones
  const hiddenSameColIds = [];
  if (needsBatchNormalize) {
    const visibleSet = new Set(newColumnTaskIds);
    const hiddenInDom = Array.from(cardsContainer.querySelectorAll('.task-card'))
      .map(c => c.dataset.taskId)
      .filter(id => id && !visibleSet.has(id) && canUserMoveTask(taskById.get(id)));
    hiddenInDom.forEach(id => visibleSet.add(id));
    const hiddenInState = allTasks
      .filter(t => !t.deletedAt && !t.deleted_at && !visibleSet.has(t.id) && isSameBoardColumn(t.status, newStatus) && canUserMoveTask(t))
      .sort((a, b) => getTaskSortOrder(a) - getTaskSortOrder(b))
      .map(t => t.id);
    hiddenSameColIds.push(...hiddenInDom, ...hiddenInState);
  }

  // Capture per-task rollback snapshots ONLY for tasks touched in this drop
  const affectedIds = needsBatchNormalize ? [...newColumnTaskIds, ...hiddenSameColIds] : [taskId];
  const batchSnapshots = new Map();
  affectedIds.forEach(id => {
    const t = (state.data?.tasks || []).find(x => x.id === id);
    if (!t) return;
    if (!pendingRollbackSnapshots.has(id)) {
      pendingRollbackSnapshots.set(id, {
        id: t.id,
        status: t.status,
        sortOrder: hasFiniteTaskSortOrder(t) ? getTaskSortOrder(t) : null,
        progress: t.progress,
        updatedAt: t.updatedAt,
        customFields: JSON.parse(JSON.stringify(t.customFields || t.custom_fields || {}))
      });
    }
    batchSnapshots.set(id, pendingRollbackSnapshots.get(id));
  });

  // 6. Update dragged task status, optimistic progress & updatedAt
  const oldStatus = task.status;
  if (newStatus === 'review' && ['review', 'approval', 'blocked'].includes(task.status)) {
    // Keep existing sub-status within review/approval/blocked grouping
  } else {
    task.status = newStatus;
  }

  const nowIso = new Date().toISOString();
  task.updatedAt = nowIso;

  // Automatic progress calculation matching backend business logic (forward & backward)
  if (oldStatus !== task.status) {
    const statusProgressMap = { not_started: 0, in_progress: 50, review: 80, approval: 80, done: 100 };
    if (statusProgressMap[task.status] !== undefined) {
      task.progress = statusProgressMap[task.status];
    } else if (task.status === 'blocked' && (oldStatus === 'done' || (Number(task.progress) || 0) >= 100)) {
      task.progress = 80;
    }
  }

  const nowMovedAt = Date.now();
  if (!window._recentlyMovedTasks) window._recentlyMovedTasks = new Map();
  const syncItems = [];

  const applyTaskOrderAndQueueItem = (targetTask, order) => {
    targetTask.sortOrder = order;
    targetTask.sort_order = order;
    targetTask.updatedAt = nowIso;
    if (!targetTask.customFields) targetTask.customFields = {};
    targetTask.customFields.sortOrder = order;
    targetTask.customFields.sort_order = order;
    if (!targetTask.custom_fields) targetTask.custom_fields = {};
    targetTask.custom_fields.sortOrder = order;
    targetTask.custom_fields.sort_order = order;

    window._recentlyMovedTasks.set(targetTask.id, {
      status: targetTask.status,
      sortOrder: order,
      progress: targetTask.progress,
      timestamp: nowMovedAt
    });

    syncItems.push({
      id: targetTask.id,
      projectId: targetTask.projectId,
      status: targetTask.status,
      progress: targetTask.progress,
      sortOrder: order,
      updatedAt: nowIso
    });
  };

  if (needsBatchNormalize) {
    newColumnTaskIds.forEach((id, idx) => {
      const t = (state.data?.tasks || []).find(x => x.id === id);
      if (t) applyTaskOrderAndQueueItem(t, (idx + 1) * SORT_STEP);
    });
    const baseOffset = newColumnTaskIds.length * SORT_STEP;
    hiddenSameColIds.forEach((id, idx) => {
      const t = (state.data?.tasks || []).find(x => x.id === id);
      if (t) applyTaskOrderAndQueueItem(t, baseOffset + (idx + 1) * SORT_STEP);
    });
  } else {
    applyTaskOrderAndQueueItem(task, newSortOrder);
  }

  // Keep project weighted progress synchronized immediately on drop
  if (task.projectId && typeof window !== 'undefined' && typeof window.recalculateProjectProgressInMemory === 'function') {
    window.recalculateProjectProgressInMemory(task.projectId);
  }

  // Cleanup old entries (> 45s) from recently moved cache
  for (const [id, info] of window._recentlyMovedTasks.entries()) {
    if (nowMovedAt - info.timestamp > 45000) {
      window._recentlyMovedTasks.delete(id);
    }
  }

  // 8. Enforce Custom Sort mode across state and storage so board renders the exact drop order
  setSavedTaskSort('custom');
  state.taskSortPref = 'custom';
  state.projectTaskSort = 'custom';
  state.myTaskSort = 'custom';

  // 9. Update DOM surgically when safe on custom sort, otherwise re-render view
  const canMoveSurgically = Boolean(
    wasCustomSort &&
    liveDraggedCard &&
    cardsContainer &&
    oldStatus !== 'done' &&
    task.status !== 'done'
  );
  if (canMoveSurgically) {
    const targetRefCard = existingCards[insertIdx] || null;
    if (targetRefCard && targetRefCard.parentNode === cardsContainer) {
      cardsContainer.insertBefore(liveDraggedCard, targetRefCard);
    } else {
      const emptyEl = cardsContainer.querySelector('.empty');
      if (emptyEl && emptyEl.parentNode === cardsContainer) {
        cardsContainer.insertBefore(liveDraggedCard, emptyEl);
      } else {
        cardsContainer.appendChild(liveDraggedCard);
      }
    }
    const progressPct = Math.max(0, Math.min(100, Number(task.progress || 0)));
    const progressLabelEl = liveDraggedCard.querySelector('.task-progress');
    if (progressLabelEl) progressLabelEl.textContent = `${progressPct}%`;
    const progressFillEl = liveDraggedCard.querySelector('.task-progress-bar > div');
    if (progressFillEl) progressFillEl.style.width = `${progressPct}%`;
    if (sourceColEl && sourceColEl !== column) syncColumnUiMeta(sourceColEl);
    syncColumnUiMeta(column);
  } else {
    renderView(true);
  }

  // 10. Post-Drop Target Column Retention & Viewport Centering on Mobile
  const newBoard = document.querySelector('.board, .tasks-board, .board-columns');
  const targetColEl = newBoard?.querySelector(`.board-column[data-status="${newStatus}"]`);
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  if (targetColEl && isMobile) {
    try {
      targetColEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    } catch (e) {}
  }

  // 11. Tactile haptic feedback on touch devices
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try { navigator.vibrate(20); } catch(e) {}
  }

  // 12. Column Counter Micro-Pulse Animation (Linear Standard)
  if (oldStatus !== newStatus) {
    const badges = document.querySelectorAll(`.board-column[data-status="${newStatus}"] .board-count, .board-column[data-status="${oldStatus}"] .board-count`);
    badges.forEach(b => {
      b.classList.remove('count-updated');
      void b.offsetWidth;
      b.classList.add('count-updated');
      setTimeout(() => b.classList.remove('count-updated'), 350);
    });
  }

  // 12. Landing visual pulse
  const droppedCardEl = document.querySelector(`.task-card[data-task-id="${taskId}"]`);
  if (droppedCardEl) {
    droppedCardEl.classList.add('just-dropped');
    setTimeout(() => droppedCardEl?.classList.remove('just-dropped'), 450);
  }

  // 13. Screen reader announcement
  const colTitleEl = column.querySelector('.board-column-title');
  const colName = colTitleEl ? colTitleEl.innerText.trim() : newStatus;
  announceDnd(choose(`تم إفلات المهمة في عمود: ${colName}، الموضع ${insertIdx + 1}.`, `Dropped task into column: ${colName}, position ${insertIdx + 1}.`));

  // 14. Register local mutations immediately to eliminate Realtime echo re-render churn
  syncItems.forEach(item => {
    if (item?.id && typeof window !== 'undefined' && typeof window.recordRecentLocalMutation === 'function') {
      window.recordRecentLocalMutation(item.id);
    }
  });

  // Zero-Latency Cross-Tab Sync: Dispatch granular mutation immediately across local browser tabs
  if (typeof window !== 'undefined' && typeof window.notifyStateMutation === 'function') {
    window.notifyStateMutation({
      table: 'tasks',
      action: 'BATCH_REORDER',
      record: { items: syncItems }
    });
  }

  // Debounce & serialize batch reorder API sync to consolidate rapid consecutive drops
  if (window._reorderSyncTimer) clearTimeout(window._reorderSyncTimer);
  window._pendingReorderBatch = window._pendingReorderBatch || new Map();
  syncItems.forEach(item => {
    window._pendingReorderBatch.set(item.id, item);
  });
  window._pendingBatchSnapshots = window._pendingBatchSnapshots || new Map();
  batchSnapshots.forEach((snap, id) => {
    if (!window._pendingBatchSnapshots.has(id)) {
      window._pendingBatchSnapshots.set(id, snap);
    }
  });

  // Micro-flush delay: 10ms for instant network dispatch without artificial lag
  const DROP_FLUSH_DELAY_MS = 10;
  window._reorderSyncTimer = setTimeout(() => {
    const batchItems = Array.from(window._pendingReorderBatch.values());
    window._pendingReorderBatch.clear();
    const snapshotsForFlush = new Map(window._pendingBatchSnapshots);
    window._pendingBatchSnapshots.clear();
    const flushMoveTs = nowMovedAt;

    reorderRequestChain = reorderRequestChain.then(async () => {
      try {
        const res = await api('/api/tasks/reorder', {
          method: 'PATCH',
          body: JSON.stringify({ items: batchItems }),
          skipCrossTabBroadcast: true
        });
        const serverItems = Array.isArray(res?.items) ? res.items : res?.appliedItems;
        if (Array.isArray(serverItems)) {
          serverItems.forEach(applied => {
            const moved = window._recentlyMovedTasks?.get(applied.id);
            if (moved && moved.timestamp > flushMoveTs) {
              return; // Do not let a stale reorder response overwrite a newer drag gesture
            }
            const t = (state.data?.tasks || []).find(x => x.id === applied.id);
            if (t) {
              if (applied.updatedAt) t.updatedAt = applied.updatedAt;
              if (typeof applied.progress === 'number') t.progress = applied.progress;
              if (typeof applied.sortOrder === 'number' && Number.isFinite(applied.sortOrder)) {
                t.sortOrder = applied.sortOrder;
                t.sort_order = applied.sortOrder;
                if (!t.customFields) t.customFields = {};
                t.customFields.sortOrder = applied.sortOrder;
                t.customFields.sort_order = applied.sortOrder;
                if (!t.custom_fields) t.custom_fields = {};
                t.custom_fields.sortOrder = applied.sortOrder;
                t.custom_fields.sort_order = applied.sortOrder;
              }
            }
          });
        }
        batchItems.forEach(item => {
          const moved = window._recentlyMovedTasks?.get(item.id);
          if (!moved || moved.timestamp <= flushMoveTs) {
            pendingRollbackSnapshots.delete(item.id);
          }
        });
      } catch (e) {
        console.warn('Reorder sync error, performing local rollback:', e);
        const rollbackItems = [];
        const rollbackProjectIds = new Set();
        // Automatic Enterprise Rollback: preserve any items moved in subsequent user gestures
        snapshotsForFlush.forEach(snap => {
          const movedInfo = window._recentlyMovedTasks?.get(snap.id);
          if (movedInfo && movedInfo.timestamp > flushMoveTs) {
            return; // Do not overwrite a newer user move
          }
          window._recentlyMovedTasks?.delete(snap.id);
          pendingRollbackSnapshots.delete(snap.id);
          const item = (state.data?.tasks || []).find(x => x.id === snap.id);
          if (item) {
            item.status = snap.status;
            if (snap.sortOrder !== null && Number.isFinite(snap.sortOrder)) {
              item.sortOrder = snap.sortOrder;
              item.sort_order = snap.sortOrder;
            } else {
              delete item.sortOrder;
              delete item.sort_order;
            }
            item.progress = snap.progress;
            if (snap.updatedAt) item.updatedAt = snap.updatedAt;
            item.customFields = snap.customFields;
            if (item.projectId) rollbackProjectIds.add(item.projectId);
            rollbackItems.push({
              id: item.id,
              projectId: item.projectId,
              status: item.status,
              progress: item.progress,
              sortOrder: snap.sortOrder ?? 0,
              updatedAt: item.updatedAt
            });
          }
        });
        if (typeof window !== 'undefined' && typeof window.recalculateProjectProgressInMemory === 'function') {
          rollbackProjectIds.forEach(pid => window.recalculateProjectProgressInMemory(pid));
        }
        if (rollbackItems.length > 0 && typeof window !== 'undefined' && typeof window.notifyStateMutation === 'function') {
          window.notifyStateMutation({
            table: 'tasks',
            action: 'BATCH_REORDER',
            record: { items: rollbackItems }
          });
        }
        renderView(true);
        showToast(choose('فشل حفظ الترتيب الجديد في الخادم. تم التراجع عن التعديل تلقائياً.', 'Failed to save task order to server. Reverted automatically.'), true);
      }
    });
  }, DROP_FLUSH_DELAY_MS);
}

let isTouchCharging = false;
let isScrollingGesture = false;

// Clean all active drag states, ghosts, and placeholders
function cleanDragState() {
  if (touchHoldTimer) {
    clearTimeout(touchHoldTimer);
    touchHoldTimer = null;
  }
  if (dragGhost && dragGhost.parentNode) {
    dragGhost.parentNode.removeChild(dragGhost);
  }
  dragGhost = null;

  if (dragCard) {
    try {
      if (activePointerId != null) dragCard.releasePointerCapture(activePointerId);
    } catch(e) {}
    dragCard.style.opacity = '';
    dragCard.style.pointerEvents = '';
    dragCard.style.touchAction = '';
    dragCard.classList.remove('is-dragging');
    dragCard.classList.remove('is-touch-charging');
    dragCard.classList.remove('is-touch-holding');
  }
  dragCard = null;

  // Restore CSS scroll-snap on board container
  const boardEl = document.querySelector('.board, .board-columns, .tasks-board, [data-board]');
  if (boardEl) boardEl.style.scrollSnapType = '';

  document.body.classList.remove('is-touch-dragging');
  activePointerId = null;
  activeTouchId = null;
  isPointerDragging = false;
  isFinalizingDrop = false;
  isDraggingActive = false;
  isTouchCharging = false;
  isScrollingGesture = false;
  window._isDraggingTask = false;
  window._isTouchHoldingTask = false;
  window._isKeyboardDraggingTask = false;
  window._activeDraggedTaskId = null;
  activeDraggedTaskId = null;
  if (keyboardDraggedCard) {
    keyboardDraggedCard.classList.remove('is-keyboard-grabbed');
    keyboardDraggedCard.setAttribute('aria-grabbed', 'false');
  }
  keyboardDraggedTaskId = null;
  keyboardDraggedCard = null;
  keyboardOriginalStatus = null;
  keyboardOriginalSortOrder = null;
  currentMouseX = -1;
  currentMouseY = -1;
  prevMouseX = -1;
  currentTilt = 0;
  lastPlaceholderY = -1;
  lastPlaceholderColumn = null;
  lastHapticColIndex = -1;
  currentPointerType = 'mouse';
  leftEdgeHotzone?.classList.remove('is-active');
  rightEdgeHotzone?.classList.remove('is-active');

  hideColumnDock();
  hideEdgeHotzones();
  stopContinuousAutoScroll();
  document.querySelectorAll('.board-column').forEach(col => col.classList.remove('drag-over'));
  removePlaceholder();

  document.body.style.userSelect = '';
  document.body.style.webkitUserSelect = '';
  document.body.style.cursor = '';

  // Concurrency Shield Flush: if a background render was queued during drag, flush it now
  if (window._pendingRenderAfterDrag) {
    window._pendingRenderAfterDrag = false;
    requestAnimationFrame(() => renderView(true));
  }
}

// Initiate Active Dragging (creates floating ghost, highlights column, starts auto-scroll)
function initiateDrag(clientX, clientY, pointerType = currentPointerType) {
  if (!dragCard || isPointerDragging) return;

  currentPointerType = pointerType;
  const targetTaskId = dragCard.dataset.taskId;
  // Self-Healing DOM Reconnect: If dragCard was replaced/detached during touch charging, reconnect to live element!
  if (!dragCard.isConnected && targetTaskId) {
    const liveCard = document.querySelector(`.task-card[data-task-id="${targetTaskId}"]`);
    if (liveCard) dragCard = liveCard;
  }

  const task = (state.data?.tasks || []).find(t => t.id === dragCard.dataset.taskId);
  if (!canUserMoveTask(task)) {
    cleanDragState();
    return;
  }

  // Reject invalid synthetic coordinates (WebKit mobile 0,0 bug shield)
  if (clientX === 0 && clientY === 0 && (dragStartX !== 0 || dragStartY !== 0)) {
    clientX = dragStartX;
    clientY = dragStartY;
  }

  isPointerDragging = true;
  isDraggingActive = true;
  window._isDraggingTask = true;
  window._isTouchHoldingTask = false;
  activeDraggedTaskId = dragCard.dataset.taskId;
  window._activeDraggedTaskId = activeDraggedTaskId;
  currentMouseX = clientX;
  currentMouseY = clientY;
  prevMouseX = clientX;
  currentTilt = 0;

  // Haptic feedback tick
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try { navigator.vibrate(35); } catch (e) {}
  }

  const rect = dragCard.getBoundingClientRect();
  draggedCardHeight = rect.height;

  // Defensive Dimension Clamping: guarantee card width matches column width and NEVER squishes into a pill
  const col = dragCard.closest('.board-column') || document.querySelector('.board-column');
  const colRect = col?.getBoundingClientRect();
  const fallbackWidth = colRect ? Math.round(colRect.width - 24) : 260;
  const expectedWidth = Math.max(230, Math.min(320, fallbackWidth));
  const safeWidth = (rect && Number.isFinite(rect.width) && rect.width >= 180 && rect.width <= 400)
    ? Math.round(rect.width)
    : expectedWidth;

  dragOffsetX = clientX - rect.left;
  dragOffsetY = clientY - rect.top;

  // Safety fallback if offset is NaN or out of bounds
  if (isNaN(dragOffsetX) || dragOffsetX <= 0 || dragOffsetX > safeWidth) dragOffsetX = safeWidth / 2;
  if (isNaN(dragOffsetY) || dragOffsetY <= 0 || dragOffsetY > (rect.height || 120)) dragOffsetY = (rect.height || 120) / 2;

  // Finger Occlusion Lift Offset on Touch: lifts floating clone 32px above finger for 100% visibility
  const touchLift = (pointerType === 'touch') ? 32 : 0;
  // Integer positioning eliminates subpixel text shimmering on macOS Safari
  const startGx = Math.round(clientX - dragOffsetX);
  const startGy = Math.round(clientY - dragOffsetY - touchLift);

  // Disable scroll-snap on board during drag so WebKit doesn't snap back against programmatic scroll
  const boardEl = document.querySelector('.board, .board-columns, .tasks-board, [data-board]');
  if (boardEl) boardEl.style.scrollSnapType = 'none';

  // Linear-standard hardware-accelerated floating clone that smoothly follows cursor/finger
  // WebKit GPU layer isolation: backface-visibility, transform-style, no transition
  dragGhost = dragCard.cloneNode(true);
  dragGhost.id = 'active-drag-ghost';
  dragGhost.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: ${safeWidth}px;
    min-width: 230px;
    max-width: 320px;
    box-sizing: border-box;
    contain: none;
    content-visibility: visible;
    pointer-events: none;
    z-index: 10000;
    opacity: 0.98;
    transform: translate3d(${startGx}px, ${startGy}px, 0) scale(1.025);
    box-shadow: 0 20px 42px -8px rgba(13, 98, 105, 0.28), 0 8px 18px rgba(0, 0, 0, 0.12);
    border: 1.5px solid var(--brand-teal, #0d6269);
    background: var(--surface, #ffffff);
    border-radius: 12px;
    will-change: transform;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    transition: none !important;
    cursor: grabbing !important;
  `;
  document.body.appendChild(dragGhost);

  // Release capture safely before modifying source card styles to avoid WebKit coordinate dropping
  if (activePointerId != null && dragCard) {
    try { dragCard.releasePointerCapture(activePointerId); } catch (e) {}
  }

  // Dim source card & make it transparent to elementFromPoint hit-testing
  dragCard.classList.remove('is-touch-charging');
  dragCard.classList.remove('is-touch-holding');
  dragCard.classList.add('is-dragging');
  dragCard.style.opacity = '0.22';
  dragCard.style.pointerEvents = 'none';

  document.body.classList.add('is-touch-dragging');
  document.body.style.userSelect = 'none';
  document.body.style.webkitUserSelect = 'none';
  document.body.style.cursor = 'grabbing';

  showEdgeHotzones();
  showColumnDock();

  // Highlight initial column
  const column = dragCard.closest('.board-column');
  if (column) {
    column.classList.add('drag-over');
    const cardsContainer = column.querySelector('.board-cards');
    if (cardsContainer) {
      const ph = getOrCreatePlaceholder(draggedCardHeight);
      const afterCard = getDragAfterElement(cardsContainer, clientY);
      if (afterCard == null) {
        cardsContainer.appendChild(ph);
      } else {
        cardsContainer.insertBefore(ph, afterCard);
      }
    }
  }

  startContinuousAutoScroll();
}

// Unified Velocity & Tilt Physics Movement Engine (Low-Pass Filter & Safari Jitter Elimination)
function updateDragMovement(clientX, clientY, pointerType = currentPointerType) {
  if (!isDraggingActive || !dragGhost) return;
  // Guard WebKit synthetic (0, 0) coordinate glitch on mobile
  if (clientX === 0 && clientY === 0 && (dragStartX !== 0 || dragStartY !== 0)) return;
  if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return;

  currentPointerType = pointerType;
  currentMouseX = clientX;
  currentMouseY = clientY;

  // On touch devices, keep tilt at 0 for 100% stable finger alignment
  // On desktop mouse, apply subtle low-pass tilt (-2deg to +2deg) with deadband
  if (pointerType === 'touch') {
    currentTilt = 0;
  } else {
    const rawVelX = (prevMouseX >= 0) ? (clientX - prevMouseX) : 0;
    const velX = Math.abs(rawVelX) < 1.5 ? 0 : rawVelX;
    const targetTilt = Math.max(-2, Math.min(2, velX * 0.12));
    currentTilt += (targetTilt - currentTilt) * 0.22;
    if (Math.abs(currentTilt) < 0.12) currentTilt = 0;
  }
  prevMouseX = clientX;

  // Finger Occlusion Lift Offset on Touch: lifts floating clone 32px above finger for 100% visibility
  const touchLift = (pointerType === 'touch') ? 32 : 0;
  // Integer positioning eliminates subpixel rasterization shimmering on Retina displays
  const gx = Math.round(clientX - dragOffsetX);
  const gy = Math.round(clientY - dragOffsetY - touchLift);
  if (Number.isFinite(gx) && Number.isFinite(gy)) {
    const tiltStr = currentTilt !== 0 ? ` rotate(${currentTilt.toFixed(1)}deg)` : '';
    dragGhost.style.transform = `translate3d(${gx}px, ${gy}px, 0) scale(1.025)${tiltStr}`;
  }

  // Interactive Quick Column Dock Hit-Testing
  if (columnDock) {
    const dockRect = columnDock.getBoundingClientRect();
    const isOverDock = (clientY >= dockRect.top - 15 && clientY <= dockRect.bottom + 18 && clientX >= dockRect.left - 10 && clientX <= dockRect.right + 10);
    const pills = columnDock.querySelectorAll('.dock-column-pill');
    let currentHoveredStatus = null;

    if (isOverDock) {
      pills.forEach(pill => {
        const pRect = pill.getBoundingClientRect();
        const isInside = (clientX >= pRect.left && clientX <= pRect.right && clientY >= pRect.top - 15 && clientY <= pRect.bottom + 15);
        pill.classList.toggle('is-hovered', isInside);
        if (isInside) currentHoveredStatus = pill.dataset.dockStatus;
      });
    } else {
      pills.forEach(p => p.classList.remove('is-hovered'));
    }

    if (currentHoveredStatus && currentHoveredStatus !== activeDockStatus) {
      activeDockStatus = currentHoveredStatus;
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        try { navigator.vibrate(14); } catch (e) {}
      }
    } else if (!currentHoveredStatus) {
      activeDockStatus = null;
    }
  }

  // Update target column and placeholder position with spatial deadband hysteresis
  updatePlaceholderPosition(clientX, clientY);
}

// Unified Drop Finalizer with Magnetic Glide Animation & Rollback Safety
async function finalizeDragDrop(clientX, clientY) {
  if (isFinalizingDrop) return;
  if (touchHoldTimer) {
    clearTimeout(touchHoldTimer);
    touchHoldTimer = null;
  }
  if (dragCard) {
    dragCard.classList.remove('is-touch-charging');
    dragCard.classList.remove('is-touch-holding');
  }

  if (!isPointerDragging && !activeDraggedTaskId) {
    cleanDragState();
    return;
  }

  isFinalizingDrop = true;
  stopContinuousAutoScroll();

  // Quick Drop Target on Mobile Column Dock (check hovered pill or element directly at drop point)
  const dockElAtPoint = (typeof document.elementFromPoint === 'function')
    ? document.elementFromPoint(clientX, clientY)?.closest?.('.dock-column-pill')
    : null;
  const resolvedDockStatus = activeDockStatus || dockElAtPoint?.dataset?.dockStatus || null;
  if (resolvedDockStatus && activeDraggedTaskId) {
    const targetCol = document.querySelector(`.board-column[data-status="${resolvedDockStatus}"]`);
    const draggedId = activeDraggedTaskId;
    activeDraggedTaskId = null;
    window._justDroppedTaskId = draggedId;
    window._justDroppedAt = Date.now();
    window._isDraggingTask = false;
    removePlaceholder();
    if (dragGhost && dragGhost.parentNode) dragGhost.parentNode.removeChild(dragGhost);
    dragGhost = null;
    hideColumnDock();
    if (targetCol && draggedId) {
      await handleTaskDrop(targetCol, Number.MAX_SAFE_INTEGER, draggedId);
      return;
    }
  }

  const moveDist = Math.hypot(clientX - dragStartX, clientY - dragStartY);

  // Suppress clicks on drop release
  window._justDroppedTaskId = activeDraggedTaskId;
  window._justDroppedAt = Date.now();
  window._isDraggingTask = false;

  // Only process drop if cursor/finger genuinely moved (> 4px); ignore stationary tap & hold
  if (moveDist > 4 && activeDraggedTaskId) {
    const elUnder = document.elementFromPoint(clientX, clientY);
    // True WYSIWYG: always prefer the visible placeholder's column when attached in DOM
    let column = (placeholder && placeholder.parentNode ? placeholder.closest('.board-column') : null) || elUnder?.closest('.board-column');
    if (!column) {
      const columns = Array.from(document.querySelectorAll('.board-column'));
      if (columns.length > 0) {
        column = columns.reduce((closest, col) => {
          const rect = col.getBoundingClientRect();
          const dist = Math.abs(clientX - (rect.left + rect.width / 2));
          return dist < closest.dist ? { col, dist } : closest;
        }, { col: null, dist: Infinity }).col;
      }
    }

    const draggedId = activeDraggedTaskId;
    const targetRect = placeholder && placeholder.parentNode ? placeholder.getBoundingClientRect() : null;

    // Linear Magnetic Snap Animation: Smoothly glide into placeholder slot before finalizing DOM
    if (dragGhost && targetRect && targetRect.width > 0 && targetRect.height > 0) {
      dragGhost.style.transition = 'transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.14s ease, opacity 0.14s ease';
      dragGhost.style.transform = `translate3d(${targetRect.left}px, ${targetRect.top}px, 0) scale(1) rotate(0deg)`;
      dragGhost.style.boxShadow = '0 4px 14px rgba(13, 98, 105, 0.12)';

      setTimeout(async () => {
        if (dragGhost && dragGhost.parentNode) dragGhost.parentNode.removeChild(dragGhost);
        dragGhost = null;
        if (column && draggedId) {
          await handleTaskDrop(column, clientY, draggedId);
        } else {
          cleanDragState();
        }
      }, 130);
      return;
    }

    if (column && draggedId) {
      if (dragGhost && dragGhost.parentNode) dragGhost.parentNode.removeChild(dragGhost);
      dragGhost = null;
      await handleTaskDrop(column, clientY, draggedId);
      return;
    }
  }

  cleanDragState();
}

// ── UNIFIED POINTER ENGINE (Mouse, Stylus & Touch with Slop Box & Decoupled Capture) ──

const TOUCH_SLOP = 14; // W3C mobile slop box preventing human finger tremor on glass from aborting hold
let isDragStartedFromGrip = false;

document.addEventListener('pointerdown', (e) => {
  // Only handle primary button (left mouse click or touch contact); ignore secondary fingers while dragging
  if (e.button !== 0 && e.pointerType === 'mouse') return;
  if (isPointerDragging || activePointerId != null) return;
  if (e.isPrimary === false) return;

  const targetEl = (e.target instanceof Element) ? e.target : (e.target?.parentElement || null);
  const card = targetEl?.closest?.('.task-card');
  // Avoid dragging if interaction started on a button, link, input, etc.
  if (!card || targetEl?.closest?.('button, a, input, select, textarea, .btn, .tag, [data-prevent-drag]')) return;

  const task = (state.data?.tasks || []).find(t => t.id === card.dataset.taskId);
  if (!canUserMoveTask(task)) return;

  dragCard = card;
  activePointerId = e.pointerId;
  dragStartX = e.clientX;
  dragStartY = e.clientY;
  currentMouseX = e.clientX;
  currentMouseY = e.clientY;
  prevMouseX = e.clientX;
  isPointerDragging = false;
  isScrollingGesture = false;

  const rect = card.getBoundingClientRect();
  draggedCardHeight = rect.height;
  dragOffsetX = e.clientX - rect.left;
  dragOffsetY = e.clientY - rect.top;
  if (isNaN(dragOffsetX)) dragOffsetX = rect.width / 2;
  if (isNaN(dragOffsetY)) dragOffsetY = rect.height / 2;

  isDragStartedFromGrip = Boolean(targetEl?.closest?.('.task-drag-handle'));

  if (e.pointerType === 'touch') {
    currentPointerType = 'touch';
    window._isTouchHoldingTask = true;
    if (isDragStartedFromGrip) {
      // Grip handle dragged: Immediate pickup for fluid zero-latency drag
      initiateDrag(e.clientX, e.clientY, 'touch');
    } else {
      // Card body touched: Allow native scrolling! Require deliberate 260ms hold
      isTouchCharging = true;
      card.classList.add('is-touch-charging');
      touchHoldTimer = setTimeout(() => {
        touchHoldTimer = null;
        if (dragCard && !isScrollingGesture && !isPointerDragging) {
          isTouchCharging = false;
          card.classList.remove('is-touch-charging');
          if (typeof navigator !== 'undefined' && navigator.vibrate) {
            try { navigator.vibrate(28); } catch (e) {}
          }
          initiateDrag(currentMouseX >= 0 ? currentMouseX : dragStartX, currentMouseY >= 0 ? currentMouseY : dragStartY, 'touch');
        }
      }, 260);
    }
  } else {
    currentPointerType = e.pointerType || 'mouse';
    // Mouse / Pen: Instant ready, will initiate on 6px movement
    try { card.setPointerCapture(e.pointerId); } catch (err) {}
  }
}, { passive: true });

document.addEventListener('pointermove', (e) => {
  if (!dragCard || isScrollingGesture) return;
  if (activePointerId != null && e.pointerId !== activePointerId) return;

  currentMouseX = e.clientX;
  currentMouseY = e.clientY;

  if (!isPointerDragging) {
    const dist = Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY);

    if (e.pointerType === 'touch') {
      currentPointerType = 'touch';
      if (isDragStartedFromGrip) {
        if (dist >= 4) {
          initiateDrag(e.clientX, e.clientY, 'touch');
        }
      } else {
        if (dist > TOUCH_SLOP) {
          // Moved before 260ms expired -> Treat as pure scroll gesture!
          isScrollingGesture = true;
          window._isTouchHoldingTask = false;
          if (touchHoldTimer) {
            clearTimeout(touchHoldTimer);
            touchHoldTimer = null;
          }
          if (dragCard) {
            dragCard.classList.remove('is-touch-charging');
            dragCard.classList.remove('is-touch-holding');
          }
          return; // Let browser scroll naturally without drag interference
        }
      }
    } else {
      currentPointerType = e.pointerType || 'mouse';
      // Mouse movement threshold (>= 6px)
      if (dist >= 6) {
        initiateDrag(e.clientX, e.clientY, e.pointerType || 'mouse');
      } else {
        return;
      }
    }
  }

  // Active Dragging Mode: Cancel native gesture interference and update position
  if (isPointerDragging) {
    if (e.cancelable) e.preventDefault();
    updateDragMovement(e.clientX, e.clientY, e.pointerType);
  }
}, { passive: false });

document.addEventListener('pointerup', async (e) => {
  if (activePointerId != null && e.pointerId !== activePointerId) return;
  if (isFinalizingDrop) return;
  if (touchHoldTimer) {
    clearTimeout(touchHoldTimer);
    touchHoldTimer = null;
  }
  if (dragCard) {
    dragCard.classList.remove('is-touch-charging');
    dragCard.classList.remove('is-touch-holding');
  }
  if (activePointerId != null && dragCard) {
    try {
      dragCard.releasePointerCapture(activePointerId);
    } catch (err) {}
  }
  if (!isPointerDragging) {
    cleanDragState();
    return;
  }
  await finalizeDragDrop(e.clientX, e.clientY);
});

// Clean up drag state on pointer cancellation (e.g. OS gestures, incoming alerts, window interrupts)
document.addEventListener('pointercancel', (e) => {
  if (activePointerId != null && e.pointerId !== activePointerId) return;
  cleanDragState();
});

// Window blur & tab visibility change: prevent ghost hanging on screen if user switches tab
window.addEventListener('blur', () => {
  if (isPointerDragging || dragCard) cleanDragState();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && (isPointerDragging || dragCard)) cleanDragState();
});
window.addEventListener('orientationchange', () => {
  if (isPointerDragging || dragCard) cleanDragState();
});
window.addEventListener('resize', () => {
  const nextWidth = typeof window !== 'undefined' ? window.innerWidth : 0;
  const widthChanged = Math.abs(nextWidth - lastWindowWidth) > 2;
  lastWindowWidth = nextWidth;
  if (widthChanged && (isPointerDragging || dragCard)) cleanDragState();
});

// ── DEDICATED NATIVE TOUCH INTERCEPTORS (iOS Safari, Android Chrome, iPadOS) ──

window.addEventListener('touchstart', (e) => {
  if (activeTouchId == null && e.changedTouches && e.changedTouches.length > 0) {
    const targetEl = (e.target instanceof Element) ? e.target : (e.target?.parentElement || null);
    if (targetEl?.closest?.('.task-card')) {
      activeTouchId = e.changedTouches[0].identifier;
    }
  }
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (isPointerDragging) {
    if (e.cancelable) e.preventDefault();
    if (e.touches && e.touches.length > 0) {
      const touches = Array.from(e.touches);
      const touch = activeTouchId != null
        ? touches.find(t => t.identifier === activeTouchId)
        : touches[0];
      if (touch && (touch.clientX > 0 || touch.clientY > 0)) {
        currentMouseX = touch.clientX;
        currentMouseY = touch.clientY;
        updateDragMovement(touch.clientX, touch.clientY, 'touch');
      }
    }
  }
}, { passive: false });

window.addEventListener('touchend', async (e) => {
  const changedList = Array.from(e.changedTouches || []);
  if (activeTouchId != null && !changedList.some(t => t.identifier === activeTouchId)) {
    return; // Ignore secondary finger lift
  }
  window._isTouchHoldingTask = false;
  if (touchHoldTimer) {
    clearTimeout(touchHoldTimer);
    touchHoldTimer = null;
  }
  if (isFinalizingDrop) return;
  if (isPointerDragging) {
    const touch = changedList.find(t => activeTouchId == null || t.identifier === activeTouchId) || changedList[0] || null;
    const finalX = touch ? touch.clientX : (currentMouseX >= 0 ? currentMouseX : dragStartX);
    const finalY = touch ? touch.clientY : (currentMouseY >= 0 ? currentMouseY : dragStartY);
    await finalizeDragDrop(finalX, finalY);
  } else if (dragCard) {
    cleanDragState();
  }
}, { passive: true });

window.addEventListener('touchcancel', (e) => {
  const changedList = Array.from(e.changedTouches || []);
  if (activeTouchId != null && changedList.length > 0 && !changedList.some(t => t.identifier === activeTouchId)) {
    return;
  }
  cleanDragState();
});

// Suppress browser native HTML5 drag on task cards to give 100% control to our engine
document.addEventListener('dragstart', (e) => {
  const targetEl = (e.target instanceof Element) ? e.target : (e.target?.parentElement || null);
  if (targetEl?.closest?.('.task-card')) {
    e.preventDefault();
  }
});

// Capture-phase click interceptor scoped to dropped task card so toolbar buttons still respond immediately
document.addEventListener('click', (e) => {
  if (window._justDroppedAt && (Date.now() - window._justDroppedAt < 400)) {
    const clickedCard = (e.target instanceof Element) ? e.target.closest('.task-card') : null;
    if (clickedCard && (!window._justDroppedTaskId || clickedCard.dataset.taskId === window._justDroppedTaskId)) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    }
  }
}, true);

// ── ACCESSIBLE KEYBOARD DRAG & DROP ENGINE ─────────

document.addEventListener('keydown', async (e) => {
  const targetEl = (e.target instanceof Element) ? e.target : (e.target?.parentElement || null);
  // Ignore keyboard DnD if user is typing inside an input, textarea, or if a modal is open
  if (targetEl?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
  if (document.querySelector('.modal-overlay, #taskModal, .modal-backdrop')) return;

  const focusedCard = document.activeElement?.closest?.('.task-card');

  // Grab or Release card with Space or Alt+M
  if ((e.key === ' ' || (e.altKey && (e.key === 'm' || e.key === 'M'))) && focusedCard) {
    const task = (state.data?.tasks || []).find(t => t.id === focusedCard.dataset.taskId);
    if (!canUserMoveTask(task)) return;

    e.preventDefault();

    if (!keyboardDraggedTaskId) {
      // Pick up / Lift Card
      keyboardDraggedTaskId = task.id;
      keyboardDraggedCard = focusedCard;
      keyboardOriginalStatus = task.status;
      keyboardOriginalSortOrder = hasFiniteTaskSortOrder(task) ? getTaskSortOrder(task) : null;
      keyboardOriginalColumn = focusedCard.closest('.board-column');
      const initialCardsInCol = Array.from(keyboardOriginalColumn?.querySelectorAll('.board-cards .task-card') || []).filter(c => !isCardHidden(c));
      keyboardOriginalIndex = initialCardsInCol.indexOf(focusedCard);
      window._isKeyboardDraggingTask = true;
      window._activeDraggedTaskId = task.id;

      focusedCard.classList.add('is-keyboard-grabbed');
      focusedCard.setAttribute('aria-grabbed', 'true');

      const colTitle = focusedCard.closest('.board-column')?.querySelector('.board-column-title')?.innerText?.trim() || '';
      const taskTitle = choose(task.titleAr, task.titleEn);
      announceDnd(choose(
        `تم الإمساك بالمهمة "${taskTitle}". العمود الحالي: ${colTitle}. استخدم الأسهم للتحريك، Enter للإفلات، Escape للإلغاء.`,
        `Grabbed task "${taskTitle}". Current column: ${colTitle}. Use arrow keys to move, Enter to drop, Escape to cancel.`
      ));
    } else if (keyboardDraggedTaskId === task.id) {
      // Release in place
      keyboardDraggedCard?.classList.remove('is-keyboard-grabbed');
      keyboardDraggedCard?.setAttribute('aria-grabbed', 'false');
      keyboardDraggedTaskId = null;
      keyboardDraggedCard = null;
      window._isKeyboardDraggingTask = false;
      window._activeDraggedTaskId = null;
      announceDnd(choose('تم إلغاء الإمساك بالمهمة.', 'Task released.'));
    }
    return;
  }

  // Active Keyboard Dragging Navigation
  if (keyboardDraggedTaskId && keyboardDraggedCard) {
    const task = (state.data?.tasks || []).find(t => t.id === keyboardDraggedTaskId);
    if (!task) return;

    const currentColumn = keyboardDraggedCard.closest('.board-column');
    if (!currentColumn) return;

    const allColumns = Array.from(document.querySelectorAll('.board-column'));
    const currentColIdx = allColumns.indexOf(currentColumn);
    const isRtl = document.documentElement.dir === 'rtl' || state.lang === 'ar';

    // Move Within Column (Up / Down, skipping hidden cards & .empty)
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      let prevCard = keyboardDraggedCard.previousElementSibling;
      while (prevCard && (!prevCard.classList.contains('task-card') || isCardHidden(prevCard))) {
        prevCard = prevCard.previousElementSibling;
      }
      if (prevCard && prevCard.classList.contains('task-card')) {
        currentColumn.querySelector('.board-cards').insertBefore(keyboardDraggedCard, prevCard);
        keyboardDraggedCard.focus();
        announceDnd(choose('تم التحريك للأعلى.', 'Moved up.'));
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      let nextCard = keyboardDraggedCard.nextElementSibling;
      while (nextCard && (!nextCard.classList.contains('task-card') || isCardHidden(nextCard))) {
        nextCard = nextCard.nextElementSibling;
      }
      if (nextCard && nextCard.classList.contains('task-card')) {
        currentColumn.querySelector('.board-cards').insertBefore(nextCard, keyboardDraggedCard);
        keyboardDraggedCard.focus();
        announceDnd(choose('تم التحريك للأسفل.', 'Moved down.'));
      }
      return;
    }

    // Move Across Columns (Left / Right with RTL Awareness & .empty/counter sync)
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const forwardKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
      const targetColIdx = (e.key === forwardKey) ? currentColIdx + 1 : currentColIdx - 1;

      if (targetColIdx >= 0 && targetColIdx < allColumns.length) {
        const targetCol = allColumns[targetColIdx];
        const targetCards = targetCol.querySelector('.board-cards');
        if (targetCards) {
          const emptyEl = targetCards.querySelector('.empty');
          if (emptyEl && emptyEl.parentNode === targetCards) {
            targetCards.insertBefore(keyboardDraggedCard, emptyEl);
          } else {
            targetCards.appendChild(keyboardDraggedCard);
          }
          syncColumnUiMeta(currentColumn);
          syncColumnUiMeta(targetCol);
          keyboardDraggedCard.focus();
          const targetColTitle = targetCol.querySelector('.board-column-title')?.innerText?.trim() || '';
          announceDnd(choose(`تم النقل إلى عمود: ${targetColTitle}.`, `Moved to column: ${targetColTitle}.`));
        }
      }
      return;
    }

    // Confirm Drop with Enter
    if (e.key === 'Enter') {
      e.preventDefault();
      const finalColumn = keyboardDraggedCard.closest('.board-column');
      const draggedId = keyboardDraggedTaskId;
      const cardsInCol = Array.from(finalColumn?.querySelectorAll('.board-cards .task-card') || []).filter(c => !isCardHidden(c));
      const droppedDomIdx = cardsInCol.indexOf(keyboardDraggedCard);
      const isNoOpKeyboardMove = finalColumn === keyboardOriginalColumn && droppedDomIdx === keyboardOriginalIndex;
      const prevSiblingCard = droppedDomIdx > 0 ? cardsInCol[droppedDomIdx - 1] : null;
      const nextSiblingCard = (droppedDomIdx !== -1 && droppedDomIdx + 1 < cardsInCol.length) ? cardsInCol[droppedDomIdx + 1] : null;

      let syntheticClientY = 0;
      if (nextSiblingCard) {
        const nRect = nextSiblingCard.getBoundingClientRect();
        syntheticClientY = nRect.top + 2;
      } else if (prevSiblingCard) {
        const pRect = prevSiblingCard.getBoundingClientRect();
        syntheticClientY = pRect.bottom + 10;
      } else {
        const r = keyboardDraggedCard.getBoundingClientRect();
        syntheticClientY = r ? r.top + 10 : 0;
      }

      keyboardDraggedCard.classList.remove('is-keyboard-grabbed');
      keyboardDraggedCard.setAttribute('aria-grabbed', 'false');
      keyboardDraggedTaskId = null;
      keyboardDraggedCard = null;
      keyboardOriginalColumn = null;
      keyboardOriginalIndex = -1;
      window._isKeyboardDraggingTask = false;
      window._activeDraggedTaskId = null;

      if (finalColumn && draggedId && !isNoOpKeyboardMove) {
        await handleTaskDrop(finalColumn, syntheticClientY, draggedId, {
          explicitInsertIdx: droppedDomIdx >= 0 ? droppedDomIdx : undefined,
          skipSelfDropGuard: true
        });
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            document.querySelector(`.task-card[data-task-id="${draggedId}"]`)?.focus({ preventScroll: true });
          });
        }
      }
      return;
    }

    // Cancel with Escape
    if (e.key === 'Escape') {
      e.preventDefault();
      const cancelledId = keyboardDraggedTaskId;
      keyboardDraggedCard.classList.remove('is-keyboard-grabbed');
      keyboardDraggedCard.setAttribute('aria-grabbed', 'false');
      keyboardDraggedTaskId = null;
      keyboardDraggedCard = null;
      window._isKeyboardDraggingTask = false;
      window._activeDraggedTaskId = null;

      // Restore original state
      task.status = keyboardOriginalStatus;
      if (keyboardOriginalSortOrder !== null) {
        task.sortOrder = keyboardOriginalSortOrder;
        task.sort_order = keyboardOriginalSortOrder;
      } else {
        delete task.sortOrder;
        delete task.sort_order;
      }
      keyboardOriginalStatus = null;
      keyboardOriginalSortOrder = null;
      renderView(true);
      if (typeof requestAnimationFrame === 'function' && cancelledId) {
        requestAnimationFrame(() => {
          document.querySelector(`.task-card[data-task-id="${cancelledId}"]`)?.focus({ preventScroll: true });
        });
      }
      announceDnd(choose('تم إلغاء النقل وإعادة المهمة لمكانها الأصلي.', 'Move cancelled. Task returned to original position.'));
      return;
    }
  }
});
