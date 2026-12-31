import{Ht as i,It as e,Mn as C,Mt as T,On as M,Pn as m,Tn as p,an as D,jt as B,kn as S,rn as v,st as q,yt as P}from"./core-boot-3kghRNH7.js";import{i as z,n as L,r as O}from"./core-events-KY0tbwi4.js";function K(a=null){!m.trashLoaded&&typeof window<"u"&&P("/api/trash",{silent:!0}).then(t=>{t&&(m.trash=Array.isArray(t)?t:t.trash||[...(t.projects||[]).map(l=>({...l,type:"project"})),...(t.tasks||[]).map(l=>({...l,type:"task"})),...(t.documents||[]).map(l=>({...l,type:"document"}))],m.trashLoaded=!0)}).catch(()=>{});const j=a?.code||O(),r=a?z(a).internalMembers.map(t=>t.id):[],h=r.length>0?r:[m.data?.user?.id].filter(Boolean),k=a?.lifecycle||"active",g=a?.priority||a?.customFields?.priority||"medium",E=[{key:"active",label:e("نشط","Active")},{key:"planning",label:e("تخطيط","Planning")},{key:"on_hold",label:e("معلّق","On Hold")},{key:"completed",label:e("مكتمل","Completed")},{key:"archived",label:e("مؤرشف","Archived")}],$=[{key:"low",label:e("منخفضة","Low")},{key:"medium",label:e("متوسطة","Medium")},{key:"high",label:e("عالية","High")},{key:"urgent",label:e("عاجلة","Urgent")}],w=`
    <div class="task-modal-shell is-create-mode">
      ${`
    <header class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mini-badge" style="font-family:monospace;font-weight:700;letter-spacing:0.03em;color:var(--teal);">${i(j)}</span>
            <span style="font-size:11px;color:var(--muted);font-weight:600;">${e("تلقائي · Auto ISO","Auto ISO")}</span>
          </div>
          <h2 style="margin:0;font-size:18px;font-weight:800;">${a?e("تعديل بيانات المشروع","Edit Project"):p("addProject")}</h2>
          <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);">${e("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health.")}</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${e("إغلاق","Close")}">${v("close",15)}</button>
      </div>

      <div class="task-modal-decision-bar">
        <div class="task-pill-group" role="group" aria-label="${e("حالة المشروع","Project Status")}">
          ${E.map(t=>`
            <button type="button" class="task-seg-pill ${k===t.key?"is-active":""}" data-project-set-lifecycle="${i(t.key)}">
              ${i(t.label)}
            </button>
          `).join("")}
        </div>
        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${e("أولوية المشروع","Project Priority")}">
            ${$.map(t=>`
              <button type="button" class="task-seg-pill priority-${i(t.key)} ${g===t.key?"is-active":""}" data-project-set-priority="${i(t.key)}">
                ${i(t.label)}
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    </header>
  `}
      <div class="task-modal-scroll-body">
        ${`
    <form id="project-form" data-project-id="${i(a?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${i(JSON.stringify(h))}" />
      <input type="hidden" name="code" id="project-code-input" value="${i(j)}" />
      <input type="hidden" name="lifecycle" id="project-lifecycle-input" value="${i(k)}" />
      <input type="hidden" name="priority" id="project-priority-input" value="${i(g)}" />

      <!-- Card 1: Core Project Information -->
      <section class="task-modal-card">
        <div class="task-modal-card-title">
          ${v("building",14)} <span>${e("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>
        <div class="form-grid">
          <div class="field full">
            <label>${p("nameAr")} *</label>
            <input name="nameAr" value="${i(a?.nameAr||"")}" placeholder="${e("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
          </div>
          <div class="field full">
            <label>${p("client")}</label>
            <input name="clientAr" value="${i(a?.clientAr||"")}" placeholder="${e("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
          </div>
          <div class="field full" style="margin-bottom:0;">
            <label>${e("وصف ونطاق المشروع","Project Scope & Description")}</label>
            <textarea name="descriptionAr" rows="2" placeholder="${e("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${i(a?.descriptionAr||"")}</textarea>
          </div>
        </div>
      </section>

      <!-- Card 2: Management & Team -->
      <section class="task-modal-card">
        <div class="task-modal-card-title" style="justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">${v("users",14)} <span>${e("مدير المشروع والفريق","Manager & Project Team")}</span></span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${e("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>${p("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${e("بدون تحديد","Unassigned")}</option>
            ${(m.data?.users||[]).map(t=>`<option value="${i(t.id)}" ${(a?a.managerId===t.id:m.data?.user?.id===t.id)?"selected":""}>${i(e(t.name,t.nameEn||t.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="position:relative;margin-bottom:0;">
          <label>${e("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</label>
          <div id="project-members-chips-container" style="display:${h.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${L(h)}
          </div>
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${e("ابحث عن عضو لإضافته لفريق المشروع...","Search team member to add to project team...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>
      </section>

      <!-- Card 3: Schedule -->
      <section class="task-modal-card" style="margin-bottom:0;">
        <div class="task-modal-card-title">
          ${v("calendar",14)} <span>${e("الجدول الزمني","Schedule")}</span>
        </div>
        <div class="form-grid">
          <div class="field" style="margin-bottom:0;">
            <label>${p("startDate")}</label>
            <input type="date" name="startDate" id="project-start-date" value="${i((a?.startDate||"").split("T")[0])}" />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>${p("dueDate")}</label>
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
        ${a&&(T("delete_projects")||D())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-project" data-project-id="${i(a.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${e("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
            ${v("trash",14)} <span>${e("حذف المشروع","Delete Project")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        <span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${p("cancel")}</button>
        <button type="submit" form="project-form" class="btn btn-primary btn-sm">${v("check",14)} <span>${a?e("حفظ التغييرات","Save Changes"):e("إنشاء المشروع","Create Project")}</span></button>
      </div>
    </footer>
  `}
    </div>
  `;document.getElementById("modal-root").innerHTML=S(a?e("تعديل بيانات المشروع","Edit Project"):p("addProject"),e("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),w,"project","modal-task modal-task-create"),setTimeout(()=>{const t=document.getElementById("modal-root"),l=document.getElementById("project-lifecycle-input"),f=document.getElementById("project-priority-input"),b=document.getElementById("project-form"),c=document.getElementById("project-start-date"),s=document.getElementById("project-due-date");t?.querySelectorAll("[data-project-set-lifecycle]").forEach(o=>{o.addEventListener("click",()=>{const u=o.getAttribute("data-project-set-lifecycle");l&&u&&(l.value=u),t.querySelectorAll("[data-project-set-lifecycle]").forEach(y=>y.classList.toggle("is-active",y===o))})}),t?.querySelectorAll("[data-project-set-priority]").forEach(o=>{o.addEventListener("click",()=>{const u=o.getAttribute("data-project-set-priority");f&&u&&(f.value=u),t.querySelectorAll("[data-project-set-priority]").forEach(y=>y.classList.toggle("is-active",y===o))})}),c&&s&&c.addEventListener("change",()=>{s.min=c.value||"",s.value&&c.value&&c.value>s.value&&(s.value=c.value)}),b&&b.addEventListener("keydown",o=>{(o.ctrlKey||o.metaKey)&&o.key==="Enter"&&(o.preventDefault(),typeof b.requestSubmit=="function"&&b.requestSubmit())})},0),setTimeout(()=>{const t=document.getElementById("project-member-search"),l=document.getElementById("project-member-dropdown"),f=document.getElementById("project-members-chips-container"),b=document.getElementById("project-members-input"),c=document.getElementById("project-manager-select");if(!t||!l||!f||!b)return;let s=[...h];function o(){f.innerHTML=L(s),f.style.display=s.length?"flex":"none",b.value=JSON.stringify(s),f.querySelectorAll(".btn-remove-project-member").forEach(d=>{d.addEventListener("click",x=>{x.stopPropagation();const A=d.dataset.uid;s=s.filter(n=>n!==A),o()})})}c&&c.addEventListener("change",()=>{const d=c.value;d&&!s.includes(d)&&(s.push(d),o())});function u(d=""){const x=d.toLowerCase().trim(),A=(m.data?.users||[]).filter(n=>!s.includes(n.id)&&(!x||n.name&&n.name.toLowerCase().includes(x)||n.nameEn&&n.nameEn.toLowerCase().includes(x)||n.email&&n.email.toLowerCase().includes(x)));A.length?(l.innerHTML=A.map(n=>`
          <div class="project-member-opt" data-uid="${i(n.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${B(n,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${i(e(n.name,n.nameEn||n.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${i(n.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${v("plus",11)} ${e("إضافة","Add")}</span>
          </div>
        `).join(""),l.querySelectorAll(".project-member-opt").forEach(n=>{n.addEventListener("mouseenter",()=>n.style.background="var(--surface-soft)"),n.addEventListener("mouseleave",()=>n.style.background="transparent"),n.addEventListener("click",()=>{const I=n.dataset.uid;I&&!s.includes(I)&&(s.push(I),o(),t.value="",l.style.display="none")})})):l.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${e("لا يوجد أعضاء مطابقون","No matching members")}</div>`,l.style.display="block"}t.addEventListener("focus",()=>u(t.value)),t.addEventListener("input",()=>u(t.value));const y=d=>{if(!t.isConnected){document.removeEventListener("click",y);return}!t.contains(d.target)&&!l.contains(d.target)&&(l.style.display="none")};document.addEventListener("click",y),o()},50)}function J(a){const j=`
    <form id="clone-form" data-project-id="${i(a.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${e("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${i(e(a.nameAr,a.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${p("nameAr")}</label>
          <input name="nameAr" value="${i(a.nameAr)} (${e("نسخة","Copy")})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${e("تاريخ التسليم المتوقع","Expected Due Date")}</label>
        <input name="dueDate" type="date" value="${i((a.dueDate||"").split("T")[0])}" />
      </div>

      <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:15px;margin-top:20px;display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:13px">${e("إعدادات النسخ المتقدمة","Advanced Clone Settings")}</strong>
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneTasks" checked style="width:16px;height:16px;margin:0">
          ${e("نسخ جميع المهام والهيكلة (Tasks)","Clone all tasks & structure")}
        </label>
        
        <div style="padding-inline-start:26px">
          <label style="display:flex;align-items:center;gap:8px;font-weight:400;color:var(--ink-soft);cursor:pointer">
            <input type="checkbox" name="keepAssignees" style="width:14px;height:14px;margin:0">
            ${e("الاحتفاظ بالمسند إليهم (Keep Assignees)","Keep Task Assignees")}
          </label>
        </div>
        
        <hr style="border:0;border-top:1px solid var(--border);margin:4px 0" />
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneMembers" checked style="width:16px;height:16px;margin:0">
          ${e("استنساخ أعضاء فريق العمل (Team)","Clone team members")}
        </label>
      </div>
      
      <div class="modal-actions" style="margin-top:24px">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${p("cancel")}</button>
        <button type="submit" class="btn btn-primary">${v("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=S(e("استنساخ المشروع","Clone Project"),e("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),j,"clone");const r=document.getElementById("clone-form"),h=r.querySelector('input[name="cloneTasks"]'),k=r.querySelector('input[name="keepAssignees"]');h.addEventListener("change",g=>{k.disabled=!g.target.checked,g.target.checked||(k.checked=!1)}),r.addEventListener("submit",async g=>{g.preventDefault();const E=r.querySelector('button[type="submit"]');E.disabled=!0;try{const $={nameAr:r.nameAr.value,nameEn:r.nameEn.value,dueDate:r.dueDate.value,cloneTasks:r.cloneTasks.checked,keepAssignees:r.keepAssignees.checked,cloneMembers:r.cloneMembers.checked},w=await P(`/api/projects/${a.id}/clone`,{method:"POST",body:JSON.stringify($)});M(),w?.project?.id&&(m.view="project-detail",m.activeProjectId=w.project.id),await q(),C(e("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch($){C($.message,!0),E.disabled=!1}})}export{J as openCloneModal,K as openProjectModal};
