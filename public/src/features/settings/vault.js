import { choose, esc, icon, formatDateTime, statusDot } from '../../core/utils.js';
import { showToast, modalShell } from '../../shared/ui.js';
import { recordBreadcrumb } from '../../core/telemetry.js';
import { isDemoSession } from '../../core/realtime.js';
import {
  fetchVaultBackups,
  fetchVaultWorkflowRuns,
  triggerDisasterBackup as apiTriggerBackup,
  triggerDisasterRecovery as apiTriggerRestore,
  getVaultState,
  copyToClipboardSafe,
  VAULT_CONFIG
} from './vault.service.js';

let _activeHoldTimer = null;
let _holdProgress = 0;
let _recentRuns = [];
let _pollingInterval = null;

if (typeof window !== 'undefined' && !window._darcVaultRunsClearBound) {
  window._darcVaultRunsClearBound = true;
  window.addEventListener('darc:session-cleared', () => {
    _recentRuns = [];
  });
}

function formatVaultDate(value) {
  const dt = formatDateTime(value, { includeSeconds: false });
  if (!dt || dt.date === '—') return { date: '—', time: '', full: '—' };
  return dt;
}

export async function fetchVaultData(force = false) {
  const result = await fetchVaultBackups(force);
  if (result.data) {
    fetchVaultWorkflowRuns().then(runs => {
      _recentRuns = runs.slice(0, VAULT_CONFIG.MAX_RUNS_DISPLAY);
      const runsContainer = document.getElementById('vault-runs-ledger');
      if (runsContainer) {
        runsContainer.innerHTML = renderRunsTable(_recentRuns);
      }
    });
  }
  return result.data;
}

export function renderVaultSection() {
  const isDemo = isDemoSession();
  const { cachedVault, isLoading } = getVaultState();

  if (!cachedVault && !isLoading) {
    fetchVaultData().then(() => {
      const container = document.getElementById('vault-content-area');
      if (container) {
        const state = getVaultState();
        container.innerHTML = renderVaultInner(isDemo, state.cachedVault, state.vaultError, state.isLoading);
        attachVaultEvents();
      }
    }).catch(err => {
      const container = document.getElementById('vault-content-area');
      if (container) {
        const state = getVaultState();
        container.innerHTML = renderVaultInner(isDemo, state.cachedVault, err?.message || state.vaultError, false);
        attachVaultEvents();
      }
    });
  }

  return `
    <section class="setting-section settings-vault-wrap" id="vault-content-area">
      ${renderVaultInner(isDemo, cachedVault, null, isLoading)}
    </section>
  `;
}

function renderRunsTable(runs) {
  if (!runs || runs.length === 0) {
    return `
      <div class="vault-empty-state">
        ${icon('clock', 18)}
        <span>${choose('لا توجد عمليات مسجلة مؤخراً.', 'No recent workflow executions recorded.')}</span>
      </div>
    `;
  }

  return `
    <div class="vault-table-wrap">
      <table class="vault-table">
        <thead>
          <tr>
            <th>${choose('العملية', 'Operation')}</th>
            <th>${choose('الحالة', 'Status')}</th>
            <th>${choose('طريقة التشغيل', 'Trigger')}</th>
            <th>${choose('التوقيت', 'Timestamp')}</th>
            <th class="text-end">${choose('السجل', 'Details')}</th>
          </tr>
        </thead>
        <tbody>
          ${runs.map(r => {
            const isSuccess = r.conclusion === 'success';
            const isFailed = r.conclusion === 'failure';
            const isRunning = r.status === 'in_progress' || r.status === 'queued';
            const dt = formatVaultDate(r.createdAt);

            let badgeHtml = '';
            if (isRunning) {
              badgeHtml = `
                <span class="status-badge progress">
                  ${statusDot('warning')} ${choose('قيد التنفيذ', 'In Progress')}
                </span>
              `;
            } else if (isSuccess) {
              badgeHtml = `
                <span class="status-badge done">
                  ${icon('check', 11)} ${choose('مكتمل', 'Completed')}
                </span>
              `;
            } else if (isFailed) {
              badgeHtml = `
                <span class="status-badge blocked">
                  ${icon('alert', 11)} ${choose('تعثر', 'Failed')}
                </span>
              `;
            } else {
              badgeHtml = `<span class="status-badge">${esc(r.status || '—')}</span>`;
            }

            const operationName = r.name === 'Daily Encrypted Database Backup to Google Drive'
              ? choose('النسخ السحابي اليومي المشفر لقاعدة البيانات', 'Daily Encrypted Database Backup to Cloud Vault')
              : esc(r.name || choose('مهمة نظام سحابية', 'Cloud System Task'));

            const triggerText = r.event === 'workflow_dispatch'
              ? choose('تشغيل يدوي', 'Manual')
              : (r.event === 'schedule' ? choose('مجدول تلقائياً', 'Scheduled') : esc(r.event || choose('مجدول تلقائياً', 'Scheduled')));

            const rawRunUrl = typeof r.htmlUrl === 'string' ? r.htmlUrl.trim() : '';
            const runUrl = /^https:\/\//i.test(rawRunUrl) ? rawRunUrl : 'https://github.com/ahmad0105/Darc-design-team/actions';

            return `
              <tr>
                <td data-label="${choose('العملية', 'Operation')}">
                  <div class="vault-file-cell">
                    <span class="vault-file-icon">${icon('archive', 14)}</span>
                    <span class="vault-run-name">${operationName}</span>
                  </div>
                </td>
                <td data-label="${choose('الحالة', 'Status')}">${badgeHtml}</td>
                <td data-label="${choose('طريقة التشغيل', 'Trigger')}">
                  <span class="vault-mono-tag">
                    ${triggerText}
                  </span>
                </td>
                <td data-label="${choose('التوقيت', 'Timestamp')}">
                  <div class="vault-date-cell">
                    <span>${esc(dt.date)}</span>
                    ${dt.time ? `<span class="vault-time-sub">${esc(dt.time)}</span>` : ''}
                  </div>
                </td>
                <td data-label="${choose('السجل', 'Details')}" class="text-end">
                  <a href="${esc(runUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft vault-ext-link">
                    <span>GitHub</span>
                    ${icon('external', 11)}
                  </a>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderVaultInner(isDemo, data, error = null, isLoading = false) {
  if (!data && error) {
    return `
      <div class="vault-state-box is-error">
        <div class="vault-state-icon">${icon('alert', 24)}</div>
        <h3>${choose('تعذر تحميل سجل النسخ الاحتياطية', 'Unable to load backup archives')}</h3>
        <p>${esc(error)}</p>
        <button type="button" id="btn-retry-vault-fetch" class="btn btn-sm btn-primary">
          ${icon('refresh', 13)}
          <span>${choose('إعادة المحاولة', 'Try Again')}</span>
        </button>
      </div>
    `;
  }

  if (!data || isLoading) {
    return `
      <div class="vault-state-box">
        <div class="vault-state-icon">${icon('refresh', 22)}</div>
        <h3>${choose('جاري تحميل سجل النسخ الاحتياطية...', 'Loading backup archives...')}</h3>
        <p>${choose('يتم التحقق من الملفات المشفرة في Google Drive.', 'Checking encrypted snapshots in Google Drive.')}</p>
      </div>
    `;
  }

  const total = data?.total || 0;
  const latest = data?.latestBackup;
  const backups = data?.backups || [];
  const latestDt = latest ? formatVaultDate(latest.createdAt) : null;

  return `
    ${isDemo ? `
      <div class="analytics-banner">
        <span style="color:var(--teal);display:flex;align-items:center;flex-shrink:0;">${icon('shield', 20)}</span>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:800;color:var(--teal);margin-bottom:2px;">
            ${choose('بيئة العرض التجريبية — سجل نسخ احتياطية توضيحي', 'Demo Showcase — Simulated Backup Archives')}
          </div>
          <div style="color:var(--muted);font-size:11px;line-height:1.4;">
            ${choose('ملفات الأرشيف وسجلات الاستعادة المعروضة هنا هي نماذج محاكاة لبيئة العرض ومفصولة عن خزنة الإنتاج الفعلية.', 'The backup archives and workflow runs displayed here are isolated showcase examples.')}
          </div>
        </div>
        <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:6px;white-space:nowrap;align-self:flex-start;">
          ${choose('وضع العرض', 'Demo Mode')}
        </span>
      </div>
    ` : ''}

    <div class="panel-head vault-hero-card">
      <div class="vault-head-titles">
        <div class="vault-title-row">
          <h2>${choose('النسخ الاحتياطي واستعادة النظام', 'Backups & Disaster Recovery')}</h2>
          <span class="status-badge done">
            ${statusDot('active')} ${choose('التخزين السحابي متصل', 'Cloud Storage Connected')}
          </span>
        </div>
        <p>${choose('تُحفظ نسخ قاعدة البيانات يومياً بتشفير AES-256 في أرشيف Google Drive و GitHub مع إمكانية الفحص التجريبي أو الاستعادة المباشرة.', 'Database snapshots are encrypted daily with AES-256 and archived to Google Drive and GitHub with dry-run verification.')}</p>
      </div>

      <div class="vault-head-actions">
        <button type="button" id="btn-trigger-backup-now" class="btn btn-sm btn-soft">
          ${icon('upload', 13)}
          <span>${choose('نسخة فورية', 'Backup Now')}</span>
        </button>
        <button type="button" id="btn-refresh-vault" class="btn btn-sm btn-soft">
          ${icon('refresh', 13)}
          <span>${choose('تحديث', 'Refresh')}</span>
        </button>
        <button type="button" id="btn-open-restore-wizard" class="btn btn-sm btn-primary">
          ${icon('shield', 13)}
          <span>${choose('معالج الاستعادة', 'Restore Wizard')}</span>
        </button>
      </div>
    </div>

    <div class="vault-metrics-grid">
      <div class="vault-metric-card">
        <span class="vault-metric-label">${choose('آخر نسخة محفوظة', 'Latest Snapshot')}</span>
        <div class="vault-metric-value">${latestDt ? esc(latestDt.date) : choose('لا يوجد', 'None')}</div>
        <span class="vault-metric-sub">${latestDt?.time ? esc(latestDt.time) : choose('بانتظار أول نسخة', 'No snapshots yet')}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${choose('النسخ المتوفرة', 'Saved Snapshots')}</span>
        <div class="vault-metric-value is-teal">${total} ${choose('نسخ', 'Archives')}</div>
        <span class="vault-metric-sub">${choose('حفظ دوري لمدة 30 يوماً', '30-day rolling retention')}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${choose('حجم النسخة الأخيرة', 'Latest Archive Size')}</span>
        <div class="vault-metric-value"><bdi dir="ltr">${esc(latest?.sizeFormatted || '—')}</bdi></div>
        <span class="vault-metric-sub">${choose('أرشيف مضغوط (Gzip)', 'Compressed SQL dump')}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${choose('التشفير والمصادقة', 'Encryption & Digest')}</span>
        <div class="vault-metric-value is-mono" dir="ltr">AES-256-CBC</div>
        <span class="vault-metric-sub" dir="ltr">PBKDF2 (100k) · SHA-256</span>
      </div>
    </div>

    <div class="vault-panel">
      <div class="vault-panel-header">
        <div>
          <h3>
            <span class="vault-panel-icon">${icon('archive', 15)}</span>
            ${choose('سجل النسخ الاحتياطية (Google Drive)', 'Backup Snapshots (Google Drive)')}
          </h3>
          <p>${choose('قائمة النسخ المشفرة المتاحة للاستعادة أو التحقق.', 'Encrypted snapshots available for verification or point-in-time recovery.')}</p>
        </div>
        <span class="vault-retention-pill">${choose('استبقاء 30 يوماً', '30-Day Retention')}</span>
      </div>

      ${backups.length === 0 ? `
        <div class="vault-empty-state">
          ${icon('folder', 18)}
          <span>${choose('لا توجد نسخ احتياطية محفوظة في المجلد حالياً.', 'No encrypted backups found in Google Drive folder.')}</span>
        </div>
      ` : `
        <div class="vault-table-wrap">
          <table class="vault-table">
            <thead>
              <tr>
                <th>${choose('اسم ملف الأرشيف', 'Archive Filename')}</th>
                <th>${choose('تاريخ الإنشاء', 'Created At')}</th>
                <th>${choose('الحجم', 'Size')}</th>
                <th>${choose('التحقق', 'Integrity')}</th>
                <th class="text-end">${choose('الإجراءات', 'Actions')}</th>
              </tr>
            </thead>
            <tbody>
              ${backups.map(b => {
                const dt = formatVaultDate(b.createdAt);
                return `
                  <tr>
                    <td data-label="${choose('اسم ملف الأرشيف', 'Archive Filename')}">
                      <div class="vault-file-cell" title="${esc(b.filename)}">
                        <span class="vault-file-icon is-verified">${icon('lock', 13)}</span>
                        <code class="vault-filename" dir="ltr">${esc(b.filename)}</code>
                      </div>
                    </td>
                    <td data-label="${choose('تاريخ الإنشاء', 'Created At')}">
                      <div class="vault-date-cell">
                        <span>${esc(dt.date)}</span>
                        ${dt.time ? `<span class="vault-time-sub">${esc(dt.time)}</span>` : ''}
                      </div>
                    </td>
                    <td data-label="${choose('الحجم', 'Size')}">
                      <span class="vault-size-cell"><bdi dir="ltr">${esc(b.sizeFormatted || '—')}</bdi></span>
                    </td>
                    <td data-label="${choose('التحقق', 'Integrity')}">
                      <span class="status-badge done">
                        ${icon('check', 11)} ${choose('موثقة SHA-256', 'SHA-256 Verified')}
                      </span>
                    </td>
                    <td data-label="${choose('الإجراءات', 'Actions')}" class="text-end">
                      <div class="vault-row-actions">
                        <button type="button" class="btn btn-sm btn-soft btn-copy-cli" data-filename="${esc(b.filename)}" title="${choose('نسخ أمر فك التشفير عبر الطرفية', 'Copy OpenSSL CLI decryption command')}">
                          ${icon('copy', 12)}
                          <span>CLI</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-primary btn-restore-target" data-filename="${esc(b.filename)}">
                          ${icon('shield', 12)}
                          <span>${choose('استعادة', 'Restore')}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <div class="vault-panel">
      <div class="vault-panel-header">
        <div>
          <h3>
            <span class="vault-panel-icon">${icon('clock', 15)}</span>
            ${choose('سجل مهام النسخ والاستعادة', 'Backup & Restore Run History')}
          </h3>
          <p>${choose('سجل التنفيذ الفعلي لمسارات GitHub Actions السحابية.', 'Execution log for automated and manual GitHub Actions workflows.')}</p>
        </div>
        <button type="button" id="btn-refresh-runs" class="btn btn-sm btn-soft">
          ${icon('refresh', 12)}
          <span>${choose('تحديث السجل', 'Refresh Log')}</span>
        </button>
      </div>

      <div id="vault-runs-ledger">
        ${renderRunsTable(_recentRuns)}
      </div>
    </div>
  `;
}

export function attachVaultEvents() {
  const retryBtn = document.getElementById('btn-retry-vault-fetch');
  if (retryBtn) {
    retryBtn.onclick = async () => {
      retryBtn.disabled = true;
      retryBtn.innerHTML = `${icon('refresh', 13)} <span>${choose('جاري التحميل...', 'Loading...')}</span>`;
      await fetchVaultData(true);
      const container = document.getElementById('vault-content-area');
      if (container) {
        const state = getVaultState();
        container.innerHTML = renderVaultInner(isDemoSession(), state.cachedVault, state.vaultError, state.isLoading);
        attachVaultEvents();
      }
    };
  }

  const backupBtn = document.getElementById('btn-trigger-backup-now');
  if (backupBtn) {
    backupBtn.onclick = async () => {
      backupBtn.disabled = true;
      backupBtn.innerHTML = `${icon('refresh', 13)} <span>${choose('جاري البدء...', 'Starting...')}</span>`;
      try {
        await apiTriggerBackup();
        showToast(choose('تم بدء مهمة النسخ الاحتياطي بنجاح', 'Backup workflow started successfully'));
        startWorkflowPolling();
      } catch (err) {
        showToast(err.message || 'Failed to dispatch backup', 'error');
      } finally {
        backupBtn.disabled = false;
        backupBtn.innerHTML = `${icon('upload', 13)} <span>${choose('نسخة فورية', 'Backup Now')}</span>`;
      }
    };
  }

  const refreshBtn = document.getElementById('btn-refresh-vault');
  if (refreshBtn) {
    refreshBtn.onclick = async () => {
      refreshBtn.disabled = true;
      refreshBtn.innerHTML = `${icon('refresh', 13)} <span>${choose('جاري التحديث...', 'Refreshing...')}</span>`;
      await fetchVaultData(true);
      const container = document.getElementById('vault-content-area');
      if (container) {
        const state = getVaultState();
        container.innerHTML = renderVaultInner(isDemoSession(), state.cachedVault, state.vaultError, state.isLoading);
        attachVaultEvents();
      }
      const state = getVaultState();
      if (state.vaultError) {
        showToast(state.vaultError, 'error');
      } else {
        showToast(choose('تم تحديث قائمة النسخ الاحتياطية', 'Backup list updated'));
      }
    };
  }

  const refreshRunsBtn = document.getElementById('btn-refresh-runs');
  if (refreshRunsBtn) {
    refreshRunsBtn.onclick = async () => {
      refreshRunsBtn.disabled = true;
      const runs = await fetchVaultWorkflowRuns();
      _recentRuns = runs.slice(0, VAULT_CONFIG.MAX_RUNS_DISPLAY);
      const runsContainer = document.getElementById('vault-runs-ledger');
      if (runsContainer) {
        runsContainer.innerHTML = renderRunsTable(_recentRuns);
      }
      refreshRunsBtn.disabled = false;
      showToast(choose('تم تحديث سجل المهام', 'Execution history updated'));
    };
  }

  const wizardBtn = document.getElementById('btn-open-restore-wizard');
  if (wizardBtn) {
    wizardBtn.onclick = () => openRestoreWizardModal('latest');
  }

  document.querySelectorAll('.btn-restore-target').forEach(btn => {
    btn.onclick = () => {
      const filename = btn.getAttribute('data-filename');
      openRestoreWizardModal(filename);
    };
  });

  document.querySelectorAll('.btn-copy-cli').forEach(btn => {
    btn.onclick = async () => {
      const filename = btn.getAttribute('data-filename');
      const cmd = `openssl enc -d -aes-256-cbc -pbkdf2 -iter 100000 -pass pass:"$BACKUP_ENCRYPTION_KEY" -in "${filename}" | gunzip | psql "$SUPABASE_DB_URL"`;
      const copied = await copyToClipboardSafe(cmd);
      if (copied) {
        showToast(choose('تم نسخ أمر فك التشفير إلى الحافظة', 'Decryption command copied to clipboard'));
      } else {
        showToast(choose('تعذر النسخ التلقائي، يرجى النسخ يدوياً', 'Could not auto-copy, please copy manually'), 'error');
      }
    };
  });
}

function startWorkflowPolling() {
  if (_pollingInterval) clearInterval(_pollingInterval);
  let pollCount = 0;
  _pollingInterval = setInterval(async () => {
    if (typeof document !== 'undefined' && !document.getElementById('vault-content-area')) {
      clearInterval(_pollingInterval);
      _pollingInterval = null;
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) return;
    pollCount++;
    const runs = await fetchVaultWorkflowRuns();
    _recentRuns = runs.slice(0, VAULT_CONFIG.MAX_RUNS_DISPLAY);
    const runsContainer = document.getElementById('vault-runs-ledger');
    if (runsContainer) {
      runsContainer.innerHTML = renderRunsTable(_recentRuns);
    }
    const anyRunning = runs.some(r => r.status === 'in_progress' || r.status === 'queued');
    if (!anyRunning || pollCount > 15) {
      clearInterval(_pollingInterval);
      _pollingInterval = null;
      fetchVaultBackups(true).then(() => {
        const container = document.getElementById('vault-content-area');
        if (container) {
          const state = getVaultState();
          container.innerHTML = renderVaultInner(isDemoSession(), state.cachedVault, state.vaultError, state.isLoading);
          attachVaultEvents();
        }
      });
    }
  }, VAULT_CONFIG.POLL_INTERVAL_MS);
}

export function openRestoreWizardModal(targetFilename = 'latest') {
  recordBreadcrumb('vault', 'Opened disaster recovery wizard modal', { targetFilename });

  const targetLabel = targetFilename === 'latest'
    ? choose('أحدث نسخة تلقائية (Latest Snapshot)', 'Latest Automatic Snapshot')
    : targetFilename;

  const modalHtml = `
    <div class="restore-wizard-dialog">
      <div class="vault-target-bar">
        <span class="vault-target-label">${choose('الأرشيف المستهدف:', 'Target Snapshot:')}</span>
        <code class="vault-target-code" dir="ltr">${esc(targetLabel)}</code>
      </div>

      <div class="vault-mode-group">
        <label class="vault-mode-option">
          <input type="radio" name="restore-mode" id="mode-dryrun" value="dryrun" checked />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--teal);display:inline-flex;">${icon('check', 14)}</span>
              <span>${choose('فحص تجريبي للأرشيف (Dry-Run)', 'Dry-Run Verification')}</span>
            </strong>
            <p>${choose('تنزيل النسخة والتحقق من بصمة SHA-256 وفك تشفيرها للتأكد من سلامة الملف دون المساس بقاعدة البيانات الحالية.', 'Downloads the archive, verifies its SHA-256 digest, and tests decryption without modifying production data.')}</p>
          </div>
        </label>

        <label class="vault-mode-option is-danger">
          <input type="radio" name="restore-mode" id="mode-real" value="real" />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--red);display:inline-flex;">${icon('alert', 14)}</span>
              <span>${choose('استعادة فعلية لقاعدة البيانات (Live Restore)', 'Live Database Restore')}</span>
            </strong>
            <p>${choose('أخذ نسخة احتياطية استباقية أولاً، ثم استبدال البيانات الحالية بالنسخة المحددة داخل معاملة واحدة.', 'Creates a pre-restore safety snapshot, suspends triggers, and restores the database atomically.')}</p>
          </div>
        </label>
      </div>

      <div id="real-confirm-box" class="vault-confirm-box" style="display:none;">
        <div class="field">
          <label for="input-confirm-phrase">${choose('اكتب عبارة التأكيد للمتابعة:', 'Type confirmation phrase to proceed:')}</label>
          <input type="text" id="input-confirm-phrase" dir="ltr" placeholder="RESTORE_PRODUCTION_DATABASE" autocomplete="off" />
        </div>
      </div>

      <div class="vault-hold-wrap">
        <button type="button" id="btn-hold-restore" class="btn vault-hold-btn">
          <span id="hold-progress-bar" class="vault-hold-progress"></span>
          <span id="hold-btn-text" class="vault-hold-label">
            ${icon('shield', 15)}
            <span>${choose('اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)', 'Hold 3.5s to Run Verification')}</span>
          </span>
        </button>
        <small class="vault-hold-hint" id="vault-hold-hint">${choose('يتطلب الضغط المطول لمنع التشغيل غير المقصود.', 'Press and hold for 3.5 seconds to prevent accidental execution.')}</small>
      </div>

      <div id="restore-live-feedback" class="vault-live-feedback" style="display:none;"></div>
    </div>
  `;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) {
    console.error('[Vault] modal-root element not found in DOM');
    return;
  }

  modalRoot.innerHTML = modalShell(
    choose('معالج استعادة النسخ الاحتياطية', 'Backup Recovery Wizard'),
    choose('فحص سلامة الأرشيف المشفر أو استعادة قاعدة البيانات', 'Verify archive integrity or restore database snapshot'),
    modalHtml,
    'restore-wizard',
    'modal-lg'
  );

  const radioDry = document.getElementById('mode-dryrun');
  const radioReal = document.getElementById('mode-real');
  const confirmBox = document.getElementById('real-confirm-box');
  const btnText = document.getElementById('hold-btn-text');
  const holdBtn = document.getElementById('btn-hold-restore');
  const holdHint = document.getElementById('vault-hold-hint');

  if (!radioDry || !radioReal || !holdBtn) {
    console.warn('[Vault] Wizard modal elements not ready in DOM');
    return;
  }

  const updateModeUi = () => {
    const isDry = radioDry.checked;
    if (confirmBox) confirmBox.style.display = isDry ? 'none' : 'block';
    holdBtn.classList.toggle('is-danger', !isDry);
    if (btnText) {
      if (isDry) {
        btnText.innerHTML = `${icon('shield', 15)} <span>${choose('اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)', 'Hold 3.5s to Run Verification')}</span>`;
      } else {
        btnText.innerHTML = `${icon('alert', 15)} <span>${choose('اضغط مطولاً لتأكيد الاستعادة الفعلية (3.5 ثوانٍ)', 'Hold 3.5s to Execute Live Restore')}</span>`;
      }
    }
  };

  radioDry.onchange = updateModeUi;
  radioReal.onchange = updateModeUi;

  const progressBar = document.getElementById('hold-progress-bar');
  let startTime = 0;
  let startTouchX = 0;
  let startTouchY = 0;

  const triggerTapFeedback = () => {
    holdBtn.classList.add('is-shaking');
    if (holdHint) {
      holdHint.style.color = 'var(--amber)';
      holdHint.textContent = choose('يجب الاستمرار في الضغط لمدة 3.5 ثوانٍ لتأكيد العملية', 'Keep pressing and hold for 3.5s to confirm');
    }
    setTimeout(() => {
      holdBtn.classList.remove('is-shaking');
      if (holdHint) {
        holdHint.style.color = 'var(--muted)';
        holdHint.textContent = choose('يتطلب الضغط المطول لمنع التشغيل غير المقصود.', 'Press and hold for 3.5 seconds to prevent accidental execution.');
      }
    }, 1200);
  };

  const startHold = (e) => {
    const isDry = radioDry.checked;
    if (!isDry) {
      const phrase = (document.getElementById('input-confirm-phrase')?.value || '').trim();
      if (phrase !== 'RESTORE_PRODUCTION_DATABASE') {
        showToast(choose('يرجى كتابة عبارة التأكيد RESTORE_PRODUCTION_DATABASE أولاً', 'Please enter confirmation phrase first'), 'error');
        return;
      }
    }

    if (e.touches && e.touches[0]) {
      startTouchX = e.touches[0].clientX;
      startTouchY = e.touches[0].clientY;
    }

    startTime = Date.now();
    _holdProgress = 0;
    progressBar.style.width = '0%';

    _activeHoldTimer = setInterval(() => {
      if (!holdBtn.isConnected) {
        clearInterval(_activeHoldTimer);
        _activeHoldTimer = null;
        return;
      }
      const elapsed = Date.now() - startTime;
      _holdProgress = Math.min((elapsed / VAULT_CONFIG.HOLD_LATCH_MS) * 100, 100);
      progressBar.style.width = _holdProgress + '%';

      if (_holdProgress >= 100) {
        clearInterval(_activeHoldTimer);
        _activeHoldTimer = null;
        progressBar.style.width = '0%';
        triggerRestoreExecution(targetFilename, isDry);
      }
    }, 50);
  };

  const cancelHold = () => {
    if (_activeHoldTimer) {
      const elapsed = Date.now() - startTime;
      clearInterval(_activeHoldTimer);
      _activeHoldTimer = null;
      progressBar.style.width = '0%';
      // If user released before 800ms, provide tap guidance
      if (elapsed > 30 && elapsed < 800) {
        triggerTapFeedback();
      }
    }
  };

  const onTouchMove = (e) => {
    if (!_activeHoldTimer || !e.touches || !e.touches[0]) return;
    const dx = Math.abs(e.touches[0].clientX - startTouchX);
    const dy = Math.abs(e.touches[0].clientY - startTouchY);
    // If user dragged finger away (scrolling or moving), cancel
    if (dx > 10 || dy > 10) {
      cancelHold();
    }
  };

  holdBtn.addEventListener('mousedown', startHold);
  holdBtn.addEventListener('mouseup', cancelHold);
  holdBtn.addEventListener('mouseleave', cancelHold);
  holdBtn.addEventListener('touchstart', startHold, { passive: true });
  holdBtn.addEventListener('touchmove', onTouchMove, { passive: true });
  holdBtn.addEventListener('touchend', cancelHold);
  holdBtn.addEventListener('touchcancel', cancelHold);
}

async function triggerRestoreExecution(backupFilename, isDryRun) {
  const feedback = document.getElementById('restore-live-feedback');
  const holdBtn = document.getElementById('btn-hold-restore');
  if (holdBtn) holdBtn.disabled = true;

  if (feedback) {
    feedback.style.display = 'block';
    feedback.innerHTML = `
      <div class="vault-feedback-line is-teal">${icon('refresh', 13)} <span>${choose('جاري إرسال طلب الاستعادة إلى GitHub Actions...', 'Dispatching recovery workflow to GitHub Actions...')}</span></div>
      <div class="vault-feedback-meta">${choose('الوضع:', 'Mode:')} ${isDryRun ? 'DRY_RUN' : 'PRODUCTION_RESTORE'}</div>
    `;
  }

  try {
    recordBreadcrumb('vault', 'Triggering restore API call', { backupFilename, isDryRun });
    await apiTriggerRestore({
      backupFilename,
      dryRun: isDryRun,
      confirmationPhrase: isDryRun ? 'DRY_RUN_REHEARSAL' : 'RESTORE_PRODUCTION_DATABASE'
    });

    if (feedback) {
      feedback.innerHTML += `
        <div class="vault-feedback-line is-teal" style="margin-top:8px;">${icon('check', 13)} <span>${choose('تم بدء المسار السحابي بنجاح.', 'Workflow started successfully.')}</span></div>
        <div style="margin-top:10px;">
          <a href="https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-restore.yml" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft">
            <span>${choose('متابعة السجل على GitHub', 'View Run on GitHub')}</span>
            ${icon('external', 11)}
          </a>
        </div>
      `;
    }
    showToast(choose('تم بدء عملية الاستعادة بنجاح', 'Recovery workflow started'));
    startWorkflowPolling();
  } catch (err) {
    if (feedback) {
      feedback.innerHTML += `
        <div class="vault-feedback-line is-red" style="margin-top:8px;">${icon('alert', 13)} <span>${choose('تعذر الإطلاق:', 'Error:')} ${esc(err.message)}</span></div>
      `;
    }
    showToast(err.message || 'Error triggering restore', 'error');
  } finally {
    if (holdBtn) holdBtn.disabled = false;
  }
}
