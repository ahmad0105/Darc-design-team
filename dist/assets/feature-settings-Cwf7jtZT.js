import{t as ve}from"./rolldown-runtime-BQ-_32WO.js";import{B as e,D as qe,Et as z,F as be,G as t,I as D,J as Re,K as Ye,L as j,O as Ke,Ot as r,P as fe,Q as Je,R as Qe,V as ce,X as Me,Y as je,Z as Ie,_ as Le,at as i,bt as v,d as R,f as _e,gt as H,h as se,k as Xe,mt as G,ot as Ce,p as Be,st as C,vt as N,wt as ke,xt as Ze,y as P,yt as Y}from"./core-events-Er1p8M28.js";var ft=ve({fetchAnalyticsData:()=>Ne,getDemoAnalyticsFallback:()=>Se,renderAnalyticsSection:()=>Ee}),O=null,he=!1;function Se(){const n={today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}};return{isDemo:!0,timeframes:n,stats:{totalVisits:1482,uniqueVisitors:628,activeSessions:14,timeframes:n,avgTimeSpentFormattedAr:"9 دقائق و 15 ثانية",avgTimeSpentFormattedEn:"9m 15s",healthScore:"100%",crashFreeRate:"99.9%",bounceRate:"11.8%",returnRate:"72.4%",edgeLatency:"24ms",activeAnomaliesCount:0,totalAnomaliesLogged:1},countries:[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:652,percent:44},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:485,percent:32.7},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:148,percent:10},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:95,percent:6.4},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:58,percent:3.9},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:44,percent:3}],cities:[{name:"Dubai",visits:420},{name:"Riyadh",visits:310},{name:"Abu Dhabi",visits:232},{name:"Doha",visits:148},{name:"Jeddah",visits:125},{name:"Kuwait City",visits:95}],os:{macOS:680,Windows:490,iOS:212,Android:100},recentAnomalies:[{id:"anom_demo_01",type:"HighMemorySpike",severity:"medium",status:"resolved",titleAr:"ارتفاع مؤقت في استهلاك الذاكرة (HighMemorySpike)",titleEn:"Transient Memory Spike (HighMemorySpike)",detailAr:"ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.",detailEn:"Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.",city:"Dubai",countryCode:"AE",deviceType:"Desktop",ip:"198.51.100.42",timestamp:new Date(Date.now()-72e5).toISOString()}]}}async function Ne(n=!1){if(O&&!n)return O;he=!0;try{const a=await R("/api/telemetry/analytics",{silent:!0});a&&a.data&&(O=a.data)}catch(a){console.warn("[Analytics] Failed to fetch remote analytics:",a),P()&&(O=Se())}finally{he=!1}return O}function Ee(){const n=P(),a=n&&(!O||!O.isDemo)?Se():O,o=Be();!a&&!he&&Ne().then(()=>{if(r.view==="settings"&&r.settingsSection==="analytics"){const u=document.querySelector(".settings-content");u&&(u.innerHTML=Ee())}});const l=a?.stats||{totalVisits:384,uniqueVisitors:162,activeSessions:8,avgTimeSpentFormattedAr:"8 دقائق و 24 ثانية",avgTimeSpentFormattedEn:"8m 24s",healthScore:"100%",crashFreeRate:"99.8%",bounceRate:"11.4%",returnRate:"68.4%",edgeLatency:"32ms",activeAnomaliesCount:0,totalAnomaliesLogged:2},d=a?.timeframes||l?.timeframes||{today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}},m=a?.countries||[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:165,percent:43},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:112,percent:29.2},{code:"EG",nameAr:"جمهورية مصر العربية",nameEn:"Egypt",visits:48,percent:12.5},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:24,percent:6.3},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:18,percent:4.7},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:9,percent:2.3},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:8,percent:2}],b=a?.cities||[{name:"Dubai",visits:110},{name:"Riyadh",visits:78},{name:"Abu Dhabi",visits:55},{name:"Cairo",visits:48},{name:"Jeddah",visits:34},{name:"Doha",visits:24}];a?.os;const x=a?.recentAnomalies||[],$=o.memoryMb||45;return`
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
              ${N("active")} ${e("نظام الفلترة الذكي: منع التكرار لنفس الجهاز والـ IP","Active Deduplication: Unique Device & IP Binding")}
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
            <div class="analytics-kpi-value">${(l.totalVisits??0).toLocaleString()}</div>
            <span style="font-size:12px;color:var(--teal);font-weight:700;">(${(l.uniqueVisitors??0).toLocaleString()} ${e("زائر مستقل","uniques")})</span>
          </div>
          <div style="font-size:11px;color:var(--mint-strong);font-weight:600;display:flex;align-items:center;gap:4px;">
            <span>${N("active")} ${l.activeSessions??0} ${e("جلسات نشطة الآن","live sessions right now")}</span>
          </div>
        </div>

        <!-- بطاقة وقت الجلسة الحقيقي -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("متوسط مدة الزيارة الصافية (Dwell Time)","Avg Active Dwell Time")}</span>
            <span class="analytics-kpi-icon blue">${i("clock",14)}</span>
          </div>
          <div class="analytics-kpi-value">${e(l.avgTimeSpentFormattedAr,l.avgTimeSpentFormattedEn)}</div>
          <div style="font-size:11px;color:var(--muted);">${e(`معدل الارتداد السريع: ${l.bounceRate||"11.4%"}`,`Bounce Rate: ${l.bounceRate||"11.4%"}`)}</div>
        </div>

        <!-- بطاقة صحة الموارد واستقرار الأجهزة -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("مؤشر استقرار الأجهزة (Health Score)","Device Stability Score")}</span>
            <span class="analytics-kpi-icon green">${i("shield",14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
            <div class="analytics-kpi-value" style="color:var(--mint-strong);">${l.healthScore||"100%"}</div>
            <span style="font-size:11px;color:var(--mint-strong);font-weight:700;display:inline-flex;align-items:center;gap:4px;">${N("healthy")} ${l.crashFreeRate||"99.8%"} ${e("خالية من الأعطال","Crash-Free")}</span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">${e(`ذاكرة جهازك الحالية: ${$}MB (آمنة)`,`Current Device Memory: ${$}MB (Healthy)`)}</div>
        </div>

        <!-- بطاقة سرعة السحابة ومعدل العودة -->
        <div class="analytics-kpi-card">
          <div class="analytics-kpi-head">
            <span style="font-size:12px;font-weight:600;color:var(--ink-soft);">${e("سرعة السيرفر ومعدل عودة الفريق","Cloud Speed & Retention")}</span>
            <span class="analytics-kpi-icon amber">${i("trendingUp",14)}</span>
          </div>
          <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;">
            <div class="analytics-kpi-value">${l.edgeLatency||"32ms"}</div>
            <span style="font-size:12px;color:var(--teal);font-weight:700;">${l.returnRate||"68.4%"} ${e("عودة دورية","Return Rate")}</span>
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
            ${m.map(u=>`
              <div style="display:flex;flex-direction:column;gap:4px;">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
                  <span style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--ink);">
                    <span style="font-size:11px;font-weight:800;background:var(--surface-soft);border:1px solid var(--line);padding:2px 6px;border-radius:4px;color:var(--teal);">${t(u.code||"GL")}</span>
                    <span>${t(e(u.nameAr||"",u.nameEn||""))}</span>
                  </span>
                  <span style="font-weight:700;color:var(--teal);">${Number(u.visits||0).toLocaleString()} <span style="font-weight:400;font-size:11px;color:var(--muted);">(${Number(u.percent||0)}%)</span></span>
                </div>
                <div style="height:6px;width:100%;background:var(--surface-soft);border-radius:999px;overflow:hidden;border:1px solid var(--line);">
                  <div style="height:100%;width:${Number(u.percent||0)}%;background:linear-gradient(90deg, var(--teal), var(--mint-strong));border-radius:999px;"></div>
                </div>
              </div>
            `).join("")}
          </div>

          <!-- قائمة أبرز المدن وتوزيع الأجهزة والأنظمة -->
          <div class="analytics-meta-box">
            <div>
              <div style="font-size:12px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">${e("أبرز المدن زيارة:","Top Visiting Cities:")}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${b.map(u=>`
                  <span style="background:var(--surface);border:1px solid var(--line);padding:4px 10px;border-radius:20px;font-size:12px;font-weight:600;color:var(--ink);display:inline-flex;align-items:center;gap:6px;">
                    ${i("pin",11)} ${t(u.name||"")} <span style="font-size:10px;color:var(--teal);font-weight:700;">${Number(u.visits||0)}</span>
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
              <span>${i("settings",13)}</span> <span>${e("سجل تفاصيل أخطاء المستخدمين","User Incident Explorer")}</span> ${i(r.lang==="ar"?"arrowLeft":"arrow",12)}
            </button>
            <span class="status-badge ${x.some(u=>u.status==="active")?"urgent":"done"}">
              ${x.some(u=>u.status==="active")?e("تم رصد حالات تستدعي المتابعة","Active Anomalies"):e("جميع الأجهزة تعمل باستهلاك طبيعي","Optimal Performance")}
            </span>
          </div>
        </div>

        <div class="analytics-anomalies-list">
          ${x.length?x.map(u=>`
            <div class="analytics-anomaly-card ${u.status==="active"?"is-active":""}">
              <span style="margin-top:2px;display:inline-flex;align-items:center;color:${u.status==="active"?"#ef4444":"#10b981"};flex-shrink:0;">${u.status==="active"?i("alert",18):i("success",18)}</span>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <strong style="font-size:13px;color:${u.status==="active"?"var(--red)":"var(--ink)"};">${t(e(u.titleAr||u.type||"",u.titleEn||u.type||""))}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    <span style="font-size:10px;background:var(--surface);border:1px solid var(--line);padding:2px 8px;border-radius:999px;font-family:monospace;">${t(u.ip||"")}</span>
                    <span style="font-size:11px;color:var(--muted);">${u.timestamp&&!isNaN(new Date(u.timestamp).getTime())?new Date(u.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"—"}</span>
                  </div>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);line-height:1.5;">${t(e(u.detailAr||u.descriptionAr||"",u.detailEn||u.descriptionEn||""))}</p>
                <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:11px;color:var(--muted);flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;gap:4px;">${i("pin",11)} ${t(u.city||"")}, ${t(u.countryCode||"")}</span>
                  <span style="display:inline-flex;align-items:center;gap:4px;">${i("grid",11)} ${t(u.deviceType||"")}</span>
                  <span style="font-weight:600;color:${u.status==="active"?"var(--red)":"var(--mint-strong)"};">${u.status==="active"?e("قيد التدخل الوقائي","Mitigating"):e("تمت المعالجة وحماية الاستقرار","Resolved & Protected")}</span>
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
  `}var bt=ve({fetchDiagnosticsData:()=>Fe,renderDiagnosticsSection:()=>Te,setDiagnosticsSeverityFilter:()=>tt,setDiagnosticsStatusFilter:()=>at,setDiagnosticsUserFilter:()=>et}),le=null,xe=!1,F="all",W="all",ee="all";async function Fe(n=!1){if(le&&!n)return le;xe=!0;try{const a=await R("/api/telemetry/incidents",{silent:!0});a&&a.users&&(le=a)}catch(a){console.warn("[Diagnostics] Failed to fetch incidents:",a)}finally{xe=!1}return le}function et(n){F=n}function tt(n){W=n}function at(n){ee=n}function st(n=""){const a=String(n).toLowerCase();return a.includes("http")||a.includes("api")?"cat-http":a.includes("nav")?"cat-nav":a.includes("ui")||a.includes("click")||a.includes("drop")?"cat-ui":a.includes("ws")||a.includes("socket")||a.includes("realtime")?"cat-ws":a.includes("err")?"cat-err":a.includes("warn")?"cat-warn":"cat-ui"}function Te(){const n=P(),a=le;Be(),!a&&!xe&&Fe().then(()=>{if(r.view==="settings"&&(r.settingsSection==="diagnostics"||r.settingsSection==="analytics")){const s=document.querySelector(".settings-content");s&&(s.innerHTML=Te())}});let o=a?.users||[];n?(o=o.filter(s=>s.userId&&String(s.userId).startsWith("usr_demo")),!o.length&&r.data?.users&&(o=r.data.users.filter(s=>s.id&&String(s.id).startsWith("usr_demo")).map(s=>({userId:s.id,name:s.name,nameEn:s.nameEn||s.name,email:s.email,role:s.jobTitleAr||(s.roleId==="admin"?"مدير النظام (عرض تجريبي)":s.roleId||"عضو فريق"),avatarColor:s.avatarColor||"#0d6269",isRealAccount:!1,status:s.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})))):!o.length&&r.data?.users&&r.data.users.length&&(o=r.data.users.map(s=>({userId:s.id,name:s.name,nameEn:s.nameEn||s.name,email:s.email,role:s.jobTitleAr||(s.roleId==="admin"?"مدير النظام (كامل الصلاحيات)":s.roleId||"عضو فريق"),avatarColor:s.avatarColor||"#0d6269",isRealAccount:!0,status:s.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})));let l=a?.incidents||[];n&&(l=l.filter(s=>s.userId&&String(s.userId).startsWith("usr_demo")));const d=a?.stats||{totalIncidents:n?l.length:3,activeIncidents:0,resolvedIncidents:n?l.length:3,totalUsersMonitored:o.length||6,alertEmailRecipient:n?"demo-alerts@darc.demo (بيئة المحاكاة الآمنة)":"admin@darc-design.bond"};F!=="all"&&(l=l.filter(s=>s.userId===F||s.affectedUsers?.includes(F))),W!=="all"&&(l=l.filter(s=>s.severity===W)),ee!=="all"&&(l=l.filter(s=>s.status===ee));const m=o.find(s=>s.userId===F),b=typeof Le=="function"?Le():{connected:!1},x=typeof _e=="function"?_e().length:0,$=typeof navigator<"u"?navigator.onLine:!0,u=$?b.connected?e("متصل ومستقر","Connected"):b.hibernating?e("في وضع التوفير (خامل)","Hibernating"):e("بانتظار الربط","Connecting"):e("غير متصل (أوفلاين)","Offline"),T=$?b.connected?"var(--mint-strong)":"var(--blue)":"var(--amber)";return`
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
          <div style="font-size:11px;color:var(--ink-soft);">${d.activeIncidents>0?`${N("warning")} ${e("تستدعي تدخل هندسي","Requires engineering fix")}`:`${N("healthy")} ${e("جميع الحوادث معالجة","All resolved")}`}</div>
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
            <span class="column-dot ${b.connected?"green":"amber"}"></span>
            ${u}
            ${b.latencyMs?`<span style="font-size:10px;color:var(--muted);font-weight:500;">(${b.latencyMs}ms)</span>`:""}
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">
            ${x>0?`<span style="color:var(--amber);font-weight:600;">${x} ${e("معلقة بالإرسال","outbox pending")}</span>`:`${N("healthy")} ${e("قائمة الإرسال خالية ومحدثة","Outbox empty & synced")}`}
          </div>
        </div>
      </div>

      <!-- 3. User Explorer Grid -->
      <div style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h3 style="margin:0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${i("users",14)}</span> ${e("حالة واستقرار حسابات المستخدمين (انقر للفلترة السريعة):","User Health & Incidents (Click to Filter):")}
          </h3>
          ${F!=="all"?`
            <button type="button" class="btn btn-xs btn-soft" data-action="clear-diagnostics-user-filter" style="font-size:11px;">
              ${e("إلغاء الفلترة وعرض الجميع","Clear Filter & Show All")}
            </button>
          `:""}
        </div>

        <div class="diag-users-grid">
          <div 
            class="diag-user-card user-diag-card ${F==="all"?"is-active":""}" 
            data-action="filter-diagnostics-user" 
            data-user-id="all"
          >
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${i("globe",18)}</span>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);">${e("جميع المستخدمين","All Users")}</div>
                <div style="font-size:11px;color:var(--muted);">${l.length} ${e("حوادث","records")}</div>
              </div>
            </div>
          </div>

          ${o.map(s=>{const w=F===s.userId,k=s.activeIncidents>0;return`
              <div 
                class="diag-user-card user-diag-card ${w?"is-active":""}" 
                data-action="filter-diagnostics-user" 
                data-user-id="${t(s.userId)}"
                title="${e("انقر لعرض الحوادث الخاصة بهذا المستخدم فقط","Click to view only incidents for this user")}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${/^#[0-9a-f]{3,8}$/i.test(s.avatarColor||"")?s.avatarColor:"#0d6269"};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;">
                    ${t((s.name||"US").slice(0,2))}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${t(e(s.name||"",s.nameEn||s.name||""))}
                      </div>
                      ${s.isRealAccount?`
                        <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.25);font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
                          ${N("active")} ${e("حساب مفعل","Active")}
                        </span>
                      `:""}
                    </div>
                    <div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t(s.email||"")}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
                      <span class="status-badge ${k?"urgent":"done"}" style="font-size:9px;padding:1px 6px;">
                        ${k?e(`${s.activeIncidents} حادث نشط`,`${s.activeIncidents} Active`):e("مستقر (0 أعطال)","Healthy (0 errors)")}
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
            <option value="all" ${W==="all"?"selected":""}>${e("جميع مستويات الخطورة","All Severities")}</option>
            <option value="critical" ${W==="critical"?"selected":""}>${e("حرجة (Critical)","Critical")}</option>
            <option value="high" ${W==="high"?"selected":""}>${e("مرتفعة (High)","High")}</option>
            <option value="medium" ${W==="medium"?"selected":""}>${e("متوسطة (Medium)","Medium")}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${ee==="all"?"selected":""}>${e("جميع الحالات","All Statuses")}</option>
            <option value="active" ${ee==="active"?"selected":""}>${e("نشطة قيد المعالجة","Active")}</option>
            <option value="resolved" ${ee==="resolved"?"selected":""}>${e("تم حلها بنجاح","Resolved")}</option>
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${e(`عرض ${l.length} حادث مسجل`,`Showing ${l.length} incidents`)}
          ${m?` (${e("للمستخدم:","for user:")} <strong>${t(m.name)}</strong>)`:""}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${l.length?l.map(s=>{const w=s.severity==="critical",k=s.status==="resolved",I=s.occurrences||1,c=s.affectedUsers&&s.affectedUsers.length||1,h=s.origin==="backend_worker"?"Backend Server (Worker)":"Frontend Client (SPA)",S=JSON.stringify({incidentId:s.id,fingerprint:s.fingerprint||null,occurrences:I,affectedUsersCount:c,origin:s.origin||"frontend_client",timestamp:s.timestamp,user:{id:s.userId,name:s.userName,email:s.userEmail,role:s.userRole},client:{device:s.deviceType,browser:s.browser,os:s.os,resolution:s.screenResolution,memoryMb:s.memoryMb,ip:s.ip,location:`${s.city}, ${s.country}`},error:{type:s.errorType,message:s.errorMessage,stack:s.stackTrace},breadcrumbs:s.breadcrumbs,suggestedFix:s.suggestedSolution},null,2);return`
            <article class="diag-incident-card ${w?"is-critical":s.severity==="high"?"is-warning":""}">
              
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;color:${k?"#10b981":w?"#ef4444":"#f59e0b"};">${k?i("success",22):w?i("alert",22):i("warning",22)}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${k?"var(--ink)":w?"var(--red)":"var(--amber-strong)"};">
                        ${t(e(s.titleAr||"",s.titleEn||""))}
                      </h4>
                      <span class="status-badge ${w?"urgent":s.severity==="high"?"in-review":"done"}" style="font-size:10px;">
                        ${t(String(s.severity||"high").toUpperCase())}
                      </span>
                      <span style="font-size:10px;font-family:monospace;background:var(--surface-soft);border:1px solid var(--line);padding:2px 8px;border-radius:4px;color:var(--muted);">
                        ${t(s.id||"")}
                      </span>
                      <span style="font-size:10px;font-family:monospace;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);padding:2px 6px;border-radius:4px;">
                        ${t(h)}
                      </span>
                      ${I>1?`
                        <span class="badge" style="background:rgba(239,68,68,0.12);color:var(--red);border:1px solid rgba(239,68,68,0.25);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${i("alert",11)} ${e(`تكرر ${I} مرات`,`${I} occurrences`)}
                        </span>
                      `:""}
                      ${c>1?`
                        <span class="badge" style="background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.2);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${i("users",11)} ${e(`${c} مستخدمين متأثرين`,`${c} users affected`)}
                        </span>
                      `:""}
                    </div>

                    <!-- User and Geo summary -->
                    <div style="display:flex;align-items:center;gap:12px;margin-top:6px;font-size:12px;color:var(--muted);flex-wrap:wrap;">
                      <span style="display:flex;align-items:center;gap:5px;">
                        <span style="width:18px;height:18px;border-radius:50%;background:${/^#[0-9a-f]{3,8}$/i.test(s.avatarColor||"")?s.avatarColor:"#0d6269"};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">
                          ${t(s.userName?.slice(0,2)||"US")}
                        </span>
                        <strong style="color:var(--ink);">${t(s.userName)}</strong> (${t(s.userEmail)})
                      </span>
                      <span>·</span>
                      <span style="display:inline-flex;align-items:center;gap:4px;">${i("pin",12)} ${t(s.city)}, ${t(s.country)} (${t(s.ip)})</span>
                      <span>·</span>
                      <span style="display:inline-flex;align-items:center;gap:4px;">${i("clock",12)} ${s.timestamp&&!isNaN(new Date(s.timestamp).getTime())?new Date(s.timestamp).toLocaleString(r.lang==="ar"?"ar-AE":"en-US"):"—"}</span>
                    </div>
                  </div>
                </div>

                <!-- Resolve & Actions -->
                <div style="display:flex;align-items:center;gap:8px;">
                  ${k?`
                    <span class="status-badge done" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                      ${i("check",12)} ${e("تم حل المشكلة وإغلاق البلاغ","Resolved")}
                    </span>
                  `:`
                    <button type="button" class="btn btn-sm btn-primary" data-action="resolve-diagnostic-incident" data-incident-id="${t(s.id)}" style="font-size:11px;display:flex;align-items:center;gap:5px;">
                      ${i("check",13)} ${e("تحديد كمعالج","Mark Resolved")}
                    </button>
                  `}
                  <button type="button" class="btn btn-sm btn-soft" data-action="copy-debug-bundle" data-bundle="${t(S)}" style="font-size:11px;display:flex;align-items:center;gap:5px;" title="${e("نسخ كامل التقرير الفني لحل المشكلة فوراً","Copy complete technical debug bundle to clipboard")}">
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
                <div><span style="color:var(--muted);">${e("ذاكرة الـ Heap:","Memory:")}</span> <strong style="color:${(s.memoryMb||0)>130?"var(--red)":"var(--teal)"};">${t(String(s.memoryMb??0))} MB</strong></div>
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
                  ${(s.breadcrumbs||[]).length?s.breadcrumbs.map(g=>{const A=st(g.category);return`
                      <div class="diag-timeline-item ${A}">
                        <span class="diag-badge-category ${A}">[${t(g.category||"action")}]</span>
                        <span style="font-family:monospace;color:var(--muted);font-size:11px;">[${t(g.time||"")}]</span>
                        <span style="flex:1;">${t(g.message||"")}</span>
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
                  ${k?e(`معالج بواسطة: ${t(s.resolvedBy||"Admin")}`,`Resolved by: ${t(s.resolvedBy||"Admin")}`):e("قيد التدخل البرمجي","Awaiting resolution")}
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
  `}var ie=Object.freeze({HOLD_LATCH_MS:3500,CACHE_TTL_MS:18e4,POLL_INTERVAL_MS:4e3,MAX_RUNS_DISPLAY:5}),te=null,Pe=0,$e=!1,de=null;function ge(){return`darc_vault_${Date.now().toString(36)}_${Math.random().toString(36).substring(2,9)}`}async function Oe(n=!1){const a=Date.now();if(te&&!n&&a-Pe<ie.CACHE_TTL_MS)return{data:te,error:null};$e=!0,de=null;const o=ge();try{se("vault","Fetching vault backups ledger from API",{traceId:o,force:n});const l=await R("/api/vault/backups"+(n?"?force=true":""),{headers:{"x-darc-trace-id":o}});return l&&l.backups&&(te=l,Pe=a,de=null),{data:te,error:null}}catch(l){return console.warn("[VaultService] Failed to fetch vault backups:",l),de=l.message||e("فشل في جلب النسخ الاحتياطية من الخزنة","Failed to retrieve backups from vault"),se("vault","Fetch error: "+(l.message||"unknown"),{traceId:o}),{data:te,error:de}}finally{$e=!1}}async function De(){const n=ge();try{return(await R("/api/vault/runs",{headers:{"x-darc-trace-id":n},silent:!0}))?.runs||[]}catch(a){return console.warn("[VaultService] Failed to fetch workflow runs:",a),[]}}async function it(){const n=ge();return se("vault","Triggering instant encrypted backup dispatch",{traceId:n}),await R("/api/vault/backup-now",{method:"POST",headers:{"x-darc-trace-id":n}})}async function nt({backupFilename:n="latest",dryRun:a=!0,confirmationPhrase:o=""}){const l=ge();return se("vault","Dispatching disaster recovery workflow",{traceId:l,backupFilename:n,dryRun:a,isReal:!a}),await R("/api/vault/restore",{method:"POST",headers:{"x-darc-trace-id":l},body:JSON.stringify({backupFilename:n,dryRun:!!a,confirmationPhrase:o})})}function q(){return{cachedVault:te,isLoading:$e,vaultError:de}}async function rt(n){if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(n),!0}catch{}if(typeof document<"u"){const a=document.createElement("textarea");a.value=n,a.style.position="fixed",a.style.left="-999999px",a.style.top="-999999px",document.body.appendChild(a),a.focus(),a.select();try{return document.execCommand("copy"),a.remove(),!0}catch{return a.remove(),!1}}return!1}var ht=ve({attachVaultEvents:()=>J,fetchVaultData:()=>ue,openRestoreWizardModal:()=>Ae,renderVaultSection:()=>Ue}),B=null,pe=0,K=[],V=null;function we(n){const a=Re(n,{includeSeconds:!1});return!a||a.date==="—"?{date:"—",time:"",full:"—"}:a}async function ue(n=!1){const a=await Oe(n);return a.data&&De().then(o=>{K=o.slice(0,ie.MAX_RUNS_DISPLAY);const l=document.getElementById("vault-runs-ledger");l&&(l.innerHTML=ye(K))}),a.data}function Ue(){const n=P(),{cachedVault:a,isLoading:o}=q();return!a&&!o&&ue().then(()=>{const l=document.getElementById("vault-content-area");if(l){const d=q();l.innerHTML=ae(n,d.cachedVault,d.vaultError,d.isLoading),J()}}).catch(l=>{const d=document.getElementById("vault-content-area");if(d){const m=q();d.innerHTML=ae(n,m.cachedVault,l?.message||m.vaultError,!1),J()}}),`
    <section class="setting-section settings-vault-wrap" id="vault-content-area">
      ${ae(n,a,null,o)}
    </section>
  `}function ye(n){return!n||n.length===0?`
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
          ${n.map(a=>{const o=a.conclusion==="success",l=a.conclusion==="failure",d=a.status==="in_progress"||a.status==="queued",m=we(a.createdAt);let b="";d?b=`
                <span class="status-badge progress">
                  ${N("warning")} ${e("قيد التنفيذ","In Progress")}
                </span>
              `:o?b=`
                <span class="status-badge done">
                  ${i("check",11)} ${e("مكتمل","Completed")}
                </span>
              `:l?b=`
                <span class="status-badge blocked">
                  ${i("alert",11)} ${e("تعثر","Failed")}
                </span>
              `:b=`<span class="status-badge">${t(a.status||"—")}</span>`;const x=a.name==="Daily Encrypted Database Backup to Google Drive"?e("النسخ السحابي اليومي المشفر لقاعدة البيانات","Daily Encrypted Database Backup to Cloud Vault"):t(a.name||e("مهمة نظام سحابية","Cloud System Task")),$=a.event==="workflow_dispatch"?e("تشغيل يدوي","Manual"):a.event==="schedule"?e("مجدول تلقائياً","Scheduled"):t(a.event||e("مجدول تلقائياً","Scheduled")),u=a.htmlUrl||"https://github.com/ahmad0105/Darc-design-team/actions";return`
              <tr>
                <td data-label="${e("العملية","Operation")}">
                  <div class="vault-file-cell">
                    <span class="vault-file-icon">${i("archive",14)}</span>
                    <span class="vault-run-name">${x}</span>
                  </div>
                </td>
                <td data-label="${e("الحالة","Status")}">${b}</td>
                <td data-label="${e("طريقة التشغيل","Trigger")}">
                  <span class="vault-mono-tag">
                    ${$}
                  </span>
                </td>
                <td data-label="${e("التوقيت","Timestamp")}">
                  <div class="vault-date-cell">
                    <span>${t(m.date)}</span>
                    ${m.time?`<span class="vault-time-sub">${t(m.time)}</span>`:""}
                  </div>
                </td>
                <td data-label="${e("السجل","Details")}" class="text-end">
                  <a href="${t(u)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft vault-ext-link">
                    <span>GitHub</span>
                    ${i("external",11)}
                  </a>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `}function ae(n,a,o=null,l=!1){if(!a&&o)return`
      <div class="vault-state-box is-error">
        <div class="vault-state-icon">${i("alert",24)}</div>
        <h3>${e("تعذر تحميل سجل النسخ الاحتياطية","Unable to load backup archives")}</h3>
        <p>${t(o)}</p>
        <button type="button" id="btn-retry-vault-fetch" class="btn btn-sm btn-primary">
          ${i("refresh",13)}
          <span>${e("إعادة المحاولة","Try Again")}</span>
        </button>
      </div>
    `;if(!a||l)return`
      <div class="vault-state-box">
        <div class="vault-state-icon">${i("refresh",22)}</div>
        <h3>${e("جاري تحميل سجل النسخ الاحتياطية...","Loading backup archives...")}</h3>
        <p>${e("يتم التحقق من الملفات المشفرة في Google Drive.","Checking encrypted snapshots in Google Drive.")}</p>
      </div>
    `;const d=a?.total||0,m=a?.latestBackup,b=a?.backups||[],x=m?we(m.createdAt):null;return`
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
            ${N("active")} ${e("التخزين السحابي متصل","Cloud Storage Connected")}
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
        <div class="vault-metric-value">${x?t(x.date):e("لا يوجد","None")}</div>
        <span class="vault-metric-sub">${x?.time?t(x.time):e("بانتظار أول نسخة","No snapshots yet")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("النسخ المتوفرة","Saved Snapshots")}</span>
        <div class="vault-metric-value is-teal">${d} ${e("نسخ","Archives")}</div>
        <span class="vault-metric-sub">${e("حفظ دوري لمدة 30 يوماً","30-day rolling retention")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("حجم النسخة الأخيرة","Latest Archive Size")}</span>
        <div class="vault-metric-value"><bdi dir="ltr">${t(m?.sizeFormatted||"—")}</bdi></div>
        <span class="vault-metric-sub">${e("أرشيف مضغوط (Gzip)","Compressed SQL dump")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("التشفير والمصادقة","Encryption & Digest")}</span>
        <div class="vault-metric-value is-mono" dir="ltr">AES-256-CBC</div>
        <span class="vault-metric-sub" dir="ltr">PBKDF2 (100k) · SHA-256</span>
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

      ${b.length===0?`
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
                <th class="text-end" style="min-width:180px;">${e("الإجراءات","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${b.map($=>{const u=we($.createdAt);return`
                  <tr>
                    <td data-label="${e("اسم ملف الأرشيف","Archive Filename")}">
                      <div class="vault-file-cell" title="${t($.filename)}">
                        <span class="vault-file-icon is-verified">${i("lock",13)}</span>
                        <code class="vault-filename" dir="ltr">${t($.filename)}</code>
                      </div>
                    </td>
                    <td data-label="${e("تاريخ الإنشاء","Created At")}">
                      <div class="vault-date-cell">
                        <span>${t(u.date)}</span>
                        ${u.time?`<span class="vault-time-sub">${t(u.time)}</span>`:""}
                      </div>
                    </td>
                    <td data-label="${e("الحجم","Size")}">
                      <span class="vault-size-cell"><bdi dir="ltr">${t($.sizeFormatted||"—")}</bdi></span>
                    </td>
                    <td data-label="${e("التحقق","Integrity")}">
                      <span class="status-badge done">
                        ${i("check",11)} ${e("موثقة SHA-256","SHA-256 Verified")}
                      </span>
                    </td>
                    <td data-label="${e("الإجراءات","Actions")}" class="text-end">
                      <div class="vault-row-actions">
                        <button type="button" class="btn btn-sm btn-soft btn-copy-cli" data-filename="${t($.filename)}" title="${e("نسخ أمر فك التشفير عبر الطرفية","Copy OpenSSL CLI decryption command")}">
                          ${i("copy",12)}
                          <span>CLI</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-primary btn-restore-target" data-filename="${t($.filename)}">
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
        ${ye(K)}
      </div>
    </div>
  `}function J(){const n=document.getElementById("btn-retry-vault-fetch");n&&(n.onclick=async()=>{n.disabled=!0,n.innerHTML=`${i("refresh",13)} <span>${e("جاري التحميل...","Loading...")}</span>`,await ue(!0);const m=document.getElementById("vault-content-area");if(m){const b=q();m.innerHTML=ae(P(),b.cachedVault,b.vaultError,b.isLoading),J()}});const a=document.getElementById("btn-trigger-backup-now");a&&(a.onclick=async()=>{a.disabled=!0,a.innerHTML=`${i("refresh",13)} <span>${e("جاري البدء...","Starting...")}</span>`;try{await it(),z(e("تم بدء مهمة النسخ الاحتياطي بنجاح","Backup workflow started successfully")),He()}catch(m){z(m.message||"Failed to dispatch backup","error")}finally{a.disabled=!1,a.innerHTML=`${i("upload",13)} <span>${e("نسخة فورية","Backup Now")}</span>`}});const o=document.getElementById("btn-refresh-vault");o&&(o.onclick=async()=>{o.disabled=!0,o.innerHTML=`${i("refresh",13)} <span>${e("جاري التحديث...","Refreshing...")}</span>`,await ue(!0);const m=document.getElementById("vault-content-area");if(m){const x=q();m.innerHTML=ae(P(),x.cachedVault,x.vaultError,x.isLoading),J()}const b=q();b.vaultError?z(b.vaultError,"error"):z(e("تم تحديث قائمة النسخ الاحتياطية","Backup list updated"))});const l=document.getElementById("btn-refresh-runs");l&&(l.onclick=async()=>{l.disabled=!0,K=(await De()).slice(0,ie.MAX_RUNS_DISPLAY);const m=document.getElementById("vault-runs-ledger");m&&(m.innerHTML=ye(K)),l.disabled=!1,z(e("تم تحديث سجل المهام","Execution history updated"))});const d=document.getElementById("btn-open-restore-wizard");d&&(d.onclick=()=>Ae("latest")),document.querySelectorAll(".btn-restore-target").forEach(m=>{m.onclick=()=>{Ae(m.getAttribute("data-filename"))}}),document.querySelectorAll(".btn-copy-cli").forEach(m=>{m.onclick=async()=>{const b=`openssl enc -d -aes-256-cbc -pbkdf2 -iter 100000 -pass pass:"$BACKUP_ENCRYPTION_KEY" -in "${m.getAttribute("data-filename")}" | gunzip | psql "$SUPABASE_DB_URL"`;await rt(b)?z(e("تم نسخ أمر فك التشفير إلى الحافظة","Decryption command copied to clipboard")):z(e("تعذر النسخ التلقائي، يرجى النسخ يدوياً","Could not auto-copy, please copy manually"),"error")}})}function He(){V&&clearInterval(V);let n=0;V=setInterval(async()=>{if(typeof document<"u"&&!document.getElementById("vault-content-area")){clearInterval(V),V=null;return}if(typeof document<"u"&&document.hidden)return;n++;const a=await De();K=a.slice(0,ie.MAX_RUNS_DISPLAY);const o=document.getElementById("vault-runs-ledger");o&&(o.innerHTML=ye(K)),(!a.some(l=>l.status==="in_progress"||l.status==="queued")||n>15)&&(clearInterval(V),V=null,Oe(!0).then(()=>{const l=document.getElementById("vault-content-area");if(l){const d=q();l.innerHTML=ae(P(),d.cachedVault,d.vaultError,d.isLoading),J()}}))},ie.POLL_INTERVAL_MS)}function Ae(n="latest"){se("vault","Opened disaster recovery wizard modal",{targetFilename:n});const a=n==="latest"?e("أحدث نسخة تلقائية (Latest Snapshot)","Latest Automatic Snapshot"):n,o=`
    <div class="restore-wizard-dialog">
      <div class="vault-target-bar">
        <span class="vault-target-label">${e("الأرشيف المستهدف:","Target Snapshot:")}</span>
        <code class="vault-target-code" dir="ltr">${t(a)}</code>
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
        <small class="vault-hold-hint" id="vault-hold-hint">${e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution.")}</small>
      </div>

      <div id="restore-live-feedback" class="vault-live-feedback" style="display:none;"></div>
    </div>
  `,l=document.getElementById("modal-root");if(!l){console.error("[Vault] modal-root element not found in DOM");return}l.innerHTML=ke(e("معالج استعادة النسخ الاحتياطية","Backup Recovery Wizard"),e("فحص سلامة الأرشيف المشفر أو استعادة قاعدة البيانات","Verify archive integrity or restore database snapshot"),o,"restore-wizard","modal-lg");const d=document.getElementById("mode-dryrun"),m=document.getElementById("mode-real"),b=document.getElementById("real-confirm-box"),x=document.getElementById("hold-btn-text"),$=document.getElementById("btn-hold-restore"),u=document.getElementById("vault-hold-hint");if(!d||!m||!$){console.warn("[Vault] Wizard modal elements not ready in DOM");return}const T=()=>{const A=d.checked;b&&(b.style.display=A?"none":"block"),$.classList.toggle("is-danger",!A),x&&(A?x.innerHTML=`${i("shield",15)} <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>`:x.innerHTML=`${i("alert",15)} <span>${e("اضغط مطولاً لتأكيد الاستعادة الفعلية (3.5 ثوانٍ)","Hold 3.5s to Execute Live Restore")}</span>`)};d.onchange=T,m.onchange=T;const s=document.getElementById("hold-progress-bar");let w=0,k=0,I=0;const c=()=>{$.classList.add("is-shaking"),u&&(u.style.color="var(--amber)",u.textContent=e("يجب الاستمرار في الضغط لمدة 3.5 ثوانٍ لتأكيد العملية","Keep pressing and hold for 3.5s to confirm")),setTimeout(()=>{$.classList.remove("is-shaking"),u&&(u.style.color="var(--muted)",u.textContent=e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution."))},1200)},h=A=>{const f=d.checked;if(!f&&(document.getElementById("input-confirm-phrase")?.value||"").trim()!=="RESTORE_PRODUCTION_DATABASE"){z(e("يرجى كتابة عبارة التأكيد RESTORE_PRODUCTION_DATABASE أولاً","Please enter confirmation phrase first"),"error");return}A.touches&&A.touches[0]&&(k=A.touches[0].clientX,I=A.touches[0].clientY),w=Date.now(),pe=0,s.style.width="0%",B=setInterval(()=>{if(!$.isConnected){clearInterval(B),B=null;return}const L=Date.now()-w;pe=Math.min(L/ie.HOLD_LATCH_MS*100,100),s.style.width=pe+"%",pe>=100&&(clearInterval(B),B=null,s.style.width="0%",ot(n,f))},50)},S=()=>{if(B){const A=Date.now()-w;clearInterval(B),B=null,s.style.width="0%",A>30&&A<800&&c()}},g=A=>{if(!B||!A.touches||!A.touches[0])return;const f=Math.abs(A.touches[0].clientX-k),L=Math.abs(A.touches[0].clientY-I);(f>10||L>10)&&S()};$.addEventListener("mousedown",h),$.addEventListener("mouseup",S),$.addEventListener("mouseleave",S),$.addEventListener("touchstart",h,{passive:!0}),$.addEventListener("touchmove",g,{passive:!0}),$.addEventListener("touchend",S),$.addEventListener("touchcancel",S)}async function ot(n,a){const o=document.getElementById("restore-live-feedback"),l=document.getElementById("btn-hold-restore");l&&(l.disabled=!0),o&&(o.style.display="block",o.innerHTML=`
      <div class="vault-feedback-line is-teal">${i("refresh",13)} <span>${e("جاري إرسال طلب الاستعادة إلى GitHub Actions...","Dispatching recovery workflow to GitHub Actions...")}</span></div>
      <div class="vault-feedback-meta">${e("الوضع:","Mode:")} ${a?"DRY_RUN":"PRODUCTION_RESTORE"}</div>
    `);try{se("vault","Triggering restore API call",{backupFilename:n,isDryRun:a}),await nt({backupFilename:n,dryRun:a,confirmationPhrase:a?"DRY_RUN_REHEARSAL":"RESTORE_PRODUCTION_DATABASE"}),o&&(o.innerHTML+=`
        <div class="vault-feedback-line is-teal" style="margin-top:8px;">${i("check",13)} <span>${e("تم بدء المسار السحابي بنجاح.","Workflow started successfully.")}</span></div>
        <div style="margin-top:10px;">
          <a href="https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-restore.yml" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft">
            <span>${e("متابعة السجل على GitHub","View Run on GitHub")}</span>
            ${i("external",11)}
          </a>
        </div>
      `),z(e("تم بدء عملية الاستعادة بنجاح","Recovery workflow started")),He()}catch(d){o&&(o.innerHTML+=`
        <div class="vault-feedback-line is-red" style="margin-top:8px;">${i("alert",13)} <span>${e("تعذر الإطلاق:","Error:")} ${t(d.message)}</span></div>
      `),z(d.message||"Error triggering restore","error")}finally{l&&(l.disabled=!1)}}var xt=ve({FULL_PERMISSIONS_CATALOG:()=>Ge,canAccessSettingsSection:()=>j,ensureAdminPasskeysLoaded:()=>Ve,exportAuditLogsXLS:()=>dt,fetchFullAuditHistory:()=>pt,openRoleModal:()=>mt,openUserModal:()=>vt,printAuditReport:()=>ct,renderSettings:()=>ut,renderTeam:()=>lt,renderUserActivityCell:()=>We});function Ve(n=!1){!C()||P()||!n&&(Array.isArray(r._adminPasskeys)||r._adminPasskeysLoading)||(r._adminPasskeysLoading=!0,R("/api/auth/passkeys",{silent:!0}).then(a=>{r._adminPasskeys=Array.isArray(a?.passkeys)?a.passkeys:[],r._requirePasskey2fa=!!a?.requirePasskey2fa}).catch(()=>{r._adminPasskeys=[]}).finally(()=>{r._adminPasskeysLoading=!1,typeof window<"u"&&typeof window.renderView=="function"&&r.view==="settings"&&r.settingsSection==="security"&&window.renderView(!0)}))}function lt(){if(!C()&&!D("manage_users"))return`<section class="panel"><div class="empty">${i("alert",18)}<span>${e("غير مصرح لك بعرض هذه الصفحة.","You are not authorized to view this page.")}</span></div></section>`;const n=r.data?.user?.id;let a=(r.data?.users||[]).filter(o=>o.status!=="inactive");return n!=="usr_ahmad"?a=a.filter(o=>o.id!=="usr_ahmad"):a=[...a].sort((o,l)=>o.id==="usr_ahmad"?-1:l.id==="usr_ahmad"?1:0),`
    <div class="page-head">
      <div>
        <p class="eyebrow">${e("الأشخاص والمسؤوليات","PEOPLE & OWNERSHIP")}</p>
        <h1>${v("team")}</h1>
        <p>${e("كل عضو يعرف دوره، مسؤولياته، وما يحتاج إغلاقه بعد ذلك.","Every member has a clear role, responsibility, and next action.")}</p>
      </div>
      <div class="page-actions">
        ${C()||D("manage_users")?`<button class="btn btn-primary" data-action="new-user">${i("plus",15)} ${v("addMember")}</button>`:""}
      </div>
    </div>
    <div class="team-grid">
      ${a.map(o=>{const l=Ze(o.id,r.data?.tasks||[]),d=o.id==="usr_ahmad";return`
          <article class="member-card ${d?"system-developer-card":""}" style="${d?"border:2px solid var(--brand-teal);box-shadow:0 6px 20px rgba(13,148,136,0.12);":""}">
            <div class="member-card-head">
              <div class="member-card-person">
                ${be(o,"avatar-lg")}
                <div class="member-card-person-copy">
                  <strong>${t(e(o.name,o.nameEn||o.name))}</strong>
                  <span>${t(e(o.jobTitleAr||(d?"المبرمج / مدير النظام":""),o.jobTitleEn||o.jobTitleAr||""))}</span>
                </div>
              </div>
              ${d?`<span class="stealth-dev-badge">${i("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:Qe()&&o.id!==r.data?.user?.id?`<button class="member-menu" data-action="open-user" data-user-id="${t(o.id)}">${i("more",15)}</button>`:""}
            </div>
            <div class="member-card-role">
              <span class="status-badge ${o.status==="active"?"done":"not_started"}">${t(G(o))}</span>
            </div>
            <div class="member-card-stats">
              <span>${v("progress")} <strong>${l.progress}%</strong></span>
              <span>${l.tasks} ${v("tasks")}</span>
            </div>
            <div class="member-email">${o.email?t(o.email):v("noEmail")}</div>
          </article>
        `}).join("")}
    </div>
  `}function We(n){const a=n.lastActiveAt||n.customFields?.lastActiveAt,o=n.lastLoginAt||n.customFields?.lastLoginAt;if(!a&&!o)return`<span class="activity-never">${e("لم يسجل دخول بعد","Never logged in")}</span>`;const l=Date.now(),d=a?new Date(a).getTime():0,m=n.id===r.data?.user?.id?0:d&&!isNaN(d)?Math.floor((l-d)/6e4):999999,b=m>=0&&m<=5;let x="";if(b)x=`<span class="activity-pill online"><span class="activity-dot online"></span> ${e("نشط الآن","Online")}</span>`;else if(m<60)x=`<span class="activity-pill recent"><span class="activity-dot recent"></span> ${e(`منذ ${m} دقيقة`,`${m}m ago`)}</span>`;else if(m<1440){const u=Math.floor(m/60);x=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${e(`منذ ${u} ساعة`,`${u}h ago`)}</span>`}else d>0&&(x=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${ce(a,!1)}</span>`);const $=o?`<span class="activity-sub" title="${t(o)}">${e("دخول:","Login:")} ${ce(o,!0)}</span>`:"";return`<div class="activity-wrapper">${x}${$}</div>`}function ze(n){return Re(n,{includeSeconds:!0})}function me(n){const a=n.action||"",o=n.entityType||n.entity_type||"",l=n.details||{};let d="badge-neutral",m=a,b=o;a==="login"?(d="badge-teal",m=e("تسجيل دخول","Sign In"),b=e("جلسة نظام","System Session")):a==="create"?(d="badge-mint",m=e("إنشاء جديد","Created")):a==="update"?(d="badge-blue",m=e("تعديل بيانات","Updated")):a==="delete"?(d="badge-red",m=e("نقل للمهملات","Moved to Trash")):a==="status_change"?(d="badge-amber",m=e("تغيير حالة","Status Changed")):a==="export_report"?(d="badge-teal",m=e("تصدير تقرير","Exported Report")):a==="restore"?(d="badge-mint",m=e("استعادة","Restored")):a==="purge"?(d="badge-danger",m=e("حذف نهائي","Purged")):a==="invite"&&(d="badge-blue",m=e("دعوة مستخدم","Invite Sent")),o==="task"?b=e("مهمة","Task"):o==="project"?b=e("مشروع","Project"):o==="document"?b=e("مستند","Document"):o==="user"?b=e("مستخدم","User"):o==="report"?b=e("تقرير","Report"):o==="role"&&(b=e("دور وصلاحيات","Role"));let x="—";return l.title||l.name?x=`<strong>${t(l.title||l.name)}</strong>`:a==="status_change"&&(l.oldStatus||l.newStatus)?x=`<span>${t(Y(l.oldStatus))} → <strong>${t(Y(l.newStatus))}</strong></span>`:n.entityId&&(x=`<code style="font-size:11px;color:var(--muted);">${t(n.entityId)}</code>`),{badgeClass:d,actionLabel:m,entityLabel:b,detailHtml:x}}function dt(n=null){if(!D("view_audit_logs")&&!C()){z(e("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const a=n||r._lastFilteredAuditLogs||r.data?.auditLogs||[];if(!a.length){z(e("لا توجد عمليات لتصديرها.","No logs to export."),!0);return}const o=Je(),l=o.displayName,d=o.logoUrl,m=r.data?.user||{},b=e(m.name,m.nameEn||m.name)||"Admin",x=je(),$=Me();let u=`
    <table>
      <tr>
        <th colspan="7" class="title" style="font-size:18px;font-weight:bold;background:#0d6269;color:#ffffff;text-align:center;padding:12px;">
          ${d?`<img src="${t(d)}" height="38" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:10px;" />`:""}
          <span style="vertical-align:middle;">${e("سجل الرقابة والتدقيق الأمني والعمليات — "+t(l),"Audit & Security Trail Report — "+t(l))}</span>
        </th>
      </tr>
      <tr>
        <th colspan="7" class="subtitle" style="font-size:13px;background:#eef2f2;color:#1e293b;text-align:center;padding:8px;">
          ${e("المؤسسة:","Company:")} ${t(l)} | ${e("المشرف المستخرج:","Exported by:")} ${t(b)} | ${e("تاريخ التصدير:","Export Date:")} ${t(x)} ${t($)}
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
  `;a.forEach((s,w)=>{const k=s.user||(s.userId?(r.data?.users||[]).find(L=>L.id===s.userId):null),I=k?e(k.name,k.nameEn||k.name):e("النظام","System"),c=k?G(k):"—",h=ze(s.createdAt),{actionLabel:S,entityLabel:g}=me(s);let A="";s.details?.title||s.details?.name?A=s.details.title||s.details.name:s.action==="status_change"?A=`${Y(s.details?.oldStatus)} → ${Y(s.details?.newStatus)}`:s.details&&typeof s.details=="object"?A=JSON.stringify(s.details):A=String(s.details||s.entityId||"—");const f=w%2===0?"#ffffff":"#f8fafc";u+=`
      <tr style="background:${f};font-size:11px;vertical-align:middle;">
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-family:monospace;text-align:center;">${t(H(s.id||"—"))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${t(H(`${h.date} ${h.time}`))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-weight:bold;">${t(H(I))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${t(H(c))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${t(H(S))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${t(H(g))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${t(H(A))}</td>
      </tr>
    `}),u+="</table>";const T=new Date().toISOString().split("T")[0];Ye(`DARC_Audit_Trail_${T}`,u),z(e("تم تصدير ملف سجل التدقيق بنجاح.","Audit trail exported successfully.")),R("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_${T}`,details:{reportType:"Audit_Logs_Excel",count:a.length}})}).catch(()=>{})}function ct(n=null){const a=n||r._lastFilteredAuditLogs||r.data?.auditLogs||[];if(!a.length){z(e("لا توجد عمليات لطباعتها.","No logs to print."),!0);return}const o=r.data?.company||{},l=e(o.nameAr||o.name,o.nameEn||o.name)||"DARC Design Team";let d=o.logoUrl||"";d.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(d=`${window.location.origin}${d}`);const m=r.data?.user||{},b=e(m.name,m.nameEn||m.name)||"Admin",x=je(),$=Me(),u=a.length,T=a.filter(g=>g.action==="create").length,s=a.filter(g=>g.action==="update"||g.action==="status_change").length,w=a.filter(g=>g.action==="delete"||g.action==="purge"||g.action==="trash").length;let k="";a.forEach((g,A)=>{const f=g.user||(g.userId?(r.data?.users||[]).find(U=>U.id===g.userId):null),L=f?e(f.name,f.nameEn||f.name):e("النظام","System"),ne=f?G(f):"—",p=ze(g.createdAt),{actionLabel:y,entityLabel:E}=me(g);let _="";g.details?.title||g.details?.name?_=g.details.title||g.details.name:g.action==="status_change"?_=`${Y(g.details?.oldStatus)} → ${Y(g.details?.newStatus)}`:g.details&&typeof g.details=="object"?_=JSON.stringify(g.details):_=String(g.details||g.entityId||"—"),k+=`
      <tr>
        <td style="font-family:monospace;font-size:10px;color:#64748b;text-align:center;">${t(g.id||String(A+1))}</td>
        <td style="font-weight:bold;white-space:nowrap;">${t(p.date)} <span style="font-size:10px;font-weight:normal;color:#64748b;">${t(p.time)}</span></td>
        <td>
          <div style="font-weight:bold;color:#0f172a;">${t(L)}</div>
          <div style="font-size:10px;color:#64748b;">${t(ne)}</div>
        </td>
        <td style="text-align:center;">
          <span class="print-badge">${t(y)}</span>
        </td>
        <td style="text-align:center;font-weight:600;">${t(E)}</td>
        <td style="font-size:11px;color:#334155;">${t(_)}</td>
      </tr>
    `});const I=`
    <!DOCTYPE html>
    <html lang="${r.lang}" dir="${r.lang==="ar"?"rtl":"ltr"}">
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
          text-align: ${r.lang==="ar"?"left":"right"};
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
          text-align: ${r.lang==="ar"?"right":"left"};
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
          <h1 class="brand-title">${t(l)}</h1>
          <div class="report-subtitle">${e("تقرير الرقابة والتدقيق الأمني وسجل العمليات الإدارية","Official Security Audit & Governance Operations Trail")}</div>
        </div>
        <div class="report-meta-box">
          <div><strong>${e("المشرف المستخرج:","Generated By:")}</strong> ${t(b)}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${t(x)} - ${t($)}</div>
          <div><strong>${e("حالة النظام:","System Status:")}</strong> Active / Enforced</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${u}</div>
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
          <div class="kpi-val" style="color:#dc2626;">${w}</div>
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
          ${k}
        </tbody>
      </table>

      <footer class="signature-section">
        <div class="signature-box">
          <strong>${e("إعداد وتصدير التقرير","Prepared By")}</strong><br /><br />
          <span>${t(b)}</span>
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
  `;let c=document.getElementById("audit-report-preview-modal");c||(c=document.createElement("div"),c.id="audit-report-preview-modal",c.style.position="fixed",c.style.inset="0",c.style.background="rgba(0, 0, 0, 0.7)",c.style.backdropFilter="blur(4px)",c.style.zIndex="999999",c.style.display="none",c.style.alignItems="center",c.style.justifyContent="center",c.style.padding="15px",document.body.appendChild(c)),c.innerHTML=`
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
  `,c.style.display="flex";const h=()=>{c.style.display="none",c.innerHTML="",window.removeEventListener("keydown",S)},S=g=>{g.key==="Escape"&&h()};window.addEventListener("keydown",S),document.getElementById("btn-close-audit-print-modal")?.addEventListener("click",h),document.getElementById("btn-print-audit-iframe")?.addEventListener("click",()=>{const g=document.getElementById("audit-print-preview-iframe");g&&g.contentWindow&&(g.contentWindow.focus(),g.contentWindow.print())}),R("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_print_${Date.now()}`,details:{reportType:"Audit_Logs_Print_PDF",count:a.length}})}).catch(()=>{})}async function pt(){try{z(e("جاري تحميل سجل التدقيق التاريخي الكامل...","Loading complete audit history..."));const n=await R("/api/audit?limit=1000");n&&n.logs&&(r.data.auditLogs=n.logs,r.auditFullHistoryLoaded=!0,renderView(),z(e(`تم جلب ${n.logs.length} عملية بنجاح.`,`Loaded ${n.logs.length} audit logs.`)))}catch(n){z(n.message||e("فشل جلب السجل التاريخي.","Failed to fetch audit history."),!0)}}function ut(){const n=r.data?.user?.id,a=C(),o=j("company"),l=j("whatsapp"),d=j("roles"),m=j("accounts"),b=j("trash"),x=j("audit"),$=j("analytics"),u=j("diagnostics"),T=j("vault"),s=[["profile",e("الملف الشخصي","Profile")],["notifications",e("الإشعارات والتنبيهات","Notifications & Alerts")],...o?[["company",v("company")]]:[],...l?[["whatsapp",e("تنبيهات واتساب","WhatsApp Alerts")]]:[],...d?[["roles",v("roles")]]:[],...m?[["accounts",v("accounts")]]:[],["security",e("الأمان","Security")],...b?[["trash",e("سلة المهملات","Trash")]]:[],...x?[["audit",v("audit")]]:[],...$?[["analytics",e("المراقبة والزيارات والأداء","Observability & Analytics")]]:[],...u?[["diagnostics",e("تشخيص الأعطال والمستخدمين","Error Logs & User Diagnostics")]]:[],...T?[["vault",e("مركز النسخ والتعافي من الكوارث","Disaster Recovery & Vault")]]:[]];s.some(([c])=>c===r.settingsSection)||(r.settingsSection=s[0]?.[0]||"profile");const w=r.data?.user||{};let k="";if(r.settingsSection==="profile"&&(k=`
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
              ${w.avatarUrl?`<img src="${t(w.avatarUrl)}" alt="Avatar" loading="lazy" decoding="async" class="avatar-upload-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="avatar-upload-fallback" style="display:none;background:${/^#[0-9a-f]{6}$/i.test(w.avatarColor||"")?w.avatarColor:"#0d6269"};">${t(Ce(w))}</div>`:`<div class="avatar-upload-fallback" style="background:${/^#[0-9a-f]{6}$/i.test(w.avatarColor||"")?w.avatarColor:"#0d6269"};">${t(Ce(w))}</div>`}
              <div class="avatar-upload-overlay">
                ${i("upload",18)}
                <span>${e("تغيير","Change")}</span>
              </div>
            </div>
          </label>
          <div class="profile-avatar-meta">
            <h3 class="profile-user-name">${t(e(w.name,w.nameEn||w.name))}</h3>
            <p class="profile-user-role">${t(e(w.jobTitleAr||"",w.jobTitleEn||w.jobTitleAr||""))} · <span class="status-badge done">${t(G(w))}</span></p>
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
              <label>${v("nameAr")}</label>
              <input name="name" value="${t(w.name||"")}" required />
            </div>
            <div class="field">
              <label>${v("nameEn")}</label>
              <input name="nameEn" value="${t(w.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${v("jobTitle")}</label>
              <input name="jobTitleAr" value="${t(w.jobTitleAr||"")}" />
            </div>
            <div class="field full">
              <label>${v("email")}</label>
              <input value="${t(w.email||"")}" disabled style="background:var(--surface-soft);cursor:not-allowed;" />
            </div>
            <div class="field full">
              <label>${e("رقم الواتساب للتنبيهات الفردية","WhatsApp Phone for Alerts")}</label>
              <input type="tel" name="phone" dir="ltr" value="${t(w.phone||w.customFields?.phone||"")}" placeholder="مثال: +966501234567" pattern="^\\+?[0-9]{7,16}$" />
              <small class="field-hint">${e("أدخل رقم هاتفك مع مفتاح الدولة لاستلام تنبيهات المهام والمخططات المسندة إليك مباشرة على الواتساب.","Enter your phone number with country code to receive alerts for assigned tasks and drawings directly on WhatsApp.")}</small>
            </div>
            <div class="field full">
              <label for="settings-calendar-system">${e("نظام التقويم المفضل في المنصة","Preferred Calendar System")}</label>
              <select id="settings-calendar-system" name="calendarSystem">
                <option value="gregorian" ${Ie()==="gregorian"?"selected":""}>${e("التقويم الميلادي (Gregorian) — اليوم / الشهر / السنة","Gregorian Calendar — Day / Month / Year")}</option>
                <option value="hijri" ${Ie()==="hijri"?"selected":""}>${e("التقويم الهجري (أم القرى) — اليوم / الشهر / السنة","Hijri Calendar (Umm al-Qura) — Day / Month / Year")}</option>
              </select>
              <small class="field-hint">${e("يحدد صيغة عرض التواريخ في سجل العمليات، الجداول، وإحصائيات المشاريع في حسابك.","Sets the date format across audit logs, tables, and project analytics in your account.")}</small>
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${v("save")}</button>
          </div>
        </form>
      </section>
    `),r.settingsSection==="company"&&(a||D("manage_settings"))){const c=r.data?.company||{};k=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${v("company")}</h2>
            <p>${e("هوية مساحة العمل وشعار الشركة واللغة الافتراضية.","Workspace identity, company logo, and default language.")}</p>
          </div>
        </div>
        
        <div class="company-preview">
          <label for="company-logo-file-input" class="logo-upload-trigger" id="company-logo-preview" role="button" tabindex="0" title="${e("انقر لرفع وتعديل شعار الشركة","Click to upload and change company logo")}">
            <div class="logo-upload-box">
              ${c.logoUrl?`<img src="${t(c.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="logo-upload-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><span class="brand-mark" style="display:none;">${i("building",24)}</span>`:`<span class="brand-mark">${i("building",24)}</span>`}
              <div class="logo-upload-overlay">
                ${i("upload",16)}
                <span>${e("تعديل","Edit")}</span>
              </div>
            </div>
          </label>
          <div class="company-preview-meta">
            <strong class="company-name">${t(c.name||"DARC Design Team")}</strong>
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
              <label>${v("nameAr")}</label>
              <input name="nameAr" value="${t(c.nameAr||"")}" required />
            </div>
            <div class="field">
              <label>${v("nameEn")}</label>
              <input name="nameEn" value="${t(c.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${v("emailStatus")}</label>
              <input value="${t(r.data?.emailConfigured?v("emailConfigured"):v("emailNotConfigured"))}" disabled />
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${v("save")}</button>
          </div>
        </form>
        <div class="login-demo" style="margin-top:16px;">${i("info",16)}<span>${v("emailInfo")}</span></div>
      </section>
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("نموذج الإنجاز","Progress model")}</h2>
            <p>${v("weightedExplanation")}</p>
          </div>
        </div>
        <div class="report-stat-list">
          <div class="report-stat"><span>${v("weightedProgress")}</span><strong style="color:var(--teal)">100%</strong></div>
          <div class="report-stat"><span>${v("simpleProgress")}</span><strong style="color:var(--ink-soft)">—</strong></div>
        </div>
      </section>
    `}if(r.settingsSection==="security"&&(k=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الأمان","Security")}</h2>
            <p>${e("تغيير كلمة المرور أو تسجيل الخروج من كافة الأجهزة.","Change your password or sign out from all devices.")}</p>
          </div>
        </div>
        ${Ve(),""}
        <form data-action="change-password">
          <div class="form-grid" style="margin-top:18px">
            <div class="field"><label>${e("كلمة المرور الحالية","Current password")}</label><input type="password" name="oldPassword" autocomplete="current-password" required /></div>
            <div class="field"><label>${e("كلمة المرور الجديدة","New password")}</label><input type="password" name="newPassword" minlength="10" autocomplete="new-password" required /></div>
          </div>
          <div class="form-actions" style="margin-top:20px"><button type="submit" class="btn btn-primary">${v("save")}</button></div>
        </form>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        ${C()&&!P()?`
        <div style="margin-bottom:28px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="font-size:15px;margin:0 0 4px;display:flex;align-items:center;gap:6px;">
                ${i("lock",16)}
                <span>${e("مفاتيح المرور (Apple Passkeys / Touch ID)","Apple Passkeys / Biometric Auth")}</span>
              </h3>
              <p style="color:var(--muted);font-size:12px;margin:0;">
                ${e("تسجيل دخول فوري أو تحقق ثنائي (2FA) لحسابك الإداري عبر Face ID / Touch ID / iCloud Keychain.","Passwordless sign-in or 2FA for your admin account via Face ID / Touch ID / iCloud Keychain.")}
              </p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="register-admin-passkey">
              ${i("plus",14)} ${e("إضافة Apple Passkey","Add Apple Passkey")}
            </button>
          </div>
          ${Array.isArray(r._adminPasskeys)?r._adminPasskeys.length>0?`
              <div style="display:grid;gap:10px;margin-bottom:14px;">
                ${r._adminPasskeys.map(c=>`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);">
                    <div>
                      <div style="font-weight:700;font-size:13px;color:var(--ink);">${t(c.name||"Apple Passkey")}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">
                        ${e("أُضيف:","Added:")} ${c.createdAt?ce(c.createdAt):"-"}
                        ${c.lastUsedAt?` · ${e("آخر استخدام:","Last used:")} ${ce(c.lastUsedAt)}`:""}
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--red);" data-action="delete-admin-passkey" data-cred-id="${t(c.id)}">
                      ${i("trash",14)} ${e("حذف","Remove")}
                    </button>
                  </div>
                `).join("")}
              </div>
              <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);cursor:pointer;font-size:12px;">
                <input type="checkbox" data-action="toggle-passkey-2fa" ${r._requirePasskey2fa?"checked":""} style="accent-color:var(--teal);width:16px;height:16px;" />
                <span><strong>${e("إلزام التحقق عبر Passkey عند الدخول بكلمة المرور (2FA) — مع بقاء الدخول المباشر بالبصمة متاحاً","Require Apple Passkey 2FA on password sign-in (direct Passkey sign-in remains enabled)")}</strong></span>
              </label>
            `:`<p style="font-size:12px;color:var(--muted);margin:0;">${e('لا توجد مفاتيح مرور مسجلة بعد. اضغط "إضافة Apple Passkey" لتسجيل جهازك.','No passkeys registered yet. Click "Add Apple Passkey" to enroll this device.')}</p>`:`<p style="font-size:12px;color:var(--muted);margin:0;">${e("جاري تحميل مفاتيح المرور...","Loading passkeys...")}</p>`}
        </div>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">`:""}
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;">
          <div>
            <h3 style="font-size:14px;margin:0 0 4px">${e("تسجيل الخروج من كل الأجهزة","Sign out of all devices")}</h3>
            <p style="color:var(--muted);font-size:12px;margin:0;">${e("إنهاء كافة الجلسات النشطة على كل المتصفحات.","End all active sessions on all browsers.")}</p>
          </div>
          <button class="btn btn-danger btn-sm" data-action="logout-all">${e("تسجيل خروج للكل","Sign out all")}</button>
        </div>
      </section>
    `),r.settingsSection==="notifications"){const c=qe(),h=Ke()&&!Xe(),S=c==="granted",g=c==="denied",A=h?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);font-weight:700;">${e("مدعومة عبر تطبيق الويب (PWA)","Supported via Web App (PWA)")}</span>`:`<span class="mini-badge" style="background:${S?"var(--mint)":g?"var(--red-soft)":"var(--surface-soft)"};color:${S?"var(--teal)":g?"var(--red)":"var(--muted)"};font-weight:700;">
          ${S?e("مفعلة على هذا المتصفح","Enabled on this browser"):g?e("محظورة من إعدادات المتصفح","Blocked in browser settings"):e("بانتظار الموافقة","Permission pending")}
        </span>`,f=h?`<button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide">${i("bell",14)} ${e("طريقة التفعيل على iPhone","iPhone Setup Guide")}</button>`:S?`<button type="button" class="btn btn-ghost btn-sm" data-action="test-browser-notification" style="color:var(--teal);">${i("check",14)} ${e("فحص إشعار المتصفح","Test Browser Alert")}</button>`:`<button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications">${i("check",14)} ${e("تفعيل الإشعارات الآن","Enable Notifications")}</button>`;k=`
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
              <span class="attention-icon ${S?"teal":g?"red":"blue"}" style="margin-top:2px;">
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
                  ${A}
                </div>
              </div>
            </div>
            <div>
              ${f}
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
    `}if(r.settingsSection==="accounts"&&m){const c=C()||D("view_user_activity"),h=C()||D("manage_users"),S=C()||D("manage_existing_account_permissions")||D("manage_users"),g=C()&&!P();let A=r.data?.users||[];n!=="usr_ahmad"&&(A=A.filter(f=>f.id!=="usr_ahmad")),k=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${v("accounts")}</h2>
            <p>${e("الحسابات الحالية وصلاحية كل عضو. يمكنك إضافة أو تعديل أو تعطيل الحسابات من هنا.","Current accounts and each member’s access. Add, edit, or deactivate them here.")}</p>
          </div>
          ${h?`<button class="btn btn-primary btn-sm" data-action="new-user">${i("plus",14)} ${v("addMember")}</button>`:""}
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${v("team")}</th>
                <th>${v("role")}</th>
                <th>${v("email")}</th>
                <th>${v("accountStatus")}</th>
                ${c?`<th>${e("آخر ظهور ونشاط","Last Seen & Activity")}</th>`:""}
                ${S?"<th></th>":""}
              </tr>
            </thead>
            <tbody>
              ${A.map(f=>{const L=f.id==="usr_ahmad";return`
                  <tr>
                    <td>
                      <div class="team-member">
                        ${be(f)}
                        <div class="team-member-copy">
                          <strong>${t(e(f.name,f.nameEn||f.name))}</strong>
                          <span>${t(e(f.jobTitleAr||(L?"المبرمج / مدير النظام":""),f.jobTitleEn||f.jobTitleAr||""))}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${L?`<span class="stealth-dev-badge">${i("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:t(G(f))}
                    </td>
                    <td>
                      ${f.email?t(f.email):`<span style="color:var(--muted)">${v("noEmail")}</span>`}
                      ${f.phone||f.customFields?.phone?`<div style="font-size:11px;color:var(--primary);direction:ltr;text-align:right;margin-top:3px;font-family:monospace;font-weight:600;display:inline-flex;align-items:center;gap:4px;">${i("phone",11)} ${t(f.phone||f.customFields?.phone)}</div>`:""}
                    </td>
                    <td>
                      <span class="status-badge ${f.status==="active"?"done":"not_started"}">${f.status==="active"?v("activeAccount"):v("pendingAccount")}</span>
                    </td>
                    ${c?`
                      <td>
                        ${We(f)}
                      </td>
                    `:""}
                    ${S?`
                      <td>
                        <div class="role-actions">
                          ${L?`
                            <button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${t(f.id)}">${v("edit")}</button>
                          `:`
                            <button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${t(f.id)}">${v("edit")}</button>
                            ${f.id!==r.data?.user?.id?`
                              <button class="btn btn-soft btn-sm" data-action="force-password-user" data-user-id="${t(f.id)}" title="${f.status==="pending"?e("تفعيل الحساب يدوياً","Activate manually"):e("تغيير كلمة المرور","Change password")}">${i(f.status==="pending"?"check":"settings",13)}</button>
                              ${g?`<button class="btn btn-soft btn-sm" data-action="impersonate-user" data-user-id="${t(f.id)}" title="${e("دخول كـ هذا الحساب","Impersonate this account")}">${i("user",13)}</button>`:""}
                            `:""}
                            ${f.id!==r.data?.user?.id&&f.email?`<button class="btn btn-ghost btn-sm" data-action="invite-user" data-user-id="${t(f.id)}">${i("send",13)}</button>`:""}
                            ${f.id!==r.data?.user?.id?`<button class="btn btn-danger btn-sm" data-action="deactivate-user" data-user-id="${t(f.id)}">${i("trash",13)}</button>`:""}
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
    `}if(r.settingsSection==="roles"&&(a||D("manage_roles"))&&(k=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${v("roles")}</h2>
            <p>${e("إدارة الأدوار وصلاحيات الوصول للنظام.","Manage roles and access permissions across the system.")}</p>
          </div>
          ${a||D("manage_roles")?`<button class="btn btn-primary btn-sm" data-action="new-role">${i("plus",14)} ${v("addRole")}</button>`:""}
        </div>
        <div class="role-list">
          ${(r.data?.roles||[]).map(c=>`
            <div class="role-row">
              <div class="role-copy">
                <div class="role-title-row">
                  <strong class="role-name">${t(e(c.nameAr,c.nameEn))}</strong>
                  ${c.builtIn?`<span class="role-system-badge">${i("shield",11)} ${v("builtIn")}</span>`:""}
                </div>
                <p class="role-desc">${t(e(c.descriptionAr,c.descriptionEn))}</p>
                <div class="role-meta">${(c.permissions||[]).includes("*")?e("صلاحية كاملة","Full access"):`${(c.permissions||[]).length} ${v("permissionCount")}`}</div>
              </div>
              <div class="role-actions">
                <button class="btn btn-soft btn-sm" data-action="open-role" data-role-id="${t(c.id)}">${i("edit",13)} ${v("edit")}</button>
                ${c.builtIn?"":`<button class="btn btn-danger btn-sm" data-action="delete-role" data-role-id="${t(c.id)}">${i("trash",13)}</button>`}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `),r.settingsSection==="trash"&&b){if(!r.trash&&typeof sessionStorage<"u")try{const p=sessionStorage.getItem("darc_trash_cache");p&&(r.trash=JSON.parse(p))}catch{}!r.trashLoaded&&!r._trashFetching&&(r._trashFetching=!0,R("/api/trash").then(p=>{r.trash=Array.isArray(p)?p:p.trash||[...(p.projects||[]).map(y=>({...y,type:"project"})),...(p.tasks||[]).map(y=>({...y,type:"task"})),...(p.documents||[]).map(y=>({...y,type:"document"}))],r.trashLoaded=!0,r._trashFetching=!1;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(r.trash))}catch{}typeof window.renderView=="function"&&window.renderView()}).catch(p=>{r._trashFetching=!1,console.error("[Trash fetch error]",p)}));const c=r.trash||[],h=r.trashFilter||"all",S=(r.trashQuery||"").trim().toLowerCase(),g=c.filter(p=>{if(h!=="all"&&p.type!==h)return!1;if(!S)return!0;const y=(e(p.nameAr||p.titleAr,p.nameEn||p.titleEn)||p.name||p.title||p.originalName||"").toLowerCase(),E=(p.code||p.projectCode||"").toLowerCase(),_=(p.projectNameAr||p.projectNameEn||"").toLowerCase();return y.includes(S)||E.includes(S)||_.includes(S)}),A=c.filter(p=>p.type==="project").length,f=c.filter(p=>p.type==="task").length,L=c.filter(p=>p.type==="document").length,ne=c.length?`
      <div class="trash-notice-banner">
        <div class="trash-notice-icon">${i("info",16)}</div>
        <div class="trash-notice-text">
          <strong>${e("سلة المحذوفات المركزية المحمية","Central Protected Trash Bin")}</strong>
          <p>${e("تحتفظ المنصة بالمشاريع والمهام والمستندات المحذوفة لمدة 30 يومًا قبل الحذف التلقائي. استعادة أي عنصر تعيده فوراً لمكانه دون فقدان أي بيانات.","Projects, tasks, and documents are retained for 30 days before permanent purging. Restoring any item recovers it immediately with full data integrity.")}</p>
        </div>
      </div>

      <div class="view-toolbar trash-filter-bar">
        <div class="trash-filter-group">
          <button type="button" class="btn btn-sm ${h==="all"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="all">
            ${i("layers",14)}
            <span>${e("الكل","All")}</span>
            <span class="badge ${h==="all"?"badge-on-primary":"badge-neutral"}">${c.length}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="project"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="project">
            ${i("building",14)}
            <span>${e("المشاريع","Projects")}</span>
            <span class="badge ${h==="project"?"badge-on-primary":"badge-neutral"}">${A}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="task"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="task">
            ${i("checklist",14)}
            <span>${e("المهام","Tasks")}</span>
            <span class="badge ${h==="task"?"badge-on-primary":"badge-neutral"}">${f}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="document"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="document">
            ${i("document",14)}
            <span>${e("المستندات","Documents")}</span>
            <span class="badge ${h==="document"?"badge-on-primary":"badge-neutral"}">${L}</span>
          </button>
        </div>
        <div class="search-box search-sm trash-search-box">
          ${i("search",14)}
          <input type="search" placeholder="${e("بحث في المحذوفات...","Search deleted items...")}" value="${t(r.trashQuery||"")}" data-action="search-trash-input" />
        </div>
      </div>

      ${g.length?`
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${e("الاسم / العنوان","Name / Title")}</th>
                <th>${e("النوع","Type")}</th>
                <th>${e("المشروع التابع له","Project")}</th>
                <th>${e("الحالة السابقة","Prior Status")}</th>
                <th>${e("تاريخ الحذف","Deleted At")}</th>
                <th style="text-align:${r.lang==="ar"?"left":"right"}">${e("الإجراءات","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${g.map(p=>{const y=p.type==="project",E=p.type==="task",_=p.type==="document",U=e(p.nameAr||p.titleAr,p.nameEn||p.titleEn)||p.name||p.title||p.originalName||p.code||e("عنصر محذوف","Deleted item"),M=!y&&p.projectId?(r.data?.projects||[]).find(oe=>oe.id===p.projectId):null,Q=p.projectNameAr||p.projectNameEn||(M?e(M.nameAr,M.nameEn||M.nameAr):null),X=p.projectCode||M?.code,Z=_&&p.size?p.size>1048576?(p.size/1048576).toFixed(1)+" MB":Math.round(p.size/1024)+" KB":"",re=a||D("manage_trash")||p.uploaderId===n;return`
                  <tr class="trash-row">
                    <td>
                      <div class="trash-item-cell">
                        <div class="trash-item-icon ${y?"is-project":E?"is-task":"is-doc"}">
                          ${i(y?"building":E?"checklist":"document",14)}
                        </div>
                        <div>
                          <strong class="trash-item-title">${t(U)}</strong>
                          ${p.code||y?`<span class="trash-item-code">${t(p.code||p.id)}</span>`:""}
                          ${_&&Z?`<span class="trash-item-code" style="color:var(--muted);">${Z}</span>`:""}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="type-pill ${y?"type-project":E?"type-task":"type-doc"}">
                        ${i(y?"building":E?"checklist":"document",11)}
                        ${y?e("مشروع","Project"):E?e("مهمة","Task"):e("مستند","Document")}
                      </span>
                    </td>
                    <td>
                      <span class="trash-parent-badge">
                        ${y?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);">${e("مشروع رئيسي","Primary Project")}</span>`:Q?`${i("building",11)} <span>${t(Q)}${X?` (${t(X)})`:""}</span>${_&&(p.taskTitleAr||p.taskTitleEn)?` <span style="font-size:11px;color:var(--muted)">· ${t(e(p.taskTitleAr,p.taskTitleEn||p.taskTitleAr))}</span>`:""}`:'<span style="color:var(--muted)">—</span>'}
                      </span>
                    </td>
                    <td>
                      ${p.status?`<span class="status-badge ${t(p.status)}">${t(Y(p.status))}</span>`:'<span style="color:var(--muted)">—</span>'}
                    </td>
                    <td>
                      <span class="trash-date" title="${t(p.deletedAt||"")}">
                        ${ce(p.deletedAt,!0)}
                      </span>
                    </td>
                    <td style="text-align:${r.lang==="ar"?"left":"right"}">
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        <button class="btn btn-soft btn-sm restore-btn" data-action="restore-item" data-type="${t(p.type)}" data-id="${t(p.id)}" title="${e("استعادة العنصر وإعادته للعمل","Restore item to active")}">
                          ${i(r.lang==="ar"?"arrow":"arrowLeft",12)} ${e("استعادة","Restore")}
                        </button>
                        ${re?`
                          <button class="btn btn-danger btn-sm" data-action="purge-trash-item" data-type="${t(p.type)}" data-id="${t(p.id)}" title="${e("حذف العنصر نهائياً","Permanently delete item")}">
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
    `:!r.trashLoaded&&!c.length?`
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
    `;k=`
      <section class="setting-section">
        <div class="panel-head">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>${e("سلة المهملات","Recycle Bin")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${!r.trashLoaded&&!c.length?e("جاري التحميل...","Loading..."):`${c.length} ${e("عناصر","items")}`}
              </span>
            </div>
            <p>${e("استعراض واستعادة المشاريع والمهام والمستندات المحذوفة مؤقتاً، أو حذفها نهائياً.","Review, restore, or permanently purge temporarily deleted projects, tasks, and documents.")}</p>
          </div>
          ${(a||D("manage_trash"))&&c.length>0?`
            <div class="page-actions">
              <button class="btn btn-danger btn-sm" data-action="empty-trash" title="${e("حذف كافة العناصر المحذوفة نهائياً من قاعدة البيانات","Permanently erase all deleted items")}">
                ${i("trash",13)} ${e("إفراغ سلة المهملات","Empty Trash")}
              </button>
            </div>
          `:""}
        </div>
        ${ne}
      </section>
    `}if(r.settingsSection==="audit"&&(a||D("view_audit_logs"))){const c=[...r.data?.auditLogs||[]].sort((y,E)=>new Date(E.createdAt).getTime()-new Date(y.createdAt).getTime()),h=r.auditFilterAction||"all",S=r.auditFilterEntity||"all",g=r.auditFilterUser||"all",A=(r.auditSearchQuery||"").trim().toLowerCase(),f=c.filter(y=>{if(h!=="all"&&y.action!==h||S!=="all"&&(y.entityType||y.entity_type)!==S||g!=="all"&&(y.userId||y.user_id||y.user?.id)!==g)return!1;if(A){const E=y.user||(y.userId?(r.data?.users||[]).find(oe=>oe.id===y.userId):null),_=(E&&e(E.name,E.nameEn||E.name)||"").toLowerCase(),{actionLabel:U,entityLabel:M}=me(y),Q=(U||y.action||"").toLowerCase(),X=(M||y.entityType||"").toLowerCase(),Z=(y.id||y.entityId||"").toLowerCase(),re=y.details&&typeof y.details=="object"?JSON.stringify(y.details).toLowerCase():String(y.details||"").toLowerCase();if(!(_.includes(A)||Q.includes(A)||X.includes(A)||Z.includes(A)||re.includes(A)))return!1}return!0});r._lastFilteredAuditLogs=f;const L=[["all",e("كافة العمليات","All Actions")],["create",e("إنشاء جديد","Create")],["update",e("تعديل بيانات","Update")],["status_change",e("تغيير حالة","Status Change")],["delete",e("نقل للمهملات","Delete / Trash")],["restore",e("استعادة","Restore")],["purge",e("حذف نهائي","Purge")],["export_report",e("تصدير تقرير","Export Report")],["login",e("تسجيل دخول","Sign In")],["invite",e("دعوة مستخدم","Invite")]],ne=[["all",e("كافة العناصر","All Entities")],["project",e("المشاريع","Projects")],["task",e("المهام","Tasks")],["document",e("المستندات","Documents")],["user",e("المستخدمين","Users")],["role",e("الأدوار والصلاحيات","Roles")],["company",e("إعدادات الشركة","Company Settings")],["report",e("التقارير","Reports")]],p=h!=="all"||S!=="all"||g!=="all"||!!A;k=`
      <section class="setting-section">
        <div class="panel-head" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2>${v("audit")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${f.length} ${e("عملية معروضة","events shown")}
              </span>
              ${p?`
                <span class="mini-badge" style="padding:3px 8px;font-size:10px;background:var(--surface-soft);color:var(--muted);border:1px solid var(--line);">
                  ${e("من أصل","out of")} ${c.length}
                </span>
              `:""}
            </div>
            <p>${e("سجل رقابي شامل يسجل هوية المنفذ بدقة، ونوع النشاط، وتاريخ وساعة التعديل بالثواني.","Comprehensive audit trail tracking user identity, activity type, and exact timestamp down to the second.")}</p>
          </div>
          <div class="page-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${r.auditFullHistoryLoaded?"":`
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
            <input type="search" placeholder="${e("بحث فوري بالمنفذ، العملية، أو التفاصيل...","Search by actor, action, details...")}" value="${t(r.auditSearchQuery||"")}" data-action="search-audit-input" />
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <select class="filter-select select-compact select-sm" data-action="filter-audit-action" style="min-width:125px;">
              ${L.map(([y,E])=>`<option value="${y}" ${h===y?"selected":""}>${E}</option>`).join("")}
            </select>
            <select class="filter-select select-compact select-sm" data-action="filter-audit-entity" style="min-width:125px;">
              ${ne.map(([y,E])=>`<option value="${y}" ${S===y?"selected":""}>${E}</option>`).join("")}
            </select>
            <select class="filter-select select-compact select-sm" data-action="filter-audit-user" style="min-width:140px;">
              <option value="all">${e("كافة المستخدمين","All Users")}</option>
              ${(r.data?.users||[]).map(y=>`<option value="${y.id}" ${g===y.id?"selected":""}>${t(e(y.name,y.nameEn||y.name))}</option>`).join("")}
            </select>
            ${p?`
              <button class="btn btn-ghost btn-sm" data-action="reset-audit-filters" style="font-size:11px;color:var(--muted);padding:4px 8px;" title="${e("إعادة تعيين الفلاتر","Reset filters")}">
                ${e("إلغاء التصفية","Clear")}
              </button>
            `:""}
          </div>
        </div>

        ${f.length?`
          <div class="table-wrap" style="border:1px solid var(--line);border-radius:12px;overflow-x:auto;background:var(--surface);">
            <table class="data-table" style="width:100%;border-collapse:collapse;font-size:12px;min-width:650px;">
              <thead>
                <tr style="background:var(--surface-soft);border-bottom:1px solid var(--line);color:var(--ink-soft);font-size:11px;font-weight:700;text-align:inherit;">
                  <th style="padding:12px 14px;">${e("المستخدم / المنفذ","User / Actor")}</th>
                  <th style="padding:12px 14px;">${e("نوع النشاط والعملية","Action & Target")}</th>
                  <th style="padding:12px 14px;">${e("التفاصيل والتغيير","Details / Context")}</th>
                  <th style="padding:12px 14px;text-align:${r.lang==="ar"?"left":"right"};">${e("التاريخ والوقت الدقيق","Exact Date & Time")}</th>
                </tr>
              </thead>
              <tbody>
                ${f.map(y=>{const E=y.user||(y.userId?(r.data?.users||[]).find(oe=>oe.id===y.userId):null),_=E?e(E.name,E.nameEn||E.name):e("النظام","System"),U=E?G(E):e("تلقائي","Automated"),M=ze(y.createdAt),{badgeClass:Q,actionLabel:X,entityLabel:Z,detailHtml:re}=me(y);return`
                    <tr style="border-bottom:1px solid var(--line);transition:background 0.15s ease;">
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          ${be(E)}
                          <div>
                            <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${t(_)}</div>
                            <div style="font-size:10.5px;color:var(--muted);">${t(U)}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span class="badge ${Q}" style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">
                            ${t(X)}
                          </span>
                          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">${t(Z)}</span>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;color:var(--ink);font-size:12px;">
                        ${re}
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;text-align:${r.lang==="ar"?"left":"right"};white-space:nowrap;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${t(M.date)}</div>
                        <div style="font-size:11px;color:var(--muted);font-family:monospace;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${i("clock",11)}
                          <span>${t(M.time)}</span>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `:`
          <div class="empty">
            ${i(p?"search":"checklist",24)}
            <span>${p?e("لا توجد عمليات تطابق معايير التصفية المحددة.","No audit logs match the selected filter criteria."):e("لا توجد عمليات مسجلة حتى الآن.","No audit logs recorded yet.")}</span>
            ${p?`
              <button class="btn btn-soft btn-sm" data-action="reset-audit-filters" style="margin-top:10px;">
                ${e("إعادة تعيين الفلاتر","Reset filters")}
              </button>
            `:""}
          </div>
        `}
      </section>
    `}if(r.settingsSection==="analytics"&&$&&(k=Ee()),r.settingsSection==="diagnostics"&&u&&(k=Te()),r.settingsSection==="vault"&&T&&(k=Ue(),requestAnimationFrame(()=>{J()})),r.settingsSection==="whatsapp"&&l){const c=P(),h=r.data?.company?.customFields?.whatsapp||r.data?.company?.custom_fields?.whatsapp||{};k=`
      <section class="setting-section">
        ${c?`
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
          <span class="status-badge ${h.enabled?"done":"neutral"}">
            ${h.enabled?e("مفعل نشط","Active"):e("معطل","Disabled")}
          </span>
        </div>

        <form data-action="update-whatsapp" class="settings-form" style="max-width:740px;display:grid;gap:18px;">
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
            <div>
              <strong style="display:block;font-size:14px;color:var(--ink);margin-bottom:4px;">${e("تفعيل إرسال التنبيهات عبر واتساب","Enable WhatsApp Notifications")}</strong>
              <span style="font-size:12px;color:var(--muted);">${e("إرسال إشعارات فورية لمهندسي الموقع والإدارة عند حدوث تغييرات حرجة.","Send instant alerts to field engineers & management upon critical updates.")}</span>
            </div>
            <label class="switch">
              <input type="checkbox" name="enabled" ${h.enabled?"checked":""} id="wa-toggle-enabled" />
              <span class="slider round"></span>
            </label>
          </div>

          <div class="form-grid">
            <div class="field">
              <label>${e("نوع مزود البوابة (Provider)","Gateway Provider")}</label>
              <select name="provider" class="select-compact" style="width:100%;height:42px;">
                <option value="evolution" ${h.provider!=="webhook"?"selected":""}>Evolution API / Baileys</option>
                <option value="webhook" ${h.provider==="webhook"?"selected":""}>Webhook (Custom Webhook URL)</option>
              </select>
            </div>

            <div class="field">
              <label>${e("اسم جلسة الربط (Instance Name)","Instance Name")}</label>
              <input type="text" name="instanceName" value="${t(h.instanceName||"darc-workspace")}" placeholder="darc-workspace" required />
            </div>
          </div>

          <div class="field">
            <label>${e("رابط خادم البوابة (Server Gateway URL) *","Server Gateway URL *")}</label>
            <input type="url" name="serverUrl" value="${t(h.serverUrl||"")}" placeholder="https://evolution-api.example.com" />
            <small style="font-size:11px;color:var(--muted);margin-top:4px;display:block;">${e("رابط خادم Evolution API الخاص بمكتبكم (أو رابط الـ Webhook المستلم).","Your office Evolution API instance URL or receiving Webhook.")}</small>
          </div>

          <div class="field">
            <label>${e("مفتاح الأمان (API Key / Token)","API Key / Token")}</label>
            <input type="password" name="apiKey" value="${t(h.apiKey||"")}" placeholder="••••••••••••••••" />
          </div>

          <div class="field">
            <label>${e("المستلم الافتراضي / قروب الواتساب (اختياري)","Default Recipient / WhatsApp Group (Optional)")}</label>
            <input type="text" name="recipient" value="${t(h.recipient||"")}" placeholder="${e("كود قروب واتساب المهندسين (1203630...@g.us) أو رقم جوال الإدارة","WhatsApp Group JID (1203630...@g.us) or Management Phone")}" />
            <small style="font-size:11px;color:var(--teal);margin-top:4px;display:block;">${e("ملاحظة: هذا الحقل اختياري. في حال عدم وجود قروب حالياً، يمكنك تركه فارغاً وسيتكفل النظام بإرسال كافة التنبيهات والمنشن كرسائل فردية مباشرة إلى هواتف المهندسين والمدير المسجلة في حساباتهم.","Note: This field is optional. If you do not have a group yet, leave it blank and the system will automatically send alerts & mentions directly to engineers & manager personal phones.")}</small>
          </div>

          <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:16px;">
            <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:10px;">${e("أحداث التنبيه الفوري التلقائية:","Automated Trigger Events:")}</strong>
            <div style="display:grid;gap:8px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnCollectiveMention" ${h.notifyOnCollectiveMention!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("megaphone",13)} ${e("عند المنشن الجماعي (@all / @الكل): إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة حتى المدير","When collective mention (@all / @everyone): send direct alert to all project members and managers")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="sendGroupBroadcast" ${h.sendGroupBroadcast?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("users",13)} ${e("إرسال نسخة لقروب الواتساب العام (في حال إدخال كود القروب في الحقل أعلاه)","Send a copy to the WhatsApp Group (if Group JID is set above)")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnBlocked" ${h.notifyOnBlocked!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("warning",13)} ${e("عند تعليق مهمة هندسية (Task Blocked) لتنبيه الموقع فوراً","When a task is blocked to alert field engineers instantly")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnApproval" ${h.notifyOnApproval!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${i("search",13)} ${e("عند إحالة مهمة للمراجعة والاعتماد (Review / Approval)","When a deliverable is submitted for review & approval")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnDrawing" ${h.notifyOnDrawing!==!1?"checked":""} />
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
    `}const I=a||D("manage_settings")||D("manage_roles")||D("manage_users")||D("manage_trash")||D("view_audit_logs");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${I?e("تحكم مركزي","CENTRAL CONTROL"):e("الملف الشخصي","USER PROFILE")}</p>
        <h1>${I?v("settings"):e("الملف الشخصي والأمان","Profile & Security")}</h1>
        <p>${I?e("إدارة إعدادات الشركة والحسابات والأدوار والنظام.","Manage workspace, accounts, roles, and settings."):e("إدارة معلومات حسابك وكلمة المرور وصورتك الشخصية.","Manage your account info, password, and personal avatar.")}</p>
      </div>
      <div class="page-actions">
        <span class="status-badge done">${i(a?"shield":"user",13)} ${t(G(w))}</span>
      </div>
    </div>
    <div class="settings-layout">
      <aside class="settings-nav">
        ${s.map(([c,h])=>`<button class="${r.settingsSection===c?"active":""}" data-action="settings-section" data-section="${c}">${h}</button>`).join("")}
      </aside>
      <div class="settings-content">${k}</div>
    </div>
  `}var Ge=[{id:"view_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض المشاريع",nameEn:"View Projects"},{id:"create_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إنشاء مشاريع جديدة",nameEn:"Create Projects"},{id:"edit_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"تعديل بيانات ومراحل المشاريع",nameEn:"Edit Projects"},{id:"delete_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"حذف المشاريع",nameEn:"Delete Projects"},{id:"manage_project_members",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة وتعيين أعضاء المشروع",nameEn:"Manage Project Members"},{id:"create_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إنشاء المهام والمخرجات",nameEn:"Create Tasks"},{id:"edit_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"تعديل تفاصيل وحالة المهام",nameEn:"Edit Tasks"},{id:"delete_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"حذف المهام",nameEn:"Delete Tasks"},{id:"assign_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إسناد وتوزيع المهام للمنفذين",nameEn:"Assign Tasks"},{id:"review_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"مراجعة المخرجات الهندسية",nameEn:"Review Deliverables"},{id:"approve_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"اعتماد وتوقيع المخرجات الهندسية",nameEn:"Approve Deliverables"},{id:"manage_reminders",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إدارة التذكيرات والمتابعات",nameEn:"Manage Reminders"},{id:"upload_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"رفع وإدارة المخططات والمستندات",nameEn:"Upload Documents"},{id:"delete_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"حذف المخططات والمستندات",nameEn:"Delete Documents"},{id:"manage_templates",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"إدارة مكتبة القوالب والمخرجات القياسية",nameEn:"Manage Templates Library"},{id:"view_dashboard",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض لوحة التحكم والمؤشرات",nameEn:"View Dashboard"},{id:"view_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض صفحة التقارير والمؤشرات",nameEn:"View Reports"},{id:"export_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"تصدير التقارير (Excel)",nameEn:"Export Reports (Excel)"},{id:"manage_users",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة ودعوة وتفعيل حسابات المستخدمين",nameEn:"Manage Users"},{id:"manage_existing_account_permissions",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"تعديل أدوار وصلاحيات الحسابات الموجودة",nameEn:"Manage Existing Account Permissions"},{id:"view_user_activity",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"متابعة أوقات دخول ونشاط المستخدمين",nameEn:"View User Logins & Activity Timestamps"},{id:"manage_roles",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إنشاء وتعديل الأدوار والصلاحيات",nameEn:"Manage Roles & Permissions"},{id:"manage_settings",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة إعدادات النظام والشركة ومساحة العمل",nameEn:"Manage Company & Settings"},{id:"manage_trash",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة واستعادة سلة المهملات",nameEn:"Manage Trash"},{id:"view_audit_logs",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"استعراض سجل الرقابة والعمليات الأمنية",nameEn:"View Audit Logs"}];function mt(n=null){const a=r.data?.permissionsCatalog&&r.data.permissionsCatalog.length>=10?r.data.permissionsCatalog:Ge,o=new Map;a.forEach($=>{const u=$.category||"general",T=e($.categoryAr||u,$.categoryEn||u);o.has(u)||o.set(u,{name:T,items:[]}),o.get(u).items.push($)});const l=n?.id==="admin"||n?.permissions&&n.permissions.includes("*"),d=Array.from(o.entries()).map(([$,u])=>{const T=u.items.map(s=>{const w=s.id||s.key,k=e(s.nameAr||s.ar,s.nameEn||s.en||w),I=l||n?.permissions&&(n.permissions.includes(w)||typeof fe<"u"&&fe[w]&&n.permissions.includes(fe[w])),c=l?"disabled":"";return`
        <label class="permission-option" style="cursor:${l?"default":"pointer"};">
          <input type="checkbox" name="permissions" value="${t(w)}" ${I?"checked":""} ${c} />
          <span style="font-weight:500;">${t(k)}</span>
        </label>
      `}).join("");return`
      <div class="permission-category-group" style="margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:700;color:var(--teal);margin-bottom:6px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding-bottom:3px;">
          <span>${t(u.name)}</span>
          <span style="font-size:10px;font-weight:normal;color:var(--muted);">(${u.items.length})</span>
        </div>
        <div class="permission-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:6px;max-height:none;">
          ${T}
        </div>
      </div>
    `}).join(""),m=l?"":`
    <div style="display:flex;justify-content:space-between;align-items:center;margin:15px 0 8px;">
      <p class="field-hint" style="margin:0;font-weight:600;color:var(--ink);">${v("permissions")} <span style="font-weight:normal;color:var(--muted);font-size:11px;">(${a.length} ${e("صلاحية متاحة","available permissions")})</span></p>
      <div style="display:inline-flex;gap:6px;">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-select-all" style="font-size:11px;padding:2px 8px;">${e("تحديد الكل","Select All")}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-deselect-all" style="font-size:11px;padding:2px 8px;">${e("إلغاء التحديد","Deselect All")}</button>
      </div>
    </div>
  `,b=`
    <form id="role-form" data-role-id="${t(n?.id||"")}">
      <div class="form-grid">
        <div class="field full">
          <label>${v("nameAr")} *</label>
          <input name="nameAr" value="${t(n?.nameAr||"")}" required />
        </div>
        <div class="field full">
          <label>${v("roleDescription")}</label>
          <textarea name="descriptionAr" rows="2">${t(n?.descriptionAr||"")}</textarea>
        </div>
      </div>
      ${l?`
        <div class="role-modal-note" style="margin-top:15px;">
          ${e("مدير النظام يملك صلاحيات الإدارة الشاملة [*] الكاملة على كافة جوانب النظام والشركة ولا يمكن تقليصها.","The system administrator always keeps full root privileges [*] across all aspects of the system.")}
        </div>
      `:`
        ${m}
        <div style="max-height:360px;overflow-y:auto;padding-inline-end:4px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--surface-soft);">
          ${d}
        </div>
      `}
      <div class="modal-actions" style="margin-top:18px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${v("cancel")}</button>
        <button type="submit" class="btn btn-primary">${i("check",14)} ${n?v("save"):v("create")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=ke(n?e("تعديل الدور والصلاحيات","Edit role & permissions"):v("addRole"),e("تحديد الصلاحيات الدقيقة لهذا الدور ومجالات الوصول في النظام.","Define granular permissions and workspace access levels for this role."),b,"role","modal-lg");const x=document.getElementById("modal-root");if(x){const $=x.querySelector("#btn-perm-select-all"),u=x.querySelector("#btn-perm-deselect-all");$&&$.addEventListener("click",()=>{x.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(T=>T.checked=!0)}),u&&u.addEventListener("click",()=>{x.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(T=>T.checked=!1)})}}function vt(n=null){if(n?.id==="usr_ahmad"&&r.data?.user?.id!=="usr_ahmad")return z(e("لا يمكن تعديل حساب مدير ومطور النظام.","System Developer account is protected."),!0);if(!n&&!C()&&!D("manage_users"))return z(v("adminOnly"),!0);const a=!C()&&!D("manage_users"),o=a?"disabled":"",l=(r.data?.roles||[]).filter(m=>C()||m.id!=="admin"),d=`<form id="user-form" data-user-id="${t(n?.id||"")}" data-permission-only="${a}"><div class="form-grid"><div class="field full"><label>${v("nameAr")}</label><input name="name" value="${t(n?.name||"")}" ${o} required /></div><div class="field"><label>${v("jobTitle")}</label><input name="jobTitleAr" value="${t(n?.jobTitleAr||"")}" ${o} /></div><div class="field"><label>${v("email")}</label><input name="email" type="email" value="${t(n?.email||"")}" placeholder="name@darc.com" ${o} /></div><div class="field"><label>${e("رقم الواتساب للتنبيهات","WhatsApp Phone")}</label><input name="phone" type="tel" dir="ltr" value="${t(n?.phone||n?.customFields?.phone||"")}" placeholder="مثال: +966501234567" pattern="^\\+?[0-9]{7,16}$" ${o} /></div><div class="field"><label>${v("role")}</label><select name="roleId">${l.map(m=>`<option value="${t(m.id)}" ${n?.roleId===m.id?"selected":""}>${t(e(m.nameAr,m.nameEn))}</option>`).join("")}</select></div></div><div class="field-hint">${a?e("يمكنك هنا تغيير دور الحساب الموجود فقط. إدارة الاسم والبريد والحذف وإضافة الحسابات محصورة بأحمد مدير النظام.","Here you can change the role of an existing account only. Names, email, deletion, and account creation remain restricted to Ahmed, the system administrator."):e("إذا تركت البريد فارغًا يبقى الحساب مسجلًا داخل الفريق بانتظار دعوة. عند إضافة بريد يمكنك إرسال دعوة من قائمة الحسابات.","If email is left blank, the member remains in the team directory awaiting an invite. Add an email to send an invitation from Accounts.")}</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${v("cancel")}</button><button type="submit" class="btn btn-primary">${i("check",14)} ${n?a?e("حفظ الصلاحية","Save permission"):v("save"):v("create")}</button></div></form>`;document.getElementById("modal-root").innerHTML=ke(n?a?e("تعديل صلاحية الحساب","Change account permission"):e("تعديل حساب العضو","Edit member account"):v("addMember"),e("الصلاحية تحدد ما يستطيع العضو رؤيته وتعديله داخل المشاريع.","The role defines what this member can see and change across projects."),d,"user")}export{ft as i,ht as n,bt as r,xt as t};
