import{t as fe}from"./rolldown-runtime-BQ-_32WO.js";import{$ as A,Bt as x,D as me,Gt as te,Mt as U,O as ve,Ot as ee,Pt as j,Q as S,S as xe,St as L,Tt as ue,Ut as be,V as ye,Yt as c,bt as v,ct as J,dt as H,ft as ae,kt as X,mt as O,n as M,nt as e,qt as E,rt as _,st as a,w as he,zt as z}from"./core-dragdrop-CJxg2NCE.js";var Se=fe({buildProjectMemberChipsHtml:()=>G,checkProjectCodeStatus:()=>Y,exportPortfolioPDF:()=>Ae,exportPortfolioXLS:()=>Pe,exportProjectPDF:()=>ze,exportProjectXLS:()=>De,exportXLS:()=>J,getCompanyBranding:()=>O,getDaysLeftBadge:()=>W,getNextAvailableProjectCode:()=>q,getProjectTeam:()=>$e,getProjectTeamData:()=>F,openCloneModal:()=>je,openProjectModal:()=>ke,projectCard:()=>re,renderAuditForProject:()=>ie,renderInPagePrintModal:()=>V,renderProjectCardTeamAvatars:()=>oe,renderProjectDetail:()=>we,renderProjectOverviewTab:()=>de,renderProjectTeamAvatars:()=>ne,renderProjectTimelineBar:()=>se,renderProjects:()=>le});function ie(t){const i=(c.data?.auditLogs||[]).filter(n=>n.details?.projectId===t||n.entityType==="project"&&n.entityId===t);return i.length?`<div class="audit-list">${i.map(n=>`<div class="audit-row"><span class="audit-dot"></span><div class="audit-copy"><strong>${a(n.user?e(n.user.name,n.user.nameEn||n.user.name):"DARC")} · ${a(n.action)}</strong><span>${a(n.entityType)} · ${_(n.createdAt,!0)}</span></div></div>`).join("")}</div>`:`<div class="empty">${v("check",18)}<span>${e("لا توجد تغييرات مسجلة بعد.","No changes recorded yet.")}</span></div>`}function W(t){if(!t)return"";const i=X(t);if(!i||isNaN(i.getTime()))return"";const n=Math.ceil((i-new Date)/864e5);if(isNaN(n))return"";let s="var(--mint-strong)",r="var(--mint)",o="";return n<0?(s="var(--red)",r="var(--red-soft)",o=e(`متأخر ${Math.abs(n)} يوم`,`${Math.abs(n)}d overdue`)):n===0?(s="var(--red)",r="var(--red-soft)",o=e("يستحق اليوم","Due today")):n<=2?(s="var(--red)",r="var(--red-soft)",o=e(`باقي ${n} يوم`,`${n}d left`)):n<=7?(s="var(--amber)",r="var(--amber-soft)",o=e(`باقي ${n} أيام`,`${n}d left`)):(s="var(--mint-strong)",r="var(--mint)",o=e(`باقي ${n} يوم`,`${n}d left`)),`<span class="days-left-badge" style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700;color:${s};background:${r};border:1px solid currentColor;">${v("clock",11)} ${o}</span>`}function q(t=null){const i=t?String(t).replace(/\D/g,""):"",n=i.length>=2?i.slice(-2):String(new Date().getFullYear()).slice(-2),s=c.data?.projects||[],r=Array.isArray(c.trash)?c.trash.filter(d=>d.type==="project"||d.code):[],o=[...s,...r];let g=0,l=3;for(const d of o){if(!d.code)continue;const y=String(d.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);if(y&&y[1]===n){const f=y[2];f.length>l&&(l=f.length);const u=parseInt(f,10);!isNaN(u)&&u>g&&(g=u)}}return`DARC-${n}-${String(g+1).padStart(l,"0")}`}function Y(t,i=null){if(!t||!String(t).trim())return{valid:!1,message:e("كود المشروع مطلوب.","Project code is required."),status:"error"};const n=String(t).trim().toUpperCase(),s=(c.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at).find(o=>o.code&&o.code.toUpperCase()===n&&o.id!==i);if(s)return{valid:!1,status:"error",message:e(`الكود مستخدم بالفعل لمشروع: "${e(s.nameAr,s.nameEn)}"`,`Code is already used by: "${e(s.nameAr,s.nameEn)}"`)};const r=(Array.isArray(c.trash)?c.trash.filter(o=>(o.type==="project"||o.code)&&o.id!==i):[]).find(o=>o.code&&o.code.toUpperCase()===n);return r?{valid:!1,status:"warning",message:e(`محجوز لمشروع في سلة المحذوفات (فترة الـ 30 يوماً): "${e(r.nameAr,r.nameEn)}"`,`Reserved for a project in trash (30-day window): "${e(r.nameAr,r.nameEn)}"`)}:{valid:!0,status:"success",message:e("كود مميز ومتاح للاستخدام","Unique and available")}}function F(t){if(!t)return{internalMembers:[],externalMembers:[]};const i=c.data?.users||[],n=(c.data?.tasks||[]).filter(o=>o.projectId===t.id&&!o.deletedAt&&!o.deleted_at),s=new Set,r=new Set;return t.managerId&&s.add(t.managerId),Array.isArray(t.memberIds)&&t.memberIds.forEach(o=>o&&s.add(o)),Array.isArray(t.members)&&t.members.forEach(o=>{const g=typeof o=="string"?o:o.userId||o.id||o.user_id;g&&s.add(g)}),n.forEach(o=>{o.assigneeId&&s.add(o.assigneeId),(o.customFields?.additionalAssignees||o.customFields?.additional_assignees||[]).forEach(g=>s.add(g)),(o.customFields?.externalAssignees||o.customFields?.external_assignees||[]).forEach(g=>{g&&typeof g=="string"&&g.trim()&&r.add(g.trim())})}),{internalMembers:Array.from(s).map(o=>i.find(g=>g.id===o)).filter(Boolean),externalMembers:Array.from(r)}}function $e(t){return F(t).internalMembers}function ne(t,i=4,n=!0,s=[]){if((!t||!t.length)&&(!s||!s.length))return`<span style="font-size:11px;color:var(--muted);">${e("لا يوجد فريق محدد","No team assigned")}</span>`;const r=(t||[]).slice(0,i),o=(t||[]).length-i,g=(t||[]).map(d=>e(d.name,d.nameEn||d.name)).join("، ");let l='<div class="project-team-stack" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;position:relative;vertical-align:middle;">';return r.forEach(d=>{const y=e(d.name,d.nameEn||d.name),f=n?`data-action="filter-by-member" data-member-id="${a(d.id)}" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);transition:all .15s ease;" onmouseover="this.style.borderColor='var(--brand-teal)';this.style.background='var(--mint)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:'style="display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);"';l+=`
      <span class="team-member-chip" ${f} title="${a(y)} (${a(U(d))})">
        ${S(d,"mini-avatar")}
        <span style="font-size:11px;font-weight:600;color:var(--ink);">${a(y)}</span>
      </span>
    `}),o>0&&(l+=`<span class="team-count-chip" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:2px 7px;display:inline-flex;align-items:center;font-size:10.5px;font-weight:700;color:var(--ink-soft);box-shadow:var(--shadow-sm);" title="${a(g)}">+${o} ${e("آخرين","more")}</span>`),s&&s.length>0&&(l+=`<span class="mini-badge" style="font-size:10px;padding:2px 6px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);border-radius:999px;display:inline-flex;align-items:center;gap:3px;" title="${a(s.join("، "))}">${v("globe",11)} +${s.length} ${e("خارجي","ext")}</span>`),l+=`<div class="team-hover-tooltip" style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);padding:10px 14px;z-index:90;width:330px;max-width:330px;pointer-events:auto;">
    <strong style="display:block;font-size:12px;color:var(--ink);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${e("فريق العمل الداخلي","Internal Team")} (${(t||[]).length})</strong>
    <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;">

      ${(t||[]).map(d=>`
        <div ${n?`data-action="filter-by-member" data-member-id="${a(d.id)}" title="${a(e("فلترة مهام "+(d.name||""),"Filter tasks of "+(d.nameEn||d.name||"")))}"`:""} style="display:flex;align-items:center;gap:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;${n?"cursor:pointer;transition:all 0.15s;":""}" ${n?`onmouseover="this.style.borderColor='var(--teal)';this.style.background='var(--teal-subtle)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:""}>
          ${S(d,"micro-avatar")}
          <div style="display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;">
            <span style="font-size:11px;color:var(--ink);font-weight:600;">${a(e(d.name,d.nameEn||d.name))}</span>
            <span style="font-size:9px;color:var(--muted);">${a(U(d))}</span>
          </div>
        </div>
      `).join("")}
    </div>
    
    ${s&&s.length>0?`
      <hr style="border:0;border-top:1px dashed var(--line);margin:8px 0 6px;" />
      <strong style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--teal);margin-bottom:6px;">${v("globe",12)} ${e("الشركاء والمتعاونون الخارجيون","External Partners")} (${s.length})</strong>
      <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;">
        ${s.map(d=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink);background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${v("globe",11)}</span>
            <span style="font-weight:500;">${a(d)}</span>
          </div>
        `).join("")}
      </div>
    `:""}

    ${n?`<div style="margin-top:6px;padding-top:4px;border-top:1px dashed var(--line);font-size:9px;color:var(--teal);display:flex;align-items:center;gap:4px;">${v("bulb",11)} <span>${e("اضغط على أي عضو لفلترة مهامه","Click member to filter tasks")}</span></div>`:""}
  </div>`,l+="</div>",l}function se(t){if(!t.dueDate)return"";const i=X(t.dueDate);if(!i||isNaN(i.getTime()))return"";const n=new Date(t.startDate||t.createdAt||Date.now()-2592e6),s=new Date,r=i.getTime()-n.getTime();let o=0;r>0&&!isNaN(r)&&(o=Math.min(100,Math.max(0,Math.round((s.getTime()-n.getTime())/r*100))));const g=s>i,l=g?"var(--red)":o>=80&&!g?"var(--amber)":"var(--blue)";return`
    <div class="project-timeline-indicator" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:11px;flex-wrap:wrap;gap:6px;">
        <span style="color:var(--ink-soft);display:flex;align-items:center;gap:4px;">
          ${v("clock",12)}
          <strong>${e("المؤشر الزمني للمشروع","Project Schedule Elapsed")}</strong>: 
          <span style="color:${l};font-weight:bold;">${g?e("انتهى موعد التسليم!","Deadline passed!"):e(`مضى ${o}% من الوقت`,`${o}% time elapsed`)}</span>
        </span>
        <span style="color:var(--muted);font-size:10px;display:inline-flex;align-items:center;gap:4px;">${_(t.startDate)} <span style="opacity:0.6;">→</span> ${_(t.dueDate)}</span>
      </div>
      <div class="progress-track" style="height:6px;background:var(--line);border-radius:6px;overflow:hidden;position:relative;">
        <div class="progress-fill" style="width:${o}%;background:${l};height:100%;border-radius:6px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `}function oe(t=[],i=[],n=3){const s=t.length+i.length;if(s===0)return'<span style="font-size:11px;color:var(--muted);">—</span>';const r=t.slice(0,n),o=s-r.length;[...t.map(l=>e(l.name,l.nameEn||l.name)),...i].join("، ");let g=`<div class="project-card-team-stack" tabindex="0" role="button" aria-haspopup="true" aria-label="${e("عرض فريق العمل","View Team")}">`;return g+='<div class="project-card-avatar-stack" style="display:inline-flex;align-items:center;">',r.forEach((l,d)=>{g+=`
      <div style="margin-inline-start:${d===0?"0":"-8px"};position:relative;z-index:${10-d};border:2px solid var(--surface);border-radius:50%;overflow:hidden;flex-shrink:0;">
        ${S(l,"mini-avatar")}
      </div>
    `}),o>0&&(g+=`
      <div style="margin-inline-start:-8px;position:relative;z-index:0;width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">
        +${o}
      </div>
    `),i&&i.length>0&&o<=0&&(g+=`<span style="margin-inline-start:4px;font-size:9.5px;color:var(--teal);background:var(--mint);padding:1px 5px;border-radius:999px;font-weight:700;display:inline-flex;align-items:center;">${v("globe",10)}</span>`),g+="</div>",g+=`
    <div class="project-card-team-popup" onclick="event.stopPropagation();">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid var(--line);">
        <strong style="font-size:11px;color:var(--ink);">${e("فريق العمل","Team Members")}</strong>
        <span class="mini-badge" style="font-size:9.5px;padding:1px 6px;">${s}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${t.map(l=>`
          <div style="display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:6px;transition:background 0.15s ease;" onmouseover="this.style.background='var(--surface-soft)'" onmouseout="this.style.background='transparent'">
            ${S(l,"micro-avatar")}
            <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1;">
              <span style="font-size:11px;font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(e(l.name,l.nameEn||l.name))}</span>
              <span style="font-size:9px;color:var(--muted);">${a(U(l))}</span>
            </div>
          </div>
        `).join("")}
      </div>
      ${i&&i.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);">
          <span style="font-size:9.5px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;margin-bottom:4px;">${v("globe",11)} ${e("الشركاء الخارجيون","External Partners")} (${i.length})</span>
          <div style="display:flex;flex-direction:column;gap:3px;">
            ${i.map(l=>`
              <div style="font-size:10.5px;color:var(--ink-soft);padding:2px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                • ${a(l)}
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </div>
  `,g+="</div>",g}function re(t){const{internalMembers:i,externalMembers:n}=F(t),s=t.manager||(c.data?.users||[]).find(l=>l.id===t.managerId),r=W(t.dueDate),o=e(t.descriptionAr||t.clientAr,t.descriptionEn||t.clientEn),g=Math.max(0,Math.min(100,Number(t?.progress)||0));return`<article class="project-card">
    <div class="project-card-top">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-action="open-project" data-project-id="${a(t.id)}">
        <span class="project-card-symbol">${v("building",19)}</span>
        <div style="min-width:0;flex:1;">
          <span class="eyebrow" style="font-size:10px;margin-bottom:2px;display:block;">${a(t.code)}</span>
          <h3 class="project-card-title" title="${a(e(t.nameAr,t.nameEn))}">${a(e(t.nameAr,t.nameEn))}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;align-self:flex-start;">
        ${t._isOfflinePending?`<span class="badge badge-amber" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;" title="${e("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${v("hourglass",10)} ${e("معلقة","Pending")}</span>`:""}
        <span class="status-badge ${a(t.health)}">${a(z(t.health))}</span>
      </div>
    </div>
    
    <p class="project-card-desc" title="${a(o||"")}">
      ${o?a(o):`<span style="color:var(--muted);font-style:italic;">${e("لا يوجد وصف مسجل لهذا المشروع","No description registered")}</span>`}
    </p>
    
    <div class="project-card-meta-row">
      <div class="project-card-manager" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        ${S(s,"mini-avatar")}
        <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;">
          <span style="font-size:9px;color:var(--muted);">${x("manager")}</span>
          <strong style="font-size:11px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${a(s?e(s.name,s.nameEn||s.name):"—")}</strong>
        </div>
      </div>
      <div class="project-card-team" style="display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;flex-shrink:0;">
        <span style="font-size:9px;color:var(--muted);margin-bottom:3px;">${x("team")} (${i.length+n.length})</span>
        ${oe(i,n,3)}
      </div>
    </div>

    <div class="project-card-bottom">
      <div class="project-card-date">
        <span style="display:block;margin-bottom:3px;">${x("deadline")}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong>${t.dueDate?_(t.dueDate,!0):"—"}</strong>
          ${r}
        </div>
      </div>
      <div class="project-card-progress">
        <span>${g}%</span>
        <div class="progress-track"><div class="progress-fill ${t.health==="off_track"?"red":t.health==="at_risk"?"amber":""}" style="width:${g}%"></div></div>
      </div>
    </div>

    <button class="btn btn-soft btn-sm" style="width:100%;" data-action="open-project" data-project-id="${a(t.id)}">
      ${x("viewDetails")} ${v(c.lang==="ar"?"arrowLeft":"arrow",13)}
    </button>
  </article>`}function de(t,i,n,s=[]){const r=t.manager||(c.data?.users||[]).find(d=>d.id===t.managerId),o=i.filter(d=>d.status==="done").length,g=i.filter(d=>d.status==="in_progress").length,l=i.filter(ue).length;return`
    <div class="project-overview-panel" style="display:flex;flex-direction:column;gap:20px;">
      <!-- Stats Row -->
      <div class="metrics-grid">
        <div class="metric-card teal" style="padding:14px 18px;">
          <span class="metric-label">${e("إجمالي المهام","Total Tasks")}</span>
          <div class="metric-value">${i.length}</div>
          <span class="metric-note up">${o} ${x("done")}</span>
        </div>
        <div class="metric-card blue" style="padding:14px 18px;">
          <span class="metric-label">${e("قيد التنفيذ","In Progress")}</span>
          <div class="metric-value">${g}</div>
          <span class="metric-note">${e("عمل جارٍ","Active work")}</span>
        </div>
        <div class="metric-card ${l?"red":"teal"}" style="padding:14px 18px;">
          <span class="metric-label">${x("overdue")}</span>
          <div class="metric-value">${l}</div>
          <span class="metric-note ${l?"alert":"up"}">${l?e("تحتاج تدخلاً عاجلاً","Needs urgent action"):e("لا يوجد تأخير","On track")}</span>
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
            ${v("document",16)}
            ${e("نطاق وتفاصيل المشروع","Project Scope & Details")}
          </h3>
          <p style="color:var(--ink-soft);font-size:13px;line-height:1.7;margin-bottom:18px;">
            ${a(t.descriptionAr||t.descriptionEn||e("لا يوجد وصف مسجل لهذا المشروع حالياً.","No description available for this project."))}
          </p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--surface-soft);padding:14px;border-radius:10px;border:1px solid var(--line);">
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${x("client")}</span>
              <strong style="font-size:13px;color:var(--ink);">${a(e(t.clientAr,t.clientEn)||"—")}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${x("lifecycle")}</span>
              <strong style="font-size:13px;color:var(--ink);">${a(z(t.lifecycle))}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${x("startDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${_(t.startDate,!0)}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${x("dueDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${_(t.dueDate,!0)}</strong>
            </div>
          </div>
        </div>

        <!-- Right: Team & Leadership -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${v("users",16)}
            ${e("القيادة وفريق العمل","Leadership & Team")}
          </h3>

          <!-- Manager card -->
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:10px;margin-bottom:16px;background:var(--surface);">
            ${S(r)}
            <div style="flex:1;">
              <span style="font-size:10px;color:var(--teal);font-weight:700;text-transform:uppercase;">${x("manager")}</span>
              <strong style="font-size:13px;color:var(--ink);display:block;">${a(r?e(r.name,r.nameEn||r.name):"—")}</strong>
              <span style="font-size:11px;color:var(--muted);">${a(r?.email||"")}</span>
            </div>
          </div>

          <!-- Members list -->
          <span style="font-size:11px;color:var(--muted);margin-bottom:8px;display:block;">${e("أعضاء الفريق الداخلي:","Internal Team Members:")}</span>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;">
            ${n.map(d=>{const y=i.filter(f=>f.assigneeId===d.id).length;return`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${S(d,"mini-avatar")}
                    <div>
                      <strong style="display:block;font-size:12px;color:var(--ink);">${a(e(d.name,d.nameEn||d.name))}</strong>
                      <span style="font-size:10px;color:var(--muted);">${a(U(d))}</span>
                    </div>
                  </div>
                  <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${y} ${x("tasks")}</span>
                </div>
              `}).join("")}
          </div>

          ${s&&s.length>0?`
            <hr style="border:0;border-top:1px dashed var(--line);margin:14px 0 10px;" />
            <span style="font-size:11px;color:var(--teal);font-weight:bold;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
              ${v("globe",13)} ${e("الشركاء والمتعاونون الخارجيون:","External Partners & Collaborators:")}
            </span>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;">
              ${s.map(d=>{const y=i.filter(f=>(f.customFields?.externalAssignees||f.customFields?.external_assignees||[]).includes(d)).length;return`
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="color:var(--teal);display:inline-flex;align-items:center;">${v("globe",14)}</span>
                      <div>
                        <strong style="display:block;font-size:12px;color:var(--ink);">${a(d)}</strong>
                        <span style="font-size:10px;color:var(--muted);">${e("شريك / جهة خارجية","External Partner")}</span>
                      </div>
                    </div>
                    <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${y} ${x("tasks")}</span>
                  </div>
                `}).join("")}
            </div>
          `:""}
        </div>
      </div>
    </div>
  `}function le(){const t=ee(c.searches?.projects||"");let i=(c.data?.projects||[]).filter(s=>!s.deletedAt&&!s.deleted_at).filter(s=>!t||ee(`${s.nameAr||""} ${s.nameEn||""} ${s.code||""} ${s.clientAr||""} ${s.clientEn||""}`).includes(t));const n=c.projectSort||"default";return n==="alpha-asc"?i.sort((s,r)=>(e(s.nameAr,s.nameEn)||"").localeCompare(e(r.nameAr,r.nameEn)||"",c.lang==="ar"?"ar":"en")):n==="alpha-desc"?i.sort((s,r)=>(e(r.nameAr,r.nameEn)||"").localeCompare(e(s.nameAr,s.nameEn)||"",c.lang==="ar"?"ar":"en")):n==="progress-asc"?i.sort((s,r)=>(Number(s.progress)||0)-(Number(r.progress)||0)):n==="progress-desc"&&i.sort((s,r)=>(Number(r.progress)||0)-(Number(s.progress)||0)),`<div class="page-head"><div><p class="eyebrow">${e("المحفظة","PORTFOLIO")}</p><h1>${x("projects")}</h1><p>${e("كل مشروع في صورة واحدة: الحالة، الإنجاز، الفريق، والموعد التالي.","One view for every project: health, progress, team, and next deadline.")}</p></div><div class="page-actions">${A("create_projects")?`<button class="btn btn-primary" data-action="new-project">${v("plus",15)} ${x("addProject")}</button>`:""}</div></div><div class="view-toolbar"><div class="view-toolbar-start"><div class="search-box">${v("search",15)}<input data-search="projects" value="${a(c.searches?.projects||"")}" placeholder="${x("search")}" /></div><div class="sort-box"><span>${e("الترتيب:","Sort:")}</span><select id="sort-projects" class="select-compact" data-action="sort-projects"><option value="default" ${n==="default"?"selected":""}>${e("الافتراضي","Default")}</option><option value="alpha-asc" ${n==="alpha-asc"?"selected":""}>${e("أبجدياً (أ - ي)","Alphabetical (A - Z)")}</option><option value="alpha-desc" ${n==="alpha-desc"?"selected":""}>${e("أبجدياً (ي - أ)","Alphabetical (Z - A)")}</option><option value="progress-asc" ${n==="progress-asc"?"selected":""}>${e("نسبة الإنجاز (تصاعدي 0% ← 100%)","Progress (Low to High)")}</option><option value="progress-desc" ${n==="progress-desc"?"selected":""}>${e("نسبة الإنجاز (تنازلي 100% ← 0%)","Progress (High to Low)")}</option></select></div></div><div class="view-toolbar-end"><span class="mini-badge" style="padding:8px 10px;color:var(--ink-soft);background:var(--surface-soft)">${i.length} ${e("مشاريع","projects")}</span></div></div>${i.length?`<div class="project-cards">${i.map(re).join("")}</div>`:`<section class="panel"><div class="empty">${v("building",18)}<span>${x("noProjects")}</span></div></section>`}`}function we(){const t=c.data?.projects?.find(u=>u.id===c.activeProjectId&&!u.deletedAt&&!u.deleted_at);if(!t)return c.view="projects",le();const i=(c.data?.tasks||[]).filter(u=>u.projectId===t.id&&!u.deletedAt&&!u.deleted_at),{internalMembers:n,externalMembers:s}=F(t),r=c.projectTab||"tasks",o=c.projectMemberFilter||null,g=o?i.filter(u=>u.assigneeId===o||(u.customFields?.additionalAssignees||u.customFields?.additional_assignees||[]).includes(o)):i,l=o?c.data?.users?.find(u=>u.id===o):null;let d="";if(r==="overview")d=de(t,i,n,s);else if(r==="tasks"){const u=c.projectTaskSort||xe();d=`
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${x("projectTasks")} ${o?`<span style="font-size:12px;color:var(--teal);font-weight:normal;">(${e("مهام","Tasks of")}: ${a(e(l?.name,l?.nameEn||l?.name))})</span>`:""}</h2>
            <p class="panel-subtitle">${e("توزيع المهام حسب دورة العمل الحالية مرتبة تلقائياً بحسب تفضيل الترتيب.","Tasks grouped by current workflow state, automatically sorted.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${me(u,"sort-project-tasks")}
            ${o?`<button class="btn btn-ghost btn-sm" data-action="clear-member-filter" style="font-size:11px;">${v("close",12)} ${e("إلغاء الفلترة","Clear filter")}</button>`:""}
            ${A("create_tasks")?`<button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${a(t.id)}" title="${e("اضغط N للإضافة السريعة","Press N to add quickly")}">${v("plus",14)} ${x("addTask")} <kbd class="shortcut-kbd" style="margin-inline-start:4px;">N</kbd></button>`:""}
          </div>
        </div>
        ${he(g,u)}
      </div>
    `}else if(r==="timeline"){const{renderTimelinePanel:u}=window.__timelineExports||{};d=u?u(g,t):`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${e("المخطط الزمني والتقويم","Timeline & Calendar")}</h2></div></div>${ve(g)}</div>`}else if(r==="drawings"){const u=(c.data?.documents||[]).filter(m=>m.projectId===t.id&&!m.deletedAt),w=i.filter(m=>m.typeAr==="مخطط"||m.typeEn==="Drawing"||m.templateId),b=c.docTaskFilter||"all",D=b==="all"?u:u.filter(m=>m.taskId===b);d=`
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
                ${i.map(m=>`<option value="${a(m.id)}" ${b===m.id?"selected":""}>${a(e(m.titleAr,m.titleEn))}</option>`).join("")}
              </select>
            </div>
            ${A("create_tasks")?`
              <button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${a(t.id)}">
                ${v("plus",12)} ${e("إضافة مخرج / مخطط","Add Deliverable / Drawing")}
              </button>
            `:""}
          </div>
        </div>

        <!-- Section 1: Uploaded Files (Direct previews) -->
        <div style="margin-bottom:24px;">
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${v("document",14)} ${e("الملفات والمخططات المرفوعة","Uploaded Files & Blueprints")} (${D.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${e("اسم المخطط / الملف","Blueprint / File Name")}</th>
                  <th>${x("tasks")}</th>
                  <th>${e("الحالة","Status")}</th>
                  <th>${e("الحجم","Size")}</th>
                  <th>${e("تاريخ الرفع","Upload Date")}</th>
                  <th style="text-align:end;">${e("الإجراءات","Actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${D.length>0?D.map(m=>{const P=i.find(I=>I.id===m.taskId),C=m.size>1048576?(m.size/1048576).toFixed(1)+" MB":Math.round((m.size||0)/1024)+" KB";return`
                    <tr data-doc-id="${a(m.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${a(m.id)}">
                          <span style="color:var(--teal);background:var(--teal-soft);padding:6px;border-radius:6px;display:flex;">
                            ${v("document",15)}
                          </span>
                          <div>
                            <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(m.originalName)}">
                              ${a(m.originalName)}
                            </strong>
                            <span style="font-size:11px;color:var(--muted);">${a(m.mimeType||"application/octet-stream")}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        ${P?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${a(P.id)}">${a(e(P.titleAr,P.titleEn))}</span>`:"—"}
                      </td>
                      <td>
                        <span class="status-badge ${a(m.status||"draft")}" style="font-size:11px;">
                          ${a(z(m.status||"draft"))}
                        </span>
                      </td>
                      <td style="font-size:12px;color:var(--ink-soft);">${C}</td>
                      <td style="font-size:12px;color:var(--ink-soft);">${_(m.createdAt,!0)}</td>
                      <td style="text-align:end;">
                        <div style="display:inline-flex;align-items:center;gap:4px;">
                          <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${a(m.id)}" style="padding:5px;" title="${e("معاينة المخطط","Preview")}">
                            ${v("eye",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="copy-doc-link" data-doc-id="${a(m.id)}" style="padding:5px;color:var(--teal);" title="${e("نسخ رابط Google Drive","Copy Drive Link")}">
                            ${v("link",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${a(m.id)}" style="padding:5px;color:var(--blue);" title="${e("تحميل المخطط","Download")}">
                            ${v("download",14)}
                          </button>
                        </div>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                    <td colspan="6">
                      <div class="empty" style="padding:30px 10px;">
                        ${v("document",20)}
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
            ${v("checklist",14)} ${e("مخرجات المخططات المجدولة","Scheduled Drawing Tasks")} (${w.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${x("taskTitle")}</th>
                  <th>${x("taskType")}</th>
                  <th>${x("status")}</th>
                  <th>${x("progress")}</th>
                  <th>${x("assignee")}</th>
                </tr>
              </thead>
              <tbody>
                ${w.map(m=>`
                  <tr data-action="open-task" data-task-id="${a(m.id)}" style="cursor:pointer;" title="${e("انقر لعرض وتعديل المهمة ورفع المخططات","Click to open task and manage files")}">
                    <td><span class="table-title">${a(e(m.titleAr,m.titleEn))}</span><span class="table-sub">${a(m.templateId||"CUSTOM")}</span></td>
                    <td><span class="mini-badge badge-blue" style="font-size:10px;padding:3px 8px;">${a(e(m.typeAr,m.typeEn)||e("مخطط","Drawing"))}</span></td>
                    <td><span class="status-badge ${a(m.status)}">${a(z(m.status))}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;min-width:40px;">
                          <div style="height:100%;background:${m.status==="done"?"var(--green)":"var(--blue)"};width:${m.progress||0}%;"></div>
                        </div>
                        <span style="font-size:11px;font-weight:600;">${m.progress||0}%</span>
                      </div>
                    </td>
                    <td>${m.assignee?a(e(m.assignee.name,m.assignee.nameEn||m.assignee.name)):"—"}</td>
                  </tr>
                `).join("")||`<tr><td colspan="5"><div class="empty">${x("noTasks")}</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}else r==="activity"&&(d=`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${x("activity")}</h2><p class="panel-subtitle">${e("كل تغيير مهم يبقى قابلًا للمراجعة.","Every important change remains reviewable.")}</p></div></div>${ie(t.id)}</div>`);const y=t.manager||(c.data?.users||[]).find(u=>u.id===t.managerId),f=W(t.dueDate);return`
    <div class="project-hero">
      <div class="project-hero-copy">
        <button class="back-button" data-action="back-to-projects">${v(c.lang==="ar"?"arrow":"arrowLeft",15)}</button>
        <div>
          <p class="eyebrow">${a(t.code)} · ${t.demo?x("sampleData"):x("active")}</p>
          <h1>${a(e(t.nameAr,t.nameEn))}</h1>
          <p>${a(e(t.descriptionAr||t.clientAr,t.descriptionEn||t.clientEn))}</p>
          
          <div class="project-hero-meta">
            <span class="meta-chip">
              ${v("user",12)} 
              <strong>${x("manager")}:</strong> ${a(y?e(y.name,y.nameEn||y.name):"—")}
            </span>
            ${t.dueDate?`
              <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;">
                ${v("calendar",12)} ${_(t.dueDate,!0)}
                ${f}
              </span>
            `:""}
            <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;position:relative;">
              ${v("users",12)}
              <span style="font-size:11px;">${x("team")}:</span>
              ${ne(n,4,!0,s)}
            </span>
            <span class="status-badge ${a(t.health)}">${a(z(t.health))}</span>
          </div>
        </div>
      </div>
      <div class="project-hero-score">
        <strong>${Math.max(0,Math.min(100,Number(t.progress)||0))}%</strong>
        <span>${x("weightedProgress")}</span>
        ${A("edit_projects")||A("create_projects")||A("delete_projects")||A("view_reports")||L()?`
          <div style="position:relative;margin-top:11px;width:100%">
            <button class="btn btn-soft btn-sm" data-action="toggle-project-menu" style="width:100%">${v("more",15)} ${e("خيارات","Options")}</button>
            <div id="project-menu" class="dropdown-menu" style="display:none;position:absolute;top:100%;${c.lang==="ar"?"right:0;left:auto;":"left:0;right:auto;"};background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:100;min-width:220px;max-width:min(280px,calc(100vw - 36px));padding:5px;margin-top:5px;text-align:start">
              ${A("edit_projects")||L()?`<button class="menu-item" data-action="edit-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${v("edit",14)} ${x("edit")}</button>`:""}
              ${A("create_projects")||L()?`<button class="menu-item" data-action="clone-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${v("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>`:""}
              ${A("export_reports")||L()?`
                <button class="menu-item" data-action="export-project-pdf" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--brand-teal);font-weight:600;">
                  ${v("printer",14)} ${e("تقرير تنفيذي معتمد (PDF)","Executive Report (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project-client-pdf" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--ink);">
                  ${v("user",14)} ${e("تقرير تسليمات العميل (PDF)","Client Deliverables (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;">
                  ${v("document",14)} ${e("تصدير بيانات المهام (Excel)","Export Tasks (Excel)")}
                </button>
              `:""}
              ${A("delete_projects")||L()?`<button class="menu-item" data-action="delete-project" data-project-id="${a(t.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--red)">${v("trash",14)} ${e("حذف المشروع","Delete Project")}</button>`:""}
            </div>
          </div>
        `:""}
      </div>
    </div>

    <!-- Sub Navigation Tabs: 'تفاصيل' instead of 'overview' -->
    <div class="detail-tabs">
      <button class="detail-tab ${r==="tasks"?"active":""}" data-action="project-tab" data-tab="tasks">${x("tasks")}</button>
      <button class="detail-tab ${r==="overview"?"active":""}" data-action="project-tab" data-tab="overview">${e("تفاصيل","Details")}</button>
      <button class="detail-tab ${r==="timeline"?"active":""}" data-action="project-tab" data-tab="timeline">${e("المخطط الزمني والتقويم","Timeline & Calendar")}</button>
      <button class="detail-tab ${r==="drawings"?"active":""}" data-action="project-tab" data-tab="drawings">${x("drawings")}</button>
      <button class="detail-tab ${r==="activity"?"active":""}" data-action="project-tab" data-tab="activity">${x("activity")}</button>
    </div>
    
    ${d}
  `}function G(t=[]){const i=c.data?.users||[];return t.map(n=>{const s=i.find(r=>r.id===n)||{name:n,id:n};return`
      <span class="chip-item" data-uid="${a(n)}" style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:3px;padding-inline:6px 10px;font-size:12px;color:var(--ink);">
        ${S(s,"mini-avatar")}
        <span style="font-weight:500;">${a(e(s.name,s.nameEn||s.name))}</span>
        <button type="button" class="btn-remove-project-member" data-uid="${a(n)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:14px;line-height:1;margin-inline-start:4px;" title="${e("إزالة","Remove")}">×</button>
      </span>
    `}).join("")}function ke(t=null){!c.trashLoaded&&typeof window<"u"&&M("/api/trash",{silent:!0}).then(l=>{l&&(c.trash=Array.isArray(l)?l:l.trash||[...(l.projects||[]).map(d=>({...d,type:"project"})),...(l.tasks||[]).map(d=>({...d,type:"task"})),...(l.documents||[]).map(d=>({...d,type:"document"}))],c.trashLoaded=!0)}).catch(()=>{});const i=t?.code||q(),n=t?F(t).internalMembers.map(l=>l.id):[],s=n.length>0?n:[c.data?.user?.id].filter(Boolean),r=Y(i,t?.id),o=r.status==="success"?"var(--mint-strong)":r.status==="warning"?"var(--amber-strong)":"var(--red)",g=`
    <form id="project-form" data-project-id="${a(t?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${a(JSON.stringify(s))}" />

      <div class="form-grid">
        <!-- Section 1: Core Project Information -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:4px 0 6px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          ${v("building",14)} <span>${e("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>

        <div class="field full">
          <label>${x("nameAr")} *</label>
          <input name="nameAr" value="${a(t?.nameAr||"")}" placeholder="${e("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
        </div>
        <div class="field">
          <label>${x("nameEn")}</label>
          <input name="nameEn" value="${a(t?.nameEn||"")}" placeholder="Al Nakheel Villa — Interior Design" />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <label style="margin:0;">${x("projectCode")} *</label>
            <button type="button" id="btn-regenerate-code" style="background:none;border:none;font-size:11px;color:var(--teal);cursor:pointer;padding:0;display:inline-flex;align-items:center;gap:3px;" title="${e("توليد كود تسلسلي هندسي سنوي تلقائياً (معيار ISO DARC-YY-###)","Auto-generate annual ISO project code (DARC-YY-###)")}">
              <span style="display:inline-flex;align-items:center;">${v("refresh",12)}</span> <span>${e("توليد تلقائي (ISO)","Auto-generate (ISO)")}</span>
            </button>
          </div>
          <input name="code" id="project-code-input" value="${a(i)}" placeholder="DARC-26-001" autocomplete="off" required style="font-family:monospace;font-weight:700;text-transform:uppercase;" />
          <div id="project-code-feedback" style="font-size:11px;margin-top:4px;color:${o};display:flex;align-items:center;gap:4px;">
            ${a(r.message)}
          </div>
        </div>
        <div class="field full">
          <label>${x("client")}</label>
          <input name="clientAr" value="${a(t?.clientAr||"")}" placeholder="${e("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
        </div>

        <!-- Section 2: Management & Schedule -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${v("calendar",14)} <span>${e("الجدولة والإدارة","Management & Schedule")}</span>
        </div>

        <div class="field full">
          <label>${x("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${e("— بدون تحديد —","— Unassigned —")}</option>
            ${(c.data?.users||[]).map(l=>`<option value="${a(l.id)}" ${(t?t.managerId===l.id:c.data?.user?.id===l.id)?"selected":""}>${a(e(l.name,l.nameEn||l.name))}</option>`).join("")}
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
          <label>${x("startDate")}</label>
          <input type="date" name="startDate" value="${a((t?.startDate||"").split("T")[0])}" />
        </div>
        <div class="field">
          <label>${x("dueDate")}</label>
          <input type="date" name="dueDate" value="${a((t?.dueDate||"").split("T")[0])}" />
        </div>

        <!-- Section 3: Project Team Members -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            ${v("users",14)} <span>${e("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</span>
          </div>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${e("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>

        <div class="field full" style="position:relative;">
          <!-- الشارات المحددة حالياً (Pre-rendered for zero layout shift) -->
          <div id="project-members-chips-container" style="display:${s.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${G(s)}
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
          ${v("document",14)} <span>${e("نطاق المشروع والملاحظات","Scope & Notes")}</span>
        </div>

        <div class="field full">
          <label>${e("وصف ونطاق المشروع","Project Scope & Description")}</label>
          <textarea name="descriptionAr" placeholder="${e("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${a(t?.descriptionAr||"")}</textarea>
        </div>
      </div>

      <div class="modal-actions" style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:10px;margin-top:20px;">
        <div>
          ${t&&(A("delete_projects")||L())?`
            <button type="button" class="btn btn-ghost" data-action="delete-project" data-project-id="${a(t.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${e("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
              ${v("trash",14)} ${e("حذف المشروع","Delete Project")}
            </button>
          `:""}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="btn btn-ghost" data-action="close-modal">${x("cancel")}</button>
          <button type="submit" class="btn btn-primary">${v("check",14)} ${t?x("save"):x("create")}</button>
        </div>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=te(t?e("تعديل بيانات المشروع","Edit Project"):x("addProject"),e("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),g,"project"),setTimeout(()=>{const l=document.getElementById("project-member-search"),d=document.getElementById("project-member-dropdown"),y=document.getElementById("project-members-chips-container"),f=document.getElementById("project-members-input"),u=document.getElementById("project-manager-select");if(!l||!d||!y||!f)return;let w=[...s];function b(){y.innerHTML=G(w),y.style.display=w.length?"flex":"none",f.value=JSON.stringify(w),y.querySelectorAll(".btn-remove-project-member").forEach(k=>{k.addEventListener("click",p=>{p.stopPropagation();const $=k.dataset.uid;w=w.filter(h=>h!==$),b()})})}u&&u.addEventListener("change",()=>{const k=u.value;k&&!w.includes(k)&&(w.push(k),b())});function D(k=""){const p=k.toLowerCase().trim(),$=(c.data?.users||[]).filter(h=>!w.includes(h.id)&&(!p||h.name&&h.name.toLowerCase().includes(p)||h.nameEn&&h.nameEn.toLowerCase().includes(p)||h.email&&h.email.toLowerCase().includes(p)));$.length?(d.innerHTML=$.map(h=>`
          <div class="project-member-opt" data-uid="${a(h.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${S(h,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${a(e(h.name,h.nameEn||h.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${a(h.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${v("plus",11)} ${e("إضافة","Add")}</span>
          </div>
        `).join(""),d.querySelectorAll(".project-member-opt").forEach(h=>{h.addEventListener("mouseenter",()=>h.style.background="var(--surface-soft)"),h.addEventListener("mouseleave",()=>h.style.background="transparent"),h.addEventListener("click",()=>{const T=h.dataset.uid;T&&!w.includes(T)&&(w.push(T),b(),l.value="",d.style.display="none")})})):d.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${e("لا يوجد أعضاء مطابقون","No matching members")}</div>`,d.style.display="block"}l.addEventListener("focus",()=>D(l.value)),l.addEventListener("input",()=>D(l.value));const m=k=>{if(!l.isConnected){document.removeEventListener("click",m);return}!l.contains(k.target)&&!d.contains(k.target)&&(d.style.display="none")};document.addEventListener("click",m);const P=document.getElementById("project-code-input"),C=document.getElementById("project-code-feedback"),I=document.getElementById("btn-regenerate-code"),R=document.querySelector('#project-form button[type="submit"]');function N(){if(!P||!C)return;const k=P.value.trim().toUpperCase();P.value=k;const p=Y(k,t?.id);C.textContent=p.message,C.style.color=p.status==="success"?"var(--mint-strong)":p.status==="warning"?"var(--amber-strong)":"var(--red)",R&&(R.disabled=!p.valid)}P&&(P.addEventListener("input",N),P.addEventListener("blur",N)),I&&I.addEventListener("click",k=>{k.preventDefault(),P&&(P.value=q(),N())}),b()},50)}function je(t){const i=`
    <form id="clone-form" data-project-id="${a(t.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${e("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${a(e(t.nameAr,t.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${x("nameAr")}</label>
          <input name="nameAr" value="${a(t.nameAr)} (نسخة)" required />
        </div>
        <div class="field full">
          <label>${x("nameEn")}</label>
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
        <button type="button" class="btn btn-ghost" data-action="close-modal">${x("cancel")}</button>
        <button type="submit" class="btn btn-primary">${v("document",14)} ${e("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=te(e("استنساخ المشروع","Clone Project"),e("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),i,"clone");const n=document.getElementById("clone-form"),s=n.querySelector('input[name="cloneTasks"]'),r=n.querySelector('input[name="keepAssignees"]');s.addEventListener("change",o=>{r.disabled=!o.target.checked,o.target.checked||(r.checked=!1)}),n.addEventListener("submit",async o=>{o.preventDefault();const g=n.querySelector('button[type="submit"]');g.disabled=!0;try{const l={nameAr:n.nameAr.value,nameEn:n.nameEn.value,dueDate:n.dueDate.value,cloneTasks:n.cloneTasks.checked,keepAssignees:n.keepAssignees.checked,cloneMembers:n.cloneMembers.checked},d=await M(`/api/projects/${t.id}/clone`,{method:"POST",body:JSON.stringify(l)});be(),d?.project?.id&&(c.view="project-detail",c.activeProjectId=d.project.id),await ye(),E(e("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(l){E(l.message,!0),g.disabled=!1}})}function Pe(){const t=(c.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at);if(!t||!t.length){E(e("لا توجد بيانات لتصديرها.","No data to export."),!0);return}const i=O(),n=H(),s=11;let r="<table>";r+=`<tr><td colspan="${s}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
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
  </tr>`,t.forEach(o=>{const g=o.manager?e(o.manager.name,o.manager.nameEn||o.manager.name):"";r+=`<tr>
      <td>${a(j(o.code))}</td>
      <td>${a(j(o.nameAr))}</td>
      <td>${a(j(o.nameEn))}</td>
      <td>${a(j(e(o.clientAr,o.clientEn)))}</td>
      <td>${a(j(g))}</td>
      <td>${a(j(z(o.lifecycle)))}</td>
      <td>${a(j(z(o.health)))}</td>
      <td>${a(j(o.startDate||""))}</td>
      <td>${a(j(o.dueDate||""))}</td>
      <td>${o.progress||0}%</td>
      <td>${o.memberCount||0}</td>
    </tr>`}),r+="</table>",J(`DARC_Portfolio_Report_${new Date().toISOString().split("T")[0]}`,r),E(e("تم بدء تحميل تقرير المحفظة.","Portfolio report download started.")),M("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:e("تقرير حالة مشاريع المحفظة (Excel)","Portfolio Projects Report (Excel)"),count:t.length}})}).catch(()=>{})}function De(t){const i=(c.data?.projects||[]).find(f=>f.id===t&&!f.deletedAt&&!f.deleted_at);if(!i)return;const n=(c.data?.tasks||[]).filter(f=>f.projectId===t&&!f.deletedAt&&!f.deleted_at);if(!n.length){E(e("لا توجد مهام لهذا المشروع لتصديرها.","No tasks to export."),!0);return}const s=O(),r=c.data?.users||[],o=new Map(r.map(f=>[f.id,f]));function g(f){if(!f)return"—";const u=o.get(f);return u?e(u.name,u.nameEn||u.name):f}const l=H(),d=11;let y="<table>";y+=`<tr><td colspan="${d}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${s.logoUrl?`<img src="${a(s.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${a(s.displayName)}</span>
  </td></tr>`,y+=`<tr><td colspan="${d}" class="subtitle">${e("تقرير مهام ومخرجات المشروع:","Project Tasks & Deliverables Report:")} ${a(e(i.nameAr,i.nameEn))} (${a(i.code)})</td></tr>`,y+=`<tr><td colspan="${d}" class="meta">${e("العميل / المالك:","Client:")} ${a(e(i.clientAr,i.clientEn))||"—"} | ${e("تاريخ الإصدار:","Generated on:")} ${l}</td></tr>`,y+=`<tr><td colspan="${d}" style="border:none;"></td></tr>`,y+=`<tr class="header">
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
  </tr>`,n.forEach((f,u)=>{const w=f.templateId?f.templateId.replace("tpl-","#"):f.id?`#${f.id.slice(-6)}`:`#${u+1}`,b=g(f.assigneeId||f.assignee_id),D=g(f.reviewerId||f.reviewer_id),m=g(f.approverId||f.approver_id);y+=`<tr>
      <td style="text-align:center;font-weight:bold;">${a(j(w))}</td>
      <td>${a(j(f.titleAr))}</td>
      <td>${a(j(f.titleEn))}</td>
      <td>${a(j(e(f.categoryAr,f.categoryEn)))}</td>
      <td>${a(j(b))}</td>
      <td style="color:#0369a1;">${a(j(D))}</td>
      <td style="color:#047857;">${a(j(m))}</td>
      <td>${a(j(z(f.status)))}</td>
      <td>${a(j(f.startDate||""))}</td>
      <td>${a(j(f.dueDate||""))}</td>
      <td style="font-weight:bold;">${f.progress||0}%</td>
    </tr>`}),y+="</table>",J(`DARC_Project_${i.code}_${new Date().toISOString().split("T")[0]}`,y),E(e("تم بدء تحميل تقرير المهام.","Report download started.")),M("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:t,details:{title:e(`تقرير مهام مشروع: ${i.nameAr}`,`Project Tasks Report: ${i.nameEn||i.nameAr}`),taskCount:n.length}})}).catch(()=>{})}function ze(t,i=!1){const n=(c.data?.projects||[]).find(p=>p.id===t&&!p.deletedAt&&!p.deleted_at);if(!n)return;const s=(c.data?.tasks||[]).filter(p=>p.projectId===t&&!p.deletedAt&&!p.deleted_at);if(!s.length){E(e("لا توجد مهام لهذا المشروع لطباعة التقرير.","No tasks to print report."),!0);return}const r=O(),o=c.data?.users||[],g=new Map(o.map(p=>[p.id,p]));function l(p){if(!p)return"—";const $=g.get(p);return $?e($.name,$.nameEn||$.name):p}function d(p){if(!p?.dueDate||["done","completed","canceled"].includes(p.status))return!1;const $=X(p.dueDate);return $?$<new Date:!1}const y=s.length,f=s.filter(p=>["done","completed"].includes(p.status)).length,u=s.filter(p=>["review","approval"].includes(p.status)).length;s.filter(p=>p.status==="in_progress").length;const w=s.filter(p=>d(p)).length,b=new Date,D=H(b),m=ae(b),P=new Map;s.forEach(p=>{const $=e(p.categoryAr,p.categoryEn)||e(p.typeAr,p.typeEn)||e("عام","General"),h=P.get($)||{total:0,completed:0,weight:0,progressSum:0},T=Number(p.weight||1);h.total++,["done","completed"].includes(p.status)&&h.completed++,h.weight+=T,h.progressSum+=(p.progress||0)*T,P.set($,h)});const C=Array.from(P.entries()).map(([p,$])=>({name:p,percent:$.weight?Math.round($.progressSum/$.weight):0,completed:$.completed,total:$.total})),I=i?e("تقرير تسليمات ومخرجات المشروع للمالك والعميل","Client Deliverables & Milestone Brief"):e("تقرير الإنجاز التنفيذي والمخرجات والاعتمادات الهندسية","Official Executive Engineering & Deliverables Audit");i?e("ملخص رسمي لمخرجات ومخططات المشروع المعتمدة وتواريخ التسليم التعاقدية.","Official summary of approved architectural drawings, milestones, and deliverables."):e("بيان تفصيلي بمسار التنفيذ ومسؤوليات المراجعة والاعتماد لكافة مخرجات المشروع.","Detailed execution readout with review and approval sign-offs for all project assets.");const R=s.map((p,$)=>{const h=p.templateId?p.templateId.replace("tpl-","#"):p.id?`#${p.id.slice(-6)}`:`#${$+1}`,T=e(p.titleAr,p.titleEn),K=e(p.categoryAr,p.categoryEn)||e(p.typeAr,p.typeEn)||"—",Z=z(p.status),B=p.progress||0,Q=p.dueDate||"—";if(i)return`
        <tr>
          <td style="text-align:center;font-weight:bold;color:#475569;">${$+1}</td>
          <td style="text-align:center;font-weight:600;color:#0d6269;">${a(h)}</td>
          <td style="font-weight:600;">${a(T)}</td>
          <td style="text-align:center;">${a(K)}</td>
          <td style="text-align:center;"><span class="badge ${a(p.status)}">${a(Z)}</span></td>
          <td style="text-align:center;direction:ltr;">${a(Q)}</td>
          <td style="text-align:center;font-weight:bold;color:${B===100?"#0d6269":"#1e293b"};">${B}%</td>
        </tr>
      `;const pe=l(p.assigneeId||p.assignee_id),ce=l(p.reviewerId||p.reviewer_id),ge=l(p.approverId||p.approver_id);return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${$+1}</td>
        <td style="text-align:center;font-weight:600;color:#0d6269;">${a(h)}</td>
        <td style="font-weight:600;">${a(T)}</td>
        <td style="text-align:center;">${a(K)}</td>
        <td>${a(pe)}</td>
        <td style="color:#0369a1;font-weight:600;">${a(ce)}</td>
        <td style="color:#047857;font-weight:600;">${a(ge)}</td>
        <td style="text-align:center;"><span class="badge ${a(p.status)}">${a(Z)}</span></td>
        <td style="text-align:center;direction:ltr;">${a(Q)}</td>
        <td style="text-align:center;font-weight:bold;color:${B===100?"#0d6269":"#1e293b"};">${B}%</td>
      </tr>
    `}).join(""),N=`
    <!DOCTYPE html>
    <html lang="${c.lang}" dir="${c.lang==="ar"?"rtl":"ltr"}">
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
          text-align: ${c.lang==="ar"?"left":"right"};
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
          text-align: ${c.lang==="ar"?"right":"left"};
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
            <span style="display:inline-flex;align-items:center;gap:4px;">${v("close",12)} ${e("إغلاق","Close")}</span>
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
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${a(D)} - ${a(m)}</div>
          <div><strong>${e("حالة المشروع:","Project Status:")}</strong> ${a(z(n.lifecycle))} (${a(z(n.health))})</div>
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
          <span>${a(l(n.managerId))}</span>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${n.progress||0}%</div>
          <div class="kpi-label">${e("نسبة الإنجاز الإجمالية","Overall Progress")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#047857;">${f} / ${y}</div>
          <div class="kpi-label">${e("المخرجات المعتمدة","Approved Deliverables")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${u}</div>
          <div class="kpi-label">${e("قيد المراجعة والاعتماد","Under Review")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:${w>0?"#b91c1c":"#64748b"};">${w}</div>
          <div class="kpi-label">${e("المخرجات المتأخرة","Overdue Deliverables")}</div>
        </div>
      </div>

      ${C.length?`
        <div class="disc-section">
          <strong style="font-size:11px;color:#334155;">${e("مؤشرات الإنجاز بحسب التخصص الهندسي:","Engineering Discipline Progress Breakdown:")}</strong>
          <div class="disc-grid">
            ${C.map(p=>`
              <div class="disc-item">
                <div style="display:flex;justify-content:space-between;font-weight:600;">
                  <span>${a(p.name)}</span>
                  <span>${p.percent}% (${p.completed}/${p.total})</span>
                </div>
                <div class="disc-bar-bg">
                  <div class="disc-bar-fill" style="width:${p.percent}%;"></div>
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
          ${R}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">
          ${e("ختم المكتب الهندسي والاستشاري المعتمد","Official Engineering Consultancy Stamp")}
        </div>
        <div class="signature-box">
          <div class="signature-title">${e("مهندس ومدير المشروع","Project Manager")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${a(l(n.managerId))}</div>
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
        <div>${a(D)}</div>
      </footer>
    </body>
    </html>
  `,k=window.open("","_blank","width=1100,height=900");k?(k.document.open(),k.document.write(N),k.document.close()):V(N),E(e("تم تجهيز التقرير الرسمي للطباعة والتصدير PDF.","Executive report ready for Print / PDF export.")),M("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:t,details:{title:I,type:i?"client_pdf":"executive_pdf",taskCount:y}})}).catch(()=>{})}function Ae(){const t=(c.data?.projects||[]).filter(b=>!b.deletedAt&&!b.deleted_at);if(!t||!t.length){E(e("لا توجد مشاريع لتصدير التقرير.","No projects to export."),!0);return}const i=O(),n=new Date,s=H(n),r=ae(n),o=t.length,g=t.filter(b=>b.health==="on_track").length,l=t.filter(b=>b.health==="at_risk").length,d=t.filter(b=>b.health==="off_track").length,y=t.map((b,D)=>{const m=b.manager?e(b.manager.name,b.manager.nameEn||b.manager.name):"—";return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${D+1}</td>
        <td style="text-align:center;font-weight:700;color:#0d6269;">${a(b.code)}</td>
        <td style="font-weight:700;">${a(e(b.nameAr,b.nameEn))}</td>
        <td>${a(e(b.clientAr,b.clientEn))||"—"}</td>
        <td>${a(m)}</td>
        <td style="text-align:center;"><span class="badge ${a(b.lifecycle)}">${a(z(b.lifecycle))}</span></td>
        <td style="text-align:center;"><span class="badge ${a(b.health)}">${a(z(b.health))}</span></td>
        <td style="text-align:center;direction:ltr;">${a(b.startDate||"—")}</td>
        <td style="text-align:center;direction:ltr;">${a(b.dueDate||"—")}</td>
        <td style="text-align:center;font-weight:bold;color:${b.progress===100?"#0d6269":"#0f172a"};">${b.progress||0}%</td>
      </tr>
    `}).join(""),f=e("تقرير الأداء ومتابعة المشاريع للمحفظة الهندسية","Official Portfolio Projects Status & Operations Readout"),u=`
    <!DOCTYPE html>
    <html lang="${c.lang}" dir="${c.lang==="ar"?"rtl":"ltr"}">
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
        th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: ${c.lang==="ar"?"right":"left"}; vertical-align: middle; }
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
          <strong style="color:#0d6269;font-size:13px;">${a(f)}</strong>
          <div style="font-size:11px;color:#64748b;">${e("معاينة تقرير المحفظة جاهزة للطباعة أو الحفظ كـ PDF.","Portfolio report preview ready for print / save as PDF.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
          <button class="btn-toolbar-ghost" onclick="window.close()"><span style="display:inline-flex;align-items:center;gap:4px;">${v("close",12)} ${e("إغلاق","Close")}</span></button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${i.logoUrl?`<img src="${a(i.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />`:""}
          <h1 class="brand-title">${a(i.displayName)}</h1>
          <div style="font-size:11px;color:#64748b;">${e("الإدارة الهندسية وضبط الجودة والمشاريع","Engineering Operations & Project Portfolio Readout")}</div>
        </div>
        <div style="text-align:${c.lang==="ar"?"left":"right"};font-size:11px;color:#334155;line-height:1.6;">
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
          <div class="kpi-val" style="color:#166534;">${g}</div>
          <div class="kpi-label">${e("مشاريع تسير وفق الخطة","On Track Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${l}</div>
          <div class="kpi-label">${e("مشاريع تحت المراقبة (مخاطر)","At Risk Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#991b1b;">${d}</div>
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
  `,w=window.open("","_blank","width=1200,height=900");w?(w.document.open(),w.document.write(u),w.document.close()):V(u),E(e("تم تجهيز تقرير المحفظة للطباعة والتصدير PDF.","Portfolio report ready for Print / PDF export.")),M("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:f,type:"portfolio_pdf",count:o}})}).catch(()=>{})}function V(t){let i=document.getElementById("print-modal-overlay");i||(i=document.createElement("div"),i.id="print-modal-overlay",i.style.position="fixed",i.style.inset="0",i.style.zIndex="1400",i.style.background="rgba(0, 0, 0, 0.75)",i.style.backdropFilter="blur(4px)",i.style.display="flex",i.style.flexDirection="column",i.style.alignItems="center",i.style.justifyContent="center",i.style.padding="15px",document.body.appendChild(i)),i.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${e("معاينة التقرير الرسمي المعتمد (PDF Preview)","Official Approved Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-iframe" style="display:flex;align-items:center;gap:6px;">
            ${v("printer",14)} ${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-print-modal">${v("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${a(t)}"></iframe>
      </div>
    </div>
  `,i.style.display="flex";const n=()=>{i.style.display="none",i.innerHTML="",window.removeEventListener("keydown",s)},s=r=>{r.key==="Escape"&&n()};window.addEventListener("keydown",s),document.getElementById("btn-close-print-modal")?.addEventListener("click",n),document.getElementById("btn-print-iframe")?.addEventListener("click",()=>{const r=document.getElementById("print-preview-iframe");r&&r.contentWindow&&(r.contentWindow.focus(),r.contentWindow.print())})}export{je as a,De as i,Pe as n,ke as o,ze as r,Se as s,Ae as t};
