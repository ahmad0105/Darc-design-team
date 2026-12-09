import{t as fe}from"./rolldown-runtime-BQ-_32WO.js";import{$ as j,At as G,Bt as A,D as me,Ft as k,Kt as te,Nt as U,O as ve,Q as C,S as ue,St as M,Tt as xe,V as be,Vt as u,Wt as ye,Yt as S,Zt as g,bt as f,ct as W,dt as H,ft as ae,kt as ee,mt as F,n as O,nt as e,rt as N,st as a,w as he}from"./core-dragdrop-Lkb8JoKa.js";import{n as $e,r as we}from"./feature-documents-Bucx7L9z.js";var Ie=fe({buildProjectMemberChipsHtml:()=>J,checkProjectCodeStatus:()=>Y,exportPortfolioPDF:()=>Te,exportPortfolioXLS:()=>ze,exportProjectPDF:()=>Ee,exportProjectXLS:()=>Ae,exportXLS:()=>W,getCompanyBranding:()=>F,getDaysLeftBadge:()=>X,getNextAvailableProjectCode:()=>q,getProjectTeam:()=>ke,getProjectTeamData:()=>R,openCloneModal:()=>Pe,openProjectModal:()=>De,projectCard:()=>re,renderAuditForProject:()=>ie,renderInPagePrintModal:()=>V,renderProjectCardTeamAvatars:()=>oe,renderProjectDetail:()=>je,renderProjectOverviewTab:()=>de,renderProjectTeamAvatars:()=>ne,renderProjectTimelineBar:()=>se,renderProjects:()=>le});function ie(t){const i=(g.data?.auditLogs||[]).filter(n=>n.details?.projectId===t||n.entityType==="project"&&n.entityId===t);return i.length?`<div class="audit-list">${i.map(n=>`<div class="audit-row"><span class="audit-dot"></span><div class="audit-copy"><strong>${a(n.user?e(n.user.name,n.user.nameEn||n.user.name):"DARC")} · ${a(n.action)}</strong><span>${a(n.entityType)} · ${N(n.createdAt,!0)}</span></div></div>`).join("")}</div>`:`<div class="empty">${f("check",18)}<span>${e("لا توجد تغييرات مسجلة بعد.","No changes recorded yet.")}</span></div>`}function X(t){if(!t)return"";const i=G(t);if(!i||isNaN(i.getTime()))return"";const n=Math.ceil((i-new Date)/864e5);if(isNaN(n))return"";let s="var(--mint-strong)",r="var(--mint)",o="";return n<0?(s="var(--red)",r="var(--red-soft)",o=e(`متأخر ${Math.abs(n)} يوم`,`${Math.abs(n)}d overdue`)):n===0?(s="var(--red)",r="var(--red-soft)",o=e("يستحق اليوم","Due today")):n<=2?(s="var(--red)",r="var(--red-soft)",o=e(`باقي ${n} يوم`,`${n}d left`)):n<=7?(s="var(--amber)",r="var(--amber-soft)",o=e(`باقي ${n} أيام`,`${n}d left`)):(s="var(--mint-strong)",r="var(--mint)",o=e(`باقي ${n} يوم`,`${n}d left`)),`<span class="days-left-badge" style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700;color:${s};background:${r};border:1px solid currentColor;">${f("clock",11)} ${o}</span>`}function q(t=null){const i=t?String(t).replace(/\D/g,""):"",n=i.length>=2?i.slice(-2):String(new Date().getFullYear()).slice(-2),s=g.data?.projects||[],r=Array.isArray(g.trash)?g.trash.filter(l=>l.type==="project"||l.code):[],o=[...s,...r];let m=0,c=3;for(const l of o){if(!l.code)continue;const y=String(l.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);if(y&&y[1]===n){const v=y[2];v.length>c&&(c=v.length);const x=parseInt(v,10);!isNaN(x)&&x>m&&(m=x)}}return`DARC-${n}-${String(m+1).padStart(c,"0")}`}function Y(t,i=null){if(!t||!String(t).trim())return{valid:!1,message:e("كود المشروع مطلوب.","Project code is required."),status:"error"};const n=String(t).trim().toUpperCase(),s=(g.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at).find(o=>o.code&&o.code.toUpperCase()===n&&o.id!==i);if(s)return{valid:!1,status:"error",message:e(`الكود مستخدم بالفعل لمشروع: "${e(s.nameAr,s.nameEn)}"`,`Code is already used by: "${e(s.nameAr,s.nameEn)}"`)};const r=(Array.isArray(g.trash)?g.trash.filter(o=>(o.type==="project"||o.code)&&o.id!==i):[]).find(o=>o.code&&o.code.toUpperCase()===n);return r?{valid:!1,status:"warning",message:e(`محجوز لمشروع في سلة المحذوفات (فترة الـ 30 يوماً): "${e(r.nameAr,r.nameEn)}"`,`Reserved for a project in trash (30-day window): "${e(r.nameAr,r.nameEn)}"`)}:{valid:!0,status:"success",message:e("كود مميز ومتاح للاستخدام","Unique and available")}}function R(t){if(!t)return{internalMembers:[],externalMembers:[]};const i=g.data?.users||[],n=(g.data?.tasks||[]).filter(o=>o.projectId===t.id&&!o.deletedAt&&!o.deleted_at),s=new Set,r=new Set;return t.managerId&&s.add(t.managerId),Array.isArray(t.memberIds)&&t.memberIds.forEach(o=>o&&s.add(o)),Array.isArray(t.members)&&t.members.forEach(o=>{const m=typeof o=="string"?o:o.userId||o.id||o.user_id;m&&s.add(m)}),n.forEach(o=>{o.assigneeId&&s.add(o.assigneeId),(o.customFields?.additionalAssignees||o.customFields?.additional_assignees||[]).forEach(m=>s.add(m)),(o.customFields?.externalAssignees||o.customFields?.external_assignees||[]).forEach(m=>{m&&typeof m=="string"&&m.trim()&&r.add(m.trim())})}),{internalMembers:Array.from(s).map(o=>i.find(m=>m.id===o)).filter(Boolean),externalMembers:Array.from(r)}}function ke(t){return R(t).internalMembers}function ne(t,i=4,n=!0,s=[]){if((!t||!t.length)&&(!s||!s.length))return`<span style="font-size:11px;color:var(--muted);">${e("لا يوجد فريق محدد","No team assigned")}</span>`;const r=(t||[]).slice(0,i),o=(t||[]).length-i,m=(t||[]).map(l=>e(l.name,l.nameEn||l.name)).join("، ");let c='<div class="project-team-stack" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;position:relative;vertical-align:middle;">';return r.forEach(l=>{const y=e(l.name,l.nameEn||l.name),v=n?`data-action="filter-by-member" data-member-id="${a(l.id)}" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);transition:all .15s ease;" onmouseover="this.style.borderColor='var(--brand-teal)';this.style.background='var(--mint)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:'style="display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);"';c+=`
      <span class="team-member-chip" ${v} title="${a(y)} (${a(U(l))})">
        ${C(l,"mini-avatar")}
        <span style="font-size:11px;font-weight:600;color:var(--ink);">${a(y)}</span>
      </span>
    `}),o>0&&(c+=`<span class="team-count-chip" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:2px 7px;display:inline-flex;align-items:center;font-size:10.5px;font-weight:700;color:var(--ink-soft);box-shadow:var(--shadow-sm);" title="${a(m)}">+${o} ${e("آخرين","more")}</span>`),s&&s.length>0&&(c+=`<span class="mini-badge" style="font-size:10px;padding:2px 6px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);border-radius:999px;display:inline-flex;align-items:center;gap:3px;" title="${a(s.join("، "))}">${f("globe",11)} +${s.length} ${e("خارجي","ext")}</span>`),c+=`<div class="team-hover-tooltip" style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);padding:10px 14px;z-index:90;width:330px;max-width:330px;pointer-events:auto;">
    <strong style="display:block;font-size:12px;color:var(--ink);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${e("فريق العمل الداخلي","Internal Team")} (${(t||[]).length})</strong>
    <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;">

      ${(t||[]).map(l=>`
        <div ${n?`data-action="filter-by-member" data-member-id="${a(l.id)}" title="${a(e("فلترة مهام "+(l.name||""),"Filter tasks of "+(l.nameEn||l.name||"")))}"`:""} style="display:flex;align-items:center;gap:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;${n?"cursor:pointer;transition:all 0.15s;":""}" ${n?`onmouseover="this.style.borderColor='var(--teal)';this.style.background='var(--teal-subtle)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:""}>
          ${C(l,"micro-avatar")}
          <div style="display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;">
            <span style="font-size:11px;color:var(--ink);font-weight:600;">${a(e(l.name,l.nameEn||l.name))}</span>
            <span style="font-size:9px;color:var(--muted);">${a(U(l))}</span>
          </div>
        </div>
      `).join("")}
    </div>
    
    ${s&&s.length>0?`
      <hr style="border:0;border-top:1px dashed var(--line);margin:8px 0 6px;" />
      <strong style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--teal);margin-bottom:6px;">${f("globe",12)} ${e("الشركاء والمتعاونون الخارجيون","External Partners")} (${s.length})</strong>
      <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;">
        ${s.map(l=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink);background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${f("globe",11)}</span>
            <span style="font-weight:500;">${a(l)}</span>
          </div>
        `).join("")}
      </div>
    `:""}

    ${n?`<div style="margin-top:6px;padding-top:4px;border-top:1px dashed var(--line);font-size:9px;color:var(--teal);display:flex;align-items:center;gap:4px;">${f("bulb",11)} <span>${e("اضغط على أي عضو لفلترة مهامه","Click member to filter tasks")}</span></div>`:""}
  </div>`,c+="</div>",c}function se(t){if(!t.dueDate)return"";const i=G(t.dueDate);if(!i||isNaN(i.getTime()))return"";const n=new Date(t.startDate||t.createdAt||Date.now()-2592e6),s=new Date,r=i.getTime()-n.getTime();let o=0;r>0&&!isNaN(r)&&(o=Math.min(100,Math.max(0,Math.round((s.getTime()-n.getTime())/r*100))));const m=s>i,c=m?"var(--red)":o>=80&&!m?"var(--amber)":"var(--blue)";return`
    <div class="project-timeline-indicator" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:11px;flex-wrap:wrap;gap:6px;">
        <span style="color:var(--ink-soft);display:flex;align-items:center;gap:4px;">
          ${f("clock",12)}
          <strong>${e("المؤشر الزمني للمشروع","Project Schedule Elapsed")}</strong>: 
          <span style="color:${c};font-weight:bold;">${m?e("انتهى موعد التسليم!","Deadline passed!"):e(`مضى ${o}% من الوقت`,`${o}% time elapsed`)}</span>
        </span>
        <span style="color:var(--muted);font-size:10px;display:inline-flex;align-items:center;gap:4px;">${N(t.startDate)} <span style="opacity:0.6;">→</span> ${N(t.dueDate)}</span>
      </div>
      <div class="progress-track" style="height:6px;background:var(--line);border-radius:6px;overflow:hidden;position:relative;">
        <div class="progress-fill" style="width:${o}%;background:${c};height:100%;border-radius:6px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `}function oe(t=[],i=[],n=3){const s=t.length+i.length;if(s===0)return'<span style="font-size:11px;color:var(--muted);">—</span>';const r=t.slice(0,n),o=s-r.length;[...t.map(c=>e(c.name,c.nameEn||c.name)),...i].join("، ");let m=`<div class="project-card-team-stack" tabindex="0" role="button" aria-haspopup="true" aria-label="${e("عرض فريق العمل","View Team")}">`;return m+='<div class="project-card-avatar-stack" style="display:inline-flex;align-items:center;">',r.forEach((c,l)=>{m+=`
      <div style="margin-inline-start:${l===0?"0":"-8px"};position:relative;z-index:${10-l};border:2px solid var(--surface);border-radius:50%;overflow:hidden;flex-shrink:0;">
        ${C(c,"mini-avatar")}
      </div>
    `}),o>0&&(m+=`
      <div style="margin-inline-start:-8px;position:relative;z-index:0;width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">
        +${o}
      </div>
    `),i&&i.length>0&&o<=0&&(m+=`<span style="margin-inline-start:4px;font-size:9.5px;color:var(--teal);background:var(--mint);padding:1px 5px;border-radius:999px;font-weight:700;display:inline-flex;align-items:center;">${f("globe",10)}</span>`),m+="</div>",m+=`
    <div class="project-card-team-popup" onclick="event.stopPropagation();">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid var(--line);">
        <strong style="font-size:11px;color:var(--ink);">${e("فريق العمل","Team Members")}</strong>
        <span class="mini-badge" style="font-size:9.5px;padding:1px 6px;">${s}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${t.map(c=>`
          <div style="display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:6px;transition:background 0.15s ease;" onmouseover="this.style.background='var(--surface-soft)'" onmouseout="this.style.background='transparent'">
            ${C(c,"micro-avatar")}
            <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1;">
              <span style="font-size:11px;font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(e(c.name,c.nameEn||c.name))}</span>
              <span style="font-size:9px;color:var(--muted);">${a(U(c))}</span>
            </div>
          </div>
        `).join("")}
      </div>
      ${i&&i.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);">
          <span style="font-size:9.5px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;margin-bottom:4px;">${f("globe",11)} ${e("الشركاء الخارجيون","External Partners")} (${i.length})</span>
          <div style="display:flex;flex-direction:column;gap:3px;">
            ${i.map(c=>`
              <div style="font-size:10.5px;color:var(--ink-soft);padding:2px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                • ${a(c)}
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </div>
  `,m+="</div>",m}function re(t){const{internalMembers:i,externalMembers:n}=R(t),s=t.manager||(g.data?.users||[]).find(c=>c.id===t.managerId),r=X(t.dueDate),o=e(t.descriptionAr||t.clientAr,t.descriptionEn||t.clientEn),m=Math.max(0,Math.min(100,Number(t?.progress)||0));return`<article class="project-card">
    <div class="project-card-top">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-action="open-project" data-project-id="${a(t.id)}">
        <span class="project-card-symbol">${f("building",19)}</span>
        <div style="min-width:0;flex:1;">
          <span class="eyebrow" style="font-size:10px;margin-bottom:2px;display:block;">${a(t.code)}</span>
          <h3 class="project-card-title" title="${a(e(t.nameAr,t.nameEn))}">${a(e(t.nameAr,t.nameEn))}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;align-self:flex-start;">
        ${t._isOfflinePending?`<span class="badge badge-amber" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;" title="${e("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${f("hourglass",10)} ${e("معلقة","Pending")}</span>`:""}
        <span class="status-badge ${a(t.health)}">${a(A(t.health))}</span>
      </div>
    </div>
    
    <p class="project-card-desc" title="${a(o||"")}">
      ${o?a(o):`<span style="color:var(--muted);font-style:italic;">${e("لا يوجد وصف مسجل لهذا المشروع","No description registered")}</span>`}
    </p>
    
    <div class="project-card-meta-row">
      <div class="project-card-manager" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        ${C(s,"mini-avatar")}
        <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;">
          <span style="font-size:9px;color:var(--muted);">${u("manager")}</span>
          <strong style="font-size:11px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(s?e(s.name,s.nameEn||s.name):"—")}</strong>
        </div>
      </div>
      <div class="project-card-team" style="display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;flex-shrink:0;">
        <span style="font-size:9px;color:var(--muted);margin-bottom:3px;">${u("team")} (${i.length+n.length})</span>
        ${oe(i,n,3)}
      </div>
    </div>

    <div class="project-card-bottom">
      <div class="project-card-date">
        <span style="display:block;margin-bottom:3px;">${u("deadline")}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong>${t.dueDate?N(t.dueDate,!0):"—"}</strong>
          ${r}
        </div>
      </div>
      <div class="project-card-progress">
        <span>${m}%</span>
        <div class="progress-track"><div class="progress-fill ${t.health==="off_track"?"red":t.health==="at_risk"?"amber":""}" style="width:${m}%"></div></div>
      </div>
    </div>

    <button class="btn btn-soft btn-sm" style="width:100%;" data-action="open-project" data-project-id="${a(t.id)}">
      ${u("viewDetails")} ${f(g.lang==="ar"?"arrowLeft":"arrow",13)}
    </button>
  </article>`}function de(t,i,n,s=[]){const r=t.manager||(g.data?.users||[]).find(l=>l.id===t.managerId),o=i.filter(l=>l.status==="done").length,m=i.filter(l=>l.status==="in_progress").length,c=i.filter(xe).length;return`
    <div class="project-overview-panel" style="display:flex;flex-direction:column;gap:20px;">
      <!-- Stats Row -->
      <div class="metrics-grid">
        <div class="metric-card teal" style="padding:14px 18px;">
          <span class="metric-label">${e("إجمالي المهام","Total Tasks")}</span>
          <div class="metric-value">${i.length}</div>
          <span class="metric-note up">${o} ${u("done")}</span>
        </div>
        <div class="metric-card blue" style="padding:14px 18px;">
          <span class="metric-label">${e("قيد التنفيذ","In Progress")}</span>
          <div class="metric-value">${m}</div>
          <span class="metric-note">${e("عمل جارٍ","Active work")}</span>
        </div>
        <div class="metric-card ${c?"red":"teal"}" style="padding:14px 18px;">
          <span class="metric-label">${u("overdue")}</span>
          <div class="metric-value">${c}</div>
          <span class="metric-note ${c?"alert":"up"}">${c?e("تحتاج تدخلاً عاجلاً","Needs urgent action"):e("لا يوجد تأخير","On track")}</span>
        </div>
        <div class="metric-card amber" style="padding:14px 18px;">
          <span class="metric-label">${e("فريق العمل","Team Size")}</span>
          <div class="metric-value">${n.length+(s?.length||0)}</div>
          <span class="metric-note">${e("أعضاء مساهمون","Active contributors")}</span>
        </div>
      </div>

      <!-- Schedule Timeline Bar -->
      ${se(t)}

      <!-- Details Grid -->
      <div class="project-details-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;">
        <!-- Left: Project Scope & Client -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${f("document",16)}
            ${e("نطاق وتفاصيل المشروع","Project Scope & Details")}
          </h3>
          <p style="color:var(--ink-soft);font-size:13px;line-height:1.7;margin-bottom:18px;">
            ${a(t.descriptionAr||t.descriptionEn||e("لا يوجد وصف مسجل لهذا المشروع حالياً.","No description available for this project."))}
          </p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--surface-soft);padding:14px;border-radius:10px;border:1px solid var(--line);">
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${u("client")}</span>
              <strong style="font-size:13px;color:var(--ink);">${a(e(t.clientAr,t.clientEn)||"—")}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${u("lifecycle")}</span>
              <strong style="font-size:13px;color:var(--ink);">${a(A(t.lifecycle))}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${u("startDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${N(t.startDate,!0)}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${u("dueDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${N(t.dueDate,!0)}</strong>
            </div>
          </div>
        </div>

        <!-- Right: Team & Leadership -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${f("users",16)}
            ${e("القيادة وفريق العمل","Leadership & Team")}
          </h3>

          <!-- Manager card -->
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:10px;margin-bottom:16px;background:var(--surface);">
            ${C(r)}
            <div style="flex:1;">
              <span style="font-size:10px;color:var(--teal);font-weight:700;text-transform:uppercase;">${u("manager")}</span>
              <strong style="font-size:13px;color:var(--ink);display:block;">${a(r?e(r.name,r.nameEn||r.name):"—")}</strong>
              <span style="font-size:11px;color:var(--muted);">${a(r?.email||"")}</span>
            </div>
          </div>

          <!-- Members list -->
          <span style="font-size:11px;color:var(--muted);margin-bottom:8px;display:block;">${e("أعضاء الفريق الداخلي:","Internal Team Members:")}</span>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;">
            ${n.map(l=>{const y=i.filter(v=>v.assigneeId===l.id).length;return`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${C(l,"mini-avatar")}
                    <div>
                      <strong style="display:block;font-size:12px;color:var(--ink);">${a(e(l.name,l.nameEn||l.name))}</strong>
                      <span style="font-size:10px;color:var(--muted);">${a(U(l))}</span>
                    </div>
                  </div>
                  <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${y} ${u("tasks")}</span>
                </div>
              `}).join("")}
          </div>

          ${s&&s.length>0?`
            <hr style="border:0;border-top:1px dashed var(--line);margin:14px 0 10px;" />
            <span style="font-size:11px;color:var(--teal);font-weight:bold;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
              ${f("globe",13)} ${e("الشركاء والمتعاونون الخارجيون:","External Partners & Collaborators:")}
            </span>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;">
              ${s.map(l=>{const y=i.filter(v=>(v.customFields?.externalAssignees||v.customFields?.external_assignees||[]).includes(l)).length;return`
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="color:var(--teal);display:inline-flex;align-items:center;">${f("globe",14)}</span>
                      <div>
                        <strong style="display:block;font-size:12px;color:var(--ink);">${a(l)}</strong>
                        <span style="font-size:10px;color:var(--muted);">${e("شريك / جهة خارجية","External Partner")}</span>
                      </div>
                    </div>
                    <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${y} ${u("tasks")}</span>
                  </div>
                `}).join("")}
            </div>
          `:""}
        </div>
      </div>
    </div>
  `}function le(){const t=ee(g.searches?.projects||"");let i=(g.data?.projects||[]).filter(s=>!s.deletedAt&&!s.deleted_at).filter(s=>!t||ee(`${s.nameAr||""} ${s.nameEn||""} ${s.code||""} ${s.clientAr||""} ${s.clientEn||""}`).includes(t));const n=g.projectSort||"default";return n==="alpha-asc"?i.sort((s,r)=>(e(s.nameAr,s.nameEn)||"").localeCompare(e(r.nameAr,r.nameEn)||"",g.lang==="ar"?"ar":"en")):n==="alpha-desc"?i.sort((s,r)=>(e(r.nameAr,r.nameEn)||"").localeCompare(e(s.nameAr,s.nameEn)||"",g.lang==="ar"?"ar":"en")):n==="progress-asc"?i.sort((s,r)=>(Number(s.progress)||0)-(Number(r.progress)||0)):n==="progress-desc"&&i.sort((s,r)=>(Number(r.progress)||0)-(Number(s.progress)||0)),`<div class="page-head"><div><p class="eyebrow">${e("المحفظة","PORTFOLIO")}</p><h1>${u("projects")}</h1><p>${e("كل مشروع في صورة واحدة: الحالة، الإنجاز، الفريق، والموعد التالي.","One view for every project: health, progress, team, and next deadline.")}</p></div><div class="page-actions">${j("create_projects")?`<button class="btn btn-primary" data-action="new-project">${f("plus",15)} ${u("addProject")}</button>`:""}</div></div><div class="view-toolbar"><div class="view-toolbar-start"><div class="search-box">${f("search",15)}<input data-search="projects" value="${a(g.searches?.projects||"")}" placeholder="${u("search")}" /></div><div class="sort-box"><span>${e("الترتيب:","Sort:")}</span><select id="sort-projects" class="select-compact" data-action="sort-projects"><option value="default" ${n==="default"?"selected":""}>${e("الافتراضي","Default")}</option><option value="alpha-asc" ${n==="alpha-asc"?"selected":""}>${e("أبجدياً (أ - ي)","Alphabetical (A - Z)")}</option><option value="alpha-desc" ${n==="alpha-desc"?"selected":""}>${e("أبجدياً (ي - أ)","Alphabetical (Z - A)")}</option><option value="progress-asc" ${n==="progress-asc"?"selected":""}>${e("نسبة الإنجاز (تصاعدي 0% ← 100%)","Progress (Low to High)")}</option><option value="progress-desc" ${n==="progress-desc"?"selected":""}>${e("نسبة الإنجاز (تنازلي 100% ← 0%)","Progress (High to Low)")}</option></select></div></div><div class="view-toolbar-end"><span class="mini-badge" style="padding:8px 10px;color:var(--ink-soft);background:var(--surface-soft)">${i.length} ${e("مشاريع","projects")}</span></div></div>${i.length?`<div class="project-cards">${i.map(re).join("")}</div>`:`<section class="panel"><div class="empty">${f("building",18)}<span>${u("noProjects")}</span></div></section>`}`}function je(){const t=g.data?.projects?.find(x=>x.id===g.activeProjectId&&!x.deletedAt&&!x.deleted_at);if(!t)return g.view="projects",le();const i=(g.data?.tasks||[]).filter(x=>x.projectId===t.id&&!x.deletedAt&&!x.deleted_at),{internalMembers:n,externalMembers:s}=R(t),r=g.projectTab||"tasks",o=g.projectMemberFilter||null,m=o?i.filter(x=>x.assigneeId===o||(x.customFields?.additionalAssignees||x.customFields?.additional_assignees||[]).includes(o)):i,c=o?g.data?.users?.find(x=>x.id===o):null;let l="";if(r==="overview")l=de(t,i,n,s);else if(r==="tasks"){const x=g.projectTaskSort||ue();l=`
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${u("projectTasks")} ${o?`<span style="font-size:12px;color:var(--teal);font-weight:normal;">(${e("مهام","Tasks of")}: ${a(e(c?.name,c?.nameEn||c?.name))})</span>`:""}</h2>
            <p class="panel-subtitle">${e("توزيع المهام حسب دورة العمل الحالية مرتبة تلقائياً بحسب تفضيل الترتيب.","Tasks grouped by current workflow state, automatically sorted.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${me(x,"sort-project-tasks")}
            ${o?`<button class="btn btn-ghost btn-sm" data-action="clear-member-filter" style="font-size:11px;">${f("close",12)} ${e("إلغاء الفلترة","Clear filter")}</button>`:""}
            ${j("create_tasks")?`<button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${a(t.id)}" title="${e("اضغط N للإضافة السريعة","Press N to add quickly")}">${f("plus",14)} ${u("addTask")} <kbd class="shortcut-kbd" style="margin-inline-start:4px;">N</kbd></button>`:""}
          </div>
        </div>
        ${!m.length&&o?`
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:10px;">
            <span style="font-size:12px;color:var(--ink-soft);">${e("لا توجد مهام مسندة لهذا العضو حالياً.","No tasks assigned to this member.")}</span>
            <button class="btn btn-soft btn-sm" data-action="clear-member-filter" style="font-size:11px;">${f("close",12)} ${e("إلغاء الفلترة","Clear filter")}</button>
          </div>
        `:""}
        ${he(m,x)}
      </div>
    `}else if(r==="timeline"){const{renderTimelinePanel:x}=window.__timelineExports||{};l=x?x(m,t):`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${e("المخطط الزمني والتقويم","Timeline & Calendar")}</h2></div></div>${ve(m)}</div>`}else if(r==="drawings"){const x=(g.data?.documents||[]).filter(p=>(p.projectId===t.id||p.project_id===t.id)&&!p.deletedAt&&!p.deleted_at),w=i.filter(p=>p.typeAr==="مخطط"||p.typeEn==="Drawing"||p.templateId),b=g.docTaskFilter||"all",P=g.data?.user?.id,z=M(),D=z||j("approve_tasks"),_=D||j("review_tasks")||j("edit_tasks"),I=new Map(i.map(p=>[p.id,p])),L=new Map(x.map(p=>[p.id,p])),T=b==="all"?x:x.filter(p=>(p.taskId||p.task_id)===b);l=`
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
                <option value="all" ${b==="all"?"selected":""}>${e("— جميع المهام —","— All Tasks —")}</option>
                ${i.map(p=>`<option value="${a(p.id)}" ${b===p.id?"selected":""}>${a(e(p.titleAr,p.titleEn))}</option>`).join("")}
              </select>
            </div>
            ${j("create_tasks")?`
              <button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${a(t.id)}">
                ${f("plus",12)} ${e("إضافة مخرج / مخطط","Add Deliverable / Drawing")}
              </button>
            `:""}
          </div>
        </div>

        <!-- Section 1: Uploaded Files (Direct previews) -->
        <div style="margin-bottom:24px;">
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${f("document",14)} ${e("الملفات والمخططات المرفوعة","Uploaded Files & Blueprints")} (${T.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${e("اسم المخطط / الملف","Blueprint / File Name")}</th>
                  <th>${u("tasks")}</th>
                  <th>${e("الحالة","Status")}</th>
                  <th>${e("الحجم","Size")}</th>
                  <th>${e("تاريخ الرفع","Upload Date")}</th>
                  <th style="text-align:end;">${e("الإجراءات","Actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${T.length>0?T.map(p=>{const d=I.get(p.taskId||p.task_id),$=p.size>1048576?(p.size/1048576).toFixed(1)+" MB":Math.round((p.size||0)/1024)+" KB",h=z||j("delete_documents")||p.uploaderId===P,E=z||j("upload_documents")||j("edit_tasks")||p.uploaderId===P;return`
                    <tr data-doc-id="${a(p.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${a(p.id)}">
                          <span style="color:var(--teal);background:var(--teal-soft);padding:6px;border-radius:6px;display:flex;flex-shrink:0;">
                            ${f("document",15)}
                          </span>
                          <div style="min-width:0;">
                            <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(p.originalName)}">
                              ${a(p.originalName)}
                            </strong>
                            <span style="font-size:11px;color:var(--muted);">${a(p.mimeType||"application/octet-stream")}</span>
                            ${we(p,L)}
                          </div>
                        </div>
                      </td>
                      <td>
                        ${d?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${a(d.id)}">${a(e(d.titleAr,d.titleEn))}</span>`:"—"}
                      </td>
                      <td>
                        <div class="doc-status-cell">
                          ${$e(p,_,D,!0)}
                        </div>
                      </td>
                      <td style="font-size:12px;color:var(--ink-soft);">${$}</td>
                      <td style="font-size:12px;color:var(--ink-soft);">${N(p.createdAt,!0)}</td>
                      <td style="text-align:end;">
                        <div style="display:inline-flex;align-items:center;gap:4px;">
                          <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${a(p.id)}" style="padding:5px;" title="${e("معاينة المخطط","Preview")}">
                            ${f("eye",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="copy-doc-link" data-doc-id="${a(p.id)}" style="padding:5px;color:var(--teal);" title="${e("نسخ رابط Google Drive","Copy Drive Link")}">
                            ${f("link",14)}
                          </button>
                          ${E?`
                            <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${a(p.id)}" style="padding:5px;color:var(--ink-soft);" title="${e("إعادة تسمية الملف","Rename")}">
                              ${f("edit",14)}
                            </button>
                          `:""}
                          <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${a(p.id)}" style="padding:5px;color:var(--blue);" title="${e("تحميل المخطط","Download")}">
                            ${f("download",14)}
                          </button>
                          ${h?`
                            <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${a(p.id)}" style="padding:5px;color:var(--red);" title="${e("نقل لسلة المهملات","Move to trash")}">
                              ${f("trash",14)}
                            </button>
                          `:""}
                        </div>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                    <td colspan="6">
                      <div class="empty" style="padding:30px 10px;">
                        ${f("document",20)}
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
            ${f("checklist",14)} ${e("مخرجات المخططات المجدولة","Scheduled Drawing Tasks")} (${w.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${u("taskTitle")}</th>
                  <th>${u("taskType")}</th>
                  <th>${u("status")}</th>
                  <th>${u("progress")}</th>
                  <th>${u("assignee")}</th>
                </tr>
              </thead>
              <tbody>
                ${w.map(p=>{const d=Math.max(0,Math.min(100,Number(p.progress)||0));return`
                  <tr data-action="open-task" data-task-id="${a(p.id)}" style="cursor:pointer;" title="${e("انقر لعرض وتعديل المهمة ورفع المخططات","Click to open task and manage files")}">
                    <td><span class="table-title">${a(e(p.titleAr,p.titleEn))}</span><span class="table-sub">${a(p.templateId||"CUSTOM")}</span></td>
                    <td><span class="mini-badge badge-blue" style="font-size:10px;padding:3px 8px;">${a(e(p.typeAr,p.typeEn)||e("مخطط","Drawing"))}</span></td>
                    <td><span class="status-badge ${a(p.status)}">${a(A(p.status))}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;min-width:40px;">
                          <div style="height:100%;background:${p.status==="done"?"var(--green)":"var(--blue)"};width:${d}%;"></div>
                        </div>
                        <span style="font-size:11px;font-weight:600;">${d}%</span>
                      </div>
                    </td>
                    <td>${p.assignee?a(e(p.assignee.name,p.assignee.nameEn||p.assignee.name)):"—"}</td>
                  </tr>
                `}).join("")||`<tr><td colspan="5"><div class="empty">${u("noTasks")}</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}else r==="activity"&&(l=`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${u("activity")}</h2><p class="panel-subtitle">${e("كل تغيير مهم يبقى قابلًا للمراجعة.","Every important change remains reviewable.")}</p></div></div>${ie(t.id)}</div>`);const y=t.manager||(g.data?.users||[]).find(x=>x.id===t.managerId),v=X(t.dueDate);return`
    <div class="project-hero">
      <div class="project-hero-copy">
        <button class="back-button" data-action="back-to-projects">${f(g.lang==="ar"?"arrow":"arrowLeft",15)}</button>
        <div>
          <p class="eyebrow">${a(t.code)} · ${t.demo?u("sampleData"):u("active")}</p>
          <h1>${a(e(t.nameAr,t.nameEn))}</h1>
          <p>${a(e(t.descriptionAr||t.clientAr,t.descriptionEn||t.clientEn))}</p>
          
          <div class="project-hero-meta">
            <span class="meta-chip">
              ${f("user",12)} 
              <strong>${u("manager")}:</strong> ${a(y?e(y.name,y.nameEn||y.name):"—")}
            </span>
            ${t.dueDate?`
              <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;">
                ${f("calendar",12)} ${N(t.dueDate,!0)}
                ${v}
              </span>
            `:""}
            <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;position:relative;">
              ${f("users",12)}
              <span style="font-size:11px;">${u("team")}:</span>
              ${ne(n,4,!0,s)}
            </span>
            <span class="status-badge ${a(t.health)}">${a(A(t.health))}</span>
          </div>
        </div>
      </div>
      <div class="project-hero-score">
        <strong>${Math.max(0,Math.min(100,Number(t.progress)||0))}%</strong>
        <span>${u("weightedProgress")}</span>
        ${j("edit_projects")||j("create_projects")||j("delete_projects")||j("view_reports")||M()?`
          <div style="position:relative;margin-top:11px;width:100%">
            <button class="btn btn-soft btn-sm" data-action="toggle-project-menu" style="width:100%">${f("more",15)} ${e("خيارات","Options")}</button>
            <div id="project-menu" class="dropdown-menu" style="display:none;position:absolute;top:100%;${g.lang==="ar"?"right:0;left:auto;":"left:0;right:auto;"};background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:100;min-width:220px;max-width:min(280px,calc(100vw - 36px));padding:5px;margin-top:5px;text-align:start">
              ${j("edit_projects")||M()?`<button class="menu-item" data-action="edit-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${f("edit",14)} ${u("edit")}</button>`:""}
              ${j("create_projects")||M()?`<button class="menu-item" data-action="clone-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${f("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>`:""}
              ${j("export_reports")||M()?`
                <button class="menu-item" data-action="export-project-pdf" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--brand-teal);font-weight:600;">
                  ${f("printer",14)} ${e("تقرير تنفيذي معتمد (PDF)","Executive Report (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project-client-pdf" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--ink);">
                  ${f("user",14)} ${e("تقرير تسليمات العميل (PDF)","Client Deliverables (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;">
                  ${f("document",14)} ${e("تصدير بيانات المهام (Excel)","Export Tasks (Excel)")}
                </button>
              `:""}
              ${j("delete_projects")||M()?`<button class="menu-item" data-action="delete-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--red)">${f("trash",14)} ${e("حذف المشروع","Delete Project")}</button>`:""}
            </div>
          </div>
        `:""}
      </div>
    </div>

    <!-- Sub Navigation Tabs: 'تفاصيل' instead of 'overview' -->
    <div class="detail-tabs" role="tablist">
      <button class="detail-tab ${r==="tasks"?"active":""}" data-action="project-tab" data-tab="tasks" role="tab" aria-selected="${r==="tasks"?"true":"false"}">${u("tasks")}</button>
      <button class="detail-tab ${r==="overview"?"active":""}" data-action="project-tab" data-tab="overview" role="tab" aria-selected="${r==="overview"?"true":"false"}">${e("تفاصيل","Details")}</button>
      <button class="detail-tab ${r==="timeline"?"active":""}" data-action="project-tab" data-tab="timeline" role="tab" aria-selected="${r==="timeline"?"true":"false"}">${e("المخطط الزمني والتقويم","Timeline & Calendar")}</button>
      <button class="detail-tab ${r==="drawings"?"active":""}" data-action="project-tab" data-tab="drawings" role="tab" aria-selected="${r==="drawings"?"true":"false"}">${u("drawings")}</button>
      <button class="detail-tab ${r==="activity"?"active":""}" data-action="project-tab" data-tab="activity" role="tab" aria-selected="${r==="activity"?"true":"false"}">${u("activity")}</button>
    </div>
    
    ${l}
  `}function J(t=[]){const i=g.data?.users||[];return t.map(n=>{const s=i.find(r=>r.id===n)||{name:n,id:n};return`
      <span class="chip-item" data-uid="${a(n)}" style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:3px;padding-inline:6px 10px;font-size:12px;color:var(--ink);">
        ${C(s,"mini-avatar")}
        <span style="font-weight:500;">${a(e(s.name,s.nameEn||s.name))}</span>
        <button type="button" class="btn-remove-project-member" data-uid="${a(n)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:14px;line-height:1;margin-inline-start:4px;" title="${e("إزالة","Remove")}">×</button>
      </span>
    `}).join("")}function De(t=null){!g.trashLoaded&&typeof window<"u"&&O("/api/trash",{silent:!0}).then(c=>{c&&(g.trash=Array.isArray(c)?c:c.trash||[...(c.projects||[]).map(l=>({...l,type:"project"})),...(c.tasks||[]).map(l=>({...l,type:"task"})),...(c.documents||[]).map(l=>({...l,type:"document"}))],g.trashLoaded=!0)}).catch(()=>{});const i=t?.code||q(),n=t?R(t).internalMembers.map(c=>c.id):[],s=n.length>0?n:[g.data?.user?.id].filter(Boolean),r=Y(i,t?.id),o=r.status==="success"?"var(--mint-strong)":r.status==="warning"?"var(--amber-strong)":"var(--red)",m=`
    <form id="project-form" data-project-id="${a(t?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${a(JSON.stringify(s))}" />

      <div class="form-grid">
        <!-- Section 1: Core Project Information -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:4px 0 6px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          ${f("building",14)} <span>${e("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>

        <div class="field full">
          <label>${u("nameAr")} *</label>
          <input name="nameAr" value="${a(t?.nameAr||"")}" placeholder="${e("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
        </div>
        <div class="field">
          <label>${u("nameEn")}</label>
          <input name="nameEn" value="${a(t?.nameEn||"")}" placeholder="Al Nakheel Villa — Interior Design" />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <label style="margin:0;">${u("projectCode")} *</label>
            <button type="button" id="btn-regenerate-code" style="background:none;border:none;font-size:11px;color:var(--teal);cursor:pointer;padding:0;display:inline-flex;align-items:center;gap:3px;" title="${e("توليد كود تسلسلي هندسي سنوي تلقائياً (معيار ISO DARC-YY-###)","Auto-generate annual ISO project code (DARC-YY-###)")}">
              <span style="display:inline-flex;align-items:center;">${f("refresh",12)}</span> <span>${e("توليد تلقائي (ISO)","Auto-generate (ISO)")}</span>
            </button>
          </div>
          <input name="code" id="project-code-input" value="${a(i)}" placeholder="DARC-26-001" autocomplete="off" required style="font-family:monospace;font-weight:700;text-transform:uppercase;" />
          <div id="project-code-feedback" style="font-size:11px;margin-top:4px;color:${o};display:flex;align-items:center;gap:4px;">
            ${a(r.message)}
          </div>
        </div>
        <div class="field full">
          <label>${u("client")}</label>
          <input name="clientAr" value="${a(t?.clientAr||"")}" placeholder="${e("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
        </div>

        <!-- Section 2: Management & Schedule -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${f("calendar",14)} <span>${e("الجدولة والإدارة","Management & Schedule")}</span>
        </div>

        <div class="field full">
          <label>${u("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${e("— بدون تحديد —","— Unassigned —")}</option>
            ${(g.data?.users||[]).map(c=>`<option value="${a(c.id)}" ${(t?t.managerId===c.id:g.data?.user?.id===c.id)?"selected":""}>${a(e(c.name,c.nameEn||c.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label>${e("أولوية المشروع","Project Priority")}</label>
          <select name="priority">
            <option value="low" ${t?.priority==="low"||t?.customFields?.priority==="low"?"selected":""}>${e("منخفضة","Low")}</option>
            <option value="medium" ${!t||t?.priority==="medium"||t?.customFields?.priority==="medium"||!t?.priority?"selected":""}>${e("متوسطة","Medium")}</option>
            <option value="high" ${t?.priority==="high"||t?.customFields?.priority==="high"?"selected":""}>${e("عالية","High")}</option>
            <option value="urgent" ${t?.priority==="urgent"||t?.customFields?.priority==="urgent"?"selected":""}>${e("حرجة / عاجلة","Urgent")}</option>
          </select>
        </div>
        <div class="field">
          <label>${e("حالة المشروع","Project Status")}</label>
          <select name="lifecycle">
            <option value="active" ${!t||t.lifecycle==="active"?"selected":""}>${e("نشط (قيد التنفيذ)","Active (In Progress)")}</option>
            <option value="planning" ${t?.lifecycle==="planning"?"selected":""}>${e("تخطيط","Planning")}</option>
            <option value="on_hold" ${t?.lifecycle==="on_hold"?"selected":""}>${e("معلق / متوقف","On Hold")}</option>
            <option value="completed" ${t?.lifecycle==="completed"?"selected":""}>${e("مكتمل","Completed")}</option>
            <option value="archived" ${t?.lifecycle==="archived"?"selected":""}>${e("مؤرشف","Archived")}</option>
          </select>
        </div>
        <div class="field">
          <label>${u("startDate")}</label>
          <input type="date" name="startDate" value="${a((t?.startDate||"").split("T")[0])}" />
        </div>
        <div class="field">
          <label>${u("dueDate")}</label>
          <input type="date" name="dueDate" value="${a((t?.dueDate||"").split("T")[0])}" />
        </div>

        <!-- Section 3: Project Team Members -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            ${f("users",14)} <span>${e("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</span>
          </div>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${e("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>

        <div class="field full" style="position:relative;">
          <!-- الشارات المحددة حالياً (Pre-rendered for zero layout shift) -->
          <div id="project-members-chips-container" style="display:${s.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${J(s)}
          </div>

          <!-- حقل البحث والإضافة السريعة -->
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${e("ابحث عن عضو لإضافته لفريق المشروع...","Search team member to add to project team...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>

          <!-- القائمة المنسدلة للبحث والاختيار -->
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>

        <!-- Section 4: Scope & Notes -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${f("document",14)} <span>${e("نطاق المشروع والملاحظات","Scope & Notes")}</span>
        </div>

        <div class="field full">
          <label>${e("وصف ونطاق المشروع","Project Scope & Description")}</label>
          <textarea name="descriptionAr" placeholder="${e("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${a(t?.descriptionAr||"")}</textarea>
        </div>
      </div>

      <div class="modal-actions" style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:10px;margin-top:20px;">
        <div>
          ${t&&(j("delete_projects")||M())?`
            <button type="button" class="btn btn-ghost" data-action="delete-project" data-project-id="${a(t.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${e("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
              ${f("trash",14)} ${e("حذف المشروع","Delete Project")}
            </button>
          `:""}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="btn btn-ghost" data-action="close-modal">${u("cancel")}</button>
          <button type="submit" class="btn btn-primary">${f("check",14)} ${t?u("save"):u("create")}</button>
        </div>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=te(t?e("تعديل بيانات المشروع","Edit Project"):u("addProject"),e("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),m,"project"),setTimeout(()=>{const c=document.getElementById("project-member-search"),l=document.getElementById("project-member-dropdown"),y=document.getElementById("project-members-chips-container"),v=document.getElementById("project-members-input"),x=document.getElementById("project-manager-select");if(!c||!l||!y||!v)return;let w=[...s];function b(){y.innerHTML=J(w),y.style.display=w.length?"flex":"none",v.value=JSON.stringify(w),y.querySelectorAll(".btn-remove-project-member").forEach(p=>{p.addEventListener("click",d=>{d.stopPropagation();const $=p.dataset.uid;w=w.filter(h=>h!==$),b()})})}x&&x.addEventListener("change",()=>{const p=x.value;p&&!w.includes(p)&&(w.push(p),b())});function P(p=""){const d=p.toLowerCase().trim(),$=(g.data?.users||[]).filter(h=>!w.includes(h.id)&&(!d||h.name&&h.name.toLowerCase().includes(d)||h.nameEn&&h.nameEn.toLowerCase().includes(d)||h.email&&h.email.toLowerCase().includes(d)));$.length?(l.innerHTML=$.map(h=>`
          <div class="project-member-opt" data-uid="${a(h.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${C(h,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${a(e(h.name,h.nameEn||h.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${a(h.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${f("plus",11)} ${e("إضافة","Add")}</span>
          </div>
        `).join(""),l.querySelectorAll(".project-member-opt").forEach(h=>{h.addEventListener("mouseenter",()=>h.style.background="var(--surface-soft)"),h.addEventListener("mouseleave",()=>h.style.background="transparent"),h.addEventListener("click",()=>{const E=h.dataset.uid;E&&!w.includes(E)&&(w.push(E),b(),c.value="",l.style.display="none")})})):l.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${e("لا يوجد أعضاء مطابقون","No matching members")}</div>`,l.style.display="block"}c.addEventListener("focus",()=>P(c.value)),c.addEventListener("input",()=>P(c.value));const z=p=>{if(!c.isConnected){document.removeEventListener("click",z);return}!c.contains(p.target)&&!l.contains(p.target)&&(l.style.display="none")};document.addEventListener("click",z);const D=document.getElementById("project-code-input"),_=document.getElementById("project-code-feedback"),I=document.getElementById("btn-regenerate-code"),L=document.querySelector('#project-form button[type="submit"]');function T(){if(!D||!_)return;const p=D.value.trim().toUpperCase();D.value=p;const d=Y(p,t?.id);_.textContent=d.message,_.style.color=d.status==="success"?"var(--mint-strong)":d.status==="warning"?"var(--amber-strong)":"var(--red)",L&&(L.disabled=!d.valid)}D&&(D.addEventListener("input",T),D.addEventListener("blur",T)),I&&I.addEventListener("click",p=>{p.preventDefault(),D&&(D.value=q(),T())}),b()},50)}function Pe(t){const i=`
    <form id="clone-form" data-project-id="${a(t.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${e("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${a(e(t.nameAr,t.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${u("nameAr")}</label>
          <input name="nameAr" value="${a(t.nameAr)} (نسخة)" required />
        </div>
        <div class="field full">
          <label>${u("nameEn")}</label>
          <input name="nameEn" value="${a(t.nameEn)} (Copy)" required />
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
        <button type="button" class="btn btn-ghost" data-action="close-modal">${u("cancel")}</button>
        <button type="submit" class="btn btn-primary">${f("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=te(e("استنساخ المشروع","Clone Project"),e("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),i,"clone");const n=document.getElementById("clone-form"),s=n.querySelector('input[name="cloneTasks"]'),r=n.querySelector('input[name="keepAssignees"]');s.addEventListener("change",o=>{r.disabled=!o.target.checked,o.target.checked||(r.checked=!1)}),n.addEventListener("submit",async o=>{o.preventDefault();const m=n.querySelector('button[type="submit"]');m.disabled=!0;try{const c={nameAr:n.nameAr.value,nameEn:n.nameEn.value,dueDate:n.dueDate.value,cloneTasks:n.cloneTasks.checked,keepAssignees:n.keepAssignees.checked,cloneMembers:n.cloneMembers.checked},l=await O(`/api/projects/${t.id}/clone`,{method:"POST",body:JSON.stringify(c)});ye(),l?.project?.id&&(g.view="project-detail",g.activeProjectId=l.project.id),await be(),S(e("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(c){S(c.message,!0),m.disabled=!1}})}function ze(){const t=(g.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at);if(!t||!t.length){S(e("لا توجد بيانات لتصديرها.","No data to export."),!0);return}const i=F(),n=H(),s=11;let r="<table>";r+=`<tr><td colspan="${s}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${i.logoUrl?`<img src="${a(i.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${a(i.displayName)}</span>
  </td></tr>`,r+=`<tr><td colspan="${s}" class="subtitle">${e("تقرير حالة مشاريع المحفظة الهندسية","Portfolio Projects Status Report")}</td></tr>`,r+=`<tr><td colspan="${s}" class="meta">${e("تاريخ الإصدار:","Generated on:")} ${n}</td></tr>`,r+=`<tr><td colspan="${s}" style="border:none;"></td></tr>`,r+=`<tr class="header">
    <td>${e("كود المشروع","Code")}</td>
    <td>${e("اسم المشروع (عربي)","Project Name (Ar)")}</td>
    <td>${e("اسم المشروع (إنجليزي)","Project Name (En)")}</td>
    <td>${e("العميل / المالك","Client")}</td>
    <td>${e("مدير المشروع","Manager")}</td>
    <td>${e("المرحلة","Lifecycle")}</td>
    <td>${e("الصحة التشغيلية","Health")}</td>
    <td>${e("تاريخ البدء","Start Date")}</td>
    <td>${e("تاريخ التسليم","Due Date")}</td>
    <td>${e("نسبة الإنجاز","Progress %")}</td>
    <td>${e("عدد أعضاء الفريق","Team Size")}</td>
  </tr>`,t.forEach(o=>{const m=o.manager?e(o.manager.name,o.manager.nameEn||o.manager.name):"";r+=`<tr>
      <td>${a(k(o.code))}</td>
      <td>${a(k(o.nameAr))}</td>
      <td>${a(k(o.nameEn))}</td>
      <td>${a(k(e(o.clientAr,o.clientEn)))}</td>
      <td>${a(k(m))}</td>
      <td>${a(k(A(o.lifecycle)))}</td>
      <td>${a(k(A(o.health)))}</td>
      <td>${a(k(o.startDate||""))}</td>
      <td>${a(k(o.dueDate||""))}</td>
      <td>${o.progress||0}%</td>
      <td>${o.memberCount||0}</td>
    </tr>`}),r+="</table>",W(`DARC_Portfolio_Report_${new Date().toISOString().split("T")[0]}`,r),S(e("تم بدء تحميل تقرير المحفظة.","Portfolio report download started.")),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:e("تقرير حالة مشاريع المحفظة (Excel)","Portfolio Projects Report (Excel)"),count:t.length}})}).catch(()=>{})}function Ae(t){const i=(g.data?.projects||[]).find(v=>v.id===t&&!v.deletedAt&&!v.deleted_at);if(!i)return;const n=(g.data?.tasks||[]).filter(v=>v.projectId===t&&!v.deletedAt&&!v.deleted_at);if(!n.length){S(e("لا توجد مهام لهذا المشروع لتصديرها.","No tasks to export."),!0);return}const s=F(),r=g.data?.users||[],o=new Map(r.map(v=>[v.id,v]));function m(v){if(!v)return"—";const x=o.get(v);return x?e(x.name,x.nameEn||x.name):v}const c=H(),l=11;let y="<table>";y+=`<tr><td colspan="${l}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${s.logoUrl?`<img src="${a(s.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${a(s.displayName)}</span>
  </td></tr>`,y+=`<tr><td colspan="${l}" class="subtitle">${e("تقرير مهام ومخرجات المشروع:","Project Tasks & Deliverables Report:")} ${a(e(i.nameAr,i.nameEn))} (${a(i.code)})</td></tr>`,y+=`<tr><td colspan="${l}" class="meta">${e("العميل / المالك:","Client:")} ${a(e(i.clientAr,i.clientEn))||"—"} | ${e("تاريخ الإصدار:","Generated on:")} ${c}</td></tr>`,y+=`<tr><td colspan="${l}" style="border:none;"></td></tr>`,y+=`<tr class="header">
    <td>${e("كود المخرج","Code")}</td>
    <td>${e("المهمة (عربي)","Task (Ar)")}</td>
    <td>${e("المهمة (إنجليزي)","Task (En)")}</td>
    <td>${e("التخصص / القسم","Category")}</td>
    <td>${e("المنفذ المسؤول","Assignee")}</td>
    <td>${e("المراجع الهندسي","Reviewer")}</td>
    <td>${e("المعتمد النهائي","Approver")}</td>
    <td>${e("الحالة","Status")}</td>
    <td>${e("تاريخ البدء","Start Date")}</td>
    <td>${e("تاريخ التسليم","Due Date")}</td>
    <td>${e("الإنجاز","Progress %")}</td>
  </tr>`,n.forEach((v,x)=>{const w=v.templateId?v.templateId.replace("tpl-","#"):v.id?`#${v.id.slice(-6)}`:`#${x+1}`,b=m(v.assigneeId||v.assignee_id),P=m(v.reviewerId||v.reviewer_id),z=m(v.approverId||v.approver_id);y+=`<tr>
      <td style="text-align:center;font-weight:bold;">${a(k(w))}</td>
      <td>${a(k(v.titleAr))}</td>
      <td>${a(k(v.titleEn))}</td>
      <td>${a(k(e(v.categoryAr,v.categoryEn)))}</td>
      <td>${a(k(b))}</td>
      <td style="color:#0369a1;">${a(k(P))}</td>
      <td style="color:#047857;">${a(k(z))}</td>
      <td>${a(k(A(v.status)))}</td>
      <td>${a(k(v.startDate||""))}</td>
      <td>${a(k(v.dueDate||""))}</td>
      <td style="font-weight:bold;">${v.progress||0}%</td>
    </tr>`}),y+="</table>",W(`DARC_Project_${i.code}_${new Date().toISOString().split("T")[0]}`,y),S(e("تم بدء تحميل تقرير المهام.","Report download started.")),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:t,details:{title:e(`تقرير مهام مشروع: ${i.nameAr}`,`Project Tasks Report: ${i.nameEn||i.nameAr}`),taskCount:n.length}})}).catch(()=>{})}function Ee(t,i=!1){const n=(g.data?.projects||[]).find(d=>d.id===t&&!d.deletedAt&&!d.deleted_at);if(!n)return;const s=(g.data?.tasks||[]).filter(d=>d.projectId===t&&!d.deletedAt&&!d.deleted_at);if(!s.length){S(e("لا توجد مهام لهذا المشروع لطباعة التقرير.","No tasks to print report."),!0);return}const r=F(),o=g.data?.users||[],m=new Map(o.map(d=>[d.id,d]));function c(d){if(!d)return"—";const $=m.get(d);return $?e($.name,$.nameEn||$.name):d}function l(d){if(!d?.dueDate||["done","completed","canceled"].includes(d.status))return!1;const $=G(d.dueDate);return $?$<new Date:!1}const y=s.length,v=s.filter(d=>["done","completed"].includes(d.status)).length,x=s.filter(d=>["review","approval"].includes(d.status)).length;s.filter(d=>d.status==="in_progress").length;const w=s.filter(d=>l(d)).length,b=new Date,P=H(b),z=ae(b),D=new Map;s.forEach(d=>{const $=e(d.categoryAr,d.categoryEn)||e(d.typeAr,d.typeEn)||e("عام","General"),h=D.get($)||{total:0,completed:0,weight:0,progressSum:0},E=Number(d.weight||1);h.total++,["done","completed"].includes(d.status)&&h.completed++,h.weight+=E,h.progressSum+=(d.progress||0)*E,D.set($,h)});const _=Array.from(D.entries()).map(([d,$])=>({name:d,percent:$.weight?Math.round($.progressSum/$.weight):0,completed:$.completed,total:$.total})),I=i?e("تقرير تسليمات ومخرجات المشروع للمالك والعميل","Client Deliverables & Milestone Brief"):e("تقرير الإنجاز التنفيذي والمخرجات والاعتمادات الهندسية","Official Executive Engineering & Deliverables Audit");i?e("ملخص رسمي لمخرجات ومخططات المشروع المعتمدة وتواريخ التسليم التعاقدية.","Official summary of approved architectural drawings, milestones, and deliverables."):e("بيان تفصيلي بمسار التنفيذ ومسؤوليات المراجعة والاعتماد لكافة مخرجات المشروع.","Detailed execution readout with review and approval sign-offs for all project assets.");const L=s.map((d,$)=>{const h=d.templateId?d.templateId.replace("tpl-","#"):d.id?`#${d.id.slice(-6)}`:`#${$+1}`,E=e(d.titleAr,d.titleEn),K=e(d.categoryAr,d.categoryEn)||e(d.typeAr,d.typeEn)||"—",Z=A(d.status),B=d.progress||0,Q=d.dueDate||"—";if(i)return`
        <tr>
          <td style="text-align:center;font-weight:bold;color:#475569;">${$+1}</td>
          <td style="text-align:center;font-weight:600;color:#0d6269;">${a(h)}</td>
          <td style="font-weight:600;">${a(E)}</td>
          <td style="text-align:center;">${a(K)}</td>
          <td style="text-align:center;"><span class="badge ${a(d.status)}">${a(Z)}</span></td>
          <td style="text-align:center;direction:ltr;">${a(Q)}</td>
          <td style="text-align:center;font-weight:bold;color:${B===100?"#0d6269":"#1e293b"};">${B}%</td>
        </tr>
      `;const pe=c(d.assigneeId||d.assignee_id),ce=c(d.reviewerId||d.reviewer_id),ge=c(d.approverId||d.approver_id);return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${$+1}</td>
        <td style="text-align:center;font-weight:600;color:#0d6269;">${a(h)}</td>
        <td style="font-weight:600;">${a(E)}</td>
        <td style="text-align:center;">${a(K)}</td>
        <td>${a(pe)}</td>
        <td style="color:#0369a1;font-weight:600;">${a(ce)}</td>
        <td style="color:#047857;font-weight:600;">${a(ge)}</td>
        <td style="text-align:center;"><span class="badge ${a(d.status)}">${a(Z)}</span></td>
        <td style="text-align:center;direction:ltr;">${a(Q)}</td>
        <td style="text-align:center;font-weight:bold;color:${B===100?"#0d6269":"#1e293b"};">${B}%</td>
      </tr>
    `}).join(""),T=`
    <!DOCTYPE html>
    <html lang="${g.lang}" dir="${g.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${a(r.displayName)} - ${a(n.code)} - ${i?"Client_Report":"Executive_Report"}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet" />
      <style>
        @page { size: A4 portrait; margin: 12mm 14mm 15mm 14mm; }
        * { box-sizing: border-box; }
        body {
          font-family: 'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 24px;
          color: #0f172a;
          background: #ffffff;
          font-size: 11px;
          line-height: 1.45;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .no-print-toolbar {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 18px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }
        .btn-toolbar {
          background: #0d6269;
          color: #ffffff;
          border: none;
          padding: 8px 18px;
          border-radius: 6px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
        }
        .btn-toolbar-ghost {
          background: #e2e8f0;
          color: #1e293b;
          border: none;
          padding: 8px 14px;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          text-decoration: none;
        }
        .report-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 3px solid #0d6269;
          padding-bottom: 14px;
          margin-bottom: 16px;
        }
        .brand-logo-img {
          max-height: 52px;
          max-width: 170px;
          object-fit: contain;
          margin-bottom: 4px;
        }
        .brand-logo-fallback {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: linear-gradient(135deg, #0d6269, #00c2cb);
          color: #fff;
          font-weight: 800;
          font-size: 18px;
          border-radius: 10px;
          margin-bottom: 4px;
        }
        .brand-title {
          font-size: 19px;
          font-weight: 800;
          color: #0d6269;
          margin: 0;
          line-height: 1.2;
        }
        .brand-sub {
          font-size: 11px;
          color: #64748b;
          font-weight: 600;
        }
        .report-meta-box {
          text-align: ${g.lang==="ar"?"left":"right"};
          font-size: 11px;
          color: #334155;
          line-height: 1.6;
        }
        .report-type-badge {
          display: inline-block;
          background: #e6f4f5;
          color: #0d6269;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 4px;
          font-size: 11px;
          border: 1px solid #bce1e4;
          margin-bottom: 4px;
        }
        .info-strip {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 10px 14px;
          margin-bottom: 16px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }
        .info-cell strong {
          display: block;
          font-size: 10px;
          color: #64748b;
          text-transform: uppercase;
        }
        .info-cell span {
          font-size: 12px;
          font-weight: 700;
          color: #0f172a;
        }
        .kpi-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
          margin-bottom: 16px;
        }
        .kpi-card {
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 8px;
          padding: 10px 12px;
          text-align: center;
          border-top: 3px solid #0d6269;
        }
        .kpi-val {
          font-size: 20px;
          font-weight: 800;
          color: #0d6269;
        }
        .kpi-label {
          font-size: 10px;
          color: #64748b;
          font-weight: 600;
          margin-top: 2px;
        }
        .disc-section {
          background: #fafafa;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 10px 14px;
          margin-bottom: 16px;
        }
        .disc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 10px;
          margin-top: 6px;
        }
        .disc-item {
          font-size: 10px;
        }
        .disc-bar-bg {
          height: 6px;
          background: #e2e8f0;
          border-radius: 3px;
          overflow: hidden;
          margin-top: 3px;
        }
        .disc-bar-fill {
          height: 100%;
          background: #0d6269;
          border-radius: 3px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 24px;
        }
        th, td {
          border: 1px solid #cbd5e1;
          padding: 6px 8px;
          text-align: ${g.lang==="ar"?"right":"left"};
          vertical-align: middle;
        }
        th {
          background: #0d6269;
          color: #ffffff;
          font-size: 10px;
          font-weight: 700;
          text-align: center;
        }
        tr:nth-child(even) {
          background: #f8fafc;
        }
        .badge {
          display: inline-block;
          padding: 2px 6px;
          border-radius: 3px;
          font-size: 9px;
          font-weight: 700;
        }
        .badge.done, .badge.completed { background: #dcfce7; color: #166534; }
        .badge.in_progress { background: #dbeafe; color: #1e40af; }
        .badge.review, .badge.approval { background: #fef3c7; color: #92400e; }
        .badge.blocked { background: #fee2e2; color: #991b1b; }
        .badge.not_started { background: #f1f5f9; color: #475569; }
        .signature-section {
          margin-top: 28px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          page-break-inside: avoid;
        }
        .signature-box {
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 12px;
          text-align: center;
          background: #fafafa;
          min-height: 90px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .signature-title {
          font-size: 11px;
          font-weight: 700;
          color: #1e293b;
        }
        .signature-line {
          border-top: 1px dashed #94a3b8;
          margin-top: 35px;
          padding-top: 4px;
          font-size: 10px;
          color: #64748b;
        }
        .stamp-box {
          border: 2px dashed #0d6269;
          border-radius: 8px;
          padding: 12px;
          text-align: center;
          color: #0d6269;
          font-weight: 700;
          font-size: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 90px;
          background: #f0fdfa;
        }
        .report-footer {
          margin-top: 20px;
          border-top: 1px solid #e2e8f0;
          padding-top: 8px;
          display: flex;
          justify-content: space-between;
          font-size: 9px;
          color: #94a3b8;
        }
        @media print {
          .no-print-toolbar { display: none !important; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="no-print-toolbar">
        <div>
          <strong style="color:#0d6269;font-size:13px;">${a(I)}</strong>
          <div style="font-size:11px;color:#64748b;">${e("معاينة التقرير جاهزة للطباعة أو الحفظ المباشر كملف PDF رسمي.","Ready for printing or saving directly as an official executive PDF file.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button class="btn-toolbar-ghost" onclick="window.close()">
            <span style="display:inline-flex;align-items:center;gap:4px;">${f("close",12)} ${e("إغلاق","Close")}</span>
          </button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${r.logoUrl?`
            <img src="${a(r.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />
          `:`
            <div class="brand-logo-fallback">D</div>
          `}
          <h1 class="brand-title">${a(r.displayName)}</h1>
          <div class="brand-sub">${e("مكتب الاستشارات والتصميم الهندسي","Architecture & Engineering Consultancy")}</div>
        </div>
        <div class="report-meta-box">
          <div class="report-type-badge">${a(I)}</div>
          <div><strong>${e("كود المشروع:","Project Code:")}</strong> ${a(n.code)}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${a(P)} - ${a(z)}</div>
          <div><strong>${e("حالة المشروع:","Project Status:")}</strong> ${a(A(n.lifecycle))} (${a(A(n.health))})</div>
        </div>
      </header>

      <div class="info-strip">
        <div class="info-cell">
          <strong>${e("اسم المشروع","Project Name")}</strong>
          <span>${a(e(n.nameAr,n.nameEn))}</span>
        </div>
        <div class="info-cell">
          <strong>${e("العميل / المالك","Client / Owner")}</strong>
          <span>${a(e(n.clientAr,n.clientEn))||"—"}</span>
        </div>
        <div class="info-cell">
          <strong>${e("الجدول الزمني","Schedule Timeline")}</strong>
          <span>${a(n.startDate||"—")} → ${a(n.dueDate||"—")}</span>
        </div>
        <div class="info-cell">
          <strong>${e("مدير المشروع المسؤول","Project Manager")}</strong>
          <span>${a(c(n.managerId))}</span>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${n.progress||0}%</div>
          <div class="kpi-label">${e("نسبة الإنجاز الإجمالية","Overall Progress")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#047857;">${v} / ${y}</div>
          <div class="kpi-label">${e("المخرجات المعتمدة","Approved Deliverables")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${x}</div>
          <div class="kpi-label">${e("قيد المراجعة والاعتماد","Under Review")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:${w>0?"#b91c1c":"#64748b"};">${w}</div>
          <div class="kpi-label">${e("المخرجات المتأخرة","Overdue Deliverables")}</div>
        </div>
      </div>

      ${_.length?`
        <div class="disc-section">
          <strong style="font-size:11px;color:#334155;">${e("مؤشرات الإنجاز بحسب التخصص الهندسي:","Engineering Discipline Progress Breakdown:")}</strong>
          <div class="disc-grid">
            ${_.map(d=>`
              <div class="disc-item">
                <div style="display:flex;justify-content:space-between;font-weight:600;">
                  <span>${a(d.name)}</span>
                  <span>${d.percent}% (${d.completed}/${d.total})</span>
                </div>
                <div class="disc-bar-bg">
                  <div class="disc-bar-fill" style="width:${d.percent}%;"></div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}

      <table>
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th style="width:75px;">${e("الكود","Code")}</th>
            <th>${i?e("اسم المخرج الهندسي / المخطط","Deliverable / Drawing Title"):e("المهمة والمخرج القياسي","Deliverable & Task Title")}</th>
            <th style="width:90px;">${e("التخصص","Discipline")}</th>
            ${i?"":`
              <th style="width:105px;">${e("المنفذ","Assignee")}</th>
              <th style="width:105px;">${e("المراجع","Reviewer")}</th>
              <th style="width:105px;">${e("المعتمد","Approver")}</th>
            `}
            <th style="width:80px;">${e("الحالة","Status")}</th>
            <th style="width:85px;">${e("موعد التسليم","Target Due")}</th>
            <th style="width:55px;">${e("الإنجاز","Progress")}</th>
          </tr>
        </thead>
        <tbody>
          ${L}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">
          ${e("ختم المكتب الهندسي والاستشاري المعتمد","Official Engineering Consultancy Stamp")}
        </div>
        <div class="signature-box">
          <div class="signature-title">${e("مهندس ومدير المشروع","Project Manager")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${a(c(n.managerId))}</div>
          <div class="signature-line">${e("التوقيع والمصادقة","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div class="signature-title">${e("الاعتماد والاستشاري العام","Approved By Lead Consultant")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${a(r.displayName)}</div>
          <div class="signature-line">${e("التوقيع والاعتماد النهائي","Sign & Authorization")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${a(r.displayName)} — ${e("وثيقة إدارية معتمدة صادرة عبر منصة دارك","Official Governance Document via DARC Platform")}</div>
        <div>${e("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${a(P)}</div>
      </footer>
    </body>
    </html>
  `,p=window.open("","_blank","width=1100,height=900");p?(p.document.open(),p.document.write(T),p.document.close()):V(T),S(e("تم تجهيز التقرير الرسمي للطباعة والتصدير PDF.","Executive report ready for Print / PDF export.")),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:t,details:{title:I,type:i?"client_pdf":"executive_pdf",taskCount:y}})}).catch(()=>{})}function Te(){const t=(g.data?.projects||[]).filter(b=>!b.deletedAt&&!b.deleted_at);if(!t||!t.length){S(e("لا توجد مشاريع لتصدير التقرير.","No projects to export."),!0);return}const i=F(),n=new Date,s=H(n),r=ae(n),o=t.length,m=t.filter(b=>b.health==="on_track").length,c=t.filter(b=>b.health==="at_risk").length,l=t.filter(b=>b.health==="off_track").length,y=t.map((b,P)=>{const z=b.manager?e(b.manager.name,b.manager.nameEn||b.manager.name):"—";return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${P+1}</td>
        <td style="text-align:center;font-weight:700;color:#0d6269;">${a(b.code)}</td>
        <td style="font-weight:700;">${a(e(b.nameAr,b.nameEn))}</td>
        <td>${a(e(b.clientAr,b.clientEn))||"—"}</td>
        <td>${a(z)}</td>
        <td style="text-align:center;"><span class="badge ${a(b.lifecycle)}">${a(A(b.lifecycle))}</span></td>
        <td style="text-align:center;"><span class="badge ${a(b.health)}">${a(A(b.health))}</span></td>
        <td style="text-align:center;direction:ltr;">${a(b.startDate||"—")}</td>
        <td style="text-align:center;direction:ltr;">${a(b.dueDate||"—")}</td>
        <td style="text-align:center;font-weight:bold;color:${b.progress===100?"#0d6269":"#0f172a"};">${b.progress||0}%</td>
      </tr>
    `}).join(""),v=e("تقرير الأداء ومتابعة المشاريع للمحفظة الهندسية","Official Portfolio Projects Status & Operations Readout"),x=`
    <!DOCTYPE html>
    <html lang="${g.lang}" dir="${g.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${a(i.displayName)} - Portfolio_Report_${new Date().toISOString().split("T")[0]}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Tajawal:wght@400;500;700&display=swap" rel="stylesheet" />
      <style>
        @page { size: A4 landscape; margin: 12mm 15mm; }
        * { box-sizing: border-box; }
        body {
          font-family: 'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 24px;
          color: #0f172a;
          background: #ffffff;
          font-size: 11px;
          line-height: 1.45;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .no-print-toolbar {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 18px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .btn-toolbar {
          background: #0d6269;
          color: #ffffff;
          border: none;
          padding: 8px 18px;
          border-radius: 6px;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .btn-toolbar-ghost {
          background: #e2e8f0;
          color: #1e293b;
          border: none;
          padding: 8px 14px;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }
        .report-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 3px solid #0d6269;
          padding-bottom: 14px;
          margin-bottom: 16px;
        }
        .brand-logo-img {
          max-height: 52px;
          max-width: 170px;
          object-fit: contain;
          margin-bottom: 4px;
        }
        .brand-title {
          font-size: 20px;
          font-weight: 800;
          color: #0d6269;
          margin: 0;
        }
        .kpi-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 18px;
        }
        .kpi-card {
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 8px;
          padding: 10px 14px;
          text-align: center;
          border-top: 3px solid #0d6269;
        }
        .kpi-val { font-size: 22px; font-weight: 800; color: #0d6269; }
        .kpi-label { font-size: 10px; color: #64748b; font-weight: 600; margin-top: 2px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
        th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: ${g.lang==="ar"?"right":"left"}; vertical-align: middle; }
        th { background: #0d6269; color: #ffffff; font-size: 10px; font-weight: 700; text-align: center; }
        tr:nth-child(even) { background: #f8fafc; }
        .badge { display: inline-block; padding: 2px 6px; border-radius: 3px; font-size: 9px; font-weight: 700; }
        .badge.on_track, .badge.active, .badge.completed { background: #dcfce7; color: #166534; }
        .badge.at_risk, .badge.planning { background: #fef3c7; color: #92400e; }
        .badge.off_track, .badge.on_hold { background: #fee2e2; color: #991b1b; }
        .signature-section { margin-top: 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; page-break-inside: avoid; }
        .signature-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; text-align: center; background: #fafafa; }
        .stamp-box { border: 2px dashed #0d6269; border-radius: 8px; padding: 12px; text-align: center; color: #0d6269; font-weight: 700; font-size: 11px; display: flex; align-items: center; justify-content: center; min-height: 80px; background: #f0fdfa; }
        .report-footer { margin-top: 20px; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; font-size: 9px; color: #94a3b8; }
        @media print {
          .no-print-toolbar { display: none !important; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="no-print-toolbar">
        <div>
          <strong style="color:#0d6269;font-size:13px;">${a(v)}</strong>
          <div style="font-size:11px;color:#64748b;">${e("معاينة تقرير المحفظة جاهزة للطباعة أو الحفظ كـ PDF.","Portfolio report preview ready for print / save as PDF.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
          <button class="btn-toolbar-ghost" onclick="window.close()"><span style="display:inline-flex;align-items:center;gap:4px;">${f("close",12)} ${e("إغلاق","Close")}</span></button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${i.logoUrl?`<img src="${a(i.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />`:""}
          <h1 class="brand-title">${a(i.displayName)}</h1>
          <div style="font-size:11px;color:#64748b;">${e("الإدارة الهندسية وضبط الجودة والمشاريع","Engineering Operations & Project Portfolio Readout")}</div>
        </div>
        <div style="text-align:${g.lang==="ar"?"left":"right"};font-size:11px;color:#334155;line-height:1.6;">
          <div style="display:inline-block;background:#e6f4f5;color:#0d6269;font-weight:800;padding:3px 10px;border-radius:4px;font-size:11px;border:1px solid #bce1e4;margin-bottom:4px;">${e("تقرير حالة المحفظة","Portfolio Status Report")}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${a(s)} - ${a(r)}</div>
          <div><strong>${e("إجمالي المشاريع:","Total Projects:")}</strong> ${o}</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${o}</div>
          <div class="kpi-label">${e("إجمالي مشاريع المحفظة","Total Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#166534;">${m}</div>
          <div class="kpi-label">${e("مشاريع تسير وفق الخطة","On Track Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${c}</div>
          <div class="kpi-label">${e("مشاريع تحت المراقبة (مخاطر)","At Risk Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#991b1b;">${l}</div>
          <div class="kpi-label">${e("مشاريع متأخرة أو حرجة","Off Track / Delayed")}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th style="width:75px;">${e("كود المشروع","Code")}</th>
            <th>${e("اسم المشروع","Project Name")}</th>
            <th>${e("العميل / المالك","Client / Owner")}</th>
            <th>${e("مدير المشروع","Manager")}</th>
            <th style="width:80px;">${e("المرحلة","Lifecycle")}</th>
            <th style="width:80px;">${e("الصحة التشغيلية","Health")}</th>
            <th style="width:85px;">${e("تاريخ البدء","Start Date")}</th>
            <th style="width:85px;">${e("تاريخ التسليم","Due Date")}</th>
            <th style="width:65px;">${e("الإنجاز","Progress %")}</th>
          </tr>
        </thead>
        <tbody>
          ${y}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">${e("ختم الإدارة الهندسية والمكتب الاستشاري","Engineering Management Official Stamp")}</div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${e("مسؤول ضبط المشاريع (PMO)","PMO Lead")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${e("التوقيع والتاريخ","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${e("المدير التنفيذي العام","Executive Director")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${e("المصادقة والاعتماد","Sign & Approval")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${a(i.displayName)} — ${e("تقرير إداري معتمد لمحفظة المشاريع","Official Portfolio Readout")}</div>
        <div>${e("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${a(s)}</div>
      </footer>
    </body>
    </html>
  `,w=window.open("","_blank","width=1200,height=900");w?(w.document.open(),w.document.write(x),w.document.close()):V(x),S(e("تم تجهيز تقرير المحفظة للطباعة والتصدير PDF.","Portfolio report ready for Print / PDF export.")),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:v,type:"portfolio_pdf",count:o}})}).catch(()=>{})}function V(t){let i=document.getElementById("print-modal-overlay");i||(i=document.createElement("div"),i.id="print-modal-overlay",i.style.position="fixed",i.style.inset="0",i.style.zIndex="1400",i.style.background="rgba(0, 0, 0, 0.75)",i.style.backdropFilter="blur(4px)",i.style.display="flex",i.style.flexDirection="column",i.style.alignItems="center",i.style.justifyContent="center",i.style.padding="15px",document.body.appendChild(i)),i.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${e("معاينة التقرير الرسمي المعتمد (PDF Preview)","Official Approved Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-iframe" style="display:flex;align-items:center;gap:6px;">
            ${f("printer",14)} ${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-print-modal">${f("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${a(t)}"></iframe>
      </div>
    </div>
  `,i.style.display="flex";const n=()=>{i.style.display="none",i.innerHTML="",window.removeEventListener("keydown",s)},s=r=>{r.key==="Escape"&&n()};window.addEventListener("keydown",s),document.getElementById("btn-close-print-modal")?.addEventListener("click",n),document.getElementById("btn-print-iframe")?.addEventListener("click",()=>{const r=document.getElementById("print-preview-iframe");r&&r.contentWindow&&(r.contentWindow.focus(),r.contentWindow.print())})}export{Pe as a,Ae as i,ze as n,De as o,Ee as r,Ie as s,Te as t};
