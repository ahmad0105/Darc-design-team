import{t as F}from"./rolldown-runtime-BvFgDX7w.js";import{At as ee,E as te,Et as c,Gt as ae,H as se,Ht as m,It as I,Jt as M,Kt as O,M as ie,Nt as B,Ot as C,Pt as q,T as ne,U as re,Vt as L,W as le,Xt as u,Y as oe,ft as a,j as de,nt as $,ot as e,st as P,tt as z,u as H}from"./core-events-BlGuJUu2.js";var xe=F({buildProjectMemberChipsHtml:()=>N,checkProjectCodeStatus:()=>pe,getDaysLeftBadge:()=>_,getNextAvailableProjectCode:()=>U,getProjectTeam:()=>ce,getProjectTeamData:()=>S,projectCard:()=>V,renderAuditForProject:()=>R,renderProjectCardTeamAvatars:()=>G,renderProjectDetail:()=>me,renderProjectOverviewTab:()=>Y,renderProjectTeamAvatars:()=>K,renderProjectTimelineBar:()=>J,renderProjects:()=>Z});function R(t){const o=(u.data?.auditLogs||[]).filter(s=>s.details?.projectId===t||s.entityType==="project"&&s.entityId===t);return o.length?`<div class="audit-list">${o.map(s=>`<div class="audit-row"><span class="audit-dot"></span><div class="audit-copy"><strong>${a(s.user?e(s.user.name,s.user.nameEn||s.user.name):"DARC")} · ${a(s.action)}</strong><span>${a(s.entityType)} · ${P(s.createdAt,!0)}</span></div></div>`).join("")}</div>`:`<div class="empty">${c("check",18)}<span>${e("لا توجد تغييرات مسجلة بعد.","No changes recorded yet.")}</span></div>`}function _(t){if(!t)return"";const o=q(t);if(!o||isNaN(o.getTime()))return"";const s=Math.ceil((o-new Date)/864e5);if(isNaN(s))return"";let i="var(--mint-strong)",l="var(--mint)",r="";return s<0?(i="var(--red)",l="var(--red-soft)",r=e(`متأخر ${Math.abs(s)} يوم`,`${Math.abs(s)}d overdue`)):s===0?(i="var(--red)",l="var(--red-soft)",r=e("يستحق اليوم","Due today")):s<=2?(i="var(--red)",l="var(--red-soft)",r=e(`باقي ${s} يوم`,`${s}d left`)):s<=7?(i="var(--amber)",l="var(--amber-soft)",r=e(`باقي ${s} أيام`,`${s}d left`)):(i="var(--mint-strong)",l="var(--mint)",r=e(`باقي ${s} يوم`,`${s}d left`)),`<span class="days-left-badge" style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700;color:${i};background:${l};border:1px solid currentColor;">${c("clock",11)} ${r}</span>`}function U(t=null){const o=t?String(t).replace(/\D/g,""):"",s=o.length>=2?o.slice(-2):String(new Date().getFullYear()).slice(-2),i=u.data?.projects||[],l=Array.isArray(u.trash)?u.trash.filter(d=>d.type==="project"||d.code):[],r=[...i,...l];let g=0,v=3;for(const d of r){if(!d.code)continue;const p=String(d.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);if(p&&p[1]===s){const x=p[2];x.length>v&&(v=x.length);const f=parseInt(x,10);!isNaN(f)&&f>g&&(g=f)}}return`DARC-${s}-${String(g+1).padStart(v,"0")}`}function pe(t,o=null){if(!t||!String(t).trim())return{valid:!1,message:e("كود المشروع مطلوب.","Project code is required."),status:"error"};const s=String(t).trim().toUpperCase(),i=(u.data?.projects||[]).filter(r=>!r.deletedAt&&!r.deleted_at).find(r=>r.code&&r.code.toUpperCase()===s&&r.id!==o);if(i)return{valid:!1,status:"error",message:e(`الكود مستخدم بالفعل لمشروع: "${e(i.nameAr,i.nameEn)}"`,`Code is already used by: "${e(i.nameAr,i.nameEn)}"`)};const l=(Array.isArray(u.trash)?u.trash.filter(r=>(r.type==="project"||r.code)&&r.id!==o):[]).find(r=>r.code&&r.code.toUpperCase()===s);return l?{valid:!1,status:"warning",message:e(`محجوز لمشروع في سلة المحذوفات (فترة الـ 30 يوماً): "${e(l.nameAr,l.nameEn)}"`,`Reserved for a project in trash (30-day window): "${e(l.nameAr,l.nameEn)}"`)}:{valid:!0,status:"success",message:e("كود مميز ومتاح للاستخدام","Unique and available")}}function S(t){if(!t)return{internalMembers:[],externalMembers:[]};const o=u.data?.users||[],s=(u.data?.tasks||[]).filter(r=>r.projectId===t.id&&!r.deletedAt&&!r.deleted_at),i=new Set,l=new Set;return t.managerId&&i.add(t.managerId),Array.isArray(t.memberIds)&&t.memberIds.forEach(r=>r&&i.add(r)),Array.isArray(t.members)&&t.members.forEach(r=>{const g=typeof r=="string"?r:r.userId||r.id||r.user_id;g&&i.add(g)}),s.forEach(r=>{r.assigneeId&&i.add(r.assigneeId),(r.customFields?.additionalAssignees||r.customFields?.additional_assignees||[]).forEach(g=>i.add(g)),(r.customFields?.externalAssignees||r.customFields?.external_assignees||[]).forEach(g=>{g&&typeof g=="string"&&g.trim()&&l.add(g.trim())})}),{internalMembers:Array.from(i).map(r=>o.find(g=>g.id===r)).filter(Boolean),externalMembers:Array.from(l)}}function ce(t){return S(t).internalMembers}function K(t,o=4,s=!0,i=[]){if((!t||!t.length)&&(!i||!i.length))return`<span style="font-size:11px;color:var(--muted);">${e("لا يوجد فريق محدد","No team assigned")}</span>`;const l=(t||[]).slice(0,o),r=(t||[]).length-o,g=(t||[]).map(d=>e(d.name,d.nameEn||d.name)).join("، ");let v='<div class="project-team-stack" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;position:relative;vertical-align:middle;">';return l.forEach(d=>{const p=e(d.name,d.nameEn||d.name),x=s?`data-action="filter-by-member" data-member-id="${a(d.id)}" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);transition:all .15s ease;"`:'style="display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);"';v+=`
      <span class="team-member-chip${s?" team-member-chip-clickable":""}" ${x} title="${a(p)} (${a(I(d))})">
        ${z(d,"mini-avatar")}
        <span style="font-size:11px;font-weight:600;color:var(--ink);">${a(p)}</span>
      </span>
    `}),r>0&&(v+=`<span class="team-count-chip" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:2px 7px;display:inline-flex;align-items:center;font-size:10.5px;font-weight:700;color:var(--ink-soft);box-shadow:var(--shadow-sm);" title="${a(g)}">+${r} ${e("آخرين","more")}</span>`),i&&i.length>0&&(v+=`<span class="mini-badge" style="font-size:10px;padding:2px 6px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);border-radius:999px;display:inline-flex;align-items:center;gap:3px;" title="${a(i.join("، "))}">${c("globe",11)} +${i.length} ${e("خارجي","ext")}</span>`),v+=`<div class="team-hover-tooltip" style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);padding:10px 14px;z-index:90;width:330px;max-width:330px;pointer-events:auto;">
    <strong style="display:block;font-size:12px;color:var(--ink);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${e("فريق العمل الداخلي","Internal Team")} (${(t||[]).length})</strong>
    <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;">

      ${(t||[]).map(d=>`
        <div class="${s?"team-tooltip-member-clickable":""}" ${s?`data-action="filter-by-member" data-member-id="${a(d.id)}" title="${a(e("فلترة مهام "+(d.name||""),"Filter tasks of "+(d.nameEn||d.name||"")))}"`:""} style="display:flex;align-items:center;gap:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;${s?"cursor:pointer;transition:all 0.15s;":""}">
          ${z(d,"micro-avatar")}
          <div style="display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;">
            <span style="font-size:11px;color:var(--ink);font-weight:600;">${a(e(d.name,d.nameEn||d.name))}</span>
            <span style="font-size:9px;color:var(--muted);">${a(I(d))}</span>
          </div>
        </div>
      `).join("")}
    </div>
    
    ${i&&i.length>0?`
      <hr style="border:0;border-top:1px dashed var(--line);margin:8px 0 6px;" />
      <strong style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--teal);margin-bottom:6px;">${c("globe",12)} ${e("الشركاء والمتعاونون الخارجيون","External Partners")} (${i.length})</strong>
      <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;">
        ${i.map(d=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink);background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${c("globe",11)}</span>
            <span style="font-weight:500;">${a(d)}</span>
          </div>
        `).join("")}
      </div>
    `:""}

    ${s?`<div style="margin-top:6px;padding-top:4px;border-top:1px dashed var(--line);font-size:9px;color:var(--teal);display:flex;align-items:center;gap:4px;">${c("bulb",11)} <span>${e("اضغط على أي عضو لفلترة مهامه","Click member to filter tasks")}</span></div>`:""}
  </div>`,v+="</div>",v}function J(t){if(!t.dueDate)return"";const o=q(t.dueDate);if(!o||isNaN(o.getTime()))return"";const s=new Date(t.startDate||t.createdAt||Date.now()-2592e6),i=new Date,l=o.getTime()-s.getTime();let r=0;l>0&&!isNaN(l)&&(r=Math.min(100,Math.max(0,Math.round((i.getTime()-s.getTime())/l*100))));const g=i>o,v=g?"var(--red)":r>=80&&!g?"var(--amber)":"var(--blue)";return`
    <div class="project-timeline-indicator" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:11px;flex-wrap:wrap;gap:6px;">
        <span style="color:var(--ink-soft);display:flex;align-items:center;gap:4px;">
          ${c("clock",12)}
          <strong>${e("المؤشر الزمني للمشروع","Project Schedule Elapsed")}</strong>: 
          <span style="color:${v};font-weight:bold;">${g?e("انتهى موعد التسليم!","Deadline passed!"):e(`مضى ${r}% من الوقت`,`${r}% time elapsed`)}</span>
        </span>
        <span style="color:var(--muted);font-size:10px;display:inline-flex;align-items:center;gap:4px;">${P(t.startDate)} <span style="opacity:0.6;">→</span> ${P(t.dueDate)}</span>
      </div>
      <div class="progress-track" style="height:6px;background:var(--line);border-radius:6px;overflow:hidden;position:relative;">
        <div class="progress-fill" style="width:${r}%;background:${v};height:100%;border-radius:6px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `}function G(t=[],o=[],s=3){const i=t.length+o.length;if(i===0)return'<span style="font-size:11px;color:var(--muted);">—</span>';const l=t.slice(0,s),r=i-l.length;[...t.map(v=>e(v.name,v.nameEn||v.name)),...o].join("، ");let g=`<div class="project-card-team-stack" tabindex="0" role="button" aria-haspopup="true" aria-label="${e("عرض فريق العمل","View Team")}">`;return g+='<div class="project-card-avatar-stack" style="display:inline-flex;align-items:center;">',l.forEach((v,d)=>{g+=`
      <div style="margin-inline-start:${d===0?"0":"-8px"};position:relative;z-index:${10-d};border:2px solid var(--surface);border-radius:50%;overflow:hidden;flex-shrink:0;">
        ${z(v,"mini-avatar")}
      </div>
    `}),r>0&&(g+=`
      <div style="margin-inline-start:-8px;position:relative;z-index:0;width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">
        +${r}
      </div>
    `),o&&o.length>0&&r<=0&&(g+=`<span style="margin-inline-start:4px;font-size:9.5px;color:var(--teal);background:var(--mint);padding:1px 5px;border-radius:999px;font-weight:700;display:inline-flex;align-items:center;">${c("globe",10)}</span>`),g+="</div>",g+=`
    <div class="project-card-team-popup">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid var(--line);">
        <strong style="font-size:11px;color:var(--ink);">${e("فريق العمل","Team Members")}</strong>
        <span class="mini-badge" style="font-size:9.5px;padding:1px 6px;">${i}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${t.map(v=>`
          <div class="project-card-team-popup-row" style="display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:6px;transition:background 0.15s ease;">
            ${z(v,"micro-avatar")}
            <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1;">
              <span style="font-size:11px;font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(e(v.name,v.nameEn||v.name))}</span>
              <span style="font-size:9px;color:var(--muted);">${a(I(v))}</span>
            </div>
          </div>
        `).join("")}
      </div>
      ${o&&o.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);">
          <span style="font-size:9.5px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;margin-bottom:4px;">${c("globe",11)} ${e("الشركاء الخارجيون","External Partners")} (${o.length})</span>
          <div style="display:flex;flex-direction:column;gap:3px;">
            ${o.map(v=>`
              <div style="font-size:10.5px;color:var(--ink-soft);padding:2px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                • ${a(v)}
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </div>
  `,g+="</div>",g}function V(t){const{internalMembers:o,externalMembers:s}=S(t),i=t.manager||(u.data?.users||[]).find(v=>v.id===t.managerId),l=_(t.dueDate),r=e(t.descriptionAr||t.clientAr,t.descriptionEn||t.clientEn),g=Math.max(0,Math.min(100,Number(t?.progress)||0));return`<article class="project-card">
    <div class="project-card-top">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-action="open-project" data-project-id="${a(t.id)}">
        <span class="project-card-symbol">${c("building",19)}</span>
        <div style="min-width:0;flex:1;">
          <span class="eyebrow" style="font-size:10px;margin-bottom:2px;display:block;">${a(t.code)}</span>
          <h3 class="project-card-title" title="${a(e(t.nameAr,t.nameEn))}">${a(e(t.nameAr,t.nameEn))}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;align-self:flex-start;">
        ${t._isOfflinePending?`<span class="badge badge-amber" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;" title="${e("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${c("hourglass",10)} ${e("معلقة","Pending")}</span>`:""}
        <span class="status-badge ${a(t.health)}">${a(L(t.health))}</span>
      </div>
    </div>
    
    <p class="project-card-desc" title="${a(r||"")}">
      ${r?a(r):`<span style="color:var(--muted);font-style:italic;">${e("لا يوجد وصف مسجل لهذا المشروع","No description registered")}</span>`}
    </p>
    
    <div class="project-card-meta-row">
      <div class="project-card-manager" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        ${z(i,"mini-avatar")}
        <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;">
          <span style="font-size:9px;color:var(--muted);">${m("manager")}</span>
          <strong style="font-size:11px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(i?e(i.name,i.nameEn||i.name):"—")}</strong>
        </div>
      </div>
      <div class="project-card-team" style="display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;flex-shrink:0;">
        <span style="font-size:9px;color:var(--muted);margin-bottom:3px;">${m("team")} (${o.length+s.length})</span>
        ${G(o,s,3)}
      </div>
    </div>

    <div class="project-card-bottom">
      <div class="project-card-date">
        <span style="display:block;margin-bottom:3px;">${m("deadline")}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong>${t.dueDate?P(t.dueDate,!0):"—"}</strong>
          ${l}
        </div>
      </div>
      <div class="project-card-progress">
        <span>${g}%</span>
        <div class="progress-track"><div class="progress-fill ${t.health==="off_track"?"red":t.health==="at_risk"?"amber":""}" style="width:${g}%"></div></div>
      </div>
    </div>

    <button class="btn btn-soft btn-sm" style="width:100%;" data-action="open-project" data-project-id="${a(t.id)}">
      ${m("viewDetails")} ${c(u.lang==="ar"?"arrowLeft":"arrow",13)}
    </button>
  </article>`}function Y(t,o,s,i=[]){const l=t.manager||(u.data?.users||[]).find(d=>d.id===t.managerId),r=o.filter(d=>d.status==="done").length,g=o.filter(d=>d.status==="in_progress").length,v=o.filter(ee).length;return`
    <div class="project-overview-panel" style="display:flex;flex-direction:column;gap:20px;">
      <!-- Stats Row -->
      <div class="metrics-grid">
        <div class="metric-card teal" style="padding:14px 18px;">
          <span class="metric-label">${e("إجمالي المهام","Total Tasks")}</span>
          <div class="metric-value">${o.length}</div>
          <span class="metric-note up">${r} ${m("done")}</span>
        </div>
        <div class="metric-card blue" style="padding:14px 18px;">
          <span class="metric-label">${e("قيد التنفيذ","In Progress")}</span>
          <div class="metric-value">${g}</div>
          <span class="metric-note">${e("عمل جارٍ","Active work")}</span>
        </div>
        <div class="metric-card ${v?"red":"teal"}" style="padding:14px 18px;">
          <span class="metric-label">${m("overdue")}</span>
          <div class="metric-value">${v}</div>
          <span class="metric-note ${v?"alert":"up"}">${v?e("تحتاج تدخلاً عاجلاً","Needs urgent action"):e("لا يوجد تأخير","On track")}</span>
        </div>
        <div class="metric-card amber" style="padding:14px 18px;">
          <span class="metric-label">${e("فريق العمل","Team Size")}</span>
          <div class="metric-value">${s.length+(i?.length||0)}</div>
          <span class="metric-note">${e("أعضاء مساهمون","Active contributors")}</span>
        </div>
      </div>

      <!-- Schedule Timeline Bar -->
      ${J(t)}

      <!-- Details Grid -->
      <div class="project-details-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;">
        <!-- Left: Project Scope & Client -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${c("document",16)}
            ${e("نطاق وتفاصيل المشروع","Project Scope & Details")}
          </h3>
          <p style="color:var(--ink-soft);font-size:13px;line-height:1.7;margin-bottom:18px;">
            ${a(t.descriptionAr||t.descriptionEn||e("لا يوجد وصف مسجل لهذا المشروع حالياً.","No description available for this project."))}
          </p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--surface-soft);padding:14px;border-radius:10px;border:1px solid var(--line);">
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${m("client")}</span>
              <strong style="font-size:13px;color:var(--ink);">${a(e(t.clientAr,t.clientEn)||"—")}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${m("lifecycle")}</span>
              <strong style="font-size:13px;color:var(--ink);">${a(L(t.lifecycle))}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${m("startDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${P(t.startDate,!0)}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${m("dueDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${P(t.dueDate,!0)}</strong>
            </div>
          </div>
        </div>

        <!-- Right: Team & Leadership -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${c("users",16)}
            ${e("القيادة وفريق العمل","Leadership & Team")}
          </h3>

          <!-- Manager card -->
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:10px;margin-bottom:16px;background:var(--surface);">
            ${z(l)}
            <div style="flex:1;">
              <span style="font-size:10px;color:var(--teal);font-weight:700;text-transform:uppercase;">${m("manager")}</span>
              <strong style="font-size:13px;color:var(--ink);display:block;">${a(l?e(l.name,l.nameEn||l.name):"—")}</strong>
              <span style="font-size:11px;color:var(--muted);">${a(l?.email||"")}</span>
            </div>
          </div>

          <!-- Members list -->
          <span style="font-size:11px;color:var(--muted);margin-bottom:8px;display:block;">${e("أعضاء الفريق الداخلي:","Internal Team Members:")}</span>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;">
            ${s.map(d=>{const p=o.filter(x=>x.assigneeId===d.id).length;return`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${z(d,"mini-avatar")}
                    <div>
                      <strong style="display:block;font-size:12px;color:var(--ink);">${a(e(d.name,d.nameEn||d.name))}</strong>
                      <span style="font-size:10px;color:var(--muted);">${a(I(d))}</span>
                    </div>
                  </div>
                  <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${p} ${m("tasks")}</span>
                </div>
              `}).join("")}
          </div>

          ${i&&i.length>0?`
            <hr style="border:0;border-top:1px dashed var(--line);margin:14px 0 10px;" />
            <span style="font-size:11px;color:var(--teal);font-weight:bold;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
              ${c("globe",13)} ${e("الشركاء والمتعاونون الخارجيون:","External Partners & Collaborators:")}
            </span>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;">
              ${i.map(d=>{const p=o.filter(x=>(x.customFields?.externalAssignees||x.customFields?.external_assignees||[]).includes(d)).length;return`
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="color:var(--teal);display:inline-flex;align-items:center;">${c("globe",14)}</span>
                      <div>
                        <strong style="display:block;font-size:12px;color:var(--ink);">${a(d)}</strong>
                        <span style="font-size:10px;color:var(--muted);">${e("شريك / جهة خارجية","External Partner")}</span>
                      </div>
                    </div>
                    <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${p} ${m("tasks")}</span>
                  </div>
                `}).join("")}
            </div>
          `:""}
        </div>
      </div>
    </div>
  `}function Z(){const t=B(u.searches?.projects||"");let o=(u.data?.projects||[]).filter(i=>!i.deletedAt&&!i.deleted_at).filter(i=>!t||B(`${i.nameAr||""} ${i.nameEn||""} ${i.code||""} ${i.clientAr||""} ${i.clientEn||""}`).includes(t));const s=u.projectSort||"default";return s==="alpha-asc"?o.sort((i,l)=>(e(i.nameAr,i.nameEn)||"").localeCompare(e(l.nameAr,l.nameEn)||"",u.lang==="ar"?"ar":"en")):s==="alpha-desc"?o.sort((i,l)=>(e(l.nameAr,l.nameEn)||"").localeCompare(e(i.nameAr,i.nameEn)||"",u.lang==="ar"?"ar":"en")):s==="progress-asc"?o.sort((i,l)=>(Number(i.progress)||0)-(Number(l.progress)||0)):s==="progress-desc"&&o.sort((i,l)=>(Number(l.progress)||0)-(Number(i.progress)||0)),`<div class="page-head"><div><p class="eyebrow">${e("المحفظة","PORTFOLIO")}</p><h1>${m("projects")}</h1><p>${e("كل مشروع في صورة واحدة: الحالة، الإنجاز، الفريق، والموعد التالي.","One view for every project: health, progress, team, and next deadline.")}</p></div><div class="page-actions">${$("create_projects")?`<button class="btn btn-primary" data-action="new-project">${c("plus",15)} ${m("addProject")}</button>`:""}</div></div><div class="view-toolbar"><div class="view-toolbar-start"><div class="search-box">${c("search",15)}<input data-search="projects" value="${a(u.searches?.projects||"")}" placeholder="${m("search")}" /></div><div class="sort-box"><span>${e("الترتيب:","Sort:")}</span><select id="sort-projects" class="select-compact" data-action="sort-projects" aria-label="${e("ترتيب المشاريع","Sort projects")}"><option value="default" ${s==="default"?"selected":""}>${e("الافتراضي","Default")}</option><option value="alpha-asc" ${s==="alpha-asc"?"selected":""}>${e("أبجدياً (أ - ي)","Alphabetical (A - Z)")}</option><option value="alpha-desc" ${s==="alpha-desc"?"selected":""}>${e("أبجدياً (ي - أ)","Alphabetical (Z - A)")}</option><option value="progress-asc" ${s==="progress-asc"?"selected":""}>${e("نسبة الإنجاز (تصاعدي 0% ← 100%)","Progress (Low to High)")}</option><option value="progress-desc" ${s==="progress-desc"?"selected":""}>${e("نسبة الإنجاز (تنازلي 100% ← 0%)","Progress (High to Low)")}</option></select></div></div><div class="view-toolbar-end"><span class="mini-badge" style="padding:8px 10px;color:var(--ink-soft);background:var(--surface-soft)">${o.length} ${e("مشاريع","projects")}</span></div></div>${o.length?`<div class="project-cards">${o.map(V).join("")}</div>`:`<section class="panel"><div class="empty">${c("building",18)}<span>${m("noProjects")}</span></div></section>`}`}function me(){const t=u.data?.projects?.find(f=>f.id===u.activeProjectId&&!f.deletedAt&&!f.deleted_at);if(!t)return u.view="projects",Z();const o=(u.data?.tasks||[]).filter(f=>f.projectId===t.id&&!f.deletedAt&&!f.deleted_at),{internalMembers:s,externalMembers:i}=S(t),l=u.projectTab||"tasks",r=u.projectMemberFilter||null,g=r?o.filter(f=>f.assigneeId===r||(f.customFields?.additionalAssignees||f.customFields?.additional_assignees||[]).includes(r)):o,v=r?u.data?.users?.find(f=>f.id===r):null;let d="";if(l==="overview")d=Y(t,o,s,i);else if(l==="tasks"){const f=u.projectTaskSort||ne();d=`
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${m("projectTasks")} ${r?`<span style="font-size:12px;color:var(--teal);font-weight:normal;">(${e("مهام","Tasks of")}: ${a(e(v?.name,v?.nameEn||v?.name))})</span>`:""}</h2>
            <p class="panel-subtitle">${e("توزيع المهام حسب دورة العمل الحالية مرتبة تلقائياً بحسب تفضيل الترتيب.","Tasks grouped by current workflow state, automatically sorted.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${de(f,"sort-project-tasks")}
            ${r?`<button class="btn btn-ghost btn-sm" data-action="clear-member-filter" style="font-size:11px;">${c("close",12)} ${e("إلغاء الفلترة","Clear filter")}</button>`:""}
            ${$("create_tasks")?`<button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${a(t.id)}" title="${e("اضغط N للإضافة السريعة","Press N to add quickly")}">${c("plus",14)} ${m("addTask")} <kbd class="shortcut-kbd" style="margin-inline-start:4px;">N</kbd></button>`:""}
          </div>
        </div>
        ${!g.length&&r?`
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:10px;">
            <span style="font-size:12px;color:var(--ink-soft);">${e("لا توجد مهام مسندة لهذا العضو حالياً.","No tasks assigned to this member.")}</span>
            <button class="btn btn-soft btn-sm" data-action="clear-member-filter" style="font-size:11px;">${c("close",12)} ${e("إلغاء الفلترة","Clear filter")}</button>
          </div>
        `:""}
        ${te(g,f)}
      </div>
    `}else if(l==="timeline"){const{renderTimelinePanel:f}=window.__timelineExports||{};d=f?f(g,t):`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${e("المخطط الزمني والتقويم","Timeline & Calendar")}</h2></div></div>${ie(g)}</div>`}else if(l==="drawings"){const f=(u.data?.documents||[]).filter(n=>(n.projectId===t.id||n.project_id===t.id)&&!n.deletedAt&&!n.deleted_at),A=o.filter(n=>n.typeAr==="مخطط"||n.typeEn==="Drawing"||n.templateId),h=u.docTaskFilter||"all",y=u.data?.user?.id,b=C(),w=b||$("approve_tasks"),E=w||$("review_tasks")||$("edit_tasks"),k=new Map(o.map(n=>[n.id,n])),T=new Map(f.map(n=>[n.id,n])),D=h==="all"?f:f.filter(n=>(n.taskId||n.task_id)===h);d=`
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 class="panel-title">${e("المخططات والمستندات الهندسية","Drawings & Documents")}</h2>
            <p class="panel-subtitle">${e("جميع المخططات والملفات المرفوعة لهذا المشروع مع إمكانية الفلترة حسب المهمة والمعاينة الفورية.","All blueprints and files uploaded for this project, with task filtering and instant preview.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <!-- Filter by Task dropdown -->
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:12px;color:var(--ink-soft);">${e("المهمة:","Task:")}</span>
              <select data-action="filter-project-docs-task" class="filter-select select-compact" style="max-width:100%;min-width:140px;">
                <option value="all" ${h==="all"?"selected":""}>${e("جميع المهام","All Tasks")}</option>
                ${o.map(n=>`<option value="${a(n.id)}" ${h===n.id?"selected":""}>${a(e(n.titleAr,n.titleEn))}</option>`).join("")}
              </select>
            </div>
            ${$("create_tasks")?`
              <button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${a(t.id)}">
                ${c("plus",12)} ${e("إضافة مخرج / مخطط","Add Deliverable / Drawing")}
              </button>
            `:""}
          </div>
        </div>

        <!-- Section 1: Uploaded Files (Direct previews) -->
        <div style="margin-bottom:24px;">
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${c("document",14)} ${e("الملفات والمخططات المرفوعة","Uploaded Files & Blueprints")} (${D.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${e("اسم المخطط / الملف","Blueprint / File Name")}</th>
                  <th>${m("tasks")}</th>
                  <th>${e("الحالة","Status")}</th>
                  <th>${e("الحجم","Size")}</th>
                  <th>${e("تاريخ الرفع","Upload Date")}</th>
                  <th style="text-align:end;">${e("الإجراءات","Actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${D.length>0?D.map(n=>{const j=k.get(n.taskId||n.task_id),W=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB",X=b||$("delete_documents")||n.uploaderId===y,Q=b||$("upload_documents")||$("edit_tasks")||n.uploaderId===y;return`
                    <tr data-doc-id="${a(n.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${a(n.id)}">
                          ${re(n,null,"mini")}
                          <div style="min-width:0;">
                            <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(n.originalName)}">
                              ${a(n.originalName)}
                            </strong>
                            <span style="font-size:11px;color:var(--muted);">${a(n.mimeType||"application/octet-stream")}</span>
                            ${le(n,T)}
                          </div>
                        </div>
                      </td>
                      <td>
                        ${j?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${a(j.id)}">${a(e(j.titleAr,j.titleEn))}</span>`:"—"}
                      </td>
                      <td>
                        <div class="doc-status-cell">
                          ${se(n,E,w,!0)}
                        </div>
                      </td>
                      <td style="font-size:12px;color:var(--ink-soft);">${W}</td>
                      <td style="font-size:12px;color:var(--ink-soft);">${P(n.createdAt,!0)}</td>
                      <td style="text-align:end;">
                        <div style="display:inline-flex;align-items:center;gap:4px;">
                          <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${a(n.id)}" style="padding:5px;" title="${e("معاينة المخطط","Preview")}">
                            ${c("eye",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="copy-doc-link" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--teal);" title="${e("نسخ رابط Google Drive","Copy Drive Link")}">
                            ${c("link",14)}
                          </button>
                          ${Q?`
                            <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--ink-soft);" title="${e("إعادة تسمية الملف","Rename")}">
                              ${c("edit",14)}
                            </button>
                          `:""}
                          <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--blue);" title="${e("تحميل المخطط","Download")}">
                            ${c("download",14)}
                          </button>
                          ${X?`
                            <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--red);" title="${e("نقل لسلة المهملات","Move to trash")}">
                              ${c("trash",14)}
                            </button>
                          `:""}
                        </div>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                    <td colspan="6">
                      <div class="empty" style="padding:30px 10px;">
                        ${c("document",20)}
                        <span>${e("لا توجد ملفات مرفوعة لهذه المهمة أو المشروع حتى الآن.","No files uploaded for this task/project yet.")}</span>
                      </div>
                    </td>
                  </tr>
                `}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Section 2: Drawing Deliverable Tasks Summary -->
        <div>
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${c("checklist",14)} ${e("مخرجات المخططات المجدولة","Scheduled Drawing Tasks")} (${A.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${m("taskTitle")}</th>
                  <th>${m("taskType")}</th>
                  <th>${m("status")}</th>
                  <th>${m("progress")}</th>
                  <th>${m("assignee")}</th>
                </tr>
              </thead>
              <tbody>
                ${A.map(n=>{const j=Math.max(0,Math.min(100,Number(n.progress)||0));return`
                  <tr data-action="open-task" data-task-id="${a(n.id)}" style="cursor:pointer;" title="${e("انقر لعرض وتعديل المهمة ورفع المخططات","Click to open task and manage files")}">
                    <td><span class="table-title">${a(e(n.titleAr,n.titleEn))}</span><span class="table-sub">${a(n.templateId||"CUSTOM")}</span></td>
                    <td><span class="mini-badge badge-blue" style="font-size:10px;padding:3px 8px;">${a(e(n.typeAr,n.typeEn)||e("مخطط","Drawing"))}</span></td>
                    <td><span class="status-badge ${a(n.status)}">${a(L(n.status))}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;min-width:40px;">
                          <div style="height:100%;background:${n.status==="done"?"var(--green)":"var(--blue)"};width:${j}%;"></div>
                        </div>
                        <span style="font-size:11px;font-weight:600;">${j}%</span>
                      </div>
                    </td>
                    <td>${n.assignee?a(e(n.assignee.name,n.assignee.nameEn||n.assignee.name)):"—"}</td>
                  </tr>
                `}).join("")||`<tr><td colspan="5"><div class="empty">${m("noTasks")}</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}else l==="activity"&&(d=`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${m("activity")}</h2><p class="panel-subtitle">${e("كل تغيير مهم يبقى قابلًا للمراجعة.","Every important change remains reviewable.")}</p></div></div>${R(t.id)}</div>`);const p=t.manager||(u.data?.users||[]).find(f=>f.id===t.managerId),x=_(t.dueDate);return`
    <div class="project-hero">
      <div class="project-hero-copy">
        <button class="back-button" data-action="back-to-projects">${c(u.lang==="ar"?"arrow":"arrowLeft",15)}</button>
        <div>
          <p class="eyebrow">${a(t.code)} · ${t.demo?m("sampleData"):m("active")}</p>
          <h1>${a(e(t.nameAr,t.nameEn))}</h1>
          <p>${a(e(t.descriptionAr||t.clientAr,t.descriptionEn||t.clientEn))}</p>
          
          <div class="project-hero-meta">
            <span class="meta-chip">
              ${c("user",12)} 
              <strong>${m("manager")}:</strong> ${a(p?e(p.name,p.nameEn||p.name):"—")}
            </span>
            ${t.dueDate?`
              <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;">
                ${c("calendar",12)} ${P(t.dueDate,!0)}
                ${x}
              </span>
            `:""}
            <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;position:relative;">
              ${c("users",12)}
              <span style="font-size:11px;">${m("team")}:</span>
              ${K(s,4,!0,i)}
            </span>
            <span class="status-badge ${a(t.health)}">${a(L(t.health))}</span>
          </div>
        </div>
      </div>
      <div class="project-hero-score">
        <strong>${Math.max(0,Math.min(100,Number(t.progress)||0))}%</strong>
        <span>${m("weightedProgress")}</span>
        ${$("edit_projects")||$("create_projects")||$("delete_projects")||$("view_reports")||C()?`
          <div style="position:relative;margin-top:11px;width:100%">
            <button class="btn btn-soft btn-sm" data-action="toggle-project-menu" style="width:100%">${c("more",15)} ${e("خيارات","Options")}</button>
            <div id="project-menu" class="dropdown-menu" style="display:none;position:absolute;top:100%;${u.lang==="ar"?"right:0;left:auto;":"left:0;right:auto;"};background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:100;min-width:220px;max-width:min(280px,calc(100vw - 36px));padding:5px;margin-top:5px;text-align:start">
              ${$("edit_projects")||C()?`<button class="menu-item" data-action="edit-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${c("edit",14)} ${m("edit")}</button>`:""}
              ${$("create_projects")||C()?`<button class="menu-item" data-action="clone-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${c("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>`:""}
              ${$("export_reports")||C()?`
                <button class="menu-item" data-action="export-project-pdf" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--brand-teal);font-weight:600;">
                  ${c("printer",14)} ${e("تقرير تنفيذي معتمد (PDF)","Executive Report (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project-client-pdf" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--ink);">
                  ${c("user",14)} ${e("تقرير تسليمات العميل (PDF)","Client Deliverables (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;">
                  ${c("document",14)} ${e("تصدير بيانات المهام (Excel)","Export Tasks (Excel)")}
                </button>
              `:""}
              ${$("delete_projects")||C()?`<button class="menu-item" data-action="delete-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--red)">${c("trash",14)} ${e("حذف المشروع","Delete Project")}</button>`:""}
            </div>
          </div>
        `:""}
      </div>
    </div>

    <!-- Sub Navigation Tabs: 'تفاصيل' instead of 'overview' -->
    <div class="detail-tabs" role="tablist">
      <button class="detail-tab ${l==="tasks"?"active":""}" data-action="project-tab" data-tab="tasks" role="tab" aria-selected="${l==="tasks"?"true":"false"}">${m("tasks")}</button>
      <button class="detail-tab ${l==="overview"?"active":""}" data-action="project-tab" data-tab="overview" role="tab" aria-selected="${l==="overview"?"true":"false"}">${e("تفاصيل","Details")}</button>
      <button class="detail-tab ${l==="timeline"?"active":""}" data-action="project-tab" data-tab="timeline" role="tab" aria-selected="${l==="timeline"?"true":"false"}">${e("المخطط الزمني والتقويم","Timeline & Calendar")}</button>
      <button class="detail-tab ${l==="drawings"?"active":""}" data-action="project-tab" data-tab="drawings" role="tab" aria-selected="${l==="drawings"?"true":"false"}">${m("drawings")}</button>
      <button class="detail-tab ${l==="activity"?"active":""}" data-action="project-tab" data-tab="activity" role="tab" aria-selected="${l==="activity"?"true":"false"}">${m("activity")}</button>
    </div>
    
    ${d}
  `}function N(t=[]){const o=u.data?.users||[];return t.map(s=>{const i=o.find(l=>l.id===s)||{name:s,id:s};return`
      <span class="chip-item" data-uid="${a(s)}" style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:3px;padding-inline:6px 10px;font-size:12px;color:var(--ink);">
        ${z(i,"mini-avatar")}
        <span style="font-weight:500;">${a(e(i.name,i.nameEn||i.name))}</span>
        <button type="button" class="btn-remove-project-member" data-uid="${a(s)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:14px;line-height:1;margin-inline-start:4px;" title="${e("إزالة","Remove")}">×</button>
      </span>
    `}).join("")}var be=F({openCloneModal:()=>ve,openProjectModal:()=>ge});function ge(t=null){!u.trashLoaded&&typeof window<"u"&&H("/api/trash",{silent:!0}).then(p=>{p&&(u.trash=Array.isArray(p)?p:p.trash||[...(p.projects||[]).map(x=>({...x,type:"project"})),...(p.tasks||[]).map(x=>({...x,type:"task"})),...(p.documents||[]).map(x=>({...x,type:"document"}))],u.trashLoaded=!0)}).catch(()=>{});const o=t?.code||U(),s=t?S(t).internalMembers.map(p=>p.id):[],i=s.length>0?s:[u.data?.user?.id].filter(Boolean),l=t?.lifecycle||"active",r=t?.priority||t?.customFields?.priority||"medium",g=[{key:"active",label:e("نشط","Active")},{key:"planning",label:e("تخطيط","Planning")},{key:"on_hold",label:e("معلّق","On Hold")},{key:"completed",label:e("مكتمل","Completed")},{key:"archived",label:e("مؤرشف","Archived")}],v=[{key:"low",label:e("منخفضة","Low")},{key:"medium",label:e("متوسطة","Medium")},{key:"high",label:e("عالية","High")},{key:"urgent",label:e("عاجلة","Urgent")}],d=`
    <div class="task-modal-shell is-create-mode">
      ${`
    <header class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mini-badge" style="font-family:monospace;font-weight:700;letter-spacing:0.03em;color:var(--teal);">${a(o)}</span>
            <span style="font-size:11px;color:var(--muted);font-weight:600;">${e("تلقائي · Auto ISO","Auto ISO")}</span>
          </div>
          <h2 style="margin:0;font-size:18px;font-weight:800;">${t?e("تعديل بيانات المشروع","Edit Project"):m("addProject")}</h2>
          <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);">${e("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health.")}</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${e("إغلاق","Close")}">${c("close",15)}</button>
      </div>

      <div class="task-modal-decision-bar">
        <div class="task-pill-group" role="group" aria-label="${e("حالة المشروع","Project Status")}">
          ${g.map(p=>`
            <button type="button" class="task-seg-pill ${l===p.key?"is-active":""}" data-project-set-lifecycle="${a(p.key)}">
              ${a(p.label)}
            </button>
          `).join("")}
        </div>
        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${e("أولوية المشروع","Project Priority")}">
            ${v.map(p=>`
              <button type="button" class="task-seg-pill priority-${a(p.key)} ${r===p.key?"is-active":""}" data-project-set-priority="${a(p.key)}">
                ${a(p.label)}
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    </header>
  `}
      <div class="task-modal-scroll-body">
        ${`
    <form id="project-form" data-project-id="${a(t?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${a(JSON.stringify(i))}" />
      <input type="hidden" name="code" id="project-code-input" value="${a(o)}" />
      <input type="hidden" name="lifecycle" id="project-lifecycle-input" value="${a(l)}" />
      <input type="hidden" name="priority" id="project-priority-input" value="${a(r)}" />

      <!-- Card 1: Core Project Information -->
      <section class="task-modal-card">
        <div class="task-modal-card-title">
          ${c("building",14)} <span>${e("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>
        <div class="form-grid">
          <div class="field full">
            <label>${m("nameAr")} *</label>
            <input name="nameAr" value="${a(t?.nameAr||"")}" placeholder="${e("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
          </div>
          <div class="field full">
            <label>${m("client")}</label>
            <input name="clientAr" value="${a(t?.clientAr||"")}" placeholder="${e("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
          </div>
          <div class="field full" style="margin-bottom:0;">
            <label>${e("وصف ونطاق المشروع","Project Scope & Description")}</label>
            <textarea name="descriptionAr" rows="2" placeholder="${e("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${a(t?.descriptionAr||"")}</textarea>
          </div>
        </div>
      </section>

      <!-- Card 2: Management & Team -->
      <section class="task-modal-card">
        <div class="task-modal-card-title" style="justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">${c("users",14)} <span>${e("مدير المشروع والفريق","Manager & Project Team")}</span></span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${e("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>${m("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${e("بدون تحديد","Unassigned")}</option>
            ${(u.data?.users||[]).map(p=>`<option value="${a(p.id)}" ${(t?t.managerId===p.id:u.data?.user?.id===p.id)?"selected":""}>${a(e(p.name,p.nameEn||p.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="position:relative;margin-bottom:0;">
          <label>${e("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</label>
          <div id="project-members-chips-container" style="display:${i.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${N(i)}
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
          ${c("calendar",14)} <span>${e("الجدول الزمني","Schedule")}</span>
        </div>
        <div class="form-grid">
          <div class="field" style="margin-bottom:0;">
            <label>${m("startDate")}</label>
            <input type="date" name="startDate" id="project-start-date" value="${a((t?.startDate||"").split("T")[0])}" />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>${m("dueDate")}</label>
            <input type="date" name="dueDate" id="project-due-date" value="${a((t?.dueDate||"").split("T")[0])}" />
          </div>
        </div>
      </section>
    </form>
  `}
      </div>
      ${`
    <footer class="task-modal-sticky-footer">
      <div>
        ${t&&($("delete_projects")||C())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-project" data-project-id="${a(t.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${e("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
            ${c("trash",14)} <span>${e("حذف المشروع","Delete Project")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        <span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${m("cancel")}</button>
        <button type="submit" form="project-form" class="btn btn-primary btn-sm">${c("check",14)} <span>${t?e("حفظ التغييرات","Save Changes"):e("إنشاء المشروع","Create Project")}</span></button>
      </div>
    </footer>
  `}
    </div>
  `;document.getElementById("modal-root").innerHTML=O(t?e("تعديل بيانات المشروع","Edit Project"):m("addProject"),e("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),d,"project","modal-task modal-task-create"),setTimeout(()=>{const p=document.getElementById("modal-root"),x=document.getElementById("project-lifecycle-input"),f=document.getElementById("project-priority-input"),A=document.getElementById("project-form"),h=document.getElementById("project-start-date"),y=document.getElementById("project-due-date");p?.querySelectorAll("[data-project-set-lifecycle]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-project-set-lifecycle");x&&w&&(x.value=w),p.querySelectorAll("[data-project-set-lifecycle]").forEach(E=>E.classList.toggle("is-active",E===b))})}),p?.querySelectorAll("[data-project-set-priority]").forEach(b=>{b.addEventListener("click",()=>{const w=b.getAttribute("data-project-set-priority");f&&w&&(f.value=w),p.querySelectorAll("[data-project-set-priority]").forEach(E=>E.classList.toggle("is-active",E===b))})}),h&&y&&h.addEventListener("change",()=>{y.min=h.value||"",y.value&&h.value&&h.value>y.value&&(y.value=h.value)}),A&&A.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key==="Enter"&&(b.preventDefault(),typeof A.requestSubmit=="function"&&A.requestSubmit())})},0),setTimeout(()=>{const p=document.getElementById("project-member-search"),x=document.getElementById("project-member-dropdown"),f=document.getElementById("project-members-chips-container"),A=document.getElementById("project-members-input"),h=document.getElementById("project-manager-select");if(!p||!x||!f||!A)return;let y=[...i];function b(){f.innerHTML=N(y),f.style.display=y.length?"flex":"none",A.value=JSON.stringify(y),f.querySelectorAll(".btn-remove-project-member").forEach(k=>{k.addEventListener("click",T=>{T.stopPropagation();const D=k.dataset.uid;y=y.filter(n=>n!==D),b()})})}h&&h.addEventListener("change",()=>{const k=h.value;k&&!y.includes(k)&&(y.push(k),b())});function w(k=""){const T=k.toLowerCase().trim(),D=(u.data?.users||[]).filter(n=>!y.includes(n.id)&&(!T||n.name&&n.name.toLowerCase().includes(T)||n.nameEn&&n.nameEn.toLowerCase().includes(T)||n.email&&n.email.toLowerCase().includes(T)));D.length?(x.innerHTML=D.map(n=>`
          <div class="project-member-opt" data-uid="${a(n.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${z(n,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${a(e(n.name,n.nameEn||n.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${a(n.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${c("plus",11)} ${e("إضافة","Add")}</span>
          </div>
        `).join(""),x.querySelectorAll(".project-member-opt").forEach(n=>{n.addEventListener("mouseenter",()=>n.style.background="var(--surface-soft)"),n.addEventListener("mouseleave",()=>n.style.background="transparent"),n.addEventListener("click",()=>{const j=n.dataset.uid;j&&!y.includes(j)&&(y.push(j),b(),p.value="",x.style.display="none")})})):x.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${e("لا يوجد أعضاء مطابقون","No matching members")}</div>`,x.style.display="block"}p.addEventListener("focus",()=>w(p.value)),p.addEventListener("input",()=>w(p.value));const E=k=>{if(!p.isConnected){document.removeEventListener("click",E);return}!p.contains(k.target)&&!x.contains(k.target)&&(x.style.display="none")};document.addEventListener("click",E),b()},50)}function ve(t){const o=`
    <form id="clone-form" data-project-id="${a(t.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${e("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${a(e(t.nameAr,t.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${m("nameAr")}</label>
          <input name="nameAr" value="${a(t.nameAr)} (${e("نسخة","Copy")})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${e("تاريخ التسليم المتوقع","Expected Due Date")}</label>
        <input name="dueDate" type="date" value="${a((t.dueDate||"").split("T")[0])}" />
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
        <button type="button" class="btn btn-ghost" data-action="close-modal">${m("cancel")}</button>
        <button type="submit" class="btn btn-primary">${c("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=O(e("استنساخ المشروع","Clone Project"),e("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),o,"clone");const s=document.getElementById("clone-form"),i=s.querySelector('input[name="cloneTasks"]'),l=s.querySelector('input[name="keepAssignees"]');i.addEventListener("change",r=>{l.disabled=!r.target.checked,r.target.checked||(l.checked=!1)}),s.addEventListener("submit",async r=>{r.preventDefault();const g=s.querySelector('button[type="submit"]');g.disabled=!0;try{const v={nameAr:s.nameAr.value,nameEn:s.nameEn.value,dueDate:s.dueDate.value,cloneTasks:s.cloneTasks.checked,keepAssignees:s.keepAssignees.checked,cloneMembers:s.cloneMembers.checked},d=await H(`/api/projects/${t.id}/clone`,{method:"POST",body:JSON.stringify(v)});ae(),d?.project?.id&&(u.view="project-detail",u.activeProjectId=d.project.id),await oe(),M(e("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(v){M(v.message,!0),g.disabled=!1}})}export{xe as n,be as t};
