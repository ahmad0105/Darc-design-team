import{At as R,Et as d,Ft as V,Ht as T,It as re,Jt as y,Lt as M,Ot as z,Rt as b,Vt as N,Xt as f,_t as S,bt as Q,ft as n,gt as O,nt as _,ot as e,pt as F,st as C,tt as ie,yt as B}from"./core-events-BlfNI8nk.js";function X(v="",g=15){const a=String(v).toLowerCase();return a.includes("معمار")||a.includes("arch")?d("building",g):a.includes("كهرب")||a.includes("elect")?d("zap",g):a.includes("سباك")||a.includes("صحي")||a.includes("plumb")?d("droplet",g):a.includes("تكييف")||a.includes("hvac")||a.includes("ميكانيك")?d("thermometer",g):a.includes("إنشائ")||a.includes("انشائ")||a.includes("struct")?d("layers",g):a.includes("ديكور")||a.includes("داخل")||a.includes("interior")?d("armchair",g):a.includes("3d")||a.includes("رندر")||a.includes("visual")?d("palette",g):a.includes("كميات")||a.includes("boq")||a.includes("quantity")?d("chart",g):a.includes("حريق")||a.includes("fire")?d("flame",g):d("compass",g)}function I(v=[],g="all",a="all"){let i=g==="all"?v:v.filter(u=>u.projectId===g);const s=new Date;if(a==="month"){const u=new Date(s.getFullYear(),s.getMonth(),1);i=i.filter(l=>{const r=l.dueDate?new Date(l.dueDate):l.updatedAt?new Date(l.updatedAt):null;return r&&r>=u})}else if(a==="quarter"){const u=Math.floor(s.getMonth()/3)*3,l=new Date(s.getFullYear(),u,1);i=i.filter(r=>{const h=r.dueDate?new Date(r.dueDate):r.updatedAt?new Date(r.updatedAt):null;return h&&h>=l})}else a==="critical"&&(i=i.filter(u=>R(u)||u.priority==="urgent"||u.status==="blocked"));return i}function Z(v=[]){const g=new Map;return v.forEach(a=>{const i=((f.lang==="ar"?a.categoryAr:a.categoryEn)||e(a.typeAr||"معماري",a.typeEn||"Architectural")).trim(),s=g.get(i)||{name:i,weight:0,progress:0,total:0,done:0,overdue:0},u=Number(a.weight||1);s.weight+=u,s.progress+=(a.progress||0)*u,s.total++,["done","completed"].includes(a.status)&&s.done++,R(a)&&s.overdue++,g.set(i,s)}),[...g.values()].map(a=>({...a,percentage:a.weight?Math.round(a.progress/a.weight):0})).sort((a,i)=>i.total-a.total)}function G(v=[],g=[]){const a=new Map;return v.forEach(i=>{const s=new Set;i.assigneeId&&s.add(i.assigneeId),i.assignee_id&&s.add(i.assignee_id);const u=i.customFields?.additionalAssignees||i.customFields?.additional_assignees||i.custom_fields?.additionalAssignees||i.custom_fields?.additional_assignees;Array.isArray(u)&&u.forEach(l=>{l&&s.add(l)}),s.forEach(l=>{const r=a.get(l);r?r.push(i):a.set(l,[i])})}),g.filter(i=>i.status!=="inactive").map(i=>{const s=a.get(i.id)||[],u=s.filter(p=>["done","completed"].includes(p.status)).length,l=s.filter(p=>["in_progress","review","approval"].includes(p.status)).length,r=s.filter(R).length,h=s.reduce((p,x)=>p+Number(x.weight||1),0),m=s.reduce((p,x)=>p+(x.progress||0)*Number(x.weight||1),0),t=h?Math.round(m/h):0;let c="optimal",$=e("متزن","Optimal");return l===0&&s.length===0?(c="idle",$=e("متاح","Available")):l>7||r>=2?(c="critical",$=e("ضغط حرج","Critical Overload")):l>4&&(c="high",$=e("حمولة مرتفعة","High Load")),{user:i,total:s.length,done:u,active:l,overdue:r,progress:t,capacity:c,capacityLabel:$}}).sort((i,s)=>s.active-i.active||s.overdue-i.overdue)}function ge(){const{projects:v=[],tasks:g=[],users:a=[],documents:i=[]}=f.data||{},s=v.filter(o=>!o.deletedAt&&!o.deleted_at),u=g.filter(o=>!o.deletedAt&&!o.deleted_at),l=_("export_reports")||z(),r=f.reportProjectFilter||"all",h=f.reportTimeframe||"all",m=f.reportsTab||"overview",t=r==="all"?s:s.filter(o=>o.id===r),c=I(u,r,h),$=c.filter(o=>o.status!=="canceled"),p=$.reduce((o,j)=>o+Number(j.weight||1),0),x=p?Math.round($.reduce((o,j)=>o+(j.progress||0)*Number(j.weight||1),0)/p):0,P=c.filter(o=>["done","completed"].includes(o.status)).length,A=c.filter(o=>o.status==="in_progress").length,W=c.filter(o=>["review","approval"].includes(o.status)).length,w=c.filter(R),E=w.length,D=c.filter(o=>o.status==="blocked").length,L=t.filter(o=>o.health==="on_track").length,H=t.filter(o=>o.health==="at_risk").length,q=t.filter(o=>o.health==="off_track").length,U=t.filter(o=>o.lifecycle==="completed"||o.progress===100).length,k=c.length?Math.max(0,Math.min(100,Math.round((c.length-E)/c.length*100))):100,Y=r==="all"?(i||[]).filter(o=>!o.deletedAt):(i||[]).filter(o=>o.projectId===r&&!o.deletedAt),J=Y.filter(o=>o.status==="approved").length,K=Z(c),ee=G(c,a),te=K[0]?.name||e("معماري","Architectural"),ae=[...t].sort((o,j)=>(j.progress||0)-(o.progress||0))[0],se=[...t].filter(o=>o.lifecycle==="active").sort((o,j)=>(o.progress||0)-(j.progress||0))[0];return`
    <!-- Page Header with Actions -->
    <div class="page-head report-page-head">
      <div>
        <p class="eyebrow">${e("الرقابة والذكاء التنفيذي","EXECUTIVE INTELLIGENCE & AUDIT")}</p>
        <h1>${T("reports")}</h1>
        <p>${e("تحليلات شاملة للمحفظة الهندسية: الإنجاز الموزون، كفاءة الأقسام، ضغط الفريق، ومؤشرات المخاطر.","Comprehensive engineering portfolio readout: weighted progress, discipline efficiency, team capacity, and risk indicators.")}</p>
      </div>
      <div class="page-actions report-actions">
        ${l?`
          <div class="report-action-buttons">
            <button class="btn btn-primary btn-report-action" data-action="print-portfolio-pdf">
              ${d("printer",15)} <span>${e("تقرير المحفظة الرسمي (PDF)","Official Portfolio Report (PDF)")}</span>
            </button>
            <button class="btn btn-soft btn-report-action" data-action="export-csv">
              ${d("document",15)} <span>${e("تصدير بيانات Excel","Export Excel Data")}</span>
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
            ${d("building",13)} ${e("المشروع:","Project:")}
          </span>
          <select class="select-compact report-select" data-action="filter-report-project" aria-label="${e("تصفية التقرير حسب المشروع","Filter report by project")}">
            <option value="all" ${r==="all"?"selected":""}>${e("كافة مشاريع المحفظة","All Portfolio Projects")}</option>
            ${s.map(o=>`
              <option value="${n(o.id)}" ${r===o.id?"selected":""}>
                ${n(o.code)} · ${n(e(o.nameAr,o.nameEn))}
              </option>
            `).join("")}
          </select>
        </div>

        <!-- Timeframe / Horizon Dropdown -->
        <div class="report-filter-item">
          <span class="report-filter-label">
            ${d("calendar",13)} ${e("الفترة:","Period:")}
          </span>
          <select class="select-compact report-select" data-action="filter-report-timeframe" aria-label="${e("تصفية التقرير حسب الفترة الزمنية","Filter report by timeframe")}">
            <option value="all" ${h==="all"?"selected":""}>${e("كافة الفترات والمراحل","All Milestones & Time")}</option>
            <option value="month" ${h==="month"?"selected":""}>${e("الشهر الحالي","Current Month")}</option>
            <option value="quarter" ${h==="quarter"?"selected":""}>${e("الربع السنوي الحالي (Q)","Current Quarter")}</option>
            <option value="critical" ${h==="critical"?"selected":""}>${e("المهام والمشاريع الحرجة فقط","Critical Focus Only")}</option>
          </select>
        </div>
      </div>

      <div class="view-toolbar-end report-toolbar-end">
        <span class="mini-badge report-badge-count">
          ${d("target",12)} ${t.length} ${e(t.length===1?"مشروع مشمول":"مشاريع مشمولة",t.length===1?"project analyzed":"projects analyzed")} · ${c.length} ${e(c.length===1?"مهمة":"مهام",c.length===1?"task":"tasks")}
        </span>
      </div>
    </div>

    <!-- Report Perspectives Navigation Tabs -->
    <div class="detail-tabs report-tabs" style="margin-bottom:20px;">
      <button class="detail-tab ${m==="overview"?"active":""}" data-action="report-tab" data-tab="overview">
        ${d("chart",15)} <span>${e("النظرة التنفيذية ومؤشرات الأداء","Executive KPI Overview")}</span>
      </button>
      <button class="detail-tab ${m==="disciplines"?"active":""}" data-action="report-tab" data-tab="disciplines">
        ${d("layers",15)} <span>${e("تحليل الأقسام والتخصصات","Disciplines & Deliverables")}</span>
      </button>
      <button class="detail-tab ${m==="team"?"active":""}" data-action="report-tab" data-tab="team">
        ${d("users",15)} <span>${e("أداء وحمولة فريق العمل","Team Workload & Capacity")}</span>
      </button>
      <button class="detail-tab ${m==="risks"?"active":""}" data-action="report-tab" data-tab="risks">
        ${d("alert",15)} <span>${e("مصفوفة المخاطر والانحراف","Risk & Delay Matrix")}</span>
        ${E>0?`<span class="badge badge-red" style="padding:1px 5px;font-size:10px;margin-inline-start:4px;">${E}</span>`:""}
      </button>
      <button class="detail-tab ${m==="drawings"?"active":""}" data-action="report-tab" data-tab="drawings">
        ${d("document",15)} <span>${e("المخططات والاعتمادات","Drawings & Submittals")}</span>
      </button>
    </div>

    <!-- Tab Content Body -->
    ${m==="overview"?ne({filteredProjects:t,filteredTasks:c,totalWeight:p,weightedProgress:x,completedTasksCount:P,inProgressTasksCount:A,inReviewTasksCount:W,overdueTasksCount:E,blockedTasksCount:D,onTrackProjectsCount:L,atRiskProjectsCount:H,offTrackProjectsCount:q,completedProjectsCount:U,onTimeRate:k,approvedDocsCount:J,filteredDocs:Y,disciplines:K,highestDiscipline:te,highestProject:ae,lowestProject:se}):""}

    ${m==="disciplines"?le(K,c.length):""}
    ${m==="team"?oe(ee,c.length):""}
    ${m==="risks"?de(w,t,D):""}
    ${m==="drawings"?ce(Y,t):""}
  `}function ne(v){const{filteredProjects:g,filteredTasks:a,weightedProgress:i,completedTasksCount:s,inProgressTasksCount:u,inReviewTasksCount:l,overdueTasksCount:r,blockedTasksCount:h,onTrackProjectsCount:m,atRiskProjectsCount:t,offTrackProjectsCount:c,completedProjectsCount:$,onTimeRate:p,approvedDocsCount:x,filteredDocs:P,disciplines:A,highestDiscipline:W,highestProject:w,lowestProject:E}=v,D=g.length||1,L=Math.round(m/D*100),H=Math.round(t/D*100),q=Math.round(c/D*100),U=Math.round($/D*100);return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- 1. Executive KPIs Grid -->
      <div class="metrics-grid" style="margin-bottom:0;">
        <article class="metric-card teal">
          <div class="metric-top">
            <span class="metric-label">${e("الإنجاز الموزون العام","Weighted Portfolio Progress")}</span>
            <span class="metric-icon">${d("chart",16)}</span>
          </div>
          <div class="metric-value">${i}%</div>
          <span class="metric-note up" style="display:inline-flex;align-items:center;gap:4px;">${d("check",12)} ${s} ${e("مهام مكتملة","tasks done")} (${a.length} ${e("إجمالي","total")})</span>
        </article>

        <article class="metric-card blue">
          <div class="metric-top">
            <span class="metric-label">${e("معدل الالتزام الزمني","On-Time Schedule Adherence")}</span>
            <span class="metric-icon">${d("clock",16)}</span>
          </div>
          <div class="metric-value">${p}%</div>
          <span class="metric-note ${p>=80?"up":"alert"}">${p>=80?e("وتيرة تسليم مستقرة","Healthy delivery pace"):e("تراجع في وتيرة التسليم","Pace needs correction")}</span>
        </article>

        <article class="metric-card ${r>0?"red":"teal"}">
          <div class="metric-top">
            <span class="metric-label">${e("المهام المتأخرة والحرجة","Critical & Overdue Tasks")}</span>
            <span class="metric-icon">${d(r>0?"alert":"check",16)}</span>
          </div>
          <div class="metric-value">${r}</div>
          <span class="metric-note ${r>0?"alert":"up"}">${r>0?e("تتطلب تدخلاً ومتابعة","Immediate escalation needed"):e("لا يوجد تأخير حرج","Zero critical delays")}</span>
        </article>

        <article class="metric-card amber">
          <div class="metric-top">
            <span class="metric-label">${e("المخططات المعتمدة","Approved Deliverables")}</span>
            <span class="metric-icon">${d("document",16)}</span>
          </div>
          <div class="metric-value">${x}</div>
          <span class="metric-note" style="display:inline-flex;align-items:center;gap:4px;">${d("document",12)} ${P.length} ${e("ملف ومخطط مرفوع","total uploaded documents")}</span>
        </article>
      </div>

      <!-- 2. Smart Executive Summary & Highlights -->
      <section class="panel" style="background:linear-gradient(135deg, var(--surface) 0%, var(--surface-soft) 100%);padding:20px;border:1px solid var(--line);">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="report-kpi-icon-pill" style="width:36px;height:36px;border-radius:10px;background:var(--mint);color:var(--teal);display:grid;place-items:center;flex-shrink:0;">${d("sparkles",18)}</span>
            <div>
              <h3 style="margin:0;font-size:15px;color:var(--ink);">${e("الملخص التحليلي التنفيذي","Executive Operations & Health Summary")}</h3>
              <p style="margin:2px 0 0;font-size:12px;color:var(--ink-soft);">${e("قراءة ذكية لحركة المحفظة وجاهزية المخرجات ومكامن التباطؤ.","Automated synthesis of deliverable flow, velocity, and bottlenecks.")}</p>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="badge ${i>=70?"badge-teal":i>=40?"badge-amber":"badge-red"}" style="font-size:12px;font-weight:700;padding:4px 10px;display:inline-flex;align-items:center;gap:5px;">
              <span class="report-status-dot" style="width:7px;height:7px;border-radius:50%;background:currentColor;"></span>
              ${i>=70?e("حالة المحفظة: ممتازة","Status: Excellent"):i>=40?e("حالة المحفظة: تحتاج متابعة","Status: Needs Attention"):e("حالة المحفظة: حرجة","Status: Critical")}
            </span>
          </div>
        </div>

        <div style="margin-top:16px;display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 250px), 1fr));gap:14px;">
          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${d("trendingUp",12)} ${e("المشروع الأكثر تقدماً","Top Progressing Project")}</span>
            <strong style="font-size:13px;color:var(--ink);display:block;">${n(w?e(w.nameAr,w.nameEn):"—")}</strong>
            <span style="font-size:11px;color:var(--brand-teal);font-weight:bold;">${w?`${Number(w.progress)||0}% ${e("إنجاز","completed")}`:""}</span>
          </div>

          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${d("building",12)} ${e("التخصص الأكبر حجماً","Largest Active Discipline")}</span>
            <strong style="font-size:13px;color:var(--ink);display:block;">${n(W)}</strong>
            <span style="font-size:11px;color:var(--ink-soft);">${A[0]?`${A[0].total} ${e("مهمة ومخرج مسجل","deliverables registered")}`:""}</span>
          </div>

          <div style="background:var(--surface);padding:12px 14px;border-radius:10px;border:1px solid var(--line);">
            <span style="font-size:11px;color:var(--muted);font-weight:700;display:flex;align-items:center;gap:5px;margin-bottom:4px;">${d("alert",12)} ${e("أولويات تحتاج انتباهك","Critical Attention Need")}</span>
            <strong style="font-size:13px;color:${r>0?"var(--red)":"var(--teal)"};display:block;">
              ${r>0?`${r} ${e("مهام تجاوزت موعد التسليم","tasks overdue")}`:e("جميع المواعيد منتظمة ومستقرة","All schedules on track")}
            </strong>
            <span style="font-size:11px;color:var(--ink-soft);">${h>0?`${h} ${e("مهام بانتظار فك الحجب","blocked tasks")}`:e("لا توجد مهام محجوبة","Zero blockers")}</span>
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
            <span class="status-badge on_track">${i}%</span>
          </div>
          <div class="report-bars">
            ${A.length?A.map(k=>`
              <div class="report-bar-row">
                <span title="${n(k.name)}" style="display:flex;align-items:center;gap:6px;min-width:0;">
                  <span style="flex-shrink:0;">${X(k.name)}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${n(k.name)}</span>
                </span>
                <div class="report-bar-track" title="${k.percentage}%">
                  <div class="report-bar-fill" style="width:${k.percentage}%;"></div>
                </div>
                <strong>${k.percentage}%</strong>
              </div>
            `).join(""):`<div class="empty">${T("noTasks")}</div>`}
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
                <div style="width:${L}%;background:var(--mint-strong);" title="${e("على المسار","On Track")}: ${m}"></div>
                <div style="width:${H}%;background:var(--amber);" title="${e("يحتاج انتباه","At Risk")}: ${t}"></div>
                <div style="width:${q}%;background:var(--red);" title="${e("متأخر","Off Track")}: ${c}"></div>
                <div style="width:${U}%;background:var(--teal);" title="${e("مكتمل","Completed")}: ${$}"></div>
              </div>
            </div>

            <div class="report-stat-list">
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--mint-strong);"></span>
                  ${T("onTrack")}
                </span>
                <strong style="color:var(--mint-strong)">${m}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--amber);"></span>
                  ${T("atRisk")}
                </span>
                <strong style="color:var(--amber)">${t}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);"></span>
                  ${T("offTrack")}
                </span>
                <strong style="color:var(--red)">${c}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--teal);"></span>
                  ${T("completed")}
                </span>
                <strong style="color:var(--teal)">${$}</strong>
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
                <strong style="color:var(--blue)">${u}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--amber);flex-shrink:0;"></span>${e("قيد المراجعة والاعتماد","Under Review & Approval")}</span>
                <strong style="color:var(--amber)">${l}</strong>
              </div>
              <div class="report-stat">
                <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--mint-strong);flex-shrink:0;"></span>${e("مهام مكتملة","Completed")}</span>
                <strong style="color:var(--mint-strong)">${s}</strong>
              </div>
              ${h>0?`
                <div class="report-stat">
                  <span style="display:flex;align-items:center;gap:7px;"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);flex-shrink:0;"></span>${e("مهام متوقفة / محجوبة","Blocked Tasks")}</span>
                  <strong style="color:var(--red)">${h}</strong>
                </div>
              `:""}
            </div>
          </section>
        </div>
      </div>
    </div>
  `}function le(v,g){return`
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${e("التحليل التفصيلي للأقسام والتخصصات الهندسية","Engineering Disciplines & Deliverables Breakdown")}</h2>
          <p class="panel-subtitle">${e("إحصائيات الإنجاز والوزن التراكمي ومخرجات كل قسم تخصصي في المحفظة.","Detailed progress, weighted impact, and deliverable health for every discipline.")}</p>
        </div>
        <button class="btn btn-soft btn-sm" data-action="export-disciplines-excel">
          ${d("document",14)} ${e("تصدير التخصصات (Excel)","Export Disciplines (Excel)")}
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
            ${v.length?v.map(a=>{const i=g?Math.round(a.total/g*100):0,s=a.overdue===0&&a.percentage>=50,u=a.overdue>0;return`
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span class="discipline-icon-badge" style="width:32px;height:32px;border-radius:8px;background:var(--mint);color:var(--teal);display:grid;place-items:center;flex-shrink:0;">
                        ${X(a.name,16)}
                      </span>
                      <div>
                        <strong style="font-size:13px;color:var(--ink);display:block;">${n(a.name)}</strong>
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
                  <td style="font-size:12px;color:var(--ink-soft);">${i}%</td>
                  <td>
                    <span class="badge ${u?"badge-red":s?"badge-teal":"badge-amber"}" style="font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
                      ${u?`${d("alert",12)} ${a.overdue} ${e("متأخرة","overdue")}`:s?`${d("check",12)} ${e("ممتاز","On Track")}`:`${d("clock",12)} ${e("جارٍ التنفيذ","Active")}`}
                    </span>
                  </td>
                </tr>
              `}).join(""):`
              <tr>
                <td colspan="6"><div class="empty">${T("noTasks")}</div></td>
              </tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `}function oe(v,g){return`
    <div class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">${e("مصفوفة كفاءة وضغط فريق العمل","Team Capacity & Workload Matrix")}</h2>
          <p class="panel-subtitle">${e("توزيع المهام النشطة، المكتملة، والمتأخرة ومعدل الضغط لكل عضو في الفريق.","Active tasks, completion rate, and workload pressure indicator for each team member.")}</p>
        </div>
        <button class="btn btn-soft btn-sm" data-action="export-team-workload-excel">
          ${d("document",14)} ${e("تصدير حمولة الفريق (Excel)","Export Team Load (Excel)")}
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
            ${v.length?v.map(a=>{const i=a.user,s=a.capacity==="idle"?`<span class="badge" style="background:var(--surface-soft);color:var(--ink-soft);border:1px solid var(--line);display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--mint-strong);"></span>${e("متاح للمهام","Available")}</span>`:a.capacity==="optimal"?`<span class="badge badge-teal" style="display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--teal);"></span>${e("حمولة متزنة","Balanced")}</span>`:a.capacity==="high"?`<span class="badge badge-amber" style="display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--amber);"></span>${e("حمولة مرتفعة","High Load")}</span>`:`<span class="badge badge-red" style="display:inline-flex;align-items:center;gap:5px;"><span class="report-status-dot" style="width:6px;height:6px;border-radius:50%;background:var(--red);"></span>${e("عبء حرج / تأخير","Overloaded")}</span>`;return`
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;">
                      ${ie(i,"mini-avatar")}
                      <div>
                        <strong style="font-size:13px;color:var(--ink);display:block;">${n(e(i.name,i.nameEn||i.name))}</strong>
                        <span style="font-size:11px;color:var(--muted);">${n(i.email||"")}</span>
                      </div>
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${n(re(i))}</td>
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
  `}function de(v,g,a){const i=g.filter(s=>s.health==="at_risk"||s.health==="off_track");return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- Overdue Tasks Register -->
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 class="panel-title" style="color:var(--red);display:flex;align-items:center;gap:6px;">
              ${d("alert",16)} ${e("سجل المهام المتأخرة والحرجة","Overdue & Critical Tasks Register")} (${v.length})
            </h2>
            <p class="panel-subtitle">${e("قائمة بالمهام التي تجاوزت تاريخ التسليم المعتمد وتتطلب اتخاذ إجراء إداري فوري.","List of tasks past approved deadline requiring immediate managerial intervention.")}</p>
          </div>
          <button class="btn btn-soft btn-sm" data-action="export-risks-excel">
            ${d("document",14)} ${e("تصدير قائمة المخاطر (Excel)","Export Risks (Excel)")}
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
              ${v.length?v.map(s=>{const u=Q(s.dueDate),l=(f.data?.projects||[]).find(h=>h.id===s.projectId),r=s.assignee?e(s.assignee.name,s.assignee.nameEn||s.assignee.name):"—";return`
                  <tr>
                    <td>
                      <strong style="display:block;font-size:13px;color:var(--ink);">${n(e(s.titleAr,s.titleEn))}</strong>
                      <span style="font-size:10.5px;color:var(--muted);">${n(s.templateId||e("مخرج مخصص","Custom Deliverable"))}</span>
                    </td>
                    <td>
                      <span class="badge badge-teal" style="font-size:10.5px;">${n(l?l.code:"—")}</span>
                      <span style="font-size:11px;color:var(--ink);margin-inline-start:4px;">${n(l?e(l.nameAr,l.nameEn):"—")}</span>
                    </td>
                    <td>${n(r)}</td>
                    <td>
                      <span class="badge ${s.priority==="urgent"?"badge-red":s.priority==="high"?"badge-amber":"badge-blue"}" style="font-size:10.5px;">
                        ${n(V(s.priority||"medium"))}
                      </span>
                    </td>
                    <td style="font-size:12px;color:var(--ink);">${C(s.dueDate,!0)}</td>
                    <td>
                      <span class="badge badge-red" style="font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                        ${d("clock",12)} ${u} ${e("يوم تأخير","days late")}
                      </span>
                    </td>
                    <td style="text-align:end;">
                      <button class="btn btn-soft btn-xs" data-action="open-task" data-task-id="${n(s.id)}">
                        ${d("edit",12)} ${e("متابعة","Review")}
                      </button>
                    </td>
                  </tr>
                `}).join(""):`
                <tr>
                  <td colspan="7">
                    <div class="empty" style="padding:28px 10px;">
                      <span style="width:44px;height:44px;border-radius:12px;background:var(--mint);color:var(--teal);display:grid;place-items:center;margin:0 auto 10px;">${d("check",22)}</span>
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
            <h2 class="panel-title">${e("المشاريع ذات المخاطر والانحراف","Projects Requiring Escalation")} (${i.length})</h2>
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
              ${i.length?i.map(s=>`
                <tr>
                  <td><strong style="color:var(--brand-teal);">${n(s.code)}</strong></td>
                  <td><strong>${n(e(s.nameAr,s.nameEn))}</strong></td>
                  <td>${n(e(s.clientAr,s.clientEn))||"—"}</td>
                  <td>${n(s.manager?e(s.manager.name,s.manager.nameEn||s.manager.name):"—")}</td>
                  <td><span class="status-badge ${n(s.health)}">${n(N(s.health))}</span></td>
                  <td><strong>${s.progress||0}%</strong></td>
                  <td>${C(s.dueDate,!0)}</td>
                  <td style="text-align:end;">
                    <button class="btn btn-soft btn-xs" data-action="open-project" data-project-id="${n(s.id)}" style="display:inline-flex;align-items:center;gap:4px;">
                      <span>${e("عرض","View")}</span> ${d(f.lang==="ar"?"arrowLeft":"arrow",12)}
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
  `}function ce(v,g){const a=v.filter(l=>l.status==="approved"),i=v.filter(l=>l.status==="review"||l.status==="approval"),s=v.filter(l=>!l.status||l.status==="draft"),u=v.filter(l=>l.status==="superseded");return`
    <div style="display:flex;flex-direction:column;gap:20px;">
      <!-- Document Status Cards -->
      <div class="metrics-grid">
        <article class="metric-card teal">
          <div class="metric-top"><span class="metric-label">${e("مخططات معتمدة","Approved Drawings")}</span><span style="color:var(--teal);">${d("check",16)}</span></div>
          <div class="metric-value">${a.length}</div>
          <span class="metric-note up">${e("جاهزة للتنفيذ","Ready for construction")}</span>
        </article>
        <article class="metric-card amber">
          <div class="metric-top"><span class="metric-label">${e("قيد المراجعة الفنية","Under Review")}</span><span style="color:var(--amber);">${d("eye",16)}</span></div>
          <div class="metric-value">${i.length}</div>
          <span class="metric-note alert">${e("بانتظار موافقة المهندس","Awaiting engineer approval")}</span>
        </article>
        <article class="metric-card blue">
          <div class="metric-top"><span class="metric-label">${e("مسودات وتعديلات","Drafts / Revisions")}</span><span style="color:var(--blue);">${d("edit",16)}</span></div>
          <div class="metric-value">${s.length}</div>
          <span class="metric-note">${e("عمل جارٍ","Work in progress")}</span>
        </article>
        <article class="metric-card red">
          <div class="metric-top"><span class="metric-label">${e("مخططات ملغاة / مستبدلة","Superseded")}</span><span style="color:var(--red);">${d("archive",16)}</span></div>
          <div class="metric-value">${u.length}</div>
          <span class="metric-note">${e("إصدارات سابقة مؤرشفة","Archived previous revisions")}</span>
        </article>
      </div>

      <!-- Drawings Register Table -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${e("سجل المخططات والمستندات الهندسية (Drawings Register)","Drawings & Blueprints Submittals Register")} (${v.length})</h2>
            <p class="panel-subtitle">${e("قائمة المخططات الهندسية المعتمدة والمرفوعة مع الحجم، الحالة، وإمكانية المعاينة.","Registered engineering blueprints, upload status, revisions, and direct preview.")}</p>
          </div>
          <button class="btn btn-soft btn-sm" data-action="export-drawings-excel">
            ${d("document",14)} ${e("تصدير السجل (Excel)","Export Register (Excel)")}
          </button>
        </div>

        <div class="table-wrap report-drawings-table-wrap">
          <table class="data-table report-drawings-table">
            <thead>
              <tr>
                <th>${e("اسم المخطط / الملف","File / Blueprint Name")}</th>
                <th>${e("المشروع","Project")}</th>
                <th>${e("الحالة","Status")}</th>
                <th>${e("الحجم","Size")}</th>
                <th>${e("تاريخ الرفع","Date")}</th>
                <th class="report-drawings-actions-col">${e("المعاينة والتحميل","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${v.length?v.map(l=>{const r=g.find(m=>m.id===l.projectId),h=l.size>1048576?(l.size/1048576).toFixed(1)+" MB":Math.round((l.size||0)/1024)+" KB";return`
                  <tr>
                    <td class="report-drawings-file-cell">
                      <div class="report-drawings-file-wrap" data-action="preview-doc" data-doc-id="${n(l.id)}">
                        <span class="report-drawings-file-icon">${d("document",15)}</span>
                        <div class="report-drawings-file-copy">
                          <strong title="${n(l.originalName||l.name||"Drawing.pdf")}">${n(l.originalName||l.name||"Drawing.pdf")}</strong>
                          <span>${n(l.mimeType||"application/pdf")}</span>
                        </div>
                      </div>
                    </td>
                    <td class="report-drawings-proj-cell">
                      <span class="badge badge-teal" style="font-size:10.5px;">${n(r?r.code:"—")}</span>
                      <span class="report-drawings-proj-name" title="${n(r?e(r.nameAr,r.nameEn):"")}">${n(r?e(r.nameAr,r.nameEn):"—")}</span>
                    </td>
                    <td style="white-space:nowrap;">
                      <span class="status-badge ${n(l.status||"draft")}">
                        ${n(N(l.status||"draft"))}
                      </span>
                    </td>
                    <td style="font-size:12px;color:var(--ink-soft);white-space:nowrap;">${h}</td>
                    <td style="font-size:12px;color:var(--ink-soft);white-space:nowrap;">${C(l.createdAt,!0)}</td>
                    <td class="report-drawings-actions-col">
                      <div class="report-drawings-actions-group">
                        <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${n(l.id)}" title="${e("معاينة","Preview")}">
                          ${d("eye",14)}
                        </button>
                        <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${n(l.id)}" style="color:var(--blue);" title="${e("تحميل","Download")}">
                          ${d("download",14)}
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
  `}async function ue(){if(!_("export_reports")&&!z()){y(e("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{projects:v=[],tasks:g=[]}=f.data||{},a=v.filter(p=>!p.deletedAt&&!p.deleted_at),i=g.filter(p=>!p.deletedAt&&!p.deleted_at),s=f.reportProjectFilter||"all",u=f.reportTimeframe||"all",l=I(i,s,u),r=Z(l);if(!r.length){y(e("لا توجد بيانات تخصصات لتصديرها.","No discipline data to export."),!0);return}const h=B(),m=s==="all"?null:a.find(p=>p.id===s),t=s==="all"?e("كافة مشاريع المحفظة","All Portfolio Projects"):m?e(m.nameAr,m.nameEn):s,c={title:`${n(b(h.displayName))} - ${e("تقرير تحليل التخصصات الهندسية والمخرجات","Engineering Disciplines & Deliverables Report")}`,subtitle:`${e("نطاق المشروع:","Project Scope:")} ${n(b(t))} | ${e("الفترة:","Timeframe:")} ${n(b(u))}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${n(O(new Date))} ${n(S(new Date))}`,headers:[e("التخصص الهندسي","Engineering Discipline"),e("إجمالي المخرجات","Total Deliverables"),e("المكتمل","Done"),e("نسبة الإنجاز","Completion Rate"),e("الحصة من المهام","Share"),e("المهام المتأخرة","Overdue Tasks")],rows:r.map(p=>{const x=l.length?Math.round(p.total/l.length*100):0;return[{val:n(b(p.name))},{val:p.total,style:"text-align:center;"},{val:p.done,style:"text-align:center;"},{val:`${p.percentage}%`,style:"text-align:center;"},{val:`${x}%`,style:"text-align:center;"},{val:p.overdue,style:`text-align:center;color:${p.overdue>0?"#dc2626":"#16a34a"};`}]})},$=await M(p=>`
      <table>
        <tr><th colspan="${p.headers.length}" class="title">${p.title}</th></tr>
        <tr><td colspan="${p.headers.length}" class="subtitle">${p.subtitle}</td></tr>
        <tr><td colspan="${p.headers.length}" class="meta">${p.meta}</td></tr>
        <tr>
          ${p.headers.map(x=>`<th class="header">${x}</th>`).join("")}
        </tr>
        ${p.rows.map(x=>`
          <tr>
            ${x.map(P=>`<td style="${P.style||""}">${P.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,c);F(`DARC_Disciplines_${Date.now()}`,$),y(e("تم تصدير تقرير التخصصات بنجاح.","Disciplines report exported successfully."))}async function ve(){if(!_("export_reports")&&!z()){y(e("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{tasks:v=[],users:g=[]}=f.data||{},a=I(v.filter(r=>!r.deletedAt&&!r.deleted_at),f.reportProjectFilter||"all",f.reportTimeframe||"all"),i=G(a,g);if(!i.length){y(e("لا توجد بيانات فريق لتصديرها.","No team data to export."),!0);return}const s=B(),u={title:`${n(b(s.displayName))} - ${e("تقرير أداء وحمولة فريق العمل الهندسي","Engineering Team Workload & Capacity Report")}`,subtitle:`${e("إجمالي أعضاء الفريق:","Total Members:")} ${i.length} | ${e("المهام الإجمالية:","Total Tasks:")} ${a.length}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${n(O(new Date))} ${n(S(new Date))}`,headers:[e("عضو الفريق","Member Name"),e("المسمى الوظيفي","Job Title"),e("إجمالي المهام","Total Tasks"),e("المهام النشطة","Active"),e("المكتملة","Completed"),e("المتأخرة","Overdue"),e("حالة الحمولة","Capacity")],rows:i.map(r=>[{val:n(b(e(r.user.name,r.user.nameEn||r.user.name)))},{val:n(b(e(r.user.jobTitleAr,r.user.jobTitleEn||r.user.jobTitleAr)||"—"))},{val:r.total,style:"text-align:center;"},{val:r.active,style:"text-align:center;"},{val:r.done,style:"text-align:center;color:#16a34a;"},{val:r.overdue,style:`text-align:center;color:${r.overdue>0?"#dc2626":"#16a34a"};`},{val:n(b(r.capacityLabel)),style:"text-align:center;"}])},l=await M(r=>`
      <table>
        <tr><th colspan="${r.headers.length}" class="title">${r.title}</th></tr>
        <tr><td colspan="${r.headers.length}" class="subtitle">${r.subtitle}</td></tr>
        <tr><td colspan="${r.headers.length}" class="meta">${r.meta}</td></tr>
        <tr>
          ${r.headers.map(h=>`<th class="header">${h}</th>`).join("")}
        </tr>
        ${r.rows.map(h=>`
          <tr>
            ${h.map(m=>`<td style="${m.style||""}">${m.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,u);F(`DARC_Team_Workload_${Date.now()}`,l),y(e("تم تصدير تقرير حمولة الفريق بنجاح.","Team workload report exported successfully."))}async function he(){if(!_("export_reports")&&!z()){y(e("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{projects:v=[],tasks:g=[]}=f.data||{},a=v.filter(t=>!t.deletedAt&&!t.deleted_at),i=g.filter(t=>!t.deletedAt&&!t.deleted_at),s=f.reportProjectFilter||"all",u=I(i,s,"all").filter(R),l=(s==="all"?a:a.filter(t=>t.id===s)).filter(t=>t.health==="at_risk"||t.health==="off_track");if(!u.length&&!l.length){y(e("لا توجد مهام أو مشاريع متأخرة حالياً لتصديرها.","No overdue tasks or at-risk projects to export."));return}const r=B(),h={title:`${n(b(r.displayName))} - ${e("سجل المخاطر والتأخيرات الهندسية (Risk & Delay Register)","Engineering Risk & Delay Register")}`,exportDate:`${e("تاريخ التصدير:","Export Date:")} ${n(O(new Date))} ${n(S(new Date))}`,section1Title:`${e("المهام والمخرجات المتأخرة عن موعدها","Overdue Deliverables & Tasks")} (${u.length})`,headers1:[e("المهمة / المخرج","Deliverable"),e("رمز المشروع","Project Code"),e("المشروع","Project Name"),e("المسؤول","Assignee"),e("الأولوية","Priority"),e("تاريخ الاستحقاق","Due Date"),e("أيام التأخير","Days Overdue")],rows1:u.map(t=>{const c=a.find(x=>x.id===t.projectId),$=Q(t.dueDate),p=t.assignee?e(t.assignee.name,t.assignee.nameEn||t.assignee.name):"—";return[{val:n(b(e(t.titleAr,t.titleEn)))},{val:n(b(c?.code||"—")),style:"text-align:center;"},{val:n(b(c?e(c.nameAr,c.nameEn):"—"))},{val:n(b(p))},{val:n(b(V(t.priority||"medium"))),style:"text-align:center;"},{val:n(C(t.dueDate,!0)),style:"text-align:center;"},{val:$,style:"text-align:center;color:#dc2626;font-weight:bold;"}]}),section2Title:`${e("المشاريع ذات المخاطر والانحراف","Projects Requiring Management Escalation")} (${l.length})`,headers2:[e("رمز المشروع","Project Code"),e("اسم المشروع","Project Name"),e("العميل","Client"),e("مدير المشروع","Manager"),e("الحالة","Status"),e("الإنجاز","Progress")],rows2:l.map(t=>[{val:n(b(t.code)),style:"text-align:center;font-weight:bold;"},{val:n(b(e(t.nameAr,t.nameEn))),colspan:2},{val:n(b(e(t.clientAr,t.clientEn)||"—"))},{val:n(b(t.manager?e(t.manager.name,t.manager.nameEn||t.manager.name):"—"))},{val:n(b(N(t.health))),style:`text-align:center;color:${t.health==="off_track"?"#dc2626":"#d97706"};`},{val:`${Number(t.progress)||0}%`,style:"text-align:center;"}])},m=await M(t=>`
      <table>
        <tr><th colspan="7" class="title">${t.title}</th></tr>
        <tr><td colspan="7" class="meta">${t.exportDate}</td></tr>
        
        <!-- Section 1: Overdue Tasks -->
        <tr><th colspan="7" class="header" style="background:#fecaca;color:#991b1b;font-size:14px;">${t.section1Title}</th></tr>
        <tr>
          ${t.headers1.map(c=>`<th class="header">${c}</th>`).join("")}
        </tr>
        ${t.rows1.map(c=>`
          <tr>
            ${c.map($=>`<td style="${$.style||""}">${$.val}</td>`).join("")}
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
        ${t.rows2.map(c=>`
          <tr>
            ${c.map($=>`<td ${$.colspan?`colspan="${$.colspan}"`:""} style="${$.style||""}">${$.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,h);F(`DARC_Risks_Register_${Date.now()}`,m),y(e("تم تصدير سجل المخاطر بنجاح.","Risk register exported successfully."))}async function me(){if(!_("export_reports")&&!z()){y(e("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{projects:v=[],documents:g=[]}=f.data||{},a=v.filter(t=>!t.deletedAt&&!t.deleted_at),i=f.reportProjectFilter||"all",s=i==="all"?(g||[]).filter(t=>!t.deletedAt&&!t.deleted_at):(g||[]).filter(t=>t.projectId===i&&!t.deletedAt&&!t.deleted_at);if(!s.length){y(e("لا توجد مخططات مرفوعة لتصديرها.","No drawings to export."),!0);return}const u=B(),l=i==="all"?null:a.find(t=>t.id===i),r=i==="all"?e("كافة مشاريع المحفظة","All Portfolio Projects"):l?e(l.nameAr,l.nameEn):i,h={title:`${n(b(u.displayName))} - ${e("سجل المخططات والمستندات الهندسية (Drawings Register)","Drawings & Blueprints Submittals Register")}`,subtitle:`${e("نطاق المشروع:","Project Scope:")} ${n(b(r))} | ${e("إجمالي المخططات:","Total Blueprints:")} ${s.length}`,meta:`${e("تاريخ التصدير:","Export Date:")} ${n(O(new Date))} ${n(S(new Date))}`,headers:[e("اسم المخطط / الملف","File / Blueprint Name"),e("رمز المشروع","Project Code"),e("اسم المشروع","Project Name"),e("الحالة","Status"),e("حجم الملف","Size"),e("تاريخ الرفع","Upload Date")],rows:s.map(t=>{const c=a.find(p=>p.id===t.projectId),$=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB";return[{val:n(b(t.originalName||t.name||"Drawing.pdf"))},{val:n(b(c?.code||"—")),style:"text-align:center;"},{val:n(b(c?e(c.nameAr,c.nameEn):"—"))},{val:n(b(N(t.status||"draft"))),style:"text-align:center;"},{val:n($),style:"text-align:center;"},{val:n(C(t.createdAt,!0)),style:"text-align:center;"}]})},m=await M(t=>`
      <table>
        <tr><th colspan="${t.headers.length}" class="title">${t.title}</th></tr>
        <tr><td colspan="${t.headers.length}" class="subtitle">${t.subtitle}</td></tr>
        <tr><td colspan="${t.headers.length}" class="meta">${t.meta}</td></tr>
        <tr>
          ${t.headers.map(c=>`<th class="header">${c}</th>`).join("")}
        </tr>
        ${t.rows.map(c=>`
          <tr>
            ${c.map($=>`<td style="${$.style||""}">${$.val}</td>`).join("")}
          </tr>
        `).join("")}
      </table>
    `,h);F(`DARC_Drawings_Register_${Date.now()}`,m),y(e("تم تصدير سجل المخططات بنجاح.","Drawings register exported successfully."))}export{Z as computeDisciplinesBreakdown,G as computeTeamWorkload,ue as exportDisciplinesExcel,me as exportDrawingsExcel,he as exportRisksExcel,ve as exportTeamWorkloadExcel,Q as getDaysOverdue,X as getDisciplineIcon,I as getReportFilteredTasks,ge as renderReports};
