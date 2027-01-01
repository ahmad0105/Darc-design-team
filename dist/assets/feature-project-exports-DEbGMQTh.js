import{$ as U,At as p,Ft as $,J as e,Kt as f,Q as T,V as t,Wt as w,Y as B,bt as _,dt as z,p as A,tt as S,wt as Y}from"./core-boot-RQY47_FN.js";function K(){const d=(f.data?.projects||[]).filter(r=>!r.deletedAt&&!r.deleted_at);if(!d||!d.length){w(t("لا توجد بيانات لتصديرها.","No data to export."),!0);return}const i=S(),l=T(),s=11;let c="<table>";c+=`<tr><td colspan="${s}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${_(i.logoUrl)?`<img src="${e(i.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${e(p(i.displayName))}</span>
  </td></tr>`,c+=`<tr><td colspan="${s}" class="subtitle">${t("تقرير حالة مشاريع المحفظة الهندسية","Portfolio Projects Status Report")}</td></tr>`,c+=`<tr><td colspan="${s}" class="meta">${t("تاريخ الإصدار:","Generated on:")} ${l}</td></tr>`,c+=`<tr><td colspan="${s}" style="border:none;"></td></tr>`,c+=`<tr class="header">
    <td>${t("كود المشروع","Code")}</td>
    <td>${t("اسم المشروع (عربي)","Project Name (Ar)")}</td>
    <td>${t("اسم المشروع (إنجليزي)","Project Name (En)")}</td>
    <td>${t("العميل / المالك","Client")}</td>
    <td>${t("مدير المشروع","Manager")}</td>
    <td>${t("المرحلة","Lifecycle")}</td>
    <td>${t("الصحة التشغيلية","Health")}</td>
    <td>${t("تاريخ البدء","Start Date")}</td>
    <td>${t("تاريخ التسليم","Due Date")}</td>
    <td>${t("نسبة الإنجاز","Progress %")}</td>
    <td>${t("عدد أعضاء الفريق","Team Size")}</td>
  </tr>`,d.forEach(r=>{const h=r.manager?t(r.manager.name,r.manager.nameEn||r.manager.name):"";c+=`<tr>
      <td>${e(p(r.code))}</td>
      <td>${e(p(r.nameAr))}</td>
      <td>${e(p(r.nameEn))}</td>
      <td>${e(p(t(r.clientAr,r.clientEn)))}</td>
      <td>${e(p(h))}</td>
      <td>${e(p($(r.lifecycle)))}</td>
      <td>${e(p($(r.health)))}</td>
      <td>${e(p(r.startDate||""))}</td>
      <td>${e(p(r.dueDate||""))}</td>
      <td>${Number(r.progress)||0}%</td>
      <td>${Number(r.memberCount)||0}</td>
    </tr>`}),c+="</table>",B(`DARC_Portfolio_Report_${new Date().toISOString().split("T")[0]}`,c),w(t("تم بدء تحميل تقرير المحفظة.","Portfolio report download started.")),A("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:t("تقرير حالة مشاريع المحفظة (Excel)","Portfolio Projects Report (Excel)"),count:d.length}})}).catch(()=>{})}function Q(d){const i=(f.data?.projects||[]).find(a=>a.id===d&&!a.deletedAt&&!a.deleted_at);if(!i)return;const l=(f.data?.tasks||[]).filter(a=>a.projectId===d&&!a.deletedAt&&!a.deleted_at);if(!l.length){w(t("لا توجد مهام لهذا المشروع لتصديرها.","No tasks to export."),!0);return}const s=S(),c=f.data?.users||[],r=new Map(c.map(a=>[a.id,a]));function h(a){if(!a)return"—";const x=r.get(a);return x?t(x.name,x.nameEn||x.name):a}const v=T(),y=11;let b="<table>";b+=`<tr><td colspan="${y}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${_(s.logoUrl)?`<img src="${e(s.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${e(p(s.displayName))}</span>
  </td></tr>`,b+=`<tr><td colspan="${y}" class="subtitle">${t("تقرير مهام ومخرجات المشروع:","Project Tasks & Deliverables Report:")} ${e(t(i.nameAr,i.nameEn))} (${e(i.code)})</td></tr>`,b+=`<tr><td colspan="${y}" class="meta">${t("العميل / المالك:","Client:")} ${e(t(i.clientAr,i.clientEn))||"—"} | ${t("تاريخ الإصدار:","Generated on:")} ${v}</td></tr>`,b+=`<tr><td colspan="${y}" style="border:none;"></td></tr>`,b+=`<tr class="header">
    <td>${t("كود المخرج","Code")}</td>
    <td>${t("المهمة (عربي)","Task (Ar)")}</td>
    <td>${t("المهمة (إنجليزي)","Task (En)")}</td>
    <td>${t("التخصص / القسم","Category")}</td>
    <td>${t("المنفذ المسؤول","Assignee")}</td>
    <td>${t("المراجع الهندسي","Reviewer")}</td>
    <td>${t("المعتمد النهائي","Approver")}</td>
    <td>${t("الحالة","Status")}</td>
    <td>${t("تاريخ البدء","Start Date")}</td>
    <td>${t("تاريخ التسليم","Due Date")}</td>
    <td>${t("الإنجاز","Progress %")}</td>
  </tr>`,l.forEach((a,x)=>{const m=a.templateId?a.templateId.replace("tpl-","#"):a.id?`#${a.id.slice(-6)}`:`#${x+1}`,n=h(a.assigneeId||a.assignee_id),k=h(a.reviewerId||a.reviewer_id),P=h(a.approverId||a.approver_id);b+=`<tr>
      <td style="text-align:center;font-weight:bold;">${e(p(m))}</td>
      <td>${e(p(a.titleAr))}</td>
      <td>${e(p(a.titleEn))}</td>
      <td>${e(p(t(a.categoryAr,a.categoryEn)))}</td>
      <td>${e(p(n))}</td>
      <td style="color:#0369a1;">${e(p(k))}</td>
      <td style="color:#047857;">${e(p(P))}</td>
      <td>${e(p($(a.status)))}</td>
      <td>${e(p(a.startDate||""))}</td>
      <td>${e(p(a.dueDate||""))}</td>
      <td style="font-weight:bold;">${Number(a.progress)||0}%</td>
    </tr>`}),b+="</table>",B(`DARC_Project_${i.code}_${new Date().toISOString().split("T")[0]}`,b),w(t("تم بدء تحميل تقرير المهام.","Report download started.")),A("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:d,details:{title:t(`تقرير مهام مشروع: ${i.nameAr}`,`Project Tasks Report: ${i.nameEn||i.nameAr}`),taskCount:l.length}})}).catch(()=>{})}function V(d,i=!1){const l=(f.data?.projects||[]).find(o=>o.id===d&&!o.deletedAt&&!o.deleted_at);if(!l)return;const s=(f.data?.tasks||[]).filter(o=>o.projectId===d&&!o.deletedAt&&!o.deleted_at);if(!s.length){w(t("لا توجد مهام لهذا المشروع لطباعة التقرير.","No tasks to print report."),!0);return}const c=S(),r=f.data?.users||[],h=new Map(r.map(o=>[o.id,o]));function v(o){if(!o)return"—";const g=h.get(o);return g?t(g.name,g.nameEn||g.name):o}function y(o){if(!o?.dueDate||["done","completed","canceled"].includes(o.status))return!1;const g=Y(o.dueDate);return g?g<new Date:!1}const b=s.length,a=s.filter(o=>["done","completed"].includes(o.status)).length,x=s.filter(o=>["review","approval"].includes(o.status)).length;s.filter(o=>o.status==="in_progress").length;const m=s.filter(o=>y(o)).length,n=new Date,k=T(n),P=U(n),O=new Map;s.forEach(o=>{const g=t(o.categoryAr,o.categoryEn)||t(o.typeAr,o.typeEn)||t("عام","General"),u=O.get(g)||{total:0,completed:0,weight:0,progressSum:0},E=Number(o.weight||1);u.total++,["done","completed"].includes(o.status)&&u.completed++,u.weight+=E,u.progressSum+=(o.progress||0)*E,O.set(g,u)});const R=Array.from(O.entries()).map(([o,g])=>({name:o,percent:g.weight?Math.round(g.progressSum/g.weight):0,completed:g.completed,total:g.total})),C=i?t("تقرير تسليمات ومخرجات المشروع للمالك والعميل","Client Deliverables & Milestone Brief"):t("تقرير الإنجاز التنفيذي والمخرجات والاعتمادات الهندسية","Official Executive Engineering & Deliverables Audit");i?t("ملخص رسمي لمخرجات ومخططات المشروع المعتمدة وتواريخ التسليم التعاقدية.","Official summary of approved architectural drawings, milestones, and deliverables."):t("بيان تفصيلي بمسار التنفيذ ومسؤوليات المراجعة والاعتماد لكافة مخرجات المشروع.","Detailed execution readout with review and approval sign-offs for all project assets.");const J=s.map((o,g)=>{const u=o.templateId?o.templateId.replace("tpl-","#"):o.id?`#${o.id.slice(-6)}`:`#${g+1}`,E=t(o.titleAr,o.titleEn),I=t(o.categoryAr,o.categoryEn)||t(o.typeAr,o.typeEn)||"—",L=$(o.status),j=o.progress||0,F=o.dueDate||"—";if(i)return`
        <tr>
          <td style="text-align:center;font-weight:bold;color:#475569;">${g+1}</td>
          <td style="text-align:center;font-weight:600;color:#0d6269;">${e(u)}</td>
          <td style="font-weight:600;">${e(E)}</td>
          <td style="text-align:center;">${e(I)}</td>
          <td style="text-align:center;"><span class="badge ${e(o.status)}">${e(L)}</span></td>
          <td style="text-align:center;direction:ltr;">${e(F)}</td>
          <td style="text-align:center;font-weight:bold;color:${j===100?"#0d6269":"#1e293b"};">${j}%</td>
        </tr>
      `;const G=v(o.assigneeId||o.assignee_id),W=v(o.reviewerId||o.reviewer_id),X=v(o.approverId||o.approver_id);return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${g+1}</td>
        <td style="text-align:center;font-weight:600;color:#0d6269;">${e(u)}</td>
        <td style="font-weight:600;">${e(E)}</td>
        <td style="text-align:center;">${e(I)}</td>
        <td>${e(G)}</td>
        <td style="color:#0369a1;font-weight:600;">${e(W)}</td>
        <td style="color:#047857;font-weight:600;">${e(X)}</td>
        <td style="text-align:center;"><span class="badge ${e(o.status)}">${e(L)}</span></td>
        <td style="text-align:center;direction:ltr;">${e(F)}</td>
        <td style="text-align:center;font-weight:bold;color:${j===100?"#0d6269":"#1e293b"};">${j}%</td>
      </tr>
    `}).join(""),M=`
    <!DOCTYPE html>
    <html lang="${f.lang}" dir="${f.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${e(c.displayName)} - ${e(l.code)} - ${i?"Client_Report":"Executive_Report"}</title>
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
          text-align: ${f.lang==="ar"?"left":"right"};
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
          text-align: ${f.lang==="ar"?"right":"left"};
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
          <strong style="color:#0d6269;font-size:13px;">${e(C)}</strong>
          <div style="font-size:11px;color:#64748b;">${t("معاينة التقرير جاهزة للطباعة أو الحفظ المباشر كملف PDF رسمي.","Ready for printing or saving directly as an official executive PDF file.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-toolbar" data-print-action="print">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${t("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn-toolbar-ghost" data-print-action="close">
            <span style="display:inline-flex;align-items:center;gap:4px;">${z("close",12)} ${t("إغلاق","Close")}</span>
          </button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${_(c.logoUrl)?`
            <img src="${e(c.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />
          `:`
            <div class="brand-logo-fallback">D</div>
          `}
          <h1 class="brand-title">${e(c.displayName)}</h1>
          <div class="brand-sub">${t("مكتب الاستشارات والتصميم الهندسي","Architecture & Engineering Consultancy")}</div>
        </div>
        <div class="report-meta-box">
          <div class="report-type-badge">${e(C)}</div>
          <div><strong>${t("كود المشروع:","Project Code:")}</strong> ${e(l.code)}</div>
          <div><strong>${t("تاريخ التقرير:","Report Date:")}</strong> ${e(k)} - ${e(P)}</div>
          <div><strong>${t("حالة المشروع:","Project Status:")}</strong> ${e($(l.lifecycle))} (${e($(l.health))})</div>
        </div>
      </header>

      <div class="info-strip">
        <div class="info-cell">
          <strong>${t("اسم المشروع","Project Name")}</strong>
          <span>${e(t(l.nameAr,l.nameEn))}</span>
        </div>
        <div class="info-cell">
          <strong>${t("العميل / المالك","Client / Owner")}</strong>
          <span>${e(t(l.clientAr,l.clientEn))||"—"}</span>
        </div>
        <div class="info-cell">
          <strong>${t("الجدول الزمني","Schedule Timeline")}</strong>
          <span>${e(l.startDate||"—")} → ${e(l.dueDate||"—")}</span>
        </div>
        <div class="info-cell">
          <strong>${t("مدير المشروع المسؤول","Project Manager")}</strong>
          <span>${e(v(l.managerId))}</span>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${l.progress||0}%</div>
          <div class="kpi-label">${t("نسبة الإنجاز الإجمالية","Overall Progress")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#047857;">${a} / ${b}</div>
          <div class="kpi-label">${t("المخرجات المعتمدة","Approved Deliverables")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${x}</div>
          <div class="kpi-label">${t("قيد المراجعة والاعتماد","Under Review")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:${m>0?"#b91c1c":"#64748b"};">${m}</div>
          <div class="kpi-label">${t("المخرجات المتأخرة","Overdue Deliverables")}</div>
        </div>
      </div>

      ${R.length?`
        <div class="disc-section">
          <strong style="font-size:11px;color:#334155;">${t("مؤشرات الإنجاز بحسب التخصص الهندسي:","Engineering Discipline Progress Breakdown:")}</strong>
          <div class="disc-grid">
            ${R.map(o=>`
              <div class="disc-item">
                <div style="display:flex;justify-content:space-between;font-weight:600;">
                  <span>${e(o.name)}</span>
                  <span>${o.percent}% (${o.completed}/${o.total})</span>
                </div>
                <div class="disc-bar-bg">
                  <div class="disc-bar-fill" style="width:${o.percent}%;"></div>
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
            <th style="width:75px;">${t("الكود","Code")}</th>
            <th>${i?t("اسم المخرج الهندسي / المخطط","Deliverable / Drawing Title"):t("المهمة والمخرج القياسي","Deliverable & Task Title")}</th>
            <th style="width:90px;">${t("التخصص","Discipline")}</th>
            ${i?"":`
              <th style="width:105px;">${t("المنفذ","Assignee")}</th>
              <th style="width:105px;">${t("المراجع","Reviewer")}</th>
              <th style="width:105px;">${t("المعتمد","Approver")}</th>
            `}
            <th style="width:80px;">${t("الحالة","Status")}</th>
            <th style="width:85px;">${t("موعد التسليم","Target Due")}</th>
            <th style="width:55px;">${t("الإنجاز","Progress")}</th>
          </tr>
        </thead>
        <tbody>
          ${J}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">
          ${t("ختم المكتب الهندسي والاستشاري المعتمد","Official Engineering Consultancy Stamp")}
        </div>
        <div class="signature-box">
          <div class="signature-title">${t("مهندس ومدير المشروع","Project Manager")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${e(v(l.managerId))}</div>
          <div class="signature-line">${t("التوقيع والمصادقة","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div class="signature-title">${t("الاعتماد والاستشاري العام","Approved By Lead Consultant")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${e(c.displayName)}</div>
          <div class="signature-line">${t("التوقيع والاعتماد النهائي","Sign & Authorization")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${e(c.displayName)} — ${t("وثيقة إدارية معتمدة صادرة عبر منصة دارك","Official Governance Document via DARC Platform")}</div>
        <div>${t("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${e(k)}</div>
      </footer>
    </body>
    </html>
  `,D=window.open("","_blank","width=1100,height=900");D?(D.document.open(),D.document.write(M),D.document.close(),N(D)):H(M),w(t("تم تجهيز التقرير الرسمي للطباعة والتصدير PDF.","Executive report ready for Print / PDF export.")),A("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:d,details:{title:C,type:i?"client_pdf":"executive_pdf",taskCount:b}})}).catch(()=>{})}function Z(){const d=(f.data?.projects||[]).filter(n=>!n.deletedAt&&!n.deleted_at);if(!d||!d.length){w(t("لا توجد مشاريع لتصدير التقرير.","No projects to export."),!0);return}const i=S(),l=new Date,s=T(l),c=U(l),r=d.length,h=d.filter(n=>n.health==="on_track").length,v=d.filter(n=>n.health==="at_risk").length,y=d.filter(n=>n.health==="off_track").length,b=d.map((n,k)=>{const P=n.manager?t(n.manager.name,n.manager.nameEn||n.manager.name):"—";return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${k+1}</td>
        <td style="text-align:center;font-weight:700;color:#0d6269;">${e(n.code)}</td>
        <td style="font-weight:700;">${e(t(n.nameAr,n.nameEn))}</td>
        <td>${e(t(n.clientAr,n.clientEn))||"—"}</td>
        <td>${e(P)}</td>
        <td style="text-align:center;"><span class="badge ${e(n.lifecycle)}">${e($(n.lifecycle))}</span></td>
        <td style="text-align:center;"><span class="badge ${e(n.health)}">${e($(n.health))}</span></td>
        <td style="text-align:center;direction:ltr;">${e(n.startDate||"—")}</td>
        <td style="text-align:center;direction:ltr;">${e(n.dueDate||"—")}</td>
        <td style="text-align:center;font-weight:bold;color:${n.progress===100?"#0d6269":"#0f172a"};">${n.progress||0}%</td>
      </tr>
    `}).join(""),a=t("تقرير الأداء ومتابعة المشاريع للمحفظة الهندسية","Official Portfolio Projects Status & Operations Readout"),x=`
    <!DOCTYPE html>
    <html lang="${f.lang}" dir="${f.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${e(i.displayName)} - Portfolio_Report_${new Date().toISOString().split("T")[0]}</title>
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
        th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: ${f.lang==="ar"?"right":"left"}; vertical-align: middle; }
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
          <strong style="color:#0d6269;font-size:13px;">${e(a)}</strong>
          <div style="font-size:11px;color:#64748b;">${t("معاينة تقرير المحفظة جاهزة للطباعة أو الحفظ كـ PDF.","Portfolio report preview ready for print / save as PDF.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-toolbar" data-print-action="print"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${t("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
          <button type="button" class="btn-toolbar-ghost" data-print-action="close"><span style="display:inline-flex;align-items:center;gap:4px;">${z("close",12)} ${t("إغلاق","Close")}</span></button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${_(i.logoUrl)?`<img src="${e(i.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />`:""}
          <h1 class="brand-title">${e(i.displayName)}</h1>
          <div style="font-size:11px;color:#64748b;">${t("الإدارة الهندسية وضبط الجودة والمشاريع","Engineering Operations & Project Portfolio Readout")}</div>
        </div>
        <div style="text-align:${f.lang==="ar"?"left":"right"};font-size:11px;color:#334155;line-height:1.6;">
          <div style="display:inline-block;background:#e6f4f5;color:#0d6269;font-weight:800;padding:3px 10px;border-radius:4px;font-size:11px;border:1px solid #bce1e4;margin-bottom:4px;">${t("تقرير حالة المحفظة","Portfolio Status Report")}</div>
          <div><strong>${t("تاريخ التقرير:","Report Date:")}</strong> ${e(s)} - ${e(c)}</div>
          <div><strong>${t("إجمالي المشاريع:","Total Projects:")}</strong> ${r}</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${r}</div>
          <div class="kpi-label">${t("إجمالي مشاريع المحفظة","Total Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#166534;">${h}</div>
          <div class="kpi-label">${t("مشاريع تسير وفق الخطة","On Track Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${v}</div>
          <div class="kpi-label">${t("مشاريع تحت المراقبة (مخاطر)","At Risk Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#991b1b;">${y}</div>
          <div class="kpi-label">${t("مشاريع متأخرة أو حرجة","Off Track / Delayed")}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th style="width:75px;">${t("كود المشروع","Code")}</th>
            <th>${t("اسم المشروع","Project Name")}</th>
            <th>${t("العميل / المالك","Client / Owner")}</th>
            <th>${t("مدير المشروع","Manager")}</th>
            <th style="width:80px;">${t("المرحلة","Lifecycle")}</th>
            <th style="width:80px;">${t("الصحة التشغيلية","Health")}</th>
            <th style="width:85px;">${t("تاريخ البدء","Start Date")}</th>
            <th style="width:85px;">${t("تاريخ التسليم","Due Date")}</th>
            <th style="width:65px;">${t("الإنجاز","Progress %")}</th>
          </tr>
        </thead>
        <tbody>
          ${b}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">${t("ختم الإدارة الهندسية والمكتب الاستشاري","Engineering Management Official Stamp")}</div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${t("مسؤول ضبط المشاريع (PMO)","PMO Lead")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${t("التوقيع والتاريخ","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${t("المدير التنفيذي العام","Executive Director")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${t("المصادقة والاعتماد","Sign & Approval")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${e(i.displayName)} — ${t("تقرير إداري معتمد لمحفظة المشاريع","Official Portfolio Readout")}</div>
        <div>${t("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${e(s)}</div>
      </footer>
    </body>
    </html>
  `,m=window.open("","_blank","width=1200,height=900");m?(m.document.open(),m.document.write(x),m.document.close(),N(m)):H(x),w(t("تم تجهيز تقرير المحفظة للطباعة والتصدير PDF.","Portfolio report ready for Print / PDF export.")),A("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:a,type:"portfolio_pdf",count:r}})}).catch(()=>{})}function N(d,i=null){!d||!d.document||(d.document.querySelector('[data-print-action="print"]')?.addEventListener("click",()=>{d.focus(),d.print()}),d.document.querySelector('[data-print-action="close"]')?.addEventListener("click",()=>{typeof i=="function"?i():d.close()}))}function H(d){let i=document.getElementById("print-modal-overlay");i||(i=document.createElement("div"),i.id="print-modal-overlay",i.style.position="fixed",i.style.inset="0",i.style.zIndex="1400",i.style.background="rgba(0, 0, 0, 0.75)",i.style.backdropFilter="blur(4px)",i.style.display="flex",i.style.flexDirection="column",i.style.alignItems="center",i.style.justifyContent="center",i.style.padding="15px",document.body.appendChild(i)),typeof i._cleanupEsc=="function"&&i._cleanupEsc(),i.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${t("معاينة التقرير الرسمي المعتمد (PDF Preview)","Official Approved Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-iframe" style="display:flex;align-items:center;gap:6px;">
            ${z("printer",14)} ${t("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-print-modal">${z("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="print-preview-iframe" sandbox="allow-same-origin allow-modals" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${e(d)}"></iframe>
      </div>
    </div>
  `,i.style.display="flex";let l;const s=()=>{i.style.display="none",i.innerHTML="",window.removeEventListener("keydown",l),i._cleanupEsc=null};l=r=>{r.key==="Escape"&&s()},i._cleanupEsc=()=>{window.removeEventListener("keydown",l),i._cleanupEsc=null},window.addEventListener("keydown",l),document.getElementById("btn-close-print-modal")?.addEventListener("click",s),document.getElementById("btn-print-iframe")?.addEventListener("click",()=>{const r=document.getElementById("print-preview-iframe");r&&r.contentWindow&&(r.contentWindow.focus(),r.contentWindow.print())});const c=document.getElementById("print-preview-iframe");c?.addEventListener("load",()=>{c.contentWindow&&N(c.contentWindow,s)})}export{Z as exportPortfolioPDF,K as exportPortfolioXLS,V as exportProjectPDF,Q as exportProjectXLS,H as renderInPagePrintModal};
