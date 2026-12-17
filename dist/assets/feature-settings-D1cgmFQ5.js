import{t as Ee}from"./rolldown-runtime-BQ-_32WO.js";import{$ as qe,A as ft,At as R,B as bt,Ct as te,H as e,I as _e,J as s,L as Le,Mt as l,Ot as ze,Q as Ye,R as C,St as H,Tt as yt,U as ye,Y as ht,Z as Be,_ as ve,bt as J,ct as n,d as j,et as Oe,f as Ue,g as $t,j as xt,k as wt,lt as He,m as Je,p as At,pt as kt,tt as St,ut as F,vt as X,wt as b,x as O,y as Ve,z as V}from"./core-events-BVge4c5E.js";var Zt=Ee({fetchAnalyticsData:()=>Xe,getDemoAnalyticsFallback:()=>Te,renderAnalyticsSection:()=>et}),Ke="darc_analytics_cache_v2",Et=3e4,M=null,Z=0,oe=null,we="";typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{M=null,Z=0,oe=null,we=""});try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(Ke);if(a){const t=JSON.parse(a);t&&t.data&&typeof t.data=="object"&&(M=t.data,Z=Number(t.ts)||0)}}}catch{}function Te(){const a={today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}};return{isDemo:!0,timeframes:a,stats:{totalVisits:1482,uniqueVisitors:628,activeSessions:14,timeframes:a,avgTimeSpentFormattedAr:"9 دقائق و 15 ثانية",avgTimeSpentFormattedEn:"9m 15s",healthScore:"100%",crashFreeRate:"99.9%",bounceRate:"11.8%",returnRate:"72.4%",edgeLatency:"24ms",avgEdgeLatencyMs:24,activeAnomaliesCount:0,totalAnomaliesLogged:1},countries:[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:652,percent:44},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:485,percent:32.7},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:148,percent:10},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:95,percent:6.4},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:58,percent:3.9},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:44,percent:3}],cities:[{name:"Dubai",visits:420},{name:"Riyadh",visits:310},{name:"Abu Dhabi",visits:232},{name:"Doha",visits:148},{name:"Jeddah",visits:125},{name:"Kuwait City",visits:95}],devices:{desktop:934,mobile:474,tablet:74},os:{macOS:680,Windows:490,iOS:212,Android:100},durations:{under1m:110,from1to5m:340,from5to15m:680,over15m:352},recentAnomalies:[{id:"anom_demo_01",type:"HighMemorySpike",severity:"medium",status:"resolved",titleAr:"ارتفاع مؤقت في استهلاك الذاكرة (HighMemorySpike)",titleEn:"Transient Memory Spike (HighMemorySpike)",detailAr:"ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.",detailEn:"Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.",city:"Dubai",countryCode:"AE",deviceType:"Desktop",ip:"198.51.100.42",timestamp:new Date(Date.now()-72e5).toISOString()}]}}function Qe(a){if(!a)return"null";try{return JSON.stringify({isDemo:!!a.isDemo,stats:a.stats,timeframes:a.timeframes,countries:a.countries,cities:a.cities,devices:a.devices,os:a.os,durations:a.durations,anomalies:(a.recentAnomalies||[]).map(t=>`${t.id}:${t.status}:${t.timestamp}`)})}catch{return String(Date.now())}}function We(){if(typeof document>"u"||l.view!=="settings"||l.settingsSection!=="analytics")return;const a=document.getElementById("analytics-dashboard-root");if(!a)return;const t=O(),o=t&&(!M||!M.isDemo)?Te():M&&!!M.isDemo===t?M:null,r=Qe(o);r===we&&a.dataset.loaded==="true"||(a.innerHTML=Ze(o,t,!1),a.dataset.loaded=o?"true":"false",we=r)}async function Xe(a=!1){const t=O(),o=Date.now(),r=M&&!!M.isDemo===t;return!a&&r&&o-Z<Et?M:(oe&&!a||(oe=j("/api/telemetry/analytics",{silent:!0}).then(d=>{if(d&&d.data){if(M=d.data,Z=Date.now(),!t&&!d.data.isDemo)try{typeof sessionStorage<"u"&&sessionStorage.setItem(Ke,JSON.stringify({ts:Z,data:d.data}))}catch{}We()}return M}).catch(d=>(console.warn("[Analytics] Failed to fetch remote analytics:",d),t&&(M=Te(),We()),M)).finally(()=>{oe=null})),oe)}function Tt(a){const t=Object.entries(a||{}).map(([r,d])=>[r,Number(d)||0]),o=t.reduce((r,[,d])=>r+d,0);return{total:o,items:t.map(([r,d])=>({key:r,count:d,percent:o>0?Math.round(d/o*100):0}))}}function Ze(a,t,o){const r=At(),d=Je(),c=a?.stats||{totalVisits:0,uniqueVisitors:0,activeSessions:0,avgTimeSpentFormattedAr:"0 ثانية",avgTimeSpentFormattedEn:"0s",healthScore:"100%",crashFreeRate:"100%",bounceRate:"0%",returnRate:"0%",edgeLatency:null,avgEdgeLatencyMs:0,activeAnomaliesCount:0,totalAnomaliesLogged:0},h=a?.timeframes||c?.timeframes||{today:{visits:0,uniqueVisitors:0,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:0,uniqueVisitors:0,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:0,uniqueVisitors:0,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:0,uniqueVisitors:0,labelAr:"هذا العام",labelEn:"This Year"}},$=Array.isArray(a?.countries)?a.countries:[],w=Array.isArray(a?.cities)?a.cities:[],y=Array.isArray(a?.recentAnomalies)?a.recentAnomalies:[],I=r.memoryMb||42.5,A=a?.devices||{desktop:0,mobile:0,tablet:0},k=(Number(A.desktop)||0)+(Number(A.mobile)||0)+(Number(A.tablet)||0),T=k>0?Math.round((Number(A.desktop)||0)/k*100):0,P=k>0?Math.round((Number(A.mobile)||0)/k*100):0,m=k>0?Math.max(0,100-T-P):0,x=Tt(a?.os||{}),i=[...x.items].sort((p,_)=>_.count-p.count),S=a?.durations||{under1m:0,from1to5m:0,from5to15m:0,over15m:0},u=(Number(S.under1m)||0)+(Number(S.from1to5m)||0)+(Number(S.from5to15m)||0)+(Number(S.over15m)||0),f=[{key:"under1m",labelAr:"أقل من دقيقة (زيارة سريعة)",labelEn:"Under 1 min",count:Number(S.under1m)||0},{key:"from1to5m",labelAr:"من 1 إلى 5 دقائق (مراجعة سريعة)",labelEn:"1 to 5 mins",count:Number(S.from1to5m)||0},{key:"from5to15m",labelAr:"من 5 إلى 15 دقيقة (عمل هندسي مركز)",labelEn:"5 to 15 mins",count:Number(S.from5to15m)||0},{key:"over15m",labelAr:"أكثر من 15 دقيقة (جلسات مطولة)",labelEn:"Over 15 mins",count:Number(S.over15m)||0}].map(p=>({...p,percent:u>0?Math.round(p.count/u*100):0})),D=Math.max(0,...f.map(p=>p.percent)),N=Number(c.avgEdgeLatencyMs)>0&&Number(c.avgEdgeLatencyMs)<1e4?Math.round(Number(c.avgEdgeLatencyMs)):d.rttMs&&d.rttMs<1e4?d.rttMs:null,v=N?`${N}ms`:t?c.edgeLatency||"24ms":e("قيد القياس","Measuring"),g=Z?new Date(Z).toLocaleTimeString(l.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"",E=[{key:"today",badge:"24h",tone:"mint",data:h.today,fallbackAr:"اليوم",fallbackEn:"Today"},{key:"thisWeek",badge:"7d",tone:"blue",data:h.thisWeek,fallbackAr:"هذا الأسبوع",fallbackEn:"This Week"},{key:"thisMonth",badge:"30d",tone:"amber",data:h.thisMonth,fallbackAr:"هذا الشهر",fallbackEn:"This Month"},{key:"thisYear",badge:"365d",tone:"purple",data:h.thisYear,fallbackAr:"هذا العام",fallbackEn:"This Year"}];return`
      ${t?`
        <div class="analytics-banner obs-demo-banner">
          <span class="obs-banner-icon">${n("chart",20)}</span>
          <div class="obs-banner-copy">
            <div class="obs-banner-title">
              ${e("بيئة العرض التجريبية — مؤشرات ورسوم بيانية محاكاة (Showcase Telemetry)","Demo Showcase Sandbox — Simulated Telemetry & Metrics")}
            </div>
            <div class="obs-banner-sub">
              ${e("الأرقام والإحصائيات المعروضة في هذا القسم هي نماذج محاكاة توضيحية لبيئة العرض ومفصولة تماماً عن الزيارات والبيانات الحقيقية للمنصة.","The metrics and statistics displayed here are high-fidelity showcase simulations completely isolated from real production traffic.")}
            </div>
          </div>
          <span class="obs-demo-pill">${e("بيانات محاكاة 100%","100% Mock Data")}</span>
        </div>
      `:""}

      <div class="obs-hero-header">
        <div class="obs-hero-copy">
          <div class="obs-title-row">
            <h2>${e("مراقبة الأداء، الزيارات الحقيقية وصحة الأجهزة","Live Observability, Traffic & Device Health")}</h2>
            <span class="obs-live-pill">
              ${H("active")} ${e("فلترة تكرار IP نشطة","IP Deduplication Active")}
            </span>
            ${g?`<span class="obs-sync-ts">${n("clock",11)} ${s(g)}</span>`:""}
          </div>
          <p>${e("لوحة مراقبة مؤسسية تقيس حركة الزوار الفريدين، مدة الجلسات الصافية، سرعة الاستجابة الحقيقية، واستقرار الأجهزة.","Enterprise telemetry measuring unique visitors, active dwell time, real edge RTT, and device resource stability.")}</p>
        </div>
        <div class="obs-hero-actions">
          <button type="button" class="btn btn-sm btn-soft obs-action-warn" data-action="test-anomaly-alert" title="${e("محاكاة رصد استهلاك زائد للموارد وإرسال إشعار فوري للتأكد من نظام الإنذار","Simulate resource anomaly and trigger instant alert notification")}">
            ${n("alert",13)} ${e("فحص إنذار الموارد","Test Anomaly")}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-analytics">
            ${n("refresh",13)} ${e("تحديث المؤشرات","Refresh Live")}
          </button>
        </div>
      </div>

      <!-- 0. Time-Sliced Visitor Analytics -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${n("clock",16)}</span>
              ${e("إحصائيات الدخول والزيارات حسب الفترات الزمنية","Time-Sliced Visitor Analytics")}
            </h3>
            <p class="obs-panel-sub">
              ${e("يتم احتساب عناوين IP الفريدة مرة واحدة فقط لكل فترة زمنية بدون تضخيم.","Unique visitor IPs are deduplicated strictly once per calendar window.")}
            </p>
          </div>
          <span class="obs-pill-subtle">
            ${n("check",12)} ${e("بيانات فعلية بدون تكرار","Strict Deduplication")}
          </span>
        </div>

        <div class="obs-timeframe-grid ${o?"is-loading":""}">
          ${E.map(p=>{const _=Number(p.data?.visits)||0,z=Number(p.data?.uniqueVisitors)||0,q=_>0?Math.min(100,Math.round(z/_*100)):0;return`
              <div class="obs-tf-card tone-${p.tone}">
                <div class="obs-tf-head">
                  <span class="obs-tf-label">${e(p.data?.labelAr||p.fallbackAr,p.data?.labelEn||p.fallbackEn)}</span>
                  <span class="obs-tf-badge tone-${p.tone}">${p.badge}</span>
                </div>
                <div class="obs-tf-metric-row">
                  <div class="obs-tf-value">${o?"—":_.toLocaleString()}</div>
                  <span class="obs-tf-unit">${e("زيارة","visits")}</span>
                </div>
                <div class="obs-tf-bar-track">
                  <div class="obs-tf-bar-fill tone-${p.tone}" style="width:${o?0:q}%;"></div>
                </div>
                <div class="obs-tf-sub">
                  <span>${n("user",12)}</span>
                  <span>${o?"—":z.toLocaleString()} ${e("IP فريد","Unique IPs")}</span>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>

      <!-- 1. Primary KPI Bento Grid -->
      <div class="obs-kpi-grid ${o?"is-loading":""}">
        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("إجمالي الزيارات المعتمدة","Verified Total Visits")}</span>
            <span class="analytics-kpi-icon teal">${n("user",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value">${o?"—":Math.max(Number(c.totalVisits)||0,Number(c.uniqueVisitors)||0,Number(h.today?.visits)||0).toLocaleString()}</div>
            <span class="obs-kpi-delta teal">${o?"":`${(Number(c.uniqueVisitors)||0).toLocaleString()} ${e("زائر فريد","uniques")}`}</span>
          </div>
          <div class="obs-kpi-foot live">
            ${H("active")} ${o?"—":Number(c.activeSessions)||0} ${e("جلسة نشطة الآن","live sessions right now")}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("متوسط مدة الزيارة الصافية","Avg Active Dwell Time")}</span>
            <span class="analytics-kpi-icon blue">${n("clock",14)}</span>
          </div>
          <div class="obs-kpi-value obs-kpi-value-sm">${o?"—":s(e(c.avgTimeSpentFormattedAr||"0 ثانية",c.avgTimeSpentFormattedEn||"0s"))}</div>
          <div class="obs-kpi-foot">
            ${e(`معدل الارتداد: ${c.bounceRate||"0%"}`,`Bounce Rate: ${c.bounceRate||"0%"}`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("مؤشر استقرار الأجهزة","Device Stability Score")}</span>
            <span class="analytics-kpi-icon green">${n("shield",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value green">${o?"—":s(c.healthScore||"100%")}</div>
            <span class="obs-kpi-delta green">${H("healthy")} ${s(c.crashFreeRate||"100%")} ${e("بدون أعطال","Crash-Free")}</span>
          </div>
          <div class="obs-kpi-foot">
            ${e(`ذاكرة جهازك: ${I} MB`,`This Device Heap: ${I} MB`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("زمن استجابة السحابة والعودة","Cloud RTT & Retention")}</span>
            <span class="analytics-kpi-icon amber">${n("trendingUp",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value" dir="ltr">${s(v)}</div>
            <span class="obs-kpi-delta teal">${s(c.returnRate||"0%")} ${e("معدل العودة","Return")}</span>
          </div>
          <div class="obs-kpi-foot">
            ${e("قياس حي عبر Cloudflare Edge Workers","Live Cloudflare Edge RTT telemetry")}
          </div>
        </div>
      </div>

      <!-- 2. Geo Traffic & Platform Breakdown -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${n("globe",16)}</span>
              ${e("التوزيع الجغرافي والمنصات (Cloudflare Edge)","Geographic & Platform Breakdown")}
            </h3>
            <p class="obs-panel-sub">
              ${e("تحديد الدول والمدن والأجهزة وأنظمة التشغيل تلقائياً من ترويسات الحافة السحابية.","Automatically attributed from Cloudflare Edge geolocation and session telemetry.")}
            </p>
          </div>
        </div>

        <div class="obs-geo-grid">
          <!-- Countries Column -->
          <div class="obs-countries-col">
            <div class="obs-subhead">${e("توزيع الزيارات حسب الدولة","Traffic by Country")}</div>
            ${$.length?`
              <div class="analytics-countries-list">
                ${$.map(p=>{const _=Math.min(100,Math.max(0,Number(p.percent)||0));return`
                    <div class="obs-country-row">
                      <div class="obs-country-top">
                        <span class="obs-country-name">
                          <span class="obs-country-code">${s(p.code||"GL")}</span>
                          <span>${s(e(p.nameAr||p.nameEn||"",p.nameEn||p.nameAr||""))}</span>
                        </span>
                        <span class="obs-country-val">${Number(p.visits||0).toLocaleString()} <small>(${_}%)</small></span>
                      </div>
                      <div class="obs-bar-track">
                        <div class="obs-bar-fill" style="width:${_}%;"></div>
                      </div>
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="obs-empty-inline">
                ${n("globe",18)}
                <span>${o?e("جاري تحميل بيانات الدول...","Loading geographic traffic..."):e("لا توجد زيارات جغرافية مسجلة في هذه الفترة بعد.","No geographic visits recorded in this window yet.")}</span>
              </div>
            `}
          </div>

          <!-- Cities, Devices, OS & Dwell Column -->
          <div class="obs-meta-box">
            <div class="obs-meta-block">
              <div class="obs-subhead">${e("أبرز المدن زيارة","Top Visiting Cities")}</div>
              ${w.length?`
                <div class="obs-city-chips">
                  ${w.map(p=>`
                    <span class="obs-city-chip">
                      ${n("pin",11)}
                      <span>${s(p.name||"")}</span>
                      <strong>${Number(p.visits||0).toLocaleString()}</strong>
                    </span>
                  `).join("")}
                </div>
              `:`<div class="obs-empty-muted">${e("لا توجد مدن مسجلة بعد","No city data recorded yet")}</div>`}
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("توزيع الأجهزة المستخدمة","Device Breakdown")}</div>
              <div class="obs-devices-grid">
                <div class="obs-device-card">
                  <div class="obs-device-icon">${n("grid",16)}</div>
                  <div class="obs-device-pct">${T}%</div>
                  <div class="obs-device-label">${e("سطح المكتب","Desktop")}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${n("phone",16)}</div>
                  <div class="obs-device-pct">${P}%</div>
                  <div class="obs-device-label">${e("الهواتف","Mobile")}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${n("layers",16)}</div>
                  <div class="obs-device-pct">${m}%</div>
                  <div class="obs-device-label">${e("الأجهزة اللوحية","Tablet")}</div>
                </div>
              </div>
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("أنظمة التشغيل","Operating Systems")}</div>
              ${i.length&&x.total>0?`
                <div class="obs-os-grid">
                  ${i.map(p=>`
                    <div class="obs-os-pill">
                      <span class="obs-os-name">${s(p.key)}</span>
                      <strong class="obs-os-pct">${p.percent}%</strong>
                    </div>
                  `).join("")}
                </div>
              `:`<div class="obs-empty-muted">${e("لا توجد بيانات أنظمة تشغيل بعد","No OS breakdown recorded yet")}</div>`}
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("توزيع وقت البقاء الفعلي","Active Dwell Distribution")}</div>
              <div class="obs-dwell-list">
                ${f.map(p=>`
                  <div class="obs-dwell-row ${p.percent>0&&p.percent===D?"is-top":""}">
                    <div class="obs-dwell-top">
                      <span>${e(p.labelAr,p.labelEn)}</span>
                      <strong>${p.percent}%</strong>
                    </div>
                    <div class="obs-bar-track sm">
                      <div class="obs-bar-fill" style="width:${p.percent}%;"></div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Resource Anomalies & Incident Bridge -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${n("shield",16)}</span>
              ${e("سجل تحسس الأخطاء واستهلاك الموارد الزائد","Resource Anomaly & Stability Log")}
            </h3>
            <p class="obs-panel-sub">
              ${e("يراقب استهلاك ذاكرة الـ Heap وتكرار الأخطاء والضغط المفاجئ ويرسل تنبيهات فورية للإدارة.","Monitors heap memory spikes, error bursts, and CPU long tasks with automated alerting.")}
            </p>
          </div>
          <div class="obs-panel-actions">
            <button type="button" class="btn btn-xs btn-primary" data-action="goto-diagnostics">
              ${n("bug",13)} <span>${e("مستكشف حوادث المستخدمين","User Incident Explorer")}</span> ${n(l.lang==="ar"?"arrowLeft":"arrow",12)}
            </button>
            <span class="status-badge ${y.some(p=>p.status==="active")?"urgent":"done"}">
              ${y.some(p=>p.status==="active")?e("حالات تستدعي المتابعة","Active Anomalies"):e("أداء مثالي ومستقر","Optimal Performance")}
            </span>
          </div>
        </div>

        <div class="analytics-anomalies-list">
          ${y.length?y.map(p=>`
            <div class="analytics-anomaly-card ${p.status==="active"?"is-active":""}">
              <span class="obs-anom-icon ${p.status==="active"?"is-active":"is-resolved"}">
                ${p.status==="active"?n("alert",18):n("success",18)}
              </span>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <strong style="font-size:13px;color:${p.status==="active"?"var(--red)":"var(--ink)"};">${s(e(p.titleAr||p.type||"",p.titleEn||p.type||""))}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    ${p.ip?`<span class="obs-mono-chip" dir="ltr">${s(p.ip)}</span>`:""}
                    <span style="font-size:11px;color:var(--muted);">${p.timestamp&&!isNaN(new Date(p.timestamp).getTime())?new Date(p.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"—"}</span>
                  </div>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);line-height:1.5;">${s(e(p.detailAr||p.descriptionAr||"",p.detailEn||p.descriptionEn||""))}</p>
                <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:11px;color:var(--muted);flex-wrap:wrap;">
                  ${p.city||p.countryCode?`<span style="display:inline-flex;align-items:center;gap:4px;">${n("pin",11)} ${s([p.city,p.countryCode].filter(Boolean).join(", "))}</span>`:""}
                  ${p.deviceType?`<span style="display:inline-flex;align-items:center;gap:4px;">${n("grid",11)} ${s(p.deviceType)}</span>`:""}
                  <span style="font-weight:600;color:${p.status==="active"?"var(--red)":"var(--mint-strong)"};">${p.status==="active"?e("قيد التدخل الوقائي","Mitigating"):e("تمت المعالجة","Resolved")}</span>
                </div>
              </div>
            </div>
          `).join(""):`
            <div class="obs-empty-inline">
              ${n("success",18)}
              <span>${e("لا توجد أي أخطاء أو استهلاك موارد زائد مسجل حالياً. النظام يعمل بأقصى كفاءة.","No abnormal resource consumption recorded. System operating at peak efficiency.")}</span>
            </div>
          `}
        </div>
      </div>
  `}function et(){const a=O(),t=M&&!!M.isDemo===a,o=a?t?M:Te():t?M:null;return Xe(!1),we=Qe(o),`
    <section class="setting-section analytics-section obs-enterprise" id="analytics-dashboard-root" data-loaded="${o?"true":"false"}">
      ${Ze(o,a,!o&&!a)}
    </section>
  `}var ea=Ee({fetchDiagnosticsData:()=>at,renderDiagnosticsSection:()=>it,setDiagnosticsServiceFilter:()=>Pt,setDiagnosticsSeverityFilter:()=>Lt,setDiagnosticsStatusFilter:()=>Ct,setDiagnosticsUserFilter:()=>_t}),tt="darc_diagnostics_cache_v2",Dt=25e3,U=null,he=0,re=null,G="all",Y="all",Q="all",pe="all";typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{U=null,he=0,re=null,G="all",Y="all",Q="all",pe="all"});try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(tt);if(a){const t=JSON.parse(a);t&&t.data&&typeof t.data=="object"&&(U=t.data,he=Number(t.ts)||0)}}}catch{}function It(){if(typeof document>"u"||l.view!=="settings"||l.settingsSection!=="diagnostics")return;const a=document.getElementById("diagnostics-dashboard");a&&(a.innerHTML=st())}async function at(a=!1){const t=O(),o=Date.now(),r=U&&!!U.isDemo===t;return $t().then(d=>{if(d&&typeof document<"u"&&l.view==="settings"&&l.settingsSection==="diagnostics"){const c=document.getElementById("diag-rtt-badge");c&&(c.textContent=`(${d}ms RTT)`)}}).catch(()=>{}),!a&&r&&o-he<Dt?U:(re&&!a||(re=j("/api/telemetry/incidents",{silent:!0}).then(d=>{if(d&&(Array.isArray(d.users)||Array.isArray(d.incidents))){if(U={...d,isDemo:!!(d.isDemo??t)},he=Date.now(),!t&&!d.isDemo)try{typeof sessionStorage<"u"&&sessionStorage.setItem(tt,JSON.stringify({ts:he,data:U}))}catch{}It()}return U}).catch(d=>(console.warn("[Diagnostics] Failed to fetch incidents:",d),U)).finally(()=>{re=null})),re)}function _t(a){G=a||"all"}function Lt(a){Y=a||"all"}function Ct(a){Q=a||"all"}function Pt(a){pe=a||"all"}function Rt(a=""){const t=String(a).toLowerCase();return t.includes("http")||t.includes("api")?"cat-http":t.includes("nav")?"cat-nav":t.includes("ui")||t.includes("click")||t.includes("drop")?"cat-ui":t.includes("ws")||t.includes("socket")||t.includes("realtime")?"cat-ws":t.includes("err")?"cat-err":t.includes("warn")?"cat-warn":"cat-ui"}function Mt(a){const t=Number(a?.latencyMs);if(Number.isFinite(t)&&t>0&&t<3e3)return Math.round(t);const o=Je();return o?.rttMs&&o.rttMs>0&&o.rttMs<1e4?Math.round(o.rttMs):null}function Nt(a){return a?!!(a.isDemo===!0||String(a.id||"").startsWith("inc_darc_")||String(a.userId||"").startsWith("usr_demo")||String(a.userEmail||"").endsWith("@darc.demo")):!1}function st(){const a=O(),t=U&&!!U.isDemo===a?U:null;let o=Array.isArray(t?.users)?[...t.users]:[];a?(o=o.filter(i=>i.userId&&String(i.userId).startsWith("usr_demo")),!o.length&&l.data?.users&&(o=l.data.users.filter(i=>i.id&&String(i.id).startsWith("usr_demo")).map(i=>({userId:i.id,name:i.name,nameEn:i.nameEn||i.name,email:i.email,role:i.jobTitleAr||(i.roleId==="admin"?"مدير النظام (عرض تجريبي)":i.roleId||"عضو فريق"),avatarColor:i.avatarColor||"#0d6269",isRealAccount:!1,status:i.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})))):(o=o.filter(i=>!String(i.userId||"").startsWith("usr_demo")&&!String(i.email||"").endsWith("@darc.demo")),!o.length&&l.data?.users&&l.data.users.length&&(o=l.data.users.map(i=>({userId:i.id,name:i.name,nameEn:i.nameEn||i.name,email:i.email,role:i.jobTitleAr||(i.roleId==="admin"?"مدير النظام":i.roleId||"عضو فريق"),avatarColor:i.avatarColor||"#0d6269",isRealAccount:!0,status:i.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]}))));let r=Array.isArray(t?.incidents)?[...t.incidents]:[];a?r=r.filter(i=>i.userId&&String(i.userId).startsWith("usr_demo")):r=r.filter(i=>!Nt(i));const d=r.filter(i=>i.status!=="resolved").length,c=r.filter(i=>i.status==="resolved").length,h=a?!0:!!(t?.stats?.emailAlertsConfigured??!0),$={totalIncidents:t?.stats?Math.max(0,Number(t.stats.totalIncidents??r.length)):r.length,activeIncidents:t?.stats?Math.max(0,Number(t.stats.activeIncidents??d)):d,resolvedIncidents:t?.stats?Math.max(0,Number(t.stats.resolvedIncidents??c)):c,totalUsersMonitored:o.length||(t?.stats?.totalUsersMonitored??0),alertEmailRecipient:t?.stats?.alertEmailRecipient||(a?"demo-alerts@darc.demo":"admin@darc-design.bond")},w=Array.from(new Set(r.map(i=>String(i.service||(i.origin==="backend_worker"?"backend":"frontend")).toLowerCase()).filter(Boolean))).sort();let y=r;G!=="all"&&(y=y.filter(i=>i.userId===G||i.affectedUsers?.includes(G))),Y!=="all"&&(y=y.filter(i=>i.severity===Y)),Q!=="all"&&(y=y.filter(i=>i.status===Q)),pe!=="all"&&(y=y.filter(i=>String(i.service||(i.origin==="backend_worker"?"backend":"frontend")).toLowerCase()===pe));const I=o.find(i=>i.userId===G),A=typeof Ve=="function"?Ve():{connected:!1},k=Mt(A),T=typeof Ue=="function"?Ue().length:0,P=typeof navigator<"u"?navigator.onLine:!0,m=P?A.connected?e("متصل ومستقر","Connected"):A.hibernating?e("في وضع التوفير (خامل)","Hibernating"):e("متصل عبر HTTP","API Ready"):e("غير متصل (أوفلاين)","Offline"),x=P?A.connected?"var(--mint-strong)":"var(--teal)":"var(--amber)";return`
      ${a?`
        <div class="diag-banner">
          <span style="color:var(--teal);display:flex;align-items:center;">${n("settings",22)}</span>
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
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h2 style="margin:0;font-size:18px;font-weight:700;">
              ${e("مركز تشخيص الأعطال وحوادث المستخدمين","Error Diagnostics & User Incident Center")}
            </h2>
            <span class="obs-live-pill">
              ${H("active")} ${e("تغطية شاملة لكافة الخدمات","Full-Site Capture Active")}
            </span>
          </div>
          <p style="margin:6px 0 0;font-size:13px;color:var(--muted);max-width:760px;line-height:1.5;">
            ${e("نظام مراقبة أداء وتتبع أخطاء متقدم يجمع بين تقارير تتبع الكود (Stack Traces)، بصمة الخطأ، خطوات المستخدم (5D Flight Recorder)، وحالة الشبكة الحقيقية.","Enterprise incident intelligence with normalized error fingerprinting, automated runbook diagnoses, 5D flight recorder breadcrumbs, and real-time RTT telemetry.")}
          </p>
        </div>

        <div class="diag-header-actions">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-diagnostic-email" style="color:var(--teal);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("اختبار وصول رسائل التنبيه إلى بريد الإدارة","Send test alert email to admin recipient")}">
            ${n("mail",13)} ${e("اختبار بريد التنبيه","Test Email Alert")}
          </button>
          <button type="button" class="btn btn-sm btn-soft" data-action="test-incident-simulate" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("محاكاة رصد خطأ تشغيلي كامل مع خطوات المستخدم وإرسال إيميل تنبيه فوري","Simulate complete runtime error with breadcrumbs and trigger admin email alert")}">
            ${n("alert",13)} ${e("محاكاة حادث","Simulate Error")}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-diagnostics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${n("refresh",13)} ${e("تحديث السجل","Refresh")}
          </button>
        </div>
      </div>

      <!-- 2. Status & Metric Summary Badges -->
      <div class="diag-metrics-grid">
        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("إجمالي الحوادث المسجلة","Total Incidents")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--ink);margin:4px 0;font-variant-numeric:tabular-nums;">${$.totalIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("موثقة بالكامل ببصمات فريدة","Fingerprint grouped with stack traces")}</div>
        </div>

        <div class="diag-metric-card ${$.activeIncidents>0?"is-active-warning":""}">
          <div style="font-size:11px;color:${$.activeIncidents>0?"var(--red)":"var(--muted)"};font-weight:600;">${e("حوادث نشطة بحاجة لمتابعة","Active / Unresolved")}</div>
          <div style="font-size:22px;font-weight:800;color:${$.activeIncidents>0?"var(--red)":"var(--teal)"};margin:4px 0;font-variant-numeric:tabular-nums;">${$.activeIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${$.activeIncidents>0?`${H("warning")} ${e("تستدعي تدخل هندسي","Requires engineering fix")}`:`${H("healthy")} ${e("لا توجد حوادث نشطة","Zero active incidents")}`}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("حسابات الفريق المراقبة","Monitored Users")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--teal);margin:4px 0;font-variant-numeric:tabular-nums;">${$.totalUsersMonitored} <span style="font-size:13px;font-weight:600;">${e("مستخدمين","Users")}</span></div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("تغطية شاملة لكل جلسة ومصادقة","Continuous per-session telemetry")}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("نظام التنبيهات البريدية","Email Alert System")}</div>
          <div style="font-size:13px;font-weight:700;color:${h?"var(--mint-strong)":"var(--red)"};margin:6px 0;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${a?n("flask",14):h?n("check",14):n("close",14)}</span>
            ${a?e("محاكاة الساندبوكس","Sandbox Simulation"):h?e("مفعّل ويرسل تلقائياً","Active & Auto-Dispatched"):e("غير مهيّأ على الخادم","Not Configured")}
          </div>
          <div style="font-size:11px;color:var(--muted);font-family:var(--font-mono);overflow:hidden;text-overflow:ellipsis;" dir="ltr">${s($.alertEmailRecipient)}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("المزامنة الفورية وزمن الاستجابة","Live Sync & API RTT")}</div>
          <div style="font-size:13px;font-weight:700;color:${x};margin:6px 0;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="column-dot ${P?"green":"amber"}"></span>
            <span>${m}</span>
            <span id="diag-rtt-badge" style="font-size:11px;color:var(--muted);font-weight:600;font-family:var(--font-mono);" dir="ltr">
              ${k?`(${k}ms RTT)`:""}
            </span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">
            ${T>0?`<span style="color:var(--amber);font-weight:600;">${T} ${e("معلقة بالإرسال","outbox pending")}</span>`:`${H("healthy")} ${e("قائمة الإرسال خالية ومحدثة","Outbox empty & synced")}`}
          </div>
        </div>
      </div>

      <!-- 3. User Explorer Grid -->
      <div style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${n("users",14)}</span> ${e("حالة واستقرار حسابات المستخدمين (انقر للفلترة السريعة):","User Health & Incidents (Click to Filter):")}
          </h3>
          ${G!=="all"?`
            <button type="button" class="btn btn-xs btn-soft" data-action="clear-diagnostics-user-filter" style="font-size:11px;">
              ${e("إلغاء الفلترة وعرض الجميع","Clear Filter & Show All")}
            </button>
          `:""}
        </div>

        <div class="diag-users-grid">
          <div
            class="diag-user-card user-diag-card ${G==="all"?"is-active":""}"
            data-action="filter-diagnostics-user"
            data-user-id="all"
          >
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${n("globe",18)}</span>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);">${e("جميع المستخدمين","All Users")}</div>
                <div style="font-size:11px;color:var(--muted);">${r.length} ${e("حوادث","records")}</div>
              </div>
            </div>
          </div>

          ${o.map(i=>{const S=G===i.userId,u=(i.activeIncidents||0)>0,f=(l.data?.users||[]).find(p=>p.id===i.userId),D=e(i.name||f?.name||"",i.nameEn||f?.nameEn||i.name||""),N=(D||"US").trim().split(/\s+/).slice(0,2).map(p=>p[0]||"").join("").toUpperCase()||D.slice(0,2).toUpperCase(),v=/^#[0-9a-f]{3,8}$/i.test(i.avatarColor||f?.avatarColor||"")?i.avatarColor||f?.avatarColor:"#0d6269",g=i.avatarUrl||f?.avatarUrl||"",E=g&&kt(g)?g:"";return`
              <div
                class="diag-user-card user-diag-card ${S?"is-active":""}"
                data-action="filter-diagnostics-user"
                data-user-id="${s(i.userId)}"
                title="${e("انقر لعرض الحوادث الخاصة بهذا المستخدم فقط","Click to view only incidents for this user")}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${E?"transparent":v};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;overflow:hidden;border:1px solid rgba(13,98,105,0.18);">
                    ${E?`<img src="${s(E)}" alt="${s(D)}" loading="lazy" decoding="async" data-bg="${s(v)}" data-initials="${s(N)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`:s(N)}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${s(D)}
                      </div>
                      ${i.isRealAccount?`
                        <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.25);font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
                          ${H("active")} ${e("مفعل","Active")}
                        </span>
                      `:""}
                    </div>
                    <div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s(i.email||"")}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
                      <span class="status-badge ${u?"urgent":"done"}" style="font-size:9px;padding:1px 6px;">
                        ${u?e(`${i.activeIncidents} حادث نشط`,`${i.activeIncidents} Active`):e("مستقر (0 أعطال)","Healthy (0 errors)")}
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
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div style="font-size:12px;font-weight:600;color:var(--muted);">${e("تصفية حسب:","Filter by:")}</div>

          <select id="diag-severity-filter" data-action="filter-diagnostics-severity" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${Y==="all"?"selected":""}>${e("جميع مستويات الخطورة","All Severities")}</option>
            <option value="critical" ${Y==="critical"?"selected":""}>${e("حرجة (Critical)","Critical")}</option>
            <option value="high" ${Y==="high"?"selected":""}>${e("مرتفعة (High)","High")}</option>
            <option value="medium" ${Y==="medium"?"selected":""}>${e("متوسطة (Medium)","Medium")}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${Q==="all"?"selected":""}>${e("جميع الحالات","All Statuses")}</option>
            <option value="active" ${Q==="active"?"selected":""}>${e("نشطة قيد المعالجة","Active")}</option>
            <option value="resolved" ${Q==="resolved"?"selected":""}>${e("تم حلها بنجاح","Resolved")}</option>
          </select>

          <select id="diag-service-filter" data-action="filter-diagnostics-service" class="input input-sm" style="font-size:11px;min-width:130px;height:32px;">
            <option value="all" ${pe==="all"?"selected":""}>${e("جميع الخدمات","All Services")}</option>
            ${w.map(i=>`<option value="${s(i)}" ${pe===i?"selected":""}>${s(i)}</option>`).join("")}
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${e(`عرض ${y.length} حادث مسجل`,`Showing ${y.length} incidents`)}
          ${I?` (${e("للمستخدم:","for user:")} <strong>${s(I.name)}</strong>)`:""}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${y.length?y.map(i=>{const S=i.severity==="critical",u=i.status==="resolved",f=i.occurrences||1,D=i.affectedUsers&&i.affectedUsers.length||1,N=i.origin==="backend_worker"?"Backend Server":"Frontend Client",v=i.service||(i.origin==="backend_worker"?"backend":"frontend"),g=i.endpoint||(i.method&&i.route?`${i.method} ${i.route}`:i.route||""),E=JSON.stringify({incidentId:i.id,fingerprint:i.fingerprint||null,service:v,origin:i.origin||"frontend_client",endpoint:g||null,httpStatus:i.httpStatus||null,requestId:i.requestId||null,occurrences:f,affectedUsersCount:D,timestamp:i.timestamp,user:{id:i.userId,name:i.userName,email:i.userEmail,role:i.userRole},client:{device:i.deviceType,browser:i.browser,os:i.os,resolution:i.screenResolution,viewport:i.viewport||null,memoryMb:i.memoryMb,ip:i.ip,location:`${i.city||""}, ${i.country||""}`},error:{type:i.errorType,message:i.errorMessage,stack:i.stackTrace},breadcrumbs:i.breadcrumbs,suggestedFix:i.suggestedSolution},null,2);return`
            <article class="diag-incident-card ${S?"is-critical":i.severity==="high"?"is-warning":""}">
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;color:${u?"#10b981":S?"#ef4444":"#f59e0b"};">${u?n("success",22):S?n("alert",22):n("warning",22)}</span>
                  <div>
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${u?"var(--ink)":S?"var(--red)":"var(--amber-strong)"};">
                        ${s(e(i.titleAr||i.errorType||"",i.titleEn||i.errorType||""))}
                      </h4>
                      <span class="status-badge ${S?"urgent":i.severity==="high"?"in-review":"done"}" style="font-size:10px;">
                        ${s(String(i.severity||"high").toUpperCase())}
                      </span>
                      <span class="diag-tag-service">${s(v)}</span>
                      <span class="diag-tag-origin">${s(N)}</span>
                      ${i.httpStatus?`<span class="diag-tag-http">HTTP ${s(String(i.httpStatus))}</span>`:""}
                      <span class="diag-tag-id">${s(i.id||"")}</span>
                      ${f>1?`
                        <span class="badge" style="background:rgba(239,68,68,0.12);color:var(--red);border:1px solid rgba(239,68,68,0.25);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${n("alert",11)} ${e(`تكرر ${f} مرات`,`${f} occurrences`)}
                        </span>
                      `:""}
                      ${D>1?`
                        <span class="badge" style="background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.2);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${n("users",11)} ${e(`${D} مستخدمين`,`${D} users`)}
                        </span>
                      `:""}
                    </div>

                    <!-- User and Geo summary -->
                    <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:12px;color:var(--muted);flex-wrap:wrap;">
                      <span style="display:flex;align-items:center;gap:5px;">
                        <span style="width:18px;height:18px;border-radius:50%;background:${/^#[0-9a-f]{3,8}$/i.test(i.avatarColor||"")?i.avatarColor:"#0d6269"};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;">
                          ${s(i.userName?.slice(0,2)||"US")}
                        </span>
                        <strong style="color:var(--ink);">${s(i.userName||"System")}</strong>
                        ${i.userEmail?`(${s(i.userEmail)})`:""}
                      </span>
                      ${i.city||i.country||i.ip?`
                        <span>·</span>
                        <span style="display:inline-flex;align-items:center;gap:4px;">${n("pin",12)} ${s([i.city,i.country].filter(Boolean).join(", "))}${i.ip?` (${s(i.ip)})`:""}</span>
                      `:""}
                      <span>·</span>
                      <span style="display:inline-flex;align-items:center;gap:4px;">${n("clock",12)} ${i.timestamp&&!isNaN(new Date(i.timestamp).getTime())?new Date(i.timestamp).toLocaleString(l.lang==="ar"?"ar-AE":"en-US"):"—"}</span>
                    </div>
                  </div>
                </div>

                <!-- Resolve & Actions -->
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${u?`
                    <span class="status-badge done" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                      ${n("check",12)} ${e("تمت المعالجة","Resolved")}
                    </span>
                  `:`
                    <button type="button" class="btn btn-sm btn-primary" data-action="resolve-diagnostic-incident" data-incident-id="${s(i.id)}" style="font-size:11px;display:flex;align-items:center;gap:5px;">
                      ${n("check",13)} ${e("تحديد كمعالج","Mark Resolved")}
                    </button>
                  `}
                  <button type="button" class="btn btn-sm btn-soft" data-action="copy-debug-bundle" data-bundle="${s(E)}" style="font-size:11px;display:flex;align-items:center;gap:5px;" title="${e("نسخ كامل التقرير الفني لحل المشكلة فوراً","Copy complete technical debug bundle to clipboard")}">
                    ${n("copy",13)} ${e("نسخ التقرير","Copy Debug")}
                  </button>
                </div>
              </div>

              <!-- Technical Environment Specs Matrix -->
              <div class="diag-specs-grid" dir="ltr" style="text-align:left;">
                <div><span style="color:var(--muted);">${e("نظام التشغيل:","OS:")}</span> <strong>${s(i.os||"Unknown")}</strong></div>
                <div><span style="color:var(--muted);">${e("المتصفح:","Browser:")}</span> <strong>${s(i.browser||"Unknown")}</strong></div>
                <div><span style="color:var(--muted);">${e("الجهاز / الشاشة:","Device / Viewport:")}</span> <strong>${s(i.deviceType||"Desktop")}${i.viewport?` · ${s(i.viewport)}`:i.screenResolution?` · ${s(i.screenResolution)}`:""}</strong></div>
                <div><span style="color:var(--muted);">${e("ذاكرة الـ Heap:","Memory:")}</span> <strong style="color:${(i.memoryMb||0)>130?"var(--red)":"var(--teal)"};">${s(String(i.memoryMb??0))} MB</strong></div>
                <div><span style="color:var(--muted);">${e("المسار / نقطة النهاية:","Route / Endpoint:")}</span> <strong style="color:var(--teal);font-family:var(--font-mono);">${s(g||i.currentView||"#dashboard")}</strong></div>
                ${i.requestId?`<div><span style="color:var(--muted);">Request ID:</span> <strong style="font-family:var(--font-mono);">${s(i.requestId)}</strong></div>`:""}
              </div>

              <!-- Error Message & Stack Trace -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${n("search",14)}</span> ${e("الخطأ وموقع الاستثناء البرمجي (Stack Trace):","Error Message & Call Stack:")}
                </div>
                <div class="diag-code-box">
                  <div style="color:#ef4444;font-weight:700;margin-bottom:8px;">${s(i.errorMessage||"")}</div>
                  <pre style="margin:0;color:#94a3b8;font-size:11px;line-height:1.5;white-space:pre-wrap;word-break:break-all;">${s(i.stackTrace||"")}</pre>
                </div>
              </div>

              <!-- User 5D Flight Recorder Timeline -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${n("footprint",14)}</span> ${e("تسلسل خطوات المستخدم قبل الخطأ (5D Flight Recorder):","Step-by-Step Flight Recorder Timeline:")}
                </div>
                <div class="diag-timeline">
                  ${(i.breadcrumbs||[]).length?i.breadcrumbs.map(p=>{const _=Rt(p.category);return`
                      <div class="diag-timeline-item ${_}">
                        <span class="diag-badge-category ${_}">[${s(p.category||"action")}]</span>
                        <span style="font-family:var(--font-mono);color:var(--muted);font-size:11px;">[${s(p.time||"")}]</span>
                        <span style="flex:1;">${s(p.message||"")}</span>
                      </div>
                    `}).join(""):`
                    <div style="font-size:12px;color:var(--muted);">${e("لا توجد خطوات سابقة مسجلة.","No prior breadcrumbs recorded.")}</div>
                  `}
                </div>
              </div>

              <!-- Suggested Automated Resolution (Runbook Engine) -->
              <div class="diag-solution-box">
                <div style="font-size:12px;font-weight:700;color:var(--mint-strong);margin-bottom:4px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${n("bulb",14)}</span> ${e("التشخيص التلقائي والحل الهندسي المقترح (Runbook Engine):","Automated Diagnosis & Runbook Recommendation:")}
                </div>
                <div style="font-size:12px;color:var(--ink);line-height:1.6;">
                  ${s(i.suggestedSolution||e("تحقق من صحة الكود ومسارات المعالجة.","Review code handling and request payload."))}
                </div>
              </div>

              <!-- Email Dispatch Status Receipt -->
              <div class="diag-footer-receipt">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;">${n("mail",13)}</span>
                  <span>${e("حالة بريد التنبيه للإدارة:","Admin Alert Email:")}</span>
                  <strong style="color:var(--teal);">${a?e("محاكاة الساندبوكس","Simulated Sandbox"):i.emailAlert?.status==="delivered"?e("تم التسليم للبريد بنجاح","Delivered"):e("مسجل على الخادم","Logged on Server")}</strong>
                  <span style="font-family:var(--font-mono);" dir="ltr">(${s(a?"demo-alerts@darc.demo":i.emailAlert?.deliveredTo||$.alertEmailRecipient)})</span>
                </div>
                <div>
                  ${u?e(`معالج بواسطة: ${s(i.resolvedBy||"Admin")}`,`Resolved by: ${s(i.resolvedBy||"Admin")}`):e("قيد المتابعة الهندسية","Awaiting resolution")}
                </div>
              </div>
            </article>
          `}).join(""):`
          <div style="text-align:center;padding:40px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:12px;">
            <div style="color:var(--teal);margin-bottom:8px;display:flex;justify-content:center;">${n("celebrate",36)}</div>
            <h4 style="margin:8px 0 4px;font-size:15px;font-weight:700;color:var(--ink);">${e("لا توجد أي حوادث مسجلة تطابق التصفية الحالية","No Incidents Recorded")}</h4>
            <p style="margin:0;font-size:12px;color:var(--muted);">${e("جميع خدمات المنصة وأجهزة المستخدمين تعمل باستقرار تام بدون أخطاء.","All workspace services and user sessions are operating cleanly with zero errors.")}</p>
          </div>
        `}
      </div>
  `}function it(){return at(!1),`
    <section class="setting-section diag-section" id="diagnostics-dashboard">
      ${st()}
    </section>
  `}var me=Object.freeze({HOLD_LATCH_MS:3500,CACHE_TTL_MS:18e4,POLL_INTERVAL_MS:4e3,MAX_RUNS_DISPLAY:5}),le=null,Ge=0,Ce=!1,be=null;function De(){return`darc_vault_${Date.now().toString(36)}_${Math.random().toString(36).substring(2,9)}`}async function nt(a=!1){const t=Date.now();if(le&&!a&&t-Ge<me.CACHE_TTL_MS)return{data:le,error:null};Ce=!0,be=null;const o=De();try{ve("vault","Fetching vault backups ledger from API",{traceId:o,force:a});const r=await j("/api/vault/backups"+(a?"?force=true":""),{headers:{"x-darc-trace-id":o}});return r&&r.backups&&(le=r,Ge=t,be=null),{data:le,error:null}}catch(r){return console.warn("[VaultService] Failed to fetch vault backups:",r),be=r.message||e("فشل في جلب النسخ الاحتياطية من الخزنة","Failed to retrieve backups from vault"),ve("vault","Fetch error: "+(r.message||"unknown"),{traceId:o}),{data:le,error:be}}finally{Ce=!1}}async function je(){const a=De();try{return(await j("/api/vault/runs",{headers:{"x-darc-trace-id":a},silent:!0}))?.runs||[]}catch(t){return console.warn("[VaultService] Failed to fetch workflow runs:",t),[]}}async function zt(){const a=De();return ve("vault","Triggering instant encrypted backup dispatch",{traceId:a}),await j("/api/vault/backup-now",{method:"POST",headers:{"x-darc-trace-id":a}})}async function Bt({backupFilename:a="latest",dryRun:t=!0,confirmationPhrase:o=""}){const r=De();return ve("vault","Dispatching disaster recovery workflow",{traceId:r,backupFilename:a,dryRun:t,isReal:!t}),await j("/api/vault/restore",{method:"POST",headers:{"x-darc-trace-id":r},body:JSON.stringify({backupFilename:a,dryRun:!!t,confirmationPhrase:o})})}function ee(){return{cachedVault:le,isLoading:Ce,vaultError:be}}async function jt(a){if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(a),!0}catch{}if(typeof document<"u"){const t=document.createElement("textarea");t.value=a,t.style.position="fixed",t.style.left="-999999px",t.style.top="-999999px",document.body.appendChild(t),t.focus(),t.select();try{return document.execCommand("copy"),t.remove(),!0}catch{return t.remove(),!1}}return!1}var ta=Ee({attachVaultEvents:()=>se,fetchVaultData:()=>Ae,openRestoreWizardModal:()=>Re,renderVaultSection:()=>ot}),W=null,$e=0,ae=[],K=null;function Pe(a){const t=Be(a,{includeSeconds:!1});return!t||t.date==="—"?{date:"—",time:"",full:"—"}:t}async function Ae(a=!1){const t=await nt(a);return t.data&&je().then(o=>{ae=o.slice(0,me.MAX_RUNS_DISPLAY);const r=document.getElementById("vault-runs-ledger");r&&(r.innerHTML=Ie(ae))}),t.data}function ot(){const a=O(),{cachedVault:t,isLoading:o}=ee();return!t&&!o&&Ae().then(()=>{const r=document.getElementById("vault-content-area");if(r){const d=ee();r.innerHTML=ue(a,d.cachedVault,d.vaultError,d.isLoading),se()}}).catch(r=>{const d=document.getElementById("vault-content-area");if(d){const c=ee();d.innerHTML=ue(a,c.cachedVault,r?.message||c.vaultError,!1),se()}}),`
    <section class="setting-section settings-vault-wrap" id="vault-content-area">
      ${ue(a,t,null,o)}
    </section>
  `}function Ie(a){return!a||a.length===0?`
      <div class="vault-empty-state">
        ${n("clock",18)}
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
          ${a.map(t=>{const o=t.conclusion==="success",r=t.conclusion==="failure",d=t.status==="in_progress"||t.status==="queued",c=Pe(t.createdAt);let h="";d?h=`
                <span class="status-badge progress">
                  ${H("warning")} ${e("قيد التنفيذ","In Progress")}
                </span>
              `:o?h=`
                <span class="status-badge done">
                  ${n("check",11)} ${e("مكتمل","Completed")}
                </span>
              `:r?h=`
                <span class="status-badge blocked">
                  ${n("alert",11)} ${e("تعثر","Failed")}
                </span>
              `:h=`<span class="status-badge">${s(t.status||"—")}</span>`;const $=t.name==="Daily Encrypted Database Backup to Google Drive"?e("النسخ السحابي اليومي المشفر لقاعدة البيانات","Daily Encrypted Database Backup to Cloud Vault"):s(t.name||e("مهمة نظام سحابية","Cloud System Task")),w=t.event==="workflow_dispatch"?e("تشغيل يدوي","Manual"):t.event==="schedule"?e("مجدول تلقائياً","Scheduled"):s(t.event||e("مجدول تلقائياً","Scheduled")),y=t.htmlUrl||"https://github.com/ahmad0105/Darc-design-team/actions";return`
              <tr>
                <td data-label="${e("العملية","Operation")}">
                  <div class="vault-file-cell">
                    <span class="vault-file-icon">${n("archive",14)}</span>
                    <span class="vault-run-name">${$}</span>
                  </div>
                </td>
                <td data-label="${e("الحالة","Status")}">${h}</td>
                <td data-label="${e("طريقة التشغيل","Trigger")}">
                  <span class="vault-mono-tag">
                    ${w}
                  </span>
                </td>
                <td data-label="${e("التوقيت","Timestamp")}">
                  <div class="vault-date-cell">
                    <span>${s(c.date)}</span>
                    ${c.time?`<span class="vault-time-sub">${s(c.time)}</span>`:""}
                  </div>
                </td>
                <td data-label="${e("السجل","Details")}" class="text-end">
                  <a href="${s(y)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft vault-ext-link">
                    <span>GitHub</span>
                    ${n("external",11)}
                  </a>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `}function ue(a,t,o=null,r=!1){if(!t&&o)return`
      <div class="vault-state-box is-error">
        <div class="vault-state-icon">${n("alert",24)}</div>
        <h3>${e("تعذر تحميل سجل النسخ الاحتياطية","Unable to load backup archives")}</h3>
        <p>${s(o)}</p>
        <button type="button" id="btn-retry-vault-fetch" class="btn btn-sm btn-primary">
          ${n("refresh",13)}
          <span>${e("إعادة المحاولة","Try Again")}</span>
        </button>
      </div>
    `;if(!t||r)return`
      <div class="vault-state-box">
        <div class="vault-state-icon">${n("refresh",22)}</div>
        <h3>${e("جاري تحميل سجل النسخ الاحتياطية...","Loading backup archives...")}</h3>
        <p>${e("يتم التحقق من الملفات المشفرة في Google Drive.","Checking encrypted snapshots in Google Drive.")}</p>
      </div>
    `;const d=t?.total||0,c=t?.latestBackup,h=t?.backups||[],$=c?Pe(c.createdAt):null;return`
    ${a?`
      <div class="analytics-banner">
        <span style="color:var(--teal);display:flex;align-items:center;flex-shrink:0;">${n("shield",20)}</span>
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
            ${H("active")} ${e("التخزين السحابي متصل","Cloud Storage Connected")}
          </span>
        </div>
        <p>${e("تُحفظ نسخ قاعدة البيانات يومياً بتشفير AES-256 في أرشيف Google Drive و GitHub مع إمكانية الفحص التجريبي أو الاستعادة المباشرة.","Database snapshots are encrypted daily with AES-256 and archived to Google Drive and GitHub with dry-run verification.")}</p>
      </div>

      <div class="vault-head-actions">
        <button type="button" id="btn-trigger-backup-now" class="btn btn-sm btn-soft">
          ${n("upload",13)}
          <span>${e("نسخة فورية","Backup Now")}</span>
        </button>
        <button type="button" id="btn-refresh-vault" class="btn btn-sm btn-soft">
          ${n("refresh",13)}
          <span>${e("تحديث","Refresh")}</span>
        </button>
        <button type="button" id="btn-open-restore-wizard" class="btn btn-sm btn-primary">
          ${n("shield",13)}
          <span>${e("معالج الاستعادة","Restore Wizard")}</span>
        </button>
      </div>
    </div>

    <div class="vault-metrics-grid">
      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("آخر نسخة محفوظة","Latest Snapshot")}</span>
        <div class="vault-metric-value">${$?s($.date):e("لا يوجد","None")}</div>
        <span class="vault-metric-sub">${$?.time?s($.time):e("بانتظار أول نسخة","No snapshots yet")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("النسخ المتوفرة","Saved Snapshots")}</span>
        <div class="vault-metric-value is-teal">${d} ${e("نسخ","Archives")}</div>
        <span class="vault-metric-sub">${e("حفظ دوري لمدة 30 يوماً","30-day rolling retention")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("حجم النسخة الأخيرة","Latest Archive Size")}</span>
        <div class="vault-metric-value"><bdi dir="ltr">${s(c?.sizeFormatted||"—")}</bdi></div>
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
            <span class="vault-panel-icon">${n("archive",15)}</span>
            ${e("سجل النسخ الاحتياطية (Google Drive)","Backup Snapshots (Google Drive)")}
          </h3>
          <p>${e("قائمة النسخ المشفرة المتاحة للاستعادة أو التحقق.","Encrypted snapshots available for verification or point-in-time recovery.")}</p>
        </div>
        <span class="vault-retention-pill">${e("استبقاء 30 يوماً","30-Day Retention")}</span>
      </div>

      ${h.length===0?`
        <div class="vault-empty-state">
          ${n("folder",18)}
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
              ${h.map(w=>{const y=Pe(w.createdAt);return`
                  <tr>
                    <td data-label="${e("اسم ملف الأرشيف","Archive Filename")}">
                      <div class="vault-file-cell" title="${s(w.filename)}">
                        <span class="vault-file-icon is-verified">${n("lock",13)}</span>
                        <code class="vault-filename" dir="ltr">${s(w.filename)}</code>
                      </div>
                    </td>
                    <td data-label="${e("تاريخ الإنشاء","Created At")}">
                      <div class="vault-date-cell">
                        <span>${s(y.date)}</span>
                        ${y.time?`<span class="vault-time-sub">${s(y.time)}</span>`:""}
                      </div>
                    </td>
                    <td data-label="${e("الحجم","Size")}">
                      <span class="vault-size-cell"><bdi dir="ltr">${s(w.sizeFormatted||"—")}</bdi></span>
                    </td>
                    <td data-label="${e("التحقق","Integrity")}">
                      <span class="status-badge done">
                        ${n("check",11)} ${e("موثقة SHA-256","SHA-256 Verified")}
                      </span>
                    </td>
                    <td data-label="${e("الإجراءات","Actions")}" class="text-end">
                      <div class="vault-row-actions">
                        <button type="button" class="btn btn-sm btn-soft btn-copy-cli" data-filename="${s(w.filename)}" title="${e("نسخ أمر فك التشفير عبر الطرفية","Copy OpenSSL CLI decryption command")}">
                          ${n("copy",12)}
                          <span>CLI</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-primary btn-restore-target" data-filename="${s(w.filename)}">
                          ${n("shield",12)}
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
            <span class="vault-panel-icon">${n("clock",15)}</span>
            ${e("سجل مهام النسخ والاستعادة","Backup & Restore Run History")}
          </h3>
          <p>${e("سجل التنفيذ الفعلي لمسارات GitHub Actions السحابية.","Execution log for automated and manual GitHub Actions workflows.")}</p>
        </div>
        <button type="button" id="btn-refresh-runs" class="btn btn-sm btn-soft">
          ${n("refresh",12)}
          <span>${e("تحديث السجل","Refresh Log")}</span>
        </button>
      </div>

      <div id="vault-runs-ledger">
        ${Ie(ae)}
      </div>
    </div>
  `}function se(){const a=document.getElementById("btn-retry-vault-fetch");a&&(a.onclick=async()=>{a.disabled=!0,a.innerHTML=`${n("refresh",13)} <span>${e("جاري التحميل...","Loading...")}</span>`,await Ae(!0);const c=document.getElementById("vault-content-area");if(c){const h=ee();c.innerHTML=ue(O(),h.cachedVault,h.vaultError,h.isLoading),se()}});const t=document.getElementById("btn-trigger-backup-now");t&&(t.onclick=async()=>{t.disabled=!0,t.innerHTML=`${n("refresh",13)} <span>${e("جاري البدء...","Starting...")}</span>`;try{await zt(),R(e("تم بدء مهمة النسخ الاحتياطي بنجاح","Backup workflow started successfully")),rt()}catch(c){R(c.message||"Failed to dispatch backup","error")}finally{t.disabled=!1,t.innerHTML=`${n("upload",13)} <span>${e("نسخة فورية","Backup Now")}</span>`}});const o=document.getElementById("btn-refresh-vault");o&&(o.onclick=async()=>{o.disabled=!0,o.innerHTML=`${n("refresh",13)} <span>${e("جاري التحديث...","Refreshing...")}</span>`,await Ae(!0);const c=document.getElementById("vault-content-area");if(c){const $=ee();c.innerHTML=ue(O(),$.cachedVault,$.vaultError,$.isLoading),se()}const h=ee();h.vaultError?R(h.vaultError,"error"):R(e("تم تحديث قائمة النسخ الاحتياطية","Backup list updated"))});const r=document.getElementById("btn-refresh-runs");r&&(r.onclick=async()=>{r.disabled=!0,ae=(await je()).slice(0,me.MAX_RUNS_DISPLAY);const c=document.getElementById("vault-runs-ledger");c&&(c.innerHTML=Ie(ae)),r.disabled=!1,R(e("تم تحديث سجل المهام","Execution history updated"))});const d=document.getElementById("btn-open-restore-wizard");d&&(d.onclick=()=>Re("latest")),document.querySelectorAll(".btn-restore-target").forEach(c=>{c.onclick=()=>{Re(c.getAttribute("data-filename"))}}),document.querySelectorAll(".btn-copy-cli").forEach(c=>{c.onclick=async()=>{const h=`openssl enc -d -aes-256-cbc -pbkdf2 -iter 100000 -pass pass:"$BACKUP_ENCRYPTION_KEY" -in "${c.getAttribute("data-filename")}" | gunzip | psql "$SUPABASE_DB_URL"`;await jt(h)?R(e("تم نسخ أمر فك التشفير إلى الحافظة","Decryption command copied to clipboard")):R(e("تعذر النسخ التلقائي، يرجى النسخ يدوياً","Could not auto-copy, please copy manually"),"error")}})}function rt(){K&&clearInterval(K);let a=0;K=setInterval(async()=>{if(typeof document<"u"&&!document.getElementById("vault-content-area")){clearInterval(K),K=null;return}if(typeof document<"u"&&document.hidden)return;a++;const t=await je();ae=t.slice(0,me.MAX_RUNS_DISPLAY);const o=document.getElementById("vault-runs-ledger");o&&(o.innerHTML=Ie(ae)),(!t.some(r=>r.status==="in_progress"||r.status==="queued")||a>15)&&(clearInterval(K),K=null,nt(!0).then(()=>{const r=document.getElementById("vault-content-area");if(r){const d=ee();r.innerHTML=ue(O(),d.cachedVault,d.vaultError,d.isLoading),se()}}))},me.POLL_INTERVAL_MS)}function Re(a="latest"){ve("vault","Opened disaster recovery wizard modal",{targetFilename:a});const t=a==="latest"?e("أحدث نسخة تلقائية (Latest Snapshot)","Latest Automatic Snapshot"):a,o=`
    <div class="restore-wizard-dialog">
      <div class="vault-target-bar">
        <span class="vault-target-label">${e("الأرشيف المستهدف:","Target Snapshot:")}</span>
        <code class="vault-target-code" dir="ltr">${s(t)}</code>
      </div>

      <div class="vault-mode-group">
        <label class="vault-mode-option">
          <input type="radio" name="restore-mode" id="mode-dryrun" value="dryrun" checked />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--teal);display:inline-flex;">${n("check",14)}</span>
              <span>${e("فحص تجريبي للأرشيف (Dry-Run)","Dry-Run Verification")}</span>
            </strong>
            <p>${e("تنزيل النسخة والتحقق من بصمة SHA-256 وفك تشفيرها للتأكد من سلامة الملف دون المساس بقاعدة البيانات الحالية.","Downloads the archive, verifies its SHA-256 digest, and tests decryption without modifying production data.")}</p>
          </div>
        </label>

        <label class="vault-mode-option is-danger">
          <input type="radio" name="restore-mode" id="mode-real" value="real" />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--red);display:inline-flex;">${n("alert",14)}</span>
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
            ${n("shield",15)}
            <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>
          </span>
        </button>
        <small class="vault-hold-hint" id="vault-hold-hint">${e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution.")}</small>
      </div>

      <div id="restore-live-feedback" class="vault-live-feedback" style="display:none;"></div>
    </div>
  `,r=document.getElementById("modal-root");if(!r){console.error("[Vault] modal-root element not found in DOM");return}r.innerHTML=ze(e("معالج استعادة النسخ الاحتياطية","Backup Recovery Wizard"),e("فحص سلامة الأرشيف المشفر أو استعادة قاعدة البيانات","Verify archive integrity or restore database snapshot"),o,"restore-wizard","modal-lg");const d=document.getElementById("mode-dryrun"),c=document.getElementById("mode-real"),h=document.getElementById("real-confirm-box"),$=document.getElementById("hold-btn-text"),w=document.getElementById("btn-hold-restore"),y=document.getElementById("vault-hold-hint");if(!d||!c||!w){console.warn("[Vault] Wizard modal elements not ready in DOM");return}const I=()=>{const u=d.checked;h&&(h.style.display=u?"none":"block"),w.classList.toggle("is-danger",!u),$&&(u?$.innerHTML=`${n("shield",15)} <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>`:$.innerHTML=`${n("alert",15)} <span>${e("اضغط مطولاً لتأكيد الاستعادة الفعلية (3.5 ثوانٍ)","Hold 3.5s to Execute Live Restore")}</span>`)};d.onchange=I,c.onchange=I;const A=document.getElementById("hold-progress-bar");let k=0,T=0,P=0;const m=()=>{w.classList.add("is-shaking"),y&&(y.style.color="var(--amber)",y.textContent=e("يجب الاستمرار في الضغط لمدة 3.5 ثوانٍ لتأكيد العملية","Keep pressing and hold for 3.5s to confirm")),setTimeout(()=>{w.classList.remove("is-shaking"),y&&(y.style.color="var(--muted)",y.textContent=e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution."))},1200)},x=u=>{const f=d.checked;if(!f&&(document.getElementById("input-confirm-phrase")?.value||"").trim()!=="RESTORE_PRODUCTION_DATABASE"){R(e("يرجى كتابة عبارة التأكيد RESTORE_PRODUCTION_DATABASE أولاً","Please enter confirmation phrase first"),"error");return}u.touches&&u.touches[0]&&(T=u.touches[0].clientX,P=u.touches[0].clientY),k=Date.now(),$e=0,A.style.width="0%",W=setInterval(()=>{if(!w.isConnected){clearInterval(W),W=null;return}const D=Date.now()-k;$e=Math.min(D/me.HOLD_LATCH_MS*100,100),A.style.width=$e+"%",$e>=100&&(clearInterval(W),W=null,A.style.width="0%",Ft(a,f))},50)},i=()=>{if(W){const u=Date.now()-k;clearInterval(W),W=null,A.style.width="0%",u>30&&u<800&&m()}},S=u=>{if(!W||!u.touches||!u.touches[0])return;const f=Math.abs(u.touches[0].clientX-T),D=Math.abs(u.touches[0].clientY-P);(f>10||D>10)&&i()};w.addEventListener("mousedown",x),w.addEventListener("mouseup",i),w.addEventListener("mouseleave",i),w.addEventListener("touchstart",x,{passive:!0}),w.addEventListener("touchmove",S,{passive:!0}),w.addEventListener("touchend",i),w.addEventListener("touchcancel",i)}async function Ft(a,t){const o=document.getElementById("restore-live-feedback"),r=document.getElementById("btn-hold-restore");r&&(r.disabled=!0),o&&(o.style.display="block",o.innerHTML=`
      <div class="vault-feedback-line is-teal">${n("refresh",13)} <span>${e("جاري إرسال طلب الاستعادة إلى GitHub Actions...","Dispatching recovery workflow to GitHub Actions...")}</span></div>
      <div class="vault-feedback-meta">${e("الوضع:","Mode:")} ${t?"DRY_RUN":"PRODUCTION_RESTORE"}</div>
    `);try{ve("vault","Triggering restore API call",{backupFilename:a,isDryRun:t}),await Bt({backupFilename:a,dryRun:t,confirmationPhrase:t?"DRY_RUN_REHEARSAL":"RESTORE_PRODUCTION_DATABASE"}),o&&(o.innerHTML+=`
        <div class="vault-feedback-line is-teal" style="margin-top:8px;">${n("check",13)} <span>${e("تم بدء المسار السحابي بنجاح.","Workflow started successfully.")}</span></div>
        <div style="margin-top:10px;">
          <a href="https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-restore.yml" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft">
            <span>${e("متابعة السجل على GitHub","View Run on GitHub")}</span>
            ${n("external",11)}
          </a>
        </div>
      `),R(e("تم بدء عملية الاستعادة بنجاح","Recovery workflow started")),rt()}catch(d){o&&(o.innerHTML+=`
        <div class="vault-feedback-line is-red" style="margin-top:8px;">${n("alert",13)} <span>${e("تعذر الإطلاق:","Error:")} ${s(d.message)}</span></div>
      `),R(d.message||"Error triggering restore","error")}finally{r&&(r.disabled=!1)}}var aa=Ee({FULL_PERMISSIONS_CATALOG:()=>gt,canAccessSettingsSection:()=>V,ensureAdminPasskeysLoaded:()=>vt,exportAuditLogsXLS:()=>Wt,fetchAuthDevices:()=>ut,fetchFullAuditHistory:()=>qt,fetchNotificationChannelsStatus:()=>pt,isBrowserNotificationsPrefEnabled:()=>ct,openRoleModal:()=>Jt,openUserModal:()=>Kt,printAuditReport:()=>Gt,renderSettings:()=>Yt,renderTeam:()=>Vt,renderUserActivityCell:()=>mt,revokeAuthDevice:()=>Ht,setBrowserNotificationsPref:()=>Ot}),lt="darc_browser_notifications_enabled",dt="darc_notif_channels_cache";function ct(){try{return typeof localStorage>"u"?!0:localStorage.getItem(lt)!=="false"}catch{return!0}}function Ot(a){try{typeof localStorage<"u"&&localStorage.setItem(lt,a?"true":"false")}catch{}}var B=null;try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(dt);a&&(B=JSON.parse(a))}}catch{}var Me=0,de=null;function xe(a,t=!1){const o=a?.channels||null;return[{key:"inApp",titleAr:"التنبيهات داخل المنصة",titleEn:"In-App Alerts",fallbackConnected:!0,defaultProviderAr:"المزامنة اللحظية (Realtime)",defaultProviderEn:"Realtime Engine"},{key:"whatsapp",titleAr:"تنبيهات واتساب المباشرة",titleEn:"WhatsApp Direct Alerts",fallbackConnected:!1,defaultProviderAr:"Baileys / Webhook",defaultProviderEn:"Baileys / Webhook"},{key:"email",titleAr:"بريد الإشعارات السحابي",titleEn:"Email Gateway",fallbackConnected:!1,defaultProviderAr:"Resend Cloud API",defaultProviderEn:"Resend Cloud API"}].map(r=>{const d=o?.[r.key]||null;if(!d&&t)return`
        <div class="channel-status-card is-loading">
          <div class="channel-status-top">
            <span class="channel-status-label">${e(r.titleAr,r.titleEn)}</span>
            <span class="channel-status-pill is-checking">${e("جاري الفحص...","Checking...")}</span>
          </div>
          <div class="channel-status-reason">${e(r.defaultProviderAr,r.defaultProviderEn)}</div>
        </div>
      `;const c=d?!!(d.connected&&d.active):r.fallbackConnected,h=c?e("متصل ونشط","Connected"):d?.status==="disabled"?e("معطّل","Disabled"):d?.status==="unconfigured"?e("غير مهيّأ","Unconfigured"):e("غير متصل","Disconnected"),$=d?e(d.reasonAr||r.defaultProviderAr,d.reasonEn||r.defaultProviderEn):e("تعذر التحقق من حالة القناة","Unable to verify channel status");return`
      <div class="channel-status-card ${c?"is-connected":"is-disconnected"}">
        <div class="channel-status-top">
          <span class="channel-status-label">${e(r.titleAr,r.titleEn)}</span>
          <span class="channel-status-pill ${c?"is-connected":"is-disconnected"}">
            ${c?n("check",12):n("close",12)}
            <span>${s(h)}</span>
          </span>
        </div>
        <div class="channel-status-reason">${s($)}</div>
      </div>
    `}).join("")}async function pt(a=!1){return!a&&B&&Date.now()-Me<25e3?B:(de&&!a||(de=j(a?"/api/notifications/channels-status?refresh=1":"/api/notifications/channels-status",{silent:!0}).then(t=>{if(t&&t.channels){const o=B?JSON.stringify(B.channels):"",r=JSON.stringify(t.channels);B=t,Me=Date.now();try{typeof sessionStorage<"u"&&sessionStorage.setItem(dt,JSON.stringify(t))}catch{}if(typeof document<"u"&&l.view==="settings"&&l.settingsSection==="notifications"){const d=document.getElementById("settings-channels-matrix");d&&(o!==r||d.querySelector(".is-checking"))&&(d.innerHTML=xe(B,!1))}}else if(typeof document<"u"&&l.view==="settings"&&l.settingsSection==="notifications"){const o=document.getElementById("settings-channels-matrix");o&&o.querySelector(".is-checking")&&(o.innerHTML=xe(B,!1))}return B}).catch(()=>{if(typeof document<"u"&&l.view==="settings"&&l.settingsSection==="notifications"){const t=document.getElementById("settings-channels-matrix");t&&(!B||t.querySelector(".is-checking"))&&(t.innerHTML=xe(B,!1))}return B}).finally(()=>{de=null})),de)}var L=null,Ne=0,ce=null;typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{B=null,Me=0,de=null,L=null,Ne=0,ce=null});function Ut(a=""){const t=String(a||"").toLowerCase();return t==="passkey"?e("مفتاح مرور (Passkey)","Passkey"):t==="passkey_2fa"?e("كلمة مرور + Passkey 2FA","Password + Passkey 2FA"):t==="password_reset"?e("استعادة كلمة المرور","Password Reset"):t==="invite_activate"?e("تفعيل الدعوة","Account Activation"):e("كلمة المرور","Password")}function ke(a,t=!1){if(!a&&t)return`
      <div class="security-devices-loading">
        <div class="security-device-skeleton"></div>
        <div class="security-device-skeleton"></div>
      </div>
    `;const o=Array.isArray(a?.devices)?a.devices:[];return o.length?`
    <div class="security-devices-list">
      ${o.map(r=>{const d=String(r.deviceType||"desktop").toLowerCase(),c=d==="mobile"?"phone":d==="tablet"?"layers":"grid",h=r.deviceLabel||`${r.browser||"Browser"} on ${r.os||"OS"}`,$=r.location||[r.city,r.country].filter(Boolean).join(", ")||e("موقع غير محدد","Unknown location"),w=r.lastSeenAt?Be(r.lastSeenAt):null,y=(w&&typeof w=="object"?w.full:w)||e("الآن","Just now");return`
          <div class="security-device-row ${r.isCurrent?"is-current":""}">
            <div class="security-device-main">
              <div class="security-device-icon ${r.isCurrent?"is-current":""}">
                ${n(c,18)}
              </div>
              <div class="security-device-info">
                <div class="security-device-title-row">
                  <strong class="security-device-name">${s(h)}</strong>
                  ${r.isCurrent?`
                    <span class="security-current-badge">
                      ${n("check",11)} ${e("هذا الجهاز الحالي","Current Device")}
                    </span>
                  `:""}
                  <span class="security-method-badge">${s(Ut(r.authMethod))}</span>
                </div>
                <div class="security-device-meta">
                  <span class="security-device-ip" dir="ltr">${s(r.maskedIp||"***.***.***.***")}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-loc">${n("pin",11)} ${s($)}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-time">${n("clock",11)} ${e("آخر نشاط:","Last active:")} ${s(y)}</span>
                </div>
              </div>
            </div>
            <div class="security-device-actions">
              ${r.isCurrent?`
                <span class="security-active-dot">${H("active")} ${e("نشط الآن","Active now")}</span>
              `:`
                <button type="button" class="btn btn-ghost btn-sm security-revoke-btn" data-action="revoke-auth-device" data-device-id="${s(r.id)}" title="${e("إنهاء جلسة هذا الجهاز","Revoke this device session")}">
                  ${n("logout",13)} ${e("إنهاء الجلسة","Revoke")}
                </button>
              `}
            </div>
          </div>
        `}).join("")}
    </div>
  `:`
      <div class="security-devices-empty">
        ${n("shield",22)}
        <div>
          <strong>${e("لا توجد جلسات أجهزة مسجلة بعد","No Recent Login Devices Recorded")}</strong>
          <p>${e("ستظهر هنا الأجهزة التي تم تسجيل الدخول منها إلى حسابك فور توثيق الجلسة.","Verified devices signed into your account will appear here automatically.")}</p>
        </div>
      </div>
    `}async function ut(a=!1){return!a&&L&&Date.now()-Ne<25e3?L:(ce&&!a||(ce=j("/api/auth/devices",{silent:!0}).then(t=>{if(t&&Array.isArray(t.devices)){const o=L?JSON.stringify(L.devices):"",r=JSON.stringify(t.devices);if(L=t,Ne=Date.now(),o!==r&&typeof document<"u"&&l.view==="settings"&&l.settingsSection==="security"){const d=document.getElementById("security-recent-devices-container");d&&(d.innerHTML=ke(L,!1));const c=document.getElementById("security-devices-count");c&&(c.textContent=String(t.devices.length))}}return L}).catch(()=>{if(typeof document<"u"&&l.view==="settings"&&l.settingsSection==="security"){const t=document.getElementById("security-recent-devices-container");t&&!L&&(t.innerHTML=ke({devices:[]},!1))}return L}).finally(()=>{ce=null})),ce)}async function Ht(a){if(a&&(await j(`/api/auth/devices/${encodeURIComponent(a)}`,{method:"DELETE"}),L&&Array.isArray(L.devices)&&(L={...L,devices:L.devices.filter(t=>t.id!==a)}),typeof document<"u")){const t=document.getElementById("security-recent-devices-container");t&&(t.innerHTML=ke(L,!1));const o=document.getElementById("security-devices-count");o&&L?.devices&&(o.textContent=String(L.devices.length))}}function vt(a=!1){!F()||O()||!a&&(Array.isArray(l._adminPasskeys)||l._adminPasskeysLoading)||(l._adminPasskeysLoading=!0,j("/api/auth/passkeys",{silent:!0}).then(t=>{l._adminPasskeys=Array.isArray(t?.passkeys)?t.passkeys:[],l._requirePasskey2fa=!!t?.requirePasskey2fa}).catch(()=>{l._adminPasskeys=[]}).finally(()=>{l._adminPasskeysLoading=!1,typeof window<"u"&&typeof window.renderView=="function"&&l.view==="settings"&&l.settingsSection==="security"&&window.renderView(!0)}))}function Vt(){if(!F()&&!C("manage_users"))return`<section class="panel"><div class="empty">${n("alert",18)}<span>${e("غير مصرح لك بعرض هذه الصفحة.","You are not authorized to view this page.")}</span></div></section>`;const a=l.data?.user?.id;let t=(l.data?.users||[]).filter(o=>o.status!=="inactive");return a!=="usr_ahmad"?t=t.filter(o=>o.id!=="usr_ahmad"):t=[...t].sort((o,r)=>o.id==="usr_ahmad"?-1:r.id==="usr_ahmad"?1:0),`
    <div class="page-head">
      <div>
        <p class="eyebrow">${e("الأشخاص والمسؤوليات","PEOPLE & OWNERSHIP")}</p>
        <h1>${b("team")}</h1>
        <p>${e("كل عضو يعرف دوره، مسؤولياته، وما يحتاج إغلاقه بعد ذلك.","Every member has a clear role, responsibility, and next action.")}</p>
      </div>
      <div class="page-actions">
        ${F()||C("manage_users")?`<button class="btn btn-primary" data-action="new-user">${n("plus",15)} ${b("addMember")}</button>`:""}
      </div>
    </div>
    <div class="team-grid">
      ${t.map(o=>{const r=yt(o.id,l.data?.tasks||[]),d=o.id==="usr_ahmad";return`
          <article class="member-card ${o.id===a?"is-current":""} ${d?"system-developer-card":""}">
            <div class="member-card-head">
              <div class="member-card-person">
                ${Le(o,"avatar-lg")}
                <div class="member-card-person-copy">
                  <strong>${s(e(o.name,o.nameEn||o.name))}</strong>
                  <span>${s(e(o.jobTitleAr||(d?"المبرمج / مدير النظام":""),o.jobTitleEn||o.jobTitleAr||""))}</span>
                </div>
              </div>
              ${d?`<span class="stealth-dev-badge">${n("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:bt()&&o.id!==l.data?.user?.id?`<button class="member-menu" data-action="open-user" data-user-id="${s(o.id)}">${n("more",15)}</button>`:""}
            </div>
            <div class="member-card-role">
              <span class="status-badge ${o.status==="active"?"done":"not_started"}">${s(X(o))}</span>
            </div>
            <div class="member-card-stats">
              <span>${b("progress")} <strong>${r.progress}%</strong></span>
              <span>${r.tasks} ${b("tasks")}</span>
            </div>
            <div class="member-email">${o.email?s(o.email):b("noEmail")}</div>
          </article>
        `}).join("")}
    </div>
  `}function mt(a){const t=a.lastActiveAt||a.customFields?.lastActiveAt,o=a.lastLoginAt||a.customFields?.lastLoginAt;if(!t&&!o)return`<span class="activity-never">${e("لم يسجل دخول بعد","Never logged in")}</span>`;const r=Date.now(),d=t?new Date(t).getTime():0,c=a.id===l.data?.user?.id?0:d&&!isNaN(d)?Math.floor((r-d)/6e4):999999,h=c>=0&&c<=5;let $="";if(h)$=`<span class="activity-pill online"><span class="activity-dot online"></span> ${e("نشط الآن","Online")}</span>`;else if(c<60)$=`<span class="activity-pill recent"><span class="activity-dot recent"></span> ${e(`منذ ${c} دقيقة`,`${c}m ago`)}</span>`;else if(c<1440){const y=Math.floor(c/60);$=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${e(`منذ ${y} ساعة`,`${y}h ago`)}</span>`}else d>0&&($=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${ye(t,!1)}</span>`);const w=o?`<span class="activity-sub" title="${s(o)}">${e("دخول:","Login:")} ${ye(o,!0)}</span>`:"";return`<div class="activity-wrapper">${$}${w}</div>`}function Fe(a){return Be(a,{includeSeconds:!0})}function Se(a){const t=a.action||"",o=a.entityType||a.entity_type||"",r=a.details||{};let d="badge-neutral",c=t,h=o;t==="login"?(d="badge-teal",c=e("تسجيل دخول","Sign In"),h=e("جلسة نظام","System Session")):t==="create"?(d="badge-mint",c=e("إنشاء جديد","Created")):t==="update"?(d="badge-blue",c=e("تعديل بيانات","Updated")):t==="delete"?(d="badge-red",c=e("نقل للمهملات","Moved to Trash")):t==="status_change"?(d="badge-amber",c=e("تغيير حالة","Status Changed")):t==="export_report"?(d="badge-teal",c=e("تصدير تقرير","Exported Report")):t==="restore"?(d="badge-mint",c=e("استعادة","Restored")):t==="purge"?(d="badge-danger",c=e("حذف نهائي","Purged")):t==="invite"&&(d="badge-blue",c=e("دعوة مستخدم","Invite Sent")),o==="task"?h=e("مهمة","Task"):o==="project"?h=e("مشروع","Project"):o==="document"?h=e("مستند","Document"):o==="user"?h=e("مستخدم","User"):o==="report"?h=e("تقرير","Report"):o==="role"&&(h=e("دور وصلاحيات","Role"));let $="—";return r.title||r.name?$=`<strong>${s(r.title||r.name)}</strong>`:t==="status_change"&&(r.oldStatus||r.newStatus)?$=`<span>${s(te(r.oldStatus))} → <strong>${s(te(r.newStatus))}</strong></span>`:a.entityId&&($=`<code style="font-size:11px;color:var(--muted);">${s(a.entityId)}</code>`),{badgeClass:d,actionLabel:c,entityLabel:h,detailHtml:$}}function Wt(a=null){if(!C("view_audit_logs")&&!F()){R(e("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const t=a||l._lastFilteredAuditLogs||l.data?.auditLogs||[];if(!t.length){R(e("لا توجد عمليات لتصديرها.","No logs to export."),!0);return}const o=St(),r=o.displayName,d=o.logoUrl,c=l.data?.user||{},h=e(c.name,c.nameEn||c.name)||"Admin",$=Ye(),w=qe();let y=`
    <table>
      <tr>
        <th colspan="7" class="title" style="font-size:18px;font-weight:bold;background:#0d6269;color:#ffffff;text-align:center;padding:12px;">
          ${d?`<img src="${s(d)}" height="38" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:10px;" />`:""}
          <span style="vertical-align:middle;">${e("سجل الرقابة والتدقيق الأمني والعمليات — "+s(r),"Audit & Security Trail Report — "+s(r))}</span>
        </th>
      </tr>
      <tr>
        <th colspan="7" class="subtitle" style="font-size:13px;background:#eef2f2;color:#1e293b;text-align:center;padding:8px;">
          ${e("المؤسسة:","Company:")} ${s(r)} | ${e("المشرف المستخرج:","Exported by:")} ${s(h)} | ${e("تاريخ التصدير:","Export Date:")} ${s($)} ${s(w)}
        </th>
      </tr>
      <tr>
        <th colspan="7" style="background:#f8fafc;color:#64748b;font-size:11px;text-align:center;padding:6px;">
          ${e("إجمالي العمليات المضمنة في التقرير:","Total Events in Report:")} ${t.length} ${e("عملية","events")}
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
  `;t.forEach((A,k)=>{const T=A.user||(A.userId?(l.data?.users||[]).find(D=>D.id===A.userId):null),P=T?e(T.name,T.nameEn||T.name):e("النظام","System"),m=T?X(T):"—",x=Fe(A.createdAt),{actionLabel:i,entityLabel:S}=Se(A);let u="";A.details?.title||A.details?.name?u=A.details.title||A.details.name:A.action==="status_change"?u=`${te(A.details?.oldStatus)} → ${te(A.details?.newStatus)}`:A.details&&typeof A.details=="object"?u=JSON.stringify(A.details):u=String(A.details||A.entityId||"—");const f=k%2===0?"#ffffff":"#f8fafc";y+=`
      <tr style="background:${f};font-size:11px;vertical-align:middle;">
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-family:monospace;text-align:center;">${s(J(A.id||"—"))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(J(`${x.date} ${x.time}`))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-weight:bold;">${s(J(P))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${s(J(m))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(J(i))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(J(S))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${s(J(u))}</td>
      </tr>
    `}),y+="</table>";const I=new Date().toISOString().split("T")[0];ht(`DARC_Audit_Trail_${I}`,y),R(e("تم تصدير ملف سجل التدقيق بنجاح.","Audit trail exported successfully.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_${I}`,details:{reportType:"Audit_Logs_Excel",count:t.length}})}).catch(()=>{})}function Gt(a=null){const t=a||l._lastFilteredAuditLogs||l.data?.auditLogs||[];if(!t.length){R(e("لا توجد عمليات لطباعتها.","No logs to print."),!0);return}const o=l.data?.company||{},r=e(o.nameAr||o.name,o.nameEn||o.name)||"DARC Design Team";let d=o.logoUrl||"";d.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(d=`${window.location.origin}${d}`);const c=l.data?.user||{},h=e(c.name,c.nameEn||c.name)||"Admin",$=Ye(),w=qe(),y=t.length,I=t.filter(u=>u.action==="create").length,A=t.filter(u=>u.action==="update"||u.action==="status_change").length,k=t.filter(u=>u.action==="delete"||u.action==="purge"||u.action==="trash").length;let T="";t.forEach((u,f)=>{const D=u.user||(u.userId?(l.data?.users||[]).find(z=>z.id===u.userId):null),N=D?e(D.name,D.nameEn||D.name):e("النظام","System"),v=D?X(D):"—",g=Fe(u.createdAt),{actionLabel:E,entityLabel:p}=Se(u);let _="";u.details?.title||u.details?.name?_=u.details.title||u.details.name:u.action==="status_change"?_=`${te(u.details?.oldStatus)} → ${te(u.details?.newStatus)}`:u.details&&typeof u.details=="object"?_=JSON.stringify(u.details):_=String(u.details||u.entityId||"—"),T+=`
      <tr>
        <td style="font-family:monospace;font-size:10px;color:#64748b;text-align:center;">${s(u.id||String(f+1))}</td>
        <td style="font-weight:bold;white-space:nowrap;">${s(g.date)} <span style="font-size:10px;font-weight:normal;color:#64748b;">${s(g.time)}</span></td>
        <td>
          <div style="font-weight:bold;color:#0f172a;">${s(N)}</div>
          <div style="font-size:10px;color:#64748b;">${s(v)}</div>
        </td>
        <td style="text-align:center;">
          <span class="print-badge">${s(E)}</span>
        </td>
        <td style="text-align:center;font-weight:600;">${s(p)}</td>
        <td style="font-size:11px;color:#334155;">${s(_)}</td>
      </tr>
    `});const P=`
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
        <button type="button" class="btn-print" id="audit-iframe-inner-print-btn">${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
      </div>

      <header class="report-header">
        <div>
          ${d?`<img src="${s(d)}" alt="Logo" style="height:44px;object-fit:contain;margin-bottom:6px;display:block;" />`:""}
          <h1 class="brand-title">${s(r)}</h1>
          <div class="report-subtitle">${e("تقرير الرقابة والتدقيق الأمني وسجل العمليات الإدارية","Official Security Audit & Governance Operations Trail")}</div>
        </div>
        <div class="report-meta-box">
          <div><strong>${e("المشرف المستخرج:","Generated By:")}</strong> ${s(h)}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${s($)} - ${s(w)}</div>
          <div><strong>${e("حالة النظام:","System Status:")}</strong> Active / Enforced</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${y}</div>
          <div class="kpi-label">${e("إجمالي العمليات","Total Events")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#059669;">${I}</div>
          <div class="kpi-label">${e("عمليات إنشاء","Create Operations")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#2563eb;">${A}</div>
          <div class="kpi-label">${e("عمليات تعديل وحالة","Updates & State Changes")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#dc2626;">${k}</div>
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
          ${T}
        </tbody>
      </table>

      <footer class="signature-section">
        <div class="signature-box">
          <strong>${e("إعداد وتصدير التقرير","Prepared By")}</strong><br /><br />
          <span>${s(h)}</span>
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
  `;let m=document.getElementById("audit-report-preview-modal");m||(m=document.createElement("div"),m.id="audit-report-preview-modal",m.style.position="fixed",m.style.inset="0",m.style.background="rgba(0, 0, 0, 0.7)",m.style.backdropFilter="blur(4px)",m.style.zIndex="999999",m.style.display="none",m.style.alignItems="center",m.style.justifyContent="center",m.style.padding="15px",document.body.appendChild(m)),m.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${e("معاينة التقرير الرقابي الرسمي (Audit Trail PDF Preview)","Official Audit Trail Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-audit-iframe" style="display:flex;align-items:center;gap:6px;">
            ${n("printer",14)} ${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-audit-print-modal">${n("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="audit-print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${s(P)}"></iframe>
      </div>
    </div>
  `,m.style.display="flex";const x=()=>{m.style.display="none",m.innerHTML="",window.removeEventListener("keydown",i)},i=u=>{u.key==="Escape"&&x()};window.addEventListener("keydown",i),document.getElementById("btn-close-audit-print-modal")?.addEventListener("click",x),document.getElementById("btn-print-audit-iframe")?.addEventListener("click",()=>{const u=document.getElementById("audit-print-preview-iframe");u&&u.contentWindow&&(u.contentWindow.focus(),u.contentWindow.print())});const S=document.getElementById("audit-print-preview-iframe");S?.addEventListener("load",()=>{try{S.contentDocument?.getElementById("audit-iframe-inner-print-btn")?.addEventListener("click",()=>{S.contentWindow?.focus(),S.contentWindow?.print()})}catch{}}),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_print_${Date.now()}`,details:{reportType:"Audit_Logs_Print_PDF",count:t.length}})}).catch(()=>{})}async function qt(){try{R(e("جاري تحميل سجل التدقيق التاريخي الكامل...","Loading complete audit history..."));const a=await j("/api/audit?limit=1000");a&&a.logs&&(l.data.auditLogs=a.logs,l.auditFullHistoryLoaded=!0,renderView(),R(e(`تم جلب ${a.logs.length} عملية بنجاح.`,`Loaded ${a.logs.length} audit logs.`)))}catch(a){R(a.message||e("فشل جلب السجل التاريخي.","Failed to fetch audit history."),!0)}}function Yt(){const a=l.data?.user?.id,t=F(),o=V("company"),r=V("whatsapp"),d=V("roles"),c=V("accounts"),h=V("trash"),$=V("audit"),w=V("analytics"),y=V("diagnostics"),I=V("vault"),A=[["profile",e("الملف الشخصي","Profile")],["notifications",e("الإشعارات والتنبيهات","Notifications & Alerts")],...o?[["company",b("company")]]:[],...r?[["whatsapp",e("تنبيهات واتساب","WhatsApp Alerts")]]:[],...d?[["roles",b("roles")]]:[],...c?[["accounts",b("accounts")]]:[],["security",e("الأمان","Security")],...h?[["trash",e("سلة المهملات","Trash")]]:[],...$?[["audit",b("audit")]]:[],...w?[["analytics",e("المراقبة والزيارات والأداء","Observability & Analytics")]]:[],...y?[["diagnostics",e("تشخيص الأعطال والمستخدمين","Error Logs & User Diagnostics")]]:[],...I?[["vault",e("مركز النسخ والتعافي من الكوارث","Disaster Recovery & Vault")]]:[]];A.some(([m])=>m===l.settingsSection)||(l.settingsSection=A[0]?.[0]||"profile");const k=l.data?.user||{};let T="";if(l.settingsSection==="profile"&&(T=`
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
              ${k.avatarUrl?`<img src="${s(k.avatarUrl)}" alt="Avatar" loading="lazy" decoding="async" class="avatar-upload-img" data-img-fallback="sibling" /><div class="avatar-upload-fallback" style="display:none;background:${/^#[0-9a-f]{6}$/i.test(k.avatarColor||"")?k.avatarColor:"#0d6269"};">${s(He(k))}</div>`:`<div class="avatar-upload-fallback" style="background:${/^#[0-9a-f]{6}$/i.test(k.avatarColor||"")?k.avatarColor:"#0d6269"};">${s(He(k))}</div>`}
              <div class="avatar-upload-overlay">
                ${n("upload",18)}
                <span>${e("تغيير","Change")}</span>
              </div>
            </div>
          </label>
          <div class="profile-avatar-meta">
            <h3 class="profile-user-name">${s(e(k.name,k.nameEn||k.name))}</h3>
            <p class="profile-user-role">${s(e(k.jobTitleAr||"",k.jobTitleEn||k.jobTitleAr||""))} · <span class="status-badge done">${s(X(k))}</span></p>
            <div class="profile-upload-actions">
              <input type="file" id="user-avatar-file-input" accept="image/jpeg,image/png,image/webp" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="user-avatar-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${n("upload",14)} ${e("رفع صورة جديدة","Upload new avatar")}
              </label>
              <span class="upload-hint">${e("يدعم JPG, PNG, WebP (حد أقصى 2MB)","Supports JPG, PNG, WebP (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-profile">
          <div class="form-grid">
            <div class="field">
              <label>${b("nameAr")}</label>
              <input name="name" value="${s(k.name||"")}" required />
            </div>
            <div class="field">
              <label>${b("nameEn")}</label>
              <input name="nameEn" value="${s(k.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${b("jobTitle")}</label>
              <input name="jobTitleAr" value="${s(k.jobTitleAr||"")}" />
            </div>
            <div class="field full">
              <label>${b("email")}</label>
              <input value="${s(k.email||"")}" disabled style="background:var(--surface-soft);cursor:not-allowed;" />
            </div>
            <div class="field full">
              <label>${e("رقم الواتساب للتنبيهات الفردية","WhatsApp Phone for Alerts")}</label>
              <input type="tel" name="phone" dir="ltr" value="${s(k.phone||k.customFields?.phone||"")}" placeholder="${e("مثال: +966501234567","e.g. +966501234567")}" pattern="^\\+?[0-9]{7,16}$" />
              <small class="field-hint">${e("أدخل رقم هاتفك مع مفتاح الدولة لاستلام تنبيهات المهام والمخططات المسندة إليك مباشرة على الواتساب.","Enter your phone number with country code to receive alerts for assigned tasks and drawings directly on WhatsApp.")}</small>
            </div>
            <div class="field full">
              <label for="settings-calendar-system">${e("نظام التقويم المفضل في المنصة","Preferred Calendar System")}</label>
              <select id="settings-calendar-system" name="calendarSystem">
                <option value="gregorian" ${Oe()==="gregorian"?"selected":""}>${e("التقويم الميلادي (Gregorian) — اليوم / الشهر / السنة","Gregorian Calendar — Day / Month / Year")}</option>
                <option value="hijri" ${Oe()==="hijri"?"selected":""}>${e("التقويم الهجري (أم القرى) — اليوم / الشهر / السنة","Hijri Calendar (Umm al-Qura) — Day / Month / Year")}</option>
              </select>
              <small class="field-hint">${e("يحدد صيغة عرض التواريخ في سجل العمليات، الجداول، وإحصائيات المشاريع في حسابك.","Sets the date format across audit logs, tables, and project analytics in your account.")}</small>
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${b("save")}</button>
          </div>
        </form>
      </section>
    `),l.settingsSection==="company"&&(t||C("manage_settings"))){const m=l.data?.company||{};T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("company")}</h2>
            <p>${e("هوية مساحة العمل وشعار الشركة واللغة الافتراضية.","Workspace identity, company logo, and default language.")}</p>
          </div>
        </div>
        
        <div class="company-preview">
          <label for="company-logo-file-input" class="logo-upload-trigger" id="company-logo-preview" role="button" tabindex="0" title="${e("انقر لرفع وتعديل شعار الشركة","Click to upload and change company logo")}">
            <div class="logo-upload-box">
              ${m.logoUrl?`<img src="${s(m.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="logo-upload-img" data-img-fallback="sibling" /><span class="brand-mark" style="display:none;">${n("building",24)}</span>`:`<span class="brand-mark">${n("building",24)}</span>`}
              <div class="logo-upload-overlay">
                ${n("upload",16)}
                <span>${e("تعديل","Edit")}</span>
              </div>
            </div>
          </label>
          <div class="company-preview-meta">
            <strong class="company-name">${s(m.name||"DARC Design Team")}</strong>
            <span class="company-sub">${e("العربية افتراضيًا · دعم الإنجليزية · توقيت الرياض","Arabic default · English support · Riyadh timezone")}</span>
            <div class="company-upload-actions">
              <input type="file" id="company-logo-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="company-logo-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${n("upload",14)} ${e("رفع وتعديل الشعار","Upload & Change Logo")}
              </label>
              <span class="upload-hint">${e("يدعم PNG, SVG, JPG (حد أقصى 2MB)","Supports PNG, SVG, JPG (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-company" class="company-form">
          <div class="form-grid">
            <div class="field">
              <label>${b("nameAr")}</label>
              <input name="nameAr" value="${s(m.nameAr||"")}" required />
            </div>
            <div class="field">
              <label>${b("nameEn")}</label>
              <input name="nameEn" value="${s(m.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${b("emailStatus")}</label>
              <input value="${s(l.data?.emailConfigured?b("emailConfigured"):b("emailNotConfigured"))}" disabled />
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${b("save")}</button>
          </div>
        </form>
        <div class="login-demo" style="margin-top:16px;">${n("info",16)}<span>${b("emailInfo")}</span></div>
      </section>
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("نموذج الإنجاز","Progress model")}</h2>
            <p>${b("weightedExplanation")}</p>
          </div>
        </div>
        <div class="report-stat-list">
          <div class="report-stat"><span>${b("weightedProgress")}</span><strong style="color:var(--teal)">100%</strong></div>
          <div class="report-stat"><span>${b("simpleProgress")}</span><strong style="color:var(--ink-soft)">—</strong></div>
        </div>
      </section>
    `}if(l.settingsSection==="security"&&(T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الأمان","Security")}</h2>
            <p>${e("تغيير كلمة المرور أو تسجيل الخروج من كافة الأجهزة.","Change your password or sign out from all devices.")}</p>
          </div>
        </div>
        ${vt(),ut(!1),""}
        <form data-action="change-password">
          <div class="form-grid" style="margin-top:18px">
            <div class="field"><label>${e("كلمة المرور الحالية","Current password")}</label><input type="password" name="oldPassword" autocomplete="current-password" required /></div>
            <div class="field"><label>${e("كلمة المرور الجديدة","New password")}</label><input type="password" name="newPassword" minlength="10" autocomplete="new-password" required /></div>
          </div>
          <div class="form-actions" style="margin-top:20px"><button type="submit" class="btn btn-primary">${b("save")}</button></div>
        </form>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        <div class="security-devices-panel">
          <div class="security-devices-head">
            <div>
              <h3 class="security-devices-title">
                ${n("shield",16)}
                <span>${e("الأجهزة النشطة وتسجيلات الدخول الأخيرة","Recent Devices & Active Sessions")}</span>
                <span class="security-devices-count" id="security-devices-count">${Array.isArray(L?.devices)?L.devices.length:0}</span>
              </h3>
              <p class="security-devices-sub">
                ${e("الأجهزة التي سجّلت الدخول فعلياً إلى حسابك، مع المتصفح ونظام التشغيل والموقع التقريبي.","Verified devices that signed into your account, with OS, browser, masked IP, and last activity.")}
              </p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="refresh-auth-devices">
              ${n("refresh",13)} ${e("تحديث الأجهزة","Refresh")}
            </button>
          </div>
          <div id="security-recent-devices-container">
            ${ke(L,!L)}
          </div>
        </div>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        ${F()&&!O()?`
        <div style="margin-bottom:28px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="font-size:15px;margin:0 0 4px;display:flex;align-items:center;gap:6px;">
                ${n("lock",16)}
                <span>${e("مفاتيح المرور (Apple Passkeys / Touch ID)","Apple Passkeys / Biometric Auth")}</span>
              </h3>
              <p style="color:var(--muted);font-size:12px;margin:0;">
                ${e("تسجيل دخول فوري أو تحقق ثنائي (2FA) لحسابك الإداري عبر Face ID / Touch ID / iCloud Keychain.","Passwordless sign-in or 2FA for your admin account via Face ID / Touch ID / iCloud Keychain.")}
              </p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="register-admin-passkey">
              ${n("plus",14)} ${e("إضافة Apple Passkey","Add Apple Passkey")}
            </button>
          </div>
          ${Array.isArray(l._adminPasskeys)?l._adminPasskeys.length>0?`
              <div style="display:grid;gap:10px;margin-bottom:14px;">
                ${l._adminPasskeys.map(m=>`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);">
                    <div>
                      <div style="font-weight:700;font-size:13px;color:var(--ink);">${s(m.name||"Apple Passkey")}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">
                        ${e("أُضيف:","Added:")} ${m.createdAt?ye(m.createdAt):"-"}
                        ${m.lastUsedAt?` · ${e("آخر استخدام:","Last used:")} ${ye(m.lastUsedAt)}`:""}
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--red);" data-action="delete-admin-passkey" data-cred-id="${s(m.id)}">
                      ${n("trash",14)} ${e("حذف","Remove")}
                    </button>
                  </div>
                `).join("")}
              </div>
              <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);cursor:pointer;font-size:12px;">
                <input type="checkbox" data-action="toggle-passkey-2fa" ${l._requirePasskey2fa?"checked":""} style="accent-color:var(--teal);width:16px;height:16px;" />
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
    `),l.settingsSection==="notifications"){setTimeout(()=>{pt(!1)},0);const m=wt(),x=ft()&&!xt(),i=m==="granted",S=m==="denied",u=ct(),f=!x&&i&&u,D=x?e("مدعومة عبر إضافة التطبيق للشاشة الرئيسية (PWA)","Supported via Add to Home Screen (PWA)"):S?e("محظورة من إعدادات المتصفح — اسمح بها من أيقونة القفل بشريط العنوان","Blocked in browser settings — allow via the lock icon in your address bar"):f?e("مفعّلة وتستقبل التنبيهات الفورية على هذا المتصفح","Active and receiving alerts on this browser"):i?e("متوقفة مؤقتاً على هذا الجهاز — فعّل المفتاح لاستئناف التنبيهات","Paused on this device — turn on the switch to resume alerts"):e("متوقفة — فعّل المفتاح لطلب صلاحية إشعارات المتصفح","Off — toggle on to enable browser notifications");T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الإشعارات والتنبيهات","Notifications & Alerts")}</h2>
            <p>${e("تخصيص قنوات وصول التنبيهات الفورية وإشعارات المتصفح لسطح المكتب والهواتف الذكية.","Configure real-time notification channels and alerts for desktop and mobile.")}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="send-test-notification">
            ${n("bell",14)} ${e("إرسال إشعار تجريبي فوري","Send Test Notification")}
          </button>
        </div>

        <div class="settings-notif-stack">
          <!-- 1. Browser Web Notifications Card with Interactive Toggle Switch -->
          <div class="settings-notif-card">
            <div class="settings-notif-info">
              <span class="attention-icon ${f?"teal":S?"red":"blue"}">
                ${n("bell",16)}
              </span>
              <div class="settings-notif-copy">
                <strong class="settings-notif-title">
                  ${e("إشعارات سطح المكتب والمتصفح والجوال (Web Alerts)","Desktop & Mobile Web Notifications")}
                </strong>
                <p class="settings-notif-desc">
                  ${e("تسمح للموقع بإرسال تنبيهات فورية للنظام حتى عندما يكون المتصفح في الخلفية أو شاشة الهاتف مغلقة.","Allows the platform to deliver native system notifications even when the browser is in the background or screen locked.")}
                </p>
                <div class="settings-notif-state ${f?"is-on":S?"is-blocked":"is-off"}">
                  ${f?n("check",12):S?n("close",12):n("info",12)}
                  <span>${s(D)}</span>
                </div>
              </div>
            </div>
            <div class="settings-notif-controls">
              ${f?`
                <button type="button" class="btn btn-ghost btn-sm" data-action="test-browser-notification" style="color:var(--teal);">
                  ${n("bell",13)} ${e("تجربة","Test")}
                </button>
              `:x?`
                <button type="button" class="btn btn-soft btn-sm" data-action="show-ios-notification-guide">
                  ${n("info",13)} ${e("دليل iPhone","iPhone Guide")}
                </button>
              `:""}
              <label class="darc-toggle-switch ${S?"is-disabled":""}" title="${e("تفعيل أو إيقاف إشعارات هذا المتصفح","Toggle browser notifications on or off")}">
                <input
                  type="checkbox"
                  id="browser-notifications-toggle"
                  data-action="toggle-browser-notifications"
                  ${f?"checked":""}
                  aria-label="${e("تفعيل إشعارات المتصفح","Enable browser notifications")}"
                />
                <span class="darc-toggle-slider"></span>
              </label>
            </div>
          </div>

          <!-- 2. Audio Chimes Card -->
          <div class="settings-notif-card">
            <div class="settings-notif-info">
              <span class="attention-icon teal">
                ${n("volume",16)}
              </span>
              <div class="settings-notif-copy">
                <strong class="settings-notif-title">
                  ${e("النغمة التنبيهية الفاخرة (Audio Chime)","Acoustic Alert Chime")}
                </strong>
                <p class="settings-notif-desc">
                  ${e("نغمة صوتية هادئة مدمجة باستخدام Web Audio API تعزف فورياً عند وصول أي تنبيه في الوقت الفعلي.","Subtle built-in harmonic chime generated via Web Audio API playing whenever a live alert arrives.")}
                </p>
              </div>
            </div>
            <div class="settings-notif-controls">
              <button type="button" class="btn btn-soft btn-sm" data-action="play-test-chime" style="display:inline-flex;align-items:center;gap:6px;">
                ${n("volume",14)} ${e("استمع للنغمة","Play Chime")}
              </button>
            </div>
          </div>

          <!-- 3. Real Connected Notification Channels Health Matrix -->
          <div class="settings-channels-panel">
            <div class="settings-channels-head">
              <div>
                <strong class="settings-notif-title">
                  ${e("جاهزية قنوات الإرسال المربوطة","Connected Notification Channels")}
                </strong>
                <p class="settings-notif-desc">
                  ${e("فحص حي ومباشر لحالة اتصال كل قناة إرسال على الخادم.","Live health status verified directly from backend service gateways.")}
                </p>
              </div>
              <button type="button" class="btn btn-ghost btn-sm" data-action="refresh-notification-channels">
                ${n("refresh",13)} ${e("فحص الاتصال","Recheck")}
              </button>
            </div>
            <div class="settings-channels-grid" id="settings-channels-matrix">
              ${xe(B,!B)}
            </div>
          </div>
        </div>
      </section>
    `}if(l.settingsSection==="accounts"&&c){const m=F()||C("view_user_activity"),x=F()||C("manage_users"),i=F()||C("manage_existing_account_permissions")||C("manage_users"),S=F()&&!O();let u=l.data?.users||[];a!=="usr_ahmad"&&(u=u.filter(f=>f.id!=="usr_ahmad")),T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("accounts")}</h2>
            <p>${e("الحسابات الحالية وصلاحية كل عضو. يمكنك إضافة أو تعديل أو تعطيل الحسابات من هنا.","Current accounts and each member’s access. Add, edit, or deactivate them here.")}</p>
          </div>
          ${x?`<button class="btn btn-primary btn-sm" data-action="new-user">${n("plus",14)} ${b("addMember")}</button>`:""}
        </div>
        <div class="table-wrap team-accounts-table-wrap">
          <table class="data-table team-accounts-table">
            <thead>
              <tr>
                <th>${b("team")}</th>
                <th>${b("role")}</th>
                <th>${b("email")}</th>
                <th>${e("رقم الجوال / واتساب","Phone / WhatsApp")}</th>
                <th>${b("accountStatus")}</th>
                ${m?`<th>${e("آخر ظهور ونشاط","Last Seen & Activity")}</th>`:""}
                ${i?"<th></th>":""}
              </tr>
            </thead>
            <tbody>
              ${u.map(f=>{const D=f.id==="usr_ahmad",N=f.phone||f.customFields?.phone||"";return`
                  <tr>
                    <td>
                      <div class="team-member">
                        ${Le(f)}
                        <div class="team-member-copy">
                          <strong>${s(e(f.name,f.nameEn||f.name))}</strong>
                          <span>${s(e(f.jobTitleAr||(D?"المبرمج / مدير النظام":""),f.jobTitleEn||f.jobTitleAr||""))}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${D?`<span class="stealth-dev-badge">${n("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:s(X(f))}
                    </td>
                    <td class="team-email-cell">
                      ${f.email?`<span dir="ltr">${s(f.email)}</span>`:`<span style="color:var(--muted)">${b("noEmail")}</span>`}
                    </td>
                    <td class="team-phone-cell">
                      ${N?`<span class="team-phone-pill" dir="ltr">${n("phone",12)}<span>${s(N)}</span></span>`:`<span class="team-phone-empty">${e("غير مسجل","Not set")}</span>`}
                    </td>
                    <td>
                      <span class="status-badge ${f.status==="active"?"done":"not_started"}">${f.status==="active"?b("activeAccount"):b("pendingAccount")}</span>
                    </td>
                    ${m?`
                      <td>
                        ${mt(f)}
                      </td>
                    `:""}
                    ${i?`
                      <td>
                        <div class="role-actions">
                          ${D?`
                            <button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${s(f.id)}">${b("edit")}</button>
                          `:`
                            <button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${s(f.id)}">${b("edit")}</button>
                            ${f.id!==l.data?.user?.id?`
                              <button class="btn btn-soft btn-sm" data-action="force-password-user" data-user-id="${s(f.id)}" title="${f.status==="pending"?e("تفعيل الحساب يدوياً","Activate manually"):e("تغيير كلمة المرور","Change password")}">${n(f.status==="pending"?"check":"settings",13)}</button>
                              ${S?`<button class="btn btn-soft btn-sm" data-action="impersonate-user" data-user-id="${s(f.id)}" title="${e("دخول كـ هذا الحساب","Impersonate this account")}">${n("user",13)}</button>`:""}
                            `:""}
                            ${f.id!==l.data?.user?.id&&f.email?`<button class="btn btn-ghost btn-sm" data-action="invite-user" data-user-id="${s(f.id)}">${n("send",13)}</button>`:""}
                            ${f.id!==l.data?.user?.id?`<button class="btn btn-danger btn-sm" data-action="deactivate-user" data-user-id="${s(f.id)}">${n("trash",13)}</button>`:""}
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
    `}if(l.settingsSection==="roles"&&(t||C("manage_roles"))&&(T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("roles")}</h2>
            <p>${e("إدارة الأدوار وصلاحيات الوصول للنظام.","Manage roles and access permissions across the system.")}</p>
          </div>
          ${t||C("manage_roles")?`<button class="btn btn-primary btn-sm" data-action="new-role">${n("plus",14)} ${b("addRole")}</button>`:""}
        </div>
        <div class="role-list">
          ${(l.data?.roles||[]).map(m=>`
            <div class="role-row">
              <div class="role-copy">
                <div class="role-title-row">
                  <strong class="role-name">${s(e(m.nameAr,m.nameEn))}</strong>
                  ${m.builtIn?`<span class="role-system-badge">${n("shield",11)} ${b("builtIn")}</span>`:""}
                </div>
                <p class="role-desc">${s(e(m.descriptionAr,m.descriptionEn))}</p>
                <div class="role-meta">${(m.permissions||[]).includes("*")?e("صلاحية كاملة","Full access"):`${(m.permissions||[]).length} ${b("permissionCount")}`}</div>
              </div>
              <div class="role-actions">
                <button class="btn btn-soft btn-sm" data-action="open-role" data-role-id="${s(m.id)}">${n("edit",13)} ${b("edit")}</button>
                ${m.builtIn?"":`<button class="btn btn-danger btn-sm" data-action="delete-role" data-role-id="${s(m.id)}">${n("trash",13)}</button>`}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `),l.settingsSection==="trash"&&h){if(!l.trash&&typeof sessionStorage<"u")try{const v=sessionStorage.getItem("darc_trash_cache");v&&(l.trash=JSON.parse(v))}catch{}!l.trashLoaded&&!l._trashFetching&&(l._trashFetching=!0,j("/api/trash").then(v=>{l.trash=Array.isArray(v)?v:v.trash||[...(v.projects||[]).map(g=>({...g,type:"project"})),...(v.tasks||[]).map(g=>({...g,type:"task"})),...(v.documents||[]).map(g=>({...g,type:"document"}))],l.trashLoaded=!0,l._trashFetching=!1;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(l.trash))}catch{}typeof window.renderView=="function"&&window.renderView()}).catch(v=>{l._trashFetching=!1,console.error("[Trash fetch error]",v)}));const m=l.trash||[],x=l.trashFilter||"all",i=(l.trashQuery||"").trim().toLowerCase(),S=m.filter(v=>{if(x!=="all"&&v.type!==x)return!1;if(!i)return!0;const g=(e(v.nameAr||v.titleAr,v.nameEn||v.titleEn)||v.name||v.title||v.originalName||"").toLowerCase(),E=(v.code||v.projectCode||"").toLowerCase(),p=(v.projectNameAr||v.projectNameEn||"").toLowerCase();return g.includes(i)||E.includes(i)||p.includes(i)}),u=m.filter(v=>v.type==="project").length,f=m.filter(v=>v.type==="task").length,D=m.filter(v=>v.type==="document").length,N=m.length?`
      <div class="trash-notice-banner">
        <div class="trash-notice-icon">${n("info",16)}</div>
        <div class="trash-notice-text">
          <strong>${e("سلة المحذوفات المركزية المحمية","Central Protected Trash Bin")}</strong>
          <p>${e("تحتفظ المنصة بالمشاريع والمهام والمستندات المحذوفة لمدة 30 يومًا قبل الحذف التلقائي. استعادة أي عنصر تعيده فوراً لمكانه دون فقدان أي بيانات.","Projects, tasks, and documents are retained for 30 days before permanent purging. Restoring any item recovers it immediately with full data integrity.")}</p>
        </div>
      </div>

      <div class="view-toolbar trash-filter-bar">
        <div class="trash-filter-group">
          <button type="button" class="btn btn-sm ${x==="all"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="all">
            ${n("layers",14)}
            <span>${e("الكل","All")}</span>
            <span class="badge ${x==="all"?"badge-on-primary":"badge-neutral"}">${m.length}</span>
          </button>
          <button type="button" class="btn btn-sm ${x==="project"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="project">
            ${n("building",14)}
            <span>${e("المشاريع","Projects")}</span>
            <span class="badge ${x==="project"?"badge-on-primary":"badge-neutral"}">${u}</span>
          </button>
          <button type="button" class="btn btn-sm ${x==="task"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="task">
            ${n("checklist",14)}
            <span>${e("المهام","Tasks")}</span>
            <span class="badge ${x==="task"?"badge-on-primary":"badge-neutral"}">${f}</span>
          </button>
          <button type="button" class="btn btn-sm ${x==="document"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="document">
            ${n("document",14)}
            <span>${e("المستندات","Documents")}</span>
            <span class="badge ${x==="document"?"badge-on-primary":"badge-neutral"}">${D}</span>
          </button>
        </div>
        <div class="search-box search-sm trash-search-box">
          ${n("search",14)}
          <input type="search" placeholder="${e("بحث في المحذوفات...","Search deleted items...")}" value="${s(l.trashQuery||"")}" data-action="search-trash-input" />
        </div>
      </div>

      ${S.length?`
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
              ${S.map(v=>{const g=v.type==="project",E=v.type==="task",p=v.type==="document",_=e(v.nameAr||v.titleAr,v.nameEn||v.titleEn)||v.name||v.title||v.originalName||v.code||e("عنصر محذوف","Deleted item"),z=!g&&v.projectId?(l.data?.projects||[]).find(fe=>fe.id===v.projectId):null,q=v.projectNameAr||v.projectNameEn||(z?e(z.nameAr,z.nameEn||z.nameAr):null),ie=v.projectCode||z?.code,ne=p&&v.size?v.size>1048576?(v.size/1048576).toFixed(1)+" MB":Math.round(v.size/1024)+" KB":"",ge=t||C("manage_trash")||v.uploaderId===a;return`
                  <tr class="trash-row">
                    <td>
                      <div class="trash-item-cell">
                        <div class="trash-item-icon ${g?"is-project":E?"is-task":"is-doc"}">
                          ${n(g?"building":E?"checklist":"document",14)}
                        </div>
                        <div>
                          <strong class="trash-item-title">${s(_)}</strong>
                          ${v.code||g?`<span class="trash-item-code">${s(v.code||v.id)}</span>`:""}
                          ${p&&ne?`<span class="trash-item-code" style="color:var(--muted);">${ne}</span>`:""}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="type-pill ${g?"type-project":E?"type-task":"type-doc"}">
                        ${n(g?"building":E?"checklist":"document",11)}
                        ${g?e("مشروع","Project"):E?e("مهمة","Task"):e("مستند","Document")}
                      </span>
                    </td>
                    <td>
                      <span class="trash-parent-badge">
                        ${g?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);">${e("مشروع رئيسي","Primary Project")}</span>`:q?`${n("building",11)} <span>${s(q)}${ie?` (${s(ie)})`:""}</span>${p&&(v.taskTitleAr||v.taskTitleEn)?` <span style="font-size:11px;color:var(--muted)">· ${s(e(v.taskTitleAr,v.taskTitleEn||v.taskTitleAr))}</span>`:""}`:'<span style="color:var(--muted)">—</span>'}
                      </span>
                    </td>
                    <td>
                      ${v.status?`<span class="status-badge ${s(v.status)}">${s(te(v.status))}</span>`:'<span style="color:var(--muted)">—</span>'}
                    </td>
                    <td>
                      <span class="trash-date" title="${s(v.deletedAt||"")}">
                        ${ye(v.deletedAt,!0)}
                      </span>
                    </td>
                    <td style="text-align:${l.lang==="ar"?"left":"right"}">
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        <button class="btn btn-soft btn-sm restore-btn" data-action="restore-item" data-type="${s(v.type)}" data-id="${s(v.id)}" title="${e("استعادة العنصر وإعادته للعمل","Restore item to active")}">
                          ${n(l.lang==="ar"?"arrow":"arrowLeft",12)} ${e("استعادة","Restore")}
                        </button>
                        ${ge?`
                          <button class="btn btn-danger btn-sm" data-action="purge-trash-item" data-type="${s(v.type)}" data-id="${s(v.id)}" title="${e("حذف العنصر نهائياً","Permanently delete item")}">
                            ${n("trash",12)} ${e("حذف نهائي","Purge")}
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
          ${n("search",22)}
          <span>${e("لا توجد نتائج تطابق بحثك في سلة المهملات.","No items match your search in trash.")}</span>
        </div>
      `}
    `:!l.trashLoaded&&!m.length?`
      <div style="padding:48px 20px;text-align:center;">
        <div style="width:32px;height:32px;margin:0 auto 14px;border:3px solid var(--line);border-top-color:var(--teal);border-radius:50%;animation:spin 0.75s linear infinite;"></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">${e("جاري فحص واسترجاع عناصر سلة المهملات...","Loading recycle bin items...")}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${e("يتم جلب المشاريع والمهام والمستندات المحذوفة من الخادم...","Fetching deleted projects, tasks, and drawings from server...")}</div>
      </div>
    `:`
      <div class="empty">
        ${n("trash",24)}
        <span>${e("سلة المهملات فارغة، لا توجد عناصر محذوفة حالياً.","Trash is empty, no deleted items found.")}</span>
      </div>
    `;T=`
      <section class="setting-section">
        <div class="panel-head">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>${e("سلة المهملات","Recycle Bin")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${!l.trashLoaded&&!m.length?e("جاري التحميل...","Loading..."):`${m.length} ${e("عناصر","items")}`}
              </span>
            </div>
            <p>${e("استعراض واستعادة المشاريع والمهام والمستندات المحذوفة مؤقتاً، أو حذفها نهائياً.","Review, restore, or permanently purge temporarily deleted projects, tasks, and documents.")}</p>
          </div>
          ${(t||C("manage_trash"))&&m.length>0?`
            <div class="page-actions">
              <button class="btn btn-danger btn-sm" data-action="empty-trash" title="${e("حذف كافة العناصر المحذوفة نهائياً من قاعدة البيانات","Permanently erase all deleted items")}">
                ${n("trash",13)} ${e("إفراغ سلة المهملات","Empty Trash")}
              </button>
            </div>
          `:""}
        </div>
        ${N}
      </section>
    `}if(l.settingsSection==="audit"&&(t||C("view_audit_logs"))){const m=[...l.data?.auditLogs||[]].sort((g,E)=>new Date(E.createdAt).getTime()-new Date(g.createdAt).getTime()),x=l.auditFilterAction||"all",i=l.auditFilterEntity||"all",S=l.auditFilterUser||"all",u=(l.auditSearchQuery||"").trim().toLowerCase(),f=m.filter(g=>{if(x!=="all"&&g.action!==x||i!=="all"&&(g.entityType||g.entity_type)!==i||S!=="all"&&(g.userId||g.user_id||g.user?.id)!==S)return!1;if(u){const E=g.user||(g.userId?(l.data?.users||[]).find(fe=>fe.id===g.userId):null),p=(E&&e(E.name,E.nameEn||E.name)||"").toLowerCase(),{actionLabel:_,entityLabel:z}=Se(g),q=(_||g.action||"").toLowerCase(),ie=(z||g.entityType||"").toLowerCase(),ne=(g.id||g.entityId||"").toLowerCase(),ge=g.details&&typeof g.details=="object"?JSON.stringify(g.details).toLowerCase():String(g.details||"").toLowerCase();if(!(p.includes(u)||q.includes(u)||ie.includes(u)||ne.includes(u)||ge.includes(u)))return!1}return!0});l._lastFilteredAuditLogs=f;const D=[["all",e("كافة العمليات","All Actions")],["create",e("إنشاء جديد","Create")],["update",e("تعديل بيانات","Update")],["status_change",e("تغيير حالة","Status Change")],["delete",e("نقل للمهملات","Delete / Trash")],["restore",e("استعادة","Restore")],["purge",e("حذف نهائي","Purge")],["export_report",e("تصدير تقرير","Export Report")],["login",e("تسجيل دخول","Sign In")],["invite",e("دعوة مستخدم","Invite")]],N=[["all",e("كافة العناصر","All Entities")],["project",e("المشاريع","Projects")],["task",e("المهام","Tasks")],["document",e("المستندات","Documents")],["user",e("المستخدمين","Users")],["role",e("الأدوار والصلاحيات","Roles")],["company",e("إعدادات الشركة","Company Settings")],["report",e("التقارير","Reports")]],v=x!=="all"||i!=="all"||S!=="all"||!!u;T=`
      <section class="setting-section">
        <div class="panel-head" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2>${b("audit")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${f.length} ${e("عملية معروضة","events shown")}
              </span>
              ${v?`
                <span class="mini-badge" style="padding:3px 8px;font-size:10px;background:var(--surface-soft);color:var(--muted);border:1px solid var(--line);">
                  ${e("من أصل","out of")} ${m.length}
                </span>
              `:""}
            </div>
            <p>${e("سجل رقابي شامل يسجل هوية المنفذ بدقة، ونوع النشاط، وتاريخ وساعة التعديل بالثواني.","Comprehensive audit trail tracking user identity, activity type, and exact timestamp down to the second.")}</p>
          </div>
          <div class="page-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${l.auditFullHistoryLoaded?"":`
              <button class="btn btn-ghost btn-sm" data-action="load-full-audit" title="${e("جلب الأرشيف الكامل للسجلات من السيرفر","Load complete audit archive")}">
                ${n("refresh",13)} ${e("تحميل الأرشيف الكامل","Load All History")}
              </button>
            `}
            <button class="btn btn-soft btn-sm" data-action="export-audit-xls" title="${e("تصدير السجل كملف Excel منسق","Export as styled Excel file")}">
              ${n("download",13)} ${e("تصدير Excel","Export Excel")}
            </button>
            <button class="btn btn-primary btn-sm" data-action="print-audit-pdf" title="${e("معاينة وطباعة تقرير رسمي وحفظه كـ PDF","Print or save executive PDF report")}">
              ${n("printer",13)} ${e("طباعة تقرير PDF","Print / PDF")}
            </button>
          </div>
        </div>

        <div class="view-toolbar audit-toolbar" style="gap:10px;margin-bottom:16px;">
          <div class="search-box audit-search-box">
            ${n("search",14)}
            <input type="search" placeholder="${e("بحث فوري بالمنفذ، العملية، أو التفاصيل...","Search by actor, action, details...")}" value="${s(l.auditSearchQuery||"")}" data-action="search-audit-input" />
          </div>
          <div class="audit-toolbar-filters">
            <select class="filter-select select-compact" data-action="filter-audit-action">
              ${D.map(([g,E])=>`<option value="${g}" ${x===g?"selected":""}>${E}</option>`).join("")}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-entity">
              ${N.map(([g,E])=>`<option value="${g}" ${i===g?"selected":""}>${E}</option>`).join("")}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-user">
              <option value="all">${e("كافة المستخدمين","All Users")}</option>
              ${(l.data?.users||[]).map(g=>`<option value="${g.id}" ${S===g.id?"selected":""}>${s(e(g.name,g.nameEn||g.name))}</option>`).join("")}
            </select>
            ${v?`
              <button class="btn btn-ghost btn-sm audit-clear-btn" data-action="reset-audit-filters" title="${e("إعادة تعيين الفلاتر","Reset filters")}">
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
                  <th style="padding:12px 14px;text-align:${l.lang==="ar"?"left":"right"};">${e("التاريخ والوقت الدقيق","Exact Date & Time")}</th>
                </tr>
              </thead>
              <tbody>
                ${f.map(g=>{const E=g.user||(g.userId?(l.data?.users||[]).find(fe=>fe.id===g.userId):null),p=E?e(E.name,E.nameEn||E.name):e("النظام","System"),_=E?X(E):e("تلقائي","Automated"),z=Fe(g.createdAt),{badgeClass:q,actionLabel:ie,entityLabel:ne,detailHtml:ge}=Se(g);return`
                    <tr style="border-bottom:1px solid var(--line);transition:background 0.15s ease;">
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          ${Le(E)}
                          <div>
                            <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${s(p)}</div>
                            <div style="font-size:10.5px;color:var(--muted);">${s(_)}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span class="badge ${q}" style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">
                            ${s(ie)}
                          </span>
                          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">${s(ne)}</span>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;color:var(--ink);font-size:12px;">
                        ${ge}
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;text-align:${l.lang==="ar"?"left":"right"};white-space:nowrap;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${s(z.date)}</div>
                        <div style="font-size:11px;color:var(--muted);font-family:monospace;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${n("clock",11)}
                          <span>${s(z.time)}</span>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `:`
          <div class="empty">
            ${n(v?"search":"checklist",24)}
            <span>${v?e("لا توجد عمليات تطابق معايير التصفية المحددة.","No audit logs match the selected filter criteria."):e("لا توجد عمليات مسجلة حتى الآن.","No audit logs recorded yet.")}</span>
            ${v?`
              <button class="btn btn-soft btn-sm" data-action="reset-audit-filters" style="margin-top:10px;">
                ${e("إعادة تعيين الفلاتر","Reset filters")}
              </button>
            `:""}
          </div>
        `}
      </section>
    `}if(l.settingsSection==="analytics"&&w&&(T=et()),l.settingsSection==="diagnostics"&&y&&(T=it()),l.settingsSection==="vault"&&I&&(T=ot(),requestAnimationFrame(()=>{se()})),l.settingsSection==="whatsapp"&&r){const m=O(),x=l.data?.company?.customFields?.whatsapp||l.data?.company?.custom_fields?.whatsapp||{};T=`
      <section class="setting-section">
        ${m?`
          <div class="demo-whatsapp-banner" style="background:rgba(13,98,105,0.08);border:1px solid rgba(13,98,105,0.25);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
            <span style="color:var(--teal);display:flex;align-items:center;">${n("shield",22)}</span>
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
          <span class="status-badge ${x.enabled?"done":"neutral"}">
            ${x.enabled?e("مفعل نشط","Active"):e("معطل","Disabled")}
          </span>
        </div>

        <form data-action="update-whatsapp" class="settings-form" style="max-width:740px;display:grid;gap:18px;">
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:18px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
            <div>
              <strong style="display:block;font-size:14px;color:var(--ink);margin-bottom:4px;">${e("تفعيل إرسال التنبيهات عبر واتساب","Enable WhatsApp Notifications")}</strong>
              <span style="font-size:12px;color:var(--muted);">${e("إرسال إشعارات فورية لمهندسي الموقع والإدارة عند حدوث تغييرات حرجة.","Send instant alerts to field engineers & management upon critical updates.")}</span>
            </div>
            <label class="switch">
              <input type="checkbox" name="enabled" ${x.enabled?"checked":""} id="wa-toggle-enabled" />
              <span class="slider round"></span>
            </label>
          </div>

          <div class="form-grid">
            <div class="field">
              <label>${e("نوع مزود البوابة (Provider)","Gateway Provider")}</label>
              <select name="provider" class="select-compact" style="width:100%;height:42px;">
                <option value="evolution" ${x.provider!=="webhook"?"selected":""}>Evolution API / Baileys</option>
                <option value="webhook" ${x.provider==="webhook"?"selected":""}>Webhook (Custom Webhook URL)</option>
              </select>
            </div>

            <div class="field">
              <label>${e("اسم جلسة الربط (Instance Name)","Instance Name")}</label>
              <input type="text" name="instanceName" value="${s(x.instanceName||"darc-workspace")}" placeholder="darc-workspace" required />
            </div>
          </div>

          <div class="field">
            <label>${e("رابط خادم البوابة (Server Gateway URL) *","Server Gateway URL *")}</label>
            <input type="url" name="serverUrl" value="${s(x.serverUrl||"")}" placeholder="https://evolution-api.example.com" />
            <small style="font-size:11px;color:var(--muted);margin-top:4px;display:block;">${e("رابط خادم Evolution API الخاص بمكتبكم (أو رابط الـ Webhook المستلم).","Your office Evolution API instance URL or receiving Webhook.")}</small>
          </div>

          <div class="field">
            <label>${e("مفتاح الأمان (API Key / Token)","API Key / Token")}</label>
            <input type="password" name="apiKey" value="${s(x.apiKey||"")}" placeholder="••••••••••••••••" />
          </div>

          <div class="field">
            <label>${e("المستلم الافتراضي / قروب الواتساب (اختياري)","Default Recipient / WhatsApp Group (Optional)")}</label>
            <input type="text" name="recipient" value="${s(x.recipient||"")}" placeholder="${e("كود قروب واتساب المهندسين (1203630...@g.us) أو رقم جوال الإدارة","WhatsApp Group JID (1203630...@g.us) or Management Phone")}" />
            <small style="font-size:11px;color:var(--teal);margin-top:4px;display:block;">${e("ملاحظة: هذا الحقل اختياري. في حال عدم وجود قروب حالياً، يمكنك تركه فارغاً وسيتكفل النظام بإرسال كافة التنبيهات والمنشن كرسائل فردية مباشرة إلى هواتف المهندسين والمدير المسجلة في حساباتهم.","Note: This field is optional. If you do not have a group yet, leave it blank and the system will automatically send alerts & mentions directly to engineers & manager personal phones.")}</small>
          </div>

          <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:16px;">
            <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:10px;">${e("أحداث التنبيه الفوري التلقائية:","Automated Trigger Events:")}</strong>
            <div style="display:grid;gap:8px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnCollectiveMention" ${x.notifyOnCollectiveMention!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${n("megaphone",13)} ${e("عند المنشن الجماعي (@all / @الكل): إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة حتى المدير","When collective mention (@all / @everyone): send direct alert to all project members and managers")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="sendGroupBroadcast" ${x.sendGroupBroadcast?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${n("users",13)} ${e("إرسال نسخة لقروب الواتساب العام (في حال إدخال كود القروب في الحقل أعلاه)","Send a copy to the WhatsApp Group (if Group JID is set above)")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnBlocked" ${x.notifyOnBlocked!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${n("warning",13)} ${e("عند تعليق مهمة هندسية (Task Blocked) لتنبيه الموقع فوراً","When a task is blocked to alert field engineers instantly")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnApproval" ${x.notifyOnApproval!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${n("search",13)} ${e("عند إحالة مهمة للمراجعة والاعتماد (Review / Approval)","When a deliverable is submitted for review & approval")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnDrawing" ${x.notifyOnDrawing!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${n("compass",13)} ${e("عند اعتماد أو رفع مخطط معماري أو إنشائي جديد (New Drawing)","When an architectural or structural drawing is approved/uploaded")}</span>
              </label>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:10px;">
            <button type="submit" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:7px;">
              ${n("check",14)} <span>${e("حفظ إعدادات واتساب","Save WhatsApp Settings")}</span>
            </button>
            <button type="button" class="btn btn-soft" data-action="test-whatsapp" style="display:inline-flex;align-items:center;gap:7px;">
              <span>${n("phone",13)}</span> <span>${e("إرسال تنبيه تجريبي للواتساب","Send Test WhatsApp Alert")}</span>
            </button>
          </div>
        </form>
      </section>
    `}const P=t||C("manage_settings")||C("manage_roles")||C("manage_users")||C("manage_trash")||C("view_audit_logs");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${P?e("تحكم مركزي","CENTRAL CONTROL"):e("الملف الشخصي","USER PROFILE")}</p>
        <h1>${P?b("settings"):e("الملف الشخصي والأمان","Profile & Security")}</h1>
        <p>${P?e("إدارة إعدادات الشركة والحسابات والأدوار والنظام.","Manage workspace, accounts, roles, and settings."):e("إدارة معلومات حسابك وكلمة المرور وصورتك الشخصية.","Manage your account info, password, and personal avatar.")}</p>
      </div>
      <div class="page-actions">
        <span class="status-badge done">${n(t?"shield":"user",13)} ${s(X(k))}</span>
      </div>
    </div>
    <div class="settings-layout">
      <aside class="settings-nav">
        ${A.map(([m,x])=>`<button class="${l.settingsSection===m?"active":""}" data-action="settings-section" data-section="${m}">${x}</button>`).join("")}
      </aside>
      <div class="settings-content">${T}</div>
    </div>
  `}var gt=[{id:"view_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض المشاريع",nameEn:"View Projects"},{id:"create_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إنشاء مشاريع جديدة",nameEn:"Create Projects"},{id:"edit_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"تعديل بيانات ومراحل المشاريع",nameEn:"Edit Projects"},{id:"delete_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"حذف المشاريع",nameEn:"Delete Projects"},{id:"manage_project_members",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة وتعيين أعضاء المشروع",nameEn:"Manage Project Members"},{id:"create_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إنشاء المهام والمخرجات",nameEn:"Create Tasks"},{id:"edit_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"تعديل تفاصيل وحالة المهام",nameEn:"Edit Tasks"},{id:"delete_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"حذف المهام",nameEn:"Delete Tasks"},{id:"assign_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إسناد وتوزيع المهام للمنفذين",nameEn:"Assign Tasks"},{id:"review_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"مراجعة المخرجات الهندسية",nameEn:"Review Deliverables"},{id:"approve_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"اعتماد وتوقيع المخرجات الهندسية",nameEn:"Approve Deliverables"},{id:"manage_reminders",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إدارة التذكيرات والمتابعات",nameEn:"Manage Reminders"},{id:"upload_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"رفع وإدارة المخططات والمستندات",nameEn:"Upload Documents"},{id:"delete_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"حذف المخططات والمستندات",nameEn:"Delete Documents"},{id:"manage_templates",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"إدارة مكتبة القوالب والمخرجات القياسية",nameEn:"Manage Templates Library"},{id:"view_dashboard",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض لوحة التحكم والمؤشرات",nameEn:"View Dashboard"},{id:"view_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض صفحة التقارير والمؤشرات",nameEn:"View Reports"},{id:"export_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"تصدير التقارير (Excel)",nameEn:"Export Reports (Excel)"},{id:"manage_users",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة ودعوة وتفعيل حسابات المستخدمين",nameEn:"Manage Users"},{id:"manage_existing_account_permissions",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"تعديل أدوار وصلاحيات الحسابات الموجودة",nameEn:"Manage Existing Account Permissions"},{id:"view_user_activity",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"متابعة أوقات دخول ونشاط المستخدمين",nameEn:"View User Logins & Activity Timestamps"},{id:"manage_roles",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إنشاء وتعديل الأدوار والصلاحيات",nameEn:"Manage Roles & Permissions"},{id:"manage_settings",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة إعدادات النظام والشركة ومساحة العمل",nameEn:"Manage Company & Settings"},{id:"manage_trash",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة واستعادة سلة المهملات",nameEn:"Manage Trash"},{id:"view_audit_logs",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"استعراض سجل الرقابة والعمليات الأمنية",nameEn:"View Audit Logs"}];function Jt(a=null){const t=l.data?.permissionsCatalog&&l.data.permissionsCatalog.length>=10?l.data.permissionsCatalog:gt,o=new Map;t.forEach(w=>{const y=w.category||"general",I=e(w.categoryAr||y,w.categoryEn||y);o.has(y)||o.set(y,{name:I,items:[]}),o.get(y).items.push(w)});const r=a?.id==="admin"||a?.permissions&&a.permissions.includes("*"),d=Array.from(o.entries()).map(([w,y])=>{const I=y.items.map(A=>{const k=A.id||A.key,T=e(A.nameAr||A.ar,A.nameEn||A.en||k),P=r||a?.permissions&&(a.permissions.includes(k)||typeof _e<"u"&&_e[k]&&a.permissions.includes(_e[k])),m=r?"disabled":"";return`
        <label class="permission-option" style="cursor:${r?"default":"pointer"};">
          <input type="checkbox" name="permissions" value="${s(k)}" ${P?"checked":""} ${m} />
          <span style="font-weight:500;">${s(T)}</span>
        </label>
      `}).join("");return`
      <div class="permission-category-group" style="margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:700;color:var(--teal);margin-bottom:6px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding-bottom:3px;">
          <span>${s(y.name)}</span>
          <span style="font-size:10px;font-weight:normal;color:var(--muted);">(${y.items.length})</span>
        </div>
        <div class="permission-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:6px;max-height:none;">
          ${I}
        </div>
      </div>
    `}).join(""),c=r?"":`
    <div style="display:flex;justify-content:space-between;align-items:center;margin:15px 0 8px;">
      <p class="field-hint" style="margin:0;font-weight:600;color:var(--ink);">${b("permissions")} <span style="font-weight:normal;color:var(--muted);font-size:11px;">(${t.length} ${e("صلاحية متاحة","available permissions")})</span></p>
      <div style="display:inline-flex;gap:6px;">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-select-all" style="font-size:11px;padding:2px 8px;">${e("تحديد الكل","Select All")}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-deselect-all" style="font-size:11px;padding:2px 8px;">${e("إلغاء التحديد","Deselect All")}</button>
      </div>
    </div>
  `,h=`
    <form id="role-form" data-role-id="${s(a?.id||"")}">
      <div class="form-grid">
        <div class="field full">
          <label>${b("nameAr")} *</label>
          <input name="nameAr" value="${s(a?.nameAr||"")}" required />
        </div>
        <div class="field full">
          <label>${b("roleDescription")}</label>
          <textarea name="descriptionAr" rows="2">${s(a?.descriptionAr||"")}</textarea>
        </div>
      </div>
      ${r?`
        <div class="role-modal-note" style="margin-top:15px;">
          ${e("مدير النظام يملك صلاحيات الإدارة الشاملة [*] الكاملة على كافة جوانب النظام والشركة ولا يمكن تقليصها.","The system administrator always keeps full root privileges [*] across all aspects of the system.")}
        </div>
      `:`
        ${c}
        <div style="max-height:360px;overflow-y:auto;padding-inline-end:4px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--surface-soft);">
          ${d}
        </div>
      `}
      <div class="modal-actions" style="margin-top:18px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${b("cancel")}</button>
        <button type="submit" class="btn btn-primary">${n("check",14)} ${a?b("save"):b("create")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=ze(a?e("تعديل الدور والصلاحيات","Edit role & permissions"):b("addRole"),e("تحديد الصلاحيات الدقيقة لهذا الدور ومجالات الوصول في النظام.","Define granular permissions and workspace access levels for this role."),h,"role","modal-lg");const $=document.getElementById("modal-root");if($){const w=$.querySelector("#btn-perm-select-all"),y=$.querySelector("#btn-perm-deselect-all");w&&w.addEventListener("click",()=>{$.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(I=>I.checked=!0)}),y&&y.addEventListener("click",()=>{$.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(I=>I.checked=!1)})}}function Kt(a=null){if(a?.id==="usr_ahmad"&&l.data?.user?.id!=="usr_ahmad")return R(e("لا يمكن تعديل حساب مدير ومطور النظام.","System Developer account is protected."),!0);if(!a&&!F()&&!C("manage_users"))return R(b("adminOnly"),!0);const t=!F()&&!C("manage_users"),o=t?"disabled":"",r=(l.data?.roles||[]).filter(c=>F()||c.id!=="admin"),d=`<form id="user-form" data-user-id="${s(a?.id||"")}" data-permission-only="${t}"><div class="form-grid"><div class="field full"><label>${b("nameAr")}</label><input name="name" value="${s(a?.name||"")}" ${o} required /></div><div class="field"><label>${b("jobTitle")}</label><input name="jobTitleAr" value="${s(a?.jobTitleAr||"")}" ${o} /></div><div class="field"><label>${b("email")}</label><input name="email" type="email" value="${s(a?.email||"")}" placeholder="name@darc.com" ${o} /></div><div class="field"><label>${e("رقم الواتساب للتنبيهات","WhatsApp Phone")}</label><input name="phone" type="tel" dir="ltr" value="${s(a?.phone||a?.customFields?.phone||"")}" placeholder="${e("مثال: +966501234567","e.g. +966501234567")}" pattern="^\\+?[0-9]{7,16}$" ${o} /></div><div class="field"><label>${b("role")}</label><select name="roleId">${r.map(c=>`<option value="${s(c.id)}" ${a?.roleId===c.id?"selected":""}>${s(e(c.nameAr,c.nameEn))}</option>`).join("")}</select></div></div><div class="field-hint">${t?e("يمكنك هنا تغيير دور الحساب الموجود فقط. إدارة الاسم والبريد والحذف وإضافة الحسابات محصورة بأحمد مدير النظام.","Here you can change the role of an existing account only. Names, email, deletion, and account creation remain restricted to Ahmed, the system administrator."):e("إذا تركت البريد فارغًا يبقى الحساب مسجلًا داخل الفريق بانتظار دعوة. عند إضافة بريد يمكنك إرسال دعوة من قائمة الحسابات.","If email is left blank, the member remains in the team directory awaiting an invite. Add an email to send an invitation from Accounts.")}</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${b("cancel")}</button><button type="submit" class="btn btn-primary">${n("check",14)} ${a?t?e("حفظ الصلاحية","Save permission"):b("save"):b("create")}</button></div></form>`;document.getElementById("modal-root").innerHTML=ze(a?t?e("تعديل صلاحية الحساب","Change account permission"):e("تعديل حساب العضو","Edit member account"):b("addMember"),e("الصلاحية تحدد ما يستطيع العضو رؤيته وتعديله داخل المشاريع.","The role defines what this member can see and change across projects."),d,"user")}export{Zt as i,ta as n,ea as r,aa as t};
