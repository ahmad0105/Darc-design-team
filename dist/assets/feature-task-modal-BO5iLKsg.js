import{B as te,Et as J,F as f,Ft as ae,It as b,J as s,Kt as p,P as se,V as a,Vt as ie,Wt as M,dt as r,gt as W,p as ne,pt as _}from"./core-boot-DFwRFISI.js";import{d as V,f as de,g as oe,h as G,l as re,m as le,p as ce,u as pe}from"./core-events-ze0bV-Mt.js";function be(t=null,o=null,k=null){const l=p.data?.templates?.find(e=>e.id===(o||t?.templateId)),u=(p.data?.projects||[]).filter(e=>!e.deletedAt&&!e.deleted_at),i=t?.projectId||k||p.activeProjectId||u[0]?.id||"",n=!t||te(t),$=!t||_()||f("assign_tasks",i)||f("edit_projects",i)||f("manage_project_members",i),L=!t||_()||f("manage_reminders",i),v=n?"":"disabled",x=p.data?.user?.id,S=Array.isArray(t?.customFields?.additionalAssignees)?t.customFields.additionalAssignees:Array.isArray(t?.customFields?.additional_assignees)?t.customFields.additional_assignees:[],T=Array.isArray(t?.customFields?.externalAssignees)?t.customFields.externalAssignees:Array.isArray(t?.customFields?.external_assignees)?t.customFields.external_assignees:[],h=new Map;if(t?.id&&Array.isArray(p.data?.reminders))for(const e of p.data.reminders)(e.taskId===t.id||e.task_id===t.id)&&e.id&&h.set(e.id,e);if(Array.isArray(t?.customFields?.reminders)){for(const e of t.customFields.reminders)if(e&&e.remindAt&&(!e.id||!h.has(e.id))){const C=e.id||`cf_${e.remindAt}_${e.noteAr||""}`;h.has(C)||h.set(C,e)}}let w=Array.from(h.values());!w.length&&t?.remindAt&&(w=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:t.remindAt,noteAr:""}]);const I=t?.progress!==void 0?t.progress:t?.status==="done"?100:t?.status==="review"||t?.status==="approval"?80:t?.status==="in_progress"?50:0,A=u.find(e=>e.id===i)||u[0]||null,m=(p.data?.users||[]).filter(e=>e.status!=="inactive"||t&&t.assigneeId===e.id),E=t?t.assigneeId||"":x||"",q=t?.templateId||o||"",c=t?.status||"not_started",g=t?.priority||"medium",y=p.data?.templates||[],d=m.find(e=>e.id===E)||null,R=d?a(d.name,d.nameEn||d.name):"",j=e=>t?.status===e?!0:e==="review"?f("review_tasks",i)||f("edit_tasks",i)||_()||!t?.reviewerId||t?.reviewerId===x:e==="approval"?f("approve_tasks",i)||f("edit_tasks",i)||_()||!t?.approverId||t?.approverId===x:e==="done"?_()||f("approve_tasks",i)||!!t?.approverId&&t.approverId===x:!0,D=["not_started","in_progress","review","done"];(c==="approval"||f("approve_tasks",i)||_())&&D.splice(3,0,"approval");const N=S.length>0||T.length>0,K=N?pe(S,T,n):"",Q=V(w,n),F=t?(p.data?.documents||[]).filter(e=>(e.taskId===t.id||e.task_id===t.id)&&!e.deletedAt&&!e.deleted_at).length:0,B=t?(p.data?.comments||[]).filter(e=>(e.taskId===t.id||e.task_id===t.id)&&!e.deletedAt&&!e.deleted_at).length:0,z=(t?.reviewerId?1:0)+(t?.approverId?1:0)+w.length,X=t?.approverId||A?.managerId||"",Y=l?`${l.code||"STD"} — ${a(l.nameAr,l.nameEn||l.nameAr)}`:a("مهمة مخصصة (أو اختر من المكتبة القياسية)","Custom task (or pick from library)"),O=`<form id="task-form" data-task-id="${s(t?.id||"")}" data-initial-progress="${s(String(I))}" data-expected-updated-at="${s(t?.updatedAt||t?.updated_at||"")}" data-readonly="${n?"false":"true"}"${o?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${s(t?.typeAr||l?.typeAr||(l?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${s(t?.typeEn||l?.typeEn||(l?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${s(JSON.stringify(S))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${s(JSON.stringify(T))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${s(JSON.stringify(w))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${n?"":`
      <div class="task-readonly-banner">
        ${r("lock",14)} <span>${a("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${r("checklist",14)} <span>${a("المعلومات الأساسية والمكتبة القياسية","Basic Info & Standard Library")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${a("المشروع","Project")} *</label>
          <select name="projectId" id="task-project-select" required ${v}>
            ${u.map(e=>`<option value="${s(e.id)}" ${e.id===i?"selected":""}>${s(a(e.nameAr,e.nameEn))} (${s(e.code)})</option>`).join("")}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${b("addFromLibrary")}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${v}>
            <option value="">${a("مهمة مخصصة","Custom task")}</option>
            ${y.map(e=>`<option value="${s(e.id)}" ${q===e.id?"selected":""}>${s(e.code)} — ${s(a(e.nameAr,e.nameEn))}</option>`).join("")}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${v}>
            <span class="task-library-trigger-text">${s(Y)}</span>
            <span class="task-library-chevron">${r("chevron",14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${r("search",13)}
              <input type="search" id="task-library-search" placeholder="${a("ابحث بالكود أو الاسم بالعربية أو الإنجليزية...","Search by code or AR/EN name...")}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${ce(y,q)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${b("taskTitle")} *</label>
          <input name="titleAr" id="task-title-ar" value="${s(t?.titleAr||l?.nameAr||"")}" placeholder="${a("اسم المخرج أو المهمة بالعربية","Deliverable or task name")}" required ${v} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${s(t?.titleEn||l?.nameEn||"")}" />

        <div class="field full">
          <label>${b("description")}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${a("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${v}>${s(t?.descriptionAr||"")}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${r("users",14)} <span>${a("الفريق والمسؤولية","Ownership & Team")}</span></span>
        ${n&&$&&x?`
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${r("user",12)} <span>${a("عيّن لي","Assign to me")}</span>
          </button>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${a("المسؤول الأساسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${!n||!$?"disabled":""}>
          <option value="">${a("بدون تحديد","Unassigned")}</option>
          ${m.map(e=>`<option value="${s(e.id)}" ${E===e.id?"selected":""}>${s(a(e.name,e.nameEn||e.name))}${e.status==="inactive"?` (${b("inactiveAccount")})`:""}</option>`).join("")}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${d?se(d,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${r("user",13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${s(R)}" placeholder="${a("ابحث عن المسؤول الأساسي...","Search primary assignee...")}" autocomplete="off" ${!n||!$?"disabled":""} />
        </div>
        ${n&&$?`
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${le(m,E,"")}
          </div>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${a("المتعاونون والأسماء الخارجية","Collaborators & External")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${a("اختر من القائمة أو اكتب اسماً واضغط Enter","Pick from list or type name + Enter")}</span>
        </label>

        <div id="assignees-chips-container" style="display:${N?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${K}
        </div>

        ${n&&$?`
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${a("ابحث عن عضو أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${r("plus",11)} <span>${a("إضافة خارجي","Add external")}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        `:""}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${r("clock",14)} <span>${a("الجدولة والموعد النهائي","Scheduling & Due Date")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${b("dueDate")}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${s((t?.dueDate||"").split("T")[0])}" min="${s((t?.startDate||"").split("T")[0])}" ${v} />
        </div>
        <div class="field">
          <label>${b("startDate")}</label>
          <input type="date" name="startDate" id="task-start-date" value="${s((t?.startDate||"").split("T")[0])}" ${v} />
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
          ${r("plus",13)}
          <span>${a("خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)","More Options (Reviewer, Approver, Reminders, Notes)")}</span>
          ${z>0?`<span class="task-extra-count">${z}</span>`:""}
        </span>
        <span class="task-extra-chevron">${r("chevron",14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${a("المراجع الفني","Technical Reviewer")}</label>
            <select name="reviewerId" id="task-reviewer-select" ${!n||!$?"disabled":""}>
              <option value="">${a("بدون مراجع محدد","No specific reviewer")}</option>
              ${m.map(e=>`<option value="${s(e.id)}" ${(t?.reviewerId||"")===e.id?"selected":""}>${s(a(e.name,e.nameEn||e.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${a("المعتمد النهائي","Final Approver")}</label>
            <select name="approverId" id="task-approver-select" ${!n||!$?"disabled":""}>
              <option value="">${a("مدير المشروع / الافتراضي","Project Manager / Default")}</option>
              ${m.map(e=>`<option value="${s(e.id)}" ${X===e.id?"selected":""}>${s(a(e.name,e.nameEn||e.name))}${A?.managerId===e.id?` (${a("مدير المشروع","PM")})`:""}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${b("status")}</label>
            <select name="status" id="task-status-select" ${v}>${re().map(([e,C])=>{const ee=j(e);return`<option value="${e}" ${c===e?"selected":""}${ee?"":" disabled"}>${C}</option>`}).join("")}</select>
          </div>
          <div class="field">
            <label>${b("priority")}</label>
            <select name="priority" id="task-priority-select" ${v}>${["low","medium","high","urgent"].map(e=>`<option value="${e}" ${g===e?"selected":""}>${J(e)}</option>`).join("")}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${r("bell",13)} ${a("تذكيرات المهمة (إشعار + بريد إلكتروني)","Task Reminders (System + Email)")}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${Q}
          </div>
          ${n&&L?`
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${a("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${r("plus",11)} <span>${a("إضافة تذكير","Add Reminder")}</span>
              </button>
            </div>
          `:""}
        </div>
      </div>
    </div>
  </form>`,U=`
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${A?`<span id="task-header-project-badge" class="task-modal-project-badge">${s(A.code)} · ${s(a(A.nameAr,A.nameEn))}</span>`:""}
            ${t?.weight||l?.weight?`<span class="task-modal-weight-badge">${a("الوزن:","Weight:")} ${s(String(t?.weight||l?.weight))}</span>`:""}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${t?s(a(t.titleAr,t.titleEn||t.titleAr)):a("مهمة هندسية جديدة","New Engineering Task")}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">
          ${r("close",15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${b("status")}">
          ${D.map(e=>{const C=j(e);return`
              <button type="button" class="task-seg-pill status-${s(e)} ${c===e?"is-active":""}" data-action="task-set-status" data-status="${s(e)}" ${!n||!C?"disabled":""}>
                ${s(ae(e))}
              </button>
            `}).join("")}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${b("priority")}">
            ${["low","medium","high","urgent"].map(e=>`
              <button type="button" class="task-seg-pill priority-${s(e)} ${g===e?"is-active":""}" data-action="task-set-priority" data-priority="${s(e)}" ${v}>
                ${s(J(e))}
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

      ${t?`
        <nav id="task-modal-tabs" class="task-modal-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" class="task-modal-tab is-active" data-action="switch-task-modal-tab" data-tab="details">${a("التفاصيل","Details")}</button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${a("الملفات","Files")} <span id="task-tab-files-count">(${F})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${a("التعليقات","Comments")} <span id="task-tab-comments-count">(${B})</span></button>
        </nav>
      `:""}
    </header>
  `,H=`
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${t&&(f("delete_tasks",i)||_())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${s(t.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${a("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${r("trash",14)} <span>${a("حذف المهمة","Delete Task")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        ${n?'<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>':""}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${n?b("cancel"):b("close")}</button>
        ${n?`<button type="submit" form="task-form" class="btn btn-primary btn-sm">${r("check",14)} <span>${t?a("حفظ التغييرات","Save Changes"):a("إنشاء المهمة","Create Task")}</span></button>`:""}
      </div>
    </footer>
  `;let P="";const Z=t?"modal-lg modal-task":"modal-task modal-task-create";if(t){const e=de(t);P=`
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${U}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${O}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${a("الملفات والمرفقات","Documents & Attachments")} <span class="task-side-count">(${F})</span></h3>
                  ${e?`
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${r("plus",12)} <span>${a("اختيار ملفات","Choose Files")}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${s(t.id)}" style="display:none;" />
                    </label>
                  `:""}
                </div>
                ${e?`
                  <div id="task-dropzone" class="task-dropzone ${F>0?"is-compact":""}" data-action="trigger-upload" data-task-id="${s(t.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${r("upload",F>0?18:22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${a("اسحب الملفات هنا أو انقر للرفع","Drag & drop files here or click to browse")}</div>
                        <div style="font-size:10px;color:var(--muted);">${a(`CAD, PDF, 3D, Images — حتى ${W()?"10MB":"10GB"}`,`CAD, PDF, 3D, Images — up to ${W()?"10MB":"10GB"}`)}</div>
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
                    ${r("lock",13)} <span>${a("إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","Attachments restricted to project managers and task assignees.")}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${oe(t)}</div>
              </div>

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${a("التعليقات والمناقشة","Discussion & Comments")} <span class="task-side-count">(${B})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${G(t)}</div>
                <form id="task-comment-form" data-task-id="${s(t.id)}" class="task-comment-sticky-form">
                  <textarea name="content" id="task-comment-input" rows="1" autocomplete="off" placeholder="${a("اكتب تعليقاً... (@ للذكر)","Write a comment... (@ to mention)")}" required></textarea>
                  <button type="submit" class="btn btn-primary btn-sm" style="flex-shrink:0;">${a("إرسال","Send")}</button>
                  <div id="mention-dropdown" class="task-mention-dropdown" style="display:none;"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
        ${H}
      </div>
    `}else P=`
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${U}
        <div class="task-modal-scroll-body">
          ${O}
        </div>
        ${H}
      </div>
    `;document.getElementById("modal-root").innerHTML=ie(t?a("تعديل المهمة","Edit task"):b("addTask"),a("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),P,"task",Z),me(t)}function me(t){const o=document.getElementById("modal-root");if(!o)return;const k=o.querySelector("#task-form"),l=k?.dataset?.readonly!=="true",u=o.querySelector("#task-start-date"),i=o.querySelector("#task-due-date");u&&i&&(u.addEventListener("change",()=>{i.min=u.value||"",i.value&&u.value&&u.value>i.value&&(i.value=u.value)}),i.addEventListener("change",()=>{u.value&&i.value&&i.value<u.value&&(i.value=u.value)}));const n=o.querySelector("#task-additional-assignees-input"),$=o.querySelector("#task-external-assignees-input"),L=o.querySelector("#assignee-combobox-search"),v=o.querySelector("#assignee-combobox-dropdown"),x=o.querySelector("#btn-add-external-quick");n&&!n.value&&(n.value="[]"),$&&!$.value&&($.value="[]");const S=o.querySelector("#task-reminders-input"),T=o.querySelector("#task-deleted-reminders-input"),h=o.querySelector("#task-reminders-list"),w=o.querySelector("#new-reminder-datetime"),I=o.querySelector("#new-reminder-note"),A=o.querySelector("#btn-add-reminder");let m=[];try{m=JSON.parse(S?.value||"[]")}catch{m=[]}Array.isArray(m)||(m=[]);const E=[];function q(){h&&(S&&(S.value=JSON.stringify(m)),T&&(T.value=JSON.stringify(E)),h.innerHTML=V(m,l))}A&&l&&A.addEventListener("click",()=>{const c=w?.value;if(!c){M(a("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const g=new Date(c);if(isNaN(g.getTime())){M(a("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const y=I?.value.trim()||"",d={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:g.toISOString(),noteAr:y};m.push(d),k&&(k.dataset.dirty="true"),w&&(w.value=""),I&&(I.value=""),q(),M(a("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),h&&l&&h.addEventListener("click",c=>{const g=c.target.closest(".btn-delete-reminder");if(g){const y=Number(g.dataset.idx),d=g.dataset.remId;!isNaN(y)&&y>=0&&y<m.length&&(m.splice(y,1),k&&(k.dataset.dirty="true"),d&&!d.startsWith("rem_temp_")&&!E.includes(d)&&E.push(d),q(),M(a("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),k&&k.addEventListener("mousedown",c=>{v?.contains(c.target)||L?.contains(c.target)||x?.contains(c.target)||(v&&(v.style.display="none"),x&&(x.style.display="none"))}),t&&t.id&&!t.id.startsWith("demo_")&&ne(`/api/tasks/${encodeURIComponent(t.id)}/comments`,{silent:!0}).then(c=>{if(c&&Array.isArray(c.comments)){p.data&&!p.data.comments&&(p.data.comments=[]);const g=new Map((p.data?.comments||[]).map(d=>[d.id,d]));for(const d of c.comments)g.set(d.id,d);p.data&&(p.data.comments=Array.from(g.values()));const y=document.getElementById("task-comments-list");if(y&&document.getElementById("task-comment-form")?.dataset?.taskId===t.id){y.innerHTML=G(t);const d=(p.data?.comments||[]).filter(D=>(D.taskId||D.task_id)===t.id&&!D.deletedAt&&!D.deleted_at).length,R=document.getElementById("task-tab-comments-count");R&&(R.textContent=`(${d})`);const j=document.querySelector(".task-comments-section .task-side-count");j&&(j.textContent=`(${d})`)}}}).catch(()=>{})}export{me as initTaskModalWidgets,be as openTaskModal};
