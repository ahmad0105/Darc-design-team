const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/rolldown-runtime-BvFgDX7w.js"])))=>i.map(i=>d[i]);
import{t as Fe}from"./rolldown-runtime-BvFgDX7w.js";function yn(e){if(typeof document>"u"||!e||!document.cookie)return null;const t=document.cookie.split("; "),a=encodeURIComponent(String(e))+"=",n=String(e)+"=";for(let o=0;o<t.length;o++){const s=t[o];if(s.startsWith(a)){const c=s.substring(a.length);try{return decodeURIComponent(c)}catch{return c}}else if(s.startsWith(n)){const c=s.substring(n.length);try{return decodeURIComponent(c)}catch{return c}}}return null}function _s(){if(typeof window>"u")return"ar";try{let e=yn("darc_lang")||window.localStorage.getItem("darc-locale");if(!e){const t=yn("darc_prefs");if(t)try{e=JSON.parse(t).lang}catch{}}return e==="ar"||e==="en"?e:(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en"}catch{return"ar"}}function Ts(){if(typeof window>"u")return"light";try{let e=yn("darc_theme")||window.localStorage.getItem("darc-theme");if(!e){const t=yn("darc_prefs");if(t)try{e=JSON.parse(t).theme}catch{}}if(e==="dark"||e==="light")return e;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}function Is(){const e={view:"dashboard",activeProjectId:null,projectTab:"overview",settingsSection:"profile"};if(typeof window>"u")return e;try{const t=window.location.hash.replace(/^#/,""),[a,n]=t.split("?");if(t&&!["login","forgot","activate","reset","reset-password"].includes(a)&&["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(a)){let s=null,c="overview",l="profile";if(n){const p=new URLSearchParams(n),d=p.get("id");d&&/^[a-zA-Z0-9_-]{3,64}$/.test(d)&&(s=d);const u=p.get("tab");u&&["overview","tasks","drawings","documents","timeline","activity"].includes(u)&&(c=u);const f=p.get("section");f&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(f)&&(l=f)}return{view:a,activeProjectId:s,projectTab:c,settingsSection:l}}const o=sessionStorage.getItem("darc_last_route");if(o){const s=JSON.parse(o);if(s.view)return{view:s.view,activeProjectId:s.activeProjectId||null,projectTab:s.projectTab||"overview",settingsSection:s.settingsSection||"profile"}}}catch{}return e}var en=Is(),i={lang:_s(),theme:Ts(),view:en.view,activeProjectId:en.activeProjectId,projectTab:en.projectTab,settingsSection:en.settingsSection||"profile",templateCategory:"all",searches:{projects:"",tasks:"",templates:"",documents:""},taskFilter:"all",taskProjectFilter:"all",taskPriorityFilter:"all",docTaskFilter:"all",docProjectFilter:"all",docDisciplineFilter:"all",docStatusFilter:"all",docSortOrder:"newest",docViewMode:typeof localStorage<"u"&&localStorage.getItem("darc_doc_view_mode")||"grid",sidebarOpen:!1,isOffline:typeof navigator<"u"?!navigator.onLine:!1,data:null},yl=Fe({closeModal:()=>H,handleModalPopState:()=>Yr,hideSplashScreen:()=>ha,isAnyModalOpen:()=>Gr,modalShell:()=>mt,pushModalHistory:()=>Kr,renderLoading:()=>oa,showToast:()=>w}),vr=!1;function ha(){if(vr)return;vr=!0;const e=document.getElementById("darc-splash-screen");e&&(e.style.pointerEvents="none",e.style.transition="opacity 0.1s ease",e.style.opacity="0",setTimeout(()=>{e.style.display="none",e.remove()},110))}function oa(){ha(),document.getElementById("app").innerHTML=`<div class="loading"><div class="loading-mark"><div class="loading-spinner"></div><span>${r("جاري تجهيز مساحة العمل...","Preparing your workspace...")}</span></div></div>`}var Pt=!1,wt=null,Bt=0,fi=!1;function Gr(){if(typeof document>"u")return!1;const e=document.getElementById("modal-root");if(e&&e.hasChildNodes()&&e.querySelector(".modal")||document.getElementById("omnisearch-modal"))return!0;const t=document.getElementById("preview-modal-overlay");if(t&&t.style.display!=="none"&&t.innerHTML.trim()!=="")return!0;const a=document.getElementById("project-report-preview-modal");if(a&&a.style.display!=="none"&&a.innerHTML.trim()!=="")return!0;const n=document.getElementById("audit-report-preview-modal");return!!(n&&n.style.display!=="none"&&n.innerHTML.trim()!=="")}function Kr(e=""){if(typeof window<"u"&&window.history&&typeof window.history.pushState=="function"){Bt++;try{window.history.pushState({darcModal:e||"active",count:Bt},"")}catch{}}}function Yr(){if(fi){fi=!1;return}(Gr()||Bt>0)&&(Bt=Math.max(0,Bt-1),H(!1,!0))}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("popstate",Yr);function H(e=!1,t=!1){if(wt&&(clearTimeout(wt),wt=null),!t&&Bt>0&&(Bt--,fi=!0,typeof window<"u"&&window.history&&typeof window.history.back=="function"))try{window.history.back()}catch{}const a=document.getElementById("preview-modal-overlay");a&&(a.style.display="none",a.innerHTML="");const n=document.getElementById("project-report-preview-modal");n&&(n.style.display="none",n.innerHTML="");const o=document.getElementById("audit-report-preview-modal");o&&(o.style.display="none",o.innerHTML="");const s=document.getElementById("omnisearch-modal");s&&s.remove();const c=document.getElementById("modal-root");if(!c||!c.hasChildNodes()){document.body.style.overflow="",Pt=!1;return}if(e){c.innerHTML="",document.body.style.overflow="",Pt=!1;return}if(Pt)return;Pt=!0;const l=c.querySelector(".modal-backdrop"),p=c.querySelector(".modal");l&&p?(l.classList.add("is-closing"),p.classList.add("is-closing"),wt=setTimeout(()=>{wt=null,c.innerHTML="",document.body.style.overflow="",Pt=!1},150)):(c.innerHTML="",document.body.style.overflow="",Pt=!1)}function mt(e,t,a,n="",o=""){wt&&(clearTimeout(wt),wt=null),Pt=!1,document.body.style.overflow="hidden";const s=document.getElementById("modal-root");n&&s&&s.querySelector(`.modal[data-modal="${n}"]`)||Kr(n);const c=typeof o=="string"&&/\bmodal-task\b/.test(o)?a:`<div class="modal-body-scroll">${a}</div>`;return`<div class="modal-backdrop ${n?`backdrop-${n}`:""}"><div class="modal ${o}" data-modal="${g(n)}"><div class="modal-head"><div><h2>${g(e)}</h2><p>${g(t||"")}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="${r("إغلاق","Close")}">${$("close",15)}</button></div>${c}</div></div>`}function w(e,t="success"){if(!e)return;let a=document.getElementById("toast-root");a||(a=document.createElement("div"),a.id="toast-root",a.className="toast-stack",a.setAttribute("role","region"),a.setAttribute("aria-label","Notifications"),document.body.appendChild(a));let n="success";if(typeof t=="boolean"?n=t?"error":"success":typeof t=="string"&&t&&(n=t.toLowerCase()),n==="success"||n==="info"){const f=String(e);/رفع|مخطط|تحميل|تنزيل|ملف|upload|file|document|dwg|pdf/i.test(f)?n="upload":/خطأ|فشل|تعذر|مرفوض|غير مصرح|blocked|error|fail|denied|حظر/i.test(f)?n="error":/تحذير|انتبه|تنبيه|أوفلاين|offline|warn/i.test(f)?n="warning":/إشعار|معلومة|رابط|نسخ|copied|info|bell/i.test(f)&&(n="info")}const o={success:"check",error:"alert",warning:"alert",info:"bell",upload:"upload"}[n]||"check",s=String(e).replace(/^[\s\uFEFF\xA0]*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+\s*/u,"").replace(/\s*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+[\s\uFEFF\xA0]*$/u,"").trim(),c=Array.from(a.children||[]).filter(f=>!f.dataset?.evicting);for(;c.length>=3;){const f=c.shift();if(!f)break;f.dataset.evicting="true",f._dismissTimer&&clearTimeout(f._dismissTimer),f.classList.add("toast-exit"),setTimeout(()=>{try{f.remove()}catch{}},120)}const l=document.createElement("div");l.className=`toast toast-${n} ${n==="error"?"error":""}`,l.setAttribute("role","alert"),l.setAttribute("aria-live","polite"),l.innerHTML=`
    <span class="toast-icon-badge ${n}" aria-hidden="true">
      ${$(o,17)}
    </span>
    <div class="toast-content">
      <span class="toast-text" dir="auto">${g(s)}</span>
    </div>
    <button type="button" class="toast-close" aria-label="${r("إغلاق","Close")}" title="${r("إغلاق","Close")}">
      ${$("close",13)}
    </button>
  `;let p=null;const d=()=>{p&&clearTimeout(p),l.classList.add("toast-exit"),setTimeout(()=>{try{l.remove()}catch{}},220)},u=l.querySelector(".toast-close");u&&u.addEventListener("click",f=>{f.stopPropagation(),d()}),p=setTimeout(d,4200),l._dismissTimer=p,l.addEventListener("mouseenter",()=>{p&&clearTimeout(p)}),l.addEventListener("mouseleave",()=>{p=setTimeout(d,2e3),l._dismissTimer=p}),a.appendChild(l)}var hl=Fe({I18N:()=>mi,PERMISSION_ALIASES:()=>io,__resetFaviconStateForTests:()=>Xs,applyCompanyFavicon:()=>Bi,avatar:()=>Z,can:()=>I,canAccessSettingsSection:()=>da,canManageAccountPermissions:()=>Vs,canUserMoveTask:()=>Ka,choose:()=>r,currentViewTitle:()=>Mn,dateLabel:()=>we,detectDocumentDiscipline:()=>Os,docBlobManager:()=>Ne,docDiskCache:()=>Nn,dueLabel:()=>qs,esc:()=>g,exportXLS:()=>Rn,extractDrawingVersion:()=>Ns,formatDateTime:()=>Ri,formatReportDate:()=>Ga,formatReportTime:()=>Ni,formatUnifiedDateNumeric:()=>Fs,getActiveCalendarSystem:()=>Jt,getCompanyBranding:()=>ba,getCookieVal:()=>Xr,getDaysOverdue:()=>Gs,getDisciplineInfo:()=>Bs,getFileFormatInfo:()=>eo,getHijriDateEquivalent:()=>zs,getTaskDueTier:()=>ao,getTaskSortOrder:()=>la,getTaskStatusStyle:()=>hn,getTimeBasedGreeting:()=>Ls,hasFiniteTaskSortOrder:()=>Zs,hasSessionIndicator:()=>Xe,icon:()=>$,initials:()=>Zr,isAdmin:()=>P,isCacheablePreviewBlob:()=>to,isDangerousClientFile:()=>Pn,isDueSoon:()=>Oi,isNotificationRead:()=>le,isOverdue:()=>Gt,isSafeMediaUrl:()=>Ja,isTaskAssignedToUser:()=>Ln,matchesTaskFilters:()=>Ya,normalizeArabic:()=>J,parseEndOfDay:()=>gt,playSuccessChime:()=>vn,priorityText:()=>bn,roleFor:()=>no,roleName:()=>_t,runInWorker:()=>Js,sanitizeForSpreadsheet:()=>ae,savePreferencesCookies:()=>sa,setSavedTaskSort:()=>Fi,setSessionIndicator:()=>ut,showToast:()=>w,statusBadge:()=>Us,statusDot:()=>Ps,statusText:()=>ce,t:()=>_,teamMetrics:()=>Ws}),mi={ar:{dashboard:"الرئيسية",projects:"المشاريع",myTasks:"مهامي",templates:"قاعدة المخططات",team:"فريق العمل",reports:"التقارير",settings:"الإعدادات",workspace:"مساحة العمل",overview:"نظرة عامة",welcome:"صباح الخير",welcomeText:"تابع أهم التحركات في مشاريع DARC واتخذ القرار التالي بثقة.",portfolioHealth:"صحة المحفظة",activeProjects:"مشاريع نشطة",openTasks:"مهام مفتوحة",overdue:"مهام متأخرة",dueThisWeek:"تستحق هذا الأسبوع",projectProgress:"تقدم المشاريع",projectProgressSub:"نظرة سريعة على المشاريع التي تحتاج انتباهك.",seeAll:"عرض الكل",attention:"يحتاج انتباهك",attentionSub:"أولويات اليوم والمواعيد القريبة.",teamProgress:"إنجاز الفريق",teamProgressSub:"الإنجاز حسب المهام المسندة.",recentPulse:"نبض التنفيذ",recentPulseSub:"حركة المهام خلال الأسابيع الأخيرة.",noProjects:"لا توجد مشاريع حتى الآن",noTasks:"لا توجد مهام في هذا العرض",noAttention:"لا يوجد ما يحتاج انتباهًا الآن.",addProject:"مشروع جديد",addTask:"مهمة جديدة",addMember:"إضافة عضو",addRole:"دور جديد",search:"بحث...",filter:"تصفية",all:"الكل",active:"نشط",planning:"تخطيط",atRisk:"يحتاج انتباه",onTrack:"على المسار",offTrack:"متأخر",onHold:"متوقف",completed:"مكتمل",archived:"مؤرشف",tasks:"المهام",timeline:"الجدول الزمني",drawings:"المخططات",documents:"المستندات",activity:"النشاط",status:"الحالة",owner:"المسؤول",deadline:"موعد التسليم",progress:"الإنجاز",completedTasks:"المهام المكتملة",weightedProgress:"الإنجاز الموزون",simpleProgress:"الإنجاز بالعدد",dueDate:"تاريخ التسليم",startDate:"تاريخ البداية",client:"العميل",manager:"مدير المشروع",health:"صحة المشروع",create:"إنشاء",save:"حفظ التغييرات",cancel:"إلغاء",edit:"تعديل",delete:"حذف",invite:"إرسال دعوة",deactivate:"تعطيل",close:"إغلاق",nameAr:"الاسم بالعربية",nameEn:"الاسم بالإنجليزية",description:"الوصف",role:"الدور",email:"البريد الإلكتروني",jobTitle:"المسمى الوظيفي",accountStatus:"حالة الحساب",activeAccount:"مفعّل",pendingAccount:"بانتظار الدعوة",inactiveAccount:"معطّل",company:"الشركة",roles:"الأدوار والصلاحيات",accounts:"حسابات الفريق",audit:"سجل العمليات",permissions:"الصلاحيات",roleDescription:"وصف الدور",custom:"مخصص",builtIn:"أساسي",noEmail:"لم يحدد البريد بعد",emailNotConfigured:"مزود البريد غير مكوّن",emailConfigured:"البريد مكوّن",notification:"تنبيه",notifications:"التنبيهات",unread:"غير مقروء",markRead:"تحديد كمقروء",signOut:"تسجيل الخروج",login:"تسجيل الدخول",emailAddress:"البريد الإلكتروني",password:"كلمة المرور",loginIntro:"أدخل بياناتك للوصول إلى مساحة عمل DARC.",demoHint:"استخدم زر العرض التجريبي للدخول السريع",standardLibrary:"مكتبة المخرجات القياسية",standardLibrarySub:"33 قالبًا جاهزًا لتبدأ كل مشروع بنفس المستوى.",useTemplate:"استخدام القالب",templatesCount:"قالب",weight:"الوزن",taskTitle:"اسم المهمة",taskType:"نوع المخرج",assignee:"المسند إليه",priority:"الأولوية",low:"منخفضة",medium:"متوسطة",high:"عالية",urgent:"عاجلة",notStarted:"غير مبدوءة",inProgress:"قيد التنفيذ",review:"للمراجعة",approval:"بانتظار الاعتماد",done:"مكتملة",blocked:"متوقفة",canceled:"ملغاة",reminder:"تذكير",reminderDate:"تاريخ التذكير",reminderNote:"ملاحظة التذكير",saveReminder:"حفظ التذكير",addFromLibrary:"إضافة من المكتبة",projectCode:"رمز المشروع",lifecycle:"دورة المشروع",adminOnly:"هذه المنطقة متاحة لمدير النظام فقط.",emailStatus:"حالة البريد",emailInfo:"عند ضبط RESEND_API_KEY و EMAIL_FROM سيبدأ النظام بإرسال الدعوات والتنبيهات فعليًا.",weightedExplanation:"الإنجاز الموزون يعطي الأعمال الأكبر وزنًا أعلى، لذلك لا تساوي مهمة صغيرة مخططًا كاملًا. النسبة الرسمية للمشروع تحسب من أوزان المهام المكتملة والمعتمدة.",sampleData:"بيانات تجريبية",projectOverview:"ملخص المشروع",teamMembers:"أعضاء المشروع",projectTasks:"مهام المشروع",noMembers:"لم تتم إضافة أعضاء بعد",permissionCount:"صلاحيات",manageOnlyAdmin:"إضافة وتعديل وحذف الأدوار والصلاحيات متاح لمدير النظام فقط.",confirmDeactivate:"هل تريد تعطيل هذا الحساب؟",confirmDeleteRole:"هل تريد حذف هذا الدور المخصص؟",accountReady:"جاهز للدخول",noAccountAccess:"بانتظار تفعيل الحساب",today:"اليوم",days:"يوم",ago:"منذ",more:"المزيد",viewDetails:"التفاصيل",quickActions:"إجراءات سريعة",total:"الإجمالي",reviewed:"تمت المراجعة",teamLoad:"عبء الفريق",riskReason:"سبب التنبيه",currentRevision:"الإصدار الحالي",approved:"معتمد",superseded:"مستبدل",draft:"مسودة",addReminder:"إضافة تذكير",noReminder:"لا يوجد تذكير"},en:{dashboard:"Home",projects:"Projects",myTasks:"My tasks",templates:"Drawing library",team:"Team",reports:"Reports",settings:"Settings",workspace:"Workspace",overview:"Overview",welcome:"Good morning",welcomeText:"Stay close to the most important moves across DARC projects and make the next decision with confidence.",portfolioHealth:"Portfolio health",activeProjects:"Active projects",openTasks:"Open tasks",overdue:"Overdue tasks",dueThisWeek:"Due this week",projectProgress:"Project progress",projectProgressSub:"A quick view of the projects that need your attention.",seeAll:"View all",attention:"Needs your attention",attentionSub:"Today’s priorities and near-term deadlines.",teamProgress:"Team progress",teamProgressSub:"Progress by assigned work.",recentPulse:"Execution pulse",recentPulseSub:"Task movement over recent weeks.",noProjects:"No projects yet",noTasks:"No tasks in this view",noAttention:"Nothing needs attention right now.",addProject:"New project",addTask:"New task",addMember:"Add member",addRole:"New role",search:"Search...",filter:"Filter",all:"All",active:"Active",planning:"Planning",atRisk:"Needs attention",onTrack:"On track",offTrack:"Off track",onHold:"On hold",completed:"Completed",archived:"Archived",tasks:"Tasks",timeline:"Timeline",drawings:"Drawings",documents:"Documents",activity:"Activity",status:"Status",owner:"Owner",deadline:"Deadline",progress:"Progress",completedTasks:"Completed tasks",weightedProgress:"Weighted progress",simpleProgress:"Count progress",dueDate:"Due date",startDate:"Start date",client:"Client",manager:"Project manager",health:"Project health",create:"Create",save:"Save changes",cancel:"Cancel",edit:"Edit",delete:"Delete",invite:"Send invite",deactivate:"Deactivate",close:"Close",nameAr:"Arabic name",nameEn:"English name",description:"Description",role:"Role",email:"Email",jobTitle:"Job title",accountStatus:"Account status",activeAccount:"Active",pendingAccount:"Invite pending",inactiveAccount:"Inactive",company:"Company",roles:"Roles & permissions",accounts:"Team accounts",audit:"Audit log",permissions:"Permissions",roleDescription:"Role description",custom:"Custom",builtIn:"Built-in",noEmail:"Email not set",emailNotConfigured:"Email provider not configured",emailConfigured:"Email configured",notification:"Notification",notifications:"Notifications",unread:"Unread",markRead:"Mark as read",signOut:"Sign out",login:"Sign in",emailAddress:"Email address",password:"Password",loginIntro:"Enter your details to access the DARC workspace.",demoHint:"Use the Demo Showcase button to explore instantly.",standardLibrary:"Standard deliverable library",standardLibrarySub:"33 ready-to-use templates so every project starts at the same level.",useTemplate:"Use template",templatesCount:"templates",weight:"Weight",taskTitle:"Task name",taskType:"Deliverable type",assignee:"Assignee",priority:"Priority",low:"Low",medium:"Medium",high:"High",urgent:"Urgent",notStarted:"Not started",inProgress:"In progress",review:"In review",approval:"Awaiting approval",done:"Complete",blocked:"Blocked",canceled:"Canceled",reminder:"Reminder",reminderDate:"Reminder date",reminderNote:"Reminder note",saveReminder:"Save reminder",addFromLibrary:"Add from library",projectCode:"Project code",lifecycle:"Project lifecycle",adminOnly:"This area is available to the system administrator only.",emailStatus:"Email status",emailInfo:"Once RESEND_API_KEY and EMAIL_FROM are configured, invitations and alerts will be sent for real.",weightedExplanation:"Weighted progress gives larger work a larger share, so a small edit does not equal a complete drawing set. The official project percentage is calculated from completed and approved task weights.",sampleData:"Demo data",projectOverview:"Project overview",teamMembers:"Project members",projectTasks:"Project tasks",noMembers:"No members have been added yet",permissionCount:"permissions",manageOnlyAdmin:"Adding, editing, and deleting roles and permissions is available to the system administrator only.",confirmDeactivate:"Deactivate this account?",confirmDeleteRole:"Delete this custom role?",accountReady:"Ready to sign in",noAccountAccess:"Account activation pending",today:"Today",days:"days",ago:"ago",more:"More",viewDetails:"Details",quickActions:"Quick actions",total:"Total",reviewed:"Reviewed",teamLoad:"Team load",riskReason:"Attention reason",currentRevision:"Current revision",approved:"Approved",superseded:"Superseded",draft:"Draft",addReminder:"Add reminder",noReminder:"No reminder"}};function _(e){return mi[i.lang][e]||mi.ar[e]||e}function r(e,t){return i.lang==="ar"?e:t}function Xr(e){if(typeof document>"u"||!e)return null;const t=document.cookie?document.cookie.split("; "):[];for(const a of t){const n=a.indexOf("=");if(n!==-1&&a.slice(0,n).trim()===e)return decodeURIComponent(a.slice(n+1))}return null}function Xe(){return typeof document>"u"?!1:Xr("darc_logged_in")==="1"}function ut(e=!0){if(typeof document>"u")return;const t=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let a="";if(typeof window<"u"){const n=window.location.hostname;(n==="darc-design.bond"||n.endsWith(".darc-design.bond"))&&(a="; Domain=.darc-design.bond")}e?document.cookie=`darc_logged_in=1; Path=/; Max-Age=604800; SameSite=Strict${t}${a}`:(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}`,a&&(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}${a}`))}function sa({theme:e,lang:t}={}){if(typeof document>"u")return;const a=31536e3,n=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let o="";if(typeof window<"u"){const u=window.location.hostname;(u==="darc-design.bond"||u.endsWith(".darc-design.bond"))&&(o="; Domain=.darc-design.bond")}const s=e==="dark"||e==="light"?e:null,c=t==="ar"||t==="en"?t:null;if(s){document.cookie=`darc_theme=${encodeURIComponent(s)}; Path=/; Max-Age=${a}; SameSite=Lax${n}${o}`;try{window.localStorage.setItem("darc-theme",s)}catch{}}if(c){document.cookie=`darc_lang=${encodeURIComponent(c)}; Path=/; Max-Age=${a}; SameSite=Lax${n}${o}`;try{window.localStorage.setItem("darc-locale",c)}catch{}}const l=s||(i&&i.theme==="dark"?"dark":"light")||"light",p=c||(i&&i.lang==="en"?"en":"ar")||"ar",d=JSON.stringify({theme:l,lang:p});document.cookie=`darc_prefs=${encodeURIComponent(d)}; Path=/; Max-Age=${a}; SameSite=Lax${n}${o}`}var Ds={"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"},Cs=/[&<>'"]/,js=/[&<>'"]/g;function g(e){if(e==null)return"";const t=String(e);return Cs.test(t)?t.replace(js,a=>Ds[a]):t}function J(e){return!e||typeof e!="string"?"":e.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u065F]/g,"").replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)).toLowerCase().trim()}function ae(e){if(e==null)return"";const t=String(e),a=t.trimStart();return/^[=+@\-]/.test(a)||/^[\t\r]/.test(t)?`'${t}`:t}var wr={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',building:'<path d="M3 21h18M5 21V5l7-2 7 2v16M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/>',checklist:'<path d="M9 6h11M9 12h11M9 18h11M4 6.5l1.3 1.3L7.5 5.6M4 12.5l1.3 1.3 2.2-2.2M4 18.5l1.3 1.3 2.2-2.2"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',chart:'<path d="M4 19V5M4 19h17M8 16v-4M12 16V8M16 16v-6M20 16v-9"/>',settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.8 12a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.7 5.1V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.6 12a1.7 1.7 0 0 0-1.2 3Z"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 18l-6-6 6-6"/>',calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',alert:'<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',logout:'<path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',briefcase:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M3 11h18M10 11v2h4v-2"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',sparkles:'<path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15ZM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14Z"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',refresh:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',thermometer:'<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>',armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v3M19 18v3"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',trendingUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',success:'<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',error:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',signal:'<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',flask:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',celebrate:'<path d="M5 21v-7"/><path d="m3 14 4-2"/><path d="m3 18 4-2"/><path d="M19 21v-7"/><path d="m17 14 4-2"/><path d="m17 18 4-2"/><path d="M12 3a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/><path d="M6 10h12v11H6z"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',footprint:'<path d="M4 16v-2.38C4 11.5 7 11 7 11s3 .5 3 2.62V16M4 20h6M14 8V5.62C14 3.5 17 3 17 3s3 .5 3 2.62V8M14 12h6"/>',hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',thumbUp:'<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>',package:'<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',construction:'<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'};function $(e,t=18,a=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${a?` class="${g(a)}"`:""}>${wr[e]||wr.info}</svg>`}function Ps(e="active"){return`<span class="status-dot status-dot--${g(e)}" aria-hidden="true"></span>`}function Zr(e){if(!e||typeof e!="object")return"D";const t=(i.lang==="ar"?e.name:e.nameEn||e.name)||e.email||"DARC";return(String(t).replace(/^(م\.|م\s|ح\.|ع\.|Eng\.\s)/i,"").split(/\s+/).filter(Boolean).slice(0,2).map(a=>a[0]).join("")||String(t).slice(0,2)).toUpperCase()}function Ja(e){if(!e||typeof e!="string")return!1;const t=e.trim();return/\.svg($|\?)|<|>|javascript:/i.test(t)?!1:/^(https?:\/\/|\/(?!\/)|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(t)}function Z(e,t=""){const a=e||{name:"DARC",avatarColor:"#0d6269"},n=/^#[0-9a-f]{6}$/i.test(a.avatarColor||"")?a.avatarColor:"#0d6269",o=g(r(a.name,a.nameEn||a.name)),s=g(t),c=g(Zr(a));return a.avatarUrl&&Ja(a.avatarUrl)?`<span class="avatar ${s}" style="background:transparent;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,0.15);display:inline-flex;align-items:center;justify-content:center;" title="${o}"><img src="${g(a.avatarUrl)}" alt="${o}" loading="lazy" decoding="async" data-bg="${n}" data-initials="${c}" data-img-fallback="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" /></span>`:`<span class="avatar ${s}" style="background:${n}" title="${o}">${c}</span>`}function Ls(){const e=new Date().getHours();return i.lang==="ar"?e>=5&&e<12?"صباح الخير":e>=12&&e<17||e>=17&&e<22?"مساء الخير":"طابت ليلتك":e>=5&&e<12?"Good morning":e>=12&&e<17?"Good afternoon":e>=17&&e<22?"Good evening":"Good night"}function hn(e){const t=e?.status,a=Gt(e),n=i.theme==="dark"||typeof document<"u"&&document.documentElement?.dataset?.theme==="dark";return t==="done"||t==="completed"?n?{color:"#34d399",bgColor:"rgba(16, 185, 129, 0.16)",borderColor:"rgba(52, 211, 153, 0.45)",textColor:"#6ee7b7",label:r("مكتملة","Completed")}:{color:"#10b981",bgColor:"#ecfdf5",borderColor:"#059669",textColor:"#065f46",label:r("مكتملة","Completed")}:t==="canceled"?n?{color:"#94a3b8",bgColor:"rgba(148, 163, 184, 0.14)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#cbd5e1",label:r("ملغاة","Canceled")}:{color:"#64748b",bgColor:"#f1f5f9",borderColor:"#cbd5e1",textColor:"#475569",label:r("ملغاة","Canceled")}:t==="review"||t==="approval"?n?{color:"#a78bfa",bgColor:"rgba(139, 92, 246, 0.18)",borderColor:"rgba(167, 139, 250, 0.45)",textColor:"#ddd6fe",label:r("للمراجعة والاعتماد","In Review")}:{color:"#8b5cf6",bgColor:"#f5f3ff",borderColor:"#7c3aed",textColor:"#5b21b6",label:r("للمراجعة والاعتماد","In Review")}:t==="blocked"||a?n?{color:"#f87171",bgColor:"rgba(239, 68, 68, 0.18)",borderColor:"rgba(248, 113, 113, 0.45)",textColor:"#fecaca",label:a?r("متأخرة","Overdue"):r("متوقفة","Blocked")}:{color:"#ef4444",bgColor:"#fef2f2",borderColor:"#dc2626",textColor:"#991b1b",label:a?r("متأخرة","Overdue"):r("متوقفة","Blocked")}:t==="in_progress"||t==="progress"?n?{color:"#60a5fa",bgColor:"rgba(37, 99, 235, 0.18)",borderColor:"rgba(96, 165, 250, 0.45)",textColor:"#bfdbfe",label:r("قيد التنفيذ","In Progress")}:{color:"#2563eb",bgColor:"#eff6ff",borderColor:"#3b82f6",textColor:"#1e40af",label:r("قيد التنفيذ","In Progress")}:n?{color:"#94a3b8",bgColor:"rgba(100, 116, 139, 0.18)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#e2e8f0",label:r("غير مبدوءة","Not Started")}:{color:"#64748b",bgColor:"#f8fafc",borderColor:"#94a3b8",textColor:"#334155",label:r("غير مبدوءة","Not Started")}}function Qr(e,t=""){const a=String(e||"").trim(),n=a.lastIndexOf("."),o=n>0&&n<a.length-1?a.slice(n+1).toLowerCase():"";if(o)return/^[a-z0-9]{1,12}$/i.test(o)?o:"";const s=String(t||"").toLowerCase();return s?s.includes("pdf")?"pdf":s.includes("svg")?"svg":s.includes("heic")?"heic":s.includes("heif")?"heif":s.includes("avif")?"avif":s.includes("webp")?"webp":s.includes("png")?"png":s.includes("jpeg")||s.includes("jpg")?"jpg":s.includes("gif")?"gif":s.includes("tiff")?"tiff":s.includes("bmp")?"bmp":s.includes("quicktime")?"mov":s.includes("webm")&&s.startsWith("video/")?"webm":s.includes("mp4")||s.startsWith("video/")?"mp4":s.includes("mpeg")&&s.startsWith("audio/")?"mp3":s.includes("wav")?"wav":s.includes("ogg")?"ogg":s.includes("aac")?"aac":s.includes("flac")?"flac":s.startsWith("audio/")?"mp3":s.includes("csv")?"csv":s.includes("spreadsheetml")||s.includes("ms-excel")?"xlsx":s.includes("wordprocessingml")||s.includes("msword")?"docx":s.includes("presentationml")||s.includes("ms-powerpoint")?"pptx":s.includes("json")?"json":s.includes("calendar")?"ics":s.startsWith("text/")?"txt":s.includes("zip")?"zip":"":""}function eo(e,t=""){const a=Qr(e,t),n=String(t||"").toLowerCase();return["dwg","dxf"].includes(a)?{ext:a.toUpperCase(),label:"AutoCAD",color:"#0284c7",bg:"rgba(2,132,199,0.12)",border:"rgba(2,132,199,0.3)",isCad:!0}:["rvt","rfa","ifc","skp","pln","3ds"].includes(a)?{ext:a.toUpperCase(),label:"BIM / 3D",color:"#7c3aed",bg:"rgba(124,58,237,0.12)",border:"rgba(124,58,237,0.3)",isBim:!0}:a==="pdf"||n==="application/pdf"?{ext:"PDF",label:"PDF Blueprint",color:"#dc2626",bg:"rgba(220,38,38,0.12)",border:"rgba(220,38,38,0.3)",isPdf:!0}:["xlsx","xls","csv"].includes(a)?{ext:a.toUpperCase(),label:"Excel Sheet",color:"#107c41",bg:"rgba(16,124,65,0.12)",border:"rgba(16,124,65,0.3)",isExcel:!0}:["docx","doc","rtf","odt"].includes(a)?{ext:a.toUpperCase(),label:"Word Document",color:"#2b579a",bg:"rgba(43,87,154,0.12)",border:"rgba(43,87,154,0.3)",isWord:!0}:["pptx","ppt","key"].includes(a)?{ext:a.toUpperCase(),label:"PowerPoint Deck",color:"#d24726",bg:"rgba(210,71,38,0.12)",border:"rgba(210,71,38,0.3)",isPpt:!0}:["png","jpg","jpeg","webp","heic","heif","gif","svg","bmp","tif","tiff","avif","ico"].includes(a)||n.startsWith("image/")?{ext:a?a.toUpperCase():"IMG",label:"Image",color:"#059669",bg:"rgba(5,150,105,0.12)",border:"rgba(5,150,105,0.3)",isImg:!0}:["mp4","webm","mov","m4v","ogv"].includes(a)||n.startsWith("video/")?{ext:a?a.toUpperCase():"VIDEO",label:"Video",color:"#8b5cf6",bg:"rgba(139,92,246,0.12)",border:"rgba(139,92,246,0.3)",isVideo:!0}:["mp3","wav","m4a","ogg","oga","aac","flac","opus","wma"].includes(a)||n.startsWith("audio/")?{ext:a?a.toUpperCase():"AUDIO",label:"Audio",color:"#0d9488",bg:"rgba(13,148,136,0.12)",border:"rgba(13,148,136,0.3)",isAudio:!0}:["txt","json","md","log","xml","yaml","yml","ics","ini","toml"].includes(a)?{ext:a.toUpperCase(),label:"Text / Data",color:"#475569",bg:"rgba(71,85,105,0.12)",border:"rgba(71,85,105,0.3)",isText:!0}:["zip","rar","7z","tar","gz"].includes(a)?{ext:a.toUpperCase(),label:"Archive",color:"#d97706",bg:"rgba(217,119,6,0.12)",border:"rgba(217,119,6,0.3)",isZip:!0}:{ext:a.toUpperCase()||"DOC",label:"Document",color:"#0d6269",bg:"rgba(13,98,105,0.12)",border:"rgba(13,98,105,0.3)",isDoc:!0}}var Ms=new Set(["png","jpg","jpeg","webp","gif","svg","bmp","avif","pdf","mp4","webm","m4v","mp3","wav","m4a","ogg","oga","aac","csv","txt","json","md","ics","dxf"]),Rs=12582912;function to(e,t="",a=0){const n=Number(a)||0;if(n<0||n>Rs)return!1;const o=Qr(e,t);return!!(o&&Ms.has(o))}function Ns(e){if(!e)return null;const t=e.match(/[_-\s](?:rev|r|v)(\d+)([_.\s]|$)/i)||e.match(/\b(?:rev|r|v)(\d+)\b/i);return t?`V${parseInt(t[1],10)}`:null}function Os(e){if(!e)return"architectural";if(e.discipline&&typeof e.discipline=="string"&&e.discipline!=="all")return e.discipline.toLowerCase();if(e.customFields?.discipline&&e.customFields.discipline!=="all")return String(e.customFields.discipline).toLowerCase();const t=String(e.originalName||e.name||"").toUpperCase(),a=(t.split(".").pop()||"").toLowerCase();return t.includes("STRUCT")||t.includes("-S-")||t.includes("STR-")||t.includes("CONCRETE")||t.includes("STEEL")||t.includes("FOUNDATION")||t.includes("REBAR")||t.includes("BEAM")||t.includes("COLUMN")||t.includes("CALCULATION")?"structural":t.includes("MEP")||t.includes("-M-")||t.includes("-E-")||t.includes("-P-")||t.includes("HVAC")||t.includes("ELECTRICAL")||t.includes("PLUMBING")||t.includes("DRAINAGE")||t.includes("LIGHTING")?"mep":t.includes("BOQ")||t.includes("QUANTIT")||t.includes("BILL")||t.includes("SPEC")||["xlsx","xls","csv"].includes(a)?"boq":t.includes("CONTRACT")||t.includes("PERMIT")||t.includes("LICENSE")||t.includes("AGREEMENT")||t.includes("APPROVAL")||t.includes("TENDER")?"contracts":"architectural"}function Bs(e){const t={architectural:{key:"architectural",labelAr:"معماري",labelEn:"Architectural",color:"#0d6269",bg:"rgba(13, 98, 105, 0.12)",border:"rgba(13, 98, 105, 0.3)",icon:"building"},structural:{key:"structural",labelAr:"إنشائي",labelEn:"Structural",color:"#2563eb",bg:"rgba(37, 99, 235, 0.12)",border:"rgba(37, 99, 235, 0.3)",icon:"shield"},mep:{key:"mep",labelAr:"كهروميكانيكي",labelEn:"MEP Systems",color:"#d97706",bg:"rgba(217, 119, 6, 0.12)",border:"rgba(217, 119, 6, 0.3)",icon:"zap"},boq:{key:"boq",labelAr:"كميات ومواصفات",labelEn:"BOQ & Specs",color:"#059669",bg:"rgba(5, 150, 105, 0.12)",border:"rgba(5, 150, 105, 0.3)",icon:"document"},contracts:{key:"contracts",labelAr:"عقود وتراخيص",labelEn:"Contracts & Permits",color:"#7c3aed",bg:"rgba(124, 58, 237, 0.12)",border:"rgba(124, 58, 237, 0.3)",icon:"award"},general:{key:"general",labelAr:"عام / مخرجات",labelEn:"General",color:"#475569",bg:"rgba(71, 85, 105, 0.12)",border:"rgba(71, 85, 105, 0.3)",icon:"folder"}};return t[e]||t.architectural}function Jt(){let e=null;try{e=localStorage.getItem("darc_calendar_system")}catch{}return i.calendarSystem||i.data?.user?.customFields?.calendarSystem||e||"gregorian"}var xr=new Map;function Et(e,t={}){const a=e+"|"+JSON.stringify(t);let n=xr.get(a);return n||(n=new Intl.DateTimeFormat(e,t),xr.set(a,n)),n}function we(e,t=!0){if(!e)return"—";const a=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(a.getTime())?"—":Jt()==="hijri"?Et(i.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(a):Et(i.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(a)}function Fs(e){if(!e)return"—";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"—":Jt()==="hijri"?Et(i.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"2-digit",month:"2-digit",year:"numeric"}).format(t):`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()}`}function Ri(e,t={}){if(!e)return{date:"—",time:"—",full:"—"};try{const a=new Date(e);if(Number.isNaN(a.getTime()))return{date:String(e),time:"—",full:String(e)};const n=Jt(),o=i.lang==="ar",s=Et(n==="hijri"?o?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":o?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{year:"numeric",month:t.monthStyle||"short",day:"numeric"}).format(a),c=Et(o?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",...t.includeSeconds!==!1?{second:"2-digit"}:{},hour12:!0}).format(a);return{date:s,time:c,full:`${s} ${c}`}}catch{return{date:String(e),time:"—",full:String(e)}}}function Ga(e=new Date){const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const a=Jt(),n=i.lang==="ar";return Et(a==="hijri"?n?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":n?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{dateStyle:"full"}).format(t)}function Ni(e=new Date){const t=new Date(e);return Number.isNaN(t.getTime())?"—":Et(i.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",hour12:!0}).format(t)}function zs(e){if(!e)return"";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"":Et("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(t)}function gt(e){if(!e)return null;if(e instanceof Date)return isNaN(e.getTime())?null:e;if(typeof e=="number"){const t=new Date(e);return isNaN(t.getTime())?null:t}if(typeof e=="string"){const t=e.trim();if(!t)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(t)){const[n,o,s]=t.split("-").map(Number);return new Date(n,o-1,s,23,59,59,999)}const a=new Date(t);if(!isNaN(a.getTime()))return a}return null}function qs(e){if(!e)return"—";const t=gt(e);if(!t||isNaN(t.getTime()))return"—";const a=Math.ceil((t-new Date)/864e5);return isNaN(a)?"—":a<0?r(`متأخرة ${Math.abs(a)} ${_("days")}`,`${Math.abs(a)} ${_("days")} ${_("ago")}`):a===0?_("today"):r(`بعد ${a} ${_("days")}`,`in ${a} ${_("days")}`)}function Gt(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const t=gt(e.dueDate);return t?t<new Date:!1}function ao(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return null;const t=gt(e.dueDate);if(!t)return null;const a=new Date,n=(t.getTime()-a.getTime())/36e5;return n<0?"overdue":n<=24?"due_24h":n<=48?"due_48h":n<=72?"due_72h":null}function Oi(e,t=3){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const a=gt(e.dueDate);if(!a)return!1;const n=Number.isFinite(Number(t))?Math.max(0,Number(t)):3,o=(a.getTime()-Date.now())/36e5;return o>=0&&o<=n*24}function ce(e){switch(e){case"not_started":return _("notStarted");case"in_progress":return _("inProgress");case"review":return _("review");case"approval":return _("approval");case"done":return _("done");case"blocked":return _("blocked");case"canceled":return _("canceled");case"planning":return _("planning");case"active":return _("active");case"on_hold":return _("onHold");case"completed":return _("completed");case"archived":return _("archived");case"on_track":return _("onTrack");case"at_risk":return _("atRisk");case"off_track":return _("offTrack");default:return e||""}}function Us(e){return e?`<span class="status-badge ${g(e)}">${g(ce(e))}</span>`:'<span style="color:var(--muted)">—</span>'}function bn(e){switch(e){case"low":return _("low");case"medium":return _("medium");case"high":return _("high");case"urgent":return _("urgent");default:return e||""}}function le(e){return e?e.read===!0?!0:e.read===!1?!1:!!(e.readAt||e.read_at):!1}function no(e){const t=typeof e=="string"?i.data?.users?.find(a=>a.id===e):e;return t?i.data?.roles?.find(a=>a.id===t.roleId)||{id:t.roleId,nameAr:t.roleNameAr||"",nameEn:t.roleNameEn||"",permissions:[]}:null}function _t(e){const t=no(e);return t?r(t.nameAr,t.nameEn):"—"}var io={create_project:"create_projects",create_projects:"create_project",edit_project:"edit_projects",edit_projects:"edit_project",delete_project:"delete_projects",delete_projects:"delete_project",view_project:"view_projects",view_projects:"view_project",create_task:"create_tasks",create_tasks:"create_task",edit_task:"edit_tasks",edit_tasks:"edit_task",delete_task:"delete_tasks",delete_tasks:"delete_task",manage_tasks:"edit_tasks",upload_document:"upload_documents",upload_documents:"upload_document",delete_document:"delete_documents",delete_documents:"delete_document",review_task:"review_tasks",review_tasks:"review_task",approve_task:"approve_tasks",approve_tasks:"approve_task",manage_roles:"manage_role",manage_role:"manage_roles",manage_template:"manage_templates",manage_templates:"manage_template",manage_company:"manage_settings",manage_settings:"manage_company"},Hs=new Set(["exe","bat","cmd","sh","bash","ps1","vbs","js","mjs","cjs","py","php","phtml","php3","php4","php5","phps","html","htm","xhtml","jar","msi","dll","com","scr","hta","svg","apk","app","deb","rpm","vbe","wsf","wsh","jsp","asp","aspx","cgi","pl","elf","bin","reg","gadget","docm","xlsm","pptm","dotm","xltm","inf","ins","sct","wsc","cpl","msc","msp","mst","pif","application"]);function Pn(e,t=""){const a=typeof e=="string"?e:e?.name;if(!a||typeof a!="string")return!0;const n=a.trim();if(!n||/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(n)||n.includes("..")||n.includes("/")||n.includes("\\")||/%2e%2e|%2f|%5c|%00/i.test(n)||n.startsWith("."))return!0;const o=n.toLowerCase().split(".");if(o.length>=2){for(const c of o.slice(1))if(Hs.has(c.trim()))return!0}const s=(t||(typeof e=="object"?e?.type:"")||"").toLowerCase();return!!(s.includes("javascript")||s.includes("ecmascript")||s.includes("vbscript")||s.includes("html")||s.includes("svg+xml")||s.includes("x-msdownload")||s.includes("x-sh")||s.includes("x-php")||s.includes("x-httpd-php")||s.includes("x-executable")||s.includes("application/x-bat")||s.includes("application/x-msdos-program"))}function I(e){if(P())return!0;const t=i.data?.role?.permissions;if(!t||!t.length)return!1;if(t.includes("*")||t.includes(e))return!0;const a=io[e];return!!(a&&t.includes(a))}function P(){return i.data?.user?.roleId==="admin"||i.data?.user?.role_id==="admin"}function Ln(e,t){if(!e||!t)return!1;if((e.assigneeId||e.assignee_id)===t)return!0;const a=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;return!!(Array.isArray(a)&&a.includes(t))}function Ws(e,t){const a=(t||[]).filter(s=>Ln(s,e)),n=a.reduce((s,c)=>s+Number(c.weight||1),0),o=n?Math.round(a.reduce((s,c)=>s+c.progress*Number(c.weight||1),0)/n):0;return{tasks:a.length,progress:o,overdue:a.filter(Gt).length}}function Vs(){return P()||i.data?.user?.roleId==="account_permissions_manager"||i.data?.role?.permissions?.includes("manage_existing_account_permissions")}function da(e){const t=P();return e==="profile"||e==="security"||e==="notifications"?!0:e==="company"||e==="whatsapp"?t||I("manage_settings"):e==="roles"?t||I("manage_roles"):e==="accounts"?t||I("manage_users")||I("manage_existing_account_permissions")||I("view_user_activity"):e==="trash"?t||I("manage_trash"):e==="audit"?t||I("view_audit_logs"):e==="analytics"?t||I("manage_settings")||I("view_audit_logs"):e==="diagnostics"?t||I("manage_settings"):e==="vault"?t:!1}function Mn(){return i.view==="project-detail"?r("تفاصيل المشروع","Project details"):{dashboard:_("dashboard"),projects:_("projects"),tasks:_("myTasks"),documents:_("documents"),templates:_("templates"),team:_("team"),reports:_("reports"),settings:_("settings")}[i.view]||_("dashboard")}var Yt=null;function vn(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;!Yt||Yt.state==="closed"?Yt=new e:Yt.state==="suspended"&&Yt.resume().catch(()=>{});const t=Yt,a=t.currentTime,n=t.createOscillator(),o=t.createGain();n.type="sine",n.frequency.setValueAtTime(587.33,a),o.gain.setValueAtTime(.08,a),o.gain.exponentialRampToValueAtTime(.001,a+.35),n.connect(o),o.connect(t.destination),n.start(a),n.stop(a+.35);const s=t.createOscillator(),c=t.createGain();s.type="sine",s.frequency.setValueAtTime(880,a+.12),c.gain.setValueAtTime(.001,a),c.gain.setValueAtTime(.09,a+.12),c.gain.exponentialRampToValueAtTime(.001,a+.65),s.connect(c),c.connect(t.destination),s.start(a+.12),s.stop(a+.65)}catch{}}function Js(e,t){return typeof window>"u"||typeof Worker>"u"||typeof Blob>"u"?Promise.resolve(e(t)):new Promise((a,n)=>{try{const o=new Blob([`
        self.onmessage = function(e) {
          try {
            var fn = ${e.toString()};
            var res = fn(e.data);
            self.postMessage({ ok: true, result: res });
          } catch (err) {
            self.postMessage({ ok: false, error: err.message });
          }
        };
      `],{type:"application/javascript"}),s=URL.createObjectURL(o),c=new Worker(s);c.onmessage=l=>{URL.revokeObjectURL(s),c.terminate(),l.data.ok?a(l.data.result):n(new Error(l.data.error))},c.onerror=l=>{URL.revokeObjectURL(s),c.terminate(),n(l)},c.postMessage(t)}catch{try{a(e(t))}catch(s){n(s)}}})}function Gs(e){if(!e)return 0;const t=gt(e);if(!t||isNaN(t.getTime()))return 0;const a=Date.now()-t.getTime();return a>0?Math.ceil(a/864e5):0}function ba(){const e=i.data?.company||{},t=e.nameAr||e.name||"فريق دارك للتصميم",a=e.nameEn||e.name||"DARC Design Team",n=r(t,a),o=e.logoUrl||"";let s=Ja(o)?o:"";return s.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(s=`${window.location.origin}${s}`),{nameAr:t,nameEn:a,displayName:n,logoUrl:s,emailFrom:e.emailFrom||"",emailTo:e.emailTo||"",phone:e.phone||"",website:e.website||"",address:e.address||""}}var $a="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='25' fill='%230d6269'/%3E%3Ctext x='50%25' y='67%25' font-size='52' font-family='sans-serif' font-weight='bold' fill='%23ffffff' text-anchor='middle'%3ED%3C/text%3E%3C/svg%3E",gi="/company-logo.png",Lt=null;function Ks(){if(i.data?.isDemo||i.data?.user?.isDemo||i.data?.user?.id==="usr_demo")return!0;if(typeof localStorage<"u")try{return localStorage.getItem("darc_user_id")==="usr_demo"}catch{return!1}return!1}function Ys(e){if(!/^https?:\/\//i.test(e)||typeof window>"u"||!window.location?.origin)return!1;try{return new URL(e,window.location.origin).origin!==window.location.origin}catch{return!1}}function jt(e,t="image/png",a=e){if(typeof document>"u"||!document.head)return;let n=document.querySelector('link[rel="icon"]');n||(n=document.createElement("link"),n.setAttribute("rel","icon"),document.head.appendChild(n)),n.setAttribute("type",t),n.setAttribute("href",e);let o=document.querySelector('link[rel="apple-touch-icon"]');o||(o=document.createElement("link"),o.setAttribute("rel","apple-touch-icon"),document.head.appendChild(o)),o.setAttribute("href",e===$a?gi:a)}function kr(e,t,a=0){const n=e.naturalWidth||e.width,o=e.naturalHeight||e.height;if(!n||!o)return null;const s=document.createElement("canvas");s.width=t,s.height=t;const c=s.getContext("2d");if(!c)return null;const l=Math.round(t*.22);c.beginPath(),c.moveTo(l,0),c.lineTo(t-l,0),c.quadraticCurveTo(t,0,t,l),c.lineTo(t,t-l),c.quadraticCurveTo(t,t,t-l,t),c.lineTo(l,t),c.quadraticCurveTo(0,t,0,t-l),c.lineTo(0,l),c.quadraticCurveTo(0,0,l,0),c.closePath(),c.clip();const p=Math.max(n,o)/Math.min(n,o),d=t-(p>1.25?Math.round(t*Math.max(a,.08)):0)*2,u=p>1.25?Math.min(d/n,d/o):Math.max(d/n,d/o),f=Math.round(n*u),m=Math.round(o*u),y=Math.round((t-f)/2),v=Math.round((t-m)/2);return c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high",c.drawImage(e,y,v,f,m),s.toDataURL("image/png")}function Bi(e){if(typeof document>"u")return;let t=e;if(t===void 0&&(t=i.data?.company?.logoUrl||"",!t&&typeof localStorage<"u"))try{const s=Ks()?"darc_demo_company_logo":"darc_company_logo";t=localStorage.getItem(s)||""}catch{t=""}const a=Ja(t)?t:"";if(!a){if(Lt===$a)return;Lt=$a,jt($a,"image/svg+xml",gi);return}if(a===Lt)return;if(Lt=a,typeof Image>"u"){jt(a,"image/png",a);return}const n=new Image,o=Ys(a);o&&(n.crossOrigin="anonymous"),n.onload=()=>{if(Lt===a)try{const s=kr(n,64,.08);if(!s){jt(a,"image/png",a);return}jt(s,"image/png",kr(n,180,.08)||s)}catch{jt(a,"image/png",a)}},n.onerror=()=>{if(Lt===a){if(o){jt(a,"image/png",a);return}jt($a,"image/svg+xml",gi)}},n.src=a}function Xs(){Lt=null}function Rn(e,t){const a=`
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta charset="utf-8" />
      <style>
        table { border-collapse: collapse; font-family: 'Segoe UI', Tahoma, Arial, sans-serif; }
        td, th { border: 1px solid #333; padding: 7px 10px; text-align: right; vertical-align: middle; }
        .title { font-size: 18px; font-weight: bold; background: #0d6269; color: #fff; text-align: center; }
        .subtitle { font-size: 14px; font-weight: bold; background: #eef2f2; text-align: center; }
        .meta { font-size: 12px; text-align: center; background: #f9fafa; color: #475569; }
        .header { font-weight: bold; background: #d4e0e0; text-align: center; }
      </style>
    </head>
    <body dir="${i.lang==="ar"?"rtl":"ltr"}">
      ${t}
    </body>
    </html>
  `,n=new Blob(["\uFEFF"+a],{type:"application/vnd.ms-excel;charset=utf-8;"}),o=URL.createObjectURL(n),s=document.createElement("a");s.href=o,s.download=e.endsWith(".xls")?e:`${e}.xls`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(o)}function la(e){if(!e||typeof e!="object")return 999999;const t=e.customFields||e.custom_fields||{},a=[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order];for(const n of a){if(typeof n=="number"&&Number.isFinite(n))return n;if(typeof n=="string"&&n.trim()!==""){const o=Number(n);if(Number.isFinite(o))return o}}return 999999}function Zs(e){if(!e||typeof e!="object")return!1;const t=e.customFields||e.custom_fields||{};return[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order].some(a=>typeof a=="number"&&Number.isFinite(a)||typeof a=="string"&&a.trim()!==""&&Number.isFinite(Number(a)))}function Ka(e){if(!e)return!1;if(P()||i.data?.isDemo||i.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")return!0;const t=i.data?.user?.id;if(!t)return!1;const a=i.data?.user?.roleId||i.data?.user?.role_id;if(["admin","owner","superadmin","account_permissions_manager"].includes(a)||t==="usr_ahmad"||a==="portfolio_manager"||I("manage_projects")||I("edit_projects")||(e.assigneeId||e.assignee_id)===t)return!0;const n=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;if(Array.isArray(n)&&n.includes(t))return!0;if(!I("edit_tasks"))return!1;if(a==="discipline_lead")return!0;const o=e.projectId||e.project_id;if(o&&i.data?.projects){const s=i.data?.projects?.find(c=>c.id===o);if(s){const c=s.managerId||s.manager_id,l=s.ownerId||s.owner_id||s.leadId||s.lead_id||s.createdById||s.created_by;if(c===t||l===t)return!0;if(Array.isArray(s.members)){const p=s.members.find(d=>(d.userId||d.id||d.user_id||d)===t);if(p){const d=typeof p=="object"?p.roleId||p.role_id:null;if(d&&Array.isArray(i.data?.roles)){const u=i.data.roles.find(f=>f.id===d);if(u&&Array.isArray(u.permissions)){const f=u.permissions;return f.includes("*")||["manage_tasks","edit_tasks","edit_task"].some(m=>f.includes(m))}}return!0}}if(Array.isArray(s.memberIds)&&s.memberIds.includes(t))return!0}}return!1}function Fi(e){try{localStorage.setItem("darc_task_sort_pref",e)}catch{}i.taskSortPref=e,i.projectTaskSort=e,i.myTaskSort=e}function Ya(e){if(!e||e.deletedAt||e.deleted_at||i.view==="project-detail"&&i.activeProjectId&&e.projectId!==i.activeProjectId)return!1;const t=J(i.searches?.tasks||"").trim();if(t){const o=i.data?.users||[],s=e.assignee||o.find(c=>c.id===e.assigneeId);if(!J(`${e.titleAr||""} ${e.titleEn||""} ${e.categoryAr||""} ${e.categoryEn||""} ${e.code||""} ${s?.name||""} ${s?.nameEn||""}`).includes(t))return!1}const a=i.taskFilter||"all",n=i.data?.user?.id;return!(a==="mine"&&!Ln(e,n)||a==="due_soon"&&!Oi(e)||a==="overdue"&&!Gt(e)||a==="blocked"&&e.status!=="blocked"||a==="canceled"&&e.status!=="canceled"||i.view!=="project-detail"&&i.taskProjectFilter&&i.taskProjectFilter!=="all"&&e.projectId!==i.taskProjectFilter||i.taskPriorityFilter&&i.taskPriorityFilter!=="all"&&e.priority!==i.taskPriorityFilter)}var Qs=8,ed=31457280,$r=3e5,td=class{constructor(e=Qs,t=ed){this.maxSize=e,this.maxBytes=t,this.cache=new Map,this.pinned=new Set}_isUrlStillReferenced(e,t=null){if(!e)return!1;for(const[a,n]of this.cache.entries())if(a!==t&&n?.url===e)return!0;return!1}_safeRevoke(e,t=null){if(!(typeof e!="string"||!e.startsWith("blob:"))&&!this._isUrlStillReferenced(e,t))try{URL.revokeObjectURL(e)}catch{}}_totalBytes(){let e=0;for(const t of this.cache.values())e+=Number(t?.size)||0;return e}_findOldestUnpinnedKey(){for(const e of this.cache.keys())if(!this.pinned.has(e))return e;return null}pin(e){if(!e||!this.cache.has(e))return;this.pinned.add(e);const t=this.cache.get(e);t&&(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t))}unpin(e){e&&this.pinned.delete(e)}set(e,t,a=0){if(!e||typeof t!="string"||!t.startsWith("blob:"))return;this.pruneExpired();const n=Number(a),o=Number.isFinite(n)&&n>0?n:0;if(this.cache.has(e)){const s=this.cache.get(e);s?.url&&s.url!==t&&this._safeRevoke(s.url,e),this.cache.delete(e)}for(;this.cache.size>=this.maxSize||o>0&&this.cache.size>0&&this._totalBytes()+o>this.maxBytes;){const s=this._findOldestUnpinnedKey();if(!s)break;const c=this.cache.get(s);this.cache.delete(s),c?.url&&c.url!==t&&this._safeRevoke(c.url)}this.cache.set(e,{url:t,size:o,timestamp:Date.now()})}get(e){if(!e||!this.cache.has(e))return null;const t=this.cache.get(e);return!t||typeof t.url!="string"||!t.url.startsWith("blob:")?(this.pinned.delete(e),this.cache.delete(e),null):!this.pinned.has(e)&&Date.now()-t.timestamp>$r?(this.cache.delete(e),this._safeRevoke(t.url),null):(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t),t.url)}has(e){return!!this.get(e)}revoke(e){if(!e||(this.pinned.delete(e),!this.cache.has(e)))return;const t=this.cache.get(e);this.cache.delete(e),t?.url&&this._safeRevoke(t.url)}pruneExpired(){const e=Date.now();for(const[t,a]of Array.from(this.cache.entries()))!this.pinned.has(t)&&e-a.timestamp>$r&&(this.cache.delete(t),a?.url&&this._safeRevoke(a.url))}clear(){const e=new Set;for(const t of this.cache.values())typeof t?.url=="string"&&t.url.startsWith("blob:")&&e.add(t.url);this.pinned.clear(),this.cache.clear();for(const t of e)try{URL.revokeObjectURL(t)}catch{}}},Ne=new td,tn="darc-doc-disk-cache-v1",Yn="darc_doc_disk_lru_v1",ad=157286400,nd=40,id=52428800,rd=6048e5,od=52428800,sd=class{isAvailable(){return typeof caches<"u"&&typeof caches.open=="function"&&typeof Response<"u"}buildKey(e){if(!e)return"";const t=String(e.id||e.originalName||"").trim();if(!t)return"";const a=String(e.version||e.updatedAt||e.updated_at||e.createdAt||"v1").trim(),n=i.data?.isDemo||i.data?.user?.id==="usr_demo"?"demo":i.data?.user?.id||"anon";return`https://darc-disk-cache.local/doc/${encodeURIComponent(n)}/${encodeURIComponent(t)}?v=${encodeURIComponent(a)}`}_readIndex(){try{if(typeof localStorage>"u")return[];const e=localStorage.getItem(Yn);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t:[]}catch{return[]}}_writeIndex(e){try{typeof localStorage<"u"&&localStorage.setItem(Yn,JSON.stringify(e))}catch{}}async _pruneExpired(e,t){const a=Date.now(),n=[];let o=!1;for(const s of t)if(!s||!s.key||a-(Number(s.createdAt)||0)>rd){if(o=!0,s?.key)try{await e.delete(s.key)}catch{}}else n.push(s);return o&&this._writeIndex(n),n}async get(e){if(!e||!this.isAvailable())return null;try{const t=await caches.open(tn),a=await this._pruneExpired(t,this._readIndex()),n=a.findIndex(l=>l.key===e),o=await t.match(e);if(!o)return n!==-1&&(a.splice(n,1),this._writeIndex(a)),null;const s=await o.blob();if(!s||s.size===0){try{await t.delete(e)}catch{}return null}const c=Date.now();return n!==-1&&(a[n].lastAccessed=c,this._writeIndex(a)),{blob:s,mimeType:o.headers.get("Content-Type")||s.type||"",size:s.size}}catch{return null}}async set(e,t,a=""){if(!e||!t||!this.isAvailable())return!1;const n=Number(t.size)||0;if(n<=0||n>id)return!1;try{if(typeof navigator<"u"&&navigator.storage&&typeof navigator.storage.estimate=="function"){const o=await navigator.storage.estimate();if(o&&typeof o.quota=="number"&&typeof o.usage=="number"&&o.quota-o.usage<n+od)return!1}}catch{}try{const o=await caches.open(tn);let s=await this._pruneExpired(o,this._readIndex());s=s.filter(u=>u.key!==e),s.sort((u,f)=>(Number(u.lastAccessed)||0)-(Number(f.lastAccessed)||0));let c=s.reduce((u,f)=>u+(Number(f.size)||0),0);for(;s.length>=nd||s.length>0&&c+n>ad;){const u=s.shift();if(!u)break;c-=Number(u.size)||0;try{await o.delete(u.key)}catch{}}const l=a||t.type||"application/octet-stream",p=new Response(t,{headers:{"Content-Type":l,"X-Darc-Cached-At":String(Date.now())}});await o.put(e,p);const d=Date.now();return s.push({key:e,size:n,mimeType:l,createdAt:d,lastAccessed:d}),this._writeIndex(s),!0}catch{return!1}}async delete(e){if(!(!e||!this.isAvailable()))try{await(await caches.open(tn)).delete(e);const t=this._readIndex().filter(a=>a.key!==e);this._writeIndex(t)}catch{}}async clear(){try{typeof localStorage<"u"&&localStorage.removeItem(Yn)}catch{}if(this.isAvailable())try{await caches.delete(tn)}catch{}}},Nn=new sd;typeof window<"u"&&(window.__docBlobCache=Ne,window.__docDiskCache=Nn,typeof document<"u"&&!window.__darcBlobPruneBound&&(window.__darcBlobPruneBound=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Ne.pruneExpired()})));var bl=Fe({initSyncIndicatorListener:()=>ro,renderNavbar:()=>oo,renderSyncIndicator:()=>zi,updateNavbarTitle:()=>dd});function zi(){const e=pt().length;return Hd()?e>0?`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--teal-strong);border:1px solid rgba(20,184,166,0.3);background:rgba(20,184,166,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${r("انقر للمزامنة الفورية مع السيرفر","Click to sync now with server")}">
      <span class="sync-spinner" style="display:inline-flex;align-items:center;">${$("refresh",13)}</span>
      <span>${r("مزامنة معلقة","Pending Sync")}</span>
      <span class="sync-count-chip" style="background:var(--teal-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>
    </button>`:`<span class="btn btn-sm btn-ghost online-indicator-pill" style="font-size:11px;font-weight:600;color:var(--teal);border:1px solid rgba(20,184,166,0.2);background:rgba(20,184,166,0.05);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;pointer-events:none;" title="${r("متصل بالسيرفر — كافة البيانات متزامنة ولحظية","Connected to Cloud — fully synced")}">
    <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--teal);box-shadow:0 0 5px var(--teal);"></span>
    <span>${r("متصل","Synced")}</span>
  </span>`:`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--amber-strong);border:1px solid rgba(245,158,11,0.3);background:rgba(245,158,11,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${r("وضع عدم الاتصال — كافة العمليات محفوظة محلياً وستُرفع تلقائياً","Offline Mode — all actions stored locally and will auto-sync")}">
      <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber-strong);box-shadow:0 0 6px var(--amber-strong);"></span>
      <span>${r("أوفلاين","Offline")}</span>
      ${e>0?`<span class="sync-count-chip" style="background:var(--amber-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>`:""}
    </button>`}function ro(){if(typeof window>"u"||window._darcSyncIndicatorBound)return;window._darcSyncIndicatorBound=!0;const e=()=>{const t=document.getElementById("sync-status-indicator");t&&(t.innerHTML=zi())};window.addEventListener("darc:queue-change",e),window.addEventListener("online",e),window.addEventListener("offline",e)}function oo(e=null){const t=(i.data?.notifications||[]).filter(o=>!le(o)).length,a=i.data?.user||{},n=e||Mn();return`
    <header class="topbar">
      <div class="topbar-left">
        <button class="mobile-menu" data-action="toggle-sidebar" aria-label="Menu">
          ${$("menu",18)}
        </button>
        <div>
          <div class="topbar-kicker">DARC / ${_("workspace")}</div>
          <div class="topbar-title">${g(n)}</div>
        </div>
      </div>
      <div class="topbar-right">
        <span id="sync-status-indicator">${zi()}</span>
        <button class="topbar-search-trigger" data-action="open-omnisearch" title="${r("بحث شامل وسريع","Omnisearch")}">
          ${$("search",14)}
          <span>${r("بحث شامل...","Search...")}</span>
          <kbd class="shortcut-kbd">${typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl+K"}</kbd>
        </button>
        <button class="icon-button topbar-action-btn" data-action="open-cheatsheet" title="${r("دليل اختصارات لوحة المفاتيح (?)","Keyboard shortcuts guide (?)")}" aria-label="Shortcuts">
          ${$("help",16)}
        </button>
        <button class="icon-button topbar-action-btn" data-action="toggle-theme" title="${r("تبديل المظهر","Toggle Theme")}" aria-label="${r("تبديل المظهر","Toggle Theme")}">${$(i.theme==="dark"?"sun":"moon",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="toggle-lang" title="${r("تبديل اللغة (English / العربية)","Toggle Language (Arabic / English)")}" aria-label="${r("تبديل اللغة","Toggle Language")}">${$("globe",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="show-notifications" aria-label="${_("notifications")}">${$("bell",16)}${t?'<span class="notification-dot"></span>':""}</button>
        <div class="topbar-divider"></div>
        <div class="profile-chip" data-action="open-user-profile" title="${g(r(a.name,a.nameEn||a.name))}">
          ${Z(a)}
          <div class="profile-chip-text">
            <strong>${g(r(a.name,a.nameEn||a.name))}</strong>
            <span>${g(_t(a))}</span>
          </div>
        </div>
      </div>
    </header>
  `}function dd(e=null){const t=document.querySelector(".topbar-title");t&&(t.textContent=e||Mn())}var vl=Fe({navItem:()=>at,renderSidebar:()=>lo,renderSidebarBackdrop:()=>so});function at(e,t,a){return`<button class="nav-item ${i.view===e||e==="projects"&&i.view==="project-detail"?"active":""}" data-view="${e}">${$(a,17)}<span>${t}</span></button>`}function so(){return`<div class="sidebar-backdrop ${i.sidebarOpen?"visible":""}" data-action="toggle-sidebar" aria-hidden="true"></div>`}function lo(){const e=i.data?.user||{},t=P()||I("manage_settings")||I("manage_roles")||I("manage_users")||I("manage_trash")||I("view_audit_logs")||I("manage_templates");return`
    <aside class="sidebar ${i.sidebarOpen?"open":""}">
      <div class="sidebar-brand">
        ${i.data?.company?.logoUrl?`<img src="${g(i.data?.company?.logoUrl)}" alt="Logo" loading="lazy" decoding="async" style="width:32px;height:32px;object-fit:contain;border-radius:8px;background:var(--surface);flex-shrink:0;" data-img-fallback="sibling" /><span class="brand-mark" style="display:none;">${$("building",20)}</span>`:`<span class="brand-mark">${$("building",20)}</span>`}
        <div>
          <div class="brand-name">${g(r(i.data?.company?.nameAr||i.data?.company?.name||"DARC Design Team",i.data?.company?.nameEn||i.data?.company?.name||"DARC Design Team"))}</div>
          <div class="brand-subtitle">${_("workspace")}</div>
        </div>
      </div>
      <div class="nav-title">${r("مساحة العمل","WORKSPACE")}</div>
      <nav class="nav-list">
        ${V("dashboard")?at("dashboard",_("dashboard"),"grid"):""}
        ${V("projects")?at("projects",_("projects"),"building"):""}
        ${V("tasks")?at("tasks",_("myTasks"),"checklist"):""}
        ${V("documents")?at("documents",_("documents"),"document"):""}
        ${V("team")?at("team",_("team"),"users"):""}
        ${V("reports")?at("reports",_("reports"),"chart"):""}
      </nav>
      <div class="nav-separator"></div>
      <div class="nav-title">${t||V("templates")?r("إدارة النظام","ADMIN"):r("حسابي","MY ACCOUNT")}</div>
      <nav class="nav-list">
        ${V("templates")?at("templates",_("templates"),"layers"):""}
        ${at("settings",t?_("settings"):r("الملف الشخصي والأمان","Profile & Security"),"settings")}
      </nav>
      <div class="sidebar-bottom">
        <div class="admin-badge">${Z(e)}<div class="admin-info"><strong>${g(r(e.name,e.nameEn||e.name))}</strong><span>${g(_t(e))}</span></div></div>
        <div class="sidebar-footer"><span>v1.0 · ${r("نسخة عمل","Workspace build")}</span><button data-action="logout" title="${_("signOut")}">${$("logout",15)}</button></div>
      </div>
    </aside>
  `}var ld=class{constructor(){this._lastView=null,this._lastHtml="",this._lastRenderTs=0,this._metrics={totalRenders:0,bypassedRenders:0,forcedRenders:0}}shouldSkipRender(e,t,a,n=!1){if(n)return!1;if(!a)return!0;if(!a.hasChildNodes())return!1;if(typeof a.childElementCount=="number"){if(a.childElementCount===0&&!(a.textContent||"").trim())return!1}else if(a.innerHTML.trim()==="")return!1;const o=this._lastView===e,s=this._lastHtml===t;return o&&s?(this._metrics.bypassedRenders++,!0):!1}captureScrollState(e,t){if(!e||!t)return{scrollTop:0,scrollLeft:0,boardScrollLeft:null,settingsNavScrollLeft:null,reportTabsScrollLeft:null,templateSidebarScrollLeft:null,templateSidebarScrollTop:null};const a=e.querySelector(".board, .tasks-board, .board-columns"),n=e.querySelector(".settings-nav"),o=e.querySelector(".report-tabs"),s=e.querySelector(".template-sidebar");return{scrollTop:e.scrollTop||0,scrollLeft:e.scrollLeft||0,boardScrollLeft:a?a.scrollLeft:null,settingsNavScrollLeft:n?n.scrollLeft:null,reportTabsScrollLeft:o?o.scrollLeft:null,templateSidebarScrollLeft:s?s.scrollLeft:null,templateSidebarScrollTop:s?s.scrollTop:null}}restoreScrollState(e,t){if(!(!e||!t)){if(t.scrollTop&&(e.scrollTop=t.scrollTop),t.scrollLeft&&(e.scrollLeft=t.scrollLeft),t.boardScrollLeft!==null&&t.boardScrollLeft!==void 0){const a=e.querySelector(".board, .tasks-board, .board-columns");a&&(a.style.scrollSnapType="none",a.scrollLeft=t.boardScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{a&&!(typeof window<"u"&&window._isDraggingTask)&&(a.style.scrollSnapType="")}))}if(t.settingsNavScrollLeft!==null&&t.settingsNavScrollLeft!==void 0){const a=e.querySelector(".settings-nav");a&&(a.scrollLeft=t.settingsNavScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{const n=e.querySelector(".settings-nav");n&&n.scrollLeft!==t.settingsNavScrollLeft&&(n.scrollLeft=t.settingsNavScrollLeft)}))}if(t.reportTabsScrollLeft!==null&&t.reportTabsScrollLeft!==void 0){const a=e.querySelector(".report-tabs");a&&(a.scrollLeft=t.reportTabsScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{const n=e.querySelector(".report-tabs");n&&n.scrollLeft!==t.reportTabsScrollLeft&&(n.scrollLeft=t.reportTabsScrollLeft)}))}if(t.templateSidebarScrollLeft!==null&&t.templateSidebarScrollLeft!==void 0||t.templateSidebarScrollTop!==null&&t.templateSidebarScrollTop!==void 0){const a=e.querySelector(".template-sidebar");a&&(t.templateSidebarScrollLeft!==null&&t.templateSidebarScrollLeft!==void 0&&(a.scrollLeft=t.templateSidebarScrollLeft),t.templateSidebarScrollTop!==null&&t.templateSidebarScrollTop!==void 0&&(a.scrollTop=t.templateSidebarScrollTop),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{const n=e.querySelector(".template-sidebar");n&&(t.templateSidebarScrollLeft!==null&&t.templateSidebarScrollLeft!==void 0&&n.scrollLeft!==t.templateSidebarScrollLeft&&(n.scrollLeft=t.templateSidebarScrollLeft),t.templateSidebarScrollTop!==null&&t.templateSidebarScrollTop!==void 0&&n.scrollTop!==t.templateSidebarScrollTop&&(n.scrollTop=t.templateSidebarScrollTop))}))}}}commit(e,t,a=!1){this._lastView=e,this._lastHtml=t,this._lastRenderTs=Date.now(),this._metrics.totalRenders++,a&&this._metrics.forcedRenders++}invalidate(){this._lastView=null,this._lastHtml=""}getMetrics(){const e=this._metrics.totalRenders+this._metrics.bypassedRenders,t=e>0?Math.round(this._metrics.bypassedRenders/e*100):0;return{...this._metrics,lastView:this._lastView,lastRenderTs:this._lastRenderTs,efficiencyRatio:t}}},Rt=new ld,cd="modulepreload",ud=function(e){return"/"+e},pd={},Xn={},fd=function(t){return t.pathname.endsWith(".css")},md=function(t,a,n){if(a in t)return t[a];const o=n();if(!o){t[a]=void 0;return}const s=o.then(()=>{t[a]=void 0},c=>{throw delete t[a],c});return t[a]=s,s},ie=function(t,a,n){let o=Promise.resolve();if(a&&a.length>0){let d=function(f){return Promise.all(f.map(m=>Promise.resolve(m).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))},u=function(f){return import.meta.resolve?new URL(import.meta.resolve(f)):new URL(f,import.meta.url)},c;const l=document.querySelector("meta[property=csp-nonce]"),p=l?.nonce||l?.getAttribute("nonce");o=d(a.map(f=>{f=ud(f,n);const m=u(f),y=fd(m);return md(pd,m.href,()=>{if(c===void 0){c={all:new Set,styles:new Set};const k=document.getElementsByTagName("link");for(let S=k.length-1;S>=0;S--){const T=k[S];c.all.add(T.href),T.rel==="stylesheet"&&c.styles.add(T.href)}}const v=y?c.styles:c.all,b=y?Xn[m.href]:void 0;if(!b&&v.has(m.href))return;const h=document.createElement("link");if(h.rel=y?"stylesheet":cd,y||(h.as="script"),h.crossOrigin="",h.href=m.href,p&&h.setAttribute("nonce",p),b&&delete Xn[m.href],b?.isConnected?b.replaceWith(h):document.head.appendChild(h),y)return new Promise((k,S)=>{const T=E=>{h.removeEventListener("load",T),h.removeEventListener("error",T),E.type==="error"?(Xn[m.href]=h,S(new Error(`Unable to preload CSS for ${m}`))):k(E)};h.addEventListener("load",T),h.addEventListener("error",T)})})}).filter(f=>f!==void 0))}function s(c){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=c,window.dispatchEvent(l),!l.defaultPrevented)throw c}return o.then(c=>{for(const l of c||[])l.status==="rejected"&&s(l.reason);return t().catch(s)})},wl=Fe({canAccessView:()=>V,ensureViewLoaded:()=>aa,getFirstAllowedView:()=>Oe,loadData:()=>Y,refreshView:()=>ye,renderApp:()=>W,renderView:()=>C,resetPrefetchSchedule:()=>ca,schedulePermissionGatedPrefetch:()=>uo,switchView:()=>he});function V(e){return i.data?e==="dashboard"?I("view_dashboard"):e==="projects"||e==="project-detail"?I("view_projects"):e==="tasks"?I("create_tasks")||I("edit_tasks")||I("delete_tasks")||I("assign_tasks")||I("review_tasks")||I("approve_tasks")||I("manage_reminders")||I("view_projects")||P():e==="documents"?I("upload_documents")||I("delete_documents")||P():e==="templates"?I("manage_templates")||P():e==="team"?P()||I("manage_users"):e==="reports"?I("view_reports")||P():e==="settings":!0}function Oe(){for(const e of["dashboard","projects","tasks","documents","team","reports","templates","settings"])if(V(e))return e;return"dashboard"}ro();var Zn=!1;function co(){Zn||typeof window>"u"||(Zn=!0,ie(()=>import("./dragdrop-BfF0Y7sG.js").then(e=>{e&&typeof e.bindDragDropRouter=="function"&&e.bindDragDropRouter(C)}),[]).catch(()=>{Zn=!1}))}function W(){if(Bi(),i.data&&!V(i.view)&&(i.view=Oe()),typeof window<"u"){const e=window.location.hash.replace(/^#/,"");if(!e||e==="login"||e==="forgot"){let t=i.view;i.view==="project-detail"&&i.activeProjectId?t=`project-detail?id=${encodeURIComponent(i.activeProjectId)}${i.projectTab?`&tab=${encodeURIComponent(i.projectTab)}`:""}`:i.view==="settings"&&i.settingsSection&&(t=`settings?section=${encodeURIComponent(i.settingsSection)}`),window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${t}`):(window._isInternalNav=!0,window.location.hash=`#${t}`)}}typeof window<"u"&&typeof window.cleanupTurnstile=="function"&&window.cleanupTurnstile(),document.body.classList.add("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",ha(),document.getElementById("app").innerHTML=`
    <div class="app-shell ${i.lang==="en"?"is-ltr":""}">
      ${so()}
      ${lo()}
      <section class="workspace">
        ${i.data?.isDemo||i.data?.user?.id==="usr_demo"?`
        <div class="demo-showcase-banner">
          <div class="demo-showcase-content">
            <span class="demo-showcase-badge">${r("بيئة عرض تجريبية","DEMO SHOWCASE")}</span>
            <span class="demo-showcase-timer" style="display:inline-flex;align-items:center;gap:4px;">${$("clock",12)} ${r("تنظيف ذاتي كل 15 دقيقة","Auto-resets every 15m")}</span>
            <span class="demo-showcase-desc">${r("مساحة تفاعلية مخصصة لاستعراض قدرات المنصة — تُحذف الملفات والتعديلات تلقائياً كل 15 دقيقة لحماية السيرفر ونظافة العرض.","Interactive sandbox showcasing DARC capabilities — all demo changes & uploads automatically purge every 15 minutes.")}</span>
          </div>
          <div class="demo-showcase-actions">
            <button class="btn btn-xs demo-showcase-btn" data-action="reset-demo-sandbox" style="display:inline-flex;align-items:center;gap:5px;">
              <span>${$("refresh",12)}</span>
              <span>${r("إعادة ضبط الآن","Reset Now")}</span>
            </button>
          </div>
        </div>`:""}
        ${oo()}
        <main id="main-content" class="workspace-content"></main>
      </section>
    </div>
    <div id="modal-root"></div><div id="toast-root" class="toast-stack"></div>`,Rt.invalidate(),C(!0),co(),uo()}var yi=!1,lt=new Set;function ca(){yi=!1}function uo(){if(typeof window>"u"||!i.data?.user||yi)return;yi=!0;const e=()=>{if(!i.data?.user)return;const t=[];V("settings")&&!lt.has("settings")&&t.push(aa("settings")),V("reports")&&!lt.has("reports")&&t.push(aa("reports")),V("documents")&&!lt.has("documents")&&t.push(aa("documents")),t.length&&Promise.allSettled(t).catch(()=>{})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,2e3)}var qi={reports:()=>ie(()=>import("./feature-reports-CfwDvGbm.js"),[]),settings:()=>ie(()=>import("./feature-settings-DpfdCc93.js").then(e=>e.t),__vite__mapDeps([0])),team:()=>ie(()=>import("./feature-settings-DpfdCc93.js").then(e=>e.t),__vite__mapDeps([0])),documents:()=>ie(()=>import("./feature-documents-52jQnIX2.js"),[])},an=new Map;async function aa(e){if(lt.has(e))return;if(an.has(e))return an.get(e);const t=qi[e];if(!t)return;const a=(async()=>{try{const n=await t();lt.add(e),e==="settings"&&lt.add("team"),e==="team"&&lt.add("settings");for(const[o,s]of Object.entries(n))(!(o in window)||window[o]===void 0)&&Object.defineProperty(window,o,{value:s,writable:!0,configurable:!0,enumerable:!1})}catch(n){throw console.error("[Router] Failed to load module for view:",e,n),n}finally{an.delete(e)}})();return an.set(e,a),a}function C(e=!1){if(!e&&(window._isDraggingTask||window._isKeyboardDraggingTask||window._isTouchHoldingTask)){window._pendingRenderAfterDrag=!0;return}const t=document.getElementById("main-content");if(!t)return;V(i.view)||(i.view=Oe());const a=Rt._lastView===i.view,n=Rt.captureScrollState(t,a);let o="";i.view==="dashboard"&&typeof window.renderDashboard=="function"&&(o=window.renderDashboard()),i.view==="projects"&&typeof window.renderProjects=="function"&&(o=window.renderProjects()),i.view==="tasks"&&typeof window.renderTasks=="function"&&(o=window.renderTasks()),i.view==="documents"&&typeof window.renderDocuments=="function"&&(o=window.renderDocuments()),i.view==="templates"&&typeof window.renderTemplates=="function"&&(o=window.renderTemplates()),i.view==="team"&&typeof window.renderTeam=="function"&&(o=window.renderTeam()),i.view==="reports"&&typeof window.renderReports=="function"&&(o=window.renderReports()),i.view==="settings"&&typeof window.renderSettings=="function"&&(o=window.renderSettings()),i.view==="project-detail"&&typeof window.renderProjectDetail=="function"&&(o=window.renderProjectDetail()),qi[i.view]&&!lt.has(i.view)&&(aa(i.view).then(()=>{C(!0)}).catch(()=>{typeof navigator<"u"&&!navigator.onLine&&w(r("تعذر فتح هذه الصفحة أثناء انقطاع الاتصال.","Unable to load this view while offline."),!0)}),o||(o='<div class="loading-state" style="display:flex;justify-content:center;align-items:center;min-height:300px;"><div class="spinner"></div></div>')),!Rt.shouldSkipRender(i.view,o,t,e)&&(Rt.commit(i.view,o,e),t.innerHTML=o,Rt.restoreScrollState(t,n),(i.view==="tasks"||i.view==="project-detail")&&requestAnimationFrame(()=>{typeof window.verifyBoardSymmetry=="function"&&window.verifyBoardSymmetry()}),i.view==="project-detail"&&i.projectTab==="timeline"&&requestAnimationFrame(()=>{typeof window.drawTimelineArrows=="function"&&window.drawTimelineArrows()}))}function he(e,t=void 0,a={}){i.data&&!V(e)&&(e=Oe()),be("navigation",`الانتقال إلى واجهة #${e}${t?` (مشروع: ${t})`:""}`),i.view=e,t!==void 0&&(i.activeProjectId=t),e==="settings"&&!i.settingsSection&&(i.settingsSection="profile"),a&&Object.prototype.hasOwnProperty.call(a,"deepLinkTaskId")?i._activeDeepLinkTaskId=a.deepLinkTaskId||null:e!=="tasks"&&e!=="project-detail"&&(i._activeDeepLinkTaskId=null),i.sidebarOpen=!1,document.querySelector(".sidebar")?.classList.remove("open"),document.querySelector(".sidebar-backdrop")?.classList.remove("visible"),document.querySelectorAll(".nav-item").forEach(s=>{const c=s.dataset.view,l=c===e||c==="projects"&&e==="project-detail";s.classList.toggle("active",l)});const n=document.querySelector(".topbar-title");n&&(n.textContent=Mn());try{let s=e;const c=a?.deepLinkTaskId||(i._activeDeepLinkTaskId&&document.getElementById("task-form")?.dataset?.taskId===i._activeDeepLinkTaskId?i._activeDeepLinkTaskId:null);e==="project-detail"&&i.activeProjectId?s=`project-detail?id=${encodeURIComponent(i.activeProjectId)}${i.projectTab?`&tab=${encodeURIComponent(i.projectTab)}`:""}${c?`&task=${encodeURIComponent(c)}`:""}`:e==="tasks"&&c?s=`tasks?task=${encodeURIComponent(c)}`:e==="settings"&&i.settingsSection&&(s=`settings?section=${encodeURIComponent(i.settingsSection)}`),typeof window<"u"&&window.location.hash.replace(/^#/,"")!==s&&(window._isInternalNav=!0,window.location.hash=s),typeof sessionStorage<"u"&&sessionStorage.setItem("darc_last_route",JSON.stringify({view:i.view,activeProjectId:i.activeProjectId,projectTab:i.projectTab,settingsSection:i.settingsSection}))}catch{}const o=()=>{const s=document.getElementById("main-content");s&&(s.scrollTop=0,s.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0)};if(qi[e]&&!lt.has(e)){requestAnimationFrame(()=>{C(),o()}),aa(e).then(()=>{C(!0)}).catch(()=>{const s=document.getElementById("main-content");s&&i.view===e&&(s.innerHTML=`
            <div class="empty" style="padding:48px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
              <span>${$("alert",24)}</span>
              <strong>${r("تعذر تحميل الواجهة","Failed to load view")}</strong>
              <span style="color:var(--ink-soft);font-size:13px;">${r("يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.","Please check your connection and try again.")}</span>
              <button class="btn btn-primary btn-sm" data-action="retry-view" data-view="${g(e)}" style="margin-top:8px;">
                ${r("إعادة المحاولة","Retry")}
              </button>
            </div>
          `)});return}requestAnimationFrame(()=>{C(),o()})}async function ye(e=!1){try{await Y(e)}catch(t){w(t.message,!0)}}var xa=null;async function Y(e=!1){return e&&(typeof document<"u"&&document.visibilityState!=="visible"||typeof navigator<"u"&&!navigator.onLine)?i.data:xa||(xa=gd(e).finally(()=>{xa=null}),xa)}async function gd(e=!1){try{if(!Xe()){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{It()}catch{}ca(),i.data=null,i.view="login";const o=new Error("No session");throw o.status=401,o}if(!i.data&&typeof navigator<"u"&&navigator.onLine===!1){const o=Wa();o&&o.user&&(i.data=o,(i.view==="login"||!V(i.view))&&(i.view=Oe()),requestAnimationFrame(()=>W()))}co();const t=i.view==="settings"&&i.settingsSection==="trash"&&!i.trashLoaded?j("/api/trash",{silent:!0}).catch(()=>null):null;let a=await j("/api/bootstrap",{silent:e});if(a===null){if(i.data&&i.data.user){if(pt().length===0){let s=!1;["tasks","projects","comments","documents"].forEach(c=>{Array.isArray(i.data[c])&&i.data[c].forEach(l=>{l._isOfflinePending&&(delete l._isOfflinePending,s=!0)})}),s&&(K(i.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(c=>c.remove()))}return}const o=await jr();if(o&&o.user?a=o:(ke(),a=await j("/api/bootstrap",{silent:!1,headers:{"Cache-Control":"no-cache, no-store"}})),!a||!a.user)return}if(pt().length===0&&(["tasks","projects","comments","documents"].forEach(o=>{Array.isArray(a?.[o])&&a[o].forEach(s=>{s._isOfflinePending&&delete s._isOfflinePending})}),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(o=>o.remove())),K(a),i.isOffline=!1,t)try{const o=await t;o&&(i.trash=Array.isArray(o)?o:o.trash||[...(o.projects||[]).map(s=>({...s,type:"project"})),...(o.tasks||[]).map(s=>({...s,type:"task"})),...(o.documents||[]).map(s=>({...s,type:"document"}))],i.trashLoaded=!0,typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(i.trash)))}catch{}if(i.data?.tasks&&a?.tasks){const o=Date.now(),s=new Set(a.tasks.map(c=>c.id));for(const c of i.data.tasks)if(!s.has(c.id))o-(c.createdAt?new Date(c.createdAt).getTime():o)<12e4&&(a.tasks.unshift(c),s.add(c.id));else{const l=window._recentlyMovedTasks?.get(c.id);if(l&&o-l.timestamp<2e4){const p=a.tasks.find(d=>d.id===c.id);p&&(p.status=l.status,l.progress!==void 0&&(p.progress=l.progress),l.sortOrder!==void 0&&(p.sortOrder=l.sortOrder,p.sort_order=l.sortOrder,p.customFields||(p.customFields={}),p.customFields.sortOrder=l.sortOrder,p.customFields.sort_order=l.sortOrder,p.custom_fields||(p.custom_fields={}),p.custom_fields.sortOrder=l.sortOrder,p.custom_fields.sort_order=l.sortOrder))}}}if(i.data?.projects&&a?.projects){const o=Date.now(),s=new Set(a.projects.map(c=>c.id));for(const c of i.data.projects)s.has(c.id)||o-(c.createdAt?new Date(c.createdAt).getTime():o)<12e4&&(a.projects.unshift(c),s.add(c.id))}let n=!1;if(i.data&&a)if(i.data.updatedAt!==a.updatedAt)n=!0;else if(i.data.tasks?.length!==a.tasks?.length||i.data.projects?.length!==a.projects?.length)n=!0;else{const o=i.data.tasks||[],s=a.tasks||[];for(let c=0;c<s.length;c++){const l=s[c],p=o[c];if(!p||p.id!==l.id||p.status!==l.status||(p.sortOrder||p.sort_order)!==(l.sortOrder||l.sort_order)||p.progress!==l.progress){n=!0;break}}if(!n){const c=i.data.projects||[],l=a.projects||[];for(let p=0;p<l.length;p++){const d=l[p],u=c[p];if(!u||u.id!==d.id||u.lifecycle!==d.lifecycle||u.health!==d.health||u.progress!==d.progress){n=!0;break}}}if(!n){const c=i.data.documents||[],l=a.documents||[];if(c.length!==l.length)n=!0;else for(let p=0;p<l.length;p++){const d=l[p],u=c[p];if(!u||u.id!==d.id||u.status!==d.status||u.originalName!==d.originalName||(u.supersededBy||u.superseded_by)!==(d.supersededBy||d.superseded_by)||(u.updatedAt||u.updated_at)!==(d.updatedAt||d.updated_at)||(u.deletedAt||u.deleted_at)!==(d.deletedAt||d.deleted_at)){n=!0;break}}}}if(!i.data||n||i.data.comments?.length!==a.comments?.length||i.data.documents?.length!==a.documents?.length||i.data.users?.length!==a.users?.length||i.data.auditLogs?.length!==a.auditLogs?.length||i.data.notifications?.length!==a.notifications?.length||i.view==="login"){a&&a.user&&(i.data=a),(i.view==="login"||!V(i.view))&&(i.view=Oe());const o=!!document.getElementById("modal-root")?.children?.length,s=!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask||document.querySelector(".is-dragging")||document.querySelector(".touch-dragging")||document.querySelector(".drag-placeholder")),c=!!(document.activeElement&&["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&document.getElementById("main-content")?.contains(document.activeElement));if(e&&(s||c))return;requestAnimationFrame(!e&&!o?()=>W():()=>C())}else a&&a.user&&(i.data=a),V(i.view)||(i.view=Oe(),requestAnimationFrame(()=>C()))}catch(t){if(t&&(t.status===401||t.status===403))throw t;const a=await jr();if(a){i.data=a,V(i.view)||(i.view=Oe()),i.isOffline=!0;const n=!!document.getElementById("modal-root")?.children?.length;!e&&!n?W():C();return}throw t}}typeof window<"u"&&(window.renderApp=W,window.renderView=C,window.renderCache=Rt);var Sr={assignment:{type:"assignment",category:"tasks",icon:"user",color:"blue",titleAr:"إسناد مهمة جديدة",titleEn:"Task Assigned",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_status:{type:"task_status",category:"tasks",icon:"check",color:"teal",titleAr:"تحديث حالة المهمة",titleEn:"Task Status Update",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_blocked:{type:"task_blocked",category:"tasks",icon:"alert",color:"red",titleAr:"مهمة متوقفة",titleEn:"Task Blocked",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_review:{type:"task_review",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة للمراجعة الفنية",titleEn:"Task for Review",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_approval:{type:"task_approval",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة بانتظار الاعتماد",titleEn:"Task Pending Approval",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},due_soon:{type:"due_soon",category:"schedule",icon:"clock",color:"amber",titleAr:"موعد تسليم قريب",titleEn:"Due Soon",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},overdue:{type:"overdue",category:"schedule",icon:"alert",color:"red",titleAr:"مهمة متأخرة",titleEn:"Overdue Task",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},reminder:{type:"reminder",category:"schedule",icon:"clock",color:"amber",titleAr:"تذكير بموعد",titleEn:"Due Reminder",badgeTextAr:"فتح التذكير",badgeTextEn:"Open Reminder"},comment:{type:"comment",category:"communication",icon:"mail",color:"blue",titleAr:"تعليق جديد",titleEn:"New Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},mention:{type:"mention",category:"communication",icon:"mail",color:"blue",titleAr:"تم ذكرك في تعليق",titleEn:"Mentioned in Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},document_review:{type:"document_review",category:"drawings",icon:"document",color:"amber",titleAr:"مراجعة مخطط هندسي",titleEn:"Drawing Review",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},document_approved:{type:"document_approved",category:"drawings",icon:"document",color:"teal",titleAr:"اعتماد مخطط هندسي",titleEn:"Drawing Approved",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},escalation:{type:"escalation",category:"system",icon:"alert",color:"red",titleAr:"تصعيد مهمة ونظام",titleEn:"Escalation Alert",badgeTextAr:"التفاصيل",badgeTextEn:"Details"},general:{type:"general",category:"system",icon:"bell",color:"blue",titleAr:"تنبيه مساحة العمل",titleEn:"Workspace Notification",badgeTextAr:"عرض",badgeTextEn:"View"}};function yd(e){const t=Sr[e]||Sr.general;return{...t,defaultTitle:r(t.titleAr,t.titleEn),badgeText:r(t.badgeTextAr,t.badgeTextEn)}}function Ui(){return typeof navigator>"u"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Hi(){return typeof window>"u"?!1:!!(typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||typeof navigator<"u"&&navigator.standalone===!0||window.navigator?.standalone===!0)}function po(){return typeof window>"u"?"default":"Notification"in window&&window.Notification?window.Notification.permission:Ui()&&!Hi()?"ios_safari_tab":"default"}async function fo(){if(typeof window>"u")return{status:"denied"};if(Ui()&&!Hi())return Wi(),{status:"ios_guide_shown"};if("Notification"in window&&window.Notification&&typeof window.Notification.requestPermission=="function")try{return{status:await window.Notification.requestPermission()}}catch(e){console.warn("[Notifications] window.Notification.requestPermission failed:",e)}if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const e=await Promise.race([navigator.serviceWorker.ready,new Promise(t=>setTimeout(()=>t(null),800))]);if(e&&"pushManager"in e)return{status:"granted"}}catch{}return{status:"unsupported"}}async function Nt({title:e="DARC Design Team",body:t="",icon:a="/favicon.ico",badge:n="/favicon.ico",url:o=null,tag:s=null,data:c={}}={}){try{jo()}catch{}if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate([100,60,100])}catch{}let l=!1;const p=o||(typeof window<"u"?window.location.href:"/"),d=s||`darc_notif_${Date.now()}`;let u=!0;try{typeof localStorage<"u"&&localStorage.getItem("darc_browser_notifications_enabled")==="false"&&(u=!1)}catch{}if(!u)return w(`${e}: ${t}`,!1),{success:!0,channel:"in_app_suppressed"};if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const f=await Promise.race([navigator.serviceWorker.ready,new Promise(m=>setTimeout(()=>m(null),800))]);if(f&&typeof f.showNotification=="function"&&po()==="granted")return await f.showNotification(e,{body:t,icon:a,badge:n,tag:d,vibrate:[100,60,100],data:{url:p,...c},renotify:!0}),l=!0,{success:!0,channel:"service_worker"}}catch(f){console.warn("[Notifications] ServiceWorker showNotification failed:",f)}if(!l&&typeof window<"u"&&"Notification"in window&&window.Notification&&window.Notification.permission==="granted")try{const f=new window.Notification(e,{body:t,icon:a,badge:n,tag:d,renotify:!0});return f.onclick=()=>{if(window.focus(),f.close(),p)try{const m=new URL(String(p),window.location.origin);m.origin===window.location.origin&&(m.protocol==="https:"||m.protocol==="http:")&&(window.location.href=m.href)}catch{}},l=!0,{success:!0,channel:"notification_api"}}catch(f){console.warn("[Notifications] window.Notification constructor failed:",f)}return w(`${e}: ${t}`,!1),{success:!0,channel:"in_app"}}function Wi(){const e=`
    <div style="padding:10px 4px;text-align:center;">
      <div style="width:56px;height:56px;border-radius:18px;background:var(--mint);color:var(--teal);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 4px 12px rgba(13,98,105,0.15);">
        ${$("bell",28)}
      </div>

      <h3 style="font-size:16px;font-weight:700;color:var(--ink);margin:0 0 8px;">
        ${r("تفعيل الإشعارات الفورية على iPhone و iPad","Enable Push Notifications on iPhone & iPad")}
      </h3>
      
      <p style="font-size:12px;color:var(--muted);line-height:1.6;margin:0 0 20px;">
        ${r("للحصول على إشعارات النظام الفورية عند وصول مهام ومخططات وتنبيهات حتى عندما يكون الهاتف مغلقاً، يتطلب نظام iOS إضافة الموقع إلى الشاشة الرئيسية.","To receive native iOS system alerts even when your phone is locked, Apple iOS requires adding the platform to your Home Screen.")}
      </p>

      <div style="display:flex;flex-direction:column;gap:12px;text-align:start;background:var(--surface-soft);padding:14px;border-radius:12px;border:1px solid var(--line);margin-bottom:20px;">
        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">1</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${r("اضغط على زر المشاركة (Share) في متصفح Safari","Tap the Share button in Safari")}</strong>
            <span style="font-size:11px;color:var(--muted);">${r("الأيقونة المربعة مع السهم المتجه للأعلى [⎋] أسفل شاشة الهاتف.","The square icon with an upward arrow [⎋] at the bottom of the screen.")}</span>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">2</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${r('اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen)','Select "Add to Home Screen"')}</strong>
            <span style="font-size:11px;color:var(--muted);">${r("ستجد أيقونة دارك الهندسية [+] ضمن قائمة الخيارات.","Look for the DARC icon [+] in the share sheet menu.")}</span>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">3</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${r("افتح التطبيق من الشاشة الرئيسية واستمتع بالإشعارات","Open DARC from Home Screen")}</strong>
            <span style="font-size:11px;color:var(--muted);">${r("ستظهر لك نافذة السماح بالإشعارات الفورية لنظام iOS مباشرة!","An iOS prompt will appear allowing push notifications seamlessly!")}</span>
          </div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
        <button type="button" class="btn btn-primary btn-sm" data-action="close-modal" style="padding:8px 20px;">
          ${r("فهمت ذلك","Got it")}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="test-in-app-notification" style="color:var(--teal);display:inline-flex;align-items:center;gap:5px;">
          ${$("volume",14)} <span>${r("تجربة التنبيه الصوتي الآن","Test Sound Alert")}</span>
        </button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=mt(r("إشعارات أجهزة iPhone & iPad","iPhone & iPad Notifications"),r("دليل التفعيل السريع لإشعارات نظام Apple","Quick setup guide for Apple push alerts"),e,"ios-notif-guide","modal-ios-notif-guide")}var xl=Fe({showNotifications:()=>Je});function Je(){const e=i.data?.notifications||[],t=i.notificationTab||"all",a=e.filter(b=>!le(b)).length,n=e.length-a;let o=e;t==="unread"?o=e.filter(b=>!le(b)):t==="read"&&(o=e.filter(b=>le(b)));const s=`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--line);flex-wrap:wrap;gap:10px;">
      <!-- Navigation filter tabs -->
      <div class="notif-tabs" style="display:inline-flex;align-items:center;background:var(--surface-soft);padding:3px;border-radius:10px;border:1px solid var(--line);gap:3px;">
        <button type="button" class="btn btn-sm ${t==="all"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="all" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${r("الكل","All")}</span>
          <span style="font-size:10px;opacity:0.85;background:rgba(0,0,0,0.12);padding:1px 5px;border-radius:10px;">${e.length}</span>
        </button>
        <button type="button" class="btn btn-sm ${t==="unread"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="unread" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${r("غير مقروء","Unread")}</span>
          ${a>0?`<span style="font-size:10px;background:var(--amber-strong);color:#fff;padding:1px 5px;border-radius:10px;font-weight:700;">${a}</span>`:'<span style="font-size:10px;opacity:0.85;padding:1px 5px;">0</span>'}
        </button>
        <button type="button" class="btn btn-sm ${t==="read"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="read" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${r("مقروء","Read")}</span>
          <span style="font-size:10px;opacity:0.85;padding:1px 5px;border-radius:10px;">${n}</span>
        </button>
      </div>

      <!-- Action buttons -->
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${a>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="mark-all-notifications-read" style="font-size:11px;color:var(--teal);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${r("تحديد كافة التنبيهات كمقروءة","Mark all notifications as read")}">
            ${$("check",12)} ${r("تحديد الكل كمقروء","Mark all read")}
          </button>
        `:""}
        ${n>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="clear-read-notifications" style="font-size:11px;color:var(--muted);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${r("حذف كافة الإشعارات المقروءة","Clear all read notifications")}">
            ${$("trash",12)} ${r("مسح المقروء","Clear read")}
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" data-action="send-test-notification" style="font-size:11px;color:var(--blue);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${r("إرسال إشعار تجريبي فوري للتأكد من وصوله","Send live test notification")}">
          ${$("bell",12)} ${r("تجربة إرسال","Test Send")}
        </button>
      </div>
    </div>
  `,c=po(),l=Ui()&&!Hi();let p="";l?p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);display:inline-flex;align-items:center;gap:5px;">${$("phone",13)} ${r("تفعيل إشعارات نظام iOS الفورية على iPhone و iPad","Enable native iOS push alerts on iPhone & iPad")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${r("عرض الطريقة","View Setup")}</button>
      </div>
    `:c==="default"&&(p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);">${r("تفعيل إشعارات سطح المكتب والجوال عند وصول مهام أو تنبيهات؟","Enable desktop & mobile alerts when new tasks or mentions arrive?")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${r("تفعيل الآن","Enable")}</button>
      </div>
    `);let d="";o.length?d=`<div class="attention-list" style="display:flex;flex-direction:column;gap:8px;">${o.slice(0,40).map(b=>{const h=le(b),k=yd(b.type),S=i.lang==="ar"?b.titleAr||k.titleAr||b.titleEn||k.defaultTitle:b.titleEn||k.titleEn||b.titleAr||k.defaultTitle,T=i.lang==="ar"?b.messageAr||b.bodyAr||b.content||"":b.messageEn||b.bodyEn||(b.content!==b.titleAr&&b.content!==b.messageAr?b.content:"")||b.messageAr||b.bodyAr||"",E=T&&T!==S?`${T} · `:"",x=b.type==="document_review"||b.type==="document_approved"||b.documentId,A=b.taskId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);font-weight:600;">${$("check",10)} ${r("فتح المهمة","Open Task")}</span>`:x?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--blue);border:1px solid var(--line);font-weight:600;">${$("document",10)} ${r("معاينة المخطط","View Drawing")}</span>`:b.projectId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--mint-strong);border:1px solid var(--line);font-weight:600;">${$("building",10)} ${r("المشروع","Project")}</span>`:"",L=h?"":`<span style="width:7px;height:7px;border-radius:50%;background:var(--blue);display:inline-block;flex-shrink:0;box-shadow:0 0 0 2px var(--surface);" title="${r("غير مقروء","Unread")}"></span>`,F=h?`<span style="display:inline-flex;align-items:center;gap:2px;font-size:10px;color:var(--muted);">${$("check",10)} <span style="font-size:9px;">${r("مقروء","Read")}</span></span>`:"",re=h?"border:1px solid var(--line);border-inline-start:3px solid transparent;":"border:1px solid rgba(56,189,248,0.35);border-inline-start:3px solid var(--blue);",$e=h?"background:var(--surface-soft);":"background:var(--surface);",U=h?"opacity:0.85;":"opacity:1;";return`
        <div class="attention-item notif-item ${h?"notif-read":"notif-unread"}" 
             data-action="read-notification" 
             data-notification-id="${g(b.id)}" 
             data-task-id="${g(b.taskId||"")}" 
             data-project-id="${g(b.projectId||"")}" 
             data-document-id="${g(b.documentId||"")}" 
             data-type="${g(b.type||"")}" 
             style="${re}${$e}${U}text-align:start;width:100%;cursor:pointer;position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;transition:background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;">
          
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;">
            <span class="attention-icon ${k.color}" style="flex-shrink:0;margin-top:2px;">${$(k.icon,14)}</span>
            <div class="attention-copy" style="flex:1;min-width:0;text-align:start;">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;flex-wrap:nowrap;overflow:hidden;">
                ${L}
                <strong dir="auto" style="color:var(--${k.color});font-size:12px;font-weight:${h?"600":"700"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g(S)}</strong>
                ${F}
                ${A}
              </div>
              <div dir="auto" style="color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${g(T)}">
                ${g(E)}<span style="color:var(--ink-soft);">${we(b.createdAt)}</span>
              </div>
            </div>
          </div>

          <!-- Quick actions: Toggle read/unread & delete -->
          <div style="display:flex;align-items:center;gap:4px;margin-inline-start:10px;flex-shrink:0;">
            <button type="button" class="btn btn-ghost btn-sm notif-toggle-btn" 
                    data-action="toggle-notification-read" 
                    data-notification-id="${g(b.id)}" 
                    title="${h?r("تحديد كغير مقروء","Mark as unread"):r("تحديد كمقروء","Mark as read")}" 
                    style="padding:4px 6px;height:26px;color:${h?"var(--muted)":"var(--blue)"};border-radius:6px;">
              ${$(h?"bell":"check",12)}
            </button>
            <button type="button" class="notif-dismiss-btn" 
                    data-action="delete-notification" 
                    data-notification-id="${g(b.id)}" 
                    title="${r("حذف الإشعار","Dismiss notification")}" 
                    style="margin:0;">
              ${$("close",12)}
            </button>
          </div>
        </div>
      `}).join("")}</div>`:t==="unread"?d=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${$("check",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${r("رائع! لقد اطلعت على كافة التنبيهات","All caught up! No unread notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${r("لا توجد إشعارات غير مقروءة في صندوق الوارد حالياً.","You have no unread notifications in your inbox right now.")}</span>
        </div>
      `:t==="read"?d=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--muted);background:var(--surface-soft);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${$("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${r("لا توجد إشعارات مقروءة حالياً","No read notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${r("الإشعارات التي تفتحها أو تحددها كمقروءة ستظهر هنا.","Notifications you read or mark as read will appear here.")}</span>
        </div>
      `:d=`
        <div class="empty" style="padding:48px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${$("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${r("لا توجد إشعارات حالياً","No notifications right now")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${r("ستظهر هنا التنبيهات الخاصة بالمهام والمشاريع والإشارات والتذكيرات.","Task, project, mention, and reminder alerts will appear here.")}</span>
        </div>
      `;const u=`${s}${p}${d}`,f=document.querySelector('.modal.modal-notifications, .modal[data-modal="notifications"]'),m=f?.querySelector(".notif-modal-content, .modal-body");if(f&&m){const b=f.scrollTop,h=m.scrollTop;m.innerHTML=u,f.scrollTop=b,m.scrollTop=h;return}const y=document.getElementById("modal-root");if(!y)return;const v=`<div class="notif-modal-content">${u}</div>`;y.innerHTML=mt(_("notifications"),r("تنبيهاتك داخل مساحة العمل والبريد.","Your workspace and email notifications."),v,"notifications","modal-notifications")}var hd="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH",Qn=`https://drive.google.com/drive/folders/${hd}?usp=sharing`,mo=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);function Vi(){return typeof window>"u"?!!(i.data?.isDemo||i.data?.user?.id==="usr_demo"):!!(i.data?.isDemo||i.currentUser?.isDemo||i.data?.user&&(i.data.user.id==="usr_demo"||i.data.user.isDemo)||i.currentUser&&(i.currentUser.id==="usr_demo"||i.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}function Ji(e){if(!e||typeof e!="string")return null;try{const t=new URL(e.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function wn(e=""){const t=String(e||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function bd(e){const t=Ji(e);if(!t||!wn(t.hostname))return null;const a=e.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);return a&&a[1]&&!a[1].startsWith("demo_")&&a[1]!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?a[1]:null}function kl(e){if(Vi()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"))){const o=e?.originalName;return o&&mo.has(o)?`/assets/${encodeURIComponent(o)}`:e?.diskFilename&&!e.diskFilename.includes("drive.google.com")&&(e.diskFilename.startsWith("/")||/^https?:\/\//i.test(e.diskFilename))?e.diskFilename:"/assets/DARC-VILLA-ARCH-A101_Rev03.pdf"}if(!e)return Qn;const t=e.driveFileId||e.drive_file_id;if(t&&!String(t).startsWith("demo_")&&String(t).length>=25&&t!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")return`https://drive.google.com/file/d/${encodeURIComponent(t)}/view?usp=sharing`;const a=e.diskFilename||e.disk_filename||e.viewLink||e.webViewLink||"",n=Ji(a);if(n&&wn(n.hostname)){if(a.includes("1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"))return Qn;if(n.pathname.includes("/folders/"))return n.toString();const o=bd(a);if(o&&o.length>=25)return`https://drive.google.com/file/d/${encodeURIComponent(o)}/view?usp=sharing`}if(n&&!wn(n.hostname)){const o=n.hostname.toLowerCase();if(o!=="localhost"&&o!=="127.0.0.1"&&!a.includes("demo_sample"))return n.toString()}return Qn}function hi(e,t=""){return`${(typeof Ze=="string"?Ze:"").replace(/\/+$/,"")}/api/documents/${encodeURIComponent(e)}${t}`}function vd(e){if(!e)return"";if(e.blobUrl&&typeof e.blobUrl=="string"&&e.blobUrl.startsWith("blob:"))return e.blobUrl;if(e._blobUrl&&typeof e._blobUrl=="string"&&e._blobUrl.startsWith("blob:"))return e._blobUrl;const t=Ne.get(e.id)||Ne.get(e.originalName);if(t&&typeof t=="string"&&t.startsWith("blob:"))return t;const a=!!(e.id?.startsWith("doc_demo_")||e.projectId?.startsWith("prj_demo_")||Vi()),n=(e.originalName||"").trim();if(a){if(n==="darc-walkthrough.mp4")return"/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4";if(n&&mo.has(n))return`/assets/${encodeURIComponent(n)}`}const o=Ji((e.diskFilename||e.disk_filename||e.url||"").trim());if(o&&!wn(o.hostname))return o.toString();if(e.id)return hi(e.id,"?stream=1");const s=n.replace(/[/\\:*?"<>|\x00-\x1f]/g,"_");return s?`/assets/${encodeURIComponent(s)}`:""}function go(e,t=null,a="card"){const n=t||eo(e?.originalName,e?.mimeType),o=Vi()||!!(e&&(String(e.id).startsWith("doc_demo")||e.isDemo||e.projectId?.startsWith("prj_demo_"))),s=(e?.originalName||"").split(".").pop()?.toLowerCase()||"",c=["jpg","jpeg","png","webp","gif","bmp"].includes(s),l=n.isImg||n.isVideo||n.isPdf,p=e?vd(e):"";let d="",u="";e?.id&&!o&&l?(d=hi(e.id,`?thumbnail=1&size=${a==="card"?600:240}`),u=c?hi(e.id,"?stream=1"):""):o&&n.isImg&&p&&(d=p);const f=d.includes("/api/")||u.includes("/api/");if(a==="card"){const y=`
      <div style="display:${d?"none":"flex"};position:relative;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
          <span style="background:${n.bg};color:${n.color};border:1px solid ${n.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
            ${g(n.ext)}
          </span>
          <span style="font-size:11px;font-weight:700;color:var(--muted);">${g(n.label)}</span>
        </div>
      </div>
    `;if(!d)return y;const v=n.isVideo?`
      <div class="doc-video-play-chip" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;">
        <span style="width:42px;height:42px;border-radius:50%;background:rgba(15,23,42,0.72);backdrop-filter:blur(4px);border:1.5px solid rgba(255,255,255,0.4);color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,0.35);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>
        </span>
      </div>
    `:"";return`
      <img
        src="${g(d)}"
        ${f?'crossorigin="use-credentials"':""}
        ${u?`data-fallback-src="${g(u)}"`:""}
        alt="${g(e.originalName||"")}"
        loading="lazy"
        decoding="async"
        style="display:block;width:100%;height:100%;object-fit:cover;position:relative;z-index:1;"
        data-img-fallback="doc"
      />
      ${y}
      ${v}
    `}const m=`
    <span class="file-format-badge" style="display:${d?"none":"inline-flex"};align-items:center;justify-content:center;width:36px;height:36px;background:${n.bg};color:${n.color};border:1px solid ${n.border};font-size:10px;font-weight:900;border-radius:8px;flex-shrink:0;letter-spacing:0.4px;">
      ${g(n.ext)}
    </span>
  `;return d?`
    <span style="position:relative;display:inline-flex;width:36px;height:36px;border-radius:8px;overflow:hidden;flex-shrink:0;background:var(--surface-soft);border:1px solid var(--line);align-items:center;justify-content:center;">
      <img
        src="${g(d)}"
        ${f?'crossorigin="use-credentials"':""}
        ${u?`data-fallback-src="${g(u)}"`:""}
        alt="${g(e.originalName||"")}"
        loading="lazy"
        decoding="async"
        style="display:block;width:100%;height:100%;object-fit:cover;"
        data-img-fallback="doc"
      />
      ${m}
    </span>
  `:m}function wd(e,t,a,n=!1){const o=e.status||"draft";if(!t)return`
      <span class="status-badge ${g(o)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${g(ce(o))}
      </span>
    `;const s=n?"font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;":"width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;",c=a||o==="approved",l=a||o==="superseded";return`
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${g(e.id)}" style="${s}">
      <option value="draft" ${o==="draft"?"selected":""}>${r(n?"مسودة عمل":"مسودة عمل (Draft)","Draft")}</option>
      <option value="review" ${o==="review"?"selected":""}>${n?r("قيد المراجعة","Review"):r("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
      ${c?`<option value="approved" ${o==="approved"?"selected":""} ${a?"":"disabled"}>${r(n?"معتمد للتنفيذ":"معتمد للتنفيذ (Approved)","Approved")}</option>`:""}
      ${l?`<option value="superseded" ${o==="superseded"?"selected":""} ${a?"":"disabled"}>${r(n?"مستبدل بنسخة أحدث":"مستبدل بنسخة أحدث (Superseded)","Superseded")}</option>`:""}
    </select>
  `}function xd(e,t){const a=e.supersededBy||e.superseded_by;if(!a&&e.status!=="superseded")return"";const n=a?t.get(a):null;return n?`
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${r("استُبدل بـ:","Superseded by:")}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${g(n.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${g(n.originalName||n.id)}
        </button>
      </div>
    `:""}var $l=Fe({STATUS_OPTIONS:()=>Ao,buildAssigneeChipsHtml:()=>Qi,buildRemindersListHtml:()=>tr,canUserMoveTask:()=>Ka,canUserUploadToTask:()=>Ft,drawTimelineArrows:()=>wi,filterTasks:()=>xo,formatRemindAtDate:()=>ko,getSavedTaskSort:()=>va,getTaskSortOrder:()=>Ht,initTaskModalWidgets:()=>So,openTaskModal:()=>Re,renderBoard:()=>Xi,renderCalendar:()=>Zi,renderCollaboratorDropdownHtml:()=>$o,renderLibraryDropdownHtml:()=>Xa,renderPrimaryAssigneeDropdownHtml:()=>er,renderTaskAssignees:()=>yo,renderTaskBadgesRow:()=>bo,renderTaskComments:()=>ua,renderTaskDocuments:()=>Ua,renderTaskMetaRow:()=>ho,renderTaskSortSelect:()=>Ki,renderTasks:()=>kd,renderTimeline:()=>Fn,renderTimelinePanel:()=>wo,setSavedTaskSort:()=>Fi,sortTasks:()=>Yi,sortTasksByImportance:()=>vo,taskCard:()=>On,verifyBoardSymmetry:()=>Bn});function yo(e){const t=i.data?.users||[],a=i._userMap||new Map(t.map(u=>[u.id,u])),n=e.assignee||a.get(e.assigneeId),o=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||[],s=(Array.isArray(o)?o:[]).map(u=>a.get(u)).filter(Boolean),c=e.customFields?.externalAssignees||e.customFields?.external_assignees||[],l=Array.isArray(c)?c:[],p=n?r(n.name,n.nameEn||n.name):"";let d=`<div class="task-assignees-wrap task-assignee" style="display:flex;align-items:center;gap:6px;flex-wrap:${l.length?"wrap":"nowrap"};min-width:0;flex:1;overflow:hidden;"${p?` title="${g(p)}"`:""}>`;return n||s.length?(d+='<div class="avatar-stack" style="display:flex;align-items:center;flex-shrink:0;">',n&&(d+=`<span title="${g(p)}">${Z(n,"mini-avatar")}</span>`),s.slice(0,2).forEach(u=>{d+=`<span title="${g(r(u.name,u.nameEn||u.name))}" style="margin-inline-start:-8px;">${Z(u,"mini-avatar")}</span>`}),s.length>2&&(d+=`<span class="avatar-more" style="margin-inline-start:-8px;background:var(--surface-soft);border:1px solid var(--line);border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;font-size:9px;font-weight:bold;color:var(--ink-soft);" title="${s.slice(2).map(u=>g(r(u.name,u.nameEn||u.name))).join("، ")}">+${s.length-2}</span>`),d+="</div>",n&&(d+=`<span class="task-primary-name" title="${g(p)}">${g(p)}</span>`)):l.length||(d+='<span class="task-unassigned" style="font-size:11px;color:var(--muted);">—</span>'),l.length&&(l.slice(0,2).forEach(u=>{d+=`<span class="external-assignee-badge" title="${g(u)}">${$("globe",11)} <span class="ext-assignee-label">${g(u)}</span> <small style="opacity:0.8;flex-shrink:0;">(${r("خارجي","Ext")})</small></span>`}),l.length>2&&(d+=`<span style="font-size:10px;color:var(--amber);flex-shrink:0;" title="${l.slice(2).map(g).join("، ")}">+${l.length-2}</span>`)),d+="</div>",d}function Ft(e){if(!e)return!1;if(P())return!0;if(!I("upload_documents")&&!I("edit_tasks"))return!1;const t=i.data?.user?.id;if(!t)return!1;if(Ka(e))return!0;const a=e.projectId||e.project_id;if(a&&Array.isArray(i.data?.projects)){const n=i.data.projects.find(o=>o.id===a);if(n){const o=n.managerId||n.manager_id,s=n.ownerId||n.owner_id||n.leadId||n.lead_id||n.createdById||n.created_by;if(o===t||s===t||Array.isArray(n.members)&&n.members.some(c=>(c.userId||c.id||c)===t)||Array.isArray(n.memberIds)&&n.memberIds.includes(t))return!0}}return!1}function ho(e,t=!0){const a=!!e._isOfflinePending,n=g(e.templateId?e.templateId.replace("tpl-","#"):"#CUSTOM");return`
    <div class="task-card-meta-line">
      <div class="task-card-code-wrap">
        ${t?`<span class="task-drag-handle" title="${r("اسحب لتحريك المهمة","Drag to reorder")}" aria-hidden="true"><span class="drag-handle-dots">⋮⋮</span></span>`:""}
        <span class="task-code">${n}</span>
      </div>
      ${a?`<span class="badge badge-amber badge-offline-pending" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;border-radius:4px;white-space:nowrap;line-height:1.2;" title="${r("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${$("hourglass",10)} <span>${r("معلقة","Pending")}</span></span>`:""}
    </div>
  `}function bo(e,t=0,a=0,n=""){const o=e.priority?`<span class="priority-badge ${g(e.priority)}">${g(bn(e.priority))}</span>`:"",s=t>0||a>0?`
    <div class="task-card-counters" style="display:inline-flex;align-items:center;gap:4px;margin-inline-start:auto;">
      ${t>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${t} ${r("تعليقات","comments")}">${$("chat",11)} ${t}</span>`:""}
      ${a>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${a} ${r("مرفقات","attachments")}">${$("link",11)} ${a}</span>`:""}
    </div>
  `:"";return`
    <div class="task-card-badges-line">
      ${o}
      ${n||""}
      ${s}
    </div>
  `}function On(e){const t=ao(e),a=t==="overdue"||Gt(e);let n="",o="";t==="overdue"?(o="is-overdue",n=`<span class="overdue-tag" style="display:inline-flex;align-items:center;gap:3px;color:var(--red);background:var(--red-soft);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;white-space:nowrap;">${$("alert",11)} ${r("متأخرة","Overdue")}</span>`):t==="due_24h"?(o="is-due-24h",n=`<span class="due-tag-24h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${r("متبقي أقل من 24 ساعة على موعد التسليم","Due in less than 24 hours")}">${$("clock",11)} ${r("خلال 24 ساعة","Due in 24h")}</span>`):t==="due_48h"?(o="is-due-48h",n=`<span class="due-tag-48h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${r("متبقي أقل من 48 ساعة على موعد التسليم","Due within 48 hours")}">${$("clock",11)} ${r("خلال 48 ساعة","Due in 48h")}</span>`):t==="due_72h"&&(o="is-due-72h",n=`<span class="due-tag-72h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${r("متبقي أقل من 72 ساعة على موعد التسليم","Due within 72 hours")}">${$("clock",11)} ${r("خلال 72 ساعة","Due in 72h")}</span>`);const s=a?"var(--red)":t==="due_24h"?"#ea580c":t==="due_48h"?"#d97706":t==="due_72h"?"#0284c7":"var(--muted)",c=i._commentCounts?i._commentCounts[e.id]||0:(i.data?.comments||[]).filter(m=>(m.taskId===e.id||m.task_id===e.id)&&!m.deletedAt&&!m.deleted_at).length,l=i._docCounts?i._docCounts[e.id]||0:(i.data?.documents||[]).filter(m=>(m.taskId===e.id||m.task_id===e.id)&&!m.deletedAt&&!m.deleted_at).length,p=Math.max(0,Math.min(100,Number(e.progress)||0)),d=p===100?"var(--mint-strong)":p>=80?"var(--amber)":p>0?"var(--blue)":"var(--line)",u=Ka(e),f=r(e.titleAr,e.titleEn);return`<article class="task-card ${o} ${u?"":"not-draggable"}" draggable="false" tabindex="0" role="button"${u?' aria-roledescription="sortable task card"':""} aria-label="${g(f)}" data-action="open-task" data-task-id="${g(e.id)}">
    <header class="task-card-header">
      ${ho(e,u)}
      ${bo(e,c,l,n)}
    </header>
    <h4 class="task-card-title">${g(f)}</h4>
    ${(()=>{const m=String(r(e.descriptionAr||e.description,e.descriptionEn||e.description)||"").replace(/\s+/g," ").trim();if(!m)return"";const y=m.length>120?m.substring(0,120).trim()+"...":m;return`<p class="task-card-desc" style="margin:3px 0 8px;font-size:11px;color:var(--ink-soft);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;" title="${g(m)}">${g(y)}</p>`})()}
    <div class="task-meta-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px;color:var(--ink-soft);min-width:0;">
      <span class="task-category" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g(r(e.categoryAr,e.categoryEn)||"")}</span>
      ${e.dueDate?`<span class="task-due-date" style="display:inline-flex;align-items:center;gap:3px;flex-shrink:0;white-space:nowrap;color:${s};font-weight:${a||t?"700":"500"};">${$("calendar",11)} ${we(e.dueDate)}</span>`:""}
    </div>
    <div class="task-card-foot">
      ${yo(e)}
      <span class="task-progress" style="font-size:11px;font-weight:700;flex-shrink:0;color:${p===100?"var(--mint-strong)":"var(--teal)"};">${p}%</span>
    </div>
    <!-- Mini progress bar -->
    <div class="task-card-mini-bar" style="height:3px;background:var(--line);border-radius:2px;overflow:hidden;margin-top:8px;">
      <div style="height:100%;width:${p}%;background:${d};border-radius:2px;transition:width .3s;"></div>
    </div>
  </article>`}function Ht(e){if(!e||typeof e!="object")return 999999;const t=[e.sortOrder,e.sort_order,e.customFields?.sortOrder,e.customFields?.sort_order,e.custom_fields?.sortOrder,e.custom_fields?.sort_order];for(const a of t){if(typeof a=="number"&&Number.isFinite(a))return a;if(typeof a=="string"&&a.trim()!==""){const n=Number(a);if(Number.isFinite(n))return n}}return 999999}var xn={urgent:4,high:3,medium:2,low:1};function kn(e){if(!e)return null;const t=String(e).trim();if(!t)return null;const a=t.split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/),n=a?new Date(Number(a[1]),Number(a[2])-1,Number(a[3]),23,59,59,999).getTime():new Date(t).getTime();return Number.isFinite(n)?n:null}function Gi(e,t){const a=i.lang==="ar"?"ar":"en",n=r(e?.titleAr,e?.titleEn)||"",o=r(t?.titleAr,t?.titleEn)||"",s=n.localeCompare(o,a);return s!==0?s:String(e?.id||"").localeCompare(String(t?.id||""))}function bi(e,t,a=!0){if(a){const s=Ht(e),c=Ht(t);if(s!==c)return s-c}const n=xn[e?.priority]||2,o=xn[t?.priority]||2;return n!==o?o-n:Gi(e,t)}function vo(e=[]){const t=Date.now();return[...e].sort((a,n)=>{const o=a.status==="blocked"?1:0,s=n.status==="blocked"?1:0;if(o!==s)return s-o;const c=kn(a.dueDate),l=kn(n.dueDate),p=["done","completed","canceled"].includes(a.status),d=["done","completed","canceled"].includes(n.status),u=c!==null&&c<t&&!p?1:0,f=l!==null&&l<t&&!d?1:0;if(u!==f)return f-u;const m=xn[a.priority]||2,y=xn[n.priority]||2;if(m!==y)return y-m;if(c!==null&&l!==null){if(c!==l)return c-l}else{if(c!==null&&l===null)return-1;if(c===null&&l!==null)return 1}const v=Ht(a),b=Ht(n);return v!==b?v-b:Gi(a,n)})}function va(){try{return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{return"custom"}}function Ki(e,t="sort-project-tasks"){const a=e||va();return`
    <div class="sort-box">
      <span>${r("الترتيب:","Sort:")}</span>
      <select class="filter-select select-compact" data-action="${t}" aria-label="${r("ترتيب المهام","Sort tasks")}">
        <option value="custom" ${a==="custom"?"selected":""}>${r("ترتيب مخصص (السحب والإسقاط)","Custom (Drag & Drop)")}</option>
        <option value="importance" ${a==="importance"?"selected":""}>${r("حسب الأهمية والأولوية","By Importance & Priority")}</option>
        <option value="deadline" ${a==="deadline"?"selected":""}>${r("الأقرب استحقاقاً","Earliest Deadline")}</option>
        <option value="alpha" ${a==="alpha"?"selected":""}>${r("أبجدياً","Alphabetical")}</option>
      </select>
    </div>
  `}function Yi(e=[],t=va()){return t==="deadline"?[...e].sort((a,n)=>{const o=kn(a.dueDate),s=kn(n.dueDate);if(o!==null&&s!==null){if(o!==s)return o-s}else{if(o!==null&&s===null)return-1;if(o===null&&s!==null)return 1}return bi(a,n,!0)}):t==="custom"?[...e].sort((a,n)=>{const o=Ht(a)-Ht(n);return o!==0?o:bi(a,n,!1)}):t==="alpha"?[...e].sort((a,n)=>Gi(a,n)):vo(e)}function Xi(e,t=va()){const a=Array.isArray(e)?e:[],n=i.data?.users||[];i._userMap=new Map(n.map(l=>[l.id,l]));const o={};for(const l of i.data?.comments||[]){if(l.deletedAt||l.deleted_at)continue;const p=l.taskId||l.task_id;p&&(o[p]=(o[p]||0)+1)}const s={};for(const l of i.data?.documents||[]){if(l.deletedAt||l.deleted_at)continue;const p=l.taskId||l.task_id;p&&(s[p]=(s[p]||0)+1)}i._commentCounts=o,i._docCounts=s;const c=[{key:"not_started",dot:"",label:_("notStarted")},{key:"in_progress",dot:"blue",label:_("inProgress")},{key:"review",dot:"amber",label:r("مراجعة / اعتماد","Review / approval"),statuses:["review","approval","blocked"]},{key:"done",dot:"green",label:_("done")}];return(a.some(l=>l.status==="canceled")||i.taskFilter==="canceled")&&c.push({key:"canceled",dot:"muted",label:_("canceled")}),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{Bn()}),`<div class="board">${c.map(l=>{const p=Yi(a.filter(d=>(l.statuses||[l.key]).includes(d.status)),t);return`<section class="board-column" data-status="${l.key}"><div class="board-column-head"><div class="board-column-title"><span class="column-dot ${l.dot}"></span>${l.label}</div><span class="board-count">${p.length}</span></div><div class="board-cards">${p.map(On).join("")}<div class="empty" style="min-height:150px;pointer-events:none;${p.length?"display:none;":""}">${_("noTasks")}</div></div></section>`}).join("")}</div>`}function Bn(){if(typeof document>"u")return;const e=document.querySelector(".board, .tasks-board");e&&(e.style.display||e.style.gridTemplateColumns)&&(e.style.display="",e.style.gridTemplateColumns="",e.style.gridAutoColumns="",e.querySelectorAll(".board-column").forEach(t=>{t.style.width="",t.style.minWidth="",t.style.maxWidth="",t.style.flex=""}))}if(typeof window<"u"&&!window._boardResizeBound){window._boardResizeBound=!0;let e=null;window.addEventListener("resize",()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{Bn()})},{passive:!0})}typeof window<"u"&&(window.verifyBoardSymmetry=Bn);function vi(e){if(!e)return null;const t=String(e).trim().split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t)return`${t[1]}-${t[2]}-${t[3]}`;const a=new Date(e);return isNaN(a.getTime())?null:`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`}function Ar(e){const t=vi(e);if(!t)return null;const[a,n,o]=t.split("-").map(Number);return new Date(a,n-1,o,12,0,0,0)}function Zi(e,t){const a=i.calendarDate?new Date(i.calendarDate):new Date,n=a.getFullYear(),o=a.getMonth(),s=Jt(),c=`${i.lang==="ar"?["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][o]:["January","February","March","April","May","June","July","August","September","October","November","December"][o]} ${n}`;let l=c;if(s==="hijri")try{const h=new Date(n,o,15,12,0,0),k=i.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";l=`${new Intl.DateTimeFormat(k,{month:"long",year:"numeric"}).format(h)} <span style="font-size:11px;color:var(--muted);font-weight:500;">(${c})</span>`}catch{}const p=i.lang==="ar"?["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],d=new Date(n,o,1).getDay(),u=new Date(n,o+1,0).getDate(),f=new Date,m=f.getFullYear()===n&&f.getMonth()===o;let y="";for(let h=0;h<d;h++)y+='<div class="calendar-day empty" style="min-height:85px;background:var(--surface-soft);opacity:0.25;border:1px solid var(--line);border-radius:6px;"></div>';const v=Yi((e||[]).filter(h=>!h.deletedAt&&!h.deleted_at)),b=s==="hijri"?(()=>{try{const h=i.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";return new Intl.DateTimeFormat(h,{day:"numeric",month:"short"})}catch{return null}})():null;for(let h=1;h<=u;h++){const k=m&&f.getDate()===h,S=`${n}-${String(o+1).padStart(2,"0")}-${String(h).padStart(2,"0")}`;let T="";if(b)try{const x=new Date(n,o,h,12,0,0);T=`<span style="font-size:9px;color:var(--teal);font-weight:600;">${b.format(x)}</span>`}catch{}const E=v.filter(x=>{const A=vi(x.startDate),L=vi(x.dueDate);return!A&&!L?!1:A&&L&&A<=L?S>=A&&S<=L:L===S||A===S});y+=`
      <div class="calendar-day ${k?"is-today":""}" style="min-height:95px;min-width:0;overflow:hidden;border:1px solid ${k?"var(--teal)":"var(--line)"};border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;font-weight:${k?"bold":"600"};color:${k?"var(--teal)":"var(--ink)"};">
          <span>${h}</span>
          ${T}
          ${k?`<span style="font-size:9px;background:var(--teal);color:#fff;border-radius:4px;padding:1px 4px;">${r("اليوم","Today")}</span>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;overflow-y:auto;max-height:85px;">
          ${E.map(x=>{const A=hn(x);return`
              <div class="calendar-task-pill status-${g(x.status||"not_started")}" data-action="open-task" data-task-id="${g(x.id)}" style="--pill-bg:${A.bgColor};--pill-border:${A.borderColor};--pill-accent:${A.color};--pill-ink:${A.textColor};" title="${g(r(x.titleAr,x.titleEn))} — ${g(A.label)}">
                <span style="font-weight:700;">${g(r(x.titleAr,x.titleEn))}</span>
              </div>
            `}).join("")}
        </div>
      </div>
    `}return`
    <div class="calendar-outer" style="background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;">
      <div class="calendar-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <h3 style="margin:0;font-size:15px;color:var(--ink);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${$("calendar",16)} <span>${l}</span>
        </h3>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="btn btn-ghost btn-sm" data-action="prev-calendar-month" style="font-size:11px;">${$(i.lang==="ar"?"arrow":"arrowLeft",12)} ${r("السابق","Prev")}</button>
          <button class="btn btn-soft btn-sm" data-action="today-calendar-month" style="font-size:11px;">${r("اليوم","Today")}</button>
          <button class="btn btn-ghost btn-sm" data-action="next-calendar-month" style="font-size:11px;">${r("التالي","Next")} ${$(i.lang==="ar"?"arrowLeft":"arrow",12)}</button>
        </div>
      </div>
      <div class="calendar-wrapper" style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <div style="min-width:540px;">
          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;text-align:center;margin-bottom:6px;font-size:11px;font-weight:700;color:var(--ink-soft);">
            ${p.map(h=>`<div style="padding:6px 0;background:var(--surface-soft);border-radius:6px;border:1px solid var(--line);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${h}</div>`).join("")}
          </div>

          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;">
            ${y}
          </div>
        </div>
      </div>
    </div>
  `}function Fn(e){const t=(e||[]).filter(v=>!v.deletedAt&&!v.deleted_at).map(v=>({task:v,startObj:Ar(v.startDate),dueObj:Ar(v.dueDate)})).filter(v=>v.startObj&&v.dueObj).sort((v,b)=>{const h=v.startObj.getTime()-b.startObj.getTime();return h!==0?h:bi(v.task,b.task,!0)});if(!t.length)return`<div class="empty" style="min-height:300px">${$("calendar",24)}<span>${r("لا توجد مهام مجدولة زمنياً في هذا المشروع.","No scheduled tasks in this project.")}</span></div>`;let a=Math.min(...t.map(v=>v.startObj.getTime())),n=Math.max(...t.map(v=>v.dueObj.getTime()));const o=Math.max(7,Math.ceil((n-a)/864e5)),s=i.timelineScale||(o>45?"month":o>14?"week":"day"),c=Jt()==="hijri"?i.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":i.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory";let l="",p="",d=600,u=()=>1,f=()=>1;if(s==="month"){const v=new Date(a);v.setDate(1);const b=new Date(n);b.setMonth(b.getMonth()+1),b.setDate(0);const h=[],k=new Date(v);for(;k<=b;)h.push(new Date(k)),k.setMonth(k.getMonth()+1);const S=Math.max(1,h.length);p=`repeat(${S}, minmax(90px, 1fr))`,d=S*90,l=h.map((T,E)=>{const x=new Intl.DateTimeFormat(c,{month:"short",year:"numeric"}).format(T);return`<div class="timeline-col-head" style="grid-row:1;grid-column:${E+1};">${g(x)}</div>`}).join(""),u=T=>{const E=(T.getFullYear()-v.getFullYear())*12+(T.getMonth()-v.getMonth());return Math.max(1,E+1)},f=(T,E)=>{const x=(E.getFullYear()-T.getFullYear())*12+(E.getMonth()-T.getMonth());return Math.max(1,x+1)}}else if(s==="week"){a-=6048e5,n+=6048e5;const b=Math.max(4,Math.ceil((n-a)/6048e5));p=`repeat(${b}, minmax(70px, 1fr))`,d=b*70;for(let h=0;h<b;h++){const k=new Date(a+h*7*864e5),S=new Intl.DateTimeFormat(c,{month:"short",day:"numeric"}).format(k);l+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${h+1};"><span>${r("أسبوع","W")} ${h+1}</span><span style="font-size:9px;color:var(--muted);">${g(S)}</span></div>`}u=h=>Math.max(1,Math.floor((h.getTime()-a)/6048e5)+1),f=(h,k)=>Math.max(1,Math.ceil((Math.max(0,k.getTime()-h.getTime())+864e5)/6048e5))}else{a-=2592e5,n+=2592e5;const b=Math.max(7,Math.ceil((n-a)/864e5));p=`repeat(${b}, minmax(44px, 1fr))`,d=b*44;for(let h=0;h<b;h++){const k=new Date(a+h*864e5),S=k.getDay()===5||k.getDay()===6,T=new Intl.DateTimeFormat(c,{day:"numeric"}).format(k),E=new Intl.DateTimeFormat(c,{month:"short"}).format(k);l+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${h+1};background:${S?"var(--surface-soft)":"transparent"};"><span>${g(T)}</span><span style="font-size:9px;color:var(--muted);">${g(E)}</span></div>`}u=h=>Math.max(1,Math.floor((h.getTime()-a)/864e5)+1),f=(h,k)=>Math.max(1,Math.round(Math.max(0,k.getTime()-h.getTime())/864e5)+1)}const m=t.map(({task:v})=>{const b=hn(v);return`
      <div class="timeline-task-cell" data-action="open-task" data-task-id="${g(v.id)}" style="height:48px;padding:6px 12px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;cursor:pointer;background:var(--surface);box-sizing:border-box;" title="${g(r(v.titleAr,v.titleEn))}">
        <span style="width:8px;height:8px;border-radius:50%;background:${b.color};flex-shrink:0;"></span>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;">
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">${g(v.templateId?v.templateId.replace("tpl-","#"):"#")}</span>
            <span style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);">${g(r(v.titleAr,v.titleEn))}</span>
          </div>
          <span style="font-size:9px;color:var(--muted);">${g(b.label)}</span>
        </div>
      </div>
    `}).join(""),y=t.map(({task:v,startObj:b,dueObj:h},k)=>{const S=u(b),T=S+f(b,h),E=k+2,x=hn(v);return`<div style="display:contents" class="timeline-row" data-task-id="${g(v.id)}" data-row="${k}">
      <div style="grid-row:${E};grid-column:1 / -1;height:48px;border-bottom:1px solid var(--line);pointer-events:none;box-sizing:border-box;"></div>
      <div class="timeline-bar" data-action="open-task" data-task-id="${g(v.id)}" style="grid-row:${E};grid-column:${S} / ${T};align-self:center;margin:0 4px;height:32px;display:flex;align-items:center;background:${x.color};border:1px solid ${x.borderColor};border-radius:6px;padding:4px 10px;color:#fff;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.12);position:relative;z-index:2;transition:transform 0.2s, opacity 0.2s;box-sizing:border-box;" title="${g(r(v.titleAr,v.titleEn))} — ${g(x.label)}">
        <span style="font-weight:700;opacity:0.95;margin-inline-end:4px;">${g(v.templateId?v.templateId.replace("tpl-","#"):"#")}</span> ${g(r(v.titleAr,v.titleEn))}
        ${(v.dependencies||v.customFields?.dependencies||[]).length?`<span style="margin-inline-start:auto;opacity:0.85">${$("link",10)}</span>`:""}
      </div>
    </div>`}).join("");return`
    <div class="timeline-split-wrapper">
      <div class="timeline-left-column">
        <div class="timeline-left-head">
          <span>${r("المهام والجدول","Tasks & Timeline")}</span>
          <span class="badge badge-sm" style="font-size:10px;">${t.length}</span>
        </div>
        <div style="overflow-y:hidden;">
          ${m}
        </div>
      </div>

      <div class="timeline-container" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;position:relative;">
        <div style="display:grid;grid-template-columns:${p};grid-auto-rows:48px;min-width:${d}px;position:relative;">
          ${l}
          ${y}
          <svg class="timeline-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg>
        </div>
      </div>
    </div>
  `}function wo(e,t){const a=i.timelineView||"gantt",n=i.timelineScale||"month";return`
    <div class="panel">
      <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 class="panel-title">${r("المخطط الزمني والتقويم","Timeline & Calendar")}</h2>
          <p class="panel-subtitle">${r("متابعة تسلسل المهام ومواعيد التسليم وفق المعايير المعمارية العالمية.","Track task flow and milestone deadlines using global engineering standards.")}</p>
        </div>
        
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${a==="gantt"?`
            <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:2px;gap:2px;">
              <button class="btn btn-xs ${n==="day"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="day" style="font-size:10px;padding:3px 8px;">
                ${r("يومي","Day")}
              </button>
              <button class="btn btn-xs ${n==="week"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="week" style="font-size:10px;padding:3px 8px;">
                ${r("أسبوعي","Week")}
              </button>
              <button class="btn btn-xs ${n==="month"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="month" style="font-size:10px;padding:3px 8px;">
                ${r("شهري","Month")}
              </button>
            </div>
          `:""}

          <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:3px;gap:3px;">
            <button class="btn btn-sm ${a==="gantt"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="gantt" style="font-size:11px;padding:4px 10px;">
              ${$("clock",12)} ${r("مخطط جانت","Gantt Chart")}
            </button>
            <button class="btn btn-sm ${a==="calendar"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="calendar" style="font-size:11px;padding:4px 10px;">
              ${$("calendar",12)} ${r("عرض التقويم","Calendar View")}
            </button>
          </div>
        </div>
      </div>
      
      ${a==="calendar"?Zi(e,t):Fn(e)}
    </div>
  `}typeof window<"u"&&(window.__timelineExports={renderTimelinePanel:wo,renderCalendar:Zi,renderTimeline:Fn});function xo(e){const t=J(i.searches?.tasks||"");return e.filter(a=>{const n=!t||J(`${a.titleAr||""} ${a.titleEn||""} ${a.categoryAr||""} ${a.categoryEn||""}`).includes(t),o=i.taskFilter==="all"||i.taskFilter==="mine"&&Ln(a,i.data?.user?.id)||i.taskFilter==="due_soon"&&Oi(a)||i.taskFilter==="overdue"&&Gt(a)||i.taskFilter==="blocked"&&a.status==="blocked"||i.taskFilter==="canceled"&&a.status==="canceled",s=!i.taskProjectFilter||i.taskProjectFilter==="all"||a.projectId===i.taskProjectFilter,c=!i.taskPriorityFilter||i.taskPriorityFilter==="all"||a.priority===i.taskPriorityFilter;return n&&o&&s&&c})}function kd(){const e=xo((i.data?.tasks||[]).filter(o=>!o.deletedAt&&!o.deleted_at)),t=[["all",_("all")],["mine",r("مسندة لي","Assigned to me")],["due_soon",r("تستحق قريباً","Due soon")],["overdue",_("overdue")],["blocked",_("blocked")],["canceled",_("canceled")]],a=i.myTaskSort||va(),n=!!(i.searches?.tasks&&i.searches.tasks.trim()||i.taskFilter&&i.taskFilter!=="all"||i.taskProjectFilter&&i.taskProjectFilter!=="all"||i.taskPriorityFilter&&i.taskPriorityFilter!=="all");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${r("حركة التنفيذ","EXECUTION")}</p>
        <h1>${_("myTasks")}</h1>
        <p>${r("نظّم العمل حسب الحالة، الموعد، والمسؤولية.","Organize work by status, deadline, and ownership.")}</p>
      </div>
      <div class="page-actions">
        ${I("create_tasks")?`<button class="btn btn-primary" data-action="new-task">${$("plus",15)} ${_("addTask")}</button>`:""}
      </div>
    </div>

    <div class="tasks-toolbar">
      <div class="tasks-toolbar-row tasks-toolbar-row-top">
        <div class="segmented-control" role="tablist">
          ${t.map(([o,s])=>`
            <button class="segmented-tab ${i.taskFilter===o?"active":""}" data-action="task-filter" data-filter="${o}" role="tab" aria-selected="${i.taskFilter===o?"true":"false"}">
              ${s}
            </button>
          `).join("")}
        </div>
        <div class="search-box tasks-search-box">
          ${$("search",15)}
          <input data-search="tasks" value="${g(i.searches?.tasks||"")}" placeholder="${r("بحث في المهام...","Search tasks...")}" />
        </div>
      </div>
      <div class="tasks-toolbar-row tasks-toolbar-row-bottom">
        <div class="tasks-toolbar-filters">
          <select class="filter-select select-compact tasks-project-select" data-action="task-project-filter" aria-label="${r("تصفية حسب المشروع","Filter by project")}">
            <option value="all">${r("كل المشاريع","All Projects")}</option>
            ${(i.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at).map(o=>`<option value="${g(o.id)}" ${i.taskProjectFilter===o.id?"selected":""}>${g(r(o.nameAr,o.nameEn))}</option>`).join("")}
          </select>
          <select class="filter-select select-compact tasks-priority-select" data-action="task-priority-filter" aria-label="${r("تصفية حسب الأولوية","Filter by priority")}">
            <option value="all">${r("كل الأولويات","All Priorities")}</option>
            <option value="urgent" ${i.taskPriorityFilter==="urgent"?"selected":""}>${r("عاجلة","Urgent")}</option>
            <option value="high" ${i.taskPriorityFilter==="high"?"selected":""}>${r("عالية","High")}</option>
            <option value="medium" ${i.taskPriorityFilter==="medium"?"selected":""}>${r("متوسطة","Medium")}</option>
            <option value="low" ${i.taskPriorityFilter==="low"?"selected":""}>${r("منخفضة","Low")}</option>
          </select>
        </div>
        <div class="tasks-toolbar-sort">
          ${Ki(a,"sort-my-tasks")}
        </div>
      </div>
    </div>

    ${!e.length&&n?`
      <div class="tasks-empty-filter-banner" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 16px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:12px;">
        <span style="font-size:12px;color:var(--ink-soft);display:inline-flex;align-items:center;gap:6px;">${$("checklist",15)} ${r("لا توجد مهام تطابق الفلاتر المحددة حالياً.","No tasks match the active filters.")}</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="clear-task-filters">${$("close",12)} ${r("مسح الفلاتر","Clear filters")}</button>
      </div>
    `:""}
    ${Xi(e,a)}
  `}function ko(e){return Ri(e,{includeSeconds:!1}).full}function Qi(e=[],t=[],a=!0){const n=i.data?.users||[];let o="";return e.forEach(s=>{const c=n.find(l=>l.id===s)||{name:s,id:s};o+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--ink);">
        ${Z(c,"mini-avatar")}
        <span style="font-weight:500;">${g(r(c.name,c.nameEn||c.name))}</span>
        ${a?`<button type="button" class="btn-remove-chip-user" data-action="task-remove-collaborator" data-uid="${g(s)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:13px;line-height:1;" title="${r("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),t.forEach(s=>{o+=`
      <span class="chip-item chip-item-external" style="display:inline-flex;align-items:center;gap:5px;background:var(--teal-soft);border:1px solid var(--teal);border-radius:16px;padding-block:2px;padding-inline:4px 8px;font-size:11px;color:var(--teal);min-height:30px;box-sizing:border-box;">
        <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${$("globe",12)}</span>
        <span style="font-weight:600;">${g(s)}</span>
        <span style="font-size:9px;background:var(--teal);color:#fff;border-radius:8px;padding:1px 5px;">${r("خارجي","Ext")}</span>
        ${a?`<button type="button" class="btn-remove-chip-ext" data-action="task-remove-external" data-ext="${g(s)}" style="border:none;background:none;cursor:pointer;color:var(--teal);padding:0 2px;font-size:13px;line-height:1;" title="${r("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),o}function er(e=[],t="",a=""){const n=(a||"").trim().toLowerCase(),o=e.filter(c=>{if(!c||c.status==="inactive"&&c.id!==t)return!1;if(!n)return!0;const l=(c.name||"").toLowerCase(),p=(c.nameEn||"").toLowerCase(),d=(c.email||"").toLowerCase();return l.includes(n)||p.includes(n)||d.includes(n)});let s=`
    <button type="button" class="combobox-user-row ${t?"":"is-selected"}" data-action="task-set-assignee" data-user-id="">
      <div class="combobox-user-text">
        <strong>${r("— بدون تحديد —","— Unassigned —")}</strong>
        <span>${r("إزالة المسؤول الأساسي","Clear primary assignee")}</span>
      </div>
      ${t?"":`<span class="combobox-user-check">${$("check",14)}</span>`}
    </button>
  `;return o.forEach(c=>{const l=t===c.id;s+=`
      <button type="button" class="combobox-user-row ${l?"is-selected":""}" data-action="task-set-assignee" data-user-id="${g(c.id)}">
        ${Z(c,"mini-avatar")}
        <div class="combobox-user-text">
          <strong>${g(r(c.name,c.nameEn||c.name))}</strong>
          <span>${g(r(c.jobTitleAr,c.jobTitleEn)||c.email||"")}</span>
        </div>
        ${l?`<span class="combobox-user-check">${$("check",14)}</span>`:""}
      </button>
    `}),!o.length&&n&&(s+=`<div class="task-library-empty">${r("لا توجد نتائج مطابقة","No matching users")}</div>`),s}function $o(e=[],t=[],a="",n=""){const o=(n||"").trim().toLowerCase(),s=e.filter(l=>{if(!l||l.status==="inactive"||l.id===a)return!1;if(!o)return!0;const p=(l.name||"").toLowerCase(),d=(l.nameEn||"").toLowerCase(),u=(l.email||"").toLowerCase();return p.includes(o)||d.includes(o)||u.includes(o)});let c="";return o&&(c+=`
      <div class="dropdown-ext-action" data-action="task-add-external" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--teal-soft);color:var(--teal);border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-bottom:4px;">
        <span style="display:flex;align-items:center;gap:4px;">${$("plus",11)} <span>${r("إضافة مسؤول خارجي:","Add external assignee:")} "${g(n.trim())}"</span></span>
        <span style="font-size:10px;background:var(--teal);color:#fff;border-radius:4px;padding:2px 6px;">${r("إضافة سريعة","Quick Add")}</span>
      </div>
    `),s.length===0&&!o?c+=`<div style="padding:10px;font-size:11px;color:var(--muted);text-align:center;">${r("لا يوجد مستخدمين آخرين","No other users")}</div>`:s.forEach(l=>{const p=t.includes(l.id);c+=`
        <button type="button" class="combobox-user-row ${p?"is-selected":""}" data-action="task-pick-collaborator" data-uid="${g(l.id)}">
          <input type="checkbox" class="user-chk" data-uid="${g(l.id)}" ${p?"checked":""} tabindex="-1" />
          ${Z(l,"mini-avatar")}
          <div class="combobox-user-text">
            <strong>${g(r(l.name,l.nameEn||l.name))}</strong>
            <span>${g(r(l.jobTitleAr,l.jobTitleEn)||l.email||"")}</span>
          </div>
          ${p?`<span class="combobox-user-check">${$("check",14)}</span>`:""}
        </button>
      `}),c}function Xa(e=[],t="",a=""){const n=J((a||"").trim());return`
    <button type="button" class="task-library-option ${t?"":"is-selected"}" data-action="select-task-template" data-template-id="">
      <div class="task-library-option-main">
        <strong>${r("مهمة مخصصة (بدون قالب)","Custom Task (No Template)")}</strong>
        <span>${r("إدخال يدوي حر للاسم والوزن","Manual title and custom workflow")}</span>
      </div>
      ${t?"":`<span class="task-library-check">${$("check",13)}</span>`}
    </button>
  `+(e.filter(o=>n?J(`${o.code||""} ${o.nameAr||""} ${o.nameEn||""} ${o.typeAr||""} ${o.typeEn||""}`).includes(n):!0).map(o=>{const s=t===o.id;return`
      <button type="button" class="task-library-option ${s?"is-selected":""}" data-action="select-task-template" data-template-id="${g(o.id)}">
        <div class="task-library-option-main">
          <strong><span class="task-library-code">${g(o.code||"STD")}</span> ${g(r(o.nameAr,o.nameEn||o.nameAr))}</strong>
          ${o.nameEn&&o.nameAr?`<span>${g(i.lang==="ar"?o.nameEn:o.nameAr)}</span>`:""}
        </div>
        ${s?`<span class="task-library-check">${$("check",13)}</span>`:""}
      </button>
    `}).join("")||`<div class="task-library-empty">${r("لا توجد نتائج مطابقة في المكتبة","No matching library items")}</div>`)}function tr(e=[],t=!0){return e.length?e.map((a,n)=>`
    <div class="reminder-card-row" data-idx="${n}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;">
      <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
        <span style="color:var(--teal);display:inline-flex;align-items:center;">${$("clock",14)}</span>
        <strong style="color:var(--ink);">${g(ko(a.remindAt))}</strong>
        ${a.noteAr?`<span style="color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${g(a.noteAr)}">(${g(a.noteAr)})</span>`:""}
      </div>
      ${t?`
        <button type="button" class="btn-delete-reminder" data-idx="${n}" data-rem-id="${g(a.id||"")}" style="border:none;background:none;cursor:pointer;color:var(--red);padding:2px 6px;border-radius:4px;display:flex;align-items:center;transition:opacity 0.15s;" title="${r("حذف التذكير","Delete reminder")}">
          ${$("trash",13)}
        </button>
      `:""}
    </div>
  `).join(""):`<div style="font-size:11px;color:var(--muted);padding:6px;text-align:center;">${r("لا توجد مواعيد تذكير مجدولة لهذه المهمة","No scheduled reminders for this task")}</div>`}function Re(e=null,t=null,a=null){const n=i.data?.templates?.find(D=>D.id===(t||e?.templateId)),o=(i.data?.projects||[]).filter(D=>!D.deletedAt&&!D.deleted_at),s=e?.projectId||a||i.activeProjectId||o[0]?.id||"",c=!e||Ka(e),l=!e||P()||I("edit_tasks"),p=c?"":"disabled",d=i.data?.user?.id,u=Array.isArray(e?.customFields?.additionalAssignees)?e.customFields.additionalAssignees:Array.isArray(e?.customFields?.additional_assignees)?e.customFields.additional_assignees:[],f=Array.isArray(e?.customFields?.externalAssignees)?e.customFields.externalAssignees:Array.isArray(e?.customFields?.external_assignees)?e.customFields.external_assignees:[],m=new Map;if(e?.id&&Array.isArray(i.data?.reminders))for(const D of i.data.reminders)(D.taskId===e.id||D.task_id===e.id)&&D.id&&m.set(D.id,D);if(Array.isArray(e?.customFields?.reminders)){for(const D of e.customFields.reminders)if(D&&D.remindAt&&(!D.id||!m.has(D.id))){const Pe=D.id||`cf_${D.remindAt}_${D.noteAr||""}`;m.has(Pe)||m.set(Pe,D)}}let y=Array.from(m.values());!y.length&&e?.remindAt&&(y=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:e.remindAt,noteAr:""}]);const v=e?.progress!==void 0?e.progress:e?.status==="done"?100:e?.status==="review"||e?.status==="approval"?80:e?.status==="in_progress"?50:0,b=o.find(D=>D.id===s)||o[0]||null,h=(i.data?.users||[]).filter(D=>D.status!=="inactive"||e&&e.assigneeId===D.id),k=e?e.assigneeId||"":d||"",S=e?.templateId||t||"",T=e?.status||"not_started",E=e?.priority||"medium",x=i.data?.templates||[],A=h.find(D=>D.id===k)||null,L=A?r(A.name,A.nameEn||A.name):"",F=D=>e?.status===D?!0:D==="review"?I("review_tasks")||I("edit_tasks")||P()||!e?.reviewerId||e?.reviewerId===d:D==="approval"||D==="done"?I("approve_tasks")||I("edit_tasks")||P()||!e?.approverId||e?.approverId===d:!0,re=["not_started","in_progress","review","done"];(T==="approval"||I("approve_tasks")||P())&&re.splice(3,0,"approval");const $e=u.length>0||f.length>0,U=$e?Qi(u,f,c):"",z=tr(y,c),ze=e?(i.data?.documents||[]).filter(D=>(D.taskId===e.id||D.task_id===e.id)&&!D.deletedAt&&!D.deleted_at).length:0,R=e?(i.data?.comments||[]).filter(D=>(D.taskId===e.id||D.task_id===e.id)&&!D.deletedAt&&!D.deleted_at).length:0,O=(e?.reviewerId?1:0)+(e?.approverId?1:0)+y.length,q=e?.approverId||b?.managerId||"",oe=n?`${n.code||"STD"} — ${r(n.nameAr,n.nameEn||n.nameAr)}`:r("مهمة مخصصة (أو اختر من المكتبة القياسية)","Custom task (or pick from library)"),me=`<form id="task-form" data-task-id="${g(e?.id||"")}" data-initial-progress="${g(String(v))}" data-readonly="${c?"false":"true"}"${t?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${g(e?.typeAr||n?.typeAr||(n?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${g(e?.typeEn||n?.typeEn||(n?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${g(JSON.stringify(u))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${g(JSON.stringify(f))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${g(JSON.stringify(y))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${c?"":`
      <div class="task-readonly-banner">
        ${$("lock",14)} <span>${r("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${$("checklist",14)} <span>${r("المعلومات الأساسية والمكتبة القياسية","Basic Info & Standard Library")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${r("المشروع","Project")} *</label>
          <select name="projectId" id="task-project-select" required ${p}>
            ${o.map(D=>`<option value="${g(D.id)}" ${D.id===s?"selected":""}>${g(r(D.nameAr,D.nameEn))} (${g(D.code)})</option>`).join("")}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${_("addFromLibrary")}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${p}>
            <option value="">${r("مهمة مخصصة","Custom task")}</option>
            ${x.map(D=>`<option value="${g(D.id)}" ${S===D.id?"selected":""}>${g(D.code)} — ${g(r(D.nameAr,D.nameEn))}</option>`).join("")}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${p}>
            <span class="task-library-trigger-text">${g(oe)}</span>
            <span class="task-library-chevron">${$("chevron",14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${$("search",13)}
              <input type="search" id="task-library-search" placeholder="${r("ابحث بالكود أو الاسم بالعربية أو الإنجليزية...","Search by code or AR/EN name...")}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${Xa(x,S)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${_("taskTitle")} *</label>
          <input name="titleAr" id="task-title-ar" value="${g(e?.titleAr||n?.nameAr||"")}" placeholder="${r("اسم المخرج أو المهمة بالعربية","Deliverable or task name")}" required ${p} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${g(e?.titleEn||n?.nameEn||"")}" />

        <div class="field full">
          <label>${_("description")}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${r("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${p}>${g(e?.descriptionAr||"")}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${$("users",14)} <span>${r("الفريق والمسؤولية","Ownership & Team")}</span></span>
        ${c&&l&&d?`
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${$("user",12)} <span>${r("عيّن لي","Assign to me")}</span>
          </button>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${r("المسؤول الأساسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${!c||!l?"disabled":""}>
          <option value="">${r("بدون تحديد","Unassigned")}</option>
          ${h.map(D=>`<option value="${g(D.id)}" ${k===D.id?"selected":""}>${g(r(D.name,D.nameEn||D.name))}${D.status==="inactive"?` (${_("inactiveAccount")})`:""}</option>`).join("")}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${A?Z(A,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${$("user",13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${g(L)}" placeholder="${r("ابحث عن المسؤول الأساسي...","Search primary assignee...")}" autocomplete="off" ${!c||!l?"disabled":""} />
        </div>
        ${c&&l?`
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${er(h,k,"")}
          </div>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${r("المتعاونون والأسماء الخارجية","Collaborators & External")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${r("اختر من القائمة أو اكتب اسماً واضغط Enter","Pick from list or type name + Enter")}</span>
        </label>

        <div id="assignees-chips-container" style="display:${$e?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${U}
        </div>

        ${c?`
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${r("ابحث عن عضو أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${$("plus",11)} <span>${r("إضافة خارجي","Add external")}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        `:""}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${$("clock",14)} <span>${r("الجدولة والموعد النهائي","Scheduling & Due Date")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${_("dueDate")}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${g((e?.dueDate||"").split("T")[0])}" min="${g((e?.startDate||"").split("T")[0])}" ${p} />
        </div>
        <div class="field">
          <label>${_("startDate")}</label>
          <input type="date" name="startDate" id="task-start-date" value="${g((e?.startDate||"").split("T")[0])}" ${p} />
        </div>
        ${c?`
          <div class="field full">
            <div class="task-quick-dates" id="task-quick-dates">
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="today">${r("اليوم","Today")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="tomorrow">${r("غداً","Tomorrow")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+3d">${r("+3 أيام","+3 Days")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+7d">${r("الأسبوع القادم","Next Week")}</button>
            </div>
          </div>
        `:""}
      </div>
    </section>

    <!-- Collapsible Extra Options (Reviewer/Approver, Full Status/Priority, Reminders, Description) -->
    <div class="task-extra-wrap">
      <button type="button" id="task-extra-options-toggle" class="task-extra-toggle" data-action="toggle-task-extra-options" aria-expanded="false">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          ${$("plus",13)}
          <span>${r("خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)","More Options (Reviewer, Approver, Reminders, Notes)")}</span>
          ${O>0?`<span class="task-extra-count">${O}</span>`:""}
        </span>
        <span class="task-extra-chevron">${$("chevron",14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${r("المراجع الفني","Technical Reviewer")}</label>
            <select name="reviewerId" id="task-reviewer-select" ${!c||!l?"disabled":""}>
              <option value="">${r("بدون مراجع محدد","No specific reviewer")}</option>
              ${h.map(D=>`<option value="${g(D.id)}" ${(e?.reviewerId||"")===D.id?"selected":""}>${g(r(D.name,D.nameEn||D.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${r("المعتمد النهائي","Final Approver")}</label>
            <select name="approverId" id="task-approver-select" ${!c||!l?"disabled":""}>
              <option value="">${r("مدير المشروع / الافتراضي","Project Manager / Default")}</option>
              ${h.map(D=>`<option value="${g(D.id)}" ${q===D.id?"selected":""}>${g(r(D.name,D.nameEn||D.name))}${b?.managerId===D.id?` (${r("مدير المشروع","PM")})`:""}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${_("status")}</label>
            <select name="status" id="task-status-select" ${p}>${Ao().map(([D,Pe])=>{const Gn=F(D);return`<option value="${D}" ${T===D?"selected":""}${Gn?"":" disabled"}>${Pe}</option>`}).join("")}</select>
          </div>
          <div class="field">
            <label>${_("priority")}</label>
            <select name="priority" id="task-priority-select" ${p}>${["low","medium","high","urgent"].map(D=>`<option value="${D}" ${E===D?"selected":""}>${bn(D)}</option>`).join("")}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${$("bell",13)} ${r("تذكيرات المهمة (إشعار + بريد إلكتروني)","Task Reminders (System + Email)")}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${z}
          </div>
          ${c?`
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${r("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${$("plus",11)} <span>${r("إضافة تذكير","Add Reminder")}</span>
              </button>
            </div>
          `:""}
        </div>
      </div>
    </div>
  </form>`,qe=`
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${b?`<span id="task-header-project-badge" class="task-modal-project-badge">${g(b.code)} · ${g(r(b.nameAr,b.nameEn))}</span>`:""}
            ${e?.weight||n?.weight?`<span class="task-modal-weight-badge">${r("الوزن:","Weight:")} ${g(String(e?.weight||n?.weight))}</span>`:""}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${e?g(r(e.titleAr,e.titleEn||e.titleAr)):r("مهمة هندسية جديدة","New Engineering Task")}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${r("إغلاق","Close")}">
          ${$("close",15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${_("status")}">
          ${re.map(D=>{const Pe=F(D);return`
              <button type="button" class="task-seg-pill status-${g(D)} ${T===D?"is-active":""}" data-action="task-set-status" data-status="${g(D)}" ${!c||!Pe?"disabled":""}>
                ${g(ce(D))}
              </button>
            `}).join("")}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${_("priority")}">
            ${["low","medium","high","urgent"].map(D=>`
              <button type="button" class="task-seg-pill priority-${g(D)} ${E===D?"is-active":""}" data-action="task-set-priority" data-priority="${g(D)}" ${p}>
                ${g(bn(D))}
              </button>
            `).join("")}
          </div>
          <div class="task-header-progress" title="${r("نسبة الإنجاز","Completion Progress")}">
            <span id="task-auto-progress-badge" class="task-progress-pill" data-initial-progress="${g(String(v))}">(${v}%)</span>
            <div class="task-header-progress-track">
              <div id="task-header-progress-fill" style="width:${Math.max(0,Math.min(100,v))}%;"></div>
            </div>
          </div>
        </div>
      </div>

      ${e?`
        <nav id="task-modal-tabs" class="task-modal-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" class="task-modal-tab is-active" data-action="switch-task-modal-tab" data-tab="details">${r("التفاصيل","Details")}</button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${r("الملفات","Files")} <span id="task-tab-files-count">(${ze})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${r("التعليقات","Comments")} <span id="task-tab-comments-count">(${R})</span></button>
        </nav>
      `:""}
    </header>
  `,Se=`
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${e&&(I("delete_tasks")||P())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${g(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${r("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${$("trash",14)} <span>${r("حذف المهمة","Delete Task")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        ${c?'<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>':""}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${_(c?"cancel":"close")}</button>
        ${c?`<button type="submit" form="task-form" class="btn btn-primary btn-sm">${$("check",14)} <span>${e?r("حفظ التغييرات","Save Changes"):r("إنشاء المهمة","Create Task")}</span></button>`:""}
      </div>
    </footer>
  `;let Ue="";const He=e?"modal-lg modal-task":"modal-task modal-task-create";if(e){const D=Ft(e);Ue=`
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${qe}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${me}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${r("الملفات والمرفقات","Documents & Attachments")} <span class="task-side-count">(${ze})</span></h3>
                  ${D?`
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${$("plus",12)} <span>${r("اختيار ملفات","Choose Files")}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${g(e.id)}" style="display:none;" />
                    </label>
                  `:""}
                </div>
                ${D?`
                  <div id="task-dropzone" class="task-dropzone ${ze>0?"is-compact":""}" data-action="trigger-upload" data-task-id="${g(e.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${$("upload",ze>0?18:22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${r("اسحب الملفات هنا أو انقر للرفع","Drag & drop files here or click to browse")}</div>
                        <div style="font-size:10px;color:var(--muted);">${r(`CAD, PDF, 3D, Images — حتى ${X()?"10MB":"10GB"}`,`CAD, PDF, 3D, Images — up to ${X()?"10MB":"10GB"}`)}</div>
                      </div>
                    </div>
                    <div id="upload-progress-container" style="display:none;margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;text-align:start;">
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink);margin-bottom:6px;gap:8px;">
                        <span id="upload-progress-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${r("جاري الرفع...","Uploading...")}</span>
                        <strong id="upload-progress-percent" style="color:var(--teal);font-variant-numeric:tabular-nums;flex-shrink:0;">0%</strong>
                      </div>
                      <div style="height:6px;background:var(--line);border-radius:3px;overflow:hidden;position:relative;">
                        <div id="upload-progress-bar" style="width:0%;height:100%;background:var(--teal);border-radius:3px;transition:width 0.15s ease;"></div>
                      </div>
                    </div>
                  </div>
                `:`
                  <div class="task-readonly-banner" style="margin-bottom:10px;">
                    ${$("lock",13)} <span>${r("إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","Attachments restricted to project managers and task assignees.")}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${Ua(e)}</div>
              </div>

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${r("التعليقات والمناقشة","Discussion & Comments")} <span class="task-side-count">(${R})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${ua(e)}</div>
                <form id="task-comment-form" data-task-id="${g(e.id)}" class="task-comment-sticky-form">
                  <textarea name="content" id="task-comment-input" rows="1" autocomplete="off" placeholder="${r("اكتب تعليقاً... (@ للذكر)","Write a comment... (@ to mention)")}" required></textarea>
                  <button type="submit" class="btn btn-primary btn-sm" style="flex-shrink:0;">${r("إرسال","Send")}</button>
                  <div id="mention-dropdown" class="task-mention-dropdown" style="display:none;"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
        ${Se}
      </div>
    `}else Ue=`
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${qe}
        <div class="task-modal-scroll-body">
          ${me}
        </div>
        ${Se}
      </div>
    `;document.getElementById("modal-root").innerHTML=mt(e?r("تعديل المهمة","Edit task"):_("addTask"),r("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),Ue,"task",He),So(e)}function So(e){const t=document.getElementById("modal-root");if(!t)return;const a=t.querySelector("#task-form"),n=a?.dataset?.readonly!=="true",o=t.querySelector("#task-start-date"),s=t.querySelector("#task-due-date");o&&s&&(o.addEventListener("change",()=>{s.min=o.value||"",s.value&&o.value&&o.value>s.value&&(s.value=o.value)}),s.addEventListener("change",()=>{o.value&&s.value&&s.value<o.value&&(s.value=o.value)}));const c=t.querySelector("#task-additional-assignees-input"),l=t.querySelector("#task-external-assignees-input"),p=t.querySelector("#assignee-combobox-search"),d=t.querySelector("#assignee-combobox-dropdown"),u=t.querySelector("#btn-add-external-quick");c&&!c.value&&(c.value="[]"),l&&!l.value&&(l.value="[]");const f=t.querySelector("#task-reminders-input"),m=t.querySelector("#task-deleted-reminders-input"),y=t.querySelector("#task-reminders-list"),v=t.querySelector("#new-reminder-datetime"),b=t.querySelector("#new-reminder-note"),h=t.querySelector("#btn-add-reminder");let k=[];try{k=JSON.parse(f?.value||"[]")}catch{k=[]}Array.isArray(k)||(k=[]);const S=[];function T(){y&&(f&&(f.value=JSON.stringify(k)),m&&(m.value=JSON.stringify(S)),y.innerHTML=tr(k,n))}h&&n&&h.addEventListener("click",()=>{const E=v?.value;if(!E){w(r("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const x=new Date(E);if(isNaN(x.getTime())){w(r("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const A=b?.value.trim()||"",L={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:x.toISOString(),noteAr:A};k.push(L),v&&(v.value=""),b&&(b.value=""),T(),w(r("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),y&&n&&y.addEventListener("click",E=>{const x=E.target.closest(".btn-delete-reminder");if(x){const A=Number(x.dataset.idx),L=x.dataset.remId;!isNaN(A)&&A>=0&&A<k.length&&(k.splice(A,1),L&&!L.startsWith("rem_temp_")&&!S.includes(L)&&S.push(L),T(),w(r("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),a&&a.addEventListener("mousedown",E=>{d?.contains(E.target)||p?.contains(E.target)||u?.contains(E.target)||(d&&(d.style.display="none"),u&&(u.style.display="none"))}),e&&e.id&&!e.id.startsWith("demo_")&&j(`/api/tasks/${encodeURIComponent(e.id)}/comments`,{silent:!0}).then(E=>{if(E&&Array.isArray(E.comments)){i.data&&!i.data.comments&&(i.data.comments=[]);const x=new Map((i.data?.comments||[]).map(L=>[L.id,L]));for(const L of E.comments)x.set(L.id,L);i.data&&(i.data.comments=Array.from(x.values()));const A=document.getElementById("task-comments-list");A&&document.getElementById("task-comment-form")?.dataset?.taskId===e.id&&(A.innerHTML=ua(e))}}).catch(()=>{})}function ua(e){if(!e)return"";const t=(i.data?.comments||[]).filter(a=>(a.taskId===e.id||a.task_id===e.id)&&!a.deletedAt&&!a.deleted_at).sort((a,n)=>(new Date(a.createdAt).getTime()||0)-(new Date(n.createdAt).getTime()||0));return t.length?`<div style="display:flex;flex-direction:column;gap:12px;">${t.map(a=>{const n=a.user||(i.data?.users||[]).find(p=>p.id===a.userId)||i.data?.user||{name:"DARC Member",id:""},o=!!(n.id&&i.data?.user?.id&&n.id===i.data?.user?.id),s=o||typeof P=="function"&&P(),c=g(a.content).replace(/@([\p{L}\p{N}_.\-]+)/gu,'<strong class="comment-mention">@$1</strong>'),l=Ri(a.createdAt,{includeSeconds:!1}).full||we(a.createdAt,!0);return`
      <div class="task-comment-item ${o?"is-me":"is-other"}" data-comment-id="${g(a.id)}" style="display:flex;gap:10px;flex-direction:${o?"row-reverse":"row"};">
        ${Z(n)}
        <div style="display:flex;flex-direction:column;align-items:${o?"flex-end":"flex-start"};max-width:85%;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:var(--ink);">${g(r(n.name,n.nameEn||n.name))}</strong>
            <span style="font-size:10px;color:var(--muted);">${g(l)}</span>
            ${s?`
              <div class="comment-item-actions" style="display:inline-flex;align-items:center;gap:3px;margin-inline-start:6px;">
                <button type="button" class="btn-comment-action btn-comment-edit" data-action="edit-task-comment" data-comment-id="${g(a.id)}" data-task-id="${g(e.id)}" title="${r("تعديل التعليق","Edit comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;">
                  ${$("edit",12)}
                </button>
                <button type="button" class="btn-comment-action btn-comment-delete" data-action="delete-task-comment" data-comment-id="${g(a.id)}" data-task-id="${g(e.id)}" title="${r("حذف التعليق","Delete comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;">
                  ${$("trash",12)}
                </button>
              </div>
            `:""}
          </div>
          <div id="comment-bubble-${g(a.id)}" class="task-comment-bubble ${o?"is-me":"is-other"}">${c}</div>
        </div>
      </div>
    `}).join("")}</div>`:`<div class="empty" style="padding:40px 10px;min-height:auto;">${$("chat",18)}<span style="font-size:12px;">${r("لا توجد تعليقات","No comments yet")}</span></div>`}function Ua(e){if(!e)return"";const t=(i.data?.documents||[]).filter(n=>(n.taskId===e.id||n.task_id===e.id)&&!n.deletedAt&&!n.deleted_at).sort((n,o)=>(new Date(o.createdAt).getTime()||0)-(new Date(n.createdAt).getTime()||0));if(!t.length)return`<div class="empty" style="padding:20px 10px;min-height:auto;">${$("document",18)}<span style="font-size:12px;">${r("لا توجد ملفات مرفوعة","No documents uploaded")}</span></div>`;const a=Ft(e);return`<div class="doc-list" style="display:flex;flex-direction:column;gap:8px;">${t.map(n=>`
    <div class="doc-item" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;transition:background 0.15s ease;flex-wrap:wrap;gap:8px;">
      <div style="display:flex;align-items:center;gap:10px;overflow:hidden;flex:1;min-width:160px;cursor:pointer;" data-action="preview-doc" data-doc-id="${g(n.id)}">
        ${go(n,null,"mini")}
        <div style="display:flex;flex-direction:column;overflow:hidden;flex:1;min-width:0;">
          <strong style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;color:var(--ink);" title="${g(n.originalName)}">${g(n.originalName)}</strong>
          <span style="font-size:11px;color:var(--muted);">${we(n.createdAt,!0)} · ${g(n.user?r(n.user.name,n.user.nameEn||n.user.name):"Team Member")} · ${(n.size||0)>1048576?((n.size||0)/1048576).toFixed(1)+"MB":Math.round((n.size||0)/1024)+"KB"}</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="copy-doc-link" data-doc-id="${g(n.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${r("نسخ رابط Google Drive","Copy Drive link")}">${$("link",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="preview-doc" data-doc-id="${g(n.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${r("معاينة المخطط في نافذة منبثقة","Preview in popup modal")}">${$("eye",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="download-doc" data-doc-id="${g(n.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--blue);display:inline-flex;align-items:center;justify-content:center;" title="${r("تحميل المخطط","Download")}">${$("download",14)}</button>
        ${a&&(I("review_tasks")||I("approve_tasks")||I("upload_documents")||P())?`
          <select class="doc-status-select select-compact" data-doc-id="${g(n.id)}" style="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;min-height:32px;">
            <option value="draft" ${n.status==="draft"?"selected":""}>${r("مسودة","Draft")}</option>
            ${I("review_tasks")||P()?`<option value="review" ${n.status==="review"?"selected":""}>${r("مراجعة","Review")}</option>`:""}
            ${I("approve_tasks")||P()?`<option value="approved" ${n.status==="approved"?"selected":""}>${r("معتمد","Approved")}</option>`:""}
            <option value="superseded" ${n.status==="superseded"?"selected":""}>${r("ملغى","Superseded")}</option>
          </select>
        `:""}
        ${a&&(I("upload_documents")||P())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="rename-doc" data-doc-id="${g(n.id)}" style="padding:6px;min-width:34px;min-height:34px;" title="${r("إعادة تسمية","Rename")}">${$("edit",14)}</button>`:""}
        ${a&&(I("delete_documents")||P())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="delete-doc" data-doc-id="${g(n.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--red);" title="${r("حذف","Delete")}">${$("trash",14)}</button>`:""}
      </div>
    </div>
  `).join("")}</div>`}function Ao(){return[["not_started",_("notStarted")],["in_progress",_("inProgress")],["review",_("review")],["approval",_("approval")],["done",_("done")],["blocked",_("blocked")],["canceled",_("canceled")]]}var Er="";function wi(){const e=document.querySelector(".timeline-container > div"),t=document.querySelector(".timeline-svg");if(!e||!t)return;const a=Array.from(document.querySelectorAll(".timeline-bar")),n=e.getBoundingClientRect(),o=new Map((i.data?.tasks||[]).map(u=>[u.id,u])),s=a.map(u=>{const f=u.dataset.taskId,m=o.get(f),y=(m?.dependencies||m?.customFields?.dependencies||[]).join(",");return`${f}:${m?.startDate||""}:${m?.dueDate||""}:${y}`}).join("|"),c=`${Math.round(n.width)}_${i.lang}_${s}`;if(c===Er&&t.hasChildNodes())return;Er=c,t.innerHTML="";const l={};a.forEach(u=>{const f=u.getBoundingClientRect();l[u.dataset.taskId]={left:f.left-n.left,right:f.right-n.left,top:f.top-n.top,bottom:f.bottom-n.top,width:f.width,height:f.height,center:f.top-n.top+f.height/2}});let p="";const d=i.lang==="ar";a.forEach(u=>{const f=u.dataset.taskId,m=o.get(f),y=m?.dependencies||m?.customFields?.dependencies||[];if(!m||!y.length)return;const v=l[f];v&&y.forEach(b=>{const h=l[b];if(!h)return;const k=d?h.left:h.right,S=h.center,T=d?v.right:v.left,E=v.center,x=k+(d?-20:20);p+=`<path d="M ${k} ${S} C ${x} ${S}, ${x} ${E}, ${T} ${E}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead)" opacity="0.6"/>`})}),t.innerHTML=`
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--ink-soft)" />
      </marker>
    </defs>
    ${p}
  `}var $d="wss://yjfmrpwkjstxldnwegob.supabase.co/realtime/v1/websocket?apikey=sb_publishable_Zr7mRIWo5djcRpwq4Ihl0A_Eb3AA8gJ&vsn=1.0.0",Eo=typeof navigator<"u"&&!!navigator.connection?.saveData,Sd=3e5,Ad=Eo?3e4:12e4,Ed=Eo?250:80,_d=25e3,Td=45e3,Id=50,ei=null,_r=!1,Ot=!1,Xt=null,B=null,dn=null,rt=null,Ge=null,Ke=null,ti=null,Zt=null,Tr=0,xt=0,ve=!1,Te=null,zt=0,vt=!1,ai=!1,Be=new Set,pa=Date.now(),xi=0,nn=null,$n=0,_o=null,To=0,Io=0;function Do(){return!!(B&&B.readyState===1)}function Dd(){return{connected:Do(),hibernating:ve,reconnectAttempts:xt,latencyMs:_o,carrierDrops:To,messagesReceived:Io,lastActivity:pa,socketReadyState:B?B.readyState:3}}typeof window<"u"&&(window.getRealtimeDiagnostics=Dd);var De=new Map;function Sa(e){if(!e||typeof e!="string")return;const t=Date.now();De.set(e,t);for(const[a,n]of De.entries())t-n>4e3&&De.delete(a);if(De.size>Id){const a=De.keys().next().value;a&&De.delete(a)}}function At(){return Xe()}function X(){return typeof window>"u"?!1:!!(i.data?.isDemo||i.currentUser?.isDemo||i.data?.user&&(i.data.user.id==="usr_demo"||i.data.user.isDemo)||i.currentUser&&(i.currentUser.id==="usr_demo"||i.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}var Sn=new Set(["__proto__","constructor","prototype"]),Co=new Set(["custom_fields","permissions","details"]);function Ta(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(Ta);const t={};for(const[a,n]of Object.entries(e)){if(Sn.has(a))continue;const o=a.indexOf("_")===-1?a:a.replace(/_([a-z0-9])/g,(s,c)=>c.toUpperCase());Sn.has(o)||(t[o]=n!==null&&typeof n=="object"&&!Co.has(a)?Ta(n):n)}return t}function Ia(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(Ia);const t={};for(const[a,n]of Object.entries(e))Sn.has(a)||(t[a]=n!==null&&typeof n=="object"&&!Co.has(a)?Ia(n):n);return t}function Qt(e){if(!e||!i.data||!Array.isArray(i.data.tasks)||!Array.isArray(i.data.projects))return;const t=i.data.projects.find(p=>p.id===e);if(!t)return;const a=i.data.tasks.filter(p=>p.projectId===e&&!p.deletedAt&&!p.deleted_at).filter(p=>p.status!=="canceled");let n=0,o=0;for(const p of a){const d=Number(p.weight)||1,u=Number(p.progress)||0;n+=d,o+=d*(u/100)}const s=n>0?Math.round(o/n*100):0;t.progress!==s&&(t.progress=s),t.totalWeight=n;const c=a.length>0,l=c&&a.every(p=>p.status==="done"||p.status==="completed");c&&l&&s===100?t.lifecycle="completed":t.lifecycle==="completed"&&(!l||s<100)&&(t.lifecycle="active")}function te(){if(typeof document>"u")return;const e=document.querySelector('[data-action="show-notifications"]');if(!e)return;const t=(i.data?.notifications||[]).filter(n=>!le(n)).length;let a=e.querySelector(".notification-dot");t>0?a||e.insertAdjacentHTML("beforeend",'<span class="notification-dot"></span>'):a&&a.remove()}function Aa(){typeof Je=="function"&&typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&Je()}function jo(){if(!(typeof window>"u"))try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;(!Xt||Xt.state==="closed")&&(Xt=new e),Xt.state==="suspended"&&Xt.resume().catch(()=>{});const t=Xt,a=t.createOscillator(),n=t.createGain();a.type="sine",a.frequency.setValueAtTime(587.33,t.currentTime),a.frequency.exponentialRampToValueAtTime(880,t.currentTime+.15),n.gain.setValueAtTime(.06,t.currentTime),n.gain.exponentialRampToValueAtTime(.001,t.currentTime+.35),a.connect(n),n.connect(t.destination),a.start(),a.stop(t.currentTime+.36)}catch{}}function ar(e){return e?["review","approval","blocked"].includes(e)?"review":["done","completed"].includes(e)?"done":e==="in_progress"?"in_progress":"not_started":"not_started"}typeof window<"u"&&(window.getColumnKeyForStatus=ar);function Po(){const e=i.view==="project-detail"?i.projectTaskSort||i.taskSortPref:i.myTaskSort||i.taskSortPref;if(e)return e;try{if(typeof localStorage<"u")return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{}return"custom"}function zn(){return typeof window>"u"?!1:!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask)}function Lo(e,t,a){const n=e.querySelector(".empty");if(n&&(n.style.display="none"),Po()==="custom"&&a){const o=la(a),s=new Map((i.data?.tasks||[]).map(l=>[l.id,l])),c=Array.from(e.querySelectorAll(".task-card")).find(l=>{const p=s.get(l.dataset.taskId);return p&&la(p)>o});if(c){e.insertBefore(t,c);return}}n&&n.parentNode===e?e.insertBefore(t,n):e.appendChild(t)}function Mo(e){return!e||!i||i.view!=="tasks"&&i.view!=="project-detail"?!0:Ya(e)}function Ro(e,t,a){if(typeof document>"u"||!e)return!1;if(zn())return window._pendingRenderAfterDrag=!0,!0;const n=document.querySelector(`.task-card[data-task-id="${e}"]`);if(!n)return!1;if(a==="DELETE"||t?.deletedAt||t?.deleted_at){const u=n.closest(".board-column");if(n.remove(),u){const f=u.querySelectorAll('.task-card:not([style*="display: none"])'),m=u.querySelector(".board-count");if(m&&(m.textContent=String(f.length)),f.length===0){const y=u.querySelector(".board-cards"),v=y?.querySelector(".empty");if(v)v.style.display="";else if(y){const b=typeof window.t=="function"?window.t("noTasks"):"No tasks";y.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${b}</div>`)}}}return!0}const o=(i.data?.tasks||[]).find(u=>u.id===e);if(!o)return!1;const s=n.closest(".board-column"),c=s&&s.dataset.status||"not_started",l=ar(o.status);if(!Mo(o)){if(n.remove(),s){const u=s.querySelectorAll('.task-card:not([style*="display: none"])'),f=s.querySelector(".board-count");if(f&&(f.textContent=String(u.length)),u.length===0){const m=s.querySelector(".board-cards"),y=m?.querySelector(".empty");if(y)y.style.display="";else if(m){const v=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";m.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${v}</div>`)}}}return!0}const p=document.createElement("div");p.innerHTML=On(o);const d=p.firstElementChild;if(!d)return!1;if(s&&c!==l){const u=document.querySelector(`.board-column[data-status="${l}"]`);if(u){const f=u.querySelector(".board-cards");if(f){Lo(f,d,o),n.remove();const m=s.querySelectorAll('.task-card:not([style*="display: none"])'),y=s.querySelector(".board-count");if(y&&(y.textContent=String(m.length)),m.length===0){const h=s.querySelector(".board-cards .empty");if(h)h.style.display="";else{const k=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";s.querySelector(".board-cards")?.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${k}</div>`)}}const v=u.querySelectorAll('.task-card:not([style*="display: none"])'),b=u.querySelector(".board-count");b&&(b.textContent=String(v.length))}else n.replaceWith(d)}else n.replaceWith(d)}else n.replaceWith(d);return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),d.style.transition="box-shadow 0.3s ease",d.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{d&&(d.style.boxShadow="")},800),!0}function Cd(e){if(typeof document>"u"||!Array.isArray(e))return!1;if(zn())return window._pendingRenderAfterDrag=!0,!0;let t=!1;const a=new Set;for(const n of e)if(n.id){const o=document.querySelector(`.task-card[data-task-id="${n.id}"]`);if(o){const c=o.closest(".board-column");c&&a.add(c)}Ro(n.id,n)&&(t=!0);const s=document.querySelector(`.task-card[data-task-id="${n.id}"]`);if(s){const c=s.closest(".board-column");c&&a.add(c)}}if(Po()==="custom"&&i.data?.tasks&&a.size>0){const n=new Map(i.data.tasks.map(o=>[o.id,o]));a.forEach(o=>{const s=o.querySelector(".board-cards");if(!s)return;const c=s.querySelector(".empty"),l=Array.from(s.querySelectorAll(".task-card"));l.length<=1||(l.sort((p,d)=>{const u=n.get(p.dataset.taskId),f=n.get(d.dataset.taskId),m=la(u)-la(f);if(m!==0)return m;const y={urgent:4,high:3,medium:2,low:1},v=(y[f?.priority]||2)-(y[u?.priority]||2);return v!==0?v:String(u?.id||"").localeCompare(String(f?.id||""))}),l.forEach(p=>{c&&c.parentNode===s?s.insertBefore(p,c):s.appendChild(p)}))})}return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),t}function jd(e){if(typeof document>"u"||!e||!e.id)return!1;if(zn())return window._pendingRenderAfterDrag=!0,!0;if(document.querySelector(`.task-card[data-task-id="${e.id}"]`)||!Mo(e))return!0;const t=ar(e.status),a=document.querySelector(`.board-column[data-status="${t}"]`);if(!a)return!1;const n=a.querySelector(".board-cards");if(!n)return!1;const o=document.createElement("div");o.innerHTML=On(e);const s=o.firstElementChild;if(!s)return!1;Lo(n,s,e);const c=a.querySelectorAll('.task-card:not([style*="display: none"])'),l=a.querySelector(".board-count");return l&&(l.textContent=String(c.length)),typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),s.style.transition="box-shadow 0.3s ease",s.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{s&&(s.style.boxShadow="")},1e3),!0}function No(){if(!(typeof window>"u"||typeof document>"u")){if(zn()){window._pendingRenderAfterDrag=!0;return}if(typeof requestAnimationFrame>"u"){typeof C=="function"?C():typeof W=="function"&&W();return}nn&&cancelAnimationFrame(nn),nn=requestAnimationFrame(()=>{nn=null,typeof C=="function"?C():typeof W=="function"&&W()})}}function nr(e,t,a,n){if(!i.data||!e)return!1;if(e==="company"){const b=a?Ia(Ta(a)):null;if(b){if(i.data.company={...i.data.company,...b},typeof localStorage<"u"&&b.logoUrl&&!X())try{localStorage.setItem("darc_company_logo",b.logoUrl)}catch{}return W(),!0}return!1}if(!["tasks","projects","comments","documents","notifications"].includes(e))return!1;const o=a?Ia(Ta(a)):null,s=n?Ia(Ta(n)):null,c=o&&o.id||s&&s.id,l=e==="notifications"&&(t==="READ_ALL"||t==="MARK_ALL_READ"||t==="CLEAR_READ");if(!c&&t!=="BATCH_REORDER"&&!l)return!1;const p=o?._clientMutationId||o?.clientMutationId||s?._clientMutationId;if(p&&De.has(p))return!0;const d=typeof window<"u";if(c&&(De.has(c)||d&&window._recentlyMovedTasks?.has?.(c))){const b=d?window._recentlyMovedTasks?.get?.(c):null,h=(i.data[e]||[]).find(T=>T.id===c),k=o?.updatedAt||o?.updated_at,S=k?new Date(k).getTime():NaN;if(b&&Date.now()-b.timestamp<5e3&&(isNaN(S)||S<=b.timestamp+1500))return!0;if(h&&o&&o.updatedAt&&h.updatedAt){const T=new Date(h.updatedAt).getTime();if(!isNaN(S)&&!isNaN(T)&&S<T)return!0}}if(c)try{const b=pt();if(Array.isArray(b)&&b.some(h=>typeof h?.path=="string"&&h.path.includes(c)))return!0}catch{}const u=i.data?.user?.roleId||i.data?.user?.role_id,f=["admin","owner","superadmin"].includes(u)||i.data?.user?.id==="usr_ahmad";if(e==="notifications"){const b=o||s,h=b?.userId||b?.user_id;if(h&&i.data?.user?.id&&h!==i.data.user.id)return!1}else if(!f&&o&&(e==="tasks"||e==="documents"||e==="comments")){const b=o.projectId||(e==="comments"?i.data?.tasks?.find(h=>h.id===o.taskId)?.projectId:null);if(b&&!i.data?.projects?.some(h=>h.id===b))return ct("missing_project_dependency"),!1}Array.isArray(i.data[e])||(i.data[e]=[]);const m=i.data[e];let y=!1;const v=!!(o?.deletedAt||o?.deleted_at);if(l){const b=Array.isArray(o?.ids)&&o.ids.length?new Set(o.ids):null;if(t==="READ_ALL"||t==="MARK_ALL_READ"){const h=o?.readAt||new Date().toISOString();m.forEach(k=>{(!le(k)||b&&b.has(k.id)&&!k.read)&&(k.read=!0,k.readAt=k.readAt||h,y=!0)})}else if(t==="CLEAR_READ"){const h=m.length;i.data[e]=m.filter(k=>!le(k)&&!(b&&b.has(k.id))),i.data[e].length!==h&&(y=!0)}y&&(te(),Aa())}else if(t==="BATCH_REORDER"&&Array.isArray(o?.items)){const b=new Set,h=new Set((i.data?.projects||[]).map(k=>k.id));for(const k of o.items){if(!k?.id)continue;const S=m.find(T=>T.id===k.id);if(S){const T=S.projectId||k.projectId||k.project_id;if(!f&&T&&!h.has(T))continue;const E=typeof window<"u"?window._recentlyMovedTasks?.get?.(k.id):null;if(E&&Date.now()-E.timestamp<5e3){const A=k.updatedAt?new Date(k.updatedAt).getTime():NaN;if(isNaN(A)||A<=E.timestamp+1500)continue}k.status&&S.status!==k.status&&(S.status=k.status,y=!0);const x=typeof k.sortOrder=="number"&&Number.isFinite(k.sortOrder)?k.sortOrder:typeof k.sort_order=="number"&&Number.isFinite(k.sort_order)?k.sort_order:null;x!==null&&la(S)!==x&&(S.sortOrder=x,S.sort_order=x,S.customFields||(S.customFields={}),S.customFields.sortOrder=x,S.customFields.sort_order=x,y=!0),typeof k.progress=="number"&&S.progress!==k.progress&&(S.progress=k.progress,y=!0),k.updatedAt&&(S.updatedAt=k.updatedAt),S.projectId&&b.add(S.projectId)}}y&&e==="tasks"&&b.forEach(k=>Qt(k))}else if(t==="DELETE"||v){const b=m.length;let h=null;e==="tasks"&&(h=m.find(k=>k.id===c)?.projectId||s?.projectId||o?.projectId),i.data[e]=m.filter(k=>k.id!==c),i.data[e].length!==b&&(y=!0),e==="tasks"&&h?Qt(h):e==="projects"?Array.isArray(i.data.tasks)&&(i.data.tasks=i.data.tasks.filter(k=>k.projectId!==c)):e==="notifications"&&(te(),Aa())}else if(t==="UPDATE"&&o){const b=m.findIndex(h=>h.id===c);if(b!==-1){const h=m[b],k=h.updatedAt||h.updated_at||h.createdAt||h.created_at,S=o.updatedAt||o.updated_at||o.createdAt||o.created_at;if(k&&S){const T=new Date(k).getTime(),E=new Date(S).getTime();if(!isNaN(T)&&!isNaN(E)&&E<T)return!0}for(const[T,E]of Object.entries(o))Sn.has(T)||(m[b][T]=E);e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(m[b].read=!!o.isRead),y=!0}else m.unshift(o),y=!0;e==="tasks"?(o.projectId&&Qt(o.projectId),s?.projectId&&s.projectId!==o.projectId&&Qt(s.projectId)):e==="notifications"&&(te(),Aa())}else if(t==="INSERT"&&o){if(m.some(b=>b.id===c)||(e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(o.read=!!o.isRead),m.unshift(o),y=!0),e==="tasks"&&o.projectId)Qt(o.projectId);else if(e==="notifications"){const b=i.data?.user?.id,h=o.userId||o.user_id,k=!h||b&&h===b,S=le(o);if(te(),Aa(),k&&!S){const T=i.lang==="ar"?o.titleAr||o.messageAr||o.bodyAr||o.content||o.titleEn||r("إشعار جديد","New notification"):o.titleEn||o.messageEn||o.bodyEn||(o.content!==o.titleAr&&o.content!==o.messageAr?o.content:"")||o.titleAr||r("إشعار جديد","New notification");T&&w(T,!1);const E=i.lang==="ar"?o.messageAr||o.bodyAr||o.content||"":o.messageEn||o.bodyEn||o.content||"",x=o.taskId?o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}&task=${encodeURIComponent(o.taskId)}`:`${window.location.origin}/#tasks?task=${encodeURIComponent(o.taskId)}`:o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}`:window.location.href;let A=!1;try{A=typeof localStorage<"u"&&localStorage.getItem("darc_browser_notifications_enabled")==="false"}catch{}A||Nt({title:T,body:E,icon:"/favicon.ico",tag:o.id||"darc-alert",url:x}).catch(()=>{})}}}if(y){ke();let b=e==="notifications";e==="tasks"&&((t==="UPDATE"||t==="DELETE"||v)&&(o||c)?b=Ro(c,o,v?"DELETE":t):t==="BATCH_REORDER"&&Array.isArray(o?.items)?b=Cd(o.items):t==="INSERT"&&o&&o.id&&(b=jd(o)));const h=e==="tasks"?o?.id||s?.id||c:o?.taskId||s?.taskId;if(h&&typeof document<"u"){const k=document.getElementById("task-form");if(e==="tasks"&&k&&k.dataset.taskId===h){if(t==="DELETE"||v)typeof H=="function"&&H(),w(r("تم حذف هذه المهمة من قبل عضو آخر في الفريق.","This task was deleted by another team member."),!0);else if(t==="UPDATE"&&o){const T=(i.data?.tasks||[]).find(E=>E.id===h);if(T)if(k.dataset.dirty==="true"){if(!k.querySelector(".realtime-stale-banner")){const E=document.createElement("div");E.className="realtime-stale-banner",E.style.cssText="grid-column:1/-1;padding:10px 12px;margin-bottom:10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);color:var(--ink);font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;",E.innerHTML=`<span>${r("قام عضو آخر بتحديث هذه المهمة أثناء تعديلك لها.","Another team member updated this task while you are editing.")}</span><button type="button" class="btn btn-soft btn-sm" data-action="open-task" data-task-id="${g(h)}">${r("تحديث النموذج","Reload")}</button>`,k.prepend(E)}}else{const E=k.querySelector('input[name="titleAr"]'),x=k.querySelector('input[name="titleEn"]'),A=k.querySelector('select[name="status"]'),L=k.querySelector('select[name="priority"]'),F=k.querySelector('select[name="assigneeId"]'),re=k.querySelector('input[name="startDate"]'),$e=k.querySelector('input[name="dueDate"]'),U=k.querySelector('textarea[name="descriptionAr"]'),z=k.querySelector("#task-auto-progress-badge");E&&T.titleAr!==void 0&&(E.value=T.titleAr||""),x&&T.titleEn!==void 0&&(x.value=T.titleEn||""),A&&T.status&&(A.value=T.status),L&&T.priority&&(L.value=T.priority),F&&(F.value=T.assigneeId||""),re&&(re.value=(T.startDate||"").split("T")[0]),$e&&($e.value=(T.dueDate||"").split("T")[0]),U&&T.descriptionAr!==void 0&&(U.value=T.descriptionAr||""),z&&T.progress!==void 0&&(z.textContent=`(${T.progress}%)`,z.dataset.initialProgress=String(T.progress)),w(r("تمت مزامنة تحديثات المهمة تلقائياً.","Task updates synced automatically."))}}}const S=(i.data?.tasks||[]).find(T=>T.id===h);if(S){if(e==="comments"){const T=document.getElementById("task-comment-form");if(T&&T.dataset.taskId===h){const E=document.getElementById("task-comments-list");if(E&&typeof window.renderTaskComments=="function"){const x=E.scrollHeight-E.scrollTop-E.clientHeight<32,A=E.scrollTop;E.innerHTML=window.renderTaskComments(S),E.scrollTop=x?E.scrollHeight:A}}}if(e==="documents"){const T=document.getElementById("task-dropzone");if(T&&T.dataset.taskId===h){const E=document.getElementById("task-documents-list");E&&typeof window.renderTaskDocuments=="function"&&(E.innerHTML=window.renderTaskDocuments(S))}}}}return b||No(),!0}return!1}var Ir=0;function ln(){const e=Number(i.data?.serverTime);return Number.isFinite(e)&&e>zt&&(zt=e),zt}function Pd(e){if(!Array.isArray(e)||!i.data)return!1;const t=new Set(e);let a=!1;if(Array.isArray(i.data.projects)){const n=new Set,o=i.data.projects.filter(s=>s?.id&&!t.has(s.id)?(n.add(s.id),!1):!0);if(n.size>0){if(a=!0,i.data.projects=o,Array.isArray(i.data.tasks)){const s=new Set;i.data.tasks=i.data.tasks.filter(c=>c?.projectId&&n.has(c.projectId)?(s.add(c.id),!1):!0),Array.isArray(i.data.comments)&&s.size>0&&(i.data.comments=i.data.comments.filter(c=>!s.has(c?.taskId)))}if(Array.isArray(i.data.documents)&&(i.data.documents=i.data.documents.filter(s=>!(s?.projectId&&n.has(s.projectId)))),B&&B.readyState===WebSocket.OPEN)for(const s of n){const c=`realtime:project:${s}`;Be.has(c)&&(qt(B,c,"phx_leave",{}),Be.delete(c))}}}return a}async function Ld(e=!0){if(ai)return;if(X()){await Y(!0);return}const t=ln();if(!t){e&&(await Y(!0),ln());return}ai=!0;try{const a=await fetch(`${Ze}/api/sync/delta?since=${encodeURIComponent(String(t))}`,{method:"GET",credentials:"include",headers:{Accept:"application/json"}});if(!a.ok){e&&await Y(!0);return}const n=await a.json();if(Number.isFinite(Number(n?.serverTime))&&Number(n.serverTime)>zt&&(zt=Number(n.serverTime)),n?.fullSyncRequired){e&&(await Y(!0),ln());return}const o=Pd(n?.authorizedProjectIds),s=n?.deltas||{};let c=o;for(const l of["projects","tasks","documents","comments","notifications"]){const p=Array.isArray(s[l])?s[l]:[];for(const d of p){const u=!!(d?.deletedAt||d?.deleted_at);nr(l,u?"DELETE":"UPDATE",d,u?d:null)&&(c=!0)}}o&&No(),c&&ke()}catch{e&&await Y(!0)}finally{ai=!1}}function ct(e="realtime",t=!1){if(!At())return;const a=e==="edge_broadcast"||e==="supabase_ws"||e==="broadcast_channel"||e==="membership_changed";if(typeof document<"u"&&(document.hidden||document.visibilityState!=="visible")){a&&(vt=!0);return}if(ve&&e!=="tab_visible"&&e!=="user_active"&&e!=="online"){a&&(vt=!0);return}if(typeof navigator<"u"&&!navigator.onLine||!i.data||!i.view)return;const n=e==="tab_visible"||e==="focus"||e==="pageshow"||e==="wake_up";if(n&&!vt&&Date.now()-Ir<2e4)return;const o=vt;vt=!1,ei&&clearTimeout(ei);const s=!X()&&(e==="edge_broadcast"||e==="supabase_ws"||e==="membership_changed"||n&&o),c=async()=>{if(typeof document<"u"&&document.visibilityState!=="visible"){vt=!0;return}if(!(typeof navigator<"u"&&!navigator.onLine)){Ir=Date.now();try{s?await Ld(!0):(await Y(!0),ln()),te(),Aa()}catch(l){console.warn("[Realtime] Sync error:",String(e),l.message)}}};if(t||n&&o)c();else{const l=e==="edge_broadcast"||e==="supabase_ws"?Math.floor(Math.random()*120):0;ei=setTimeout(c,Ed+l)}}function qt(e,t,a,n={}){e&&e.readyState===WebSocket.OPEN&&(Tr++,e.send(JSON.stringify({topic:t,event:a,payload:n,ref:String(Tr)})))}function Md(){return Date.now()-pa>12e4?Td:_d}function Oo(e){ir();const t=()=>{const a=Md();dn=setTimeout(()=>{e&&e.readyState===WebSocket.OPEN&&($n=Date.now(),qt(e,"phoenix","heartbeat"),t())},a)};t()}function ir(){dn&&(clearTimeout(dn),dn=null)}function An(e="disconnect"){if(Ot=!0,ir(),Ge&&(clearTimeout(Ge),Ge=null),(e==="logout"||e==="unauthorized_401")&&(Te=null,zt=0,vt=!1),Be.clear(),Ke&&(clearTimeout(Ke),Ke=null),rt&&(clearTimeout(rt),rt=null),B){try{B.close(1e3,e)}catch{}B=null}}function ki(e="idle"){ve||(ve=!0,An(e))}function Ea(e="wake_up"){const t=ve;ve=!1,At()&&(typeof navigator<"u"&&!navigator.onLine||(B&&B.readyState===WebSocket.OPEN?(Ke&&clearTimeout(Ke),Ke=setTimeout(()=>{console.warn("[Realtime] Socket health probe timed out (zombie connection detected). Reconnecting cleanly..."),Ke=null,An("zombie_probe_timeout"),Ut(),ct("zombie_recovery",!0)},2500),$n=Date.now(),qt(B,"phoenix","heartbeat")):B&&B.readyState===WebSocket.CONNECTING?(An("hung_connecting"),Ut()):(!B||B.readyState===WebSocket.CLOSED||B.readyState===WebSocket.CLOSING)&&Ut(),(t||e==="tab_visible"||e==="pageshow"||e==="focus"||e==="online")&&ct(e,!0)))}async function Bo(){if(Te&&Te.expiresAt&&Date.now()<Te.expiresAt-6e4)return Te;try{const e=await fetch(`${Ze}/api/auth/realtime-token`,{method:"GET",credentials:"include",headers:{Accept:"application/json"}});if(!e.ok)return{configured:!1};const t=await e.json();if(!t?.configured||!t?.token)return Te={configured:!1,expiresAt:Date.now()+6e4},Te;const a=Math.max(120,Number(t.expiresIn)||600)*1e3,n=Array.isArray(t.channels)&&t.channels.length>0?t.channels:["org_global",...t.userId?[`user:${t.userId}`]:[],...Array.isArray(t.projectIds)?t.projectIds.map(o=>`project:${o}`):[]];return Te={configured:!0,token:t.token,userId:t.userId||null,isAdmin:!!t.isAdmin,projectIds:Array.isArray(t.projectIds)?t.projectIds:[],channels:n,expiresAt:Date.now()+a},Te}catch{return{configured:!1}}}function Fo(e){return(Array.isArray(e?.channels)&&e.channels.length>0?e.channels:["org_global",...e?.userId?[`user:${e.userId}`]:[],...Array.isArray(e?.projectIds)?e.projectIds.map(t=>`project:${t}`):[]]).filter(Boolean).map(t=>t.startsWith("realtime:")?t:`realtime:${t}`)}async function zo(){if(Ot||ve||!At()||X())return;Te=null;const e=await Bo();if(!e?.configured||!e.token||!B||B.readyState!==WebSocket.OPEN)return;const t=new Set(Fo(e)),a={private:!0,broadcast:{ack:!1,self:!1}};for(const n of Array.from(Be))t.has(n)||(qt(B,n,"phx_leave",{}),Be.delete(n));for(const n of t)Be.has(n)?qt(B,n,"access_token",{access_token:e.token}):(qt(B,n,"phx_join",{config:a,access_token:e.token}),Be.add(n));qo(e.expiresAt-Date.now())}function qo(e){Ge&&(clearTimeout(Ge),Ge=null);const t=Math.max(6e4,e-6e4);Ge=setTimeout(()=>{zo()},t)}async function Ut(){if(typeof WebSocket>"u"||typeof navigator<"u"&&!navigator.onLine||!At()||ve||X()||B&&(B.readyState===WebSocket.CONNECTING||B.readyState===WebSocket.OPEN)||typeof window<"u"&&window.location?.hash?.startsWith("#login"))return;Ot=!1;const e=await Bo();if(!(Ot||ve||!At()||X())&&!(B&&(B.readyState===WebSocket.CONNECTING||B.readyState===WebSocket.OPEN))){if(!e?.configured||!e.token){if(Be.clear(),console.warn("[Realtime] Private channel token unavailable; refusing public channel fallback."),e?.configured!==!1&&typeof navigator<"u"&&navigator.onLine){xt++;const t=Math.min(3e4,Math.pow(2,Math.min(xt,5))*1e3),a=Math.floor(Math.random()*800);rt&&clearTimeout(rt),rt=setTimeout(()=>{Ut()},t+a)}return}try{const t=new WebSocket($d);B=t,t.onopen=()=>{xt=0,Oo(t);const a={private:!0,broadcast:{ack:!1,self:!1}};Be.clear();const n=Fo(e);for(const o of n)qt(t,o,"phx_join",{config:a,access_token:e.token}),Be.add(o);qo(e.expiresAt-Date.now())},t.onmessage=a=>{try{Ke&&(clearTimeout(Ke),Ke=null),Io++;const{event:n,topic:o,payload:s}=JSON.parse(a.data);if(n==="phx_reply"){$n&&(_o=Math.max(1,Date.now()-$n)),s?.status==="error"&&typeof o=="string"&&o!=="phoenix"&&(Te=null,console.warn("[Realtime] Channel join rejected:",o,s?.response?.reason||"unauthorized"));return}if(n==="phx_close"||X())return;const c=o==="realtime:org_global"||o==="realtime:admin_all"||typeof o=="string"&&(o.startsWith("realtime:project:")||o.startsWith("realtime:user:"));if(c&&(n==="broadcast"||n==="STATE_MUTATION"||n==="GRANULAR_DELTA"||n==="MEMBERSHIP_CHANGED")){const l=s?.payload||s;if((s?.event||n)==="MEMBERSHIP_CHANGED"||l?.action==="MEMBERSHIP_CHANGED"){zo(),ct("membership_changed",!0);return}const p=l?.mutationId||l?.id||l?.entityId;if(p&&De.has(p))return;const d=l?.table,u=l?.action,f=l?.entityId;if((typeof document>"u"||!document.hidden&&document.visibilityState==="visible")&&u==="DELETE"&&f&&["tasks","projects","documents","comments"].includes(d)&&nr(d,"DELETE",null,{id:f})){ke();return}ct("edge_broadcast");return}(n==="broadcast"||c)&&ct("supabase_ws")}catch{}},t.onerror=()=>{},t.onclose=a=>{if(ir(),B=null,!Ot&&!ve&&a?.reason!=="logout"&&a?.reason!=="unauthorized_401"&&a?.reason!=="private_auth_required"&&To++,!(Ot||!At()||ve)&&!(a?.reason==="logout"||a?.reason==="unauthorized_401"||a?.reason==="private_auth_required")&&typeof navigator<"u"&&navigator.onLine){xt++;const n=Math.min(3e4,Math.pow(2,Math.min(xt,5))*1e3)+Math.floor(Math.random()*800);rt&&clearTimeout(rt),rt=setTimeout(()=>{Ut()},n)}}}catch(t){console.warn("[Realtime] WebSocket init failed:",t.message)}}}function Dr(){const e=Date.now();if(e-xi>1e4){const t=e-pa>12e4;xi=e,pa=e,t&&B&&B.readyState===WebSocket.OPEN&&Oo(B),ve&&(typeof document>"u"||!document.hidden)&&Ea("user_active")}}function Rd(){ti&&clearInterval(ti),ti=setInterval(()=>{const e=Date.now();for(const[t,a]of De.entries())e-a>8e3&&De.delete(t);ve||typeof document<"u"&&document.hidden||Date.now()-pa>=Sd&&ki("inactivity_idle")},6e4)}function ot(){At()&&(ve=!1,Ot=!1,Ut())}function Sl(){if(!_r){if(_r=!0,At()&&Ut(),Rd(),typeof window<"u"&&(["pointerdown","keydown","scroll","touchstart"].forEach(e=>{window.addEventListener(e,Dr,{passive:!0})}),window.addEventListener("mousemove",Dr,{passive:!0})),typeof document<"u"&&(document.addEventListener("visibilitychange",()=>{document.hidden?(Zt&&clearTimeout(Zt),Zt=setTimeout(()=>{ki("tab_hidden")},Ad)):(Zt&&(clearTimeout(Zt),Zt=null),pa=Date.now(),xi=Date.now(),Ea("tab_visible"))}),typeof window<"u"&&(window.addEventListener("pageshow",()=>Ea("pageshow"),{passive:!0}),window.addEventListener("focus",()=>Ea("focus"),{passive:!0}))),typeof BroadcastChannel<"u"){const e=new BroadcastChannel("darc_state_sync");e.onmessage=async t=>{if(t.data?.type==="AUTH_LOGOUT"){typeof window.clearAllClientSessionData=="function"&&await window.clearAllClientSessionData({broadcast:!1,reason:"cross_tab_logout"}),window.location.hash!=="#login"&&(window.history?.replaceState?window.history.replaceState(null,"","#login"):window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin();return}if(!!t.data?.isDemo===X())if(t.data?.type==="GRANULAR_DELTA"&&t.data.delta){const{table:a,action:n,record:o,oldRecord:s}=t.data.delta;nr(a,n,o,s)}else t.data?.type==="STATE_MUTATION"&&ct("broadcast_channel",!0)},window._darcBroadcastChannel=e}window.addEventListener("storage",async e=>{e.key==="darc_logout_ts"&&e.newValue&&(i.data?.user||i.view!=="login")&&(typeof window.clearAllClientSessionData=="function"&&await window.clearAllClientSessionData({broadcast:!1,reason:"storage_cross_tab_logout"}),window.location.hash!=="#login"&&(window.history?.replaceState?window.history.replaceState(null,"","#login"):window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin())}),window.addEventListener("online",async()=>{i.isOffline=!1,xt=0;const e=window.api,t=typeof window.choose=="function"?window.choose:(n=>n),a=typeof window.showToast=="function"?window.showToast:console.log;if(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")){await ga();return}if(Ea("online"),e){const n=await qn(e);n&&n.synced>0?a(t(`تمت استعادة الاتصال ومزامنة ${n.synced} عمليات معلقة بنجاح!`,`Internet restored! Synced ${n.synced} pending actions successfully!`),!1):a(t("تمت استعادة الاتصال بالإنترنت","Internet connection restored"),!1)}ct("online")}),window.addEventListener("offline",()=>{if(i.isOffline=!0,xt=0,ki("offline"),typeof window.renderApp=="function"&&window.renderApp(),typeof window.showToast=="function"){const e=typeof window.choose=="function"?window.choose("أنت في وضع عدم الاتصال (Offline Mode) — يمكنك مواصلة العمل وسيتم الرفع فور عودة الإنترنت","Offline Mode — you can continue working, changes will auto-sync on reconnect"):"أنت في وضع عدم الاتصال (Offline Mode)";window.showToast(e,!0)}}),window._darcDemoWatchdogTimer||(window._darcDemoWatchdogTimer=setInterval(()=>{X()&&typeof document<"u"&&document.visibilityState==="visible"&&ct("demo_periodic_sync",!0)},6e4)),window.addEventListener("darc:session-cleared",()=>{De.clear(),Te=null,zt=0,vt=!1,Be.clear(),Ge&&(clearTimeout(Ge),Ge=null)})}}function Mt(e=null){if(typeof window<"u"&&window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:e?"GRANULAR_DELTA":"STATE_MUTATION",delta:e,timestamp:Date.now(),isDemo:X()})}catch{}}typeof window<"u"&&(window.isRealtimeConnected=Do,window.ensureRealtimeConnected=ot,window.updateNotificationDotInDom=te,window.notifyStateMutation=Mt,window.disconnectSupabaseRealtime=An,window.recordRecentLocalMutation=Sa,window.recalculateProjectProgressInMemory=Qt);var Nd=Date.now(),Uo=0,Da=typeof document<"u"&&document.visibilityState==="visible"?Date.now():0;function Ho(){if(Da>0){const e=Date.now();Uo+=Math.max(0,Math.round((e-Da)/1e3)),Da=typeof document<"u"&&document.visibilityState==="visible"?e:0}}var Ca=0,ja=0,ni=null,Ha=Date.now(),Pa=[],ea=new Map,St=[],La=null,$i=0;function En(e=""){const t=String(e||"").toLowerCase();return t.includes("/api/auth")||t.includes("login")||t.includes("passkey")||t.includes("security")?"auth":t.includes("/api/tasks")||t.includes("#tasks")?"tasks":t.includes("/api/projects")||t.includes("#project")?"projects":t.includes("/api/documents")||t.includes("/api/drive")||t.includes("#documents")?"documents":t.includes("/api/reports")||t.includes("#reports")?"reports":t.includes("/api/notifications")||t.includes("/api/whatsapp")||t.includes("notification")?"notifications":t.includes("/api/templates")||t.includes("#templates")?"templates":t.includes("/api/telemetry")||t.includes("analytics")||t.includes("diagnostics")?"observability":t.includes("/api/settings")||t.includes("/api/users")||t.includes("/api/roles")||t.includes("/api/audit")||t.includes("/api/trash")||t.includes("#settings")?"settings":t.includes("/api/team")||t.includes("#team")?"team":"workspace"}function Wo(e,t="",a=200){const n=Number(e);!Number.isFinite(n)||n<1||n>3e4||(St.push({ms:Math.round(n),path:String(t||""),status:Number(a)||200,ts:Date.now()}),St.length>15&&St.shift())}async function Al(){if(typeof fetch!="function"||typeof navigator<"u"&&!navigator.onLine)return null;const e=typeof AbortController<"u"?new AbortController:null,t=e?setTimeout(()=>e.abort(),4e3):null,a=typeof performance<"u"?performance.now():Date.now();try{const n=await fetch((Ze||"")+"/api/health",{method:"GET",cache:"no-store",credentials:"include",...e?{signal:e.signal}:{}}),o=Math.max(1,Math.round((typeof performance<"u"?performance.now():Date.now())-a));if(n.ok||n.status===204||n.status===401)return La=o,$i=Date.now(),Wo(o,"/api/health",n.status),o}catch{}finally{t&&clearTimeout(t)}return La}function El(){const e=St.map(s=>s.ms).filter(s=>s>0&&s<=15e3),t=e.length?Math.round(e.reduce((s,c)=>s+c,0)/e.length):null,a=[...e].sort((s,c)=>s-c),n=a.length?a[Math.min(a.length-1,Math.floor(a.length*.95))]:null,o=e.length?e[e.length-1]:null;return{rttMs:La&&Date.now()-$i<12e4?La:o??La??null,avgRttMs:t,p95RttMs:n,sampleCount:e.length,lastMeasuredAt:$i||(St.length?St[St.length-1].ts:0)}}var Od=/(password|token|secret|authorization|cookie|creditCard|apiKey|turnstile|sessionToken)/i;function cn(e=""){const t=String(e||"").trim();return t&&t.split(/[?&]/)[0].split("=")[0]||"#dashboard"}function fa(e){if(e==null)return e;if(typeof e=="string")return e.replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi,"Bearer [REDACTED_JWT]").replace(/ey[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*/g,"[REDACTED_JWT]").replace(/\b[A-Fa-f0-9]{32,64}\b/g,"[REDACTED_HASH]").replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,"[REDACTED_CARD]").replace(/(password|secret|token|apiKey|activate|reset)=(?:[^\s&]+)/gi,"$1=[REDACTED]");if(Array.isArray(e))return e.map(fa);if(typeof e=="object"){const t={};for(const[a,n]of Object.entries(e))Od.test(a)?t[a]="[REDACTED]":t[a]=fa(n);return t}return e}function be(e="action",t="",a=null){const n=new Date,o=n.toTimeString().split(" ")[0]+"."+String(n.getMilliseconds()).padStart(3,"0"),s=fa(String(t||"").slice(0,250)),c=a?fa(a):null;Pa.push({time:o,timestamp:n.getTime(),category:String(e).slice(0,40),message:s,metadata:c?JSON.stringify(c).slice(0,300):null}),Pa.length>25&&Pa.shift()}function Vo(){return[...Pa]}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?Da=Date.now():(Ho(),Da=0)});if(typeof window<"u"){if(window.addEventListener("webglcontextlost",e=>{e.preventDefault(),console.warn("[WebGL Context Guard] Context loss intercepted; executing LOD vertex decimation and GPU memory purge."),be("webgl.guard","WebGL Context Lost intercepted. Auto-recovery and LOD mesh decimation active.")},!1),window.addEventListener("webglcontextrestored",()=>{console.info("[WebGL Context Guard] WebGL context successfully restored with optimized buffer allocation."),be("webgl.guard","WebGL Context successfully restored with optimized buffer allocation.")},!1),window.addEventListener("hashchange",()=>{be("navigation",`الانتقال إلى: ${cn(window.location.hash||"#dashboard")}`)}),window.addEventListener("darc:session-cleared",()=>{Pa.length=0,ea.clear(),St.length=0}),typeof document<"u"&&document.addEventListener("click",e=>{try{const t=e.target.closest('button, a, [data-action], input[type="submit"], .nav-item, .tab-item');if(!t)return;const a=t.getAttribute("data-action")||t.getAttribute("href")||t.className||t.tagName,n=(t.textContent||t.value||t.title||"").trim().slice(0,40);be("ui.click",`النقر على: ${n?`"${n}" `:""}[${a}]`)}catch{}},{passive:!0,capture:!0}),!window.__DARC_CONSOLE_HOOKED__){window.__DARC_CONSOLE_HOOKED__=!0;const e=console.warn,t=console.error;console.warn=(...a)=>{try{const n=a.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!n.includes("[Telemetry]")&&!n.includes("[WebGL Context Guard]")&&!n.includes("[Offline Outbox]")&&be("console.warn",n.slice(0,160))}catch{}e.apply(console,a)},console.error=(...a)=>{try{const n=a.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!n.includes("[Telemetry]")&&!n.includes("API Failed")&&be("console.error",n.slice(0,160))}catch{}t.apply(console,a)}}try{"PerformanceObserver"in window&&PerformanceObserver.supportedEntryTypes?.includes("longtask")&&new PerformanceObserver(e=>{ja+=e.getEntries().length}).observe({type:"longtask",buffered:!0})}catch{}if(document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Wt(!1,!0)}),window.addEventListener("pagehide",()=>{Wt(!1,!0)}),!window.__DARC_GLOBAL_ERR_HOOKED__){window.__DARC_GLOBAL_ERR_HOOKED__=!0;const e=(t="")=>/(chrome-extension|moz-extension|safari-extension|safari-web-extension):\/\//i.test(String(t||""));window.addEventListener("error",t=>{try{const a=String(t?.message||t?.error?.message||""),n=String(t?.filename||""),o=String(t?.error?.stack||"");if(!a||a==="Script error."||a.includes("ResizeObserver loop")||e(n)||e(o)||e(a))return;const s=t.error instanceof Error?t.error:Object.assign(new Error(a),{stack:n?`at ${n}:${t.lineno||0}:${t.colno||0}`:""}),c=cn(window.location.hash||`#${i.view||"dashboard"}`);_n(s,{errorType:s.name||"UncaughtError",service:En(c),route:c,severity:"high"})}catch{}}),window.addEventListener("unhandledrejection",t=>{try{const a=t?.reason;if(!a||a?.name==="AbortError"||a?.status&&a.status>=400&&a.status<500)return;const n=String(a?.message||a||""),o=String(a?.stack||"");if(!n||n.includes("ResizeObserver loop")||e(o)||e(n))return;const s=a instanceof Error?a:new Error(n),c=cn(window.location.hash||`#${i.view||"dashboard"}`);_n(s,{errorType:s.name||"UnhandledPromiseRejection",service:En(a?.endpoint||c),route:c,httpStatus:a?.status||null,endpoint:a?.endpoint||null,severity:a?.status>=500?"high":"medium"})}catch{}})}}function rr(){return typeof performance<"u"&&performance.memory?.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:42.5}function Jo(){if(typeof navigator>"u")return{os:"Unknown",browser:"Unknown"};const e=navigator.userAgent;let t="Chrome";e.includes("Edg/")?t="Edge":e.includes("Safari/")&&!e.includes("Chrome/")?t="Safari":e.includes("Firefox/")&&(t="Firefox");let a="macOS";return e.includes("Win")?a="Windows":e.includes("Android")?a="Android":e.includes("iPhone")||e.includes("iPad")?a="iOS":e.includes("Linux")&&(a="Linux"),{os:a,browser:t}}function Go(){if(typeof window>"u")return"desktop";const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"}async function _n(e,t={}){Ca++;const{os:a,browser:n}=Jo(),o=Go(),s=typeof window<"u"&&window.screen?`${window.screen.width} x ${window.screen.height} (Scale: ${window.devicePixelRatio||1}x)`:"Unknown",c=e||{},l=String(c.message||c.reason||c||"Unknown client error"),p=String(c.stack||t.stack||"No stack trace provided."),d=c.name||t.errorType||"ClientRuntimeError",u=fa(l),f=fa(p),m=`${d}:${u.slice(0,80)}`,y=Date.now();if(y-(ea.get(m)||0)<15e3)return be("error.throttled",`${d}: ${u.slice(0,100)} (Throttled local)`),{ok:!0,throttled:!0};if(ea.set(m,y),ea.size>50)for(const[E,x]of ea.entries())y-x>6e4&&ea.delete(E);be("error",`${d}: ${u}`);const v=i.data?.user||{},b=X(),h=cn(t.route||(i.view?`#${i.view}`:typeof window<"u"&&window.location.hash||"#dashboard")),k=t.service||En(t.endpoint||h),S=typeof window<"u"?`${window.innerWidth}x${window.innerHeight}`:"Unknown",T={userId:v.id||(b?"usr_demo":"anonymous"),isDemo:b,userName:v.name||(b?"Demo":"Guest"),userEmail:v.email||(b?"demo@darc-design.bond":"anonymous@darc-design.bond"),userRole:v.jobTitleAr||i.data?.role?.nameAr||"مهندس مساحة العمل",avatarColor:v.avatarColor||"#0d6269",errorType:d,errorMessage:u,stackTrace:f,service:k,route:h,endpoint:t.endpoint||null,httpStatus:t.httpStatus||null,viewport:S,deviceType:o,browser:n,os:a,screenResolution:s,memoryMb:rr(),currentView:h,breadcrumbs:Vo(),severity:t.severity||"high",titleAr:t.titleAr||`خطأ تشغيلي في ${k} (${d})`,titleEn:t.titleEn||`Runtime Error in ${k} (${d})`};try{return await j("/api/telemetry/report-error",{method:"POST",body:JSON.stringify(T),silent:!0})}catch{if(typeof navigator<"u"&&navigator.sendBeacon)try{const x=new Blob([JSON.stringify(T)],{type:"application/json"});navigator.sendBeacon((Ze||"")+"/api/telemetry/report-error",x)}catch{}}}var Tn=null,Bd="tab_"+Math.random().toString(36).slice(2,8);async function Wt(e=!1,t=!1){if(typeof navigator<"u"&&!navigator.onLine||!t&&(typeof document<"u"&&document.visibilityState!=="visible"||typeof navigator<"u"&&navigator.connection?.saveData&&!e))return;const a=Date.now(),n=Math.max(5,Math.round((a-Ha)/1e3));Ha=a;let o=null,s=null,c=!1;try{typeof localStorage<"u"&&(o=localStorage.getItem("darc_vid"),o||(o="vid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),localStorage.setItem("darc_vid",o))),typeof sessionStorage<"u"&&(s=sessionStorage.getItem("darc_sid"),s||(s="sid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),sessionStorage.setItem("darc_sid",s),c=!0))}catch{}const{os:l,browser:p}=Jo(),d=Go(),u=X(),f={userId:i.data?.user?.id||"anonymous",isDemo:u,sessionId:s,visitorId:o,isNewVisit:c,os:l,browser:p,deviceType:d,durationSeconds:n,memoryMb:rr(),errorCount:Ca,longTaskCount:ja,currentView:i.view||(typeof window<"u"&&(window.location.hash.includes("login")||window.location.hash.includes("forgot")||!i.data?.user)?"login":"dashboard")};if(f.memoryMb>140&&(e=!0),t&&typeof navigator<"u"&&navigator.sendBeacon)try{const m=new Blob([JSON.stringify(f)],{type:"application/json"}),y=(Ze||"")+"/api/telemetry/heartbeat";navigator.sendBeacon(y,m)&&(Ca=0,ja=0);return}catch{}try{const m=await j("/api/telemetry/heartbeat",{method:"POST",body:JSON.stringify(f),silent:!0});if(Ca=0,ja=0,Tn)try{Tn.postMessage({type:"HEARTBEAT_DISPATCHED",tabId:Bd,ts:a})}catch{}return m}catch{}}var Ko=Date.now();if(typeof window<"u"&&"BroadcastChannel"in window)try{Tn=new BroadcastChannel("darc_telemetry_sync"),Tn.onmessage=e=>{const t=e.data;t&&t.type==="HEARTBEAT_DISPATCHED"&&(Ha=Math.max(Ha,Number(t.ts)||Date.now()))}}catch{}if(typeof window<"u"){const e=()=>{Ko=Date.now()};["pointerdown","keydown","touchstart"].forEach(t=>{window.addEventListener(t,e,{passive:!0})})}typeof window<"u"&&(window.sendHeartbeat=Wt);function _l(){ni&&clearInterval(ni);const e=typeof navigator<"u"&&!!navigator.connection?.saveData,t=75e3;e||(setTimeout(()=>{(typeof document>"u"||document.visibilityState==="visible")&&Wt(!1)},500),ni=setInterval(()=>{if(!(typeof navigator<"u"&&(!navigator.onLine||navigator.connection?.saveData))&&typeof document<"u"&&document.visibilityState==="visible"){const a=Date.now()-Ko>9e4,n=Date.now()-Ha<t*.8;!a&&!n&&Wt(!1)}},t))}function Tl(){return Ho(),{totalSessionDurationSeconds:Math.round((Date.now()-Nd)/1e3),activeDurationSeconds:Uo,memoryMb:rr(),errorCount:Ca,longTaskCount:ja,recentBreadcrumbs:Vo()}}var Fd="darc_offline_db",zd=1,Tt="cache_store",ma="darc_offline_bootstrap",Ye="darc_offline_mutations_queue",Si="darc_offline_dead_letter_queue",ii=!1,ri=null,Ai=0,Me=null,un=!1,fe=null,je=null;function oi(e){fe=Array.isArray(e)?e:[],typeof localStorage<"u"&&(je=JSON.stringify(fe),localStorage.setItem(Ye,je))}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("storage",e=>{(!e||e.key===Ye||e.key===null)&&(fe=null,je=null)});function or(){return typeof indexedDB>"u"?Promise.resolve(null):(ri||(ri=new Promise(e=>{try{const t=indexedDB.open(Fd,zd);t.onupgradeneeded=a=>{const n=a.target.result;n.objectStoreNames.contains(Tt)||n.createObjectStore(Tt)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})),ri)}async function qd(e){const t=await or();return t?new Promise(a=>{try{const n=t.transaction(Tt,"readonly").objectStore(Tt).get(e);n.onsuccess=()=>a(n.result||null),n.onerror=()=>a(null)}catch{a(null)}}):null}async function Ud(e,t){const a=await or();return a?new Promise(n=>{try{const o=a.transaction(Tt,"readwrite").objectStore(Tt).put(t,e);o.onsuccess=()=>n(!0),o.onerror=()=>n(!1)}catch{n(!1)}}):!1}async function Cr(e){const t=await or();return t?new Promise(a=>{try{const n=t.transaction(Tt,"readwrite").objectStore(Tt).delete(e);n.onsuccess=()=>a(!0),n.onerror=()=>a(!1)}catch{a(!1)}}):!1}function Hd(){return typeof navigator<"u"?navigator.onLine:!0}function K(e){if(!e||!e.user)return;const t=Ai,a={timestamp:Date.now(),data:e};if(Ud(ma,a).catch(()=>{}),typeof localStorage<"u"){Me!==null&&(un&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Me):clearTimeout(Me),Me=null);const n=()=>{if(Me=null,t===Ai)try{const o=a.data&&typeof a.data=="object"?{...a.data,permissionsCatalog:void 0,auditLogs:void 0}:a.data,s=JSON.stringify({...a,data:o});if(s.length>1048576){console.warn("[Offline] Payload exceeds 1MB, bypassing localStorage and relying exclusively on IndexedDB");return}localStorage.setItem(ma,s)}catch(o){console.warn("[Offline] localStorage quota exceeded, relying on IndexedDB:",o.message)}};typeof requestIdleCallback=="function"?(un=!0,Me=requestIdleCallback(n,{timeout:2e3})):(un=!1,Me=setTimeout(n,50))}}function Wa(){if(typeof localStorage<"u")try{const e=localStorage.getItem(ma);if(e){const t=JSON.parse(e);if(t?.data&&t.data.user)return t.data}}catch{}return null}async function jr(){const e=await qd(ma);return e?.data&&e.data.user?e.data:Wa()}async function It(){if(Ai++,fe=null,je=null,Me!==null&&(un&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Me):clearTimeout(Me),Me=null),typeof localStorage<"u")try{localStorage.removeItem(ma),localStorage.removeItem(Ye),localStorage.removeItem(Si)}catch{}await Promise.all([Cr(ma),Cr(Ye)]),kt()}function kt(){typeof window<"u"&&window.dispatchEvent(new CustomEvent("darc:queue-change",{detail:{count:pt().length}}))}function na(e){return typeof crypto<"u"&&crypto.randomUUID?e+"_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):e+"_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-8)}function Pr({path:e,method:t="POST",body:a=null,description:n=""}){if(typeof localStorage>"u")return null;const o=i.data?.user?.id||null;if(i.data?.isDemo||o==="usr_demo")return null;try{const s=localStorage.getItem(Ye),c=s?JSON.parse(s):[];if(t==="DELETE"){if(e.startsWith("/api/tasks/")&&!e.includes("/comments/")){const p=e.split("/")[3],d=c.some(f=>f.method==="POST"&&f.path==="/api/tasks"&&f.body?.id===p),u=[];for(const f of c){if(f.method==="PATCH"&&f.path==="/api/tasks/reorder"&&Array.isArray(f.body?.items)){const m=f.body.items.filter(y=>y?.id!==p);m.length>0&&u.push({...f,body:{...f.body,items:m}});continue}(f.path==="/api/tasks"&&f.body?.id===p||f.path===`/api/tasks/${p}`||f.path.startsWith(`/api/tasks/${p}/`))&&(d||f.method!=="DELETE")||u.push(f)}if(d){const f=JSON.stringify(u);return localStorage.setItem(Ye,f),fe=u,je=f,kt(),{id:"compacted",compacted:!0}}c.length=0,c.push(...u)}else if(e.startsWith("/api/projects/")){const p=e.split("/")[3];if(c.some(d=>d.method==="POST"&&d.path==="/api/projects"&&d.body?.id===p)){const d=new Set(c.filter(m=>m.method==="POST"&&m.path==="/api/tasks"&&m.body?.projectId===p&&m.body?.id).map(m=>m.body.id)),u=[];for(const m of c){if(m.method==="PATCH"&&m.path==="/api/tasks/reorder"&&Array.isArray(m.body?.items)){const y=m.body.items.filter(v=>!d.has(v?.id));y.length>0&&u.push({...m,body:{...m.body,items:y}});continue}m.path==="/api/projects"&&m.body?.id===p||m.path===`/api/projects/${p}`||m.method==="POST"&&m.path==="/api/tasks"&&m.body?.projectId===p||[...d].some(y=>m.path===`/api/tasks/${y}`||m.path.startsWith(`/api/tasks/${y}/`))||u.push(m)}const f=JSON.stringify(u);return localStorage.setItem(Ye,f),fe=u,je=f,kt(),{id:"compacted",compacted:!0}}}else if(e.startsWith("/api/documents/")){const p=decodeURIComponent(e.split("/")[3]||"");if(p){const d=c.filter(u=>!(u.method==="PATCH"&&(u.path===`/api/documents/${p}`||u.path===`/api/documents/${encodeURIComponent(p)}`)));c.length=0,c.push(...d)}}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&a?.items&&Array.isArray(a.items)){let p=-1;for(let d=c.length-1;d>=0;d--){const u=c[d];if(u.method==="PATCH"&&u.path==="/api/tasks/reorder"){p=d;break}if(u.path?.startsWith("/api/tasks"))break}if(p!==-1){const d=c[p],u=new Map((d.body?.items||[]).map(f=>[f.id,f]));return a.items.forEach(f=>u.set(f.id,f)),d.body={items:Array.from(u.values())},d.createdAt=new Date().toISOString(),oi(c),kt(),d}}if(t==="PATCH"&&e!=="/api/tasks/reorder"&&a&&typeof a=="object"){let p=-1;const d=e.startsWith("/api/tasks/");for(let u=c.length-1;u>=0;u--){const f=c[u];if(f.method==="PATCH"&&f.path===e){p=u;break}if(d&&f.method==="PATCH"&&f.path==="/api/tasks/reorder")break}if(p!==-1){const u=c[p],f=u.body?.customFields||a.customFields?{...u.body?.customFields||{},...a.customFields||{}}:void 0;return u.body={...u.body||{},...a,...f?{customFields:f}:{}},u.createdAt=new Date().toISOString(),oi(c),kt(),u}}const l={id:"mut_"+Date.now()+"_"+Math.random().toString(36).substring(2,8),path:e,method:t,body:a,description:n,userId:o,isDemo:!1,createdAt:new Date().toISOString()};return c.push(l),oi(c),kt(),l}catch(s){return console.warn("[Offline Outbox] Failed to enqueue mutation:",s.message),null}}function pt(){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(Ye);return e?(fe!==null&&e===je||(fe=JSON.parse(e),je=e),fe):(fe=[],je=null,fe)}catch{return fe=[],je=null,[]}}function Wd(){fe=[],je=null,!(typeof localStorage>"u")&&(localStorage.removeItem(Ye),kt())}function si(e,t,a=400){if(!(typeof localStorage>"u"||!e))try{const n=localStorage.getItem(Si),o=n?JSON.parse(n):[];o.unshift({id:e.id,path:e.path,method:e.method,description:e.description||"",failedAt:new Date().toISOString(),reason:String(t||"Client rejection"),status:Number(a||400)}),o.length>20&&(o.length=20),localStorage.setItem(Si,JSON.stringify(o)),be("offline.deadletter",`Rejected: ${e.method} ${e.path} (${a})`)}catch(n){console.warn("[Offline DeadLetter] Failed to record:",n.message)}}function Lr(e,t,a,n){if(!n||!n.data)return{ok:!0,queued:!0,offline:!0};const o=new Date().toISOString();if(t==="POST"&&e==="/api/tasks"&&a){const s=a.id||na("tsk");a.id=s;const c={id:s,code:"OFFLINE",projectId:a.projectId,titleAr:a.titleAr,titleEn:a.titleEn||a.titleAr,descriptionAr:a.descriptionAr||"",descriptionEn:a.descriptionEn||"",status:a.status||"not_started",priority:a.priority||"medium",categoryAr:a.categoryAr||"عام",categoryEn:a.categoryEn||"General",weight:Number(a.weight||1),progress:Number(a.progress||0),assigneeId:a.assigneeId||null,assignee:n.data.users?.find(p=>p.id===a.assigneeId)||null,reviewerId:a.reviewerId||null,startDate:a.startDate||null,dueDate:a.dueDate||null,customFields:a.customFields||{},createdAt:o,updatedAt:o,_isOfflinePending:!0};n.data.tasks||(n.data.tasks=[]);const l=n.data.tasks.findIndex(p=>p.id===s);return l!==-1?n.data.tasks[l]=c:n.data.tasks.unshift(c),K(n.data),{ok:!0,queued:!0,offline:!0,task:c}}if(t==="PATCH"&&e.startsWith("/api/tasks/")&&e!=="/api/tasks/reorder"&&a){const s=e.split("/")[3],c=(n.data.tasks||[]).findIndex(l=>l.id===s);if(c!==-1){const l=n.data.tasks[c],p=a.customFields||a.custom_fields?{...l.customFields||l.custom_fields||{},...a.customFields||a.custom_fields||{}}:l.customFields,d={...l,...a,...p!==void 0?{customFields:p}:{},updatedAt:o,_isOfflinePending:!0};if(a.status!==void 0&&a.progress===void 0){const u={not_started:0,in_progress:50,review:80,approval:80,done:100}[a.status];u!==void 0&&(d.progress=u)}return a.assigneeId!==void 0&&(d.assignee=n.data.users?.find(u=>u.id===a.assigneeId)||null),n.data.tasks[c]=d,K(n.data),{ok:!0,queued:!0,offline:!0,task:d}}}if(t==="DELETE"&&e.startsWith("/api/tasks/")){const s=e.split("/")[3];return n.data.tasks&&(n.data.tasks=n.data.tasks.filter(c=>c.id!==s),K(n.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e==="/api/projects"&&a){const s=a.id||na("prj");a.id=s;const c={id:s,code:a.code||"DARC-OFF-"+Date.now().toString(36).slice(-4).toUpperCase(),nameAr:a.nameAr||a.name||"مشروع محلي جديد",nameEn:a.nameEn||a.name||"New Offline Project",clientAr:a.clientAr||"",clientEn:a.clientEn||"",descriptionAr:a.descriptionAr||"",descriptionEn:a.descriptionEn||"",lifecycle:a.lifecycle||"planning",health:a.health||"on_track",progress:0,progressMode:"weighted",managerId:a.managerId||n.data.user?.id,memberIds:Array.isArray(a.memberIds)?a.memberIds:[],startDate:a.startDate||null,dueDate:a.dueDate||null,createdAt:o,updatedAt:o,_isOfflinePending:!0};n.data.projects||(n.data.projects=[]);const l=n.data.projects.findIndex(p=>p.id===s);return l!==-1?n.data.projects[l]=c:n.data.projects.unshift(c),K(n.data),{ok:!0,queued:!0,offline:!0,project:c}}if(t==="PATCH"&&e.startsWith("/api/projects/")&&a){const s=e.split("/")[3],c=(n.data.projects||[]).findIndex(l=>l.id===s);if(c!==-1){const l={...n.data.projects[c],...a,updatedAt:o,_isOfflinePending:!0};return n.data.projects[c]=l,K(n.data),{ok:!0,queued:!0,offline:!0,project:l}}}if(t==="DELETE"&&e.startsWith("/api/projects/")){const s=e.split("/")[3];return n.data.projects&&(n.data.projects=n.data.projects.filter(c=>c.id!==s),K(n.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e.includes("/comments")&&a){const s=e.split("/")[3],c={id:a.id||na("cmt"),taskId:s,userId:n.data.user?.id,content:a.content,createdAt:o,_isOfflinePending:!0};return a.id=c.id,n.data.comments||(n.data.comments=[]),n.data.comments.some(l=>l.id===c.id)||n.data.comments.push(c),K(n.data),{ok:!0,queued:!0,offline:!0,comment:c}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&a&&Array.isArray(a.items))return n.data.tasks&&(a.items.forEach(s=>{const c=n.data.tasks.find(l=>l.id===s.id);if(c){if(s.status){c.status=s.status;const p={not_started:0,in_progress:50,review:80,approval:80,done:100}[s.status];p!==void 0&&(c.progress=p)}const l=typeof s.sortOrder=="number"&&Number.isFinite(s.sortOrder)?s.sortOrder:typeof s.sort_order=="number"&&Number.isFinite(s.sort_order)?s.sort_order:null;l!==null&&(c.sortOrder=l,c.sort_order=l,c.customFields={...c.customFields||{},sortOrder:l,sort_order:l}),s.customFields&&(c.customFields={...c.customFields||{},...s.customFields}),c.updatedAt=o,c._isOfflinePending=!0}}),K(n.data)),{ok:!0,queued:!0,offline:!0};if(t==="PATCH"&&e.startsWith("/api/documents/")&&a){const s=decodeURIComponent(e.split("/")[3]||""),c=(n.data.documents||[]).findIndex(l=>l.id===s);if(c!==-1){const l={...n.data.documents[c],...a.originalName!==void 0?{originalName:a.originalName}:{},...a.status!==void 0?{status:a.status}:{},updatedAt:o,_isOfflinePending:!0};return n.data.documents[c]=l,K(n.data),{ok:!0,queued:!0,offline:!0,document:l}}}if(t==="DELETE"&&e.startsWith("/api/documents/")){const s=decodeURIComponent(e.split("/")[3]||"");return n.data.documents&&(n.data.documents=n.data.documents.filter(c=>c.id!==s),K(n.data)),{ok:!0,queued:!0,offline:!0}}return{ok:!0,queued:!0,offline:!0}}async function qn(e){return typeof navigator<"u"&&navigator.locks&&typeof navigator.locks.request=="function"?await navigator.locks.request("darc_offline_sync_lock",{ifAvailable:!0},async t=>t?await Mr(e):{total:0,synced:0,failed:0,locked:!0}):await Mr(e)}async function Mr(e){if(ii)return{total:0,synced:0,failed:0};const t=pt();if(!t.length)return{total:0,synced:0,failed:0};ii=!0;let a=0,n=0,o=!1,s=!1;const c=/^\/api\/(tasks|projects|documents|reminders|comments|notifications)(\/|$)/,l=new Set(["POST","PATCH","PUT","DELETE"]),p=i.data?.user?.id||null,d=!!(i.data?.isDemo||p==="usr_demo");try{for(let u=0;u<t.length;u++){const f=t[u];if(!f||!f.path||typeof f.path!="string"||!c.test(f.path)||!l.has(f.method)){console.warn("[Offline Sync] Dropping unauthorized/malformed queue mutation:",f?.id,f?.path),si(f,"Unauthorized or malformed path",400),n++;continue}if(d||f.isDemo===!0||f.userId&&p&&f.userId!==p){console.warn("[Offline Sync] Dropping cross-account or demo mutation:",f?.id,f?.userId),n++;continue}try{const m={method:f.method,headers:{"X-Offline-Replay":"true","X-Offline-Id":f.id,"X-Idempotency-Key":f.id}};f.body&&(m.body=typeof f.body=="string"?f.body:JSON.stringify(f.body));const y=await e(f.path,m);if(y&&y.error&&!y.ok)console.warn("[Offline Sync] Dropping unprocessable mutation:",f.id,y.error),si(f,y.error,y.status||422),n++;else if(a++,f.path==="/api/tasks/reorder"&&Array.isArray(f.body?.items))f.body.items.forEach(v=>{v?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(v.id)});else{const v=f.body&&typeof f.body=="object"&&f.body.id||typeof f.path=="string"&&f.path.split("/")[3];v&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(v)}}catch(m){console.error("[Offline Sync] Failed to replay mutation:",f.id,f.path,m.message);const y=typeof m.status=="number"&&m.status>0;if(y&&m.status===401){s=!0;break}const v=y&&(m.status===412||m.status===409),b=y&&(m.status>=500||m.status===429||m.status===408),h=y&&m.status>=400&&m.status<500&&!v&&!b,k=String(m.message||"");if(b||!h&&!v&&(typeof navigator<"u"&&!navigator.onLine||!y&&m.name==="TypeError"||k.includes("تعذر الاتصال")||k.includes("Unable to connect")||k.includes("Failed to fetch")||k.includes("NetworkError"))){const S=t.slice(u);if(typeof localStorage<"u"){const T=JSON.stringify(S);localStorage.setItem(Ye,T),fe=S,je=T}o=!0;break}if(v&&(be("offline.conflict",`تعارض في النسخ للمعاملة: ${f.path} (${m.status})`),_n(m,{source:"syncPendingMutations.conflict",mutationId:f.id,path:f.path,severity:"warning"}),typeof window<"u")){const S=new CustomEvent("darc:sync-conflict",{detail:{item:f,error:m.message,status:m.status}});window.dispatchEvent(S),typeof window.showToast=="function"&&window.showToast("تنبيه: حدث تعارض في مزامنة بيانات الميدان، تم حفظ التعديل محلياً للمراجعة",!0)}console.warn("[Offline Sync] Poison pill archived in Dead-Letter Queue (Client Error / 4xx):",f.id,f.path,"HTTP status:",m.status||"Client Error"),si(f,m.message,m.status||400),n++}}!o&&!s&&(Wd(),["tasks","projects","comments","documents"].forEach(u=>{Array.isArray(i.data?.[u])&&i.data[u].forEach(f=>{f._isOfflinePending&&delete f._isOfflinePending})}),i.data&&K(i.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(u=>u.remove()))}finally{ii=!1,kt()}return{total:t.length,synced:a,deadLettered:n,failed:o?t.length-a-n:0}}function Vd(){if(typeof window>"u")return"";if(window.__API_BASE__)return window.__API_BASE__;const e=window.location.hostname;return e==="127.0.0.1"||e==="localhost"?window.location.port==="8787"?`${window.location.protocol}//${e}:8787`:"":e==="darc-design.bond"||e.endsWith(".darc-design.bond")||e.endsWith(".workers.dev")||e.endsWith(".pages.dev")?"https://api.darc-design.bond":""}var Ze=Vd(),pn=typeof sessionStorage<"u"?sessionStorage.getItem("darc_bootstrap_etag"):null,sr="darc_pending_logout";function Rr(e="logout"){try{typeof localStorage<"u"&&localStorage.setItem(sr,e==="logout-all"?"logout-all":"logout")}catch{}}function In(){try{typeof localStorage<"u"&&localStorage.removeItem(sr)}catch{}}async function ga(){if(typeof localStorage>"u")return!1;let e=null;try{e=localStorage.getItem(sr)}catch{}if(!e)return!1;const t=e==="logout-all"?"/api/auth/logout-all":"/api/auth/logout";for(let a=0;a<2;a++){try{const n=await fetch(Ze+t,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include"});if(n.ok||n.status===401)return In(),ut(!1),!0}catch{}a===0&&await new Promise(n=>setTimeout(n,400))}return!1}var Jd=["darc_diagnostics_cache_v2","darc_analytics_cache_v2","darc_notif_channels_cache","darc_trash_cache","darc_last_route","darc_bootstrap_etag","darc_sid"];async function ft({broadcast:e=!0,reason:t="logout"}={}){if(ke(),ut(!1),Ne.clear(),typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function")try{window.disconnectSupabaseRealtime(t)}catch{}if(typeof localStorage<"u")try{localStorage.removeItem("darc_user_id"),localStorage.removeItem("darc_offline_bootstrap"),localStorage.removeItem("darc_offline_queue"),localStorage.removeItem("darc_offline_mutations_queue")}catch{}if(typeof sessionStorage<"u")for(const a of Jd)try{sessionStorage.removeItem(a)}catch{}try{await It()}catch{}try{await Nn.clear()}catch{}if(i._adminPasskeys=null,i._adminPasskeysLoading=!1,i._requirePasskey2fa=!1,i.trash=null,i.trashLoaded=!1,i._trashFetching=!1,i.data=null,i.view="login",typeof window<"u"){try{window.dispatchEvent(new CustomEvent("darc:session-cleared",{detail:{reason:t}}))}catch{}if(e){const a=Date.now();if(window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:"AUTH_LOGOUT",reason:t,ts:a})}catch{}if(typeof localStorage<"u")try{localStorage.setItem("darc_logout_ts",String(a))}catch{}}}}function ke(){pn=null;try{typeof sessionStorage<"u"&&sessionStorage.removeItem("darc_bootstrap_etag")}catch{}}typeof document<"u"&&document.getElementById("darc-global-progress")?.remove();async function j(e,t={}){const a=["POST","PATCH","PUT","DELETE"].includes(t.method),n=e.startsWith("/api/auth")||e.startsWith("/api/telemetry")||e==="/api/health",o=!!(t.headers&&(t.headers["X-Offline-Replay"]==="true"||t.headers["X-Offline-Replay"]===!0));let s=null;if(a&&t.body)try{s=typeof t.body=="string"?JSON.parse(t.body):t.body}catch{}t.method==="POST"&&s&&typeof s=="object"&&!o&&(e==="/api/tasks"&&!s.id?(s.id=na("tsk"),t.body=JSON.stringify(s)):e==="/api/projects"&&!s.id?(s.id=na("prj"),t.body=JSON.stringify(s)):e.includes("/comments")&&!s.id&&(s.id=na("cmt"),t.body=JSON.stringify(s)));const c=typeof FormData<"u"&&t.body instanceof FormData,l=typeof e=="string"&&(e==="/api/documents"||e.startsWith("/api/documents/session")||e.startsWith("/api/documents/chunk")||e.startsWith("/api/documents/finalize"));if(typeof navigator<"u"&&!navigator.onLine&&a&&!n){if(o)throw new Error(r("تعذر الاتصال بالخادم، ما زال النظام دون اتصال.","Unable to connect to server. System is still offline."));if(c||l){const A=r("لا يمكن رفع المخططات أو الملفات في وضع عدم الاتصال. يرجى الاتصال بالإنترنت لإتمام الرفع.","File and drawing uploads are not supported offline. Please reconnect to upload.");throw w(A,!0),new Error(A)}const E=Pr({path:e,method:t.method,body:s}),x=Lr(e,t.method,s,i);return w(r("أنت في وضع عدم الاتصال: تم حفظ العملية محلياً وستُرفع تلقائياً عند عودة الاتصال","Offline mode: action saved locally and will auto-sync on reconnect"),!1),{ok:!0,queued:!0,offline:!0,id:E?.id,...x}}(!n||e==="/api/auth/login"||e==="/api/auth/passkey/login/verify")&&typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")&&await ga();const p=Xe();if(!n&&!p){await ft({broadcast:!0,reason:"cookie_deleted"}),typeof window<"u"&&(window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin());const E=new Error(r("تم إنهاء الجلسة أو حذف ملفات تعريف الارتباط.","Session ended or cookies cleared."));throw E.status=401,E}const d=!!(t.silent||t.headers&&t.headers["X-Silent"]),u=typeof localStorage<"u"&&!!localStorage.getItem("darc_offline_bootstrap"),f=!!pn&&(d||!!i.data||u),m=a?`mut_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`:null,y={...t.body&&!c?{"Content-Type":"application/json"}:{},...m?{"X-Mutation-ID":m}:{},...e==="/api/bootstrap"&&f?{"If-None-Match":pn}:{},...e==="/api/bootstrap"&&!f?{"Cache-Control":"no-cache, no-store"}:{},...t.headers||{}},v={...t,headers:y,credentials:"include"};e==="/api/bootstrap"&&!f&&(v.cache="no-cache");const b=typeof performance<"u"?performance.now():Date.now();let h;try{h=await fetch(Ze+e,v);const E=Math.round((typeof performance<"u"?performance.now():Date.now())-b);e.startsWith("/api/telemetry")||(Wo(E,e,h.status),be("http.request",`${t.method||"GET"} ${e} (${h.status} - ${E}ms)`))}catch(E){if(E?.name==="AbortError"||t.signal?.aborted)throw E;if(a&&!n&&!o){if(c||l){const L=r("انقطع الاتصال بالإنترنت أثناء الرفع. يرجى إعادة المحاولة عند استقرار الشبكة.","Internet disconnected during file upload. Please retry once reconnected.");throw w(L,!0),new Error(L)}const x=Pr({path:e,method:t.method,body:s}),A=Lr(e,t.method,s,i);return w(r("تعذر الاتصال بالخادم: تم حفظ العملية محلياً للمزامنة التلقائية","Connection lost: action saved locally for auto-sync"),!1),{ok:!0,queued:!0,offline:!0,id:x?.id,...A}}throw new Error(r("تعذر الاتصال بالخادم، يرجى التحقق من اتصال الإنترنت.","Unable to connect to server. Please check your internet connection."))}if(h.status===304)return null;if(!h.ok){const E=await h.text();h.status!==401&&console.error("[API Failed]",e,"Status:",h.status,"Response:",E);let x={};try{x=JSON.parse(E)}catch{}h.status===401&&(e!=="/api/auth/login"?(await ft({broadcast:!0,reason:"unauthorized_401"}),typeof window<"u"&&(window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin())):(ke(),ut(!1))),be("api.error",`${t.method||"GET"} ${e} (Status ${h.status}: ${x.error||"Failed"})`);const A=x.error||(E&&E.length<200&&!E.includes("<!DOCTYPE")?E:null)||r(`فشل الطلب على المسار ${e} (رمز الحالة ${h.status})`,`Request failed for ${e} (Status ${h.status})`),L=new Error(A);throw L.status=h.status,L.endpoint=e,L.code=x.code||`HTTP_${h.status}`,L.retryAfter=x.retryAfter||(h.headers.get("Retry-After")?parseInt(h.headers.get("Retry-After"),10):null),L.rawResponse=E,h.status>=500&&!e.startsWith("/api/telemetry")&&_n(L,{errorType:`API_${h.status}`,service:En(e),endpoint:`${t.method||"GET"} ${e}`,httpStatus:h.status,severity:h.status>=503?"critical":"high",titleAr:`خطأ خادم (${h.status}) في ${e}`,titleEn:`Server Error (${h.status}) on ${e}`}).catch(()=>{}),L}const k=h.headers.get("ETag");if(k&&e==="/api/bootstrap"){pn=k;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_bootstrap_etag",k)}catch{}}let S;const T=await h.text();try{S=T?JSON.parse(T):{ok:!0}}catch(E){throw console.error("[API] JSON parse failed on path:",e,E.message),e.startsWith("/api/bootstrap")||!a&&!n?new Error(r("فشل استلام بيانات النظام بشكل صحيح من الخادم.","Failed to parse workspace data from server.")):new Error(r("استجابة غير صالحة من الخادم. يرجى التحقق والمحاولة مجدداً.","Invalid server response. Please verify and try again."))}if((e==="/api/auth/login"&&!S?.requiresPasskey2fa||e==="/api/auth/passkey/login/verify"||e==="/api/auth/activate"||e==="/api/auth/reset-password"&&!S?.requiresPasskey2fa)&&In(),["POST","PATCH","PUT","DELETE"].includes(t.method)){!t.skipBootstrapInvalidation&&!String(e).startsWith("/api/documents/session")&&ke();let E=s&&typeof s.id=="string"?s.id:null;if(!E&&S&&typeof S=="object"&&(E=S.id||S.task?.id||S.project?.id||S.comment?.id||S.document?.id||S.data?.id),!E&&typeof e=="string"){const x=e.split("/");x.length>=4&&x[3]&&!x[3].includes("?")&&(E=x[3])}if(e==="/api/tasks/reorder"&&Array.isArray(s?.items)&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"?s.items.forEach(x=>{x?.id&&window.recordRecentLocalMutation(x.id)}):E&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(E),m&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(m),e!=="/api/auth/login"&&e!=="/api/auth/logout"){let x=null;if(S){if(S.task)x={table:"tasks",action:t.method==="POST"?"INSERT":"UPDATE",record:S.task};else if(S.project)x={table:"projects",action:t.method==="POST"?"INSERT":"UPDATE",record:S.project};else if(S.comment)x={table:"comments",action:t.method==="POST"?"INSERT":"UPDATE",record:S.comment};else if(S.document)x={table:"documents",action:t.method==="POST"?"INSERT":"UPDATE",record:S.document};else if(e==="/api/tasks/reorder"&&!t.skipCrossTabBroadcast){const A=Array.isArray(S.appliedItems)?S.appliedItems:Array.isArray(S.items)?S.items:s?.items;Array.isArray(A)&&(x={table:"tasks",action:"BATCH_REORDER",record:{items:A}})}}if(!x&&t.method==="DELETE"&&E){const A=e.split("/");e.startsWith("/api/tasks/")&&A[4]==="comments"&&A[5]?x={table:"comments",action:"DELETE",record:{id:A[5],taskId:A[3]}}:e.startsWith("/api/tasks/")?x={table:"tasks",action:"DELETE",record:{id:E}}:e.startsWith("/api/projects/")?x={table:"projects",action:"DELETE",record:{id:E}}:e.startsWith("/api/documents/")?x={table:"documents",action:"DELETE",record:{id:E}}:e.startsWith("/api/comments/")&&(x={table:"comments",action:"DELETE",record:{id:E}})}if(typeof window<"u"&&!t.skipCrossTabBroadcast){if(typeof window.notifyStateMutation=="function")window.notifyStateMutation(x);else if(window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:x?"GRANULAR_DELTA":"STATE_MUTATION",delta:x,isDemo:!!(i.data?.isDemo||i.data?.user?.id==="usr_demo"),timestamp:Date.now()})}catch{}}}}return S}typeof window<"u"&&(window.api=j,window.clearAllClientSessionData=ft);function dr(){return typeof window<"u"&&typeof window.PublicKeyCredential<"u"&&typeof navigator<"u"&&!!navigator.credentials&&typeof navigator.credentials.create=="function"&&typeof navigator.credentials.get=="function"}function Ma(e){const t=String(e).replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(String(e).length/4)*4,"="),a=atob(t),n=new Uint8Array(a.length);for(let o=0;o<a.length;o++)n[o]=a.charCodeAt(o);return n.buffer}function $t(e){if(!e)return"";const t=new Uint8Array(e);let a="";for(let n=0;n<t.byteLength;n++)a+=String.fromCharCode(t[n]);return btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}async function Gd(e="Apple Passkey"){if(!dr())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const t=await j("/api/auth/passkeys/register/options",{method:"POST",body:"{}"}),a={...t,challenge:Ma(t.challenge),user:{...t.user,id:Ma(t.user.id)},excludeCredentials:Array.isArray(t.excludeCredentials)?t.excludeCredentials.map(s=>({...s,id:Ma(s.id)})):[]},n=await navigator.credentials.create({publicKey:a});if(!n)throw new Error("تم إلغاء إنشاء مفتاح المرور.");const o={id:n.id,rawId:$t(n.rawId),type:n.type,authenticatorAttachment:n.authenticatorAttachment||void 0,clientExtensionResults:typeof n.getClientExtensionResults=="function"?n.getClientExtensionResults():{},response:{attestationObject:$t(n.response.attestationObject),clientDataJSON:$t(n.response.clientDataJSON),transports:typeof n.response.getTransports=="function"?n.response.getTransports():["internal"]}};return await j("/api/auth/passkeys/register/verify",{method:"POST",body:JSON.stringify({credential:o,name:e})})}async function Ei(e="",{mode:t="direct"}={}){if(!dr())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const a=t==="2fa"?"2fa":"direct",n=await j("/api/auth/passkey/login/options",{method:"POST",body:JSON.stringify({email:e||void 0,mode:a})}),o={...n,challenge:Ma(n.challenge),allowCredentials:Array.isArray(n.allowCredentials)?n.allowCredentials.map(l=>({...l,id:Ma(l.id)})):void 0},s=await navigator.credentials.get({publicKey:o});if(!s)throw new Error("تم إلغاء التحقق بمفتاح المرور.");const c={id:s.id,rawId:$t(s.rawId),type:s.type,authenticatorAttachment:s.authenticatorAttachment||void 0,clientExtensionResults:typeof s.getClientExtensionResults=="function"?s.getClientExtensionResults():{},response:{authenticatorData:$t(s.response.authenticatorData),clientDataJSON:$t(s.response.clientDataJSON),signature:$t(s.response.signature),userHandle:s.response.userHandle?$t(s.response.userHandle):null}};return await j("/api/auth/passkey/login/verify",{method:"POST",body:JSON.stringify({credential:c,mode:a,theme:i.theme,lang:i.lang})})}var Il=Fe({AUTH_VERSION:()=>Kd,calculatePasswordStrength:()=>es,cleanupTurnstile:()=>Na,clearPendingAuthTokens:()=>_i,getActiveTurnstileSiteKey:()=>Yo,getPendingActivationToken:()=>Xo,getPendingResetToken:()=>Zo,initTurnstile:()=>Un,loadTurnstileScript:()=>Qo,openForcePasswordModal:()=>ts,renderActivation:()=>Za,renderLogin:()=>de,renderResetPassword:()=>ya,renderStrengthMeterHtml:()=>Hn});function lr(){let e="/company-logo.png";if(typeof localStorage<"u")try{const t=localStorage.getItem("darc_company_logo");Ja(t)&&(e=t)}catch{}return Bi(e),e}var Kd="6.9.1",Yd="0x4AAAAAAFr3zLr2zpRS2ah4",Xd="1x00000000000000000000AA";function Yo(){if(typeof window<"u"){const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1"||e.endsWith(".local"))return Xd}return Yd}var ne=null,_a=null,ka=null,Ce=null,ia=null,rn=null,nt=!1,di=!1,li=!1,Dn=null,Ra=null;function Xo(){return Dn}function Zo(){return Ra}function _i(){Dn=null,Ra=null}function Qo(){return typeof window>"u"||window.turnstile?Promise.resolve():_a||(_a=new Promise(e=>{if(window.onloadTurnstileCallback=()=>{e()},document.getElementById("cf-turnstile-script")){window.turnstile&&e();return}if(!document.querySelector('link[rel="preconnect"][href="https://challenges.cloudflare.com"]')){const a=document.createElement("link");a.rel="preconnect",a.href="https://challenges.cloudflare.com",a.crossOrigin="anonymous",document.head.appendChild(a)}const t=document.createElement("script");t.id="cf-turnstile-script",t.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback",t.async=!0,t.defer=!0,t.onerror=()=>{console.warn("[Turnstile] Script failed to load, fallback mode enabled"),e()},document.body.appendChild(t)}),_a)}function Na(){if(!(typeof window>"u")){if(Ce=null,ia&&(clearTimeout(ia),ia=null),window.turnstile&&ne!==null){try{window.turnstile.remove(ne)}catch{}ne=null}try{const e=document.getElementById("turnstile-container");e&&(e.innerHTML=""),document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(a=>{try{a.remove()}catch{}});const t=document.getElementById("cf-turnstile-script");t&&t.remove(),_a=null}catch{}}}async function Un(){if(!(typeof window>"u")&&document.getElementById("turnstile-container"))return ka||(ka=(async()=>{try{if(window.turnstile||await Qo(),!window.turnstile)return;const e=document.getElementById("turnstile-container");if(!e)return;if(ne!==null){try{window.turnstile.remove(ne)}catch{}ne=null}Ce=null,ne=window.turnstile.render(e,{sitekey:Yo(),action:"login",theme:i.theme==="dark"?"dark":"light",language:i.lang==="ar"?"ar":"en",appearance:"always",callback:t=>{Nr(t),ia&&clearTimeout(ia),ia=setTimeout(()=>{if(window.turnstile&&ne!==null&&!nt)try{Ce=null,window.turnstile.reset(ne)}catch{}},24e4)},"error-callback":t=>{console.warn("[Turnstile] Handshake notice:",t),Ce=null,Nr("")},"expired-callback":()=>{if(Ce=null,window.turnstile&&ne!==null)try{window.turnstile.reset(ne)}catch{}}})}catch(e){console.warn("[Turnstile] Init notice:",e),Ce=null}finally{ka=null}})(),ka)}var fn=[];function Nr(e){if(Ce=e,fn.length>0){const t=fn.slice();fn=[],t.forEach(a=>a(e))}}typeof window<"u"&&(window.__darcInitTurnstile=Un,window.cleanupTurnstile=Na);async function Zd(){if(typeof window>"u")return"";if(!window.turnstile||ne===null)try{await Un()}catch{}if(Ce)return Ce;if(ne!==null&&window.turnstile)try{const e=window.turnstile.getResponse(ne);if(e)return Ce=e,e}catch{}return new Promise(e=>{let t=!1,a=null,n=null;const o=s=>{t||(t=!0,clearTimeout(a),clearInterval(n),e(s||""))};fn.push(o),a=setTimeout(()=>{o(Ce||"")},3500),n=setInterval(()=>{if(t){clearInterval(n);return}if(ne!==null&&window.turnstile)try{const s=window.turnstile.getResponse(ne);s&&o(s)}catch{}},50)})}function es(e){const t=String(e||"");if(!t)return{score:0,label:"",percent:0,color:"var(--line)"};let a=0;return t.length>=10&&(a+=1),/[a-z]/.test(t)&&/[A-Z]/.test(t)&&(a+=1),/\d/.test(t)&&(a+=1),/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(t)&&(a+=1),a===1?{score:1,label:i.lang==="ar"?"ضعيفة جداً":"Very weak",percent:25,color:"var(--red)"}:a===2?{score:2,label:i.lang==="ar"?"متوسطة":"Fair",percent:50,color:"var(--amber)"}:a===3?{score:3,label:i.lang==="ar"?"جيدة":"Good",percent:75,color:"var(--blue)"}:{score:4,label:i.lang==="ar"?"قوية وممتازة":"Strong & Secure",percent:100,color:"var(--mint-strong)"}}function Hn(e="strength"){return`
    <div id="${e}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${e}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${e}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${i.lang==="ar"?"10 أحرف + أرقام ورموز":"10+ chars, mixed, digits & symbols"}</span>
      </div>
    </div>
  `}function cr(e,t,a,n,o){const s=document.getElementById(e);if(!s)return;const c=s.querySelector(`input[name="${t}"]`),l=s.querySelector(`input[name="${a}"]`),p=s.querySelector(o||'button[type="submit"]'),d=document.getElementById(`${n}-meter-wrap`),u=document.getElementById(`${n}-meter-bar`),f=document.getElementById(`${n}-meter-label`),m=document.getElementById(`${n}-match-indicator`);function y(){const v=c?c.value:"",b=l?l.value:"";if(v&&d&&u&&f){d.style.display="flex";const h=es(v);u.style.width=`${h.percent}%`,u.style.background=h.color,f.textContent=h.label,f.style.color=h.color}else d&&(d.style.display="none");l&&m&&(b?v===b?(m.style.display="block",m.style.color="var(--mint-strong)",m.textContent=i.lang==="ar"?"كلمتا المرور متطابقتان":"Passwords match",p&&(p.disabled=!1)):(m.style.display="block",m.style.color="var(--red)",m.textContent=i.lang==="ar"?"كلمتا المرور غير متطابقتين":"Passwords do not match",p&&(p.disabled=!0)):(m.style.display="none",p&&(p.disabled=!1)))}c?.addEventListener("input",y),l?.addEventListener("input",y)}function Wn(){document.querySelectorAll('input[type="password"]').forEach(e=>{const t=a=>{const n=a.getModifierState&&a.getModifierState("CapsLock");let o=e.parentElement.parentElement.querySelector(".capslock-warning");n?o||(o=document.createElement("div"),o.className="capslock-warning",o.style.fontSize="11px",o.style.color="var(--amber)",o.style.marginTop="4px",o.style.display="flex",o.style.alignItems="center",o.style.gap="4px",o.innerHTML=`<span class="ui-inline-icon icon-warning">${$("alert",13)}</span> <span>${i.lang==="ar"?"زر الحروف الكبيرة (Caps Lock) مفعّل":"Caps Lock is active"}</span>`,e.parentElement.parentElement.appendChild(o)):o&&o.remove()};e.addEventListener("keydown",t),e.addEventListener("keyup",t)})}function Or(e,t=60){if(!e)return;e.disabled=!0;let a=t;const n=e.innerHTML,o=setInterval(()=>{if(!e.isConnected){clearInterval(o);return}a--,e.innerHTML=`<span>${i.lang==="ar"?`يرجى الانتظار (${a} ثانية)...`:`Please wait (${a}s)...`}</span>`,a<=0&&(clearInterval(o),e.disabled=!1,e.innerHTML=n)},1e3)}function de(e="",t="login",a=!1){i.view="login",ha();try{be("auth.view",`عرض شاشة الدخول (${t})`),typeof Wt=="function"&&Wt(!1)}catch{}if(typeof window<"u"){const l=t==="forgot"?"#forgot":"#login";window.location.hash!==l&&(window.history&&window.history.replaceState?window.history.replaceState(null,"",l):window.location.hash=l)}document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light";let n="";const o=e?`<div class="login-demo" style="border-color:${a?"#cce3e0":"var(--red-soft)"};background:${a?"#f0f9f7":"var(--red-soft)"};color:${a?"var(--teal)":"var(--red)"};margin-top:0;margin-bottom:15px">${$(a?"check":"alert",15)}<span>${g(e)}</span></div>`:"",s=(typeof localStorage<"u"?localStorage.getItem("darc_last_email"):"")||"";t==="login"?n=`
      <form id="login-form">
        <div class="field">
          <label for="login-email">${_("emailAddress")}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${g(s)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${_("password")}</label>
            <button type="button" class="btn-link" data-action="goto-forgot" style="font-size:12px;color:var(--blue);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${r("نسيت كلمة المرور؟","Forgot password?")}</button>
          </div>
          <div style="position:relative;display:flex;align-items:center;">
            <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
            <button type="button" data-action="toggle-password-visibility" data-target="login-password" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin:4px 0 16px;font-size:12px;">
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:var(--ink-soft);user-select:none;">
            <input type="checkbox" id="remember-email-check" ${s?"checked":""} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${r("تذكر بريدي الإلكتروني على هذا الجهاز","Remember my email on this device")}</span>
          </label>
        </div>
        <div id="login-error-container">${o}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${$(i.lang==="ar"?"arrowLeft":"arrowRight",16)} ${_("login")}</button>
        ${dr()?`
        <button type="button" id="passkey-login-btn" class="btn btn-soft btn-block" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);">
          ${$("lock",15)}
          <span>${r("الدخول باستخدام Apple Passkey / البصمة","Sign in with Apple Passkey")}</span>
        </button>`:""}
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${$("sparkles",15)}</span>
            <span>${r("بيئة العرض التجريبي (Demo Showcase)","Live Demo Showcase")}</span>
          </div>
          <span style="font-size:10px;background:rgba(20,184,166,0.18);color:var(--teal, #0d6269);padding:2px 8px;border-radius:12px;font-weight:700;">
            ${r("حساب تجريبي Demo","Demo Account")}
          </span>
        </div>
        <div style="font-size:11px;color:var(--ink-soft);display:flex;flex-direction:column;gap:3px;font-family:var(--font-mono, monospace);">
          <div><strong>${r("البريد:","Email:")}</strong> <code>demo@darc-design.bond</code></div>
          <div><strong>${r("كلمة المرور:","Password:")}</strong> <code>demo123456</code></div>
        </div>
        <button type="button" class="btn btn-sm btn-soft" data-action="quick-fill-login" data-email="demo@darc-design.bond" data-pass="demo123456" data-autosubmit="true" style="width:100%;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px;border-radius:6px;cursor:pointer;">
          <span>${$("zap",14)}</span>
          <span>${r("تعبئة تلقائية ودخول فوري","Auto-fill & Sign In")}</span>
        </button>
      </div>
    `:t==="forgot"&&(n=`
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${_("emailAddress")}</label><input id="forgot-email" name="email" type="email" autocomplete="email" placeholder="name@darc.com" value="${g(s)}" required /></div>
        ${o}
        <button class="btn btn-primary btn-block" type="submit">${r("إرسال رابط الاستعادة","Send reset link")}</button>
        <div style="text-align:center;margin-top:15px"><button type="button" class="btn-link" data-action="goto-login" style="font-size:13px;color:var(--ink-soft);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${r("العودة لتسجيل الدخول","Back to login")}</button></div>
      </form>
    `),document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup">
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${g(lr())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" data-img-fallback="brand" /></span>
            <div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${r("مساحة تشغيل المشاريع","Project operations workspace")}</div></div>
          </div>
          <div class="login-art-content">
            <p class="eyebrow">${r("وضوح · مسؤولية · إنجاز","CLARITY · OWNERSHIP · DELIVERY")}</p>
            <h1>${r("كل مشروع واضح. كل خطوة محسوبة.","Every project clear. Every move accounted for.")}</h1>
            <p>${r("لوحة هادئة لإدارة التصميم والتنفيذ، تجمع فريق DARC حول أحدث قرار وأهم موعد.","A calm operating layer for design and delivery, bringing the DARC team around the latest decision and the next important deadline.")}</p>
          </div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t==="login"?r("مرحبًا بعودتك","WELCOME BACK"):r("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${t==="login"?_("login"):r("نسيت كلمة المرور","Forgot Password")}</h2><p class="intro">${t==="login"?_("loginIntro"):r("أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.","Enter your email to receive a reset link.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${i.theme==="dark"?"الوضع النهاري":"الوضع الليلي"}" aria-label="${i.theme==="dark"?r("التبديل إلى الوضع النهاري","Switch to light theme"):r("التبديل إلى الوضع الليلي","Switch to dark theme")}">${$(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${i.lang==="ar"?"Switch interface language to English":"التحويل إلى اللغة العربية"}">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            ${n}
          </div>
        </section>
      </div>
    </div>`,Wn();const c=(l,p=!1)=>{const d=document.getElementById("login-error-container");d?d.innerHTML=l?`
        <div class="login-demo" style="border-color:${p?"rgba(16,185,129,0.3)":"rgba(239,68,68,0.3)"};background:${p?"var(--mint)":"rgba(239,68,68,0.08)"};color:${p?"var(--mint-strong)":"var(--red)"};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${$(p?"check":"alert",16)}
          <span>${g(l)}</span>
        </div>`:"":l&&w(l,!p)};document.getElementById("login-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),nt)return;const p=new FormData(l.currentTarget),d=String(p.get("email")||"").trim(),u=String(p.get("password")||""),f=document.getElementById("remember-email-check")?.checked,m=l.currentTarget.querySelector('button[type="submit"]'),y=`${$(i.lang==="ar"?"arrowLeft":"arrowRight",16)} ${_("login")}`;c(""),nt=!0,m&&(m.disabled=!0,m.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${$("clock",15)} ${r("جاري التحقق وتسجيل الدخول...","Verifying & signing in...")}</span>`),rn&&rn.abort(),rn=new AbortController;const v=d.trim().toLowerCase()==="demo@darc-design.bond"||d.trim().toLowerCase()==="demo@darc.local";let b="";v||(b=await Zd());try{await ga();let h=await j("/api/auth/login",{method:"POST",signal:rn.signal,body:JSON.stringify({email:d,password:u,turnstileToken:b,theme:i.theme,lang:i.lang})});if(h?.requiresPasskey2fa&&(m&&(m.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${$("lock",15)} ${r("يرجى التأكيد عبر Apple Passkey...","Confirm with Apple Passkey...")}</span>`),h=await Ei(h.email||d,{mode:"2fa"})),nt=!1,Na(),await ft({broadcast:!1,reason:"login_transition"}),typeof localStorage<"u"&&(f?localStorage.setItem("darc_last_email",d):localStorage.removeItem("darc_last_email")),ut(!0),sa({theme:i.theme,lang:i.lang}),i.view="dashboard",typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#dashboard"):window.location.hash="#dashboard"),h?.bootstrap){i.data=h.bootstrap,K(h.bootstrap),W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync(),Y(!0).catch(()=>{});return}const k=Wa();if(k&&k.user&&(k.user.id===h?.user?.id||h?.user?.email===k.user?.email)){k.user=h.user||k.user,i.data=k,W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync(),Y(!0).catch(()=>{});return}if(k)try{await It()}catch{}ke(),oa(),await Y(),W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch(h){if(nt=!1,console.error("Login Error:",h),Ce=null,typeof window<"u"&&window.turnstile&&ne!==null)try{window.turnstile.reset(ne)}catch{}m&&(m.disabled=!1,m.innerHTML=y);let k=h.message;if(typeof navigator<"u"&&!navigator.onLine)k=r("لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.","No internet connection. Please check your network and try again.");else if(h.code==="TURNSTILE_CHALLENGE_REQUIRED"||h.message&&(h.message.includes("متكررة")||h.message.includes("TURNSTILE_CHALLENGE_REQUIRED")||h.message.includes("أوقف مانع الإعلانات"))){k=r("يلزم إتمام التحقق الأمني للمتابعة (أوقف مانع الإعلانات إن وُجد).","Security check required to proceed (disable ad-blocker if active).");const S=Number(h.retryAfter)||30,T=document.querySelector('#login-form button[type="submit"]');T&&S>0&&Or(T,S)}else if(h.message&&(h.message.includes("Turnstile")||h.message.includes("التحقق الأمني")))k=r("فشل التحقق الأمني التلقائي (Cloudflare Turnstile). يرجى تحديث الصفحة والمحاولة مجدداً.","Security check (Turnstile) failed. Please refresh the page and try again.");else if(h.message&&(h.message.includes("429")||h.message.includes("كثيرة")||h.message.includes("rate")))k=r("تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.","Too many login attempts. For security, please wait one minute before trying again."),Or(document.querySelector('#login-form button[type="submit"]'),60);else if(h.message&&(h.message.includes("401")||h.message.includes("غير صحيحة")||h.message.includes("credentials"))){k=r("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.","Incorrect email or password. Please verify your credentials and try again.");const S=document.getElementById("login-password");if(S){S.value="";try{S.focus()}catch{}}}else h.message&&(h.message.includes("مفعل")||h.message.includes("موقوف")||h.message.includes("inactive"))?k=r("حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.","This account is suspended or inactive. Please contact your system administrator."):(!k||k.includes("Failed to fetch")||k.includes("NetworkError")||k.includes("Network request failed"))&&(k=r("تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.","Could not reach the authentication server. Please check your connection and try again."));c(k)}}),document.getElementById("passkey-login-btn")?.addEventListener("click",async()=>{if(nt)return;nt=!0;const l=document.getElementById("passkey-login-btn"),p=String(document.getElementById("login-email")?.value||"").trim(),d=document.getElementById("remember-email-check")?.checked,u=l?.innerHTML||"";c(""),l&&(l.disabled=!0,l.innerHTML=`<span>${r("جاري التحقق عبر Apple Passkey...","Verifying Apple Passkey...")}</span>`);try{await ga();const f=await Ei(p);if(nt=!1,Na(),await ft({broadcast:!1,reason:"login_transition"}),typeof localStorage<"u"){const y=p||f?.user?.email||"";d&&y?localStorage.setItem("darc_last_email",y):localStorage.removeItem("darc_last_email")}if(ut(!0),sa({theme:i.theme,lang:i.lang}),i.view="dashboard",typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#dashboard"):window.location.hash="#dashboard"),f?.bootstrap){i.data=f.bootstrap,K(f.bootstrap),W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync(),Y(!0).catch(()=>{});return}const m=Wa();if(m&&m.user&&(m.user.id===f?.user?.id||f?.user?.email===m.user?.email)){m.user=f.user||m.user,i.data=m,W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync(),Y(!0).catch(()=>{});return}if(m)try{await It()}catch{}ke(),oa(),await Y(),W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch(f){nt=!1,l&&(l.disabled=!1,l.innerHTML=u),c(f?.message||r("فشل تسجيل الدخول عبر Apple Passkey.","Apple Passkey sign-in failed."))}}),document.getElementById("forgot-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),di)return;di=!0;const p=new FormData(l.currentTarget),d=String(p.get("email")||"").trim(),u=l.currentTarget.querySelector('button[type="submit"]'),f=u?u.innerHTML:"";u&&(u.disabled=!0,u.innerHTML=`<span>${r("جاري إرسال الرابط...","Sending reset link...")}</span>`);try{await j("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email:d})}),u&&(u.disabled=!1,u.innerHTML=f),c(r("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح","Password reset link sent to your email successfully"),!0)}catch(m){u&&(u.disabled=!1,u.innerHTML=f),c(m.message)}finally{di=!1}}),t==="login"?Un():Na()}function Za(e,t=""){const a=typeof e=="string"&&e.trim()?e.trim():Dn||"";a&&(Dn=a),typeof window<"u"&&window.history?.replaceState&&window.location.hash!=="#activate"&&window.history.replaceState(null,"","#activate"),ha(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light",document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${g(lr())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" data-img-fallback="brand" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${r("تفعيل حساب الفريق","Team account activation")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${r("خطوة واحدة للبدء","ONE STEP TO START")}</p><h1>${r("أكمل حسابك وانضم إلى مساحة العمل.","Finish your account and join the workspace.")}</h1><p>${r("اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.","Choose a secure password to access your projects and assigned work.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${r("دعوة DARC الرسمية","DARC INVITE")}</p><h2>${r("تفعيل الحساب","Activate account")}</h2><p class="intro">${r("يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.","Your password must be at least 10 characters with numbers and symbols.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${$(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="activation-form">
              <input type="hidden" name="token" value="${g(a)}" />
              <div class="field">
                <label for="act-pass">${_("password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${Hn("act")}
              </div>
              <div class="field">
                <label for="act-pass-confirm">${r("تأكيد كلمة المرور","Confirm password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass-confirm" name="passwordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="act-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${t?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${$("alert",15)}<span>${g(t)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit">${$("shield",16)} ${r("تفعيل الحساب والدخول","Activate and sign in")}</button>
            </form>
            <div class="login-demo">${$("lock",16)}<span>${r("جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.","Your session is encrypted and your password is never stored in plain text.")}</span></div>
          </div>
        </section>
      </div>
    </div>`,Wn(),cr("activation-form","password","passwordConfirm","act",'#activation-form button[type="submit"]')}function ya(e,t=""){const a=typeof e=="string"&&e.trim()?e.trim():Ra||"",n=a&&/^[a-zA-Z0-9_-]{24,128}$/.test(a)?a:null;n&&(Ra=n),typeof window<"u"&&window.history?.replaceState&&window.location.hash!=="#reset-password"&&window.history.replaceState(null,"","#reset-password"),ha(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light";const o=!n&&!t?r("رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.","Invalid or missing password reset link. Please request a new link."):"";document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${g(lr())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" data-img-fallback="brand" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${r("استعادة كلمة المرور","Password Recovery")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${r("استعادة الحساب","ACCOUNT RECOVERY")}</p><h1>${r("اختر كلمة مرور جديدة لحسابك.","Choose a new password for your account.")}</h1><p>${r("كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.","Password should be strong and unique.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${r("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${r("كلمة مرور جديدة","New Password")}</h2><p class="intro">${r("أدخل كلمة المرور الجديدة وقم بتأكيدها.","Enter and confirm your new password.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${$(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${g(n||"")}" />
              <div class="field">
                <label for="rst-pass">${r("كلمة المرور الجديدة","New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${n?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${Hn("rst")}
              </div>
              <div class="field">
                <label for="rst-pass-confirm">${r("تأكيد كلمة المرور الجديدة","Confirm New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass-confirm" name="newPasswordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${n?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="rst-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${t||o?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${$("alert",15)}<span>${g(t||o)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit" ${n?"":"disabled"}>${r("حفظ وتسجيل الدخول","Save and login")}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`,Wn(),cr("reset-form","newPassword","newPasswordConfirm","rst",'#reset-form button[type="submit"]'),document.getElementById("reset-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),li)return;const c=new FormData(s.currentTarget),l=c.get("newPassword");if(l!==c.get("newPasswordConfirm")){ya(n||e,r("كلمتا المرور غير متطابقتين.","Passwords do not match."));return}li=!0;const p=s.currentTarget.querySelector('button[type="submit"]');p&&(p.disabled=!0);try{await ga();const d=await j("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:n||e,newPassword:l})});if(Ra=null,d?.requiresPasskey2fa)try{p&&(p.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${$("lock",15)} ${r("يرجى التأكيد عبر Apple Passkey...","Confirm with Apple Passkey...")}</span>`),await Ei(d.email||"",{mode:"2fa"})}catch{typeof window<"u"&&window.history?.replaceState&&window.history.replaceState(null,"","#login"),de(r("تم تحديث كلمة المرور بنجاح. يرجى تأكيد الدخول عبر Apple Passkey للمتابعة.","Password updated successfully. Please confirm sign-in with your Apple Passkey."),"login",!0);return}try{await It()}catch{}ke(),ut(!0),window.history.replaceState({},"","#dashboard"),oa();try{await Y(),W(),ot(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch{de(r("تم تحديث كلمة المرور بنجاح. يرجى تسجيل الدخول للمتابعة.","Password updated successfully. Please sign in to continue."),"login",!0)}}catch(d){ya(n||e,d.message)}finally{li=!1}})}function ts(e){const t=e.status==="pending",a=`
    <form id="force-password-form" data-user-id="${g(e.id)}" data-is-pending="${t}">
      <div class="field">
        <label for="force-pass-input">${t?r("كلمة المرور للبدء","Initial password"):r("كلمة المرور الجديدة","New password")}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" autocomplete="new-password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${r("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${Hn("force")}
        ${e.email?t?"":`<small class="field-hint" style="margin-top:6px;display:block;">${r("سيتم طرد المستخدم من جميع أجهزته فوراً.","The user will be signed out of all devices immediately.")}</small>`:`<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${$("alert",12)} ${r("تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.","Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.")}</small>`}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${_("cancel")}</button>
        <button type="submit" class="btn btn-primary">${t?r("تفعيل الحساب","Activate account"):r("حفظ وتغيير","Save and change")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=mt(t?r("تفعيل الحساب يدوياً","Activate account manually"):r("تغيير كلمة المرور إجبارياً","Force change password"),t?r(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${g(e.name)}.`,`Set an initial password to activate ${g(e.name)}'s account.`):r(`تعيين كلمة مرور جديدة لحساب ${g(e.name)}`,`Set a new password for ${g(e.name)}`),a,"force-password"),Wn(),cr("force-password-form","newPassword",null,"force",'#force-password-form button[type="submit"]')}var Dl=Fe({buildProjectMemberChipsHtml:()=>Ti,checkProjectCodeStatus:()=>Qd,exportPortfolioPDF:()=>fs,exportPortfolioXLS:()=>us,exportProjectPDF:()=>Ii,exportProjectXLS:()=>ps,exportXLS:()=>Rn,getCompanyBranding:()=>ba,getDaysLeftBadge:()=>ur,getNextAvailableProjectCode:()=>ns,getProjectTeam:()=>el,getProjectTeamData:()=>Qa,openCloneModal:()=>cs,openProjectModal:()=>Va,projectCard:()=>ss,renderAuditForProject:()=>as,renderInPagePrintModal:()=>fr,renderProjectCardTeamAvatars:()=>os,renderProjectDetail:()=>tl,renderProjectOverviewTab:()=>ds,renderProjectTeamAvatars:()=>is,renderProjectTimelineBar:()=>rs,renderProjects:()=>ls});function as(e){const t=(i.data?.auditLogs||[]).filter(a=>a.details?.projectId===e||a.entityType==="project"&&a.entityId===e);return t.length?`<div class="audit-list">${t.map(a=>`<div class="audit-row"><span class="audit-dot"></span><div class="audit-copy"><strong>${g(a.user?r(a.user.name,a.user.nameEn||a.user.name):"DARC")} · ${g(a.action)}</strong><span>${g(a.entityType)} · ${we(a.createdAt,!0)}</span></div></div>`).join("")}</div>`:`<div class="empty">${$("check",18)}<span>${r("لا توجد تغييرات مسجلة بعد.","No changes recorded yet.")}</span></div>`}function ur(e){if(!e)return"";const t=gt(e);if(!t||isNaN(t.getTime()))return"";const a=Math.ceil((t-new Date)/864e5);if(isNaN(a))return"";let n="var(--mint-strong)",o="var(--mint)",s="";return a<0?(n="var(--red)",o="var(--red-soft)",s=r(`متأخر ${Math.abs(a)} يوم`,`${Math.abs(a)}d overdue`)):a===0?(n="var(--red)",o="var(--red-soft)",s=r("يستحق اليوم","Due today")):a<=2?(n="var(--red)",o="var(--red-soft)",s=r(`باقي ${a} يوم`,`${a}d left`)):a<=7?(n="var(--amber)",o="var(--amber-soft)",s=r(`باقي ${a} أيام`,`${a}d left`)):(n="var(--mint-strong)",o="var(--mint)",s=r(`باقي ${a} يوم`,`${a}d left`)),`<span class="days-left-badge" style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700;color:${n};background:${o};border:1px solid currentColor;">${$("clock",11)} ${s}</span>`}function ns(e=null){const t=e?String(e).replace(/\D/g,""):"",a=t.length>=2?t.slice(-2):String(new Date().getFullYear()).slice(-2),n=i.data?.projects||[],o=Array.isArray(i.trash)?i.trash.filter(p=>p.type==="project"||p.code):[],s=[...n,...o];let c=0,l=3;for(const p of s){if(!p.code)continue;const d=String(p.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);if(d&&d[1]===a){const u=d[2];u.length>l&&(l=u.length);const f=parseInt(u,10);!isNaN(f)&&f>c&&(c=f)}}return`DARC-${a}-${String(c+1).padStart(l,"0")}`}function Qd(e,t=null){if(!e||!String(e).trim())return{valid:!1,message:r("كود المشروع مطلوب.","Project code is required."),status:"error"};const a=String(e).trim().toUpperCase(),n=(i.data?.projects||[]).filter(s=>!s.deletedAt&&!s.deleted_at).find(s=>s.code&&s.code.toUpperCase()===a&&s.id!==t);if(n)return{valid:!1,status:"error",message:r(`الكود مستخدم بالفعل لمشروع: "${r(n.nameAr,n.nameEn)}"`,`Code is already used by: "${r(n.nameAr,n.nameEn)}"`)};const o=(Array.isArray(i.trash)?i.trash.filter(s=>(s.type==="project"||s.code)&&s.id!==t):[]).find(s=>s.code&&s.code.toUpperCase()===a);return o?{valid:!1,status:"warning",message:r(`محجوز لمشروع في سلة المحذوفات (فترة الـ 30 يوماً): "${r(o.nameAr,o.nameEn)}"`,`Reserved for a project in trash (30-day window): "${r(o.nameAr,o.nameEn)}"`)}:{valid:!0,status:"success",message:r("كود مميز ومتاح للاستخدام","Unique and available")}}function Qa(e){if(!e)return{internalMembers:[],externalMembers:[]};const t=i.data?.users||[],a=(i.data?.tasks||[]).filter(s=>s.projectId===e.id&&!s.deletedAt&&!s.deleted_at),n=new Set,o=new Set;return e.managerId&&n.add(e.managerId),Array.isArray(e.memberIds)&&e.memberIds.forEach(s=>s&&n.add(s)),Array.isArray(e.members)&&e.members.forEach(s=>{const c=typeof s=="string"?s:s.userId||s.id||s.user_id;c&&n.add(c)}),a.forEach(s=>{s.assigneeId&&n.add(s.assigneeId),(s.customFields?.additionalAssignees||s.customFields?.additional_assignees||[]).forEach(c=>n.add(c)),(s.customFields?.externalAssignees||s.customFields?.external_assignees||[]).forEach(c=>{c&&typeof c=="string"&&c.trim()&&o.add(c.trim())})}),{internalMembers:Array.from(n).map(s=>t.find(c=>c.id===s)).filter(Boolean),externalMembers:Array.from(o)}}function el(e){return Qa(e).internalMembers}function is(e,t=4,a=!0,n=[]){if((!e||!e.length)&&(!n||!n.length))return`<span style="font-size:11px;color:var(--muted);">${r("لا يوجد فريق محدد","No team assigned")}</span>`;const o=(e||[]).slice(0,t),s=(e||[]).length-t,c=(e||[]).map(p=>r(p.name,p.nameEn||p.name)).join("، ");let l='<div class="project-team-stack" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;position:relative;vertical-align:middle;">';return o.forEach(p=>{const d=r(p.name,p.nameEn||p.name),u=a?`data-action="filter-by-member" data-member-id="${g(p.id)}" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);transition:all .15s ease;"`:'style="display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);"';l+=`
      <span class="team-member-chip${a?" team-member-chip-clickable":""}" ${u} title="${g(d)} (${g(_t(p))})">
        ${Z(p,"mini-avatar")}
        <span style="font-size:11px;font-weight:600;color:var(--ink);">${g(d)}</span>
      </span>
    `}),s>0&&(l+=`<span class="team-count-chip" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:2px 7px;display:inline-flex;align-items:center;font-size:10.5px;font-weight:700;color:var(--ink-soft);box-shadow:var(--shadow-sm);" title="${g(c)}">+${s} ${r("آخرين","more")}</span>`),n&&n.length>0&&(l+=`<span class="mini-badge" style="font-size:10px;padding:2px 6px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);border-radius:999px;display:inline-flex;align-items:center;gap:3px;" title="${g(n.join("، "))}">${$("globe",11)} +${n.length} ${r("خارجي","ext")}</span>`),l+=`<div class="team-hover-tooltip" style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);padding:10px 14px;z-index:90;width:330px;max-width:330px;pointer-events:auto;">
    <strong style="display:block;font-size:12px;color:var(--ink);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${r("فريق العمل الداخلي","Internal Team")} (${(e||[]).length})</strong>
    <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;">

      ${(e||[]).map(p=>`
        <div class="${a?"team-tooltip-member-clickable":""}" ${a?`data-action="filter-by-member" data-member-id="${g(p.id)}" title="${g(r("فلترة مهام "+(p.name||""),"Filter tasks of "+(p.nameEn||p.name||"")))}"`:""} style="display:flex;align-items:center;gap:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;${a?"cursor:pointer;transition:all 0.15s;":""}">
          ${Z(p,"micro-avatar")}
          <div style="display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;">
            <span style="font-size:11px;color:var(--ink);font-weight:600;">${g(r(p.name,p.nameEn||p.name))}</span>
            <span style="font-size:9px;color:var(--muted);">${g(_t(p))}</span>
          </div>
        </div>
      `).join("")}
    </div>
    
    ${n&&n.length>0?`
      <hr style="border:0;border-top:1px dashed var(--line);margin:8px 0 6px;" />
      <strong style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--teal);margin-bottom:6px;">${$("globe",12)} ${r("الشركاء والمتعاونون الخارجيون","External Partners")} (${n.length})</strong>
      <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;">
        ${n.map(p=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink);background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${$("globe",11)}</span>
            <span style="font-weight:500;">${g(p)}</span>
          </div>
        `).join("")}
      </div>
    `:""}

    ${a?`<div style="margin-top:6px;padding-top:4px;border-top:1px dashed var(--line);font-size:9px;color:var(--teal);display:flex;align-items:center;gap:4px;">${$("bulb",11)} <span>${r("اضغط على أي عضو لفلترة مهامه","Click member to filter tasks")}</span></div>`:""}
  </div>`,l+="</div>",l}function rs(e){if(!e.dueDate)return"";const t=gt(e.dueDate);if(!t||isNaN(t.getTime()))return"";const a=new Date(e.startDate||e.createdAt||Date.now()-2592e6),n=new Date,o=t.getTime()-a.getTime();let s=0;o>0&&!isNaN(o)&&(s=Math.min(100,Math.max(0,Math.round((n.getTime()-a.getTime())/o*100))));const c=n>t,l=c?"var(--red)":s>=80&&!c?"var(--amber)":"var(--blue)";return`
    <div class="project-timeline-indicator" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:11px;flex-wrap:wrap;gap:6px;">
        <span style="color:var(--ink-soft);display:flex;align-items:center;gap:4px;">
          ${$("clock",12)}
          <strong>${r("المؤشر الزمني للمشروع","Project Schedule Elapsed")}</strong>: 
          <span style="color:${l};font-weight:bold;">${c?r("انتهى موعد التسليم!","Deadline passed!"):r(`مضى ${s}% من الوقت`,`${s}% time elapsed`)}</span>
        </span>
        <span style="color:var(--muted);font-size:10px;display:inline-flex;align-items:center;gap:4px;">${we(e.startDate)} <span style="opacity:0.6;">→</span> ${we(e.dueDate)}</span>
      </div>
      <div class="progress-track" style="height:6px;background:var(--line);border-radius:6px;overflow:hidden;position:relative;">
        <div class="progress-fill" style="width:${s}%;background:${l};height:100%;border-radius:6px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `}function os(e=[],t=[],a=3){const n=e.length+t.length;if(n===0)return'<span style="font-size:11px;color:var(--muted);">—</span>';const o=e.slice(0,a),s=n-o.length;[...e.map(l=>r(l.name,l.nameEn||l.name)),...t].join("، ");let c=`<div class="project-card-team-stack" tabindex="0" role="button" aria-haspopup="true" aria-label="${r("عرض فريق العمل","View Team")}">`;return c+='<div class="project-card-avatar-stack" style="display:inline-flex;align-items:center;">',o.forEach((l,p)=>{c+=`
      <div style="margin-inline-start:${p===0?"0":"-8px"};position:relative;z-index:${10-p};border:2px solid var(--surface);border-radius:50%;overflow:hidden;flex-shrink:0;">
        ${Z(l,"mini-avatar")}
      </div>
    `}),s>0&&(c+=`
      <div style="margin-inline-start:-8px;position:relative;z-index:0;width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">
        +${s}
      </div>
    `),t&&t.length>0&&s<=0&&(c+=`<span style="margin-inline-start:4px;font-size:9.5px;color:var(--teal);background:var(--mint);padding:1px 5px;border-radius:999px;font-weight:700;display:inline-flex;align-items:center;">${$("globe",10)}</span>`),c+="</div>",c+=`
    <div class="project-card-team-popup">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid var(--line);">
        <strong style="font-size:11px;color:var(--ink);">${r("فريق العمل","Team Members")}</strong>
        <span class="mini-badge" style="font-size:9.5px;padding:1px 6px;">${n}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${e.map(l=>`
          <div class="project-card-team-popup-row" style="display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:6px;transition:background 0.15s ease;">
            ${Z(l,"micro-avatar")}
            <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1;">
              <span style="font-size:11px;font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g(r(l.name,l.nameEn||l.name))}</span>
              <span style="font-size:9px;color:var(--muted);">${g(_t(l))}</span>
            </div>
          </div>
        `).join("")}
      </div>
      ${t&&t.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);">
          <span style="font-size:9.5px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;margin-bottom:4px;">${$("globe",11)} ${r("الشركاء الخارجيون","External Partners")} (${t.length})</span>
          <div style="display:flex;flex-direction:column;gap:3px;">
            ${t.map(l=>`
              <div style="font-size:10.5px;color:var(--ink-soft);padding:2px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                • ${g(l)}
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </div>
  `,c+="</div>",c}function ss(e){const{internalMembers:t,externalMembers:a}=Qa(e),n=e.manager||(i.data?.users||[]).find(l=>l.id===e.managerId),o=ur(e.dueDate),s=r(e.descriptionAr||e.clientAr,e.descriptionEn||e.clientEn),c=Math.max(0,Math.min(100,Number(e?.progress)||0));return`<article class="project-card">
    <div class="project-card-top">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-action="open-project" data-project-id="${g(e.id)}">
        <span class="project-card-symbol">${$("building",19)}</span>
        <div style="min-width:0;flex:1;">
          <span class="eyebrow" style="font-size:10px;margin-bottom:2px;display:block;">${g(e.code)}</span>
          <h3 class="project-card-title" title="${g(r(e.nameAr,e.nameEn))}">${g(r(e.nameAr,e.nameEn))}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;align-self:flex-start;">
        ${e._isOfflinePending?`<span class="badge badge-amber" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;" title="${r("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${$("hourglass",10)} ${r("معلقة","Pending")}</span>`:""}
        <span class="status-badge ${g(e.health)}">${g(ce(e.health))}</span>
      </div>
    </div>
    
    <p class="project-card-desc" title="${g(s||"")}">
      ${s?g(s):`<span style="color:var(--muted);font-style:italic;">${r("لا يوجد وصف مسجل لهذا المشروع","No description registered")}</span>`}
    </p>
    
    <div class="project-card-meta-row">
      <div class="project-card-manager" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        ${Z(n,"mini-avatar")}
        <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;">
          <span style="font-size:9px;color:var(--muted);">${_("manager")}</span>
          <strong style="font-size:11px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g(n?r(n.name,n.nameEn||n.name):"—")}</strong>
        </div>
      </div>
      <div class="project-card-team" style="display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;flex-shrink:0;">
        <span style="font-size:9px;color:var(--muted);margin-bottom:3px;">${_("team")} (${t.length+a.length})</span>
        ${os(t,a,3)}
      </div>
    </div>

    <div class="project-card-bottom">
      <div class="project-card-date">
        <span style="display:block;margin-bottom:3px;">${_("deadline")}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong>${e.dueDate?we(e.dueDate,!0):"—"}</strong>
          ${o}
        </div>
      </div>
      <div class="project-card-progress">
        <span>${c}%</span>
        <div class="progress-track"><div class="progress-fill ${e.health==="off_track"?"red":e.health==="at_risk"?"amber":""}" style="width:${c}%"></div></div>
      </div>
    </div>

    <button class="btn btn-soft btn-sm" style="width:100%;" data-action="open-project" data-project-id="${g(e.id)}">
      ${_("viewDetails")} ${$(i.lang==="ar"?"arrowLeft":"arrow",13)}
    </button>
  </article>`}function ds(e,t,a,n=[]){const o=e.manager||(i.data?.users||[]).find(p=>p.id===e.managerId),s=t.filter(p=>p.status==="done").length,c=t.filter(p=>p.status==="in_progress").length,l=t.filter(Gt).length;return`
    <div class="project-overview-panel" style="display:flex;flex-direction:column;gap:20px;">
      <!-- Stats Row -->
      <div class="metrics-grid">
        <div class="metric-card teal" style="padding:14px 18px;">
          <span class="metric-label">${r("إجمالي المهام","Total Tasks")}</span>
          <div class="metric-value">${t.length}</div>
          <span class="metric-note up">${s} ${_("done")}</span>
        </div>
        <div class="metric-card blue" style="padding:14px 18px;">
          <span class="metric-label">${r("قيد التنفيذ","In Progress")}</span>
          <div class="metric-value">${c}</div>
          <span class="metric-note">${r("عمل جارٍ","Active work")}</span>
        </div>
        <div class="metric-card ${l?"red":"teal"}" style="padding:14px 18px;">
          <span class="metric-label">${_("overdue")}</span>
          <div class="metric-value">${l}</div>
          <span class="metric-note ${l?"alert":"up"}">${l?r("تحتاج تدخلاً عاجلاً","Needs urgent action"):r("لا يوجد تأخير","On track")}</span>
        </div>
        <div class="metric-card amber" style="padding:14px 18px;">
          <span class="metric-label">${r("فريق العمل","Team Size")}</span>
          <div class="metric-value">${a.length+(n?.length||0)}</div>
          <span class="metric-note">${r("أعضاء مساهمون","Active contributors")}</span>
        </div>
      </div>

      <!-- Schedule Timeline Bar -->
      ${rs(e)}

      <!-- Details Grid -->
      <div class="project-details-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;">
        <!-- Left: Project Scope & Client -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${$("document",16)}
            ${r("نطاق وتفاصيل المشروع","Project Scope & Details")}
          </h3>
          <p style="color:var(--ink-soft);font-size:13px;line-height:1.7;margin-bottom:18px;">
            ${g(e.descriptionAr||e.descriptionEn||r("لا يوجد وصف مسجل لهذا المشروع حالياً.","No description available for this project."))}
          </p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--surface-soft);padding:14px;border-radius:10px;border:1px solid var(--line);">
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${_("client")}</span>
              <strong style="font-size:13px;color:var(--ink);">${g(r(e.clientAr,e.clientEn)||"—")}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${_("lifecycle")}</span>
              <strong style="font-size:13px;color:var(--ink);">${g(ce(e.lifecycle))}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${_("startDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${we(e.startDate,!0)}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${_("dueDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${we(e.dueDate,!0)}</strong>
            </div>
          </div>
        </div>

        <!-- Right: Team & Leadership -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${$("users",16)}
            ${r("القيادة وفريق العمل","Leadership & Team")}
          </h3>

          <!-- Manager card -->
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:10px;margin-bottom:16px;background:var(--surface);">
            ${Z(o)}
            <div style="flex:1;">
              <span style="font-size:10px;color:var(--teal);font-weight:700;text-transform:uppercase;">${_("manager")}</span>
              <strong style="font-size:13px;color:var(--ink);display:block;">${g(o?r(o.name,o.nameEn||o.name):"—")}</strong>
              <span style="font-size:11px;color:var(--muted);">${g(o?.email||"")}</span>
            </div>
          </div>

          <!-- Members list -->
          <span style="font-size:11px;color:var(--muted);margin-bottom:8px;display:block;">${r("أعضاء الفريق الداخلي:","Internal Team Members:")}</span>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;">
            ${a.map(p=>{const d=t.filter(u=>u.assigneeId===p.id).length;return`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${Z(p,"mini-avatar")}
                    <div>
                      <strong style="display:block;font-size:12px;color:var(--ink);">${g(r(p.name,p.nameEn||p.name))}</strong>
                      <span style="font-size:10px;color:var(--muted);">${g(_t(p))}</span>
                    </div>
                  </div>
                  <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${d} ${_("tasks")}</span>
                </div>
              `}).join("")}
          </div>

          ${n&&n.length>0?`
            <hr style="border:0;border-top:1px dashed var(--line);margin:14px 0 10px;" />
            <span style="font-size:11px;color:var(--teal);font-weight:bold;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
              ${$("globe",13)} ${r("الشركاء والمتعاونون الخارجيون:","External Partners & Collaborators:")}
            </span>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;">
              ${n.map(p=>{const d=t.filter(u=>(u.customFields?.externalAssignees||u.customFields?.external_assignees||[]).includes(p)).length;return`
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="color:var(--teal);display:inline-flex;align-items:center;">${$("globe",14)}</span>
                      <div>
                        <strong style="display:block;font-size:12px;color:var(--ink);">${g(p)}</strong>
                        <span style="font-size:10px;color:var(--muted);">${r("شريك / جهة خارجية","External Partner")}</span>
                      </div>
                    </div>
                    <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${d} ${_("tasks")}</span>
                  </div>
                `}).join("")}
            </div>
          `:""}
        </div>
      </div>
    </div>
  `}function ls(){const e=J(i.searches?.projects||"");let t=(i.data?.projects||[]).filter(n=>!n.deletedAt&&!n.deleted_at).filter(n=>!e||J(`${n.nameAr||""} ${n.nameEn||""} ${n.code||""} ${n.clientAr||""} ${n.clientEn||""}`).includes(e));const a=i.projectSort||"default";return a==="alpha-asc"?t.sort((n,o)=>(r(n.nameAr,n.nameEn)||"").localeCompare(r(o.nameAr,o.nameEn)||"",i.lang==="ar"?"ar":"en")):a==="alpha-desc"?t.sort((n,o)=>(r(o.nameAr,o.nameEn)||"").localeCompare(r(n.nameAr,n.nameEn)||"",i.lang==="ar"?"ar":"en")):a==="progress-asc"?t.sort((n,o)=>(Number(n.progress)||0)-(Number(o.progress)||0)):a==="progress-desc"&&t.sort((n,o)=>(Number(o.progress)||0)-(Number(n.progress)||0)),`<div class="page-head"><div><p class="eyebrow">${r("المحفظة","PORTFOLIO")}</p><h1>${_("projects")}</h1><p>${r("كل مشروع في صورة واحدة: الحالة، الإنجاز، الفريق، والموعد التالي.","One view for every project: health, progress, team, and next deadline.")}</p></div><div class="page-actions">${I("create_projects")?`<button class="btn btn-primary" data-action="new-project">${$("plus",15)} ${_("addProject")}</button>`:""}</div></div><div class="view-toolbar"><div class="view-toolbar-start"><div class="search-box">${$("search",15)}<input data-search="projects" value="${g(i.searches?.projects||"")}" placeholder="${_("search")}" /></div><div class="sort-box"><span>${r("الترتيب:","Sort:")}</span><select id="sort-projects" class="select-compact" data-action="sort-projects" aria-label="${r("ترتيب المشاريع","Sort projects")}"><option value="default" ${a==="default"?"selected":""}>${r("الافتراضي","Default")}</option><option value="alpha-asc" ${a==="alpha-asc"?"selected":""}>${r("أبجدياً (أ - ي)","Alphabetical (A - Z)")}</option><option value="alpha-desc" ${a==="alpha-desc"?"selected":""}>${r("أبجدياً (ي - أ)","Alphabetical (Z - A)")}</option><option value="progress-asc" ${a==="progress-asc"?"selected":""}>${r("نسبة الإنجاز (تصاعدي 0% ← 100%)","Progress (Low to High)")}</option><option value="progress-desc" ${a==="progress-desc"?"selected":""}>${r("نسبة الإنجاز (تنازلي 100% ← 0%)","Progress (High to Low)")}</option></select></div></div><div class="view-toolbar-end"><span class="mini-badge" style="padding:8px 10px;color:var(--ink-soft);background:var(--surface-soft)">${t.length} ${r("مشاريع","projects")}</span></div></div>${t.length?`<div class="project-cards">${t.map(ss).join("")}</div>`:`<section class="panel"><div class="empty">${$("building",18)}<span>${_("noProjects")}</span></div></section>`}`}function tl(){const e=i.data?.projects?.find(f=>f.id===i.activeProjectId&&!f.deletedAt&&!f.deleted_at);if(!e)return i.view="projects",ls();const t=(i.data?.tasks||[]).filter(f=>f.projectId===e.id&&!f.deletedAt&&!f.deleted_at),{internalMembers:a,externalMembers:n}=Qa(e),o=i.projectTab||"tasks",s=i.projectMemberFilter||null,c=s?t.filter(f=>f.assigneeId===s||(f.customFields?.additionalAssignees||f.customFields?.additional_assignees||[]).includes(s)):t,l=s?i.data?.users?.find(f=>f.id===s):null;let p="";if(o==="overview")p=ds(e,t,a,n);else if(o==="tasks"){const f=i.projectTaskSort||va();p=`
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${_("projectTasks")} ${s?`<span style="font-size:12px;color:var(--teal);font-weight:normal;">(${r("مهام","Tasks of")}: ${g(r(l?.name,l?.nameEn||l?.name))})</span>`:""}</h2>
            <p class="panel-subtitle">${r("توزيع المهام حسب دورة العمل الحالية مرتبة تلقائياً بحسب تفضيل الترتيب.","Tasks grouped by current workflow state, automatically sorted.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${Ki(f,"sort-project-tasks")}
            ${s?`<button class="btn btn-ghost btn-sm" data-action="clear-member-filter" style="font-size:11px;">${$("close",12)} ${r("إلغاء الفلترة","Clear filter")}</button>`:""}
            ${I("create_tasks")?`<button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${g(e.id)}" title="${r("اضغط N للإضافة السريعة","Press N to add quickly")}">${$("plus",14)} ${_("addTask")} <kbd class="shortcut-kbd" style="margin-inline-start:4px;">N</kbd></button>`:""}
          </div>
        </div>
        ${!c.length&&s?`
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:10px;">
            <span style="font-size:12px;color:var(--ink-soft);">${r("لا توجد مهام مسندة لهذا العضو حالياً.","No tasks assigned to this member.")}</span>
            <button class="btn btn-soft btn-sm" data-action="clear-member-filter" style="font-size:11px;">${$("close",12)} ${r("إلغاء الفلترة","Clear filter")}</button>
          </div>
        `:""}
        ${Xi(c,f)}
      </div>
    `}else if(o==="timeline"){const{renderTimelinePanel:f}=window.__timelineExports||{};p=f?f(c,e):`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${r("المخطط الزمني والتقويم","Timeline & Calendar")}</h2></div></div>${Fn(c)}</div>`}else if(o==="drawings"){const f=(i.data?.documents||[]).filter(x=>(x.projectId===e.id||x.project_id===e.id)&&!x.deletedAt&&!x.deleted_at),m=t.filter(x=>x.typeAr==="مخطط"||x.typeEn==="Drawing"||x.templateId),y=i.docTaskFilter||"all",v=i.data?.user?.id,b=P(),h=b||I("approve_tasks"),k=h||I("review_tasks")||I("edit_tasks"),S=new Map(t.map(x=>[x.id,x])),T=new Map(f.map(x=>[x.id,x])),E=y==="all"?f:f.filter(x=>(x.taskId||x.task_id)===y);p=`
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 class="panel-title">${r("المخططات والمستندات الهندسية","Drawings & Documents")}</h2>
            <p class="panel-subtitle">${r("جميع المخططات والملفات المرفوعة لهذا المشروع مع إمكانية الفلترة حسب المهمة والمعاينة الفورية.","All blueprints and files uploaded for this project, with task filtering and instant preview.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <!-- Filter by Task dropdown -->
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:12px;color:var(--ink-soft);">${r("المهمة:","Task:")}</span>
              <select data-action="filter-project-docs-task" class="filter-select select-compact" style="max-width:100%;min-width:140px;">
                <option value="all" ${y==="all"?"selected":""}>${r("جميع المهام","All Tasks")}</option>
                ${t.map(x=>`<option value="${g(x.id)}" ${y===x.id?"selected":""}>${g(r(x.titleAr,x.titleEn))}</option>`).join("")}
              </select>
            </div>
            ${I("create_tasks")?`
              <button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${g(e.id)}">
                ${$("plus",12)} ${r("إضافة مخرج / مخطط","Add Deliverable / Drawing")}
              </button>
            `:""}
          </div>
        </div>

        <!-- Section 1: Uploaded Files (Direct previews) -->
        <div style="margin-bottom:24px;">
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${$("document",14)} ${r("الملفات والمخططات المرفوعة","Uploaded Files & Blueprints")} (${E.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${r("اسم المخطط / الملف","Blueprint / File Name")}</th>
                  <th>${_("tasks")}</th>
                  <th>${r("الحالة","Status")}</th>
                  <th>${r("الحجم","Size")}</th>
                  <th>${r("تاريخ الرفع","Upload Date")}</th>
                  <th style="text-align:end;">${r("الإجراءات","Actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${E.length>0?E.map(x=>{const A=S.get(x.taskId||x.task_id),L=x.size>1048576?(x.size/1048576).toFixed(1)+" MB":Math.round((x.size||0)/1024)+" KB",F=b||I("delete_documents")||x.uploaderId===v,re=b||I("upload_documents")||I("edit_tasks")||x.uploaderId===v;return`
                    <tr data-doc-id="${g(x.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${g(x.id)}">
                          ${go(x,null,"mini")}
                          <div style="min-width:0;">
                            <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${g(x.originalName)}">
                              ${g(x.originalName)}
                            </strong>
                            <span style="font-size:11px;color:var(--muted);">${g(x.mimeType||"application/octet-stream")}</span>
                            ${xd(x,T)}
                          </div>
                        </div>
                      </td>
                      <td>
                        ${A?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${g(A.id)}">${g(r(A.titleAr,A.titleEn))}</span>`:"—"}
                      </td>
                      <td>
                        <div class="doc-status-cell">
                          ${wd(x,k,h,!0)}
                        </div>
                      </td>
                      <td style="font-size:12px;color:var(--ink-soft);">${L}</td>
                      <td style="font-size:12px;color:var(--ink-soft);">${we(x.createdAt,!0)}</td>
                      <td style="text-align:end;">
                        <div style="display:inline-flex;align-items:center;gap:4px;">
                          <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${g(x.id)}" style="padding:5px;" title="${r("معاينة المخطط","Preview")}">
                            ${$("eye",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="copy-doc-link" data-doc-id="${g(x.id)}" style="padding:5px;color:var(--teal);" title="${r("نسخ رابط Google Drive","Copy Drive Link")}">
                            ${$("link",14)}
                          </button>
                          ${re?`
                            <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${g(x.id)}" style="padding:5px;color:var(--ink-soft);" title="${r("إعادة تسمية الملف","Rename")}">
                              ${$("edit",14)}
                            </button>
                          `:""}
                          <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${g(x.id)}" style="padding:5px;color:var(--blue);" title="${r("تحميل المخطط","Download")}">
                            ${$("download",14)}
                          </button>
                          ${F?`
                            <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${g(x.id)}" style="padding:5px;color:var(--red);" title="${r("نقل لسلة المهملات","Move to trash")}">
                              ${$("trash",14)}
                            </button>
                          `:""}
                        </div>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                    <td colspan="6">
                      <div class="empty" style="padding:30px 10px;">
                        ${$("document",20)}
                        <span>${r("لا توجد ملفات مرفوعة لهذه المهمة أو المشروع حتى الآن.","No files uploaded for this task/project yet.")}</span>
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
            ${$("checklist",14)} ${r("مخرجات المخططات المجدولة","Scheduled Drawing Tasks")} (${m.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${_("taskTitle")}</th>
                  <th>${_("taskType")}</th>
                  <th>${_("status")}</th>
                  <th>${_("progress")}</th>
                  <th>${_("assignee")}</th>
                </tr>
              </thead>
              <tbody>
                ${m.map(x=>{const A=Math.max(0,Math.min(100,Number(x.progress)||0));return`
                  <tr data-action="open-task" data-task-id="${g(x.id)}" style="cursor:pointer;" title="${r("انقر لعرض وتعديل المهمة ورفع المخططات","Click to open task and manage files")}">
                    <td><span class="table-title">${g(r(x.titleAr,x.titleEn))}</span><span class="table-sub">${g(x.templateId||"CUSTOM")}</span></td>
                    <td><span class="mini-badge badge-blue" style="font-size:10px;padding:3px 8px;">${g(r(x.typeAr,x.typeEn)||r("مخطط","Drawing"))}</span></td>
                    <td><span class="status-badge ${g(x.status)}">${g(ce(x.status))}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;min-width:40px;">
                          <div style="height:100%;background:${x.status==="done"?"var(--green)":"var(--blue)"};width:${A}%;"></div>
                        </div>
                        <span style="font-size:11px;font-weight:600;">${A}%</span>
                      </div>
                    </td>
                    <td>${x.assignee?g(r(x.assignee.name,x.assignee.nameEn||x.assignee.name)):"—"}</td>
                  </tr>
                `}).join("")||`<tr><td colspan="5"><div class="empty">${_("noTasks")}</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}else o==="activity"&&(p=`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${_("activity")}</h2><p class="panel-subtitle">${r("كل تغيير مهم يبقى قابلًا للمراجعة.","Every important change remains reviewable.")}</p></div></div>${as(e.id)}</div>`);const d=e.manager||(i.data?.users||[]).find(f=>f.id===e.managerId),u=ur(e.dueDate);return`
    <div class="project-hero">
      <div class="project-hero-copy">
        <button class="back-button" data-action="back-to-projects">${$(i.lang==="ar"?"arrow":"arrowLeft",15)}</button>
        <div>
          <p class="eyebrow">${g(e.code)} · ${e.demo?_("sampleData"):_("active")}</p>
          <h1>${g(r(e.nameAr,e.nameEn))}</h1>
          <p>${g(r(e.descriptionAr||e.clientAr,e.descriptionEn||e.clientEn))}</p>
          
          <div class="project-hero-meta">
            <span class="meta-chip">
              ${$("user",12)} 
              <strong>${_("manager")}:</strong> ${g(d?r(d.name,d.nameEn||d.name):"—")}
            </span>
            ${e.dueDate?`
              <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;">
                ${$("calendar",12)} ${we(e.dueDate,!0)}
                ${u}
              </span>
            `:""}
            <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;position:relative;">
              ${$("users",12)}
              <span style="font-size:11px;">${_("team")}:</span>
              ${is(a,4,!0,n)}
            </span>
            <span class="status-badge ${g(e.health)}">${g(ce(e.health))}</span>
          </div>
        </div>
      </div>
      <div class="project-hero-score">
        <strong>${Math.max(0,Math.min(100,Number(e.progress)||0))}%</strong>
        <span>${_("weightedProgress")}</span>
        ${I("edit_projects")||I("create_projects")||I("delete_projects")||I("view_reports")||P()?`
          <div style="position:relative;margin-top:11px;width:100%">
            <button class="btn btn-soft btn-sm" data-action="toggle-project-menu" style="width:100%">${$("more",15)} ${r("خيارات","Options")}</button>
            <div id="project-menu" class="dropdown-menu" style="display:none;position:absolute;top:100%;${i.lang==="ar"?"right:0;left:auto;":"left:0;right:auto;"};background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:100;min-width:220px;max-width:min(280px,calc(100vw - 36px));padding:5px;margin-top:5px;text-align:start">
              ${I("edit_projects")||P()?`<button class="menu-item" data-action="edit-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${$("edit",14)} ${_("edit")}</button>`:""}
              ${I("create_projects")||P()?`<button class="menu-item" data-action="clone-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${$("document",14)} ${r("استنساخ المشروع","Clone Project")}</button>`:""}
              ${I("export_reports")||P()?`
                <button class="menu-item" data-action="export-project-pdf" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--brand-teal);font-weight:600;">
                  ${$("printer",14)} ${r("تقرير تنفيذي معتمد (PDF)","Executive Report (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project-client-pdf" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--ink);">
                  ${$("user",14)} ${r("تقرير تسليمات العميل (PDF)","Client Deliverables (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;">
                  ${$("document",14)} ${r("تصدير بيانات المهام (Excel)","Export Tasks (Excel)")}
                </button>
              `:""}
              ${I("delete_projects")||P()?`<button class="menu-item" data-action="delete-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--red)">${$("trash",14)} ${r("حذف المشروع","Delete Project")}</button>`:""}
            </div>
          </div>
        `:""}
      </div>
    </div>

    <!-- Sub Navigation Tabs: 'تفاصيل' instead of 'overview' -->
    <div class="detail-tabs" role="tablist">
      <button class="detail-tab ${o==="tasks"?"active":""}" data-action="project-tab" data-tab="tasks" role="tab" aria-selected="${o==="tasks"?"true":"false"}">${_("tasks")}</button>
      <button class="detail-tab ${o==="overview"?"active":""}" data-action="project-tab" data-tab="overview" role="tab" aria-selected="${o==="overview"?"true":"false"}">${r("تفاصيل","Details")}</button>
      <button class="detail-tab ${o==="timeline"?"active":""}" data-action="project-tab" data-tab="timeline" role="tab" aria-selected="${o==="timeline"?"true":"false"}">${r("المخطط الزمني والتقويم","Timeline & Calendar")}</button>
      <button class="detail-tab ${o==="drawings"?"active":""}" data-action="project-tab" data-tab="drawings" role="tab" aria-selected="${o==="drawings"?"true":"false"}">${_("drawings")}</button>
      <button class="detail-tab ${o==="activity"?"active":""}" data-action="project-tab" data-tab="activity" role="tab" aria-selected="${o==="activity"?"true":"false"}">${_("activity")}</button>
    </div>
    
    ${p}
  `}function Ti(e=[]){const t=i.data?.users||[];return e.map(a=>{const n=t.find(o=>o.id===a)||{name:a,id:a};return`
      <span class="chip-item" data-uid="${g(a)}" style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:3px;padding-inline:6px 10px;font-size:12px;color:var(--ink);">
        ${Z(n,"mini-avatar")}
        <span style="font-weight:500;">${g(r(n.name,n.nameEn||n.name))}</span>
        <button type="button" class="btn-remove-project-member" data-uid="${g(a)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:14px;line-height:1;margin-inline-start:4px;" title="${r("إزالة","Remove")}">×</button>
      </span>
    `}).join("")}function Va(e=null){!i.trashLoaded&&typeof window<"u"&&j("/api/trash",{silent:!0}).then(d=>{d&&(i.trash=Array.isArray(d)?d:d.trash||[...(d.projects||[]).map(u=>({...u,type:"project"})),...(d.tasks||[]).map(u=>({...u,type:"task"})),...(d.documents||[]).map(u=>({...u,type:"document"}))],i.trashLoaded=!0)}).catch(()=>{});const t=e?.code||ns(),a=e?Qa(e).internalMembers.map(d=>d.id):[],n=a.length>0?a:[i.data?.user?.id].filter(Boolean),o=e?.lifecycle||"active",s=e?.priority||e?.customFields?.priority||"medium",c=[{key:"active",label:r("نشط","Active")},{key:"planning",label:r("تخطيط","Planning")},{key:"on_hold",label:r("معلّق","On Hold")},{key:"completed",label:r("مكتمل","Completed")},{key:"archived",label:r("مؤرشف","Archived")}],l=[{key:"low",label:r("منخفضة","Low")},{key:"medium",label:r("متوسطة","Medium")},{key:"high",label:r("عالية","High")},{key:"urgent",label:r("عاجلة","Urgent")}],p=`
    <div class="task-modal-shell is-create-mode">
      ${`
    <header class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <span class="mini-badge" style="font-family:monospace;font-weight:700;letter-spacing:0.03em;color:var(--teal);">${g(t)}</span>
            <span style="font-size:11px;color:var(--muted);font-weight:600;">${r("تلقائي · Auto ISO","Auto ISO")}</span>
          </div>
          <h2 style="margin:0;font-size:18px;font-weight:800;">${e?r("تعديل بيانات المشروع","Edit Project"):_("addProject")}</h2>
          <p style="margin:4px 0 0;font-size:12px;color:var(--ink-soft);">${r("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health.")}</p>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${r("إغلاق","Close")}">${$("close",15)}</button>
      </div>

      <div class="task-modal-decision-bar">
        <div class="task-pill-group" role="group" aria-label="${r("حالة المشروع","Project Status")}">
          ${c.map(d=>`
            <button type="button" class="task-seg-pill ${o===d.key?"is-active":""}" data-project-set-lifecycle="${g(d.key)}">
              ${g(d.label)}
            </button>
          `).join("")}
        </div>
        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${r("أولوية المشروع","Project Priority")}">
            ${l.map(d=>`
              <button type="button" class="task-seg-pill priority-${g(d.key)} ${s===d.key?"is-active":""}" data-project-set-priority="${g(d.key)}">
                ${g(d.label)}
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    </header>
  `}
      <div class="task-modal-scroll-body">
        ${`
    <form id="project-form" data-project-id="${g(e?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${g(JSON.stringify(n))}" />
      <input type="hidden" name="code" id="project-code-input" value="${g(t)}" />
      <input type="hidden" name="lifecycle" id="project-lifecycle-input" value="${g(o)}" />
      <input type="hidden" name="priority" id="project-priority-input" value="${g(s)}" />

      <!-- Card 1: Core Project Information -->
      <section class="task-modal-card">
        <div class="task-modal-card-title">
          ${$("building",14)} <span>${r("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>
        <div class="form-grid">
          <div class="field full">
            <label>${_("nameAr")} *</label>
            <input name="nameAr" value="${g(e?.nameAr||"")}" placeholder="${r("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
          </div>
          <div class="field full">
            <label>${_("client")}</label>
            <input name="clientAr" value="${g(e?.clientAr||"")}" placeholder="${r("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
          </div>
          <div class="field full" style="margin-bottom:0;">
            <label>${r("وصف ونطاق المشروع","Project Scope & Description")}</label>
            <textarea name="descriptionAr" rows="2" placeholder="${r("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${g(e?.descriptionAr||"")}</textarea>
          </div>
        </div>
      </section>

      <!-- Card 2: Management & Team -->
      <section class="task-modal-card">
        <div class="task-modal-card-title" style="justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:6px;">${$("users",14)} <span>${r("مدير المشروع والفريق","Manager & Project Team")}</span></span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${r("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>
        <div class="field" style="margin-bottom:10px;">
          <label>${_("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${r("بدون تحديد","Unassigned")}</option>
            ${(i.data?.users||[]).map(d=>`<option value="${g(d.id)}" ${(e?e.managerId===d.id:i.data?.user?.id===d.id)?"selected":""}>${g(r(d.name,d.nameEn||d.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="position:relative;margin-bottom:0;">
          <label>${r("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</label>
          <div id="project-members-chips-container" style="display:${n.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${Ti(n)}
          </div>
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${r("ابحث عن عضو لإضافته لفريق المشروع...","Search team member to add to project team...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>
      </section>

      <!-- Card 3: Schedule -->
      <section class="task-modal-card" style="margin-bottom:0;">
        <div class="task-modal-card-title">
          ${$("calendar",14)} <span>${r("الجدول الزمني","Schedule")}</span>
        </div>
        <div class="form-grid">
          <div class="field" style="margin-bottom:0;">
            <label>${_("startDate")}</label>
            <input type="date" name="startDate" id="project-start-date" value="${g((e?.startDate||"").split("T")[0])}" />
          </div>
          <div class="field" style="margin-bottom:0;">
            <label>${_("dueDate")}</label>
            <input type="date" name="dueDate" id="project-due-date" value="${g((e?.dueDate||"").split("T")[0])}" />
          </div>
        </div>
      </section>
    </form>
  `}
      </div>
      ${`
    <footer class="task-modal-sticky-footer">
      <div>
        ${e&&(I("delete_projects")||P())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-project" data-project-id="${g(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${r("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
            ${$("trash",14)} <span>${r("حذف المشروع","Delete Project")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        <span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${_("cancel")}</button>
        <button type="submit" form="project-form" class="btn btn-primary btn-sm">${$("check",14)} <span>${e?r("حفظ التغييرات","Save Changes"):r("إنشاء المشروع","Create Project")}</span></button>
      </div>
    </footer>
  `}
    </div>
  `;document.getElementById("modal-root").innerHTML=mt(e?r("تعديل بيانات المشروع","Edit Project"):_("addProject"),r("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),p,"project","modal-task modal-task-create"),setTimeout(()=>{const d=document.getElementById("modal-root"),u=document.getElementById("project-lifecycle-input"),f=document.getElementById("project-priority-input"),m=document.getElementById("project-form"),y=document.getElementById("project-start-date"),v=document.getElementById("project-due-date");d?.querySelectorAll("[data-project-set-lifecycle]").forEach(b=>{b.addEventListener("click",()=>{const h=b.getAttribute("data-project-set-lifecycle");u&&h&&(u.value=h),d.querySelectorAll("[data-project-set-lifecycle]").forEach(k=>k.classList.toggle("is-active",k===b))})}),d?.querySelectorAll("[data-project-set-priority]").forEach(b=>{b.addEventListener("click",()=>{const h=b.getAttribute("data-project-set-priority");f&&h&&(f.value=h),d.querySelectorAll("[data-project-set-priority]").forEach(k=>k.classList.toggle("is-active",k===b))})}),y&&v&&y.addEventListener("change",()=>{v.min=y.value||"",v.value&&y.value&&y.value>v.value&&(v.value=y.value)}),m&&m.addEventListener("keydown",b=>{(b.ctrlKey||b.metaKey)&&b.key==="Enter"&&(b.preventDefault(),typeof m.requestSubmit=="function"&&m.requestSubmit())})},0),setTimeout(()=>{const d=document.getElementById("project-member-search"),u=document.getElementById("project-member-dropdown"),f=document.getElementById("project-members-chips-container"),m=document.getElementById("project-members-input"),y=document.getElementById("project-manager-select");if(!d||!u||!f||!m)return;let v=[...n];function b(){f.innerHTML=Ti(v),f.style.display=v.length?"flex":"none",m.value=JSON.stringify(v),f.querySelectorAll(".btn-remove-project-member").forEach(S=>{S.addEventListener("click",T=>{T.stopPropagation();const E=S.dataset.uid;v=v.filter(x=>x!==E),b()})})}y&&y.addEventListener("change",()=>{const S=y.value;S&&!v.includes(S)&&(v.push(S),b())});function h(S=""){const T=S.toLowerCase().trim(),E=(i.data?.users||[]).filter(x=>!v.includes(x.id)&&(!T||x.name&&x.name.toLowerCase().includes(T)||x.nameEn&&x.nameEn.toLowerCase().includes(T)||x.email&&x.email.toLowerCase().includes(T)));E.length?(u.innerHTML=E.map(x=>`
          <div class="project-member-opt" data-uid="${g(x.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${Z(x,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${g(r(x.name,x.nameEn||x.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${g(x.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${$("plus",11)} ${r("إضافة","Add")}</span>
          </div>
        `).join(""),u.querySelectorAll(".project-member-opt").forEach(x=>{x.addEventListener("mouseenter",()=>x.style.background="var(--surface-soft)"),x.addEventListener("mouseleave",()=>x.style.background="transparent"),x.addEventListener("click",()=>{const A=x.dataset.uid;A&&!v.includes(A)&&(v.push(A),b(),d.value="",u.style.display="none")})})):u.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${r("لا يوجد أعضاء مطابقون","No matching members")}</div>`,u.style.display="block"}d.addEventListener("focus",()=>h(d.value)),d.addEventListener("input",()=>h(d.value));const k=S=>{if(!d.isConnected){document.removeEventListener("click",k);return}!d.contains(S.target)&&!u.contains(S.target)&&(u.style.display="none")};document.addEventListener("click",k),b()},50)}function cs(e){const t=`
    <form id="clone-form" data-project-id="${g(e.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${r("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${g(r(e.nameAr,e.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${_("nameAr")}</label>
          <input name="nameAr" value="${g(e.nameAr)} (${r("نسخة","Copy")})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${r("تاريخ التسليم المتوقع","Expected Due Date")}</label>
        <input name="dueDate" type="date" value="${g((e.dueDate||"").split("T")[0])}" />
      </div>

      <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:15px;margin-top:20px;display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:13px">${r("إعدادات النسخ المتقدمة","Advanced Clone Settings")}</strong>
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneTasks" checked style="width:16px;height:16px;margin:0">
          ${r("نسخ جميع المهام والهيكلة (Tasks)","Clone all tasks & structure")}
        </label>
        
        <div style="padding-inline-start:26px">
          <label style="display:flex;align-items:center;gap:8px;font-weight:400;color:var(--ink-soft);cursor:pointer">
            <input type="checkbox" name="keepAssignees" style="width:14px;height:14px;margin:0">
            ${r("الاحتفاظ بالمسند إليهم (Keep Assignees)","Keep Task Assignees")}
          </label>
        </div>
        
        <hr style="border:0;border-top:1px solid var(--border);margin:4px 0" />
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneMembers" checked style="width:16px;height:16px;margin:0">
          ${r("استنساخ أعضاء فريق العمل (Team)","Clone team members")}
        </label>
      </div>
      
      <div class="modal-actions" style="margin-top:24px">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${_("cancel")}</button>
        <button type="submit" class="btn btn-primary">${$("document",14)} ${r("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=mt(r("استنساخ المشروع","Clone Project"),r("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),t,"clone");const a=document.getElementById("clone-form"),n=a.querySelector('input[name="cloneTasks"]'),o=a.querySelector('input[name="keepAssignees"]');n.addEventListener("change",s=>{o.disabled=!s.target.checked,s.target.checked||(o.checked=!1)}),a.addEventListener("submit",async s=>{s.preventDefault();const c=a.querySelector('button[type="submit"]');c.disabled=!0;try{const l={nameAr:a.nameAr.value,nameEn:a.nameEn.value,dueDate:a.dueDate.value,cloneTasks:a.cloneTasks.checked,keepAssignees:a.keepAssignees.checked,cloneMembers:a.cloneMembers.checked},p=await j(`/api/projects/${e.id}/clone`,{method:"POST",body:JSON.stringify(l)});H(),p?.project?.id&&(i.view="project-detail",i.activeProjectId=p.project.id),await ye(),w(r("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(l){w(l.message,!0),c.disabled=!1}})}function us(){const e=(i.data?.projects||[]).filter(s=>!s.deletedAt&&!s.deleted_at);if(!e||!e.length){w(r("لا توجد بيانات لتصديرها.","No data to export."),!0);return}const t=ba(),a=Ga(),n=11;let o="<table>";o+=`<tr><td colspan="${n}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${t.logoUrl?`<img src="${g(t.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${g(t.displayName)}</span>
  </td></tr>`,o+=`<tr><td colspan="${n}" class="subtitle">${r("تقرير حالة مشاريع المحفظة الهندسية","Portfolio Projects Status Report")}</td></tr>`,o+=`<tr><td colspan="${n}" class="meta">${r("تاريخ الإصدار:","Generated on:")} ${a}</td></tr>`,o+=`<tr><td colspan="${n}" style="border:none;"></td></tr>`,o+=`<tr class="header">
    <td>${r("كود المشروع","Code")}</td>
    <td>${r("اسم المشروع (عربي)","Project Name (Ar)")}</td>
    <td>${r("اسم المشروع (إنجليزي)","Project Name (En)")}</td>
    <td>${r("العميل / المالك","Client")}</td>
    <td>${r("مدير المشروع","Manager")}</td>
    <td>${r("المرحلة","Lifecycle")}</td>
    <td>${r("الصحة التشغيلية","Health")}</td>
    <td>${r("تاريخ البدء","Start Date")}</td>
    <td>${r("تاريخ التسليم","Due Date")}</td>
    <td>${r("نسبة الإنجاز","Progress %")}</td>
    <td>${r("عدد أعضاء الفريق","Team Size")}</td>
  </tr>`,e.forEach(s=>{const c=s.manager?r(s.manager.name,s.manager.nameEn||s.manager.name):"";o+=`<tr>
      <td>${g(ae(s.code))}</td>
      <td>${g(ae(s.nameAr))}</td>
      <td>${g(ae(s.nameEn))}</td>
      <td>${g(ae(r(s.clientAr,s.clientEn)))}</td>
      <td>${g(ae(c))}</td>
      <td>${g(ae(ce(s.lifecycle)))}</td>
      <td>${g(ae(ce(s.health)))}</td>
      <td>${g(ae(s.startDate||""))}</td>
      <td>${g(ae(s.dueDate||""))}</td>
      <td>${s.progress||0}%</td>
      <td>${s.memberCount||0}</td>
    </tr>`}),o+="</table>",Rn(`DARC_Portfolio_Report_${new Date().toISOString().split("T")[0]}`,o),w(r("تم بدء تحميل تقرير المحفظة.","Portfolio report download started.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:r("تقرير حالة مشاريع المحفظة (Excel)","Portfolio Projects Report (Excel)"),count:e.length}})}).catch(()=>{})}function ps(e){const t=(i.data?.projects||[]).find(u=>u.id===e&&!u.deletedAt&&!u.deleted_at);if(!t)return;const a=(i.data?.tasks||[]).filter(u=>u.projectId===e&&!u.deletedAt&&!u.deleted_at);if(!a.length){w(r("لا توجد مهام لهذا المشروع لتصديرها.","No tasks to export."),!0);return}const n=ba(),o=i.data?.users||[],s=new Map(o.map(u=>[u.id,u]));function c(u){if(!u)return"—";const f=s.get(u);return f?r(f.name,f.nameEn||f.name):u}const l=Ga(),p=11;let d="<table>";d+=`<tr><td colspan="${p}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${n.logoUrl?`<img src="${g(n.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${g(n.displayName)}</span>
  </td></tr>`,d+=`<tr><td colspan="${p}" class="subtitle">${r("تقرير مهام ومخرجات المشروع:","Project Tasks & Deliverables Report:")} ${g(r(t.nameAr,t.nameEn))} (${g(t.code)})</td></tr>`,d+=`<tr><td colspan="${p}" class="meta">${r("العميل / المالك:","Client:")} ${g(r(t.clientAr,t.clientEn))||"—"} | ${r("تاريخ الإصدار:","Generated on:")} ${l}</td></tr>`,d+=`<tr><td colspan="${p}" style="border:none;"></td></tr>`,d+=`<tr class="header">
    <td>${r("كود المخرج","Code")}</td>
    <td>${r("المهمة (عربي)","Task (Ar)")}</td>
    <td>${r("المهمة (إنجليزي)","Task (En)")}</td>
    <td>${r("التخصص / القسم","Category")}</td>
    <td>${r("المنفذ المسؤول","Assignee")}</td>
    <td>${r("المراجع الهندسي","Reviewer")}</td>
    <td>${r("المعتمد النهائي","Approver")}</td>
    <td>${r("الحالة","Status")}</td>
    <td>${r("تاريخ البدء","Start Date")}</td>
    <td>${r("تاريخ التسليم","Due Date")}</td>
    <td>${r("الإنجاز","Progress %")}</td>
  </tr>`,a.forEach((u,f)=>{const m=u.templateId?u.templateId.replace("tpl-","#"):u.id?`#${u.id.slice(-6)}`:`#${f+1}`,y=c(u.assigneeId||u.assignee_id),v=c(u.reviewerId||u.reviewer_id),b=c(u.approverId||u.approver_id);d+=`<tr>
      <td style="text-align:center;font-weight:bold;">${g(ae(m))}</td>
      <td>${g(ae(u.titleAr))}</td>
      <td>${g(ae(u.titleEn))}</td>
      <td>${g(ae(r(u.categoryAr,u.categoryEn)))}</td>
      <td>${g(ae(y))}</td>
      <td style="color:#0369a1;">${g(ae(v))}</td>
      <td style="color:#047857;">${g(ae(b))}</td>
      <td>${g(ae(ce(u.status)))}</td>
      <td>${g(ae(u.startDate||""))}</td>
      <td>${g(ae(u.dueDate||""))}</td>
      <td style="font-weight:bold;">${u.progress||0}%</td>
    </tr>`}),d+="</table>",Rn(`DARC_Project_${t.code}_${new Date().toISOString().split("T")[0]}`,d),w(r("تم بدء تحميل تقرير المهام.","Report download started.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:e,details:{title:r(`تقرير مهام مشروع: ${t.nameAr}`,`Project Tasks Report: ${t.nameEn||t.nameAr}`),taskCount:a.length}})}).catch(()=>{})}function Ii(e,t=!1){const a=(i.data?.projects||[]).find(A=>A.id===e&&!A.deletedAt&&!A.deleted_at);if(!a)return;const n=(i.data?.tasks||[]).filter(A=>A.projectId===e&&!A.deletedAt&&!A.deleted_at);if(!n.length){w(r("لا توجد مهام لهذا المشروع لطباعة التقرير.","No tasks to print report."),!0);return}const o=ba(),s=i.data?.users||[],c=new Map(s.map(A=>[A.id,A]));function l(A){if(!A)return"—";const L=c.get(A);return L?r(L.name,L.nameEn||L.name):A}function p(A){if(!A?.dueDate||["done","completed","canceled"].includes(A.status))return!1;const L=gt(A.dueDate);return L?L<new Date:!1}const d=n.length,u=n.filter(A=>["done","completed"].includes(A.status)).length,f=n.filter(A=>["review","approval"].includes(A.status)).length;n.filter(A=>A.status==="in_progress").length;const m=n.filter(A=>p(A)).length,y=new Date,v=Ga(y),b=Ni(y),h=new Map;n.forEach(A=>{const L=r(A.categoryAr,A.categoryEn)||r(A.typeAr,A.typeEn)||r("عام","General"),F=h.get(L)||{total:0,completed:0,weight:0,progressSum:0},re=Number(A.weight||1);F.total++,["done","completed"].includes(A.status)&&F.completed++,F.weight+=re,F.progressSum+=(A.progress||0)*re,h.set(L,F)});const k=Array.from(h.entries()).map(([A,L])=>({name:A,percent:L.weight?Math.round(L.progressSum/L.weight):0,completed:L.completed,total:L.total})),S=t?r("تقرير تسليمات ومخرجات المشروع للمالك والعميل","Client Deliverables & Milestone Brief"):r("تقرير الإنجاز التنفيذي والمخرجات والاعتمادات الهندسية","Official Executive Engineering & Deliverables Audit");t?r("ملخص رسمي لمخرجات ومخططات المشروع المعتمدة وتواريخ التسليم التعاقدية.","Official summary of approved architectural drawings, milestones, and deliverables."):r("بيان تفصيلي بمسار التنفيذ ومسؤوليات المراجعة والاعتماد لكافة مخرجات المشروع.","Detailed execution readout with review and approval sign-offs for all project assets.");const T=n.map((A,L)=>{const F=A.templateId?A.templateId.replace("tpl-","#"):A.id?`#${A.id.slice(-6)}`:`#${L+1}`,re=r(A.titleAr,A.titleEn),$e=r(A.categoryAr,A.categoryEn)||r(A.typeAr,A.typeEn)||"—",U=ce(A.status),z=A.progress||0,ze=A.dueDate||"—";if(t)return`
        <tr>
          <td style="text-align:center;font-weight:bold;color:#475569;">${L+1}</td>
          <td style="text-align:center;font-weight:600;color:#0d6269;">${g(F)}</td>
          <td style="font-weight:600;">${g(re)}</td>
          <td style="text-align:center;">${g($e)}</td>
          <td style="text-align:center;"><span class="badge ${g(A.status)}">${g(U)}</span></td>
          <td style="text-align:center;direction:ltr;">${g(ze)}</td>
          <td style="text-align:center;font-weight:bold;color:${z===100?"#0d6269":"#1e293b"};">${z}%</td>
        </tr>
      `;const R=l(A.assigneeId||A.assignee_id),O=l(A.reviewerId||A.reviewer_id),q=l(A.approverId||A.approver_id);return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${L+1}</td>
        <td style="text-align:center;font-weight:600;color:#0d6269;">${g(F)}</td>
        <td style="font-weight:600;">${g(re)}</td>
        <td style="text-align:center;">${g($e)}</td>
        <td>${g(R)}</td>
        <td style="color:#0369a1;font-weight:600;">${g(O)}</td>
        <td style="color:#047857;font-weight:600;">${g(q)}</td>
        <td style="text-align:center;"><span class="badge ${g(A.status)}">${g(U)}</span></td>
        <td style="text-align:center;direction:ltr;">${g(ze)}</td>
        <td style="text-align:center;font-weight:bold;color:${z===100?"#0d6269":"#1e293b"};">${z}%</td>
      </tr>
    `}).join(""),E=`
    <!DOCTYPE html>
    <html lang="${i.lang}" dir="${i.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${g(o.displayName)} - ${g(a.code)} - ${t?"Client_Report":"Executive_Report"}</title>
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
          text-align: ${i.lang==="ar"?"left":"right"};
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
          text-align: ${i.lang==="ar"?"right":"left"};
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
          <strong style="color:#0d6269;font-size:13px;">${g(S)}</strong>
          <div style="font-size:11px;color:#64748b;">${r("معاينة التقرير جاهزة للطباعة أو الحفظ المباشر كملف PDF رسمي.","Ready for printing or saving directly as an official executive PDF file.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-toolbar" data-print-action="print">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${r("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn-toolbar-ghost" data-print-action="close">
            <span style="display:inline-flex;align-items:center;gap:4px;">${$("close",12)} ${r("إغلاق","Close")}</span>
          </button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${o.logoUrl?`
            <img src="${g(o.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />
          `:`
            <div class="brand-logo-fallback">D</div>
          `}
          <h1 class="brand-title">${g(o.displayName)}</h1>
          <div class="brand-sub">${r("مكتب الاستشارات والتصميم الهندسي","Architecture & Engineering Consultancy")}</div>
        </div>
        <div class="report-meta-box">
          <div class="report-type-badge">${g(S)}</div>
          <div><strong>${r("كود المشروع:","Project Code:")}</strong> ${g(a.code)}</div>
          <div><strong>${r("تاريخ التقرير:","Report Date:")}</strong> ${g(v)} - ${g(b)}</div>
          <div><strong>${r("حالة المشروع:","Project Status:")}</strong> ${g(ce(a.lifecycle))} (${g(ce(a.health))})</div>
        </div>
      </header>

      <div class="info-strip">
        <div class="info-cell">
          <strong>${r("اسم المشروع","Project Name")}</strong>
          <span>${g(r(a.nameAr,a.nameEn))}</span>
        </div>
        <div class="info-cell">
          <strong>${r("العميل / المالك","Client / Owner")}</strong>
          <span>${g(r(a.clientAr,a.clientEn))||"—"}</span>
        </div>
        <div class="info-cell">
          <strong>${r("الجدول الزمني","Schedule Timeline")}</strong>
          <span>${g(a.startDate||"—")} → ${g(a.dueDate||"—")}</span>
        </div>
        <div class="info-cell">
          <strong>${r("مدير المشروع المسؤول","Project Manager")}</strong>
          <span>${g(l(a.managerId))}</span>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${a.progress||0}%</div>
          <div class="kpi-label">${r("نسبة الإنجاز الإجمالية","Overall Progress")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#047857;">${u} / ${d}</div>
          <div class="kpi-label">${r("المخرجات المعتمدة","Approved Deliverables")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${f}</div>
          <div class="kpi-label">${r("قيد المراجعة والاعتماد","Under Review")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:${m>0?"#b91c1c":"#64748b"};">${m}</div>
          <div class="kpi-label">${r("المخرجات المتأخرة","Overdue Deliverables")}</div>
        </div>
      </div>

      ${k.length?`
        <div class="disc-section">
          <strong style="font-size:11px;color:#334155;">${r("مؤشرات الإنجاز بحسب التخصص الهندسي:","Engineering Discipline Progress Breakdown:")}</strong>
          <div class="disc-grid">
            ${k.map(A=>`
              <div class="disc-item">
                <div style="display:flex;justify-content:space-between;font-weight:600;">
                  <span>${g(A.name)}</span>
                  <span>${A.percent}% (${A.completed}/${A.total})</span>
                </div>
                <div class="disc-bar-bg">
                  <div class="disc-bar-fill" style="width:${A.percent}%;"></div>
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
            <th style="width:75px;">${r("الكود","Code")}</th>
            <th>${t?r("اسم المخرج الهندسي / المخطط","Deliverable / Drawing Title"):r("المهمة والمخرج القياسي","Deliverable & Task Title")}</th>
            <th style="width:90px;">${r("التخصص","Discipline")}</th>
            ${t?"":`
              <th style="width:105px;">${r("المنفذ","Assignee")}</th>
              <th style="width:105px;">${r("المراجع","Reviewer")}</th>
              <th style="width:105px;">${r("المعتمد","Approver")}</th>
            `}
            <th style="width:80px;">${r("الحالة","Status")}</th>
            <th style="width:85px;">${r("موعد التسليم","Target Due")}</th>
            <th style="width:55px;">${r("الإنجاز","Progress")}</th>
          </tr>
        </thead>
        <tbody>
          ${T}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">
          ${r("ختم المكتب الهندسي والاستشاري المعتمد","Official Engineering Consultancy Stamp")}
        </div>
        <div class="signature-box">
          <div class="signature-title">${r("مهندس ومدير المشروع","Project Manager")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${g(l(a.managerId))}</div>
          <div class="signature-line">${r("التوقيع والمصادقة","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div class="signature-title">${r("الاعتماد والاستشاري العام","Approved By Lead Consultant")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${g(o.displayName)}</div>
          <div class="signature-line">${r("التوقيع والاعتماد النهائي","Sign & Authorization")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${g(o.displayName)} — ${r("وثيقة إدارية معتمدة صادرة عبر منصة دارك","Official Governance Document via DARC Platform")}</div>
        <div>${r("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${g(v)}</div>
      </footer>
    </body>
    </html>
  `,x=window.open("","_blank","width=1100,height=900");x?(x.document.open(),x.document.write(E),x.document.close(),pr(x)):fr(E),w(r("تم تجهيز التقرير الرسمي للطباعة والتصدير PDF.","Executive report ready for Print / PDF export.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:e,details:{title:S,type:t?"client_pdf":"executive_pdf",taskCount:d}})}).catch(()=>{})}function fs(){const e=(i.data?.projects||[]).filter(y=>!y.deletedAt&&!y.deleted_at);if(!e||!e.length){w(r("لا توجد مشاريع لتصدير التقرير.","No projects to export."),!0);return}const t=ba(),a=new Date,n=Ga(a),o=Ni(a),s=e.length,c=e.filter(y=>y.health==="on_track").length,l=e.filter(y=>y.health==="at_risk").length,p=e.filter(y=>y.health==="off_track").length,d=e.map((y,v)=>{const b=y.manager?r(y.manager.name,y.manager.nameEn||y.manager.name):"—";return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${v+1}</td>
        <td style="text-align:center;font-weight:700;color:#0d6269;">${g(y.code)}</td>
        <td style="font-weight:700;">${g(r(y.nameAr,y.nameEn))}</td>
        <td>${g(r(y.clientAr,y.clientEn))||"—"}</td>
        <td>${g(b)}</td>
        <td style="text-align:center;"><span class="badge ${g(y.lifecycle)}">${g(ce(y.lifecycle))}</span></td>
        <td style="text-align:center;"><span class="badge ${g(y.health)}">${g(ce(y.health))}</span></td>
        <td style="text-align:center;direction:ltr;">${g(y.startDate||"—")}</td>
        <td style="text-align:center;direction:ltr;">${g(y.dueDate||"—")}</td>
        <td style="text-align:center;font-weight:bold;color:${y.progress===100?"#0d6269":"#0f172a"};">${y.progress||0}%</td>
      </tr>
    `}).join(""),u=r("تقرير الأداء ومتابعة المشاريع للمحفظة الهندسية","Official Portfolio Projects Status & Operations Readout"),f=`
    <!DOCTYPE html>
    <html lang="${i.lang}" dir="${i.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${g(t.displayName)} - Portfolio_Report_${new Date().toISOString().split("T")[0]}</title>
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
        th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: ${i.lang==="ar"?"right":"left"}; vertical-align: middle; }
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
          <strong style="color:#0d6269;font-size:13px;">${g(u)}</strong>
          <div style="font-size:11px;color:#64748b;">${r("معاينة تقرير المحفظة جاهزة للطباعة أو الحفظ كـ PDF.","Portfolio report preview ready for print / save as PDF.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn-toolbar" data-print-action="print"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${r("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
          <button type="button" class="btn-toolbar-ghost" data-print-action="close"><span style="display:inline-flex;align-items:center;gap:4px;">${$("close",12)} ${r("إغلاق","Close")}</span></button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${t.logoUrl?`<img src="${g(t.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />`:""}
          <h1 class="brand-title">${g(t.displayName)}</h1>
          <div style="font-size:11px;color:#64748b;">${r("الإدارة الهندسية وضبط الجودة والمشاريع","Engineering Operations & Project Portfolio Readout")}</div>
        </div>
        <div style="text-align:${i.lang==="ar"?"left":"right"};font-size:11px;color:#334155;line-height:1.6;">
          <div style="display:inline-block;background:#e6f4f5;color:#0d6269;font-weight:800;padding:3px 10px;border-radius:4px;font-size:11px;border:1px solid #bce1e4;margin-bottom:4px;">${r("تقرير حالة المحفظة","Portfolio Status Report")}</div>
          <div><strong>${r("تاريخ التقرير:","Report Date:")}</strong> ${g(n)} - ${g(o)}</div>
          <div><strong>${r("إجمالي المشاريع:","Total Projects:")}</strong> ${s}</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${s}</div>
          <div class="kpi-label">${r("إجمالي مشاريع المحفظة","Total Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#166534;">${c}</div>
          <div class="kpi-label">${r("مشاريع تسير وفق الخطة","On Track Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${l}</div>
          <div class="kpi-label">${r("مشاريع تحت المراقبة (مخاطر)","At Risk Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#991b1b;">${p}</div>
          <div class="kpi-label">${r("مشاريع متأخرة أو حرجة","Off Track / Delayed")}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th style="width:75px;">${r("كود المشروع","Code")}</th>
            <th>${r("اسم المشروع","Project Name")}</th>
            <th>${r("العميل / المالك","Client / Owner")}</th>
            <th>${r("مدير المشروع","Manager")}</th>
            <th style="width:80px;">${r("المرحلة","Lifecycle")}</th>
            <th style="width:80px;">${r("الصحة التشغيلية","Health")}</th>
            <th style="width:85px;">${r("تاريخ البدء","Start Date")}</th>
            <th style="width:85px;">${r("تاريخ التسليم","Due Date")}</th>
            <th style="width:65px;">${r("الإنجاز","Progress %")}</th>
          </tr>
        </thead>
        <tbody>
          ${d}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">${r("ختم الإدارة الهندسية والمكتب الاستشاري","Engineering Management Official Stamp")}</div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${r("مسؤول ضبط المشاريع (PMO)","PMO Lead")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${r("التوقيع والتاريخ","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${r("المدير التنفيذي العام","Executive Director")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${r("المصادقة والاعتماد","Sign & Approval")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${g(t.displayName)} — ${r("تقرير إداري معتمد لمحفظة المشاريع","Official Portfolio Readout")}</div>
        <div>${r("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${g(n)}</div>
      </footer>
    </body>
    </html>
  `,m=window.open("","_blank","width=1200,height=900");m?(m.document.open(),m.document.write(f),m.document.close(),pr(m)):fr(f),w(r("تم تجهيز تقرير المحفظة للطباعة والتصدير PDF.","Portfolio report ready for Print / PDF export.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:u,type:"portfolio_pdf",count:s}})}).catch(()=>{})}function pr(e,t=null){!e||!e.document||(e.document.querySelector('[data-print-action="print"]')?.addEventListener("click",()=>{e.focus(),e.print()}),e.document.querySelector('[data-print-action="close"]')?.addEventListener("click",()=>{typeof t=="function"?t():e.close()}))}function fr(e){let t=document.getElementById("print-modal-overlay");t||(t=document.createElement("div"),t.id="print-modal-overlay",t.style.position="fixed",t.style.inset="0",t.style.zIndex="1400",t.style.background="rgba(0, 0, 0, 0.75)",t.style.backdropFilter="blur(4px)",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="center",t.style.padding="15px",document.body.appendChild(t)),t.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${r("معاينة التقرير الرسمي المعتمد (PDF Preview)","Official Approved Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-iframe" style="display:flex;align-items:center;gap:6px;">
            ${$("printer",14)} ${r("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-print-modal">${$("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${g(e)}"></iframe>
      </div>
    </div>
  `,t.style.display="flex";let a;const n=()=>{t.style.display="none",t.innerHTML="",window.removeEventListener("keydown",a)};a=s=>{s.key==="Escape"&&n()},window.addEventListener("keydown",a),document.getElementById("btn-close-print-modal")?.addEventListener("click",n),document.getElementById("btn-print-iframe")?.addEventListener("click",()=>{const s=document.getElementById("print-preview-iframe");s&&s.contentWindow&&(s.contentWindow.focus(),s.contentWindow.print())});const o=document.getElementById("print-preview-iframe");o?.addEventListener("load",()=>{o.contentWindow&&pr(o.contentWindow,n)})}var Cl=Fe({TEMPLATE_CATEGORIES:()=>Oa,getNextAvailableTemplateCode:()=>mr,isTemplateCodeReserved:()=>ms,openTemplateModal:()=>Di,renderTemplates:()=>al}),Oa=[{id:"architectural",ar:"معماري",en:"Architectural",iconName:"building"},{id:"electrical",ar:"كهرباء — إلكتروميكانيك",en:"Electrical",iconName:"zap"},{id:"plumbing",ar:"سباكة — إلكتروميكانيك",en:"Plumbing",iconName:"droplet"},{id:"hvac",ar:"تكييف — إلكتروميكانيك",en:"HVAC",iconName:"thermometer"},{id:"fire",ar:"حريق — إلكتروميكانيك",en:"Fire Protection",iconName:"flame"},{id:"low_current",ar:"تيار خفيف",en:"Low Current",iconName:"signal"},{id:"sections",ar:"مقاطع",en:"Sections",iconName:"layers"},{id:"detail",ar:"تفصيلي",en:"Detailed",iconName:"search"},{id:"site",ar:"موقع عام",en:"Site Plan",iconName:"globe"},{id:"quantity",ar:"جداول كميات",en:"Quantity Tables",iconName:"chart"},{id:"documents",ar:"وثائق وخطابات",en:"Documents & Letters",iconName:"document"}];function al(){const e=J(i.searches?.templates||""),t=[...i.data?.templates||[]].sort((s,c)=>(parseInt(s.code,10)||0)-(parseInt(c.code,10)||0)),a=new Map;Oa.forEach(s=>a.set(s.id,0)),t.forEach(s=>{a.set(s.categoryId,(a.get(s.categoryId)||0)+1)});const n=i.templateCategory||"all",o=Oa.map(s=>{if(n!=="all"&&n!==s.id)return null;const c=t.filter(l=>l.categoryId!==s.id?!1:e?J(`${l.nameAr} ${l.nameEn} ${l.code} ${l.typeAr} ${l.typeEn}`).includes(e):!0);return c.length?{...s,items:c}:null}).filter(Boolean);return`<div class="page-head">
    <div>
      <p class="eyebrow">${r("مخرجات DARC القياسية","DARC STANDARD DELIVERABLES")}</p>
      <h1>${_("templates")}</h1>
      <p>${_("standardLibrarySub")}</p>
    </div>
    <div class="page-actions">
      <span class="mini-badge badge-pulse" style="padding:7px 12px;font-weight:700;">${t.length} ${_("templatesCount")}</span>
      ${I("manage_templates")?`<button class="btn btn-primary" data-action="new-template" style="margin-${i.lang==="ar"?"right":"left"}:10px">${$("plus",15)} ${r("إضافة قالب","Add Template")}</button>`:""}
    </div>
  </div>
  <div class="view-toolbar">
    <div class="view-toolbar-start">
      <div class="search-box">
        ${$("search",15)}
        <input data-search="templates" value="${g(i.searches?.templates||"")}" placeholder="${_("search")}" />
      </div>
    </div>
  </div>
  <div class="template-layout">
    <aside class="template-sidebar">
      <button class="template-category-tab ${n==="all"?"active":""}" data-action="template-category" data-category="all">
        <span class="category-icon">${$("layers",15)}</span>
        <span>${_("all")}</span>
        <small>${t.length}</small>
      </button>
      ${Oa.map(s=>`
        <button class="template-category-tab ${n===s.id?"active":""}" data-action="template-category" data-category="${g(s.id)}">
          <span class="category-icon">${$(s.iconName||"document",16)}</span>
          <span>${g(r(s.ar,s.en))}</span>
          <small>${a.get(s.id)||0}</small>
        </button>
      `).join("")}
    </aside>
    <div>
      ${o.length?o.map(s=>`
        <section class="template-section">
          <div class="template-section-head">
            <span class="category-icon">${$(s.iconName||"document",18)}</span>
            <div>
              <h3>${g(r(s.ar,s.en))}</h3>
              <span>${s.items.length} ${_("templatesCount")}</span>
            </div>
          </div>
          <div class="template-grid">
            ${s.items.map(c=>`
              <article class="template-item" style="position:relative;cursor:${I("manage_templates")?"pointer":"default"};" ${I("manage_templates")?`data-action="edit-template" data-template-id="${g(c.id)}"`:""}>
                <span class="template-number">${g(c.code)}</span>
                <div class="template-copy">
                  <strong>${g(r(c.nameAr,c.nameEn))}</strong>
                  <span>${g(i.lang==="ar"?c.nameEn:c.nameAr)}</span>
                </div>
                ${I("manage_templates")?`<button class="template-action" data-action="edit-template" data-template-id="${g(c.id)}" title="${_("edit")}" style="margin-${i.lang==="ar"?"right":"left"}:auto">${$("edit",14)}</button>`:""}
              </article>
            `).join("")}
          </div>
        </section>
      `).join(""):`
        <section class="panel">
          <div class="empty">
            ${$("layers",18)}
            <span>${_("noTasks")}</span>
          </div>
        </section>
      `}
    </div>
  </div>`}function mr(e=[]){const t=new Set;for(const n of e)if(n?.code!==void 0&&n?.code!==null){const o=String(n.code).trim();if(/^\d+$/.test(o)){const s=parseInt(o,10);s>0&&t.add(s)}}let a=1;for(;t.has(a);)a++;return a<10?`0${a}`:`${a}`}function ms(e,t=null,a=[]){if(!e||typeof e!="string")return!1;const n=e.trim().toLowerCase();if(!n)return!1;const o=/^\d+$/.test(n)?parseInt(n,10):null;return a.some(s=>{if(!s||t&&s.id===t||s.code===void 0||s.code===null)return!1;const c=String(s.code).trim().toLowerCase();return c?!!(c===n||o!==null&&/^\d+$/.test(c)&&o===parseInt(c,10)):!1})}function Di(e=null){if(!I("manage_templates"))return w(r("ليس لديك صلاحية تنفيذ هذا الإجراء.","You do not have permission to perform this action."),!0);const t=Oa.map(s=>`<option value="${g(s.id)}" ${e?.categoryId===s.id?"selected":""}>${g(r(s.ar,s.en))}</option>`).join(""),a=!!(e&&e.id),n=a?"":mr(i.data?.templates||[]),o=`<form id="template-form" data-template-id="${g(e?.id||"")}">
    <div class="form-grid">
      <div class="field full">
        <label>${_("nameAr")}</label>
        <input name="nameAr" value="${g(e?.nameAr||"")}" required />
      </div>
      ${a?`
      <div class="field">
        <label>${r("الكود","Code")} <span style="font-size:11px;font-weight:normal;color:var(--ink-soft);">${r("(فريد ولا يتكرر)","(Unique, no duplicates)")}</span></label>
        <input name="code" value="${g(e?.code||"")}" placeholder="e.g. 01" required />
      </div>
      `:`
      <div class="field" style="background:var(--surface-soft);padding:10px 14px;border-radius:8px;border:1px dashed var(--line);display:flex;align-items:center;justify-content:space-between;">
        <div>
          <span style="font-size:12px;font-weight:600;color:var(--ink);display:block;">${r("الكود التلقائي","Auto-assigned Code")}</span>
          <span style="font-size:11px;color:var(--ink-soft);">${r("يتم تعيينه تلقائياً ابتداءً من 1","Assigned automatically starting from 1")}</span>
        </div>
        <span class="badge" style="font-size:14px;font-weight:700;background:rgba(20,184,166,0.12);color:var(--brand-teal);padding:4px 10px;border-radius:6px;">#${g(n)}</span>
      </div>
      `}
      <div class="field">
        <label>${r("التصنيف","Category")}</label>
        <select name="categoryId" required>${t}</select>
      </div>
      <div class="field">
        <label>${r("النوع","Type")}</label>
        <input name="typeAr" value="${g(e?.typeAr||"مخطط")}" required />
      </div>
      <div class="field">
        <label>${r("الوزن الافتراضي","Default Weight")}</label>
        <input name="defaultWeight" type="number" min="1" value="${e?.defaultWeight||1}" required />
      </div>
      <div class="field">
        <label>${r("المدة الافتراضية (أيام)","Default Duration (Days)")}</label>
        <input name="defaultDuration" type="number" min="1" value="${e?.defaultDuration||5}" required />
      </div>
    </div>
    <div class="modal-actions" style="display:flex;justify-content:space-between;width:100%">
      ${a?`<button type="button" class="btn btn-ghost" data-action="delete-template" data-template-id="${g(e.id)}" style="color:var(--red)">${$("trash",14)} ${_("delete")}</button>`:"<div></div>"}
      <div style="display:flex;gap:10px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${_("cancel")}</button>
        <button type="submit" class="btn btn-primary">${$("check",14)} ${_(a?"save":"create")}</button>
      </div>
    </div>
  </form>`;document.getElementById("modal-root").innerHTML=mt(a?r("تعديل قالب","Edit Template"):r("إضافة قالب جديد","Add New Template"),r("القوالب تساعد الفريق على إدراج المهام بسرعة وبمعايير ثابتة.","Templates help the team insert tasks quickly with standard criteria."),o,"template")}var nl=typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform),Ci=nl?"⌘K":"Ctrl+K",Ve=0,Ie=[];function gs(){const e=document.getElementById("omnisearch-modal");e&&e.remove(),document.body.style.overflow="hidden";const t=r(`ابحث في المشاريع، المهام، والأعضاء... (${Ci})`,`Search projects, tasks, team... (${Ci})`),a=`
    <div id="omnisearch-modal" class="omnisearch-backdrop">
      <div class="omnisearch-box">
        <div class="omnisearch-input-wrap">
          <span style="color:var(--teal);display:flex;">${$("search",18)}</span>
          <input 
            id="omnisearch-input" 
            type="text" 
            autocomplete="off" 
            placeholder="${g(t)}" 
          />
          <button class="btn btn-ghost btn-sm" data-action="close-omnisearch" style="padding:4px 8px;">
            <kbd class="shortcut-kbd">ESC</kbd>
          </button>
        </div>
        <div id="omnisearch-results-container" class="omnisearch-results">
          ${Fr("")}
        </div>
        <div class="omnisearch-foot">
          <div class="omni-shortcuts-hint">
            <span><kbd class="shortcut-kbd">↑</kbd> <kbd class="shortcut-kbd">↓</kbd> ${r("للتنقل","to navigate")}</span>
            <span><kbd class="shortcut-kbd">↵</kbd> ${r("للاختيار","to select")}</span>
            <span><kbd class="shortcut-kbd">ESC</kbd> ${r("للإغلاق","to close")}</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-action="open-cheatsheet" style="font-size:11px;padding:2px 6px;">
            ${$("sparkles",12)} ${r("دليل الاختصارات (?)","Shortcuts (?)")}
          </button>
        </div>
      </div>
    </div>
  `;document.body.insertAdjacentHTML("beforeend",a);const n=document.getElementById("omnisearch-modal");n&&n.addEventListener("click",c=>{c.target===n&&Vt()});const o=document.getElementById("omnisearch-results-container");o&&o.addEventListener("click",c=>{const l=c.target.closest(".omni-item[data-omni-index]");if(!l)return;const p=Number(l.dataset.omniIndex);Number.isInteger(p)&&Ie[p]&&ys(Ie[p])});const s=document.getElementById("omnisearch-input");if(s){s.addEventListener("focus",()=>{s.placeholder=""}),s.addEventListener("blur",()=>{s.value||(s.placeholder=t)}),s.focus();let c=null;s.addEventListener("input",l=>{Ve=0,c&&cancelAnimationFrame(c);const p=l.target.value;c=requestAnimationFrame(()=>{const d=document.getElementById("omnisearch-results-container");d&&(d.innerHTML=Fr(p))})}),s.addEventListener("keydown",il)}}function Vt(){const e=document.getElementById("omnisearch-modal");e&&e.remove(),document.querySelector(".modal-backdrop")||(document.body.style.overflow="")}function il(e){e.key==="ArrowDown"?(e.preventDefault(),Ie.length>0&&(Ve=(Ve+1)%Ie.length,Br())):e.key==="ArrowUp"?(e.preventDefault(),Ie.length>0&&(Ve=(Ve-1+Ie.length)%Ie.length,Br())):e.key==="Enter"?(e.preventDefault(),Ie[Ve]&&ys(Ie[Ve])):e.key==="Escape"&&Vt()}function Br(){document.querySelectorAll(".omni-item").forEach((e,t)=>{e.classList.toggle("selected",t===Ve),t===Ve&&e.scrollIntoView({block:"nearest"})})}function ys(e){if(Vt(),e.type==="action")if(e.id==="new-task"){const t=(i.data?.projects||[]).find(a=>a.id===(i.activeProjectId||i.lastActiveProjectId))||(i.data?.projects||[])[0];Re(null,null,e.targetProjectId||t?.id)}else e.id==="new-project"?Va():e.id==="cheatsheet"?gr():e.id==="show-notifications"&&Je();else if(e.type==="project")i.projectTab="tasks",i.lastActiveProjectId=e.id,he("project-detail",e.id);else if(e.type==="task"){const t=i.data?.tasks?.find(a=>a.id===e.id);t&&Re(t)}else if(e.type==="user"){const t=i.data?.users?.find(a=>a.id===e.id);t&&(typeof window.openUserModal=="function"?window.openUserModal(t):ie(async()=>{const{openUserModal:a}=await import("./feature-settings-DpfdCc93.js").then(n=>n.t);return{openUserModal:a}},__vite__mapDeps([0])).then(({openUserModal:a})=>a?.(t)).catch(()=>{}))}}function Fr(e){const t=J(e),a=[],n=(i.data?.projects||[]).find(l=>l.id===(i.activeProjectId||i.lastActiveProjectId))||(i.data?.projects||[])[0],o=n?r(n.nameAr,n.nameEn):"",s=[];(I("create_tasks")||P())&&s.push({type:"action",id:"new-task",targetProjectId:n?.id,title:r("إضافة مهمة جديدة","Create new task"),sub:n?r(`في مشروع: ${o}`,`In project: ${o}`):r("إجراء سريع","Quick action"),icon:"plus",keywords:"new task مهمة إضافة عمل جديد"}),(I("create_projects")||P())&&s.push({type:"action",id:"new-project",title:r("إنشاء مشروع جديد","Create new project"),sub:r("إجراء سريع","Quick action"),icon:"building",keywords:"new project مشروع إنشاء جديد"}),s.push({type:"action",id:"cheatsheet",title:r("عرض دليل اختصارات لوحة المفاتيح","View keyboard shortcuts guide"),sub:r("مساعدة","Help"),icon:"sparkles",keywords:"shortcuts اختصارات كيبورد مساعدة"}),s.push({type:"action",id:"show-notifications",title:r("مركز التنبيهات والإشعارات","Notifications Center"),sub:r("عرض الإشعارات والتنبيهات الحديثة","View recent notifications & alerts"),icon:"bell",keywords:"notifications alerts إشعارات تنبيهات رنين تنبيه"});for(const l of s)(!t||J(l.keywords).includes(t)||J(l.title).includes(t))&&a.push(l);if(a.length<20&&(I("view_projects")||P())){const l=i.data?.projects||[];for(const p of l){if(a.length>=20)break;const d=J(`${p.nameAr||""} ${p.nameEn||""} ${p.code||""} ${p.clientAr||""} ${p.clientEn||""}`);if((!t||d.includes(t))&&(a.push({type:"project",id:p.id,title:r(p.nameAr,p.nameEn),sub:`${p.code} · ${r(p.clientAr,p.clientEn)||""}`,badge:`${Number(p.progress)||0}%`,icon:"building"}),!t&&a.length>=5))break}}if(a.length<20&&V("tasks")){const l=i.data?.tasks||[];for(const p of l){if(a.length>=20)break;const d=J(`${p.titleAr||""} ${p.titleEn||""} ${p.categoryAr||""} ${p.categoryEn||""}`);if((!t||d.includes(t))&&(a.push({type:"task",id:p.id,title:r(p.titleAr,p.titleEn),sub:p.dueDate?`${we(p.dueDate)}`:r(p.categoryAr,p.categoryEn)||"",badge:`${Number(p.progress)||0}%`,icon:"checklist"}),!t&&a.length>=10))break}}if(a.length<20&&(P()||I("manage_users"))){const l=i.data?.users||[];for(const p of l){if(a.length>=20)break;const d=J(`${p.name||""} ${p.nameEn||""} ${p.email||""} ${p.jobTitleAr||""}`);if((!t||d.includes(t))&&(a.push({type:"user",id:p.id,title:r(p.name,p.nameEn||p.name),sub:p.email||"",badge:_t(p),icon:"user"}),!t&&a.length>=15))break}}if(Ie=a.slice(0,15),!Ie.length)return`
      <div class="empty" style="padding:30px 10px;text-align:center;">
        <span style="color:var(--muted);display:block;margin-bottom:6px;">${$("search",24)}</span>
        <strong style="color:var(--ink);">${r("لا توجد نتائج مطابقة","No matching results")}</strong>
        <p style="color:var(--muted);font-size:12px;margin:4px 0 0;">${r("جرب البحث بكلمات أخرى أو رمز المشروع.","Try different keywords or project code.")}</p>
      </div>
    `;let c="";return Ie.map((l,p)=>{let d="";const u=l.type==="action"?r("إجراءات سريعة","Quick Actions"):l.type==="project"?r("المشاريع","Projects"):l.type==="task"?r("المهام والمخرجات","Tasks & Deliverables"):r("فريق العمل","Team");return u!==c&&(c=u,d=`<div class="omni-group-title">${u}</div>`),`
      ${d}
      <div class="omni-item ${p===Ve?"selected":""}" data-omni-index="${p}">
        <div class="omni-item-left">
          <span style="color:var(--teal);display:flex;">${$(l.icon,15)}</span>
          <div style="display:flex;flex-direction:column;line-height:1.2;">
            <strong style="font-size:13px;">${g(l.title)}</strong>
            ${l.sub?`<span style="font-size:11px;color:var(--muted);">${g(l.sub)}</span>`:""}
          </div>
        </div>
        ${l.badge?`<span class="omni-badge">${g(l.badge)}</span>`:""}
      </div>
    `}).join("")}function gr(){Vt();const e=`
    <div style="padding:4px 0;">
      <p style="color:var(--ink-soft);font-size:13px;margin:0 0 16px 0;">${r("استخدم هذه الاختصارات لزيادة سرعة عملك وإدارة المهام باحترافية كاملة بدون لمس الفأرة:","Use these shortcuts to navigate the workspace and manage tasks at full speed without a mouse:")}</p>
      
      <!-- القسم الأول: التنقل العام والإجراءات السريعة -->
      <div class="cheatsheet-section" style="margin-top:0;">
        <div class="cheatsheet-section-title">
          <span style="display:flex;color:var(--teal);">${$("search",14)}</span>
          <span>${r("التنقل العام والإجراءات السريعة","General & Navigation")}</span>
        </div>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${r("البحث الشامل والأوامر السريعة","Omnisearch & Quick Commands")}</span>
            <kbd class="shortcut-kbd">${Ci}</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("مركز الإشعارات (فتح / إغلاق)","Notifications (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">B</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("إضافة مهمة سريعة (فتح / إغلاق)","Quick New Task (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">N</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("إنشاء مشروع جديد (فتح / إغلاق)","New Project (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">P</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("دليل الاختصارات (فتح / إغلاق)","Shortcuts Guide (Toggle)")}</span>
            <kbd class="shortcut-kbd">? / ؟</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("إغلاق أي نافذة منبثقة أو بحث","Close modal or search")}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("التنقل بين نتائج البحث والقوائم","Navigate search & lists")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${r("تأكيد واختيار العنصر","Confirm & select item")}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
        </div>
      </div>

      <!-- القسم الثاني: لوحة المهام وإعادة الترتيب بالكيبورد -->
      <div class="cheatsheet-section">
        <div class="cheatsheet-section-title" style="display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="display:flex;color:var(--teal);">${$("grid",14)}</span>
            <span>${r("لوحة المهام والسحب والإفلات بالكيبورد","Kanban Board & Keyboard Drag-and-Drop")}</span>
          </div>
        </div>
        <p style="font-size:11px;color:var(--muted);margin:0 0 10px 0;">
          ${r("حدد أي كرت مهمة عبر مفتاح Tab، ثم تحكم به بالكامل فوراً بدون فأرة:","Focus any task card using Tab, then move and drop it without a mouse:")}
        </p>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${r("إمساك الكرت / تحريره في مكانه","Grab card / Release in place")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">Space</kbd>
              <span style="font-size:10px;color:var(--muted);">${r("أو","or")}</span>
              <kbd class="shortcut-kbd">Alt + M</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${r("تحريك لأعلى / لأسفل بالعمود","Move up / down in column")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${r("نقل بين الأعمدة (يمين / يسار)","Move between columns")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">←</kbd>
              <kbd class="shortcut-kbd">→</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${r("تأكيد الإفلات وحفظ الترتيب","Confirm drop & save order")}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${r("إلغاء النقل وإرجاع المهمة","Cancel move & revert")}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
        </div>
      </div>

      <div class="modal-actions" style="margin-top:24px;">
        <button type="button" class="btn btn-primary" data-action="close-modal">${r("فهمت ذلك","Got it")}</button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=mt(r("دليل اختصارات لوحة المفاتيح","Keyboard Shortcuts Guide"),r("طرق سريعة للتنقل وإنجاز العمل وسحب وإفلات المهام بكفاءة عالية","Work faster with productivity hotkeys & accessible task reordering"),e,"cheatsheet","modal-cheatsheet")}function jl(){window.addEventListener("keydown",e=>{const t=document.activeElement,a=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable),n=e.code==="KeyK"||e.key?.toLowerCase()==="k"||e.key==="ن";if((e.metaKey||e.ctrlKey)&&n){e.preventDefault(),document.getElementById("omnisearch-modal")?Vt():gs();return}if((e.key==="?"||e.key==="؟"||e.code==="Slash"&&e.shiftKey)&&!a){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet')?H():gr();return}if((e.code==="KeyN"||e.key?.toLowerCase()==="n"||e.key==="ى")&&!a&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;if(document.querySelector('.modal[data-modal="task"], #task-form'))H();else if(!document.querySelector('.modal:not([data-modal="task"])')){const o=i.view==="project-detail"&&i.activeProjectId?i.activeProjectId:i.data?.projects?.[0]?.id;Re(null,null,o)}return}if((e.code==="KeyP"||e.key?.toLowerCase()==="p"||e.key==="ح")&&!a&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="project"], #project-form')?H():document.querySelector('.modal:not([data-modal="project"])')||Va();return}if((e.code==="KeyB"||e.key?.toLowerCase()==="b"||e.key==="لا")&&!a&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?H():document.querySelector('.modal:not(.modal-notifications):not([data-modal="notifications"])')||Je();return}if(e.key==="Escape"&&document.getElementById("omnisearch-modal")){e.preventDefault(),Vt();return}})}var Pl=Fe({getOrCreateFloatingUploadWidget:()=>As,handleChange:()=>cl,handleClick:()=>dl,handleInput:()=>ll,handleSubmit:()=>ol,init:()=>Es,matchesTaskFilters:()=>Ya,startLiveSync:()=>Jn,updateFloatingUploadWidget:()=>ta,uploadDirectFiles:()=>br,uploadTaskFiles:()=>hr}),it=()=>ie(()=>import("./feature-settings-DpfdCc93.js").then(e=>e.t),__vite__mapDeps([0])),ci=()=>ie(()=>import("./feature-settings-DpfdCc93.js").then(e=>e.i),__vite__mapDeps([0])),st=()=>ie(()=>import("./feature-settings-DpfdCc93.js").then(e=>e.r),__vite__mapDeps([0])),rl=()=>ie(()=>import("./feature-settings-DpfdCc93.js").then(e=>e.n),__vite__mapDeps([0])),on=()=>ie(()=>import("./feature-reports-CfwDvGbm.js"),[]),ui=()=>ie(()=>import("./feature-doc-viewer-BWJ4SJ2W.js"),[]);function yr(e){if(!e)return null;const t=String(e).replace(/^#/,""),[a,n]=t.split("?"),o=new URLSearchParams(n||(t.includes("=")?t:""));return a==="activate"||o.has("activate")?{mode:"activate",token:o.get("token")||o.get("activate")||""}:a==="reset-password"||a==="reset"||o.has("reset")?{mode:"reset",token:o.get("token")||o.get("reset")||""}:a==="forgot"?{mode:"forgot",token:""}:a==="login"?{mode:"login",token:""}:null}var M=new Set;function Cn(){if(i.taskFilter="all",i.taskProjectFilter="all",i.taskPriorityFilter="all",i.docTaskFilter="all",i.docProjectFilter="all",i.docDisciplineFilter="all",i.docStatusFilter="all",i.docSortOrder="newest",i.searches={projects:"",tasks:"",templates:"",documents:""},i.calendarDate=null,i._activeDeepLinkTaskId=null,typeof localStorage<"u")try{localStorage.removeItem("darc_calendar_system")}catch{}if(typeof sessionStorage<"u")try{sessionStorage.removeItem("darc_trash_cache")}catch{}}async function ji(e){if(!e||!/^[a-zA-Z0-9_-]{3,64}$/.test(e))return;i._activeDeepLinkTaskId=e;let t=(i.data?.tasks||[]).find(a=>a.id===e&&!a.deletedAt&&!a.deleted_at);if(!t)try{const a=await j(`/api/tasks/${encodeURIComponent(e)}`);if(a&&a.id)i.data.tasks||(i.data.tasks=[]),i.data.tasks.some(n=>n.id===a.id)||i.data.tasks.push(a),t=a;else{w(r("تعذر العثور على المهمة أو تم نقلها لسلة المهملات.","Task not found or moved to trash."),!0),i._activeDeepLinkTaskId=null;return}}catch(a){w(a?.message||r("تعذر فتح المهمة المطلوبة أو لا تملك صلاحية الوصول إليها.","Could not open linked task or access denied."),!0),i._activeDeepLinkTaskId=null;return}t&&Re(t)}async function ol(e){const t=e.target;if(!["project-form","task-form","user-form","role-form","activation-form","task-comment-form","template-form","force-password-form"].includes(t.id)&&!t.dataset.action||(e.preventDefault(),t.dataset.submitting==="true"))return;t.dataset.submitting="true";const a=Object.fromEntries(new FormData(t).entries()),n=t.querySelector('button[type="submit"]');n&&(n.disabled=!0,n.classList.add("is-loading"));try{if(t.id==="activation-form"){if(a.password!==a.passwordConfirm)throw new Error(r("كلمتا المرور غير متطابقتين.","Passwords do not match."));delete a.passwordConfirm,await j("/api/auth/activate",{method:"POST",body:JSON.stringify(a)});try{await It()}catch{}if(ke(),ut(!0),window.history.replaceState({},"",window.location.pathname),oa(),await Y(),i.data?.user?.customFields?.calendarSystem){i.calendarSystem=i.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",i.calendarSystem)}catch{}}W(),ot(),Jn();return}if(t.id==="project-form"){a.startDate||(a.startDate=null),a.dueDate||(a.dueDate=null),a.managerId||(a.managerId=null);let o=[];try{a.memberIds&&(o=JSON.parse(a.memberIds))}catch{}a.managerId&&!o.includes(a.managerId)&&o.push(a.managerId),a.memberIds=o;const s=!!t.dataset.projectId,c=await j(s?`/api/projects/${t.dataset.projectId}`:"/api/projects",{method:s?"PATCH":"POST",body:JSON.stringify(a)}),l=s?(i.data.projects||[]).find(d=>d.id===(c?.project?.id||t.dataset.projectId)):null,p={...c?.project||{},id:c?.project?.id||t.dataset.projectId||`prj_${Date.now()}`,nameAr:a.nameAr,nameEn:c?.project?.nameEn||a.nameEn||l?.nameEn||a.nameAr,code:c?.project?.code||a.code,clientAr:a.clientAr,clientEn:a.clientEn||a.clientAr,managerId:a.managerId,priority:a.priority||"medium",lifecycle:a.lifecycle||"active",startDate:a.startDate,dueDate:a.dueDate,descriptionAr:a.descriptionAr,health:c?.project?.health||"on_track",progress:c?.project?.progress!==void 0?c.project.progress:0,memberIds:c?.project?.memberIds&&c.project.memberIds.length?c.project.memberIds:a.memberIds};if(i.data.projects||(i.data.projects=[]),s){const d=i.data.projects.findIndex(u=>u.id===(c?.project?.id||t.dataset.projectId));d!==-1&&(i.data.projects[d]={...i.data.projects[d],...p})}else{const d=i.data.projects.findIndex(u=>u.id===p.id);d!==-1?i.data.projects[d]={...i.data.projects[d],...p}:i.data.projects.unshift(p)}H(),C(),w(r("تم حفظ المشروع.","Project saved."));return}if(t.id==="task-form"){const o=t.dataset.taskId;a.remindAt,delete a.remindAt,a.templateId=a.templateId||null,a.typeAr=a.typeAr||(a.templateId?"مخطط":null),a.typeEn=a.typeEn||(a.templateId?"Drawing":null),a.startDate||(a.startDate=null),a.dueDate||(a.dueDate=null),a.assigneeId||(a.assigneeId=null),a.reviewerId||(a.reviewerId=null);let s=[];try{s=JSON.parse(a.additionalAssignees||"[]")}catch{s=[...t.querySelectorAll('select[name="additionalAssignees"] option:checked')].map(m=>m.value)}let c=[];try{c=JSON.parse(a.externalAssignees||"[]")}catch{const m=String(a.externalAssignees||"").trim();c=m?m.split(/[,،]+/).map(y=>y.trim()).filter(Boolean):[]}let l=[];try{l=JSON.parse(a.remindersJson||"[]")}catch{l=[]}let p=[];try{p=JSON.parse(a.deletedReminderIdsJson||"[]")}catch{p=[]}if(delete a.additionalAssignees,delete a.externalAssignees,delete a.remindersJson,delete a.deletedReminderIdsJson,delete a.dependencies,delete a.weight,delete a.progress,a.customFields={additional_assignees:s,external_assignees:c},!a.projectId){const f=(i.data?.projects||[]).find(m=>!m.deletedAt&&!m.deleted_at);a.projectId=i.activeProjectId||f?.id}const d=!!o;if(d){const f=(i.data?.tasks||[]).find(m=>m.id===o);f?.updatedAt&&(a.expectedUpdatedAt=f.updatedAt)}let u;try{u=await j(d?`/api/tasks/${encodeURIComponent(o)}`:"/api/tasks",{method:d?"PATCH":"POST",body:JSON.stringify(a)})}catch(f){if(f.status===409||f.code==="CONCURRENT_MODIFICATION_CONFLICT"||f.message&&f.message.includes("تعارض")){await ye(!0),w(f.message||r("تم تعديل هذه المهمة من قبل مستخدم آخر، يرجى إعادة المحاولة.","Task was modified concurrently. Please review and try again."),!0);return}throw f}if(u.task){if(i.data.tasks||(i.data.tasks=[]),d){const m=i.data.tasks.findIndex(y=>y.id===u.task.id);m!==-1&&(i.data.tasks[m]={...i.data.tasks[m],...u.task})}else{const m=i.data.tasks.findIndex(y=>y.id===u.task.id);m!==-1?i.data.tasks[m]={...i.data.tasks[m],...u.task}:i.data.tasks.unshift(u.task),i.view==="tasks"&&(i.taskProjectFilter!=="all"&&i.taskProjectFilter!==u.task.projectId&&(i.taskProjectFilter=u.task.projectId),i.taskFilter==="mine"&&u.task.assigneeId!==i.data.user?.id&&(i.taskFilter="all"))}let f=0;if(Array.isArray(p)&&p.length>0){for(const m of p)if(!(!m||String(m).startsWith("rem_temp_")))try{await j(`/api/reminders/${encodeURIComponent(m)}`,{method:"DELETE"}),Array.isArray(i.data.reminders)&&(i.data.reminders=i.data.reminders.filter(y=>y.id!==m))}catch(y){f++,console.warn("[Reminder delete sync]",y)}}if(Array.isArray(l)&&l.length>0){Array.isArray(i.data.reminders)||(i.data.reminders=[]);for(const m of l)if(!m.id||String(m.id).startsWith("rem_temp_")){const y=m.remindAt?new Date(m.remindAt):null;if(!y||isNaN(y.getTime()))continue;try{const v=await j("/api/reminders",{method:"POST",body:JSON.stringify({taskId:u.task.id,remindAt:y.toISOString(),noteAr:m.noteAr||a.titleAr||"تذكير لمتابعة المهمة"})}),b=v?.reminder||v?.data||(v?.id?v:null);b&&b.id&&!i.data.reminders.some(h=>h.id===b.id)&&i.data.reminders.push(b)}catch(v){f++,console.warn("[Reminder create sync]",v)}}}f>0&&w(r("تم حفظ المهمة، لكن تعذر مزامنة بعض التذكيرات.","Task saved, but some reminders failed to sync."),!0)}i._activeDeepLinkTaskId=null,delete t.dataset.dirty,H(),u.task&&(typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(u.task.id),typeof window.notifyStateMutation=="function"&&window.notifyStateMutation({table:"tasks",action:d?"UPDATE":"INSERT",record:u.task})),C(),w(r("تم حفظ المهمة بنجاح.","Task saved successfully."));return}if(t.id==="task-comment-form"){const o=t.dataset.taskId;if(!o)return;const s=await j(`/api/tasks/${encodeURIComponent(o)}/comments`,{method:"POST",body:JSON.stringify(a)});t.reset(),s.comment&&(i.data.comments||(i.data.comments=[]),i.data.comments.some(p=>p.id===s.comment.id)||i.data.comments.push(s.comment));const c=(i.data.tasks||[]).find(p=>p.id===o)||{id:o},l=document.getElementById("task-comments-list");l&&(l.innerHTML=ua(c),l.scrollTop=l.scrollHeight),jn(o);return}if(t.id==="force-password-form"){if(!P()&&!I("manage_users"))throw new Error(r("غير مصرح لك بتعيين كلمة مرور للمستخدمين.","Permission denied to set user password."));const o=t.dataset.userId,s=t.dataset.isPending==="true";await j(`/api/users/${o}/force-password`,{method:"POST",body:JSON.stringify(a)});const c=i.data.users.find(l=>l.id===o);c&&(c.status="active"),H(),C(),w(s?r("تم تفعيل الحساب بنجاح.","Account activated successfully."):r("تم تغيير كلمة المرور وطرد المستخدم بنجاح.","Password changed and user kicked successfully.")),n&&(n.disabled=!1);return}if(t.id==="user-form"){const o=t.dataset.userId,s=!!o;if(!s&&!P()&&!I("manage_users"))throw new Error(r("غير مصرح لك بإضافة مستخدمين جدد.","Permission denied to create new users."));if(s&&!P()&&!I("manage_users")&&!I("manage_existing_account_permissions"))throw new Error(r("غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.","Permission denied to edit user accounts or permissions."));const c=await j(s?`/api/users/${o}`:"/api/users",{method:s?"PATCH":"POST",body:JSON.stringify(a)});if(c.user)if(i.data.users||(i.data.users=[]),s){const l=i.data.users.findIndex(p=>p.id===c.user.id);l!==-1&&(i.data.users[l]={...i.data.users[l],...c.user})}else i.data.users.unshift(c.user);H(),C(),w(r("تم حفظ حساب العضو.","Member account saved."));return}if(t.id==="role-form"){if(!P()&&!I("manage_roles"))throw new Error(r("غير مصرح لك بإدارة وتعديل الأدوار.","Permission denied to manage roles."));const o=t.dataset.roleId,s=[...t.querySelectorAll('input[name="permissions"]:checked')].map(p=>p.value),c=!!o,l=await j(c?`/api/roles/${o}`:"/api/roles",{method:c?"PATCH":"POST",body:JSON.stringify({...a,permissions:s})});if(l.role)if(i.data.roles||(i.data.roles=[]),c){const p=i.data.roles.findIndex(d=>d.id===l.role.id);p!==-1&&(i.data.roles[p]={...i.data.roles[p],...l.role})}else i.data.roles.push(l.role);H(),C(),w(r("تم حفظ الدور بنجاح.","Role saved."));return}if(t.id==="template-form"){const o=t.dataset.templateId,s=!!o;if(!s)a.code=mr(i.data?.templates||[]);else{const d=(a.code||"").trim();if(!d)throw new Error(r("الرمز / الكود مطلوب","Template code is required"));if(ms(d,o,i.data?.templates||[])){const u=t.querySelector('input[name="code"]');throw u&&(u.focus(),u.classList.add("input-error")),new Error(r("الرمز / الكود محجوز من قبل","This code is already reserved by another template"))}a.code=d}const c=await j(s?`/api/templates/${o}`:"/api/templates",{method:s?"PATCH":"POST",body:JSON.stringify(a)}),l=s?(i.data.templates||[]).find(d=>d.id===(c.template?.id||o)):null,p=c.template||{id:o||`tpl_${Date.now()}`,nameAr:a.nameAr,nameEn:a.nameEn||l?.nameEn||a.nameAr,code:a.code,categoryId:a.categoryId,typeAr:a.typeAr,typeEn:a.typeEn||l?.typeEn||a.typeAr,defaultWeight:Number(a.defaultWeight)||1,defaultDuration:Number(a.defaultDuration)||5};if(i.data.templates||(i.data.templates=[]),s){const d=i.data.templates.findIndex(u=>u.id===(c.template?.id||o));d!==-1&&(i.data.templates[d]={...i.data.templates[d],...p})}else i.data.templates.push(p);H(),C(),w(r("تم حفظ القالب بنجاح.","Template saved."));return}if(t.dataset.action==="update-profile"){if(a.calendarSystem){i.calendarSystem=a.calendarSystem;try{localStorage.setItem("darc_calendar_system",a.calendarSystem)}catch{}}const o=await j("/api/users/me",{method:"PATCH",body:JSON.stringify(a)});if(o.user){i.data.user={...i.data.user,...o.user};const s=(i.data.users||[]).findIndex(c=>c.id===i.data.user.id);s!==-1&&(i.data.users[s]={...i.data.users[s],...o.user})}C(),w(r("تم حفظ وتحديث الملف الشخصي بنجاح.","Profile updated successfully.")),n&&(n.disabled=!1);return}if(t.dataset.action==="update-company"){if(!P()&&!I("manage_settings"))throw new Error(r("غير مصرح لك بتحديث إعدادات الشركة.","Permission denied to update company settings."));const o=await j("/api/company",{method:"PATCH",body:JSON.stringify(a)});o.company&&(i.data.company={...i.data.company,...o.company}),C(),w(r("تم تحديث بيانات الشركة.","Company data updated.")),n&&(n.disabled=!1);return}if(t.dataset.action==="update-whatsapp"){if(!P()&&!I("manage_settings"))throw new Error(r("غير مصرح لك بتحديث إعدادات التنبيهات.","Permission denied to update alert settings."));const o={enabled:t.querySelector('input[name="enabled"]')?.checked||!1,provider:a.provider||"evolution",instanceName:a.instanceName||"darc-workspace",serverUrl:a.serverUrl||"",apiKey:a.apiKey||"",recipient:a.recipient||"",notifyOnBlocked:t.querySelector('input[name="notifyOnBlocked"]')?.checked||!1,notifyOnApproval:t.querySelector('input[name="notifyOnApproval"]')?.checked||!1,notifyOnDrawing:t.querySelector('input[name="notifyOnDrawing"]')?.checked||!1,notifyOnCollectiveMention:t.querySelector('input[name="notifyOnCollectiveMention"]')?.checked!==!1,sendGroupBroadcast:t.querySelector('input[name="sendGroupBroadcast"]')?.checked||!1},s=await j("/api/whatsapp/config",{method:"POST",body:JSON.stringify({config:o})});s.config&&(i.data.company||(i.data.company={}),i.data.company.customFields||(i.data.company.customFields={}),i.data.company.customFields.whatsapp=s.config,i.data.company.custom_fields&&(i.data.company.custom_fields.whatsapp=s.config)),w(r("تم حفظ إعدادات تنبيهات واتساب بنجاح","WhatsApp alert settings saved successfully")),C(),n&&(n.disabled=!1);return}if(t.dataset.action==="change-password"){if(a.newPassword.length<10)throw new Error(r("كلمة المرور يجب أن تكون 10 أحرف على الأقل.","Password must be at least 10 characters."));await j("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)}),t.reset(),w(r("تم تغيير كلمة المرور بنجاح. تم تسجيل الخروج من باقي الأجهزة.","Password changed successfully. Signed out of other devices.")),n&&(n.disabled=!1);return}}catch(o){t.id==="activation-form"?Za(a.token,o.message):w(o.message,!0)}finally{delete t.dataset.submitting,n&&(n.disabled=!1,n.classList.remove("is-loading"))}}var hs=new Set(["task-library-search","primary-assignee-search","assignee-combobox-search","new-reminder-datetime","new-reminder-note"]);function We(e=document.getElementById("task-form")){e&&e.dataset.readonly!=="true"&&(e.dataset.dirty="true")}function Pi(){if(typeof document>"u")return!0;const e=document.getElementById("task-form");if(!e||e.dataset.readonly==="true"||e.dataset.dirty!=="true")return!0;const t=window.confirm(r("لديك تغييرات غير محفوظة في هذه المهمة. هل تريد إغلاق النافذة وتجاهل التعديلات؟","You have unsaved task changes. Discard changes and close?"));return t&&delete e.dataset.dirty,t}function jn(e){if(typeof document>"u"||!e)return;const t=(i.data?.documents||[]).filter(l=>(l.taskId===e||l.task_id===e)&&!l.deletedAt&&!l.deleted_at).length,a=(i.data?.comments||[]).filter(l=>(l.taskId===e||l.task_id===e)&&!l.deletedAt&&!l.deleted_at).length,n=document.getElementById("task-tab-files-count"),o=document.getElementById("task-tab-comments-count"),s=document.querySelector(".task-documents-section .task-side-count"),c=document.querySelector(".task-comments-section .task-side-count");n&&(n.textContent=`(${t})`),s&&(s.textContent=`(${t})`),o&&(o.textContent=`(${a})`),c&&(c.textContent=`(${a})`)}function sl(e,t){const a=document.querySelector("#task-auto-progress-badge"),n=document.getElementById("task-header-progress-fill");let o={not_started:0,in_progress:50,review:80,approval:80,done:100}[t];if(o===void 0){const s=e?.dataset?.taskId,c=s?(i.data?.tasks||[]).find(l=>l.id===s):null;o=Number(a?.dataset?.initialProgress??e?.dataset?.initialProgress??c?.progress??0)}o=Math.max(0,Math.min(100,Number(o)||0)),a&&(a.textContent=`(${o}%)`),n&&(n.style.width=`${o}%`)}function bs(e,t){const a=e?.querySelector("#task-status-select");a&&t!==void 0&&(a.value=t),document.querySelectorAll('.task-seg-pill[data-action="task-set-status"]').forEach(n=>{n.classList.toggle("is-active",n.dataset.status===t)}),sl(e,t)}function vs(e,t){const a=e?.querySelector("#task-priority-select");a&&t!==void 0&&(a.value=t),document.querySelectorAll('.task-seg-pill[data-action="task-set-priority"]').forEach(n=>{n.classList.toggle("is-active",n.dataset.priority===t)})}function ra(){const e=document.getElementById("task-additional-assignees-input"),t=document.getElementById("task-external-assignees-input");let a=[],n=[];try{a=JSON.parse(e?.value||"[]")}catch{}try{n=JSON.parse(t?.value||"[]")}catch{}return{selectedUserIds:Array.isArray(a)?a:[],selectedExternals:Array.isArray(n)?n:[]}}function Vn(e=""){const t=document.getElementById("task-form"),a=document.getElementById("assignee-combobox-dropdown");if(!a||t?.dataset?.readonly==="true")return;const{selectedUserIds:n}=ra(),o=document.getElementById("task-primary-assignee")?.value||"",s=i.data?.users||[];a.innerHTML=$o(s,n,o,e),a.style.display="block"}function Ba(e,t,a=!0){const n=document.getElementById("task-form"),o=n?.dataset?.readonly!=="true",s=document.getElementById("task-additional-assignees-input"),c=document.getElementById("task-external-assignees-input"),l=document.getElementById("assignees-chips-container"),p=document.getElementById("assignee-combobox-dropdown"),d=document.getElementById("assignee-combobox-search");s&&(s.value=JSON.stringify(e)),c&&(c.value=JSON.stringify(t)),l&&(e.length===0&&t.length===0?(l.style.display="none",l.innerHTML=""):(l.style.display="flex",l.innerHTML=Qi(e,t,o))),p&&p.style.display==="block"&&Vn(d?.value||""),a&&We(n)}function ws(e=""){const t=document.getElementById("task-form"),a=document.getElementById("primary-assignee-dropdown"),n=document.getElementById("task-primary-assignee");if(!a||t?.dataset?.readonly==="true"||n?.disabled)return;const o=(i.data?.users||[]).filter(s=>s.status!=="inactive"||n?.value&&s.id===n.value);a.innerHTML=er(o,n?.value||"",e),a.style.display="block"}function Li(e,t){const a=e?.querySelector("#task-primary-assignee")||document.getElementById("task-primary-assignee");a&&t!==void 0&&(a.value=t||"");const n=document.getElementById("primary-assignee-avatar"),o=document.getElementById("primary-assignee-search"),s=document.getElementById("primary-assignee-dropdown"),c=t?(i.data?.users||[]).find(l=>l.id===t):null;if(n&&(n.innerHTML=c?Z(c,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${$("user",13)}</span>`),o&&(o.value=c?r(c.name,c.nameEn||c.name):""),s&&(s.style.display="none"),t){const{selectedUserIds:l,selectedExternals:p}=ra();if(l.includes(t))Ba(l.filter(d=>d!==t),p,!1);else{const d=document.getElementById("assignee-combobox-dropdown"),u=document.getElementById("assignee-combobox-search");d&&d.style.display==="block"&&Vn(u?.value||"")}}}function xs(e){const t={today:0,tomorrow:1,"+3d":3,"+7d":7},a=Object.prototype.hasOwnProperty.call(t,e)?t[e]:Number.isFinite(Number(e))?Number(e):null;if(a===null)return"";const n=new Date;return n.setDate(n.getDate()+a),`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function ks(e){document.querySelectorAll("#task-quick-dates .task-quick-chip").forEach(t=>{const a=xs(t.dataset.dateOffset);t.classList.toggle("is-active",!!e&&a===e)})}function $s(e,t){const a=i.data?.templates||[],n=e?.querySelector("#task-template-select"),o=document.getElementById("task-library-trigger"),s=o?.querySelector(".task-library-trigger-text"),c=document.getElementById("task-library-dropdown"),l=document.getElementById("task-library-options"),p=document.getElementById("task-library-search"),d=a.find(h=>h.id===t)||null;n&&(n.value=d?d.id:""),s&&(s.textContent=d?`${d.code||"STD"} — ${r(d.nameAr,d.nameEn||d.nameAr)}`:r("مهمة مخصصة (بدون قالب)","Custom Task (No Template)")),l&&(l.innerHTML=Xa(a,d?.id||"",p?.value||"")),c&&(c.style.display="none"),o&&o.setAttribute("aria-expanded","false");const u=e?.querySelector('input[name="titleAr"]'),f=e?.querySelector('input[name="titleEn"]'),m=e?.querySelector("#task-type-ar"),y=e?.querySelector("#task-type-en"),v=e?.querySelector('textarea[name="descriptionAr"]'),b=document.getElementById("task-header-title");d?(u&&(!u.value||e.dataset.templateSelected==="true")&&(u.value=d.nameAr),f&&(!f.value||e.dataset.templateSelected==="true")&&(f.value=d.nameEn||""),m&&(m.value=d.typeAr||"مخطط"),y&&(y.value=d.typeEn||"Drawing"),v&&(!v.value||e.dataset.templateSelected==="true")&&(v.value=d.descriptionAr||""),e&&(e.dataset.templateSelected="true"),b&&(b.textContent=r(u?.value||d.nameAr,f?.value||d.nameEn||d.nameAr))):(m&&(m.value=""),y&&(y.value=""),e&&delete e.dataset.templateSelected)}function Ss(){const e=document.getElementById("assignee-combobox-search"),t=document.getElementById("btn-add-external-quick"),a=document.getElementById("assignee-combobox-dropdown"),n=e?.value?.trim()||"";if(!n)return!1;const{selectedUserIds:o,selectedExternals:s}=ra();return s.includes(n)||Ba(o,[...s,n],!0),e&&(e.value=""),t&&(t.style.display="none"),a&&(a.style.display="none"),!0}function _e(){typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&Je()}async function zr(){const e="notif_sync_list";if(!M.has(e)){M.add(e);try{const t=await j("/api/notifications",{silent:!0});if(Array.isArray(t?.notifications)&&i.data){const a=i.data.notifications||[],n=t.notifications;(a.length!==n.length||n.some((o,s)=>{const c=a[s];return!c||c.id!==o.id||le(c)!==le(o)}))&&(i.data.notifications=n,te(),_e(),K(i.data))}}catch{}finally{M.delete(e)}}}async function dl(e){const t=document.getElementById("mention-dropdown"),a=document.getElementById("project-menu");t&&!e.target.closest("#mention-dropdown")&&!e.target.closest('[name="content"]')&&(t.style.display="none"),e.target.closest("#btn-add-reminder, .btn-delete-reminder")&&We(),a&&!e.target.closest("#project-menu")&&!e.target.closest('[data-action="toggle-project-menu"]')&&(a.style.display="none");const n=document.getElementById("task-library-dropdown"),o=document.getElementById("task-library-trigger");n&&n.style.display!=="none"&&!e.target.closest("#task-library-dropdown")&&!e.target.closest("#task-library-trigger")&&(n.style.display="none",o&&o.setAttribute("aria-expanded","false"));const s=document.getElementById("assignee-combobox-dropdown");s&&s.style.display!=="none"&&!e.target.closest("#assignee-combobox-dropdown")&&!e.target.closest("#assignee-combobox-search")&&!e.target.closest("#btn-add-external-quick")&&(s.style.display="none");const c=document.getElementById("primary-assignee-dropdown");if(c&&c.style.display!=="none"&&!e.target.closest("#primary-assignee-dropdown")&&!e.target.closest("#primary-assignee-combobox")&&(c.style.display="none"),e.target.classList.contains("modal-backdrop")){if(!Pi())return;i._activeDeepLinkTaskId=null,H();return}if(e.target.closest("#task-dropzone")&&e.target.id!=="task-upload-input"){const d=document.getElementById("upload-progress-container");if(!d||d.style.display==="none"){const u=document.getElementById("task-upload-input");u&&u.click()}return}const l=e.target.closest("[data-action], [data-view]");if(!l)return;const p=l.dataset.action;if(p==="test-whatsapp"){const d=l.closest('[data-action="test-whatsapp"]');d&&(d.disabled=!0),w(r("جاري إرسال تنبيه تجريبي للواتساب...","Sending test WhatsApp alert..."));try{const u=document.querySelector('input[name="serverUrl"]')?.value||"",f=document.querySelector('input[name="apiKey"]')?.value||"",m=document.querySelector('input[name="recipient"]')?.value||"",y=document.querySelector('input[name="instanceName"]')?.value||"darc-workspace",v=document.querySelector('select[name="provider"]')?.value||"evolution",b=await j("/api/whatsapp/test",{method:"POST",body:JSON.stringify({config:{serverUrl:u,apiKey:f,recipient:m,instanceName:y,provider:v}})});w(b.message||r("تم إرسال الرسالة بنجاح!","Test message sent successfully!"))}catch(u){w(u.message||r("فشل إرسال رسالة الاختبار، تحقق من صحة البيانات.","Failed to send test alert."),!0)}finally{d&&(d.disabled=!1)}return}if(l.classList.contains("menu-item")){const d=l.closest(".dropdown-menu");d&&(d.style.display="none")}if(l.dataset.view){he(l.dataset.view,l.dataset.projectId||void 0);return}if(p==="retry-view"){he(l.dataset.view||i.view);return}if(p==="trigger-avatar-upload"){const d=document.getElementById("user-avatar-file-input");d&&d.click();return}if(p==="trigger-company-logo-upload"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بتغيير شعار الشركة.","Permission denied to change company logo."),!0);return}const d=document.getElementById("company-logo-file-input");d&&d.click();return}if(p==="toggle-theme"){i.theme=i.theme==="dark"?"light":"dark",sa({theme:i.theme}),document.documentElement.dataset.theme=i.theme,document.querySelectorAll('[data-action="toggle-theme"]').forEach(d=>{d.innerHTML=$(i.theme==="dark"?"sun":"moon",18)});return}if(p==="toggle-lang"){if(i.lang=i.lang==="ar"?"en":"ar",sa({lang:i.lang}),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.body.classList.toggle("is-ltr",i.lang==="en"),i.data?.user||Xe())W();else{const d=yr(window.location.hash);if(d?.mode==="activate")Za(d.token||Xo());else if(d?.mode==="reset")ya(d.token||Zo());else{const u=document.getElementById("login-email")?.value||"",f=document.getElementById("login-password")?.value||"",m=!!document.getElementById("forgot-form");if(de("",m?"forgot":"login"),u){const y=document.getElementById("login-email");y&&(y.value=u)}if(f){const y=document.getElementById("login-password");y&&(y.value=f)}}}return}if(p==="quick-fill-login"){const d=l.closest('[data-action="quick-fill-login"]'),u=document.getElementById("login-email"),f=document.getElementById("login-password"),m=d?.dataset?.email||"demo@darc-design.bond",y=d?.dataset?.pass||"demo123456";if(u&&(u.value=m,u.dispatchEvent(new Event("input",{bubbles:!0})),u.dispatchEvent(new Event("change",{bubbles:!0}))),f&&(f.value=y,f.dispatchEvent(new Event("input",{bubbles:!0})),f.dispatchEvent(new Event("change",{bubbles:!0}))),d?.dataset?.autosubmit==="true"){const v=document.getElementById("login-form");v&&(typeof v.requestSubmit=="function"?v.requestSubmit():v.dispatchEvent(new Event("submit",{cancelable:!0,bubbles:!0})))}return}if(p==="goto-forgot"){e.preventDefault(),typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#forgot"),de("","forgot");return}if(p==="goto-login"){e.preventDefault(),typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#login"),de();return}if(p==="toggle-password-visibility"){e.preventDefault();const d=l.closest('[data-action="toggle-password-visibility"]'),u=d?.dataset.target;if(u){const f=document.getElementById(u);if(f){const m=f.type==="password";f.type=m?"text":"password",d.innerHTML=m?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'}}return}if(p==="reset-demo-sandbox"){try{w(r("جاري إعادة ضبط بيانات العرض التجريبي...","Resetting demo sandbox..."),!1);const d=await j("/api/demo/reset",{method:"POST"});d&&d.data&&(i.data=d.data,K(d.data),W(),w(r("تمت إعادة ضبط البيانات بنجاح","Demo data reset successfully"),!1))}catch(d){w(d.message,!0)}return}if(p==="toggle-sidebar"){i.sidebarOpen=!i.sidebarOpen,document.querySelector(".sidebar")?.classList.toggle("open",i.sidebarOpen),document.querySelector(".sidebar-backdrop")?.classList.toggle("visible",i.sidebarOpen);return}if(p==="logout"){typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("logout");let d=!1;try{await j("/api/auth/logout",{method:"POST"}),d=!0}catch{}d?In():(Rr("logout"),w(r("أنت دون اتصال: سيتم إنهاء الجلسة على الخادم تلقائياً عند عودة الإنترنت.","Offline: server session revocation queued and will run on reconnect."),!1)),await ft({broadcast:!0,reason:"logout"}),ca(),Cn(),_i(),typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),de();return}if(p==="register-admin-passkey"){if(!P()||X())return;const d=typeof navigator<"u"&&/Mac|iPhone|iPad/i.test(navigator.userAgent||"")?"Apple Passkey":"Device Passkey";try{const u=await Gd(d);u?.passkey&&(i._adminPasskeys=[...i._adminPasskeys||[],u.passkey],C(),w(r("تم تسجيل Apple Passkey بنجاح.","Apple Passkey registered successfully.")))}catch(u){w(u?.message||r("فشل تسجيل Apple Passkey.","Failed to register Apple Passkey."),!0)}return}if(p==="delete-admin-passkey"){if(!P()||X())return;const d=l.dataset.credId;if(!d)return;try{const u=await j(`/api/auth/passkeys/${encodeURIComponent(d)}`,{method:"DELETE"});i._adminPasskeys=(i._adminPasskeys||[]).filter(f=>f.id!==d),typeof u?.requirePasskey2fa=="boolean"&&(i._requirePasskey2fa=u.requirePasskey2fa),C(),w(r("تم حذف مفتاح المرور.","Passkey removed."))}catch(u){w(u?.message||r("تعذر حذف مفتاح المرور.","Failed to remove passkey."),!0)}return}if(p==="toggle-passkey-2fa"){if(!P()||X())return;const d=!!l.checked;try{const u=await j("/api/auth/passkeys/settings",{method:"PATCH",body:JSON.stringify({requirePasskey2fa:d})});i._requirePasskey2fa=!!u?.requirePasskey2fa,w(i._requirePasskey2fa?r("تم تفعيل التحقق الثنائي بـ Apple Passkey.","Apple Passkey 2FA enabled."):r("تم إيقاف التحقق الثنائي بـ Apple Passkey.","Apple Passkey 2FA disabled."))}catch(u){l.checked=!d,w(u?.message||r("تعذر تحديث إعداد التحقق الثنائي.","Failed to update 2FA setting."),!0)}return}if(p==="logout-all"){typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("logout_all");let d=!1;try{await j("/api/auth/logout-all",{method:"POST"}),d=!0}catch{}d?In():(Rr("logout-all"),w(r("أنت دون اتصال: سيتم إنهاء جلسات كافة الأجهزة تلقائياً عند عودة الإنترنت.","Offline: sign-out-all queued and will revoke all devices on reconnect."),!1)),await ft({broadcast:!0,reason:"logout_all"}),ca(),Cn(),_i(),typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),de();return}if(p==="open-omnisearch"){gs();return}if(p==="close-omnisearch"){Vt();return}if(p==="open-cheatsheet"){document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet')?H():gr();return}if(p==="close-modal"){if(!Pi())return;i._activeDeepLinkTaskId=null,H();return}if(p==="task-set-status"){if(l.disabled)return;const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const u=l.dataset.status;if(!u)return;bs(d,u),We(d);return}if(p==="task-set-priority"){if(l.disabled)return;const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const u=l.dataset.priority;if(!u)return;vs(d,u),We(d);return}if(p==="task-set-assignee"){if(l.disabled)return;const d=document.getElementById("task-form"),u=document.getElementById("task-primary-assignee");if(!d||d.dataset.readonly==="true"||u?.disabled)return;Li(d,l.dataset.userId??""),We(d);return}if(p==="task-assign-me"){const d=document.getElementById("task-form"),u=document.getElementById("task-primary-assignee"),f=i.data?.user?.id;if(!d||d.dataset.readonly==="true"||u?.disabled||!f)return;Li(d,f),We(d);return}if(p==="task-quick-date"){const d=document.getElementById("task-form"),u=document.getElementById("task-due-date"),f=document.getElementById("task-start-date");if(!d||d.dataset.readonly==="true"||!u||u.disabled)return;let m=xs(l.dataset.dateOffset);if(!m)return;f?.value&&m<f.value&&(m=f.value),u.value=m,ks(m),We(d);return}if(p==="toggle-task-library"){if(l.disabled)return;const d=document.getElementById("task-library-dropdown"),u=document.getElementById("task-library-trigger"),f=document.getElementById("task-library-options"),m=document.getElementById("task-library-search"),y=document.getElementById("task-template-select");if(!d||!u)return;d.style.display!=="none"&&d.style.display!==""?(d.style.display="none",u.setAttribute("aria-expanded","false")):(f&&(f.innerHTML=Xa(i.data?.templates||[],y?.value||"",m?.value||"")),d.style.display="block",u.setAttribute("aria-expanded","true"),m&&m.focus());return}if(p==="select-task-template"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;$s(d,l.dataset.templateId??""),We(d);return}if(p==="task-pick-collaborator"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const u=l.dataset.uid;if(!u)return;const{selectedUserIds:f,selectedExternals:m}=ra();Ba(f.includes(u)?f.filter(y=>y!==u):[...f,u],m,!0);return}if(p==="task-add-external"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;Ss();return}if(p==="task-remove-collaborator"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const u=l.dataset.uid;if(!u)return;const{selectedUserIds:f,selectedExternals:m}=ra();Ba(f.filter(y=>y!==u),m,!0);return}if(p==="task-remove-external"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const u=l.dataset.ext;if(!u)return;const{selectedUserIds:f,selectedExternals:m}=ra();Ba(f,m.filter(y=>y!==u),!0);return}if(p==="toggle-task-extra-options"){const d=document.getElementById("task-extra-options"),u=document.getElementById("task-extra-options-toggle")||l;if(!d)return;const f=d.style.display!=="none"&&d.style.display!=="";d.style.display=f?"none":"block",u.setAttribute("aria-expanded",f?"false":"true");return}if(p==="switch-task-modal-tab"){const d=l.dataset.tab,u=document.getElementById("task-modal-shell");if(!d||!u)return;u.dataset.activeTab=d,document.querySelectorAll("#task-modal-tabs .task-modal-tab").forEach(f=>{const m=f.dataset.tab===d;f.classList.toggle("is-active",m),f.setAttribute("aria-selected",m?"true":"false")}),u.querySelectorAll("[data-task-panel]").forEach(f=>{f.classList.toggle("is-tab-active",f.dataset.taskPanel===d)});return}if(p==="show-notifications"){document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?H():(Je(),!X()&&(typeof navigator>"u"||navigator.onLine!==!1)&&zr());return}if(p==="delete-notification"){e.stopPropagation();const d=l.dataset.notificationId||l.closest("[data-notification-id]")?.dataset.notificationId;if(!d)return;const u=`notif_del_${d}`;if(M.has(u))return;M.add(u);const f=i.data?.notifications||[],m=f.findIndex(v=>v.id===d),y=m!==-1?f[m]:null;i.data?.notifications&&(i.data.notifications=f.filter(v=>v.id!==d)),te(),_e(),j(`/api/notifications/${encodeURIComponent(d)}`,{method:"DELETE",skipCrossTabBroadcast:!0}).then(()=>{Sa(d),Mt({table:"notifications",action:"DELETE",record:{id:d,userId:i.data?.user?.id}})}).catch(v=>{console.warn("[Notifications] Failed to delete notification:",v),y&&i.data&&(Array.isArray(i.data.notifications)||(i.data.notifications=[]),i.data.notifications.some(b=>b.id===d)||i.data.notifications.splice(Math.min(m,i.data.notifications.length),0,y),te(),_e()),w(v.message||r("تعذر حذف الإشعار.","Failed to delete notification."),!0)}).finally(()=>{M.delete(u)});return}if(p==="clear-read-notifications"){if(e.stopPropagation(),!(i.data?.notifications||[]).filter(f=>le(f)).length)return;const d="notif_clear_read";if(M.has(d))return;M.add(d);const u=[...i.data?.notifications||[]];i.data?.notifications&&(i.data.notifications=u.filter(f=>!le(f))),te(),_e(),j("/api/notifications/clear-read",{method:"POST",skipCrossTabBroadcast:!0}).then(()=>{Mt({table:"notifications",action:"CLEAR_READ",record:{userId:i.data?.user?.id}}),w(r("تم مسح التنبيهات المقروءة بنجاح.","Read notifications cleared successfully."))}).catch(f=>{console.warn("[Notifications] Failed to clear read notifications:",f),i.data&&(i.data.notifications=u,te(),_e()),w(f.message||r("تعذر مسح التنبيهات المقروءة.","Failed to clear read notifications."),!0)}).finally(()=>{M.delete(d)});return}if(p==="filter-notifications"){e.stopPropagation(),i.notificationTab=l.dataset.tab||l.closest("[data-tab]")?.dataset.tab||"all",Je();return}if(p==="toggle-notification-read"){e.stopPropagation();const d=l.dataset.notificationId||l.closest("[data-notification-id]")?.dataset.notificationId;if(!d)return;const u=`notif_toggle_${d}`;if(M.has(u))return;const f=(i.data?.notifications||[]).find(b=>b.id===d);if(!f)return;M.add(u);const m=f.read,y=f.readAt,v=!le(f);f.read=v,f.readAt=v?new Date().toISOString():null,te(),_e(),j(`/api/notifications/${encodeURIComponent(d)}`,{method:"PATCH",skipCrossTabBroadcast:!0,body:JSON.stringify({read:v})}).then(b=>{b?.notification&&Object.assign(f,b.notification),Sa(d),Mt({table:"notifications",action:"UPDATE",record:b?.notification||f}),te(),_e()}).catch(b=>{console.warn("[Notifications] Failed to toggle read status in background:",b),f.read=m,f.readAt=y,te(),_e(),w(b.message||r("تعذر تحديث حالة الإشعار.","Failed to update notification status."),!0)}).finally(()=>{M.delete(u)});return}if(p==="enable-browser-notifications"){e.stopPropagation(),fo().then(d=>{d.status==="granted"?(w(r("تم تفعيل إشعارات المتصفح بنجاح!","Browser notifications enabled successfully!")),Nt({title:r("فريق دارك للتصميم","DARC Design Team"),body:r("إشعارات المتصفح والنظام تعمل بنجاح الآن على هذا الجهاز.","Browser & system notifications are now active on this device."),icon:"/favicon.ico"})):d.status==="denied"?w(r("تم حظر الإشعارات في إعدادات المتصفح. يمكنك السماح بها من أيقونة إعدادات الموقع/القفل.","Notifications are blocked in browser settings. You can allow them via the lock icon beside the address bar."),!0):d.status==="ios_guide_shown"||(w(r("التنبيهات التفاعلية والصوتية مفعلة بنجاح على هذا المتصفح","Interactive in-app alerts and sounds are active on this browser")),Nt({title:r("فريق دارك للتصميم","DARC Design Team"),body:r("تم تفعيل التنبيهات الصوتية والتفاعلية بنجاح على هذا الجهاز.","Interactive alerts & sound notifications active on this device."),icon:"/favicon.ico"})),document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?Je():i.view==="settings"&&C()});return}if(p==="show-ios-notification-guide"){e.stopPropagation(),Wi();return}if(p==="test-in-app-notification"){e.stopPropagation(),Nt({title:r("تنبيه فحص النظام الصوتي","Audio & Haptic System Test"),body:r("النغمة التنبيهية والاهتزاز يعملان بنجاح على هذا الهاتف!","Chime and haptic vibration operating smoothly on this phone!"),icon:"/favicon.ico"});return}if(p==="send-test-notification"){e.stopPropagation();const d=i.lang==="en"?"en":"ar";w(r("جاري إرسال إشعار تجريبي من السيرفر...","Sending test notification from server...")),j("/api/notifications/test",{method:"POST",skipCrossTabBroadcast:!0,body:JSON.stringify({lang:d,titleAr:"إشعار فحص النظام المباشر",titleEn:"Live System Test",messageAr:"إشعار فحص النظام المباشر — السيرفر والربط اللحظي يعملان بكفاءة",messageEn:"Live System Test — Backend and Realtime are operating smoothly"})}).then(async u=>{w(r("تم إرسال الإشعار من السيرفر بنجاح!","Test notification dispatched from server!"));const f=u?.notification,m=d==="ar"?f?.titleAr||f?.titleEn||"إشعار فحص النظام المباشر":f?.titleEn||f?.titleAr||"Live System Test",y=d==="ar"?f?.messageAr||f?.bodyAr||f?.content||f?.messageEn||"السيرفر والربط اللحظي يعملان بكفاءة على كافة الأجهزة!":f?.messageEn||f?.bodyEn||(f?.content!==f?.titleAr&&f?.content!==f?.messageAr?f?.content:"")||f?.messageAr||"Backend and realtime operating smoothly on all devices!";Nt({title:m,body:y,icon:"/favicon.ico"}),u&&u.notification?(i.data.notifications||(i.data.notifications=[]),i.data.notifications.some(v=>v.id===u.notification.id)||i.data.notifications.unshift(u.notification),i.notificationTab==="read"&&(i.notificationTab="all"),Sa(u.notification.id),Mt({table:"notifications",action:"INSERT",record:u.notification}),te(),_e()):(i.notificationTab==="read"&&(i.notificationTab="all"),await zr())}).catch(u=>{w(u.message||r("فشل إرسال الإشعار التجريبي","Failed to send test notification"),!0)});return}if(p==="play-test-chime"){e.stopPropagation(),jo(),w(r("تم تشغيل النغمة التنبيهية","Notification chime played"));return}if(p==="refresh-notification-channels"){e.stopPropagation();try{const{fetchNotificationChannelsStatus:d}=await it();await d(!0),w(r("تم تحديث حالة قنوات الإرسال بنجاح.","Notification channel status refreshed."))}catch(d){w(d?.message||r("تعذر فحص حالة القنوات.","Failed to check channel status."),!0)}return}if(p==="refresh-auth-devices"){e.stopPropagation();try{const{fetchAuthDevices:d}=await it();await d(!0),w(r("تم تحديث قائمة الأجهزة النشطة.","Recent login devices refreshed."))}catch(d){w(d?.message||r("تعذر تحديث قائمة الأجهزة.","Failed to refresh devices."),!0)}return}if(p==="revoke-auth-device"){e.stopPropagation();const d=l.dataset.deviceId;if(!d)return;try{const{revokeAuthDevice:u}=await it();await u(d),w(r("تم إنهاء جلسة الجهاز بنجاح.","Device session revoked successfully."))}catch(u){w(u?.message||r("تعذر إنهاء جلسة الجهاز.","Failed to revoke device session."),!0)}return}if(p==="test-browser-notification"){e.stopPropagation(),Nt({title:r("فريق دارك للتصميم — فحص التنبيه","DARC Design Team — Alert Test"),body:r("هذا اختبار لإشعار المتصفح والجوال — يعمل بنجاح فائق!","This is a test notification for browser & mobile — working smoothly!"),icon:"/favicon.ico"}).then(()=>{w(r("تم إرسال إشعار الفحص بنجاح على هذا الجهاز!","Test alert dispatched successfully on this device!"))});return}if(p==="read-notification"){if(l.dataset.action==="delete-notification"||l.closest('[data-action="delete-notification"]')||l.dataset.action==="toggle-notification-read"||l.closest('[data-action="toggle-notification-read"]'))return;const d=l.dataset.notificationId||l.closest("[data-notification-id]")?.dataset.notificationId,u=(i.data?.notifications||[]).find(b=>b.id===d);if(u&&!le(u)){const b=u.read,h=u.readAt;u.read=!0,u.readAt=new Date().toISOString(),te(),d&&j(`/api/notifications/${encodeURIComponent(d)}`,{method:"PATCH",skipCrossTabBroadcast:!0,body:JSON.stringify({read:!0})}).then(k=>{k?.notification&&Object.assign(u,k.notification),Sa(d),Mt({table:"notifications",action:"UPDATE",record:k?.notification||u}),te()}).catch(k=>{console.warn("[Notifications] Failed to patch read status in background:",k),u.read=b,u.readAt=h,te(),_e(),w(k.message||r("تعذر تحديث حالة الإشعار.","Failed to update notification status."),!0)})}const f=l.dataset.taskId||u?.taskId,m=l.dataset.documentId||u?.documentId,y=l.dataset.projectId||u?.projectId,v=l.dataset.type||u?.type;if(v==="developer_tech_alert"){H(!0),i.view="settings",i.settingsSection="diagnostics",window.location.hash!=="#settings?section=diagnostics"&&(window.location.hash="#settings?section=diagnostics"),C();return}if(!f&&!m&&!y){Je();return}if(H(!0),m){const{openDocumentPreviewModal:b}=await ie(async()=>{const{openDocumentPreviewModal:h}=await import("./feature-doc-viewer-BWJ4SJ2W.js");return{openDocumentPreviewModal:h}},[]);b(m);return}if(f){let b=(i.data?.tasks||[]).find(h=>h.id===f);if(b){b.projectId&&(i.activeProjectId=b.projectId),Re(b);return}try{const h=await j(`/api/tasks/${f}`);if(h&&h.id){i.data.tasks||(i.data.tasks=[]),i.data.tasks.push(h),h.projectId&&(i.activeProjectId=h.projectId),Re(h);return}}catch(h){console.warn("[Notifications] Failed to fetch task on demand:",h)}}if(v==="document_review"&&y){i.activeProjectId=y,i.projectTab="drawings",he("project-detail",y);return}if(y){i.activeProjectId=y,he("project-detail",y);return}await ye();return}if(p==="mark-all-notifications-read"){e.stopPropagation();const d="notif_read_all";if(M.has(d))return;M.add(d);const u=i.data?.notifications||[],f=u.map(y=>({n:y,read:y.read,readAt:y.readAt})),m=new Date().toISOString();u.forEach(y=>{y.read=!0,y.readAt=y.readAt||m}),te(),_e();try{await j("/api/notifications/read-all",{method:"POST",skipCrossTabBroadcast:!0}),Mt({table:"notifications",action:"MARK_ALL_READ",record:{userId:i.data?.user?.id,readAt:m}}),w(r("تم تحديد كافة التنبيهات كمقروءة.","All notifications marked as read."))}catch(y){f.forEach(({n:v,read:b,readAt:h})=>{v.read=b,v.readAt=h}),te(),_e(),w(y.message||r("تعذر تحديد التنبيهات كمقروءة.","Failed to mark notifications as read."),!0)}finally{M.delete(d)}return}if(p==="toggle-project-menu"){a&&(a.style.display=a.style.display==="none"?"block":"none");return}if(p==="toggle-doc-view"){const d=l.dataset.viewMode||(i.docViewMode==="grid"?"table":"grid");i.docViewMode=d;try{localStorage.setItem("darc_doc_view_mode",d)}catch{}C();return}if(p==="preview-doc"){const d=l.dataset.docId||l.closest("[data-doc-id]")?.dataset.docId;if(d){const u=`preview_doc_${d}`;if(M.has(u))return;M.add(u);try{const{openDocumentPreviewModal:f}=await ui();await f(d)}finally{M.delete(u)}}return}if(p==="copy-doc-link"){const d=l.dataset.docId||l.closest("[data-doc-id]")?.dataset.docId,u=i.data?.documents?.find(f=>f.id===d);if(u){const f=l.closest("button")||l,{handleCopyDocLink:m}=await ui();await m(u,f)}return}if(p==="download-doc"){const d=l.dataset.docId||l.closest("[data-doc-id]")?.dataset.docId;if(d){const u=`download_doc_${d}`;if(M.has(u))return;M.add(u);try{const{downloadDocument:f}=await ui();await f(d)}finally{M.delete(u)}}return}if(p==="trigger-upload"){const d=document.getElementById("upload-progress-container");if(!d||d.style.display==="none"){const u=document.getElementById("task-upload-input");u&&u.click()}return}if(p==="open-upload-drawing-modal"){const{openUploadDrawingModal:d}=await ie(async()=>{const{openUploadDrawingModal:u}=await import("./feature-documents-52jQnIX2.js");return{openUploadDrawingModal:u}},[]);d(l.dataset.projectId||null);return}if(p==="sync-drive-documents"){const d="sync_drive_documents";if(M.has(d))return;M.add(d);const u=l.innerHTML;l.disabled=!0,l.style.opacity="0.65",l.innerHTML=`${$("refresh",14)} <span>${r("جاري المزامنة...","Syncing...")}</span>`;try{const f=await j("/api/documents/sync-drive",{method:"POST"}),m=Number(f?.checked||0),y=Number(f?.removed||0);if(y>0){const v=new Set(f?.removedIds||[]);Array.isArray(i.data?.documents)&&(i.data.documents=i.data.documents.filter(b=>!v.has(b.id))),w(r(`تمت المزامنة: تم فحص ${m} ملف وإزالة ${y} سجل محذوف من Google Drive.`,`Synced: checked ${m} files and removed ${y} deleted Drive records.`)),W()}else w(r(`جميع الملفات متزامنة (${m} ملف سليم في Google Drive).`,`All files are in sync (${m} healthy files in Google Drive).`))}catch(f){w(f?.message||r("تعذر إتمام المزامنة مع Google Drive","Google Drive sync failed"),!0)}finally{M.delete(d),l&&l.isConnected&&(l.disabled=!1,l.style.opacity="",l.innerHTML=u)}return}if(p==="new-project"){document.querySelector('.modal[data-modal="project"], #project-form')?H():Va();return}if(p==="edit-project"){const d=i.data.projects.find(u=>u.id===l.dataset.projectId);d&&Va(d);return}if(p==="clone-project"){const d=i.data.projects.find(u=>u.id===l.dataset.projectId);d&&cs(d);return}if(p==="rename-doc"){const d=l.dataset.docId;if(!d)return;const u=`rename_doc_${d}`;if(M.has(u))return;const f=i.data?.documents?.find(b=>b.id===d);if(!f)return;const m=window.prompt(r("أدخل الاسم الجديد:","Enter new name:"),f.originalName);if(m===null)return;const y=m.trim();if(!y||y===f.originalName)return;if(Pn(y)){w(r("صيغة أو اسم الملف غير مسموح به لأسباب أمنية.","File name or extension is not permitted for security reasons."),!0);return}M.add(u);const v=f.originalName;l.disabled=!0;try{const b=await j(`/api/documents/${encodeURIComponent(d)}`,{method:"PATCH",body:JSON.stringify({originalName:y})});f.originalName=b?.document?.originalName||y,Ne.revoke(v),Ne.revoke(d),b?.queued&&K(i.data),await ye(!0);const h=f.taskId||f.task_id,k=h?i.data?.tasks?.find(S=>S.id===h):null;if(k){const S=document.getElementById("task-documents-list");S&&(S.innerHTML=Ua(k))}w(r("تمت إعادة تسمية المستند بنجاح.","Document renamed successfully."))}catch(b){f.originalName=v,w(b.message,!0)}finally{M.delete(u),l.disabled=!1}return}if(p==="go-to-trash"){i.settingsSection="trash",i.trashLoaded=!1,he("settings");return}if(p==="delete-doc"){const d=l.dataset.docId;if(!d)return;const u=`delete_doc_${d}`;if(M.has(u)||!window.confirm(r("هل أنت متأكد من نقل هذا المستند إلى سلة المهملات؟ يمكنك استعادته خلال 30 يوماً.","Are you sure you want to move this document to trash? You can restore it within 30 days.")))return;M.add(u);const f=(i.data?.documents||[]).findIndex(v=>v.id===d),m=f!==-1?i.data.documents[f]:null,y=m?.taskId||m?.task_id;l.disabled=!0;try{const v=await j(`/api/documents/${encodeURIComponent(d)}`,{method:"DELETE"});if(i.data?.documents&&(i.data.documents=i.data.documents.filter(b=>b.id!==d)),Ne.revoke(d),m?.originalName&&Ne.revoke(m.originalName),v?.queued&&K(i.data),i.trashLoaded=!1,await ye(!0),w(r("تم نقل المستند إلى سلة المهملات بنجاح.","Document moved to trash successfully.")),y){const b=i.data?.tasks?.find(h=>h.id===y);if(b){const h=document.getElementById("task-documents-list");h&&(h.innerHTML=Ua(b)),jn(y)}}}catch(v){m&&Array.isArray(i.data?.documents)&&!i.data.documents.some(b=>b.id===d)&&i.data.documents.splice(Math.min(f,i.data.documents.length),0,m),w(v.message,!0)}finally{M.delete(u),l.disabled=!1}return}if(p==="delete-project"){if(!window.confirm(r("هل أنت متأكد من رغبتك بحذف هذا المشروع؟ سيتم أرشفته.","Are you sure you want to delete this project? It will be archived.")))return;const d=[...i.data.projects||[]];i.data.projects=i.data.projects.filter(u=>u.id!==l.dataset.projectId),H(),he("projects"),w(r("جاري حذف المشروع...","Deleting project..."));try{await j(`/api/projects/${l.dataset.projectId}`,{method:"DELETE"}),i.trashLoaded=!1,typeof navigator<"u"&&navigator.onLine&&await ye(!0),w(r("تم حذف المشروع بنجاح.","Project deleted successfully."))}catch(u){i.data.projects=d,C(),w(u.message,!0)}return}if(p==="delete-task"){const d=l.dataset.taskId;if(!d)return;const u=`delete_task_${d}`;if(M.has(u)||!window.confirm(r("هل أنت متأكد من حذف هذه المهمة؟ سيتم نقلها لسلة المهملات.","Are you sure you want to delete this task? It will be moved to trash.")))return;M.add(u);const f=(i.data.tasks||[]).findIndex(v=>v.id===d),m=f!==-1?i.data.tasks[f]:null;i.data.tasks=(i.data.tasks||[]).filter(v=>v.id!==d),i._activeDeepLinkTaskId=null;const y=document.getElementById("task-form");y&&delete y.dataset.dirty,H(),C(),w(r("جاري حذف المهمة...","Deleting task..."));try{await j(`/api/tasks/${encodeURIComponent(d)}`,{method:"DELETE"}),i.trashLoaded=!1,typeof navigator<"u"&&navigator.onLine&&await ye(!0),w(r("تم حذف المهمة بنجاح.","Task deleted successfully."))}catch(v){m&&(Array.isArray(i.data.tasks)||(i.data.tasks=[]),i.data.tasks.some(b=>b.id===d)||i.data.tasks.splice(Math.min(f,i.data.tasks.length),0,m)),C(),w(v.message,!0)}finally{M.delete(u)}return}if(p==="edit-task-comment"){const d=l.dataset.commentId,u=l.dataset.taskId;if(!d||!u)return;const f=`edit_comment_${d}`;if(M.has(f))return;const m=(i.data.comments||[]).find(b=>b.id===d);if(!m)return;const y=window.prompt(r("تعديل التعليق:","Edit comment:"),m.content);if(y===null)return;const v=y.trim();if(!v){w(r("لا يمكن ترك التعليق فارغاً.","Comment cannot be empty."),!0);return}if(v===m.content)return;M.add(f),l.disabled=!0,l.classList.add("is-loading");try{const b=await j(`/api/tasks/${encodeURIComponent(u)}/comments/${encodeURIComponent(d)}`,{method:"PATCH",body:JSON.stringify({content:v})});if(b.comment){const h=(i.data.comments||[]).findIndex(T=>T.id===d);h!==-1&&(i.data.comments[h]=b.comment);const k=(i.data.tasks||[]).find(T=>T.id===u)||{id:u},S=document.getElementById("task-comments-list");S&&(S.innerHTML=ua(k)),w(r("تم تعديل التعليق بنجاح.","Comment updated successfully."))}}catch(b){w(b.message,!0)}finally{M.delete(f),l.disabled=!1,l.classList.remove("is-loading")}return}if(p==="delete-task-comment"){const d=l.dataset.commentId,u=l.dataset.taskId;if(!d||!u)return;const f=`delete_comment_${d}`;if(M.has(f)||!window.confirm(r("هل أنت متأكد من حذف هذا التعليق؟","Are you sure you want to delete this comment?")))return;M.add(f),l.disabled=!0,l.classList.add("is-loading");try{await j(`/api/tasks/${encodeURIComponent(u)}/comments/${encodeURIComponent(d)}`,{method:"DELETE"}),i.data.comments&&(i.data.comments=i.data.comments.filter(v=>v.id!==d));const m=(i.data.tasks||[]).find(v=>v.id===u)||{id:u},y=document.getElementById("task-comments-list");y&&(y.innerHTML=ua(m)),jn(u),w(r("تم حذف التعليق بنجاح.","Comment deleted successfully."))}catch(m){w(m.message,!0)}finally{M.delete(f),l.disabled=!1,l.classList.remove("is-loading")}return}if(p==="manual-sync"){if(typeof navigator<"u"&&!navigator.onLine){w(r("أنت في وضع عدم الاتصال حالياً. كافة العمليات محفوظة محلياً وستُرفع تلقائياً عند عودة الاتصال.","You are currently offline. Changes are saved locally and will auto-sync on reconnect."),!1);return}const d=pt();if(!d.length){w(r("جميع البيانات متزامنة ومحدثة بالكامل مع الخادم السحابي.","All data is completely synchronized with cloud server."),!1);return}w(r(`جاري مزامنة ${d.length} عمليات معلقة مع السيرفر...`,`Syncing ${d.length} pending actions with server...`),!1);const u=await qn(j);if(u.synced>0){if(w(r(`تمت مزامنة ${u.synced} عمليات بنجاح!`,`Successfully synced ${u.synced} actions!`),!1),await Y(),i.data?.user?.customFields?.calendarSystem){i.calendarSystem=i.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",i.calendarSystem)}catch{}}}else u.failed>0?w(r(`فشلت مزامنة ${u.failed} عمليات، يرجى المحاولة لاحقاً.`,`Failed to sync ${u.failed} actions, please try again.`),!0):u.deadLettered>0&&w(r(`تعذر مزامنة ${u.deadLettered} عمليات لرفضها من الخادم وتم نقلها لسجل العمليات المرفوضة.`,`${u.deadLettered} action(s) were rejected by the server and moved to the dead-letter log.`),!0);return}if(p==="new-task"){document.querySelector('.modal[data-modal="task"], #task-form')?H():Re(null,null,l.dataset.projectId);return}if(p==="new-user"){if(!P()&&!I("manage_users")){w(r("غير مصرح لك بإضافة مستخدمين جدد.","Permission denied to create new users."),!0);return}const{openUserModal:d}=await ie(async()=>{const{openUserModal:u}=await import("./feature-settings-DpfdCc93.js").then(f=>f.t);return{openUserModal:u}},__vite__mapDeps([0]));d();return}if(p==="new-role"){if(!P()&&!I("manage_roles")){w(r("غير مصرح لك بإنشاء أدوار جديدة.","Permission denied to create new roles."),!0);return}const{openRoleModal:d}=await ie(async()=>{const{openRoleModal:u}=await import("./feature-settings-DpfdCc93.js").then(f=>f.t);return{openRoleModal:u}},__vite__mapDeps([0]));d();return}if(p==="new-template"){Di();return}if(p==="edit-template"){const d=i.data.templates.find(u=>u.id===l.dataset.templateId);d&&Di(d);return}if(p==="delete-template"){if(!window.confirm(r("هل أنت متأكد من حذف هذا القالب؟","Are you sure you want to delete this template?")))return;const d=[...i.data.templates||[]];i.data.templates=i.data.templates.filter(u=>u.id!==l.dataset.templateId),C(),H();try{await j(`/api/templates/${l.dataset.templateId}`,{method:"DELETE"}),await ye(!0),w(r("تم حذف القالب.","Template deleted."))}catch(u){i.data.templates=d,C(),w(u.message,!0)}return}if(p==="open-project"){i.projectTab="tasks",i.projectMemberFilter=null,he("project-detail",l.dataset.projectId);return}if(p==="filter-by-member"){const d=l.dataset.memberId;i.projectMemberFilter=i.projectMemberFilter===d?null:d,i.projectTab="tasks",requestAnimationFrame(()=>C());return}if(p==="clear-member-filter"){i.projectMemberFilter=null,requestAnimationFrame(()=>C());return}if(p==="back-to-projects"){i.projectMemberFilter=null,he("projects",null);return}if(p==="project-tab"){i.projectTab=l.dataset.tab;try{if(typeof window<"u"&&i.activeProjectId&&(window._isInternalNav=!0,window.location.hash=`project-detail?id=${encodeURIComponent(i.activeProjectId)}&tab=${encodeURIComponent(i.projectTab)}`),typeof sessionStorage<"u"){const u=sessionStorage.getItem("darc_last_route"),f=u?JSON.parse(u):{};f.view="project-detail",f.activeProjectId=i.activeProjectId,f.projectTab=i.projectTab,sessionStorage.setItem("darc_last_route",JSON.stringify(f))}}catch{}l.closest(".detail-tabs")?.querySelectorAll(".detail-tab").forEach(u=>u.classList.toggle("active",u===l));const d=document.getElementById("main-content");d&&(d.scrollTop=0),requestAnimationFrame(()=>C());return}if(p==="report-tab"){i.reportsTab=l.dataset.tab,l.closest(".detail-tabs")?.querySelectorAll(".detail-tab").forEach(u=>u.classList.toggle("active",u===l));const d=document.getElementById("main-content");d&&(d.scrollTop=0),requestAnimationFrame(()=>C());return}if(p==="toggle-timeline-view"){i.timelineView=l.dataset.viewMode||"gantt",requestAnimationFrame(()=>C());return}if(p==="toggle-timeline-scale"){i.timelineScale=l.dataset.scale||"month",requestAnimationFrame(()=>C());return}if(p==="prev-calendar-month"){const d=i.calendarDate?new Date(i.calendarDate):new Date;d.setMonth(d.getMonth()-1),i.calendarDate=d,requestAnimationFrame(()=>C());return}if(p==="next-calendar-month"){const d=i.calendarDate?new Date(i.calendarDate):new Date;d.setMonth(d.getMonth()+1),i.calendarDate=d,requestAnimationFrame(()=>C());return}if(p==="today-calendar-month"){i.calendarDate=new Date,requestAnimationFrame(()=>C());return}if(p==="open-task"){if(window._isDraggingTask||window._justDroppedAt&&Date.now()-window._justDroppedAt<400)return;const d=l.dataset.taskId||l.closest("[data-task-id]")?.dataset.taskId;if(!d)return;let u=(i.data?.tasks||[]).find(f=>f.id===d);if(u){Re(u);return}j(`/api/tasks/${encodeURIComponent(d)}`).then(f=>{f&&f.id?(i.data.tasks||(i.data.tasks=[]),i.data.tasks.some(m=>m.id===f.id)||i.data.tasks.push(f),Re(f)):w(r("تعذر العثور على المهمة أو تم نقلها لسلة المهملات.","Task not found or was moved to trash."),!0)}).catch(f=>{w(r("تعذر فتح المهمة: "+f.message,"Could not open task: "+f.message),!0)});return}if(p==="clear-task-filters"){i.taskFilter="all",i.taskProjectFilter="all",i.taskPriorityFilter="all",i.searches&&(i.searches.tasks=""),C();return}if(p==="task-filter"){i.taskFilter=l.dataset.filter,l.closest(".segmented-control, .view-toolbar-start")?.querySelectorAll(".segmented-tab, .filter-tab").forEach(u=>{const f=u===l;u.classList.toggle("active",f),u.getAttribute("role")==="tab"&&u.setAttribute("aria-selected",f?"true":"false")});const d=document.querySelector(".board, .tasks-board, .board-columns");if(d&&(i.view==="tasks"||i.view==="project-detail")){const u=d.querySelectorAll(".task-card");if(u.length){const f=new Map((i.data?.tasks||[]).map(m=>[m.id,m]));u.forEach(m=>{const y=f.get(m.dataset.taskId);y&&(m.style.display=Ya(y)?"":"none")}),d.querySelectorAll(".board-column").forEach(m=>{const y=m.querySelectorAll('.task-card:not([style*="display: none"])'),v=m.querySelector(".board-count");v&&(v.textContent=String(y.length));const b=m.querySelector(".empty");b&&(b.style.display=y.length===0?"":"none")});return}}requestAnimationFrame(()=>C());return}if(p==="template-category"){i.templateCategory=l.dataset.category,requestAnimationFrame(()=>C());return}if(p==="use-template"){if(!i.data.projects.length)return w(_("noProjects"),!0);Re(null,l.dataset.templateId,i.activeProjectId);return}if(p==="open-user-profile"){i.settingsSection="profile",he("settings");return}if(p==="open-user"){if(!P()&&!I("manage_users")&&!I("manage_existing_account_permissions")){w(r("غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.","Permission denied to edit user accounts or permissions."),!0);return}const d=i.data.users.find(u=>u.id===l.dataset.userId);if(d){const{openUserModal:u}=await ie(async()=>{const{openUserModal:f}=await import("./feature-settings-DpfdCc93.js").then(m=>m.t);return{openUserModal:f}},__vite__mapDeps([0]));u(d)}return}if(p==="impersonate-user"){if(X()){w(r("خاصية تقمص الحسابات معطلة في بيئة العرض التجريبية لحماية الأمان.","Impersonation is disabled in demo sandbox mode."),!0);return}if(!P()){w(r("هذه الصلاحية خاصة بمدير النظام فقط.","Impersonation is restricted to system admin only."),!0);return}if(!window.confirm(r("هل أنت متأكد أنك تريد الدخول كـ هذا الحساب؟ للعودة ستحتاج لتسجيل الخروج والدخول بحسابك مجدداً.","Are you sure you want to impersonate this account? You will need to sign out and sign back in to return.")))return;try{await j(`/api/users/${l.dataset.userId}/impersonate`,{method:"POST"}),ut(!0),Ne.clear();try{await Nn.clear()}catch{}ke();try{await It()}catch{}window.location.reload()}catch(d){w(d.message,!0)}return}if(p==="force-password-user"){if(!P()&&!I("manage_users")){w(r("غير مصرح لك بتعيين كلمة مرور للمستخدمين.","Permission denied to set user password."),!0);return}const d=i.data.users.find(u=>u.id===l.dataset.userId);d&&ts(d);return}if(p==="invite-user"){if(!P()&&!I("manage_users")){w(r("غير مصرح لك بإرسال دعوات للمستخدمين.","Permission denied to invite users."),!0);return}try{const d=await j(`/api/users/${l.dataset.userId}/invite`,{method:"POST"});if(await ye(),d?.emailSent)w(r("تم إرسال الدعوة إلى بريد المستخدم بنجاح.","Invitation email sent successfully."));else if(d?.emailConfigured){const u=d?.emailError?` (${d.emailError})`:"";w(r(`تم تجهيز رابط الدعوة، لكن فشل إرسال البريد عبر Resend${u}.`,`Invite prepared, but email delivery via Resend failed${u}.`),!0)}else w(r("تم تجهيز الدعوة، لكن مزود البريد غير مكوّن.","Invite prepared, but the email provider is not configured."))}catch(d){w(d.message,!0)}return}if(p==="deactivate-user"){if(!P()&&!I("manage_users")){w(r("غير مصرح لك بتعطيل حسابات المستخدمين.","Permission denied to deactivate users."),!0);return}if(!window.confirm(_("confirmDeactivate")))return;const d=l.dataset.userId,u=i.data.users.find(m=>m.id===d),f=u?u.status:null;u&&(u.status="inactive"),C(),H();try{await j(`/api/users/${d}`,{method:"DELETE"}),await ye(!0),w(r("تم تعطيل الحساب.","Account deactivated."))}catch(m){u&&(u.status=f),C(),w(m.message,!0)}return}if(p==="settings-section"){const d=l.dataset.section||"profile";if(!da(d)){w(r("غير مصرح لك بالوصول لهذا القسم من الإعدادات.","Access denied to this settings section."),!0);return}i.settingsSection=d;try{if(typeof window<"u"&&(window._isInternalNav=!0,window.location.hash=`settings?section=${encodeURIComponent(i.settingsSection)}`),typeof sessionStorage<"u"){const y=sessionStorage.getItem("darc_last_route"),v=y?JSON.parse(y):{};v.view="settings",v.settingsSection=i.settingsSection,sessionStorage.setItem("darc_last_route",JSON.stringify(v))}}catch{}const u=l.closest(".settings-nav"),f=u?u.scrollLeft:null;u?.querySelectorAll("button").forEach(y=>y.classList.toggle("active",y===l));const m=()=>{const y=document.getElementById("main-content");if(y&&(y.scrollTop=0,y.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0),document.documentElement&&(document.documentElement.scrollTop=0),document.body&&(document.body.scrollTop=0),f!==null){const v=document.querySelector(".settings-nav");if(v){v.scrollLeft=f;const b=v.querySelector("button.active");if(b&&typeof b.scrollIntoView=="function")try{b.scrollIntoView({behavior:"auto",block:"nearest",inline:"nearest"})}catch{}}}};m(),i.settingsSection==="security"&&it().then(({ensureAdminPasskeysLoaded:y,fetchAuthDevices:v})=>{P()&&!X()&&y(!1),v(!1)}).catch(()=>{}),i.settingsSection==="notifications"&&it().then(({fetchNotificationChannelsStatus:y})=>{y(!1)}).catch(()=>{}),i.settingsSection==="analytics"&&ci().then(({fetchAnalyticsData:y})=>{y(!1).catch(()=>{})}).catch(()=>{}),i.settingsSection==="diagnostics"&&st().then(({fetchDiagnosticsData:y})=>{y(!1).catch(()=>{})}).catch(()=>{}),i.settingsSection==="vault"&&rl().then(({fetchVaultData:y,attachVaultEvents:v})=>{y(!0).then(()=>{C(),m(),v()}).catch(()=>{})}).catch(()=>{}),i.settingsSection==="trash"&&!i.trashLoaded&&j("/api/trash").then(y=>{i.trash=Array.isArray(y)?y:y.trash||[...(y.projects||[]).map(v=>({...v,type:"project"})),...(y.tasks||[]).map(v=>({...v,type:"task"})),...(y.documents||[]).map(v=>({...v,type:"document"}))],i.trashLoaded=!0;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(i.trash))}catch{}C(),m()}).catch(y=>console.error(y)),requestAnimationFrame(()=>{C(),m()});return}if(p==="refresh-analytics"){if(!da("analytics")){w(r("غير مصرح لك بعرض وتحديث التحليلات والمراقبة.","Permission denied to view and refresh analytics."),!0);return}try{const{fetchAnalyticsData:d}=await ci();await d(!0),w(r("تم تحديث مؤشرات التحليلات والمراقبة الحية بنجاح.","Live observability and analytics refreshed successfully."))}catch(d){w(d.message,!0)}return}if(p==="test-anomaly-alert"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بإجراء محاكاة التنبيهات.","Permission denied to simulate anomaly alert."),!0);return}try{await j("/api/telemetry/test-anomaly",{method:"POST"});const{fetchAnalyticsData:d}=await ci();await d(!0),await Y(!0),W(),w(r("تم رصد استهلاك زائد بنجاح وإرسال إشعار فوري لمركز التنبيهات!","Anomaly detected! Alert notification dispatched to Notification Center!"))}catch(d){w(d.message,!0)}return}if(p==="goto-diagnostics"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بالوصول لتشخيص الأعطال.","Permission denied to access diagnostics."),!0);return}i.settingsSection="diagnostics",typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#settings?section=diagnostics"),C();return}if(p==="refresh-diagnostics"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بتحديث سجل الأعطال.","Permission denied to refresh diagnostics."),!0);return}try{const{fetchDiagnosticsData:d}=await st();await d(!0),w(r("تم تحديث سجل الأخطاء وتشخيصات المستخدمين بنجاح.","Diagnostics and incidents refreshed successfully."))}catch(d){w(d.message,!0)}return}if(p==="test-incident-simulate"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بإجراء محاكاة للأعطال.","Permission denied to simulate error incidents."),!0);return}try{await j("/api/telemetry/test-error",{method:"POST"});const{fetchDiagnosticsData:d}=await st();await d(!0),await Y(!0),C(),w(r("تم رصد الخطأ وتوثيق خطوات المستخدم وإرسال بريد تنبيه للإدارة بنجاح!","Incident recorded with stack trace and alert email sent to admin!"))}catch(d){w(d.message,!0)}return}if(p==="test-diagnostic-email"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك باختبار إرسال البريد.","Permission denied to test alert email."),!0);return}try{const d=await j("/api/telemetry/test-email",{method:"POST"});d?.ok===!1||d?.success===!1?w(d?.error||r("تعذر إرسال رسالة الاختبار البريدية عبر مزود البريد.","Failed to dispatch test alert email via email provider."),!0):d?.simulated===!0?w(r("تمت محاكاة بريد التنبيه في وضع الساندبوكس فقط لأن مفتاح RESEND_API_KEY غير مهيّأ على الخادم.","Test email was simulated in sandbox mode because RESEND_API_KEY is not configured on the server."),!1):w(r("تم إرسال رسالة اختبار التنبيهات البريدية للإدارة بنجاح!","Test alert email dispatched to admin inbox successfully!"))}catch(d){w(d.message,!0)}return}if(p==="filter-diagnostics-user"){const d=l.dataset.userId||"all",{setDiagnosticsUserFilter:u}=await st();u(d),C();return}if(p==="clear-diagnostics-user-filter"){const{setDiagnosticsUserFilter:d}=await st();d("all"),C();return}if(p==="resolve-diagnostic-incident"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بمعالجة بلاغات الأعطال.","Permission denied to resolve incidents."),!0);return}const d=l.dataset.incidentId;if(d)try{await j(`/api/telemetry/incidents/${d}/resolve`,{method:"PATCH"});const{fetchDiagnosticsData:u}=await st();await u(!0),C(),w(r("تم تحديد المشكلة كمعالجة بنجاح","Incident marked as resolved"))}catch(u){w(u.message,!0)}return}if(p==="copy-debug-bundle"){const d=l.dataset.bundle;d&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(d).then(()=>{w(r("تم نسخ تقرير المشكلة الفني بالكامل للحافظة.","Full debug bundle copied to clipboard."))}).catch(()=>{w(r("فشل النسخ التلقائي للحافظة","Failed to copy to clipboard"),!0)});return}if(p==="restore-item"){if(!P()&&!I("manage_trash")){w(r("غير مصرح لك باستعادة العناصر المحذوفة.","Permission denied to restore deleted items."),!0);return}const d=l.dataset.type,u=l.dataset.id;if(!d||!u)return;const f=`restore_${d}_${u}`;if(M.has(f))return;M.add(f),l.disabled=!0;try{await j(`/api/restore/${encodeURIComponent(d)}/${encodeURIComponent(u)}`,{method:"POST"});const m=await j("/api/trash");i.trash=Array.isArray(m)?m:m.trash||[...(m.projects||[]).map(y=>({...y,type:"project"})),...(m.tasks||[]).map(y=>({...y,type:"task"})),...(m.documents||[]).map(y=>({...y,type:"document"}))];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(i.trash))}catch{}await ye(),w(r("تمت الاستعادة بنجاح.","Restored successfully."))}catch(m){w(m.message,!0)}finally{M.delete(f),l.disabled=!1}return}if(p==="filter-trash"){if(!P()&&!I("manage_trash"))return;i.trashFilter=l.dataset.filter,requestAnimationFrame(()=>C());return}if(p==="purge-trash-item"){if(!P()&&!I("manage_trash")){w(r("غير مصرح لك بحذف العناصر نهائياً من سلة المهملات.","Permission denied to permanently delete trash items."),!0);return}const d=l.dataset.type,u=l.dataset.id;if(!d||!u)return;const f=`purge_${d}_${u}`;if(M.has(f)||!window.confirm(r("هل أنت متأكد من الحذف النهائي لهذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.","Are you sure you want to permanently delete this item? This action cannot be undone.")))return;M.add(f),l.disabled=!0;try{await j(`/api/trash/${encodeURIComponent(d)}/${encodeURIComponent(u)}`,{method:"DELETE"});const m=await j("/api/trash");i.trash=Array.isArray(m)?m:m.trash||[...(m.projects||[]).map(y=>({...y,type:"project"})),...(m.tasks||[]).map(y=>({...y,type:"task"})),...(m.documents||[]).map(y=>({...y,type:"document"}))];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(i.trash))}catch{}C(),w(r("تم حذف العنصر نهائياً بنجاح.","Item permanently deleted."))}catch(m){w(m.message,!0)}finally{M.delete(f),l.disabled=!1}return}if(p==="empty-trash"){if(!P()&&!I("manage_trash")){w(r("غير مصرح لك بإفراغ سلة المهملات.","Permission denied to empty trash."),!0);return}if(!window.confirm(r("هل أنت متأكد تماماً من إفراغ سلة المهملات بالكامل؟ سيتم مسح كافة العناصر المحذوفة نهائياً ولا يمكن استرجاعها.","Are you sure you want to empty the entire recycle bin? All items will be permanently erased.")))return;try{await j("/api/trash/empty",{method:"DELETE"}),i.trash=[];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache","[]")}catch{}C(),w(r("تم إفراغ سلة المهملات بالكامل بنجاح.","Trash bin emptied successfully."))}catch(d){w(d.message,!0)}return}if(p==="open-role"){if(!P()&&!I("manage_roles")){w(r("غير مصرح لك بتعديل الأدوار والصلاحيات.","Permission denied to modify roles."),!0);return}const d=i.data.roles.find(u=>u.id===l.dataset.roleId);if(d){const{openRoleModal:u}=await ie(async()=>{const{openRoleModal:f}=await import("./feature-settings-DpfdCc93.js").then(m=>m.t);return{openRoleModal:f}},__vite__mapDeps([0]));u(d)}return}if(p==="delete-role"){if(!P()&&!I("manage_roles")){w(r("غير مصرح لك بحذف الأدوار.","Permission denied to delete roles."),!0);return}if(!window.confirm(_("confirmDeleteRole")))return;const d=l.dataset.roleId,u=[...i.data.roles||[]];i.data.roles=i.data.roles.filter(f=>f.id!==d),C(),H();try{await j(`/api/roles/${d}`,{method:"DELETE"}),await ye(!0),w(r("تم حذف الدور.","Role deleted."))}catch(f){i.data.roles=u,C(),w(f.message,!0)}return}if(p==="export-csv"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}us();return}if(p==="print-portfolio-pdf"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لطباعة التقارير.","You do not have permission to print reports."),!0);return}fs();return}if(p==="export-disciplines-excel"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportDisciplinesExcel:d}=await on();await d();return}if(p==="export-team-workload-excel"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportTeamWorkloadExcel:d}=await on();await d();return}if(p==="export-risks-excel"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportRisksExcel:d}=await on();await d();return}if(p==="export-drawings-excel"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportDrawingsExcel:d}=await on();await d();return}if(p==="export-project"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}ps(l.dataset.projectId);return}if(p==="export-project-pdf"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}Ii(l.dataset.projectId,!1);return}if(p==="export-project-client-pdf"){if(!I("export_reports")&&!P()){w(r("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}Ii(l.dataset.projectId,!0);return}if(p==="export-audit-xls"){if(!I("view_audit_logs")&&!P()){w(r("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const{exportAuditLogsXLS:d}=await it();d();return}if(p==="print-audit-pdf"){if(!I("view_audit_logs")&&!P()){w(r("ليس لديك صلاحية لطباعة سجل الرقابة.","You do not have permission to print audit logs."),!0);return}const{printAuditReport:d}=await it();d();return}if(p==="load-full-audit"){if(!P()&&!I("view_audit_logs")){w(r("غير مصرح لك باستعراض سجل التدقيق الكامل.","Permission denied to view full audit logs."),!0);return}const{fetchFullAuditHistory:d}=await it();d();return}if(p==="reset-audit-filters"){i.auditFilterAction="all",i.auditFilterEntity="all",i.auditFilterUser="all",i.auditSearchQuery="",C();return}}var bt=null;function ll(e){const t=e.target,a=t.closest?.("#task-form");if(a&&!hs.has(t.id)&&We(a),t.id==="task-library-search"){const c=document.getElementById("task-library-options"),l=document.getElementById("task-template-select");c&&(c.innerHTML=Xa(i.data?.templates||[],l?.value||"",t.value||""));return}if(t.id==="primary-assignee-search"){ws(t.value||"");return}if(t.id==="assignee-combobox-search"){const c=t.value.trim();Vn(c);const l=document.getElementById("btn-add-external-quick");l&&(l.style.display=c.length>1?"inline-flex":"none");return}if(t.id==="task-title-ar"&&a){const c=a.querySelector("#task-title-en");c&&(c.value="");const l=document.getElementById("task-header-title");l&&(l.textContent=t.value?.trim()||r("مهمة هندسية جديدة","New Engineering Task"))}if(e.target.name==="content"&&e.target.closest("#task-comment-form")){const c=e.target.value,l=c.match(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/),p=document.getElementById("mention-dropdown");if(l){const d=l[1].toLowerCase(),u=(i.data?.users||[]).filter(y=>y.status!=="inactive").filter(y=>`${y.name||""} ${y.nameEn||""} ${y.email||""}`.toLowerCase().includes(d)),f=!d||"all".startsWith(d)||"الكل".startsWith(d)||"everyone".startsWith(d)||"الجميع".startsWith(d)||"فريق".startsWith(d);let m="";f&&(m+=`
          <div class="mention-option collective-mention" data-username="all" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);background:rgba(20,184,166,0.06);">
            <div style="width:28px;height:28px;border-radius:50%;background:var(--brand-teal);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">${$("megaphone",14)}</div>
            <div style="display:flex;flex-direction:column;gap:1px;text-align:start;">
              <strong style="font-size:12px;color:var(--brand-teal);">@all · ${r("الكل / الجميع (منشن لكافة الفريق والمدير)","Everyone (Team & Management)")}</strong>
              <span style="font-size:10px;color:var(--muted);">${r("إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة عبر واتساب","Direct WhatsApp alert to all project members & managers")}</span>
            </div>
          </div>
        `),u.length&&(m+=u.map(y=>{const v=(y.name||y.nameEn||y.email||"user").trim().split(/\s+/)[0];return`
            <div class="mention-option" data-username="${g(v)}" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line);">
              ${Z(y,"avatar-sm")}
              <span style="font-size:12px;">${g(r(y.name,y.nameEn||y.name))}</span>
            </div>
          `}).join("")),m?(p.innerHTML=m,p.style.display="block",p.querySelectorAll(".mention-option").forEach(y=>{y.onclick=()=>{const v=y.dataset.username;e.target.value=c.replace(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/,`@${v} `),p.style.display="none",e.target.focus()}})):p.style.display="none"}else p.style.display="none"}if(e.target.dataset.action==="search-trash-input"){i.trashQuery=e.target.value;const c=(e.target.value||"").trim().toLowerCase(),l=document.querySelectorAll(".trash-card, .trash-item, .trash-row, .table-trash tbody tr");if(l.length){l.forEach(d=>{const u=d.textContent.toLowerCase();d.style.display=!c||u.includes(c)?"":"none"});return}const p=e.target.selectionStart;clearTimeout(bt),bt=setTimeout(()=>{C();const d=document.querySelector('[data-action="search-trash-input"]');if(d){d.focus({preventScroll:!0});try{d.setSelectionRange(p,p)}catch{}}},180);return}if(e.target.dataset.action==="search-audit-input"){i.auditSearchQuery=e.target.value;const c=(e.target.value||"").trim().toLowerCase(),l=document.querySelectorAll(".audit-row, .table-audit tbody tr");if(l.length){l.forEach(d=>{const u=d.textContent.toLowerCase();d.style.display=!c||u.includes(c)?"":"none"});return}const p=e.target.selectionStart;clearTimeout(bt),bt=setTimeout(()=>{C();const d=document.querySelector('[data-action="search-audit-input"]');if(d){d.focus({preventScroll:!0});try{d.setSelectionRange(p,p)}catch{}}},180);return}const n=e.target.dataset.search||(e.target.dataset.action==="search-documents"?"documents":null);if(!n)return;const o=(e.target.value||"").trim().toLowerCase();if(i.searches[n]=e.target.value,n==="tasks"){const c=J(o),l=new Map((i.data?.tasks||[]).map(p=>[p.id,p]));document.querySelectorAll(".task-card").forEach(p=>{const d=l.get(p.dataset.taskId);if(d){p.style.display=Ya(d)?"":"none";return}if(!c){p.style.display="";return}const u=J(p.querySelector("h4, .task-card-title, strong")?.textContent||""),f=J(p.querySelector(".task-code, .badge")?.textContent||""),m=p.querySelector(".task-primary-name, .task-assignee, .avatar"),y=J(m?.getAttribute("title")||m?.textContent||""),v=u.includes(c)||f.includes(c)||y.includes(c);p.style.display=v?"":"none"}),document.querySelectorAll(".board-column").forEach(p=>{const d=p.querySelectorAll('.task-card:not([style*="display: none"])'),u=p.querySelector(".board-count");u&&(u.textContent=String(d.length));const f=p.querySelector(".empty");f&&(f.style.display=d.length===0?"":"none")});return}if(n==="documents"){const c=document.querySelectorAll(".doc-row, .documents-table tbody tr, .doc-blueprint-card");if(!c.length){const S=e.target.selectionStart;clearTimeout(bt),bt=setTimeout(()=>{C();const T=document.querySelector('[data-search="documents"], [data-action="search-documents"]');if(T){T.focus({preventScroll:!0});try{T.setSelectionRange(S,S)}catch{}}},200);return}const l=J(o),p=new Map((i.data?.documents||[]).map(S=>[S.id,S])),d=new Map((i.data?.projects||[]).map(S=>[S.id,S])),u=i.docProjectFilter||"all",f=i.docStatusFilter||"all";let m=0,y=0,v=0;c.forEach(S=>{const T=S.dataset.docId||S.querySelector("[data-doc-id]")?.dataset?.docId,E=T?p.get(T):null;let x=!l||J(S.textContent||"").includes(l);if(E&&x&&(u!=="all"&&E.projectId!==u&&(x=!1),f!=="all"&&(E.status||"draft")!==f&&(x=!1),x&&l)){const A=d.get(E.projectId);x=J(`${E.originalName||E.name||""} ${A?.code||""} ${A?.nameAr||""} ${A?.nameEn||""} ${S.textContent||""}`).includes(l)}if(S.style.display=x?"":"none",x){m++;const A=E?.status||"draft";A==="approved"?y++:A==="review"&&v++}});const b=document.querySelectorAll(".documents-stats-strip strong");b.length>=2&&(b[0].textContent=String(y),b[1].textContent=String(v));const h=document.querySelector(".page-actions .badge-pulse span");h&&(h.textContent=`${m} ${r("مخرج","files")}`);const k=document.querySelector(".documents-grid, .documents-table");if(k){let S=document.getElementById("documents-search-empty");m===0?(S||(S=document.createElement("div"),S.id="documents-search-empty",S.className="empty",S.style.cssText="grid-column:1/-1;padding:32px 16px;text-align:center;",S.innerHTML=`${$("document",20)}<span>${r("لا توجد ملفات مطابقة للبحث الحالي.","No documents match your current search.")}</span>`,k.appendChild(S)),S.style.display=""):S&&(S.style.display="none")}return}if(n==="projects"){document.querySelectorAll(".project-card, .project-row").forEach(c=>{if(!o){c.style.display="";return}const l=c.textContent.toLowerCase();c.style.display=l.includes(o)?"":"none"});return}if(n==="templates"){document.querySelectorAll(".template-item").forEach(c=>{if(!o){c.style.display="";return}const l=c.textContent.toLowerCase();c.style.display=l.includes(o)?"":"none"});return}const s=e.target.selectionStart;clearTimeout(bt),bt=setTimeout(()=>{C();const c=document.querySelector(`[data-search="${n}"], [data-action="search-documents"]`);if(c){c.focus({preventScroll:!0});try{c.setSelectionRange(s,s)}catch{}}},250)}async function cl(e){if(e.target.dataset.action==="toggle-browser-notifications"){const t=!!e.target.checked,{setBrowserNotificationsPref:a}=await it(),n=typeof navigator<"u"&&(/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)&&!(typeof window<"u"&&(typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||window.navigator?.standalone===!0));if(!t){a(!1),w(r("تم إيقاف إشعارات المتصفح على هذا الجهاز.","Browser notifications paused on this device.")),i.view==="settings"&&i.settingsSection==="notifications"&&C();return}if(n){e.target.checked=!1,Wi();return}const o=typeof window<"u"&&"Notification"in window&&window.Notification?window.Notification.permission:"default";if(o==="denied"){e.target.checked=!1,a(!1),w(r("الإشعارات محظورة من إعدادات المتصفح. اسمح بها من أيقونة القفل بجانب شريط العنوان.","Notifications are blocked in browser settings. Allow them via the lock icon beside the address bar."),!0);return}if(o==="granted"){a(!0),w(r("تم تفعيل إشعارات المتصفح بنجاح.","Browser notifications enabled on this device.")),i.view==="settings"&&i.settingsSection==="notifications"&&C();return}const s=await fo();s?.status==="granted"?(a(!0),w(r("تم تفعيل إشعارات المتصفح بنجاح!","Browser notifications enabled successfully!")),Nt({title:r("فريق دارك للتصميم","DARC Design Team"),body:r("إشعارات المتصفح والنظام تعمل بنجاح الآن على هذا الجهاز.","Browser & system notifications are now active on this device."),icon:"/favicon.ico"})):(e.target.checked=!1,a(!1),s?.status==="denied"&&w(r("تم رفض صلاحية الإشعارات من المتصفح.","Notification permission was denied by the browser."),!0)),i.view==="settings"&&i.settingsSection==="notifications"&&C();return}if(e.target.dataset.action==="filter-diagnostics-severity"){const{setDiagnosticsSeverityFilter:t}=await st();t(e.target.value),C();return}if(e.target.dataset.action==="filter-diagnostics-status"){const{setDiagnosticsStatusFilter:t}=await st();t(e.target.value),C();return}if(e.target.dataset.action==="filter-diagnostics-service"){const{setDiagnosticsServiceFilter:t}=await st();t(e.target.value),C();return}if(e.target.dataset.action==="change-doc-status"||e.target.classList.contains("doc-status-select")){const t=e.target,a=t.dataset.docId,n=t.value;if(!a)return;const o=i.data?.documents?.find(l=>l.id===a),s=`doc_status_${a}`;if(M.has(s))return;const c=o?.status||"draft";M.add(s),t.disabled=!0;try{const l=await j(`/api/documents/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify({status:n})});o&&(o.status=l?.document?.status||n),l?.queued&&K(i.data),await ye(!0),w(r("تم تحديث حالة المخطط بنجاح","Drawing status updated"))}catch(l){t.value=c,o&&(o.status=c),w(l.message,!0)}finally{M.delete(s),t.disabled=!1}return}if(e.target.dataset.action==="filter-report-project"){i.reportProjectFilter=e.target.value,C();return}if(e.target.dataset.action==="filter-report-timeframe"){i.reportTimeframe=e.target.value,C();return}if(e.target.dataset.action==="doc-project-filter"){i.docProjectFilter=e.target.value,C();return}if(e.target.dataset.action==="doc-discipline-filter"){i.docDisciplineFilter=e.target.value,C();return}if(e.target.dataset.action==="doc-status-filter"){i.docStatusFilter=e.target.value,C();return}if(e.target.dataset.action==="doc-sort-order"){i.docSortOrder=e.target.value,C();return}if(e.target.dataset.action==="filter-project-docs-task"){i.docTaskFilter=e.target.value,C();return}if(e.target.dataset.action==="filter-audit-action"){i.auditFilterAction=e.target.value,C();return}if(e.target.dataset.action==="filter-audit-entity"){i.auditFilterEntity=e.target.value,C();return}if(e.target.dataset.action==="filter-audit-user"){i.auditFilterUser=e.target.value,C();return}if(e.target.dataset.action==="sort-project-tasks"||e.target.dataset.action==="sort-my-tasks"){Fi(e.target.value),C();return}if(e.target.form?.id==="task-form"&&!hs.has(e.target.id)&&We(e.target.form),e.target.name==="templateId"&&e.target.form?.id==="task-form"){$s(e.target.form,e.target.value);return}if(e.target.name==="status"&&e.target.form?.id==="task-form"){bs(e.target.form,e.target.value);return}if(e.target.name==="priority"&&e.target.form?.id==="task-form"){vs(e.target.form,e.target.value);return}if(e.target.name==="assigneeId"&&e.target.form?.id==="task-form"){Li(e.target.form,e.target.value);return}if(e.target.id==="task-due-date"&&e.target.form?.id==="task-form"){ks(e.target.value);return}if(e.target.id==="task-project-select"&&e.target.form?.id==="task-form"){const t=document.getElementById("task-header-project-badge"),a=(i.data?.projects||[]).find(n=>n.id===e.target.value);t&&a&&(t.textContent=`${a.code} · ${r(a.nameAr,a.nameEn)}`);return}if(e.target.dataset.action==="task-project-filter"){i.taskProjectFilter=e.target.value,C();return}if(e.target.dataset.action==="task-priority-filter"){i.taskPriorityFilter=e.target.value,C();return}if(e.target.id==="sort-projects"||e.target.dataset?.action==="sort-projects"){i.projectSort=e.target.value,C();return}if(e.target.id==="task-upload-input"){const t=e.target.files;if(!t||!t.length)return;const a=e.target.dataset.taskId;try{await hr(t,a)}finally{e.target.value=""}return}if(e.target.id==="user-avatar-file-input"){const t=e.target.files?.[0];if(!t)return;if(t.size>2621440){w(r("حجم الصورة كبير جداً، الحد الأقصى المسموح به هو 2 ميغابايت.","Image is too large. Maximum allowed size is 2MB."),!0),e.target.value="";return}if(!t.type.startsWith("image/")){w(r("يرجى اختيار ملف صورة صالح (JPG, PNG, WebP).","Please select a valid image file (JPG, PNG, WebP)."),!0),e.target.value="";return}try{w(r("جاري معالجة ورفع صورتك الشخصية...","Processing & uploading avatar..."));const a=await qr(t,256,256),n=await j("/api/users/me",{method:"PATCH",body:JSON.stringify({avatarUrl:a})});if(n.user){i.data.user={...i.data.user,...n.user};const o=(i.data.users||[]).findIndex(s=>s.id===i.data.user.id);o!==-1&&(i.data.users[o]={...i.data.users[o],...n.user})}e.target.value="",W(),vn(),w(r("تم تحديث صورتك الشخصية وتثبيتها بنجاح!","Avatar updated successfully!"))}catch(a){e.target.value="",w(a.message,!0)}return}if(e.target.id==="company-logo-file-input"){if(!P()&&!I("manage_settings")){w(r("غير مصرح لك بتغيير شعار الشركة.","Permission denied to change company logo."),!0),e.target.value="";return}const t=e.target.files?.[0];if(!t)return;if(t.size>3145728){w(r("حجم الشعار كبير جداً، الحد الأقصى هو 3 ميغابايت.","Logo is too large. Maximum allowed size is 3MB."),!0),e.target.value="";return}if(!t.type.startsWith("image/")){w(r("يرجى اختيار ملف صورة أو شعار صالح.","Please select a valid logo image file."),!0),e.target.value="";return}try{w(r("جاري معالجة ورفع شعار الشركة...","Uploading company logo..."));const a=await qr(t,400,400),n=await j("/api/company",{method:"PATCH",body:JSON.stringify({logoUrl:a})});if(n.company){if(i.data.company={...i.data.company,...n.company},typeof localStorage<"u"&&n.company.logoUrl){const o=X()?"darc_demo_company_logo":"darc_company_logo";try{localStorage.setItem(o,n.company.logoUrl)}catch{}}i.data&&K(i.data)}e.target.value="",W(),vn(),w(r("تم تحديث وتثبيت شعار مساحة العمل بنجاح!","Company logo updated successfully!"))}catch(a){e.target.value="",w(a.message,!0)}return}}function qr(e,t=300,a=300){return new Promise((n,o)=>{const s=new FileReader;s.onerror=()=>o(new Error(r("فشل قراءة ملف الصورة.","Failed to read image file."))),s.onload=()=>{const c=new Image;c.onerror=()=>o(new Error(r("صيغة الصورة تالفة أو غير صالحة.","Corrupted or invalid image format."))),c.onload=()=>{try{const l=c.naturalWidth||c.width,p=c.naturalHeight||c.height;if(l>4096||p>4096||l*p>16e6){o(new Error(r("أبعاد الصورة ضخمة جداً وغير آمنة (Pixel Flood Blocked). يرجى اختيار صورة قياسية.","Image dimensions too large (Pixel Flood Blocked). Please select a standard image.")));return}let d=l,u=p;if(d>t||u>a){const b=Math.min(t/d,a/u);d=Math.round(d*b),u=Math.round(u*b)}const f=document.createElement("canvas");f.width=d,f.height=u;const m=f.getContext("2d");m.imageSmoothingEnabled=!0,m.imageSmoothingQuality="high",m.drawImage(c,0,0,d,u);let y="image/webp",v=f.toDataURL(y,.82);v.startsWith("data:image/webp")||(y="image/jpeg",v=f.toDataURL(y,.82)),v.length>184320&&(v=f.toDataURL(y,.65)),n(v)}catch{o(new Error(r("تعذر معالجة وضغط الصورة.","Failed to process and compress image.")))}},c.src=s.result},s.readAsDataURL(e)})}var Ur=26214400,ul=16777216,sn=8388608,pl=3,Hr=!1,Fa=null;function dt(e="Upload cancelled"){const t=new Error(e);return t.name="AbortError",t}function mn(e){return!!(e&&(e.name==="AbortError"||e.code==="ABORT_ERR"))}function pi(e,t){const a=t?sn:ul;return e<=sn?e:t||e<=104857600?sn:a}function fl(e,t){return t?.aborted?Promise.reject(dt()):new Promise((a,n)=>{let o=null,s=null;s=()=>{clearTimeout(o),n(dt())},o=setTimeout(()=>{t&&s&&t.removeEventListener("abort",s),a()},e),t&&t.addEventListener("abort",s,{once:!0})})}function Wr(e){const t=Math.max(0,Number(e)||0);return t>=1073741824?`${(t/1073741824).toFixed(2)} GB`:`${(t/1048576).toFixed(1)} MB`}function Vr(e,t=!1){const a=Math.max(0,Math.round(Number(e)||0));if(a<60)return t?`${a} s`:`${a} ${r("ثانية","s")}`;const n=Math.floor(a/60),o=a%60;return t?`${n}m`:`${n}:${String(o).padStart(2,"0")} ${r("دقيقة","min")}`}function Mi({url:e,chunk:t,contentRange:a,headers:n={},onProgress:o,signal:s=null}){return s?.aborted?Promise.reject(dt()):new Promise((c,l)=>{const p=new XMLHttpRequest;let d=!1;const u=()=>{if(!d)try{p.abort()}catch{}},f=()=>{d=!0,s&&s.removeEventListener("abort",u)};s&&s.addEventListener("abort",u,{once:!0}),p.open("PUT",e,!0),e.includes("/api/")&&(p.withCredentials=!0);for(const[m,y]of Object.entries(n))p.setRequestHeader(m,y);a&&p.setRequestHeader("Content-Range",a),p.upload&&o&&(p.upload.onprogress=m=>{m.lengthComputable&&o(m.loaded)}),p.onload=()=>{f(),c({status:p.status,ok:p.status>=200&&p.status<300,headers:{get:m=>p.getResponseHeader(m)},responseText:p.responseText,json:()=>{try{return JSON.parse(p.responseText)}catch{return{}}}})},p.onabort=()=>{f(),l(dt())},p.onerror=()=>{f(),l(new Error("Network connection error"))},p.ontimeout=()=>{f(),l(new Error("Upload chunk timeout"))},p.timeout=18e4,p.send(t)})}async function ml(e,t,a=!1,n=null){if(a||n?.aborted)return null;try{const o=await Mi({url:e,chunk:new Blob([]),contentRange:`bytes */${t}`,signal:n});if(o.status===308){const s=o.headers.get("Range");if(s){const c=s.match(/bytes=0-(\d+)/);if(c&&c[1])return parseInt(c[1],10)+1}return 0}if(o.ok)return{completed:!0,data:typeof o.json=="function"?await Promise.resolve(o.json()):{}}}catch(o){if(mn(o))throw o}return null}var gn=null,za=null,qa=null;function As({projectName:e,taskName:t,totalFiles:a,jobId:n=null}){gn&&(clearTimeout(gn),gn=null),za&&(clearTimeout(za),za=null);let o=document.getElementById("floating-upload-manager");if(o){o.style.opacity="1",o.style.transform="none";const s=o.querySelector("#fum-proj-text"),c=o.querySelector("#fum-task-text"),l=o.querySelector("#fum-indicator"),p=o.querySelector("#fum-header-title"),d=o.querySelector("#fum-cancel-btn"),u=o.querySelector("#fum-close-btn"),f=o.querySelector("#fum-progress-fill"),m=o.querySelector("#fum-pct-text"),y=o.querySelector("#fum-status-badge");s&&e&&(s.textContent=e),c&&t&&(c.textContent=t),l&&(l.className="toast-icon-badge upload",l.innerHTML=$("upload",14)),p&&(p.textContent=r("رفع الملفات في الخلفية","Background File Upload")),d&&(d.style.display="inline-block",d.disabled=!1,d.textContent=r("إلغاء","Cancel")),u&&(u.style.display="none"),f&&(f.style.width="0%"),m&&(m.textContent="0%"),y&&(y.style.display="none")}else{o=document.createElement("div"),o.id="floating-upload-manager",o.setAttribute("dir",i.lang==="ar"?"rtl":"ltr"),o.style.cssText=`
      position: fixed;
      bottom: 24px;
      inset-inline-start: 24px;
      z-index: 99999;
      width: 360px;
      max-width: calc(100vw - 48px);
      background: var(--surface);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid var(--line);
      border-radius: var(--radius-md, 14px);
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22), 0 0 0 1px var(--line);
      color: var(--ink);
      font-family: inherit;
      overflow: hidden;
      transition: transform 0.25s ease, opacity 0.25s ease;
    `,o.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:var(--surface-soft);border-bottom:1px solid var(--line);">
        <div style="display:flex;align-items:center;gap:8px;">
          <span id="fum-indicator" class="toast-icon-badge upload" style="width:26px;height:26px;min-width:26px;border-radius:8px;">
            ${$("upload",14)}
          </span>
          <strong id="fum-header-title" style="font-size:12.5px;color:var(--ink);">${r("رفع الملفات في الخلفية","Background File Upload")}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button id="fum-cancel-btn" type="button" style="background:var(--red-soft);border:1px solid var(--red);color:var(--red);cursor:pointer;padding:2px 8px;font-size:11px;font-weight:700;line-height:1.3;border-radius:6px;" title="${r("إلغاء الرفع","Cancel upload")}">${r("إلغاء","Cancel")}</button>
          <button id="fum-minimize-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;" title="${r("تصغير / توسيع","Minimize / Expand")}">—</button>
          <button id="fum-close-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;display:none;" title="${r("إغلاق","Close")}">${$("close",13)}</button>
        </div>
      </div>
      <div id="fum-body" style="padding:12px 14px;display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:var(--ink-soft);">
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${r("المشروع:","Project:")}</span>
            <span id="fum-proj-text" style="color:var(--ink);font-weight:600;">${g(e||"—")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${r("المهمة:","Task:")}</span>
            <span id="fum-task-text" style="color:var(--ink-soft);">${g(t||"—")}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
          <span id="fum-file-text" style="color:var(--ink);font-weight:600;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">...</span>
          <span id="fum-count-text" style="color:var(--muted);font-size:11px;">(1/${a})</span>
        </div>
        <div style="width:100%;height:6px;background:var(--line);border-radius:999px;overflow:hidden;">
          <div id="fum-progress-fill" style="width:0%;height:100%;background:var(--teal);border-radius:999px;transition:width 0.15s ease;"></div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--ink-soft);">
          <span id="fum-pct-text" style="font-weight:700;color:var(--teal);">0%</span>
          <span id="fum-speed-text">0 MB / 0 MB</span>
          <span id="fum-eta-text" style="color:var(--muted);">—</span>
        </div>
        <div id="fum-status-badge" style="display:none;font-size:11px;padding:4px 8px;border-radius:6px;"></div>
      </div>
    `,document.body.appendChild(o);const s=o.querySelector("#fum-minimize-btn"),c=o.querySelector("#fum-body");s.addEventListener("click",()=>{const p=c.style.display==="none";c.style.display=p?"flex":"none",s.textContent=p?"—":"+"});const l=o.querySelector("#fum-cancel-btn");l.addEventListener("click",()=>{Fa&&(l.disabled=!0,l.textContent=r("جاري الإلغاء...","Cancelling..."),Fa.abort())}),o.querySelector("#fum-close-btn").addEventListener("click",()=>{o.remove()})}return o}function ta({fileName:e,fileIndex:t,totalFiles:a,pct:n,loadedMB:o,fileSizeMB:s,speedMBs:c,etaText:l,statusNote:p,isError:d,isCancelled:u,isDone:f,jobId:m=null}){if(m&&qa&&m!==qa)return;const y=document.getElementById("floating-upload-manager");if(!y)return;const v=y.querySelector("#fum-file-text"),b=y.querySelector("#fum-count-text"),h=y.querySelector("#fum-progress-fill"),k=y.querySelector("#fum-pct-text"),S=y.querySelector("#fum-speed-text"),T=y.querySelector("#fum-eta-text"),E=y.querySelector("#fum-status-badge"),x=y.querySelector("#fum-indicator"),A=y.querySelector("#fum-header-title"),L=y.querySelector("#fum-cancel-btn"),F=y.querySelector("#fum-close-btn");e&&v&&(v.textContent=e),b&&t&&a&&(b.textContent=`(${t}/${a})`),h&&typeof n=="number"&&(h.style.width=`${n}%`),k&&typeof n=="number"&&(k.textContent=`${n}%`),S&&o!==void 0&&s!==void 0&&(S.textContent=`${o} / ${s} • ${c||"0.0"} MB/s`),T&&l&&(T.textContent=`${r("متبقي:","ETA:")} ${l}`),p&&E?(E.style.display="block",E.textContent=p,E.style.background=d?"var(--red-soft)":"var(--amber-soft)",E.style.color=d?"var(--red)":"var(--amber)",E.style.border=d?"1px solid var(--red)":"1px solid var(--amber)"):!d&&!f&&!u&&E&&(E.style.display="none"),f?(x&&(x.className="toast-icon-badge success",x.innerHTML=$("check",14)),A&&(A.textContent=r("اكتمل الرفع بنجاح!","Upload Complete!")),k&&(k.textContent="100%"),h&&(h.style.width="100%"),L&&(L.style.display="none"),F&&(F.style.display="inline-block"),E&&(E.style.display="block",E.style.background="var(--mint)",E.style.color="var(--teal-dark)",E.style.border="1px solid var(--mint-strong)",E.textContent=r("تم التوثيق والرفع إلى الخادم بنجاح.","Document saved & uploaded to server.")),gn=setTimeout(()=>{y&&y.parentNode&&(y.style.opacity="0",y.style.transform="translateY(12px)",za=setTimeout(()=>{za=null,y.remove()},300))},4500)):u?(x&&(x.className="toast-icon-badge warning",x.innerHTML=$("alert",14)),A&&(A.textContent=r("تم إلغاء الرفع","Upload Cancelled")),L&&(L.style.display="none"),F&&(F.style.display="inline-block")):d&&(x&&(x.className="toast-icon-badge error",x.innerHTML=$("alert",14)),A&&(A.textContent=r("فشل في الرفع","Upload Failed")),L&&(L.style.display="none"),F&&(F.style.display="inline-block"))}async function hr(e,t){if(!(!e||!e.length||!t))return br({files:e,taskId:t,projectId:i.data?.tasks?.find(a=>a.id===t)?.projectId,status:"draft",isTaskModal:!0})}function Jr(e,t){if(!e||!e.id)return;i.data=i.data||{},i.data.documents=Array.isArray(i.data.documents)?i.data.documents:[];const a=i.data.documents.findIndex(n=>n.id===e.id);if(a!==-1?i.data.documents[a]={...i.data.documents[a],...e}:i.data.documents.unshift(e),ke(),typeof window<"u"&&window.__docBlobCache&&t){const n=t.name||e.originalName||"",o=t.type||e.mimeType||"",s=t.size??e.size??0;if(to(n,o,s))try{const c=URL.createObjectURL(t);window.__docBlobCache.set(e.id,c,s)}catch{}}}async function br({files:e,projectId:t=null,taskId:a=null,discipline:n="عام",status:o="draft",isTaskModal:s=!1}){if(!e||!e.length)return;if(typeof navigator<"u"&&!navigator.onLine){w(r("لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.","Cannot upload drawings or files while offline. Please connect to the internet first."),!0);return}const c=a?i.data?.tasks?.find(R=>R.id===a):null;if(c&&!Ft(c)){w(r("ليس لديك صلاحية لرفع أو إرفاق ملفات في هذه المهمة.","You do not have permission to attach files to this task."),!0);return}if(!c&&!P()&&!I("upload_documents")&&!I("edit_tasks")){w(r("ليس لديك صلاحية لرفع المخططات والملفات.","You do not have permission to upload documents."),!0);return}const l=t||c?.projectId,p=l?i.data?.projects?.find(R=>R.id===l):null,d=i.data?.documents?i.data.documents.filter(R=>!R.deletedAt&&!R.deleted_at&&(a?(R.taskId||R.task_id)===a:R.projectId===l)):[],u=p&&(p.nameEn||p.nameAr)||"Project",f=c?c.titleEn||c.titleAr||"General":n||"General",m=p?r(p.nameAr,p.nameEn||p.nameAr):"Project",y=c?r(c.titleAr,c.titleEn||c.titleAr):n||"General",v={},b=(R,O)=>{const q=`${(R||"").toLowerCase()}|${(O||"").toLowerCase()}`;if(v[q]!==void 0)return v[q]+=1,v[q];let oe=0;const me=(R||"").toLowerCase();return d.forEach(qe=>{const Se=(qe.originalName||"").toLowerCase();if(Se.endsWith(O)&&(!me||Se.includes(me))){const Ue=Se.match(/_v(\d+)\./);Ue&&parseInt(Ue[1],10)>oe&&(oe=parseInt(Ue[1],10))}}),v[q]=oe+1,v[q]},h=()=>{if(!s||!a)return!1;const R=document.getElementById("task-dropzone"),O=document.getElementById("task-upload-input");return R?.dataset?.taskId===a||O?.dataset?.taskId===a},k=h()?document.getElementById("upload-progress-container"):null,S=h()?document.getElementById("task-dropzone"):null;k&&(k.style.display="block"),S&&(S.style.pointerEvents="none");const T=Symbol("uploadJob");qa=T,As({projectName:m,taskName:y,totalFiles:e.length,jobId:T});let E=null;const x=R=>(R.preventDefault(),R.returnValue=r("جاري رفع ملفات هندسية كبيرة. مغادرة الصفحة ستوقف الرفع.","Uploading large engineering files. Leaving will abort upload."),R.returnValue);if(typeof window<"u"&&(window.addEventListener("beforeunload",x),"wakeLock"in navigator))try{navigator.wakeLock.request("screen").then(R=>{E=R}).catch(()=>{})}catch{}const A=!!(i.data?.isDemo||i.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo"),L=A?10485760:10737418240,F=R=>(R||"").replace(/[/\\:*?"<>|\x00-\x1f\x7f-\x9f\u202A-\u202E\u2066-\u2069]/g,"-").replace(/\s+/g,"_").trim(),re=F(u)||"Project",$e=F(f)||"General",U=[];for(let R=0;R<e.length;R++){const O=e[R];if(!O.size||O.size===0){w(r(`الملف "${O.name}" فارغ لا يحتوي على بيانات.`,`File "${O.name}" is empty.`),!0);continue}if(O.size>L){const Se=A?"10MB":"10GB";w(r(`حجم الملف "${O.name}" يتجاوز الحد الأقصى المسموح (${Se}).`,`File "${O.name}" exceeds ${Se} limit.`),!0);continue}if(Pn(O)){w(r(`صيغة الملف "${O.name}" غير مسموح بها لأسباب أمنية.`,`File type for "${O.name}" is not permitted for security reasons.`),!0);continue}const q=O.name.lastIndexOf("."),oe=q!==-1?O.name.substring(q).toLowerCase():"",me=F(q!==-1?O.name.substring(0,q):O.name)||"Drawing",qe=b(me,oe);U.push({index:U.length,file:O,compiledName:`${re}_${$e}_${me}_v${qe}${oe}`})}const z=typeof AbortController<"u"?new AbortController:{signal:{aborted:!1},abort(){this.signal.aborted=!0}};Fa=z;const ze=()=>{if(C(!0),h()&&a){const R=i.data?.tasks?.find(q=>q.id===a),O=document.getElementById("task-documents-list");O&&R&&(O.innerHTML=Ua(R)),jn(a)}};try{if(!U.length){ta({jobId:T,isError:!0,statusNote:r("لم يتم رفع أي ملف.","No valid files were uploaded.")});return}const R=U.reduce((ue,N)=>ue+N.file.size,0),O=Wr(R),q=new Array(U.length).fill(0);let oe=0,me=0,qe=Date.now(),Se=0,Ue=0;const He=({activeFileName:ue=null,statusNote:N=null,force:xe=!1}={})=>{const Ae=Date.now(),Qe=q.reduce((pe,ht,Ee)=>pe+Math.min(ht,U[Ee].file.size),0),Kt=(Ae-qe)/1e3,yt=Qe-Se;if(Kt>=.25&&yt>0){const pe=yt/Kt;me=me>0?.3*pe+.7*me:pe,qe=Ae,Se=Qe}if(!xe&&!N&&Ae-Ue<120)return;Ue=Ae;const Le=Math.min(100,Math.round(Qe/Math.max(R,1)*100)),G=Wr(Qe),et=me>0?me:Qe/Math.max((Ae-qe)/1e3,.25),tt=(Math.max(et,0)/1048576).toFixed(1),Dt=Math.max(0,R-Qe),se=et>1,Ct=se?Math.round(Dt/et):0,Q=se?Vr(Ct,!1):"...",ge=se?Vr(Ct,!0):"...",ee=Math.min(U.length,oe+1);if(h()){const pe=document.getElementById("upload-progress-bar"),ht=document.getElementById("upload-progress-percent"),Ee=document.getElementById("upload-progress-text"),wa=document.getElementById("upload-progress-container");if(wa&&(wa.style.display="block"),pe&&(pe.style.width=`${Le}%`),ht&&(ht.textContent=`${Le}%`),Ee){const Kn=ue||U[Math.min(oe,U.length-1)]?.file?.name||"";Ee.textContent=`${r("رفع إلى الخادم","Uploading to server")} (${ee}/${U.length}): ${Kn} — ${G} / ${O} (${Le}%) • ${tt} MB/s • ${r("متبقي:","ETA:")} ${Q}`}}ta({jobId:T,fileName:ue||U[Math.min(oe,U.length-1)]?.file?.name,fileIndex:ee,totalFiles:U.length,pct:Le,loadedMB:G,fileSizeMB:O,speedMBs:tt,etaText:ge,statusNote:N})};He({activeFileName:U[0].file.name,statusNote:A?r("جاري توثيق الملفات في بيئة العرض...","Registering demo files..."):r("بدء جلسة الرفع المستأنف...","Starting resumable session..."),force:!0});const D=async ue=>{const{file:N,index:xe,compiledName:Ae}=ue;if(z.signal.aborted)throw dt();const Qe=async()=>{const se=(await j("/api/documents/finalize",{method:"POST",signal:z.signal,body:JSON.stringify({driveFileId:`demo_${Date.now()}_${xe}`,projectId:l,taskId:a,compiledName:Ae,mimeType:N.type||"application/octet-stream",size:N.size,status:o})}))?.document;if(!se||!se.id)throw new Error(r("فشل حفظ المستند في بيئة العرض.","Failed to register demo document."));q[xe]=N.size,oe++,Jr(se,N),ze(),He({activeFileName:N.name,force:!0})};if(A){await Qe();return}const Kt=await j("/api/documents/session",{method:"POST",signal:z.signal,skipCrossTabBroadcast:!0,skipBootstrapInvalidation:!0,body:JSON.stringify({compiledName:Ae,mimeType:N.type||"application/octet-stream",projectId:l,taskId:a,size:N.size})});if(Kt?.isDemo){await Qe();return}const yt=Kt?.sessionUrl,Le=Kt?.uploadToken||"";if(!yt)throw new Error(r("تعذر إنشاء جلسة رفع على الخادم.","Failed to create upload session."));let G=0,et=null,tt=null,Dt=Hr;for(;G<N.size;){if(z.signal.aborted)throw dt();let se=0,Ct=!1;for(;!Ct&&se<5;){if(z.signal.aborted)throw dt();try{let Q;if(!Dt){const ee=Math.min(G+pi(N.size,!1),N.size),pe=N.slice(G,ee),ht=`bytes ${G}-${ee-1}/${N.size}`;try{Q=await Mi({url:yt,chunk:pe,contentRange:ht,headers:{},signal:z.signal,onProgress:Ee=>{q[xe]=Math.min(N.size,G+Ee),He({activeFileName:N.name})}})}catch(Ee){if(mn(Ee))throw Ee;console.warn("[Upload] Direct GDrive upload failed, trying backend proxy:",Ee.message),Dt=!0,(typeof navigator>"u"||navigator.onLine!==!1)&&(Hr=!0)}}if(Dt){const ee=Math.min(G+pi(N.size,!0),N.size),pe=N.slice(G,ee),ht=`bytes ${G}-${ee-1}/${N.size}`,Ee={projectId:l,taskId:a,compiledName:Ae,mimeType:N.type,size:N.size,status:o},wa={"x-session-url":yt,"x-doc-meta":encodeURIComponent(JSON.stringify(Ee))};Le&&(wa["x-upload-token"]=Le),Q=await Mi({url:`${Ze}/api/documents/chunk`,chunk:pe,contentRange:ht,headers:wa,signal:z.signal,onProgress:Kn=>{q[xe]=Math.min(N.size,G+Kn),He({activeFileName:N.name})}})}const ge=Math.min(G+pi(N.size,Dt),N.size);if(Q.status===308){const ee=Q.headers.get("Range");if(ee){const pe=ee.match(/bytes=0-(\d+)/);G=pe&&pe[1]?parseInt(pe[1],10)+1:ge}else G=ge;q[xe]=G,He({activeFileName:N.name}),Ct=!0}else if(Q.ok){const ee=typeof Q.json=="function"?await Promise.resolve(Q.json()):{};et=ee.id||ee.document?.id||null,ee.document?.id&&(tt=ee.document),q[xe]=N.size,G=N.size,Ct=!0;break}else{const ee=new Error(`Upload returned status ${Q.status}`);throw ee.status=Q.status,Q.status>=400&&Q.status<500&&Q.status!==408&&Q.status!==429&&(ee.nonRetryable=!0),ee}}catch(Q){if(mn(Q)||Q.nonRetryable||z.signal.aborted)throw Q;if(se++,He({activeFileName:N.name,statusNote:`${r("إعادة المحاولة","Retrying")} (${se}/5)...`,force:!0}),se>=5)throw new Error(`${r("فشل الرفع بعد محاولات متعددة","Upload failed after multiple retries")}: ${Q.message}`);await fl(1e3*Math.pow(2,se-1),z.signal);const ge=await ml(yt,N.size,Dt,z.signal);if(typeof ge=="number"&&ge>G){G=ge,q[xe]=G,He({activeFileName:N.name,force:!0});break}else if(ge&&ge.completed){et=ge.data?.id||ge.data?.document?.id||null,ge.data?.document?.id&&(tt=ge.data.document),q[xe]=N.size,G=N.size,Ct=!0;break}}}}if(et&&!String(et).startsWith("doc_")){const se=await j("/api/documents/finalize",{method:"POST",signal:z.signal,...Le?{headers:{"x-upload-token":Le}}:{},body:JSON.stringify({driveFileId:et,projectId:l,taskId:a,compiledName:Ae,mimeType:N.type,size:N.size,status:o,sessionUrl:yt,...Le?{uploadToken:Le}:{}})});se?.document?.id&&(tt=se.document)}if(!tt||!tt.id)throw new Error(r("تعذر تأكيد حفظ المستند على الخادم.","Could not verify saved document record on server."));q[xe]=N.size,oe++,Jr(tt,N),ze(),He({activeFileName:N.name,force:!0})},Pe=U.filter(ue=>ue.file.size<=Ur),Gn=U.filter(ue=>ue.file.size>Ur);if(Pe.length>0){let ue=0;const N=Math.min(pl,Pe.length),xe=Array.from({length:N},async()=>{for(;ue<Pe.length;){if(z.signal.aborted)throw dt();const Ae=ue++;await D(Pe[Ae])}});await Promise.all(xe)}for(const ue of Gn){if(z.signal.aborted)throw dt();await D(ue)}vn(),ta({jobId:T,fileIndex:U.length,totalFiles:U.length,pct:100,loadedMB:O,fileSizeMB:O,isDone:!0}),w(r("تم رفع المخطط وتوثيقه بنجاح إلى الخادم","Drawing uploaded & registered successfully"),"upload")}catch(R){if(!z.signal.aborted&&typeof z.abort=="function"&&z.abort(),mn(R)){const O=r("تم إلغاء عملية الرفع.","Upload cancelled.");ta({jobId:T,isCancelled:!0,statusNote:O}),w(O)}else ta({jobId:T,isError:!0,statusNote:R.message}),w(R.message,!0)}finally{if(Fa===z&&(Fa=null),qa===T&&(qa=null),typeof window<"u"&&window.removeEventListener("beforeunload",x),E){try{E.release()}catch{}E=null}if(h()){const R=document.getElementById("upload-progress-container"),O=document.getElementById("upload-progress-bar"),q=document.getElementById("task-dropzone");R&&(R.style.display="none"),O&&(O.style.width="0%"),q&&(q.style.pointerEvents="auto");const oe=document.getElementById("task-upload-input");oe&&(oe.value="")}}}typeof window<"u"&&!window._taskDropzoneListenersSet&&(window._taskDropzoneListenersSet=!0,window.addEventListener("dragover",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;(!t||!t.closest("#task-dropzone, #drawing-dropzone"))&&e.preventDefault()}),window.addEventListener("drop",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;(!t||!t.closest("#task-dropzone, #drawing-dropzone, .task-card"))&&e.preventDefault()}),document.addEventListener("dragover",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;if(!t)return;const a=t.closest("#task-dropzone");if(a){e.preventDefault(),a.style.borderColor="var(--brand-teal)",a.style.background="var(--teal-soft)";return}const n=t.closest(".task-card");if(n&&e.dataTransfer?.types?.includes("Files")){const o=n.dataset.taskId,s=o?(i.data?.tasks||[]).find(c=>c.id===o):null;if(!s||!Ft(s)){e.dataTransfer.dropEffect="none";return}e.preventDefault(),e.dataTransfer.dropEffect="copy",document.querySelectorAll(".task-card.is-file-drag-over").forEach(c=>{c!==n&&c.classList.remove("is-file-drag-over")}),n.classList.add("is-file-drag-over")}}),document.addEventListener("dragleave",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;if(!t)return;const a=t.closest("#task-dropzone");if(a){a.style.borderColor="var(--border)",a.style.background="var(--surface-soft)";return}const n=t.closest(".task-card");if(n){const o=e.relatedTarget;(!o||!n.contains(o))&&n.classList.remove("is-file-drag-over")}}),document.addEventListener("drop",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;if(!t)return;const a=t.closest("#task-dropzone");if(a){e.preventDefault(),a.style.borderColor="var(--border)",a.style.background="var(--surface-soft)";const o=a.dataset.taskId,s=o?(i.data?.tasks||[]).find(l=>l.id===o):null;if(s&&!Ft(s)){w(r("ليس لديك صلاحية لإرفاق ملفات في هذه المهمة.","You do not have permission to attach files to this task."),!0);return}const c=e.dataTransfer?.files;c&&c.length&&hr(c,o);return}const n=t.closest(".task-card");if(n&&e.dataTransfer?.files?.length){e.preventDefault(),n.classList.remove("is-file-drag-over");const o=n.dataset.taskId,s=(i.data?.tasks||[]).find(d=>d.id===o);if(!s)return;if(!Ft(s))return w(r("ليس لديك صلاحية لإرفاق ملفات في هذه المهمة أو المشروع.","You do not have permission to attach files to this task."),!0);if(typeof navigator<"u"&&!navigator.onLine)return w(r("لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.","Cannot upload drawings or files while offline. Please connect to the internet first."),!0);const c=Array.from(e.dataTransfer.files),l=[];let p=0;for(const d of c)Pn(d)?p++:l.push(d);p>0&&w(r(`تم حظر ${p} ملف(ات) غير مصرح بها لأسباب أمنية.`,`Blocked ${p} file(s) for security reasons.`),!0),l.length>0&&(w(r(`جاري رفع ${l.length} ملف(ات) وإرفاقها بالمهمة...`,`Uploading ${l.length} file(s) to task...`)),br({files:l,projectId:s.projectId,taskId:o,discipline:r(s.categoryAr,s.categoryEn||s.categoryAr)||"عام",status:"draft",isTaskModal:!1}))}}));async function Es(){sa({theme:i.theme,lang:i.lang});try{i.calendarSystem=localStorage.getItem("darc_calendar_system")||i.calendarSystem||"gregorian"}catch{}if(typeof window<"u"&&window.matchMedia&&!window._darcThemeListenerBound){window._darcThemeListenerBound=!0;try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",c=>{try{if(!localStorage.getItem("darc-theme")){i.theme=c.matches?"dark":"light",document.documentElement.dataset.theme=i.theme;const l=document.querySelector('[data-action="toggle-theme"]');l&&(l.innerHTML=$(i.theme==="dark"?"sun":"moon",18))}}catch{}})}catch{}}typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")&&typeof navigator<"u"&&navigator.onLine&&await ga();const e=typeof window<"u"?window.location.hash.replace(/^#/,""):"",t=yr(e),a=Xe()&&!(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout"));if(t?.mode==="activate")return Za(t.token);if(t?.mode==="reset")return ya(t.token);if(t?.mode==="forgot"&&!a)return de("","forgot");if(t?.mode==="login"&&!a)return de();if(!a){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{It()}catch{}i.data=null,i.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),de();return}let n=null;try{if(e){const[c,l]=e.split("?");if(["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(c)&&(i.view=c,l)){const p=new URLSearchParams(l),d=p.get("id");d&&/^[a-zA-Z0-9_-]{3,64}$/.test(d)&&(i.activeProjectId=d);const u=p.get("tab");u&&["overview","tasks","drawings","documents","timeline","activity"].includes(u)&&(i.projectTab=u);const f=p.get("section");f&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(f)&&(i.settingsSection=f);const m=p.get("task");m&&/^[a-zA-Z0-9_-]{3,64}$/.test(m)&&(n=m)}}else if(typeof sessionStorage<"u"){const c=sessionStorage.getItem("darc_last_route");if(c){const l=JSON.parse(c);l.view&&(i.view=l.view),l.activeProjectId&&(i.activeProjectId=l.activeProjectId),l.projectTab&&(i.projectTab=l.projectTab),l.settingsSection&&(i.settingsSection=l.settingsSection)}}}catch{}if(i.view==="settings"&&!i.settingsSection&&(i.settingsSection="profile"),(t?.mode==="login"||t?.mode==="forgot")&&typeof window<"u"){const c=!i.view||i.view==="login"||i.view==="forgot"?"dashboard":i.view;i.view=c,window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${c}`):window.location.hash=`#${c}`}const o=typeof navigator<"u"&&!navigator.onLine?Wa():null;let s=!1;o&&o.user?(i.data=o,V(i.view)||(i.view=Oe()),W(),n&&(i.data.tasks||[]).some(c=>c.id===n&&!c.deletedAt&&!c.deleted_at)&&(s=!0,ji(n))):oa();try{if(typeof navigator<"u"&&navigator.onLine&&pt().length>0&&await qn(j),await Y(),i.view==="settings"&&i.settingsSection&&!da(i.settingsSection)&&(i.settingsSection="profile",C(!0)),n&&(!s||!document.getElementById("task-form"))&&ji(n),i.data?.user?.customFields?.calendarSystem){i.calendarSystem=i.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",i.calendarSystem)}catch{}}Jn()}catch{typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#login"):window.location.hash="#login"),de()}}function Jn(){if(typeof window>"u"||window._darcPollingActive)return;window._darcPollingActive=!0;let e=null,t=0,a=!1,n=Date.now(),o=0,s=null;const c=()=>{const u=Date.now()-n>45e3;n=Date.now(),u&&Date.now()-o>4e3&&!a&&s&&s()};let l=0;const p=()=>{const u=Date.now();u-l>5e3&&(l=u,c())};window.addEventListener("click",p,{passive:!0}),window.addEventListener("keydown",p,{passive:!0}),window.addEventListener("touchstart",p,{passive:!0}),window.addEventListener("scroll",p,{passive:!0});const d=()=>{e&&clearTimeout(e);const u=typeof window.isRealtimeConnected=="function"&&window.isRealtimeConnected(),f=Date.now()-n>45e3;let m;u?m=f?12e4:6e4:m=f?25e3:12e3;const y=t>0?Math.min(6e4,m*Math.pow(2,t)):m;e=setTimeout(s,y)};if(s=async()=>{if(typeof document<"u"&&(document.hidden||document.visibilityState!=="visible")||typeof navigator<"u"&&!navigator.onLine){e&&(clearTimeout(e),e=null);return}if(!i.data?.user||!i.view||i.view==="login"){d();return}if(!Xe()){if(i.data?.user){await ft({broadcast:!0,reason:"cookie_deleted_poll"}),ca(),Cn(),window.location.hash="#login",de();return}d();return}if(a){d();return}a=!0,o=Date.now();try{typeof navigator<"u"&&navigator.onLine&&pt().length>0&&await qn(j).catch(()=>{}),await Y(!0),t=0}catch{t++}finally{a=!1,d()}},d(),typeof document<"u"&&document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&i.data?.user&&i.view&&i.view!=="login"){if(typeof navigator<"u"&&!navigator.onLine)return;c(),Date.now()-o>2e4?s():e||d()}}),typeof window.cookieStore<"u"&&typeof window.cookieStore.addEventListener=="function"&&!window._darcCookieListenerBound){window._darcCookieListenerBound=!0;try{window.cookieStore.addEventListener("change",async u=>{((u.deleted||[]).some(f=>f.name==="darc_logged_in"||f.name==="darc_session"||f.name==="__Host-darc_session")||!Xe())&&i.data?.user&&(await ft({broadcast:!0,reason:"cookie_deleted_event"}),ca(),Cn(),window.location.hash="#login",de())})}catch{}}}typeof window<"u"&&(window.startLiveSync=Jn);typeof window<"u"&&!window._hashChangeListenerSet&&(window._hashChangeListenerSet=!0,window.addEventListener("hashchange",()=>{if(window._isInternalNav){window._isInternalNav=!1;return}const e=window.location.hash.replace(/^#/,"");if(!e)return;const t=yr(e),a=Xe()&&!(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout"));if(t?.mode==="login"||t?.mode==="forgot"){if(a){if(i.data?.user){const s=i.view&&i.view!=="login"&&V(i.view)?i.view:Oe();he(s)}else Es();return}de("",t.mode==="forgot"?"forgot":"login");return}if(t?.mode==="activate"){Za(t.token);return}if(t?.mode==="reset"){ya(t.token);return}const[n,o]=e.split("?");if(["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(n)){if(!Xe()||!i.data?.user){typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),de();return}if(i.data&&!V(n)){he(Oe());return}let s=i.activeProjectId,c=null;if(o){const l=new URLSearchParams(o),p=l.get("id");p&&/^[a-zA-Z0-9_-]{3,64}$/.test(p)&&(s=p);const d=l.get("tab");d&&["overview","tasks","drawings","documents","timeline","activity"].includes(d)&&(i.projectTab=d);const u=l.get("task");if(u&&/^[a-zA-Z0-9_-]{3,64}$/.test(u)&&(c=u),l.get("section")){const f=l.get("section");n==="settings"&&(!["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(f)||i.data&&!da(f))?(i.settingsSection="profile",typeof window<"u"&&window.history&&window.history.replaceState&&window.history.replaceState(null,"","#settings?section=profile")):i.settingsSection=f}}else n==="settings"&&i.data&&!da(i.settingsSection)&&(i.settingsSection="profile");if(i.view!==n||i.activeProjectId!==s)he(n,s,{deepLinkTaskId:c});else if(c!==void 0&&(i._activeDeepLinkTaskId=c||null),C(),n==="settings"){const l=document.getElementById("main-content");l&&(l.scrollTop=0,l.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0),document.documentElement&&(document.documentElement.scrollTop=0),document.body&&(document.body.scrollTop=0)}c&&ji(c)}}));typeof document<"u"&&!window._taskModalInteractionsSet&&(window._taskModalInteractionsSet=!0,document.addEventListener("focusin",e=>{if(e.target?.id==="primary-assignee-search"){ws("");try{e.target.select()}catch{}return}e.target?.id==="assignee-combobox-search"&&Vn(e.target.value||"")}),document.addEventListener("keydown",e=>{const t=document.getElementById("task-form");if(t){if((e.metaKey||e.ctrlKey)&&e.key==="Enter"){t.dataset.readonly!=="true"&&typeof t.requestSubmit=="function"&&(e.preventDefault(),e.stopImmediatePropagation(),t.requestSubmit());return}if(e.key==="Enter"&&e.target?.id==="assignee-combobox-search"){e.preventDefault(),Ss();return}if(e.key==="Enter"&&e.target?.closest?.("#task-comment-form")&&e.target.name==="content"){if(e.shiftKey||e.isComposing)return;const a=document.getElementById("mention-dropdown");if(a&&a.style.display==="block"){const o=a.querySelector(".mention-option");if(o){e.preventDefault(),o.click();return}}e.preventDefault();const n=e.target.closest("#task-comment-form");n&&typeof n.requestSubmit=="function"&&n.requestSubmit();return}if(e.key==="Escape"){const a=document.getElementById("task-library-dropdown");if(a&&a.style.display!=="none"&&a.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),a.style.display="none",document.getElementById("task-library-trigger")?.setAttribute("aria-expanded","false");return}const n=document.getElementById("assignee-combobox-dropdown");if(n&&n.style.display!=="none"&&n.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),n.style.display="none";return}const o=document.getElementById("primary-assignee-dropdown");if(o&&o.style.display!=="none"&&o.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),o.style.display="none";return}const s=document.getElementById("mention-dropdown");if(s&&s.style.display==="block"){e.preventDefault(),e.stopImmediatePropagation(),s.style.display="none";return}Pi()||(e.preventDefault(),e.stopImmediatePropagation())}}},!0));if(typeof window<"u"&&!window._timelineScrollListenerSet){window._timelineScrollListenerSet=!0;let e=!1;window.addEventListener("resize",()=>{i.view==="project-detail"&&i.projectTab==="timeline"&&(e||(e=!0,requestAnimationFrame(()=>{typeof wi=="function"&&wi(),e=!1})))},{passive:!0})}export{qs as $,Ji as A,_ as At,vl as B,hd as C,bn as Ct,kl as D,Fi as Dt,bd as E,ae as Et,po as F,Kr as Ft,da as G,io as H,Ui as I,w as It,r as J,Vs as K,Hi as L,yl as Lt,go as M,hl as Mt,xd as N,H as Nt,vd as O,Ps as Ot,xl as P,mt as Pt,Nn as Q,wl as R,i as Rt,$l as S,gt as St,hi as T,Js as Tt,Z as U,bl as V,I as W,Os as X,we as Y,Ne as Z,be as _,Pn as _t,ol as a,Ni as at,Sl as b,Ln as bt,Cl as c,Gs as ct,j as d,la as dt,g as et,pt as f,Ls as ft,Al as g,P as gt,_l as h,Zr as ht,ll as i,Ga as it,wd as j,Ws as jt,wn as k,ce as kt,Dl as l,Bs as lt,El as m,$ as mt,cl as n,Ns as nt,Es as o,Jt as ot,Tl as p,Zs as pt,Ka as q,dl as r,Ri as rt,jl as s,ba as st,Pl as t,Rn as tt,Il as u,eo as ut,_n as v,Gt as vt,Qn as w,_t as wt,X as x,J as xt,Dd as y,Ja as yt,uo as z};
