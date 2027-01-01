let _rolesCache = null;
let _rolesCacheTime = 0;

const ROLES_CACHE_TTL_MS = 20000; // 20s TTL limits cross-isolate stale role permission window

export function invalidateRolesCache() {
  _rolesCache = null;
  _rolesCacheTime = 0;
}

export function isGlobalAdmin(userId, roleId) {
  return roleId === 'admin' || roleId === 'owner' || roleId === 'superadmin' || userId === 'usr_ahmad';
}

async function getCachedRole(supabase, roleId) {
  if (!supabase || !roleId) return null;
  const now = Date.now();
  if (!_rolesCache || now - _rolesCacheTime > ROLES_CACHE_TTL_MS) {
    const { data } = await supabase.from('roles').select('id, permissions').is('deleted_at', null);
    if (data) {
      _rolesCache = new Map(data.map(r => [r.id, r]));
      _rolesCacheTime = now;
    }
  }
  return _rolesCache?.get(roleId) || null;
}

export const PERMISSION_ALIASES = {
  create_projects: ['create_project', 'create_projects'],
  create_project: ['create_project', 'create_projects'],
  edit_projects: ['edit_project', 'edit_projects'],
  edit_project: ['edit_project', 'edit_projects'],
  delete_projects: ['delete_project', 'delete_projects'],
  delete_project: ['delete_project', 'delete_projects'],
  create_tasks: ['manage_tasks', 'create_tasks', 'create_task'],
  edit_tasks: ['manage_tasks', 'edit_tasks', 'edit_task'],
  delete_tasks: ['manage_tasks', 'delete_tasks', 'delete_task'],
  manage_tasks: ['manage_tasks', 'create_tasks', 'edit_tasks', 'delete_tasks', 'create_task', 'edit_task'],
  upload_documents: ['upload_documents', 'upload_document'],
  upload_document: ['upload_documents', 'upload_document'],
  delete_documents: ['delete_documents', 'delete_document'],
  delete_document: ['delete_documents', 'delete_document'],
  review_tasks: ['review_tasks', 'review_task'],
  review_task: ['review_tasks', 'review_task'],
  approve_tasks: ['approve_tasks', 'approve_task'],
  approve_task: ['approve_tasks', 'approve_task'],
  view_projects: ['view_projects', 'view_project'],
  view_project: ['view_projects', 'view_project'],
  manage_templates: ['manage_templates', 'manage_template'],
  manage_company: ['manage_company', 'manage_settings'],
  manage_settings: ['manage_settings', 'manage_company'],
  manage_roles: ['manage_roles', 'manage_role'],
  manage_role: ['manage_roles', 'manage_role'],
  manage_users: ['manage_users'],
  manage_existing_account_permissions: ['manage_existing_account_permissions', 'manage_users'],
  manage_trash: ['manage_trash'],
  view_audit_logs: ['view_audit_logs'],
  view_user_activity: ['view_user_activity', 'manage_users'],
  view_suppliers: ['view_suppliers', 'send_rfq', 'manage_suppliers'],
  send_rfq: ['send_rfq', 'manage_suppliers'],
  manage_suppliers: ['manage_suppliers']
};

export async function hasPermission(supabase, userId, baseRoleId, permission, projectId = null) {
  // Admin & system owner have full permissions instantly (0ms, 0 DB queries)
  if (isGlobalAdmin(userId, baseRoleId)) return true;
  if (!supabase) return false;

  // Check base role first
  const baseRole = await getCachedRole(supabase, baseRoleId);
  if (baseRole && baseRole.permissions) {
    if (baseRole.permissions.includes('*')) return true;
    const validPerms = PERMISSION_ALIASES[permission] || [permission];
    // If base role already grants the permission globally
    if (validPerms.some(p => baseRole.permissions.includes(p))) {
      if (!projectId) return true;
      // Only genuinely global/portfolio roles bypass per-project membership checks (never edit_projects, which project_manager holds)
      if (baseRoleId === 'portfolio_manager' || baseRole.permissions.includes('manage_projects') || baseRole.permissions.includes('view_all_projects')) {
        return true;
      }
    }
  }

  let activeRoleId = baseRoleId;
  let isProjectMember = false;

  if (projectId) {
    // 1. Check if user is the project manager in projects table (no created_by column in schema)
    const { data: proj } = await supabase
      .from('projects')
      .select('manager_id, deleted_at')
      .eq('id', projectId)
      .maybeSingle();

    if (proj && proj.deleted_at) {
      return false;
    }

    if (proj && proj.manager_id === userId) {
      activeRoleId = 'project_manager';
      isProjectMember = true;
    } else {
      // 2. Check project_members table
      const { data: member } = await supabase
        .from('project_members')
        .select('role_id')
        .eq('project_id', projectId)
        .eq('user_id', userId)
        .maybeSingle();

      if (member && member.role_id) {
        activeRoleId = member.role_id;
        isProjectMember = true;
      } else {
        // Non-members without global manage_projects/edit_projects/portfolio_manager must be denied
        return false;
      }
    }
  }

  let role = (activeRoleId === baseRoleId && baseRole) ? baseRole : await getCachedRole(supabase, activeRoleId);
  // Legacy project_members rows with role_id='member' fall back to the member's baseRole
  if (!role && isProjectMember && baseRole) {
    role = baseRole;
  }
  if (!role || !role.permissions) return false;
  if (role.permissions.includes('*')) return true;

  const validPerms = PERMISSION_ALIASES[permission] || [permission];
  return validPerms.some(p => role.permissions.includes(p));
}

export async function isProjectVisible(supabase, userId, baseRoleId, projectId) {
  if (baseRoleId === 'admin' || baseRoleId === 'owner' || baseRoleId === 'superadmin' || userId === 'usr_ahmad' || baseRoleId === 'account_permissions_manager') return true;
  if (!supabase || !projectId) return false;

  const role = await getCachedRole(supabase, baseRoleId);
  if (role?.id === 'portfolio_manager' || role?.permissions?.includes('*') || role?.permissions?.includes('view_all_projects')) return true;

  // Check if project manager (fail closed if soft-deleted)
  const { data: proj } = await supabase
    .from('projects')
    .select('manager_id, deleted_at')
    .eq('id', projectId)
    .maybeSingle();

  if (proj && proj.deleted_at) return false;
  if (proj && proj.manager_id === userId) return true;

  // Check membership
  const { data: member } = await supabase
    .from('project_members')
    .select('role_id')
    .eq('project_id', projectId)
    .eq('user_id', userId)
    .maybeSingle();

  return !!member;
}
