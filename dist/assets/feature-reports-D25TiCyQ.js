import{t as te}from"./rolldown-runtime-BQ-_32WO.js";import{Dt as ae,Ft as y,Ht as x,Ot as N,Pt as E,St as z,Wt as $,X as se,Z as M,_t as l,at as O,ct as F,dt as B,et as e,ft as K,it as u,kt as h,lt as I,tt as C,yt as _}from"./core-dragdrop-D9vJqEOt.js";var me=te({computeDisciplinesBreakdown:()=>Q,computeTeamWorkload:()=>V,exportDisciplinesExcel:()=>ce,exportDrawingsExcel:()=>ve,exportRisksExcel:()=>ge,exportTeamWorkloadExcel:()=>pe,getDaysOverdue:()=>K,getDisciplineIcon:()=>Z,getReportFilteredTasks:()=>S,renderReports:()=>re});function Z(d="",v=15){const a=String(d).toLowerCase();return a.includes("معمار")||a.includes("arch")?l("building",v):a.includes("كهرب")||a.includes("elect")?l("zap",v):a.includes("سباك")||a.includes("صحي")||a.includes("plumb")?l("droplet",v):a.includes("تكييف")||a.includes("hvac")||a.includes("ميكانيك")?l("thermometer",v):a.includes("إنشائ")||a.includes("انشائ")||a.includes("struct")?l("layers",v):a.includes("ديكور")||a.includes("داخل")||a.includes("interior")?l("armchair",v):a.includes("3d")||a.includes("رندر")||a.includes("visual")?l("palette",v):a.includes("كميات")||a.includes("boq")||a.includes("quantity")?l("chart",v):a.includes("حريق")||a.includes("fire")?l("flame",v):l("compass",v)}function S(d=[],v="all",a="all"){let r=v==="all"?d:d.filter(c=>c.projectId===v);const s=new Date;if(a==="month"){const c=new Date(s.getFullYear(),s.getMonth(),1);r=r.filter(n=>{const i=n.dueDate?new Date(n.dueDate):n.updatedAt?new Date(n.updatedAt):null;return i&&i>=c})}else if(a==="quarter"){const c=Math.floor(s.getMonth()/3)*3,n=new Date(s.getFullYear(),c,1);r=r.filter(i=>{const t=i.dueDate?new Date(i.dueDate):i.updatedAt?new Date(i.updatedAt):null;return t&&t>=n})}else a==="critical"&&(r=r.filter(c=>z(c)||c.priority==="urgent"||c.status==="blocked"));return r}function Q(d=[]){const v=new Map;return d.forEach(a=>{const r=(($.lang==="ar"?a.categoryAr:a.categoryEn)||e(a.typeAr||"معماري",a.typeEn||"Architectural")).trim(),s=v.get(r)||{name:r,weight:0,progress:0,total:0,done:0,overdue:0},c=Number(a.weight||1);s.weight+=c,s.progress+=(a.progress||0)*c,s.total++,["done","completed"].includes(a.status)&&s.done++,z(a)&&s.overdue++,v.set(r,s)}),[...v.values()].map(a=>({...a,percentage:a.weight?Math.round(a.progress/a.weight):0})).sort((a,r)=>r.total-a.total)}function V(d=[],v=[]){const a=new Map;return d.forEach(r=>{const s=new Set;r.assigneeId&&s.add(r.assigneeId),r.assignee_id&&s.add(r.assignee_id);const c=r.customFields?.additionalAssignees||r.customFields?.additional_assignees||r.custom_fields?.additionalAssignees||r.custom_fields?.additional_assignees;Array.isArray(c)&&c.forEach(n=>{n&&s.add(n)}),s.forEach(n=>{const i=a.get(n);i?i.push(r):a.set(n,[r])})}),v.filter(r=>r.status!=="inactive").map(r=>{const s=a.get(r.id)||[],c=s.filter(f=>["done","completed"].includes(f.status)).length,n=s.filter(f=>["in_progress","review","approval"].includes(f.status)).length,i=s.filter(z).length,t=s.reduce((f,k)=>f+Number(k.weight||1),0),o=s.reduce((f,k)=>f+(k.progress||0)*Number(k.weight||1),0),g=t?Math.round(o/t):0;let m="optimal",b=e("متزن","Optimal");return n===0&&s.length===0?(m="idle",b=e("متاح","Available")):n>7||i>=2?(m="critical",b=e("ضغط حرج","Critical Overload")):n>4&&(m="high",b=e("حمولة مرتفعة","High Load")),{user:r,total:s.length,done:c,active:n,overdue:i,progress:g,capacity:m,capacityLabel:b}}).sort((r,s)=>s.active-r.active||s.overdue-r.overdue)}function re(){const{projects:d=[],tasks:v=[],users:a=[],documents:r=[]}=$.data||{},s=M("export_reports")||_(),c=$.reportProjectFilter||"all",n=$.reportTimeframe||"all",i=$.reportsTab||"overview",t=c==="all"?d:d.filter(p=>p.id===c),o=S(v,c,n),g=o.filter(p=>p.status!=="canceled"),m=g.reduce((p,j)=>p+Number(j.weight||1),0),b=m?Math.round(g.reduce((p,j)=>p+(j.progress||0)*Number(j.weight||1),0)/m):0,f=o.filter(p=>["done","completed"].includes(p.status)).length,k=o.filter(p=>p.status==="in_progress").length,W=o.filter(p=>["review","approval"].includes(p.status)).length,T=o.filter(z),P=T.length,w=o.filter(p=>p.status==="blocked").length,X=t.filter(p=>p.health==="on_track").length,A=t.filter(p=>p.health==="at_risk").length,H=t.filter(p=>p.health==="off_track").length,L=t.filter(p=>p.lifecycle==="completed"||p.progress===100).length,q=o.length?Math.max(0,Math.min(100,Math.round((o.length-P)/o.length*100))):100,R=c==="all"?(r||[]).filter(p=>!p.deletedAt):(r||[]).filter(p=>p.projectId===c&&!p.deletedAt),D=R.filter(p=>p.status==="approved").length,U=Q(o),G=V(o,a),Y=U[0]?.name||e("معماري","Architectural"),J=[...t].sort((p,j)=>(j.progress||0)-(p.progress||0))[0],ee=[...t].filter(p=>p.lifecycle==="active").sort((p,j)=>(p.progress||0)-(j.progress||0))[0];return`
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
              ${l("printer",15)} <span>${e("تقرير المحفظة الرسمي (PDF)","Official Portfolio Report (PDF)")}</span>
            </button>
            <button class="btn btn-soft btn-report-action" data-action="export-csv">
              ${l("document",15)} <span>${e("تصدير بيانات Excel","Export Excel Data")}</span>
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
            ${l("building",13)} ${e("المشروع:","Project:")}
          </span>
          <select class="select-compact report-select" data-action="filter-report-project">
            <option value="all" ${c==="all"?"selected":""}>${e("— كافة مشاريع المحفظة —","— All Portfolio Projects —")}</option>
            ${d.map(p=>`
              <option value="${u(p.id)}" ${c===p.id?"selected":""}>
                ${u(p.code)} · ${u(e(p.nameAr,p.nameEn))}
              </option>
            `).join("")}
          </select>
        </div>

        <!-- Timeframe / Horizon Dropdown -->
        <div class="report-filter-item">
          <span class="report-filter-label">
            ${l("calendar",13)} ${e("الفترة:","Period:")}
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
          ${l("target",12)} ${t.length} ${e("مشاريع مشمولة","projects analyzed")} · ${o.length} ${e("مهمة","tasks")}
        </span>
      </div>
    </div>

    <!-- Report Perspectives Navigation Tabs -->
    <div class="detail-tabs report-tabs" style="margin-bottom:20px;">
      <button class="detail-tab ${i==="overview"?"active":""}" data-action="report-tab" data-tab="overview">
        ${l("chart",15)} <span>${e("النظرة التنفيذية ومؤشرات الأداء","Executive KPI Overview")}</span>
      </button>
      <button class="detail-tab ${i==="disciplines"?"active":""}" data-action="report-tab" data-tab="disciplines">
        ${l("layers",15)} <span>${e("تحليل الأقسام والتخصصات","Disciplines & Deliverables")}</span>
      </button>
      <button class="detail-tab ${i==="team"?"active":""}" data-action="report-tab" data-tab="team">
        ${l("users",15)} <span>${e("أداء وحمولة فريق العمل","Team Workload & Capacity")}</span>
      </button>
      <button class="detail-tab ${i==="risks"?"active":""}" data-action="report-tab" data-tab="risks">
        ${l("alert",15)} <span>${e("مصفوفة المخاطر والانحراف","Risk & Delay Matrix")}</span>
        ${P>0?`<span class="badge badge-red" style="padding:1px 5px;font-size:10px;margin-inline-start:4px;">${P}</span>`:""}
      </button>
      <button class="detail-tab ${i==="drawings"?"active":""}" data-action="report-tab" data-tab="drawings">
        ${l("document",15)} <span>${e("المخططات والاعتمادات","Drawings & Submittals")}</span>
      </button>
    </div>

    <!-- Tab Content Body -->
    ${i==="overview"?ie({filteredProjects:t,filteredTasks:o,totalWeight:m,weightedProgress:b,completedTasksCount:f,inProgressTasksCount:k,inReviewTasksCount:W,overdueTasksCount:P,blockedTasksCount:w,onTrackProjectsCount:X,atRiskProjectsCount:A,offTrackProjectsCount:H,completedProjectsCount:L,onTimeRate:q,approvedDocsCount:D,filteredDocs:R,disciplines:U,highestDiscipline:Y,highestProject:J,lowestProject:ee}):""}

    ${i==="disciplines"?ne(U,o.length):""}
    ${i==="team"?le(G,o.length):""}
    ${i==="risks"?oe(T,t,w):""}
    ${i==="drawings"?de(R,t):""}
  `}function ie(d){const{filteredProjects:v,filteredTasks:a,weightedProgress:r,completedTasksCount:s,inProgressTasksCount:c,inReviewTasksCount:n,overdueTasksCount:i,blockedTasksCount:t,onTrackProjectsCount:o,atRiskProjectsCount:g,offTrackProjectsCount:m,completedProjectsCount:b,onTimeRate:f,approvedDocsCount:k,filteredDocs:W,disciplines:T,highestDiscipline:P,highestProject:w,lowestProject:X}=d,A=v.length||1,H=Math.round(o/A*100),L=Math.round(g/A*100),q=Math.round(m/A*100),R=Math.round(b/A*100);return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- 1. Executive KPIs Grid -->
      <div class="metrics-grid" style="margin-bottom:0;">
        <article class="metric-card teal">
          <div class="metric-top">
            <span class="metric-label">${e("الإنجاز الموزون العام","Weighted Portfolio Progress")}</span>
            <span class="metric-icon">${l("chart",16)}</span>
          </div>
          <div class="metric-value">${r}%</div>
          <span class="metric-note up" style="display:inline-flex;align-items:center;gap:4px;">${l("check",12)} ${s} ${e("مهام مكتملة","tasks done")} (${a.length} ${e("إجمالي","total")})</span>
        </article>

        <article class="metric-card blue">
          <div class="metric-top">
            <span class="metric-label">${e("معدل الالتزام الزمني","On-Time Schedule Adherence")}</span>
            <span class="metric-icon">${l("clock",16)}</span>
          </div>
          <div class="metric-value">${f}%</div>
          <span class="metric-note ${f>=80?"up":"alert"}">${f>=80?e("وتيرة تسليم مستقرة","Healthy delivery pace"):e("تراجع في وتيرة التسليم","Pace needs correction")}</span>
        </article>

        <article class="metric-card ${i>0?"red":"teal"}">
          <div class="metric-top">
            <span class="metric-label">${e("المهام المتأخرة والحرجة","Critical & Overdue Tasks")}</span>
            <span class="metric-icon">${l(i>0?"alert":"check",16)}</span>
          </div>
          <div class="metric-value">${i}</div>
          <span class="metric-note ${i>0?"alert":"up"}">${i>0?e("تتطلب تدخلاً ومتابعة","Immediate escalation needed"):e("لا يوجد تأخير حرج","Zero critical delays")}</span>
        </article>

        <article class="metric-card amber">
          <div class="metric-top">
            <span class="metric-label">${e("المخططات المعتمدة","Approved Deliverables")}</span>
            <span class="metric-icon">${l("document",16)}</span>
          </div>
          <div class="metric-value">${k}</div>
          <span class="metric-note" style="display:inline-flex;align-items:center;gap:4px;">${l("document",12)} ${W.length} ${e("ملف ومخطط مرفوع","total uploaded documents")}</span>
        </article>
      </div>

      <!-- 2. Smart Executive Summary & Highlights -->
      <section class="panel" style="background:linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);padding:20px;border:1px solid var(--line);">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="report-kpi-icon-pill" style="width:36px;height:36px;border-radius:10px;background:var(--mint);color:var(--teal);display:grid;place-items:center;flex-shrink:0;">${l("sparkles",18)}</span>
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
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${l("trendingUp",12)} ${e("المشروع الأكثر تقدماً","Top Progressing Project")}</span>
            <strong style="font-size:13px;color:var(--ink);display:block;">${u(w?e(w.nameAr,w.nameEn):"—")}</strong>
            <span style="font-size:11px;color:var(--brand-teal);font-weight:bold;">${w?`${w.progress}% ${e("إنجاز","completed")}`:""}</span>
          </div>

          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${l("building",12)} ${e("التخصص الأكبر حجماً","Largest Active Discipline")}</span>
            <strong style="font-size:13px;color:var(--ink);display:block;">${u(P)}</strong>
            <span style="font-size:11px;color:var(--ink-soft);">${T[0]?`${T[0].total} ${e("مهمة ومخرج مسجل","deliverables registered")}`:""}</span>
          </div>

          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${l("alert",12)} ${e("أولويات تحتاج انتباهك","Critical Attention Need")}</span>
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
            ${T.length?T.map(D=>`
              <div class="report-bar-row">
                <span title="${u(D.name)}" style="display:flex;align-items:center;gap:6px;min-width:0;">
                  <span style="flex-shrink:0;">${Z(D.name)}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u(D.name)}</span>
                </span>
                <div class="report-bar-track" title="${D.percentage}%">
                  <div class="report-bar-fill" style="width:${D.percentage}%;"></div>
                </div>
                <strong>${D.percentage}%</strong>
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
              <span class="mini-badge" style="font-size:10px;">${v.length} ${e("مشاريع","projects")}</span>
            </div>

            <!-- Visual Multi-segment Distribution Bar -->
            <div style="margin:8px 0 16px;">
              <div style="display:flex;height:10px;border-radius:6px;overflow:hidden;background:var(--line);">
                <div style="width:${H}%;background:var(--mint-strong);" title="${e("على المسار","On Track")}: ${o}"></div>
                <div style="width:${L}%;background:var(--amber);" title="${e("يحتاج انتباه","At Risk")}: ${g}"></div>
                <div style="width:${q}%;background:var(--red);" title="${e("متأخر","Off Track")}: ${m}"></div>
                <div style="width:${R}%;background:var(--teal);" title="${e("مكتمل","Completed")}: ${b}"></div>
              </div>
            </div>

            <div class="report-stat-list">
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--mint-strong);"></span>
                  ${y("onTrack")}
                </span>
                <strong style="color:var(--mint-strong)">${o}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--amber);"></span>
                  ${y("atRisk")}
                </span>
                <strong style="color:var(--amber)">${g}</strong>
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
  `}function ne(d,v){return`
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${e("التحليل التفصيلي للأقسام والتخصصات الهندسية","Engineering Disciplines & Deliverables Breakdown")}</h2>
          <p class="panel-subtitle">${e("إحصائيات الإنجاز والوزن التراكمي ومخرجات كل قسم تخصصي في المحفظة.","Detailed progress, weighted impact, and deliverable health for every discipline.")}</p>
        </div>
        <button class="btn btn-soft btn-sm" data-action="export-disciplines-excel">
          ${l("document",14)} ${e("تصدير التخصصات (Excel)","Export Disciplines (Excel)")}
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
            ${d.length?d.map(a=>{const r=v?Math.round(a.total/v*100):0,s=a.overdue===0&&a.percentage>=50,c=a.overdue>0;return`
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="discipline-icon-badge" style="width:32px;height:32px;border-radius:8px;background:var(--mint);color:var(--teal);display:grid;place-items:center;flex-shrink:0;">
                        ${Z(a.name,16)}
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
                      ${c?`${l("alert",12)} ${a.overdue} ${e("متأخرة","overdue")}`:s?`${l("check",12)} ${e("ممتاز","On Track")}`:`${l("clock",12)} ${e("جارٍ التنفيذ","Active")}`}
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
  `}function le(d,v){return`
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${e("مصفوفة كفاءة وضغط فريق العمل","Team Capacity & Workload Matrix")}</h2>
          <p class="panel-subtitle">${e("توزيع المهام النشطة، المكتملة، والمتأخرة ومعدل الضغط لكل عضو في الفريق.","Active tasks, completion rate, and workload pressure indicator for each team member.")}</p>
        </div>
        <button class="btn btn-soft btn-sm" data-action="export-team-workload-excel">
          ${l("document",14)} ${e("تصدير حمولة الفريق (Excel)","Export Team Load (Excel)")}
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
                      ${se(r,"mini-avatar")}
                      <div>
                        <strong style="font-size:13px;color:var(--ink);display:block;">${u(e(r.name,r.nameEn||r.name))}</strong>
                        <span style="font-size:11px;color:var(--muted);">${u(r.email||"")}</span>
                      </div>
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${u(ae(r))}</td>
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
  `}function oe(d,v,a){const r=v.filter(s=>s.health==="at_risk"||s.health==="off_track");return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- Overdue Tasks Register -->
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="panel-title" style="color:var(--red);display:flex;align-items:center;gap:6px;">
              ${l("alert",16)} ${e("سجل المهام المتأخرة والحرجة","Overdue & Critical Tasks Register")} (${d.length})
            </h2>
            <p class="panel-subtitle">${e("قائمة بالمهام التي تجاوزت تاريخ التسليم المعتمد وتتطلب اتخاذ إجراء إداري فوري.","List of tasks past approved deadline requiring immediate managerial intervention.")}</p>
          </div>
          <button class="btn btn-soft btn-sm" data-action="export-risks-excel">
            ${l("document",14)} ${e("تصدير قائمة المخاطر (Excel)","Export Risks (Excel)")}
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
              ${d.length?d.map(s=>{const c=K(s.dueDate),n=($.data?.projects||[]).find(t=>t.id===s.projectId),i=s.assignee?e(s.assignee.name,s.assignee.nameEn||s.assignee.name):"—";return`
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
                        ${u(E(s.priority||"medium"))}
                      </span>
                    </td>
                    <td style="font-size:12px;color:var(--ink);">${C(s.dueDate,!0)}</td>
                    <td>
                      <span class="badge badge-red" style="font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                        ${l("clock",12)} ${c} ${e("يوم تأخير","days late")}
                      </span>
                    </td>
                    <td style="text-align:end;">
                      <button class="btn btn-soft btn-xs" data-action="open-task" data-task-id="${u(s.id)}">
                        ${l("edit",12)} ${e("متابعة","Review")}
                      </button>
                    </td>
                  </tr>
                `}).join(""):`
                <tr>
                  <td colspan="7">
                    <div class="empty" style="padding:28px 10px;">
                      <span style="width:44px;height:44px;border-radius:12px;background:var(--mint);color:var(--teal);display:grid;place-items:center;margin:0 auto 10px;">${l("check",22)}</span>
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
                  <td><span class="status-badge ${u(s.health)}">${u(E(s.health))}</span></td>
                  <td><strong>${s.progress||0}%</strong></td>
                  <td>${C(s.dueDate,!0)}</td>
                  <td style="text-align:end;">
                    <button class="btn btn-soft btn-xs" data-action="open-project" data-project-id="${u(s.id)}" style="display:inline-flex;align-items:center;gap:4px;">
                      <span>${e("عرض","View")}</span> ${l("chevron",12)}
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
  `}function de(d,v){const a=d.filter(n=>n.status==="approved"),r=d.filter(n=>n.status==="review"||n.status==="approval"),s=d.filter(n=>!n.status||n.status==="draft"),c=d.filter(n=>n.status==="superseded");return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- Document Status Cards -->
      <div class="metrics-grid">
        <article class="metric-card teal">
          <div class="metric-top"><span class="metric-label">${e("مخططات معتمدة","Approved Drawings")}</span><span style="color:var(--teal);">${l("check",16)}</span></div>
          <div class="metric-value">${a.length}</div>
          <span class="metric-note up">${e("جاهزة للتنفيذ","Ready for construction")}</span>
        </article>
        <article class="metric-card amber">
          <div class="metric-top"><span class="metric-label">${e("قيد المراجعة الفنية","Under Review")}</span><span style="color:var(--amber);">${l("eye",16)}</span></div>
          <div class="metric-value">${r.length}</div>
          <span class="metric-note alert">${e("بانتظار موافقة المهندس","Awaiting engineer approval")}</span>
        </article>
        <article class="metric-card blue">
          <div class="metric-top"><span class="metric-label">${e("مسودات وتعديلات","Drafts / Revisions")}</span><span style="color:var(--blue);">${l("edit",16)}</span></div>
          <div class="metric-value">${s.length}</div>
          <span class="metric-note">${e("عمل جارٍ","Work in progress")}</span>
        </article>
        <article class="metric-card red">
          <div class="metric-top"><span class="metric-label">${e("مخططات ملغاة / مستبدلة","Superseded")}</span><span style="color:var(--red);">${l("archive",16)}</span></div>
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
            ${l("document",14)} ${e("تصدير السجل (Excel)","Export Register (Excel)")}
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
              ${d.length?d.map(n=>{const i=v.find(o=>o.id===n.projectId),t=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB";return`
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px;cursor:pointer;" data-action="preview-doc" data-doc-id="${u(n.id)}">
                        <span style="color:var(--brand-teal);">${l("document",16)}</span>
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
                        ${u(E(n.status||"draft"))}
                      </span>
                    </td>
                    <td style="font-size:12px;color:var(--ink-soft);">${t}</td>
                    <td style="font-size:12px;color:var(--ink-soft);">${C(n.createdAt,!0)}</td>
                    <td style="text-align:end;">
                      <div style="display:inline-flex;gap:4px;">
                        <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${u(n.id)}" title="${e("معاينة","Preview")}">
                          ${l("eye",14)}
                        </button>
                        <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${u(n.id)}" style="color:var(--blue);" title="${e("تحميل","Download")}">
                          ${l("download",14)}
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
  `}async function ce(){if(!M("export_reports")&&!_()){x(y("permissionDenied"),!0);return}const{projects:d=[],tasks:v=[]}=$.data||{},a=$.reportProjectFilter||"all",r=$.reportTimeframe||"all",s=S(v,a,r),c=Q(s);if(!c.length){x(e("لا توجد بيانات تخصصات لتصديرها.","No discipline data to export."),!0);return}const n=B(),i=a==="all"?e("كافة مشاريع المحفظة","All Portfolio Projects"):d.find(g=>g.id===a)?.nameAr||a,t={title:`${h(n.displayName)} - ${e("تقرير تحليل التخصصات الهندسية والمخرجات","Engineering Disciplines & Deliverables Report")}`,subtitle:`${e("نطاق المشروع:","Project Scope:")} ${h(i)} | ${e("الفترة:","Timeframe:")} ${h(r)}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${F(new Date)} ${I(new Date)}`,headers:[e("التخصص الهندسي","Engineering Discipline"),e("إجمالي المخرجات","Total Deliverables"),e("المكتمل","Done"),e("نسبة الإنجاز","Completion Rate"),e("الحصة من المهام","Share"),e("المهام المتأخرة","Overdue Tasks")],rows:c.map(g=>{const m=s.length?Math.round(g.total/s.length*100):0;return[{val:h(g.name)},{val:g.total,style:"text-align:center;"},{val:g.done,style:"text-align:center;"},{val:`${g.percentage}%`,style:"text-align:center;"},{val:`${m}%`,style:"text-align:center;"},{val:g.overdue,style:`text-align:center;color:${g.overdue>0?"#dc2626":"#16a34a"};`}]})},o=await N(g=>`
      <table>
        <tr><th colspan="${g.headers.length}" class="title">${g.title}</th></tr>
        <tr><td colspan="${g.headers.length}" class="subtitle">${g.subtitle}</td></tr>
        <tr><td colspan="${g.headers.length}" class="meta">${g.meta}</td></tr>
        <tr>
          ${g.headers.map(m=>`<th class="header">${m}</th>`).join("")}
        </tr>
        ${g.rows.map(m=>`
          <tr>
            ${m.map(b=>`<td style="${b.style||""}">${b.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,t);O(`DARC_Disciplines_${Date.now()}`,o),x(e("تم تصدير تقرير التخصصات بنجاح.","Disciplines report exported successfully."))}async function pe(){if(!M("export_reports")&&!_()){x(y("permissionDenied"),!0);return}const{tasks:d=[],users:v=[]}=$.data||{},a=S(d,$.reportProjectFilter||"all",$.reportTimeframe||"all"),r=V(a,v);if(!r.length){x(e("لا توجد بيانات فريق لتصديرها.","No team data to export."),!0);return}const s=B(),c={title:`${h(s.displayName)} - ${e("تقرير أداء وحمولة فريق العمل الهندسي","Engineering Team Workload & Capacity Report")}`,subtitle:`${e("إجمالي أعضاء الفريق:","Total Members:")} ${r.length} | ${e("المهام الإجمالية:","Total Tasks:")} ${a.length}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${F(new Date)} ${I(new Date)}`,headers:[e("عضو الفريق","Member Name"),e("المسمى الوظيفي","Job Title"),e("إجمالي المهام","Total Tasks"),e("المهام النشطة","Active"),e("المكتملة","Completed"),e("المتأخرة","Overdue"),e("حالة الحمولة","Capacity")],rows:r.map(i=>[{val:h(e(i.user.name,i.user.nameEn||i.user.name))},{val:h(e(i.user.jobTitleAr,i.user.jobTitleEn||i.user.jobTitleAr)||"—")},{val:i.total,style:"text-align:center;"},{val:i.active,style:"text-align:center;"},{val:i.done,style:"text-align:center;color:#16a34a;"},{val:i.overdue,style:`text-align:center;color:${i.overdue>0?"#dc2626":"#16a34a"};`},{val:h(i.capacityLabel),style:"text-align:center;"}])},n=await N(i=>`
      <table>
        <tr><th colspan="${i.headers.length}" class="title">${i.title}</th></tr>
        <tr><td colspan="${i.headers.length}" class="subtitle">${i.subtitle}</td></tr>
        <tr><td colspan="${i.headers.length}" class="meta">${i.meta}</td></tr>
        <tr>
          ${i.headers.map(t=>`<th class="header">${t}</th>`).join("")}
        </tr>
        ${i.rows.map(t=>`
          <tr>
            ${t.map(o=>`<td style="${o.style||""}">${o.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,c);O(`DARC_Team_Workload_${Date.now()}`,n),x(e("تم تصدير تقرير حمولة الفريق بنجاح.","Team workload report exported successfully."))}async function ge(){if(!M("export_reports")&&!_()){x(y("permissionDenied"),!0);return}const{projects:d=[],tasks:v=[]}=$.data||{},a=$.reportProjectFilter||"all",r=S(v,a,"all").filter(z),s=(a==="all"?d:d.filter(t=>t.id===a)).filter(t=>t.health==="at_risk"||t.health==="off_track");if(!r.length&&!s.length){x(e("لا توجد مهام أو مشاريع متأخرة حالياً لتصديرها.","No overdue tasks or at-risk projects to export."));return}const c=B(),n={title:`${h(c.displayName)} - ${e("سجل المخاطر والتأخيرات الهندسية (Risk & Delay Register)","Engineering Risk & Delay Register")}`,exportDate:`${e("تاريخ التصدير:","Export Date:")} ${F(new Date)} ${I(new Date)}`,section1Title:`${e("المهام والمخرجات المتأخرة عن موعدها","Overdue Deliverables & Tasks")} (${r.length})`,headers1:[e("المهمة / المخرج","Deliverable"),e("رمز المشروع","Project Code"),e("المشروع","Project Name"),e("المسؤول","Assignee"),e("الأولوية","Priority"),e("تاريخ الاستحقاق","Due Date"),e("أيام التأخير","Days Overdue")],rows1:r.map(t=>{const o=d.find(b=>b.id===t.projectId),g=K(t.dueDate),m=t.assignee?e(t.assignee.name,t.assignee.nameEn||t.assignee.name):"—";return[{val:h(e(t.titleAr,t.titleEn))},{val:h(o?.code||"—"),style:"text-align:center;"},{val:h(o?e(o.nameAr,o.nameEn):"—")},{val:h(m)},{val:h(E(t.priority||"medium")),style:"text-align:center;"},{val:C(t.dueDate,!0),style:"text-align:center;"},{val:g,style:"text-align:center;color:#dc2626;font-weight:bold;"}]}),section2Title:`${e("المشاريع ذات المخاطر والانحراف","Projects Requiring Management Escalation")} (${s.length})`,headers2:[e("رمز المشروع","Project Code"),e("اسم المشروع","Project Name"),e("العميل","Client"),e("مدير المشروع","Manager"),e("الحالة","Status"),e("الإنجاز","Progress")],rows2:s.map(t=>[{val:h(t.code),style:"text-align:center;font-weight:bold;"},{val:h(e(t.nameAr,t.nameEn)),colspan:2},{val:h(e(t.clientAr,t.clientEn)||"—")},{val:h(t.manager?e(t.manager.name,t.manager.nameEn||t.manager.name):"—")},{val:h(E(t.health)),style:`text-align:center;color:${t.health==="off_track"?"#dc2626":"#d97706"};`},{val:`${t.progress}%`,style:"text-align:center;"}])},i=await N(t=>`
      <table>
        <tr><th colspan="7" class="title">${t.title}</th></tr>
        <tr><td colspan="7" class="meta">${t.exportDate}</td></tr>
        
        <!-- Section 1: Overdue Tasks -->
        <tr><th colspan="7" class="header" style="background:#fecaca;color:#991b1b;font-size:14px;">${t.section1Title}</th></tr>
        <tr>
          ${t.headers1.map(o=>`<th class="header">${o}</th>`).join("")}
        </tr>
        ${t.rows1.map(o=>`
          <tr>
            ${o.map(g=>`<td style="${g.style||""}">${g.val}</td>`).join("")}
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
        ${t.rows2.map(o=>`
          <tr>
            ${o.map(g=>`<td ${g.colspan?`colspan="${g.colspan}"`:""} style="${g.style||""}">${g.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,n);O(`DARC_Risks_Register_${Date.now()}`,i),x(e("تم تصدير سجل المخاطر بنجاح.","Risk register exported successfully."))}async function ve(){if(!M("export_reports")&&!_()){x(y("permissionDenied"),!0);return}const{projects:d=[],documents:v=[]}=$.data||{},a=$.reportProjectFilter||"all",r=a==="all"?(v||[]).filter(t=>!t.deletedAt):(v||[]).filter(t=>t.projectId===a&&!t.deletedAt);if(!r.length){x(e("لا توجد مخططات مرفوعة لتصديرها.","No drawings to export."),!0);return}const s=B(),c=a==="all"?e("كافة مشاريع المحفظة","All Portfolio Projects"):d.find(t=>t.id===a)?.nameAr||a,n={title:`${h(s.displayName)} - ${e("سجل المخططات والمستندات الهندسية (Drawings Register)","Drawings & Blueprints Submittals Register")}`,subtitle:`${e("نطاق المشروع:","Project Scope:")} ${h(c)} | ${e("إجمالي المخططات:","Total Blueprints:")} ${r.length}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${F(new Date)} ${I(new Date)}`,headers:[e("اسم المخطط / الملف","File / Blueprint Name"),e("رمز المشروع","Project Code"),e("اسم المشروع","Project Name"),e("الحالة","Status"),e("حجم الملف","Size"),e("تاريخ الرفع","Upload Date")],rows:r.map(t=>{const o=d.find(m=>m.id===t.projectId),g=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB";return[{val:h(t.originalName||t.name||"Drawing.pdf")},{val:h(o?.code||"—"),style:"text-align:center;"},{val:h(o?e(o.nameAr,o.nameEn):"—")},{val:h(E(t.status||"draft")),style:"text-align:center;"},{val:g,style:"text-align:center;"},{val:C(t.createdAt,!0),style:"text-align:center;"}]})},i=await N(t=>`
      <table>
        <tr><th colspan="${t.headers.length}" class="title">${t.title}</th></tr>
        <tr><td colspan="${t.headers.length}" class="subtitle">${t.subtitle}</td></tr>
        <tr><td colspan="${t.headers.length}" class="meta">${t.meta}</td></tr>
        <tr>
          ${t.headers.map(o=>`<th class="header">${o}</th>`).join("")}
        </tr>
        ${t.rows.map(o=>`
          <tr>
            ${o.map(g=>`<td style="${g.style||""}">${g.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,n);O(`DARC_Drawings_Register_${Date.now()}`,i),x(e("تم تصدير سجل المخططات بنجاح.","Drawings register exported successfully."))}export{me as t};
