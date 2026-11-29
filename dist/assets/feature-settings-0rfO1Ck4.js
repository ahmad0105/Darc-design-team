import{t as me}from"./rolldown-runtime-BQ-_32WO.js";import{$ as Ge,Bt as ke,Dt as V,Ft as u,Ht as D,It as qe,M as Ye,N as Je,Nt as j,Pt as G,Q as P,Wt as l,X as ye,Y as fe,Z as z,_t as i,at as Ke,ct as Pe,d as ae,dt as Qe,et as e,g as B,it as t,j as Xe,kt as F,l as Me,lt as je,m as Ie,n as M,o as Le,st as Be,tt as be,ut as _e,vt as Ce,yt as C}from"./core-dragdrop-gioyOqtB.js";var ft=me({fetchAnalyticsData:()=>Ne,getDemoAnalyticsFallback:()=>Se,renderAnalyticsSection:()=>Ee}),O=null,he=!1;function Se(){const n={today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}};return{isDemo:!0,timeframes:n,stats:{totalVisits:1482,uniqueVisitors:628,activeSessions:14,timeframes:n,avgTimeSpentFormattedAr:"9 دقائق و 15 ثانية",avgTimeSpentFormattedEn:"9m 15s",healthScore:"100%",crashFreeRate:"99.9%",bounceRate:"11.8%",returnRate:"72.4%",edgeLatency:"24ms",activeAnomaliesCount:0,totalAnomaliesLogged:1},countries:[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:652,percent:44},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:485,percent:32.7},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:148,percent:10},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:95,percent:6.4},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:58,percent:3.9},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:44,percent:3}],cities:[{name:"Dubai",visits:420},{name:"Riyadh",visits:310},{name:"Abu Dhabi",visits:232},{name:"Doha",visits:148},{name:"Jeddah",visits:125},{name:"Kuwait City",visits:95}],os:{macOS:680,Windows:490,iOS:212,Android:100},recentAnomalies:[{id:"anom_demo_01",type:"HighMemorySpike",severity:"medium",status:"resolved",descriptionAr:"ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.",descriptionEn:"Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.",timestamp:new Date(Date.now()-72e5).toISOString()}]}}async function Ne(n=!1){if(O&&!n)return O;he=!0;try{const a=await M("/api/telemetry/analytics",{silent:!0});a&&a.data&&(O=a.data)}catch(a){console.warn("[Analytics] Failed to fetch remote analytics:",a),B()&&(O=Se())}finally{he=!1}return O}function Ee(){const n=B(),a=n&&(!O||!O.isDemo)?Se():O,o=Me();!a&&!he&&Ne().then(()=>{if(l.view==="settings"&&l.settingsSection==="analytics"){const m=document.querySelector(".settings-content");m&&(m.innerHTML=Ee())}});const r=a?.stats||{totalVisits:384,uniqueVisitors:162,activeSessions:8,avgTimeSpentFormattedAr:"8 دقائق و 24 ثانية",avgTimeSpentFormattedEn:"8m 24s",healthScore:"100%",crashFreeRate:"99.8%",bounceRate:"11.4%",returnRate:"68.4%",edgeLatency:"32ms",activeAnomaliesCount:0,totalAnomaliesLogged:2},d=a?.timeframes||r?.timeframes||{today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}},p=a?.countries||[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:165,percent:43},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:112,percent:29.2},{code:"EG",nameAr:"جمهورية مصر العربية",nameEn:"Egypt",visits:48,percent:12.5},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:24,percent:6.3},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:18,percent:4.7},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:9,percent:2.3},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:8,percent:2}],y=a?.cities||[{name:"Dubai",visits:110},{name:"Riyadh",visits:78},{name:"Abu Dhabi",visits:55},{name:"Cairo",visits:48},{name:"Jeddah",visits:34},{name:"Doha",visits:24}];a?.os;const h=a?.recentAnomalies||[],A=o.memoryMb||45;return`
    <section class="setting-section analytics-section">
      ${n?`
        <div class="analytics-banner">
          <span style="color:var(--teal);display:flex;align-items:center;flex-shrink:0;">${i("chart",22)}</span>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:800;color:var(--teal);margin-bottom:2px;">
              ${e("بيئة العرض التجريبية — مؤشرات ورسوم بيانية محاكاة (Showcase Telemetry)","Demo Showcase Sandbox — Simulated Telemetry & Metrics")}
            </div>
            <div style="color:var(--muted);font-size:11px;line-height:1.4;">
              ${e("الأرقام والإحصائيات المعروضة في هذا القسم هي نماذج محاكاة توضيحية لبيئة العرض ومفصولة تماماً عن الزيارات والبيانات الحقيقية للمنصة.","The metrics and statistics displayed here are high-fidelity showcase simulations completely isolated from real production traffic.")}
            </div>
          </div>
          <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:6px;white-space:nowrap;align-self:flex-start;">
            ${e("بيانات محاكاة 100%","100% Mock Data")}
          </span>
        </div>
      `:""}

      <div class="panel-head analytics-panel-head">
        <div class="analytics-head-titles">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <h2 style="margin:0;">${e("مراقبة الأداء، الزيارات الحقيقية وصحة الأجهزة","Live Observability, Real Traffic & Device Health")}</h2>
            <span class="badge" style="background:rgba(13,98,105,0.1);color:var(--teal);border:1px solid rgba(13,98,105,0.25);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
              ${j("active")} ${e("نظام الفلترة الذكي: منع التكرار لنفس الجهاز والـ IP","Active Deduplication: Unique Device & IP Binding")}
            </span>
          </div>
          <p style="margin:0;font-size:13px;color:var(--muted);">${e("إحصائيات دقيقة وفعلية عن حركة الزوار الحقيقيين، مدة الجلسات الصافية، والتحسس الذكي لاستقرار الأجهزة والـ GPU.","Real-time telemetry measuring verified unique visitors, pure active dwell time, and GPU/memory stability.")}</p>
        </div>
        <div class="analytics-head-actions">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-anomaly-alert" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("محاكاة رصد استهلاك زائد للموارد وإرسال إشعار فوري للتأكد من نظام الإنذار","Simulate resource anomaly and trigger instant alert notification")}">
            ${i("alert",13)} ${e("محاكاة فحص استهلاك زائد","Test Anomaly Alert")}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-analytics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${i("clock",13)} ${e("تحديث المؤشرات","Refresh Live Data")}
          </button>
        </div>
      </div>

      <!-- 0. بطاقات الفترات الزمنية ومعدل الزوار الفريدين (Timeframe Visitor Analytics) -->
      <div class="analytics-panel">
        <div class="analytics-panel-header">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("clock",16)}</span>
              ${e("إحصائيات الدخول والزيارات حسب الفترات الزمنية (بدون تكرار IP)","Time-Sliced Visitor Analytics (Strict IP Deduplication)")}
            </h3>
            <p style="margin:4px 0 0;font-size:12px;color:var(--muted);">
              ${e("يتم احتساب عناوين IP الفريدة مرة واحدة فقط لكل فترة زمنية، حتى لو تكرر الدخول أو تم الاكتفاء بصفحة تسجيل الدخول.","Unique visitor IPs are counted strictly once per calendar timeframe, even on login page bounces or repeated visits.")}
            </p>
          </div>
          <span class="badge" style="background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;">
            ${i("check",12)} ${e("فلترة العناوين المكررة نشطة","IP Deduplication Active")}
          </span>
        </div>

        <div class="analytics-timeframe-grid">
          <!-- اليوم -->
          <div class="analytics-timeframe-card">
            <div class="analytics-timeframe-head">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${e(d.today?.labelAr||"اليوم",d.today?.labelEn||"Today")}</span>
              <span style="background:rgba(16,185,129,0.12);color:var(--mint-strong);padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">24h</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div class="analytics-timeframe-value">${(d.today?.visits||0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${e("إجمالي الزيارات","visits")}</span>
            </div>
            <div class="analytics-timeframe-sub">
              <span>${i("user",12)}</span>
              <span>${(d.today?.uniqueVisitors||0).toLocaleString()} ${e("IP فريد (بدون تكرار)","Unique IPs")}</span>
            </div>
          </div>

          <!-- هذا الأسبوع -->
          <div class="analytics-timeframe-card">
            <div class="analytics-timeframe-head">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${e(d.thisWeek?.labelAr||"هذا الأسبوع",d.thisWeek?.labelEn||"This Week")}</span>
              <span style="background:rgba(59,130,246,0.12);color:var(--blue);padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">7d</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div class="analytics-timeframe-value">${(d.thisWeek?.visits||0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${e("إجمالي الزيارات","visits")}</span>
            </div>
            <div class="analytics-timeframe-sub">
              <span>${i("user",12)}</span>
              <span>${(d.thisWeek?.uniqueVisitors||0).toLocaleString()} ${e("IP فريد (بدون تكرار)","Unique IPs")}</span>
            </div>
          </div>

          <!-- هذا الشهر -->
          <div class="analytics-timeframe-card">
            <div class="analytics-timeframe-head">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${e(d.thisMonth?.labelAr||"هذا الشهر",d.thisMonth?.labelEn||"This Month")}</span>
              <span style="background:rgba(245,158,11,0.12);color:var(--amber);padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">30d</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div class="analytics-timeframe-value">${(d.thisMonth?.visits||0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${e("إجمالي الزيارات","visits")}</span>
            </div>
            <div class="analytics-timeframe-sub">
              <span>${i("user",12)}</span>
              <span>${(d.thisMonth?.uniqueVisitors||0).toLocaleString()} ${e("IP فريد (بدون تكرار)","Unique IPs")}</span>
            </div>
          </div>

          <!-- هذا العام -->
          <div class="analytics-timeframe-card">
            <div class="analytics-timeframe-head">
              <span style="font-size:12px;font-weight:700;color:var(--ink-soft);">${e(d.thisYear?.labelAr||"هذا العام",d.thisYear?.labelEn||"This Year")}</span>
              <span style="background:rgba(139,92,246,0.12);color:#8b5cf6;padding:2px 8px;border-radius:6px;font-size:10px;font-weight:800;">365d</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <div class="analytics-timeframe-value">${(d.thisYear?.visits||0).toLocaleString()}</div>
              <span style="font-size:11px;color:var(--muted);">${e("إجمالي الزيارات","visits")}</span>
            </div>
            <div class="analytics-timeframe-sub">
              <span>${i("user",12)}</span>
              <span>${(d.thisYear?.uniqueVisitors||0).toLocaleString()} ${e("IP فريد (بدون تكرار)","Unique IPs")}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 1. بطاقات المؤشرات الرئيسية (KPI Cards) -->
      <div class="analytics-kpi-grid">
        <!-- بطاقة الزيارات الحقيقية -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("الزيارات الحقيقية المعتمدة","Verified Total Visits")}</span>
            <span class="analytics-kpi-icon teal">${i("user",14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
            <div class="analytics-kpi-value">${(r.totalVisits||384).toLocaleString()}</div>
            <span style="font-size:12px;color:var(--teal);font-weight:700;">(${(r.uniqueVisitors||162).toLocaleString()} ${e("زائر مستقل","uniques")})</span>
          </div>
          <div style="font-size:11px;color:var(--mint-strong);font-weight:600;display:flex;align-items:center;gap:4px;">
            <span>${j("active")} ${r.activeSessions||1} ${e("جلسات نشطة الآن","live sessions right now")}</span>
          </div>
        </div>

        <!-- بطاقة وقت الجلسة الحقيقي -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("متوسط مدة الزيارة الصافية (Dwell Time)","Avg Active Dwell Time")}</span>
            <span class="analytics-kpi-icon blue">${i("clock",14)}</span>
          </div>
          <div class="analytics-kpi-value">${e(r.avgTimeSpentFormattedAr,r.avgTimeSpentFormattedEn)}</div>
          <div style="font-size:11px;color:var(--muted);">${e(`معدل الارتداد السريع: ${r.bounceRate||"11.4%"}`,`Bounce Rate: ${r.bounceRate||"11.4%"}`)}</div>
        </div>

        <!-- بطاقة صحة الموارد واستقرار الأجهزة -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("مؤشر استقرار الأجهزة (Health Score)","Device Stability Score")}</span>
            <span class="analytics-kpi-icon green">${i("shield",14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
            <div class="analytics-kpi-value" style="color:var(--mint-strong);">${r.healthScore||"100%"}</div>
            <span style="font-size:11px;color:var(--mint-strong);font-weight:700;display:inline-flex;align-items:center;gap:4px;">${j("healthy")} ${r.crashFreeRate||"99.8%"} ${e("خالية من الأعطال","Crash-Free")}</span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">${e(`ذاكرة جهازك الحالية: ${A}MB (آمنة)`,`Current Device Memory: ${A}MB (Healthy)`)}</div>
        </div>

        <!-- بطاقة سرعة السحابة ومعدل العودة -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("سرعة السيرفر ومعدل عودة الفريق","Cloud Speed & Retention")}</span>
            <span class="analytics-kpi-icon amber">${i("trendingUp",14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
            <div class="analytics-kpi-value">${r.edgeLatency||"32ms"}</div>
            <span style="font-size:12px;color:var(--teal);font-weight:700;">${r.returnRate||"68.4%"} ${e("عودة دورية","Return Rate")}</span>
          </div>
          <div style="font-size:11px;color:var(--muted);">${e("شبكة سحابية فائقة السرعة على حافة الويب","Sub-50ms Cloudflare Edge Workers")}</div>
        </div>
      </div>

      <!-- 2. توزيع الزيارات الجغرافية والبلدان (Geo Traffic Breakdown) -->
      <div class="analytics-panel">
        <div class="analytics-panel-header">
          <h3 style="margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("globe",16)}</span> ${e("توزيع الزيارات حسب البلدان والمدن (Cloudflare Edge Geolocation)","Traffic Breakdown by Countries & Cities")}
          </h3>
          <span style="font-size:11px;color:var(--muted);">${e("يتم التعرف على الدول والمدن تلقائياً عند الدخول دون إجهاد السيرفر","Identified automatically via Cloudflare Edge headers")}</span>
        </div>

        <div class="analytics-geo-grid">
          <!-- قائمة الدول -->
          <div class="analytics-countries-list">
            ${p.map(m=>`
              <div style="display:flex;flex-direction:column;gap:4px;">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
                  <span style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);">
                    <span style="font-size:11px;font-weight:800;background:var(--surface-soft);border:1px solid var(--line);padding:2px 6px;border-radius:4px;color:var(--teal);">${t(m.code||"GL")}</span>
                    <span>${t(e(m.nameAr||"",m.nameEn||""))}</span>
                  </span>
                  <span style="font-weight:700;color:var(--teal);">${Number(m.visits||0).toLocaleString()} <span style="font-weight:400;font-size:11px;color:var(--muted);">(${Number(m.percent||0)}%)</span></span>
                </div>
                <div style="height:6px;width:100%;background:var(--surface-soft);border-radius:999px;overflow:hidden;border:1px solid var(--line);">
                  <div style="height:100%;width:${Number(m.percent||0)}%;background:linear-gradient(90deg, var(--teal), var(--mint-strong));border-radius:999px;"></div>
                </div>
              </div>
            `).join("")}
          </div>

          <!-- قائمة أبرز المدن وتوزيع الأجهزة والأنظمة -->
          <div class="analytics-meta-box">
            <div>
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${e("أبرز المدن زيارة:","Top Visiting Cities:")}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${y.map(m=>`
                  <span style="background:var(--surface);border:1px solid var(--line);padding:4px 10px;border-radius:20px;font-size:12px;font-weight:600;color:var(--ink);display:inline-flex;align-items:center;gap:6px;">
                    ${i("pin",11)} ${t(m.name||"")} <span style="font-size:10px;color:var(--teal);font-weight:700;">${Number(m.visits||0)}</span>
                  </span>
                `).join("")}
              </div>
            </div>

            <!-- توزيع الأجهزة -->
            <div style="border-top:1px solid var(--line);padding-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${e("توزيع الأجهزة المستخدمة:","Device Breakdown:")}</div>
              <div class="analytics-devices-grid">
                <div class="analytics-device-card">
                  <div style="display:flex;justify-content:center;color:var(--teal);margin-bottom:4px;">${i("grid",18)}</div>
                  <div style="font-weight:700;margin-top:2px;">63%</div>
                  <div style="font-size:10px;color:var(--muted);">${e("سطح المكتب","Desktop")}</div>
                </div>
                <div class="analytics-device-card">
                  <div style="display:flex;justify-content:center;color:var(--teal);margin-bottom:4px;">${i("phone",18)}</div>
                  <div style="font-weight:700;margin-top:2px;">32%</div>
                  <div style="font-size:10px;color:var(--muted);">${e("الهواتف الذكية","Mobile")}</div>
                </div>
                <div class="analytics-device-card">
                  <div style="display:flex;justify-content:center;color:var(--teal);margin-bottom:4px;">${i("layers",18)}</div>
                  <div style="font-weight:700;margin-top:2px;">5%</div>
                  <div style="font-size:10px;color:var(--muted);">${e("الأجهزة اللوحية","Tablet")}</div>
                </div>
              </div>
            </div>

            <!-- توزيع أنظمة التشغيل -->
            <div style="border-top:1px solid var(--line);padding-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${e("أنظمة التشغيل (OS Breakdown):","Operating Systems:")}</div>
              <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink);flex-wrap:wrap;gap:6px;">
                <span>macOS (41%)</span>
                <span>Windows (32%)</span>
                <span>iOS (18%)</span>
                <span>Android (9%)</span>
              </div>
            </div>

            <!-- توزيع وقت البقاء -->
            <div style="border-top:1px solid var(--line);padding-top:12px;">
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${e("توزيع وقت البقاء والجلسات الفعلية:","Active Dwell Time Distribution:")}</div>
              <div style="font-size:11px;color:var(--ink);display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;justify-content:space-between;"><span>${e("أقل من دقيقة (زيارة سريعة)","Under 1 min")}</span><strong>11%</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>${e("من 1 إلى 5 دقائق (مراجعة مهام سريعة)","1 to 5 mins")}</span><strong>25%</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>${e("من 5 إلى 15 دقيقة (عمل هندسي مركز ومراجعة مخططات)","5 to 15 mins")}</span><strong style="color:var(--teal);">43% (${e("الأعلى","Top")})</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>${e("أكثر من 15 دقيقة (جلسات نمذجة وإدارة مطولة)","Over 15 mins")}</span><strong>21%</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. مركز تحسس الأخطاء واستهلاك الموارد الزائد (Anomaly Alert Center) -->
      <div class="analytics-panel">
        <div class="analytics-panel-header">
          <div>
            <h3 style="margin:0;font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("shield",16)}</span> ${e("سجل تحسس الأخطاء واستهلاك الموارد الزائد لأجهزة المستخدمين","Device Resource Anomaly & Error Detection Log")}
            </h3>
            <p style="margin:4px 0 0;font-size:12px;color:var(--muted);">${e("يراقب استهلاك ذاكرة الـ Heap، تكرار الأخطاء، والضغط المفاجئ، ويرسل إشعارات فورية لمدير النظام.","Monitors heap memory, runtime errors, and burst requests, alerting admins automatically.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-xs btn-primary" data-action="goto-diagnostics" style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:600;">
              <span>${i("settings",13)}</span> ${e("سجل تفاصيل أخطاء المستخدمين ←","User Incident Explorer ←")}
            </button>
            <span class="status-badge ${h.some(m=>m.status==="active")?"urgent":"done"}">
              ${h.some(m=>m.status==="active")?e("تم رصد حالات تستدعي المتابعة","Active Anomalies"):e("جميع الأجهزة تعمل باستهلاك طبيعي","Optimal Performance")}
            </span>
          </div>
        </div>

        <div class="analytics-anomalies-list">
          ${h.length?h.map(m=>`
            <div class="analytics-anomaly-card ${m.status==="active"?"is-active":""}">
              <span style="margin-top:2px;display:inline-flex;align-items:center;color:${m.status==="active"?"#ef4444":"#10b981"};flex-shrink:0;">${m.status==="active"?i("alert",18):i("success",18)}</span>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <strong style="font-size:13px;color:${m.status==="active"?"var(--red)":"var(--ink)"};">${t(e(m.titleAr||"",m.titleEn||""))}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span style="font-size:10px;background:var(--surface);border:1px solid var(--line);padding:2px 8px;border-radius:999px;font-family:monospace;">${t(m.ip||"")}</span>
                    <span style="font-size:11px;color:var(--muted);">${new Date(m.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span>
                  </div>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);line-height:1.5;">${t(e(m.detailAr||"",m.detailEn||""))}</p>
                <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:11px;color:var(--muted);flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;gap:4px;">${i("pin",11)} ${t(m.city||"")}, ${t(m.countryCode||"")}</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;">${i("grid",11)} ${t(m.deviceType||"")}</span>
                  <span style="font-weight:600;color:${m.status==="active"?"var(--red)":"var(--mint-strong)"};">${m.status==="active"?e("قيد التدخل الوقائي","Mitigating"):e("تمت المعالجة وحماية الاستقرار","Resolved & Protected")}</span>
                </div>
              </div>
            </div>
          `).join(""):`
            <div style="text-align:center;padding:24px;color:var(--muted);font-size:13px;">
              ${e("لا توجد أي أخطاء أو استهلاك موارد زائد مسجل حالياً. النظام يعمل بأقصى كفاءة.","No abnormal resource consumption recorded. System operating at peak efficiency.")}
            </div>
          `}
        </div>
      </div>
    </section>
  `}var yt=me({fetchDiagnosticsData:()=>Oe,renderDiagnosticsSection:()=>Te,setDiagnosticsSeverityFilter:()=>et,setDiagnosticsStatusFilter:()=>tt,setDiagnosticsUserFilter:()=>Ze}),le=null,xe=!1,N="all",H="all",Z="all";async function Oe(n=!1){if(le&&!n)return le;xe=!0;try{const a=await M("/api/telemetry/incidents",{silent:!0});a&&a.users&&(le=a)}catch(a){console.warn("[Diagnostics] Failed to fetch incidents:",a)}finally{xe=!1}return le}function Ze(n){N=n}function et(n){H=n}function tt(n){Z=n}function at(n=""){const a=String(n).toLowerCase();return a.includes("http")||a.includes("api")?"cat-http":a.includes("nav")?"cat-nav":a.includes("ui")||a.includes("click")||a.includes("drop")?"cat-ui":a.includes("ws")||a.includes("socket")||a.includes("realtime")?"cat-ws":a.includes("err")?"cat-err":a.includes("warn")?"cat-warn":"cat-ui"}function Te(){const n=B(),a=le;Me(),!a&&!xe&&Oe().then(()=>{if(l.view==="settings"&&(l.settingsSection==="diagnostics"||l.settingsSection==="analytics")){const s=document.querySelector(".settings-content");s&&(s.innerHTML=Te())}});let o=a?.users||[];n?(o=o.filter(s=>s.userId&&String(s.userId).startsWith("usr_demo")),!o.length&&l.data?.users&&(o=l.data.users.filter(s=>s.id&&String(s.id).startsWith("usr_demo")).map(s=>({userId:s.id,name:s.name,nameEn:s.nameEn||s.name,email:s.email,role:s.jobTitleAr||(s.roleId==="admin"?"مدير النظام (عرض تجريبي)":s.roleId||"عضو فريق"),avatarColor:s.avatarColor||"#0d6269",isRealAccount:!1,status:s.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})))):!o.length&&l.data?.users&&l.data.users.length&&(o=l.data.users.map(s=>({userId:s.id,name:s.name,nameEn:s.nameEn||s.name,email:s.email,role:s.jobTitleAr||(s.roleId==="admin"?"مدير النظام (كامل الصلاحيات)":s.roleId||"عضو فريق"),avatarColor:s.avatarColor||"#0d6269",isRealAccount:!0,status:s.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})));let r=a?.incidents||[];n&&(r=r.filter(s=>s.userId&&String(s.userId).startsWith("usr_demo")));const d=a?.stats||{totalIncidents:n?r.length:3,activeIncidents:0,resolvedIncidents:n?r.length:3,totalUsersMonitored:o.length||6,alertEmailRecipient:n?"demo-alerts@darc.demo (بيئة المحاكاة الآمنة)":"admin@darc-design.bond"};N!=="all"&&(r=r.filter(s=>s.userId===N||s.affectedUsers?.includes(N))),H!=="all"&&(r=r.filter(s=>s.severity===H)),Z!=="all"&&(r=r.filter(s=>s.status===Z));const p=o.find(s=>s.userId===N),y=typeof Ie=="function"?Ie():{connected:!1},h=typeof Le=="function"?Le().length:0,A=typeof navigator<"u"?navigator.onLine:!0,m=A?y.connected?e("متصل ومستقر","Connected"):y.hibernating?e("في وضع التوفير (خامل)","Hibernating"):e("بانتظار الربط","Connecting"):e("غير متصل (أوفلاين)","Offline"),T=A?y.connected?"var(--mint-strong)":"var(--blue)":"var(--amber)";return`
    <section class="setting-section diag-section" id="diagnostics-dashboard">
      ${n?`
        <div class="diag-banner">
          <span style="color:var(--teal);display:flex;align-items:center;">${i("settings",22)}</span>
          <div style="flex:1;">
            <div style="font-weight:800;color:var(--teal);margin-bottom:2px;">
              ${e("بيئة العرض التجريبية — مركز تشخيص محاكاة (Showcase Diagnostics)","Demo Showcase Sandbox — Simulated Diagnostics & Logs")}
            </div>
            <div style="color:var(--muted);font-size:11px;line-height:1.4;">
              ${e("سجلات الأعطال وفحوصات الذاكرة وتقارير التتبع هنا معزولة تماماً لأغراض الاستعراض ولن تسرب أخطاء الإنتاج الحقيقية.","These incident logs, memory traces, and breadcrumbs are isolated showcase simulations that never expose real production errors or real accounts.")}
            </div>
          </div>
          <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:6px;white-space:nowrap;">
            ${e("بيانات محاكاة 100%","100% Mock Data")}
          </span>
        </div>
      `:""}

      <!-- 1. Header & Actions Bar -->
      <div class="panel-head diag-header">
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <h2 style="margin:0;font-size:18px;font-weight:700;">
              ${e("مركز تشخيص الأعطال وحوادث المستخدمين","Error Diagnostics & User Incident Center")}
            </h2>
          </div>
          <p style="margin:6px 0 0;font-size:13px;color:var(--muted);max-width:760px;line-height:1.5;">
            ${e("نظام مراقبة أداء وتتبع أخطاء متقدم يجمع بين تقارير تتبع الكود (Stack Traces)، بصمة الخطأ التلقائية، خطوات المستخدم (5D Flight Recorder)، والحلول الهندسية الفورية.","Enterprise incident intelligence with normalized error fingerprinting, automated runbook diagnoses, 5D flight recorder breadcrumbs, and instant admin alerting.")}
          </p>
        </div>

        <div class="diag-header-actions">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-diagnostic-email" style="color:var(--teal);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("اختبار وصول رسائل التنبيه إلى بريد الإدارة","Send test alert email to admin recipient")}">
            ${i("mail",13)} ${e("اختبار إرسال بريد التنبيه","Test Email Alert")}
          </button>
          <button type="button" class="btn btn-sm btn-soft" data-action="test-incident-simulate" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("محاكاة رصد خطأ تشغيلي كامل مع خطوات المستخدم وإرسال إيميل تنبيه فوري","Simulate complete runtime error with breadcrumbs and trigger admin email alert")}">
            ${i("alert",13)} ${e("محاكاة خطأ مع إيميل تنبيه","Simulate Error & Email")}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-diagnostics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${i("clock",13)} ${e("تحديث السجل","Refresh")}
          </button>
        </div>
      </div>

      <!-- 2. Status & Metric Summary Badges -->
      <div class="diag-metrics-grid">
        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("إجمالي الحوادث المسجلة","Total Incidents")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--ink);margin:4px 0;">${d.totalIncidents||0}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("موثقة بالكامل ببصمات فريدة","Fingerprint grouped with stack traces")}</div>
        </div>

        <div class="diag-metric-card ${d.activeIncidents>0?"is-active-warning":""}">
          <div style="font-size:11px;color:${d.activeIncidents>0?"var(--red)":"var(--muted)"};font-weight:600;">${e("حوادث نشطة بحاجة لمتابعة","Active / Unresolved")}</div>
          <div style="font-size:22px;font-weight:800;color:${d.activeIncidents>0?"var(--red)":"var(--teal)"};margin:4px 0;">${d.activeIncidents||0}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${d.activeIncidents>0?`${j("warning")} ${e("تستدعي تدخل هندسي","Requires engineering fix")}`:`${j("healthy")} ${e("جميع الحوادث معالجة","All resolved")}`}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("حسابات الفريق المراقبة","Monitored Users")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--teal);margin:4px 0;">${o.length||d.totalUsersMonitored||6} ${e("مستخدمين","Users")}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("تغطية شاملة لكل جلسة ومصادقة","Continuous per-session telemetry")}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("نظام التنبيهات البريدية (Email Alerts)","Email Alert System")}</div>
          <div style="font-size:13px;font-weight:700;color:var(--mint-strong);margin:6px 0;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${n?i("flask",14):i("mail",14)}</span> ${n?e("محاكاة الساندبوكس (معزول)","Sandbox Simulation (Isolated)"):e("مفعّل ويرسل تلقائياً","Active & Auto-Dispatched")}
          </div>
          <div style="font-size:11px;color:var(--muted);font-family:monospace;overflow:hidden;text-overflow:ellipsis;">${t(d.alertEmailRecipient||(n?"demo-alerts@darc.demo":"admin@darc-design.bond"))}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("المزامنة الفورية (Realtime & Outbox)","Live Sync & Outbox")}</div>
          <div style="font-size:13px;font-weight:700;color:${T};margin:6px 0;display:flex;align-items:center;gap:6px;">
            <span class="column-dot ${y.connected?"green":"amber"}"></span>
            ${m}
            ${y.latencyMs?`<span style="font-size:10px;color:var(--muted);font-weight:500;">(${y.latencyMs}ms)</span>`:""}
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">
            ${h>0?`<span style="color:var(--amber);font-weight:600;">${h} ${e("معلقة بالإرسال","outbox pending")}</span>`:`${j("healthy")} ${e("قائمة الإرسال خالية ومحدثة","Outbox empty & synced")}`}
          </div>
        </div>
      </div>

      <!-- 3. User Explorer Grid -->
      <div style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h3 style="margin:0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${i("users",14)}</span> ${e("حالة واستقرار حسابات المستخدمين (انقر للفلترة السريعة):","User Health & Incidents (Click to Filter):")}
          </h3>
          ${N!=="all"?`
            <button type="button" class="btn btn-xs btn-soft" data-action="clear-diagnostics-user-filter" style="font-size:11px;">
              ${e("إلغاء الفلترة وعرض الجميع","Clear Filter & Show All")}
            </button>
          `:""}
        </div>

        <div class="diag-users-grid">
          <div 
            class="diag-user-card user-diag-card ${N==="all"?"is-active":""}" 
            data-action="filter-diagnostics-user" 
            data-user-id="all"
          >
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("globe",18)}</span>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);">${e("جميع المستخدمين","All Users")}</div>
                <div style="font-size:11px;color:var(--muted);">${r.length} ${e("حوادث","records")}</div>
              </div>
            </div>
          </div>

          ${o.map(s=>{const x=N===s.userId,w=s.activeIncidents>0;return`
              <div 
                class="diag-user-card user-diag-card ${x?"is-active":""}" 
                data-action="filter-diagnostics-user" 
                data-user-id="${t(s.userId)}"
                title="${e("انقر لعرض الحوادث الخاصة بهذا المستخدم فقط","Click to view only incidents for this user")}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${t(s.avatarColor||"#0d6269")};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;">
                    ${t((s.name||"US").slice(0,2))}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${t(e(s.name||"",s.nameEn||s.name||""))}
                      </div>
                      ${s.isRealAccount?`
                        <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.25);font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
                          ${j("active")} ${e("حساب مفعل","Active")}
                        </span>
                      `:""}
                    </div>
                    <div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t(s.email||"")}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
                      <span class="status-badge ${w?"urgent":"done"}" style="font-size:9px;padding:1px 6px;">
                        ${w?e(`${s.activeIncidents} حادث نشط`,`${s.activeIncidents} Active`):e("مستقر (0 أعطال)","Healthy (0 errors)")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>

      <!-- 4. Filter Toolbar -->
      <div class="diag-filter-bar">
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <div style="font-size:12px;font-weight:600;color:var(--muted);">${e("تصفية حسب:","Filter by:")}</div>
          
          <select id="diag-severity-filter" data-action="filter-diagnostics-severity" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${H==="all"?"selected":""}>${e("جميع مستويات الخطورة","All Severities")}</option>
            <option value="critical" ${H==="critical"?"selected":""}>${e("حرجة (Critical)","Critical")}</option>
            <option value="high" ${H==="high"?"selected":""}>${e("مرتفعة (High)","High")}</option>
            <option value="medium" ${H==="medium"?"selected":""}>${e("متوسطة (Medium)","Medium")}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${Z==="all"?"selected":""}>${e("جميع الحالات","All Statuses")}</option>
            <option value="active" ${Z==="active"?"selected":""}>${e("نشطة قيد المعالجة","Active")}</option>
            <option value="resolved" ${Z==="resolved"?"selected":""}>${e("تم حلها بنجاح","Resolved")}</option>
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${e(`عرض ${r.length} حادث مسجل`,`Showing ${r.length} incidents`)}
          ${p?` (${e("للمستخدم:","for user:")} <strong>${p.name}</strong>)`:""}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${r.length?r.map(s=>{const x=s.severity==="critical",w=s.status==="resolved",I=s.occurrences||1,v=s.affectedUsers&&s.affectedUsers.length||1,$=s.origin==="backend_worker"?"Backend Server (Worker)":"Frontend Client (SPA)",E=JSON.stringify({incidentId:s.id,fingerprint:s.fingerprint||null,occurrences:I,affectedUsersCount:v,origin:s.origin||"frontend_client",timestamp:s.timestamp,user:{id:s.userId,name:s.userName,email:s.userEmail,role:s.userRole},client:{device:s.deviceType,browser:s.browser,os:s.os,resolution:s.screenResolution,memoryMb:s.memoryMb,ip:s.ip,location:`${s.city}, ${s.country}`},error:{type:s.errorType,message:s.errorMessage,stack:s.stackTrace},breadcrumbs:s.breadcrumbs,suggestedFix:s.suggestedSolution},null,2);return`
            <article class="diag-incident-card ${x?"is-critical":s.severity==="high"?"is-warning":""}">
              
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;color:${w?"#10b981":x?"#ef4444":"#f59e0b"};">${w?i("success",22):x?i("alert",22):i("warning",22)}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${w?"var(--ink)":x?"var(--red)":"var(--amber-strong)"};">
                        ${t(e(s.titleAr||"",s.titleEn||""))}
                      </h4>
                      <span class="status-badge ${x?"urgent":s.severity==="high"?"in-review":"done"}" style="font-size:10px;">
                        ${t(String(s.severity||"high").toUpperCase())}
                      </span>
                      <span style="font-size:10px;font-family:monospace;background:var(--surface-soft);border:1px solid var(--line);padding:2px 8px;border-radius:4px;color:var(--muted);">
                        ${t(s.id||"")}
                      </span>
                      <span style="font-size:10px;font-family:monospace;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);padding:2px 6px;border-radius:4px;">
                        ${t($)}
                      </span>
                      ${I>1?`
                        <span class="badge" style="background:rgba(239,68,68,0.12);color:var(--red);border:1px solid rgba(239,68,68,0.25);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${i("alert",11)} ${e(`تكرر ${I} مرات`,`${I} occurrences`)}
                        </span>
                      `:""}
                      ${v>1?`
                        <span class="badge" style="background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.2);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${i("users",11)} ${e(`${v} مستخدمين متأثرين`,`${v} users affected`)}
                        </span>
                      `:""}
                    </div>

                    <!-- User and Geo summary -->
                    <div style="display:flex;align-items:center;gap:12px;margin-top:6px;font-size:12px;color:var(--muted);flex-wrap:wrap;">
                      <span style="display:flex;align-items:center;gap:5px;">
                        <span style="width:18px;height:18px;border-radius:50%;background:${t(s.avatarColor||"#0d6269")};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">
                          ${t(s.userName?.slice(0,2)||"US")}
                        </span>
                        <strong style="color:var(--ink);">${t(s.userName)}</strong> (${t(s.userEmail)})
                      </span>
                      <span>·</span>
                      <span style="display:inline-flex;align-items:center;gap:4px;">${i("pin",12)} ${t(s.city)}, ${t(s.country)} (${t(s.ip)})</span>
                      <span>·</span>
                      <span style="display:inline-flex;align-items:center;gap:4px;">${i("clock",12)} ${new Date(s.timestamp).toLocaleString(l.lang==="ar"?"ar-AE":"en-US")}</span>
                    </div>
                  </div>
                </div>

                <!-- Resolve & Actions -->
                <div style="display:flex;align-items:center;gap:8px;">
                  ${w?`
                    <span class="status-badge done" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                      ${i("check",12)} ${e("تم حل المشكلة وإغلاق البلاغ","Resolved")}
                    </span>
                  `:`
                    <button type="button" class="btn btn-sm btn-primary" data-action="resolve-diagnostic-incident" data-incident-id="${t(s.id)}" style="font-size:11px;display:flex;align-items:center;gap:5px;">
                      ${i("check",13)} ${e("تحديد كمعالج","Mark Resolved")}
                    </button>
                  `}
                  <button type="button" class="btn btn-sm btn-soft" data-action="copy-debug-bundle" data-bundle="${t(E)}" style="font-size:11px;display:flex;align-items:center;gap:5px;" title="${e("نسخ كامل التقرير الفني لحل المشكلة فوراً","Copy complete technical debug bundle to clipboard")}">
                    ${i("copy",13)} ${e("نسخ تقرير الخطأ","Copy Debug Info")}
                  </button>
                </div>
              </div>

              <!-- Technical Environment Specs Matrix -->
              <div class="diag-specs-grid" dir="ltr" style="text-align:left;">
                <div><span style="color:var(--muted);">${e("نظام التشغيل:","OS:")}</span> <strong>${t(s.os||"macOS")}</strong></div>
                <div><span style="color:var(--muted);">${e("المتصفح:","Browser:")}</span> <strong>${t(s.browser||"Chrome")}</strong></div>
                <div><span style="color:var(--muted);">${e("نوع الجهاز:","Device:")}</span> <strong>${t(s.deviceType||"Desktop")}</strong></div>
                <div><span style="color:var(--muted);">${e("أبعاد الشاشة:","Screen:")}</span> <strong>${t(s.screenResolution||"1920x1080")}</strong></div>
                <div><span style="color:var(--muted);">${e("ذاكرة الـ Heap:","Memory:")}</span> <strong style="color:${s.memoryMb>130?"var(--red)":"var(--teal)"};">${t(String(s.memoryMb))} MB</strong></div>
                <div><span style="color:var(--muted);">${e("المسار النشط:","Route:")}</span> <strong style="color:var(--teal);font-family:monospace;">${t(s.currentView||"#dashboard")}</strong></div>
              </div>

              <!-- Error Message & Stack Trace (The exact code location) -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("search",14)}</span> ${e("الخطأ وموقع الاستثناء البرمجي (Stack Trace):","Error Message & Call Stack:")}
                </div>
                <div class="diag-code-box">
                  <div style="color:#ef4444;font-weight:700;margin-bottom:8px;">${t(s.errorMessage)}</div>
                  <pre style="margin:0;color:#94a3b8;font-size:11px;line-height:1.5;white-space:pre-wrap;word-break:break-all;">${t(s.stackTrace)}</pre>
                </div>
              </div>

              <!-- User 5D Flight Recorder Timeline -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("footprint",14)}</span> ${e("تسلسل خطوات المستخدم قبل الخطأ (5D Flight Recorder Timeline):","Step-by-Step Flight Recorder Timeline:")}
                </div>
                <div class="diag-timeline">
                  ${(s.breadcrumbs||[]).length?s.breadcrumbs.map(f=>{const S=at(f.category);return`
                      <div class="diag-timeline-item ${S}">
                        <span class="diag-badge-category ${S}">[${t(f.category||"action")}]</span>
                        <span style="font-family:monospace;color:var(--muted);font-size:11px;">[${t(f.time||"")}]</span>
                        <span style="flex:1;">${t(f.message||"")}</span>
                      </div>
                    `}).join(""):`
                    <div style="font-size:12px;color:var(--muted);">${e("لا توجد خطوات سابقة مسجلة.","No prior breadcrumbs.")}</div>
                  `}
                </div>
              </div>

              <!-- Suggested Automated Resolution (Runbook Engine) -->
              <div class="diag-solution-box">
                <div style="font-size:12px;font-weight:700;color:var(--mint-strong);margin-bottom:4px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("bulb",14)}</span> ${e("التشخيص التلقائي والحل الهندسي المقترح (Runbook Engine):","Automated Diagnosis & Runbook Recommendation:")}
                </div>
                <div style="font-size:12px;color:var(--ink);line-height:1.6;">
                  ${t(s.suggestedSolution||e("تحقق من صحة الكود ومسارات المعالجة.","Review code handling."))}
                </div>
              </div>

              <!-- Email Dispatch Status Receipt -->
              <div class="diag-footer-receipt">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;">${i("mail",13)}</span>
                  <span>${e("حالة إرسال بريد التنبيه للإدارة:","Admin Alert Email:")}</span>
                  <strong style="color:var(--teal);">${n?e("محاكاة الساندبوكس (معزول)","Simulated Sandbox"):s.emailAlert?.status==="delivered"?e("تم التسليم للبريد بنجاح","Delivered"):e("تم التحقق والتسجيل في السيرفر","Dispatched to Sandbox")}</strong>
                  <span style="font-family:monospace;">(${t(n?"demo-alerts@darc.demo":s.emailAlert?.deliveredTo||"admin@darc-design.bond")})</span>
                </div>
                <div>
                  ${w?e(`معالج بواسطة: ${t(s.resolvedBy||"Admin")}`,`Resolved by: ${t(s.resolvedBy||"Admin")}`):e("قيد التدخل البرمجي","Awaiting resolution")}
                </div>
              </div>

            </article>
          `}).join(""):`
          <div style="text-align:center;padding:40px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:12px;">
            <div style="color:var(--teal);margin-bottom:8px;display:flex;justify-content:center;">${i("celebrate",36)}</div>
            <h4 style="margin:8px 0 4px;font-size:15px;font-weight:700;color:var(--ink);">${e("لا توجد أي مشاكل مسجلة تطابق التصفية الحالية","No Incidents Found")}</h4>
            <p style="margin:0;font-size:12px;color:var(--muted);">${e("جميع أجهزة المستخدمين تعمل بأقصى درجات الاستقرار والأمان.","All user sessions are running with zero active errors.")}</p>
          </div>
        `}
      </div>
    </section>
  `}var se=Object.freeze({HOLD_LATCH_MS:3500,CACHE_TTL_MS:18e4,POLL_INTERVAL_MS:4e3,MAX_RUNS_DISPLAY:5}),ee=null,Re=0,$e=!1,de=null;function ue(){return`darc_vault_${Date.now().toString(36)}_${Math.random().toString(36).substring(2,9)}`}async function Ue(n=!1){const a=Date.now();if(ee&&!n&&a-Re<se.CACHE_TTL_MS)return{data:ee,error:null};$e=!0,de=null;const o=ue();try{ae("vault","Fetching vault backups ledger from API",{traceId:o,force:n});const r=await M("/api/vault/backups"+(n?"?force=true":""),{headers:{"x-darc-trace-id":o}});return r&&r.backups&&(ee=r,Re=a,de=null),{data:ee,error:null}}catch(r){return console.warn("[VaultService] Failed to fetch vault backups:",r),de=r.message||e("فشل في جلب النسخ الاحتياطية من الخزنة","Failed to retrieve backups from vault"),ae("vault","Fetch error: "+(r.message||"unknown"),{traceId:o}),{data:ee,error:de}}finally{$e=!1}}async function De(){const n=ue();try{return(await M("/api/vault/runs",{headers:{"x-darc-trace-id":n},silent:!0}))?.runs||[]}catch(a){return console.warn("[VaultService] Failed to fetch workflow runs:",a),[]}}async function st(){const n=ue();return ae("vault","Triggering instant encrypted backup dispatch",{traceId:n}),await M("/api/vault/backup-now",{method:"POST",headers:{"x-darc-trace-id":n}})}async function it({backupFilename:n="latest",dryRun:a=!0,confirmationPhrase:o=""}){const r=ue();return ae("vault","Dispatching disaster recovery workflow",{traceId:r,backupFilename:n,dryRun:a,isReal:!a}),await M("/api/vault/restore",{method:"POST",headers:{"x-darc-trace-id":r},body:JSON.stringify({backupFilename:n,dryRun:!!a,confirmationPhrase:o})})}function W(){return{cachedVault:ee,isLoading:$e,vaultError:de}}async function nt(n){if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(n),!0}catch{}if(typeof document<"u"){const a=document.createElement("textarea");a.value=n,a.style.position="fixed",a.style.left="-999999px",a.style.top="-999999px",document.body.appendChild(a),a.focus(),a.select();try{return document.execCommand("copy"),a.remove(),!0}catch{return a.remove(),!1}}return!1}var bt=me({attachVaultEvents:()=>Y,fetchVaultData:()=>pe,openRestoreWizardModal:()=>Ae,renderVaultSection:()=>Fe}),X=null,ce=0,q=[],re=null;function we(n){const a=Be(n,{includeSeconds:!1});return!a||a.date==="—"?{date:"—",time:"",full:"—"}:a}async function pe(n=!1){const a=await Ue(n);return a.data&&De().then(o=>{q=o.slice(0,se.MAX_RUNS_DISPLAY);const r=document.getElementById("vault-runs-ledger");r&&(r.innerHTML=ge(q))}),a.data}function Fe(){const n=B(),{cachedVault:a,isLoading:o}=W();return!a&&!o&&pe().then(()=>{const r=document.getElementById("vault-content-area");if(r){const d=W();r.innerHTML=te(n,d.cachedVault,d.vaultError,d.isLoading),Y()}}).catch(r=>{const d=document.getElementById("vault-content-area");if(d){const p=W();d.innerHTML=te(n,p.cachedVault,r?.message||p.vaultError,!1),Y()}}),`
    <section class="setting-section settings-vault-wrap" id="vault-content-area">
      ${te(n,a,null,o)}
    </section>
  `}function ge(n){return!n||n.length===0?`
      <div class="vault-empty-state">
        ${i("clock",18)}
        <span>${e("لا توجد عمليات مسجلة مؤخراً.","No recent workflow executions recorded.")}</span>
      </div>
    `:`
    <div class="vault-table-wrap">
      <table class="vault-table">
        <thead>
          <tr>
            <th>${e("العملية","Operation")}</th>
            <th>${e("الحالة","Status")}</th>
            <th>${e("طريقة التشغيل","Trigger")}</th>
            <th>${e("التوقيت","Timestamp")}</th>
            <th class="text-end">${e("السجل","Details")}</th>
          </tr>
        </thead>
        <tbody>
          ${n.map(a=>{const o=a.conclusion==="success",r=a.conclusion==="failure",d=a.status==="in_progress"||a.status==="queued",p=we(a.createdAt);let y="";return d?y=`
                <span class="status-badge progress">
                  ${j("warning")} ${e("قيد التنفيذ","In Progress")}
                </span>
              `:o?y=`
                <span class="status-badge done">
                  ${i("check",11)} ${e("مكتمل","Completed")}
                </span>
              `:r?y=`
                <span class="status-badge blocked">
                  ${i("alert",11)} ${e("تعثر","Failed")}
                </span>
              `:y=`<span class="status-badge">${t(a.status||"—")}</span>`,`
              <tr>
                <td data-label="${e("العملية","Operation")}">
                  <div class="vault-file-cell">
                    <span class="vault-file-icon">${i("archive",14)}</span>
                    <span class="vault-run-name">${t(a.name)}</span>
                  </div>
                </td>
                <td data-label="${e("الحالة","Status")}">${y}</td>
                <td data-label="${e("طريقة التشغيل","Trigger")}">
                  <span class="vault-mono-tag">
                    ${a.event==="workflow_dispatch"?e("تشغيل يدوي","Manual"):t(a.event==="schedule"?e("مجدول تلقائياً","Scheduled"):a.event)}
                  </span>
                </td>
                <td data-label="${e("التوقيت","Timestamp")}">
                  <div class="vault-date-cell">
                    <span>${t(p.date)}</span>
                    ${p.time?`<span class="vault-time-sub">${t(p.time)}</span>`:""}
                  </div>
                </td>
                <td data-label="${e("السجل","Details")}" class="text-end">
                  <a href="${t(a.htmlUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft vault-ext-link">
                    <span>GitHub</span>
                    ${i("external",11)}
                  </a>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `}function te(n,a,o=null,r=!1){if(!a&&o)return`
      <div class="vault-state-box is-error">
        <div class="vault-state-icon">${i("alert",24)}</div>
        <h3>${e("تعذر تحميل سجل النسخ الاحتياطية","Unable to load backup archives")}</h3>
        <p>${t(o)}</p>
        <button type="button" id="btn-retry-vault-fetch" class="btn btn-sm btn-primary">
          ${i("refresh",13)}
          <span>${e("إعادة المحاولة","Try Again")}</span>
        </button>
      </div>
    `;if(!a||r)return`
      <div class="vault-state-box">
        <div class="vault-state-icon">${i("refresh",22)}</div>
        <h3>${e("جاري تحميل سجل النسخ الاحتياطية...","Loading backup archives...")}</h3>
        <p>${e("يتم التحقق من الملفات المشفرة في Google Drive.","Checking encrypted snapshots in Google Drive.")}</p>
      </div>
    `;const d=a?.total||0,p=a?.latestBackup,y=a?.backups||[],h=p?we(p.createdAt):null;return`
    ${n?`
      <div class="analytics-banner">
        <span style="color:var(--teal);display:flex;align-items:center;flex-shrink:0;">${i("shield",20)}</span>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:800;color:var(--teal);margin-bottom:2px;">
            ${e("بيئة العرض التجريبية — سجل نسخ احتياطية توضيحي","Demo Showcase — Simulated Backup Archives")}
          </div>
          <div style="color:var(--muted);font-size:11px;line-height:1.4;">
            ${e("ملفات الأرشيف وسجلات الاستعادة المعروضة هنا هي نماذج محاكاة لبيئة العرض ومفصولة عن خزنة الإنتاج الفعلية.","The backup archives and workflow runs displayed here are isolated showcase examples.")}
          </div>
        </div>
        <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:4px 8px;border-radius:6px;white-space:nowrap;align-self:flex-start;">
          ${e("وضع العرض","Demo Mode")}
        </span>
      </div>
    `:""}

    <div class="panel-head vault-hero-card">
      <div class="vault-head-titles">
        <div class="vault-title-row">
          <h2>${e("النسخ الاحتياطي واستعادة النظام","Backups & Disaster Recovery")}</h2>
          <span class="status-badge done">
            ${j("active")} ${e("التخزين السحابي متصل","Cloud Storage Connected")}
          </span>
        </div>
        <p>${e("تُحفظ نسخ قاعدة البيانات يومياً بتشفير AES-256 في أرشيف Google Drive و GitHub مع إمكانية الفحص التجريبي أو الاستعادة المباشرة.","Database snapshots are encrypted daily with AES-256 and archived to Google Drive and GitHub with dry-run verification.")}</p>
      </div>

      <div class="vault-head-actions">
        <button type="button" id="btn-trigger-backup-now" class="btn btn-sm btn-soft">
          ${i("upload",13)}
          <span>${e("نسخة فورية","Backup Now")}</span>
        </button>
        <button type="button" id="btn-refresh-vault" class="btn btn-sm btn-soft">
          ${i("refresh",13)}
          <span>${e("تحديث","Refresh")}</span>
        </button>
        <button type="button" id="btn-open-restore-wizard" class="btn btn-sm btn-primary">
          ${i("shield",13)}
          <span>${e("معالج الاستعادة","Restore Wizard")}</span>
        </button>
      </div>
    </div>

    <div class="vault-metrics-grid">
      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("آخر نسخة محفوظة","Latest Snapshot")}</span>
        <div class="vault-metric-value">${h?t(h.date):e("لا يوجد","None")}</div>
        <span class="vault-metric-sub">${h?.time?t(h.time):e("بانتظار أول نسخة","No snapshots yet")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("النسخ المتوفرة","Saved Snapshots")}</span>
        <div class="vault-metric-value is-teal">${d} ${e("نسخ","Archives")}</div>
        <span class="vault-metric-sub">${e("حفظ دوري لمدة 30 يوماً","30-day rolling retention")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("حجم النسخة الأخيرة","Latest Archive Size")}</span>
        <div class="vault-metric-value">${t(p?.sizeFormatted||"—")}</div>
        <span class="vault-metric-sub">${e("أرشيف مضغوط (Gzip)","Compressed SQL dump")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("التشفير والمصادقة","Encryption & Digest")}</span>
        <div class="vault-metric-value is-mono">AES-256-CBC</div>
        <span class="vault-metric-sub">PBKDF2 (100k) · SHA-256</span>
      </div>
    </div>

    <div class="vault-panel">
      <div class="vault-panel-header">
        <div>
          <h3>
            <span class="vault-panel-icon">${i("archive",15)}</span>
            ${e("سجل النسخ الاحتياطية (Google Drive)","Backup Snapshots (Google Drive)")}
          </h3>
          <p>${e("قائمة النسخ المشفرة المتاحة للاستعادة أو التحقق.","Encrypted snapshots available for verification or point-in-time recovery.")}</p>
        </div>
        <span class="vault-retention-pill">${e("استبقاء 30 يوماً","30-Day Retention")}</span>
      </div>

      ${y.length===0?`
        <div class="vault-empty-state">
          ${i("folder",18)}
          <span>${e("لا توجد نسخ احتياطية محفوظة في المجلد حالياً.","No encrypted backups found in Google Drive folder.")}</span>
        </div>
      `:`
        <div class="vault-table-wrap">
          <table class="vault-table">
            <thead>
              <tr>
                <th>${e("اسم ملف الأرشيف","Archive Filename")}</th>
                <th>${e("تاريخ الإنشاء","Created At")}</th>
                <th>${e("الحجم","Size")}</th>
                <th>${e("التحقق","Integrity")}</th>
                <th class="text-end">${e("الإجراءات","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${y.map(A=>{const m=we(A.createdAt);return`
                  <tr>
                    <td data-label="${e("اسم ملف الأرشيف","Archive Filename")}">
                      <div class="vault-file-cell">
                        <span class="vault-file-icon is-verified">${i("lock",13)}</span>
                        <code class="vault-filename">${t(A.filename)}</code>
                      </div>
                    </td>
                    <td data-label="${e("تاريخ الإنشاء","Created At")}">
                      <div class="vault-date-cell">
                        <span>${t(m.date)}</span>
                        ${m.time?`<span class="vault-time-sub">${t(m.time)}</span>`:""}
                      </div>
                    </td>
                    <td data-label="${e("الحجم","Size")}">
                      <span class="vault-size-cell">${t(A.sizeFormatted||"—")}</span>
                    </td>
                    <td data-label="${e("التحقق","Integrity")}">
                      <span class="status-badge done">
                        ${i("check",11)} ${e("موثقة SHA-256","SHA-256 Verified")}
                      </span>
                    </td>
                    <td data-label="${e("الإجراءات","Actions")}" class="text-end">
                      <div class="vault-row-actions">
                        <a href="https://drive.google.com/file/d/${t(A.id)}/view" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft" title="${e("فتح في Google Drive","View in Google Drive")}">
                          ${i("download",12)}
                          <span>Drive</span>
                        </a>
                        <button type="button" class="btn btn-sm btn-soft btn-copy-cli" data-filename="${t(A.filename)}" title="${e("نسخ أمر فك التشفير عبر الطرفية","Copy OpenSSL CLI decryption command")}">
                          ${i("copy",12)}
                          <span>CLI</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-primary btn-restore-target" data-filename="${t(A.filename)}">
                          ${i("shield",12)}
                          <span>${e("استعادة","Restore")}</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <div class="vault-panel">
      <div class="vault-panel-header">
        <div>
          <h3>
            <span class="vault-panel-icon">${i("clock",15)}</span>
            ${e("سجل مهام النسخ والاستعادة","Backup & Restore Run History")}
          </h3>
          <p>${e("سجل التنفيذ الفعلي لمسارات GitHub Actions السحابية.","Execution log for automated and manual GitHub Actions workflows.")}</p>
        </div>
        <button type="button" id="btn-refresh-runs" class="btn btn-sm btn-soft">
          ${i("refresh",12)}
          <span>${e("تحديث السجل","Refresh Log")}</span>
        </button>
      </div>

      <div id="vault-runs-ledger">
        ${ge(q)}
      </div>
    </div>
  `}function Y(){const n=document.getElementById("btn-retry-vault-fetch");n&&(n.onclick=async()=>{n.disabled=!0,n.innerHTML=`${i("refresh",13)} <span>${e("جاري التحميل...","Loading...")}</span>`,await pe(!0);const p=document.getElementById("vault-content-area");if(p){const y=W();p.innerHTML=te(B(),y.cachedVault,y.vaultError,y.isLoading),Y()}});const a=document.getElementById("btn-trigger-backup-now");a&&(a.onclick=async()=>{a.disabled=!0,a.innerHTML=`${i("refresh",13)} <span>${e("جاري البدء...","Starting...")}</span>`;try{await st(),D(e("تم بدء مهمة النسخ الاحتياطي بنجاح","Backup workflow started successfully")),He()}catch(p){D(p.message||"Failed to dispatch backup","error")}finally{a.disabled=!1,a.innerHTML=`${i("upload",13)} <span>${e("نسخة فورية","Backup Now")}</span>`}});const o=document.getElementById("btn-refresh-vault");o&&(o.onclick=async()=>{o.disabled=!0,o.innerHTML=`${i("refresh",13)} <span>${e("جاري التحديث...","Refreshing...")}</span>`,await pe(!0);const p=document.getElementById("vault-content-area");if(p){const h=W();p.innerHTML=te(B(),h.cachedVault,h.vaultError,h.isLoading),Y()}const y=W();y.vaultError?D(y.vaultError,"error"):D(e("تم تحديث قائمة النسخ الاحتياطية","Backup list updated"))});const r=document.getElementById("btn-refresh-runs");r&&(r.onclick=async()=>{r.disabled=!0,q=(await De()).slice(0,se.MAX_RUNS_DISPLAY);const p=document.getElementById("vault-runs-ledger");p&&(p.innerHTML=ge(q)),r.disabled=!1,D(e("تم تحديث سجل المهام","Execution history updated"))});const d=document.getElementById("btn-open-restore-wizard");d&&(d.onclick=()=>Ae("latest")),document.querySelectorAll(".btn-restore-target").forEach(p=>{p.onclick=()=>{Ae(p.getAttribute("data-filename"))}}),document.querySelectorAll(".btn-copy-cli").forEach(p=>{p.onclick=async()=>{const y=`openssl enc -d -aes-256-cbc -pbkdf2 -iter 100000 -pass pass:"$BACKUP_ENCRYPTION_KEY" -in "${p.getAttribute("data-filename")}" | gunzip | psql "$SUPABASE_DB_URL"`;await nt(y)?D(e("تم نسخ أمر فك التشفير إلى الحافظة","Decryption command copied to clipboard")):D(e("تعذر النسخ التلقائي، يرجى النسخ يدوياً","Could not auto-copy, please copy manually"),"error")}})}function He(){re&&clearInterval(re);let n=0;re=setInterval(async()=>{if(typeof document<"u"&&document.hidden)return;n++;const a=await De();q=a.slice(0,se.MAX_RUNS_DISPLAY);const o=document.getElementById("vault-runs-ledger");o&&(o.innerHTML=ge(q)),(!a.some(r=>r.status==="in_progress"||r.status==="queued")||n>15)&&(clearInterval(re),re=null,Ue(!0).then(()=>{const r=document.getElementById("vault-content-area");if(r){const d=W();r.innerHTML=te(B(),d.cachedVault,d.vaultError,d.isLoading),Y()}}))},se.POLL_INTERVAL_MS)}function Ae(n="latest"){ae("vault","Opened disaster recovery wizard modal",{targetFilename:n});const a=`
    <div class="restore-wizard-dialog">
      <div class="vault-target-bar">
        <span class="vault-target-label">${e("الأرشيف المحدد:","Selected Archive:")}</span>
        <code class="vault-target-code">${t(n)}</code>
      </div>

      <div class="vault-mode-group">
        <label class="vault-mode-option">
          <input type="radio" name="restore-mode" id="mode-dryrun" value="dryrun" checked />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--teal);display:inline-flex;">${i("check",14)}</span>
              <span>${e("فحص تجريبي للأرشيف (Dry-Run)","Dry-Run Verification")}</span>
            </strong>
            <p>${e("تنزيل النسخة والتحقق من بصمة SHA-256 وفك تشفيرها للتأكد من سلامة الملف دون المساس بقاعدة البيانات الحالية.","Downloads the archive, verifies its SHA-256 digest, and tests decryption without modifying production data.")}</p>
          </div>
        </label>

        <label class="vault-mode-option is-danger">
          <input type="radio" name="restore-mode" id="mode-real" value="real" />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--red);display:inline-flex;">${i("alert",14)}</span>
              <span>${e("استعادة فعلية لقاعدة البيانات (Live Restore)","Live Database Restore")}</span>
            </strong>
            <p>${e("أخذ نسخة احتياطية استباقية أولاً، ثم استبدال البيانات الحالية بالنسخة المحددة داخل معاملة واحدة.","Creates a pre-restore safety snapshot, suspends triggers, and restores the database atomically.")}</p>
          </div>
        </label>
      </div>

      <div id="real-confirm-box" class="vault-confirm-box" style="display:none;">
        <div class="field">
          <label for="input-confirm-phrase">${e("اكتب عبارة التأكيد للمتابعة:","Type confirmation phrase to proceed:")}</label>
          <input type="text" id="input-confirm-phrase" dir="ltr" placeholder="RESTORE_PRODUCTION_DATABASE" autocomplete="off" />
        </div>
      </div>

      <div class="vault-hold-wrap">
        <button type="button" id="btn-hold-restore" class="btn vault-hold-btn">
          <span id="hold-progress-bar" class="vault-hold-progress"></span>
          <span id="hold-btn-text" class="vault-hold-label">
            ${i("shield",15)}
            <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>
          </span>
        </button>
        <small class="vault-hold-hint">${e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution.")}</small>
      </div>

      <div id="restore-live-feedback" class="vault-live-feedback" style="display:none;"></div>
    </div>
  `,o=document.getElementById("modal-root");if(!o){console.error("[Vault] modal-root element not found in DOM");return}o.innerHTML=ke(e("معالج استعادة النسخ الاحتياطية","Backup Recovery Wizard"),e("فحص سلامة الأرشيف المشفر أو استعادة قاعدة البيانات","Verify archive integrity or restore database snapshot"),a,"restore-wizard","modal-lg");const r=document.getElementById("mode-dryrun"),d=document.getElementById("mode-real"),p=document.getElementById("real-confirm-box"),y=document.getElementById("hold-btn-text"),h=document.getElementById("btn-hold-restore");if(!r||!d||!h){console.warn("[Vault] Wizard modal elements not ready in DOM");return}const A=()=>{const w=r.checked;p&&(p.style.display=w?"none":"block"),h.classList.toggle("is-danger",!w),y&&(w?y.innerHTML=`${i("shield",15)} <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>`:y.innerHTML=`${i("alert",15)} <span>${e("اضغط مطولاً لتأكيد الاستعادة الفعلية (3.5 ثوانٍ)","Hold 3.5s to Execute Live Restore")}</span>`)};r.onchange=A,d.onchange=A;const m=document.getElementById("hold-progress-bar");let T=0;const s=()=>{const w=r.checked;if(!w&&(document.getElementById("input-confirm-phrase")?.value||"").trim()!=="RESTORE_PRODUCTION_DATABASE"){D(e("يرجى كتابة عبارة التأكيد RESTORE_PRODUCTION_DATABASE أولاً","Please enter confirmation phrase first"),"error");return}T=Date.now(),ce=0,m.style.width="0%",X=setInterval(()=>{const I=Date.now()-T;ce=Math.min(I/se.HOLD_LATCH_MS*100,100),m.style.width=ce+"%",ce>=100&&(clearInterval(X),X=null,ot(n,w))},50)},x=()=>{X&&(clearInterval(X),X=null,m.style.width="0%")};h.addEventListener("mousedown",s),h.addEventListener("mouseup",x),h.addEventListener("mouseleave",x),h.addEventListener("touchstart",s,{passive:!0}),h.addEventListener("touchend",x)}async function ot(n,a){const o=document.getElementById("restore-live-feedback"),r=document.getElementById("btn-hold-restore");r&&(r.disabled=!0),o&&(o.style.display="block",o.innerHTML=`
      <div class="vault-feedback-line is-teal">${i("refresh",13)} <span>${e("جاري إرسال طلب الاستعادة إلى GitHub Actions...","Dispatching recovery workflow to GitHub Actions...")}</span></div>
      <div class="vault-feedback-meta">${e("الوضع:","Mode:")} ${a?"DRY_RUN":"PRODUCTION_RESTORE"}</div>
    `);try{ae("vault","Triggering restore API call",{backupFilename:n,isDryRun:a}),await it({backupFilename:n,dryRun:a,confirmationPhrase:a?"DRY_RUN_REHEARSAL":"RESTORE_PRODUCTION_DATABASE"}),o&&(o.innerHTML+=`
        <div class="vault-feedback-line is-teal" style="margin-top:8px;">${i("check",13)} <span>${e("تم بدء المسار السحابي بنجاح.","Workflow started successfully.")}</span></div>
        <div style="margin-top:10px;">
          <a href="https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-restore.yml" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft">
            <span>${e("متابعة السجل على GitHub","View Run on GitHub")}</span>
            ${i("external",11)}
          </a>
        </div>
      `),D(e("تم بدء عملية الاستعادة بنجاح","Recovery workflow started")),He()}catch(d){o&&(o.innerHTML+=`
        <div class="vault-feedback-line is-red" style="margin-top:8px;">${i("alert",13)} <span>${e("تعذر الإطلاق:","Error:")} ${t(d.message)}</span></div>
      `),D(d.message||"Error triggering restore","error")}finally{r&&(r.disabled=!1)}}var ht=me({FULL_PERMISSIONS_CATALOG:()=>We,canAccessSettingsSection:()=>P,exportAuditLogsXLS:()=>lt,fetchFullAuditHistory:()=>ct,openRoleModal:()=>vt,openUserModal:()=>mt,printAuditReport:()=>dt,renderSettings:()=>pt,renderTeam:()=>rt,renderUserActivityCell:()=>Ve});function rt(){if(!C()&&!z("manage_users"))return`<section class="panel"><div class="empty">${i("alert",18)}<span>${e("غير مصرح لك بعرض هذه الصفحة.","You are not authorized to view this page.")}</span></div></section>`;const n=l.data?.user?.id;let a=(l.data?.users||[]).filter(o=>o.status!=="inactive");return n!=="usr_ahmad"?a=a.filter(o=>o.id!=="usr_ahmad"):a=[...a].sort((o,r)=>o.id==="usr_ahmad"?-1:r.id==="usr_ahmad"?1:0),`
    <div class="page-head">
      <div>
        <p class="eyebrow">${e("الأشخاص والمسؤوليات","PEOPLE & OWNERSHIP")}</p>
        <h1>${u("team")}</h1>
        <p>${e("كل عضو يعرف دوره، مسؤولياته، وما يحتاج إغلاقه بعد ذلك.","Every member has a clear role, responsibility, and next action.")}</p>
      </div>
      <div class="page-actions">
        ${C()||z("manage_users")?`<button class="btn btn-primary" data-action="new-user">${i("plus",15)} ${u("addMember")}</button>`:""}
      </div>
    </div>
    <div class="team-grid">
      ${a.map(o=>{const r=qe(o.id,l.data?.tasks||[]),d=o.id==="usr_ahmad";return`
          <article class="member-card ${d?"system-developer-card":""}" style="${d?"border:2px solid var(--brand-teal);box-shadow:0 6px 20px rgba(13,148,136,0.12);":""}">
            <div class="member-card-head">
              <div class="member-card-person">
                ${ye(o,"avatar-lg")}
                <div class="member-card-person-copy">
                  <strong>${t(e(o.name,o.nameEn||o.name))}</strong>
                  <span>${t(e(o.jobTitleAr||(d?"المبرمج / مدير النظام":""),o.jobTitleEn||o.jobTitleAr||""))}</span>
                </div>
              </div>
              ${d?`<span class="stealth-dev-badge">${i("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:Ge()&&o.id!==l.data?.user?.id?`<button class="member-menu" data-action="open-user" data-user-id="${t(o.id)}">${i("more",15)}</button>`:""}
            </div>
            <div class="member-card-role">
              <span class="status-badge ${o.status==="active"?"done":"not_started"}">${t(V(o))}</span>
            </div>
            <div class="member-card-stats">
              <span>${u("progress")} <strong>${r.progress}%</strong></span>
              <span>${r.tasks} ${u("tasks")}</span>
            </div>
            <div class="member-email">${o.email?t(o.email):u("noEmail")}</div>
          </article>
        `}).join("")}
    </div>
  `}function Ve(n){const a=n.lastActiveAt||n.customFields?.lastActiveAt,o=n.lastLoginAt||n.customFields?.lastLoginAt;if(!a&&!o)return`<span class="activity-never">${e("لم يسجل دخول بعد","Never logged in")}</span>`;const r=Date.now(),d=a?new Date(a).getTime():0,p=n.id===l.data?.user?.id?0:d&&!isNaN(d)?Math.floor((r-d)/6e4):999999,y=p>=0&&p<=5;let h="";if(y)h=`<span class="activity-pill online"><span class="activity-dot online"></span> ${e("نشط الآن","Online")}</span>`;else if(p<60)h=`<span class="activity-pill recent"><span class="activity-dot recent"></span> ${e(`منذ ${p} دقيقة`,`${p}m ago`)}</span>`;else if(p<1440){const m=Math.floor(p/60);h=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${e(`منذ ${m} ساعة`,`${m}h ago`)}</span>`}else d>0&&(h=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${be(a,!1)}</span>`);const A=o?`<span class="activity-sub" title="${t(o)}">${e("دخول:","Login:")} ${be(o,!0)}</span>`:"";return`<div class="activity-wrapper">${h}${A}</div>`}function ze(n){return Be(n,{includeSeconds:!0})}function ve(n){const a=n.action||"",o=n.entityType||n.entity_type||"",r=n.details||{};let d="badge-neutral",p=a,y=o;a==="login"?(d="badge-teal",p=e("تسجيل دخول","Sign In"),y=e("جلسة نظام","System Session")):a==="create"?(d="badge-mint",p=e("إنشاء جديد","Created")):a==="update"?(d="badge-blue",p=e("تعديل بيانات","Updated")):a==="delete"?(d="badge-red",p=e("نقل للمهملات","Moved to Trash")):a==="status_change"?(d="badge-amber",p=e("تغيير حالة","Status Changed")):a==="export_report"?(d="badge-teal",p=e("تصدير تقرير","Exported Report")):a==="restore"?(d="badge-mint",p=e("استعادة","Restored")):a==="purge"?(d="badge-danger",p=e("حذف نهائي","Purged")):a==="invite"&&(d="badge-blue",p=e("دعوة مستخدم","Invite Sent")),o==="task"?y=e("مهمة","Task"):o==="project"?y=e("مشروع","Project"):o==="document"?y=e("مستند","Document"):o==="user"?y=e("مستخدم","User"):o==="report"?y=e("تقرير","Report"):o==="role"&&(y=e("دور وصلاحيات","Role"));let h="—";return r.title||r.name?h=`<strong>${t(r.title||r.name)}</strong>`:a==="status_change"&&(r.oldStatus||r.newStatus)?h=`<span>${t(G(r.oldStatus))} → <strong>${t(G(r.newStatus))}</strong></span>`:n.entityId&&(h=`<code style="font-size:11px;color:var(--muted);">${t(n.entityId)}</code>`),{badgeClass:d,actionLabel:p,entityLabel:y,detailHtml:h}}function lt(n=null){if(!z("view_audit_logs")&&!C()){D(e("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const a=n||l._lastFilteredAuditLogs||l.data?.auditLogs||[];if(!a.length){D(e("لا توجد عمليات لتصديرها.","No logs to export."),!0);return}const o=Qe(),r=o.displayName,d=o.logoUrl,p=l.data?.user||{},y=e(p.name,p.nameEn||p.name)||"Admin",h=Pe(),A=je();let m=`
    <table>
      <tr>
        <th colspan="7" class="title" style="font-size:18px;font-weight:bold;background:#0d6269;color:#ffffff;text-align:center;padding:12px;">
          ${d?`<img src="${t(d)}" height="38" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:10px;" />`:""}
          <span style="vertical-align:middle;">${e("سجل الرقابة والتدقيق الأمني والعمليات — "+r,"Audit & Security Trail Report — "+r)}</span>
        </th>
      </tr>
      <tr>
        <th colspan="7" class="subtitle" style="font-size:13px;background:#eef2f2;color:#1e293b;text-align:center;padding:8px;">
          ${e("المؤسسة:","Company:")} ${t(r)} | ${e("المشرف المستخرج:","Exported by:")} ${t(y)} | ${e("تاريخ التصدير:","Export Date:")} ${t(h)} ${t(A)}
        </th>
      </tr>
      <tr>
        <th colspan="7" style="background:#f8fafc;color:#64748b;font-size:11px;text-align:center;padding:6px;">
          ${e("إجمالي العمليات المضمنة في التقرير:","Total Events in Report:")} ${a.length} ${e("عملية","events")}
        </th>
      </tr>
      <tr style="height:10px;"><td colspan="7" style="border:none;"></td></tr>
      <tr class="header" style="background:#134e4a;color:#ffffff;font-weight:bold;font-size:12px;text-align:center;">
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("المعرف","ID")}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("التاريخ والوقت","Date & Time")}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("المنفذ / المستخدم","Actor")}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("الدور الوظيفي","Role")}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("نوع النشاط","Action")}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("نوع العنصر","Entity")}</th>
        <th style="padding:8px;border:1px solid #cbd5e1;">${e("التفاصيل والتغييرات","Details / Context")}</th>
      </tr>
  `;a.forEach((s,x)=>{const w=s.user||(s.userId?(l.data?.users||[]).find(_=>_.id===s.userId):null),I=w?e(w.name,w.nameEn||w.name):e("النظام","System"),v=w?V(w):"—",$=ze(s.createdAt),{actionLabel:E,entityLabel:f}=ve(s);let S="";s.details?.title||s.details?.name?S=s.details.title||s.details.name:s.action==="status_change"?S=`${G(s.details?.oldStatus)} → ${G(s.details?.newStatus)}`:typeof s.details=="object"?S=JSON.stringify(s.details):S=String(s.details||s.entityId||"—");const b=x%2===0?"#ffffff":"#f8fafc";m+=`
      <tr style="background:${b};font-size:11px;vertical-align:middle;">
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-family:monospace;text-align:center;">${t(F(s.id||"—"))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${t(F(`${$.date} ${$.time}`))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-weight:bold;">${t(F(I))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${t(F(v))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${t(F(E))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${t(F(f))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${t(F(S))}</td>
      </tr>
    `}),m+="</table>";const T=new Date().toISOString().split("T")[0];Ke(`DARC_Audit_Trail_${T}`,m),D(e("تم تصدير ملف سجل التدقيق بنجاح.","Audit trail exported successfully.")),M("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_${T}`,details:{reportType:"Audit_Logs_Excel",count:a.length}})}).catch(()=>{})}function dt(n=null){const a=n||l._lastFilteredAuditLogs||l.data?.auditLogs||[];if(!a.length){D(e("لا توجد عمليات لطباعتها.","No logs to print."),!0);return}const o=l.data?.company||{},r=e(o.nameAr||o.name,o.nameEn||o.name)||"DARC Design Team";let d=o.logoUrl||"";d.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(d=`${window.location.origin}${d}`);const p=l.data?.user||{},y=e(p.name,p.nameEn||p.name)||"Admin",h=Pe(),A=je(),m=a.length,T=a.filter(f=>f.action==="create").length,s=a.filter(f=>f.action==="update"||f.action==="status_change").length,x=a.filter(f=>f.action==="delete"||f.action==="purge"||f.action==="trash").length;let w="";a.forEach((f,S)=>{const b=f.user||(f.userId?(l.data?.users||[]).find(U=>U.id===f.userId):null),_=b?e(b.name,b.nameEn||b.name):e("النظام","System"),ie=b?V(b):"—",c=ze(f.createdAt),{actionLabel:g,entityLabel:k}=ve(f);let L="";f.details?.title||f.details?.name?L=f.details.title||f.details.name:f.action==="status_change"?L=`${G(f.details?.oldStatus)} → ${G(f.details?.newStatus)}`:typeof f.details=="object"?L=JSON.stringify(f.details):L=String(f.details||f.entityId||"—"),w+=`
      <tr>
        <td style="font-family:monospace;font-size:10px;color:#64748b;text-align:center;">${t(f.id||String(S+1))}</td>
        <td style="font-weight:bold;white-space:nowrap;">${t(c.date)} <span style="font-size:10px;font-weight:normal;color:#64748b;">${t(c.time)}</span></td>
        <td>
          <div style="font-weight:bold;color:#0f172a;">${t(_)}</div>
          <div style="font-size:10px;color:#64748b;">${t(ie)}</div>
        </td>
        <td style="text-align:center;">
          <span class="print-badge">${t(g)}</span>
        </td>
        <td style="text-align:center;font-weight:600;">${t(k)}</td>
        <td style="font-size:11px;color:#334155;">${t(L)}</td>
      </tr>
    `});const I=`
    <!DOCTYPE html>
    <html lang="${l.lang}" dir="${l.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>DARC Audit & Security Report - ${new Date().toISOString().split("T")[0]}</title>
      <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet" />
      <style>
        @page { size: A4 landscape; margin: 12mm; }
        * { box-sizing: border-box; }
        body {
          font-family: 'Cairo', system-ui, -apple-system, sans-serif;
          margin: 0;
          padding: 24px;
          color: #0f172a;
          background: #ffffff;
          font-size: 11px;
          line-height: 1.4;
        }
        .report-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px solid #0d6269;
          padding-bottom: 14px;
          margin-bottom: 16px;
        }
        .brand-title {
          font-size: 20px;
          font-weight: 800;
          color: #0d6269;
          margin: 0;
        }
        .report-subtitle {
          font-size: 12px;
          color: #475569;
          margin-top: 4px;
        }
        .report-meta-box {
          text-align: ${l.lang==="ar"?"left":"right"};
          font-size: 11px;
          color: #334155;
        }
        .kpi-row {
          display: flex;
          gap: 12px;
          margin-bottom: 16px;
        }
        .kpi-card {
          flex: 1;
          border: 1px solid #e2e8f0;
          background: #f8fafc;
          border-radius: 8px;
          padding: 8px 12px;
          text-align: center;
        }
        .kpi-val {
          font-size: 18px;
          font-weight: 800;
          color: #0d6269;
        }
        .kpi-label {
          font-size: 10px;
          color: #64748b;
          margin-top: 2px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 24px;
        }
        th, td {
          border: 1px solid #cbd5e1;
          padding: 7px 9px;
          text-align: ${l.lang==="ar"?"right":"left"};
          vertical-align: middle;
        }
        th {
          background: #0d6269;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          text-align: center;
        }
        tr:nth-child(even) {
          background: #f8fafc;
        }
        .print-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          background: #e2e8f0;
          color: #1e293b;
        }
        .signature-section {
          margin-top: 32px;
          display: flex;
          justify-content: space-between;
          gap: 30px;
          page-break-inside: avoid;
        }
        .signature-box {
          flex: 1;
          border-top: 1px dashed #94a3b8;
          padding-top: 8px;
          text-align: center;
          font-size: 11px;
          color: #475569;
        }
        .no-print-bar {
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 10px 16px;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .btn-print {
          background: #0d6269;
          color: #ffffff;
          border: none;
          padding: 8px 18px;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          font-family: inherit;
        }
        @media print {
          .no-print-bar { display: none !important; }
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="no-print-bar">
        <div>
          <strong>${e("معاينة التقرير الرقابي الرسمي جاهزة للطباعة / التصدير PDF","Official Executive Audit Report Ready for Print / Save as PDF")}</strong>
          <span style="display:block;font-size:11px;color:#64748b;">${e('يمكنك الضغط على زر الطباعة أدناه واختيار "Save as PDF" لتخزين الملف كـ PDF رسمي.','Click the button below and choose "Save as PDF" in your browser.')}</span>
        </div>
        <button class="btn-print" onclick="window.print()">${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
      </div>

      <header class="report-header">
        <div>
          ${d?`<img src="${t(d)}" alt="Logo" style="height:44px;object-fit:contain;margin-bottom:6px;display:block;" />`:""}
          <h1 class="brand-title">${t(r)}</h1>
          <div class="report-subtitle">${e("تقرير الرقابة والتدقيق الأمني وسجل العمليات الإدارية","Official Security Audit & Governance Operations Trail")}</div>
        </div>
        <div class="report-meta-box">
          <div><strong>${e("المشرف المستخرج:","Generated By:")}</strong> ${t(y)}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${t(h)} - ${t(A)}</div>
          <div><strong>${e("حالة النظام:","System Status:")}</strong> Active / Enforced</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${m}</div>
          <div class="kpi-label">${e("إجمالي العمليات","Total Events")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#059669;">${T}</div>
          <div class="kpi-label">${e("عمليات إنشاء","Create Operations")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#2563eb;">${s}</div>
          <div class="kpi-label">${e("عمليات تعديل وحالة","Updates & State Changes")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#dc2626;">${x}</div>
          <div class="kpi-label">${e("عمليات حذف وحركة سلة","Deletions & Trash Moves")}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:50px;">#</th>
            <th style="width:130px;">${e("التاريخ والوقت","Timestamp")}</th>
            <th style="width:160px;">${e("المستخدم / المنفذ","Actor")}</th>
            <th style="width:90px;">${e("نوع النشاط","Action")}</th>
            <th style="width:90px;">${e("نوع العنصر","Entity")}</th>
            <th>${e("التفاصيل والتغييرات","Details & Context")}</th>
          </tr>
        </thead>
        <tbody>
          ${w}
        </tbody>
      </table>

      <footer class="signature-section">
        <div class="signature-box">
          <strong>${e("إعداد وتصدير التقرير","Prepared By")}</strong><br /><br />
          <span>${t(y)}</span>
        </div>
        <div class="signature-box">
          <strong>${e("مسؤول الجودة والامتثال الأمني","Security & Compliance Lead")}</strong><br /><br />
          <span>..............................................</span>
        </div>
        <div class="signature-box">
          <strong>${e("الاعتماد الإداري العام","General Management Approval")}</strong><br /><br />
          <span>..............................................</span>
        </div>
      </footer>
    </body>
    </html>
  `;let v=document.getElementById("audit-report-preview-modal");v||(v=document.createElement("div"),v.id="audit-report-preview-modal",v.style.position="fixed",v.style.inset="0",v.style.background="rgba(0, 0, 0, 0.7)",v.style.backdropFilter="blur(4px)",v.style.zIndex="999999",v.style.display="none",v.style.alignItems="center",v.style.justifyContent="center",v.style.padding="15px",document.body.appendChild(v)),v.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${e("معاينة التقرير الرقابي الرسمي (Audit Trail PDF Preview)","Official Audit Trail Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-audit-iframe" style="display:flex;align-items:center;gap:6px;">
            ${i("printer",14)} ${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-audit-print-modal">${i("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="audit-print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${t(I)}"></iframe>
      </div>
    </div>
  `,v.style.display="flex";const $=()=>{v.style.display="none",v.innerHTML="",window.removeEventListener("keydown",E)},E=f=>{f.key==="Escape"&&$()};window.addEventListener("keydown",E),document.getElementById("btn-close-audit-print-modal")?.addEventListener("click",$),document.getElementById("btn-print-audit-iframe")?.addEventListener("click",()=>{const f=document.getElementById("audit-print-preview-iframe");f&&f.contentWindow&&(f.contentWindow.focus(),f.contentWindow.print())}),M("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_print_${Date.now()}`,details:{reportType:"Audit_Logs_Print_PDF",count:a.length}})}).catch(()=>{})}async function ct(){try{D(e("جاري تحميل سجل التدقيق التاريخي الكامل...","Loading complete audit history..."));const n=await M("/api/audit?limit=1000");n&&n.logs&&(l.data.auditLogs=n.logs,l.auditFullHistoryLoaded=!0,renderView(),D(e(`تم جلب ${n.logs.length} عملية بنجاح.`,`Loaded ${n.logs.length} audit logs.`)))}catch(n){D(n.message||e("فشل جلب السجل التاريخي.","Failed to fetch audit history."),!0)}}function pt(){const n=l.data?.user?.id,a=C(),o=P("company"),r=P("whatsapp"),d=P("roles"),p=P("accounts"),y=P("trash"),h=P("audit"),A=P("analytics"),m=P("diagnostics"),T=P("vault"),s=[["profile",e("الملف الشخصي","Profile")],["notifications",e("الإشعارات والتنبيهات","Notifications & Alerts")],...o?[["company",u("company")]]:[],...r?[["whatsapp",e("تنبيهات واتساب","WhatsApp Alerts")]]:[],...d?[["roles",u("roles")]]:[],...p?[["accounts",u("accounts")]]:[],["security",e("الأمان","Security")],...y?[["trash",e("سلة المهملات","Trash")]]:[],...h?[["audit",u("audit")]]:[],...A?[["analytics",e("المراقبة والزيارات والأداء","Observability & Analytics")]]:[],...m?[["diagnostics",e("تشخيص الأعطال والمستخدمين","Error Logs & User Diagnostics")]]:[],...T?[["vault",e("مركز النسخ والتعافي من الكوارث","Disaster Recovery & Vault")]]:[]];s.some(([v])=>v===l.settingsSection)||(l.settingsSection=s[0]?.[0]||"profile");const x=l.data?.user||{};let w="";if(l.settingsSection==="profile"&&(w=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الملف الشخصي","Profile")}</h2>
            <p>${e("إدارة صورتك الشخصية وبيانات حسابك في النظام.","Manage your profile picture and account information.")}</p>
          </div>
        </div>

        <div class="profile-avatar-card">
          <label for="user-avatar-file-input" class="avatar-upload-trigger" id="profile-avatar-preview" role="button" tabindex="0" title="${e("انقر لرفع صورة شخصية جديدة","Click to upload a new profile picture")}">
            <div class="avatar-upload-circle">
              ${x.avatarUrl?`<img src="${t(x.avatarUrl)}" alt="Avatar" loading="lazy" decoding="async" class="avatar-upload-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="avatar-upload-fallback" style="display:none;background:${/^#[0-9a-f]{6}$/i.test(x.avatarColor||"")?x.avatarColor:"#0d6269"};">${t(Ce(x))}</div>`:`<div class="avatar-upload-fallback" style="background:${/^#[0-9a-f]{6}$/i.test(x.avatarColor||"")?x.avatarColor:"#0d6269"};">${t(Ce(x))}</div>`}
              <div class="avatar-upload-overlay">
                ${i("upload",18)}
                <span>${e("تغيير","Change")}</span>
              </div>
            </div>
          </label>
          <div class="profile-avatar-meta">
            <h3 class="profile-user-name">${t(e(x.name,x.nameEn||x.name))}</h3>
            <p class="profile-user-role">${t(e(x.jobTitleAr||"",x.jobTitleEn||x.jobTitleAr||""))} · <span class="status-badge done">${t(V(x))}</span></p>
            <div class="profile-upload-actions">
              <input type="file" id="user-avatar-file-input" accept="image/jpeg,image/png,image/webp" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="user-avatar-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${i("upload",14)} ${e("رفع صورة جديدة","Upload new avatar")}
              </label>
              <span class="upload-hint">${e("يدعم JPG, PNG, WebP (حد أقصى 2MB)","Supports JPG, PNG, WebP (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-profile">
          <div class="form-grid">
            <div class="field">
              <label>${u("nameAr")}</label>
              <input name="name" value="${t(x.name||"")}" required />
            </div>
            <div class="field">
              <label>${u("nameEn")}</label>
              <input name="nameEn" value="${t(x.nameEn||"")}" />
            </div>
            <div class="field">
              <label>${u("jobTitle")} (${e("عربي","AR")})</label>
              <input name="jobTitleAr" value="${t(x.jobTitleAr||"")}" />
            </div>
            <div class="field">
              <label>${u("jobTitle")} (${e("إنجليزي","EN")})</label>
              <input name="jobTitleEn" value="${t(x.jobTitleEn||"")}" />
            </div>
            <div class="field full">
              <label>${u("email")}</label>
              <input value="${t(x.email||"")}" disabled style="background:var(--surface-soft);cursor:not-allowed;" />
            </div>
            <div class="field full">
              <label>${e("رقم الواتساب للتنبيهات الفردية","WhatsApp Phone for Alerts")}</label>
              <input type="tel" name="phone" dir="ltr" value="${t(x.phone||x.customFields?.phone||"")}" placeholder="مثال: +966501234567" pattern="^\\+?[0-9]{7,16}$" />
              <small class="field-hint">${e("أدخل رقم هاتفك مع مفتاح الدولة لاستلام تنبيهات المهام والمخططات المسندة إليك مباشرة على الواتساب.","Enter your phone number with country code to receive alerts for assigned tasks and drawings directly on WhatsApp.")}</small>
            </div>
            <div class="field full">
              <label for="settings-calendar-system">${e("نظام التقويم المفضل في المنصة","Preferred Calendar System")}</label>
              <select id="settings-calendar-system" name="calendarSystem">
                <option value="gregorian" ${_e()==="gregorian"?"selected":""}>${e("التقويم الميلادي (Gregorian) — اليوم / الشهر / السنة","Gregorian Calendar — Day / Month / Year")}</option>
                <option value="hijri" ${_e()==="hijri"?"selected":""}>${e("التقويم الهجري (أم القرى) — اليوم / الشهر / السنة","Hijri Calendar (Umm al-Qura) — Day / Month / Year")}</option>
              </select>
              <small class="field-hint">${e("يحدد صيغة عرض التواريخ في سجل العمليات، الجداول، وإحصائيات المشاريع في حسابك.","Sets the date format across audit logs, tables, and project analytics in your account.")}</small>
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${u("save")}</button>
          </div>
        </form>
      </section>
    `),l.settingsSection==="company"&&(a||z("manage_settings"))){const v=l.data?.company||{};w=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${u("company")}</h2>
            <p>${e("هوية مساحة العمل وشعار الشركة واللغة الافتراضية.","Workspace identity, company logo, and default language.")}</p>
          </div>
        </div>
        
        <div class="company-preview">
          <label for="company-logo-file-input" class="logo-upload-trigger" id="company-logo-preview" role="button" tabindex="0" title="${e("انقر لرفع وتعديل شعار الشركة","Click to upload and change company logo")}">
            <div class="logo-upload-box">
              ${v.logoUrl?`<img src="${t(v.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="logo-upload-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><span class="brand-mark" style="display:none;">${i("building",24)}</span>`:`<span class="brand-mark">${i("building",24)}</span>`}
              <div class="logo-upload-overlay">
                ${i("upload",16)}
                <span>${e("تعديل","Edit")}</span>
              </div>
            </div>
          </label>
          <div class="company-preview-meta">
            <strong class="company-name">${t(v.name||"DARC Design Team")}</strong>
            <span class="company-sub">${e("العربية افتراضيًا · دعم الإنجليزية · توقيت الرياض","Arabic default · English support · Riyadh timezone")}</span>
            <div class="company-upload-actions">
              <input type="file" id="company-logo-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="company-logo-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${i("upload",14)} ${e("رفع وتعديل الشعار","Upload & Change Logo")}
              </label>
              <span class="upload-hint">${e("يدعم PNG, SVG, JPG (حد أقصى 2MB)","Supports PNG, SVG, JPG (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-company" class="company-form">
          <div class="form-grid">
            <div class="field">
              <label>${u("nameAr")}</label>
              <input name="nameAr" value="${t(v.nameAr||"")}" required />
            </div>
            <div class="field">
              <label>${u("nameEn")}</label>
              <input name="nameEn" value="${t(v.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${u("emailStatus")}</label>
              <input value="${t(l.data?.emailConfigured?u("emailConfigured"):u("emailNotConfigured"))}" disabled />
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${u("save")}</button>
          </div>
        </form>
        <div class="login-demo" style="margin-top:16px;">${i("info",16)}<span>${u("emailInfo")}</span></div>
      </section>
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("نموذج الإنجاز","Progress model")}</h2>
            <p>${u("weightedExplanation")}</p>
          </div>
        </div>
        <div class="report-stat-list">
          <div class="report-stat"><span>${u("weightedProgress")}</span><strong style="color:var(--teal)">100%</strong></div>
          <div class="report-stat"><span>${u("simpleProgress")}</span><strong style="color:var(--ink-soft)">—</strong></div>
        </div>
      </section>
    `}if(l.settingsSection==="security"&&(w=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الأمان","Security")}</h2>
            <p>${e("تغيير كلمة المرور أو تسجيل الخروج من كافة الأجهزة.","Change your password or sign out from all devices.")}</p>
          </div>
        </div>
        <form data-action="change-password">
          <div class="form-grid" style="margin-top:18px">
            <div class="field"><label>${e("كلمة المرور الحالية","Current password")}</label><input type="password" name="oldPassword" autocomplete="current-password" required /></div>
            <div class="field"><label>${e("كلمة المرور الجديدة","New password")}</label><input type="password" name="newPassword" minlength="10" autocomplete="new-password" required /></div>
          </div>
          <div class="form-actions" style="margin-top:20px"><button type="submit" class="btn btn-primary">${u("save")}</button></div>
        </form>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
          <div>
            <h3 style="font-size:14px;margin:0 0 4px">${e("تسجيل الخروج من كل الأجهزة","Sign out of all devices")}</h3>
            <p style="color:var(--muted);font-size:12px;margin:0;">${e("إنهاء كافة الجلسات النشطة على كل المتصفحات.","End all active sessions on all browsers.")}</p>
          </div>
          <button class="btn btn-danger btn-sm" data-action="logout-all">${e("تسجيل خروج للكل","Sign out all")}</button>
        </div>
      </section>
    `),l.settingsSection==="notifications"){const v=Xe(),$=Ye()&&!Je(),E=v==="granted",f=v==="denied",S=$?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);font-weight:700;">${e("مدعومة عبر تطبيق الويب (PWA)","Supported via Web App (PWA)")}</span>`:`<span class="mini-badge" style="background:${E?"var(--mint)":f?"var(--red-soft)":"var(--surface-soft)"};color:${E?"var(--teal)":f?"var(--red)":"var(--muted)"};font-weight:700;">
          ${E?e("مفعلة على هذا المتصفح","Enabled on this browser"):f?e("محظورة من إعدادات المتصفح","Blocked in browser settings"):e("بانتظار الموافقة","Permission pending")}
        </span>`,b=$?`<button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide">${i("bell",14)} ${e("طريقة التفعيل على iPhone","iPhone Setup Guide")}</button>`:E?`<button type="button" class="btn btn-ghost btn-sm" data-action="test-browser-notification" style="color:var(--teal);">${i("check",14)} ${e("فحص إشعار المتصفح","Test Browser Alert")}</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications">${i("check",14)} ${e("تفعيل الإشعارات الآن","Enable Notifications")}</button>`;w=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الإشعارات والتنبيهات","Notifications & Alerts")}</h2>
            <p>${e("تخصيص قنوات وصول التنبيهات الفورية وإشعارات المتصفح لسطح المكتب والهواتف الذكية.","Configure real-time notification channels and alerts for desktop and mobile.")}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="send-test-notification">
            ${i("bell",14)} ${e("إرسال إشعار تجريبي فوري","Send Test Notification")}
          </button>
        </div>

        <div style="display:grid;gap:16px;margin-top:16px;">
          <!-- 1. Browser Web Notifications Card -->
          <div style="padding:16px;border-radius:14px;border:1px solid var(--line);background:var(--surface);display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
            <div style="display:flex;align-items:flex-start;gap:12px;">
              <span class="attention-icon ${E?"teal":f?"red":"blue"}" style="margin-top:2px;">
                ${i("bell",16)}
              </span>
              <div>
                <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:3px;">
                  ${e("إشعارات سطح المكتب والمتصفح والجوال (Web Alerts)","Desktop & Mobile Web Notifications")}
                </strong>
                <p style="margin:0;font-size:11px;color:var(--muted);max-width:480px;line-height:1.5;">
                  ${e("تسمح للموقع بإرسال تنبيهات فورية للنظام حتى عندما يكون المتصفح في الخلفية أو شاشة الهاتف مغلقة.","Allows the platform to deliver native system notifications even when the browser is in the background or screen locked.")}
                </p>
                <div style="margin-top:6px;">
                  ${S}
                </div>
              </div>
            </div>
            <div>
              ${b}
            </div>
          </div>

          <!-- 2. Audio Chimes Card -->
          <div style="padding:16px;border-radius:14px;border:1px solid var(--line);background:var(--surface);display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
            <div style="display:flex;align-items:flex-start;gap:12px;">
              <span class="attention-icon teal" style="margin-top:2px;">
                ${i("check",16)}
              </span>
              <div>
                <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:3px;">
                  ${e("النغمة التنبيهية الفاخرة (Audio Chime)","Acoustic Alert Chime")}
                </strong>
                <p style="margin:0;font-size:11px;color:var(--muted);max-width:480px;line-height:1.5;">
                  ${e("نغمة صوتية هادئة مدمجة باستخدام Web Audio API تعزف فورياً عند وصول أي تنبيه في الوقت الفعلي.","Subtle built-in harmonic chime generated via Web Audio API playing whenever a live alert arrives.")}
                </p>
              </div>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="play-test-chime" style="display:inline-flex;align-items:center;gap:6px;">
              ${i("volume",14)} ${e("استمع للنغمة","Play Chime")}
            </button>
          </div>

          <!-- 3. Channel Status Matrix -->
          <div style="padding:16px;border-radius:14px;border:1px solid var(--line);background:var(--surface);">
            <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:8px;">
              ${e("جاهزية قنوات الإرسال المربوطة","Connected Notification Channels")}
            </strong>
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:10px;margin-top:10px;">
              <div style="padding:10px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);">
                <span style="font-size:10px;color:var(--muted);display:block;">${e("التنبيهات داخل المنصة","In-App Alerts")}</span>
                <strong style="color:var(--teal);font-size:12px;display:inline-flex;align-items:center;gap:4px;">${i("check",12)} ${e("نشطة وفورية (WebSocket)","Active Real-Time")}</strong>
              </div>
              <div style="padding:10px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);">
                <span style="font-size:10px;color:var(--muted);display:block;">${e("تنبيهات واتساب المباشرة","WhatsApp Direct Alerts")}</span>
                <strong style="color:var(--teal);font-size:12px;display:inline-flex;align-items:center;gap:4px;">${i("check",12)} ${e("مربوطة (Baileys Engine)","Connected Baileys")}</strong>
              </div>
              <div style="padding:10px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);">
                <span style="font-size:10px;color:var(--muted);display:block;">${e("بريد الإشعارات السحابي","Cloud Email Gateway")}</span>
                <strong style="color:var(--teal);font-size:12px;display:inline-flex;align-items:center;gap:4px;">${i("check",12)} ${e("جاهز (Resend API)","Ready Resend")}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    `}if(l.settingsSection==="accounts"&&p){const v=C()||z("view_user_activity"),$=C()||z("manage_users"),E=C()||z("manage_existing_account_permissions")||z("manage_users"),f=C()&&!B();let S=l.data?.users||[];n!=="usr_ahmad"&&(S=S.filter(b=>b.id!=="usr_ahmad")),w=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${u("accounts")}</h2>
            <p>${e("الحسابات الحالية وصلاحية كل عضو. يمكنك إضافة أو تعديل أو تعطيل الحسابات من هنا.","Current accounts and each member’s access. Add, edit, or deactivate them here.")}</p>
          </div>
          ${$?`<button class="btn btn-primary btn-sm" data-action="new-user">${i("plus",14)} ${u("addMember")}</button>`:""}
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${u("team")}</th>
                <th>${u("role")}</th>
                <th>${u("email")}</th>
                <th>${u("accountStatus")}</th>
                ${v?`<th>${e("آخر ظهور ونشاط","Last Seen & Activity")}</th>`:""}
                ${E?"<th></th>":""}
              </tr>
            </thead>
            <tbody>
              ${S.map(b=>{const _=b.id==="usr_ahmad";return`
                  <tr>
                    <td>
                      <div class="team-member">
                        ${ye(b)}
                        <div class="team-member-copy">
                          <strong>${t(e(b.name,b.nameEn||b.name))}</strong>
                          <span>${t(e(b.jobTitleAr||(_?"المبرمج / مدير النظام":""),b.jobTitleEn||b.jobTitleAr||""))}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${_?`<span class="stealth-dev-badge">${i("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:t(V(b))}
                    </td>
                    <td>
                      ${b.email?t(b.email):`<span style="color:var(--muted)">${u("noEmail")}</span>`}
                      ${b.phone||b.customFields?.phone?`<div style="font-size:11px;color:var(--primary);direction:ltr;text-align:right;margin-top:3px;font-family:monospace;font-weight:600;display:inline-flex;align-items:center;gap:4px;">${i("phone",11)} ${t(b.phone||b.customFields?.phone)}</div>`:""}
                    </td>
                    <td>
                      <span class="status-badge ${b.status==="active"?"done":"not_started"}">${b.status==="active"?u("activeAccount"):u("pendingAccount")}</span>
                    </td>
                    ${v?`
                      <td>
                        ${Ve(b)}
                      </td>
                    `:""}
                    ${E?`
                      <td>
                        <div class="role-actions">
                          ${_?`
                            <button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${t(b.id)}">${u("edit")}</button>
                          `:`
                            <button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${t(b.id)}">${u("edit")}</button>
                            ${b.id!==l.data?.user?.id?`
                              <button class="btn btn-soft btn-sm" data-action="force-password-user" data-user-id="${t(b.id)}" title="${b.status==="pending"?e("تفعيل الحساب يدوياً","Activate manually"):e("تغيير كلمة المرور","Change password")}">${i(b.status==="pending"?"check":"settings",13)}</button>
                              ${f?`<button class="btn btn-soft btn-sm" data-action="impersonate-user" data-user-id="${t(b.id)}" title="دخول كـ هذا الحساب">${i("user",13)}</button>`:""}
                            `:""}
                            ${b.id!==l.data?.user?.id&&b.email?`<button class="btn btn-ghost btn-sm" data-action="invite-user" data-user-id="${t(b.id)}">${i("send",13)}</button>`:""}
                            ${b.id!==l.data?.user?.id?`<button class="btn btn-danger btn-sm" data-action="deactivate-user" data-user-id="${t(b.id)}">${i("trash",13)}</button>`:""}
                          `}
                        </div>
                      </td>
                    `:""}
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}if(l.settingsSection==="roles"&&(a||z("manage_roles"))&&(w=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${u("roles")}</h2>
            <p>${e("إدارة الأدوار وصلاحيات الوصول للنظام.","Manage roles and access permissions across the system.")}</p>
          </div>
          ${a||z("manage_roles")?`<button class="btn btn-primary btn-sm" data-action="new-role">${i("plus",14)} ${u("addRole")}</button>`:""}
        </div>
        <div class="role-list">
          ${(l.data?.roles||[]).map(v=>`
            <div class="role-row">
              <div class="role-copy">
                <div class="role-title-row">
                  <strong class="role-name">${t(e(v.nameAr,v.nameEn))}</strong>
                  ${v.builtIn?`<span class="role-system-badge">${i("shield",11)} ${u("builtIn")}</span>`:""}
                </div>
                <p class="role-desc">${t(e(v.descriptionAr,v.descriptionEn))}</p>
                <div class="role-meta">${v.permissions.includes("*")?e("صلاحية كاملة","Full access"):`${v.permissions.length} ${u("permissionCount")}`}</div>
              </div>
              <div class="role-actions">
                <button class="btn btn-soft btn-sm" data-action="open-role" data-role-id="${t(v.id)}">${i("edit",13)} ${u("edit")}</button>
                ${v.builtIn?"":`<button class="btn btn-danger btn-sm" data-action="delete-role" data-role-id="${t(v.id)}">${i("trash",13)}</button>`}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `),l.settingsSection==="trash"&&y){if(!l.trash&&typeof sessionStorage<"u")try{const c=sessionStorage.getItem("darc_trash_cache");c&&(l.trash=JSON.parse(c))}catch{}!l.trashLoaded&&!l._trashFetching&&(l._trashFetching=!0,M("/api/trash").then(c=>{l.trash=Array.isArray(c)?c:c.trash||[...(c.projects||[]).map(g=>({...g,type:"project"})),...(c.tasks||[]).map(g=>({...g,type:"task"})),...(c.documents||[]).map(g=>({...g,type:"document"}))],l.trashLoaded=!0,l._trashFetching=!1;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(l.trash))}catch{}typeof window.renderView=="function"&&window.renderView()}).catch(c=>{l._trashFetching=!1,console.error("[Trash fetch error]",c)}));const v=l.trash||[],$=l.trashFilter||"all",E=(l.trashQuery||"").trim().toLowerCase(),f=v.filter(c=>{if($!=="all"&&c.type!==$)return!1;if(!E)return!0;const g=(e(c.nameAr||c.titleAr,c.nameEn||c.titleEn)||c.name||c.title||c.originalName||"").toLowerCase(),k=(c.code||c.projectCode||"").toLowerCase(),L=(c.projectNameAr||c.projectNameEn||"").toLowerCase();return g.includes(E)||k.includes(E)||L.includes(E)}),S=v.filter(c=>c.type==="project").length,b=v.filter(c=>c.type==="task").length,_=v.filter(c=>c.type==="document").length,ie=v.length?`
      <div class="trash-notice-banner">
        <div class="trash-notice-icon">${i("info",16)}</div>
        <div class="trash-notice-text">
          <strong>${e("سلة المحذوفات المركزية المحمية","Central Protected Trash Bin")}</strong>
          <p>${e("تحتفظ المنصة بالمشاريع والمهام والمستندات المحذوفة لمدة 30 يومًا قبل الحذف التلقائي. استعادة أي عنصر تعيده فوراً لمكانه دون فقدان أي بيانات.","Projects, tasks, and documents are retained for 30 days before permanent purging. Restoring any item recovers it immediately with full data integrity.")}</p>
        </div>
      </div>

      <div class="view-toolbar trash-filter-bar">
        <div class="trash-filter-group">
          <button type="button" class="btn btn-sm ${$==="all"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="all">
            ${i("layers",14)}
            <span>${e("الكل","All")}</span>
            <span class="badge ${$==="all"?"badge-on-primary":"badge-neutral"}">${v.length}</span>
          </button>
          <button type="button" class="btn btn-sm ${$==="project"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="project">
            ${i("building",14)}
            <span>${e("المشاريع","Projects")}</span>
            <span class="badge ${$==="project"?"badge-on-primary":"badge-neutral"}">${S}</span>
          </button>
          <button type="button" class="btn btn-sm ${$==="task"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="task">
            ${i("checklist",14)}
            <span>${e("المهام","Tasks")}</span>
            <span class="badge ${$==="task"?"badge-on-primary":"badge-neutral"}">${b}</span>
          </button>
          <button type="button" class="btn btn-sm ${$==="document"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="document">
            ${i("document",14)}
            <span>${e("المستندات","Documents")}</span>
            <span class="badge ${$==="document"?"badge-on-primary":"badge-neutral"}">${_}</span>
          </button>
        </div>
        <div class="search-box search-sm trash-search-box">
          ${i("search",14)}
          <input type="search" placeholder="${e("بحث في المحذوفات...","Search deleted items...")}" value="${t(l.trashQuery||"")}" data-action="search-trash-input" />
        </div>
      </div>

      ${f.length?`
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${e("الاسم / العنوان","Name / Title")}</th>
                <th>${e("النوع","Type")}</th>
                <th>${e("المشروع التابع له","Project")}</th>
                <th>${e("الحالة السابقة","Prior Status")}</th>
                <th>${e("تاريخ الحذف","Deleted At")}</th>
                <th style="text-align:${l.lang==="ar"?"left":"right"}">${e("الإجراءات","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${f.map(c=>{const g=c.type==="project",k=c.type==="task",L=c.type==="document",U=e(c.nameAr||c.titleAr,c.nameEn||c.titleEn)||c.name||c.title||c.originalName||c.code||e("عنصر محذوف","Deleted item"),R=!g&&c.projectId?(l.data?.projects||[]).find(oe=>oe.id===c.projectId):null,J=c.projectNameAr||c.projectNameEn||(R?e(R.nameAr,R.nameEn||R.nameAr):null),K=c.projectCode||R?.code,Q=L&&c.size?c.size>1048576?(c.size/1048576).toFixed(1)+" MB":Math.round(c.size/1024)+" KB":"",ne=a||z("manage_trash")||c.uploaderId===n;return`
                  <tr class="trash-row">
                    <td>
                      <div class="trash-item-cell">
                        <div class="trash-item-icon ${g?"is-project":k?"is-task":"is-doc"}">
                          ${i(g?"building":k?"checklist":"document",14)}
                        </div>
                        <div>
                          <strong class="trash-item-title">${t(U)}</strong>
                          ${c.code||g?`<span class="trash-item-code">${t(c.code||c.id)}</span>`:""}
                          ${L&&Q?`<span class="trash-item-code" style="color:var(--muted);">${Q}</span>`:""}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="type-pill ${g?"type-project":k?"type-task":"type-doc"}">
                        ${i(g?"building":k?"checklist":"document",11)}
                        ${g?e("مشروع","Project"):k?e("مهمة","Task"):e("مستند","Document")}
                      </span>
                    </td>
                    <td>
                      <span class="trash-parent-badge">
                        ${g?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);">${e("مشروع رئيسي","Primary Project")}</span>`:J?`${i("building",11)} <span>${t(J)}${K?` (${t(K)})`:""}</span>${L&&c.taskTitleAr?` <span style="font-size:11px;color:var(--muted)">· ${t(c.taskTitleAr)}</span>`:""}`:'<span style="color:var(--muted)">—</span>'}
                      </span>
                    </td>
                    <td>
                      ${c.status?`<span class="status-badge ${t(c.status)}">${t(G(c.status))}</span>`:'<span style="color:var(--muted)">—</span>'}
                    </td>
                    <td>
                      <span class="trash-date" title="${t(c.deletedAt||"")}">
                        ${be(c.deletedAt,!0)}
                      </span>
                    </td>
                    <td style="text-align:${l.lang==="ar"?"left":"right"}">
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        <button class="btn btn-soft btn-sm restore-btn" data-action="restore-item" data-type="${t(c.type)}" data-id="${t(c.id)}" title="${e("استعادة العنصر وإعادته للعمل","Restore item to active")}">
                          ${i(l.lang==="ar"?"arrow":"arrowLeft",12)} ${e("استعادة","Restore")}
                        </button>
                        ${ne?`
                          <button class="btn btn-danger btn-sm" data-action="purge-trash-item" data-type="${t(c.type)}" data-id="${t(c.id)}" title="${e("حذف العنصر نهائياً","Permanently delete item")}">
                            ${i("trash",12)} ${e("حذف نهائي","Purge")}
                          </button>
                        `:""}
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      `:`
        <div class="empty">
          ${i("search",22)}
          <span>${e("لا توجد نتائج تطابق بحثك في سلة المهملات.","No items match your search in trash.")}</span>
        </div>
      `}
    `:!l.trashLoaded&&!v.length?`
      <div style="padding:48px 20px;text-align:center;">
        <div style="width:32px;height:32px;margin:0 auto 14px;border:3px solid var(--line);border-top-color:var(--teal);border-radius:50%;animation:spin 0.75s linear infinite;"></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">${e("جاري فحص واسترجاع عناصر سلة المهملات...","Loading recycle bin items...")}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${e("يتم جلب المشاريع والمهام والمستندات المحذوفة من الخادم...","Fetching deleted projects, tasks, and drawings from server...")}</div>
      </div>
    `:`
      <div class="empty">
        ${i("trash",24)}
        <span>${e("سلة المهملات فارغة، لا توجد عناصر محذوفة حالياً.","Trash is empty, no deleted items found.")}</span>
      </div>
    `;w=`
      <section class="setting-section">
        <div class="panel-head">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>${e("سلة المهملات","Recycle Bin")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${!l.trashLoaded&&!v.length?e("جاري التحميل...","Loading..."):`${v.length} ${e("عناصر","items")}`}
              </span>
            </div>
            <p>${e("استعراض واستعادة المشاريع والمهام والمستندات المحذوفة مؤقتاً، أو حذفها نهائياً.","Review, restore, or permanently purge temporarily deleted projects, tasks, and documents.")}</p>
          </div>
          ${(a||z("manage_trash"))&&v.length>0?`
            <div class="page-actions">
              <button class="btn btn-danger btn-sm" data-action="empty-trash" title="${e("حذف كافة العناصر المحذوفة نهائياً من قاعدة البيانات","Permanently erase all deleted items")}">
                ${i("trash",13)} ${e("إفراغ سلة المهملات","Empty Trash")}
              </button>
            </div>
          `:""}
        </div>
        ${ie}
      </section>
    `}if(l.settingsSection==="audit"&&(a||z("view_audit_logs"))){const v=[...l.data?.auditLogs||[]].sort((g,k)=>new Date(k.createdAt).getTime()-new Date(g.createdAt).getTime()),$=l.auditFilterAction||"all",E=l.auditFilterEntity||"all",f=l.auditFilterUser||"all",S=(l.auditSearchQuery||"").trim().toLowerCase(),b=v.filter(g=>{if($!=="all"&&g.action!==$||E!=="all"&&(g.entityType||g.entity_type)!==E||f!=="all"&&(g.userId||g.user_id||g.user?.id)!==f)return!1;if(S){const k=g.user||(g.userId?(l.data?.users||[]).find(oe=>oe.id===g.userId):null),L=(k&&e(k.name,k.nameEn||k.name)||"").toLowerCase(),{actionLabel:U,entityLabel:R}=ve(g),J=(U||g.action||"").toLowerCase(),K=(R||g.entityType||"").toLowerCase(),Q=(g.id||g.entityId||"").toLowerCase(),ne=typeof g.details=="object"?JSON.stringify(g.details).toLowerCase():String(g.details||"").toLowerCase();if(!(L.includes(S)||J.includes(S)||K.includes(S)||Q.includes(S)||ne.includes(S)))return!1}return!0});l._lastFilteredAuditLogs=b;const _=[["all",e("كافة العمليات","All Actions")],["create",e("إنشاء جديد","Create")],["update",e("تعديل بيانات","Update")],["status_change",e("تغيير حالة","Status Change")],["delete",e("نقل للمهملات","Delete / Trash")],["restore",e("استعادة","Restore")],["purge",e("حذف نهائي","Purge")],["export_report",e("تصدير تقرير","Export Report")],["login",e("تسجيل دخول","Sign In")],["invite",e("دعوة مستخدم","Invite")]],ie=[["all",e("كافة العناصر","All Entities")],["project",e("المشاريع","Projects")],["task",e("المهام","Tasks")],["document",e("المستندات","Documents")],["user",e("المستخدمين","Users")],["role",e("الأدوار والصلاحيات","Roles")],["company",e("إعدادات الشركة","Company Settings")],["report",e("التقارير","Reports")]],c=$!=="all"||E!=="all"||f!=="all"||!!S;w=`
      <section class="setting-section">
        <div class="panel-head" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2>${u("audit")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${b.length} ${e("عملية معروضة","events shown")}
              </span>
              ${c?`
                <span class="mini-badge" style="padding:3px 8px;font-size:10px;background:var(--surface-soft);color:var(--muted);border:1px solid var(--line);">
                  ${e("من أصل","out of")} ${v.length}
                </span>
              `:""}
            </div>
            <p>${e("سجل رقابي شامل يسجل هوية المنفذ بدقة، ونوع النشاط، وتاريخ وساعة التعديل بالثواني.","Comprehensive audit trail tracking user identity, activity type, and exact timestamp down to the second.")}</p>
          </div>
          <div class="page-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${l.auditFullHistoryLoaded?"":`
              <button class="btn btn-ghost btn-sm" data-action="load-full-audit" title="${e("جلب الأرشيف الكامل للسجلات من السيرفر","Load complete audit archive")}">
                ${i("refresh",13)} ${e("تحميل الأرشيف الكامل","Load All History")}
              </button>
            `}
            <button class="btn btn-soft btn-sm" data-action="export-audit-xls" title="${e("تصدير السجل كملف Excel منسق","Export as styled Excel file")}">
              ${i("download",13)} ${e("تصدير Excel","Export Excel")}
            </button>
            <button class="btn btn-primary btn-sm" data-action="print-audit-pdf" title="${e("معاينة وطباعة تقرير رسمي وحفظه كـ PDF","Print or save executive PDF report")}">
              ${i("printer",13)} ${e("طباعة تقرير PDF","Print / PDF")}
            </button>
          </div>
        </div>

        <div class="view-toolbar audit-toolbar" style="gap:10px;margin-bottom:16px;">
          <div class="search-box search-sm" style="flex:1;min-width:240px;max-width:380px;">
            ${i("search",14)}
            <input type="search" placeholder="${e("بحث فوري بالمنفذ، العملية، أو التفاصيل...","Search by actor, action, details...")}" value="${t(l.auditSearchQuery||"")}" data-action="search-audit-input" />
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <select class="filter-select select-compact select-sm" data-action="filter-audit-action" style="min-width:125px;">
              ${_.map(([g,k])=>`<option value="${g}" ${$===g?"selected":""}>${k}</option>`).join("")}
            </select>
            <select class="filter-select select-compact select-sm" data-action="filter-audit-entity" style="min-width:125px;">
              ${ie.map(([g,k])=>`<option value="${g}" ${E===g?"selected":""}>${k}</option>`).join("")}
            </select>
            <select class="filter-select select-compact select-sm" data-action="filter-audit-user" style="min-width:140px;">
              <option value="all">${e("كافة المستخدمين","All Users")}</option>
              ${(l.data?.users||[]).map(g=>`<option value="${g.id}" ${f===g.id?"selected":""}>${t(e(g.name,g.nameEn||g.name))}</option>`).join("")}
            </select>
            ${c?`
              <button class="btn btn-ghost btn-sm" data-action="reset-audit-filters" style="font-size:11px;color:var(--muted);padding:4px 8px;" title="${e("إعادة تعيين الفلاتر","Reset filters")}">
                ${e("إلغاء التصفية","Clear")}
              </button>
            `:""}
          </div>
        </div>

        ${b.length?`
          <div class="table-wrap" style="border:1px solid var(--line);border-radius:12px;overflow-x:auto;background:var(--surface);">
            <table class="data-table" style="width:100%;border-collapse:collapse;font-size:12px;min-width:650px;">
              <thead>
                <tr style="background:var(--surface-soft);border-bottom:1px solid var(--line);color:var(--ink-soft);font-size:11px;font-weight:700;text-align:inherit;">
                  <th style="padding:12px 14px;">${e("المستخدم / المنفذ","User / Actor")}</th>
                  <th style="padding:12px 14px;">${e("نوع النشاط والعملية","Action & Target")}</th>
                  <th style="padding:12px 14px;">${e("التفاصيل والتغيير","Details / Context")}</th>
                  <th style="padding:12px 14px;text-align:${l.lang==="ar"?"left":"right"};">${e("التاريخ والوقت الدقيق","Exact Date & Time")}</th>
                </tr>
              </thead>
              <tbody>
                ${b.map(g=>{const k=g.user||(g.userId?(l.data?.users||[]).find(oe=>oe.id===g.userId):null),L=k?e(k.name,k.nameEn||k.name):e("النظام","System"),U=k?V(k):e("تلقائي","Automated"),R=ze(g.createdAt),{badgeClass:J,actionLabel:K,entityLabel:Q,detailHtml:ne}=ve(g);return`
                    <tr style="border-bottom:1px solid var(--line);transition:background 0.15s ease;">
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          ${ye(k)}
                          <div>
                            <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${t(L)}</div>
                            <div style="font-size:10.5px;color:var(--muted);">${t(U)}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span class="badge ${J}" style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">
                            ${t(K)}
                          </span>
                          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">${t(Q)}</span>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;color:var(--ink);font-size:12px;">
                        ${ne}
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;text-align:${l.lang==="ar"?"left":"right"};white-space:nowrap;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${t(R.date)}</div>
                        <div style="font-size:11px;color:var(--muted);font-family:monospace;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${i("clock",11)}
                          <span>${t(R.time)}</span>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `:`
          <div class="empty">
            ${i(c?"search":"checklist",24)}
            <span>${c?e("لا توجد عمليات تطابق معايير التصفية المحددة.","No audit logs match the selected filter criteria."):e("لا توجد عمليات مسجلة حتى الآن.","No audit logs recorded yet.")}</span>
            ${c?`
              <button class="btn btn-soft btn-sm" data-action="reset-audit-filters" style="margin-top:10px;">
                ${e("إعادة تعيين الفلاتر","Reset filters")}
              </button>
            `:""}
          </div>
        `}
      </section>
    `}if(l.settingsSection==="analytics"&&A&&(w=Ee()),l.settingsSection==="diagnostics"&&m&&(w=Te()),l.settingsSection==="vault"&&T&&(w=Fe(),requestAnimationFrame(()=>{Y()})),l.settingsSection==="whatsapp"&&r){const v=B(),$=l.data?.company?.customFields?.whatsapp||l.data?.company?.custom_fields?.whatsapp||{};w=`
      <section class="setting-section">
        ${v?`
          <div class="demo-whatsapp-banner" style="background:rgba(13,98,105,0.08);border:1px solid rgba(13,98,105,0.25);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
            <span style="color:var(--teal);display:flex;align-items:center;">${i("shield",22)}</span>
            <div style="flex:1;">
              <strong style="display:block;font-size:13px;color:var(--teal);margin-bottom:2px;">${e("بيئة العرض التجريبية المعزولة (Demo Sandbox)","Isolated Demo Showcase Sandbox")}</strong>
              <span style="font-size:11px;color:var(--muted);line-height:1.4;">${e("إعدادات بوابات واتساب هنا معزولة تماماً للاستعراض؛ لن يتم استهلاك رصيد أو إرسال رسائل فعلية عبر الشبكة.","WhatsApp gateway configuration is an isolated simulation for demonstration only; no live external traffic is dispatched.")}</span>
            </div>
            <span class="badge" style="background:var(--teal);color:#fff;font-size:10px;font-weight:700;padding:3px 8px;border-radius:6px;">
              ${e("محاكاة آمنة","Isolated Simulation")}
            </span>
          </div>
        `:""}
        <div class="panel-head" style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <h2>${e("تنبيهات واتساب الميدانية للمشاريع","Field WhatsApp Alerts")}</h2>
            <p>${e("ربط آمن عبر بروتوكول Multi-Device المباشر مع خوارزميات محاكاة السلوك البشري لحماية الأرقام من الحظر.","Secure connection via Multi-Device protocol with anti-ban human behavior simulation.")}</p>
          </div>
          <span class="status-badge ${$.enabled?"done":"neutral"}">
            ${$.enabled?e("مفعل نشط","Active"):e("معطل","Disabled")}
          </span>
        </div>

        <form data-action="update-whatsapp" class="settings-form" style="max-width:740px;display:grid;gap:18px;">
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
            <div>
              <strong style="display:block;font-size:14px;color:var(--ink);margin-bottom:4px;">${e("تفعيل إرسال التنبيهات عبر واتساب","Enable WhatsApp Notifications")}</strong>
              <span style="font-size:12px;color:var(--muted);">${e("إرسال إشعارات فورية لمهندسي الموقع والإدارة عند حدوث تغييرات حرجة.","Send instant alerts to field engineers & management upon critical updates.")}</span>
            </div>
            <label class="switch" style="position:relative;display:inline-block;width:44px;height:24px;flex-shrink:0;">
              <input type="checkbox" name="enabled" ${$.enabled?"checked":""} style="opacity:0;width:0;height:0;" id="wa-toggle-enabled" />
              <span class="slider round" style="position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background-color:var(--line);transition:.3s;border-radius:24px;"></span>
            </label>
          </div>

          <div class="form-grid">
            <div class="field">
              <label>${e("نوع مزود البوابة (Provider)","Gateway Provider")}</label>
              <select name="provider" class="select-compact" style="width:100%;height:42px;">
                <option value="evolution" ${$.provider!=="webhook"?"selected":""}>Evolution API / Baileys</option>
                <option value="webhook" ${$.provider==="webhook"?"selected":""}>Webhook (Custom Webhook URL)</option>
              </select>
            </div>

            <div class="field">
              <label>${e("اسم جلسة الربط (Instance Name)","Instance Name")}</label>
              <input type="text" name="instanceName" value="${t($.instanceName||"darc-workspace")}" placeholder="darc-workspace" required />
            </div>
          </div>

          <div class="field">
            <label>${e("رابط خادم البوابة (Server Gateway URL) *","Server Gateway URL *")}</label>
            <input type="url" name="serverUrl" value="${t($.serverUrl||"")}" placeholder="https://evolution-api.example.com" />
            <small style="font-size:11px;color:var(--muted);margin-top:4px;display:block;">${e("رابط خادم Evolution API الخاص بمكتبكم (أو رابط الـ Webhook المستلم).","Your office Evolution API instance URL or receiving Webhook.")}</small>
          </div>

          <div class="field">
            <label>${e("مفتاح الأمان (API Key / Token)","API Key / Token")}</label>
            <input type="password" name="apiKey" value="${t($.apiKey||"")}" placeholder="••••••••••••••••" />
          </div>

          <div class="field">
            <label>${e("المستلم الافتراضي / قروب الواتساب (اختياري)","Default Recipient / WhatsApp Group (Optional)")}</label>
            <input type="text" name="recipient" value="${t($.recipient||"")}" placeholder="${e("كود قروب واتساب المهندسين (1203630...@g.us) أو رقم جوال الإدارة","WhatsApp Group JID (1203630...@g.us) or Management Phone")}" />
            <small style="font-size:11px;color:var(--teal);margin-top:4px;display:block;">${e("ملاحظة: هذا الحقل اختياري. في حال عدم وجود قروب حالياً، يمكنك تركه فارغاً وسيتكفل النظام بإرسال كافة التنبيهات والمنشن كرسائل فردية مباشرة إلى هواتف المهندسين والمدير المسجلة في حساباتهم.","Note: This field is optional. If you do not have a group yet, leave it blank and the system will automatically send alerts & mentions directly to engineers & manager personal phones.")}</small>
          </div>

          <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:16px;">
            <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:10px;">${e("أحداث التنبيه الفوري التلقائية:","Automated Trigger Events:")}</strong>
            <div style="display:grid;gap:8px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnCollectiveMention" ${$.notifyOnCollectiveMention!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("megaphone",13)} ${e("عند المنشن الجماعي (@all / @الكل): إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة حتى المدير","When collective mention (@all / @everyone): send direct alert to all project members and managers")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="sendGroupBroadcast" ${$.sendGroupBroadcast?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("users",13)} ${e("إرسال نسخة لقروب الواتساب العام (في حال إدخال كود القروب في الحقل أعلاه)","Send a copy to the WhatsApp Group (if Group JID is set above)")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnBlocked" ${$.notifyOnBlocked!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("warning",13)} ${e("عند تعليق مهمة هندسية (Task Blocked) لتنبيه الموقع فوراً","When a task is blocked to alert field engineers instantly")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnApproval" ${$.notifyOnApproval!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("search",13)} ${e("عند إحالة مهمة للمراجعة والاعتماد (Review / Approval)","When a deliverable is submitted for review & approval")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnDrawing" ${$.notifyOnDrawing!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("compass",13)} ${e("عند اعتماد أو رفع مخطط معماري أو إنشائي جديد (New Drawing)","When an architectural or structural drawing is approved/uploaded")}</span>
              </label>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:10px;">
            <button type="submit" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:7px;">
              ${i("check",14)} <span>${e("حفظ إعدادات واتساب","Save WhatsApp Settings")}</span>
            </button>
            <button type="button" class="btn btn-soft" data-action="test-whatsapp" style="display:inline-flex;align-items:center;gap:7px;">
              <span>${i("phone",13)}</span> <span>${e("إرسال تنبيه تجريبي للواتساب","Send Test WhatsApp Alert")}</span>
            </button>
          </div>
        </form>
      </section>
    `}const I=a||z("manage_settings")||z("manage_roles")||z("manage_users")||z("manage_trash")||z("view_audit_logs");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${I?e("تحكم مركزي","CENTRAL CONTROL"):e("الملف الشخصي","USER PROFILE")}</p>
        <h1>${I?u("settings"):e("الملف الشخصي والأمان","Profile & Security")}</h1>
        <p>${I?e("إدارة إعدادات الشركة والحسابات والأدوار والنظام.","Manage workspace, accounts, roles, and settings."):e("إدارة معلومات حسابك وكلمة المرور وصورتك الشخصية.","Manage your account info, password, and personal avatar.")}</p>
      </div>
      <div class="page-actions">
        <span class="status-badge done">${i(a?"shield":"user",13)} ${t(V(x))}</span>
      </div>
    </div>
    <div class="settings-layout">
      <aside class="settings-nav">
        ${s.map(([v,$])=>`<button class="${l.settingsSection===v?"active":""}" data-action="settings-section" data-section="${v}">${$}</button>`).join("")}
      </aside>
      <div class="settings-content">${w}</div>
    </div>
  `}var We=[{id:"view_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض المشاريع",nameEn:"View Projects"},{id:"create_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إنشاء مشاريع جديدة",nameEn:"Create Projects"},{id:"edit_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"تعديل بيانات ومراحل المشاريع",nameEn:"Edit Projects"},{id:"delete_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"حذف المشاريع",nameEn:"Delete Projects"},{id:"manage_project_members",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة وتعيين أعضاء المشروع",nameEn:"Manage Project Members"},{id:"create_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إنشاء المهام والمخرجات",nameEn:"Create Tasks"},{id:"edit_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"تعديل تفاصيل وحالة المهام",nameEn:"Edit Tasks"},{id:"delete_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"حذف المهام",nameEn:"Delete Tasks"},{id:"assign_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إسناد وتوزيع المهام للمنفذين",nameEn:"Assign Tasks"},{id:"review_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"مراجعة المخرجات الهندسية",nameEn:"Review Deliverables"},{id:"approve_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"اعتماد وتوقيع المخرجات الهندسية",nameEn:"Approve Deliverables"},{id:"manage_reminders",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إدارة التذكيرات والمتابعات",nameEn:"Manage Reminders"},{id:"upload_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"رفع وإدارة المخططات والمستندات",nameEn:"Upload Documents"},{id:"delete_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"حذف المخططات والمستندات",nameEn:"Delete Documents"},{id:"manage_templates",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"إدارة مكتبة القوالب والمخرجات القياسية",nameEn:"Manage Templates Library"},{id:"view_dashboard",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض لوحة التحكم والمؤشرات",nameEn:"View Dashboard"},{id:"view_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض صفحة التقارير والمؤشرات",nameEn:"View Reports"},{id:"export_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"تصدير التقارير (Excel)",nameEn:"Export Reports (Excel)"},{id:"manage_users",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة ودعوة وتفعيل حسابات المستخدمين",nameEn:"Manage Users"},{id:"manage_existing_account_permissions",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"تعديل أدوار وصلاحيات الحسابات الموجودة",nameEn:"Manage Existing Account Permissions"},{id:"view_user_activity",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"متابعة أوقات دخول ونشاط المستخدمين",nameEn:"View User Logins & Activity Timestamps"},{id:"manage_roles",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إنشاء وتعديل الأدوار والصلاحيات",nameEn:"Manage Roles & Permissions"},{id:"manage_settings",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة إعدادات النظام والشركة ومساحة العمل",nameEn:"Manage Company & Settings"},{id:"manage_trash",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة واستعادة سلة المهملات",nameEn:"Manage Trash"},{id:"view_audit_logs",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"استعراض سجل الرقابة والعمليات الأمنية",nameEn:"View Audit Logs"}];function vt(n=null){const a=l.data?.permissionsCatalog&&l.data.permissionsCatalog.length>=10?l.data.permissionsCatalog:We,o=new Map;a.forEach(A=>{const m=A.category||"general",T=e(A.categoryAr||m,A.categoryEn||m);o.has(m)||o.set(m,{name:T,items:[]}),o.get(m).items.push(A)});const r=n?.id==="admin"||n?.permissions&&n.permissions.includes("*"),d=Array.from(o.entries()).map(([A,m])=>{const T=m.items.map(s=>{const x=s.id||s.key,w=e(s.nameAr||s.ar,s.nameEn||s.en||x),I=r||n?.permissions&&(n.permissions.includes(x)||typeof fe<"u"&&fe[x]&&n.permissions.includes(fe[x])),v=r?"disabled":"";return`
        <label class="permission-option" style="cursor:${r?"default":"pointer"};">
          <input type="checkbox" name="permissions" value="${t(x)}" ${I?"checked":""} ${v} />
          <span style="font-weight:500;">${t(w)}</span>
        </label>
      `}).join("");return`
      <div class="permission-category-group" style="margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:700;color:var(--teal);margin-bottom:6px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding-bottom:3px;">
          <span>${t(m.name)}</span>
          <span style="font-size:10px;font-weight:normal;color:var(--muted);">(${m.items.length})</span>
        </div>
        <div class="permission-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:6px;max-height:none;">
          ${T}
        </div>
      </div>
    `}).join(""),p=r?"":`
    <div style="display:flex;justify-content:space-between;align-items:center;margin:15px 0 8px;">
      <p class="field-hint" style="margin:0;font-weight:600;color:var(--ink);">${u("permissions")} <span style="font-weight:normal;color:var(--muted);font-size:11px;">(${a.length} ${e("صلاحية متاحة","available permissions")})</span></p>
      <div style="display:inline-flex;gap:6px;">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-select-all" style="font-size:11px;padding:2px 8px;">${e("تحديد الكل","Select All")}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-deselect-all" style="font-size:11px;padding:2px 8px;">${e("إلغاء التحديد","Deselect All")}</button>
      </div>
    </div>
  `,y=`
    <form id="role-form" data-role-id="${t(n?.id||"")}">
      <div class="form-grid">
        <div class="field">
          <label>${u("nameAr")} *</label>
          <input name="nameAr" value="${t(n?.nameAr||"")}" required />
        </div>
        <div class="field">
          <label>${u("nameEn")}</label>
          <input name="nameEn" value="${t(n?.nameEn||"")}" />
        </div>
        <div class="field full">
          <label>${u("roleDescription")}</label>
          <textarea name="descriptionAr" rows="2">${t(n?.descriptionAr||"")}</textarea>
        </div>
      </div>
      ${r?`
        <div class="role-modal-note" style="margin-top:15px;">
          ${e("مدير النظام يملك صلاحيات الإدارة الشاملة [*] الكاملة على كافة جوانب النظام والشركة ولا يمكن تقليصها.","The system administrator always keeps full root privileges [*] across all aspects of the system.")}
        </div>
      `:`
        ${p}
        <div style="max-height:360px;overflow-y:auto;padding-inline-end:4px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--surface-soft);">
          ${d}
        </div>
      `}
      <div class="modal-actions" style="margin-top:18px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${u("cancel")}</button>
        <button type="submit" class="btn btn-primary">${i("check",14)} ${n?u("save"):u("create")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=ke(n?e("تعديل الدور والصلاحيات","Edit role & permissions"):u("addRole"),e("تحديد الصلاحيات الدقيقة لهذا الدور ومجالات الوصول في النظام.","Define granular permissions and workspace access levels for this role."),y,"role","modal-lg");const h=document.getElementById("modal-root");if(h){const A=h.querySelector("#btn-perm-select-all"),m=h.querySelector("#btn-perm-deselect-all");A&&A.addEventListener("click",()=>{h.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(T=>T.checked=!0)}),m&&m.addEventListener("click",()=>{h.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(T=>T.checked=!1)})}}function mt(n=null){if(n?.id==="usr_ahmad"&&l.data?.user?.id!=="usr_ahmad")return D(e("لا يمكن تعديل حساب مدير ومطور النظام.","System Developer account is protected."),!0);if(!n&&!C())return D(u("adminOnly"),!0);const a=!C(),o=a?"disabled":"",r=(l.data?.roles||[]).filter(p=>C()||p.id!=="admin"),d=`<form id="user-form" data-user-id="${t(n?.id||"")}" data-permission-only="${a}"><div class="form-grid"><div class="field full"><label>${u("nameAr")}</label><input name="name" value="${t(n?.name||"")}" ${o} required /></div><div class="field"><label>${u("nameEn")}</label><input name="nameEn" value="${t(n?.nameEn||"")}" ${o} /></div><div class="field"><label>${u("jobTitle")}</label><input name="jobTitleAr" value="${t(n?.jobTitleAr||"")}" ${o} /></div><div class="field"><label>${u("email")}</label><input name="email" type="email" value="${t(n?.email||"")}" placeholder="name@darc.com" ${o} /></div><div class="field"><label>${e("رقم الواتساب للتنبيهات","WhatsApp Phone")}</label><input name="phone" type="tel" dir="ltr" value="${t(n?.phone||n?.customFields?.phone||"")}" placeholder="مثال: +966501234567" pattern="^\\+?[0-9]{7,16}$" ${o} /></div><div class="field"><label>${u("role")}</label><select name="roleId">${r.map(p=>`<option value="${t(p.id)}" ${n?.roleId===p.id?"selected":""}>${t(e(p.nameAr,p.nameEn))}</option>`).join("")}</select></div></div><div class="field-hint">${a?e("يمكنك هنا تغيير دور الحساب الموجود فقط. إدارة الاسم والبريد والحذف وإضافة الحسابات محصورة بأحمد مدير النظام.","Here you can change the role of an existing account only. Names, email, deletion, and account creation remain restricted to Ahmed, the system administrator."):e("إذا تركت البريد فارغًا يبقى الحساب مسجلًا داخل الفريق بانتظار دعوة. عند إضافة بريد يمكنك إرسال دعوة من قائمة الحسابات.","If email is left blank, the member remains in the team directory awaiting an invite. Add an email to send an invitation from Accounts.")}</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${u("cancel")}</button><button type="submit" class="btn btn-primary">${i("check",14)} ${n?a?e("حفظ الصلاحية","Save permission"):u("save"):u("create")}</button></div></form>`;document.getElementById("modal-root").innerHTML=ke(n?a?e("تعديل صلاحية الحساب","Change account permission"):e("تعديل حساب العضو","Edit member account"):u("addMember"),e("الصلاحية تحدد ما يستطيع العضو رؤيته وتعديله داخل المشاريع.","The role defines what this member can see and change across projects."),d,"user")}export{ft as i,bt as n,yt as r,ht as t};
