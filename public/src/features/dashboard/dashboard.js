
import { state } from '../../core/state.js';
import { getTimeBasedGreeting, can, isAdmin, esc, icon, t, choose, avatar, isOverdue, dueLabel, parseEndOfDay, isTaskAssignedToUser, teamMetrics } from '../../core/utils.js';

export function metricCard(label, value, note, type, iconName, noteClass = '') {
  return `<article class="metric-card ${type}"><div class="metric-top"><span class="metric-label">${esc(label)}</span><span class="metric-icon">${icon(iconName, 15)}</span></div><div class="metric-value">${esc(value)}</div><span class="metric-note ${noteClass}">${esc(note)}</span></article>`;
}

export function projectProgress(project) {
  const progress = Math.max(0, Math.min(100, Number(project?.progress) || 0));
  const fillClass = project.health === 'off_track' ? 'red' : project.health === 'at_risk' ? 'amber' : '';
  return `<div class="progress-cell"><div class="progress-meta"><span>${t('weightedProgress')}</span><strong>${progress}%</strong></div><div class="progress-track"><div class="progress-fill ${fillClass}" style="width:${progress}%"></div></div></div>`;
}

export function projectRow(project) {
  const clientName = (choose(project.clientAr, project.clientEn) || '').trim();
  const projectSub = [project.code, clientName].filter(Boolean).map(esc).join(' · ');
  return `<div class="project-row"><div class="project-main"><span class="project-symbol">${icon('building', 17)}</span><div class="project-name"><strong>${esc(choose(project.nameAr, project.nameEn))}</strong><span>${projectSub}</span></div></div>${projectProgress(project)}<div class="project-owner">${avatar(project.manager)}<span>${esc(project.manager ? choose(project.manager.name, project.manager.nameEn || project.manager.name) : '—')}</span></div><button class="project-arrow" data-action="open-project" data-project-id="${esc(project.id)}" aria-label="${t('viewDetails')}">${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrow', 14)}</button></div>`;
}

export function attentionItem(task) {
  const type = isOverdue(task) ? 'red' : task.status === 'blocked' ? 'red' : 'amber';
  const title = isOverdue(task) ? choose('متأخرة', 'Overdue') : task.status === 'blocked' ? choose('متوقفة', 'Blocked') : choose('تستحق قريبًا', 'Due soon');
  const taskTitle = choose(task.titleAr, task.titleEn);
  return `<button type="button" class="attention-item" data-action="open-task" data-task-id="${esc(task.id)}" title="${esc(taskTitle)}"><span class="attention-icon ${type}">${icon(isOverdue(task) || task.status === 'blocked' ? 'alert' : 'clock', 14)}</span><span class="attention-copy"><strong style="color:var(--${type})">${esc(taskTitle)}</strong><span>${esc(title)} · ${esc(dueLabel(task.dueDate))}</span></span></button>`;
}

export { teamMetrics } from '../../core/utils.js';

export function teamRow(user, tasks) {
  const metrics = teamMetrics(user.id, tasks);
  const taskUnit = choose(metrics.tasks === 1 ? 'مهمة' : 'مهام', metrics.tasks === 1 ? 'Task' : 'Tasks');
  const userLabel = choose(user.name, user.nameEn || user.name);
  return `<div class="team-row"><div class="team-member">${avatar(user)}<div class="team-member-copy"><strong>${esc(userLabel)}</strong><span>${esc(choose(user.jobTitleAr, user.jobTitleEn || user.jobTitleAr))}</span></div></div><div class="team-stat"><strong>${metrics.tasks}</strong> ${taskUnit}</div><div class="team-progress"><div class="progress-meta"><span>${t('progress')}</span><strong>${metrics.progress}%</strong></div><div class="progress-track"><div class="progress-fill" style="width:${metrics.progress}%"></div></div></div><button type="button" class="team-menu" data-action="open-user" data-user-id="${esc(user.id)}" aria-label="${esc(t('viewDetails'))}: ${esc(userLabel)}" title="${esc(t('viewDetails'))}">${icon('more', 15)}</button></div>`;
}

export function pulseChart() {
  const values = [38, 48, 45, 62, 55, 72, 68];
  const labels = state.lang === 'ar' ? ['أحد', 'اثن', 'ثلث', 'أربع', 'خمس', 'جمع', 'سبت'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return `<div class="pulse">${values.map((value, index) => `<div class="pulse-col"><div class="pulse-bars"><span class="pulse-bar" style="height:${Math.max(12, value - 22)}%"></span><span class="pulse-bar ${index === values.length - 1 ? 'current' : ''}" style="height:${value}%"></span></div><span>${labels[index]}</span></div>`).join('')}</div>`;
}

export function renderDashboard() {
  const stats = state.data?.stats || {};
  const projects = state.data?.projects || [];
  const tasks = state.data?.tasks || [];
  const users = state.data?.users || [];
  const user = state.data?.user || {};
  const userName = user.name || user.email || choose('مستخدم', 'User');

  const activeProjectsList = projects.filter((p) => !p.deletedAt && !p.deleted_at);
  const nonDeletedTasks = tasks.filter((task) => !task.deletedAt && !task.deleted_at);
  const activeTasks = nonDeletedTasks.filter((task) => task.status !== 'canceled');
  const taskTotalWeight = activeTasks.reduce((sum, task) => sum + Number(task.weight || 1), 0);
  const projectTotalWeight = activeProjectsList.reduce((sum, project) => sum + (Number(project.totalWeight) || 0), 0);
  const portfolioProgress = taskTotalWeight
    ? Math.round(activeTasks.reduce((sum, task) => sum + (Number(task.progress) || 0) * Number(task.weight || 1), 0) / taskTotalWeight)
    : (projectTotalWeight
      ? Math.round(activeProjectsList.reduce((sum, project) => sum + (Number(project.progress) || 0) * (Number(project.totalWeight) || 0), 0) / projectTotalWeight)
      : 0);
  const attention = [...nonDeletedTasks].filter((task) => {
    if (isOverdue(task) || task.status === 'blocked') return true;
    if (task.dueDate) {
      const due = parseEndOfDay(task.dueDate);
      if (due) {
        const diff = (due - new Date()) / 86_400_000;
        return diff >= 0 && diff <= 7;
      }
    }
    return false;
  }).sort((a, b) => {
    const aTime = a.dueDate ? (parseEndOfDay(a.dueDate)?.getTime() ?? Infinity) : Infinity;
    const bTime = b.dueDate ? (parseEndOfDay(b.dueDate)?.getTime() ?? Infinity) : Infinity;
    return aTime - bTime;
  }).slice(0, 5);
  const activeUsers = users.filter((member) => member.status !== 'inactive');
  const projectCount = stats.projectCount ?? activeProjectsList.length;
  const myTasksCount = stats.myTasks ?? nonDeletedTasks.filter(t => isTaskAssignedToUser(t, user.id)).length;
  const overdueTasksCount = nonDeletedTasks.filter(isOverdue).length;
  const dueSoonCount = stats.dueSoon ?? 0;
  const completedTasksCount = stats.completedTasks ?? nonDeletedTasks.filter(t => ['done', 'completed'].includes(t.status)).length;

  return `<div class="welcome-banner"><div class="welcome-copy"><p class="eyebrow">${choose('لوحة قيادة المشاريع', 'PROJECT COMMAND CENTER')}</p><h1>${getTimeBasedGreeting()}${state.lang === 'ar' ? '، ' : ', '}${esc(choose(userName.replace(/^م\.\s?/, ''), user.nameEn || userName))}</h1><p>${t('welcomeText')}</p></div><div class="welcome-status"><span>${t('portfolioHealth')}</span><strong>${portfolioProgress}%</strong><small>${choose('إنجاز المحفظة الموزون', 'Weighted portfolio progress')}</small></div></div>
    <div class="metrics-grid">${metricCard(t('activeProjects'), stats.activeProjects || 0, choose(`${projectCount} ${projectCount === 1 ? 'مشروع' : 'مشاريع'} إجمالًا`, `${projectCount} ${projectCount === 1 ? 'project' : 'projects'} total`), 'teal', 'building', 'up')}${metricCard(t('openTasks'), stats.openTasks ?? tasks.length, choose(`${myTasksCount} مسندة لك`, `${myTasksCount} assigned to you`), 'blue', 'checklist')}${metricCard(t('overdue'), overdueTasksCount, choose('تحتاج تصعيدًا ومتابعة', 'Needs escalation and follow-up'), 'red', overdueTasksCount ? 'alert' : 'check', overdueTasksCount ? 'alert' : '')}${metricCard(t('dueThisWeek'), dueSoonCount, choose('موعد قريب', 'Near-term due dates'), 'amber', 'clock')}</div>
    <div class="content-grid"><div class="stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-title">${t('projectProgress')}</h2><p class="panel-subtitle">${t('projectProgressSub')}</p></div>${can('view_projects') ? `<button class="text-link" data-view="projects">${t('seeAll')} ${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrow', 12)}</button>` : ''}</div><div class="project-list">${projects.length ? projects.slice(0, 5).map(projectRow).join('') : `<div class="empty">${icon('building', 18)}<span>${t('noProjects')}</span></div>`}</div></section>${(isAdmin() || can('manage_users')) ? `<section class="panel"><div class="panel-head"><div><h2 class="panel-title">${t('teamProgress')}</h2><p class="panel-subtitle">${t('teamProgressSub')}</p></div><button class="text-link" data-view="team">${t('seeAll')} ${icon(state.lang === 'ar' ? 'arrowLeft' : 'arrow', 12)}</button></div><div class="team-table">${activeUsers.slice(0, 6).map((member) => teamRow(member, tasks)).join('')}</div></section>` : ''}</div><div class="stack"><section class="panel"><div class="panel-head"><div><h2 class="panel-title">${t('attention')}</h2><p class="panel-subtitle">${t('attentionSub')}</p></div><span class="mini-badge badge-attention" style="padding:6px 8px;">${attention.length}</span></div><div class="attention-list">${attention.length ? attention.map(attentionItem).join('') : `<div class="empty">${icon('check', 18)}<span>${t('noAttention')}</span></div>`}</div></section><section class="panel"><div class="panel-head"><div><h2 class="panel-title">${t('recentPulse')}</h2><p class="panel-subtitle">${t('recentPulseSub')}</p></div><span class="mini-badge badge-pulse" style="padding:6px 8px;">${completedTasksCount} ${t('done')}</span></div>${pulseChart()}</section></div></div>`;
}

