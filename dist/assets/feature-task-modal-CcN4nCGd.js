import{F as w,Ht as P,K as s,Nt as ee,P as te,Pt as v,R as ae,Wt as l,dt as q,lt as d,mt as U,p as se,wt as J,z as a,zt as ie}from"./core-boot-7AvMt9TP.js";import{a as ne,c as de,d as W,f as oe,l as re,o as le,s as G,u as ce}from"./core-events-eH3BgVtd.js";function ve(t=null,n=null,k=null){const o=l.data?.templates?.find(e=>e.id===(n||t?.templateId)),m=(l.data?.projects||[]).filter(e=>!e.deletedAt&&!e.deleted_at),b=t?.projectId||k||l.activeProjectId||m[0]?.id||"",i=!t||ae(t),$=!t||q()||w("edit_tasks"),g=i?"":"disabled",x=l.data?.user?.id,E=Array.isArray(t?.customFields?.additionalAssignees)?t.customFields.additionalAssignees:Array.isArray(t?.customFields?.additional_assignees)?t.customFields.additional_assignees:[],D=Array.isArray(t?.customFields?.externalAssignees)?t.customFields.externalAssignees:Array.isArray(t?.customFields?.external_assignees)?t.customFields.external_assignees:[],A=new Map;if(t?.id&&Array.isArray(l.data?.reminders))for(const e of l.data.reminders)(e.taskId===t.id||e.task_id===t.id)&&e.id&&A.set(e.id,e);if(Array.isArray(t?.customFields?.reminders)){for(const e of t.customFields.reminders)if(e&&e.remindAt&&(!e.id||!A.has(e.id))){const _=e.id||`cf_${e.remindAt}_${e.noteAr||""}`;A.has(_)||A.set(_,e)}}let f=Array.from(A.values());!f.length&&t?.remindAt&&(f=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:t.remindAt,noteAr:""}]);const I=t?.progress!==void 0?t.progress:t?.status==="done"?100:t?.status==="review"||t?.status==="approval"?80:t?.status==="in_progress"?50:0,h=m.find(e=>e.id===b)||m[0]||null,S=(l.data?.users||[]).filter(e=>e.status!=="inactive"||t&&t.assigneeId===e.id),u=t?t.assigneeId||"":x||"",T=t?.templateId||n||"",C=t?.status||"not_started",c=t?.priority||"medium",y=l.data?.templates||[],p=S.find(e=>e.id===u)||null,r=p?a(p.name,p.nameEn||p.name):"",j=e=>t?.status===e?!0:e==="review"?w("review_tasks")||w("edit_tasks")||q()||!t?.reviewerId||t?.reviewerId===x:e==="approval"?w("approve_tasks")||w("edit_tasks")||q()||!t?.approverId||t?.approverId===x:e==="done"?w("approve_tasks")||w("edit_tasks")||q()||!t?.approverId||t?.approverId===x:!0,R=["not_started","in_progress","review","done"];(C==="approval"||w("approve_tasks")||q())&&R.splice(3,0,"approval");const F=E.length>0||D.length>0,K=F?le(E,D,i):"",V=G(f,i),M=t?(l.data?.documents||[]).filter(e=>(e.taskId===t.id||e.task_id===t.id)&&!e.deletedAt&&!e.deleted_at).length:0,N=t?(l.data?.comments||[]).filter(e=>(e.taskId===t.id||e.task_id===t.id)&&!e.deletedAt&&!e.deleted_at).length:0,z=(t?.reviewerId?1:0)+(t?.approverId?1:0)+f.length,Q=t?.approverId||h?.managerId||"",X=o?`${o.code||"STD"} — ${a(o.nameAr,o.nameEn||o.nameAr)}`:a("مهمة مخصصة (أو اختر من المكتبة القياسية)","Custom task (or pick from library)"),B=`<form id="task-form" data-task-id="${s(t?.id||"")}" data-initial-progress="${s(String(I))}" data-readonly="${i?"false":"true"}"${n?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${s(t?.typeAr||o?.typeAr||(o?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${s(t?.typeEn||o?.typeEn||(o?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${s(JSON.stringify(E))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${s(JSON.stringify(D))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${s(JSON.stringify(f))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${i?"":`
      <div class="task-readonly-banner">
        ${d("lock",14)} <span>${a("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${d("checklist",14)} <span>${a("المعلومات الأساسية والمكتبة القياسية","Basic Info & Standard Library")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${a("المشروع","Project")} *</label>
          <select name="projectId" id="task-project-select" required ${g}>
            ${m.map(e=>`<option value="${s(e.id)}" ${e.id===b?"selected":""}>${s(a(e.nameAr,e.nameEn))} (${s(e.code)})</option>`).join("")}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${v("addFromLibrary")}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${g}>
            <option value="">${a("مهمة مخصصة","Custom task")}</option>
            ${y.map(e=>`<option value="${s(e.id)}" ${T===e.id?"selected":""}>${s(e.code)} — ${s(a(e.nameAr,e.nameEn))}</option>`).join("")}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${g}>
            <span class="task-library-trigger-text">${s(X)}</span>
            <span class="task-library-chevron">${d("chevron",14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${d("search",13)}
              <input type="search" id="task-library-search" placeholder="${a("ابحث بالكود أو الاسم بالعربية أو الإنجليزية...","Search by code or AR/EN name...")}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${re(y,T)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${v("taskTitle")} *</label>
          <input name="titleAr" id="task-title-ar" value="${s(t?.titleAr||o?.nameAr||"")}" placeholder="${a("اسم المخرج أو المهمة بالعربية","Deliverable or task name")}" required ${g} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${s(t?.titleEn||o?.nameEn||"")}" />

        <div class="field full">
          <label>${v("description")}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${a("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${g}>${s(t?.descriptionAr||"")}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${d("users",14)} <span>${a("الفريق والمسؤولية","Ownership & Team")}</span></span>
        ${i&&$&&x?`
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${d("user",12)} <span>${a("عيّن لي","Assign to me")}</span>
          </button>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${a("المسؤول الأساسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${!i||!$?"disabled":""}>
          <option value="">${a("بدون تحديد","Unassigned")}</option>
          ${S.map(e=>`<option value="${s(e.id)}" ${u===e.id?"selected":""}>${s(a(e.name,e.nameEn||e.name))}${e.status==="inactive"?` (${v("inactiveAccount")})`:""}</option>`).join("")}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${p?te(p,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${d("user",13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${s(r)}" placeholder="${a("ابحث عن المسؤول الأساسي...","Search primary assignee...")}" autocomplete="off" ${!i||!$?"disabled":""} />
        </div>
        ${i&&$?`
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${ce(S,u,"")}
          </div>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${a("المتعاونون والأسماء الخارجية","Collaborators & External")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${a("اختر من القائمة أو اكتب اسماً واضغط Enter","Pick from list or type name + Enter")}</span>
        </label>

        <div id="assignees-chips-container" style="display:${F?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${K}
        </div>

        ${i?`
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${a("ابحث عن عضو أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${d("plus",11)} <span>${a("إضافة خارجي","Add external")}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        `:""}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${d("clock",14)} <span>${a("الجدولة والموعد النهائي","Scheduling & Due Date")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${v("dueDate")}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${s((t?.dueDate||"").split("T")[0])}" min="${s((t?.startDate||"").split("T")[0])}" ${g} />
        </div>
        <div class="field">
          <label>${v("startDate")}</label>
          <input type="date" name="startDate" id="task-start-date" value="${s((t?.startDate||"").split("T")[0])}" ${g} />
        </div>
        ${i?`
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
          ${d("plus",13)}
          <span>${a("خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)","More Options (Reviewer, Approver, Reminders, Notes)")}</span>
          ${z>0?`<span class="task-extra-count">${z}</span>`:""}
        </span>
        <span class="task-extra-chevron">${d("chevron",14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${a("المراجع الفني","Technical Reviewer")}</label>
            <select name="reviewerId" id="task-reviewer-select" ${!i||!$?"disabled":""}>
              <option value="">${a("بدون مراجع محدد","No specific reviewer")}</option>
              ${S.map(e=>`<option value="${s(e.id)}" ${(t?.reviewerId||"")===e.id?"selected":""}>${s(a(e.name,e.nameEn||e.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${a("المعتمد النهائي","Final Approver")}</label>
            <select name="approverId" id="task-approver-select" ${!i||!$?"disabled":""}>
              <option value="">${a("مدير المشروع / الافتراضي","Project Manager / Default")}</option>
              ${S.map(e=>`<option value="${s(e.id)}" ${Q===e.id?"selected":""}>${s(a(e.name,e.nameEn||e.name))}${h?.managerId===e.id?` (${a("مدير المشروع","PM")})`:""}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${v("status")}</label>
            <select name="status" id="task-status-select" ${g}>${ne().map(([e,_])=>{const Z=j(e);return`<option value="${e}" ${C===e?"selected":""}${Z?"":" disabled"}>${_}</option>`}).join("")}</select>
          </div>
          <div class="field">
            <label>${v("priority")}</label>
            <select name="priority" id="task-priority-select" ${g}>${["low","medium","high","urgent"].map(e=>`<option value="${e}" ${c===e?"selected":""}>${J(e)}</option>`).join("")}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${d("bell",13)} ${a("تذكيرات المهمة (إشعار + بريد إلكتروني)","Task Reminders (System + Email)")}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${V}
          </div>
          ${i?`
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${a("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${d("plus",11)} <span>${a("إضافة تذكير","Add Reminder")}</span>
              </button>
            </div>
          `:""}
        </div>
      </div>
    </div>
  </form>`,O=`
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${h?`<span id="task-header-project-badge" class="task-modal-project-badge">${s(h.code)} · ${s(a(h.nameAr,h.nameEn))}</span>`:""}
            ${t?.weight||o?.weight?`<span class="task-modal-weight-badge">${a("الوزن:","Weight:")} ${s(String(t?.weight||o?.weight))}</span>`:""}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${t?s(a(t.titleAr,t.titleEn||t.titleAr)):a("مهمة هندسية جديدة","New Engineering Task")}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">
          ${d("close",15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${v("status")}">
          ${R.map(e=>{const _=j(e);return`
              <button type="button" class="task-seg-pill status-${s(e)} ${C===e?"is-active":""}" data-action="task-set-status" data-status="${s(e)}" ${!i||!_?"disabled":""}>
                ${s(ee(e))}
              </button>
            `}).join("")}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${v("priority")}">
            ${["low","medium","high","urgent"].map(e=>`
              <button type="button" class="task-seg-pill priority-${s(e)} ${c===e?"is-active":""}" data-action="task-set-priority" data-priority="${s(e)}" ${g}>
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
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${a("الملفات","Files")} <span id="task-tab-files-count">(${M})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${a("التعليقات","Comments")} <span id="task-tab-comments-count">(${N})</span></button>
        </nav>
      `:""}
    </header>
  `,H=`
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${t&&(w("delete_tasks")||q())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${s(t.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${a("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${d("trash",14)} <span>${a("حذف المهمة","Delete Task")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        ${i?'<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>':""}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${i?v("cancel"):v("close")}</button>
        ${i?`<button type="submit" form="task-form" class="btn btn-primary btn-sm">${d("check",14)} <span>${t?a("حفظ التغييرات","Save Changes"):a("إنشاء المهمة","Create Task")}</span></button>`:""}
      </div>
    </footer>
  `;let L="";const Y=t?"modal-lg modal-task":"modal-task modal-task-create";if(t){const e=de(t);L=`
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${O}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${B}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${a("الملفات والمرفقات","Documents & Attachments")} <span class="task-side-count">(${M})</span></h3>
                  ${e?`
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${d("plus",12)} <span>${a("اختيار ملفات","Choose Files")}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${s(t.id)}" style="display:none;" />
                    </label>
                  `:""}
                </div>
                ${e?`
                  <div id="task-dropzone" class="task-dropzone ${M>0?"is-compact":""}" data-action="trigger-upload" data-task-id="${s(t.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${d("upload",M>0?18:22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${a("اسحب الملفات هنا أو انقر للرفع","Drag & drop files here or click to browse")}</div>
                        <div style="font-size:10px;color:var(--muted);">${a(`CAD, PDF, 3D, Images — حتى ${U()?"10MB":"10GB"}`,`CAD, PDF, 3D, Images — up to ${U()?"10MB":"10GB"}`)}</div>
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
                    ${d("lock",13)} <span>${a("إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","Attachments restricted to project managers and task assignees.")}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${oe(t)}</div>
              </div>

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${a("التعليقات والمناقشة","Discussion & Comments")} <span class="task-side-count">(${N})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${W(t)}</div>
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
    `}else L=`
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${O}
        <div class="task-modal-scroll-body">
          ${B}
        </div>
        ${H}
      </div>
    `;document.getElementById("modal-root").innerHTML=ie(t?a("تعديل المهمة","Edit task"):v("addTask"),a("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),L,"task",Y),pe(t)}function pe(t){const n=document.getElementById("modal-root");if(!n)return;const k=n.querySelector("#task-form"),o=k?.dataset?.readonly!=="true",m=n.querySelector("#task-start-date"),b=n.querySelector("#task-due-date");m&&b&&(m.addEventListener("change",()=>{b.min=m.value||"",b.value&&m.value&&m.value>b.value&&(b.value=m.value)}),b.addEventListener("change",()=>{m.value&&b.value&&b.value<m.value&&(b.value=m.value)}));const i=n.querySelector("#task-additional-assignees-input"),$=n.querySelector("#task-external-assignees-input"),g=n.querySelector("#assignee-combobox-search"),x=n.querySelector("#assignee-combobox-dropdown"),E=n.querySelector("#btn-add-external-quick");i&&!i.value&&(i.value="[]"),$&&!$.value&&($.value="[]");const D=n.querySelector("#task-reminders-input"),A=n.querySelector("#task-deleted-reminders-input"),f=n.querySelector("#task-reminders-list"),I=n.querySelector("#new-reminder-datetime"),h=n.querySelector("#new-reminder-note"),S=n.querySelector("#btn-add-reminder");let u=[];try{u=JSON.parse(D?.value||"[]")}catch{u=[]}Array.isArray(u)||(u=[]);const T=[];function C(){f&&(D&&(D.value=JSON.stringify(u)),A&&(A.value=JSON.stringify(T)),f.innerHTML=G(u,o))}S&&o&&S.addEventListener("click",()=>{const c=I?.value;if(!c){P(a("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const y=new Date(c);if(isNaN(y.getTime())){P(a("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const p=h?.value.trim()||"",r={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:y.toISOString(),noteAr:p};u.push(r),k&&(k.dataset.dirty="true"),I&&(I.value=""),h&&(h.value=""),C(),P(a("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),f&&o&&f.addEventListener("click",c=>{const y=c.target.closest(".btn-delete-reminder");if(y){const p=Number(y.dataset.idx),r=y.dataset.remId;!isNaN(p)&&p>=0&&p<u.length&&(u.splice(p,1),k&&(k.dataset.dirty="true"),r&&!r.startsWith("rem_temp_")&&!T.includes(r)&&T.push(r),C(),P(a("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),k&&k.addEventListener("mousedown",c=>{x?.contains(c.target)||g?.contains(c.target)||E?.contains(c.target)||(x&&(x.style.display="none"),E&&(E.style.display="none"))}),t&&t.id&&!t.id.startsWith("demo_")&&se(`/api/tasks/${encodeURIComponent(t.id)}/comments`,{silent:!0}).then(c=>{if(c&&Array.isArray(c.comments)){l.data&&!l.data.comments&&(l.data.comments=[]);const y=new Map((l.data?.comments||[]).map(r=>[r.id,r]));for(const r of c.comments)y.set(r.id,r);l.data&&(l.data.comments=Array.from(y.values()));const p=document.getElementById("task-comments-list");if(p&&document.getElementById("task-comment-form")?.dataset?.taskId===t.id){p.innerHTML=W(t);const r=(l.data?.comments||[]).filter(F=>(F.taskId||F.task_id)===t.id).length,j=document.getElementById("task-tab-comments-count");j&&(j.textContent=String(r));const R=document.querySelector(".task-comments-section .task-side-count");R&&(R.textContent=String(r))}}}).catch(()=>{})}export{pe as initTaskModalWidgets,ve as openTaskModal};
