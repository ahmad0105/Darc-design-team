const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/core-boot-D7aNPHgO.js","assets/rolldown-runtime-BvFgDX7w.js","assets/core-boot-CkZ7sN-L.css"])))=>i.map(i=>d[i]);
import{B as se,Et as V,F as m,Ft as ie,It as y,J as s,Kt as c,P as ne,V as a,Vt as de,Wt as L,dt as o,gt as G,l as re,p as oe,pt as S}from"./core-boot-D7aNPHgO.js";import{d as K,f as le,g as ce,h as Q,l as pe,m as me,p as ue,u as ve}from"./core-events-D-EFKKnr.js";function fe(e=null,l=null,k=null){const p=c.data?.templates?.find(t=>t.id===(l||e?.templateId)),b=(c.data?.projects||[]).filter(t=>!t.deletedAt&&!t.deleted_at),i=e?.projectId||k||c.activeProjectId||b[0]?.id||"",n=!e||se(e),$=!e||S()||m("assign_tasks",i)||m("edit_projects",i)||m("manage_project_members",i),M=!e||S()||m("manage_reminders",i),g=n?"":"disabled",x=c.data?.user?.id,_=Array.isArray(e?.customFields?.additionalAssignees)?e.customFields.additionalAssignees:Array.isArray(e?.customFields?.additional_assignees)?e.customFields.additional_assignees:[],D=Array.isArray(e?.customFields?.externalAssignees)?e.customFields.externalAssignees:Array.isArray(e?.customFields?.external_assignees)?e.customFields.external_assignees:[],h=new Map;if(e?.id&&Array.isArray(c.data?.reminders))for(const t of c.data.reminders)(t.taskId===e.id||t.task_id===e.id)&&t.id&&h.set(t.id,t);if(Array.isArray(e?.customFields?.reminders)){for(const t of e.customFields.reminders)if(t&&t.remindAt&&(!t.id||!h.has(t.id))){const C=t.id||`cf_${t.remindAt}_${t.noteAr||""}`;h.has(C)||h.set(C,t)}}let w=Array.from(h.values());!w.length&&e?.remindAt&&(w=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:e.remindAt,noteAr:""}]);const I=e?.progress!==void 0?e.progress:e?.status==="done"?100:e?.status==="review"||e?.status==="approval"?80:e?.status==="in_progress"?50:0,A=b.find(t=>t.id===i)||b[0]||null,u=(c.data?.users||[]).filter(t=>t.status!=="inactive"||e&&e.assigneeId===t.id),E=e?e.assigneeId||"":x||"",q=e?.templateId||l||"",d=e?.status||"not_started",v=e?.priority||"medium",f=c.data?.templates||[],r=u.find(t=>t.id===E)||null,R=r?a(r.name,r.nameEn||r.name):"",j=t=>e?.status===t?!0:t==="review"?m("review_tasks",i)||m("edit_tasks",i)||S()||!e?.reviewerId||e?.reviewerId===x:t==="approval"?m("approve_tasks",i)||m("edit_tasks",i)||S()||!e?.approverId||e?.approverId===x:t==="done"?S()||m("approve_tasks",i)||!!e?.approverId&&e.approverId===x:!0,T=["not_started","in_progress","review","done"];(d==="approval"||m("approve_tasks",i)||S())&&T.splice(3,0,"approval");const B=_.length>0||D.length>0,X=B?ve(_,D,n):"",Y=K(w,n),F=e?(c.data?.documents||[]).filter(t=>(t.taskId===e.id||t.task_id===e.id)&&!t.deletedAt&&!t.deleted_at).length:0,N=e?(c.data?.comments||[]).filter(t=>(t.taskId===e.id||t.task_id===e.id)&&!t.deletedAt&&!t.deleted_at).length:0,z=!!(e&&(m("view_suppliers")||m("send_rfq")||m("manage_suppliers")||S())),O=(e&&Array.isArray(c.taskSuppliersCache?.[e.id])?c.taskSuppliersCache[e.id]:[]).length,H=(e?.reviewerId?1:0)+(e?.approverId?1:0)+w.length,Z=e?.approverId||A?.managerId||"",ee=p?`${p.code||"STD"} — ${a(p.nameAr,p.nameEn||p.nameAr)}`:a("مهمة مخصصة (أو اختر من المكتبة القياسية)","Custom task (or pick from library)"),U=`<form id="task-form" data-task-id="${s(e?.id||"")}" data-initial-progress="${s(String(I))}" data-expected-updated-at="${s(e?.updatedAt||e?.updated_at||"")}" data-readonly="${n?"false":"true"}"${l?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${s(e?.typeAr||p?.typeAr||(p?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${s(e?.typeEn||p?.typeEn||(p?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${s(JSON.stringify(_))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${s(JSON.stringify(D))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${s(JSON.stringify(w))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${n?"":`
      <div class="task-readonly-banner">
        ${o("lock",14)} <span>${a("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${o("checklist",14)} <span>${a("المعلومات الأساسية والمكتبة القياسية","Basic Info & Standard Library")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${a("المشروع","Project")} *</label>
          <select name="projectId" id="task-project-select" required ${g}>
            ${b.map(t=>`<option value="${s(t.id)}" ${t.id===i?"selected":""}>${s(a(t.nameAr,t.nameEn))} (${s(t.code)})</option>`).join("")}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${y("addFromLibrary")}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${g}>
            <option value="">${a("مهمة مخصصة","Custom task")}</option>
            ${f.map(t=>`<option value="${s(t.id)}" ${q===t.id?"selected":""}>${s(t.code)} — ${s(a(t.nameAr,t.nameEn))}</option>`).join("")}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${g}>
            <span class="task-library-trigger-text">${s(ee)}</span>
            <span class="task-library-chevron">${o("chevron",14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${o("search",13)}
              <input type="search" id="task-library-search" placeholder="${a("ابحث بالكود أو الاسم بالعربية أو الإنجليزية...","Search by code or AR/EN name...")}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${ue(f,q)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${y("taskTitle")} *</label>
          <input name="titleAr" id="task-title-ar" value="${s(e?.titleAr||p?.nameAr||"")}" placeholder="${a("اسم المخرج أو المهمة بالعربية","Deliverable or task name")}" required ${g} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${s(e?.titleEn||p?.nameEn||"")}" />

        <div class="field full">
          <label>${y("description")}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${a("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${g}>${s(e?.descriptionAr||"")}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${o("users",14)} <span>${a("الفريق والمسؤولية","Ownership & Team")}</span></span>
        ${n&&$&&x?`
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${o("user",12)} <span>${a("عيّن لي","Assign to me")}</span>
          </button>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${a("المسؤول الأساسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${!n||!$?"disabled":""}>
          <option value="">${a("بدون تحديد","Unassigned")}</option>
          ${u.map(t=>`<option value="${s(t.id)}" ${E===t.id?"selected":""}>${s(a(t.name,t.nameEn||t.name))}${t.status==="inactive"?` (${y("inactiveAccount")})`:""}</option>`).join("")}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${r?ne(r,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${o("user",13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${s(R)}" placeholder="${a("ابحث عن المسؤول الأساسي...","Search primary assignee...")}" autocomplete="off" ${!n||!$?"disabled":""} />
        </div>
        ${n&&$?`
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${me(u,E,"")}
          </div>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${a("المتعاونون والأسماء الخارجية","Collaborators & External")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${a("اختر من القائمة أو اكتب اسماً واضغط Enter","Pick from list or type name + Enter")}</span>
        </label>

        <div id="assignees-chips-container" style="display:${B?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${X}
        </div>

        ${n&&$?`
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${a("ابحث عن عضو أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${o("plus",11)} <span>${a("إضافة خارجي","Add external")}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        `:""}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${o("clock",14)} <span>${a("الجدولة والموعد النهائي","Scheduling & Due Date")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${y("dueDate")}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${s((e?.dueDate||"").split("T")[0])}" min="${s((e?.startDate||"").split("T")[0])}" ${g} />
        </div>
        <div class="field">
          <label>${y("startDate")}</label>
          <input type="date" name="startDate" id="task-start-date" value="${s((e?.startDate||"").split("T")[0])}" ${g} />
        </div>
        ${n?`
          <div class="field full">
            <div class="task-quick-dates" id="task-quick-dates">
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="today">${a("اليوم","Today")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="tomorrow">${a("غداً","Tomorrow")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+3d">${a("+3 أيام","+3 Days")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+7d">${a("الأسبوع القادم","Next Week")}</button>
            </div>
          </div>
        `:""}
      </div>
    </section>

    <!-- Collapsible Extra Options (Reviewer/Approver, Full Status/Priority, Reminders, Description) -->
    <div class="task-extra-wrap">
      <button type="button" id="task-extra-options-toggle" class="task-extra-toggle" data-action="toggle-task-extra-options" aria-expanded="false">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          ${o("plus",13)}
          <span>${a("خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)","More Options (Reviewer, Approver, Reminders, Notes)")}</span>
          ${H>0?`<span class="task-extra-count">${H}</span>`:""}
        </span>
        <span class="task-extra-chevron">${o("chevron",14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${a("المراجع الفني","Technical Reviewer")}</label>
            <select name="reviewerId" id="task-reviewer-select" ${!n||!$?"disabled":""}>
              <option value="">${a("بدون مراجع محدد","No specific reviewer")}</option>
              ${u.map(t=>`<option value="${s(t.id)}" ${(e?.reviewerId||"")===t.id?"selected":""}>${s(a(t.name,t.nameEn||t.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${a("المعتمد النهائي","Final Approver")}</label>
            <select name="approverId" id="task-approver-select" ${!n||!$?"disabled":""}>
              <option value="">${a("مدير المشروع / الافتراضي","Project Manager / Default")}</option>
              ${u.map(t=>`<option value="${s(t.id)}" ${Z===t.id?"selected":""}>${s(a(t.name,t.nameEn||t.name))}${A?.managerId===t.id?` (${a("مدير المشروع","PM")})`:""}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${y("status")}</label>
            <select name="status" id="task-status-select" ${g}>${pe().map(([t,C])=>{const ae=j(t);return`<option value="${t}" ${d===t?"selected":""}${ae?"":" disabled"}>${C}</option>`}).join("")}</select>
          </div>
          <div class="field">
            <label>${y("priority")}</label>
            <select name="priority" id="task-priority-select" ${g}>${["low","medium","high","urgent"].map(t=>`<option value="${t}" ${v===t?"selected":""}>${V(t)}</option>`).join("")}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${o("bell",13)} ${a("تذكيرات المهمة (إشعار + بريد إلكتروني)","Task Reminders (System + Email)")}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${Y}
          </div>
          ${n&&M?`
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${a("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${o("plus",11)} <span>${a("إضافة تذكير","Add Reminder")}</span>
              </button>
            </div>
          `:""}
        </div>
      </div>
    </div>
  </form>`,J=`
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${A?`<span id="task-header-project-badge" class="task-modal-project-badge">${s(A.code)} · ${s(a(A.nameAr,A.nameEn))}</span>`:""}
            ${e?.weight||p?.weight?`<span class="task-modal-weight-badge">${a("الوزن:","Weight:")} ${s(String(e?.weight||p?.weight))}</span>`:""}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${e?s(a(e.titleAr,e.titleEn||e.titleAr)):a("مهمة هندسية جديدة","New Engineering Task")}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">
          ${o("close",15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${y("status")}">
          ${T.map(t=>{const C=j(t);return`
              <button type="button" class="task-seg-pill status-${s(t)} ${d===t?"is-active":""}" data-action="task-set-status" data-status="${s(t)}" ${!n||!C?"disabled":""}>
                ${s(ie(t))}
              </button>
            `}).join("")}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${y("priority")}">
            ${["low","medium","high","urgent"].map(t=>`
              <button type="button" class="task-seg-pill priority-${s(t)} ${v===t?"is-active":""}" data-action="task-set-priority" data-priority="${s(t)}" ${g}>
                ${s(V(t))}
              </button>
            `).join("")}
          </div>
          <div class="task-header-progress" title="${a("نسبة الإنجاز","Completion Progress")}">
            <span id="task-auto-progress-badge" class="task-progress-pill" data-initial-progress="${s(String(I))}">(${I}%)</span>
            <div class="task-header-progress-track">
              <div id="task-header-progress-fill" style="width:${Math.max(0,Math.min(100,I))}%;"></div>
            </div>
          </div>
        </div>
      </div>

      ${e?`
        <nav id="task-modal-tabs" class="task-modal-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" class="task-modal-tab is-active" data-action="switch-task-modal-tab" data-tab="details">${a("التفاصيل","Details")}</button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${a("الملفات","Files")} <span id="task-tab-files-count">(${F})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${a("التعليقات","Comments")} <span id="task-tab-comments-count">(${N})</span></button>
          ${z?`<button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="suppliers">${a("الموردون","Suppliers")} <span id="task-tab-suppliers-count">(${O})</span></button>`:""}
        </nav>
      `:""}
    </header>
  `,W=`
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${e&&(m("delete_tasks",i)||S())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${s(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${a("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${o("trash",14)} <span>${a("حذف المهمة","Delete Task")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        ${n?'<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>':""}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${n?y("cancel"):y("close")}</button>
        ${n?`<button type="submit" form="task-form" class="btn btn-primary btn-sm">${o("check",14)} <span>${e?a("حفظ التغييرات","Save Changes"):a("إنشاء المهمة","Create Task")}</span></button>`:""}
      </div>
    </footer>
  `;let P="";const te=e?"modal-lg modal-task":"modal-task modal-task-create";if(e){const t=le(e);P=`
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${J}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${U}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${a("الملفات والمرفقات","Documents & Attachments")} <span class="task-side-count">(${F})</span></h3>
                  ${t?`
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${o("plus",12)} <span>${a("اختيار ملفات","Choose Files")}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${s(e.id)}" style="display:none;" />
                    </label>
                  `:""}
                </div>
                ${t?`
                  <div id="task-dropzone" class="task-dropzone ${F>0?"is-compact":""}" data-action="trigger-upload" data-task-id="${s(e.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${o("upload",F>0?18:22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${a("اسحب الملفات هنا أو انقر للرفع","Drag & drop files here or click to browse")}</div>
                        <div style="font-size:10px;color:var(--muted);">${a(`CAD, PDF, 3D, Images — حتى ${G()?"10MB":"10GB"}`,`CAD, PDF, 3D, Images — up to ${G()?"10MB":"10GB"}`)}</div>
                      </div>
                    </div>
                    <div id="upload-progress-container" style="display:none;margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;text-align:start;">
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink);margin-bottom:6px;gap:8px;">
                        <span id="upload-progress-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${a("جاري الرفع...","Uploading...")}</span>
                        <strong id="upload-progress-percent" style="color:var(--teal);font-variant-numeric:tabular-nums;flex-shrink:0;">0%</strong>
                      </div>
                      <div style="height:6px;background:var(--line);border-radius:3px;overflow:hidden;position:relative;">
                        <div id="upload-progress-bar" style="width:0%;height:100%;background:var(--teal);border-radius:3px;transition:width 0.15s ease;"></div>
                      </div>
                    </div>
                  </div>
                `:`
                  <div class="task-readonly-banner" style="margin-bottom:10px;">
                    ${o("lock",13)} <span>${a("إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","Attachments restricted to project managers and task assignees.")}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${ce(e)}</div>
              </div>

              ${z?`
              <div class="task-suppliers-section task-side-card" data-task-panel="suppliers" data-task-id="${s(e.id)}" data-project-id="${s(i)}">
                <div class="task-side-card-head" style="min-height:32px;">
                  <h3 style="display:inline-flex;align-items:center;gap:6px;">${o("store",14)} <span>${a("الموردون","Suppliers")}</span> <span class="task-side-count">(${O})</span></h3>
                  <span style="font-size:11px;color:var(--muted);">${a("جاري التحميل...","Loading...")}</span>
                </div>
              </div>
              `:""}

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${a("التعليقات والمناقشة","Discussion & Comments")} <span class="task-side-count">(${N})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${Q(e)}</div>
                <form id="task-comment-form" data-task-id="${s(e.id)}" class="task-comment-sticky-form">
                  <textarea name="content" id="task-comment-input" rows="1" autocomplete="off" placeholder="${a("اكتب تعليقاً... (@ للذكر)","Write a comment... (@ to mention)")}" required></textarea>
                  <button type="submit" class="btn btn-primary btn-sm" style="flex-shrink:0;">${a("إرسال","Send")}</button>
                  <div id="mention-dropdown" class="task-mention-dropdown" style="display:none;"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
        ${W}
      </div>
    `}else P=`
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${J}
        <div class="task-modal-scroll-body">
          ${U}
        </div>
        ${W}
      </div>
    `;document.getElementById("modal-root").innerHTML=de(e?a("تعديل المهمة","Edit task"):y("addTask"),a("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),P,"task",te),be(e)}function be(e){const l=document.getElementById("modal-root");if(!l)return;const k=l.querySelector("#task-form"),p=k?.dataset?.readonly!=="true",b=l.querySelector("#task-start-date"),i=l.querySelector("#task-due-date");b&&i&&(b.addEventListener("change",()=>{i.min=b.value||"",i.value&&b.value&&b.value>i.value&&(i.value=b.value)}),i.addEventListener("change",()=>{b.value&&i.value&&i.value<b.value&&(i.value=b.value)}));const n=l.querySelector("#task-additional-assignees-input"),$=l.querySelector("#task-external-assignees-input"),M=l.querySelector("#assignee-combobox-search"),g=l.querySelector("#assignee-combobox-dropdown"),x=l.querySelector("#btn-add-external-quick");n&&!n.value&&(n.value="[]"),$&&!$.value&&($.value="[]");const _=l.querySelector("#task-reminders-input"),D=l.querySelector("#task-deleted-reminders-input"),h=l.querySelector("#task-reminders-list"),w=l.querySelector("#new-reminder-datetime"),I=l.querySelector("#new-reminder-note"),A=l.querySelector("#btn-add-reminder");let u=[];try{u=JSON.parse(_?.value||"[]")}catch{u=[]}Array.isArray(u)||(u=[]);const E=[];function q(){h&&(_&&(_.value=JSON.stringify(u)),D&&(D.value=JSON.stringify(E)),h.innerHTML=K(u,p))}A&&p&&A.addEventListener("click",()=>{const d=w?.value;if(!d){L(a("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const v=new Date(d);if(isNaN(v.getTime())){L(a("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const f=I?.value.trim()||"",r={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:v.toISOString(),noteAr:f};u.push(r),k&&(k.dataset.dirty="true"),w&&(w.value=""),I&&(I.value=""),q(),L(a("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),h&&p&&h.addEventListener("click",d=>{const v=d.target.closest(".btn-delete-reminder");if(v){const f=Number(v.dataset.idx),r=v.dataset.remId;!isNaN(f)&&f>=0&&f<u.length&&(u.splice(f,1),k&&(k.dataset.dirty="true"),r&&!r.startsWith("rem_temp_")&&!E.includes(r)&&E.push(r),q(),L(a("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),k&&k.addEventListener("mousedown",d=>{g?.contains(d.target)||M?.contains(d.target)||x?.contains(d.target)||(g&&(g.style.display="none"),x&&(x.style.display="none"))}),e&&e.id&&(m("view_suppliers")||m("send_rfq")||m("manage_suppliers")||S())&&re(()=>import("./feature-suppliers-ByAnjlog.js").then(d=>{const v=document.querySelector('[data-task-panel="suppliers"]');!v||document.getElementById("task-form")?.dataset?.taskId!==e.id||(typeof d.renderTaskSuppliersCard=="function"&&(v.innerHTML=d.renderTaskSuppliersCard(e.id,e.projectId||"")),typeof d.loadTaskSuppliers=="function"&&d.loadTaskSuppliers(e.id))}),__vite__mapDeps([0,1,2])).catch(()=>{}),e&&e.id&&!e.id.startsWith("demo_")&&oe(`/api/tasks/${encodeURIComponent(e.id)}/comments`,{silent:!0}).then(d=>{if(d&&Array.isArray(d.comments)){c.data&&!c.data.comments&&(c.data.comments=[]);const v=new Map((c.data?.comments||[]).map(r=>[r.id,r]));for(const r of d.comments)v.set(r.id,r);c.data&&(c.data.comments=Array.from(v.values()));const f=document.getElementById("task-comments-list");if(f&&document.getElementById("task-comment-form")?.dataset?.taskId===e.id){f.innerHTML=Q(e);const r=(c.data?.comments||[]).filter(T=>(T.taskId||T.task_id)===e.id&&!T.deletedAt&&!T.deleted_at).length,R=document.getElementById("task-tab-comments-count");R&&(R.textContent=`(${r})`);const j=document.querySelector(".task-comments-section .task-side-count");j&&(j.textContent=`(${r})`)}}}).catch(()=>{})}export{be as initTaskModalWidgets,fe as openTaskModal};
