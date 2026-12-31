import{F as c,H as O,Ht as ee,J as V,K as n,Lt as te,Pt as G,V as Q,Wt as w,dt as H,lt as l,mt as ae,nt as N,pt as ne,tt as q,xt as T,z as e,zt as ie}from"./core-boot-CoiUQyrw.js";import{C as W,S as X,_ as Z,h as de,v as pe,x as J}from"./core-events-E1Tvy1rJ.js";function ce(){const D=w.data?.documents||[],d=w.data?.projects||[],A=w.data?.tasks||[],M=(w.searches?.documents||"").trim().toLowerCase(),u=w.docProjectFilter||"all",p=w.docDisciplineFilter||"all",m=w.docStatusFilter||"all",k=w.docSortOrder||"newest",b=w.docViewMode||"grid",E=w.data?.user?.id,t=H(),i=t||c("approve_tasks")||c("review_tasks")||c("edit_tasks"),g=c("upload_documents")||t,v=new Map(d.map(a=>[a.id,a]));new Map(A.map(a=>[a.id,a])),new Map(D.map(a=>[a.id,a]));const x=new Set(A.filter(a=>!a.deletedAt&&!a.deleted_at).map(a=>a.id)),S=new Set(d.filter(a=>!a.deletedAt&&!a.deleted_at).map(a=>a.id)),s=D.filter(a=>{if(a.deletedAt||a.deleted_at||a.projectId&&!S.has(a.projectId)||!a.projectId&&a.taskId&&!x.has(a.taskId)||u!=="all"&&a.projectId!==u||p!=="all"&&O(a)!==p||m!=="all"&&(a.status||"draft")!==m)return!1;if(M){const y=T(M),P=T(a.originalName||a.name||""),I=v.get(a.projectId),C=T(I?.code||""),_=T(e(I?.nameAr,I?.nameEn||"")),R=T(V(a.originalName)||""),o=(N(a.originalName,a.mimeType).ext||"").toLowerCase();if(!(P.includes(y)||C.includes(y)||_.includes(y)||R.includes(y)||o.includes(y)))return!1}return!0});s.sort((a,y)=>k==="oldest"?new Date(a.createdAt||0)-new Date(y.createdAt||0):k==="name"?(a.originalName||"").localeCompare(y.originalName||""):k==="size"?(y.size||0)-(a.size||0):new Date(y.createdAt||0)-new Date(a.createdAt||0));const z=s.reduce((a,y)=>a+(y.size||0),0),$=z>1073741824?(z/1073741824).toFixed(1)+" GB":z>1048576?(z/1048576).toFixed(1)+" MB":Math.round(z/1024)+" KB",j=s.filter(a=>a.status==="approved").length,B=s.filter(a=>(a.status||"draft")==="review").length;return`
    <!-- Header -->
    <div class="page-head documents-page-head">
      <div class="documents-page-copy">
        <p class="eyebrow">${e("مركز المخرجات والمخططات الهندسية","DELIVERABLES & BLUEPRINTS CENTER")}</p>
        <h1>${G("documents")}</h1>
        <p>${e("إدارة وتحميل ومعاينة المخططات المعمارية والإنشائية، ومتابعة إصدارات المخرجات (V1, V2, V3) واعتماداتها.","Manage, upload, and preview architectural drawings, track revisions (V1, V2, V3), and engineering approvals.")}</p>
      </div>
      <div class="page-actions documents-page-actions">
        ${g?`
          <button class="btn btn-primary btn-sm doc-header-btn doc-header-primary" data-action="open-upload-drawing-modal">
            ${l("upload",15)}
            <span>${e("رفع مخطط / ملف جديد","Upload Drawing / File")}</span>
          </button>
        `:""}
        ${t||c("manage_trash")?`
          <button class="btn btn-soft btn-sm doc-header-btn" data-action="sync-drive-documents" title="${e("فحص ومزامنة المستندات مع Google Drive لإزالة أي ملفات محذوفة خارجياً","Check and sync documents with Google Drive to reconcile externally deleted files")}">
            ${l("refresh",14)}
            <span>${e("مزامنة Drive","Sync Drive")}</span>
          </button>
        `:""}
        <button class="btn btn-soft btn-sm doc-header-btn" data-action="go-to-trash" title="${e("الانتقال لسلة المحذوفات لاستعراض واستعادة الملفات والمشاريع المحذوفة","Go to trash bin to review and restore deleted files and projects")}">
          ${l("trash",15)}
          <span>${e("سلة المهملات","Trash")}</span>
        </button>
        <span class="mini-badge badge-pulse documents-count-pill">
          <span>${s.length} ${e("مخرج","files")}</span>
          <span class="documents-count-sep">•</span>
          <span>${$}</span>
        </span>
      </div>
    </div>

    <!-- Quick Stats Metric Pills -->
    <div class="documents-stats-strip" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--teal);"></span>
        <span>${e("معتمد للتنفيذ:","Approved:")} <strong>${j}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber);"></span>
        <span>${e("قيد المراجعة الفنية:","Under Review:")} <strong>${B}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        ${l("folder",12)}
        <span>${e("المشاريع النشطة:","Active Projects:")} <strong>${d.filter(a=>!a.deletedAt&&!a.deleted_at).length}</strong></span>
      </div>
    </div>

    <!-- Unified Responsive View Toolbar -->
    <div class="view-toolbar documents-toolbar">
      <div class="documents-toolbar-top">
        <!-- 0ms Instant In-Place Search Box -->
        <div class="search-box documents-search-box">
          ${l("search",15)}
          <input 
            type="search" 
            placeholder="${e("بحث بالاسم أو الكود أو النوع...","Search name, code, or format...")}" 
            value="${n(w.searches?.documents||"")}" 
            data-search="documents" 
            data-action="search-documents" 
          />
        </div>

        <!-- View Switcher (Grid vs Table) -->
        <div class="documents-toolbar-end">
          <div class="doc-view-toggle" style="display:inline-flex;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:3px;gap:2px;">
            <button 
              type="button" 
              class="btn btn-sm ${b==="grid"?"active":""}" 
              data-action="toggle-doc-view" 
              data-view-mode="grid"
              style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${b==="grid"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
              title="${e("عرض الشبكة المعمارية","Visual Blueprint Grid")}"
            >
              ${l("grid",14)}
              <span>${e("شبكة","Grid")}</span>
            </button>
            <button 
              type="button" 
              class="btn btn-sm ${b==="table"?"active":""}" 
              data-action="toggle-doc-view" 
              data-view-mode="table"
              style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${b==="table"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
              title="${e("عرض الجدول التنفيذي","Engineering Data Table")}"
            >
              ${l("list",14)}
              <span>${e("جدول","Table")}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="documents-toolbar-filters">
        <!-- Project Selector -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${l("building",13)} ${e("المشروع:","Project:")}</span>
          <select data-action="doc-project-filter" class="filter-select select-compact documents-select" aria-label="${e("تصفية المستندات حسب المشروع","Filter documents by project")}">
            <option value="all" ${u==="all"?"selected":""}>${e("جميع المشاريع","All Projects")}</option>
            ${d.filter(a=>!a.deletedAt&&!a.deleted_at).map(a=>`<option value="${n(a.id)}" ${u===a.id?"selected":""}>${n(a.code)} - ${n(e(a.nameAr,a.nameEn))}</option>`).join("")}
          </select>
        </div>

        <!-- Discipline Filter -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${l("layers",13)} ${e("التخصص:","Discipline:")}</span>
          <select data-action="doc-discipline-filter" class="filter-select select-compact documents-select" aria-label="${e("تصفية المستندات حسب التخصص","Filter documents by discipline")}">
            <option value="all" ${p==="all"?"selected":""}>${e("كل التخصصات","All Disciplines")}</option>
            <option value="architectural" ${p==="architectural"?"selected":""}>${e("معماري (Architectural)","Architectural")}</option>
            <option value="structural" ${p==="structural"?"selected":""}>${e("إنشائي (Structural)","Structural")}</option>
            <option value="mep" ${p==="mep"?"selected":""}>${e("كهروميكانيكي (MEP)","MEP Systems")}</option>
            <option value="boq" ${p==="boq"?"selected":""}>${e("كميات ومواصفات (BOQ)","BOQ & Specs")}</option>
            <option value="contracts" ${p==="contracts"?"selected":""}>${e("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
          </select>
        </div>

        <!-- Status Filter -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${l("shield",13)} ${e("الحالة:","Status:")}</span>
          <select data-action="doc-status-filter" class="filter-select select-compact documents-select" aria-label="${e("تصفية المستندات حسب الحالة","Filter documents by status")}">
            <option value="all" ${m==="all"?"selected":""}>${e("كل الحالات","All Statuses")}</option>
            <option value="approved" ${m==="approved"?"selected":""}>${e("معتمد للتنفيذ","Approved")}</option>
            <option value="review" ${m==="review"?"selected":""}>${e("قيد المراجعة","Under Review")}</option>
            <option value="draft" ${m==="draft"?"selected":""}>${e("مسودة عمل","Draft")}</option>
            <option value="superseded" ${m==="superseded"?"selected":""}>${e("مستبدل بنسخة أحدث","Superseded")}</option>
          </select>
        </div>

        <!-- Sort Order -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${l("clock",13)} ${e("الترتيب:","Sort:")}</span>
          <select data-action="doc-sort-order" class="filter-select select-compact documents-select" aria-label="${e("ترتيب المستندات","Sort documents")}">
            <option value="newest" ${k==="newest"?"selected":""}>${e("الأحدث رفعاً","Newest First")}</option>
            <option value="oldest" ${k==="oldest"?"selected":""}>${e("الأقدم رفعاً","Oldest First")}</option>
            <option value="name" ${k==="name"?"selected":""}>${e("الاسم (أ - ي)","Name (A-Z)")}</option>
            <option value="size" ${k==="size"?"selected":""}>${e("الحجم (الأكبر)","Size (Largest)")}</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Active Documents Presentation Mode -->
    ${b==="grid"?oe(s,d,A,i,t,E):se(s,d,A,i,t,E)}
  `}function oe(D,d,A,M,u,p){if(!D.length)return Y();const m=new Map(d.map(t=>[t.id,t])),k=new Map(A.map(t=>[t.id,t])),b=new Map(D.map(t=>[t.id,t])),E=u||c("approve_tasks");return`
    <div class="documents-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:16px;margin-top:14px;">
      ${D.map(t=>{const i=m.get(t.projectId),g=k.get(t.taskId),v=N(t.originalName,t.mimeType),x=V(t.originalName)||"V1",S=O(t),s=q(S),z=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",$=u||c("delete_documents")||t.uploaderId===p,j=u||c("upload_documents")||c("edit_tasks")||t.uploaderId===p,B=Z(t);return`
          <div class="doc-blueprint-card" data-doc-id="${n(t.id)}">
            
            <!-- Blueprint Thumbnail Banner -->
            <div class="doc-card-banner" data-action="preview-doc" data-doc-id="${n(t.id)}">
              ${X(t,v,"card")}

              <!-- Top Floating Badges (Discipline & Version) -->
              <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:3;">
                <span style="background:${s.bg};color:${s.color};border:1px solid ${s.border};font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${e(s.labelAr,s.labelEn)}
                </span>
                <span class="version-badge" style="background:rgba(15,23,42,0.88);color:#ffffff;border:1px solid rgba(255,255,255,0.18);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${x}
                </span>
              </div>

              <!-- Hover Eye Overlay Button -->
              <div class="doc-card-hover-overlay">
                <span class="btn btn-sm" style="background:#ffffff;color:#0f172a;font-weight:800;font-size:12px;padding:6px 14px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:inline-flex;align-items:center;gap:6px;">
                  ${l("eye",14)} <span>${e("معاينة سريعة","Quick Preview")}</span>
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="doc-card-body" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;flex:1;">
              
              <!-- Title -->
              <div>
                <h4 
                  data-action="preview-doc" 
                  data-doc-id="${n(t.id)}" 
                  style="margin:0;font-size:13.5px;font-weight:800;color:var(--ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;" 
                  title="${n(t.originalName)}"
                >
                  ${n(t.originalName)}
                </h4>
                <div class="doc-card-meta" style="display:flex;align-items:center;gap:6px;margin-top:3px;font-size:11px;color:var(--muted);">
                  <span>${n(z)} · ${n(Q(t.createdAt,!0))}</span>
                </div>
                ${W(t,b)}
              </div>

              <!-- Project & Task Attribution Tags -->
              <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px;">
                <div style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);min-width:0;">
                  ${l("building",12)}
                  ${i?`
                    <span 
                      data-action="open-project" 
                      data-project-id="${n(i.id)}" 
                      style="font-weight:700;color:var(--teal);cursor:pointer;text-decoration:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;"
                      title="${n(i.code)} - ${n(e(i.nameAr,i.nameEn))}"
                    >
                      ${n(i.code)} - ${n(e(i.nameAr,i.nameEn))}
                    </span>
                  `:'<span style="color:var(--muted);">—</span>'}
                </div>

                <div style="display:flex;align-items:center;gap:6px;color:var(--muted);min-width:0;">
                  ${l("checklist",12)}
                  ${g?`
                    <span 
                      data-action="open-task" 
                      data-task-id="${n(g.id)}" 
                      style="cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-soft);min-width:0;"
                    >
                      ${n(e(g.titleAr,g.titleEn))}
                    </span>
                  `:`<span>${e("مخطط عام للمشروع","General Project Drawing")}</span>`}
                </div>
              </div>

              <!-- Approval Status Selector / Badge -->
              <div style="margin-top:auto;padding-top:6px;">
                ${J(t,M,E,!1)}
              </div>

            </div>

            <!-- Card Bottom Actions Bar -->
            <div class="doc-card-actions" style="padding:8px 14px;border-top:1px solid var(--line);background:var(--surface-soft);display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="preview-doc" 
                  data-doc-id="${n(t.id)}" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--teal);"
                  title="${e("معاينة المخطط في المشغل المدمج","Preview Drawing")}"
                >
                  ${l("eye",13)}
                  <span>${e("معاينة","Preview")}</span>
                </button>

                <a 
                  href="${n(B)}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn btn-sm btn-ghost" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--ink-soft);text-decoration:none;"
                  title="${e("فتح في Google Drive","Open in Google Drive")}"
                >
                  ${l("external",12)}
                  <span>Drive</span>
                </a>
              </div>

              <div style="display:inline-flex;align-items:center;gap:4px;">
                ${j?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="rename-doc" 
                    data-doc-id="${n(t.id)}" 
                    style="padding:5px;color:var(--ink-soft);" 
                    title="${e("إعادة تسمية الملف","Rename")}"
                  >
                    ${l("edit",14)}
                  </button>
                `:""}

                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="download-doc" 
                  data-doc-id="${n(t.id)}" 
                  style="padding:5px;color:var(--blue);" 
                  title="${e("تحميل المخطط مباشرة","Download")}"
                >
                  ${l("download",14)}
                </button>

                ${$?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="delete-doc" 
                    data-doc-id="${n(t.id)}" 
                    style="padding:5px;color:var(--red);" 
                    title="${e("نقل لسلة المهملات","Move to trash")}"
                  >
                    ${l("trash",14)}
                  </button>
                `:""}
              </div>
            </div>

          </div>
        `}).join("")}
    </div>
  `}function se(D,d,A,M,u,p){if(!D.length)return Y();const m=new Map(d.map(t=>[t.id,t])),k=new Map(A.map(t=>[t.id,t])),b=new Map(D.map(t=>[t.id,t])),E=u||c("approve_tasks");return`
    <div class="panel" style="margin-top:14px;">
      <div class="table-wrap">
        <table class="data-table documents-table">
          <thead>
            <tr>
              <th>${e("المخطط / المخرج الهندسي","Drawing / Deliverable")}</th>
              <th>${G("projects")}</th>
              <th>${G("tasks")}</th>
              <th>${e("الإصدار","Revision")}</th>
              <th>${e("التخصص","Discipline")}</th>
              <th>${e("الحالة الهندسية","Status")}</th>
              <th>${e("الحجم","Size")}</th>
              <th>${e("تاريخ الرفع","Upload Date")}</th>
              <th style="text-align:end;">${e("الإجراءات","Actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${D.map(t=>{const i=m.get(t.projectId),g=k.get(t.taskId),v=N(t.originalName,t.mimeType),x=V(t.originalName)||"V1",S=O(t),s=q(S),z=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",$=u||c("delete_documents")||t.uploaderId===p,j=u||c("upload_documents")||c("edit_tasks")||t.uploaderId===p,B=Z(t);return`
                <tr data-doc-id="${n(t.id)}" class="doc-row">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${n(t.id)}">
                      ${X(t,v,"mini")}
                      <div style="min-width:0;">
                        <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${n(t.originalName)}">
                          ${n(t.originalName)}
                        </strong>
                        <span style="font-size:11px;color:var(--muted);">${v.label}</span>
                        ${W(t,b)}
                      </div>
                    </div>
                  </td>
                  <td>
                    ${i?`<span class="badge badge-neutral" style="font-size:11px;cursor:pointer;" data-action="open-project" data-project-id="${n(i.id)}">${n(i.code)}</span>`:"—"}
                  </td>
                  <td>
                    ${g?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${n(g.id)}">${n(e(g.titleAr,g.titleEn))}</span>`:`<span style="color:var(--muted);font-size:11px;">${e("مخطط عام","General Drawing")}</span>`}
                  </td>
                  <td>
                    <span class="version-badge" style="display:inline-block;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);">
                      ${x}
                    </span>
                  </td>
                  <td>
                    <span style="background:${s.bg};color:${s.color};border:1px solid ${s.border};font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;">
                      ${e(s.labelAr,s.labelEn)}
                    </span>
                  </td>
                  <td>
                    <div class="doc-status-cell">
                      ${J(t,M,E,!0)}
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${z}</td>
                  <td style="font-size:12px;color:var(--ink-soft);">${Q(t.createdAt,!0)}</td>
                  <td style="text-align:end;">
                    <div style="display:inline-flex;align-items:center;gap:4px;">
                      <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${n(t.id)}" style="padding:5px;" title="${e("معاينة","Preview")}">
                        ${l("eye",14)}
                      </button>
                      <a href="${n(B)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="padding:5px;color:var(--teal);text-decoration:none;" title="${e("فتح في Google Drive","Open in Google Drive")}">
                        ${l("external",13)}
                      </a>
                      ${j?`
                        <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${n(t.id)}" style="padding:5px;color:var(--ink-soft);" title="${e("إعادة تسمية الملف","Rename")}">
                          ${l("edit",14)}
                        </button>
                      `:""}
                      <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${n(t.id)}" style="padding:5px;color:var(--blue);" title="${e("تحميل المخطط","Download")}">
                        ${l("download",14)}
                      </button>
                      ${$?`
                        <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${n(t.id)}" style="padding:5px;color:var(--red);" title="${e("نقل لسلة المهملات","Move to trash")}">
                          ${l("trash",14)}
                        </button>
                      `:""}
                    </div>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}function Y(){return`
    <div class="empty" style="padding:60px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:14px;margin-top:16px;text-align:center;">
      <div style="color:var(--teal);margin-bottom:12px;">${l("document",40)}</div>
      <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink);">${e("لا توجد مخططات أو ملفات مطابقة","No blueprints or documents found")}</h3>
      <p style="margin:0 0 16px;font-size:13px;color:var(--muted);max-width:440px;margin-inline:auto;">
        ${e("لم يتم العثور على أي ملفات تطابق معايير البحث والفلترة المحددة. يمكنك تعديل خيارات التصفية أو رفع مخرج هندسي جديد.","No deliverables match the specified filters. Try adjusting your search or upload a new engineering drawing.")}
      </p>
      ${c("upload_documents")||H()?`
        <button class="btn btn-primary btn-sm" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
          ${l("upload",14)}
          <span>${e("رفع مخطط جديد الآن","Upload New Drawing")}</span>
        </button>
      `:""}
    </div>
  `}function ue(D=null){const d=(w.data?.projects||[]).filter(i=>!i.deletedAt&&!i.deleted_at),A=D||d[0]?.id||"",M=w.data?.tasks?.filter(i=>i.projectId===A&&!i.deletedAt&&!i.deleted_at)||[],u=H()||c("approve_tasks"),p=u||c("review_tasks"),m=ae(),k=m?10485760:10737418240,b=m?"10MB":"10GB",E=`
    <form id="upload-drawing-form" style="padding:16px 20px 20px;display:grid;gap:16px;">
      ${d.length?"":`
        <div style="padding:10px 14px;border-radius:10px;background:rgba(217,119,6,0.1);border:1px solid rgba(217,119,6,0.3);color:var(--amber, #d97706);font-size:12px;font-weight:700;">
          ${e("لا توجد مشاريع نشطة متاحة للرفع. أنشئ مشروعاً أولاً ثم ارفع المخططات.","No active projects available for upload. Create a project first.")}
        </div>
      `}
      <div class="form-grid" style="gap:14px;">
        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("المشروع المستهدف *","Target Project *")}</label>
          <select id="drawing-upload-project" required ${d.length?"":"disabled"}>
            ${d.length?d.map(i=>`<option value="${n(i.id)}" ${i.id===A?"selected":""}>${n(i.code)} - ${n(e(i.nameAr,i.nameEn))}</option>`).join(""):`<option value="">${e("لا توجد مشاريع نشطة","No active projects")}</option>`}
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("المهمة الهندسية (اختياري)","Engineering Task (Optional)")}</label>
          <select id="drawing-upload-task" ${d.length?"":"disabled"}>
            <option value="">${e("مخطط عام لكامل المشروع","General Project Drawing")}</option>
            ${M.map(i=>`<option value="${n(i.id)}">${n(e(i.titleAr,i.titleEn))}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="form-grid" style="gap:14px;">
        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("التخصص الهندسي","Engineering Discipline")}</label>
          <select id="drawing-upload-discipline">
            <option value="architectural">${e("معماري (Architectural)","Architectural")}</option>
            <option value="structural">${e("إنشائي (Structural)","Structural")}</option>
            <option value="mep">${e("كهروميكانيكي (MEP)","MEP")}</option>
            <option value="boq">${e("كميات ومواصفات (BOQ & Specs)","BOQ & Specs")}</option>
            <option value="contracts">${e("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
            <option value="general">${e("مستندات عامة","General")}</option>
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("الحالة الهندسية المبدئية","Initial Approval Status")}</label>
          <select id="drawing-upload-status">
            <option value="draft" ${p?"":"selected"}>${e("مسودة عمل (Draft)","Draft")}</option>
            <option value="review" ${p?"selected":""}>${e("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
            ${u?`<option value="approved">${e("معتمد للتنفيذ (Approved for Construction)","Approved for Construction")}</option>`:""}
          </select>
        </div>
      </div>

      <!-- File Upload Dropzone -->
      <div class="field">
        <label style="font-size:12px;font-weight:700;">${e("الملفات والمخططات *","Drawings & Files *")}</label>
        <div id="drawing-dropzone" style="border:2px dashed var(--line);border-radius:12px;padding:24px 16px;text-align:center;background:var(--surface);cursor:pointer;transition:border-color 0.2s;">
          <div style="color:var(--teal);margin-bottom:8px;">${l("upload",28)}</div>
          <p style="margin:0 0 4px;font-size:13px;font-weight:700;color:var(--ink);">${e("اسحب وأفلت المخططات هنا أو انقر للاختيار","Drag & drop drawings here or click to browse")}</p>
          <p style="margin:0;font-size:11px;color:var(--muted);">${e(`يدعم ملفات هندسية: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (الحد الأقصى ${b} لكل ملف)`,`Supports engineering files: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (Up to ${b} per file)`)}</p>
          <input type="file" multiple id="drawing-file-input" style="display:none;" />
        </div>
        <div id="drawing-upload-validation-error" style="display:none;margin-top:8px;padding:8px 12px;border-radius:8px;background:rgba(220,38,38,0.08);border:1px solid rgba(220,38,38,0.28);color:var(--red, #dc2626);font-size:12px;font-weight:600;line-height:1.5;"></div>
        <div id="drawing-selected-files-list" style="margin-top:10px;display:grid;gap:6px;max-width:100%;"></div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary btn-sm" id="start-drawing-upload-btn" style="font-weight:700;" disabled>
          ${l("upload",14)} <span>${e("بدء الرفع المباشر","Start Resumable Upload")}</span>
        </button>
      </div>
    </form>
  `,t=document.getElementById("modal-root");if(t){t.innerHTML=ie(e("رفع مخطط أو مخرج هندسي جديد","Upload Architectural Deliverable / Drawing"),e("رفع ملفات CAD و BIM و PDF مع توثيق الإصدارات والتخصص الهندسي.","Upload CAD, BIM, and PDF files with revision numbering and discipline tagging."),E,"upload-drawing","modal-lg");const i=document.getElementById("drawing-upload-project"),g=document.getElementById("drawing-upload-task");i&&g&&i.addEventListener("change",()=>{const o=i.value,f=w.data?.tasks?.filter(r=>r.projectId===o&&!r.deletedAt&&!r.deleted_at)||[];g.innerHTML=`<option value="">${e("مخطط عام لكامل المشروع","General Project Drawing")}</option>`+f.map(r=>`<option value="${n(r.id)}">${n(e(r.titleAr,r.titleEn))}</option>`).join("")});const v=document.getElementById("drawing-dropzone"),x=document.getElementById("drawing-file-input"),S=document.getElementById("drawing-selected-files-list"),s=document.getElementById("drawing-upload-validation-error"),z=document.getElementById("start-drawing-upload-btn");let $=[];const j=new Map,B=new Set(["jpg","jpeg","png","webp","gif"]),a=o=>`${o.name}|${o.size}|${o.lastModified}`,y=o=>{const f=a(o),r=j.get(f);if(r){try{URL.revokeObjectURL(r)}catch{}j.delete(f)}},P=()=>{for(const o of j.values())try{URL.revokeObjectURL(o)}catch{}j.clear()};let I=null;typeof MutationObserver<"u"&&(I=new MutationObserver(()=>{document.getElementById("upload-drawing-form")||(P(),I.disconnect())}),I.observe(t,{childList:!0})),t.querySelector('[data-action="close-modal"]')?.addEventListener("click",P);const C=()=>{if(!$.length){S.innerHTML="",z.disabled=!0;return}z.disabled=!d.length||!i?.value,S.innerHTML=$.map((o,f)=>{const r=N(o.name,o.type),F=(o.name||"").split(".").pop()?.toLowerCase()||"",h=o.size>1048576?(o.size/1048576).toFixed(1)+" MB":Math.round(o.size/1024)+" KB";let L=`<span class="file-format-badge" style="background:${r.bg};color:${r.color};border:1px solid ${r.border};font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;flex-shrink:0;">${n(r.ext)}</span>`;if(B.has(F)&&typeof URL<"u"&&typeof URL.createObjectURL=="function"){const K=a(o);let U=j.get(K);U||(U=URL.createObjectURL(o),j.set(K,U)),L=`<img src="${n(U)}" alt="" style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--line);flex-shrink:0;" />`}return`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:12px;max-width:100%;min-width:0;box-sizing:border-box;">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              ${L}
              <span style="font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;">${n(o.name)}</span>
              <span style="color:var(--muted);font-size:11px;flex-shrink:0;">(${h})</span>
            </div>
            <button type="button" data-file-remove="${f}" style="background:transparent;border:0;color:var(--red);cursor:pointer;font-size:16px;flex-shrink:0;" title="${e("إزالة الملف","Remove file")}">&times;</button>
          </div>
        `}).join(""),S.querySelectorAll("[data-file-remove]").forEach(o=>{o.addEventListener("click",()=>{const f=parseInt(o.dataset.fileRemove,10),[r]=$.splice(f,1);r&&y(r),x&&(x.value=""),s&&!$.length&&(s.style.display="none",s.innerHTML=""),C()})})},_=o=>{const f=new Set($.map(a)),r=[];let F=0;for(const h of Array.from(o||[])){if(!h)continue;if(h.size<=0){r.push(`${n(h.name)}: ${e("الملف فارغ (0 بايت).","File is empty (0 bytes).")}`);continue}if(h.size>k){r.push(`${n(h.name)}: ${e(`يتجاوز الحد الأقصى (${b}).`,`Exceeds ${b} limit.`)}`);continue}if(ne(h,h.type)){r.push(`${n(h.name)}: ${e("نوع الملف محظور لأسباب أمنية.","File type blocked for security.")}`);continue}const L=a(h);f.has(L)||(f.add(L),$.push(h),F++)}s&&(r.length?(s.innerHTML=r.join("<br>"),s.style.display="block",ee(e(`تم استبعاد ${r.length} ملف غير صالح.`,`Rejected ${r.length} invalid file(s).`),!0)):F>0&&(s.style.display="none",s.innerHTML="")),C()};v&&x&&(v.addEventListener("click",()=>x.click()),x.addEventListener("change",()=>{x.files?.length&&(_(x.files),x.value="")}),v.addEventListener("dragover",o=>{o.preventDefault(),v.style.borderColor="var(--teal)"}),v.addEventListener("dragleave",()=>{v.style.borderColor="var(--line)"}),v.addEventListener("drop",o=>{o.preventDefault(),v.style.borderColor="var(--line)",o.dataTransfer?.files?.length&&_(o.dataTransfer.files)}));const R=document.getElementById("upload-drawing-form");R&&R.addEventListener("submit",async o=>{if(o.preventDefault(),!$.length)return;const f=i.value;if(!f)return;const r=g.value||null,F=document.getElementById("drawing-upload-discipline")?.value||"architectural",h=document.getElementById("drawing-upload-status")?.value||"draft",L=[...$];P(),I?.disconnect(),te(),typeof window.uploadDirectFiles=="function"&&window.uploadDirectFiles({files:L,projectId:f,taskId:r,discipline:F,status:h})})}}export{de as buildApiDocumentUrl,pe as getRealAssetUrl,ue as openUploadDrawingModal,J as renderDocStatusControl,X as renderDocThumbnail,ce as renderDocuments,W as renderSupersededNotice};
