import{t as De}from"./rolldown-runtime-BvFgDX7w.js";import{$ as st,A as ye,At as se,D as it,E as Ct,F as L,Ft as ce,I as J,It as b,J as s,Kt as r,Lt,M as Pt,Ot as re,P as Me,Pt as G,Q as nt,R as Rt,S as Xe,U as $e,V as e,Vt as Ve,Wt as M,Y as Mt,Z as We,bt as Ne,dt as o,et as Ze,ft as et,gt as F,k as Nt,p as O,pt as j,tt as zt}from"./core-boot-DetCH0Yi.js";import{a as tt,i as Bt,n as jt,r as Ut}from"./core-events-DIzBjIps.js";var fa=De({fetchAnalyticsData:()=>lt,getDemoAnalyticsFallback:()=>Ie,renderAnalyticsSection:()=>ct}),ot="darc_analytics_cache_v2",Ft=3e4,z=null,le=0,ve=null,ke="";typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{z=null,le=0,ve=null,ke=""});try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(ot);if(a){const t=JSON.parse(a);t&&t.data&&typeof t.data=="object"&&(z=t.data,le=Number(t.ts)||0)}}}catch{}function Ie(){const a={today:{visits:42,uniqueVisitors:18,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:186,uniqueVisitors:74,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:384,uniqueVisitors:162,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:1482,uniqueVisitors:628,labelAr:"هذا العام",labelEn:"This Year"}};return{isDemo:!0,timeframes:a,stats:{totalVisits:1482,uniqueVisitors:628,activeSessions:14,timeframes:a,avgTimeSpentFormattedAr:"9 دقائق و 15 ثانية",avgTimeSpentFormattedEn:"9m 15s",healthScore:"100%",crashFreeRate:"99.9%",bounceRate:"11.8%",returnRate:"72.4%",edgeLatency:"24ms",avgEdgeLatencyMs:24,activeAnomaliesCount:0,totalAnomaliesLogged:1},countries:[{code:"AE",nameAr:"الإمارات العربية المتحدة",nameEn:"United Arab Emirates",visits:652,percent:44},{code:"SA",nameAr:"المملكة العربية السعودية",nameEn:"Saudi Arabia",visits:485,percent:32.7},{code:"QA",nameAr:"دولة قطر",nameEn:"Qatar",visits:148,percent:10},{code:"KW",nameAr:"دولة الكويت",nameEn:"Kuwait",visits:95,percent:6.4},{code:"BH",nameAr:"مملكة البحرين",nameEn:"Bahrain",visits:58,percent:3.9},{code:"OM",nameAr:"سلطنة عمان",nameEn:"Oman",visits:44,percent:3}],cities:[{name:"Dubai",visits:420},{name:"Riyadh",visits:310},{name:"Abu Dhabi",visits:232},{name:"Doha",visits:148},{name:"Jeddah",visits:125},{name:"Kuwait City",visits:95}],devices:{desktop:934,mobile:474,tablet:74},os:{macOS:680,Windows:490,iOS:212,Android:100},durations:{under1m:110,from1to5m:340,from5to15m:680,over15m:352},recentAnomalies:[{id:"anom_demo_01",type:"HighMemorySpike",severity:"medium",status:"resolved",titleAr:"ارتفاع مؤقت في استهلاك الذاكرة (HighMemorySpike)",titleEn:"Transient Memory Spike (HighMemorySpike)",detailAr:"ارتفاع مؤقت في استهلاك الذاكرة (142MB) أثناء معالجة ملف DWG ثلاثي الأبعاد - تم تقطيع العناصر تلقائياً وتفريغ الذاكرة بنجاح.",detailEn:"Transient memory spike (142MB) during 3D DWG parsing - elements automatically LOD decimated and memory purged.",city:"Dubai",countryCode:"AE",deviceType:"Desktop",ip:"198.51.100.42",timestamp:new Date(Date.now()-72e5).toISOString()}]}}function rt(a){if(!a)return"null";try{return JSON.stringify({isDemo:!!a.isDemo,stats:a.stats,timeframes:a.timeframes,countries:a.countries,cities:a.cities,devices:a.devices,os:a.os,durations:a.durations,anomalies:(a.recentAnomalies||[]).map(t=>`${t.id}:${t.status}:${t.timestamp}`)})}catch{return String(Date.now())}}function at(){if(typeof document>"u"||r.view!=="settings"||r.settingsSection!=="analytics")return;const a=document.getElementById("analytics-dashboard-root");if(!a)return;const t=F(),n=t&&(!z||!z.isDemo)?Ie():z&&!!z.isDemo===t?z:null,l=rt(n);l===ke&&a.dataset.loaded==="true"||(a.innerHTML=dt(n,t,!1),a.dataset.loaded=n?"true":"false",ke=l)}async function lt(a=!1){const t=F(),n=Date.now(),l=z&&!!z.isDemo===t;return!a&&l&&n-le<Ft?z:(ve&&!a||(ve=O("/api/telemetry/analytics",{silent:!0}).then(d=>{if(d&&d.data){if(z=d.data,le=Date.now(),!t&&!d.data.isDemo)try{typeof sessionStorage<"u"&&sessionStorage.setItem(ot,JSON.stringify({ts:le,data:d.data}))}catch{}at()}return z}).catch(d=>(console.warn("[Analytics] Failed to fetch remote analytics:",d),t&&(z=Ie(),at()),z)).finally(()=>{ve=null})),ve)}function Ot(a){const t=Object.entries(a||{}).map(([l,d])=>[l,Number(d)||0]),n=t.reduce((l,[,d])=>l+d,0);return{total:n,items:t.map(([l,d])=>({key:l,count:d,percent:n>0?Math.round(d/n*100):0}))}}function dt(a,t,n){const l=Ct(),d=it(),c=a?.stats||{totalVisits:0,uniqueVisitors:0,activeSessions:0,avgTimeSpentFormattedAr:"0 ثانية",avgTimeSpentFormattedEn:"0s",healthScore:"100%",crashFreeRate:"100%",bounceRate:"0%",returnRate:"0%",edgeLatency:null,avgEdgeLatencyMs:0,activeAnomaliesCount:0,totalAnomaliesLogged:0},h=a?.timeframes||c?.timeframes||{today:{visits:0,uniqueVisitors:0,labelAr:"اليوم",labelEn:"Today"},thisWeek:{visits:0,uniqueVisitors:0,labelAr:"هذا الأسبوع",labelEn:"This Week"},thisMonth:{visits:0,uniqueVisitors:0,labelAr:"هذا الشهر",labelEn:"This Month"},thisYear:{visits:0,uniqueVisitors:0,labelAr:"هذا العام",labelEn:"This Year"}},w=Array.isArray(a?.countries)?a.countries:[],f=Array.isArray(a?.cities)?a.cities:[],A=Array.isArray(a?.recentAnomalies)?a.recentAnomalies:[],S=l.memoryMb||42.5,E=a?.devices||{desktop:0,mobile:0,tablet:0},$=(Number(E.desktop)||0)+(Number(E.mobile)||0)+(Number(E.tablet)||0),T=$>0?Math.round((Number(E.desktop)||0)/$*100):0,N=$>0?Math.round((Number(E.mobile)||0)/$*100):0,p=$>0?Math.max(0,100-T-N):0,x=Ot(a?.os||{}),I=[...x.items].sort((v,C)=>C.count-v.count),D=a?.durations||{under1m:0,from1to5m:0,from5to15m:0,over15m:0},m=(Number(D.under1m)||0)+(Number(D.from1to5m)||0)+(Number(D.from5to15m)||0)+(Number(D.over15m)||0),y=[{key:"under1m",labelAr:"أقل من دقيقة (زيارة سريعة)",labelEn:"Under 1 min",count:Number(D.under1m)||0},{key:"from1to5m",labelAr:"من 1 إلى 5 دقائق (مراجعة سريعة)",labelEn:"1 to 5 mins",count:Number(D.from1to5m)||0},{key:"from5to15m",labelAr:"من 5 إلى 15 دقيقة (عمل هندسي مركز)",labelEn:"5 to 15 mins",count:Number(D.from5to15m)||0},{key:"over15m",labelAr:"أكثر من 15 دقيقة (جلسات مطولة)",labelEn:"Over 15 mins",count:Number(D.over15m)||0}].map(v=>({...v,percent:m>0?Math.round(v.count/m*100):0})),_=Math.max(0,...y.map(v=>v.percent)),i=Number(c.avgEdgeLatencyMs)>0&&Number(c.avgEdgeLatencyMs)<1e4?Math.round(Number(c.avgEdgeLatencyMs)):d.rttMs&&d.rttMs<1e4?d.rttMs:null,u=i?`${i}ms`:t?c.edgeLatency||"24ms":e("قيد القياس","Measuring"),g=le?new Date(le).toLocaleTimeString(r.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",second:"2-digit"}):"",k=[{key:"today",badge:"24h",tone:"mint",data:h.today,fallbackAr:"اليوم",fallbackEn:"Today"},{key:"thisWeek",badge:"7d",tone:"blue",data:h.thisWeek,fallbackAr:"هذا الأسبوع",fallbackEn:"This Week"},{key:"thisMonth",badge:"30d",tone:"amber",data:h.thisMonth,fallbackAr:"هذا الشهر",fallbackEn:"This Month"},{key:"thisYear",badge:"365d",tone:"purple",data:h.thisYear,fallbackAr:"هذا العام",fallbackEn:"This Year"}];return`
      ${t?`
        <div class="analytics-banner obs-demo-banner">
          <span class="obs-banner-icon">${o("chart",20)}</span>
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
              ${G("active")} ${e("فلترة تكرار IP نشطة","IP Deduplication Active")}
            </span>
            ${g?`<span class="obs-sync-ts">${o("clock",11)} ${s(g)}</span>`:""}
          </div>
          <p>${e("لوحة مراقبة مؤسسية تقيس حركة الزوار الفريدين، مدة الجلسات الصافية، سرعة الاستجابة الحقيقية، واستقرار الأجهزة.","Enterprise telemetry measuring unique visitors, active dwell time, real edge RTT, and device resource stability.")}</p>
        </div>
        <div class="obs-hero-actions">
          <button type="button" class="btn btn-sm btn-soft obs-action-warn" data-action="test-anomaly-alert" title="${e("محاكاة رصد استهلاك زائد للموارد وإرسال إشعار فوري للتأكد من نظام الإنذار","Simulate resource anomaly and trigger instant alert notification")}">
            ${o("alert",13)} ${e("فحص إنذار الموارد","Test Anomaly")}
          </button>
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-analytics">
            ${o("refresh",13)} ${e("تحديث المؤشرات","Refresh Live")}
          </button>
        </div>
      </div>

      <!-- 0. Time-Sliced Visitor Analytics -->
      <div class="obs-panel">
        <div class="obs-panel-head">
          <div>
            <h3 class="obs-panel-title">
              <span class="obs-panel-icon">${o("clock",16)}</span>
              ${e("إحصائيات الدخول والزيارات حسب الفترات الزمنية","Time-Sliced Visitor Analytics")}
            </h3>
            <p class="obs-panel-sub">
              ${e("يتم احتساب عناوين IP الفريدة مرة واحدة فقط لكل فترة زمنية بدون تضخيم.","Unique visitor IPs are deduplicated strictly once per calendar window.")}
            </p>
          </div>
          <span class="obs-pill-subtle">
            ${o("check",12)} ${e("بيانات فعلية بدون تكرار","Strict Deduplication")}
          </span>
        </div>

        <div class="obs-timeframe-grid ${n?"is-loading":""}">
          ${k.map(v=>{const C=Number(v.data?.visits)||0,R=Number(v.data?.uniqueVisitors)||0,Y=C>0?Math.min(100,Math.round(R/C*100)):0;return`
              <div class="obs-tf-card tone-${v.tone}">
                <div class="obs-tf-head">
                  <span class="obs-tf-label">${e(v.data?.labelAr||v.fallbackAr,v.data?.labelEn||v.fallbackEn)}</span>
                  <span class="obs-tf-badge tone-${v.tone}">${v.badge}</span>
                </div>
                <div class="obs-tf-metric-row">
                  <div class="obs-tf-value">${n?"—":C.toLocaleString()}</div>
                  <span class="obs-tf-unit">${e("زيارة","visits")}</span>
                </div>
                <div class="obs-tf-bar-track">
                  <div class="obs-tf-bar-fill tone-${v.tone}" style="width:${n?0:Y}%;"></div>
                </div>
                <div class="obs-tf-sub">
                  <span>${o("user",12)}</span>
                  <span>${n?"—":R.toLocaleString()} ${e("IP فريد","Unique IPs")}</span>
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
            <span class="analytics-kpi-icon teal">${o("user",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value">${n?"—":Math.max(Number(c.totalVisits)||0,Number(c.uniqueVisitors)||0,Number(h.today?.visits)||0).toLocaleString()}</div>
            <span class="obs-kpi-delta teal">${n?"":`${(Number(c.uniqueVisitors)||0).toLocaleString()} ${e("زائر فريد","uniques")}`}</span>
          </div>
          <div class="obs-kpi-foot live">
            ${G("active")} ${n?"—":Number(c.activeSessions)||0} ${e("جلسة نشطة الآن","live sessions right now")}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("متوسط مدة الزيارة الصافية","Avg Active Dwell Time")}</span>
            <span class="analytics-kpi-icon blue">${o("clock",14)}</span>
          </div>
          <div class="obs-kpi-value obs-kpi-value-sm">${n?"—":s(e(c.avgTimeSpentFormattedAr||"0 ثانية",c.avgTimeSpentFormattedEn||"0s"))}</div>
          <div class="obs-kpi-foot">
            ${e(`معدل الارتداد: ${c.bounceRate||"0%"}`,`Bounce Rate: ${c.bounceRate||"0%"}`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("مؤشر استقرار الأجهزة","Device Stability Score")}</span>
            <span class="analytics-kpi-icon green">${o("shield",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value green">${n?"—":s(c.healthScore||"100%")}</div>
            <span class="obs-kpi-delta green">${G("healthy")} ${s(c.crashFreeRate||"100%")} ${e("بدون أعطال","Crash-Free")}</span>
          </div>
          <div class="obs-kpi-foot">
            ${e(`ذاكرة جهازك: ${S} MB`,`This Device Heap: ${S} MB`)}
          </div>
        </div>

        <div class="obs-kpi-card">
          <div class="obs-kpi-head">
            <span class="obs-kpi-label">${e("زمن استجابة السحابة والعودة","Cloud RTT & Retention")}</span>
            <span class="analytics-kpi-icon amber">${o("trendingUp",14)}</span>
          </div>
          <div class="obs-kpi-value-row">
            <div class="obs-kpi-value" dir="ltr">${s(u)}</div>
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
              <span class="obs-panel-icon">${o("globe",16)}</span>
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
                ${w.map(v=>{const C=Math.min(100,Math.max(0,Number(v.percent)||0));return`
                    <div class="obs-country-row">
                      <div class="obs-country-top">
                        <span class="obs-country-name">
                          <span class="obs-country-code">${s(v.code||"GL")}</span>
                          <span>${s(e(v.nameAr||v.nameEn||"",v.nameEn||v.nameAr||""))}</span>
                        </span>
                        <span class="obs-country-val">${Number(v.visits||0).toLocaleString()} <small>(${C}%)</small></span>
                      </div>
                      <div class="obs-bar-track">
                        <div class="obs-bar-fill" style="width:${C}%;"></div>
                      </div>
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="obs-empty-inline">
                ${o("globe",18)}
                <span>${n?e("جاري تحميل بيانات الدول...","Loading geographic traffic..."):e("لا توجد زيارات جغرافية مسجلة في هذه الفترة بعد.","No geographic visits recorded in this window yet.")}</span>
              </div>
            `}
          </div>

          <!-- Cities, Devices, OS & Dwell Column -->
          <div class="obs-meta-box">
            <div class="obs-meta-block">
              <div class="obs-subhead">${e("أبرز المدن زيارة","Top Visiting Cities")}</div>
              ${f.length?`
                <div class="obs-city-chips">
                  ${f.map(v=>`
                    <span class="obs-city-chip">
                      ${o("pin",11)}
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
                  <div class="obs-device-icon">${o("grid",16)}</div>
                  <div class="obs-device-pct">${T}%</div>
                  <div class="obs-device-label">${e("سطح المكتب","Desktop")}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${o("phone",16)}</div>
                  <div class="obs-device-pct">${N}%</div>
                  <div class="obs-device-label">${e("الهواتف","Mobile")}</div>
                </div>
                <div class="obs-device-card">
                  <div class="obs-device-icon">${o("layers",16)}</div>
                  <div class="obs-device-pct">${p}%</div>
                  <div class="obs-device-label">${e("الأجهزة اللوحية","Tablet")}</div>
                </div>
              </div>
            </div>

            <div class="obs-meta-block">
              <div class="obs-subhead">${e("أنظمة التشغيل","Operating Systems")}</div>
              ${I.length&&x.total>0?`
                <div class="obs-os-grid">
                  ${I.map(v=>`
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
                ${y.map(v=>`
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
              <span class="obs-panel-icon">${o("shield",16)}</span>
              ${e("سجل تحسس الأخطاء واستهلاك الموارد الزائد","Resource Anomaly & Stability Log")}
            </h3>
            <p class="obs-panel-sub">
              ${e("يراقب استهلاك ذاكرة الـ Heap وتكرار الأخطاء والضغط المفاجئ ويرسل تنبيهات فورية للإدارة.","Monitors heap memory spikes, error bursts, and CPU long tasks with automated alerting.")}
            </p>
          </div>
          <div class="obs-panel-actions">
            <button type="button" class="btn btn-xs btn-primary" data-action="goto-diagnostics">
              ${o("bug",13)} <span>${e("مستكشف حوادث المستخدمين","User Incident Explorer")}</span> ${o(r.lang==="ar"?"arrowLeft":"arrow",12)}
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
                ${v.status==="active"?o("alert",18):o("success",18)}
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
                  ${v.city||v.countryCode?`<span style="display:inline-flex;align-items:center;gap:4px;">${o("pin",11)} ${s([v.city,v.countryCode].filter(Boolean).join(", "))}</span>`:""}
                  ${v.deviceType?`<span style="display:inline-flex;align-items:center;gap:4px;">${o("grid",11)} ${s(v.deviceType)}</span>`:""}
                  <span style="font-weight:600;color:${v.status==="active"?"var(--red)":"var(--mint-strong)"};">${v.status==="active"?e("قيد التدخل الوقائي","Mitigating"):e("تمت المعالجة","Resolved")}</span>
                </div>
              </div>
            </div>
          `).join(""):`
            <div class="obs-empty-inline">
              ${o("success",18)}
              <span>${e("لا توجد أي أخطاء أو استهلاك موارد زائد مسجل حالياً. النظام يعمل بأقصى كفاءة.","No abnormal resource consumption recorded. System operating at peak efficiency.")}</span>
            </div>
          `}
        </div>
      </div>
  `}function ct(){const a=F(),t=z&&!!z.isDemo===a,n=a?t?z:Ie():t?z:null;return lt(!1),ke=rt(n),`
    <section class="setting-section analytics-section obs-enterprise" id="analytics-dashboard-root" data-loaded="${n?"true":"false"}">
      ${dt(n,a,!n&&!a)}
    </section>
  `}var ba=De({fetchDiagnosticsData:()=>Ge,focusDiagnosticIncident:()=>mt,renderDiagnosticsSection:()=>ft,setDiagnosticsServiceFilter:()=>qt,setDiagnosticsSeverityFilter:()=>Wt,setDiagnosticsStatusFilter:()=>Gt,setDiagnosticsUserFilter:()=>Vt}),pt="darc_diagnostics_cache_v2",Ht=25e3,H=null,xe=0,ne=null,V="all",W="all",Z="all",te="all",q=null;typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{H=null,xe=0,ne=null,V="all",W="all",Z="all",te="all",q=null});try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(pt);if(a){const t=JSON.parse(a);t&&t.data&&typeof t.data=="object"&&(H=t.data,xe=Number(t.ts)||0)}}}catch{}function ut({notifyMissing:a=!1}={}){const t=q||r._targetDiagnosticIncidentId||null;if(typeof document>"u"||!t)return;const n=Array.from(document.querySelectorAll(".diag-incident-card[data-incident-id]")).find(l=>l.dataset.incidentId===t?!0:String(l.dataset.relatedIds||"").split(/\s+/).filter(Boolean).includes(t));n&&typeof n.scrollIntoView=="function"?(requestAnimationFrame(()=>{n.scrollIntoView({behavior:"smooth",block:"center"})}),r._targetDiagnosticIncidentId=null):a&&H&&(M(e(`البلاغ (${t}) لم يعد ضمن آخر 100 سجل — تم عرض أحدث السجلات المتاحة.`,`Incident (${t}) is no longer in the latest 100 logs — showing recent incidents.`),!1),q=null,r._targetDiagnosticIncidentId=null)}function vt({notifyMissing:a=!1}={}){if(typeof document>"u"||r.view!=="settings"||r.settingsSection!=="diagnostics")return;const t=document.getElementById("diagnostics-dashboard");t&&(t.innerHTML=gt(),ut({notifyMissing:a}))}function mt(a=null){q=a||null,r._targetDiagnosticIncidentId=a||null,V="all",W="all",Z="all",te="all",(ne||Ge(!0)).then(()=>{vt({notifyMissing:!0})})}async function Ge(a=!1){const t=F(),n=Date.now(),l=H&&!!H.isDemo===t;return Nt().then(d=>{if(d&&typeof document<"u"&&r.view==="settings"&&r.settingsSection==="diagnostics"){const c=document.getElementById("diag-rtt-badge");c&&(c.textContent=`(${d}ms RTT)`)}}).catch(()=>{}),!a&&l&&n-xe<Ht?H:(ne&&!a||(ne=O("/api/telemetry/incidents",{silent:!0}).then(d=>{if(d&&(Array.isArray(d.users)||Array.isArray(d.incidents))){if(H={...d,isDemo:!!(d.isDemo??t)},xe=Date.now(),!t&&!d.isDemo)try{typeof sessionStorage<"u"&&sessionStorage.setItem(pt,JSON.stringify({ts:xe,data:H}))}catch{}vt()}return H}).catch(d=>(console.warn("[Diagnostics] Failed to fetch incidents:",d),H)).finally(()=>{ne=null})),ne)}function Vt(a){q=null,r._targetDiagnosticIncidentId=null,V=a||"all"}function Wt(a){q=null,r._targetDiagnosticIncidentId=null,W=a||"all"}function Gt(a){q=null,r._targetDiagnosticIncidentId=null,Z=a||"all"}function qt(a){q=null,r._targetDiagnosticIncidentId=null,te=a||"all"}function Yt(a=""){const t=String(a).toLowerCase();return t.includes("http")||t.includes("api")?"cat-http":t.includes("nav")?"cat-nav":t.includes("ui")||t.includes("click")||t.includes("drop")?"cat-ui":t.includes("ws")||t.includes("socket")||t.includes("realtime")?"cat-ws":t.includes("err")?"cat-err":t.includes("warn")?"cat-warn":"cat-ui"}function Jt(a){const t=Number(a?.latencyMs);if(Number.isFinite(t)&&t>0&&t<3e3)return Math.round(t);const n=it();return n?.rttMs&&n.rttMs>0&&n.rttMs<1e4?Math.round(n.rttMs):null}function Kt(a){return a?!!(a.isDemo===!0||String(a.id||"").startsWith("inc_darc_")||String(a.userId||"").startsWith("usr_demo")||String(a.userEmail||"").endsWith("@darc.demo")):!1}function Pe(a,t){const n=Math.max(0,Number(a)||0);return r.lang==="en"?`${n} ${n===1?t.enOne:t.enMany}`:n===0?`0 ${t.arPlural}`:n===1?t.arOne:n===2?t.arTwo:n<=10?`${n} ${t.arPlural}`:`${n} ${t.arAccusative}`}function Qt(a){const t=String(a||"high").toLowerCase();return t==="critical"?{cls:"sev-critical",label:e("حرجة","CRITICAL")}:t==="high"?{cls:"sev-high",label:e("مرتفعة","HIGH")}:t==="medium"?{cls:"sev-medium",label:e("متوسطة","MEDIUM")}:{cls:"sev-low",label:e("منخفضة","LOW")}}function Xt(a=""){const t=String(a||"").trim();if(!t)return"US";const n=t.split(/\s+/).filter(Boolean);return n.length>=2?(n[0][0]+n[1][0]).toUpperCase():t.slice(0,2).toUpperCase()}function Re(a,t,n,l,d,c){const h=!a||a==="anonymous"||a==="guest",w=!h&&Array.isArray(r.data?.users)?r.data.users.find(T=>T.id===a||l&&T.email&&T.email.toLowerCase()===String(l).toLowerCase()):null;let f;w?f=e(w.name||t||"",w.nameEn||n||w.name||t||""):h?f=e("زائر غير مسجل","Guest Visitor"):f=e(t||"",n||t||"");const A=/^#[0-9a-f]{3,8}$/i.test(d||w?.avatarColor||"")?d||w?.avatarColor:"#0d6269",S=c||w?.avatarUrl||"",E=S&&Ne(S)?S:"",$=Xt(f);return{displayName:f||e("النظام","System"),avatarColor:A,safeAvatarUrl:E,initials:$}}function gt(){const a=F(),t=H&&!!H.isDemo===a?H:null;let n=Array.isArray(t?.users)?[...t.users]:[];a?(n=n.filter(i=>i.userId&&String(i.userId).startsWith("usr_demo")),!n.length&&r.data?.users&&(n=r.data.users.filter(i=>i.id&&String(i.id).startsWith("usr_demo")).map(i=>({userId:i.id,name:i.name,nameEn:i.nameEn||i.name,email:i.email,role:i.jobTitleAr||(i.roleId==="admin"?"مدير النظام (عرض تجريبي)":i.roleId||"عضو فريق"),avatarColor:i.avatarColor||"#0d6269",avatarUrl:i.avatarUrl||"",isRealAccount:!1,status:i.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]})))):(n=n.filter(i=>!String(i.userId||"").startsWith("usr_demo")&&!String(i.email||"").endsWith("@darc.demo")),!n.length&&r.data?.users&&r.data.users.length&&(n=r.data.users.map(i=>({userId:i.id,name:i.name,nameEn:i.nameEn||i.name,email:i.email,role:i.jobTitleAr||(i.roleId==="admin"?"مدير النظام":i.roleId||"عضو فريق"),avatarColor:i.avatarColor||"#0d6269",avatarUrl:i.avatarUrl||"",isRealAccount:!0,status:i.status||"active",totalIncidents:0,activeIncidents:0,resolvedIncidents:0,incidents:[]}))));let l=Array.isArray(t?.incidents)?[...t.incidents]:[];a?l=l.filter(i=>i.userId&&String(i.userId).startsWith("usr_demo")):l=l.filter(i=>!Kt(i));const d=l.filter(i=>i.status!=="resolved").length,c=l.filter(i=>i.status==="resolved").length,h=l.length,w=typeof t?.stats?.realUsersMonitored=="number"?t.stats.realUsersMonitored:n.filter(i=>i.userId&&i.userId!=="anonymous"&&i.userId!=="system_backend"&&i.userId!=="guest").length,f=a?!0:!!t?.stats?.emailAlertsConfigured,A=!!t?.stats,S={totalIncidents:h,activeIncidents:d,resolvedIncidents:c,totalUsersMonitored:w,alertEmailRecipient:t?.stats?.alertEmailRecipient||(a?"demo-alerts@darc.demo":"admin@darc-design.bond")},E=Array.from(new Set(l.map(i=>String(i.service||(i.origin==="backend_worker"?"backend":"frontend")).toLowerCase()).filter(Boolean))).sort();let $=l;V!=="all"&&($=$.filter(i=>i.userId===V||i.affectedUsers?.includes(V))),W!=="all"&&($=$.filter(i=>String(i.severity||"high").toLowerCase()===W)),Z!=="all"&&($=$.filter(i=>i.status===Z)),te!=="all"&&($=$.filter(i=>String(i.service||(i.origin==="backend_worker"?"backend":"frontend")).toLowerCase()===te));const T=n.find(i=>i.userId===V),N=T?Re(T.userId,T.name,T.nameEn,T.email,T.avatarColor,T.avatarUrl).displayName:"",p=typeof tt=="function"?tt():{connected:!1},x=Jt(p),I=typeof Xe=="function"?Xe().length:0,D=typeof navigator<"u"?navigator.onLine:!0,m=D?p.connected?e("متصل","Connected"):p.hibernating?e("خامل","Hibernating"):e("متصل (HTTP)","API Ready"):e("أوفلاين","Offline"),y=D?p.connected?"var(--mint-strong)":"var(--teal)":"var(--amber)",_=r.lang==="en"?S.totalUsersMonitored===1?"User":"Users":S.totalUsersMonitored===1?"مستخدم":S.totalUsersMonitored===2?"مستخدمان":S.totalUsersMonitored<=10?"مستخدمين":"مستخدماً";return`
      ${a?`
        <div class="diag-banner">
          <span style="color:var(--teal);display:flex;align-items:center;">${o("settings",22)}</span>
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
              ${G("active")} ${e("تغطية شاملة لكافة الخدمات","Full-Site Capture Active")}
            </span>
          </div>
          <p style="margin:6px 0 0;font-size:13px;color:var(--muted);max-width:760px;line-height:1.5;">
            ${e("نظام مراقبة أداء وتتبع أخطاء متقدم يجمع بين تقارير تتبع الكود (Stack Traces)، بصمة الخطأ، خطوات المستخدم (5D Flight Recorder)، وحالة الشبكة الحقيقية.","Enterprise incident intelligence with normalized error fingerprinting, automated runbook diagnoses, 5D flight recorder breadcrumbs, and real-time RTT telemetry.")}
          </p>
        </div>

        <div class="diag-header-actions">
          <button type="button" class="btn btn-sm btn-soft" data-action="test-diagnostic-email" style="color:var(--teal);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("اختبار وصول رسائل التنبيه إلى بريد الإدارة","Send test alert email to admin recipient")}">
            ${o("mail",13)} ${e("اختبار بريد التنبيه","Test Email Alert")}
          </button>
          ${a?`
          <button type="button" class="btn btn-sm btn-soft" data-action="test-incident-simulate" style="color:var(--amber);display:flex;align-items:center;gap:6px;font-size:11px;font-weight:600;" title="${e("محاكاة رصد خطأ تشغيلي كامل مع خطوات المستخدم وإرسال إيميل تنبيه فوري","Simulate complete runtime error with breadcrumbs and trigger admin email alert")}">
            ${o("alert",13)} ${e("محاكاة حادث","Simulate Error")}
          </button>
          `:""}
          <button type="button" class="btn btn-sm btn-primary" data-action="refresh-diagnostics" style="display:flex;align-items:center;gap:6px;font-size:11px;">
            ${o("refresh",13)} ${e("تحديث السجل","Refresh")}
          </button>
        </div>
      </div>

      <!-- 2. Status & Metric Summary Badges -->
      <div class="diag-metrics-grid">
        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("إجمالي الحوادث المسجلة","Total Incidents")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--ink);margin:4px 0;font-variant-numeric:tabular-nums;">${S.totalIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("مجمّعة حسب بصمة الخطأ","Fingerprint grouped with stack traces")}</div>
        </div>

        <div class="diag-metric-card ${S.activeIncidents>0?"is-active-warning":""}">
          <div style="font-size:11px;color:${S.activeIncidents>0?"var(--red)":"var(--muted)"};font-weight:600;">${e("حوادث نشطة بحاجة لمتابعة","Active / Unresolved")}</div>
          <div style="font-size:22px;font-weight:800;color:${S.activeIncidents>0?"var(--red)":"var(--teal)"};margin:4px 0;font-variant-numeric:tabular-nums;">${S.activeIncidents}</div>
          <div style="font-size:11px;color:var(--ink-soft);">${S.activeIncidents>0?`${G("warning")} ${e("تستدعي تدخل هندسي","Requires engineering fix")}`:`${G("healthy")} ${e("لا توجد حوادث نشطة","Zero active incidents")}`}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("حسابات الفريق المراقبة","Monitored Users")}</div>
          <div style="font-size:22px;font-weight:800;color:var(--teal);margin:4px 0;font-variant-numeric:tabular-nums;">${S.totalUsersMonitored} <span style="font-size:13px;font-weight:600;">${_}</span></div>
          <div style="font-size:11px;color:var(--ink-soft);">${e("تغطية شاملة لكل جلسة ومصادقة","Continuous per-session telemetry")}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("نظام التنبيهات البريدية","Email Alert System")}</div>
          <div style="font-size:13px;font-weight:700;color:${!A&&!a?"var(--muted)":f?"var(--mint-strong)":"var(--red)"};margin:6px 0;display:flex;align-items:center;gap:6px;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;">${a?o("flask",14):A?f?o("check",14):o("close",14):o("clock",14)}</span>
            <span>${a?e("محاكاة الساندبوكس","Sandbox Simulation"):A?f?e("مفعّل وتلقائي","Active & Auto"):e("غير مهيّأ على الخادم","Not Configured"):e("جاري الفحص...","Checking...")}</span>
          </div>
          <div class="diag-metric-email" dir="ltr" title="${s(S.alertEmailRecipient)}">${s(S.alertEmailRecipient)}</div>
        </div>

        <div class="diag-metric-card">
          <div style="font-size:11px;color:var(--muted);font-weight:600;">${e("المزامنة الفورية وزمن الاستجابة","Live Sync & API RTT")}</div>
          <div class="diag-sync-row" style="color:${y};">
            <span class="column-dot ${D?"green":"amber"}" style="flex-shrink:0;"></span>
            <span>${m}</span>
            <span id="diag-rtt-badge" style="font-size:11px;color:var(--muted);font-weight:600;font-family:var(--font-mono);" dir="ltr">
              ${x?`(${x}ms RTT)`:""}
            </span>
          </div>
          <div style="font-size:11px;color:var(--ink-soft);">
            ${I>0?`<span style="color:var(--amber);font-weight:600;">${I} ${e("معلقة بالإرسال","outbox pending")}</span>`:`${G("healthy")} ${e("قائمة الإرسال خالية ومحدثة","Outbox empty & synced")}`}
          </div>
        </div>
      </div>

      <!-- 3. User Explorer Grid -->
      <div style="margin-bottom:24px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;font-size:14px;font-weight:700;display:flex;align-items:center;gap:6px;">
            <span style="display:inline-flex;align-items:center;">${o("users",14)}</span> ${e("حالة واستقرار حسابات المستخدمين (انقر للفلترة السريعة):","User Health & Incidents (Click to Filter):")}
          </h3>
          ${V!=="all"?`
            <button type="button" class="btn btn-xs btn-soft" data-action="clear-diagnostics-user-filter" style="font-size:11px;">
              ${e("إلغاء الفلترة وعرض الجميع","Clear Filter & Show All")}
            </button>
          `:""}
        </div>

        <div class="diag-users-grid">
          <div
            class="diag-user-card user-diag-card ${V==="all"?"is-active":""}"
            data-action="filter-diagnostics-user"
            data-user-id="all"
          >
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;color:var(--teal);">${o("globe",18)}</span>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);">${e("جميع المستخدمين","All Users")}</div>
                <div style="font-size:11px;color:var(--muted);">${Pe(l.length,{enOne:"record",enMany:"records",arOne:"سجل واحد",arTwo:"سجلان",arPlural:"سجلات",arAccusative:"سجلاً"})}</div>
              </div>
            </div>
          </div>

          ${n.map(i=>{const u=V===i.userId,g=(i.activeIncidents||0)>0,k=Re(i.userId,i.name,i.nameEn,i.email,i.avatarColor,i.avatarUrl);return`
              <div
                class="diag-user-card user-diag-card ${u?"is-active":""}"
                data-action="filter-diagnostics-user"
                data-user-id="${s(i.userId)}"
                title="${e("انقر لعرض الحوادث الخاصة بهذا المستخدم فقط","Click to view only incidents for this user")}"
              >
                <div style="display:flex;align-items:center;gap:10px;">
                  <div style="width:34px;height:34px;border-radius:50%;background:${k.safeAvatarUrl?"transparent":k.avatarColor};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;flex-shrink:0;overflow:hidden;border:1px solid rgba(13,98,105,0.18);">
                    ${k.safeAvatarUrl?`<img src="${s(k.safeAvatarUrl)}" alt="${s(k.displayName)}" loading="lazy" decoding="async" data-bg="${s(k.avatarColor)}" data-initials="${s(k.initials)}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`:s(k.initials)}
                  </div>
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;align-items:center;gap:6px;justify-content:space-between;">
                      <div style="font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                        ${s(k.displayName)}
                      </div>
                      ${i.isRealAccount?`
                        <span style="background:rgba(16,185,129,0.12);color:#059669;border:1px solid rgba(16,185,129,0.25);font-size:9px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;display:inline-flex;align-items:center;gap:3px;">
                          ${G("active")} ${e("مفعل","Active")}
                        </span>
                      `:""}
                    </div>
                    <div style="font-size:10px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s(i.email||"")}</div>
                    <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
                      <span class="status-badge ${g?"urgent":"done"}" style="font-size:9px;padding:1px 6px;">
                        ${g?Pe(i.activeIncidents,{enOne:"Active",enMany:"Active",arOne:"حادث نشط",arTwo:"حادثان نشطان",arPlural:"حوادث نشطة",arAccusative:"حادثاً نشطاً"}):e("مستقر (0 أعطال)","Healthy (0 errors)")}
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
            <option value="all" ${W==="all"?"selected":""}>${e("جميع مستويات الخطورة","All Severities")}</option>
            <option value="critical" ${W==="critical"?"selected":""}>${e("حرجة (Critical)","Critical")}</option>
            <option value="high" ${W==="high"?"selected":""}>${e("مرتفعة (High)","High")}</option>
            <option value="medium" ${W==="medium"?"selected":""}>${e("متوسطة (Medium)","Medium")}</option>
            <option value="low" ${W==="low"?"selected":""}>${e("منخفضة (Low)","Low")}</option>
          </select>

          <select id="diag-status-filter" data-action="filter-diagnostics-status" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${Z==="all"?"selected":""}>${e("جميع الحالات","All Statuses")}</option>
            <option value="active" ${Z==="active"?"selected":""}>${e("نشطة قيد المعالجة","Active")}</option>
            <option value="resolved" ${Z==="resolved"?"selected":""}>${e("تم حلها بنجاح","Resolved")}</option>
          </select>

          <select id="diag-service-filter" data-action="filter-diagnostics-service" class="filter-select select-compact select-sm diag-filter-select">
            <option value="all" ${te==="all"?"selected":""}>${e("جميع الخدمات","All Services")}</option>
            ${E.map(i=>`<option value="${s(i)}" ${te===i?"selected":""}>${s(i)}</option>`).join("")}
          </select>
        </div>

        <div style="font-size:12px;color:var(--muted);">
          ${e("عرض","Showing")} ${Pe($.length,{enOne:"incident",enMany:"incidents",arOne:"حادث واحد",arTwo:"حادثان",arPlural:"حوادث",arAccusative:"حادثاً"})}
          ${N?` (${e("للمستخدم:","for user:")} <strong>${s(N)}</strong>)`:""}
        </div>
      </div>

      <!-- 5. Detailed Incident Cards -->
      <div style="display:flex;flex-direction:column;gap:16px;">
        ${$.length?$.map(i=>{const u=String(i.severity||"high").toLowerCase(),g=u==="critical",k=i.status==="resolved",v=Qt(u),C=i.occurrences||1,R=i.affectedUsers&&i.affectedUsers.length||1,Y=i.origin==="backend_worker"?e("الخادم السحابي (Backend)","Backend Server"):e("واجهة العميل (Frontend)","Frontend Client"),K=i.service||(i.origin==="backend_worker"?"backend":"frontend"),Q=i.endpoint||(i.method&&i.route?`${i.method} ${i.route}`:i.route||""),B=Re(i.userId,i.userName,i.userNameEn,i.userEmail,i.avatarColor,i.avatarUrl),ee=e(i.errorMessage||"",i.errorMessageEn||i.errorMessage||""),Je=e(i.suggestedSolution||"تحقق من صحة الكود ومسارات المعالجة.",i.suggestedSolutionEn||i.suggestedSolution||"Review code handling and request payload."),Dt=i.stackTrace&&i.stackTrace!=="No stack trace provided."?i.stackTrace:e("لا يتوفر مسار تتبع (Stack Trace) لهذا الحادث.","No stack trace provided."),It=JSON.stringify({incidentId:i.id,fingerprint:i.fingerprint||null,service:K,origin:i.origin||"frontend_client",endpoint:Q||null,httpStatus:i.httpStatus||null,requestId:i.requestId||null,occurrences:C,affectedUsersCount:R,timestamp:i.timestamp,user:{id:i.userId,name:B.displayName,email:i.userEmail,role:i.userRole},client:{device:i.deviceType,browser:i.browser,os:i.os,resolution:i.screenResolution,viewport:i.viewport||null,memoryMb:i.memoryMb,ip:i.ip,location:`${i.city||""}, ${i.country||""}`},error:{type:i.errorType,message:ee,stack:i.stackTrace},breadcrumbs:i.breadcrumbs,suggestedFix:Je},null,2),Le=q||r._targetDiagnosticIncidentId||null,Ke=!!(Le&&(i.id===Le||Array.isArray(i.relatedIds)&&i.relatedIds.includes(Le))),_t=Array.isArray(i.relatedIds)&&i.relatedIds.length?i.relatedIds.map(ue=>s(ue)).join(" "):s(i.id||"");return`
            <article id="diag-inc-${s(i.id||"")}" data-incident-id="${s(i.id||"")}" data-related-ids="${_t}" class="diag-incident-card ${g?"is-critical":u==="high"?"is-warning":""}${Ke?" is-target-incident":""}"${Ke?' style="box-shadow:0 0 0 2px var(--teal, #0d6269);"':""}>
              <!-- Incident Head -->
              <div class="diag-incident-head">
                <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
                  <span style="line-height:1;margin-top:2px;display:flex;align-items:center;flex-shrink:0;color:${k?"#10b981":g?"#ef4444":"#f59e0b"};">${k?o("success",22):g?o("alert",22):o("warning",22)}</span>
                  <div style="min-width:0;flex:1;">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <h4 style="margin:0;font-size:15px;font-weight:700;color:${k?"var(--ink)":g?"var(--red)":"var(--amber-strong)"};">
                        ${s(e(i.titleAr||i.errorType||"",i.titleEn||i.errorType||""))}
                      </h4>
                      <span class="diag-sev-badge ${v.cls}">
                        ${s(v.label)}
                      </span>
                      <span class="diag-tag-service">${s(K)}</span>
                      <span class="diag-tag-origin">${s(Y)}</span>
                      ${i.httpStatus?`<span class="diag-tag-http">HTTP ${s(String(i.httpStatus))}</span>`:""}
                      <span class="diag-tag-id">${s(i.id||"")}</span>
                      ${C>1?`
                        <span class="badge" style="background:rgba(239,68,68,0.12);color:var(--red);border:1px solid rgba(239,68,68,0.25);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${o("alert",11)} ${e(`تكرر ${C} مرات`,`${C} occurrences`)}
                        </span>
                      `:""}
                      ${R>1?`
                        <span class="badge" style="background:rgba(124,58,237,0.1);color:#7c3aed;border:1px solid rgba(124,58,237,0.2);font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">
                          ${o("users",11)} ${e(`${R} مستخدمين`,`${R} users`)}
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
                        <span class="diag-meta-item">${o("pin",12)} <span>${s([i.city,i.country].filter(Boolean).join(", "))}${i.ip?` (${s(i.ip)})`:""}</span></span>
                      `:""}
                      <span class="diag-meta-item">${o("clock",12)} <span>${i.timestamp&&!isNaN(new Date(i.timestamp).getTime())?new Date(i.timestamp).toLocaleString(r.lang==="ar"?"ar-AE":"en-US"):"—"}</span></span>
                    </div>
                  </div>
                </div>

                <!-- Resolve & Actions -->
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  ${k?`
                    <span class="status-badge done" style="font-size:11px;display:inline-flex;align-items:center;gap:4px;">
                      ${o("check",12)} ${e("تمت المعالجة","Resolved")}
                    </span>
                  `:`
                    <button type="button" class="btn btn-sm btn-primary" data-action="resolve-diagnostic-incident" data-incident-id="${s(i.id)}" style="font-size:11px;display:flex;align-items:center;gap:5px;">
                      ${o("check",13)} ${e("تحديد كمعالج","Mark Resolved")}
                    </button>
                  `}
                  <button type="button" class="btn btn-sm btn-soft" data-action="copy-debug-bundle" data-bundle="${s(It)}" style="font-size:11px;display:flex;align-items:center;gap:5px;" title="${e("نسخ كامل التقرير الفني لحل المشكلة فوراً","Copy complete technical debug bundle to clipboard")}">
                    ${o("copy",13)} ${e("نسخ التقرير","Copy Debug")}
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
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${o("search",14)}</span> ${e("الخطأ وموقع الاستثناء البرمجي (Stack Trace):","Error Message & Call Stack:")}
                </div>
                <div class="diag-code-box">
                  <div dir="auto" style="color:#ef4444;font-weight:700;margin-bottom:8px;">${s(ee)}</div>
                  <pre class="diag-stack-pre" dir="ltr">${s(Dt)}</pre>
                </div>
              </div>

              <!-- User 5D Flight Recorder Timeline -->
              <div style="margin-bottom:14px;">
                <div style="font-size:12px;font-weight:700;color:var(--ink);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${o("footprint",14)}</span> ${e("تسلسل خطوات المستخدم قبل الخطأ (5D Flight Recorder):","Step-by-Step Flight Recorder Timeline:")}
                </div>
                <div class="diag-timeline">
                  ${(i.breadcrumbs||[]).length?i.breadcrumbs.map(ue=>{const Qe=Yt(ue.category);return`
                      <div class="diag-timeline-item ${Qe}">
                        <span class="diag-badge-category ${Qe}">[${s(ue.category||"action")}]</span>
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
                  <span style="display:inline-flex;align-items:center;color:var(--teal);">${o("bulb",14)}</span> ${e("التشخيص التلقائي والحل الهندسي المقترح (Runbook Engine):","Automated Diagnosis & Runbook Recommendation:")}
                </div>
                <div dir="auto" style="font-size:12px;color:var(--ink);line-height:1.6;">
                  ${s(Je)}
                </div>
              </div>

              <!-- Email Dispatch Status Receipt -->
              <div class="diag-footer-receipt">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span style="display:inline-flex;align-items:center;">${o("mail",13)}</span>
                  <span>${e("حالة بريد التنبيه للإدارة:","Admin Alert Email:")}</span>
                  ${a?`<strong style="color:var(--teal);">${e("محاكاة الساندبوكس","Simulated Sandbox")}</strong>`:i.emailAlert?.status==="delivered"?`<strong style="color:var(--teal);">${e("تم التسليم للبريد بنجاح","Delivered")}</strong>`:i.emailAlert?.status==="failed"?`<strong style="color:#dc2626;">${e("فشل التسليم للبريد","Delivery Failed")}${i.emailAlert?.error?`: ${s(i.emailAlert.error)}`:""}</strong>`:`<strong style="color:var(--muted);">${e("مسجل على الخادم (بدون إرسال بريدي)","Logged on Server (No Email)")}</strong>`}
                  <span style="font-family:var(--font-mono);" dir="ltr">(${s(a?"demo-alerts@darc.demo":i.emailAlert?.deliveredTo||S.alertEmailRecipient)})</span>
                </div>
                <div>
                  ${k?e(`معالج بواسطة: ${s(i.resolvedBy||"Admin")}`,`Resolved by: ${s(i.resolvedBy||"Admin")}`):e("قيد المتابعة الهندسية","Awaiting resolution")}
                </div>
              </div>
            </article>
          `}).join(""):`
          <div style="text-align:center;padding:40px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:12px;">
            <div style="color:var(--teal);margin-bottom:8px;display:flex;justify-content:center;">${o("celebrate",36)}</div>
            <h4 style="margin:8px 0 4px;font-size:15px;font-weight:700;color:var(--ink);">${e("لا توجد أي حوادث مسجلة تطابق التصفية الحالية","No Incidents Recorded")}</h4>
            <p style="margin:0;font-size:12px;color:var(--muted);">${e("جميع خدمات المنصة وأجهزة المستخدمين تعمل باستقرار تام بدون أخطاء.","All workspace services and user sessions are operating cleanly with zero errors.")}</p>
          </div>
        `}
      </div>
  `}function ft(){const a=!!r._forceDiagnosticsRefresh;return r._forceDiagnosticsRefresh=!1,r._targetDiagnosticIncidentId&&(q=r._targetDiagnosticIncidentId,V="all",W="all",Z="all",te="all"),Ge(a).then(()=>{q&&ut({notifyMissing:a})}),`
    <section class="setting-section diag-section" id="diagnostics-dashboard">
      ${gt()}
    </section>
  `}var he=Object.freeze({HOLD_LATCH_MS:3500,CACHE_TTL_MS:18e4,POLL_INTERVAL_MS:4e3,MAX_RUNS_DISPLAY:5}),oe=null,ze=0,Be=null,je=!1,fe=null;typeof window<"u"&&!window._darcVaultClearBound&&(window._darcVaultClearBound=!0,window.addEventListener("darc:session-cleared",()=>{oe=null,ze=0,Be=null,fe=null}));function _e(){return`darc_vault_${Date.now().toString(36)}_${Math.random().toString(36).substring(2,9)}`}async function bt(a=!1){const t=Date.now(),n=F();if(oe&&!a&&Be===n&&t-ze<he.CACHE_TTL_MS)return{data:oe,error:null};je=!0,fe=null;const l=_e();try{ye("vault","Fetching vault backups ledger from API",{traceId:l,force:a});const d=await O("/api/vault/backups"+(a?"?force=true":""),{headers:{"x-darc-trace-id":l}});return d&&d.backups&&(oe=d,ze=t,Be=n,fe=null),{data:oe,error:null}}catch(d){return console.warn("[VaultService] Failed to fetch vault backups:",d),fe=d.message||e("فشل في جلب النسخ الاحتياطية من الخزنة","Failed to retrieve backups from vault"),ye("vault","Fetch error: "+(d.message||"unknown"),{traceId:l}),{data:oe,error:fe}}finally{je=!1}}async function qe(){const a=_e();try{return(await O("/api/vault/runs",{headers:{"x-darc-trace-id":a},silent:!0}))?.runs||[]}catch(t){return console.warn("[VaultService] Failed to fetch workflow runs:",t),[]}}async function Zt(){const a=_e();return ye("vault","Triggering instant encrypted backup dispatch",{traceId:a}),await O("/api/vault/backup-now",{method:"POST",headers:{"x-darc-trace-id":a}})}async function ea({backupFilename:a="latest",dryRun:t=!0,confirmationPhrase:n=""}){const l=_e();return ye("vault","Dispatching disaster recovery workflow",{traceId:l,backupFilename:a,dryRun:t,isReal:!t}),await O("/api/vault/restore",{method:"POST",headers:{"x-darc-trace-id":l},body:JSON.stringify({backupFilename:a,dryRun:!!t,confirmationPhrase:n})})}function de(){return{cachedVault:oe,isLoading:je,vaultError:fe}}async function ta(a){if(typeof navigator<"u"&&navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{return await navigator.clipboard.writeText(a),!0}catch{}if(typeof document<"u"){const t=document.createElement("textarea");t.value=a,t.style.position="fixed",t.style.left="-999999px",t.style.top="-999999px",document.body.appendChild(t),t.focus(),t.select();try{return document.execCommand("copy"),t.remove(),!0}catch{return t.remove(),!1}}return!1}var ya=De({attachVaultEvents:()=>pe,fetchVaultData:()=>Se,openRestoreWizardModal:()=>Fe,renderVaultSection:()=>yt}),X=null,we=0,ae=[],ie=null;typeof window<"u"&&!window._darcVaultRunsClearBound&&(window._darcVaultRunsClearBound=!0,window.addEventListener("darc:session-cleared",()=>{ae=[]}));function Ue(a){const t=We(a,{includeSeconds:!1});return!t||t.date==="—"?{date:"—",time:"",full:"—"}:t}async function Se(a=!1){const t=await bt(a);return t.data&&qe().then(n=>{ae=n.slice(0,he.MAX_RUNS_DISPLAY);const l=document.getElementById("vault-runs-ledger");l&&(l.innerHTML=Ce(ae))}),t.data}function yt(){const a=F(),{cachedVault:t,isLoading:n}=de();return!t&&!n&&Se().then(()=>{const l=document.getElementById("vault-content-area");if(l){const d=de();l.innerHTML=be(a,d.cachedVault,d.vaultError,d.isLoading),pe()}}).catch(l=>{const d=document.getElementById("vault-content-area");if(d){const c=de();d.innerHTML=be(a,c.cachedVault,l?.message||c.vaultError,!1),pe()}}),`
    <section class="setting-section settings-vault-wrap" id="vault-content-area">
      ${be(a,t,null,n)}
    </section>
  `}function Ce(a){return!a||a.length===0?`
      <div class="vault-empty-state">
        ${o("clock",18)}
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
          ${a.map(t=>{const n=t.conclusion==="success",l=t.conclusion==="failure",d=t.status==="in_progress"||t.status==="queued",c=Ue(t.createdAt);let h="";d?h=`
                <span class="status-badge progress">
                  ${G("warning")} ${e("قيد التنفيذ","In Progress")}
                </span>
              `:n?h=`
                <span class="status-badge done">
                  ${o("check",11)} ${e("مكتمل","Completed")}
                </span>
              `:l?h=`
                <span class="status-badge blocked">
                  ${o("alert",11)} ${e("تعثر","Failed")}
                </span>
              `:h=`<span class="status-badge">${s(t.status||"—")}</span>`;const w=t.name==="Daily Encrypted Database Backup to Google Drive"?e("النسخ السحابي اليومي المشفر لقاعدة البيانات","Daily Encrypted Database Backup to Cloud Vault"):s(t.name||e("مهمة نظام سحابية","Cloud System Task")),f=t.event==="workflow_dispatch"?e("تشغيل يدوي","Manual"):t.event==="schedule"?e("مجدول تلقائياً","Scheduled"):s(t.event||e("مجدول تلقائياً","Scheduled")),A=typeof t.htmlUrl=="string"?t.htmlUrl.trim():"",S=/^https:\/\//i.test(A)?A:"https://github.com/ahmad0105/Darc-design-team/actions";return`
              <tr>
                <td data-label="${e("العملية","Operation")}">
                  <div class="vault-file-cell">
                    <span class="vault-file-icon">${o("archive",14)}</span>
                    <span class="vault-run-name">${w}</span>
                  </div>
                </td>
                <td data-label="${e("الحالة","Status")}">${h}</td>
                <td data-label="${e("طريقة التشغيل","Trigger")}">
                  <span class="vault-mono-tag">
                    ${f}
                  </span>
                </td>
                <td data-label="${e("التوقيت","Timestamp")}">
                  <div class="vault-date-cell">
                    <span>${s(c.date)}</span>
                    ${c.time?`<span class="vault-time-sub">${s(c.time)}</span>`:""}
                  </div>
                </td>
                <td data-label="${e("السجل","Details")}" class="text-end">
                  <a href="${s(S)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft vault-ext-link">
                    <span>GitHub</span>
                    ${o("external",11)}
                  </a>
                </td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
    </div>
  `}function be(a,t,n=null,l=!1){if(!t&&n)return`
      <div class="vault-state-box is-error">
        <div class="vault-state-icon">${o("alert",24)}</div>
        <h3>${e("تعذر تحميل سجل النسخ الاحتياطية","Unable to load backup archives")}</h3>
        <p>${s(n)}</p>
        <button type="button" id="btn-retry-vault-fetch" class="btn btn-sm btn-primary">
          ${o("refresh",13)}
          <span>${e("إعادة المحاولة","Try Again")}</span>
        </button>
      </div>
    `;if(!t||l)return`
      <div class="vault-state-box">
        <div class="vault-state-icon">${o("refresh",22)}</div>
        <h3>${e("جاري تحميل سجل النسخ الاحتياطية...","Loading backup archives...")}</h3>
        <p>${e("يتم التحقق من الملفات المشفرة في Google Drive.","Checking encrypted snapshots in Google Drive.")}</p>
      </div>
    `;const d=t?.total||0,c=t?.latestBackup,h=t?.backups||[],w=c?Ue(c.createdAt):null;return`
    ${a?`
      <div class="analytics-banner">
        <span style="color:var(--teal);display:flex;align-items:center;flex-shrink:0;">${o("shield",20)}</span>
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
            ${G("active")} ${e("التخزين السحابي متصل","Cloud Storage Connected")}
          </span>
        </div>
        <p>${e("تُحفظ نسخ قاعدة البيانات يومياً بتشفير AES-256 في أرشيف Google Drive و GitHub مع إمكانية الفحص التجريبي أو الاستعادة المباشرة.","Database snapshots are encrypted daily with AES-256 and archived to Google Drive and GitHub with dry-run verification.")}</p>
      </div>

      <div class="vault-head-actions">
        <button type="button" id="btn-trigger-backup-now" class="btn btn-sm btn-soft">
          ${o("upload",13)}
          <span>${e("نسخة فورية","Backup Now")}</span>
        </button>
        <button type="button" id="btn-refresh-vault" class="btn btn-sm btn-soft">
          ${o("refresh",13)}
          <span>${e("تحديث","Refresh")}</span>
        </button>
        <button type="button" id="btn-open-restore-wizard" class="btn btn-sm btn-primary">
          ${o("shield",13)}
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
            <span class="vault-panel-icon">${o("archive",15)}</span>
            ${e("سجل النسخ الاحتياطية (Google Drive)","Backup Snapshots (Google Drive)")}
          </h3>
          <p>${e("قائمة النسخ المشفرة المتاحة للاستعادة أو التحقق.","Encrypted snapshots available for verification or point-in-time recovery.")}</p>
        </div>
        <span class="vault-retention-pill">${e("استبقاء 30 يوماً","30-Day Retention")}</span>
      </div>

      ${h.length===0?`
        <div class="vault-empty-state">
          ${o("folder",18)}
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
              ${h.map(f=>{const A=Ue(f.createdAt);return`
                  <tr>
                    <td data-label="${e("اسم ملف الأرشيف","Archive Filename")}">
                      <div class="vault-file-cell" title="${s(f.filename)}">
                        <span class="vault-file-icon is-verified">${o("lock",13)}</span>
                        <code class="vault-filename" dir="ltr">${s(f.filename)}</code>
                      </div>
                    </td>
                    <td data-label="${e("تاريخ الإنشاء","Created At")}">
                      <div class="vault-date-cell">
                        <span>${s(A.date)}</span>
                        ${A.time?`<span class="vault-time-sub">${s(A.time)}</span>`:""}
                      </div>
                    </td>
                    <td data-label="${e("الحجم","Size")}">
                      <span class="vault-size-cell"><bdi dir="ltr">${s(f.sizeFormatted||"—")}</bdi></span>
                    </td>
                    <td data-label="${e("التحقق","Integrity")}">
                      <span class="status-badge done">
                        ${o("check",11)} ${e("موثقة SHA-256","SHA-256 Verified")}
                      </span>
                    </td>
                    <td data-label="${e("الإجراءات","Actions")}" class="text-end">
                      <div class="vault-row-actions">
                        <button type="button" class="btn btn-sm btn-soft btn-copy-cli" data-filename="${s(f.filename)}" title="${e("نسخ أمر فك التشفير عبر الطرفية","Copy OpenSSL CLI decryption command")}">
                          ${o("copy",12)}
                          <span>CLI</span>
                        </button>
                        <button type="button" class="btn btn-sm btn-primary btn-restore-target" data-filename="${s(f.filename)}">
                          ${o("shield",12)}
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
            <span class="vault-panel-icon">${o("clock",15)}</span>
            ${e("سجل مهام النسخ والاستعادة","Backup & Restore Run History")}
          </h3>
          <p>${e("سجل التنفيذ الفعلي لمسارات GitHub Actions السحابية.","Execution log for automated and manual GitHub Actions workflows.")}</p>
        </div>
        <button type="button" id="btn-refresh-runs" class="btn btn-sm btn-soft">
          ${o("refresh",12)}
          <span>${e("تحديث السجل","Refresh Log")}</span>
        </button>
      </div>

      <div id="vault-runs-ledger">
        ${Ce(ae)}
      </div>
    </div>
  `}function pe(){const a=document.getElementById("btn-retry-vault-fetch");a&&(a.onclick=async()=>{a.disabled=!0,a.innerHTML=`${o("refresh",13)} <span>${e("جاري التحميل...","Loading...")}</span>`,await Se(!0);const c=document.getElementById("vault-content-area");if(c){const h=de();c.innerHTML=be(F(),h.cachedVault,h.vaultError,h.isLoading),pe()}});const t=document.getElementById("btn-trigger-backup-now");t&&(t.onclick=async()=>{t.disabled=!0,t.innerHTML=`${o("refresh",13)} <span>${e("جاري البدء...","Starting...")}</span>`;try{await Zt(),M(e("تم بدء مهمة النسخ الاحتياطي بنجاح","Backup workflow started successfully")),ht()}catch(c){M(c.message||"Failed to dispatch backup","error")}finally{t.disabled=!1,t.innerHTML=`${o("upload",13)} <span>${e("نسخة فورية","Backup Now")}</span>`}});const n=document.getElementById("btn-refresh-vault");n&&(n.onclick=async()=>{n.disabled=!0,n.innerHTML=`${o("refresh",13)} <span>${e("جاري التحديث...","Refreshing...")}</span>`,await Se(!0);const c=document.getElementById("vault-content-area");if(c){const w=de();c.innerHTML=be(F(),w.cachedVault,w.vaultError,w.isLoading),pe()}const h=de();h.vaultError?M(h.vaultError,"error"):M(e("تم تحديث قائمة النسخ الاحتياطية","Backup list updated"))});const l=document.getElementById("btn-refresh-runs");l&&(l.onclick=async()=>{l.disabled=!0,ae=(await qe()).slice(0,he.MAX_RUNS_DISPLAY);const c=document.getElementById("vault-runs-ledger");c&&(c.innerHTML=Ce(ae)),l.disabled=!1,M(e("تم تحديث سجل المهام","Execution history updated"))});const d=document.getElementById("btn-open-restore-wizard");d&&(d.onclick=()=>Fe("latest")),document.querySelectorAll(".btn-restore-target").forEach(c=>{c.onclick=()=>{Fe(c.getAttribute("data-filename"))}}),document.querySelectorAll(".btn-copy-cli").forEach(c=>{c.onclick=async()=>{const h=`openssl enc -d -aes-256-cbc -pbkdf2 -iter 100000 -pass pass:"$BACKUP_ENCRYPTION_KEY" -in "${c.getAttribute("data-filename")}" | gunzip | psql "$SUPABASE_DB_URL"`;await ta(h)?M(e("تم نسخ أمر فك التشفير إلى الحافظة","Decryption command copied to clipboard")):M(e("تعذر النسخ التلقائي، يرجى النسخ يدوياً","Could not auto-copy, please copy manually"),"error")}})}function ht(){ie&&clearInterval(ie);let a=0;ie=setInterval(async()=>{if(typeof document<"u"&&!document.getElementById("vault-content-area")){clearInterval(ie),ie=null;return}if(typeof document<"u"&&document.hidden)return;a++;const t=await qe();ae=t.slice(0,he.MAX_RUNS_DISPLAY);const n=document.getElementById("vault-runs-ledger");n&&(n.innerHTML=Ce(ae)),(!t.some(l=>l.status==="in_progress"||l.status==="queued")||a>15)&&(clearInterval(ie),ie=null,bt(!0).then(()=>{const l=document.getElementById("vault-content-area");if(l){const d=de();l.innerHTML=be(F(),d.cachedVault,d.vaultError,d.isLoading),pe()}}))},he.POLL_INTERVAL_MS)}function Fe(a="latest"){ye("vault","Opened disaster recovery wizard modal",{targetFilename:a});const t=a==="latest"?e("أحدث نسخة تلقائية (Latest Snapshot)","Latest Automatic Snapshot"):a,n=`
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
              <span style="color:var(--teal);display:inline-flex;">${o("check",14)}</span>
              <span>${e("فحص تجريبي للأرشيف (Dry-Run)","Dry-Run Verification")}</span>
            </strong>
            <p>${e("تنزيل النسخة والتحقق من بصمة SHA-256 وفك تشفيرها للتأكد من سلامة الملف دون المساس بقاعدة البيانات الحالية.","Downloads the archive, verifies its SHA-256 digest, and tests decryption without modifying production data.")}</p>
          </div>
        </label>

        <label class="vault-mode-option is-danger">
          <input type="radio" name="restore-mode" id="mode-real" value="real" />
          <div class="vault-mode-copy">
            <strong>
              <span style="color:var(--red);display:inline-flex;">${o("alert",14)}</span>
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
            ${o("shield",15)}
            <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>
          </span>
        </button>
        <small class="vault-hold-hint" id="vault-hold-hint">${e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution.")}</small>
      </div>

      <div id="restore-live-feedback" class="vault-live-feedback" style="display:none;"></div>
    </div>
  `,l=document.getElementById("modal-root");if(!l){console.error("[Vault] modal-root element not found in DOM");return}l.innerHTML=Ve(e("معالج استعادة النسخ الاحتياطية","Backup Recovery Wizard"),e("فحص سلامة الأرشيف المشفر أو استعادة قاعدة البيانات","Verify archive integrity or restore database snapshot"),n,"restore-wizard","modal-lg");const d=document.getElementById("mode-dryrun"),c=document.getElementById("mode-real"),h=document.getElementById("real-confirm-box"),w=document.getElementById("hold-btn-text"),f=document.getElementById("btn-hold-restore"),A=document.getElementById("vault-hold-hint");if(!d||!c||!f){console.warn("[Vault] Wizard modal elements not ready in DOM");return}const S=()=>{const m=d.checked;h&&(h.style.display=m?"none":"block"),f.classList.toggle("is-danger",!m),w&&(m?w.innerHTML=`${o("shield",15)} <span>${e("اضغط مطولاً لبدء الفحص التجريبي (3.5 ثوانٍ)","Hold 3.5s to Run Verification")}</span>`:w.innerHTML=`${o("alert",15)} <span>${e("اضغط مطولاً لتأكيد الاستعادة الفعلية (3.5 ثوانٍ)","Hold 3.5s to Execute Live Restore")}</span>`)};d.onchange=S,c.onchange=S;const E=document.getElementById("hold-progress-bar");let $=0,T=0,N=0;const p=()=>{f.classList.add("is-shaking"),A&&(A.style.color="var(--amber)",A.textContent=e("يجب الاستمرار في الضغط لمدة 3.5 ثوانٍ لتأكيد العملية","Keep pressing and hold for 3.5s to confirm")),setTimeout(()=>{f.classList.remove("is-shaking"),A&&(A.style.color="var(--muted)",A.textContent=e("يتطلب الضغط المطول لمنع التشغيل غير المقصود.","Press and hold for 3.5 seconds to prevent accidental execution."))},1200)},x=m=>{const y=d.checked;if(!y&&(document.getElementById("input-confirm-phrase")?.value||"").trim()!=="RESTORE_PRODUCTION_DATABASE"){M(e("يرجى كتابة عبارة التأكيد RESTORE_PRODUCTION_DATABASE أولاً","Please enter confirmation phrase first"),"error");return}m.touches&&m.touches[0]&&(T=m.touches[0].clientX,N=m.touches[0].clientY),$=Date.now(),we=0,E.style.width="0%",X=setInterval(()=>{if(!f.isConnected){clearInterval(X),X=null;return}const _=Date.now()-$;we=Math.min(_/he.HOLD_LATCH_MS*100,100),E.style.width=we+"%",we>=100&&(clearInterval(X),X=null,E.style.width="0%",aa(a,y))},50)},I=()=>{if(X){const m=Date.now()-$;clearInterval(X),X=null,E.style.width="0%",m>30&&m<800&&p()}},D=m=>{if(!X||!m.touches||!m.touches[0])return;const y=Math.abs(m.touches[0].clientX-T),_=Math.abs(m.touches[0].clientY-N);(y>10||_>10)&&I()};f.addEventListener("mousedown",x),f.addEventListener("mouseup",I),f.addEventListener("mouseleave",I),f.addEventListener("touchstart",x,{passive:!0}),f.addEventListener("touchmove",D,{passive:!0}),f.addEventListener("touchend",I),f.addEventListener("touchcancel",I)}async function aa(a,t){const n=document.getElementById("restore-live-feedback"),l=document.getElementById("btn-hold-restore");l&&(l.disabled=!0),n&&(n.style.display="block",n.innerHTML=`
      <div class="vault-feedback-line is-teal">${o("refresh",13)} <span>${e("جاري إرسال طلب الاستعادة إلى GitHub Actions...","Dispatching recovery workflow to GitHub Actions...")}</span></div>
      <div class="vault-feedback-meta">${e("الوضع:","Mode:")} ${t?"DRY_RUN":"PRODUCTION_RESTORE"}</div>
    `);try{ye("vault","Triggering restore API call",{backupFilename:a,isDryRun:t}),await ea({backupFilename:a,dryRun:t,confirmationPhrase:t?"DRY_RUN_REHEARSAL":"RESTORE_PRODUCTION_DATABASE"}),n&&(n.innerHTML+=`
        <div class="vault-feedback-line is-teal" style="margin-top:8px;">${o("check",13)} <span>${e("تم بدء المسار السحابي بنجاح.","Workflow started successfully.")}</span></div>
        <div style="margin-top:10px;">
          <a href="https://github.com/ahmad0105/Darc-design-team/actions/workflows/database-restore.yml" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-soft">
            <span>${e("متابعة السجل على GitHub","View Run on GitHub")}</span>
            ${o("external",11)}
          </a>
        </div>
      `),M(e("تم بدء عملية الاستعادة بنجاح","Recovery workflow started")),ht()}catch(d){n&&(n.innerHTML+=`
        <div class="vault-feedback-line is-red" style="margin-top:8px;">${o("alert",13)} <span>${e("تعذر الإطلاق:","Error:")} ${s(d.message)}</span></div>
      `),M(d.message||"Error triggering restore","error")}finally{l&&(l.disabled=!1)}}var ha=De({FULL_PERMISSIONS_CATALOG:()=>Tt,canAccessSettingsSection:()=>J,ensureAdminPasskeysLoaded:()=>St,exportAuditLogsXLS:()=>ra,fetchAuthDevices:()=>kt,fetchFullAuditHistory:()=>da,fetchNotificationChannelsStatus:()=>At,focusDiagnosticIncident:()=>mt,isBrowserNotificationsPrefEnabled:()=>wt,openRoleModal:()=>pa,openUserModal:()=>ua,printAuditReport:()=>la,renderSettings:()=>ca,renderTeam:()=>oa,renderUserActivityCell:()=>Et,revokeAuthDevice:()=>na,setBrowserNotificationsPref:()=>sa}),$t="darc_browser_notifications_enabled",xt="darc_notif_channels_cache";function wt(){try{return typeof localStorage>"u"?!0:localStorage.getItem($t)!=="false"}catch{return!0}}function sa(a){try{typeof localStorage<"u"&&localStorage.setItem($t,a?"true":"false")}catch{}}var U=null;try{if(typeof sessionStorage<"u"){const a=sessionStorage.getItem(xt);a&&(U=JSON.parse(a))}}catch{}var Oe=0,me=null;function Ae(a,t=!1){const n=a?.channels||null;return[{key:"inApp",titleAr:"التنبيهات داخل المنصة",titleEn:"In-App Alerts",fallbackConnected:!0,defaultProviderAr:"المزامنة اللحظية (Realtime)",defaultProviderEn:"Realtime Engine"},{key:"whatsapp",titleAr:"تنبيهات واتساب المباشرة",titleEn:"WhatsApp Direct Alerts",fallbackConnected:!1,defaultProviderAr:"Baileys / Webhook",defaultProviderEn:"Baileys / Webhook"},{key:"email",titleAr:"بريد الإشعارات السحابي",titleEn:"Email Gateway",fallbackConnected:!1,defaultProviderAr:"Resend Cloud API",defaultProviderEn:"Resend Cloud API"}].map(l=>{const d=n?.[l.key]||null;if(!d&&t)return`
        <div class="channel-status-card is-loading">
          <div class="channel-status-top">
            <span class="channel-status-label">${e(l.titleAr,l.titleEn)}</span>
            <span class="channel-status-pill is-checking">${e("جاري الفحص...","Checking...")}</span>
          </div>
          <div class="channel-status-reason">${e(l.defaultProviderAr,l.defaultProviderEn)}</div>
        </div>
      `;const c=d?!!(d.connected&&d.active):l.fallbackConnected,h=c?e("متصل ونشط","Connected"):d?.status==="disabled"?e("معطّل","Disabled"):d?.status==="unconfigured"?e("غير مهيّأ","Unconfigured"):e("غير متصل","Disconnected"),w=d?e(d.reasonAr||l.defaultProviderAr,d.reasonEn||l.defaultProviderEn):e("تعذر التحقق من حالة القناة","Unable to verify channel status");return`
      <div class="channel-status-card ${c?"is-connected":"is-disconnected"}">
        <div class="channel-status-top">
          <span class="channel-status-label">${e(l.titleAr,l.titleEn)}</span>
          <span class="channel-status-pill ${c?"is-connected":"is-disconnected"}">
            ${c?o("check",12):o("close",12)}
            <span>${s(h)}</span>
          </span>
        </div>
        <div class="channel-status-reason">${s(w)}</div>
      </div>
    `}).join("")}async function At(a=!1){return!a&&U&&Date.now()-Oe<25e3?U:(me&&!a||(me=O(a?"/api/notifications/channels-status?refresh=1":"/api/notifications/channels-status",{silent:!0}).then(t=>{if(t&&t.channels){const n=U?JSON.stringify(U.channels):"",l=JSON.stringify(t.channels);U=t,Oe=Date.now();try{typeof sessionStorage<"u"&&sessionStorage.setItem(xt,JSON.stringify(t))}catch{}if(typeof document<"u"&&r.view==="settings"&&r.settingsSection==="notifications"){const d=document.getElementById("settings-channels-matrix");d&&(n!==l||d.querySelector(".is-checking"))&&(d.innerHTML=Ae(U,!1))}}else if(typeof document<"u"&&r.view==="settings"&&r.settingsSection==="notifications"){const n=document.getElementById("settings-channels-matrix");n&&n.querySelector(".is-checking")&&(n.innerHTML=Ae(U,!1))}return U}).catch(()=>{if(typeof document<"u"&&r.view==="settings"&&r.settingsSection==="notifications"){const t=document.getElementById("settings-channels-matrix");t&&(!U||t.querySelector(".is-checking"))&&(t.innerHTML=Ae(U,!1))}return U}).finally(()=>{me=null})),me)}var P=null,He=0,ge=null;typeof window<"u"&&window.addEventListener("darc:session-cleared",()=>{U=null,Oe=0,me=null,P=null,He=0,ge=null});function ia(a=""){const t=String(a||"").toLowerCase();return t==="passkey"?e("مفتاح مرور (Passkey)","Passkey"):t==="passkey_2fa"?e("كلمة مرور + Passkey 2FA","Password + Passkey 2FA"):t==="password_reset"?e("استعادة كلمة المرور","Password Reset"):t==="invite_activate"?e("تفعيل الدعوة","Account Activation"):e("كلمة المرور","Password")}function Ee(a,t=!1){if(!a&&t)return`
      <div class="security-devices-loading">
        <div class="security-device-skeleton"></div>
        <div class="security-device-skeleton"></div>
      </div>
    `;const n=Array.isArray(a?.devices)?a.devices:[];return n.length?`
    <div class="security-devices-list">
      ${n.map(l=>{const d=String(l.deviceType||"desktop").toLowerCase(),c=d==="mobile"?"phone":d==="tablet"?"layers":"grid",h=l.deviceLabel||`${l.browser||"Browser"} on ${l.os||"OS"}`,w=l.location||[l.city,l.country].filter(Boolean).join(", ")||e("موقع غير محدد","Unknown location"),f=l.lastSeenAt?We(l.lastSeenAt):null,A=(f&&typeof f=="object"?f.full:f)||e("الآن","Just now");return`
          <div class="security-device-row ${l.isCurrent?"is-current":""}">
            <div class="security-device-main">
              <div class="security-device-icon ${l.isCurrent?"is-current":""}">
                ${o(c,18)}
              </div>
              <div class="security-device-info">
                <div class="security-device-title-row">
                  <strong class="security-device-name">${s(h)}</strong>
                  ${l.isCurrent?`
                    <span class="security-current-badge">
                      ${o("check",11)} ${e("هذا الجهاز الحالي","Current Device")}
                    </span>
                  `:""}
                  <span class="security-method-badge">${s(ia(l.authMethod))}</span>
                </div>
                <div class="security-device-meta">
                  <span class="security-device-ip" dir="ltr">${s(l.maskedIp||"***.***.***.***")}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-loc">${o("pin",11)} ${s(w)}</span>
                  <span class="security-meta-sep">·</span>
                  <span class="security-device-time">${o("clock",11)} ${e("آخر نشاط:","Last active:")} ${s(A)}</span>
                </div>
              </div>
            </div>
            <div class="security-device-actions">
              ${l.isCurrent?`
                <span class="security-active-dot">${G("active")} ${e("نشط الآن","Active now")}</span>
              `:`
                <button type="button" class="btn btn-ghost btn-sm security-revoke-btn" data-action="revoke-auth-device" data-device-id="${s(l.id)}" title="${e("إنهاء جلسة هذا الجهاز","Revoke this device session")}">
                  ${o("logout",13)} ${e("إنهاء الجلسة","Revoke")}
                </button>
              `}
            </div>
          </div>
        `}).join("")}
    </div>
  `:`
      <div class="security-devices-empty">
        ${o("shield",22)}
        <div>
          <strong>${e("لا توجد جلسات أجهزة مسجلة بعد","No Recent Login Devices Recorded")}</strong>
          <p>${e("ستظهر هنا الأجهزة التي تم تسجيل الدخول منها إلى حسابك فور توثيق الجلسة.","Verified devices signed into your account will appear here automatically.")}</p>
        </div>
      </div>
    `}async function kt(a=!1){return!a&&P&&Date.now()-He<25e3?P:(ge&&!a||(ge=O("/api/auth/devices",{silent:!0}).then(t=>{if(t&&Array.isArray(t.devices)){const n=P?JSON.stringify(P.devices):"",l=JSON.stringify(t.devices);if(P=t,He=Date.now(),n!==l&&typeof document<"u"&&r.view==="settings"&&r.settingsSection==="security"){const d=document.getElementById("security-recent-devices-container");d&&(d.innerHTML=Ee(P,!1));const c=document.getElementById("security-devices-count");c&&(c.textContent=String(t.devices.length))}}return P}).catch(()=>{if(typeof document<"u"&&r.view==="settings"&&r.settingsSection==="security"){const t=document.getElementById("security-recent-devices-container");t&&!P&&(t.innerHTML=Ee({devices:[]},!1))}return P}).finally(()=>{ge=null})),ge)}async function na(a){if(a&&(await O(`/api/auth/devices/${encodeURIComponent(a)}`,{method:"DELETE"}),P&&Array.isArray(P.devices)&&(P={...P,devices:P.devices.filter(t=>t.id!==a)}),typeof document<"u")){const t=document.getElementById("security-recent-devices-container");t&&(t.innerHTML=Ee(P,!1));const n=document.getElementById("security-devices-count");n&&P?.devices&&(n.textContent=String(P.devices.length))}}function St(a=!1){!j()||F()||!a&&(Array.isArray(r._adminPasskeys)||r._adminPasskeysLoading)||(r._adminPasskeysLoading=!0,O("/api/auth/passkeys",{silent:!0}).then(t=>{r._adminPasskeys=Array.isArray(t?.passkeys)?t.passkeys:[],r._requirePasskey2fa=!!t?.requirePasskey2fa}).catch(()=>{r._adminPasskeys=[]}).finally(()=>{r._adminPasskeysLoading=!1,typeof window<"u"&&typeof window.renderView=="function"&&r.view==="settings"&&r.settingsSection==="security"&&window.renderView(!0)}))}function oa(){if(!j()&&!L("manage_users"))return`<section class="panel"><div class="empty">${o("alert",18)}<span>${e("غير مصرح لك بعرض هذه الصفحة.","You are not authorized to view this page.")}</span></div></section>`;const a=r.data?.user?.id;let t=(r.data?.users||[]).filter(n=>n.status!=="inactive");return a!=="usr_ahmad"?t=t.filter(n=>n.id!=="usr_ahmad"):t=[...t].sort((n,l)=>n.id==="usr_ahmad"?-1:l.id==="usr_ahmad"?1:0),`
    <div class="page-head">
      <div>
        <p class="eyebrow">${e("الأشخاص والمسؤوليات","PEOPLE & OWNERSHIP")}</p>
        <h1>${b("team")}</h1>
        <p>${e("كل عضو يعرف دوره، مسؤولياته، وما يحتاج إغلاقه بعد ذلك.","Every member has a clear role, responsibility, and next action.")}</p>
      </div>
      <div class="page-actions">
        ${j()||L("manage_users")?`<button class="btn btn-primary" data-action="new-user">${o("plus",15)} ${b("addMember")}</button>`:""}
      </div>
    </div>
    <div class="team-grid">
      ${t.map(n=>{const l=Lt(n.id,r.data?.tasks||[]),d=n.id==="usr_ahmad";return`
          <article class="member-card ${n.id===a?"is-current":""} ${d?"system-developer-card":""}">
            <div class="member-card-head">
              <div class="member-card-person">
                ${Me(n,"avatar-lg")}
                <div class="member-card-person-copy">
                  <strong>${s(e(n.name,n.nameEn||n.name))}</strong>
                  <span>${s(e(n.jobTitleAr||(d?"المبرمج / مدير النظام":""),n.jobTitleEn||n.jobTitleAr||""))}</span>
                </div>
              </div>
              ${d?`<span class="stealth-dev-badge">${o("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:Rt()&&n.id!==r.data?.user?.id?`<button class="member-menu" data-action="open-user" data-user-id="${s(n.id)}">${o("more",15)}</button>`:""}
            </div>
            <div class="member-card-role">
              <span class="status-badge ${n.status==="active"?"done":"not_started"}">${s(re(n))}</span>
            </div>
            <div class="member-card-stats">
              <span>${b("progress")} <strong>${l.progress}%</strong></span>
              <span>${l.tasks} ${b("tasks")}</span>
            </div>
            <div class="member-email">${n.email?s(n.email):b("noEmail")}</div>
          </article>
        `}).join("")}
    </div>
  `}function Et(a){const t=a.lastActiveAt||a.customFields?.lastActiveAt,n=a.lastLoginAt||a.customFields?.lastLoginAt;if(!t&&!n)return`<span class="activity-never">${e("لم يسجل دخول بعد","Never logged in")}</span>`;const l=Date.now(),d=t?new Date(t).getTime():0,c=a.id===r.data?.user?.id?0:d&&!isNaN(d)?Math.floor((l-d)/6e4):999999,h=c>=0&&c<=5;let w="";if(h)w=`<span class="activity-pill online"><span class="activity-dot online"></span> ${e("نشط الآن","Online")}</span>`;else if(c<60)w=`<span class="activity-pill recent"><span class="activity-dot recent"></span> ${e(`منذ ${c} دقيقة`,`${c}m ago`)}</span>`;else if(c<1440){const A=Math.floor(c/60);w=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${e(`منذ ${A} ساعة`,`${A}h ago`)}</span>`}else d>0&&(w=`<span class="activity-pill idle"><span class="activity-dot idle"></span> ${$e(t,!1)}</span>`);const f=n?`<span class="activity-sub" title="${s(n)}">${e("دخول:","Login:")} ${$e(n,!0)}</span>`:"";return`<div class="activity-wrapper">${w}${f}</div>`}function Ye(a){return We(a,{includeSeconds:!0})}function Te(a){const t=a.action||"",n=a.entityType||a.entity_type||"",l=a.details||{};let d="badge-neutral",c=t,h=n;t==="login"?(d="badge-teal",c=e("تسجيل دخول","Sign In"),h=e("جلسة نظام","System Session")):t==="create"?(d="badge-mint",c=e("إنشاء جديد","Created")):t==="update"?(d="badge-blue",c=e("تعديل بيانات","Updated")):t==="delete"?(d="badge-red",c=e("نقل للمهملات","Moved to Trash")):t==="status_change"?(d="badge-amber",c=e("تغيير حالة","Status Changed")):t==="export_report"?(d="badge-teal",c=e("تصدير تقرير","Exported Report")):t==="restore"?(d="badge-mint",c=e("استعادة","Restored")):t==="purge"?(d="badge-danger",c=e("حذف نهائي","Purged")):t==="invite"&&(d="badge-blue",c=e("دعوة مستخدم","Invite Sent")),n==="task"?h=e("مهمة","Task"):n==="project"?h=e("مشروع","Project"):n==="document"?h=e("مستند","Document"):n==="user"?h=e("مستخدم","User"):n==="report"?h=e("تقرير","Report"):n==="role"&&(h=e("دور وصلاحيات","Role"));let w="—";return l.title||l.name?w=`<strong>${s(l.title||l.name)}</strong>`:t==="status_change"&&(l.oldStatus||l.newStatus)?w=`<span>${s(ce(l.oldStatus))} → <strong>${s(ce(l.newStatus))}</strong></span>`:a.entityId&&(w=`<code style="font-size:11px;color:var(--muted);">${s(a.entityId)}</code>`),{badgeClass:d,actionLabel:c,entityLabel:h,detailHtml:w}}function ra(a=null){if(!j()&&!(L("view_audit_logs")&&L("export_reports"))){M(e("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const t=a||r._lastFilteredAuditLogs||r.data?.auditLogs||[];if(!t.length){M(e("لا توجد عمليات لتصديرها.","No logs to export."),!0);return}const n=zt(),l=n.displayName,d=n.logoUrl,c=r.data?.user||{},h=e(c.name,c.nameEn||c.name)||"Admin",w=nt(),f=st();let A=`
    <table>
      <tr>
        <th colspan="7" class="title" style="font-size:18px;font-weight:bold;background:#0d6269;color:#ffffff;text-align:center;padding:12px;">
          ${d?`<img src="${s(d)}" height="38" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:10px;" />`:""}
          <span style="vertical-align:middle;">${e("سجل الرقابة والتدقيق الأمني والعمليات — "+s(l),"Audit & Security Trail Report — "+s(l))}</span>
        </th>
      </tr>
      <tr>
        <th colspan="7" class="subtitle" style="font-size:13px;background:#eef2f2;color:#1e293b;text-align:center;padding:8px;">
          ${e("المؤسسة:","Company:")} ${s(l)} | ${e("المشرف المستخرج:","Exported by:")} ${s(h)} | ${e("تاريخ التصدير:","Export Date:")} ${s(w)} ${s(f)}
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
  `;t.forEach((E,$)=>{const T=E.user||(E.userId?(r.data?.users||[]).find(_=>_.id===E.userId):null),N=T?e(T.name,T.nameEn||T.name):e("النظام","System"),p=T?re(T):"—",x=Ye(E.createdAt),{actionLabel:I,entityLabel:D}=Te(E);let m="";E.details?.title||E.details?.name?m=E.details.title||E.details.name:E.action==="status_change"?m=`${ce(E.details?.oldStatus)} → ${ce(E.details?.newStatus)}`:E.details&&typeof E.details=="object"?m=JSON.stringify(E.details):m=String(E.details||E.entityId||"—");const y=$%2===0?"#ffffff":"#f8fafc";A+=`
      <tr style="background:${y};font-size:11px;vertical-align:middle;">
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-family:monospace;text-align:center;">${s(se(E.id||"—"))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(se(`${x.date} ${x.time}`))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;font-weight:bold;">${s(se(N))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${s(se(p))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(se(I))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;text-align:center;">${s(se(D))}</td>
        <td style="padding:6px 8px;border:1px solid #e2e8f0;">${s(se(m))}</td>
      </tr>
    `}),A+="</table>";const S=new Date().toISOString().split("T")[0];Mt(`DARC_Audit_Trail_${S}`,A),M(e("تم تصدير ملف سجل التدقيق بنجاح.","Audit trail exported successfully.")),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_${S}`,details:{reportType:"Audit_Logs_Excel",count:t.length}})}).catch(()=>{})}function la(a=null){const t=a||r._lastFilteredAuditLogs||r.data?.auditLogs||[];if(!t.length){M(e("لا توجد عمليات لطباعتها.","No logs to print."),!0);return}const n=r.data?.company||{},l=e(n.nameAr||n.name,n.nameEn||n.name)||"DARC Design Team";let d=n.logoUrl||"";d.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(d=`${window.location.origin}${d}`);const c=r.data?.user||{},h=e(c.name,c.nameEn||c.name)||"Admin",w=nt(),f=st(),A=t.length,S=t.filter(m=>m.action==="create").length,E=t.filter(m=>m.action==="update"||m.action==="status_change").length,$=t.filter(m=>m.action==="delete"||m.action==="purge"||m.action==="trash").length;let T="";t.forEach((m,y)=>{const _=m.user||(m.userId?(r.data?.users||[]).find(R=>R.id===m.userId):null),i=_?e(_.name,_.nameEn||_.name):e("النظام","System"),u=_?re(_):"—",g=Ye(m.createdAt),{actionLabel:k,entityLabel:v}=Te(m);let C="";m.details?.title||m.details?.name?C=m.details.title||m.details.name:m.action==="status_change"?C=`${ce(m.details?.oldStatus)} → ${ce(m.details?.newStatus)}`:m.details&&typeof m.details=="object"?C=JSON.stringify(m.details):C=String(m.details||m.entityId||"—"),T+=`
      <tr>
        <td style="font-family:monospace;font-size:10px;color:#64748b;text-align:center;">${s(m.id||String(y+1))}</td>
        <td style="font-weight:bold;white-space:nowrap;">${s(g.date)} <span style="font-size:10px;font-weight:normal;color:#64748b;">${s(g.time)}</span></td>
        <td>
          <div style="font-weight:bold;color:#0f172a;">${s(i)}</div>
          <div style="font-size:10px;color:#64748b;">${s(u)}</div>
        </td>
        <td style="text-align:center;">
          <span class="print-badge">${s(k)}</span>
        </td>
        <td style="text-align:center;font-weight:600;">${s(v)}</td>
        <td style="font-size:11px;color:#334155;">${s(C)}</td>
      </tr>
    `});const N=`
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
        <button type="button" class="btn-print" id="audit-iframe-inner-print-btn">${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
      </div>

      <header class="report-header">
        <div>
          ${d?`<img src="${s(d)}" alt="Logo" style="height:44px;object-fit:contain;margin-bottom:6px;display:block;" />`:""}
          <h1 class="brand-title">${s(l)}</h1>
          <div class="report-subtitle">${e("تقرير الرقابة والتدقيق الأمني وسجل العمليات الإدارية","Official Security Audit & Governance Operations Trail")}</div>
        </div>
        <div class="report-meta-box">
          <div><strong>${e("المشرف المستخرج:","Generated By:")}</strong> ${s(h)}</div>
          <div><strong>${e("تاريخ التقرير:","Report Date:")}</strong> ${s(w)} - ${s(f)}</div>
          <div><strong>${e("حالة النظام:","System Status:")}</strong> Active / Enforced</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${A}</div>
          <div class="kpi-label">${e("إجمالي العمليات","Total Events")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#059669;">${S}</div>
          <div class="kpi-label">${e("عمليات إنشاء","Create Operations")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#2563eb;">${E}</div>
          <div class="kpi-label">${e("عمليات تعديل وحالة","Updates & State Changes")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#dc2626;">${$}</div>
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
  `;let p=document.getElementById("audit-report-preview-modal");p||(p=document.createElement("div"),p.id="audit-report-preview-modal",p.style.position="fixed",p.style.inset="0",p.style.background="rgba(0, 0, 0, 0.7)",p.style.backdropFilter="blur(4px)",p.style.zIndex="999999",p.style.display="none",p.style.alignItems="center",p.style.justifyContent="center",p.style.padding="15px",document.body.appendChild(p)),p.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${e("معاينة التقرير الرقابي الرسمي (Audit Trail PDF Preview)","Official Audit Trail Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-audit-iframe" style="display:flex;align-items:center;gap:6px;">
            ${o("printer",14)} ${e("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-audit-print-modal">${o("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="audit-print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${s(N)}"></iframe>
      </div>
    </div>
  `,p.style.display="flex";let x;const I=()=>{p.style.display="none",p.innerHTML="",window.removeEventListener("keydown",x)};x=m=>{m.key==="Escape"&&I()},window.addEventListener("keydown",x),document.getElementById("btn-close-audit-print-modal")?.addEventListener("click",I),document.getElementById("btn-print-audit-iframe")?.addEventListener("click",()=>{const m=document.getElementById("audit-print-preview-iframe");m&&m.contentWindow&&(m.contentWindow.focus(),m.contentWindow.print())});const D=document.getElementById("audit-print-preview-iframe");D?.addEventListener("load",()=>{try{D.contentDocument?.getElementById("audit-iframe-inner-print-btn")?.addEventListener("click",()=>{D.contentWindow?.focus(),D.contentWindow?.print()})}catch{}}),O("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",entityId:`rep_audit_print_${Date.now()}`,details:{reportType:"Audit_Logs_Print_PDF",count:t.length}})}).catch(()=>{})}async function da(){try{M(e("جاري تحميل سجل التدقيق التاريخي الكامل...","Loading complete audit history..."));const a=await O("/api/audit?limit=1000");a&&a.logs&&(r.data.auditLogs=a.logs,r.auditFullHistoryLoaded=!0,renderView(),M(e(`تم جلب ${a.logs.length} عملية بنجاح.`,`Loaded ${a.logs.length} audit logs.`)))}catch(a){M(a.message||e("فشل جلب السجل التاريخي.","Failed to fetch audit history."),!0)}}function ca(){const a=r.data?.user?.id,t=j(),n=J("company"),l=J("whatsapp"),d=J("roles"),c=J("accounts"),h=J("trash"),w=J("audit"),f=J("analytics"),A=J("diagnostics"),S=J("vault"),E=[["profile",e("الملف الشخصي","Profile")],["notifications",e("الإشعارات والتنبيهات","Notifications & Alerts")],...n?[["company",b("company")]]:[],...l?[["whatsapp",e("تنبيهات واتساب","WhatsApp Alerts")]]:[],...d?[["roles",b("roles")]]:[],...c?[["accounts",b("accounts")]]:[],["security",e("الأمان","Security")],...h?[["trash",e("سلة المهملات","Trash")]]:[],...w?[["audit",b("audit")]]:[],...f?[["analytics",e("المراقبة والزيارات والأداء","Observability & Analytics")]]:[],...A?[["diagnostics",e("تشخيص الأعطال والمستخدمين","Error Logs & User Diagnostics")]]:[],...S?[["vault",e("مركز النسخ والتعافي من الكوارث","Disaster Recovery & Vault")]]:[]];E.some(([p])=>p===r.settingsSection)||(r.settingsSection=E[0]?.[0]||"profile");const $=r.data?.user||{};let T="";if(r.settingsSection==="profile"&&(T=`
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
              ${Ne($.avatarUrl)?`<img src="${s($.avatarUrl)}" alt="Avatar" loading="lazy" decoding="async" class="avatar-upload-img" data-img-fallback="sibling" /><div class="avatar-upload-fallback" style="display:none;background:${/^#[0-9a-f]{6}$/i.test($.avatarColor||"")?$.avatarColor:"#0d6269"};">${s(et($))}</div>`:`<div class="avatar-upload-fallback" style="background:${/^#[0-9a-f]{6}$/i.test($.avatarColor||"")?$.avatarColor:"#0d6269"};">${s(et($))}</div>`}
              <div class="avatar-upload-overlay">
                ${o("upload",18)}
                <span>${e("تغيير","Change")}</span>
              </div>
            </div>
          </label>
          <div class="profile-avatar-meta">
            <h3 class="profile-user-name">${s(e($.name,$.nameEn||$.name))}</h3>
            <p class="profile-user-role" style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;"><span>${s(e($.jobTitleAr||"",$.jobTitleEn||$.jobTitleAr||""))}</span><span class="status-badge done">${s(re($))}</span></p>
            <div class="profile-upload-actions">
              <input type="file" id="user-avatar-file-input" accept="image/jpeg,image/png,image/webp" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="user-avatar-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${o("upload",14)} ${e("رفع صورة جديدة","Upload new avatar")}
              </label>
              <span class="upload-hint">${e("يدعم JPG, PNG, WebP (حد أقصى 2MB)","Supports JPG, PNG, WebP (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-profile">
          <div class="form-grid">
            <div class="field">
              <label>${b("nameAr")}</label>
              <input name="name" value="${s($.name||"")}" required />
            </div>
            <div class="field">
              <label>${b("nameEn")}</label>
              <input name="nameEn" value="${s($.nameEn||"")}" />
            </div>
            <div class="field full">
              <label>${b("jobTitle")}</label>
              <input name="jobTitleAr" value="${s($.jobTitleAr||"")}" />
            </div>
            <div class="field full">
              <label>${b("email")}</label>
              <input value="${s($.email||"")}" disabled style="background:var(--surface-soft);cursor:not-allowed;" />
            </div>
            <div class="field full">
              <label>${e("رقم الواتساب للتنبيهات الفردية","WhatsApp Phone for Alerts")}</label>
              <input type="tel" name="phone" dir="ltr" value="${s($.phone||$.customFields?.phone||"")}" placeholder="${e("مثال: +966501234567","e.g. +966501234567")}" pattern="^\\+?[0-9]{7,16}$" />
              <small class="field-hint">${e("أدخل رقم هاتفك مع مفتاح الدولة لاستلام تنبيهات المهام والمخططات المسندة إليك مباشرة على الواتساب.","Enter your phone number with country code to receive alerts for assigned tasks and drawings directly on WhatsApp.")}</small>
            </div>
            <div class="field full">
              <label for="settings-calendar-system">${e("نظام التقويم المفضل في المنصة","Preferred Calendar System")}</label>
              <select id="settings-calendar-system" name="calendarSystem">
                <option value="gregorian" ${Ze()==="gregorian"?"selected":""}>${e("التقويم الميلادي (Gregorian) — اليوم / الشهر / السنة","Gregorian Calendar — Day / Month / Year")}</option>
                <option value="hijri" ${Ze()==="hijri"?"selected":""}>${e("التقويم الهجري (أم القرى) — اليوم / الشهر / السنة","Hijri Calendar (Umm al-Qura) — Day / Month / Year")}</option>
              </select>
              <small class="field-hint">${e("يحدد صيغة عرض التواريخ في سجل العمليات، الجداول، وإحصائيات المشاريع في حسابك.","Sets the date format across audit logs, tables, and project analytics in your account.")}</small>
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${b("save")}</button>
          </div>
        </form>
      </section>
    `),r.settingsSection==="company"&&(t||L("manage_settings"))){const p=r.data?.company||{};T=`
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
              ${Ne(p.logoUrl)?`<img src="${s(p.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="logo-upload-img" data-img-fallback="sibling" /><span class="brand-mark" style="display:none;">${o("building",24)}</span>`:`<span class="brand-mark">${o("building",24)}</span>`}
              <div class="logo-upload-overlay">
                ${o("upload",16)}
                <span>${e("تعديل","Edit")}</span>
              </div>
            </div>
          </label>
          <div class="company-preview-meta">
            <strong class="company-name">${s(p.name||"DARC Design Team")}</strong>
            <span class="company-sub">${e("العربية افتراضيًا · دعم الإنجليزية · توقيت الرياض","Arabic default · English support · Riyadh timezone")}</span>
            <div class="company-upload-actions">
              <input type="file" id="company-logo-file-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);border:0;opacity:0;pointer-events:none;" />
              <label for="company-logo-file-input" class="btn btn-soft btn-sm" role="button" tabindex="0" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
                ${o("upload",14)} ${e("رفع وتعديل الشعار","Upload & Change Logo")}
              </label>
              <span class="upload-hint">${e("يدعم PNG, SVG, JPG (حد أقصى 2MB)","Supports PNG, SVG, JPG (Max 2MB)")}</span>
            </div>
          </div>
        </div>

        <form data-action="update-company" class="company-form">
          <div class="form-grid">
            <div class="field">
              <label for="company-name-ar">${b("nameAr")}</label>
              <input id="company-name-ar" name="nameAr" value="${s(p.nameAr||"")}" required />
            </div>
            <div class="field">
              <label for="company-name-en">${b("nameEn")}</label>
              <input id="company-name-en" name="nameEn" value="${s(p.nameEn||"")}" />
            </div>
            <div class="field full">
              <label for="company-email-status">${b("emailStatus")}</label>
              <input id="company-email-status" value="${s(r.data?.emailConfigured?b("emailConfigured"):b("emailNotConfigured"))}" disabled />
            </div>
          </div>
          <div class="form-actions" style="margin-top:20px;">
            <button type="submit" class="btn btn-primary">${b("save")}</button>
          </div>
        </form>
        <div class="login-demo" style="margin-top:16px;">${o("info",16)}<span>${b("emailInfo")}</span></div>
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
    `}if(r.settingsSection==="security"&&(T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الأمان","Security")}</h2>
            <p>${e("تغيير كلمة المرور أو تسجيل الخروج من كافة الأجهزة.","Change your password or sign out from all devices.")}</p>
          </div>
        </div>
        ${St(),kt(!1),""}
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
                ${o("shield",16)}
                <span>${e("الأجهزة النشطة وتسجيلات الدخول الأخيرة","Recent Devices & Active Sessions")}</span>
                <span class="security-devices-count" id="security-devices-count">${Array.isArray(P?.devices)?P.devices.length:0}</span>
              </h3>
              <p class="security-devices-sub">
                ${e("الأجهزة التي سجّلت الدخول فعلياً إلى حسابك، مع المتصفح ونظام التشغيل والموقع التقريبي.","Verified devices that signed into your account, with OS, browser, masked IP, and last activity.")}
              </p>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-action="refresh-auth-devices">
              ${o("refresh",13)} ${e("تحديث الأجهزة","Refresh")}
            </button>
          </div>
          <div id="security-recent-devices-container">
            ${Ee(P,!P)}
          </div>
        </div>
        <hr style="margin:28px 0;border:0;border-top:1px solid var(--line)">
        ${j()&&!F()?`
        <div style="margin-bottom:28px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="font-size:15px;margin:0 0 4px;display:flex;align-items:center;gap:6px;">
                ${o("lock",16)}
                <span>${e("مفاتيح المرور (Apple Passkeys / Touch ID)","Apple Passkeys / Biometric Auth")}</span>
              </h3>
              <p style="color:var(--muted);font-size:12px;margin:0;">
                ${e("تسجيل دخول فوري أو تحقق ثنائي (2FA) لحسابك الإداري عبر Face ID / Touch ID / iCloud Keychain.","Passwordless sign-in or 2FA for your admin account via Face ID / Touch ID / iCloud Keychain.")}
              </p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-action="register-admin-passkey">
              ${o("plus",14)} ${e("إضافة Apple Passkey","Add Apple Passkey")}
            </button>
          </div>
          ${Array.isArray(r._adminPasskeys)?r._adminPasskeys.length>0?`
              <div style="display:grid;gap:10px;margin-bottom:14px;">
                ${r._adminPasskeys.map(p=>`
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--surface);">
                    <div>
                      <div style="font-weight:700;font-size:13px;color:var(--ink);">${s(p.name||"Apple Passkey")}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">
                        ${e("أُضيف:","Added:")} ${p.createdAt?$e(p.createdAt):"-"}
                        ${p.lastUsedAt?` · ${e("آخر استخدام:","Last used:")} ${$e(p.lastUsedAt)}`:""}
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm" style="color:var(--red);" data-action="delete-admin-passkey" data-cred-id="${s(p.id)}">
                      ${o("trash",14)} ${e("حذف","Remove")}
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
    `),r.settingsSection==="notifications"){setTimeout(()=>{At(!1)},0);const p=jt(),x=Ut()&&!Bt(),I=p==="granted",D=p==="denied",m=wt(),y=!x&&I&&m,_=x?e("مدعومة عبر إضافة التطبيق للشاشة الرئيسية (PWA)","Supported via Add to Home Screen (PWA)"):D?e("محظورة من إعدادات المتصفح — اسمح بها من أيقونة القفل بشريط العنوان","Blocked in browser settings — allow via the lock icon in your address bar"):y?e("مفعّلة وتستقبل التنبيهات الفورية على هذا المتصفح","Active and receiving alerts on this browser"):I?e("متوقفة مؤقتاً على هذا الجهاز — فعّل المفتاح لاستئناف التنبيهات","Paused on this device — turn on the switch to resume alerts"):e("متوقفة — فعّل المفتاح لطلب صلاحية إشعارات المتصفح","Off — toggle on to enable browser notifications");T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${e("الإشعارات والتنبيهات","Notifications & Alerts")}</h2>
            <p>${e("تخصيص قنوات وصول التنبيهات الفورية وإشعارات المتصفح لسطح المكتب والهواتف الذكية.","Configure real-time notification channels and alerts for desktop and mobile.")}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="send-test-notification">
            ${o("bell",14)} ${e("إرسال إشعار تجريبي فوري","Send Test Notification")}
          </button>
        </div>

        <div class="settings-notif-stack">
          <!-- 1. Browser Web Notifications Card with Interactive Toggle Switch -->
          <div class="settings-notif-card">
            <div class="settings-notif-info">
              <span class="attention-icon ${y?"teal":D?"red":"blue"}">
                ${o("bell",16)}
              </span>
              <div class="settings-notif-copy">
                <strong class="settings-notif-title">
                  ${e("إشعارات سطح المكتب والمتصفح والجوال (Web Alerts)","Desktop & Mobile Web Notifications")}
                </strong>
                <p class="settings-notif-desc">
                  ${e("تسمح للموقع بإرسال تنبيهات فورية للنظام حتى عندما يكون المتصفح في الخلفية أو شاشة الهاتف مغلقة.","Allows the platform to deliver native system notifications even when the browser is in the background or screen locked.")}
                </p>
                <div class="settings-notif-state ${y?"is-on":D?"is-blocked":"is-off"}">
                  ${y?o("check",12):D?o("close",12):o("info",12)}
                  <span>${s(_)}</span>
                </div>
              </div>
            </div>
            <div class="settings-notif-controls">
              ${y?`
                <button type="button" class="btn btn-ghost btn-sm" data-action="test-browser-notification" style="color:var(--teal);">
                  ${o("bell",13)} ${e("تجربة","Test")}
                </button>
              `:x?`
                <button type="button" class="btn btn-soft btn-sm" data-action="show-ios-notification-guide">
                  ${o("info",13)} ${e("دليل iPhone","iPhone Guide")}
                </button>
              `:""}
              <label class="darc-toggle-switch ${D?"is-disabled":""}" title="${e("تفعيل أو إيقاف إشعارات هذا المتصفح","Toggle browser notifications on or off")}">
                <input
                  type="checkbox"
                  id="browser-notifications-toggle"
                  data-action="toggle-browser-notifications"
                  ${y?"checked":""}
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
                ${o("volume",16)}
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
                ${o("volume",14)} ${e("استمع للنغمة","Play Chime")}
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
                ${o("refresh",13)} ${e("فحص الاتصال","Recheck")}
              </button>
            </div>
            <div class="settings-channels-grid" id="settings-channels-matrix">
              ${Ae(U,!U)}
            </div>
          </div>
        </div>
      </section>
    `}if(r.settingsSection==="accounts"&&c){const p=j()||L("view_user_activity"),x=j()||L("manage_users"),I=j()||L("manage_existing_account_permissions")||L("manage_users"),D=j()&&!F();let m=r.data?.users||[];a!=="usr_ahmad"&&(m=m.filter(y=>y.id!=="usr_ahmad")),T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("accounts")}</h2>
            <p>${e("الحسابات الحالية وصلاحية كل عضو. يمكنك إضافة أو تعديل أو تعطيل الحسابات من هنا.","Current accounts and each member’s access. Add, edit, or deactivate them here.")}</p>
          </div>
          ${x?`<button class="btn btn-primary btn-sm" data-action="new-user">${o("plus",14)} ${b("addMember")}</button>`:""}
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
                ${p?`<th>${e("آخر ظهور ونشاط","Last Seen & Activity")}</th>`:""}
                ${I?"<th></th>":""}
              </tr>
            </thead>
            <tbody>
              ${m.map(y=>{const _=y.id==="usr_ahmad",i=y.phone||y.customFields?.phone||"";return`
                  <tr>
                    <td>
                      <div class="team-member">
                        ${Me(y)}
                        <div class="team-member-copy">
                          <strong>${s(e(y.name,y.nameEn||y.name))}</strong>
                          <span>${s(e(y.jobTitleAr||(_?"المبرمج / مدير النظام":""),y.jobTitleEn||y.jobTitleAr||""))}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      ${_?`<span class="stealth-dev-badge">${o("shield",12)} ${e("مدير ومطور النظام","Super Admin & Dev")}</span>`:s(re(y))}
                    </td>
                    <td class="team-email-cell">
                      ${y.email?`<span dir="ltr">${s(y.email)}</span>`:`<span style="color:var(--muted)">${b("noEmail")}</span>`}
                    </td>
                    <td class="team-phone-cell">
                      ${i?`<span class="team-phone-pill" dir="ltr">${o("phone",12)}<span>${s(i)}</span></span>`:`<span class="team-phone-empty">${e("غير مسجل","Not set")}</span>`}
                    </td>
                    <td>
                      <span class="status-badge ${y.status==="active"?"done":"not_started"}">${y.status==="active"?b("activeAccount"):b("pendingAccount")}</span>
                    </td>
                    ${p?`
                      <td>
                        ${Et(y)}
                      </td>
                    `:""}
                    ${I?`
                      <td>
                        <div class="role-actions">
                          ${(()=>{const u=["admin","owner","superadmin"].includes(y.roleId)||_,g=y.id===r.data?.user?.id,k=j()||!u&&!g;return _?k?`<button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${s(y.id)}">${b("edit")}</button>`:"":`
                              ${k?`<button class="btn btn-soft btn-sm" data-action="open-user" data-user-id="${s(y.id)}">${b("edit")}</button>`:""}
                              ${x&&!g&&k?`
                                <button class="btn btn-soft btn-sm" data-action="force-password-user" data-user-id="${s(y.id)}" title="${y.status==="pending"?e("تفعيل الحساب يدوياً","Activate manually"):e("تغيير كلمة المرور","Change password")}">${o(y.status==="pending"?"check":"settings",13)}</button>
                                ${D?`<button class="btn btn-soft btn-sm" data-action="impersonate-user" data-user-id="${s(y.id)}" title="${e("دخول كـ هذا الحساب","Impersonate this account")}">${o("user",13)}</button>`:""}
                                ${y.email?`<button class="btn btn-ghost btn-sm" data-action="invite-user" data-user-id="${s(y.id)}">${o("send",13)}</button>`:""}
                                <button class="btn btn-danger btn-sm" data-action="deactivate-user" data-user-id="${s(y.id)}">${o("trash",13)}</button>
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
    `}if(r.settingsSection==="roles"&&(t||L("manage_roles"))&&(T=`
      <section class="setting-section">
        <div class="panel-head">
          <div>
            <h2>${b("roles")}</h2>
            <p>${e("إدارة الأدوار وصلاحيات الوصول للنظام.","Manage roles and access permissions across the system.")}</p>
          </div>
          ${t||L("manage_roles")?`<button class="btn btn-primary btn-sm" data-action="new-role">${o("plus",14)} ${b("addRole")}</button>`:""}
        </div>
        <div class="role-list">
          ${(r.data?.roles||[]).map(p=>`
            <div class="role-row">
              <div class="role-copy">
                <div class="role-title-row">
                  <strong class="role-name">${s(e(p.nameAr,p.nameEn))}</strong>
                  ${p.builtIn?`<span class="role-system-badge">${o("shield",11)} ${b("builtIn")}</span>`:""}
                </div>
                <p class="role-desc">${s(e(p.descriptionAr,p.descriptionEn))}</p>
                <div class="role-meta">${(p.permissions||[]).includes("*")?e("صلاحية كاملة","Full access"):`${(p.permissions||[]).length} ${b("permissionCount")}`}</div>
              </div>
              <div class="role-actions">
                ${t||!["admin","owner","superadmin"].includes(p.id)&&p.id!==r.data?.user?.roleId&&!(p.permissions||[]).includes("*")?`<button class="btn btn-soft btn-sm" data-action="open-role" data-role-id="${s(p.id)}">${o("edit",13)} ${b("edit")}</button>`:""}
                ${!p.builtIn&&(t||!["admin","owner","superadmin"].includes(p.id)&&p.id!==r.data?.user?.roleId&&!(p.permissions||[]).includes("*"))?`<button class="btn btn-danger btn-sm" data-action="delete-role" data-role-id="${s(p.id)}">${o("trash",13)}</button>`:""}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `),r.settingsSection==="trash"&&h){if(!r.trash&&typeof sessionStorage<"u")try{const u=sessionStorage.getItem("darc_trash_cache");u&&(r.trash=JSON.parse(u))}catch{}!r.trashLoaded&&!r._trashFetching&&(r._trashFetching=!0,O("/api/trash").then(u=>{r.trash=Array.isArray(u)?u:u.trash||[...(u.projects||[]).map(g=>({...g,type:"project"})),...(u.tasks||[]).map(g=>({...g,type:"task"})),...(u.documents||[]).map(g=>({...g,type:"document"}))],r.trashLoaded=!0,r._trashFetching=!1;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(r.trash))}catch{}typeof window.renderView=="function"&&window.renderView()}).catch(u=>{r._trashFetching=!1,console.error("[Trash fetch error]",u)}));const p=r.trash||[],x=r.trashFilter||"all",I=(r.trashQuery||"").trim().toLowerCase(),D=p.filter(u=>{if(x!=="all"&&u.type!==x)return!1;if(!I)return!0;const g=(e(u.nameAr||u.titleAr,u.nameEn||u.titleEn)||u.name||u.title||u.originalName||"").toLowerCase(),k=(u.code||u.projectCode||"").toLowerCase(),v=(u.projectNameAr||u.projectNameEn||"").toLowerCase();return g.includes(I)||k.includes(I)||v.includes(I)}),m=p.filter(u=>u.type==="project").length,y=p.filter(u=>u.type==="task").length,_=p.filter(u=>u.type==="document").length,i=p.length?`
      <div class="trash-notice-banner">
        <div class="trash-notice-icon">${o("info",16)}</div>
        <div class="trash-notice-text">
          <strong>${e("سلة المحذوفات المركزية المحمية","Central Protected Trash Bin")}</strong>
          <p>${e("تحتفظ المنصة بالمشاريع والمهام والمستندات المحذوفة لمدة 30 يومًا قبل الحذف التلقائي. استعادة أي عنصر تعيده فوراً لمكانه دون فقدان أي بيانات.","Projects, tasks, and documents are retained for 30 days before permanent purging. Restoring any item recovers it immediately with full data integrity.")}</p>
        </div>
      </div>

      <div class="view-toolbar trash-filter-bar">
        <div class="trash-filter-group">
          <button type="button" class="btn btn-sm ${x==="all"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="all">
            ${o("layers",14)}
            <span>${e("الكل","All")}</span>
            <span class="badge ${x==="all"?"badge-on-primary":"badge-neutral"}">${p.length}</span>
          </button>
          <button type="button" class="btn btn-sm ${x==="project"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="project">
            ${o("building",14)}
            <span>${e("المشاريع","Projects")}</span>
            <span class="badge ${x==="project"?"badge-on-primary":"badge-neutral"}">${m}</span>
          </button>
          <button type="button" class="btn btn-sm ${x==="task"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="task">
            ${o("checklist",14)}
            <span>${e("المهام","Tasks")}</span>
            <span class="badge ${x==="task"?"badge-on-primary":"badge-neutral"}">${y}</span>
          </button>
          <button type="button" class="btn btn-sm ${x==="document"?"btn-primary":"btn-ghost"}" data-action="filter-trash" data-filter="document">
            ${o("document",14)}
            <span>${e("المستندات","Documents")}</span>
            <span class="badge ${x==="document"?"badge-on-primary":"badge-neutral"}">${_}</span>
          </button>
        </div>
        <div class="search-box search-sm trash-search-box">
          ${o("search",14)}
          <input type="search" placeholder="${e("بحث في المحذوفات...","Search deleted items...")}" value="${s(r.trashQuery||"")}" data-action="search-trash-input" />
        </div>
      </div>

      ${D.length?`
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
              ${D.map(u=>{const g=u.type==="project",k=u.type==="task",v=u.type==="document",C=e(u.nameAr||u.titleAr,u.nameEn||u.titleEn)||u.name||u.title||u.originalName||u.code||e("عنصر محذوف","Deleted item"),R=!g&&u.projectId?(r.data?.projects||[]).find(ee=>ee.id===u.projectId):null,Y=u.projectNameAr||u.projectNameEn||(R?e(R.nameAr,R.nameEn||R.nameAr):null),K=u.projectCode||R?.code,Q=v&&u.size?u.size>1048576?(u.size/1048576).toFixed(1)+" MB":Math.round(u.size/1024)+" KB":"",B=t||L("manage_trash")||u.uploaderId===a;return`
                  <tr class="trash-row">
                    <td>
                      <div class="trash-item-cell">
                        <div class="trash-item-icon ${g?"is-project":k?"is-task":"is-doc"}">
                          ${o(g?"building":k?"checklist":"document",14)}
                        </div>
                        <div>
                          <strong class="trash-item-title">${s(C)}</strong>
                          ${u.code||g?`<span class="trash-item-code">${s(u.code||u.id)}</span>`:""}
                          ${v&&Q?`<span class="trash-item-code" style="color:var(--muted);">${Q}</span>`:""}
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="type-pill ${g?"type-project":k?"type-task":"type-doc"}">
                        ${o(g?"building":k?"checklist":"document",11)}
                        ${g?e("مشروع","Project"):k?e("مهمة","Task"):e("مستند","Document")}
                      </span>
                    </td>
                    <td>
                      <span class="trash-parent-badge">
                        ${g?`<span class="mini-badge" style="background:var(--mint);color:var(--teal);">${e("مشروع رئيسي","Primary Project")}</span>`:Y?`${o("building",11)} <span>${s(Y)}${K?` (${s(K)})`:""}</span>${v&&(u.taskTitleAr||u.taskTitleEn)?` <span style="font-size:11px;color:var(--muted)">· ${s(e(u.taskTitleAr,u.taskTitleEn||u.taskTitleAr))}</span>`:""}`:'<span style="color:var(--muted)">—</span>'}
                      </span>
                    </td>
                    <td>
                      ${u.status?`<span class="status-badge ${s(u.status)}">${s(ce(u.status))}</span>`:'<span style="color:var(--muted)">—</span>'}
                    </td>
                    <td>
                      <span class="trash-date" title="${s(u.deletedAt||"")}">
                        ${$e(u.deletedAt,!0)}
                      </span>
                    </td>
                    <td style="text-align:${r.lang==="ar"?"left":"right"}">
                      <div style="display:inline-flex;align-items:center;gap:6px;">
                        <button class="btn btn-soft btn-sm restore-btn" data-action="restore-item" data-type="${s(u.type)}" data-id="${s(u.id)}" title="${e("استعادة العنصر وإعادته للعمل","Restore item to active")}">
                          ${o(r.lang==="ar"?"arrow":"arrowLeft",12)} ${e("استعادة","Restore")}
                        </button>
                        ${B?`
                          <button class="btn btn-danger btn-sm" data-action="purge-trash-item" data-type="${s(u.type)}" data-id="${s(u.id)}" title="${e("حذف العنصر نهائياً","Permanently delete item")}">
                            ${o("trash",12)} ${e("حذف نهائي","Purge")}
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
          ${o("search",22)}
          <span>${e("لا توجد نتائج تطابق بحثك في سلة المهملات.","No items match your search in trash.")}</span>
        </div>
      `}
    `:!r.trashLoaded&&!p.length?`
      <div style="padding:48px 20px;text-align:center;">
        <div style="width:32px;height:32px;margin:0 auto 14px;border:3px solid var(--line);border-top-color:var(--teal);border-radius:50%;animation:spin 0.75s linear infinite;"></div>
        <div style="font-size:14px;font-weight:700;color:var(--ink);">${e("جاري فحص واسترجاع عناصر سلة المهملات...","Loading recycle bin items...")}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${e("يتم جلب المشاريع والمهام والمستندات المحذوفة من الخادم...","Fetching deleted projects, tasks, and drawings from server...")}</div>
      </div>
    `:`
      <div class="empty">
        ${o("trash",24)}
        <span>${e("سلة المهملات فارغة، لا توجد عناصر محذوفة حالياً.","Trash is empty, no deleted items found.")}</span>
      </div>
    `;T=`
      <section class="setting-section">
        <div class="panel-head">
          <div style="flex:1;">
            <div style="display:flex;align-items:center;gap:10px;">
              <h2>${e("سلة المهملات","Recycle Bin")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${!r.trashLoaded&&!p.length?e("جاري التحميل...","Loading..."):`${p.length} ${e("عناصر","items")}`}
              </span>
            </div>
            <p>${e("استعراض واستعادة المشاريع والمهام والمستندات المحذوفة مؤقتاً، أو حذفها نهائياً.","Review, restore, or permanently purge temporarily deleted projects, tasks, and documents.")}</p>
          </div>
          ${(t||L("manage_trash"))&&p.length>0?`
            <div class="page-actions">
              <button class="btn btn-danger btn-sm" data-action="empty-trash" title="${e("حذف كافة العناصر المحذوفة نهائياً من قاعدة البيانات","Permanently erase all deleted items")}">
                ${o("trash",13)} ${e("إفراغ سلة المهملات","Empty Trash")}
              </button>
            </div>
          `:""}
        </div>
        ${i}
      </section>
    `}if(r.settingsSection==="audit"&&(t||L("view_audit_logs"))){const p=[...r.data?.auditLogs||[]].sort((g,k)=>new Date(k.createdAt).getTime()-new Date(g.createdAt).getTime()),x=r.auditFilterAction||"all",I=r.auditFilterEntity||"all",D=r.auditFilterUser||"all",m=(r.auditSearchQuery||"").trim().toLowerCase(),y=p.filter(g=>{if(x!=="all"&&g.action!==x||I!=="all"&&(g.entityType||g.entity_type)!==I||D!=="all"&&(g.userId||g.user_id||g.user?.id)!==D)return!1;if(m){const k=g.user||(g.userId?(r.data?.users||[]).find(ee=>ee.id===g.userId):null),v=(k&&e(k.name,k.nameEn||k.name)||"").toLowerCase(),{actionLabel:C,entityLabel:R}=Te(g),Y=(C||g.action||"").toLowerCase(),K=(R||g.entityType||"").toLowerCase(),Q=(g.id||g.entityId||"").toLowerCase(),B=g.details&&typeof g.details=="object"?JSON.stringify(g.details).toLowerCase():String(g.details||"").toLowerCase();if(!(v.includes(m)||Y.includes(m)||K.includes(m)||Q.includes(m)||B.includes(m)))return!1}return!0});r._lastFilteredAuditLogs=y;const _=[["all",e("كافة العمليات","All Actions")],["create",e("إنشاء جديد","Create")],["update",e("تعديل بيانات","Update")],["status_change",e("تغيير حالة","Status Change")],["delete",e("نقل للمهملات","Delete / Trash")],["restore",e("استعادة","Restore")],["purge",e("حذف نهائي","Purge")],["export_report",e("تصدير تقرير","Export Report")],["login",e("تسجيل دخول","Sign In")],["invite",e("دعوة مستخدم","Invite")]],i=[["all",e("كافة العناصر","All Entities")],["project",e("المشاريع","Projects")],["task",e("المهام","Tasks")],["document",e("المستندات","Documents")],["user",e("المستخدمين","Users")],["role",e("الأدوار والصلاحيات","Roles")],["company",e("إعدادات الشركة","Company Settings")],["report",e("التقارير","Reports")]],u=x!=="all"||I!=="all"||D!=="all"||!!m;T=`
      <section class="setting-section">
        <div class="panel-head" style="display:flex;align-items:flex-start;justify-content:space-between;gap:16px;flex-wrap:wrap;">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <h2>${b("audit")}</h2>
              <span class="mini-badge badge-neutral" style="padding:3px 9px;font-size:10px;font-weight:700;">
                ${y.length} ${e("عملية معروضة","events shown")}
              </span>
              ${u?`
                <span class="mini-badge" style="padding:3px 8px;font-size:10px;background:var(--surface-soft);color:var(--muted);border:1px solid var(--line);">
                  ${e("من أصل","out of")} ${p.length}
                </span>
              `:""}
            </div>
            <p>${e("سجل رقابي شامل يسجل هوية المنفذ بدقة، ونوع النشاط، وتاريخ وساعة التعديل بالثواني.","Comprehensive audit trail tracking user identity, activity type, and exact timestamp down to the second.")}</p>
          </div>
          <div class="page-actions" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${r.auditFullHistoryLoaded?"":`
              <button class="btn btn-ghost btn-sm" data-action="load-full-audit" title="${e("جلب الأرشيف الكامل للسجلات من السيرفر","Load complete audit archive")}">
                ${o("refresh",13)} ${e("تحميل الأرشيف الكامل","Load All History")}
              </button>
            `}
            ${t||L("view_audit_logs")&&L("export_reports")?`
              <button class="btn btn-soft btn-sm" data-action="export-audit-xls" title="${e("تصدير السجل كملف Excel منسق","Export as styled Excel file")}">
                ${o("download",13)} ${e("تصدير Excel","Export Excel")}
              </button>
              <button class="btn btn-primary btn-sm" data-action="print-audit-pdf" title="${e("معاينة وطباعة تقرير رسمي وحفظه كـ PDF","Print or save executive PDF report")}">
                ${o("printer",13)} ${e("طباعة تقرير PDF","Print / PDF")}
              </button>
            `:""}
          </div>
        </div>

        <div class="view-toolbar audit-toolbar" style="gap:10px;margin-bottom:16px;">
          <div class="search-box audit-search-box">
            ${o("search",14)}
            <input type="search" placeholder="${e("بحث فوري بالمنفذ، العملية، أو التفاصيل...","Search by actor, action, details...")}" value="${s(r.auditSearchQuery||"")}" data-action="search-audit-input" />
          </div>
          <div class="audit-toolbar-filters">
            <select class="filter-select select-compact" data-action="filter-audit-action">
              ${_.map(([g,k])=>`<option value="${g}" ${x===g?"selected":""}>${k}</option>`).join("")}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-entity">
              ${i.map(([g,k])=>`<option value="${g}" ${I===g?"selected":""}>${k}</option>`).join("")}
            </select>
            <select class="filter-select select-compact" data-action="filter-audit-user">
              <option value="all">${e("كافة المستخدمين","All Users")}</option>
              ${(r.data?.users||[]).map(g=>`<option value="${g.id}" ${D===g.id?"selected":""}>${s(e(g.name,g.nameEn||g.name))}</option>`).join("")}
            </select>
            ${u?`
              <button class="btn btn-ghost btn-sm audit-clear-btn" data-action="reset-audit-filters" title="${e("إعادة تعيين الفلاتر","Reset filters")}">
                ${e("إلغاء التصفية","Clear")}
              </button>
            `:""}
          </div>
        </div>

        ${y.length?`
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
                ${y.map(g=>{const k=g.user||(g.userId?(r.data?.users||[]).find(ee=>ee.id===g.userId):null),v=k?e(k.name,k.nameEn||k.name):e("النظام","System"),C=k?re(k):e("تلقائي","Automated"),R=Ye(g.createdAt),{badgeClass:Y,actionLabel:K,entityLabel:Q,detailHtml:B}=Te(g);return`
                    <tr style="border-bottom:1px solid var(--line);transition:background 0.15s ease;">
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:flex;align-items:center;gap:10px;">
                          ${Me(k)}
                          <div>
                            <div style="font-size:12.5px;font-weight:700;color:var(--ink);">${s(v)}</div>
                            <div style="font-size:10.5px;color:var(--muted);">${s(C)}</div>
                          </div>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span class="badge ${Y}" style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;">
                            ${s(K)}
                          </span>
                          <span style="font-size:11.5px;font-weight:600;color:var(--ink-soft);">${s(Q)}</span>
                        </div>
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;color:var(--ink);font-size:12px;">
                        ${B}
                      </td>
                      <td style="padding:12px 14px;vertical-align:middle;text-align:${r.lang==="ar"?"left":"right"};white-space:nowrap;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${s(R.date)}</div>
                        <div style="font-size:11px;color:var(--muted);font-family:monospace;margin-top:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${o("clock",11)}
                          <span>${s(R.time)}</span>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `:`
          <div class="empty">
            ${o(u?"search":"checklist",24)}
            <span>${u?e("لا توجد عمليات تطابق معايير التصفية المحددة.","No audit logs match the selected filter criteria."):e("لا توجد عمليات مسجلة حتى الآن.","No audit logs recorded yet.")}</span>
            ${u?`
              <button class="btn btn-soft btn-sm" data-action="reset-audit-filters" style="margin-top:10px;">
                ${e("إعادة تعيين الفلاتر","Reset filters")}
              </button>
            `:""}
          </div>
        `}
      </section>
    `}if(r.settingsSection==="analytics"&&f&&(T=ct()),r.settingsSection==="diagnostics"&&A&&(T=ft()),r.settingsSection==="vault"&&S&&(T=yt(),requestAnimationFrame(()=>{pe()})),r.settingsSection==="whatsapp"&&l){const p=F(),x=r.data?.company?.customFields?.whatsapp||r.data?.company?.custom_fields?.whatsapp||{};T=`
      <section class="setting-section">
        ${p?`
          <div class="demo-whatsapp-banner" style="background:rgba(13,98,105,0.08);border:1px solid rgba(13,98,105,0.25);border-radius:10px;padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:12px;">
            <span style="color:var(--teal);display:flex;align-items:center;">${o("shield",22)}</span>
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
                <span style="display:inline-flex;align-items:center;gap:6px;">${o("megaphone",13)} ${e("عند المنشن الجماعي (@all / @الكل): إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة حتى المدير","When collective mention (@all / @everyone): send direct alert to all project members and managers")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="sendGroupBroadcast" ${x.sendGroupBroadcast?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${o("users",13)} ${e("إرسال نسخة لقروب الواتساب العام (في حال إدخال كود القروب في الحقل أعلاه)","Send a copy to the WhatsApp Group (if Group JID is set above)")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnBlocked" ${x.notifyOnBlocked!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${o("warning",13)} ${e("عند تعليق مهمة هندسية (Task Blocked) لتنبيه الموقع فوراً","When a task is blocked to alert field engineers instantly")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnApproval" ${x.notifyOnApproval!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${o("search",13)} ${e("عند إحالة مهمة للمراجعة والاعتماد (Review / Approval)","When a deliverable is submitted for review & approval")}</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--ink);cursor:pointer;">
                <input type="checkbox" name="notifyOnDrawing" ${x.notifyOnDrawing!==!1?"checked":""} />
                <span style="display:inline-flex;align-items:center;gap:6px;">${o("compass",13)} ${e("عند اعتماد أو رفع مخطط معماري أو إنشائي جديد (New Drawing)","When an architectural or structural drawing is approved/uploaded")}</span>
              </label>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:10px;">
            <button type="submit" class="btn btn-primary" style="display:inline-flex;align-items:center;gap:7px;">
              ${o("check",14)} <span>${e("حفظ إعدادات واتساب","Save WhatsApp Settings")}</span>
            </button>
            <button type="button" class="btn btn-soft" data-action="test-whatsapp" style="display:inline-flex;align-items:center;gap:7px;">
              <span>${o("phone",13)}</span> <span>${e("إرسال تنبيه تجريبي للواتساب","Send Test WhatsApp Alert")}</span>
            </button>
          </div>
        </form>
      </section>
    `}const N=t||L("manage_settings")||L("manage_roles")||L("manage_users")||L("manage_trash")||L("view_audit_logs");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${N?e("تحكم مركزي","CENTRAL CONTROL"):e("الملف الشخصي","USER PROFILE")}</p>
        <h1>${N?b("settings"):e("الملف الشخصي والأمان","Profile & Security")}</h1>
        <p>${N?e("إدارة إعدادات الشركة والحسابات والأدوار والنظام.","Manage workspace, accounts, roles, and settings."):e("إدارة معلومات حسابك وكلمة المرور وصورتك الشخصية.","Manage your account info, password, and personal avatar.")}</p>
      </div>
      <div class="page-actions">
        <span class="status-badge done">${o(t?"shield":"user",13)} ${s(re($))}</span>
      </div>
    </div>
    <div class="settings-layout">
      <aside class="settings-nav">
        ${E.map(([p,x])=>`<button class="${r.settingsSection===p?"active":""}" data-action="settings-section" data-section="${p}">${x}</button>`).join("")}
      </aside>
      <div class="settings-content">${T}</div>
    </div>
  `}var Tt=[{id:"view_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض المشاريع",nameEn:"View Projects"},{id:"view_all_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"عرض كافة مشاريع المنظمة",nameEn:"View All Organization Projects"},{id:"manage_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة كافة مشاريع المنظمة",nameEn:"Manage All Organization Projects"},{id:"create_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إنشاء مشاريع جديدة",nameEn:"Create Projects"},{id:"edit_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"تعديل بيانات ومراحل المشاريع",nameEn:"Edit Projects"},{id:"delete_projects",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"حذف المشاريع",nameEn:"Delete Projects"},{id:"manage_project_members",category:"projects",categoryAr:"المشاريع والفرق",categoryEn:"Projects & Teams",nameAr:"إدارة وتعيين أعضاء المشروع",nameEn:"Manage Project Members"},{id:"create_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إنشاء المهام والمخرجات",nameEn:"Create Tasks"},{id:"edit_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"تعديل تفاصيل وحالة المهام",nameEn:"Edit Tasks"},{id:"delete_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"حذف المهام",nameEn:"Delete Tasks"},{id:"assign_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إسناد وتوزيع المهام للمنفذين",nameEn:"Assign Tasks"},{id:"review_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"مراجعة المخرجات الهندسية",nameEn:"Review Deliverables"},{id:"approve_tasks",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"اعتماد وتوقيع المخرجات الهندسية",nameEn:"Approve Deliverables"},{id:"manage_reminders",category:"tasks",categoryAr:"المهام والتنفيذ",categoryEn:"Tasks & Execution",nameAr:"إدارة التذكيرات والمتابعات",nameEn:"Manage Reminders"},{id:"upload_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"رفع وإدارة المخططات والمستندات",nameEn:"Upload Documents"},{id:"delete_documents",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"حذف المخططات والمستندات",nameEn:"Delete Documents"},{id:"manage_templates",category:"documents",categoryAr:"المخططات والمكتبة القياسية",categoryEn:"Drawings & Deliverables Library",nameAr:"إدارة مكتبة القوالب والمخرجات القياسية",nameEn:"Manage Templates Library"},{id:"view_dashboard",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض لوحة التحكم والمؤشرات",nameEn:"View Dashboard"},{id:"view_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"عرض صفحة التقارير والمؤشرات",nameEn:"View Reports"},{id:"export_reports",category:"reports",categoryAr:"المؤشرات والتقارير",categoryEn:"Analytics & Reports",nameAr:"تصدير التقارير (Excel)",nameEn:"Export Reports (Excel)"},{id:"manage_users",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة ودعوة وتفعيل حسابات المستخدمين",nameEn:"Manage Users"},{id:"manage_existing_account_permissions",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"تعديل أدوار وصلاحيات الحسابات الموجودة",nameEn:"Manage Existing Account Permissions"},{id:"view_user_activity",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"متابعة أوقات دخول ونشاط المستخدمين",nameEn:"View User Logins & Activity Timestamps"},{id:"manage_roles",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إنشاء وتعديل الأدوار والصلاحيات",nameEn:"Manage Roles & Permissions"},{id:"manage_settings",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة إعدادات النظام والشركة ومساحة العمل",nameEn:"Manage Company & Settings"},{id:"manage_trash",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"إدارة واستعادة سلة المهملات",nameEn:"Manage Trash"},{id:"view_audit_logs",category:"admin",categoryAr:"النظام والأمان",categoryEn:"Administration & Governance",nameAr:"استعراض سجل الرقابة والعمليات الأمنية",nameEn:"View Audit Logs"}];function pa(a=null){const t=r.data?.permissionsCatalog&&r.data.permissionsCatalog.length>=10?r.data.permissionsCatalog:Tt,n=new Map;t.forEach(A=>{const S=A.category||"general",E=e(A.categoryAr||S,A.categoryEn||S);n.has(S)||n.set(S,{name:E,items:[]}),n.get(S).items.push(A)});const l=a?.id==="admin"||a?.permissions&&a.permissions.includes("*"),d=j(),c=Array.from(n.entries()).map(([A,S])=>{const E=S.items.map($=>{const T=$.id||$.key,N=e($.nameAr||$.ar,$.nameEn||$.en||T),p=Pt[T],x=Array.isArray(p)?p.some(y=>a?.permissions?.includes(y)):!!(p&&a?.permissions?.includes(p)),I=l||!!(a?.permissions&&(a.permissions.includes(T)||x)),D=d||L(T),m=l||!D?"disabled":"";return`
        <label class="permission-option" style="cursor:${m?"default":"pointer"};${!D&&!l?"opacity:0.55;":""}">
          <input type="checkbox" name="permissions" value="${s(T)}" ${I?"checked":""} ${m} />
          <span style="font-weight:500;">${s(N)}</span>
        </label>
      `}).join("");return`
      <div class="permission-category-group" style="margin-bottom:12px;">
        <div style="font-size:11.5px;font-weight:700;color:var(--teal);margin-bottom:6px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);padding-bottom:3px;">
          <span>${s(S.name)}</span>
          <span style="font-size:10px;font-weight:normal;color:var(--muted);">(${S.items.length})</span>
        </div>
        <div class="permission-grid" style="grid-template-columns:repeat(auto-fit, minmax(210px, 1fr));gap:6px;max-height:none;">
          ${E}
        </div>
      </div>
    `}).join(""),h=l?"":`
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
        ${h}
        <div style="max-height:360px;overflow-y:auto;padding-inline-end:4px;border:1px solid var(--line);border-radius:10px;padding:12px;background:var(--surface-soft);">
          ${c}
        </div>
      `}
      <div class="modal-actions" style="margin-top:18px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${b("cancel")}</button>
        <button type="submit" class="btn btn-primary">${o("check",14)} ${a?b("save"):b("create")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=Ve(a?e("تعديل الدور والصلاحيات","Edit role & permissions"):b("addRole"),e("تحديد الصلاحيات الدقيقة لهذا الدور ومجالات الوصول في النظام.","Define granular permissions and workspace access levels for this role."),w,"role","modal-lg");const f=document.getElementById("modal-root");if(f){const A=f.querySelector("#btn-perm-select-all"),S=f.querySelector("#btn-perm-deselect-all");A&&A.addEventListener("click",()=>{f.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(E=>E.checked=!0)}),S&&S.addEventListener("click",()=>{f.querySelectorAll('input[name="permissions"]:not(:disabled)').forEach(E=>E.checked=!1)})}}function ua(a=null){if(a?.id==="usr_ahmad"&&r.data?.user?.id!=="usr_ahmad")return M(e("لا يمكن تعديل حساب مدير ومطور النظام.","System Developer account is protected."),!0);if(!a&&!j()&&!L("manage_users"))return M(b("adminOnly"),!0);const t=!j()&&!L("manage_users"),n=t?"disabled":"",l=t||a&&!j()?"disabled":"",d=new Set(r.data?.role?.permissions||[]),c=j()||d.has("*"),h=(r.data?.roles||[]).filter(f=>{if(c||a&&f.id===a.roleId)return!0;if(["admin","owner","superadmin"].includes(f.id))return!1;const A=Array.isArray(f.permissions)?f.permissions:[];return A.includes("*")?!1:A.every(S=>L(S))}),w=`<form id="user-form" data-user-id="${s(a?.id||"")}" data-permission-only="${t}"><div class="form-grid"><div class="field full"><label>${b("nameAr")}</label><input name="name" value="${s(a?.name||"")}" ${n} required /></div><div class="field"><label>${b("jobTitle")}</label><input name="jobTitleAr" value="${s(a?.jobTitleAr||"")}" ${n} /></div><div class="field"><label>${b("email")}</label><input name="email" type="email" value="${s(a?.email||"")}" placeholder="name@darc.com" ${l} /></div><div class="field"><label>${e("رقم الواتساب للتنبيهات","WhatsApp Phone")}</label><input name="phone" type="tel" dir="ltr" value="${s(a?.phone||a?.customFields?.phone||"")}" placeholder="${e("مثال: +966501234567","e.g. +966501234567")}" pattern="^\\+?[0-9]{7,16}$" ${n} /></div><div class="field"><label>${b("role")}</label><select name="roleId">${h.map(f=>`<option value="${s(f.id)}" ${a?.roleId===f.id?"selected":""}>${s(e(f.nameAr,f.nameEn))}</option>`).join("")}</select></div></div><div class="field-hint">${t?e("يمكنك هنا تغيير دور الحساب الموجود فقط. إدارة الاسم والبريد والحذف وإضافة الحسابات محصورة بأحمد مدير النظام.","Here you can change the role of an existing account only. Names, email, deletion, and account creation remain restricted to Ahmed, the system administrator."):e("إذا تركت البريد فارغًا يبقى الحساب مسجلًا داخل الفريق بانتظار دعوة. عند إضافة بريد يمكنك إرسال دعوة من قائمة الحسابات.","If email is left blank, the member remains in the team directory awaiting an invite. Add an email to send an invitation from Accounts.")}</div><div class="modal-actions"><button type="button" class="btn btn-ghost" data-action="close-modal">${b("cancel")}</button><button type="submit" class="btn btn-primary">${o("check",14)} ${a?t?e("حفظ الصلاحية","Save permission"):b("save"):b("create")}</button></div></form>`;document.getElementById("modal-root").innerHTML=Ve(a?t?e("تعديل صلاحية الحساب","Change account permission"):e("تعديل حساب العضو","Edit member account"):b("addMember"),e("الصلاحية تحدد ما يستطيع العضو رؤيته وتعديله داخل المشاريع.","The role defines what this member can see and change across projects."),w,"user")}export{fa as i,ya as n,ba as r,ha as t};
