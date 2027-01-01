import{t as Ie}from"./rolldown-runtime-BvFgDX7w.js";import{$ as it,A as be,At as se,D as nt,E as Ct,F as C,Ft as ce,I as J,It as b,J as s,Kt as o,Lt,M as Pt,Ot as oe,P as ze,Pt as q,Q as rt,R as Rt,S as Ze,U as $e,V as e,Vt as Ge,Wt as R,Y as Mt,Z as qe,bt as Be,dt as r,et,ft as tt,gt as F,k as Nt,p as O,pt as j,tt as zt}from"./core-boot-DRg4uJNy.js";import{a as at,i as Bt,n as jt,r as Ut}from"./core-events-BMzLKqwA.js";var fa=Ie({fetchAnalyticsData:()=>dt,getDemoAnalyticsFallback:()=>_e,renderAnalyticsSection:()=>pt}),ot="darc_analytics_cache_v2",Ft=3e4,z=null,le=0,ve=null,Se="";typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{z=null,le=0,ve=null,Se=""});try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(ot);if(a){const t=JSON.parse(a);t&&t.data&&typeof t.data=="object"&&(z=t.data,le=Number(t.ts)||0)}}}catch{}function _e(){const a={today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}};return{isDemo:!0,timeframes:a,stats:{totalVisits:1482,uniqueVisitors:628,activeSessions:14,timeframes:a,avgTimeSpentFormattedAr:"9 دقائق و 15 ثانية",avgTimeSpentFormattedEn:"9m 15s",healthScore:"100%",crashFreeRate:"99.9%",bounceRate:"11.8%",returnRate:"72.4%",edgeLatency:"24ms",avgEdgeLatencyMs:24,activeAnomaliesCount:0,totalAnomaliesLogged:1},countries:[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:652,percent:44},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:485,percent:32.7},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:148,percent:10},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:95,percent:6.4},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:58,percent:3.9},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:44,percent:3}],cities:[{name:"Dubai",visits:420},{name:"Riyadh",visits:310},{name:"Abu Dhabi",visits:232},{name:"Doha",visits:148},{name:"Jeddah",visits:125},{name:"Kuwait City",visits:95}],devices:{desktop:934,mobile:474,tablet:74},os:{macOS:680,Windows:490,iOS:212,Android:100},durations:{under1m:110,from1to5m:340,from5to15m:680,over15m:352},recentAnomalies:[{id:"anom_demo_01",type:"HighMemorySpike",severity:"medium",status:"resolved",titleAr:"ارتفاع مؤقت في استهلاك الذاكرة (HighMemorySpike)",titleEn:"Transient Memory Spike (HighMemorySpike)",detailAr:"ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.",detailEn:"Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.",city:"Dubai",countryCode:"AE",deviceType:"Desktop",ip:"198.51.100.42",timestamp:new Date(Date.now()-72e5).toISOString()}]}}function lt(a){if(!a)return"null";try{return JSON.stringify({isDemo:!!a.isDemo,stats:a.stats,timeframes:a.timeframes,countries:a.countries,cities:a.cities,devices:a.devices,os:a.os,durations:a.durations,anomalies:(a.recentAnomalies||[]).map(t=>`${t.id}:${t.status}:${t.timestamp}`)})}catch{return String(Date.now())}}function st(){if(typeof document>"u"||o.view!=="settings"||o.settingsSection!=="analytics")return;const a=document.getElementById("analytics-dashboard-root");if(!a)return;const t=F(),n=t&&(!z||!z.isDemo)?_e():z&&!!z.isDemo===t?z:null,l=lt(n);l===Se&&a.dataset.loaded==="true"||(a.innerHTML=ct(n,t,!1),a.dataset.loaded=n?"true":"false",Se=l)}async function dt(a=!1){const t=F(),n=Date.now(),l=z&&!!z.isDemo===t;return!a&&l&&n-le<Ft?z:(ve&&!a||(ve=O("/api/telemetry/analytics",{silent:!0}).then(c=>{if(c&&c.data){if(z=c.data,le=Date.now(),!t&&!c.data.isDemo)try{typeof sessionStorage<"u"&&sessionStorage.setItem(ot,JSON.stringify({ts:le,data:c.data}))}catch{}st()}return z}).catch(c=>(console.warn("[Analytics] Failed to fetch remote analytics:",c),t&&(z=_e(),st()),z)).finally(()=>{ve=null})),ve)}function Ot(a){const t=Object.entries(a||{}).map(([l,c])=>[l,Number(c)||0]),n=t.reduce((l,[,c])=>l+c,0);return{total:n,items:t.map(([l,c])=>({key:l,count:c,percent:n>0?Math.round(c/n*100):0}))}}function ct(a,t,n){const l=Ct(),c=nt(),p=a?.stats||{totalVisits:0,uniqueVisitors:0,activeSessions:0,avgTimeSpentFormattedAr:"0 ثانية",avgTimeSpentFormattedEn:"0s",healthScore:"100%",crashFreeRate:"100%",bounceRate:"0%",returnRate:"0%",edgeLatency:null,avgEdgeLatencyMs:0,activeAnomaliesCount:0,totalAnomaliesLogged:0},y=a?.timeframes||p?.timeframes||{today:{visits:0,uniqueVisitors:0,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:0,uniqueVisitors:0,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:0,uniqueVisitors:0,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:0,uniqueVisitors:0,labelAr:"هذا العام",labelEn:"This Year"}},w=Array.isArray(a?.countries)?a.countries:[],g=Array.isArray(a?.cities)?a.cities:[],A=Array.isArray(a?.recentAnomalies)?a.recentAnomalies:[],k=l.memoryMb||42.5,S=a?.devices||{desktop:0,mobile:0,tablet:0},x=(Number(S.desktop)||0)+(Number(S.mobile)||0)+(Number(S.tablet)||0),E=x>0?Math.round((Number(S.desktop)||0)/x*100):0,N=x>0?Math.round((Number(S.mobile)||0)/x*100):0,u=x>0?Math.max(0,100-E-N):0,h=Ot(a?.os||{}),D=[...h.items].sort((v,I)=>I.count-v.count),T=a?.durations||{under1m:0,from1to5m:0,from5to15m:0,over15m:0},m=(Number(T.under1m)||0)+(Number(T.from1to5m)||0)+(Number(T.from5to15m)||0)+(Number(T.over15m)||0),$=[{key:"under1m",labelAr:"أقل من دقيقة (زيارة سريعة)",labelEn:"Under 1 min",count:Number(T.under1m)||0},{key:"from1to5m",labelAr:"من 1 إلى 5 دقائق (مراجعة سريعة)",labelEn:"1 to 5 mins",count:Number(T.from1to5m)||0},{key:"from5to15m",labelAr:"من 5 إلى 15 دقيقة (عمل هندسي مركز)",labelEn:"5 to 15 mins",count:Number(T.from5to15m)||0},{key:"over15m",labelAr:"أكثر من 15 دقيقة (جلسات مطولة)",labelEn:"Over 15 mins",count:Number(T.over15m)||0}].map(v=>({...v,percent:m>0?Math.round(v.count/m*100):0})),_=Math.max(0,...$.map(v=>v.percent)),i=Number(p.avgEdgeLatencyMs)>0&&Number(p.avgEdgeLatencyMs)<1e4?Math.round(Number(p.avgEdgeLatencyMs)):c.rttMs&&c.rttMs<1e4?c.rttMs:null,M=i?`${i}ms`:t?p.edgeLatency||"24ms":e("قيد القياس","Measuring"),d=le?new Date(le).toLocaleTimeString(o.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"",f=[{key:"today",badge:"24h",tone:"mint",data:y.today,fallbackAr:"اليوم",fallbackEn:"Today"},{key:"thisWeek",badge:"7d",tone:"blue",data:y.thisWeek,fallbackAr:"هذا الأسبوع",fallbackEn:"This Week"},{key:"thisMonth",badge:"30d",tone:"amber",data:y.thisMonth,fallbackAr:"هذا الشهر",fallbackEn:"This Month"},{key:"thisYear",badge:"365d",tone:"purple",data:y.thisYear,fallbackAr:"هذا العام",fallbackEn:"This Year"}];return`
      ${t?`
        <div class="analytics-banner obs-demo-banner">
          <span class="obs-banner-icon">${r("chart",20)}</span>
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
              ${q("active")} ${e("فلترة تكرار IP نشطة","IP Deduplication Active")}
            </span>
            ${d?`<span class="obs-sync-ts">${r("clock",11)} ${s(d)}</span>`:""}
          </div>
          <p>${e("لوحة مراقبة مؤسسية تقيس حركة الزوار الفريدين، مدة الجلسات الصافية، سرعة الاستجابة الحقيقية، واستقرار الأجهزة.","Enterprise telemetry measuring unique visitors, active dwell time, real edge RTT, and device resource stability.")}</p>
        </div>
        <div class="obs-hero-actions">
          <button type="button" class="btn btn-sm btn-soft obs-action-warn" data-action="test-anomaly-alert" title="${e("محاكاة رصد استهلاك زائد للموارد وإرسال إشعار فوري للتأكد من نظام الإنذار","Simulate resource anomaly and trigger instant alert notification")}">
            ${r("alert",13)} ${e("فحص إنذار الموارد","Test Anomaly")}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-analytics">
            ${r("refresh",13)} ${e("تحديث المؤشرات","Refresh Live")}
          </button>
        </div>
      </div>

      <!-- 0. Time-Sliced Visitor Analytics -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${r("clock",16)}</span>
              ${e("إحصائيات الدخول والزيارات حسب الفترات الزمنية","Time-Sliced Visitor Analytics")}
            </h3>
            <p class="obs-panel-sub">
              ${e("يتم احتساب عناوين IP الفريدة مرة واحدة فقط لكل فترة زمنية بدون تضخيم.","Unique visitor IPs are deduplicated strictly once per calendar window.")}
            </p>
          </div>
          <span class="obs-pill-subtle">
            ${r("check",12)} ${e("بيانات فعلية بدون تكرار","Strict Deduplication")}
          </span>
        </div>

        <div class="obs-timeframe-grid ${n?"is-loading":""}">
          ${f.map(v=>{const I=Number(v.data?.visits)||0,L=Number(v.data?.uniqueVisitors)||0,K=I>0?Math.min(100,Math.round(L/I*100)):0;return`
              <div class="obs-tf-card tone-${v.tone}">
                <div class="obs-tf-head">
                  <span class="obs-tf-label">${e(v.data?.labelAr||v.fallbackAr,v.data?.labelEn||v.fallbackEn)}</span>
                  <span class="obs-tf-badge tone-${v.tone}">${v.badge}</span>
                </div>
                <div class="obs-tf-metric-row">
                  <div class="obs-tf-value">${n?"—":I.toLocaleString()}</div>
                  <span class="obs-tf-unit">${e("زيارة","visits")}</span>
                </div>
                <div class="obs-tf-bar-track">
                  <div class="obs-tf-bar-fill tone-${v.tone}" style="width:${n?0:K}%;"></div>
                </div>
                <div class="obs-tf-sub">
                  <span>${r("user",12)}</span>
                  <span>${n?"—":L.toLocaleString()} ${e("IP فريد","Unique IPs")}</span>
                </div>
              </div>
            `}).join("")}
        </div>
      </div>

      <!-- 1. Primary KPI Bento Grid -->
      <div class="obs-kpi-grid ${n?"is-loading":""}">
        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("إجمالي الزيارات المعتمدة","Verified Total Visits")}</span>
            <span class="analytics-kpi-icon teal">${r("user",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value">${n?"—":Math.max(Number(p.totalVisits)||0,Number(p.uniqueVisitors)||0,Number(y.today?.visits)||0).toLocaleString()}</div>
            <span class="obs-kpi-delta teal">${n?"":`${(Number(p.uniqueVisitors)||0).toLocaleString()} ${e("زائر فريد","uniques")}`}</span>
          </div>
          <div class="obs-kpi-foot live">
            ${q("active")} ${n?"—":Number(p.activeSessions)||0} ${e("جلسة نشطة الآن","live sessions right now")}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("متوسط مدة الزيارة الصافية","Avg Active Dwell Time")}</span>
            <span class="analytics-kpi-icon blue">${r("clock",14)}</span>
          </div>
          <div class="obs-kpi-value obs-kpi-value-sm">${n?"—":s(e(p.avgTimeSpentFormattedAr||"0 ثانية",p.avgTimeSpentFormattedEn||"0s"))}</div>
          <div class="obs-kpi-foot">
            ${e(`معدل الارتداد: ${p.bounceRate||"0%"}`,`Bounce Rate: ${p.bounceRate||"0%"}`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("مؤشر استقرار الأجهزة","Device Stability Score")}</span>
            <span class="analytics-kpi-icon green">${r("shield",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value green">${n?"—":s(p.healthScore||"100%")}</div>
            <span class="obs-kpi-delta green">${q("healthy")} ${s(p.crashFreeRate||"100%")} ${e("بدون أعطال","Crash-Free")}</span>
          </div>
          <div class="obs-kpi-foot">
            ${e(`ذاكرة جهازك: ${k} MB`,`This Device Heap: ${k} MB`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("زمن استجابة السحابة والعودة","Cloud RTT & Retention")}</span>
            <span class="analytics-kpi-icon amber">${r("trendingUp",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value" dir="ltr">${s(M)}</div>
            <span class="obs-kpi-delta teal">${s(p.returnRate||"0%")} ${e("معدل العودة","Return")}</span>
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
              <span class="obs-panel-icon">${r("globe",16)}</span>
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
            ${w.length?`
              <div class="analytics-countries-list">
                ${w.map(v=>{const I=Math.min(100,Math.max(0,Number(v.percent)||0));return`
                    <div class="obs-country-row">
                      <div class="obs-country-top">
                        <span class="obs-country-name">
                          <span class="obs-country-code">${s(v.code||"GL")}</span>
                          <span>${s(e(v.nameAr||v.nameEn||"",v.nameEn||v.nameAr||""))}</span>
                        </span>
                        <span class="obs-country-val">${Number(v.visits||0).toLocaleString()} <small>(${I}%)</small></span>
                      </div>
                      <div class="obs-bar-track">
                        <div class="obs-bar-fill" style="width:${I}%;"></div>
                      </div>
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="obs-empty-inline">
                ${r("globe",18)}
                <span>${n?e("جاري تحميل بيانات الدول...","Loading geographic traffic..."):e("لا توجد زيارات جغرافية مسجلة في هذه الفترة بعد.","No geographic visits recorded in this window yet.")}</span>
              </div>
            `}
          </div>

          <!-- Cities, Devices, OS & Dwell Column -->
          <div class="obs-meta-box">
            <div class="obs-meta-block">
              <div class="obs-subhead">${e("أبرز المدن زيارة","Top Visiting Cities")}</div>
              ${g.length?`
                <div class="obs-city-chips">
                  ${g.map(v=>`
                    <span class="obs-city-chip">
                      ${r("pin",11)}
                      <span>${s(v.name||"")}</span>
                      <strong>${Number(v.visits||0).toLocaleString()}</strong>
                    </span>
                  `).join("")}
                </div>
              `:`<div class="obs-empty-muted">${e("لا توجد مدن مسجلة بعد","No city data recorded yet")}</div>`}
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("توزيع الأجهزة المستخدمة","Device Breakdown")}</div>
              <div class="obs-devices-grid">
                <div class="obs-device-card">
                  <div class="obs-device-icon">${r("grid",16)}</div>
                  <div class="obs-device-pct">${E}%</div>
                  <div class="obs-device-label">${e("سطح المكتب","Desktop")}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${r("phone",16)}</div>
                  <div class="obs-device-pct">${N}%</div>
                  <div class="obs-device-label">${e("الهواتف","Mobile")}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${r("layers",16)}</div>
                  <div class="obs-device-pct">${u}%</div>
                  <div class="obs-device-label">${e("الأجهزة اللوحية","Tablet")}</div>
                </div>
              </div>
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("أنظمة التشغيل","Operating Systems")}</div>
              ${D.length&&h.total>0?`
                <div class="obs-os-grid">
                  ${D.map(v=>`
                    <div class="obs-os-pill">
                      <span class="obs-os-name">${s(v.key)}</span>
                      <strong class="obs-os-pct">${v.percent}%</strong>
                    </div>
                  `).join("")}
                </div>
              `:`<div class="obs-empty-muted">${e("لا توجد بيانات أنظمة تشغيل بعد","No OS breakdown recorded yet")}</div>`}
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("توزيع وقت البقاء الفعلي","Active Dwell Distribution")}</div>
              <div class="obs-dwell-list">
                ${$.map(v=>`
                  <div class="obs-dwell-row ${v.percent>0&&v.percent===_?"is-top":""}">
                    <div class="obs-dwell-top">
                      <span>${e(v.labelAr,v.labelEn)}</span>
                      <strong>${v.percent}%</strong>
                    </div>
                    <div class="obs-bar-track sm">
                      <div class="obs-bar-fill" style="width:${v.percent}%;"></div>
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
              <span class="obs-panel-icon">${r("shield",16)}</span>
              ${e("سجل تحسس الأخطاء واستهلاك الموارد الزائد","Resource Anomaly & Stability Log")}
            </h3>
            <p class="obs-panel-sub">
              ${e("يراقب استهلاك ذاكرة الـ Heap وتكرار الأخطاء والضغط المفاجئ ويرسل تنبيهات فورية للإدارة.","Monitors heap memory spikes, error bursts, and CPU long tasks with automated alerting.")}
            </p>
          </div>
          <div class="obs-panel-actions">
            <button type="button" class="btn btn-xs btn-primary" data-action="goto-diagnostics">
              ${r("bug",13)} <span>${e("مستكشف حوادث المستخدمين","User Incident Explorer")}</span> ${r(o.lang==="ar"?"arrowLeft":"arrow",12)}
            </button>
            <span class="status-badge ${A.some(v=>v.status==="active")?"urgent":"done"}">
              ${A.some(v=>v.status==="active")?e("حالات تستدعي المتابعة","Active Anomalies"):e("أداء مثالي ومستقر","Optimal Performance")}
            </span>
          </div>
        </div>

        <div class="analytics-anomalies-list">
          ${A.length?A.map(v=>`
            <div class="analytics-anomaly-card ${v.status==="active"?"is-active":""}">
              <span class="obs-anom-icon ${v.status==="active"?"is-active":"is-resolved"}">
                ${v.status==="active"?r("alert",18):r("success",18)}
              </span>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
                  <strong style="font-size:13px;color:${v.status==="active"?"var(--red)":"var(--ink)"};">${s(e(v.titleAr||v.type||"",v.titleEn||v.type||""))}</strong>
                  <div style="display:flex;align-items:center;gap:6px;">
                    ${v.ip?`<span class="obs-mono-chip" dir="ltr">${s(v.ip)}</span>`:""}
                    <span style="font-size:11px;color:var(--muted);">${v.timestamp&&!isNaN(new Date(v.timestamp).getTime())?new Date(v.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"—"}</span>
                  </div>
                </div>
                <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);line-height:1.5;">${s(e(v.detailAr||v.descriptionAr||"",v.detailEn||v.descriptionEn||""))}</p>
                <div style="display:flex;align-items:center;gap:10px;margin-top:6px;font-size:11px;color:var(--muted);flex-wrap:wrap;">
                  ${v.city||v.countryCode?`<span style="display:inline-flex;align-items:center;gap:4px;">${r("pin",11)} ${s([v.city,v.countryCode].filter(Boolean).join(", "))}</span>`:""}
                  ${v.deviceType?`<span style="display:inline-flex;align-items:center;gap:4px;">${r("grid",11)} ${s(v.deviceType)}</span>`:""}
                  <span style="font-weight:600;color:${v.status==="active"?"var(--red)":"var(--mint-strong)"};">${v.status==="active"?e("قيد التدخل الوقائي","Mitigating"):e("تمت المعالجة","Resolved")}</span>
                </div>
              </div>
            </div>
          `).join(""):`
            <div class="obs-empty-inline">
              ${r("success",18)}
              <span>${e("لا توجد أي أخطاء أو استهلاك موارد زائد مسجل حالياً. النظام يعمل بأقصى كفاءة.","No abnormal resource consumption recorded. System operating at peak efficiency.")}</span>
            </div>
          `}
        </div>
      </div>
  `}function pt(){const a=F(),t=z&&!!z.isDemo===a,n=a?t?z:_e():t?z:null;return dt(!1),Se=lt(n),`
    <section class="setting-section analytics-section obs-enterprise" id="analytics-dashboard-root" data-loaded="${n?"true":"false"}">
      ${ct(n,a,!n&&!a)}
    </section>
  `}var ya=Ie({fetchDiagnosticsData:()=>Ye,focusDiagnosticIncident:()=>gt,renderDiagnosticsSection:()=>yt,setDiagnosticsServiceFilter:()=>qt,setDiagnosticsSeverityFilter:()=>Wt,setDiagnosticsStatusFilter:()=>Gt,setDiagnosticsUserFilter:()=>Vt}),ut="darc_diagnostics_cache_v2",Ht=25e3,H=null,xe=0,ne=null,W="all",G="all",ee="all",te="all",Y=null;typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{H=null,xe=0,ne=null,W="all",G="all",ee="all",te="all",Y=null});try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(ut);if(a){const t=JSON.parse(a);t&&t.data&&typeof t.data=="object"&&(H=t.data,xe=Number(t.ts)||0)}}}catch{}function vt({notifyMissing:a=!1}={}){const t=Y||o._targetDiagnosticIncidentId||null;if(typeof document>"u"||!t)return;const n=Array.from(document.querySelectorAll(".diag-incident-card[data-incident-id]")).find(l=>l.dataset.incidentId===t?!0:String(l.dataset.relatedIds||"").split(/\s+/).filter(Boolean).includes(t));n&&typeof n.scrollIntoView=="function"?(requestAnimationFrame(()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}),o._targetDiagnosticIncidentId=null):a&&H&&(R(e(`البلاغ (${t}) لم يعد ضمن آخر 100 سجل — تم عرض أحدث السجلات المتاحة.`,`Incident (${t}) is no longer in the latest 100 logs — showing recent incidents.`),!1),Y=null,o._targetDiagnosticIncidentId=null)}function mt({notifyMissing:a=!1}={}){if(typeof document>"u"||o.view!=="settings"||o.settingsSection!=="diagnostics")return;const t=document.getElementById("diagnostics-dashboard");t&&(t.innerHTML=ft(),vt({notifyMissing:a}))}function gt(a=null){Y=a||null,o._targetDiagnosticIncidentId=a||null,W="all",G="all",ee="all",te="all",(ne||Ye(!0)).then(()=>{mt({notifyMissing:!0})})}async function Ye(a=!1){const t=F(),n=Date.now(),l=H&&!!H.isDemo===t;return Nt().then(c=>{if(c&&typeof document<"u"&&o.view==="settings"&&o.settingsSection==="diagnostics"){const p=document.getElementById("diag-rtt-badge");p&&(p.textContent=`(${c}ms RTT)`)}}).catch(()=>{}),!a&&l&&n-xe<Ht?H:(ne&&!a||(ne=O("/api/telemetry/incidents",{silent:!0}).then(c=>{if(c&&(Array.isArray(c.users)||Array.isArray(c.incidents))){if(H={...c,isDemo:!!(c.isDemo??t)},xe=Date.now(),!t&&!c.isDemo)try{typeof sessionStorage<"u"&&sessionStorage.setItem(ut,JSON.stringify({ts:xe,data:H}))}catch{}mt()}return H}).catch(c=>(console.warn("[Diagnostics] Failed to fetch incidents:",c),H)).finally(()=>{ne=null})),ne)}function Vt(a){Y=null,o._targetDiagnosticIncidentId=null,W=a||"all"}function Wt(a){Y=null,o._targetDiagnosticIncidentId=null,G=a||"all"}function Gt(a){Y=null,o._targetDiagnosticIncidentId=null,ee=a||"all"}function qt(a){Y=null,o._targetDiagnosticIncidentId=null,te=a||"all"}function Yt(a=""){const t=String(a).toLowerCase();return t.includes("http")||t.includes("api")?"cat-http":t.includes("nav")?"cat-nav":t.includes("ui")||t.includes("click")||t.includes("drop")?"cat-ui":t.includes("ws")||t.includes("socket")||t.includes("realtime")?"cat-ws":t.includes("err")?"cat-err":t.includes("warn")?"cat-warn":"cat-ui"}function Jt(a){const t=Number(a?.latencyMs);if(Number.isFinite(t)&&t>0&&t<3e3)return Math.round(t);const n=nt();return n?.rttMs&&n.rttMs>0&&n.rttMs<1e4?Math.round(n.rttMs):null}function Kt(a){return a?!!(a.isDemo===!0||String(a.id||"").startsWith("inc_darc_")||String(a.userId||"").startsWith("usr_demo")||String(a.userEmail||"").endsWith("@darc.demo")):!1}function Me(a,t){const n=Math.max(0,Number(a)||0);return o.lang==="en"?`${n} ${n===1?t.enOne:t.enMany}`:n===0?`0 ${t.arPlural}`:n===1?t.arOne:n===2?t.arTwo:n<=10?`${n} ${t.arPlural}`:`${n} ${t.arAccusative}`}function Qt(a){const t=String(a||"high").toLowerCase();return t==="critical"?{cls:"sev-critical",label:e("حرجة","CRITICAL")}:t==="high"?{cls:"sev-high",label:e("مرتفعة","HIGH")}:t==="medium"?{cls:"sev-medium",label:e("متوسطة","MEDIUM")}:{cls:"sev-low",label:e("منخفضة","LOW")}}function Xt(a=""){const t=String(a||"").trim();if(!t)return"US";const n=t.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():t.slice(0,2).toUpperCase()}function Ne(a,t,n,l,c,p){const y=!a||a==="anonymous"||a==="guest",w=!y&&Array.isArray(o.data?.users)?o.data.users.find(E=>E.id===a||l&&E.email&&E.email.toLowerCase()===String(l).toLowerCase()):null;let g;w?g=e(w.name||t||"",w.nameEn||n||w.name||t||""):y?g=e("زائر غير مسجل","Guest Visitor"):g=e(t||"",n||t||"");const A=/^#[0-9a-f]{3,8}$/i.test(c||w?.avatarColor||"")?c||w?.avatarColor:"#0d6269",k=p||w?.avatarUrl||"",S=k&&Be(k)?k:"",x=Xt(g);return{displayName:g||e("النظام","System"),avatarColor:A,safeAvatarUrl:S,initials:x}}function ft(){const a=F(),t=H&&!!H.isDemo===a?H:null;let n=Array.isArray(t?.users)?[...t.users]:[];a?(n=n.filter(i=>i.userId&&String(i.userId).startsWith("usr_demo")),!n.length&&o.data?.users&&(n=o.data.users.filter(i=>i.id&&String(i.id).startsWith("usr_demo")).map(i=>({userId:i.id,name:i.name,nameEn:i.nameEn||i.name,email:i.email,role:i.jobTitleAr||(i.roleId==="admin"?"مدير النظام (عرض تجريبي)":i.roleId||"عضو فريق"),avatarColor:i.avatarColor||"#0d6269",avatarUrl:i.avatarUrl||"",isRealAccount:!1,status:i.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})))):(n=n.filter(i=>!String(i.userId||"").startsWith("usr_demo")&&!String(i.email||"").endsWith("@darc.demo")),!n.length&&o.data?.users&&o.data.users.length&&(n=o.data.users.map(i=>({userId:i.id,name:i.name,nameEn:i.nameEn||i.name,email:i.email,role:i.jobTitleAr||(i.roleId==="admin"?"مدير النظام":i.roleId||"عضو فريق"),avatarColor:i.avatarColor||"#0d6269",avatarUrl:i.avatarUrl||"",isRealAccount:!0,status:i.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]}))));let l=Array.isArray(t?.incidents)?[...t.incidents]:[];a?l=l.filter(i=>i.userId&&String(i.userId).startsWith("usr_demo")):l=l.filter(i=>!Kt(i));const c=l.filter(i=>i.status!=="resolved").length,p=l.filter(i=>i.status==="resolved").length,y=l.length,w=typeof t?.stats?.realUsersMonitored=="number"?t.stats.realUsersMonitored:n.filter(i=>i.userId&&i.userId!=="anonymous"&&i.userId!=="system_backend"&&i.userId!=="guest").length,g=a?!0:!!t?.stats?.emailAlertsConfigured,A=!!t?.stats,k={totalIncidents:y,activeIncidents:c,resolvedIncidents:p,totalUsersMonitored:w,alertEmailRecipient:t?.stats?.alertEmailRecipient||(a?"demo-alerts@darc.demo":"admin@darc-design.bond")},S=Array.from(new Set(l.map(i=>String(i.service||(i.origin==="backend_worker"?"backend":"frontend")).toLowerCase()).filter(Boolean))).sort();let x=l;W!=="all"&&(x=x.filter(i=>i.userId===W||i.affectedUsers?.includes(W))),G!=="all"&&(x=x.filter(i=>String(i.severity||"high").toLowerCase()===G)),ee!=="all"&&(x=x.filter(i=>i.status===ee)),te!=="all"&&(x=x.filter(i=>String(i.service||(i.origin==="backend_worker"?"backend":"frontend")).toLowerCase()===te));const E=n.find(i=>i.userId===W),N=E?Ne(E.userId,E.name,E.nameEn,E.email,E.avatarColor,E.avatarUrl).displayName:"",u=typeof at=="function"?at():{connected:!1},h=Jt(u),D=typeof Ze=="function"?Ze().length:0,T=typeof navigator<"u"?navigator.onLine:!0,m=T?u.connected?e("متصل","Connected"):u.hibernating?e("خامل","Hibernating"):e("متصل (HTTP)","API Ready"):e("أوفلاين","Offline"),$=T?u.connected?"var(--mint-strong)":"var(--teal)":"var(--amber)",_=o.lang==="en"?k.totalUsersMonitored===1?"User":"Users":k.totalUsersMonitored===1?"مستخدم":k.totalUsersMonitored===2?"مستخدمان":k.totalUsersMonitored<=10?"مستخدمين":"مستخدماً";return`
      ${a?`
        <div class="diag-banner">
          <span style="color:var(--teal);display:flex;align-items:center;">${r("settings",22)}</span>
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
              ${q("active")} ${e("تغطية شاملة لكافة الخدمات","Full-Site Capture Active")}
            </span>
          </div>
          <p style="margin:6px 0 0;font-size:13px;color:var(--muted);max-width:760px;line-height:1.5;">
            ${e("نظام مراقبة أداء وتتبع أخطاء متقدم يجمع بين تقارير تتبع الكود (Stack Traces)، بصمة الخطأ، خطوات المستخدم (5D Flight Recorder)، وحالة الشبكة الحقيقية.","Enterprise incident intelligence with normalized error fingerprinting, automated runbook diagnoses, 5D flight recorder breadcrumbs, and real-time RTT telemetry.")}
          </p>
        </div>

        <div class="diag-header-actions">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-diagnostic-email" style="color:var(--teal);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("اختبار وصول رسائل التنبيه إلى بريد الإدارة","Send test alert email to admin recipient")}">
            ${r("mail",13)} ${e("اختبار بريد التنبيه","Test Email Alert")}
          </button>
          ${a?`
          <button type="button" class="btn btn-sm btn-soft" data-action="test-incident-simulate" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("محاكاة رصد خطأ تشغيلي كامل مع خطوات المستخدم وإرسال إيميل تنبيه فوري","Simulate complete runtime error with breadcrumbs and trigger admin email alert")}">
            ${r("alert",13)} ${e("محاكاة حادث","Simulate Error")}
          </button>
          `:""}
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-diagnostics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${r("refresh",13)} ${e("تحديث السجل","Refresh")}
          </button>
        </div>
      </div>

      <!-- 2. Status & Metric Summary Badges -->
      <div class="diag-metrics-grid">
        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("إجمالي الحوادث المسجلة","Total Incidents")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--ink);margin:4px 0;font-variant-numeric:tabular-nums;">${k.totalIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("مجمّعة حسب بصمة الخطأ","Fingerprint grouped with stack traces")}</div>
        </div>

        <div class="diag-metric-card ${k.activeIncidents>0?"is-active-warning":""}">
          <div style="font-size:11px;color:${k.activeIncidents>0?"var(--red)":"var(--muted)"};font-weight:600;">${e("حوادث نشطة بحاجة لمتابعة","Active / Unresolved")}</div>
          <div style="font-size:22px;font-weight:800;color:${k.activeIncidents>0?"var(--red)":"var(--teal)"};margin:4px 0;font-variant-numeric:tabular-nums;">${k.activeIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${k.activeIncidents>0?`${q("warning")} ${e("تستدعي تدخل هندسي","Requires engineering fix")}`:`${q("healthy")} ${e("لا توجد حوادث نشطة","Zero active incidents")}`}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("حسابات الفريق المراقبة","Monitored Users")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--teal);margin:4px 0;font-variant-numeric:tabular-nums;">${k.totalUsersMonitored} <span style="font-size:13px;font-weight:600;">${_}</span></div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("تغطية شاملة لكل جلسة ومصادقة","Continuous per-session telemetry")}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("نظام التنبيهات البريدية","Email Alert System")}</div>
          <div style="font-size:13px;font-weight:700;color:${!A&&!a?"var(--muted)":g?"var(--mint-strong)":"var(--red)"};margin:6px 0;display:flex;align-items:center;gap:6px;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;">${a?r("flask",14):A?g?r("check",14):r("close",14):r("clock",14)}</span>
            <span>${a?e("محاكاة الساندبوكس","Sandbox Simulation"):A?g?e("مفعّل وتلقائي","Active & Auto"):e("غير مهيّأ على الخادم","Not Configured"):e("جاري الفحص...","Checking...")}</span>
          </div>
          <div class="diag-metric-email" dir="ltr" title="${s(k.alertEmailRecipient)}">${s(k.alertEmailRecipient)}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("المزامنة الفورية وزمن الاستجابة","Live Sync & API RTT")}</div>
          <div class="diag-sync-row" style="color:${$};">
            <span class="column-dot ${T?"green":"amber"}" style="flex-shrink:0;"></span>
            <span>${m}</span>
            <span id="diag-rtt-badge" style="font-size:11px;color:var(--muted);font-weight:600;font-family:var(--font-mono);" dir="ltr">
              ${h?`(${h}ms RTT)`:""}
            </span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">
            ${D>0?`<span style="color:var(--amber);font-weight:600;">${D} ${e("معلقة بالإرسال","outbox pending")}</span>`:`${q("healthy")} ${e("قائمة الإرسال خالية ومحدثة","Outbox empty & synced")}`}
          </div>
        </div>
      </div>

      <!-- 3. User Explorer Grid -->
      <div style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${r("users",14)}</span> ${e("حالة واستقرار حسابات المستخدمين (انقر للفلترة السريعة):","User Health & Incidents (Click to Filter):")}
          </h3>
          ${W!=="all"?`
            <button type="button" class="btn btn-xs btn-soft" data-action="clear-diagnostics-user-filter" style="font-size:11px;">
              ${e("إلغاء الفلترة وعرض الجميع","Clear Filter & Show All")}
            </button>
          `:""}
        </div>

        <div class="diag-users-grid">
          <div
            class="diag-user-card user-diag-card ${W==="all"?"is-active":""}"
            data-action="filter-diagnostics-user"
            data-user-id="all"
          >
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${r("globe",18)}</span>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);">${e("جميع المستخدمين","All Users")}</div>
                <div style="font-size:11px;color:var(--muted);">${Me(l.length,{enOne:"record",enMany:"records",arOne:"سجل واحد",arTwo:"سجلان",arPlural:"سجلات",arAccusative:"سجلاً"})}</div>
              </div>
            </div>
          </div>

          ${n.map(i=>{const M=W===i.userId,d=(i.activeIncidents||0)>0,f=Ne(i.userId,i.name,i.nameEn,i.email,i.avatarColor,i.avatarUrl);return`
              <div
                class="diag-user-card user-diag-card ${M?"is-active":""}"
                data-action="filter-diagnostics-user"
                data-user-id="${s(i.userId)}"
                title="${e("انقر لعرض الحوادث الخاصة بهذا المستخدم فقط","Click to view only incidents for this user")}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${f.safeAvatarUrl?"transparent":f.avatarColor};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;overflow:hidden;border:1px solid rgba(13,98,105,0.18);">
                    ${f.safeAvatarUrl?`<img src="${s(f.safeAvatarUrl)}" alt="${s(f.displayName)}" loading="lazy" decoding="async" data-bg="${s(f.avatarColor)}" data-initials="${s(f.initials)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`:s(f.initials)}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${s(f.displayName)}
                      </div>
                      ${i.isRealAccount?`
                        <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.25);font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
                          ${q("active")} ${e("مفعل","Active")}
                        </span>
                      `:""}
                    </div>
                    <div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s(i.email||"")}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
                      <span class="status-badge ${d?"urgent":"done"}" style="font-size:9px;padding:1px 6px;">
                        ${d?Me(i.activeIncidents,{enOne:"Active",enMany:"Active",arOne:"حادث نشط",arTwo:"حادثان نشطان",arPlural:"حوادث نشطة",arAccusative:"حادثاً نشطاً"}):e("مستقر (0 أعطال)","Healthy (0 errors)")}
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
        <div class="diag-filter-controls">
          <div style="font-size:12px;font-weight:600;color:var(--muted);white-space:nowrap;">${e("تصفية حسب:","Filter by:")}</div>

          <select id="diag-severity-filter" data-action="filter-diagnostics-severity" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${G==="all"?"selected":""}>${e("جميع مستويات الخطورة","All Severities")}</option>
            <option value="critical" ${G==="critical"?"selected":""}>${e("حرجة (Critical)","Critical")}</option>
            <option value="high" ${G==="high"?"selected":""}>${e("مرتفعة (High)","High")}</option>
            <option value="medium" ${G==="medium"?"selected":""}>${e("متوسطة (Medium)","Medium")}</option>
            <option value="low" ${G==="low"?"selected":""}>${e("منخفضة (Low)","Low")}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${ee==="all"?"selected":""}>${e("جميع الحالات","All Statuses")}</option>
            <option value="active" ${ee==="active"?"selected":""}>${e("نشطة قيد المعالجة","Active")}</option>
            <option value="resolved" ${ee==="resolved"?"selected":""}>${e("تم حلها بنجاح","Resolved")}</option>
          </select>

          <select id="diag-service-filter" data-action="filter-diagnostics-service" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${te==="all"?"selected":""}>${e("جميع الخدمات","All Services")}</option>
            ${S.map(i=>`<option value="${s(i)}" ${te===i?"selected":""}>${s(i)}</option>`).join("")}
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${e("عرض","Showing")} ${Me(x.length,{enOne:"incident",enMany:"incidents",arOne:"حادث واحد",arTwo:"حادثان",arPlural:"حوادث",arAccusative:"حادثاً"})}
          ${N?` (${e("للمستخدم:","for user:")} <strong>${s(N)}</strong>)`:""}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${x.length?x.map(i=>{const M=String(i.severity||"high").toLowerCase(),d=M==="critical",f=i.status==="resolved",v=Qt(M),I=i.occurrences||1,L=i.affectedUsers&&i.affectedUsers.length||1,K=i.origin==="backend_worker"?e("الخادم السحابي (Backend)","Backend Server"):e("واجهة العميل (Frontend)","Frontend Client"),V=i.service||(i.origin==="backend_worker"?"backend":"frontend"),Q=i.endpoint||(i.method&&i.route?`${i.method} ${i.route}`:i.route||""),B=Ne(i.userId,i.userName,i.userNameEn,i.userEmail,i.avatarColor,i.avatarUrl),X=e(i.errorMessage||"",i.errorMessageEn||i.errorMessage||""),we=e(i.suggestedSolution||"تحقق من صحة الكود ومسارات المعالجة.",i.suggestedSolutionEn||i.suggestedSolution||"Review code handling and request payload."),Pe=i.stackTrace&&i.stackTrace!=="No stack trace provided."?i.stackTrace:e("لا يتوفر مسار تتبع (Stack Trace) لهذا الحادث.","No stack trace provided."),It=JSON.stringify({incidentId:i.id,fingerprint:i.fingerprint||null,service:V,origin:i.origin||"frontend_client",endpoint:Q||null,httpStatus:i.httpStatus||null,requestId:i.requestId||null,occurrences:I,affectedUsersCount:L,timestamp:i.timestamp,user:{id:i.userId,name:B.displayName,email:i.userEmail,role:i.userRole},client:{device:i.deviceType,browser:i.browser,os:i.os,resolution:i.screenResolution,viewport:i.viewport||null,memoryMb:i.memoryMb,ip:i.ip,location:`${i.city||""}, ${i.country||""}`},error:{type:i.errorType,message:X,stack:i.stackTrace},breadcrumbs:i.breadcrumbs,suggestedFix:we},null,2),Re=Y||o._targetDiagnosticIncidentId||null,Qe=!!(Re&&(i.id===Re||Array.isArray(i.relatedIds)&&i.relatedIds.includes(Re))),_t=Array.isArray(i.relatedIds)&&i.relatedIds.length?i.relatedIds.map(ue=>s(ue)).join(" "):s(i.id||"");return`
            <article id="diag-inc-${s(i.id||"")}" data-incident-id="${s(i.id||"")}" data-related-ids="${_t}" class="diag-incident-card ${d?"is-critical":M==="high"?"is-warning":""}${Qe?" is-target-incident":""}"${Qe?' style="box-shadow:0 0 0 2px var(--teal, #0d6269);"':""}>
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;flex-shrink:0;color:${f?"#10b981":d?"#ef4444":"#f59e0b"};">${f?r("success",22):d?r("alert",22):r("warning",22)}</span>
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${f?"var(--ink)":d?"var(--red)":"var(--amber-strong)"};">
                        ${s(e(i.titleAr||i.errorType||"",i.titleEn||i.errorType||""))}
                      </h4>
                      <span class="diag-sev-badge ${v.cls}">
                        ${s(v.label)}
                      </span>
                      <span class="diag-tag-service">${s(V)}</span>
                      <span class="diag-tag-origin">${s(K)}</span>
                      ${i.httpStatus?`<span class="diag-tag-http">HTTP ${s(String(i.httpStatus))}</span>`:""}
                      <span class="diag-tag-id">${s(i.id||"")}</span>
                      ${I>1?`
                        <span class="badge" style="background:rgba(239,68,68,0.12);color:var(--red);border:1px solid rgba(239,68,68,0.25);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${r("alert",11)} ${e(`تكرر ${I} مرات`,`${I} occurrences`)}
                        </span>
                      `:""}
                      ${L>1?`
                        <span class="badge" style="background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.2);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${r("users",11)} ${e(`${L} مستخدمين`,`${L} users`)}
                        </span>
                      `:""}
                    </div>

                    <!-- User and Geo summary (clean flex gaps, zero dangling dots) -->
                    <div class="diag-meta-list">
                      <span class="diag-meta-item">
                        <span style="width:20px;height:20px;border-radius:50%;background:${B.safeAvatarUrl?"transparent":B.avatarColor};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;overflow:hidden;flex-shrink:0;">
                          ${B.safeAvatarUrl?`<img src="${s(B.safeAvatarUrl)}" alt="${s(B.displayName)}" loading="lazy" decoding="async" data-bg="${s(B.avatarColor)}" data-initials="${s(B.initials)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`:s(B.initials)}
                        </span>
                        <strong style="color:var(--ink);">${s(B.displayName)}</strong>
                        ${i.userEmail?`<span dir="ltr">(${s(i.userEmail)})</span>`:""}
                      </span>
                      ${i.city||i.country||i.ip?`
                        <span class="diag-meta-item">${r("pin",12)} <span>${s([i.city,i.country].filter(Boolean).join(", "))}${i.ip?` (${s(i.ip)})`:""}</span></span>
                      `:""}
                      <span class="diag-meta-item">${r("clock",12)} <span>${i.timestamp&&!isNaN(new Date(i.timestamp).getTime())?new Date(i.timestamp).toLocaleString(o.lang==="ar"?"ar-AE":"en-US"):"—"}</span></span>
                    </div>
                  </div>
                </div>

                <!-- Resolve & Actions -->
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${f?`
                    <span class="status-badge done" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                      ${r("check",12)} ${e("تمت المعالجة","Resolved")}
                    </span>
                  `:`
                    <button type="button" class="btn btn-sm btn-primary" data-action="resolve-diagnostic-incident" data-incident-id="${s(i.id)}" style="font-size:11px;display:flex;align-items:center;gap:5px;">
                      ${r("check",13)} ${e("تحديد كمعالج","Mark Resolved")}
                    </button>
                  `}
                  <button type="button" class="btn btn-sm btn-soft" data-action="copy-debug-bundle" data-bundle="${s(It)}" style="font-size:11px;display:flex;align-items:center;gap:5px;" title="${e("نسخ كامل التقرير الفني لحل المشكلة فوراً","Copy complete technical debug bundle to clipboard")}">
                    ${r("copy",13)} ${e("نسخ التقرير","Copy Debug")}
                  </button>
                </div>
              </div>

              <!-- Technical Environment Specs Matrix -->
              <div class="diag-specs-grid" dir="ltr" style="text-align:left;">
                <div><span style="color:var(--muted);">${e("نظام التشغيل:","OS:")}</span> <strong>${s(i.os||"Unknown")}</strong></div>
                <div><span style="color:var(--muted);">${e("المتصفح:","Browser:")}</span> <strong>${s(i.browser||"Unknown")}</strong></div>
                <div><span style="color:var(--muted);">${e("الجهاز / الشاشة:","Device / Viewport:")}</span> <strong>${s(i.deviceType||"Desktop")}${i.viewport?` · ${s(i.viewport)}`:i.screenResolution?` · ${s(i.screenResolution)}`:""}</strong></div>
                <div><span style="color:var(--muted);">${e("ذاكرة الـ Heap:","Memory:")}</span> <strong style="color:${(i.memoryMb||0)>220?"var(--red)":"var(--teal)"};">${s(String(i.memoryMb??0))} MB</strong></div>
                <div><span style="color:var(--muted);">${e("المسار / نقطة النهاية:","Route / Endpoint:")}</span> <strong style="color:var(--teal);font-family:var(--font-mono);">${s(Q||i.currentView||"#dashboard")}</strong></div>
                ${i.requestId?`<div><span style="color:var(--muted);">Request ID:</span> <strong style="font-family:var(--font-mono);">${s(i.requestId)}</strong></div>`:""}
              </div>

              <!-- Error Message & Stack Trace -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${r("search",14)}</span> ${e("الخطأ وموقع الاستثناء البرمجي (Stack Trace):","Error Message & Call Stack:")}
                </div>
                <div class="diag-code-box">
                  <div dir="auto" style="color:#ef4444;font-weight:700;margin-bottom:8px;">${s(X)}</div>
                  <pre class="diag-stack-pre" dir="ltr">${s(Pe)}</pre>
                </div>
              </div>

              <!-- User 5D Flight Recorder Timeline -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${r("footprint",14)}</span> ${e("تسلسل خطوات المستخدم قبل الخطأ (5D Flight Recorder):","Step-by-Step Flight Recorder Timeline:")}
                </div>
                <div class="diag-timeline">
                  ${(i.breadcrumbs||[]).length?i.breadcrumbs.map(ue=>{const Xe=Yt(ue.category);return`
                      <div class="diag-timeline-item ${Xe}">
                        <span class="diag-badge-category ${Xe}">[${s(ue.category||"action")}]</span>
                        <span style="font-family:var(--font-mono);color:var(--muted);font-size:11px;" dir="ltr">[${s(ue.time||"")}]</span>
                        <span dir="auto" style="flex:1;">${s(ue.message||"")}</span>
                      </div>
                    `}).join(""):`
                    <div style="font-size:12px;color:var(--muted);">${e("لا توجد خطوات سابقة مسجلة.","No prior breadcrumbs recorded.")}</div>
                  `}
                </div>
              </div>

              <!-- Suggested Automated Resolution (Runbook Engine) -->
              <div class="diag-solution-box">
                <div style="font-size:12px;font-weight:700;color:var(--mint-strong);margin-bottom:4px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${r("bulb",14)}</span> ${e("التشخيص التلقائي والحل الهندسي المقترح (Runbook Engine):","Automated Diagnosis & Runbook Recommendation:")}
                </div>
                <div dir="auto" style="font-size:12px;color:var(--ink);line-height:1.6;">
                  ${s(we)}
                </div>
              </div>

              <!-- Email Dispatch Status Receipt -->
              <div class="diag-footer-receipt">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;">${r("mail",13)}</span>
                  <span>${e("حالة بريد التنبيه للإدارة:","Admin Alert Email:")}</span>
                  ${a?`<strong style="color:var(--teal);">${e("محاكاة الساندبوكس","Simulated Sandbox")}</strong>`:i.emailAlert?.status==="delivered"?`<strong style="color:var(--teal);">${e("تم التسليم للبريد بنجاح","Delivered")}</strong>`:i.emailAlert?.status==="failed"?`<strong style="color:#dc2626;">${e("فشل التسليم للبريد","Delivery Failed")}${i.emailAlert?.error?`: ${s(i.emailAlert.error)}`:""}</strong>`:`<strong style="color:var(--muted);">${e("مسجل على الخادم (بدون إرسال بريدي)","Logged on Server (No Email)")}</strong>`}
                  <span style="font-family:var(--font-mono);" dir="ltr">(${s(a?"demo-alerts@darc.demo":i.emailAlert?.deliveredTo||k.alertEmailRecipient)})</span>
                </div>
                <div>
                  ${f?e(`معالج بواسطة: ${s(i.resolvedBy||"Admin")}`,`Resolved by: ${s(i.resolvedBy||"Admin")}`):e("قيد المتابعة الهندسية","Awaiting resolution")}
                </div>
              </div>
            </article>
          `}).join(""):`
          <div style="text-align:center;padding:40px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:12px;">
            <div style="color:var(--teal);margin-bottom:8px;display:flex;justify-content:center;">${r("celebrate",36)}</div>
            <h4 style="margin:8px 0 4px;font-size:15px;font-weight:700;color:var(--ink);">${e("لا توجد أي حوادث مسجلة تطابق التصفية الحالية","No Incidents Recorded")}</h4>
            <p style="margin:0;font-size:12px;color:var(--muted);">${e("جميع خدمات المنصة وأجهزة المستخدمين تعمل باستقرار تام بدون أخطاء.","All workspace services and user sessions are operating cleanly with zero errors.")}</p>
          </div>
        `}
      </div>
  `}function yt(){const a=!!o._forceDiagnosticsRefresh;return o._forceDiagnosticsRefresh=!1,o._targetDiagnosticIncidentId&&(Y=o._targetDiagnosticIncidentId,W="all",G="all",ee="all",te="all"),Ye(a).then(()=>{Y&&vt({notifyMissing:a})}),`
    <section class="setting-section diag-section" id="diagnostics-dashboard">
      ${ft()}
    </section>
  `}var he=Object.freeze({HOLD_LATCH_MS:3500,CACHE_TTL_MS:18e4,POLL_INTERVAL_MS:4e3,MAX_RUNS_DISPLAY:5}),re=null,je=0,Ue=null,Fe=!1,fe=null;typeof window<"u"&&!window._darcVaultClearBound&&(window._darcVaultClearBound=!0,window.addEventListener("darc:session-cleared",()=>{re=null,je=0,Ue=null,fe=null}));function Ce(){return`darc_vault_${Date.now().toString(36)}_${Math.random().toString(36).substring(2,9)}`}async function bt(a=!1){const t=Date.now(),n=F();if(re&&!a&&Ue===n&&t-je<he.CACHE_TTL_MS)return{data:re,error:null};Fe=!0,fe=null;const l=Ce();try{be("vault","Fetching vault backups ledger from API",{traceId:l,force:a});const c=await O("/api/vault/backups"+(a?"?force=true":""),{headers:{"x-darc-trace-id":l}});return c&&c.backups&&(re=c,je=t,Ue=n,fe=null),{data:re,error:null}}catch(c){return console.warn("[VaultService] Failed to fetch vault backups:",c),fe=c.message||e("فشل في جلب النسخ الاحتياطية من الخزنة","Failed to retrieve backups from vault"),be("vault","Fetch error: "+(c.message||"unknown"),{traceId:l}),{data:re,error:fe}}finally{Fe=!1}}async function Je(){const a=Ce();try{return(await O("/api/vault/runs",{headers:{"x-darc-trace-id":a},silent:!0}))?.runs||[]}catch(t){return console.warn("[VaultService] Failed to fetch workflow runs:",t),[]}}async function Zt(){const a=Ce();return be("vault","Triggering instant encrypted backup dispatch",{traceId:a}),await O("/api/vault/backup-now",{method:"POST",headers:{"x-darc-trace-id":a}})}async function ea({backupFilename:a="latest",dryRun:t=!0,confirmationPhrase:n=""}){const l=Ce();return be("vault","Dispatching disaster recovery workflow",{traceId:l,backupFilename:a,dryRun:t,isReal:!t}),await O("/api/vault/restore",{method:"POST",headers:{"x-darc-trace-id":l},body:JSON.stringify({backupFilename:a,dryRun:!!t,confirmationPhrase:n})})}function de(){return{cachedVault:re,isLoading:Fe,vaultError:fe}}async function ta(a){if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(a),!0}catch{}if(typeof document<"u"){const t=document.createElement("textarea");t.value=a,t.style.position="fixed",t.style.left="-999999px",t.style.top="-999999px",document.body.appendChild(t),t.focus(),t.select();try{return document.execCommand("copy"),t.remove(),!0}catch{return t.remove(),!1}}return!1}var ba=Ie({attachVaultEvents:()=>pe,fetchVaultData:()=>Ee,openRestoreWizardModal:()=>He,renderVaultSection:()=>ht}),Z=null,Ae=0,ae=[],ie=null;typeof window<"u"&&!window._darcVaultRunsClearBound&&(window._darcVaultRunsClearBound=!0,window.addEventListener("darc:session-cleared",()=>{ae=[]}));function Oe(a){const t=qe(a,{includeSeconds:!1});return!t||t.date==="—"?{date:"—",time:"",full:"—"}:t}async function Ee(a=!1){const t=await bt(a);return t.data&&Je().then(n=>{ae=n.slice(0,he.MAX_RUNS_DISPLAY);const l=document.getElementById("vault-runs-ledger");l&&(l.innerHTML=Le(ae))}),t.data}function ht(){const a=F(),{cachedVault:t,isLoading:n}=de();return!t&&!n&&Ee().then(()=>{const l=document.getElementById("vault-content-area");if(l){const c=de();l.innerHTML=ye(a,c.cachedVault,c.vaultError,c.isLoading),pe()}}).catch(l=>{const c=document.getElementById("vault-content-area");if(c){const p=de();c.innerHTML=ye(a,p.cachedVault,l?.message||p.vaultError,!1),pe()}}),`
    <section class="setting-section settings-vault-wrap" id="vault-content-area">
      ${ye(a,t,null,n)}
    </section>
  `}function Le(a){return!a||a.length===0?`
      <div class="vault-empty-state">
        ${r("clock",18)}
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
          ${a.map(t=>{const n=t.conclusion==="success",l=t.conclusion==="failure",c=t.status==="in_progress"||t.status==="queued",p=Oe(t.createdAt);let y="";c?y=`
                <span class="status-badge progress">
                  ${q("warning")} ${e("قيد التنفيذ","In Progress")}
                </span>
              `:n?y=`
                <span class="status-badge done">
                  ${r("check",11)} ${e("مكتمل","Completed")}
                </span>
              `:l?y=`
                <span class="status-badge blocked">
                  ${r("alert",11)} ${e("تعثر","Failed")}
                </span>
              `:y=`<span class="status-badge">${s(t.status||"—")}</span>`;const w=t.name==="Daily Encrypted Database Backup to Google Drive"?e("النسخ السحابي اليومي المشفر لقاعدة البيانات","Daily Encrypted Database Backup to Cloud Vault"):s(t.name||e("مهمة نظام سحابية","Cloud System Task")),g=t.event==="workflow_dispatch"?e("تشغيل يدوي","Manual"):t.event==="schedule"?e("مجدول تلقائياً","Scheduled"):s(t.event||e("مجدول تلقائياً","Scheduled")),A=typeof t.htmlUrl=="string"?t.htmlUrl.trim():"",k=/^https:\/\//i.test(A)?A:"https://github.com/ahmad0105/Darc-design-team/actions";return`
              <tr>
                <td data-label="${e("العملية","Operation")}">
                  <div class="vault-file-cell">
                    <span class="vault-file-icon">${r("archive",14)}</span>
                    <span class="vault-run-name">${w}</span>
                  </div>
                </td>
                <td data-label="${e("الحالة","Status")}">${y}</td>
                <td data-label="${e("طريقة التشغيل","Trigger")}">
                  <span class="vault-mono-tag">
                    ${g}
                  </span>
                </td>
                <td data-label="${e("التوقيت","Timestamp")}">
                  <div class="vault-date-cell">
                    <span>${s(p.date)}</span>
                    ${p.time?`<span class="vault-time-sub">${s(p.time)}</span>`:""}
                  </div>
                </td>
                <td data-label="${e("السجل","Details")}" class="text-end">
                  <a href="${s(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft vault-ext-link">
                    <span>GitHub</span>
                    ${r("external",11)}
                  </a>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `}function ye(a,t,n=null,l=!1){if(!t&&n)return`
      <div class="vault-state-box is-error">
        <div class="vault-state-icon">${r("alert",24)}</div>
        <h3>${e("تعذر تحميل سجل النسخ الاحتياطية","Unable to load backup archives")}</h3>
        <p>${s(n)}</p>
        <button type="button" id="btn-retry-vault-fetch" class="btn btn-sm btn-primary">
          ${r("refresh",13)}
          <span>${e("إعادة المحاولة","Try Again")}</span>
        </button>
      </div>
    `;if(!t||l)return`
      <div class="vault-state-box">
        <div class="vault-state-icon">${r("refresh",22)}</div>
        <h3>${e("جاري تحميل سجل النسخ الاحتياطية...","Loading backup archives...")}</h3>
        <p>${e("يتم التحقق من الملفات المشفرة في Google Drive.","Checking encrypted snapshots in Google Drive.")}</p>
      </div>
    `;const c=t?.total||0,p=t?.latestBackup,y=t?.backups||[],w=p?Oe(p.createdAt):null;return`
    ${a?`
      <div class="analytics-banner">
        <span style="color:var(--teal);display:flex;align-items:center;flex-shrink:0;">${r("shield",20)}</span>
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
            ${q("active")} ${e("التخزين السحابي متصل","Cloud Storage Connected")}
          </span>
        </div>
        <p>${e("تُحفظ نسخ قاعدة البيانات يومياً بتشفير AES-256 في أرشيف Google Drive و GitHub مع إمكانية الفحص التجريبي أو الاستعادة المباشرة.","Database snapshots are encrypted daily with AES-256 and archived to Google Drive and GitHub with dry-run verification.")}</p>
      </div>

      <div class="vault-head-actions">
        <button type="button" id="btn-trigger-backup-now" class="btn btn-sm btn-soft">
          ${r("upload",13)}
          <span>${e("نسخة فورية","Backup Now")}</span>
        </button>
        <button type="button" id="btn-refresh-vault" class="btn btn-sm btn-soft">
          ${r("refresh",13)}
          <span>${e("تحديث","Refresh")}</span>
        </button>
        <button type="button" id="btn-open-restore-wizard" class="btn btn-sm btn-primary">
          ${r("shield",13)}
          <span>${e("معالج الاستعادة","Restore Wizard")}</span>
        </button>
      </div>
    </div>

    <div class="vault-metrics-grid">
      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("آخر نسخة محفوظة","Latest Snapshot")}</span>
        <div class="vault-metric-value">${w?s(w.date):e("لا يوجد","None")}</div>
        <span class="vault-metric-sub">${w?.time?s(w.time):e("بانتظار أول نسخة","No snapshots yet")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("النسخ المتوفرة","Saved Snapshots")}</span>
        <div class="vault-metric-value is-teal">${c} ${e("نسخ","Archives")}</div>
        <span class="vault-metric-sub">${e("حفظ دوري لمدة 30 يوماً","30-day rolling retention")}</span>
      </div>

      <div class="vault-metric-card">
        <span class="vault-metric-label">${e("حجم النسخة الأخيرة","Latest Archive Size")}</span>
        <div class="vault-metric-value"><bdi dir="ltr">${s(p?.sizeFormatted||"—")}</bdi></div>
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
            <span class="vault-panel-icon">${r("archive",15)}</span>
            ${e("سجل النسخ الاحتياطية (Google Drive)","Backup Snapshots (Google Drive)")}
          </h3>
          <p>${e("قائمة النسخ المشفرة المتاحة للاستعادة أو التحقق.","Encrypted snapshots available for verification or point-in-time recovery.")}</p>
        </div>
        <span class="vault-retention-pill">${e("استبقاء 30 يوماً","30-Day Retention")}</span>
      </div>

      ${y.length===0?`
        <div class="vault-empty-state">
          ${r("folder",18)}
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
              ${y.map(g=>{const A=Oe(g.createdAt);return`
                  <tr>
                    <td data-label="${e("اسم ملف الأرشيف","Archive Filename")}">
                      <div class="vault-file-cell" title="${s(g.filename)}">
                        <span class="vault-file-icon is-verified">${r("lock",13)}</span>
                        <code class="vault-filename" dir="ltr">${s(g.filename)}</code>
                      </div>
                    </td>
                    <td data-label="${e("تاريخ الإنشاء","Created At")}">
                      <div class="vault-date-cell">
                        <span>${s(A.date)}</span>
                        ${A.time?`<span class="vault-time-sub">${s(A.time)}</span>`:""}
                      </div>
                    </td>
                    <td data-label="${e("الحجم","Size")}">
                      <span class="vault-size-cell"><bdi dir="ltr">${s(g.sizeFormatted||"—")}</bdi></span>
                    </td>
                    <td data-label="${e("التحقق","Integrity")}">
                      <span class="status-badge done">
                        ${r("check",11)} ${e("موثقة SHA-256","SHA-256 Verified")}
                      </span>
                    </td>
                    <td data-label="${e("الإجراءات","Actions")}" class="text-end">
                      <div class="vault-row-actions">
                        <button type="button" class="btn btn-sm btn-soft btn-copy-cli" data-filename="${s(g.filename)}" title="${e("نسخ أمر فك التشفير عبر الطرفية","Copy OpenSSL CLI decryption command")}">
                          ${r("copy",12)}
                          <span>CLI</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-primary btn-restore-target" data-filename="${s(g.filename)}">
                          ${r("shield",12)}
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
            <span class="vault-panel-icon">${r("clock",15)}</span>
            ${e("سجل مهام النسخ والاستعادة","Backup & Restore Run History")}
          </h3>
          <p>${e("سجل التنفيذ الفعلي لمسارات GitHub Actions السحابية.","Execution log for automated and manual GitHub Actions workflows.")}</p>
        </div>
        <button type="button" id="btn-refresh-runs" class="btn btn-sm btn-soft">
          ${r("refresh",12)}
          <span>${e("تحديث السجل","Refresh Log")}</span>
        </button>
      </div>

      <div id="vault-runs-ledger">
        ${Le(ae)}
      </div>
    </div>
  `}function pe(){const a=document.getElementById("btn-retry-vault-fetch");a&&(a.onclick=async()=>{a.disabled=!0,a.innerHTML=`${r("refresh",13)} <span>${e("جاري التحميل...","Loading...")}</span>`,await Ee(!0);const p=document.getElementById("vault-content-area");if(p){const y=de();p.innerHTML=ye(F(),y.cachedVault,y.vaultError,y.isLoading),pe()}});const t=document.getElementById("btn-trigger-backup-now");t&&(t.onclick=async()=>{t.disabled=!0,t.innerHTML=`${r("refresh",13)} <span>${e("جاري البدء...","Starting...")}</span>`;try{await Zt(),R(e("تم بدء مهمة النسخ الاحتياطي بنجاح","Backup workflow started successfully")),$t()}catch(p){R(p.message||"Failed to dispatch backup","error")}finally{t.disabled=!1,t.innerHTML=`${r("upload",13)} <span>${e("نسخة فورية","Backup Now")}</span>`}});const n=document.getElementById("btn-refresh-vault");n&&(n.onclick=async()=>{n.disabled=!0,n.innerHTML=`${r("refresh",13)} <span>${e("جاري التحديث...","Refreshing...")}</span>`,await Ee(!0);const p=document.getElementById("vault-content-area");if(p){const w=de();p.innerHTML=ye(F(),w.cachedVault,w.vaultError,w.isLoading),pe()}const y=de();y.vaultError?R(y.vaultError,"error"):R(e("تم تحديث قائمة النسخ الاحتياطية","Backup list updated"))});const l=document.getElementById("btn-refresh-runs");l&&(l.onclick=async()=>{l.disabled=!0,ae=(await Je()).slice(0,he.MAX_RUNS_DISPLAY);const p=document.getElementById("vault-runs-ledger");p&&(p.innerHTML=Le(ae)),l.disabled=!1,R(e("تم تحديث سجل المهام","Execution history updated"))});const c=document.getElementById("btn-open-restore-wizard");c&&(c.onclick=()=>He("latest")),document.querySelectorAll(".btn-restore-target").forEach(p=>{p.onclick=()=>{He(p.getAttribute("data-filename"))}}),document.querySelectorAll(".btn-copy-cli").forEach(p=>{p.onclick=async()=>{const y=`openssl enc -d -aes-256-cbc -pbkdf2 -iter 100000 -pass pass:"$BACKUP_ENCRYPTION_KEY" -in "${p.getAttribute("data-filename")}" | gunzip | psql "$SUPABASE_DB_URL"`;await ta(y)?R(e("تم نسخ أمر فك التشفير إلى الحافظة","Decryption command copied to clipboard")):R(e("تعذر النسخ التلقائي، يرجى النسخ يدوياً","Could not auto-copy, please copy manually"),"error")}})}function $t(){ie&&clearInterval(ie);let a=0;ie=setInterval(async()=>{if(typeof document<"u"&&!document.getElementById("vault-content-area")){clearInterval(ie),ie=null;return}if(typeof document<"u"&&document.hidden)return;a++;const t=await Je();ae=t.slice(0,he.MAX_RUNS_DISPLAY);const n=document.getElementById("vault-runs-ledger");n&&(n.innerHTML=Le(ae)),(!t.some(l=>l.status==="in_progress"||l.status==="queued")||a>15)&&(clearInterval(ie),ie=null,bt(!0).then(()=>{const l=document.getElementById("vault-content-area");if(l){const c=de();l.innerHTML=ye(F(),c.cachedVault,c.vaultError,c.isLoading),pe()}}))},he.POLL_INTERVAL_MS)}function He(a="latest"){be("vault","Opened disaster recovery wizard modal",{targetFilename:a});const t=a==="latest"?e("أحدث نسخة تلقائية (Latest Snapshot)","Latest Automatic Snapshot"):a,n=`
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
              <span style="color:var(--teal);display:inline-flex;">${r("check",14)}</span>
              <span>${e("فحص تجريبي للأرشيف (Dry-Run)","Dry-Run Verification")}</span>
            </strong>
            <p>${e("تنزيل النسخة والتحقق من بصمة SHA-256 وفك تشفيرها للتأكد من سلامة الملف دون المساس بقاعدة البيانات الحالية.","Downloads the archive, verifies its SHA-256 digest, and tests decryption without modifying production data.")}</p>
          </div>
        </label>

        <label class="vault-mode-option is-danger">
          <input type="radio" name="restore-mode" id="mode-real" value="real" />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--red);display:inline-flex;">${r("alert",14)}</span>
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
            ${r("shield",15)}
            <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>
          </span>
        </button>
        <small class="vault-hold-hint" id="vault-hold-hint">${e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution.")}</small>
      </div>

      <div id="restore-live-feedback" class="vault-live-feedback" style="display:none;"></div>
    </div>
  `,l=document.getElementById("modal-root");if(!l){console.error("[Vault] modal-root element not found in DOM");return}l.innerHTML=Ge(e("معالج استعادة النسخ الاحتياطية","Backup Recovery Wizard"),e("فحص سلامة الأرشيف المشفر أو استعادة قاعدة البيانات","Verify archive integrity or restore database snapshot"),n,"restore-wizard","modal-lg");const c=document.getElementById("mode-dryrun"),p=document.getElementById("mode-real"),y=document.getElementById("real-confirm-box"),w=document.getElementById("hold-btn-text"),g=document.getElementById("btn-hold-restore"),A=document.getElementById("vault-hold-hint");if(!c||!p||!g){console.warn("[Vault] Wizard modal elements not ready in DOM");return}const k=()=>{const m=c.checked;y&&(y.style.display=m?"none":"block"),g.classList.toggle("is-danger",!m),w&&(m?w.innerHTML=`${r("shield",15)} <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>`:w.innerHTML=`${r("alert",15)} <span>${e("اضغط مطولاً لتأكيد الاستعادة الفعلية (3.5 ثوانٍ)","Hold 3.5s to Execute Live Restore")}</span>`)};c.onchange=k,p.onchange=k;const S=document.getElementById("hold-progress-bar");let x=0,E=0,N=0;const u=()=>{g.classList.add("is-shaking"),A&&(A.style.color="var(--amber)",A.textContent=e("يجب الاستمرار في الضغط لمدة 3.5 ثوانٍ لتأكيد العملية","Keep pressing and hold for 3.5s to confirm")),setTimeout(()=>{g.classList.remove("is-shaking"),A&&(A.style.color="var(--muted)",A.textContent=e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution."))},1200)},h=m=>{const $=c.checked;if(!$&&(document.getElementById("input-confirm-phrase")?.value||"").trim()!=="RESTORE_PRODUCTION_DATABASE"){R(e("يرجى كتابة عبارة التأكيد RESTORE_PRODUCTION_DATABASE أولاً","Please enter confirmation phrase first"),"error");return}m.touches&&m.touches[0]&&(E=m.touches[0].clientX,N=m.touches[0].clientY),x=Date.now(),Ae=0,S.style.width="0%",Z=setInterval(()=>{if(!g.isConnected){clearInterval(Z),Z=null;return}const _=Date.now()-x;Ae=Math.min(_/he.HOLD_LATCH_MS*100,100),S.style.width=Ae+"%",Ae>=100&&(clearInterval(Z),Z=null,S.style.width="0%",aa(a,$))},50)},D=()=>{if(Z){const m=Date.now()-x;clearInterval(Z),Z=null,S.style.width="0%",m>30&&m<800&&u()}},T=m=>{if(!Z||!m.touches||!m.touches[0])return;const $=Math.abs(m.touches[0].clientX-E),_=Math.abs(m.touches[0].clientY-N);($>10||_>10)&&D()};g.addEventListener("mousedown",h),g.addEventListener("mouseup",D),g.addEventListener("mouseleave",D),g.addEventListener("touchstart",h,{passive:!0}),g.addEventListener("touchmove",T,{passive:!0}),g.addEventListener("touchend",D),g.addEventListener("touchcancel",D)}async function aa(a,t){const n=document.getElementById("restore-live-feedback"),l=document.getElementById("btn-hold-restore");l&&(l.disabled=!0),n&&(n.style.display="block",n.innerHTML=`
      <div class="vault-feedback-line is-teal">${r("refresh",13)} <span>${e("جاري إرسال طلب الاستعادة إلى GitHub Actions...","Dispatching recovery workflow to GitHub Actions...")}</span></div>
      <div class="vault-feedback-meta">${e("الوضع:","Mode:")} ${t?"DRY_RUN":"PRODUCTION_RESTORE"}</div>
    `);try{be("vault","Triggering restore API call",{backupFilename:a,isDryRun:t}),await ea({backupFilename:a,dryRun:t,confirmationPhrase:t?"DRY_RUN_REHEARSAL":"RESTORE_PRODUCTION_DATABASE"}),n&&(n.innerHTML+=`
        <div class="vault-feedback-line is-teal" style="margin-top:8px;">${r("check",13)} <span>${e("تم بدء المسار السحابي بنجاح.","Workflow started successfully.")}</span></div>
        <div style="margin-top:10px;">
          <a href="https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-restore.yml" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft">
            <span>${e("متابعة السجل على GitHub","View Run on GitHub")}</span>
            ${r("external",11)}
          </a>
        </div>
      `),R(e("تم بدء عملية الاستعادة بنجاح","Recovery workflow started")),$t()}catch(c){n&&(n.innerHTML+=`
        <div class="vault-feedback-line is-red" style="margin-top:8px;">${r("alert",13)} <span>${e("تعذر الإطلاق:","Error:")} ${s(c.message)}</span></div>
      `),R(c.message||"Error triggering restore","error")}finally{l&&(l.disabled=!1)}}var ha=Ie({FULL_PERMISSIONS_CATALOG:()=>Dt,canAccessSettingsSection:()=>J,ensureAdminPasskeysLoaded:()=>Et,exportAuditLogsXLS:()=>oa,fetchAuthDevices:()=>St,fetchFullAuditHistory:()=>da,fetchNotificationChannelsStatus:()=>kt,focusDiagnosticIncident:()=>gt,isBrowserNotificationsPrefEnabled:()=>At,openRoleModal:()=>pa,openUserModal:()=>ua,printAuditReport:()=>la,renderSettings:()=>ca,renderTeam:()=>ra,renderUserActivityCell:()=>Tt,revokeAuthDevice:()=>na,setBrowserNotificationsPref:()=>sa}),xt="darc_browser_notifications_enabled",wt="darc_notif_channels_cache";function At(){try{return typeof localStorage>"u"?!0:localStorage.getItem(xt)!=="false"}catch{return!0}}function sa(a){try{typeof localStorage<"u"&&localStorage.setItem(xt,a?"true":"false")}catch{}}var U=null;try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(wt);a&&(U=JSON.parse(a))}}catch{}var Ve=0,me=null;function ke(a,t=!1){const n=a?.channels||null;return[{key:"inApp",titleAr:"التنبيهات داخل المنصة",titleEn:"In-App Alerts",fallbackConnected:!0,defaultProviderAr:"المزامنة اللحظية (Realtime)",defaultProviderEn:"Realtime Engine"},{key:"whatsapp",titleAr:"تنبيهات واتساب المباشرة",titleEn:"WhatsApp Direct Alerts",fallbackConnected:!1,defaultProviderAr:"Baileys / Webhook",defaultProviderEn:"Baileys / Webhook"},{key:"email",titleAr:"بريد الإشعارات السحابي",titleEn:"Email Gateway",fallbackConnected:!1,defaultProviderAr:"Resend Cloud API",defaultProviderEn:"Resend Cloud API"}].map(l=>{const c=n?.[l.key]||null;if(!c&&t)return`
        <div class="channel-status-card is-loading">
          <div class="channel-status-top">
            <span class="channel-status-label">${e(l.titleAr,l.titleEn)}</span>
            <span class="channel-status-pill is-checking">${e("جاري الفحص...","Checking...")}</span>
          </div>
          <div class="channel-status-reason">${e(l.defaultProviderAr,l.defaultProviderEn)}</div>
        </div>
      `;const p=c?!!(c.connected&&c.active):l.fallbackConnected,y=p?e("متصل ونشط","Connected"):c?.status==="disabled"?e("معطّل","Disabled"):c?.status==="unconfigured"?e("غير مهيّأ","Unconfigured"):e("غير متصل","Disconnected"),w=c?e(c.reasonAr||l.defaultProviderAr,c.reasonEn||l.defaultProviderEn):e("تعذر التحقق من حالة القناة","Unable to verify channel status");return`
      <div class="channel-status-card ${p?"is-connected":"is-disconnected"}">
        <div class="channel-status-top">
          <span class="channel-status-label">${e(l.titleAr,l.titleEn)}</span>
          <span class="channel-status-pill ${p?"is-connected":"is-disconnected"}">
            ${p?r("check",12):r("close",12)}
            <span>${s(y)}</span>
          </span>
        </div>
        <div class="channel-status-reason">${s(w)}</div>
      </div>
    `}).join("")}async function kt(a=!1){return!a&&U&&Date.now()-Ve<25e3?U:(me&&!a||(me=O(a?"/api/notifications/channels-status?refresh=1":"/api/notifications/channels-status",{silent:!0}).then(t=>{if(t&&t.channels){const n=U?JSON.stringify(U.channels):"",l=JSON.stringify(t.channels);U=t,Ve=Date.now();try{typeof sessionStorage<"u"&&sessionStorage.setItem(wt,JSON.stringify(t))}catch{}if(typeof document<"u"&&o.view==="settings"&&o.settingsSection==="notifications"){const c=document.getElementById("settings-channels-matrix");c&&(n!==l||c.querySelector(".is-checking"))&&(c.innerHTML=ke(U,!1))}}else if(typeof document<"u"&&o.view==="settings"&&o.settingsSection==="notifications"){const n=document.getElementById("settings-channels-matrix");n&&n.querySelector(".is-checking")&&(n.innerHTML=ke(U,!1))}return U}).catch(()=>{if(typeof document<"u"&&o.view==="settings"&&o.settingsSection==="notifications"){const t=document.getElementById("settings-channels-matrix");t&&(!U||t.querySelector(".is-checking"))&&(t.innerHTML=ke(U,!1))}return U}).finally(()=>{me=null})),me)}var P=null,We=0,ge=null;typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{U=null,Ve=0,me=null,P=null,We=0,ge=null});function ia(a=""){const t=String(a||"").toLowerCase();return t==="passkey"?e("مفتاح مرور (Passkey)","Passkey"):t==="passkey_2fa"?e("كلمة مرور + Passkey 2FA","Password + Passkey 2FA"):t==="password_reset"?e("استعادة كلمة المرور","Password Reset"):t==="invite_activate"?e("تفعيل الدعوة","Account Activation"):e("كلمة المرور","Password")}function Te(a,t=!1){if(!a&&t)return`
      <div class="security-devices-loading">
        <div class="security-device-skeleton"></div>
        <div class="security-device-skeleton"></div>
      </div>
    `;const n=Array.isArray(a?.devices)?a.devices:[];return n.length?`
    <div class="security-devices-list">
      ${n.map(l=>{const c=String(l.deviceType||"desktop").toLowerCase(),p=c==="mobile"?"phone":c==="tablet"?"layers":"grid",y=l.deviceLabel||`${l.browser||"Browser"} on ${l.os||"OS"}`,w=l.location||[l.city,l.country].filter(Boolean).join(", ")||e("موقع غير محدد","Unknown location"),g=l.lastSeenAt?qe(l.lastSeenAt):null,A=(g&&typeof g=="object"?g.full:g)||e("الآن","Just now");return`
          <div class="security-device-row ${l.isCurrent?"is-current":""}">
            <div class="security-device-main">
              <div class="security-device-icon ${l.isCurrent?"is-current":""}">
                ${r(p,18)}
              </div>
              <div class="security-device-info">
                <div class="security-device-title-row">
                  <strong class="security-device-name">${s(y)}</strong>
                  ${l.isCurrent?`
                    <span class="security-current-badge">
                      ${r("check",11)} ${e("هذا الجهاز الحالي","Current Device")}
                    </span>
                  `:""}
                  <span class="security-method-badge">${s(ia(l.authMethod))}</span>
                </div>
                <div class="security-device-meta">
                  <span class="security-device-ip" dir="ltr">${s(l.maskedIp||"***.***.***.***")}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-loc">${r("pin",11)} ${s(w)}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-time">${r("clock",11)} ${e("آخر نشاط:","Last active:")} ${s(A)}</span>
                </div>
              </div>
            </div>
            <div class="security-device-actions">
              ${l.isCurrent?`
                <span class="security-active-dot">${q("active")} ${e("نشط الآن","Active now")}</span>
              `:`
                <button type="button" class="btn btn-ghost btn-sm security-revoke-btn" data-action="revoke-auth-device" data-device-id="${s(l.id)}" title="${e("إنهاء جلسة هذا الجهاز","Revoke this device session")}">
                  ${r("logout",13)} ${e("إنهاء الجلسة","Revoke")}
                </button>
              `}
            </div>
          </div>
        `}).join("")}
    </div>
  `:`
      <div class="security-devices-empty">
        ${r("shield",22)}
        <div>
          <strong>${e("لا توجد جلسات أجهزة مسجلة بعد","No Recent Login Devices Recorded")}</strong>
          <p>${e("ستظهر هنا الأجهزة التي تم تسجيل الدخول منها إلى حسابك فور توثيق الجلسة.","Verified devices signed into your account will appear here automatically.")}</p>
        </div>
      </div>
    `}async function St(a=!1){return!a&&P&&Date.now()-We<25e3?P:(ge&&!a||(ge=O("/api/auth/devices",{silent:!0}).then(t=>{if(t&&Array.isArray(t.devices)){const n=P?JSON.stringify(P.devices):"",l=JSON.stringify(t.devices);if(P=t,We=Date.now(),n!==l&&typeof document<"u"&&o.view==="settings"&&o.settingsSection==="security"){const c=document.getElementById("security-recent-devices-container");c&&(c.innerHTML=Te(P,!1));const p=document.getElementById("security-devices-count");p&&(p.textContent=String(t.devices.length))}}return P}).catch(()=>{if(typeof document<"u"&&o.view==="settings"&&o.settingsSection==="security"){const t=document.getElementById("security-recent-devices-container");t&&!P&&(t.innerHTML=Te({devices:[]},!1))}return P}).finally(()=>{ge=null})),ge)}async function na(a){if(a&&(await O(`/api/auth/devices/${encodeURIComponent(a)}`,{method:"DELETE"}),P&&Array.isArray(P.devices)&&(P={...P,devices:P.devices.filter(t=>t.id!==a)}),typeof document<"u")){const t=document.getElementById("security-recent-devices-container");t&&(t.innerHTML=Te(P,!1));const n=document.getElementById("security-devices-count");n&&P?.devices&&(n.textContent=String(P.devices.length))}}function Et(a=!1){!j()||F()||!a&&(Array.isArray(o._adminPasskeys)||o._adminPasskeysLoading)||(o._adminPasskeysLoading=!0,O("/api/auth/passkeys",{silent:!0}).then(t=>{o._adminPasskeys=Array.isArray(t?.passkeys)?t.passkeys:[],o._requirePasskey2fa=!!t?.requirePasskey2fa}).catch(()=>{o._adminPasskeys=[]}).finally(()=>{o._adminPasskeysLoading=!1,typeof window<"u"&&typeof window.renderView=="function"&&o.view==="settings"&&o.settingsSection==="security"&&window.renderView(!0)}))}function ra(){if(!j()&&!C("manage_users"))return`<section class="panel"><div class="empty">${r("alert",18)}<span>${e("غير مصرح لك بعرض هذه الصفحة.","You are not authorized to view this page.")}</span></div></section>`;const a=o.data?.user?.id;let t=(o.data?.users||[]).filter(n=>n.status!=="inactive");return a!=="usr_ahmad"?t=t.filter(n=>n.id!=="usr_ahmad"):t=[...t].sort((n,l)=>n.id==="usr_ahmad"?-1:l.id==="usr_ahmad"?1:0),`
    <div class="page-head">
      <div>
        <p class="eyebrow">${e("الأشخاص والمسؤوليات","PEOPLE & OWNERSHIP")}</p>
        <h1>${b("team")}</h1>
        <p>${e("كل عضو يعرف دوره، مسؤولياته، وما يحتاج إغلاقه بعد ذلك.","Every member has a clear role, responsibility, and next action.")}</p>
      </div>
      <div class="page-actions">
        ${j()||C("manage_users")?`<button class="btn btn-primary" data-action="new-user">${r("plus",15)} ${b("addMember")}</button>`:""}
      </div>
    </div>
    <div class="team-grid">
      ${t.map(n=>{const l=Lt(n.id,o.data?.tasks||[]),c=n.id==="usr_ahmad";return`
          <article class="member-card ${n.id===a?"is-current":""} ${c?"system-developer-card":""}">
            <div class="member-card-head">
              <div class="member-card-person">
                ${ze(n,"avatar-lg")}
                <div class="member-card-person-copy">
                  <strong>${s(e(n.name,n.nameEn||n.name))}</strong>
                  <span>${s(e(n.jobTitleAr||(c?"المبرمج / مدير النظام":""),n.jobTitleEn||n.jobTitleAr||""))}</span>
                </div>
              </div>
              ${c?`<span class="stealth-dev-badge">${r("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:Rt()&&n.id!==o.data?.user?.id?`<button class="member-menu" data-action="open-user" data-user-id="${s(n.id)}">${r("more",15)}</button>`:""}
            </div>
            <div class="member-card-role">
              <span class="status-badge ${n.status==="active"?"done":"not_started"}">${s(oe(n))}</span>
            </div>
            <div class="member-card-stats">
              <span>${b("progress")} <strong>${l.progress}%</strong></span>
              <span>${l.tasks} ${b("tasks")}</span>
            </div>
            <div class="member-email">${n.email?s(n.email):b("noEmail")}</div>
          </article>
        `}).join("")}
    </div>
  `}function Tt(a){const t=a.lastActiveAt||a.customFields?.lastActiveAt,n=a.lastLoginAt||a.customFields?.lastLoginAt;if(!t&&!n)return`<span class="activity-never">${e("لم يسجل دخول بعد","Never logged in")}</span>`;const l=Date.now(),c=t?new Date(t).getTime():0,p=a.id===o.data?.user?.id?0:c&&!isNaN(c)?Math.floor((l-c)/6e4):999999,y=p>=0&&p<=5;let w="";if(y)w=`<span class="activity-pill online"><span class="activity-dot online"></span> ${e("نشط الآن","Online")}</span>`;else if(p<60)w=`<span class="activity-pill recent"><span class="activity-dot recent"></span> ${e(`منذ ${p} دقيقة`,`${p}m ago`)}</span>`;else if(p<1440){const A=Math.floor(p/60);w=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${e(`منذ ${A} ساعة`,`${A}h ago`)}</span>`}else c>0&&(w=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${$e(t,!1)}</span>`);const g=n?`<span class="activity-sub" title="${s(n)}">${e("دخول:","Login:")} ${$e(n,!0)}</span>`:"";return`<div class="activity-wrapper">${w}${g}</div>`}function Ke(a){return qe(a,{includeSeconds:!0})}function De(a){const t=a.action||"",n=a.entityType||a.entity_type||"",l=a.details||{};let c="badge-neutral",p=t,y=n;t==="login"?(c="badge-teal",p=e("تسجيل دخول","Sign In"),y=e("جلسة نظام","System Session")):t==="create"?(c="badge-mint",p=e("إنشاء جديد","Created")):t==="update"?(c="badge-blue",p=e("تعديل بيانات","Updated")):t==="delete"?(c="badge-red",p=e("نقل للمهملات","Moved to Trash")):t==="status_change"?(c="badge-amber",p=e("تغيير حالة","Status Changed")):t==="export_report"?(c="badge-teal",p=e("تصدير تقرير","Exported Report")):t==="restore"?(c="badge-mint",p=e("استعادة","Restored")):t==="purge"?(c="badge-danger",p=e("حذف نهائي","Purged")):t==="invite"&&(c="badge-blue",p=e("دعوة مستخدم","Invite Sent")),n==="task"?y=e("مهمة","Task"):n==="project"?y=e("مشروع","Project"):n==="document"?y=e("مستند","Document"):n==="supplier"?y=e("مورد","Supplier"):n==="supplier_rfq"?y=e("طلب تسعير","Supplier RFQ"):n==="user"?y=e("مستخدم","User"):n==="report"?y=e("تقرير","Report"):n==="role"&&(y=e("دور وصلاحيات","Role"));let w="—";return l.title||l.name?w=`<strong>${s(l.title||l.name)}</strong>`:t==="status_change"&&(l.oldStatus||l.newStatus)?w=`<span>${s(ce(l.oldStatus))} → <strong>${s(ce(l.newStatus))}</strong></span>`:a.entityId&&(w=`<code style="font-size:11px;color:var(--muted);">${s(a.entityId)}</code>`),{badgeClass:c,actionLabel:p,entityLabel:y,detailHtml:w}}function oa(a=null){if(!j()&&!(C("view_audit_logs")&&C("export_reports"))){R(e("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const t=a||o._lastFilteredAuditLogs||o.data?.auditLogs||[];if(!t.length){R(e("لا توجد عمليات لتصديرها.","No logs to export."),!0);return}const n=zt(),l=n.displayName,c=n.logoUrl,p=o.data?.user||{},y=e(p.name,p.nameEn||p.name)||"Admin",w=rt(),g=it();let A=`
    <table>
      <tr>
        <th colspan="7" class="title" style="font-size:18px;font-weight:bold;background:#0d6269;color:#ffffff;text-align:center;padding:12px;">
          ${c?`<img src="${s(c)}" height="38" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:10px;" />`:""}
          <span style="vertical-align:middle;">${e("سجل الرقابة والتدقيق الأمني والعمليات — "+s(l),"Audit & Security Trail Report — "+s(l))}</span>
        </th>
      </tr>
      <tr>
        <th colspan="7" class="subtitle" style="font-size:13px;background:#eef2f2;color:#1e293b;text-align:center;padding:8px;">
          ${e("المؤسسة:","Company:")} ${s(l)} | ${e("المشرف المستخرج:","Exported by:")} ${s(y)} | ${e("تاريخ التصدير:","Export Date:")} ${s(w)} ${s(g)}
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
  `;t.forEach((S,x)=>{const E=S.user||(S.userId?(o.data?.users||[]).find(_=>_.id===S.userId):null),N=E?e(E.name,E.nameEn||E.name):e("النظام","System"),u=E?oe(E):"—",h=Ke(S.createdAt),{actionLabel:D,entityLabel:T}=De(S);let m="";S.details?.title||S.details?.name?m=S.details.title||S.details.name:S.action==="status_change"?m=`${ce(S.details?.oldStatus)} → ${ce(S.details?.newStatus)}`:S.details&&typeof S.details=="object"?m=JSON.stringify(S.details):m=String(S.details||S.entityId||"—");const $=x%2===0?"#ffffff":"#f8fafc";A+=`
      <tr style="background:${$};font-size:11px;vertical-align:middle;">
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-family:monospace;text-align:center;">${s(se(S.id||"—"))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(se(`${h.date} ${h.time}`))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-weight:bold;">${s(se(N))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${s(se(u))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(se(D))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(se(T))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${s(se(m))}</td>
      </tr>
    `}),A+="</table>";const k=new Date().toISOString().split("T")[0];Mt(`DARC_Audit_Trail_${k}`,A),R(e("تم تصدير ملف سجل التدقيق بنجاح.","Audit trail exported successfully.")),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_${k}`,details:{reportType:"Audit_Logs_Excel",count:t.length}})}).catch(()=>{})}function la(a=null){const t=a||o._lastFilteredAuditLogs||o.data?.auditLogs||[];if(!t.length){R(e("لا توجد عمليات لطباعتها.","No logs to print."),!0);return}const n=o.data?.company||{},l=e(n.nameAr||n.name,n.nameEn||n.name)||"DARC Design Team";let c=n.logoUrl||"";c.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(c=`${window.location.origin}${c}`);const p=o.data?.user||{},y=e(p.name,p.nameEn||p.name)||"Admin",w=rt(),g=it(),A=t.length,k=t.filter(m=>m.action==="create").length,S=t.filter(m=>m.action==="update"||m.action==="status_change").length,x=t.filter(m=>m.action==="delete"||m.action==="purge"||m.action==="trash").length;let E="";t.forEach((m,$)=>{const _=m.user||(m.userId?(o.data?.users||[]).find(L=>L.id===m.userId):null),i=_?e(_.name,_.nameEn||_.name):e("النظام","System"),M=_?oe(_):"—",d=Ke(m.createdAt),{actionLabel:f,entityLabel:v}=De(m);let I="";m.details?.title||m.details?.name?I=m.details.title||m.details.name:m.action==="status_change"?I=`${ce(m.details?.oldStatus)} → ${ce(m.details?.newStatus)}`:m.details&&typeof m.details=="object"?I=JSON.stringify(m.details):I=String(m.details||m.entityId||"—"),E+=`
      <tr>
        <td style="font-family:monospace;font-size:10px;color:#64748b;text-align:center;">${s(m.id||String($+1))}</td>
        <td style="font-weight:bold;white-space:nowrap;">${s(d.date)} <span style="font-size:10px;font-weight:normal;color:#64748b;">${s(d.time)}</span></td>
        <td>
          <div style="font-weight:bold;color:#0f172a;">${s(i)}</div>
          <div style="font-size:10px;color:#64748b;">${s(M)}</div>
        </td>
        <td style="text-align:center;">
          <span class="print-badge">${s(f)}</span>
        </td>
        <td style="text-align:center;font-weight:600;">${s(v)}</td>
        <td style="font-size:11px;color:#334155;">${s(I)}</td>
      </tr>
    `});const N=`
    <!DOCTYPE html>
    <html lang="${o.lang}" dir="${o.lang==="ar"?"rtl":"ltr"}">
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
          text-align: ${o.lang==="ar"?"left":"right"};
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
          text-align: ${o.lang==="ar"?"right":"left"};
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
          ${c?`<img src="${s(c)}" alt="Logo" style="height:44px;object-fit:contain;margin-bottom:6px;display:block;" />`:""}
          <h1 class="brand-title">${s(l)}</h1>
          <div class="report-subtitle">${e("تقرير الرقابة والتدقيق الأمني وسجل العمليات الإدارية","Official Security Audit & Governance Operations Trail")}</div>
        </div>
        <div class="report-meta-box">
          <div><strong>${e("المشرف المستخرج:","Generated By:")}</strong> ${s(y)}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${s(w)} - ${s(g)}</div>
          <div><strong>${e("حالة النظام:","System Status:")}</strong> Active / Enforced</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${A}</div>
          <div class="kpi-label">${e("إجمالي العمليات","Total Events")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#059669;">${k}</div>
          <div class="kpi-label">${e("عمليات إنشاء","Create Operations")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#2563eb;">${S}</div>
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
          ${E}
        </tbody>
      </table>

      <footer class="signature-section">
        <div class="signature-box">
          <strong>${e("إعداد وتصدير التقرير","Prepared By")}</strong><br /><br />
          <span>${s(y)}</span>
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
  `;let u=document.getElementById("audit-report-preview-modal");u||(u=document.createElement("div"),u.id="audit-report-preview-modal",u.style.position="fixed",u.style.inset="0",u.style.background="rgba(0, 0, 0, 0.7)",u.style.backdropFilter="blur(4px)",u.style.zIndex="999999",u.style.display="none",u.style.alignItems="center",u.style.justifyContent="center",u.style.padding="15px",document.body.appendChild(u)),u.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${e("معاينة التقرير الرقابي الرسمي (Audit Trail PDF Preview)","Official Audit Trail Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-audit-iframe" style="display:flex;align-items:center;gap:6px;">
            ${r("printer",14)} ${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-audit-print-modal">${r("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="audit-print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${s(N)}"></iframe>
      </div>
    </div>
  `,u.style.display="flex";let h;const D=()=>{u.style.display="none",u.innerHTML="",window.removeEventListener("keydown",h)};h=m=>{m.key==="Escape"&&D()},window.addEventListener("keydown",h),document.getElementById("btn-close-audit-print-modal")?.addEventListener("click",D),document.getElementById("btn-print-audit-iframe")?.addEventListener("click",()=>{const m=document.getElementById("audit-print-preview-iframe");m&&m.contentWindow&&(m.contentWindow.focus(),m.contentWindow.print())});const T=document.getElementById("audit-print-preview-iframe");T?.addEventListener("load",()=>{try{T.contentDocument?.getElementById("audit-iframe-inner-print-btn")?.addEventListener("click",()=>{T.contentWindow?.focus(),T.contentWindow?.print()})}catch{}}),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_print_${Date.now()}`,details:{reportType:"Audit_Logs_Print_PDF",count:t.length}})}).catch(()=>{})}async function da(){try{R(e("جاري تحميل سجل التدقيق التاريخي الكامل...","Loading complete audit history..."));const a=await O("/api/audit?limit=1000");a&&a.logs&&(o.data.auditLogs=a.logs,o.auditFullHistoryLoaded=!0,renderView(),R(e(`تم جلب ${a.logs.length} عملية بنجاح.`,`Loaded ${a.logs.length} audit logs.`)))}catch(a){R(a.message||e("فشل جلب السجل التاريخي.","Failed to fetch audit history."),!0)}}function ca(){const a=o.data?.user?.id,t=j(),n=J("company"),l=J("whatsapp"),c=J("roles"),p=J("accounts"),y=J("trash"),w=J("audit"),g=J("analytics"),A=J("diagnostics"),k=J("vault"),S=[["profile",e("الملف الشخصي","Profile")],["notifications",e("الإشعارات والتنبيهات","Notifications & Alerts")],...n?[["company",b("company")]]:[],...l?[["whatsapp",e("تنبيهات واتساب","WhatsApp Alerts")]]:[],...c?[["roles",b("roles")]]:[],...p?[["accounts",b("accounts")]]:[],["security",e("الأمان","Security")],...y?[["trash",e("سلة المهملات","Trash")]]:[],...w?[["audit",b("audit")]]:[],...g?[["analytics",e("المراقبة والزيارات والأداء","Observability & Analytics")]]:[],...A?[["diagnostics",e("تشخيص الأعطال والمستخدمين","Error Logs & User Diagnostics")]]:[],...k?[["vault",e("مركز النسخ والتعافي من الكوارث","Disaster Recovery & Vault")]]:[]];S.some(([u])=>u===o.settingsSection)||(o.settingsSection=S[0]?.[0]||"profile");const x=o.data?.user||{};let E="";if(o.settingsSection==="profile"&&(E=`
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
              ${Be(x.avatarUrl)?`<img src="${s(x.avatarUrl)}" alt="Avatar" loading="lazy" decoding="async" class="avatar-upload-img" data-img-fallback="sibling" /><div class="avatar-upload-fallback" style="display:none;background:${/^#[0-9a-f]{6}$/i.test(x.avatarColor||"")?x.avatarColor:"#0d6269"};">${s(tt(x))}</div>`:`<div class="avatar-upload-fallback" style="background:${/^#[0-9a-f]{6}$/i.test(x.avatarColor||"")?x.avatarColor:"#0d6269"};">${s(tt(x))}</div>`}
              <div class="avatar-upload-overlay">
                ${r("upload",18)}
                <span>${e("تغيير","Change")}</span>
              </div>
            </div>
          </label>
          <div class="profile-avatar-meta">
            <h3 class="profile-user-name">${s(e(x.name,x.nameEn||x.name))}</h3>
            <p class="profile-user-role" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;"><span>${s(e(x.jobTitleAr||"",x.jobTitleEn||x.jobTitleAr||""))}</span><span class="status-badge done">${s(oe(x))}</span></p>
            <div class="profile-upload-actions">
              <input type="file" id="user-avatar-file-input" accept="image/jpeg,image/png,image/webp" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="user-avatar-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${r("upload",14)} ${e("رفع صورة جديدة","Upload new avatar")}
              </label>
              <span class="upload-hint">${e("يدعم JPG, PNG, WebP (حد أقصى 2MB)","Supports JPG, PNG, WebP (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-profile">
          <div class="form-grid">
            <div class="field">
              <label>${b("nameAr")}</label>
              <input name="name" value="${s(x.name||"")}" required />
            </div>
            <div class="field">
              <label>${b("nameEn")}</label>
              <input name="nameEn" value="${s(x.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${b("jobTitle")}</label>
              <input name="jobTitleAr" value="${s(x.jobTitleAr||"")}" />
            </div>
            <div class="field full">
              <label>${b("email")}</label>
              <input value="${s(x.email||"")}" disabled style="background:var(--surface-soft);cursor:not-allowed;" />
            </div>
            <div class="field full">
              <label>${e("رقم الواتساب للتنبيهات الفردية","WhatsApp Phone for Alerts")}</label>
              <input type="tel" name="phone" dir="ltr" value="${s(x.phone||x.customFields?.phone||"")}" placeholder="${e("مثال: +966501234567","e.g. +966501234567")}" pattern="^\\+?[0-9]{7,16}$" />
              <small class="field-hint">${e("أدخل رقم هاتفك مع مفتاح الدولة لاستلام تنبيهات المهام والمخططات المسندة إليك مباشرة على الواتساب.","Enter your phone number with country code to receive alerts for assigned tasks and drawings directly on WhatsApp.")}</small>
            </div>
            <div class="field full">
              <label for="settings-calendar-system">${e("نظام التقويم المفضل في المنصة","Preferred Calendar System")}</label>
              <select id="settings-calendar-system" name="calendarSystem">
                <option value="gregorian" ${et()==="gregorian"?"selected":""}>${e("التقويم الميلادي (Gregorian) — اليوم / الشهر / السنة","Gregorian Calendar — Day / Month / Year")}</option>
                <option value="hijri" ${et()==="hijri"?"selected":""}>${e("التقويم الهجري (أم القرى) — اليوم / الشهر / السنة","Hijri Calendar (Umm al-Qura) — Day / Month / Year")}</option>
              </select>
              <small class="field-hint">${e("يحدد صيغة عرض التواريخ في سجل العمليات، الجداول، وإحصائيات المشاريع في حسابك.","Sets the date format across audit logs, tables, and project analytics in your account.")}</small>
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${b("save")}</button>
          </div>
        </form>
      </section>
    `),o.settingsSection==="company"&&(t||C("manage_settings"))){const u=o.data?.company||{};E=`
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
              ${Be(u.logoUrl)?`<img src="${s(u.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="logo-upload-img" data-img-fallback="sibling" /><span class="brand-mark" style="display:none;">${r("building",24)}</span>`:`<span class="brand-mark">${r("building",24)}</span>`}
              <div class="logo-upload-overlay">
                ${r("upload",16)}
                <span>${e("تعديل","Edit")}</span>
              </div>
            </div>
          </label>
          <div class="company-preview-meta">
            <strong class="company-name">${s(u.name||"DARC Design Team")}</strong>
            <span class="company-sub">${e("العربية افتراضيًا · دعم الإنجليزية · توقيت الرياض","Arabic default · English support · Riyadh timezone")}</span>
            <div class="company-upload-actions">
              <input type="file" id="company-logo-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="company-logo-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${r("upload",14)} ${e("رفع وتعديل الشعار","Upload & Change Logo")}
              </label>
              <span class="upload-hint">${e("يدعم PNG, SVG, JPG (حد أقصى 2MB)","Supports PNG, SVG, JPG (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-company" class="company-form">
          <div class="form-grid">
            <div class="field">
              <label for="company-name-ar">${b("nameAr")}</label>
              <input id="company-name-ar" name="nameAr" value="${s(u.nameAr||"")}" required />
            </div>
            <div class="field">
              <label for="company-name-en">${b("nameEn")}</label>
              <input id="company-name-en" name="nameEn" value="${s(u.nameEn||"")}" />
            </div>
            <div class="field full">
              <label for="company-email-status">${b("emailStatus")}</label>
              <input id="company-email-status" value="${s(o.data?.emailConfigured?b("emailConfigured"):b("emailNotConfigured"))}" disabled />
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${b("save")}</button>
          </div>
        </form>
        <div class="login-demo" style="margin-top:16px;">${r("info",16)}<span>${b("emailInfo")}</span></div>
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
    `}if(o.settingsSection==="security"&&(E=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الأمان","Security")}</h2>
            <p>${e("تغيير كلمة المرور أو تسجيل الخروج من كافة الأجهزة.","Change your password or sign out from all devices.")}</p>
          </div>
        </div>
        ${Et(),St(!1),""}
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
                ${r("shield",16)}
                <span>${e("الأجهزة النشطة وتسجيلات الدخول الأخيرة","Recent Devices & Active Sessions")}</span>
                <span class="security-devices-count" id="security-devices-count">${Array.isArray(P?.devices)?P.devices.length:0}</span>
              </h3>
              <p class="security-devices-sub">
                ${e("الأجهزة التي سجّلت الدخول فعلياً إلى حسابك، مع المتصفح ونظام التشغيل والموقع التقريبي.","Verified devices that signed into your account, with OS, browser, masked IP, and last activity.")}
              </p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="refresh-auth-devices">
              ${r("refresh",13)} ${e("تحديث الأجهزة","Refresh")}
            </button>
          </div>
          <div id="security-recent-devices-container">
            ${Te(P,!P)}
          </div>
        </div>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        ${j()&&!F()?`
        <div style="margin-bottom:28px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="font-size:15px;margin:0 0 4px;display:flex;align-items:center;gap:6px;">
                ${r("lock",16)}
                <span>${e("مفاتيح المرور (Apple Passkeys / Touch ID)","Apple Passkeys / Biometric Auth")}</span>
              </h3>
              <p style="color:var(--muted);font-size:12px;margin:0;">
                ${e("تسجيل دخول فوري أو تحقق ثنائي (2FA) لحسابك الإداري عبر Face ID / Touch ID / iCloud Keychain.","Passwordless sign-in or 2FA for your admin account via Face ID / Touch ID / iCloud Keychain.")}
              </p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="register-admin-passkey">
              ${r("plus",14)} ${e("إضافة Apple Passkey","Add Apple Passkey")}
            </button>
          </div>
          ${Array.isArray(o._adminPasskeys)?o._adminPasskeys.length>0?`
              <div style="display:grid;gap:10px;margin-bottom:14px;">
                ${o._adminPasskeys.map(u=>`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);">
                    <div>
                      <div style="font-weight:700;font-size:13px;color:var(--ink);">${s(u.name||"Apple Passkey")}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">
                        ${e("أُضيف:","Added:")} ${u.createdAt?$e(u.createdAt):"-"}
                        ${u.lastUsedAt?` · ${e("آخر استخدام:","Last used:")} ${$e(u.lastUsedAt)}`:""}
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--red);" data-action="delete-admin-passkey" data-cred-id="${s(u.id)}">
                      ${r("trash",14)} ${e("حذف","Remove")}
                    </button>
                  </div>
                `).join("")}
              </div>
              <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:10px;background:var(--surface-soft);border:1px solid var(--line);cursor:pointer;font-size:12px;">
                <input type="checkbox" data-action="toggle-passkey-2fa" ${o._requirePasskey2fa?"checked":""} style="accent-color:var(--teal);width:16px;height:16px;" />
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
    `),o.settingsSection==="notifications"){setTimeout(()=>{kt(!1)},0);const u=jt(),h=Ut()&&!Bt(),D=u==="granted",T=u==="denied",m=At(),$=!h&&D&&m,_=h?e("مدعومة عبر إضافة التطبيق للشاشة الرئيسية (PWA)","Supported via Add to Home Screen (PWA)"):T?e("محظورة من إعدادات المتصفح — اسمح بها من أيقونة القفل بشريط العنوان","Blocked in browser settings — allow via the lock icon in your address bar"):$?e("مفعّلة وتستقبل التنبيهات الفورية على هذا المتصفح","Active and receiving alerts on this browser"):D?e("متوقفة مؤقتاً على هذا الجهاز — فعّل المفتاح لاستئناف التنبيهات","Paused on this device — turn on the switch to resume alerts"):e("متوقفة — فعّل المفتاح لطلب صلاحية إشعارات المتصفح","Off — toggle on to enable browser notifications");E=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الإشعارات والتنبيهات","Notifications & Alerts")}</h2>
            <p>${e("تخصيص قنوات وصول التنبيهات الفورية وإشعارات المتصفح لسطح المكتب والهواتف الذكية.","Configure real-time notification channels and alerts for desktop and mobile.")}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="send-test-notification">
            ${r("bell",14)} ${e("إرسال إشعار تجريبي فوري","Send Test Notification")}
          </button>
        </div>

        <div class="settings-notif-stack">
          <!-- 1. Browser Web Notifications Card with Interactive Toggle Switch -->
          <div class="settings-notif-card">
            <div class="settings-notif-info">
              <span class="attention-icon ${$?"teal":T?"red":"blue"}">
                ${r("bell",16)}
              </span>
              <div class="settings-notif-copy">
                <strong class="settings-notif-title">
                  ${e("إشعارات سطح المكتب والمتصفح والجوال (Web Alerts)","Desktop & Mobile Web Notifications")}
                </strong>
                <p class="settings-notif-desc">
                  ${e("تسمح للموقع بإرسال تنبيهات فورية للنظام حتى عندما يكون المتصفح في الخلفية أو شاشة الهاتف مغلقة.","Allows the platform to deliver native system notifications even when the browser is in the background or screen locked.")}
                </p>
                <div class="settings-notif-state ${$?"is-on":T?"is-blocked":"is-off"}">
                  ${$?r("check",12):T?r("close",12):r("info",12)}
                  <span>${s(_)}</span>
                </div>
              </div>
            </div>
            <div class="settings-notif-controls">
              ${$?`
                <button type="button" class="btn btn-ghost btn-sm" data-action="test-browser-notification" style="color:var(--teal);">
                  ${r("bell",13)} ${e("تجربة","Test")}
                </button>
              `:h?`
                <button type="button" class="btn btn-soft btn-sm" data-action="show-ios-notification-guide">
                  ${r("info",13)} ${e("دليل iPhone","iPhone Guide")}
                </button>
              `:""}
              <label class="darc-toggle-switch ${T?"is-disabled":""}" title="${e("تفعيل أو إيقاف إشعارات هذا المتصفح","Toggle browser notifications on or off")}">
                <input
                  type="checkbox"
                  id="browser-notifications-toggle"
                  data-action="toggle-browser-notifications"
                  ${$?"checked":""}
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
                ${r("volume",16)}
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
                ${r("volume",14)} ${e("استمع للنغمة","Play Chime")}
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
                ${r("refresh",13)} ${e("فحص الاتصال","Recheck")}
              </button>
            </div>
            <div class="settings-channels-grid" id="settings-channels-matrix">
              ${ke(U,!U)}
            </div>
          </div>
        </div>
      </section>
    `}if(o.settingsSection==="accounts"&&p){const u=j()||C("view_user_activity"),h=j()||C("manage_users"),D=j()||C("manage_existing_account_permissions")||C("manage_users"),T=j()&&!F();let m=o.data?.users||[];a!=="usr_ahmad"&&(m=m.filter($=>$.id!=="usr_ahmad")),E=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("accounts")}</h2>
            <p>${e("الحسابات الحالية وصلاحية كل عضو. يمكنك إضافة أو تعديل أو تعطيل الحسابات من هنا.","Current accounts and each member’s access. Add, edit, or deactivate them here.")}</p>
          </div>
          ${h?`<button class="btn btn-primary btn-sm" data-action="new-user">${r("plus",14)} ${b("addMember")}</button>`:""}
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
                ${u?`<th>${e("آخر ظهور ونشاط","Last Seen & Activity")}</th>`:""}
                ${D?"<th></th>":""}
              </tr>
            </thead>
            <tbody>
              ${m.map($=>{const _=$.id==="usr_ahmad",i=$.phone||$.customFields?.phone||"";return`
                  <tr>
                    <td>
                      <div class="team-member">
                        ${ze($)}
                        <div class="team-member-copy">
                          <strong>${s(e($.name,$.nameEn||$.name))}</strong>
                          <span>${s(e($.jobTitleAr||(_?"المبرمج / مدير النظام":""),$.jobTitleEn||$.jobTitleAr||""))}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${_?`<span class="stealth-dev-badge">${r("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:s(oe($))}
                    </td>
                    <td class="team-email-cell">
                      ${$.email?`<span dir="ltr">${s($.email)}</span>`:`<span style="color:var(--muted)">${b("noEmail")}</span>`}
                    </td>
                    <td class="team-phone-cell">
                      ${i?`<span class="team-phone-pill" dir="ltr">${r("phone",12)}<span>${s(i)}</span></span>`:`<span class="team-phone-empty">${e("غير مسجل","Not set")}</span>`}
                    </td>
                    <td>
                      <span class="status-badge ${$.status==="active"?"done":"not_started"}">${$.status==="active"?b("activeAccount"):b("pendingAccount")}</span>
                    </td>
                    ${u?`
                      <td>
                        ${Tt($)}
                      </td>
                    `:""}
                    ${D?`
                      <td>
                        <div class="role-actions">
                          ${(()=>{const M=["admin","owner","superadmin"].includes($.roleId)||_,d=$.id===o.data?.user?.id,f=j()||!M&&!d;return _?f?`<button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${s($.id)}">${b("edit")}</button>`:"":`
                              ${f?`<button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${s($.id)}">${b("edit")}</button>`:""}
                              ${h&&!d&&f?`
                                <button class="btn btn-soft btn-sm" data-action="force-password-user" data-user-id="${s($.id)}" title="${$.status==="pending"?e("تفعيل الحساب يدوياً","Activate manually"):e("تغيير كلمة المرور","Change password")}">${r($.status==="pending"?"check":"settings",13)}</button>
                                ${T?`<button class="btn btn-soft btn-sm" data-action="impersonate-user" data-user-id="${s($.id)}" title="${e("دخول كـ هذا الحساب","Impersonate this account")}">${r("user",13)}</button>`:""}
                                ${$.email?`<button class="btn btn-ghost btn-sm" data-action="invite-user" data-user-id="${s($.id)}">${r("send",13)}</button>`:""}
                                <button class="btn btn-danger btn-sm" data-action="deactivate-user" data-user-id="${s($.id)}">${r("trash",13)}</button>
                              `:""}
                            `})()}
                        </div>
                      </td>
                    `:""}
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `}if(o.settingsSection==="roles"&&(t||C("manage_roles"))&&(E=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("roles")}</h2>
            <p>${e("إدارة الأدوار وصلاحيات الوصول للنظام.","Manage roles and access permissions across the system.")}</p>
          </div>
          ${t||C("manage_roles")?`<button class="btn btn-primary btn-sm" data-action="new-role">${r("plus",14)} ${b("addRole")}</button>`:""}
        </div>
        <div class="role-list">
          ${(o.data?.roles||[]).map(u=>`
            <div class="role-row">
              <div class="role-copy">
                <div class="role-title-row">
                  <strong class="role-name">${s(e(u.nameAr,u.nameEn))}</strong>
                  ${u.builtIn?`<span class="role-system-badge">${r("shield",11)} ${b("builtIn")}</span>`:""}
                </div>
                <p class="role-desc">${s(e(u.descriptionAr,u.descriptionEn))}</p>
                <div class="role-meta">${(u.permissions||[]).includes("*")?e("صلاحية كاملة","Full access"):`${(u.permissions||[]).length} ${b("permissionCount")}`}</div>
              </div>
              <div class="role-actions">
                ${t||!["admin","owner","superadmin"].includes(u.id)&&u.id!==o.data?.user?.roleId&&!(u.permissions||[]).includes("*")?`<button class="btn btn-soft btn-sm" data-action="open-role" data-role-id="${s(u.id)}">${r("edit",13)} ${b("edit")}</button>`:""}
                ${!u.builtIn&&(t||!["admin","owner","superadmin"].includes(u.id)&&u.id!==o.data?.user?.roleId&&!(u.permissions||[]).includes("*"))?`<button class="btn btn-danger btn-sm" data-action="delete-role" data-role-id="${s(u.id)}">${r("trash",13)}</button>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `),o.settingsSection==="trash"&&y){if(!o.trash&&typeof sessionStorage<"u")try{const d=sessionStorage.getItem("darc_trash_cache");d&&(o.trash=JSON.parse(d))}catch{}!o.trashLoaded&&!o._trashFetching&&(o._trashFetching=!0,O("/api/trash").then(d=>{o.trash=Array.isArray(d)?d:d.trash||[...(d.projects||[]).map(f=>({...f,type:"project"})),...(d.tasks||[]).map(f=>({...f,type:"task"})),...(d.documents||[]).map(f=>({...f,type:"document"})),...(d.suppliers||[]).map(f=>({...f,type:"supplier"}))],o.trashLoaded=!0,o._trashFetching=!1;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(o.trash))}catch{}typeof window.renderView=="function"&&window.renderView()}).catch(d=>{o._trashFetching=!1,console.error("[Trash fetch error]",d)}));const u=o.trash||[],h=o.trashFilter||"all",D=(o.trashQuery||"").trim().toLowerCase(),T=u.filter(d=>{if(h!=="all"&&d.type!==h)return!1;if(!D)return!0;const f=(e(d.nameAr||d.titleAr,d.nameEn||d.titleEn)||d.name||d.title||d.originalName||"").toLowerCase(),v=(d.code||d.projectCode||"").toLowerCase(),I=(d.projectNameAr||d.projectNameEn||"").toLowerCase();return f.includes(D)||v.includes(D)||I.includes(D)}),m=u.filter(d=>d.type==="project").length,$=u.filter(d=>d.type==="task").length,_=u.filter(d=>d.type==="document").length,i=u.filter(d=>d.type==="supplier").length,M=u.length?`
      <div class="trash-notice-banner">
        <div class="trash-notice-icon">${r("info",16)}</div>
        <div class="trash-notice-text">
          <strong>${e("سلة المحذوفات المركزية المحمية","Central Protected Trash Bin")}</strong>
          <p>${e("تحتفظ المنصة بالمشاريع والمهام والمستندات المحذوفة لمدة 30 يومًا قبل الحذف التلقائي. استعادة أي عنصر تعيده فوراً لمكانه دون فقدان أي بيانات.","Projects, tasks, and documents are retained for 30 days before permanent purging. Restoring any item recovers it immediately with full data integrity.")}</p>
        </div>
      </div>

      <div class="view-toolbar trash-filter-bar">
        <div class="trash-filter-group">
          <button type="button" class="btn btn-sm ${h==="all"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="all">
            ${r("layers",14)}
            <span>${e("الكل","All")}</span>
            <span class="badge ${h==="all"?"badge-on-primary":"badge-neutral"}">${u.length}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="project"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="project">
            ${r("building",14)}
            <span>${e("المشاريع","Projects")}</span>
            <span class="badge ${h==="project"?"badge-on-primary":"badge-neutral"}">${m}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="task"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="task">
            ${r("checklist",14)}
            <span>${e("المهام","Tasks")}</span>
            <span class="badge ${h==="task"?"badge-on-primary":"badge-neutral"}">${$}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="document"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="document">
            ${r("document",14)}
            <span>${e("المستندات","Documents")}</span>
            <span class="badge ${h==="document"?"badge-on-primary":"badge-neutral"}">${_}</span>
          </button>
          <button type="button" class="btn btn-sm ${h==="supplier"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="supplier">
            ${r("store",14)}
            <span>${e("الموردون","Suppliers")}</span>
            <span class="badge ${h==="supplier"?"badge-on-primary":"badge-neutral"}">${i}</span>
          </button>
        </div>
        <div class="search-box search-sm trash-search-box">
          ${r("search",14)}
          <input type="search" placeholder="${e("بحث في المحذوفات...","Search deleted items...")}" value="${s(o.trashQuery||"")}" data-action="search-trash-input" />
        </div>
      </div>

      ${T.length?`
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>${e("الاسم / العنوان","Name / Title")}</th>
                <th>${e("النوع","Type")}</th>
                <th>${e("المشروع التابع له","Project")}</th>
                <th>${e("الحالة السابقة","Prior Status")}</th>
                <th>${e("تاريخ الحذف","Deleted At")}</th>
                <th style="text-align:${o.lang==="ar"?"left":"right"}">${e("الإجراءات","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${T.map(d=>{const f=d.type==="project",v=d.type==="task",I=d.type==="document",L=d.type==="supplier",K=e(d.nameAr||d.titleAr,d.nameEn||d.titleEn)||d.name||d.title||d.originalName||d.code||e("عنصر محذوف","Deleted item"),V=!f&&!L&&d.projectId?(o.data?.projects||[]).find(Pe=>Pe.id===d.projectId):null,Q=d.projectNameAr||d.projectNameEn||(V?e(V.nameAr,V.nameEn||V.nameAr):null),B=d.projectCode||V?.code,X=I&&d.size?d.size>1048576?(d.size/1048576).toFixed(1)+" MB":Math.round(d.size/1024)+" KB":"",we=t||C("manage_trash")||L&&C("manage_suppliers")||d.uploaderId===a;return`
                  <tr class="trash-row">
                    <td>
                      <div class="trash-item-cell">
                        <div class="trash-item-icon ${f?"is-project":v?"is-task":L?"is-supplier":"is-doc"}">
                          ${r(f?"building":v?"checklist":L?"store":"document",14)}
                        </div>
                        <div>
                          <strong class="trash-item-title">${s(K)}</strong>
                          ${d.code||f?`<span class="trash-item-code">${s(d.code||d.id)}</span>`:""}
                          ${L&&d.city?`<span class="trash-item-code" style="color:var(--muted);">${s(d.city)}</span>`:""}
                          ${I&&X?`<span class="trash-item-code" style="color:var(--muted);">${X}</span>`:""}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="type-pill ${f?"type-project":v?"type-task":L?"type-supplier":"type-doc"}">
                        ${r(f?"building":v?"checklist":L?"store":"document",11)}
                        ${f?e("مشروع","Project"):v?e("مهمة","Task"):L?e("مورد","Supplier"):e("مستند","Document")}
                      </span>
                    </td>
                    <td>
                      <span class="trash-parent-badge">
                        ${f?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);">${e("مشروع رئيسي","Primary Project")}</span>`:L?`<span class="mini-badge" style="background:var(--surface-soft);color:var(--ink-soft);">${s(d.city||e("دليل الموردين","Suppliers Directory"))}</span>`:Q?`${r("building",11)} <span>${s(Q)}${B?` (${s(B)})`:""}</span>${I&&(d.taskTitleAr||d.taskTitleEn)?` <span style="font-size:11px;color:var(--muted)">· ${s(e(d.taskTitleAr,d.taskTitleEn||d.taskTitleAr))}</span>`:""}`:'<span style="color:var(--muted)">—</span>'}
                      </span>
                    </td>
                    <td>
                      ${d.status?`<span class="status-badge ${s(d.status)}">${s(ce(d.status))}</span>`:'<span style="color:var(--muted)">—</span>'}
                    </td>
                    <td>
                      <span class="trash-date" title="${s(d.deletedAt||"")}">
                        ${$e(d.deletedAt,!0)}
                      </span>
                    </td>
                    <td style="text-align:${o.lang==="ar"?"left":"right"}">
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        <button class="btn btn-soft btn-sm restore-btn" data-action="restore-item" data-type="${s(d.type)}" data-id="${s(d.id)}" title="${e("استعادة العنصر وإعادته للعمل","Restore item to active")}">
                          ${r(o.lang==="ar"?"arrow":"arrowLeft",12)} ${e("استعادة","Restore")}
                        </button>
                        ${we?`
                          <button class="btn btn-danger btn-sm" data-action="purge-trash-item" data-type="${s(d.type)}" data-id="${s(d.id)}" title="${e("حذف العنصر نهائياً","Permanently delete item")}">
                            ${r("trash",12)} ${e("حذف نهائي","Purge")}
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
          ${r("search",22)}
          <span>${e("لا توجد نتائج تطابق بحثك في سلة المهملات.","No items match your search in trash.")}</span>
        </div>
      `}
    `:!o.trashLoaded&&!u.length?`
      <div style="padding:48px 20px;text-align:center;">
        <div style="width:32px;height:32px;margin:0 auto 14px;border:3px solid var(--line);border-top-color:var(--teal);border-radius:50%;animation:spin 0.75s linear infinite;"></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">${e("جاري فحص واسترجاع عناصر سلة المهملات...","Loading recycle bin items...")}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${e("يتم جلب المشاريع والمهام والمستندات المحذوفة من الخادم...","Fetching deleted projects, tasks, and drawings from server...")}</div>
      </div>
    `:`
      <div class="empty">
        ${r("trash",24)}
        <span>${e("سلة المهملات فارغة، لا توجد عناصر محذوفة حالياً.","Trash is empty, no deleted items found.")}</span>
      </div>
    `;E=`
      <section class="setting-section">
        <div class="panel-head">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>${e("سلة المهملات","Recycle Bin")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${!o.trashLoaded&&!u.length?e("جاري التحميل...","Loading..."):`${u.length} ${e("عناصر","items")}`}
              </span>
            </div>
            <p>${e("استعراض واستعادة المشاريع والمهام والمستندات المحذوفة مؤقتاً، أو حذفها نهائياً.","Review, restore, or permanently purge temporarily deleted projects, tasks, and documents.")}</p>
          </div>
          ${(t||C("manage_trash"))&&u.length>0?`
            <div class="page-actions">
              <button class="btn btn-danger btn-sm" data-action="empty-trash" title="${e("حذف كافة العناصر المحذوفة نهائياً من قاعدة البيانات","Permanently erase all deleted items")}">
                ${r("trash",13)} ${e("إفراغ سلة المهملات","Empty Trash")}
              </button>
            </div>
          `:""}
        </div>
        ${M}
      </section>
    `}if(o.settingsSection==="audit"&&(t||C("view_audit_logs"))){const u=[...o.data?.auditLogs||[]].sort((d,f)=>new Date(f.createdAt).getTime()-new Date(d.createdAt).getTime()),h=o.auditFilterAction||"all",D=o.auditFilterEntity||"all",T=o.auditFilterUser||"all",m=(o.auditSearchQuery||"").trim().toLowerCase(),$=u.filter(d=>{if(h!=="all"&&d.action!==h||D!=="all"&&(d.entityType||d.entity_type)!==D||T!=="all"&&(d.userId||d.user_id||d.user?.id)!==T)return!1;if(m){const f=d.user||(d.userId?(o.data?.users||[]).find(X=>X.id===d.userId):null),v=(f&&e(f.name,f.nameEn||f.name)||"").toLowerCase(),{actionLabel:I,entityLabel:L}=De(d),K=(I||d.action||"").toLowerCase(),V=(L||d.entityType||"").toLowerCase(),Q=(d.id||d.entityId||"").toLowerCase(),B=d.details&&typeof d.details=="object"?JSON.stringify(d.details).toLowerCase():String(d.details||"").toLowerCase();if(!(v.includes(m)||K.includes(m)||V.includes(m)||Q.includes(m)||B.includes(m)))return!1}return!0});o._lastFilteredAuditLogs=$;const _=[["all",e("كافة العمليات","All Actions")],["create",e("إنشاء جديد","Create")],["update",e("تعديل بيانات","Update")],["status_change",e("تغيير حالة","Status Change")],["delete",e("نقل للمهملات","Delete / Trash")],["restore",e("استعادة","Restore")],["purge",e("حذف نهائي","Purge")],["export_report",e("تصدير تقرير","Export Report")],["login",e("تسجيل دخول","Sign In")],["invite",e("دعوة مستخدم","Invite")]],i=[["all",e("كافة العناصر","All Entities")],["project",e("المشاريع","Projects")],["task",e("المهام","Tasks")],["document",e("المستندات","Documents")],["supplier",e("الموردون","Suppliers")],["supplier_rfq",e("طلبات التسعير","Supplier RFQs")],["user",e("المستخدمين","Users")],["role",e("الأدوار والصلاحيات","Roles")],["company",e("إعدادات الشركة","Company Settings")],["report",e("التقارير","Reports")]],M=h!=="all"||D!=="all"||T!=="all"||!!m;E=`
      <section class="setting-section">
        <div class="panel-head" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2>${b("audit")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${$.length} ${e("عملية معروضة","events shown")}
              </span>
              ${M?`
                <span class="mini-badge" style="padding:3px 8px;font-size:10px;background:var(--surface-soft);color:var(--muted);border:1px solid var(--line);">
                  ${e("من أصل","out of")} ${u.length}
                </span>
              `:""}
            </div>
            <p>${e("سجل رقابي شامل يسجل هوية المنفذ بدقة، ونوع النشاط، وتاريخ وساعة التعديل بالثواني.","Comprehensive audit trail tracking user identity, activity type, and exact timestamp down to the second.")}</p>
          </div>
          <div class="page-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${o.auditFullHistoryLoaded?"":`
              <button class="btn btn-ghost btn-sm" data-action="load-full-audit" title="${e("جلب الأرشيف الكامل للسجلات من السيرفر","Load complete audit archive")}">
                ${r("refresh",13)} ${e("تحميل الأرشيف الكامل","Load All History")}
              </button>
            `}
            ${t||C("view_audit_logs")&&C("export_reports")?`
              <button class="btn btn-soft btn-sm" data-action="export-audit-xls" title="${e("تصدير السجل كملف Excel منسق","Export as styled Excel file")}">
                ${r("download",13)} ${e("تصدير Excel","Export Excel")}
              </button>
              <button class="btn btn-primary btn-sm" data-action="print-audit-pdf" title="${e("معاينة وطباعة تقرير رسمي وحفظه كـ PDF","Print or save executive PDF report")}">
                ${r("printer",13)} ${e("طباعة تقرير PDF","Print / PDF")}
              </button>
            `:""}
          </div>
        </div>

        <div class="view-toolbar audit-toolbar" style="gap:10px;margin-bottom:16px;">
          <div class="search-box audit-search-box">
            ${r("search",14)}
            <input type="search" placeholder="${e("بحث فوري بالمنفذ، العملية، أو التفاصيل...","Search by actor, action, details...")}" value="${s(o.auditSearchQuery||"")}" data-action="search-audit-input" />
          </div>
          <div class="audit-toolbar-filters">
            <select class="filter-select select-compact" data-action="filter-audit-action">
              ${_.map(([d,f])=>`<option value="${d}" ${h===d?"selected":""}>${f}</option>`).join("")}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-entity">
              ${i.map(([d,f])=>`<option value="${d}" ${D===d?"selected":""}>${f}</option>`).join("")}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-user">
              <option value="all">${e("كافة المستخدمين","All Users")}</option>
              ${(o.data?.users||[]).map(d=>`<option value="${d.id}" ${T===d.id?"selected":""}>${s(e(d.name,d.nameEn||d.name))}</option>`).join("")}
            </select>
            ${M?`
              <button class="btn btn-ghost btn-sm audit-clear-btn" data-action="reset-audit-filters" title="${e("إعادة تعيين الفلاتر","Reset filters")}">
                ${e("إلغاء التصفية","Clear")}
              </button>
            `:""}
          </div>
        </div>

        ${$.length?`
          <div class="table-wrap" style="border:1px solid var(--line);border-radius:12px;overflow-x:auto;background:var(--surface);">
            <table class="data-table" style="width:100%;border-collapse:collapse;font-size:12px;min-width:650px;">
              <thead>
                <tr style="background:var(--surface-soft);border-bottom:1px solid var(--line);color:var(--ink-soft);font-size:11px;font-weight:700;text-align:inherit;">
                  <th style="padding:12px 14px;">${e("المستخدم / المنفذ","User / Actor")}</th>
                  <th style="padding:12px 14px;">${e("نوع النشاط والعملية","Action & Target")}</th>
                  <th style="padding:12px 14px;">${e("التفاصيل والتغيير","Details / Context")}</th>
                  <th style="padding:12px 14px;text-align:${o.lang==="ar"?"left":"right"};">${e("التاريخ والوقت الدقيق","Exact Date & Time")}</th>
                </tr>
              </thead>
              <tbody>
                ${$.map(d=>{const f=d.user||(d.userId?(o.data?.users||[]).find(X=>X.id===d.userId):null),v=f?e(f.name,f.nameEn||f.name):e("النظام","System"),I=f?oe(f):e("تلقائي","Automated"),L=Ke(d.createdAt),{badgeClass:K,actionLabel:V,entityLabel:Q,detailHtml:B}=De(d);return`
                    <tr style="border-bottom:1px solid var(--line);transition:background 0.15s ease;">
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          ${ze(f)}
                          <div>
                            <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${s(v)}</div>
                            <div style="font-size:10.5px;color:var(--muted);">${s(I)}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span class="badge ${K}" style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">
                            ${s(V)}
                          </span>
                          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">${s(Q)}</span>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;color:var(--ink);font-size:12px;">
                        ${B}
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;text-align:${o.lang==="ar"?"left":"right"};white-space:nowrap;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${s(L.date)}</div>
                        <div style="font-size:11px;color:var(--muted);font-family:monospace;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${r("clock",11)}
                          <span>${s(L.time)}</span>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `:`
          <div class="empty">
            ${r(M?"search":"checklist",24)}
            <span>${M?e("لا توجد عمليات تطابق معايير التصفية المحددة.","No audit logs match the selected filter criteria."):e("لا توجد عمليات مسجلة حتى الآن.","No audit logs recorded yet.")}</span>
            ${M?`
              <button class="btn btn-soft btn-sm" data-action="reset-audit-filters" style="margin-top:10px;">
                ${e("إعادة تعيين الفلاتر","Reset filters")}
              </button>
            `:""}
          </div>
        `}
      </section>
    `}if(o.settingsSection==="analytics"&&g&&(E=pt()),o.settingsSection==="diagnostics"&&A&&(E=yt()),o.settingsSection==="vault"&&k&&(E=ht(),requestAnimationFrame(()=>{pe()})),o.settingsSection==="whatsapp"&&l){const u=F(),h=o.data?.company?.customFields?.whatsapp||o.data?.company?.custom_fields?.whatsapp||{};E=`
      <section class="setting-section">
        ${u?`
          <div class="demo-whatsapp-banner" style="background:rgba(13,98,105,0.08);border:1px solid rgba(13,98,105,0.25);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
            <span style="color:var(--teal);display:flex;align-items:center;">${r("shield",22)}</span>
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
              <input type="text" name="instanceName" value="${s(h.instanceName||"darc-workspace")}" placeholder="darc-workspace" required />
            </div>
          </div>

          <div class="field">
            <label>${e("رابط خادم البوابة (Server Gateway URL) *","Server Gateway URL *")}</label>
            <input type="url" name="serverUrl" value="${s(h.serverUrl||"")}" placeholder="https://evolution-api.example.com" />
            <small style="font-size:11px;color:var(--muted);margin-top:4px;display:block;">${e("رابط خادم Evolution API الخاص بمكتبكم (أو رابط الـ Webhook المستلم).","Your office Evolution API instance URL or receiving Webhook.")}</small>
          </div>

          <div class="field">
            <label>${e("مفتاح الأمان (API Key / Token)","API Key / Token")}</label>
            <input type="password" name="apiKey" value="${s(h.apiKey||"")}" placeholder="••••••••••••••••" />
          </div>

          <div class="field">
            <label>${e("المستلم الافتراضي / قروب الواتساب (اختياري)","Default Recipient / WhatsApp Group (Optional)")}</label>
            <input type="text" name="recipient" value="${s(h.recipient||"")}" placeholder="${e("كود قروب واتساب المهندسين (1203630...@g.us) أو رقم جوال الإدارة","WhatsApp Group JID (1203630...@g.us) or Management Phone")}" />
            <small style="font-size:11px;color:var(--teal);margin-top:4px;display:block;">${e("ملاحظة: هذا الحقل اختياري. في حال عدم وجود قروب حالياً، يمكنك تركه فارغاً وسيتكفل النظام بإرسال كافة التنبيهات والمنشن كرسائل فردية مباشرة إلى هواتف المهندسين والمدير المسجلة في حساباتهم.","Note: This field is optional. If you do not have a group yet, leave it blank and the system will automatically send alerts & mentions directly to engineers & manager personal phones.")}</small>
          </div>

          <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:12px;padding:16px;">
            <strong style="display:block;font-size:13px;color:var(--ink);margin-bottom:10px;">${e("أحداث التنبيه الفوري التلقائية:","Automated Trigger Events:")}</strong>
            <div style="display:grid;gap:8px;">
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnCollectiveMention" ${h.notifyOnCollectiveMention!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${r("megaphone",13)} ${e("عند المنشن الجماعي (@all / @الكل): إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة حتى المدير","When collective mention (@all / @everyone): send direct alert to all project members and managers")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="sendGroupBroadcast" ${h.sendGroupBroadcast?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${r("users",13)} ${e("إرسال نسخة لقروب الواتساب العام (في حال إدخال كود القروب في الحقل أعلاه)","Send a copy to the WhatsApp Group (if Group JID is set above)")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnBlocked" ${h.notifyOnBlocked!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${r("warning",13)} ${e("عند تعليق مهمة هندسية (Task Blocked) لتنبيه الموقع فوراً","When a task is blocked to alert field engineers instantly")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnApproval" ${h.notifyOnApproval!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${r("search",13)} ${e("عند إحالة مهمة للمراجعة والاعتماد (Review / Approval)","When a deliverable is submitted for review & approval")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnDrawing" ${h.notifyOnDrawing!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${r("compass",13)} ${e("عند اعتماد أو رفع مخطط معماري أو إنشائي جديد (New Drawing)","When an architectural or structural drawing is approved/uploaded")}</span>
              </label>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:10px;">
            <button type="submit" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:7px;">
              ${r("check",14)} <span>${e("حفظ إعدادات واتساب","Save WhatsApp Settings")}</span>
            </button>
            <button type="button" class="btn btn-soft" data-action="test-whatsapp" style="display:inline-flex;align-items:center;gap:7px;">
              <span>${r("phone",13)}</span> <span>${e("إرسال تنبيه تجريبي للواتساب","Send Test WhatsApp Alert")}</span>
            </button>
          </div>
        </form>
      </section>
    `}const N=t||C("manage_settings")||C("manage_roles")||C("manage_users")||C("manage_trash")||C("view_audit_logs");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${N?e("تحكم مركزي","CENTRAL CONTROL"):e("الملف الشخصي","USER PROFILE")}</p>
        <h1>${N?b("settings"):e("الملف الشخصي والأمان","Profile & Security")}</h1>
        <p>${N?e("إدارة إعدادات الشركة والحسابات والأدوار والنظام.","Manage workspace, accounts, roles, and settings."):e("إدارة معلومات حسابك وكلمة المرور وصورتك الشخصية.","Manage your account info, password, and personal avatar.")}</p>
      </div>
      <div class="page-actions">
        <span class="status-badge done">${r(t?"shield":"user",13)} ${s(oe(x))}</span>
      </div>
    </div>
    <div class="settings-layout">
      <aside class="settings-nav">
        ${S.map(([u,h])=>`<button class="${o.settingsSection===u?"active":""}" data-action="settings-section" data-section="${u}">${h}</button>`).join("")}
      </aside>
      <div class="settings-content">${E}</div>
    </div>
  `}var Dt=[{id:"view_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض المشاريع",nameEn:"View Projects"},{id:"view_all_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض كافة مشاريع المنظمة",nameEn:"View All Organization Projects"},{id:"manage_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة كافة مشاريع المنظمة",nameEn:"Manage All Organization Projects"},{id:"create_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إنشاء مشاريع جديدة",nameEn:"Create Projects"},{id:"edit_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"تعديل بيانات ومراحل المشاريع",nameEn:"Edit Projects"},{id:"delete_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"حذف المشاريع",nameEn:"Delete Projects"},{id:"manage_project_members",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة وتعيين أعضاء المشروع",nameEn:"Manage Project Members"},{id:"create_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إنشاء المهام والمخرجات",nameEn:"Create Tasks"},{id:"edit_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"تعديل تفاصيل وحالة المهام",nameEn:"Edit Tasks"},{id:"delete_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"حذف المهام",nameEn:"Delete Tasks"},{id:"assign_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إسناد وتوزيع المهام للمنفذين",nameEn:"Assign Tasks"},{id:"review_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"مراجعة المخرجات الهندسية",nameEn:"Review Deliverables"},{id:"approve_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"اعتماد وتوقيع المخرجات الهندسية",nameEn:"Approve Deliverables"},{id:"manage_reminders",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إدارة التذكيرات والمتابعات",nameEn:"Manage Reminders"},{id:"upload_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"رفع وإدارة المخططات والمستندات",nameEn:"Upload Documents"},{id:"delete_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"حذف المخططات والمستندات",nameEn:"Delete Documents"},{id:"manage_templates",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"إدارة مكتبة القوالب والمخرجات القياسية",nameEn:"Manage Templates Library"},{id:"view_dashboard",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض لوحة التحكم والمؤشرات",nameEn:"View Dashboard"},{id:"view_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض صفحة التقارير والمؤشرات",nameEn:"View Reports"},{id:"export_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"تصدير التقارير (Excel)",nameEn:"Export Reports (Excel)"},{id:"view_suppliers",category:"suppliers",categoryAr:"الموردون والمشتريات",categoryEn:"Suppliers & Procurement",nameAr:"عرض دليل الموردين وكتالوج الأسعار",nameEn:"View Suppliers Directory & Catalog"},{id:"send_rfq",category:"suppliers",categoryAr:"الموردون والمشتريات",categoryEn:"Suppliers & Procurement",nameAr:"إنشاء وإرسال طلبات التسعير وربط المهام",nameEn:"Create & Send RFQs & Link Task Suppliers"},{id:"manage_suppliers",category:"suppliers",categoryAr:"الموردون والمشتريات",categoryEn:"Suppliers & Procurement",nameAr:"إدارة الموردين والكتالوج والترسية",nameEn:"Manage Suppliers, Catalog & Awards"},{id:"manage_users",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة ودعوة وتفعيل حسابات المستخدمين",nameEn:"Manage Users"},{id:"manage_existing_account_permissions",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"تعديل أدوار وصلاحيات الحسابات الموجودة",nameEn:"Manage Existing Account Permissions"},{id:"view_user_activity",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"متابعة أوقات دخول ونشاط المستخدمين",nameEn:"View User Logins & Activity Timestamps"},{id:"manage_roles",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إنشاء وتعديل الأدوار والصلاحيات",nameEn:"Manage Roles & Permissions"},{id:"manage_settings",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة إعدادات النظام والشركة ومساحة العمل",nameEn:"Manage Company & Settings"},{id:"manage_trash",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة واستعادة سلة المهملات",nameEn:"Manage Trash"},{id:"view_audit_logs",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"استعراض سجل الرقابة والعمليات الأمنية",nameEn:"View Audit Logs"}];function pa(a=null){const t=o.data?.permissionsCatalog&&o.data.permissionsCatalog.length>=10?o.data.permissionsCatalog:Dt,n=new Map;t.forEach(A=>{const k=A.category||"general",S=e(A.categoryAr||k,A.categoryEn||k);n.has(k)||n.set(k,{name:S,items:[]}),n.get(k).items.push(A)});const l=a?.id==="admin"||a?.permissions&&a.permissions.includes("*"),c=j(),p=Array.from(n.entries()).map(([A,k])=>{const S=k.items.map(x=>{const E=x.id||x.key,N=e(x.nameAr||x.ar,x.nameEn||x.en||E),u=Pt[E],h=Array.isArray(u)?u.some($=>a?.permissions?.includes($)):!!(u&&a?.permissions?.includes(u)),D=l||!!(a?.permissions&&(a.permissions.includes(E)||h)),T=c||C(E),m=l||!T?"disabled":"";return`
        <label class="permission-option" style="cursor:${m?"default":"pointer"};${!T&&!l?"opacity:0.55;":""}">
          <input type="checkbox" name="permissions" value="${s(E)}" ${D?"checked":""} ${m} />
          <span style="font-weight:500;">${s(N)}</span>
        </label>
      `}).join("");return`
      <div class="permission-category-group" style="margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:700;color:var(--teal);margin-bottom:6px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding-bottom:3px;">
          <span>${s(k.name)}</span>
          <span style="font-size:10px;font-weight:normal;color:var(--muted);">(${k.items.length})</span>
        </div>
        <div class="permission-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:6px;max-height:none;">
          ${S}
        </div>
      </div>
    `}).join(""),y=l?"":`
    <div style="display:flex;justify-content:space-between;align-items:center;margin:15px 0 8px;">
      <p class="field-hint" style="margin:0;font-weight:600;color:var(--ink);">${b("permissions")} <span style="font-weight:normal;color:var(--muted);font-size:11px;">(${t.length} ${e("صلاحية متاحة","available permissions")})</span></p>
      <div style="display:inline-flex;gap:6px;">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-select-all" style="font-size:11px;padding:2px 8px;">${e("تحديد الكل","Select All")}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="btn-perm-deselect-all" style="font-size:11px;padding:2px 8px;">${e("إلغاء التحديد","Deselect All")}</button>
      </div>
    </div>
  `,w=`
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
      ${l?`
        <div class="role-modal-note" style="margin-top:15px;">
          ${e("مدير النظام يملك صلاحيات الإدارة الشاملة [*] الكاملة على كافة جوانب النظام والشركة ولا يمكن تقليصها.","The system administrator always keeps full root privileges [*] across all aspects of the system.")}
        </div>
      `:`
        ${y}
        <div style="max-height:360px;overflow-y:auto;padding-inline-end:4px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--surface-soft);">
          ${p}
        </div>
      `}
      <div class="modal-actions" style="margin-top:18px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${b("cancel")}</button>
        <button type="submit" class="btn btn-primary">${r("check",14)} ${a?b("save"):b("create")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=Ge(a?e("تعديل الدور والصلاحيات","Edit role & permissions"):b("addRole"),e("تحديد الصلاحيات الدقيقة لهذا الدور ومجالات الوصول في النظام.","Define granular permissions and workspace access levels for this role."),w,"role","modal-lg");const g=document.getElementById("modal-root");if(g){const A=g.querySelector("#btn-perm-select-all"),k=g.querySelector("#btn-perm-deselect-all");A&&A.addEventListener("click",()=>{g.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(S=>S.checked=!0)}),k&&k.addEventListener("click",()=>{g.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(S=>S.checked=!1)})}}function ua(a=null){if(a?.id==="usr_ahmad"&&o.data?.user?.id!=="usr_ahmad")return R(e("لا يمكن تعديل حساب مدير ومطور النظام.","System Developer account is protected."),!0);if(!a&&!j()&&!C("manage_users"))return R(b("adminOnly"),!0);const t=!j()&&!C("manage_users"),n=t?"disabled":"",l=t||a&&!j()?"disabled":"",c=new Set(o.data?.role?.permissions||[]),p=j()||c.has("*"),y=(o.data?.roles||[]).filter(g=>{if(p||a&&g.id===a.roleId)return!0;if(["admin","owner","superadmin"].includes(g.id))return!1;const A=Array.isArray(g.permissions)?g.permissions:[];return A.includes("*")?!1:A.every(k=>C(k))}),w=`<form id="user-form" data-user-id="${s(a?.id||"")}" data-permission-only="${t}"><div class="form-grid"><div class="field full"><label>${b("nameAr")}</label><input name="name" value="${s(a?.name||"")}" ${n} required /></div><div class="field"><label>${b("jobTitle")}</label><input name="jobTitleAr" value="${s(a?.jobTitleAr||"")}" ${n} /></div><div class="field"><label>${b("email")}</label><input name="email" type="email" value="${s(a?.email||"")}" placeholder="name@darc.com" ${l} /></div><div class="field"><label>${e("رقم الواتساب للتنبيهات","WhatsApp Phone")}</label><input name="phone" type="tel" dir="ltr" value="${s(a?.phone||a?.customFields?.phone||"")}" placeholder="${e("مثال: +966501234567","e.g. +966501234567")}" pattern="^\\+?[0-9]{7,16}$" ${n} /></div><div class="field"><label>${b("role")}</label><select name="roleId">${y.map(g=>`<option value="${s(g.id)}" ${a?.roleId===g.id?"selected":""}>${s(e(g.nameAr,g.nameEn))}</option>`).join("")}</select></div></div><div class="field-hint">${t?e("يمكنك هنا تغيير دور الحساب الموجود فقط. إدارة الاسم والبريد والحذف وإضافة الحسابات محصورة بأحمد مدير النظام.","Here you can change the role of an existing account only. Names, email, deletion, and account creation remain restricted to Ahmed, the system administrator."):e("إذا تركت البريد فارغًا يبقى الحساب مسجلًا داخل الفريق بانتظار دعوة. عند إضافة بريد يمكنك إرسال دعوة من قائمة الحسابات.","If email is left blank, the member remains in the team directory awaiting an invite. Add an email to send an invitation from Accounts.")}</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${b("cancel")}</button><button type="submit" class="btn btn-primary">${r("check",14)} ${a?t?e("حفظ الصلاحية","Save permission"):b("save"):b("create")}</button></div></form>`;document.getElementById("modal-root").innerHTML=Ge(a?t?e("تعديل صلاحية الحساب","Change account permission"):e("تعديل حساب العضو","Edit member account"):b("addMember"),e("الصلاحية تحدد ما يستطيع العضو رؤيته وتعديله داخل المشاريع.","The role defines what this member can see and change across projects."),w,"user")}export{fa as i,ba as n,ya as r,ha as t};
