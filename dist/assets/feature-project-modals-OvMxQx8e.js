import{F as B,It as r,J as i,Kt as d,P as J,V as t,Vt as H,Wt as q,dt as u,p as N,pt as z,zt as V}from"./core-boot-BjvjVW3c.js";import{O as _,i as F,n as O,r as R}from"./core-events-NVmoBlDX.js";function Y(a=null){!d.trashLoaded&&typeof window<"u"&&N("/api/trash",{silent:!0}).then(e=>{e&&(d.trash=Array.isArray(e)?e:e.trash||[...(e.projects||[]).map(l=>({...l,type:"project"})),...(e.tasks||[]).map(l=>({...l,type:"task"})),...(e.documents||[]).map(l=>({...l,type:"document"}))],d.trashLoaded=!0)}).catch(()=>{});const k=a?.code||R(),o=a?F(a).internalMembers.map(e=>e.id):[],v=o.length>0?o:[d.data?.user?.id].filter(Boolean),b=a?.lifecycle||"active",y=a?.priority||a?.customFields?.priority||"medium",$=[{key:"active",label:t("نشط","Active")},{key:"planning",label:t("تخطيط","Planning")},{key:"on_hold",label:t("معلّق","On Hold")},{key:"completed",label:t("مكتمل","Completed")},{key:"archived",label:t("مؤرشف","Archived")}],h=[{key:"low",label:t("منخفضة","Low")},{key:"medium",label:t("متوسطة","Medium")},{key:"high",label:t("عالية","High")},{key:"urgent",label:t("عاجلة","Urgent")}],j=`
    <header class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mini-badge" style="font-family:monospace;font-weight:700;letter-spacing:0.03em;color:var(--teal);">${i(k)}</span>
            <span style="font-size:11px;color:var(--muted);font-weight:600;">${t("تلقائي · Auto ISO","Auto ISO")}</span>
          </div>
          <h2 style="margin:0;font-size:18px;font-weight:800;">${a?t("تعديل بيانات المشروع","Edit Project"):r("addProject")}</h2>
          <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);">${t("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health.")}</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${t("إغلاق","Close")}">${u("close",15)}</button>
      </div>

      <div class="task-modal-decision-bar">
        <div class="task-pill-group" role="group" aria-label="${t("حالة المشروع","Project Status")}">
          ${$.map(e=>`
            <button type="button" class="task-seg-pill ${b===e.key?"is-active":""}" data-project-set-lifecycle="${i(e.key)}">
              ${i(e.label)}
            </button>
          `).join("")}
        </div>
        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${t("أولوية المشروع","Project Priority")}">
            ${h.map(e=>`
              <button type="button" class="task-seg-pill priority-${i(e.key)} ${y===e.key?"is-active":""}" data-project-set-priority="${i(e.key)}">
                ${i(e.label)}
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    </header>
  `,S=!a||z()||B("manage_project_members",a.id),K=`
    <div class="task-modal-shell is-create-mode">
      ${j}
      <div class="task-modal-scroll-body">
        ${`
    <form id="project-form" data-project-id="${i(a?.id||"")}">
      ${S?`<input type="hidden" name="memberIds" id="project-members-input" value="${i(JSON.stringify(v))}" />`:""}
      <input type="hidden" name="code" id="project-code-input" value="${i(k)}" />
      <input type="hidden" name="lifecycle" id="project-lifecycle-input" value="${i(b)}" />
      <input type="hidden" name="priority" id="project-priority-input" value="${i(y)}" />

      <!-- Card 1: Core Project Information -->
      <section class="task-modal-card">
        <div class="task-modal-card-title">
          ${u("building",14)} <span>${t("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>
        <div class="form-grid">
          <div class="field full">
            <label>${r("nameAr")} *</label>
            <input name="nameAr" value="${i(a?.nameAr||"")}" placeholder="${t("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
          </div>
          <div class="field full">
            <label>${r("client")}</label>
            <input name="clientAr" value="${i(a?.clientAr||"")}" placeholder="${t("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
          </div>
          <div class="field full" style="margin-bottom:0;">
            <label>${t("وصف ونطاق المشروع","Project Scope & Description")}</label>
            <textarea name="descriptionAr" rows="2" placeholder="${t("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${i(a?.descriptionAr||"")}</textarea>
          </div>
        </div>
      </section>

      ${S?`
      <!-- Card 2: Management & Team -->
      <section class="task-modal-card">
        <div class="task-modal-card-title" style="justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">${u("users",14)} <span>${t("مدير المشروع والفريق","Manager & Project Team")}</span></span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${t("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>${r("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${t("بدون تحديد","Unassigned")}</option>
            ${(d.data?.users||[]).map(e=>`<option value="${i(e.id)}" ${(a?a.managerId===e.id:d.data?.user?.id===e.id)?"selected":""}>${i(t(e.name,e.nameEn||e.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="position:relative;margin-bottom:0;">
          <label>${t("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</label>
          <div id="project-members-chips-container" style="display:${v.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${O(v)}
          </div>
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${t("ابحث عن عضو لإضافته لفريق المشروع...","Search team member to add to project team...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>
      </section>
      `:""}

      <!-- Card 3: Schedule -->
      <section class="task-modal-card" style="margin-bottom:0;">
        <div class="task-modal-card-title">
          ${u("calendar",14)} <span>${t("الجدول الزمني","Schedule")}</span>
        </div>
        <div class="form-grid">
          <div class="field" style="margin-bottom:0;">
            <label>${r("startDate")}</label>
            <input type="date" name="startDate" id="project-start-date" value="${i((a?.startDate||"").split("T")[0])}" />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>${r("dueDate")}</label>
            <input type="date" name="dueDate" id="project-due-date" value="${i((a?.dueDate||"").split("T")[0])}" />
          </div>
        </div>
      </section>
    </form>
  `}
      </div>
      ${`
    <footer class="task-modal-sticky-footer">
      <div>
        ${a&&(B("delete_projects",a.id)||z())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-project" data-project-id="${i(a.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${t("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
            ${u("trash",14)} <span>${t("حذف المشروع","Delete Project")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        <span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${r("cancel")}</button>
        <button type="submit" form="project-form" class="btn btn-primary btn-sm">${u("check",14)} <span>${a?t("حفظ التغييرات","Save Changes"):t("إنشاء المشروع","Create Project")}</span></button>
      </div>
    </footer>
  `}
    </div>
  `;document.getElementById("modal-root").innerHTML=H(a?t("تعديل بيانات المشروع","Edit Project"):r("addProject"),t("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),K,"project","modal-task modal-task-create");const E=document.getElementById("modal-root"),P=document.getElementById("project-lifecycle-input"),T=document.getElementById("project-priority-input"),w=document.getElementById("project-form"),g=document.getElementById("project-start-date"),x=document.getElementById("project-due-date");E?.querySelectorAll("[data-project-set-lifecycle]").forEach(e=>{e.addEventListener("click",()=>{const l=e.getAttribute("data-project-set-lifecycle");P&&l&&(P.value=l),E.querySelectorAll("[data-project-set-lifecycle]").forEach(m=>m.classList.toggle("is-active",m===e))})}),E?.querySelectorAll("[data-project-set-priority]").forEach(e=>{e.addEventListener("click",()=>{const l=e.getAttribute("data-project-set-priority");T&&l&&(T.value=l),E.querySelectorAll("[data-project-set-priority]").forEach(m=>m.classList.toggle("is-active",m===e))})}),g&&x&&g.addEventListener("change",()=>{x.min=g.value||"",x.value&&g.value&&g.value>x.value&&(x.value=g.value)}),w&&w.addEventListener("keydown",e=>{(e.ctrlKey||e.metaKey)&&e.key==="Enter"&&(e.preventDefault(),typeof w.requestSubmit=="function"&&w.requestSubmit())});const c=document.getElementById("project-member-search"),p=document.getElementById("project-member-dropdown"),A=document.getElementById("project-members-chips-container"),M=document.getElementById("project-members-input"),I=document.getElementById("project-manager-select");if(c&&p&&A&&M){let l=function(){A.innerHTML=O(e),A.style.display=e.length?"flex":"none",M.value=JSON.stringify(e),A.querySelectorAll(".btn-remove-project-member").forEach(s=>{s.addEventListener("click",f=>{f.stopPropagation();const C=s.dataset.uid;e=e.filter(n=>n!==C),l()})})},m=function(s=""){const f=s.toLowerCase().trim(),C=(d.data?.users||[]).filter(n=>!e.includes(n.id)&&(!f||n.name&&n.name.toLowerCase().includes(f)||n.nameEn&&n.nameEn.toLowerCase().includes(f)||n.email&&n.email.toLowerCase().includes(f)));C.length?(p.innerHTML=C.map(n=>`
          <div class="project-member-opt" data-uid="${i(n.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${J(n,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${i(t(n.name,n.nameEn||n.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${i(n.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${u("plus",11)} ${t("إضافة","Add")}</span>
          </div>
        `).join(""),p.querySelectorAll(".project-member-opt").forEach(n=>{n.addEventListener("mouseenter",()=>n.style.background="var(--surface-soft)"),n.addEventListener("mouseleave",()=>n.style.background="transparent"),n.addEventListener("click",()=>{const L=n.dataset.uid;L&&!e.includes(L)&&(e.push(L),l(),c.value="",p.style.display="none")})})):p.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${t("لا يوجد أعضاء مطابقون","No matching members")}</div>`,p.style.display="block"},e=[...v];I&&I.addEventListener("change",()=>{const s=I.value;s&&!e.includes(s)&&(e.push(s),l())}),c.addEventListener("focus",()=>m(c.value)),c.addEventListener("input",()=>m(c.value));const D=s=>{if(!c.isConnected){document.removeEventListener("click",D);return}!c.contains(s.target)&&!p.contains(s.target)&&(p.style.display="none")};document.addEventListener("click",D),l()}}function G(a){const k=`
    <form id="clone-form" data-project-id="${i(a.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${t("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${i(t(a.nameAr,a.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${r("nameAr")}</label>
          <input name="nameAr" value="${i(a.nameAr)} (${t("نسخة","Copy")})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${t("تاريخ التسليم المتوقع","Expected Due Date")}</label>
        <input name="dueDate" type="date" value="${i((a.dueDate||"").split("T")[0])}" />
      </div>

      <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:15px;margin-top:20px;display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:13px">${t("إعدادات النسخ المتقدمة","Advanced Clone Settings")}</strong>
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneTasks" checked style="width:16px;height:16px;margin:0">
          ${t("نسخ جميع المهام والهيكلة (Tasks)","Clone all tasks & structure")}
        </label>
        
        <div style="padding-inline-start:26px">
          <label style="display:flex;align-items:center;gap:8px;font-weight:400;color:var(--ink-soft);cursor:pointer">
            <input type="checkbox" name="keepAssignees" style="width:14px;height:14px;margin:0">
            ${t("الاحتفاظ بالمسند إليهم (Keep Assignees)","Keep Task Assignees")}
          </label>
        </div>
        
        <hr style="border:0;border-top:1px solid var(--border);margin:4px 0" />
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneMembers" checked style="width:16px;height:16px;margin:0">
          ${t("استنساخ أعضاء فريق العمل (Team)","Clone team members")}
        </label>
      </div>
      
      <div class="modal-actions" style="margin-top:24px">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${r("cancel")}</button>
        <button type="submit" class="btn btn-primary">${u("document",14)} ${t("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=H(t("استنساخ المشروع","Clone Project"),t("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),k,"clone");const o=document.getElementById("clone-form"),v=o.querySelector('input[name="cloneTasks"]'),b=o.querySelector('input[name="keepAssignees"]');v.addEventListener("change",y=>{b.disabled=!y.target.checked,y.target.checked||(b.checked=!1)}),o.addEventListener("submit",async y=>{y.preventDefault();const $=o.querySelector('button[type="submit"]');$.disabled=!0;try{const h={nameAr:o.nameAr.value,nameEn:o.nameEn?.value||(a.nameEn?`${a.nameEn} (Copy)`:o.nameAr.value),dueDate:o.dueDate?.value||"",cloneTasks:!!o.cloneTasks?.checked,keepAssignees:!!o.keepAssignees?.checked,cloneMembers:!!o.cloneMembers?.checked},j=await N(`/api/projects/${a.id}/clone`,{method:"POST",body:JSON.stringify(h)});V(),j?.project?.id&&(d.view="project-detail",d.activeProjectId=j.project.id),await _(),q(t("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(h){q(h.message,!0),$.disabled=!1}})}export{G as openCloneModal,Y as openProjectModal};
