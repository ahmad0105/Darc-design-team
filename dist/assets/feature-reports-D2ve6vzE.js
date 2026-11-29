import{t as ee}from"./rolldown-runtime-BQ-_32WO.js";import{Dt as te,Ft as y,Ht as f,Ot as O,Pt as A,St as C,Wt as $,X as ae,Z as z,_t as o,at as F,ct as B,dt as I,et as e,ft as U,it as u,kt as h,lt as W,tt as R,yt as M}from"./core-dragdrop-DqbgUbZ9.js";var he=ee({computeDisciplinesBreakdown:()=>Z,computeTeamWorkload:()=>Q,exportDisciplinesExcel:()=>de,exportDrawingsExcel:()=>ge,exportRisksExcel:()=>pe,exportTeamWorkloadExcel:()=>ce,getDaysOverdue:()=>U,getDisciplineIcon:()=>K,getReportFilteredTasks:()=>_,renderReports:()=>se});function K(d="",g=15){const a=String(d).toLowerCase();return a.includes("معمار")||a.includes("arch")?o("building",g):a.includes("كهرب")||a.includes("elect")?o("zap",g):a.includes("سباك")||a.includes("صحي")||a.includes("plumb")?o("droplet",g):a.includes("تكييف")||a.includes("hvac")||a.includes("ميكانيك")?o("thermometer",g):a.includes("إنشائ")||a.includes("انشائ")||a.includes("struct")?o("layers",g):a.includes("ديكور")||a.includes("داخل")||a.includes("interior")?o("armchair",g):a.includes("3d")||a.includes("رندر")||a.includes("visual")?o("palette",g):a.includes("كميات")||a.includes("boq")||a.includes("quantity")?o("chart",g):a.includes("حريق")||a.includes("fire")?o("flame",g):o("compass",g)}function _(d=[],g="all",a="all"){let r=g==="all"?d:d.filter(c=>c.projectId===g);const s=new Date;if(a==="month"){const c=new Date(s.getFullYear(),s.getMonth(),1);r=r.filter(n=>{const i=n.dueDate?new Date(n.dueDate):n.updatedAt?new Date(n.updatedAt):null;return i&&i>=c})}else if(a==="quarter"){const c=Math.floor(s.getMonth()/3)*3,n=new Date(s.getFullYear(),c,1);r=r.filter(i=>{const t=i.dueDate?new Date(i.dueDate):i.updatedAt?new Date(i.updatedAt):null;return t&&t>=n})}else a==="critical"&&(r=r.filter(c=>C(c)||c.priority==="urgent"||c.status==="blocked"));return r}function Z(d=[]){const g=new Map;return d.forEach(a=>{const r=(($.lang==="ar"?a.categoryAr:a.categoryEn)||e(a.typeAr||"معماري",a.typeEn||"Architectural")).trim(),s=g.get(r)||{name:r,weight:0,progress:0,total:0,done:0,overdue:0},c=Number(a.weight||1);s.weight+=c,s.progress+=(a.progress||0)*c,s.total++,["done","completed"].includes(a.status)&&s.done++,C(a)&&s.overdue++,g.set(r,s)}),[...g.values()].map(a=>({...a,percentage:a.weight?Math.round(a.progress/a.weight):0})).sort((a,r)=>r.total-a.total)}function Q(d=[],g=[]){const a=new Map;return d.forEach(r=>{const s=new Set;r.assigneeId&&s.add(r.assigneeId),r.assignee_id&&s.add(r.assignee_id);const c=r.customFields?.additionalAssignees||r.customFields?.additional_assignees||r.custom_fields?.additionalAssignees||r.custom_fields?.additional_assignees;Array.isArray(c)&&c.forEach(n=>{n&&s.add(n)}),s.forEach(n=>{const i=a.get(n);i?i.push(r):a.set(n,[r])})}),g.filter(r=>r.status!=="inactive").map(r=>{const s=a.get(r.id)||[],c=s.filter(x=>["done","completed"].includes(x.status)).length,n=s.filter(x=>["in_progress","review","approval"].includes(x.status)).length,i=s.filter(C).length,t=s.reduce((x,D)=>x+Number(D.weight||1),0),l=s.reduce((x,D)=>x+(D.progress||0)*Number(D.weight||1),0),p=t?Math.round(l/t):0;let m="optimal",b=e("متزن","Optimal");return n===0&&s.length===0?(m="idle",b=e("متاح","Available")):n>7||i>=2?(m="critical",b=e("ضغط حرج","Critical Overload")):n>4&&(m="high",b=e("حمولة مرتفعة","High Load")),{user:r,total:s.length,done:c,active:n,overdue:i,progress:p,capacity:m,capacityLabel:b}}).sort((r,s)=>s.active-r.active||s.overdue-r.overdue)}function se(){const{projects:d=[],tasks:g=[],users:a=[],documents:r=[]}=$.data||{},s=z("export_reports")||M(),c=$.reportProjectFilter||"all",n=$.reportTimeframe||"all",i=$.reportsTab||"overview",t=c==="all"?d:d.filter(v=>v.id===c),l=_(g,c,n),p=l.reduce((v,j)=>v+Number(j.weight||1),0),m=p?Math.round(l.reduce((v,j)=>v+(j.progress||0)*Number(j.weight||1),0)/p):0,b=l.filter(v=>["done","completed"].includes(v.status)).length,x=l.filter(v=>v.status==="in_progress").length,D=l.filter(v=>["review","approval"].includes(v.status)).length,S=l.filter(C),w=S.length,N=l.filter(v=>v.status==="blocked").length,T=t.filter(v=>v.health==="on_track").length,V=t.filter(v=>v.health==="at_risk").length,P=t.filter(v=>v.health==="off_track").length,H=t.filter(v=>v.lifecycle==="completed"||v.progress===100).length,L=l.length?Math.max(0,Math.min(100,Math.round((l.length-w)/l.length*100))):100,E=c==="all"?(r||[]).filter(v=>!v.deletedAt):(r||[]).filter(v=>v.projectId===c&&!v.deletedAt),q=E.filter(v=>v.status==="approved").length,k=Z(l),X=Q(l,a),G=k[0]?.name||e("معماري","Architectural"),Y=[...t].sort((v,j)=>(j.progress||0)-(v.progress||0))[0],J=[...t].filter(v=>v.lifecycle==="active").sort((v,j)=>(v.progress||0)-(j.progress||0))[0];return`
    <!-- Page Header with Actions -->
    <div class="page-head report-page-head">
      <div>
        <p class="eyebrow">${e("الرقابة والذكاء التنفيذي","EXECUTIVE INTELLIGENCE & AUDIT")}</p>
        <h1>${y("reports")}</h1>
        <p>${e("تحليلات شاملة للمحفظة الهندسية: الإنجاز الموزون، كفاءة الأقسام، ضغط الفريق، ومؤشرات المخاطر.","Comprehensive engineering portfolio readout: weighted progress, discipline efficiency, team capacity, and risk indicators.")}</p>
      </div>
      <div class="page-actions report-actions">
        ${s?`
          <div class="report-action-buttons">
            <button class="btn btn-primary btn-report-action" data-action="print-portfolio-pdf">
              ${o("printer",15)} <span>${e("تقرير المحفظة الرسمي (PDF)","Official Portfolio Report (PDF)")}</span>
            </button>
            <button class="btn btn-soft btn-report-action" data-action="export-csv">
              ${o("document",15)} <span>${e("تصدير بيانات Excel","Export Excel Data")}</span>
            </button>
          </div>
        `:""}
      </div>
    </div>

    <!-- Filter Toolbar & Horizon Selector -->
    <div class="view-toolbar report-toolbar">
      <div class="view-toolbar-start report-toolbar-start">
        <!-- Project Scope Dropdown -->
        <div class="report-filter-item">
          <span class="report-filter-label">
            ${o("building",13)} ${e("المشروع:","Project:")}
          </span>
          <select class="select-compact report-select" data-action="filter-report-project">
            <option value="all" ${c==="all"?"selected":""}>${e("— كافة مشاريع المحفظة —","— All Portfolio Projects —")}</option>
            ${d.map(v=>`
              <option value="${u(v.id)}" ${c===v.id?"selected":""}>
                ${u(v.code)} · ${u(e(v.nameAr,v.nameEn))}
              </option>
            `).join("")}
          </select>
        </div>

        <!-- Timeframe / Horizon Dropdown -->
        <div class="report-filter-item">
          <span class="report-filter-label">
            ${o("calendar",13)} ${e("الفترة:","Period:")}
          </span>
          <select class="select-compact report-select" data-action="filter-report-timeframe">
            <option value="all" ${n==="all"?"selected":""}>${e("كافة الفترات والمراحل","All Milestones & Time")}</option>
            <option value="month" ${n==="month"?"selected":""}>${e("الشهر الحالي","Current Month")}</option>
            <option value="quarter" ${n==="quarter"?"selected":""}>${e("الربع السنوي الحالي (Q)","Current Quarter")}</option>
            <option value="critical" ${n==="critical"?"selected":""}>${e("المهام والمشاريع الحرجة فقط","Critical Focus Only")}</option>
          </select>
        </div>
      </div>

      <div class="view-toolbar-end report-toolbar-end">
        <span class="mini-badge report-badge-count">
          ${o("target",12)} ${t.length} ${e("مشاريع مشمولة","projects analyzed")} · ${l.length} ${e("مهمة","tasks")}
        </span>
      </div>
    </div>

    <!-- Report Perspectives Navigation Tabs -->
    <div class="detail-tabs report-tabs" style="margin-bottom:20px;">
      <button class="detail-tab ${i==="overview"?"active":""}" data-action="report-tab" data-tab="overview">
        ${o("chart",15)} <span>${e("النظرة التنفيذية ومؤشرات الأداء","Executive KPI Overview")}</span>
      </button>
      <button class="detail-tab ${i==="disciplines"?"active":""}" data-action="report-tab" data-tab="disciplines">
        ${o("layers",15)} <span>${e("تحليل الأقسام والتخصصات","Disciplines & Deliverables")}</span>
      </button>
      <button class="detail-tab ${i==="team"?"active":""}" data-action="report-tab" data-tab="team">
        ${o("users",15)} <span>${e("أداء وحمولة فريق العمل","Team Workload & Capacity")}</span>
      </button>
      <button class="detail-tab ${i==="risks"?"active":""}" data-action="report-tab" data-tab="risks">
        ${o("alert",15)} <span>${e("مصفوفة المخاطر والانحراف","Risk & Delay Matrix")}</span>
        ${w>0?`<span class="badge badge-red" style="padding:1px 5px;font-size:10px;margin-inline-start:4px;">${w}</span>`:""}
      </button>
      <button class="detail-tab ${i==="drawings"?"active":""}" data-action="report-tab" data-tab="drawings">
        ${o("document",15)} <span>${e("المخططات والاعتمادات","Drawings & Submittals")}</span>
      </button>
    </div>

    <!-- Tab Content Body -->
    ${i==="overview"?re({filteredProjects:t,filteredTasks:l,totalWeight:p,weightedProgress:m,completedTasksCount:b,inProgressTasksCount:x,inReviewTasksCount:D,overdueTasksCount:w,blockedTasksCount:N,onTrackProjectsCount:T,atRiskProjectsCount:V,offTrackProjectsCount:P,completedProjectsCount:H,onTimeRate:L,approvedDocsCount:q,filteredDocs:E,disciplines:k,highestDiscipline:G,highestProject:Y,lowestProject:J}):""}

    ${i==="disciplines"?ie(k,l.length):""}
    ${i==="team"?ne(X,l.length):""}
    ${i==="risks"?le(S,t,N):""}
    ${i==="drawings"?oe(E,t):""}
  `}function re(d){const{filteredProjects:g,filteredTasks:a,weightedProgress:r,completedTasksCount:s,inProgressTasksCount:c,inReviewTasksCount:n,overdueTasksCount:i,blockedTasksCount:t,onTrackProjectsCount:l,atRiskProjectsCount:p,offTrackProjectsCount:m,completedProjectsCount:b,onTimeRate:x,approvedDocsCount:D,filteredDocs:S,disciplines:w,highestDiscipline:N,highestProject:T,lowestProject:V}=d,P=g.length||1,H=Math.round(l/P*100),L=Math.round(p/P*100),E=Math.round(m/P*100),q=Math.round(b/P*100);return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- 1. Executive KPIs Grid -->
      <div class="metrics-grid" style="margin-bottom:0;">
        <article class="metric-card teal">
          <div class="metric-top">
            <span class="metric-label">${e("الإنجاز الموزون العام","Weighted Portfolio Progress")}</span>
            <span class="metric-icon">${o("chart",16)}</span>
          </div>
          <div class="metric-value">${r}%</div>
          <span class="metric-note up" style="display:inline-flex;align-items:center;gap:4px;">${o("check",12)} ${s} ${e("مهام مكتملة","tasks done")} (${a.length} ${e("إجمالي","total")})</span>
        </article>

        <article class="metric-card blue">
          <div class="metric-top">
            <span class="metric-label">${e("معدل الالتزام الزمني","On-Time Schedule Adherence")}</span>
            <span class="metric-icon">${o("clock",16)}</span>
          </div>
          <div class="metric-value">${x}%</div>
          <span class="metric-note ${x>=80?"up":"alert"}">${x>=80?e("وتيرة تسليم مستقرة","Healthy delivery pace"):e("تراجع في وتيرة التسليم","Pace needs correction")}</span>
        </article>

        <article class="metric-card ${i>0?"red":"teal"}">
          <div class="metric-top">
            <span class="metric-label">${e("المهام المتأخرة والحرجة","Critical & Overdue Tasks")}</span>
            <span class="metric-icon">${o(i>0?"alert":"check",16)}</span>
          </div>
          <div class="metric-value">${i}</div>
          <span class="metric-note ${i>0?"alert":"up"}">${i>0?e("تتطلب تدخلاً ومتابعة","Immediate escalation needed"):e("لا يوجد تأخير حرج","Zero critical delays")}</span>
        </article>

        <article class="metric-card amber">
          <div class="metric-top">
            <span class="metric-label">${e("المخططات المعتمدة","Approved Deliverables")}</span>
            <span class="metric-icon">${o("document",16)}</span>
          </div>
          <div class="metric-value">${D}</div>
          <span class="metric-note" style="display:inline-flex;align-items:center;gap:4px;">${o("document",12)} ${S.length} ${e("ملف ومخطط مرفوع","total uploaded documents")}</span>
        </article>
      </div>

      <!-- 2. Smart Executive Summary & Highlights -->
      <section class="panel" style="background:linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);padding:20px;border:1px solid var(--line);">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="report-kpi-icon-pill" style="width:36px;height:36px;border-radius:10px;background:var(--mint);color:var(--teal);display:grid;place-items:center;flex-shrink:0;">${o("sparkles",18)}</span>
            <div>
              <h3 style="margin:0;font-size:15px;color:var(--ink);">${e("الملخص التحليلي التنفيذي","Executive Operations & Health Summary")}</h3>
              <p style="margin:2px 0 0;font-size:12px;color:var(--ink-soft);">${e("قراءة ذكية لحركة المحفظة وجاهزية المخرجات ومكامن التباطؤ.","Automated synthesis of deliverable flow, velocity, and bottlenecks.")}</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge ${r>=70?"badge-teal":r>=40?"badge-amber":"badge-red"}" style="font-size:12px;font-weight:700;padding:4px 10px;display:inline-flex;align-items:center;gap:5px;">
              <span class="report-status-dot" style="width:7px;height:7px;border-radius:50%;background:currentColor;"></span>
              ${r>=70?e("حالة المحفظة: ممتازة","Status: Excellent"):r>=40?e("حالة المحفظة: تحتاج متابعة","Status: Needs Attention"):e("حالة المحفظة: حرجة","Status: Critical")}
            </span>
          </div>
        </div>

        <div style="margin-top:16px;display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 250px), 1fr));gap:14px;">
          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${o("trendingUp",12)} ${e("المشروع الأكثر تقدماً","Top Progressing Project")}</span>
            <strong style="font-size:13px;color:var(--ink);display:block;">${u(T?e(T.nameAr,T.nameEn):"—")}</strong>
            <span style="font-size:11px;color:var(--brand-teal);font-weight:bold;">${T?`${T.progress}% ${e("إنجاز","completed")}`:""}</span>
          </div>

          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${o("building",12)} ${e("التخصص الأكبر حجماً","Largest Active Discipline")}</span>
            <strong style="font-size:13px;color:var(--ink);display:block;">${u(N)}</strong>
            <span style="font-size:11px;color:var(--ink-soft);">${w[0]?`${w[0].total} ${e("مهمة ومخرج مسجل","deliverables registered")}`:""}</span>
          </div>

          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${o("alert",12)} ${e("أولويات تحتاج انتباهك","Critical Attention Need")}</span>
            <strong style="font-size:13px;color:${i>0?"var(--red)":"var(--teal)"};display:block;">
              ${i>0?`${i} ${e("مهام تجاوزت موعد التسليم","tasks overdue")}`:e("جميع المواعيد منتظمة ومستقرة","All schedules on track")}
            </strong>
            <span style="font-size:11px;color:var(--ink-soft);">${t>0?`${t} ${e("مهام بانتظار فك الحجب","blocked tasks")}`:e("لا توجد مهام محجوبة","Zero blockers")}</span>
          </div>
        </div>
      </section>

      <!-- 3. Portfolio Distribution & Discipline Breakdown Panels -->
      <div class="report-grid">
        <!-- Left: Disciplines Progress Bars -->
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">${e("الإنجاز الموزون حسب التخصص الهندسي","Progress by Engineering Discipline")}</h2>
              <p class="panel-subtitle">${e("نسبة الإنجاز الموزونة لكل تخصص ومخرجاته الهندسية.","Weighted completion for each engineering discipline.")}</p>
            </div>
            <span class="status-badge on_track">${r}%</span>
          </div>
          <div class="report-bars">
            ${w.length?w.map(k=>`
              <div class="report-bar-row">
                <span title="${u(k.name)}" style="display:flex;align-items:center;gap:6px;min-width:0;">
                  <span style="flex-shrink:0;">${K(k.name)}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u(k.name)}</span>
                </span>
                <div class="report-bar-track" title="${k.percentage}%">
                  <div class="report-bar-fill" style="width:${k.percentage}%;"></div>
                </div>
                <strong>${k.percentage}%</strong>
              </div>
            `).join(""):`<div class="empty">${y("noTasks")}</div>`}
          </div>
        </section>

        <!-- Right: Portfolio Health & Workload Pulse -->
        <div class="stack">
          <!-- Portfolio Health Distribution -->
          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">${e("صحة وتوزيع المحفظة","Portfolio Health Breakdown")}</h2>
                <p class="panel-subtitle">${e("توزيع المشاريع حسب مسار التنفيذ والمخاطر.","Project health status breakdown.")}</p>
              </div>
              <span class="mini-badge" style="font-size:10px;">${g.length} ${e("مشاريع","projects")}</span>
            </div>

            <!-- Visual Multi-segment Distribution Bar -->
            <div style="margin:8px 0 16px;">
              <div style="display:flex;height:10px;border-radius:6px;overflow:hidden;background:var(--line);">
                <div style="width:${H}%;background:var(--mint-strong);" title="${e("على المسار","On Track")}: ${l}"></div>
                <div style="width:${L}%;background:var(--amber);" title="${e("يحتاج انتباه","At Risk")}: ${p}"></div>
                <div style="width:${E}%;background:var(--red);" title="${e("متأخر","Off Track")}: ${m}"></div>
                <div style="width:${q}%;background:var(--teal);" title="${e("مكتمل","Completed")}: ${b}"></div>
              </div>
            </div>

            <div class="report-stat-list">
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--mint-strong);"></span>
                  ${y("onTrack")}
                </span>
                <strong style="color:var(--mint-strong)">${l}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--amber);"></span>
                  ${y("atRisk")}
                </span>
                <strong style="color:var(--amber)">${p}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);"></span>
                  ${y("offTrack")}
                </span>
                <strong style="color:var(--red)">${m}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--teal);"></span>
                  ${y("completed")}
                </span>
                <strong style="color:var(--teal)">${b}</strong>
              </div>
            </div>
          </section>

          <!-- Task Workflow Phases Pulse -->
          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">${e("مراحل دورة عمل المهام","Task Workflow Stages")}</h2>
                <p class="panel-subtitle">${e("توزيع المهام النشطة حسب الحالة التشغيلية.","Active task distribution by stage.")}</p>
              </div>
            </div>
            <div class="report-stat-list">
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--blue);flex-shrink:0;"></span>${e("قيد التنفيذ النشط","In Progress")}</span>
                <strong style="color:var(--blue)">${c}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--amber);flex-shrink:0;"></span>${e("قيد المراجعة والاعتماد","Under Review & Approval")}</span>
                <strong style="color:var(--amber)">${n}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--mint-strong);flex-shrink:0;"></span>${e("مهام مكتملة","Completed")}</span>
                <strong style="color:var(--mint-strong)">${s}</strong>
              </div>
              ${t>0?`
                <div class="report-stat">
                  <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);flex-shrink:0;"></span>${e("مهام متوقفة / محجوبة","Blocked Tasks")}</span>
                  <strong style="color:var(--red)">${t}</strong>
                </div>
              `:""}
            </div>
          </section>
        </div>
      </div>
    </div>
  `}function ie(d,g){return`
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${e("التحليل التفصيلي للأقسام والتخصصات الهندسية","Engineering Disciplines & Deliverables Breakdown")}</h2>
          <p class="panel-subtitle">${e("إحصائيات الإنجاز والوزن التراكمي ومخرجات كل قسم تخصصي في المحفظة.","Detailed progress, weighted impact, and deliverable health for every discipline.")}</p>
        </div>
        <button class="btn btn-soft btn-sm" data-action="export-disciplines-excel">
          ${o("document",14)} ${e("تصدير التخصصات (Excel)","Export Disciplines (Excel)")}
        </button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>${e("التخصص الهندسي","Engineering Discipline")}</th>
              <th>${e("إجمالي المخرجات","Total Deliverables")}</th>
              <th>${e("المكتمل","Done")}</th>
              <th>${e("نسبة الإنجاز","Completion Rate")}</th>
              <th>${e("الوزن النسبي","Weight Share")}</th>
              <th>${e("الحالة","Discipline Health")}</th>
            </tr>
          </thead>
          <tbody>
            ${d.length?d.map(a=>{const r=g?Math.round(a.total/g*100):0,s=a.overdue===0&&a.percentage>=50,c=a.overdue>0;return`
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="discipline-icon-badge" style="width:32px;height:32px;border-radius:8px;background:var(--mint);color:var(--teal);display:grid;place-items:center;flex-shrink:0;">
                        ${K(a.name,16)}
                      </span>
                      <div>
                        <strong style="font-size:13px;color:var(--ink);display:block;">${u(a.name)}</strong>
                        <span style="font-size:11px;color:var(--muted);">${a.total} ${e("مخرج مسجل","deliverables")}</span>
                      </div>
                    </div>
                  </td>
                  <td style="font-weight:700;font-size:13px;">${a.total}</td>
                  <td style="color:var(--mint-strong);font-weight:700;">${a.done}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px;min-width:140px;">
                      <div style="flex:1;height:6px;background:var(--line);border-radius:3px;overflow:hidden;">
                        <div style="height:100%;width:${a.percentage}%;background:${a.percentage===100?"var(--mint-strong)":"var(--brand-teal)"};"></div>
                      </div>
                      <strong style="font-size:12px;">${a.percentage}%</strong>
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${r}%</td>
                  <td>
                    <span class="badge ${c?"badge-red":s?"badge-teal":"badge-amber"}" style="font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
                      ${c?`${o("alert",12)} ${a.overdue} ${e("متأخرة","overdue")}`:s?`${o("check",12)} ${e("ممتاز","On Track")}`:`${o("clock",12)} ${e("جارٍ التنفيذ","Active")}`}
                    </span>
                  </td>
                </tr>
              `}).join(""):`
              <tr>
                <td colspan="6"><div class="empty">${y("noTasks")}</div></td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `}function ne(d,g){return`
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${e("مصفوفة كفاءة وضغط فريق العمل","Team Capacity & Workload Matrix")}</h2>
          <p class="panel-subtitle">${e("توزيع المهام النشطة، المكتملة، والمتأخرة ومعدل الضغط لكل عضو في الفريق.","Active tasks, completion rate, and workload pressure indicator for each team member.")}</p>
        </div>
        <button class="btn btn-soft btn-sm" data-action="export-team-workload-excel">
          ${o("document",14)} ${e("تصدير حمولة الفريق (Excel)","Export Team Load (Excel)")}
        </button>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>${e("عضو الفريق","Team Member")}</th>
              <th>${e("المسمى / الدور","Role")}</th>
              <th>${e("المهام النشطة","Active Load")}</th>
              <th>${e("المكتملة","Completed")}</th>
              <th>${e("المتأخرة","Overdue")}</th>
              <th>${e("نسبة الإنجاز","Progress %")}</th>
              <th>${e("مستوى الحمولة","Capacity Status")}</th>
            </tr>
          </thead>
          <tbody>
            ${d.length?d.map(a=>{const r=a.user,s=a.capacity==="idle"?`<span class="badge" style="background:var(--surface-soft);color:var(--ink-soft);border:1px solid var(--line);display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--mint-strong);"></span>${e("متاح للمهام","Available")}</span>`:a.capacity==="optimal"?`<span class="badge badge-teal" style="display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--teal);"></span>${e("حمولة متزنة","Balanced")}</span>`:a.capacity==="high"?`<span class="badge badge-amber" style="display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--amber);"></span>${e("حمولة مرتفعة","High Load")}</span>`:`<span class="badge badge-red" style="display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--red);"></span>${e("عبء حرج / تأخير","Overloaded")}</span>`;return`
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      ${ae(r,"mini-avatar")}
                      <div>
                        <strong style="font-size:13px;color:var(--ink);display:block;">${u(e(r.name,r.nameEn||r.name))}</strong>
                        <span style="font-size:11px;color:var(--muted);">${u(r.email||"")}</span>
                      </div>
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${u(te(r))}</td>
                  <td style="font-weight:700;font-size:13px;color:var(--blue);">${a.active}</td>
                  <td style="font-weight:700;font-size:13px;color:var(--mint-strong);">${a.done}</td>
                  <td style="font-weight:700;font-size:13px;color:${a.overdue>0?"var(--red)":"var(--muted)"};">${a.overdue}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px;min-width:100px;">
                      <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;">
                        <div style="height:100%;width:${a.progress}%;background:var(--teal);"></div>
                      </div>
                      <span style="font-size:11px;font-weight:700;">${a.progress}%</span>
                    </div>
                  </td>
                  <td>${s}</td>
                </tr>
              `}).join(""):`
              <tr>
                <td colspan="7"><div class="empty">${e("لا يوجد أعضاء مسجلون","No members found")}</div></td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `}function le(d,g,a){const r=g.filter(s=>s.health==="at_risk"||s.health==="off_track");return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- Overdue Tasks Register -->
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="panel-title" style="color:var(--red);display:flex;align-items:center;gap:6px;">
              ${o("alert",16)} ${e("سجل المهام المتأخرة والحرجة","Overdue & Critical Tasks Register")} (${d.length})
            </h2>
            <p class="panel-subtitle">${e("قائمة بالمهام التي تجاوزت تاريخ التسليم المعتمد وتتطلب اتخاذ إجراء إداري فوري.","List of tasks past approved deadline requiring immediate managerial intervention.")}</p>
          </div>
          <button class="btn btn-soft btn-sm" data-action="export-risks-excel">
            ${o("document",14)} ${e("تصدير قائمة المخاطر (Excel)","Export Risks (Excel)")}
          </button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${e("اسم المهمة / المخرج","Task / Deliverable")}</th>
                <th>${e("المشروع","Project")}</th>
                <th>${e("المسؤول / المكلف","Assignee")}</th>
                <th>${e("الأولوية","Priority")}</th>
                <th>${e("تاريخ الاستحقاق","Due Date")}</th>
                <th>${e("مدة التأخير","Days Overdue")}</th>
                <th style="text-align:end;">${e("الإجراء","Action")}</th>
              </tr>
            </thead>
            <tbody>
              ${d.length?d.map(s=>{const c=U(s.dueDate),n=($.data?.projects||[]).find(t=>t.id===s.projectId),i=s.assignee?e(s.assignee.name,s.assignee.nameEn||s.assignee.name):"—";return`
                  <tr>
                    <td>
                      <strong style="display:block;font-size:13px;color:var(--ink);">${u(e(s.titleAr,s.titleEn))}</strong>
                      <span style="font-size:10.5px;color:var(--muted);">${u(s.templateId||e("مخرج مخصص","Custom Deliverable"))}</span>
                    </td>
                    <td>
                      <span class="badge badge-teal" style="font-size:10.5px;">${u(n?n.code:"—")}</span>
                      <span style="font-size:11px;color:var(--ink);margin-inline-start:4px;">${u(n?e(n.nameAr,n.nameEn):"—")}</span>
                    </td>
                    <td>${u(i)}</td>
                    <td>
                      <span class="badge ${s.priority==="urgent"?"badge-red":s.priority==="high"?"badge-amber":"badge-blue"}" style="font-size:10.5px;">
                        ${u(A(s.priority||"medium"))}
                      </span>
                    </td>
                    <td style="font-size:12px;color:var(--ink);">${R(s.dueDate,!0)}</td>
                    <td>
                      <span class="badge badge-red" style="font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                        ${o("clock",12)} ${c} ${e("يوم تأخير","days late")}
                      </span>
                    </td>
                    <td style="text-align:end;">
                      <button class="btn btn-soft btn-xs" data-action="open-task" data-task-id="${u(s.id)}">
                        ${o("edit",12)} ${e("متابعة","Review")}
                      </button>
                    </td>
                  </tr>
                `}).join(""):`
                <tr>
                  <td colspan="7">
                    <div class="empty" style="padding:28px 10px;">
                      <span style="width:44px;height:44px;border-radius:12px;background:var(--mint);color:var(--teal);display:grid;place-items:center;margin:0 auto 10px;">${o("check",22)}</span>
                      <strong style="color:var(--mint-strong);font-size:14px;margin-top:4px;">${e("ممتاز! لا توجد أي مهام متأخرة في المحفظة حالياً.","Excellent! Zero overdue tasks in portfolio.")}</strong>
                      <span style="font-size:11px;color:var(--muted);">${e("كافة مخرجات ومواعيد التسليم على المسار الصحيح.","All schedules and milestones are currently on track.")}</span>
                    </div>
                  </td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </div>

      <!-- At Risk Projects Overview -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${e("المشاريع ذات المخاطر والانحراف","Projects Requiring Escalation")} (${r.length})</h2>
            <p class="panel-subtitle">${e("مشاريع بحاجة لدعم إداري لتلافي تفاقم التأخير.","Projects needing attention to prevent deadline slippage.")}</p>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${e("رمز المشروع","Code")}</th>
                <th>${e("اسم المشروع","Project Name")}</th>
                <th>${e("العميل","Client")}</th>
                <th>${e("مدير المشروع","Manager")}</th>
                <th>${e("الحالة","Status")}</th>
                <th>${e("نسبة الإنجاز","Progress")}</th>
                <th>${e("تاريخ التسليم","Due Date")}</th>
                <th style="text-align:end;">${e("فتح المشروع","Open")}</th>
              </tr>
            </thead>
            <tbody>
              ${r.length?r.map(s=>`
                <tr>
                  <td><strong style="color:var(--brand-teal);">${u(s.code)}</strong></td>
                  <td><strong>${u(e(s.nameAr,s.nameEn))}</strong></td>
                  <td>${u(e(s.clientAr,s.clientEn))||"—"}</td>
                  <td>${u(s.manager?e(s.manager.name,s.manager.nameEn||s.manager.name):"—")}</td>
                  <td><span class="status-badge ${u(s.health)}">${u(A(s.health))}</span></td>
                  <td><strong>${s.progress||0}%</strong></td>
                  <td>${R(s.dueDate,!0)}</td>
                  <td style="text-align:end;">
                    <button class="btn btn-soft btn-xs" data-action="open-project" data-project-id="${u(s.id)}" style="display:inline-flex;align-items:center;gap:4px;">
                      <span>${e("عرض","View")}</span> ${o("chevron",12)}
                    </button>
                  </td>
                </tr>
              `).join(""):`
                <tr>
                  <td colspan="8"><div class="empty">${e("كافة المشاريع تسير على المسار المعتمد دون تعثر.","All projects are proceeding on track.")}</div></td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `}function oe(d,g){const a=d.filter(n=>n.status==="approved"),r=d.filter(n=>n.status==="review"||n.status==="approval"),s=d.filter(n=>!n.status||n.status==="draft"),c=d.filter(n=>n.status==="superseded");return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- Document Status Cards -->
      <div class="metrics-grid">
        <article class="metric-card teal">
          <div class="metric-top"><span class="metric-label">${e("مخططات معتمدة","Approved Drawings")}</span><span style="color:var(--teal);">${o("check",16)}</span></div>
          <div class="metric-value">${a.length}</div>
          <span class="metric-note up">${e("جاهزة للتنفيذ","Ready for construction")}</span>
        </article>
        <article class="metric-card amber">
          <div class="metric-top"><span class="metric-label">${e("قيد المراجعة الفنية","Under Review")}</span><span style="color:var(--amber);">${o("eye",16)}</span></div>
          <div class="metric-value">${r.length}</div>
          <span class="metric-note alert">${e("بانتظار موافقة المهندس","Awaiting engineer approval")}</span>
        </article>
        <article class="metric-card blue">
          <div class="metric-top"><span class="metric-label">${e("مسودات وتعديلات","Drafts / Revisions")}</span><span style="color:var(--blue);">${o("edit",16)}</span></div>
          <div class="metric-value">${s.length}</div>
          <span class="metric-note">${e("عمل جارٍ","Work in progress")}</span>
        </article>
        <article class="metric-card red">
          <div class="metric-top"><span class="metric-label">${e("مخططات ملغاة / مستبدلة","Superseded")}</span><span style="color:var(--red);">${o("archive",16)}</span></div>
          <div class="metric-value">${c.length}</div>
          <span class="metric-note">${e("إصدارات سابقة مؤرشفة","Archived previous revisions")}</span>
        </article>
      </div>

      <!-- Drawings Register Table -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${e("سجل المخططات والمستندات الهندسية (Drawings Register)","Drawings & Blueprints Submittals Register")} (${d.length})</h2>
            <p class="panel-subtitle">${e("قائمة المخططات الهندسية المعتمدة والمرفوعة مع الحجم، الحالة، وإمكانية المعاينة.","Registered engineering blueprints, upload status, revisions, and direct preview.")}</p>
          </div>
          <button class="btn btn-soft btn-sm" data-action="export-drawings-excel">
            ${o("document",14)} ${e("تصدير السجل (Excel)","Export Register (Excel)")}
          </button>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${e("اسم المخطط / الملف","File / Blueprint Name")}</th>
                <th>${e("المشروع","Project")}</th>
                <th>${e("الحالة","Status")}</th>
                <th>${e("الحجم","Size")}</th>
                <th>${e("تاريخ الرفع","Date")}</th>
                <th style="text-align:end;">${e("المعاينة والتحميل","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${d.length?d.map(n=>{const i=g.find(l=>l.id===n.projectId),t=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB";return`
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px;cursor:pointer;" data-action="preview-doc" data-doc-id="${u(n.id)}">
                        <span style="color:var(--brand-teal);">${o("document",16)}</span>
                        <div>
                          <strong style="display:block;font-size:13px;color:var(--ink);">${u(n.originalName||n.name||"Drawing.pdf")}</strong>
                          <span style="font-size:10.5px;color:var(--muted);">${u(n.mimeType||"application/pdf")}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-teal" style="font-size:10.5px;">${u(i?i.code:"—")}</span>
                      <span style="font-size:11px;color:var(--ink);margin-inline-start:4px;">${u(i?e(i.nameAr,i.nameEn):"—")}</span>
                    </td>
                    <td>
                      <span class="status-badge ${u(n.status||"draft")}">
                        ${u(A(n.status||"draft"))}
                      </span>
                    </td>
                    <td style="font-size:12px;color:var(--ink-soft);">${t}</td>
                    <td style="font-size:12px;color:var(--ink-soft);">${R(n.createdAt,!0)}</td>
                    <td style="text-align:end;">
                      <div style="display:inline-flex;gap:4px;">
                        <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${u(n.id)}" title="${e("معاينة","Preview")}">
                          ${o("eye",14)}
                        </button>
                        <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${u(n.id)}" style="color:var(--blue);" title="${e("تحميل","Download")}">
                          ${o("download",14)}
                        </button>
                      </div>
                    </td>
                  </tr>
                `}).join(""):`
                <tr>
                  <td colspan="6"><div class="empty">${e("لا توجد مخططات مرفوعة مطابقة للفلتر المحدد.","No uploaded drawings matching current filter.")}</div></td>
                </tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `}async function de(){if(!z("export_reports")&&!M()){f(y("permissionDenied"),!0);return}const{projects:d=[],tasks:g=[]}=$.data||{},a=$.reportProjectFilter||"all",r=$.reportTimeframe||"all",s=_(g,a,r),c=Z(s);if(!c.length){f(e("لا توجد بيانات تخصصات لتصديرها.","No discipline data to export."),!0);return}const n=I(),i=a==="all"?e("كافة مشاريع المحفظة","All Portfolio Projects"):d.find(p=>p.id===a)?.nameAr||a,t={title:`${h(n.displayName)} - ${e("تقرير تحليل التخصصات الهندسية والمخرجات","Engineering Disciplines & Deliverables Report")}`,subtitle:`${e("نطاق المشروع:","Project Scope:")} ${h(i)} | ${e("الفترة:","Timeframe:")} ${h(r)}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${B(new Date)} ${W(new Date)}`,headers:[e("التخصص الهندسي","Engineering Discipline"),e("إجمالي المخرجات","Total Deliverables"),e("المكتمل","Done"),e("نسبة الإنجاز","Completion Rate"),e("الحصة من المهام","Share"),e("المهام المتأخرة","Overdue Tasks")],rows:c.map(p=>{const m=s.length?Math.round(p.total/s.length*100):0;return[{val:h(p.name)},{val:p.total,style:"text-align:center;"},{val:p.done,style:"text-align:center;"},{val:`${p.percentage}%`,style:"text-align:center;"},{val:`${m}%`,style:"text-align:center;"},{val:p.overdue,style:`text-align:center;color:${p.overdue>0?"#dc2626":"#16a34a"};`}]})},l=await O(p=>`
      <table>
        <tr><th colspan="${p.headers.length}" class="title">${p.title}</th></tr>
        <tr><td colspan="${p.headers.length}" class="subtitle">${p.subtitle}</td></tr>
        <tr><td colspan="${p.headers.length}" class="meta">${p.meta}</td></tr>
        <tr>
          ${p.headers.map(m=>`<th class="header">${m}</th>`).join("")}
        </tr>
        ${p.rows.map(m=>`
          <tr>
            ${m.map(b=>`<td style="${b.style||""}">${b.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,t);F(`DARC_Disciplines_${Date.now()}`,l),f(e("تم تصدير تقرير التخصصات بنجاح.","Disciplines report exported successfully."))}async function ce(){if(!z("export_reports")&&!M()){f(y("permissionDenied"),!0);return}const{tasks:d=[],users:g=[]}=$.data||{},a=_(d,$.reportProjectFilter||"all",$.reportTimeframe||"all"),r=Q(a,g);if(!r.length){f(e("لا توجد بيانات فريق لتصديرها.","No team data to export."),!0);return}const s=I(),c={title:`${h(s.displayName)} - ${e("تقرير أداء وحمولة فريق العمل الهندسي","Engineering Team Workload & Capacity Report")}`,subtitle:`${e("إجمالي أعضاء الفريق:","Total Members:")} ${r.length} | ${e("المهام الإجمالية:","Total Tasks:")} ${a.length}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${B(new Date)} ${W(new Date)}`,headers:[e("عضو الفريق","Member Name"),e("المسمى الوظيفي","Job Title"),e("إجمالي المهام","Total Tasks"),e("المهام النشطة","Active"),e("المكتملة","Completed"),e("المتأخرة","Overdue"),e("حالة الحمولة","Capacity")],rows:r.map(i=>[{val:h(e(i.user.name,i.user.nameEn||i.user.name))},{val:h(e(i.user.jobTitleAr,i.user.jobTitleEn||i.user.jobTitleAr)||"—")},{val:i.total,style:"text-align:center;"},{val:i.active,style:"text-align:center;"},{val:i.done,style:"text-align:center;color:#16a34a;"},{val:i.overdue,style:`text-align:center;color:${i.overdue>0?"#dc2626":"#16a34a"};`},{val:h(i.capacityLabel),style:"text-align:center;"}])},n=await O(i=>`
      <table>
        <tr><th colspan="${i.headers.length}" class="title">${i.title}</th></tr>
        <tr><td colspan="${i.headers.length}" class="subtitle">${i.subtitle}</td></tr>
        <tr><td colspan="${i.headers.length}" class="meta">${i.meta}</td></tr>
        <tr>
          ${i.headers.map(t=>`<th class="header">${t}</th>`).join("")}
        </tr>
        ${i.rows.map(t=>`
          <tr>
            ${t.map(l=>`<td style="${l.style||""}">${l.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,c);F(`DARC_Team_Workload_${Date.now()}`,n),f(e("تم تصدير تقرير حمولة الفريق بنجاح.","Team workload report exported successfully."))}async function pe(){if(!z("export_reports")&&!M()){f(y("permissionDenied"),!0);return}const{projects:d=[],tasks:g=[]}=$.data||{},a=$.reportProjectFilter||"all",r=_(g,a,"all").filter(C),s=(a==="all"?d:d.filter(t=>t.id===a)).filter(t=>t.health==="at_risk"||t.health==="off_track");if(!r.length&&!s.length){f(e("لا توجد مهام أو مشاريع متأخرة حالياً لتصديرها.","No overdue tasks or at-risk projects to export."));return}const c=I(),n={title:`${h(c.displayName)} - ${e("سجل المخاطر والتأخيرات الهندسية (Risk & Delay Register)","Engineering Risk & Delay Register")}`,exportDate:`${e("تاريخ التصدير:","Export Date:")} ${B(new Date)} ${W(new Date)}`,section1Title:`${e("المهام والمخرجات المتأخرة عن موعدها","Overdue Deliverables & Tasks")} (${r.length})`,headers1:[e("المهمة / المخرج","Deliverable"),e("رمز المشروع","Project Code"),e("المشروع","Project Name"),e("المسؤول","Assignee"),e("الأولوية","Priority"),e("تاريخ الاستحقاق","Due Date"),e("أيام التأخير","Days Overdue")],rows1:r.map(t=>{const l=d.find(b=>b.id===t.projectId),p=U(t.dueDate),m=t.assignee?e(t.assignee.name,t.assignee.nameEn||t.assignee.name):"—";return[{val:h(e(t.titleAr,t.titleEn))},{val:h(l?.code||"—"),style:"text-align:center;"},{val:h(l?e(l.nameAr,l.nameEn):"—")},{val:h(m)},{val:h(A(t.priority||"medium")),style:"text-align:center;"},{val:R(t.dueDate,!0),style:"text-align:center;"},{val:p,style:"text-align:center;color:#dc2626;font-weight:bold;"}]}),section2Title:`${e("المشاريع ذات المخاطر والانحراف","Projects Requiring Management Escalation")} (${s.length})`,headers2:[e("رمز المشروع","Project Code"),e("اسم المشروع","Project Name"),e("العميل","Client"),e("مدير المشروع","Manager"),e("الحالة","Status"),e("الإنجاز","Progress")],rows2:s.map(t=>[{val:h(t.code),style:"text-align:center;font-weight:bold;"},{val:h(e(t.nameAr,t.nameEn)),colspan:2},{val:h(e(t.clientAr,t.clientEn)||"—")},{val:h(t.manager?e(t.manager.name,t.manager.nameEn||t.manager.name):"—")},{val:h(A(t.health)),style:`text-align:center;color:${t.health==="off_track"?"#dc2626":"#d97706"};`},{val:`${t.progress}%`,style:"text-align:center;"}])},i=await O(t=>`
      <table>
        <tr><th colspan="7" class="title">${t.title}</th></tr>
        <tr><td colspan="7" class="meta">${t.exportDate}</td></tr>
        
        <!-- Section 1: Overdue Tasks -->
        <tr><th colspan="7" class="header" style="background:#fecaca;color:#991b1b;font-size:14px;">${t.section1Title}</th></tr>
        <tr>
          ${t.headers1.map(l=>`<th class="header">${l}</th>`).join("")}
        </tr>
        ${t.rows1.map(l=>`
          <tr>
            ${l.map(p=>`<td style="${p.style||""}">${p.val}</td>`).join("")}
          </tr>
        `).join("")}

        <!-- Section 2: At-Risk Projects -->
        <tr><td colspan="7" style="height:16px;"></td></tr>
        <tr><th colspan="7" class="header" style="background:#fed7aa;color:#9a3412;font-size:14px;">${t.section2Title}</th></tr>
        <tr>
          <th class="header">${t.headers2[0]}</th>
          <th class="header" colspan="2">${t.headers2[1]}</th>
          <th class="header">${t.headers2[2]}</th>
          <th class="header">${t.headers2[3]}</th>
          <th class="header">${t.headers2[4]}</th>
          <th class="header">${t.headers2[5]}</th>
        </tr>
        ${t.rows2.map(l=>`
          <tr>
            ${l.map(p=>`<td ${p.colspan?`colspan="${p.colspan}"`:""} style="${p.style||""}">${p.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,n);F(`DARC_Risks_Register_${Date.now()}`,i),f(e("تم تصدير سجل المخاطر بنجاح.","Risk register exported successfully."))}async function ge(){if(!z("export_reports")&&!M()){f(y("permissionDenied"),!0);return}const{projects:d=[],documents:g=[]}=$.data||{},a=$.reportProjectFilter||"all",r=a==="all"?(g||[]).filter(t=>!t.deletedAt):(g||[]).filter(t=>t.projectId===a&&!t.deletedAt);if(!r.length){f(e("لا توجد مخططات مرفوعة لتصديرها.","No drawings to export."),!0);return}const s=I(),c=a==="all"?e("كافة مشاريع المحفظة","All Portfolio Projects"):d.find(t=>t.id===a)?.nameAr||a,n={title:`${h(s.displayName)} - ${e("سجل المخططات والمستندات الهندسية (Drawings Register)","Drawings & Blueprints Submittals Register")}`,subtitle:`${e("نطاق المشروع:","Project Scope:")} ${h(c)} | ${e("إجمالي المخططات:","Total Blueprints:")} ${r.length}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${B(new Date)} ${W(new Date)}`,headers:[e("اسم المخطط / الملف","File / Blueprint Name"),e("رمز المشروع","Project Code"),e("اسم المشروع","Project Name"),e("الحالة","Status"),e("حجم الملف","Size"),e("تاريخ الرفع","Upload Date")],rows:r.map(t=>{const l=d.find(m=>m.id===t.projectId),p=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB";return[{val:h(t.originalName||t.name||"Drawing.pdf")},{val:h(l?.code||"—"),style:"text-align:center;"},{val:h(l?e(l.nameAr,l.nameEn):"—")},{val:h(A(t.status||"draft")),style:"text-align:center;"},{val:p,style:"text-align:center;"},{val:R(t.createdAt,!0),style:"text-align:center;"}]})},i=await O(t=>`
      <table>
        <tr><th colspan="${t.headers.length}" class="title">${t.title}</th></tr>
        <tr><td colspan="${t.headers.length}" class="subtitle">${t.subtitle}</td></tr>
        <tr><td colspan="${t.headers.length}" class="meta">${t.meta}</td></tr>
        <tr>
          ${t.headers.map(l=>`<th class="header">${l}</th>`).join("")}
        </tr>
        ${t.rows.map(l=>`
          <tr>
            ${l.map(p=>`<td style="${p.style||""}">${p.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,n);F(`DARC_Drawings_Register_${Date.now()}`,i),f(e("تم تصدير سجل المخططات بنجاح.","Drawings register exported successfully."))}export{he as t};
