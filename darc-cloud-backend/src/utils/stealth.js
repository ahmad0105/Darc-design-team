export const STEALTH_USER_ID = 'usr_ahmad';

export function isStealthUser(userId) {
  return userId === STEALTH_USER_ID;
}

export function maskStealthTask(task, isAhmad = false) {
  if (!task || isAhmad) return task;
  let next = task;
  if (next.assignee_id === STEALTH_USER_ID) {
    next = { ...next, assignee_id: null };
  }
  if (next.assigneeId === STEALTH_USER_ID) {
    next = { ...next, assigneeId: null };
  }
  if (next.created_by === STEALTH_USER_ID) {
    next = { ...next, created_by: null };
  }
  if (next.createdBy === STEALTH_USER_ID) {
    next = { ...next, createdBy: null };
  }
  for (const key of ['custom_fields', 'customFields']) {
    const cf = next[key];
    if (cf && typeof cf === 'object' && Array.isArray(cf.additionalAssignees) && cf.additionalAssignees.includes(STEALTH_USER_ID)) {
      next = {
        ...next,
        [key]: {
          ...cf,
          additionalAssignees: cf.additionalAssignees.filter((id) => id !== STEALTH_USER_ID)
        }
      };
    }
  }
  return next;
}

export function maskStealthDocument(doc, isAhmad = false) {
  if (!doc || isAhmad) return doc;
  let next = doc;
  if (next.uploader_id === STEALTH_USER_ID) {
    next = { ...next, uploader_id: null };
  }
  if (next.uploaderId === STEALTH_USER_ID) {
    next = { ...next, uploaderId: null };
  }
  if (next.uploaded_by === STEALTH_USER_ID) {
    next = { ...next, uploaded_by: null };
  }
  if (next.uploadedBy === STEALTH_USER_ID) {
    next = { ...next, uploadedBy: null };
  }
  return next;
}

export function maskStealthProject(project, isAhmad = false) {
  if (!project || isAhmad) return project;
  let next = project;
  if (next.manager_id === STEALTH_USER_ID) {
    next = { ...next, manager_id: null };
  }
  if (next.managerId === STEALTH_USER_ID) {
    next = { ...next, managerId: null };
  }
  if (next.created_by === STEALTH_USER_ID) {
    next = { ...next, created_by: null };
  }
  if (next.createdBy === STEALTH_USER_ID) {
    next = { ...next, createdBy: null };
  }
  if (Array.isArray(next.members) && next.members.some((m) => (typeof m === 'string' ? m === STEALTH_USER_ID : (m?.user_id === STEALTH_USER_ID || m?.userId === STEALTH_USER_ID || m?.id === STEALTH_USER_ID)))) {
    next = {
      ...next,
      members: next.members.filter((m) => (typeof m === 'string' ? m !== STEALTH_USER_ID : (m?.user_id !== STEALTH_USER_ID && m?.userId !== STEALTH_USER_ID && m?.id !== STEALTH_USER_ID)))
    };
  }
  if (Array.isArray(next.memberIds) && next.memberIds.includes(STEALTH_USER_ID)) {
    next = { ...next, memberIds: next.memberIds.filter((id) => id !== STEALTH_USER_ID) };
  }
  return next;
}
