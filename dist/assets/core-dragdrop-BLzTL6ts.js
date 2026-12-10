const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/rolldown-runtime-BQ-_32WO.js"])))=>i.map(i=>d[i]);
import{t as nt}from"./rolldown-runtime-BQ-_32WO.js";function Un(e){if(typeof document>"u"||!e||!document.cookie)return null;const t=document.cookie.split("; "),n=encodeURIComponent(String(e))+"=",i=String(e)+"=";for(let r=0;r<t.length;r++){const o=t[r];if(o.startsWith(n)){const l=o.substring(n.length);try{return decodeURIComponent(l)}catch{return l}}else if(o.startsWith(i)){const l=o.substring(i.length);try{return decodeURIComponent(l)}catch{return l}}}return null}function Do(){if(typeof window>"u")return"ar";try{let e=Un("darc_lang")||window.localStorage.getItem("darc-locale");if(!e){const t=Un("darc_prefs");if(t)try{e=JSON.parse(t).lang}catch{}}return e==="ar"||e==="en"?e:(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en"}catch{return"ar"}}function Co(){if(typeof window>"u")return"light";try{let e=Un("darc_theme")||window.localStorage.getItem("darc-theme");if(!e){const t=Un("darc_prefs");if(t)try{e=JSON.parse(t).theme}catch{}}if(e==="dark"||e==="light")return e;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}function Io(){const e={view:"dashboard",activeProjectId:null,projectTab:"overview",settingsSection:"profile"};if(typeof window>"u")return e;try{const t=window.location.hash.replace(/^#/,""),[n,i]=t.split("?");if(t&&!["login","forgot","activate","reset","reset-password"].includes(n)&&["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(n)){let o=null,l="overview",c="profile";if(i){const p=new URLSearchParams(i),u=p.get("id");u&&/^[a-zA-Z0-9_-]{3,64}$/.test(u)&&(o=u);const d=p.get("tab");d&&["overview","tasks","drawings","documents","timeline","activity"].includes(d)&&(l=d);const m=p.get("section");m&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(m)&&(c=m)}return{view:n,activeProjectId:o,projectTab:l,settingsSection:c}}const r=sessionStorage.getItem("darc_last_route");if(r){const o=JSON.parse(r);if(o.view)return{view:o.view,activeProjectId:o.activeProjectId||null,projectTab:o.projectTab||"overview",settingsSection:o.settingsSection||"profile"}}}catch{}return e}var An=Io(),s={lang:Do(),theme:Co(),view:An.view,activeProjectId:An.activeProjectId,projectTab:An.projectTab,settingsSection:An.settingsSection||"profile",templateCategory:"all",searches:{projects:"",tasks:"",templates:"",documents:""},taskFilter:"all",taskProjectFilter:"all",taskPriorityFilter:"all",docTaskFilter:"all",docProjectFilter:"all",docDisciplineFilter:"all",docStatusFilter:"all",docSortOrder:"newest",docViewMode:typeof localStorage<"u"&&localStorage.getItem("darc_doc_view_mode")||"grid",sidebarOpen:!1,isOffline:typeof navigator<"u"?!navigator.onLine:!1,data:null},gs=nt({closeModal:()=>Ft,handleModalPopState:()=>wa,hideSplashScreen:()=>Ei,isAnyModalOpen:()=>xa,modalShell:()=>vn,pushModalHistory:()=>_i,renderLoading:()=>Mo,showToast:()=>oe}),ia=!1;function Ei(){if(ia)return;ia=!0;const e=document.getElementById("darc-splash-screen");e&&(e.style.transition="opacity 0.1s ease",e.style.opacity="0",setTimeout(()=>{e.style.display="none",e.remove()},110))}function Mo(){Ei(),document.getElementById("app").innerHTML=`<div class="loading"><div class="loading-mark"><div class="loading-spinner"></div><span>${a("جاري تجهيز مساحة العمل...","Preparing your workspace...")}</span></div></div>`}var gt=!1,it=null,wt=0,fi=!1;function xa(){if(typeof document>"u")return!1;const e=document.getElementById("modal-root");if(e&&e.hasChildNodes()&&e.querySelector(".modal")||document.getElementById("omnisearch-modal"))return!0;const t=document.getElementById("preview-modal-overlay");if(t&&t.style.display!=="none"&&t.innerHTML.trim()!=="")return!0;const n=document.getElementById("project-report-preview-modal");if(n&&n.style.display!=="none"&&n.innerHTML.trim()!=="")return!0;const i=document.getElementById("audit-report-preview-modal");return!!(i&&i.style.display!=="none"&&i.innerHTML.trim()!=="")}function _i(e=""){if(typeof window<"u"&&window.history&&typeof window.history.pushState=="function"){wt++;try{window.history.pushState({darcModal:e||"active",count:wt},"")}catch{}}}function wa(){if(fi){fi=!1;return}(xa()||wt>0)&&(wt=Math.max(0,wt-1),Ft(!1,!0))}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("popstate",wa);function Ft(e=!1,t=!1){if(it&&(clearTimeout(it),it=null),!t&&wt>0&&(wt--,fi=!0,typeof window<"u"&&window.history&&typeof window.history.back=="function"))try{window.history.back()}catch{}const n=document.getElementById("preview-modal-overlay");n&&(n.style.display="none",n.innerHTML="");const i=document.getElementById("project-report-preview-modal");i&&(i.style.display="none",i.innerHTML="");const r=document.getElementById("audit-report-preview-modal");r&&(r.style.display="none",r.innerHTML="");const o=document.getElementById("omnisearch-modal");o&&o.remove();const l=document.getElementById("modal-root");if(!l||!l.hasChildNodes()){document.body.style.overflow="",gt=!1;return}if(e){l.innerHTML="",document.body.style.overflow="",gt=!1;return}if(gt)return;gt=!0;const c=l.querySelector(".modal-backdrop"),p=l.querySelector(".modal");c&&p?(c.classList.add("is-closing"),p.classList.add("is-closing"),it=setTimeout(()=>{it=null,l.innerHTML="",document.body.style.overflow="",gt=!1},150)):(l.innerHTML="",document.body.style.overflow="",gt=!1)}function vn(e,t,n,i="",r=""){it&&(clearTimeout(it),it=null),gt=!1,document.body.style.overflow="hidden";const o=document.getElementById("modal-root");return i&&o&&o.querySelector(`.modal[data-modal="${i}"]`)||_i(i),`<div class="modal-backdrop ${i?`backdrop-${i}`:""}"><div class="modal ${r}" data-modal="${f(i)}"><div class="modal-head"><div><h2>${f(e)}</h2><p>${f(t||"")}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">${w("close",15)}</button></div>${n}</div></div>`}function oe(e,t="success"){if(!e)return;let n=document.getElementById("toast-root");n||(n=document.createElement("div"),n.id="toast-root",n.className="toast-stack",n.setAttribute("role","region"),n.setAttribute("aria-label","Notifications"),document.body.appendChild(n));let i="success";if(typeof t=="boolean"?i=t?"error":"success":typeof t=="string"&&t&&(i=t.toLowerCase()),i==="success"||i==="info"){const m=String(e);/رفع|مخطط|تحميل|تنزيل|ملف|upload|file|document|dwg|pdf/i.test(m)?i="upload":/خطأ|فشل|تعذر|مرفوض|غير مصرح|blocked|error|fail|denied|حظر/i.test(m)?i="error":/تحذير|انتبه|تنبيه|أوفلاين|offline|warn/i.test(m)?i="warning":/إشعار|معلومة|رابط|نسخ|copied|info|bell/i.test(m)&&(i="info")}const r={success:"check",error:"alert",warning:"alert",info:"bell",upload:"upload"}[i]||"check",o=String(e).replace(/^[\s\uFEFF\xA0]*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+\s*/u,"").replace(/\s*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+[\s\uFEFF\xA0]*$/u,"").trim(),l=Array.from(n.children||[]).filter(m=>!m.dataset?.evicting);for(;l.length>=3;){const m=l.shift();if(!m)break;m.dataset.evicting="true",m._dismissTimer&&clearTimeout(m._dismissTimer),m.classList.add("toast-exit"),setTimeout(()=>{try{m.remove()}catch{}},120)}const c=document.createElement("div");c.className=`toast toast-${i} ${i==="error"?"error":""}`,c.setAttribute("role","alert"),c.setAttribute("aria-live","polite"),c.innerHTML=`
    <span class="toast-icon-badge ${i}" aria-hidden="true">
      ${w(r,17)}
    </span>
    <div class="toast-content">
      <span class="toast-text" dir="auto">${f(o)}</span>
    </div>
    <button type="button" class="toast-close" aria-label="${a("إغلاق","Close")}" title="${a("إغلاق","Close")}">
      ${w("close",13)}
    </button>
  `;let p=null;const u=()=>{p&&clearTimeout(p),c.classList.add("toast-exit"),setTimeout(()=>{try{c.remove()}catch{}},220)},d=c.querySelector(".toast-close");d&&d.addEventListener("click",m=>{m.stopPropagation(),u()}),p=setTimeout(u,4200),c._dismissTimer=p,c.addEventListener("mouseenter",()=>{p&&clearTimeout(p)}),c.addEventListener("mouseleave",()=>{p=setTimeout(u,2e3),c._dismissTimer=p}),n.appendChild(c)}var bs=nt({I18N:()=>mi,PERMISSION_ALIASES:()=>_a,avatar:()=>dt,can:()=>R,canAccessSettingsSection:()=>Zo,canManageAccountPermissions:()=>Yo,canUserMoveTask:()=>mt,choose:()=>a,currentViewTitle:()=>ni,dateLabel:()=>ft,detectDocumentDiscipline:()=>wn,docBlobManager:()=>tt,dueLabel:()=>Go,esc:()=>f,exportXLS:()=>ir,extractDrawingVersion:()=>xn,formatDateTime:()=>Ci,formatReportDate:()=>qo,formatReportTime:()=>Wo,formatUnifiedDateNumeric:()=>Ho,getActiveCalendarSystem:()=>Tt,getCompanyBranding:()=>nr,getCookieVal:()=>ka,getDaysOverdue:()=>tr,getDisciplineInfo:()=>ei,getFileFormatInfo:()=>St,getHijriDateEquivalent:()=>Vo,getTaskDueTier:()=>Aa,getTaskSortOrder:()=>Se,getTaskStatusStyle:()=>Hn,getTimeBasedGreeting:()=>Bo,hasFiniteTaskSortOrder:()=>ht,hasSessionIndicator:()=>Qn,icon:()=>w,initials:()=>Sa,isAdmin:()=>re,isCacheablePreviewBlob:()=>Uo,isDangerousClientFile:()=>Da,isDueSoon:()=>Ii,isNotificationRead:()=>ot,isOverdue:()=>Xt,isSafeMediaUrl:()=>Di,isTaskAssignedToUser:()=>ti,matchesTaskFilters:()=>Ca,normalizeArabic:()=>We,parseEndOfDay:()=>Gt,playSuccessChime:()=>Qo,priorityText:()=>Mi,roleFor:()=>Ea,roleName:()=>Li,runInWorker:()=>er,sanitizeForSpreadsheet:()=>No,savePreferencesCookies:()=>Lo,setSavedTaskSort:()=>Pi,setSessionIndicator:()=>$a,showToast:()=>oe,statusBadge:()=>Xo,statusDot:()=>zo,statusText:()=>Pt,t:()=>P,teamMetrics:()=>Ko}),mi={ar:{dashboard:"الرئيسية",projects:"المشاريع",myTasks:"مهامي",templates:"قاعدة المخططات",team:"فريق العمل",reports:"التقارير",settings:"الإعدادات",workspace:"مساحة العمل",overview:"نظرة عامة",welcome:"صباح الخير",welcomeText:"تابع أهم التحركات في مشاريع DARC واتخذ القرار التالي بثقة.",portfolioHealth:"صحة المحفظة",activeProjects:"مشاريع نشطة",openTasks:"مهام مفتوحة",overdue:"مهام متأخرة",dueThisWeek:"تستحق هذا الأسبوع",projectProgress:"تقدم المشاريع",projectProgressSub:"نظرة سريعة على المشاريع التي تحتاج انتباهك.",seeAll:"عرض الكل",attention:"يحتاج انتباهك",attentionSub:"أولويات اليوم والمواعيد القريبة.",teamProgress:"إنجاز الفريق",teamProgressSub:"الإنجاز حسب المهام المسندة.",recentPulse:"نبض التنفيذ",recentPulseSub:"حركة المهام خلال الأسابيع الأخيرة.",noProjects:"لا توجد مشاريع حتى الآن",noTasks:"لا توجد مهام في هذا العرض",noAttention:"لا يوجد ما يحتاج انتباهًا الآن.",addProject:"مشروع جديد",addTask:"مهمة جديدة",addMember:"إضافة عضو",addRole:"دور جديد",search:"بحث...",filter:"تصفية",all:"الكل",active:"نشط",planning:"تخطيط",atRisk:"يحتاج انتباه",onTrack:"على المسار",offTrack:"متأخر",onHold:"متوقف",completed:"مكتمل",archived:"مؤرشف",tasks:"المهام",timeline:"الجدول الزمني",drawings:"المخططات",documents:"المستندات",activity:"النشاط",status:"الحالة",owner:"المسؤول",deadline:"موعد التسليم",progress:"الإنجاز",completedTasks:"المهام المكتملة",weightedProgress:"الإنجاز الموزون",simpleProgress:"الإنجاز بالعدد",dueDate:"تاريخ التسليم",startDate:"تاريخ البداية",client:"العميل",manager:"مدير المشروع",health:"صحة المشروع",create:"إنشاء",save:"حفظ التغييرات",cancel:"إلغاء",edit:"تعديل",delete:"حذف",invite:"إرسال دعوة",deactivate:"تعطيل",close:"إغلاق",nameAr:"الاسم بالعربية",nameEn:"الاسم بالإنجليزية",description:"الوصف",role:"الدور",email:"البريد الإلكتروني",jobTitle:"المسمى الوظيفي",accountStatus:"حالة الحساب",activeAccount:"مفعّل",pendingAccount:"بانتظار الدعوة",inactiveAccount:"معطّل",company:"الشركة",roles:"الأدوار والصلاحيات",accounts:"حسابات الفريق",audit:"سجل العمليات",permissions:"الصلاحيات",roleDescription:"وصف الدور",custom:"مخصص",builtIn:"أساسي",noEmail:"لم يحدد البريد بعد",emailNotConfigured:"مزود البريد غير مكوّن",emailConfigured:"البريد مكوّن",notification:"تنبيه",notifications:"التنبيهات",unread:"غير مقروء",markRead:"تحديد كمقروء",signOut:"تسجيل الخروج",login:"تسجيل الدخول",emailAddress:"البريد الإلكتروني",password:"كلمة المرور",loginIntro:"أدخل بياناتك للوصول إلى مساحة عمل DARC.",demoHint:"حساب العرض: admin@darc.local / DARC-Admin-2026!",standardLibrary:"مكتبة المخرجات القياسية",standardLibrarySub:"33 قالبًا جاهزًا لتبدأ كل مشروع بنفس المستوى.",useTemplate:"استخدام القالب",templatesCount:"قالب",weight:"الوزن",taskTitle:"اسم المهمة",taskType:"نوع المخرج",assignee:"المسند إليه",priority:"الأولوية",low:"منخفضة",medium:"متوسطة",high:"عالية",urgent:"عاجلة",notStarted:"غير مبدوءة",inProgress:"قيد التنفيذ",review:"للمراجعة",approval:"بانتظار الاعتماد",done:"مكتملة",blocked:"متوقفة",canceled:"ملغاة",reminder:"تذكير",reminderDate:"تاريخ التذكير",reminderNote:"ملاحظة التذكير",saveReminder:"حفظ التذكير",addFromLibrary:"إضافة من المكتبة",projectCode:"رمز المشروع",lifecycle:"دورة المشروع",adminOnly:"هذه المنطقة متاحة لمدير النظام فقط.",emailStatus:"حالة البريد",emailInfo:"عند ضبط RESEND_API_KEY و EMAIL_FROM سيبدأ النظام بإرسال الدعوات والتنبيهات فعليًا.",weightedExplanation:"الإنجاز الموزون يعطي الأعمال الأكبر وزنًا أعلى، لذلك لا تساوي مهمة صغيرة مخططًا كاملًا. النسبة الرسمية للمشروع تحسب من أوزان المهام المكتملة والمعتمدة.",sampleData:"بيانات تجريبية",projectOverview:"ملخص المشروع",teamMembers:"أعضاء المشروع",projectTasks:"مهام المشروع",noMembers:"لم تتم إضافة أعضاء بعد",permissionCount:"صلاحيات",manageOnlyAdmin:"إضافة وتعديل وحذف الأدوار والصلاحيات متاح لمدير النظام فقط.",confirmDeactivate:"هل تريد تعطيل هذا الحساب؟",confirmDeleteRole:"هل تريد حذف هذا الدور المخصص؟",accountReady:"جاهز للدخول",noAccountAccess:"بانتظار تفعيل الحساب",today:"اليوم",days:"يوم",ago:"منذ",more:"المزيد",viewDetails:"التفاصيل",quickActions:"إجراءات سريعة",total:"الإجمالي",reviewed:"تمت المراجعة",teamLoad:"عبء الفريق",riskReason:"سبب التنبيه",currentRevision:"الإصدار الحالي",approved:"معتمد",superseded:"مستبدل",draft:"مسودة",addReminder:"إضافة تذكير",noReminder:"لا يوجد تذكير"},en:{dashboard:"Home",projects:"Projects",myTasks:"My tasks",templates:"Drawing library",team:"Team",reports:"Reports",settings:"Settings",workspace:"Workspace",overview:"Overview",welcome:"Good morning",welcomeText:"Stay close to the most important moves across DARC projects and make the next decision with confidence.",portfolioHealth:"Portfolio health",activeProjects:"Active projects",openTasks:"Open tasks",overdue:"Overdue tasks",dueThisWeek:"Due this week",projectProgress:"Project progress",projectProgressSub:"A quick view of the projects that need your attention.",seeAll:"View all",attention:"Needs your attention",attentionSub:"Today’s priorities and near-term deadlines.",teamProgress:"Team progress",teamProgressSub:"Progress by assigned work.",recentPulse:"Execution pulse",recentPulseSub:"Task movement over recent weeks.",noProjects:"No projects yet",noTasks:"No tasks in this view",noAttention:"Nothing needs attention right now.",addProject:"New project",addTask:"New task",addMember:"Add member",addRole:"New role",search:"Search...",filter:"Filter",all:"All",active:"Active",planning:"Planning",atRisk:"Needs attention",onTrack:"On track",offTrack:"Off track",onHold:"On hold",completed:"Completed",archived:"Archived",tasks:"Tasks",timeline:"Timeline",drawings:"Drawings",documents:"Documents",activity:"Activity",status:"Status",owner:"Owner",deadline:"Deadline",progress:"Progress",completedTasks:"Completed tasks",weightedProgress:"Weighted progress",simpleProgress:"Count progress",dueDate:"Due date",startDate:"Start date",client:"Client",manager:"Project manager",health:"Project health",create:"Create",save:"Save changes",cancel:"Cancel",edit:"Edit",delete:"Delete",invite:"Send invite",deactivate:"Deactivate",close:"Close",nameAr:"Arabic name",nameEn:"English name",description:"Description",role:"Role",email:"Email",jobTitle:"Job title",accountStatus:"Account status",activeAccount:"Active",pendingAccount:"Invite pending",inactiveAccount:"Inactive",company:"Company",roles:"Roles & permissions",accounts:"Team accounts",audit:"Audit log",permissions:"Permissions",roleDescription:"Role description",custom:"Custom",builtIn:"Built-in",noEmail:"Email not set",emailNotConfigured:"Email provider not configured",emailConfigured:"Email configured",notification:"Notification",notifications:"Notifications",unread:"Unread",markRead:"Mark as read",signOut:"Sign out",login:"Sign in",emailAddress:"Email address",password:"Password",loginIntro:"Enter your details to access the DARC workspace.",demoHint:"Demo account: admin@darc.local / DARC-Admin-2026!",standardLibrary:"Standard deliverable library",standardLibrarySub:"33 ready-to-use templates so every project starts at the same level.",useTemplate:"Use template",templatesCount:"templates",weight:"Weight",taskTitle:"Task name",taskType:"Deliverable type",assignee:"Assignee",priority:"Priority",low:"Low",medium:"Medium",high:"High",urgent:"Urgent",notStarted:"Not started",inProgress:"In progress",review:"In review",approval:"Awaiting approval",done:"Complete",blocked:"Blocked",canceled:"Canceled",reminder:"Reminder",reminderDate:"Reminder date",reminderNote:"Reminder note",saveReminder:"Save reminder",addFromLibrary:"Add from library",projectCode:"Project code",lifecycle:"Project lifecycle",adminOnly:"This area is available to the system administrator only.",emailStatus:"Email status",emailInfo:"Once RESEND_API_KEY and EMAIL_FROM are configured, invitations and alerts will be sent for real.",weightedExplanation:"Weighted progress gives larger work a larger share, so a small edit does not equal a complete drawing set. The official project percentage is calculated from completed and approved task weights.",sampleData:"Demo data",projectOverview:"Project overview",teamMembers:"Project members",projectTasks:"Project tasks",noMembers:"No members have been added yet",permissionCount:"permissions",manageOnlyAdmin:"Adding, editing, and deleting roles and permissions is available to the system administrator only.",confirmDeactivate:"Deactivate this account?",confirmDeleteRole:"Delete this custom role?",accountReady:"Ready to sign in",noAccountAccess:"Account activation pending",today:"Today",days:"days",ago:"ago",more:"More",viewDetails:"Details",quickActions:"Quick actions",total:"Total",reviewed:"Reviewed",teamLoad:"Team load",riskReason:"Attention reason",currentRevision:"Current revision",approved:"Approved",superseded:"Superseded",draft:"Draft",addReminder:"Add reminder",noReminder:"No reminder"}};function P(e){return mi[s.lang][e]||mi.ar[e]||e}function a(e,t){return s.lang==="ar"?e:t}function ka(e){if(typeof document>"u"||!e)return null;const t=document.cookie?document.cookie.split("; "):[];for(const n of t){const i=n.indexOf("=");if(i!==-1&&n.slice(0,i).trim()===e)return decodeURIComponent(n.slice(i+1))}return null}function Qn(){return typeof document>"u"?!1:ka("darc_logged_in")==="1"}function $a(e=!0){if(typeof document>"u")return;const t=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let n="";if(typeof window<"u"){const i=window.location.hostname;(i==="darc-design.bond"||i.endsWith(".darc-design.bond"))&&(n="; Domain=.darc-design.bond")}e?document.cookie=`darc_logged_in=1; Path=/; Max-Age=604800; SameSite=Strict${t}${n}`:(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}`,n&&(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}${n}`))}function Lo({theme:e,lang:t}={}){if(typeof document>"u")return;const n=31536e3,i=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let r="";if(typeof window<"u"){const d=window.location.hostname;(d==="darc-design.bond"||d.endsWith(".darc-design.bond"))&&(r="; Domain=.darc-design.bond")}const o=e==="dark"||e==="light"?e:null,l=t==="ar"||t==="en"?t:null;if(o){document.cookie=`darc_theme=${encodeURIComponent(o)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${r}`;try{window.localStorage.setItem("darc-theme",o)}catch{}}if(l){document.cookie=`darc_lang=${encodeURIComponent(l)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${r}`;try{window.localStorage.setItem("darc-locale",l)}catch{}}const c=o||(s&&s.theme==="dark"?"dark":"light")||"light",p=l||(s&&s.lang==="en"?"en":"ar")||"ar",u=JSON.stringify({theme:c,lang:p});document.cookie=`darc_prefs=${encodeURIComponent(u)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${r}`}var Po={"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"},jo=/[&<>'"]/,Ro=/[&<>'"]/g;function f(e){if(e==null)return"";const t=String(e);return jo.test(t)?t.replace(Ro,n=>Po[n]):t}function We(e){return!e||typeof e!="string"?"":e.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u065F]/g,"").replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)).toLowerCase().trim()}function No(e){if(e==null)return"";const t=String(e),n=t.trimStart();return/^[=+@\-]/.test(n)||/^[\t\r]/.test(t)?`'${t}`:t}var aa={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',building:'<path d="M3 21h18M5 21V5l7-2 7 2v16M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/>',checklist:'<path d="M9 6h11M9 12h11M9 18h11M4 6.5l1.3 1.3L7.5 5.6M4 12.5l1.3 1.3 2.2-2.2M4 18.5l1.3 1.3 2.2-2.2"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',chart:'<path d="M4 19V5M4 19h17M8 16v-4M12 16V8M16 16v-6M20 16v-9"/>',settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.8 12a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.7 5.1V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.6 12a1.7 1.7 0 0 0-1.2 3Z"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 18l-6-6 6-6"/>',calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',alert:'<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',logout:'<path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',briefcase:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M3 11h18M10 11v2h4v-2"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',sparkles:'<path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15ZM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14Z"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',refresh:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',thermometer:'<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>',armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v3M19 18v3"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',trendingUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',success:'<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',error:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',signal:'<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',flask:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',celebrate:'<path d="M5 21v-7"/><path d="m3 14 4-2"/><path d="m3 18 4-2"/><path d="M19 21v-7"/><path d="m17 14 4-2"/><path d="m17 18 4-2"/><path d="M12 3a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/><path d="M6 10h12v11H6z"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',footprint:'<path d="M4 16v-2.38C4 11.5 7 11 7 11s3 .5 3 2.62V16M4 20h6M14 8V5.62C14 3.5 17 3 17 3s3 .5 3 2.62V8M14 12h6"/>',hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',thumbUp:'<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>',package:'<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',construction:'<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'};function w(e,t=18,n=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${n?` class="${f(n)}"`:""}>${aa[e]||aa.info}</svg>`}function zo(e="active"){return`<span class="status-dot status-dot--${f(e)}" aria-hidden="true"></span>`}function Sa(e){if(!e||typeof e!="object")return"D";const t=(s.lang==="ar"?e.name:e.nameEn||e.name)||e.email||"DARC";return(String(t).replace(/^(م\.|م\s|ح\.|ع\.|Eng\.\s)/i,"").split(/\s+/).filter(Boolean).slice(0,2).map(n=>n[0]).join("")||String(t).slice(0,2)).toUpperCase()}function Di(e){if(!e||typeof e!="string")return!1;const t=e.trim();return/\.svg($|\?)|<|>|javascript:/i.test(t)?!1:/^(https?:\/\/|\/(?!\/)|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(t)}function dt(e,t=""){const n=e||{name:"DARC",avatarColor:"#0d6269"},i=/^#[0-9a-f]{6}$/i.test(n.avatarColor||"")?n.avatarColor:"#0d6269",r=f(a(n.name,n.nameEn||n.name)),o=f(t),l=f(Sa(n));return n.avatarUrl&&Di(n.avatarUrl)?`<span class="avatar ${o}" style="background:transparent;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,0.15);display:inline-flex;align-items:center;justify-content:center;" title="${r}"><img src="${f(n.avatarUrl)}" alt="${r}" loading="lazy" decoding="async" data-bg="${i}" data-initials="${l}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" onerror="this.parentElement.style.background=this.dataset.bg;this.parentElement.textContent=this.dataset.initials;" /></span>`:`<span class="avatar ${o}" style="background:${i}" title="${r}">${l}</span>`}function Bo(){const e=new Date().getHours();return s.lang==="ar"?e>=5&&e<12?"صباح الخير":e>=12&&e<17||e>=17&&e<22?"مساء الخير":"طابت ليلتك":e>=5&&e<12?"Good morning":e>=12&&e<17?"Good afternoon":e>=17&&e<22?"Good evening":"Good night"}function Hn(e){const t=e?.status,n=Xt(e),i=s.theme==="dark"||typeof document<"u"&&document.documentElement?.dataset?.theme==="dark";return t==="done"||t==="completed"?i?{color:"#34d399",bgColor:"rgba(16, 185, 129, 0.16)",borderColor:"rgba(52, 211, 153, 0.45)",textColor:"#6ee7b7",label:a("مكتملة","Completed")}:{color:"#10b981",bgColor:"#ecfdf5",borderColor:"#059669",textColor:"#065f46",label:a("مكتملة","Completed")}:t==="canceled"?i?{color:"#94a3b8",bgColor:"rgba(148, 163, 184, 0.14)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#cbd5e1",label:a("ملغاة","Canceled")}:{color:"#64748b",bgColor:"#f1f5f9",borderColor:"#cbd5e1",textColor:"#475569",label:a("ملغاة","Canceled")}:t==="review"||t==="approval"?i?{color:"#a78bfa",bgColor:"rgba(139, 92, 246, 0.18)",borderColor:"rgba(167, 139, 250, 0.45)",textColor:"#ddd6fe",label:a("للمراجعة والاعتماد","In Review")}:{color:"#8b5cf6",bgColor:"#f5f3ff",borderColor:"#7c3aed",textColor:"#5b21b6",label:a("للمراجعة والاعتماد","In Review")}:t==="blocked"||n?i?{color:"#f87171",bgColor:"rgba(239, 68, 68, 0.18)",borderColor:"rgba(248, 113, 113, 0.45)",textColor:"#fecaca",label:n?a("متأخرة","Overdue"):a("متوقفة","Blocked")}:{color:"#ef4444",bgColor:"#fef2f2",borderColor:"#dc2626",textColor:"#991b1b",label:n?a("متأخرة","Overdue"):a("متوقفة","Blocked")}:t==="in_progress"||t==="progress"?i?{color:"#60a5fa",bgColor:"rgba(37, 99, 235, 0.18)",borderColor:"rgba(96, 165, 250, 0.45)",textColor:"#bfdbfe",label:a("قيد التنفيذ","In Progress")}:{color:"#2563eb",bgColor:"#eff6ff",borderColor:"#3b82f6",textColor:"#1e40af",label:a("قيد التنفيذ","In Progress")}:i?{color:"#94a3b8",bgColor:"rgba(100, 116, 139, 0.18)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#e2e8f0",label:a("غير مبدوءة","Not Started")}:{color:"#64748b",bgColor:"#f8fafc",borderColor:"#94a3b8",textColor:"#334155",label:a("غير مبدوءة","Not Started")}}function Ta(e,t=""){const n=String(e||"").trim(),i=n.lastIndexOf("."),r=i>0&&i<n.length-1?n.slice(i+1).toLowerCase():"";if(r)return r;const o=String(t||"").toLowerCase();return o?o.includes("pdf")?"pdf":o.includes("svg")?"svg":o.includes("heic")?"heic":o.includes("heif")?"heif":o.includes("avif")?"avif":o.includes("webp")?"webp":o.includes("png")?"png":o.includes("jpeg")||o.includes("jpg")?"jpg":o.includes("gif")?"gif":o.includes("tiff")?"tiff":o.includes("bmp")?"bmp":o.includes("quicktime")?"mov":o.includes("webm")&&o.startsWith("video/")?"webm":o.includes("mp4")||o.startsWith("video/")?"mp4":o.includes("mpeg")&&o.startsWith("audio/")?"mp3":o.includes("wav")?"wav":o.includes("ogg")?"ogg":o.includes("aac")?"aac":o.includes("flac")?"flac":o.startsWith("audio/")?"mp3":o.includes("csv")?"csv":o.includes("spreadsheetml")||o.includes("ms-excel")?"xlsx":o.includes("wordprocessingml")||o.includes("msword")?"docx":o.includes("presentationml")||o.includes("ms-powerpoint")?"pptx":o.includes("json")?"json":o.includes("calendar")?"ics":o.startsWith("text/")?"txt":o.includes("zip")?"zip":"":""}function St(e,t=""){const n=Ta(e,t),i=String(t||"").toLowerCase();return["dwg","dxf"].includes(n)?{ext:n.toUpperCase(),label:"AutoCAD",color:"#0284c7",bg:"rgba(2,132,199,0.12)",border:"rgba(2,132,199,0.3)",isCad:!0}:["rvt","rfa","ifc","skp","pln","3ds"].includes(n)?{ext:n.toUpperCase(),label:"BIM / 3D",color:"#7c3aed",bg:"rgba(124,58,237,0.12)",border:"rgba(124,58,237,0.3)",isBim:!0}:n==="pdf"||i==="application/pdf"?{ext:"PDF",label:"PDF Blueprint",color:"#dc2626",bg:"rgba(220,38,38,0.12)",border:"rgba(220,38,38,0.3)",isPdf:!0}:["xlsx","xls","csv"].includes(n)?{ext:n.toUpperCase(),label:"Excel Sheet",color:"#107c41",bg:"rgba(16,124,65,0.12)",border:"rgba(16,124,65,0.3)",isExcel:!0}:["docx","doc","rtf","odt"].includes(n)?{ext:n.toUpperCase(),label:"Word Document",color:"#2b579a",bg:"rgba(43,87,154,0.12)",border:"rgba(43,87,154,0.3)",isWord:!0}:["pptx","ppt","key"].includes(n)?{ext:n.toUpperCase(),label:"PowerPoint Deck",color:"#d24726",bg:"rgba(210,71,38,0.12)",border:"rgba(210,71,38,0.3)",isPpt:!0}:["png","jpg","jpeg","webp","heic","heif","gif","svg","bmp","tif","tiff","avif","ico"].includes(n)||i.startsWith("image/")?{ext:n?n.toUpperCase():"IMG",label:"Image",color:"#059669",bg:"rgba(5,150,105,0.12)",border:"rgba(5,150,105,0.3)",isImg:!0}:["mp4","webm","mov","m4v","ogv"].includes(n)||i.startsWith("video/")?{ext:n?n.toUpperCase():"VIDEO",label:"Video",color:"#8b5cf6",bg:"rgba(139,92,246,0.12)",border:"rgba(139,92,246,0.3)",isVideo:!0}:["mp3","wav","m4a","ogg","oga","aac","flac","opus","wma"].includes(n)||i.startsWith("audio/")?{ext:n?n.toUpperCase():"AUDIO",label:"Audio",color:"#0d9488",bg:"rgba(13,148,136,0.12)",border:"rgba(13,148,136,0.3)",isAudio:!0}:["txt","json","md","log","xml","yaml","yml","ics","ini","toml"].includes(n)?{ext:n.toUpperCase(),label:"Text / Data",color:"#475569",bg:"rgba(71,85,105,0.12)",border:"rgba(71,85,105,0.3)",isText:!0}:["zip","rar","7z","tar","gz"].includes(n)?{ext:n.toUpperCase(),label:"Archive",color:"#d97706",bg:"rgba(217,119,6,0.12)",border:"rgba(217,119,6,0.3)",isZip:!0}:{ext:n.toUpperCase()||"DOC",label:"Document",color:"#0d6269",bg:"rgba(13,98,105,0.12)",border:"rgba(13,98,105,0.3)",isDoc:!0}}var Oo=new Set(["png","jpg","jpeg","webp","gif","svg","bmp","avif","pdf","mp4","webm","m4v","mp3","wav","m4a","ogg","oga","aac","csv","txt","json","md","ics","dxf"]),Fo=26214400;function Uo(e,t="",n=0){const i=Number(n)||0;if(i<0||i>Fo)return!1;const r=Ta(e,t);return!!(r&&Oo.has(r))}function xn(e){if(!e)return null;const t=e.match(/[_-\s](?:rev|r|v)(\d+)([_.\s]|$)/i)||e.match(/\b(?:rev|r|v)(\d+)\b/i);return t?`V${parseInt(t[1],10)}`:null}function wn(e){if(!e)return"architectural";if(e.discipline&&typeof e.discipline=="string"&&e.discipline!=="all")return e.discipline.toLowerCase();if(e.customFields?.discipline&&e.customFields.discipline!=="all")return String(e.customFields.discipline).toLowerCase();const t=String(e.originalName||e.name||"").toUpperCase(),n=(t.split(".").pop()||"").toLowerCase();return t.includes("STRUCT")||t.includes("-S-")||t.includes("STR-")||t.includes("CONCRETE")||t.includes("STEEL")||t.includes("FOUNDATION")||t.includes("REBAR")||t.includes("BEAM")||t.includes("COLUMN")||t.includes("CALCULATION")?"structural":t.includes("MEP")||t.includes("-M-")||t.includes("-E-")||t.includes("-P-")||t.includes("HVAC")||t.includes("ELECTRICAL")||t.includes("PLUMBING")||t.includes("DRAINAGE")||t.includes("LIGHTING")?"mep":t.includes("BOQ")||t.includes("QUANTIT")||t.includes("BILL")||t.includes("SPEC")||["xlsx","xls","csv"].includes(n)?"boq":t.includes("CONTRACT")||t.includes("PERMIT")||t.includes("LICENSE")||t.includes("AGREEMENT")||t.includes("APPROVAL")||t.includes("TENDER")?"contracts":"architectural"}function ei(e){const t={architectural:{key:"architectural",labelAr:"معماري",labelEn:"Architectural",color:"#0d6269",bg:"rgba(13, 98, 105, 0.12)",border:"rgba(13, 98, 105, 0.3)",icon:"building"},structural:{key:"structural",labelAr:"إنشائي",labelEn:"Structural",color:"#2563eb",bg:"rgba(37, 99, 235, 0.12)",border:"rgba(37, 99, 235, 0.3)",icon:"shield"},mep:{key:"mep",labelAr:"كهروميكانيكي",labelEn:"MEP Systems",color:"#d97706",bg:"rgba(217, 119, 6, 0.12)",border:"rgba(217, 119, 6, 0.3)",icon:"zap"},boq:{key:"boq",labelAr:"كميات ومواصفات",labelEn:"BOQ & Specs",color:"#059669",bg:"rgba(5, 150, 105, 0.12)",border:"rgba(5, 150, 105, 0.3)",icon:"document"},contracts:{key:"contracts",labelAr:"عقود وتراخيص",labelEn:"Contracts & Permits",color:"#7c3aed",bg:"rgba(124, 58, 237, 0.12)",border:"rgba(124, 58, 237, 0.3)",icon:"award"},general:{key:"general",labelAr:"عام / مخرجات",labelEn:"General",color:"#475569",bg:"rgba(71, 85, 105, 0.12)",border:"rgba(71, 85, 105, 0.3)",icon:"folder"}};return t[e]||t.architectural}function Tt(){let e=null;try{e=localStorage.getItem("darc_calendar_system")}catch{}return s.calendarSystem||s.data?.user?.customFields?.calendarSystem||e||"gregorian"}var oa=new Map;function lt(e,t={}){const n=e+"|"+JSON.stringify(t);let i=oa.get(n);return i||(i=new Intl.DateTimeFormat(e,t),oa.set(n,i)),i}function ft(e,t=!0){if(!e)return"—";const n=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(n.getTime())?"—":Tt()==="hijri"?lt(s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(n):lt(s.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(n)}function Ho(e){if(!e)return"—";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"—":Tt()==="hijri"?lt(s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"2-digit",month:"2-digit",year:"numeric"}).format(t):`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()}`}function Ci(e,t={}){if(!e)return{date:"—",time:"—",full:"—"};try{const n=new Date(e);if(Number.isNaN(n.getTime()))return{date:String(e),time:"—",full:String(e)};const i=Tt(),r=s.lang==="ar",o=lt(i==="hijri"?r?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":r?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{year:"numeric",month:t.monthStyle||"short",day:"numeric"}).format(n),l=lt(r?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",...t.includeSeconds!==!1?{second:"2-digit"}:{},hour12:!0}).format(n);return{date:o,time:l,full:`${o} ${l}`}}catch{return{date:String(e),time:"—",full:String(e)}}}function qo(e=new Date){const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const n=Tt(),i=s.lang==="ar";return lt(n==="hijri"?i?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":i?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{dateStyle:"full"}).format(t)}function Wo(e=new Date){const t=new Date(e);return Number.isNaN(t.getTime())?"—":lt(s.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",hour12:!0}).format(t)}function Vo(e){if(!e)return"";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"":lt("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(t)}function Gt(e){if(!e)return null;if(e instanceof Date)return isNaN(e.getTime())?null:e;if(typeof e=="number"){const t=new Date(e);return isNaN(t.getTime())?null:t}if(typeof e=="string"){const t=e.trim();if(!t)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(t)){const[i,r,o]=t.split("-").map(Number);return new Date(i,r-1,o,23,59,59,999)}const n=new Date(t);if(!isNaN(n.getTime()))return n}return null}function Go(e){if(!e)return"—";const t=Gt(e);if(!t||isNaN(t.getTime()))return"—";const n=Math.ceil((t-new Date)/864e5);return isNaN(n)?"—":n<0?a(`متأخرة ${Math.abs(n)} ${P("days")}`,`${Math.abs(n)} ${P("days")} ${P("ago")}`):n===0?P("today"):a(`بعد ${n} ${P("days")}`,`in ${n} ${P("days")}`)}function Xt(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const t=Gt(e.dueDate);return t?t<new Date:!1}function Aa(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return null;const t=Gt(e.dueDate);if(!t)return null;const n=new Date,i=(t.getTime()-n.getTime())/36e5;return i<0?"overdue":i<=24?"due_24h":i<=48?"due_48h":i<=72?"due_72h":null}function Ii(e,t=3){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const n=Gt(e.dueDate);if(!n)return!1;const i=Number.isFinite(Number(t))?Math.max(0,Number(t)):3,r=(n.getTime()-Date.now())/36e5;return r>=0&&r<=i*24}function Pt(e){switch(e){case"not_started":return P("notStarted");case"in_progress":return P("inProgress");case"review":return P("review");case"approval":return P("approval");case"done":return P("done");case"blocked":return P("blocked");case"canceled":return P("canceled");case"planning":return P("planning");case"active":return P("active");case"on_hold":return P("onHold");case"completed":return P("completed");case"archived":return P("archived");case"on_track":return P("onTrack");case"at_risk":return P("atRisk");case"off_track":return P("offTrack");default:return e||""}}function Xo(e){return e?`<span class="status-badge ${f(e)}">${f(Pt(e))}</span>`:'<span style="color:var(--muted)">—</span>'}function Mi(e){switch(e){case"low":return P("low");case"medium":return P("medium");case"high":return P("high");case"urgent":return P("urgent");default:return e||""}}function ot(e){return e?e.read===!0?!0:e.read===!1?!1:!!(e.readAt||e.read_at):!1}function Ea(e){const t=typeof e=="string"?s.data?.users?.find(n=>n.id===e):e;return t?s.data?.roles?.find(n=>n.id===t.roleId)||{id:t.roleId,nameAr:t.roleNameAr||"",nameEn:t.roleNameEn||"",permissions:[]}:null}function Li(e){const t=Ea(e);return t?a(t.nameAr,t.nameEn):"—"}var _a={create_project:"create_projects",create_projects:"create_project",edit_project:"edit_projects",edit_projects:"edit_project",delete_project:"delete_projects",delete_projects:"delete_project",view_project:"view_projects",view_projects:"view_project",create_task:"create_tasks",create_tasks:"create_task",edit_task:"edit_tasks",edit_tasks:"edit_task",delete_task:"delete_tasks",delete_tasks:"delete_task",manage_tasks:"edit_tasks",upload_document:"upload_documents",upload_documents:"upload_document",delete_document:"delete_documents",delete_documents:"delete_document",review_task:"review_tasks",review_tasks:"review_task",approve_task:"approve_tasks",approve_tasks:"approve_task",manage_roles:"manage_role",manage_role:"manage_roles",manage_template:"manage_templates",manage_templates:"manage_template",manage_company:"manage_settings",manage_settings:"manage_company"},Jo=new Set(["exe","bat","cmd","sh","bash","ps1","vbs","js","mjs","cjs","py","php","phtml","php3","php4","php5","phps","html","htm","xhtml","jar","msi","dll","com","scr","hta","svg","apk","app","deb","rpm","vbe","wsf","wsh","jsp","asp","aspx","cgi","pl","elf","bin","reg","gadget","docm","xlsm","pptm","dotm","xltm","inf","ins","sct","wsc","cpl","msc","msp","mst","pif","application"]);function Da(e,t=""){const n=typeof e=="string"?e:e?.name;if(!n||typeof n!="string")return!0;const i=n.trim();if(!i||/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(i)||i.includes("..")||i.includes("/")||i.includes("\\")||/%2e%2e|%2f|%5c|%00/i.test(i)||i.startsWith("."))return!0;const r=i.toLowerCase().split(".");if(r.length>=2){for(const l of r.slice(1))if(Jo.has(l.trim()))return!0}const o=(t||(typeof e=="object"?e?.type:"")||"").toLowerCase();return!!(o.includes("javascript")||o.includes("ecmascript")||o.includes("vbscript")||o.includes("html")||o.includes("svg+xml")||o.includes("x-msdownload")||o.includes("x-sh")||o.includes("x-php")||o.includes("x-httpd-php")||o.includes("x-executable")||o.includes("application/x-bat")||o.includes("application/x-msdos-program"))}function R(e){if(re())return!0;const t=s.data?.role?.permissions;if(!t||!t.length)return!1;if(t.includes("*")||t.includes(e))return!0;const n=_a[e];return!!(n&&t.includes(n))}function re(){return s.data?.user?.roleId==="admin"||s.data?.user?.role_id==="admin"}function ti(e,t){if(!e||!t)return!1;if((e.assigneeId||e.assignee_id)===t)return!0;const n=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;return!!(Array.isArray(n)&&n.includes(t))}function Ko(e,t){const n=(t||[]).filter(o=>ti(o,e)),i=n.reduce((o,l)=>o+Number(l.weight||1),0),r=i?Math.round(n.reduce((o,l)=>o+l.progress*Number(l.weight||1),0)/i):0;return{tasks:n.length,progress:r,overdue:n.filter(Xt).length}}function Yo(){return re()||s.data?.user?.roleId==="account_permissions_manager"||s.data?.role?.permissions?.includes("manage_existing_account_permissions")}function Zo(e){const t=re();return e==="profile"||e==="security"||e==="notifications"?!0:e==="company"||e==="whatsapp"?t||R("manage_settings"):e==="roles"?t||R("manage_roles"):e==="accounts"?t||R("manage_users")||R("manage_existing_account_permissions")||R("view_user_activity"):e==="trash"?t||R("manage_trash"):e==="audit"?t||R("view_audit_logs"):e==="analytics"?t||R("manage_settings")||R("view_audit_logs"):e==="diagnostics"?t||R("manage_settings"):e==="vault"?t:!1}function ni(){return s.view==="project-detail"?a("تفاصيل المشروع","Project details"):{dashboard:P("dashboard"),projects:P("projects"),tasks:P("myTasks"),documents:P("documents"),templates:P("templates"),team:P("team"),reports:P("reports"),settings:P("settings")}[s.view]||P("dashboard")}var _t=null;function Qo(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;!_t||_t.state==="closed"?_t=new e:_t.state==="suspended"&&_t.resume().catch(()=>{});const t=_t,n=t.currentTime,i=t.createOscillator(),r=t.createGain();i.type="sine",i.frequency.setValueAtTime(587.33,n),r.gain.setValueAtTime(.08,n),r.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(r),r.connect(t.destination),i.start(n),i.stop(n+.35);const o=t.createOscillator(),l=t.createGain();o.type="sine",o.frequency.setValueAtTime(880,n+.12),l.gain.setValueAtTime(.001,n),l.gain.setValueAtTime(.09,n+.12),l.gain.exponentialRampToValueAtTime(.001,n+.65),o.connect(l),l.connect(t.destination),o.start(n+.12),o.stop(n+.65)}catch{}}function er(e,t){return typeof window>"u"||typeof Worker>"u"||typeof Blob>"u"?Promise.resolve(e(t)):new Promise((n,i)=>{try{const r=new Blob([`
        self.onmessage = function(e) {
          try {
            var fn = ${e.toString()};
            var res = fn(e.data);
            self.postMessage({ ok: true, result: res });
          } catch (err) {
            self.postMessage({ ok: false, error: err.message });
          }
        };
      `],{type:"application/javascript"}),o=URL.createObjectURL(r),l=new Worker(o);l.onmessage=c=>{URL.revokeObjectURL(o),l.terminate(),c.data.ok?n(c.data.result):i(new Error(c.data.error))},l.onerror=c=>{URL.revokeObjectURL(o),l.terminate(),i(c)},l.postMessage(t)}catch{try{n(e(t))}catch(o){i(o)}}})}function tr(e){if(!e)return 0;const t=Gt(e);if(!t||isNaN(t.getTime()))return 0;const n=Date.now()-t.getTime();return n>0?Math.ceil(n/864e5):0}function nr(){const e=s.data?.company||{},t=e.nameAr||e.name||"فريق دارك للتصميم",n=e.nameEn||e.name||"DARC Design Team",i=a(t,n),r=e.logoUrl||"";let o=Di(r)?r:"";return o.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(o=`${window.location.origin}${o}`),{nameAr:t,nameEn:n,displayName:i,logoUrl:o,emailFrom:e.emailFrom||"",emailTo:e.emailTo||"",phone:e.phone||"",website:e.website||"",address:e.address||""}}function ir(e,t){const n=`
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
    <body dir="${s.lang==="ar"?"rtl":"ltr"}">
      ${t}
    </body>
    </html>
  `,i=new Blob(["\uFEFF"+n],{type:"application/vnd.ms-excel;charset=utf-8;"}),r=URL.createObjectURL(i),o=document.createElement("a");o.href=r,o.download=e.endsWith(".xls")?e:`${e}.xls`,document.body.appendChild(o),o.click(),document.body.removeChild(o),URL.revokeObjectURL(r)}function Se(e){if(!e||typeof e!="object")return 999999;const t=e.customFields||e.custom_fields||{},n=[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order];for(const i of n){if(typeof i=="number"&&Number.isFinite(i))return i;if(typeof i=="string"&&i.trim()!==""){const r=Number(i);if(Number.isFinite(r))return r}}return 999999}function ht(e){if(!e||typeof e!="object")return!1;const t=e.customFields||e.custom_fields||{};return[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order].some(n=>typeof n=="number"&&Number.isFinite(n)||typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n)))}function mt(e){if(!e)return!1;if(re()||s.data?.isDemo||s.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")return!0;const t=s.data?.user?.id;if(!t)return!1;const n=s.data?.user?.roleId||s.data?.user?.role_id;if(["admin","owner","superadmin","account_permissions_manager"].includes(n)||t==="usr_ahmad"||n==="portfolio_manager"||R("manage_projects")||R("edit_projects")||(e.assigneeId||e.assignee_id)===t)return!0;const i=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;if(Array.isArray(i)&&i.includes(t))return!0;if(!R("edit_tasks"))return!1;if(n==="discipline_lead")return!0;const r=e.projectId||e.project_id;if(r&&s.data?.projects){const o=s.data?.projects?.find(l=>l.id===r);if(o){const l=o.managerId||o.manager_id,c=o.ownerId||o.owner_id||o.leadId||o.lead_id||o.createdById||o.created_by;if(l===t||c===t)return!0;if(Array.isArray(o.members)){const p=o.members.find(u=>(u.userId||u.id||u.user_id||u)===t);if(p){const u=typeof p=="object"?p.roleId||p.role_id:null;if(u&&Array.isArray(s.data?.roles)){const d=s.data.roles.find(m=>m.id===u);if(d&&Array.isArray(d.permissions)){const m=d.permissions;return m.includes("*")||["manage_tasks","edit_tasks","edit_task"].some(b=>m.includes(b))}}return!0}}if(Array.isArray(o.memberIds)&&o.memberIds.includes(t))return!0}}return!1}function Pi(e){try{localStorage.setItem("darc_task_sort_pref",e)}catch{}s.taskSortPref=e,s.projectTaskSort=e,s.myTaskSort=e}function Ca(e){if(!e||e.deletedAt||e.deleted_at||s.view==="project-detail"&&s.activeProjectId&&e.projectId!==s.activeProjectId)return!1;const t=We(s.searches?.tasks||"").trim();if(t){const r=s.data?.users||[],o=e.assignee||r.find(l=>l.id===e.assigneeId);if(!We(`${e.titleAr||""} ${e.titleEn||""} ${e.categoryAr||""} ${e.categoryEn||""} ${e.code||""} ${o?.name||""} ${o?.nameEn||""}`).includes(t))return!1}const n=s.taskFilter||"all",i=s.data?.user?.id;return!(n==="mine"&&!ti(e,i)||n==="due_soon"&&!Ii(e)||n==="overdue"&&!Xt(e)||n==="blocked"&&e.status!=="blocked"||n==="canceled"&&e.status!=="canceled"||s.view!=="project-detail"&&s.taskProjectFilter&&s.taskProjectFilter!=="all"&&e.projectId!==s.taskProjectFilter||s.taskPriorityFilter&&s.taskPriorityFilter!=="all"&&e.priority!==s.taskPriorityFilter)}var ar=24,or=157286400,rr=9e5,sr=class{constructor(e=ar,t=or){this.maxSize=e,this.maxBytes=t,this.cache=new Map,this.pinned=new Set}_isUrlStillReferenced(e,t=null){if(!e)return!1;for(const[n,i]of this.cache.entries())if(n!==t&&i?.url===e)return!0;return!1}_safeRevoke(e,t=null){if(!(typeof e!="string"||!e.startsWith("blob:"))&&!this._isUrlStillReferenced(e,t))try{URL.revokeObjectURL(e)}catch{}}_totalBytes(){let e=0;for(const t of this.cache.values())e+=Number(t?.size)||0;return e}_findOldestUnpinnedKey(){for(const e of this.cache.keys())if(!this.pinned.has(e))return e;return null}pin(e){if(!e||!this.cache.has(e))return;this.pinned.add(e);const t=this.cache.get(e);t&&(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t))}unpin(e){e&&this.pinned.delete(e)}set(e,t,n=0){if(!e||typeof t!="string"||!t.startsWith("blob:"))return;const i=Number(n),r=Number.isFinite(i)&&i>0?i:0;if(this.cache.has(e)){const o=this.cache.get(e);o?.url&&o.url!==t&&this._safeRevoke(o.url,e),this.cache.delete(e)}for(;this.cache.size>=this.maxSize||r>0&&this.cache.size>0&&this._totalBytes()+r>this.maxBytes;){const o=this._findOldestUnpinnedKey();if(!o)break;const l=this.cache.get(o);this.cache.delete(o),l?.url&&l.url!==t&&this._safeRevoke(l.url)}this.cache.set(e,{url:t,size:r,timestamp:Date.now()})}get(e){if(!e||!this.cache.has(e))return null;const t=this.cache.get(e);return!t||typeof t.url!="string"||!t.url.startsWith("blob:")?(this.pinned.delete(e),this.cache.delete(e),null):!this.pinned.has(e)&&Date.now()-t.timestamp>rr?(this.cache.delete(e),this._safeRevoke(t.url),null):(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t),t.url)}has(e){return!!this.get(e)}revoke(e){if(!e||(this.pinned.delete(e),!this.cache.has(e)))return;const t=this.cache.get(e);this.cache.delete(e),t?.url&&this._safeRevoke(t.url)}clear(){const e=new Set;for(const t of this.cache.values())typeof t?.url=="string"&&t.url.startsWith("blob:")&&e.add(t.url);this.pinned.clear(),this.cache.clear();for(const t of e)try{URL.revokeObjectURL(t)}catch{}}},tt=new sr;typeof window<"u"&&(window.__docBlobCache=tt);var ys=nt({initSyncIndicatorListener:()=>Ia,renderNavbar:()=>Ma,renderSyncIndicator:()=>ji,updateNavbarTitle:()=>dr});function ji(){const e=mn().length;return is()?e>0?`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--teal-strong);border:1px solid rgba(20,184,166,0.3);background:rgba(20,184,166,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${a("انقر للمزامنة الفورية مع السيرفر","Click to sync now with server")}">
      <span class="sync-spinner" style="display:inline-flex;align-items:center;">${w("refresh",13)}</span>
      <span>${a("مزامنة معلقة","Pending Sync")}</span>
      <span class="sync-count-chip" style="background:var(--teal-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>
    </button>`:`<span class="btn btn-sm btn-ghost online-indicator-pill" style="font-size:11px;font-weight:600;color:var(--teal);border:1px solid rgba(20,184,166,0.2);background:rgba(20,184,166,0.05);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;pointer-events:none;" title="${a("متصل بالسيرفر — كافة البيانات متزامنة ولحظية","Connected to Cloud — fully synced")}">
    <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--teal);box-shadow:0 0 5px var(--teal);"></span>
    <span>${a("متصل","Synced")}</span>
  </span>`:`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--amber-strong);border:1px solid rgba(245,158,11,0.3);background:rgba(245,158,11,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${a("وضع عدم الاتصال — كافة العمليات محفوظة محلياً وستُرفع تلقائياً","Offline Mode — all actions stored locally and will auto-sync")}">
      <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber-strong);box-shadow:0 0 6px var(--amber-strong);"></span>
      <span>${a("أوفلاين","Offline")}</span>
      ${e>0?`<span class="sync-count-chip" style="background:var(--amber-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>`:""}
    </button>`}function Ia(){if(typeof window>"u"||window._darcSyncIndicatorBound)return;window._darcSyncIndicatorBound=!0;const e=()=>{const t=document.getElementById("sync-status-indicator");t&&(t.innerHTML=ji())};window.addEventListener("darc:queue-change",e),window.addEventListener("online",e),window.addEventListener("offline",e)}function Ma(e=null){const t=(s.data?.notifications||[]).filter(r=>!ot(r)).length,n=s.data?.user||{},i=e||ni();return`
    <header class="topbar">
      <div class="topbar-left">
        <button class="mobile-menu" data-action="toggle-sidebar" aria-label="Menu">
          ${w("menu",18)}
        </button>
        <div>
          <div class="topbar-kicker">DARC / ${P("workspace")}</div>
          <div class="topbar-title">${f(i)}</div>
        </div>
      </div>
      <div class="topbar-right">
        <span id="sync-status-indicator">${ji()}</span>
        <button class="topbar-search-trigger" data-action="open-omnisearch" title="${a("بحث شامل وسريع","Omnisearch")}">
          ${w("search",14)}
          <span>${a("بحث شامل...","Search...")}</span>
          <kbd class="shortcut-kbd">${typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl+K"}</kbd>
        </button>
        <button class="icon-button topbar-action-btn" data-action="open-cheatsheet" title="${a("دليل اختصارات لوحة المفاتيح (?)","Keyboard shortcuts guide (?)")}" aria-label="Shortcuts">
          ${w("help",16)}
        </button>
        <button class="icon-button topbar-action-btn" data-action="toggle-theme" title="${a("تبديل المظهر","Toggle Theme")}" aria-label="${a("تبديل المظهر","Toggle Theme")}">${w(s.theme==="dark"?"sun":"moon",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="toggle-lang" title="${a("تبديل اللغة (English / العربية)","Toggle Language (Arabic / English)")}" aria-label="${a("تبديل اللغة","Toggle Language")}">${w("globe",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="show-notifications" aria-label="${P("notifications")}">${w("bell",16)}${t?'<span class="notification-dot"></span>':""}</button>
        <div class="topbar-divider"></div>
        <div class="profile-chip" data-action="open-user-profile" title="${f(a(n.name,n.nameEn||n.name))}">
          ${dt(n)}
          <div class="profile-chip-text">
            <strong>${f(a(n.name,n.nameEn||n.name))}</strong>
            <span>${f(Li(n))}</span>
          </div>
        </div>
      </div>
    </header>
  `}function dr(e=null){const t=document.querySelector(".topbar-title");t&&(t.textContent=e||ni())}var hs=nt({navItem:()=>Ze,renderSidebar:()=>Pa,renderSidebarBackdrop:()=>La});function Ze(e,t,n){return`<button class="nav-item ${s.view===e||e==="projects"&&s.view==="project-detail"?"active":""}" data-view="${e}">${w(n,17)}<span>${t}</span></button>`}function La(){return`<div class="sidebar-backdrop ${s.sidebarOpen?"visible":""}" data-action="toggle-sidebar" aria-hidden="true"></div>`}function Pa(){const e=s.data?.user||{},t=re()||R("manage_settings")||R("manage_roles")||R("manage_users")||R("manage_trash")||R("view_audit_logs")||R("manage_templates");return`
    <aside class="sidebar ${s.sidebarOpen?"open":""}">
      <div class="sidebar-brand">
        ${s.data?.company?.logoUrl?`<img src="${f(s.data?.company?.logoUrl)}" alt="Logo" loading="lazy" decoding="async" style="width:32px;height:32px;object-fit:contain;border-radius:8px;background:var(--surface);flex-shrink:0;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><span class="brand-mark" style="display:none;">${w("building",20)}</span>`:`<span class="brand-mark">${w("building",20)}</span>`}
        <div>
          <div class="brand-name">${f(a(s.data?.company?.nameAr||s.data?.company?.name||"DARC Design Team",s.data?.company?.nameEn||s.data?.company?.name||"DARC Design Team"))}</div>
          <div class="brand-subtitle">${P("workspace")}</div>
        </div>
      </div>
      <div class="nav-title">${a("مساحة العمل","WORKSPACE")}</div>
      <nav class="nav-list">
        ${ue("dashboard")?Ze("dashboard",P("dashboard"),"grid"):""}
        ${ue("projects")?Ze("projects",P("projects"),"building"):""}
        ${ue("tasks")?Ze("tasks",P("myTasks"),"checklist"):""}
        ${ue("documents")?Ze("documents",P("documents"),"document"):""}
        ${ue("team")?Ze("team",P("team"),"users"):""}
        ${ue("reports")?Ze("reports",P("reports"),"chart"):""}
      </nav>
      <div class="nav-separator"></div>
      <div class="nav-title">${t||ue("templates")?a("إدارة النظام","ADMIN"):a("حسابي","MY ACCOUNT")}</div>
      <nav class="nav-list">
        ${ue("templates")?Ze("templates",P("templates"),"layers"):""}
        ${Ze("settings",t?P("settings"):a("الملف الشخصي والأمان","Profile & Security"),"settings")}
      </nav>
      <div class="sidebar-bottom">
        <div class="admin-badge">${dt(e)}<div class="admin-info"><strong>${f(a(e.name,e.nameEn||e.name))}</strong><span>${f(Li(e))}</span></div></div>
        <div class="sidebar-footer"><span>v1.0 · ${a("نسخة عمل","Workspace build")}</span><button data-action="logout" title="${P("signOut")}">${w("logout",15)}</button></div>
      </div>
    </aside>
  `}var lr=class{constructor(){this._lastView=null,this._lastHtml="",this._lastRenderTs=0,this._metrics={totalRenders:0,bypassedRenders:0,forcedRenders:0}}shouldSkipRender(e,t,n,i=!1){if(i)return!1;if(!n)return!0;if(!n.hasChildNodes()||n.innerHTML.trim()==="")return!1;const r=this._lastView===e,o=this._lastHtml===t;return r&&o?(this._metrics.bypassedRenders++,!0):!1}captureScrollState(e,t){if(!e||!t)return{scrollTop:0,scrollLeft:0,boardScrollLeft:null};const n=e.querySelector(".board, .tasks-board, .board-columns");return{scrollTop:e.scrollTop||0,scrollLeft:e.scrollLeft||0,boardScrollLeft:n?n.scrollLeft:null}}restoreScrollState(e,t){if(!(!e||!t)&&(t.scrollTop&&(e.scrollTop=t.scrollTop),t.scrollLeft&&(e.scrollLeft=t.scrollLeft),t.boardScrollLeft!==null)){const n=e.querySelector(".board, .tasks-board, .board-columns");n&&(n.style.scrollSnapType="none",n.scrollLeft=t.boardScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{n&&!(typeof window<"u"&&window._isDraggingTask)&&(n.style.scrollSnapType="")}))}}commit(e,t,n=!1){this._lastView=e,this._lastHtml=t,this._lastRenderTs=Date.now(),this._metrics.totalRenders++,n&&this._metrics.forcedRenders++}invalidate(){this._lastView=null,this._lastHtml=""}getMetrics(){const e=this._metrics.totalRenders+this._metrics.bypassedRenders,t=e>0?Math.round(this._metrics.bypassedRenders/e*100):0;return{...this._metrics,lastView:this._lastView,lastRenderTs:this._lastRenderTs,efficiencyRatio:t}}},vt=new lr,cr="modulepreload",pr=function(e){return"/"+e},ur={},fr=function(t){return t.pathname.endsWith(".css")},mr=function(t,n,i){if(n in t)return t[n];const r=i();if(!r){t[n]=void 0;return}const o=r.then(()=>{t[n]=void 0},l=>{throw t[n]=void 0,l});return t[n]=o,o},En=function(t,n,i){let r=Promise.resolve();if(n&&n.length>0){let u=function(m){return Promise.all(m.map(b=>Promise.resolve(b).then(k=>({status:"fulfilled",value:k}),k=>({status:"rejected",reason:k}))))},d=function(m){return import.meta.resolve?new URL(import.meta.resolve(m)):new URL(m,import.meta.url)},l;const c=document.querySelector("meta[property=csp-nonce]"),p=c?.nonce||c?.getAttribute("nonce");r=u(n.map(m=>{m=pr(m,i);const b=d(m),k=fr(b);return mr(ur,b.href,()=>{if(l===void 0){l={all:new Set,styles:new Set};const g=document.getElementsByTagName("link");for(let v=g.length-1;v>=0;v--){const A=g[v];l.all.add(A.href),A.rel==="stylesheet"&&l.styles.add(A.href)}}if((k?l.styles:l.all).has(b.href))return;const h=document.createElement("link");if(h.rel=k?"stylesheet":cr,k||(h.as="script"),h.crossOrigin="",h.href=b.href,p&&h.setAttribute("nonce",p),document.head.appendChild(h),k)return new Promise((g,v)=>{h.addEventListener("load",g),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${b}`)))})})}).filter(m=>m!==void 0))}function o(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return r.then(l=>{for(const c of l||[])c.status==="rejected"&&o(c.reason);return t().catch(o)})},vs=nt({canAccessView:()=>ue,ensureViewLoaded:()=>jt,getFirstAllowedView:()=>rt,loadData:()=>Ni,refreshView:()=>br,renderApp:()=>Ve,renderView:()=>ye,resetPrefetchSchedule:()=>ja,schedulePermissionGatedPrefetch:()=>Ra,switchView:()=>gr});function ue(e){return s.data?e==="dashboard"?R("view_dashboard"):e==="projects"||e==="project-detail"?R("view_projects"):e==="tasks"?R("create_tasks")||R("edit_tasks")||R("delete_tasks")||R("assign_tasks")||R("review_tasks")||R("approve_tasks")||R("manage_reminders")||R("view_projects")||re():e==="documents"?R("upload_documents")||R("delete_documents")||re():e==="templates"?R("manage_templates")||re():e==="team"?re()||R("manage_users"):e==="reports"?R("view_reports")||re():e==="settings":!0}function rt(){for(const e of["dashboard","projects","tasks","documents","team","reports","templates","settings"])if(ue(e))return e;return"dashboard"}Ia();function Ve(){if(s.data&&!ue(s.view)&&(s.view=rt()),typeof window<"u"){const e=window.location.hash.replace(/^#/,"");if(!e||e==="login"||e==="forgot"){let t=s.view;s.view==="project-detail"&&s.activeProjectId?t=`project-detail?id=${encodeURIComponent(s.activeProjectId)}${s.projectTab?`&tab=${encodeURIComponent(s.projectTab)}`:""}`:s.view==="settings"&&s.settingsSection&&(t=`settings?section=${encodeURIComponent(s.settingsSection)}`),window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${t}`):(window._isInternalNav=!0,window.location.hash=`#${t}`)}}typeof window<"u"&&typeof window.cleanupTurnstile=="function"&&window.cleanupTurnstile(),document.body.classList.add("in-app"),document.body.classList.toggle("is-ltr",s.lang==="en"),document.documentElement.lang=s.lang,document.documentElement.dir=s.lang==="ar"?"rtl":"ltr",Ei(),document.getElementById("app").innerHTML=`
    <div class="app-shell ${s.lang==="en"?"is-ltr":""}">
      ${La()}
      ${Pa()}
      <section class="workspace">
        ${s.data?.isDemo||s.data?.user?.id==="usr_demo"?`
        <div class="demo-showcase-banner">
          <div class="demo-showcase-content">
            <span class="demo-showcase-badge">${a("بيئة عرض تجريبية","DEMO SHOWCASE")}</span>
            <span class="demo-showcase-timer" style="display:inline-flex;align-items:center;gap:4px;">${w("clock",12)} ${a("تنظيف ذاتي كل 15 دقيقة","Auto-resets every 15m")}</span>
            <span class="demo-showcase-desc">${a("مساحة تفاعلية مخصصة لاستعراض قدرات المنصة — تُحذف الملفات والتعديلات تلقائياً كل 15 دقيقة لحماية السيرفر ونظافة العرض.","Interactive sandbox showcasing DARC capabilities — all demo changes & uploads automatically purge every 15 minutes.")}</span>
          </div>
          <div class="demo-showcase-actions">
            <button class="btn btn-xs demo-showcase-btn" data-action="reset-demo-sandbox" style="display:inline-flex;align-items:center;gap:5px;">
              <span>${w("refresh",12)}</span>
              <span>${a("إعادة ضبط الآن","Reset Now")}</span>
            </button>
          </div>
        </div>`:""}
        ${Ma()}
        <main id="main-content" class="workspace-content"></main>
      </section>
    </div>
    <div id="modal-root"></div><div id="toast-root" class="toast-stack"></div>`,vt.invalidate(),ye(!0),Ra()}var gi=!1;function ja(){gi=!1}function Ra(){if(typeof window>"u"||!s.data?.user||gi)return;gi=!0;const e=()=>{if(!s.data?.user)return;const t=[];ue("settings")&&!et.has("settings")&&t.push(jt("settings")),ue("reports")&&!et.has("reports")&&t.push(jt("reports")),ue("documents")&&!et.has("documents")&&t.push(jt("documents")),t.length&&Promise.allSettled(t).catch(()=>{})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,2e3)}var Ri={reports:()=>En(()=>import("./feature-reports-C6xlCypM.js").then(e=>e.t),__vite__mapDeps([0])),settings:()=>En(()=>import("./feature-settings-C33vn6nb.js").then(e=>e.t),__vite__mapDeps([0])),team:()=>En(()=>import("./feature-settings-C33vn6nb.js").then(e=>e.t),__vite__mapDeps([0])),documents:()=>En(()=>Promise.resolve().then(()=>Sr),void 0)},et=new Set,_n=new Map;async function jt(e){if(et.has(e))return;if(_n.has(e))return _n.get(e);const t=Ri[e];if(!t)return;const n=(async()=>{try{const i=await t();et.add(e),e==="settings"&&et.add("team"),e==="team"&&et.add("settings");for(const[r,o]of Object.entries(i))(!(r in window)||window[r]===void 0)&&Object.defineProperty(window,r,{value:o,writable:!0,configurable:!0,enumerable:!1})}catch(i){throw console.error("[Router] Failed to load module for view:",e,i),i}finally{_n.delete(e)}})();return _n.set(e,n),n}function ye(e=!1){if(!e&&(window._isDraggingTask||window._isKeyboardDraggingTask||window._isTouchHoldingTask)){window._pendingRenderAfterDrag=!0;return}const t=document.getElementById("main-content");if(!t)return;ue(s.view)||(s.view=rt());const n=vt._lastView===s.view,i=vt.captureScrollState(t,n);let r="";s.view==="dashboard"&&typeof window.renderDashboard=="function"&&(r=window.renderDashboard()),s.view==="projects"&&typeof window.renderProjects=="function"&&(r=window.renderProjects()),s.view==="tasks"&&typeof window.renderTasks=="function"&&(r=window.renderTasks()),s.view==="documents"&&typeof window.renderDocuments=="function"&&(r=window.renderDocuments()),s.view==="templates"&&typeof window.renderTemplates=="function"&&(r=window.renderTemplates()),s.view==="team"&&typeof window.renderTeam=="function"&&(r=window.renderTeam()),s.view==="reports"&&typeof window.renderReports=="function"&&(r=window.renderReports()),s.view==="settings"&&typeof window.renderSettings=="function"&&(r=window.renderSettings()),s.view==="project-detail"&&typeof window.renderProjectDetail=="function"&&(r=window.renderProjectDetail()),Ri[s.view]&&!et.has(s.view)&&(jt(s.view).then(()=>{ye(!0)}),r||(r='<div class="loading-state" style="display:flex;justify-content:center;align-items:center;min-height:300px;"><div class="spinner"></div></div>')),!vt.shouldSkipRender(s.view,r,t,e)&&(vt.commit(s.view,r,e),t.innerHTML=r,vt.restoreScrollState(t,i),(s.view==="tasks"||s.view==="project-detail")&&requestAnimationFrame(()=>{typeof window.verifyBoardSymmetry=="function"&&window.verifyBoardSymmetry()}),s.view==="project-detail"&&s.projectTab==="timeline"&&setTimeout(()=>{typeof window.drawTimelineArrows=="function"&&window.drawTimelineArrows()},0))}function gr(e,t=void 0,n={}){s.data&&!ue(e)&&(e=rt()),Pe("navigation",`الانتقال إلى واجهة #${e}${t?` (مشروع: ${t})`:""}`),s.view=e,t!==void 0&&(s.activeProjectId=t),e==="settings"&&!s.settingsSection&&(s.settingsSection="profile"),n&&Object.prototype.hasOwnProperty.call(n,"deepLinkTaskId")?s._activeDeepLinkTaskId=n.deepLinkTaskId||null:e!=="tasks"&&e!=="project-detail"&&(s._activeDeepLinkTaskId=null),s.sidebarOpen=!1,document.querySelector(".sidebar")?.classList.remove("open"),document.querySelector(".sidebar-backdrop")?.classList.remove("visible"),document.querySelectorAll(".nav-item").forEach(o=>{const l=o.dataset.view,c=l===e||l==="projects"&&e==="project-detail";o.classList.toggle("active",c)});const i=document.querySelector(".topbar-title");i&&(i.textContent=ni());try{let o=e;const l=n?.deepLinkTaskId||(s._activeDeepLinkTaskId&&document.getElementById("task-form")?.dataset?.taskId===s._activeDeepLinkTaskId?s._activeDeepLinkTaskId:null);e==="project-detail"&&s.activeProjectId?o=`project-detail?id=${encodeURIComponent(s.activeProjectId)}${s.projectTab?`&tab=${encodeURIComponent(s.projectTab)}`:""}${l?`&task=${encodeURIComponent(l)}`:""}`:e==="tasks"&&l?o=`tasks?task=${encodeURIComponent(l)}`:e==="settings"&&s.settingsSection&&(o=`settings?section=${encodeURIComponent(s.settingsSection)}`),typeof window<"u"&&window.location.hash.replace(/^#/,"")!==o&&(window._isInternalNav=!0,window.location.hash=o),typeof sessionStorage<"u"&&sessionStorage.setItem("darc_last_route",JSON.stringify({view:s.view,activeProjectId:s.activeProjectId,projectTab:s.projectTab,settingsSection:s.settingsSection}))}catch{}const r=()=>{const o=document.getElementById("main-content");o&&(o.scrollTop=0,o.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0)};if(Ri[e]&&!et.has(e)){requestAnimationFrame(()=>{ye(),r()}),jt(e).then(()=>{ye(!0)}).catch(()=>{const o=document.getElementById("main-content");o&&s.view===e&&(o.innerHTML=`
            <div class="empty" style="padding:48px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
              <span>${w("alert",24)}</span>
              <strong>${a("تعذر تحميل الواجهة","Failed to load view")}</strong>
              <span style="color:var(--ink-soft);font-size:13px;">${a("يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.","Please check your connection and try again.")}</span>
              <button class="btn btn-primary btn-sm" data-action="retry-view" data-view="${f(e)}" style="margin-top:8px;">
                ${a("إعادة المحاولة","Retry")}
              </button>
            </div>
          `)});return}requestAnimationFrame(()=>{ye(),r()})}async function br(e=!1){try{await Ni(e)}catch(t){oe(t.message,!0)}}async function Ni(e=!1){try{if(!Qn()){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{$i()}catch{}ja(),s.data=null,s.view="login";const r=new Error("No session");throw r.status=401,r}if(!s.data){const r=wo();r&&r.user&&(s.data=r,(s.view==="login"||!ue(s.view))&&(s.view=rt()),requestAnimationFrame(()=>Ve()))}const t=s.view==="settings"&&s.settingsSection==="trash"&&!s.trashLoaded?Xe("/api/trash",{silent:!0}).catch(()=>null):null;let n=await Xe("/api/bootstrap",{silent:e});if(n===null){if(s.data&&s.data.user){if(mn().length===0){let o=!1;["tasks","projects","comments","documents"].forEach(l=>{Array.isArray(s.data[l])&&s.data[l].forEach(c=>{c._isOfflinePending&&(delete c._isOfflinePending,o=!0)})}),o&&(Ce(s.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(l=>l.remove()))}return}const r=await ma();if(r&&r.user?n=r:(ln(),n=await Xe("/api/bootstrap",{silent:!1,headers:{"Cache-Control":"no-cache, no-store"}})),!n||!n.user)return}if(mn().length===0&&(["tasks","projects","comments","documents"].forEach(r=>{Array.isArray(n?.[r])&&n[r].forEach(o=>{o._isOfflinePending&&delete o._isOfflinePending})}),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(r=>r.remove())),Ce(n),s.isOffline=!1,t)try{const r=await t;r&&(s.trash=Array.isArray(r)?r:r.trash||[...(r.projects||[]).map(o=>({...o,type:"project"})),...(r.tasks||[]).map(o=>({...o,type:"task"})),...(r.documents||[]).map(o=>({...o,type:"document"}))],s.trashLoaded=!0,typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(s.trash)))}catch{}if(s.data?.tasks&&n?.tasks){const r=Date.now(),o=new Set(n.tasks.map(l=>l.id));for(const l of s.data.tasks)if(!o.has(l.id))r-(l.createdAt?new Date(l.createdAt).getTime():r)<12e4&&(n.tasks.unshift(l),o.add(l.id));else{const c=window._recentlyMovedTasks?.get(l.id);if(c&&r-c.timestamp<2e4){const p=n.tasks.find(u=>u.id===l.id);p&&(p.status=c.status,c.progress!==void 0&&(p.progress=c.progress),c.sortOrder!==void 0&&(p.sortOrder=c.sortOrder,p.sort_order=c.sortOrder,p.customFields||(p.customFields={}),p.customFields.sortOrder=c.sortOrder,p.customFields.sort_order=c.sortOrder,p.custom_fields||(p.custom_fields={}),p.custom_fields.sortOrder=c.sortOrder,p.custom_fields.sort_order=c.sortOrder))}}}if(s.data?.projects&&n?.projects){const r=Date.now(),o=new Set(n.projects.map(l=>l.id));for(const l of s.data.projects)o.has(l.id)||r-(l.createdAt?new Date(l.createdAt).getTime():r)<12e4&&(n.projects.unshift(l),o.add(l.id))}let i=!1;if(s.data&&n)if(s.data.updatedAt!==n.updatedAt)i=!0;else if(s.data.tasks?.length!==n.tasks?.length||s.data.projects?.length!==n.projects?.length)i=!0;else{const r=s.data.tasks||[],o=n.tasks||[];for(let l=0;l<o.length;l++){const c=o[l],p=r[l];if(!p||p.id!==c.id||p.status!==c.status||(p.sortOrder||p.sort_order)!==(c.sortOrder||c.sort_order)||p.progress!==c.progress){i=!0;break}}if(!i){const l=s.data.projects||[],c=n.projects||[];for(let p=0;p<c.length;p++){const u=c[p],d=l[p];if(!d||d.id!==u.id||d.lifecycle!==u.lifecycle||d.health!==u.health||d.progress!==u.progress){i=!0;break}}}if(!i){const l=s.data.documents||[],c=n.documents||[];if(l.length!==c.length)i=!0;else for(let p=0;p<c.length;p++){const u=c[p],d=l[p];if(!d||d.id!==u.id||d.status!==u.status||d.originalName!==u.originalName||(d.supersededBy||d.superseded_by)!==(u.supersededBy||u.superseded_by)||(d.updatedAt||d.updated_at)!==(u.updatedAt||u.updated_at)||(d.deletedAt||d.deleted_at)!==(u.deletedAt||u.deleted_at)){i=!0;break}}}}if(!s.data||i||s.data.comments?.length!==n.comments?.length||s.data.documents?.length!==n.documents?.length||s.data.users?.length!==n.users?.length||s.data.auditLogs?.length!==n.auditLogs?.length||s.data.notifications?.length!==n.notifications?.length||s.view==="login"){n&&n.user&&(s.data=n),(s.view==="login"||!ue(s.view))&&(s.view=rt());const r=!!document.getElementById("modal-root")?.children?.length,o=!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask||document.querySelector(".is-dragging")||document.querySelector(".touch-dragging")||document.querySelector(".drag-placeholder")),l=!!(document.activeElement&&["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&document.getElementById("main-content")?.contains(document.activeElement));if(e&&(o||l))return;requestAnimationFrame(!e&&!r?()=>Ve():()=>ye())}else n&&n.user&&(s.data=n),ue(s.view)||(s.view=rt(),requestAnimationFrame(()=>ye()))}catch(t){if(t&&(t.status===401||t.status===403))throw t;const n=await ma();if(n){s.data=n,ue(s.view)||(s.view=rt()),s.isOffline=!0;const i=!!document.getElementById("modal-root")?.children?.length;!e&&!i?Ve():ye();return}throw t}}typeof window<"u"&&(window.renderApp=Ve,window.renderView=ye,window.renderCache=vt);var ra={assignment:{type:"assignment",category:"tasks",icon:"user",color:"blue",titleAr:"إسناد مهمة جديدة",titleEn:"Task Assigned",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_status:{type:"task_status",category:"tasks",icon:"check",color:"teal",titleAr:"تحديث حالة المهمة",titleEn:"Task Status Update",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_blocked:{type:"task_blocked",category:"tasks",icon:"alert",color:"red",titleAr:"مهمة متوقفة",titleEn:"Task Blocked",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_review:{type:"task_review",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة للمراجعة الفنية",titleEn:"Task for Review",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_approval:{type:"task_approval",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة بانتظار الاعتماد",titleEn:"Task Pending Approval",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},due_soon:{type:"due_soon",category:"schedule",icon:"clock",color:"amber",titleAr:"موعد تسليم قريب",titleEn:"Due Soon",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},overdue:{type:"overdue",category:"schedule",icon:"alert",color:"red",titleAr:"مهمة متأخرة",titleEn:"Overdue Task",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},reminder:{type:"reminder",category:"schedule",icon:"clock",color:"amber",titleAr:"تذكير بموعد",titleEn:"Due Reminder",badgeTextAr:"فتح التذكير",badgeTextEn:"Open Reminder"},comment:{type:"comment",category:"communication",icon:"mail",color:"blue",titleAr:"تعليق جديد",titleEn:"New Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},mention:{type:"mention",category:"communication",icon:"mail",color:"blue",titleAr:"تم ذكرك في تعليق",titleEn:"Mentioned in Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},document_review:{type:"document_review",category:"drawings",icon:"document",color:"amber",titleAr:"مراجعة مخطط هندسي",titleEn:"Drawing Review",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},document_approved:{type:"document_approved",category:"drawings",icon:"document",color:"teal",titleAr:"اعتماد مخطط هندسي",titleEn:"Drawing Approved",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},escalation:{type:"escalation",category:"system",icon:"alert",color:"red",titleAr:"تصعيد مهمة ونظام",titleEn:"Escalation Alert",badgeTextAr:"التفاصيل",badgeTextEn:"Details"},general:{type:"general",category:"system",icon:"bell",color:"blue",titleAr:"تنبيه مساحة العمل",titleEn:"Workspace Notification",badgeTextAr:"عرض",badgeTextEn:"View"}};function yr(e){const t=ra[e]||ra.general;return{...t,defaultTitle:a(t.titleAr,t.titleEn),badgeText:a(t.badgeTextAr,t.badgeTextEn)}}function zi(){return typeof navigator>"u"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Bi(){return typeof window>"u"?!1:!!(typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||typeof navigator<"u"&&navigator.standalone===!0||window.navigator?.standalone===!0)}function Na(){return typeof window>"u"?"default":"Notification"in window&&window.Notification?window.Notification.permission:zi()&&!Bi()?"ios_safari_tab":"default"}async function xs(){if(typeof window>"u")return{status:"denied"};if(zi()&&!Bi())return vr(),{status:"ios_guide_shown"};if("Notification"in window&&window.Notification&&typeof window.Notification.requestPermission=="function")try{return{status:await window.Notification.requestPermission()}}catch(e){console.warn("[Notifications] window.Notification.requestPermission failed:",e)}if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const e=await Promise.race([navigator.serviceWorker.ready,new Promise(t=>setTimeout(()=>t(null),800))]);if(e&&"pushManager"in e)return{status:"granted"}}catch{}return{status:"unsupported"}}async function hr({title:e="DARC Design Team",body:t="",icon:n="/favicon.ico",badge:i="/favicon.ico",url:r=null,tag:o=null,data:l={}}={}){try{Fr()}catch{}if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate([100,60,100])}catch{}let c=!1;const p=r||(typeof window<"u"?window.location.href:"/"),u=o||`darc_notif_${Date.now()}`;if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const d=await Promise.race([navigator.serviceWorker.ready,new Promise(m=>setTimeout(()=>m(null),800))]);if(d&&typeof d.showNotification=="function"&&Na()==="granted")return await d.showNotification(e,{body:t,icon:n,badge:i,tag:u,vibrate:[100,60,100],data:{url:p,...l},renotify:!0}),c=!0,{success:!0,channel:"service_worker"}}catch(d){console.warn("[Notifications] ServiceWorker showNotification failed:",d)}if(!c&&typeof window<"u"&&"Notification"in window&&window.Notification&&window.Notification.permission==="granted")try{const d=new window.Notification(e,{body:t,icon:n,badge:i,tag:u,renotify:!0});return d.onclick=()=>{window.focus(),d.close(),p&&(window.location.href=p)},c=!0,{success:!0,channel:"notification_api"}}catch(d){console.warn("[Notifications] window.Notification constructor failed:",d)}return oe(`${e}: ${t}`,!1),{success:!0,channel:"in_app"}}function vr(){const e=`
    <div style="padding:10px 4px;text-align:center;">
      <div style="width:56px;height:56px;border-radius:18px;background:var(--mint);color:var(--teal);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 4px 12px rgba(13,98,105,0.15);">
        ${w("bell",28)}
      </div>

      <h3 style="font-size:16px;font-weight:700;color:var(--ink);margin:0 0 8px;">
        ${a("تفعيل الإشعارات الفورية على iPhone و iPad","Enable Push Notifications on iPhone & iPad")}
      </h3>
      
      <p style="font-size:12px;color:var(--muted);line-height:1.6;margin:0 0 20px;">
        ${a("للحصول على إشعارات النظام الفورية عند وصول مهام ومخططات وتنبيهات حتى عندما يكون الهاتف مغلقاً، يتطلب نظام iOS إضافة الموقع إلى الشاشة الرئيسية.","To receive native iOS system alerts even when your phone is locked, Apple iOS requires adding the platform to your Home Screen.")}
      </p>

      <div style="display:flex;flex-direction:column;gap:12px;text-align:start;background:var(--surface-soft);padding:14px;border-radius:12px;border:1px solid var(--line);margin-bottom:20px;">
        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">1</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${a("اضغط على زر المشاركة (Share) في متصفح Safari","Tap the Share button in Safari")}</strong>
            <span style="font-size:11px;color:var(--muted);">${a("الأيقونة المربعة مع السهم المتجه للأعلى [⎋] أسفل شاشة الهاتف.","The square icon with an upward arrow [⎋] at the bottom of the screen.")}</span>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">2</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${a('اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen)','Select "Add to Home Screen"')}</strong>
            <span style="font-size:11px;color:var(--muted);">${a("ستجد أيقونة دارك الهندسية [+] ضمن قائمة الخيارات.","Look for the DARC icon [+] in the share sheet menu.")}</span>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">3</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${a("افتح التطبيق من الشاشة الرئيسية واستمتع بالإشعارات","Open DARC from Home Screen")}</strong>
            <span style="font-size:11px;color:var(--muted);">${a("ستظهر لك نافذة السماح بالإشعارات الفورية لنظام iOS مباشرة!","An iOS prompt will appear allowing push notifications seamlessly!")}</span>
          </div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
        <button type="button" class="btn btn-primary btn-sm" data-action="close-modal" style="padding:8px 20px;">
          ${a("فهمت ذلك","Got it")}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="test-in-app-notification" style="color:var(--teal);display:inline-flex;align-items:center;gap:5px;">
          ${w("volume",14)} <span>${a("تجربة التنبيه الصوتي الآن","Test Sound Alert")}</span>
        </button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=vn(a("إشعارات أجهزة iPhone & iPad","iPhone & iPad Notifications"),a("دليل التفعيل السريع لإشعارات نظام Apple","Quick setup guide for Apple push alerts"),e,"ios-notif-guide","modal-ios-notif-guide")}var ws=nt({showNotifications:()=>bt});function bt(){const e=s.data?.notifications||[],t=s.notificationTab||"all",n=e.filter(b=>!ot(b)).length,i=e.length-n;let r=e;t==="unread"?r=e.filter(b=>!ot(b)):t==="read"&&(r=e.filter(b=>ot(b)));const o=`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--line);flex-wrap:wrap;gap:10px;">
      <!-- Navigation filter tabs -->
      <div class="notif-tabs" style="display:inline-flex;align-items:center;background:var(--surface-soft);padding:3px;border-radius:10px;border:1px solid var(--line);gap:3px;">
        <button type="button" class="btn btn-sm ${t==="all"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="all" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${a("الكل","All")}</span>
          <span style="font-size:10px;opacity:0.85;background:rgba(0,0,0,0.12);padding:1px 5px;border-radius:10px;">${e.length}</span>
        </button>
        <button type="button" class="btn btn-sm ${t==="unread"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="unread" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${a("غير مقروء","Unread")}</span>
          ${n>0?`<span style="font-size:10px;background:var(--amber-strong);color:#fff;padding:1px 5px;border-radius:10px;font-weight:700;">${n}</span>`:'<span style="font-size:10px;opacity:0.85;padding:1px 5px;">0</span>'}
        </button>
        <button type="button" class="btn btn-sm ${t==="read"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="read" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${a("مقروء","Read")}</span>
          <span style="font-size:10px;opacity:0.85;padding:1px 5px;border-radius:10px;">${i}</span>
        </button>
      </div>

      <!-- Action buttons -->
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${n>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="mark-all-notifications-read" style="font-size:11px;color:var(--teal);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${a("تحديد كافة التنبيهات كمقروءة","Mark all notifications as read")}">
            ${w("check",12)} ${a("تحديد الكل كمقروء","Mark all read")}
          </button>
        `:""}
        ${i>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="clear-read-notifications" style="font-size:11px;color:var(--muted);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${a("حذف كافة الإشعارات المقروءة","Clear all read notifications")}">
            ${w("trash",12)} ${a("مسح المقروء","Clear read")}
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" data-action="send-test-notification" style="font-size:11px;color:var(--blue);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${a("إرسال إشعار تجريبي فوري للتأكد من وصوله","Send live test notification")}">
          ${w("bell",12)} ${a("تجربة إرسال","Test Send")}
        </button>
      </div>
    </div>
  `,l=Na(),c=zi()&&!Bi();let p="";c?p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);display:inline-flex;align-items:center;gap:5px;">${w("phone",13)} ${a("تفعيل إشعارات نظام iOS الفورية على iPhone و iPad","Enable native iOS push alerts on iPhone & iPad")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${a("عرض الطريقة","View Setup")}</button>
      </div>
    `:l==="default"&&(p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);">${a("تفعيل إشعارات سطح المكتب والجوال عند وصول مهام أو تنبيهات؟","Enable desktop & mobile alerts when new tasks or mentions arrive?")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${a("تفعيل الآن","Enable")}</button>
      </div>
    `);let u="";r.length?u=`<div class="attention-list" style="display:flex;flex-direction:column;gap:8px;">${r.slice(0,40).map(b=>{const k=ot(b),h=yr(b.type),g=s.lang==="ar"?b.titleAr||h.titleAr||b.titleEn||h.defaultTitle:b.titleEn||h.titleEn||b.titleAr||h.defaultTitle,v=s.lang==="ar"?b.messageAr||b.bodyAr||b.content||"":b.messageEn||b.bodyEn||(b.content!==b.titleAr&&b.content!==b.messageAr?b.content:"")||b.messageAr||b.bodyAr||"",A=v&&v!==g?`${v} · `:"",E=b.type==="document_review"||b.type==="document_approved"||b.documentId,I=b.taskId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);font-weight:600;">${w("check",10)} ${a("فتح المهمة","Open Task")}</span>`:E?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--blue);border:1px solid var(--line);font-weight:600;">${w("document",10)} ${a("معاينة المخطط","View Drawing")}</span>`:b.projectId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--mint-strong);border:1px solid var(--line);font-weight:600;">${w("building",10)} ${a("المشروع","Project")}</span>`:"",S=k?"":`<span style="width:7px;height:7px;border-radius:50%;background:var(--blue);display:inline-block;flex-shrink:0;box-shadow:0 0 0 2px var(--surface);" title="${a("غير مقروء","Unread")}"></span>`,y=k?`<span style="display:inline-flex;align-items:center;gap:2px;font-size:10px;color:var(--muted);">${w("check",10)} <span style="font-size:9px;">${a("مقروء","Read")}</span></span>`:"",F=k?"border:1px solid var(--line);border-inline-start:3px solid transparent;":"border:1px solid rgba(56,189,248,0.35);border-inline-start:3px solid var(--blue);",te=k?"background:var(--surface-soft);":"background:var(--surface);",Q=k?"opacity:0.85;":"opacity:1;";return`
        <div class="attention-item notif-item ${k?"notif-read":"notif-unread"}" 
             data-action="read-notification" 
             data-notification-id="${f(b.id)}" 
             data-task-id="${f(b.taskId||"")}" 
             data-project-id="${f(b.projectId||"")}" 
             data-document-id="${f(b.documentId||"")}" 
             data-type="${f(b.type||"")}" 
             style="${F}${te}${Q}text-align:start;width:100%;cursor:pointer;position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;transition:all 0.15s ease;">
          
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;">
            <span class="attention-icon ${h.color}" style="flex-shrink:0;margin-top:2px;">${w(h.icon,14)}</span>
            <div class="attention-copy" style="flex:1;min-width:0;text-align:start;">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;flex-wrap:nowrap;overflow:hidden;">
                ${S}
                <strong dir="auto" style="color:var(--${h.color});font-size:12px;font-weight:${k?"600":"700"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f(g)}</strong>
                ${y}
                ${I}
              </div>
              <div dir="auto" style="color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${f(v)}">
                ${f(A)}<span style="color:var(--ink-soft);">${ft(b.createdAt)}</span>
              </div>
            </div>
          </div>

          <!-- Quick actions: Toggle read/unread & delete -->
          <div style="display:flex;align-items:center;gap:4px;margin-inline-start:10px;flex-shrink:0;">
            <button type="button" class="btn btn-ghost btn-sm notif-toggle-btn" 
                    data-action="toggle-notification-read" 
                    data-notification-id="${f(b.id)}" 
                    title="${k?a("تحديد كغير مقروء","Mark as unread"):a("تحديد كمقروء","Mark as read")}" 
                    style="padding:4px 6px;height:26px;color:${k?"var(--muted)":"var(--blue)"};border-radius:6px;">
              ${w(k?"bell":"check",12)}
            </button>
            <button type="button" class="notif-dismiss-btn" 
                    data-action="delete-notification" 
                    data-notification-id="${f(b.id)}" 
                    title="${a("حذف الإشعار","Dismiss notification")}" 
                    style="margin:0;">
              ${w("close",12)}
            </button>
          </div>
        </div>
      `}).join("")}</div>`:t==="unread"?u=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${w("check",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${a("رائع! لقد اطلعت على كافة التنبيهات","All caught up! No unread notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${a("لا توجد إشعارات غير مقروءة في صندوق الوارد حالياً.","You have no unread notifications in your inbox right now.")}</span>
        </div>
      `:t==="read"?u=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--muted);background:var(--surface-soft);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${w("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${a("لا توجد إشعارات مقروءة حالياً","No read notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${a("الإشعارات التي تفتحها أو تحددها كمقروءة ستظهر هنا.","Notifications you read or mark as read will appear here.")}</span>
        </div>
      `:u=`
        <div class="empty" style="padding:48px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${w("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${a("لا توجد إشعارات حالياً","No notifications right now")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${a("ستظهر هنا التنبيهات الخاصة بالمهام والمشاريع والإشارات والتذكيرات.","Task, project, mention, and reminder alerts will appear here.")}</span>
        </div>
      `;const d=`${o}${p}${u}`,m=document.querySelector(".modal-notifications")?.querySelector(".modal-body");if(m){const b=m.scrollTop;m.innerHTML=d,m.scrollTop=b;return}document.getElementById("modal-root").innerHTML=vn(P("notifications"),a("تنبيهاتك داخل مساحة العمل والبريد.","Your workspace and email notifications."),d,"notifications","modal-notifications")}var ks=nt({GDRIVE_ROOT_FOLDER_ID:()=>za,GDRIVE_ROOT_FOLDER_URL:()=>In,buildApiDocumentUrl:()=>Te,closeDocumentPreviewModal:()=>Mn,computeDxfBounds:()=>kr,downloadDocument:()=>pe,getDocumentShareableLink:()=>$n,getRealAssetUrl:()=>ze,handleCopyDocLink:()=>Fa,inferPlayableMimeType:()=>Ba,openDocumentPreviewModal:()=>$r,parseDxfAscii:()=>Ha,registerActiveBlobUrl:()=>tn,revokeAllActiveBlobUrls:()=>Ua}),za="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH",In=`https://drive.google.com/drive/folders/${za}?usp=sharing`;function Te(e,t=""){return`${(typeof gn=="string"?gn:"").replace(/\/+$/,"")}/api/documents/${encodeURIComponent(e)}${t}`}function Ba(e,t=""){const n=(t||"").split(";")[0].trim().toLowerCase();return n&&n!=="application/octet-stream"&&!n.includes("html")&&!n.includes("javascript")?n:{pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff",mp4:"video/mp4",m4v:"video/mp4",mov:"video/mp4",webm:"video/webm",ogv:"video/ogg",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",aac:"audio/aac",flac:"audio/flac"}[(e||"").split(".").pop()?.toLowerCase()||""]||""}function kn(e){if(!e||typeof e!="string")return null;try{const t=new URL(e.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function Ut(e=""){const t=String(e||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function Oi(e){const t=kn(e);if(!t||!Ut(t.hostname))return null;const n=e.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);return n&&n[1]&&!n[1].startsWith("demo_")&&n[1]!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?n[1]:null}function $n(e){if(xe()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"))){const r=e?.originalName;return r&&Oa.has(r)?`/assets/${encodeURIComponent(r)}`:e?.diskFilename&&!e.diskFilename.includes("drive.google.com")&&(e.diskFilename.startsWith("/")||/^https?:\/\//i.test(e.diskFilename))?e.diskFilename:"/assets/DARC-VILLA-ARCH-A101_Rev03.pdf"}if(!e)return In;const t=e.driveFileId||e.drive_file_id;if(t&&!String(t).startsWith("demo_")&&String(t).length>=25&&t!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")return`https://drive.google.com/file/d/${encodeURIComponent(t)}/view?usp=sharing`;const n=e.diskFilename||e.disk_filename||e.viewLink||e.webViewLink||"",i=kn(n);if(i&&Ut(i.hostname)){if(n.includes("1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"))return In;if(i.pathname.includes("/folders/"))return i.toString();const r=Oi(n);if(r&&r.length>=25)return`https://drive.google.com/file/d/${encodeURIComponent(r)}/view?usp=sharing`}if(i&&!Ut(i.hostname)){const r=i.hostname.toLowerCase();if(r!=="localhost"&&r!=="127.0.0.1"&&!n.includes("demo_sample"))return i.toString()}return In}var Oa=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);function ze(e){if(!e)return"";if(e.blobUrl&&typeof e.blobUrl=="string"&&e.blobUrl.startsWith("blob:"))return e.blobUrl;if(e._blobUrl&&typeof e._blobUrl=="string"&&e._blobUrl.startsWith("blob:"))return e._blobUrl;const t=tt.get(e.id)||tt.get(e.originalName);if(t&&typeof t=="string"&&t.startsWith("blob:"))return t;const n=!!(e.id?.startsWith("doc_demo_")||e.projectId?.startsWith("prj_demo_")||xe()),i=(e.originalName||"").trim();if(n){if(i==="darc-walkthrough.mp4")return"/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4";if(i&&Oa.has(i))return`/assets/${encodeURIComponent(i)}`}const r=kn((e.diskFilename||e.disk_filename||e.url||"").trim());if(r&&!Ut(r.hostname))return r.toString();if(e.id)return Te(e.id,"?stream=1");const o=i.replace(/[/\\:*?"<>|\x00-\x1f]/g,"_");return o?`/assets/${encodeURIComponent(o)}`:""}async function Fa(e,t=null){if(!e)return;const n=$n(e);let i=!1;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(n),i=!0;else{const r=document.createElement("textarea");r.value=n,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select(),i=document.execCommand("copy"),r.remove()}}catch(r){console.warn("[DocViewer] Clipboard writeText failed:",r),window.prompt(a("انسخ رابط Google Drive من هنا:","Copy Google Drive link:"),n),i=!0}if(i){if(t){const o=t.innerHTML;t.innerHTML=`${w("check",14)} <span style="font-size:11px;font-weight:700;">${a("تم النسخ","Copied")}</span>`,t.style.color="var(--mint-strong, #10b981)",t.style.transition="all 0.2s ease",setTimeout(()=>{t.innerHTML=o,t.style.color=""},2200)}const r=xe()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"));oe(a(r?"تم نسخ رابط المستند بنجاح":"تم نسخ رابط المخرج الهندسي في Google Drive بنجاح",r?"Document link copied successfully":"Google Drive deliverable link copied"))}}async function pe(e){if(!e)return;let t=(s.data?.documents||[]).find(r=>r.id===e);if(!t)try{const r=await Xe(`/api/documents/${encodeURIComponent(e)}`);r&&r.document&&(t=r.document)}catch{}if(!t){oe(a("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}oe(a(`جاري بدء تحميل "${t.originalName}"...`,`Starting download of "${t.originalName}"...`));const n=(t.originalName||"document").replace(/[/\\:*?"<>|\x00-\x1f]/g,"_"),i=xe()||String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_");try{let r=null;const o=t.id&&!i?Te(t.id,"?download=1"):ze(t);if(o&&!Ut(kn(o)?.hostname))try{const c=o.includes("/api/"),p=await fetch(o,c?{credentials:"include"}:void 0);if(p.status===410){Array.isArray(s.data?.documents)&&(s.data.documents=s.data.documents.filter(u=>u.id!==t.id)),oe(a("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render();return}p.ok&&(r=await p.blob())}catch(c){console.warn("[DocViewer] Real asset fetch error:",c)}if(r){const c=URL.createObjectURL(r);sa.add(c);const p=document.createElement("a");p.href=c,p.download=n,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}sa.delete(c)},3e4),oe(a(`تم تنزيل المستند الأصلي "${t.originalName}" بنجاح`,`Downloaded "${t.originalName}" successfully`));return}const l=t.driveFileId&&!String(t.driveFileId).startsWith("demo_")&&t.driveFileId!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?t.driveFileId:Oi(t.diskFilename||t.disk_filename||"");if(l){const c=`https://drive.google.com/uc?export=download&id=${encodeURIComponent(l)}`,p=document.createElement("a");p.href=c,p.target="_blank",p.rel="noopener noreferrer",p.download=n,document.body.appendChild(p),p.click(),p.remove(),oe(a(`تم بدء تنزيل "${t.originalName}" من Google Drive بنجاح.`,`Downloaded "${t.originalName}" from Google Drive.`));return}window.open(Te(t.id,"?download=1"),"_blank"),oe(a(`تم بدء تنزيل "${t.originalName}" بنجاح.`,`Downloaded "${t.originalName}" successfully.`))}catch(r){console.error("[DocViewer] Local download creation failed:",r),window.open(Te(t.id,"?download=1"),"_blank")}}var pn=new Set,sa=new Set,bi=null;function tn(e){e&&typeof e=="string"&&e.startsWith("blob:")&&pn.add(e)}function Ua(){typeof URL>"u"||typeof URL.revokeObjectURL!="function"||(pn.forEach(e=>{try{URL.revokeObjectURL(e)}catch{}}),pn.clear())}function xr(e){if(!e)return!1;for(const t of tt.cache.values())if(t?.url===e)return!0;return!1}async function Dn(e,t=null){const n=ze(e);if(!n)return{ok:!1,error:"Missing asset URL"};if(n.startsWith("blob:"))return{ok:!0,blobUrl:n,blob:null,fromCache:!0};const i=kn(n);if(i&&Ut(i.hostname))return{ok:!1,error:"External Drive link cannot be fetched directly"};const r=e.id||e.originalName,o=r?tt.get(r):null;if(o&&o.startsWith("blob:"))return{ok:!0,blobUrl:o,blob:null,fromCache:!0};const l=n.includes("/api/"),c=await fetch(n,{...l?{credentials:"include"}:{},...t?{signal:t}:{}});if(!c.ok)return c.status===410?(e?.id&&Array.isArray(s.data?.documents)&&(s.data.documents=s.data.documents.filter(k=>k.id!==e.id)),oe(a("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render(),{ok:!1,status:410,missingInDrive:!0,error:a("تم حذف هذا الملف من Google Drive","File deleted from Google Drive")}):{ok:!1,status:c.status,error:`HTTP ${c.status}`};const p=await c.blob(),u=(c.headers?.get?.("content-type")||"").split(";")[0].trim().toLowerCase(),d=Ba(e.originalName,p.type||u||e.mimeType),m=(!p.type||p.type==="application/octet-stream")&&d?new Blob([p],{type:d}):p,b=URL.createObjectURL(m);return r?tt.set(r,b,m.size):tn(b),{ok:!0,blobUrl:b,blob:m,mimeType:m.type||d||u||""}}function Mn(e=!1){const t=document.getElementById("preview-modal-overlay");if(!t)return;t.querySelectorAll("video, audio").forEach(i=>{try{i.pause(),i.removeAttribute("src"),i.load()}catch{}}),t.querySelectorAll("canvas").forEach(i=>{try{i.width=0,i.height=0}catch{}}),t.querySelectorAll("iframe, object").forEach(i=>{try{i.src="about:blank",i.data="about:blank"}catch{}}),Ua(),window.__docPreviewKeyHandler&&(window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=null),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(i=>{try{i()}catch{}}),window.__docPreviewCleanups=[]),t.style.display="none",t.innerHTML="",document.body.style.overflow="",e||Ft(!0,!1);const n=bi;if(bi=null,n&&typeof n.focus=="function"&&n.isConnected)try{n.focus({preventScroll:!0})}catch{}}function wr(){if(document.getElementById("darc-doc-viewer-responsive-styles"))return;const e=document.createElement("style");e.id="darc-doc-viewer-responsive-styles",e.textContent=`
    #preview-modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(8, 14, 18, 0.92);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: clamp(0px, 1.5vw, 16px);
      box-sizing: border-box;
      animation: docModalFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @keyframes docModalFadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }
    .doc-modal-container {
      background: var(--surface, #ffffff);
      width: 100%;
      max-width: 1280px;
      height: 94vh;
      border-radius: 16px;
      box-shadow: 0 30px 80px rgba(0,0,0,0.6);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--line, #e2e8f0);
    }
    @media (max-width: 768px) {
      #preview-modal-overlay {
        padding: 0 !important;
      }
      .doc-modal-container {
        height: 100vh !important;
        height: 100dvh !important;
        max-width: 100vw !important;
        border-radius: 0 !important;
        border: none !important;
      }
      .doc-modal-header {
        padding: 8px 10px !important;
        gap: 6px !important;
      }
      .doc-modal-header h3 {
        font-size: 13px !important;
      }
      .doc-modal-header-actions {
        width: 100%;
        justify-content: flex-end;
      }
      .doc-modal-header-actions .btn span.btn-label {
        display: none !important;
      }
      .doc-modal-header-actions .btn {
        padding: 6px 10px !important;
        min-height: 44px !important;
      }
      #close-doc-preview-btn {
        min-width: 44px !important;
        min-height: 44px !important;
      }
    }
    [dir="rtl"] #video-playback-rate,
    [dir="rtl"] .doc-viewer-select {
      padding-inline: 10px 28px !important;
      background-position: left 8px center !important;
    }
    /* Touch momentum scrolling */
    .touch-scroll {
      -webkit-overflow-scrolling: touch;
      overflow-scrolling: touch;
    }
    /* Custom clean scrollbars */
    .doc-custom-scrollbar::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    .doc-custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(0, 0, 0, 0.05);
    }
    .doc-custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(13, 98, 105, 0.35);
      border-radius: 3px;
    }
    .doc-custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(13, 98, 105, 0.6);
    }
  `,document.head.appendChild(e)}function Ha(e){if(!e||typeof e!="string"||e.startsWith("AutoCAD Binary DXF"))return null;const t=e.split(/\r?\n/);if(t.length<4)return null;const n=[],i=new Set;let r=!1,o=null;for(let l=0;l<t.length-1;l+=2){const c=t[l].trim(),p=t[l+1]?.trim()||"",u=parseInt(c,10);if(!isNaN(u)){if(u===0){if(p!=="SECTION")if(p==="ENDSEC")r&&o&&n.push(o),o=null,r=!1;else{if(p==="EOF")break;r&&(o&&n.push(o),o={type:p,layer:"0"})}}else if(u===2&&p==="ENTITIES")r=!0;else if(r&&o)if(u===8)o.layer=p||"0",i.add(o.layer);else if(u===10){const d=Number(p);Number.isFinite(d)&&(o.x1=d)}else if(u===20){const d=Number(p);Number.isFinite(d)&&(o.y1=d)}else if(u===11){const d=Number(p);Number.isFinite(d)&&(o.x2=d)}else if(u===21){const d=Number(p);Number.isFinite(d)&&(o.y2=d)}else if(u===40){const d=Number(p);Number.isFinite(d)&&d>=0&&(o.radius=d)}else if(u===50){const d=Number(p);Number.isFinite(d)&&(o.startAngle=d)}else if(u===51){const d=Number(p);Number.isFinite(d)&&(o.endAngle=d)}else if(u===62){const d=parseInt(p,10);Number.isInteger(d)&&(o.colorIndex=d)}else u===1&&(o.text=p)}}return r&&o&&n.push(o),n.length>0&&i.size===0&&i.add("0"),{entities:n,layers:Array.from(i)}}function kr(e){let t=1/0,n=-1/0,i=1/0,r=-1/0;for(const o of Array.isArray(e)?e:[])!o||typeof o!="object"||(Number.isFinite(o.x1)&&(t=Math.min(t,o.x1),n=Math.max(n,o.x1)),Number.isFinite(o.y1)&&(i=Math.min(i,o.y1),r=Math.max(r,o.y1)),Number.isFinite(o.x2)&&(t=Math.min(t,o.x2),n=Math.max(n,o.x2)),Number.isFinite(o.y2)&&(i=Math.min(i,o.y2),r=Math.max(r,o.y2)));return!Number.isFinite(t)||!Number.isFinite(i)?{minX:-20,maxX:20,minY:-15,maxY:15,width:40,height:30}:{minX:t,maxX:n,minY:i,maxY:r,width:Math.max(1,n-t),height:Math.max(1,r-i)}}async function $r(e){if(!e)return;wr();let t=(s.data?.documents||[]).find($=>$.id===e);if(!t)try{const $=await Xe(`/api/documents/${encodeURIComponent(e)}`);$&&($.id||$.document?.id)&&(t=$.document||$,s.data&&!s.data.documents&&(s.data.documents=[]),s.data?.documents&&s.data.documents.push(t))}catch($){console.warn("[DocViewer] Failed to fetch doc on demand:",$)}if(!t){oe(a("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}const n=(t.originalName||"").split(".").pop()?.toLowerCase()||"",i=St(t.originalName,t.mimeType),r=xn(t.originalName)||"V1",o=wn(t),l=ei(o),c=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",p=n==="pdf"||i.isPdf,u=["dwg","dxf"].includes(n)||i.isCad,d=["rvt","rfa","ifc","skp","pln","3ds"].includes(n)||i.isBim,m=n==="csv"||t.mimeType&&t.mimeType.includes("csv"),b=(["xlsx","xls"].includes(n)||i.isExcel)&&!m,k=["docx","doc","rtf","odt"].includes(n)||i.isWord,h=["pptx","ppt","key"].includes(n)||i.isPpt,g=["zip","rar","7z","tar"].includes(n)||i.isZip,v=["jpg","jpeg","png","webp","svg","heic","heif","gif","bmp","tif","tiff"].includes(n)||i.isImg,A=["mp4","webm","mov","m4v","ogv"].includes(n)||t.mimeType&&t.mimeType.startsWith("video/"),E=["mp3","wav","ogg","m4a","aac","flac"].includes(n)||t.mimeType&&t.mimeType.startsWith("audio/"),I=["txt","json","md","log","xml","yaml","yml","ics","vcf","sql","css","scss","ts","py","ini"].includes(n)||t.mimeType&&t.mimeType.startsWith("text/")&&!m,S=xe()||t&&(String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_")),y=$n(t),F=t.driveFileId||t.drive_file_id;let te=null;if(F&&!String(F).startsWith("demo_")&&String(F).length>=20&&F!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")te=`https://drive.google.com/file/d/${encodeURIComponent(F)}/preview`;else{const $=Oi(t.diskFilename||t.disk_filename||t.viewLink||t.webViewLink||t.url||"");$&&(te=`https://drive.google.com/file/d/${encodeURIComponent($)}/preview`)}let Q=document.getElementById("preview-modal-overlay");Q||(Q=document.createElement("div"),Q.id="preview-modal-overlay",document.body.appendChild(Q)),Q.style.display==="flex"&&Q.innerHTML.trim()!==""||(bi=document.activeElement,_i("doc-preview")),Q.setAttribute("role","dialog"),Q.setAttribute("aria-modal","true"),Q.setAttribute("aria-label",t.originalName||a("معاينة المستند","Document preview")),Q.innerHTML=`
    <div class="doc-modal-container">
      <!-- Universal Responsive Modal Header -->
      <div class="doc-modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line, #e2e8f0);background:var(--surface, #ffffff);flex-wrap:wrap;gap:8px;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 220px;">
          <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:11px;font-weight:900;padding:4px 8px;border-radius:6px;flex-shrink:0;">
            ${i.ext}
          </span>
          <div style="min-width:0;flex:1;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:var(--ink, #0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${f(t.originalName)}">
              ${f(t.originalName)}
            </h3>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;font-size:11px;color:var(--muted, #64748b);flex-wrap:wrap;">
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${r}</span>
              <span>•</span>
              <span style="background:${l.bg};color:${l.color};border:1px solid ${l.border};padding:1px 6px;border-radius:4px;font-weight:800;">${a(l.labelAr,l.labelEn)}</span>
              <span>•</span>
              <span>${c}</span>
              <span>•</span>
              <span class="status-badge ${f(t.status||"draft")}" style="font-size:10px;padding:2px 7px;">${f(Pt(t.status||"draft"))}</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons (Responsive on Mobile) -->
        <div class="doc-modal-header-actions" style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
          <!-- Dual Engine Switcher -->
          <div class="doc-viewer-engine-switch" style="display:inline-flex;align-items:center;background:var(--surface-soft, #f1f5f9);border:1px solid var(--line, #e2e8f0);border-radius:8px;padding:2px;gap:2px;">
            <button type="button" class="btn btn-sm" id="btn-engine-native" style="padding:4px 9px;font-size:11px;font-weight:700;border-radius:6px;border:none;cursor:pointer;background:var(--brand-teal, #0d6269);color:#ffffff;transition:all 0.15s;" title="${a("عرض بالمستعرض المدمج فائق الدقة","View in Native High-Fidelity Viewer")}">
              ${a("المستعرض المدمج","Native")}
            </button>
            <button type="button" class="btn btn-sm" id="btn-engine-drive" style="padding:4px 9px;font-size:11px;font-weight:700;border-radius:6px;border:none;cursor:pointer;background:transparent;color:var(--ink-soft, #475569);transition:all 0.15s;" title="${a("عرض بتضمين Google Drive","View in Google Drive Viewer")}">
              Google Drive
            </button>
          </div>

          <button type="button" class="btn btn-soft btn-sm" id="modal-copy-link-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--teal, #0d6269);" title="${a(S?"نسخ رابط المستند":"نسخ رابط Google Drive",S?"Copy Document Link":"Copy Drive Link")}">
            ${w("link",14)} <span class="btn-label">${a("نسخ الرابط","Copy Link")}</span>
          </button>
          <a href="${f(y)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${a(S?"فتح المستند":"فتح في Google Drive",S?"Open Document":"Open in Drive")}">
            ${w("external",13)} <span class="btn-label">${S?a("فتح الملف","Open File"):"Google Drive"}</span>
          </a>
          <button type="button" class="btn btn-primary btn-sm" id="modal-download-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;background:var(--brand-teal, #0d6269);color:#ffffff;" title="${a("تحميل المخطط","Download")}">
            ${w("download",14)} <span class="btn-label">${a("تنزيل الملف","Download")}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="close-doc-preview-btn" style="padding:6px;min-width:44px;min-height:44px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;" aria-label="${a("إغلاق","Close")}" title="${a("إغلاق (Esc)","Close (Esc)")}">
            ${w("close",18)}
          </button>
        </div>
      </div>

      <!-- Main Viewer Viewport -->
      <div id="doc-viewer-viewport" class="touch-scroll" style="flex:1;position:relative;background:#0d1117;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <!-- Injected format viewer below -->
      </div>
    </div>
  `,Q.style.display="flex",document.body.style.overflow="hidden",window.__docPreviewKeyHandler&&window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=$=>{$.key==="Escape"&&Mn()},window.addEventListener("keydown",window.__docPreviewKeyHandler),document.getElementById("modal-copy-link-btn")?.addEventListener("click",$=>{Fa(t,$.currentTarget)}),document.getElementById("modal-download-btn")?.addEventListener("click",()=>{pe(t.id)}),document.getElementById("close-doc-preview-btn")?.addEventListener("click",()=>Mn(!1)),document.getElementById("close-doc-preview-btn")?.focus({preventScroll:!0}),Q.onclick=$=>{$.target===Q&&Mn(!1)};const Z=document.getElementById("doc-viewer-viewport");if(!Z)return;function U(){Z.querySelectorAll("video, audio").forEach($=>{try{$.pause(),$.removeAttribute("src"),$.load()}catch{}}),Z.querySelectorAll("iframe, object").forEach($=>{try{$.src="about:blank",$.data="about:blank"}catch{}}),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach($=>{try{$()}catch{}}),window.__docPreviewCleanups=[]);for(const $ of Array.from(pn))if(!xr($)){try{URL.revokeObjectURL($)}catch{}pn.delete($)}}function X($){const T=document.getElementById("btn-engine-native"),D=document.getElementById("btn-engine-drive");T&&D&&($==="native"?(T.style.background="var(--brand-teal, #0d6269)",T.style.color="#ffffff",D.style.background="transparent",D.style.color="var(--ink-soft, #475569)"):(D.style.background="var(--brand-teal, #0d6269)",D.style.color="#ffffff",T.style.background="transparent",T.style.color="var(--ink-soft, #475569)")),U(),Z.innerHTML="",$==="drive"?z():_()}function z(){te?Z.innerHTML=`
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${a("مستعرض Google Drive السحابي الرسمي","Official Google Drive Cloud Viewer")}</span>
            </div>
            <a href="${f(y)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${w("external",12)} ${a("فتح في علامة تبويب جديدة","Open in New Tab")}
            </a>
          </div>
          <iframe 
            src="${f(te)}" 
            style="flex:1;width:100%;height:100%;border:none;background:#ffffff;" 
            allow="autoplay; encrypted-media; fullscreen"
            title="Google Drive Preview"
          ></iframe>
        </div>
      `:(Z.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:30px;box-sizing:border-box;">
          <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:32px 24px;max-width:480px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
            <div style="color:var(--teal, #0d6269);margin-bottom:14px;display:flex;justify-content:center;">${w("external",36)}</div>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#f8fafc;">${a("معاينة Google Drive السحابية","Google Drive Cloud Preview")}</h4>
            <p style="margin:0 0 18px;font-size:13px;color:#94a3b8;line-height:1.6;">
              ${a("هذا الملف مخزن في بيئة العمل المحلية أو كعينة هندسية، ولا يتوفر له رابط تضمين مباشر من Drive. نوصي باستخدام المستعرض المدمج فائق الدقة.","This file is hosted locally or as a demo showcase asset and does not have an active Google Drive embed link. We recommend using the high-fidelity native viewer.")}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-revert-native" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${w("eye",13)} <span>${a("العودة للمستعرض المدمج","Back to Native Viewer")}</span>
              </button>
              <a href="${f(y)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${w("external",13)} <span>${a("مجلد Google Drive","Google Drive Folder")}</span>
              </a>
            </div>
          </div>
        </div>
      `,document.getElementById("btn-revert-native")?.addEventListener("click",()=>X("native")))}function q({title:$,subtitle:T,headerBg:D,badgeText:M,noteText:L,primaryDownloadLabel:C}){const N=ft(t.createdAt||t.created_at||t.uploadedAt),B=t.status||"draft",x=t.id&&!S?Te(t.id,"?thumbnail=1&size=800"):"";Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${D};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${D};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${f(M)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${f(T)} • ${f(c)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${D};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${w("download",13)} ${f(C||a("تنزيل الملف الأصلي","Download Original"))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            ${x?`<img id="honest-card-thumb" src="${f(x)}" crossorigin="use-credentials" alt="" style="display:none;max-width:100%;max-height:220px;margin:0 auto 16px;border-radius:10px;border:1px solid var(--line, #e2e8f0);object-fit:contain;background:#ffffff;" />`:""}
            <div id="honest-card-badge" style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${i.bg};color:${i.color};border:2px solid ${i.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${f(i.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${f($||t.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${f(L)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الإصدار","Revision")}</div><div style="font-weight:800;">${f(r)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الحجم","Size")}</div><div style="font-weight:800;">${f(c)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("التخصص","Discipline")}</div><div style="font-weight:800;">${f(a(l.labelAr,l.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الحالة","Status")}</div><div><span class="status-badge ${f(B)}" style="font-size:10px;padding:2px 8px;">${f(Pt(B))}</span></div></div>
              ${N?`<div><div style="color:var(--muted, #64748b);font-size:11px;">${a("التاريخ","Date")}</div><div style="font-weight:700;">${f(N)}</div></div>`:""}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${w("download",14)} ${f(C||a("تنزيل الملف","Download File"))} (${f(c)})
              </button>
              ${te?`
                <button type="button" class="btn btn-soft" id="honest-card-drive-btn" style="padding:10px 18px;border-radius:8px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                  ${w("external",14)} ${a("عرض عبر Google Drive","Preview via Google Drive")}
                </button>
              `:""}
            </div>
          </div>
        </div>
      </div>
    `;const j=document.getElementById("honest-card-thumb"),Y=document.getElementById("honest-card-badge");j&&(j.addEventListener("load",()=>{j.style.display="block",Y&&(Y.style.display="none")}),j.addEventListener("error",()=>j.remove())),document.getElementById("honest-card-header-dl")?.addEventListener("click",()=>pe(t.id)),document.getElementById("honest-card-cta-dl")?.addEventListener("click",()=>pe(t.id)),document.getElementById("honest-card-drive-btn")?.addEventListener("click",()=>X("drive"))}async function G($,T,D=524288){const M=$.includes("/api/"),L=await fetch($,{...M?{credentials:"include",headers:{Range:`bytes=0-${D-1}`}}:{},signal:T});if(!L.ok&&L.status!==206)throw new Error(`HTTP ${L.status}`);if(!L.body||typeof L.body.getReader!="function"){const Y=await L.text();return{text:Y.slice(0,D),truncated:Y.length>D}}const C=L.body.getReader(),N=new TextDecoder("utf-8");let B="",x=0,j=L.status===206;try{for(;;){const{done:Y,value:H}=await C.read();if(Y)break;if(H&&H.byteLength){const J=D-x;if(H.byteLength>=J){B+=N.decode(H.subarray(0,J),{stream:!1}),x+=J,j=!0;try{await C.cancel()}catch{}break}x+=H.byteLength,B+=N.decode(H,{stream:!0})}}j||(B+=N.decode())}finally{try{C.releaseLock()}catch{}}return{text:B,truncated:j}}function _(){const $=new AbortController;if(window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>$.abort()),p){const T=t.status||"draft",D=S?a("عينة استعراضية معتمدة","Demo Showcase Blueprint"):Pt(T);Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${a("عارض مستندات PDF","PDF Document Viewer")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${f(D)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="pdf-open-newtab" style="background:#0284c7;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ↗ ${a("نافذة كاملة مستقلة","Full Window")}
            </button>
            <button type="button" class="btn btn-sm" id="pdf-download-btn" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${w("download",12)} ${a("تنزيل PDF","Download PDF")}
            </button>
          </div>
        </div>

        <div id="pdf-frame-container" style="flex:1;width:100%;height:100%;background:#525659;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <div style="color:#e2e8f0;font-size:13px;font-weight:700;padding:24px;text-align:center;">
            ${a("جارٍ تحميل مستند PDF...","Loading PDF document...")}
          </div>
        </div>
      </div>
    `;let M=S?ze(t):"";const L=()=>{if(!S){window.open(Te(t.id,"?stream=1"),"_blank");return}const B=M||Te(t.id,"?stream=1");B&&(B.startsWith("blob:")||B.includes("/api/")?window.open(B,"_blank"):window.open(B,"_blank","noopener,noreferrer"))};document.getElementById("pdf-open-newtab")?.addEventListener("click",L),document.getElementById("pdf-download-btn")?.addEventListener("click",()=>{pe(t.id)});const C=B=>{const x=document.getElementById("pdf-frame-container");if(!x||!x.isConnected)return;M=B;const j="#toolbar=1&navpanes=1&scrollbar=1",Y=typeof navigator<"u"&&navigator.userAgent||"",H=/iPad|iPhone|iPod|Android/i.test(Y)||typeof navigator<"u"&&navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||typeof window<"u"&&window.innerWidth<=768?`
        <div style="padding:8px 12px;background:#0f172a;border-bottom:1px solid #334155;color:#cbd5e1;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0;">
          <span>${a("على أجهزة الجوال/iOS قد تعرض المعاينة المدمجة الصفحة الأولى فقط.","On iOS/mobile browsers, inline PDF preview may show page 1 only.")}</span>
          <div style="display:inline-flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-sm" id="pdf-mobile-open-btn" style="background:#0284c7;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${a("فتح PDF الكامل","Open Full PDF")}</button>
            <button type="button" class="btn btn-sm" id="pdf-mobile-dl-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${a("تنزيل","Download")}</button>
          </div>
        </div>
      `:"";x.style.flexDirection="column",x.innerHTML=`
        ${H}
        <iframe
          id="pdf-native-frame"
          src="${f(B)}${j}"
          style="flex:1;width:100%;height:100%;border:none;display:block;background:#525659;"
          title="${f(t.originalName)}"
          allow="fullscreen"
        ></iframe>
      `,document.getElementById("pdf-mobile-open-btn")?.addEventListener("click",L),document.getElementById("pdf-mobile-dl-btn")?.addEventListener("click",()=>pe(t.id))},N=()=>{const B=document.getElementById("pdf-frame-container");!B||!B.isConnected||(B.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:24px;max-width:480px;">
          <p style="margin-bottom:14px;font-size:14px;color:#e2e8f0;line-height:1.6;">
            ${a("تعذر تحميل المعاينة المدمجة لملف PDF. يمكنك تنزيله مباشرة أو فتحه عبر Google Drive.","Could not load embedded PDF preview. You can download it directly or open it via Google Drive.")}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary" id="pdf-fallback-dl" style="padding:8px 18px;font-weight:700;">
              ${w("download",14)} ${a("تنزيل PDF","Download PDF")}
            </button>
            ${te?`
              <button type="button" class="btn btn-soft" id="pdf-fallback-drive" style="padding:8px 18px;font-weight:700;">
                ${w("external",14)} ${a("عرض عبر Google Drive","Open in Drive")}
              </button>
            `:""}
          </div>
        </div>
      `,document.getElementById("pdf-fallback-dl")?.addEventListener("click",()=>pe(t.id)),document.getElementById("pdf-fallback-drive")?.addEventListener("click",()=>X("drive")))};S&&M?C(M):Dn(t,$.signal).then(B=>{if(!$.signal.aborted)if(B.ok&&B.blobUrl){let x=B.blobUrl;if(B.blob&&B.blob.type!=="application/pdf"){const j=new Blob([B.blob],{type:"application/pdf"});x=URL.createObjectURL(j),tn(x)}C(x)}else N()}).catch(()=>{$.signal.aborted||N()});return}if(v){let At=function(){const Ie=le?.clientWidth||800,V=le?.clientHeight||600,ie=Math.max(160,Ie*Math.max(1,T)*.65),_e=Math.max(160,V*Math.max(1,T)*.65);M=Math.max(-ie,Math.min(ie,M)),L=Math.max(-_e,Math.min(_e,L))},Re=function(){At(),H&&(H.style.transform=`translate(${M}px, ${L}px) scale(${T}) rotate(${D}deg)`),be&&(be.textContent=`${Math.round(T*100)}%`)};Z.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0a0e14;user-select:none;">
        <div style="position:absolute;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center;box-sizing:border-box;background:rgba(15,23,42,0.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);padding:6px 12px;border-radius:30px;display:flex;align-items:center;gap:8px;z-index:20;box-shadow:0 10px 25px rgba(0,0,0,0.5);color:#fff;font-size:12px;">
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-in" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${a("تكبير","Zoom In")}">${w("plus",14)}</button>
          <span id="img-zoom-level" style="font-weight:700;min-width:44px;text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-out" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${a("تصغير","Zoom Out")}">${w("minus",14)}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-rotate-btn" style="color:#38bdf8;padding:4px 8px;font-weight:700;" title="${a("تدوير 90 درجة","Rotate 90")}">↻ 90°</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-reset-btn" style="color:#fff;padding:4px 8px;font-weight:700;" title="${a("إعادة ضبط","Reset")}">⤢ 100%</button>
        </div>

        <div id="img-pan-viewport" style="flex:1;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;touch-action:none;">
          <div id="img-loading-state" style="color:#cbd5e1;font-size:13px;font-weight:700;">${a("جارٍ تحميل الصورة...","Loading image...")}</div>
          <img
            id="active-preview-img"
            src=""
            alt="${f(t.originalName)}"
            style="display:none;max-width:92%;max-height:88%;object-fit:contain;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,0.7);transition:transform 0.08s ease;transform-origin:center center;pointer-events:none;"
          />
        </div>
      </div>
    `;let T=1,D=0,M=0,L=0,C=!1,N=0,B=0;const x=new Map;let j=0,Y=1;const H=document.getElementById("active-preview-img"),J=document.getElementById("img-loading-state"),be=document.getElementById("img-zoom-level"),le=document.getElementById("img-pan-viewport"),Jt=()=>{!J||!J.isConnected||(H&&(H.style.display="none"),J.style.display="block",J.innerHTML=`
        <div style="text-align:center;padding:24px;">
          <p style="margin:0 0 12px;color:#e2e8f0;">${a("تعذر عرض هذه الصيغة مباشرة في هذا المتصفح. يمكنك تنزيل الصورة الأصلية.","This image format cannot be rendered natively in this browser. Download the original file.")}</p>
          <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${w("download",13)} ${a("تنزيل الصورة","Download Image")}</button>
        </div>
      `,document.getElementById("img-error-dl")?.addEventListener("click",()=>pe(t.id)))},Kt=async()=>{if(S||!t.id||$.signal.aborted)return!1;try{const Ie=await fetch(Te(t.id,"?thumbnail=1&size=1600"),{credentials:"include",signal:$.signal});if(!Ie.ok)return!1;const V=await Ie.blob(),ie=!V.type||V.type==="application/octet-stream"?new Blob([V],{type:"image/jpeg"}):V;if($.signal.aborted||!H||!H.isConnected)return!1;const _e=URL.createObjectURL(ie);return tn(_e),H.src=_e,!0}catch{return!1}},Yt=["heic","heif","tif","tiff"].includes(n);let we=!1;if(H&&(H.addEventListener("load",()=>{$.signal.aborted||!H.isConnected||(T=1,D=0,M=0,L=0,Re(),H.style.display="block",J&&J.isConnected&&(J.style.display="none"))}),H.addEventListener("error",async()=>{$.signal.aborted||!we&&!S&&(we=!0,await Kt())||Jt()})),(async()=>{const Ie=typeof navigator<"u"&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent||"");if(Yt&&!Ie&&!S&&(we=!0,await Kt()))return;const V=await Dn(t,$.signal);if(!($.signal.aborted||!H||!H.isConnected))if(V.ok&&V.blobUrl){let ie=V.blobUrl;if(n==="svg"&&V.blob&&V.blob.type!=="image/svg+xml"){const _e=new Blob([V.blob],{type:"image/svg+xml"});ie=URL.createObjectURL(_e),tn(ie)}H.src=ie}else if(S)H.src=ze(t);else{if(!we&&(we=!0,await Kt()))return;Jt()}})().catch(()=>Jt()),document.getElementById("img-zoom-in")?.addEventListener("click",()=>{T=Math.min(5,T+.25),Re()}),document.getElementById("img-zoom-out")?.addEventListener("click",()=>{T=Math.max(.4,T-.25),Re()}),document.getElementById("img-rotate-btn")?.addEventListener("click",()=>{D=(D+90)%360,Re()}),document.getElementById("img-reset-btn")?.addEventListener("click",()=>{T=1,D=0,M=0,L=0,Re()}),le){le.addEventListener("wheel",V=>{V.preventDefault();const ie=V.deltaY<0?.15:-.15;T=Math.max(.4,Math.min(5,T+ie)),Re()},{passive:!1}),le.addEventListener("pointerdown",V=>{x.set(V.pointerId,{x:V.clientX,y:V.clientY});try{le.setPointerCapture(V.pointerId)}catch{}if(x.size===2){const ie=Array.from(x.values());j=Math.hypot(ie[0].x-ie[1].x,ie[0].y-ie[1].y)||1,Y=T,C=!1}else x.size===1&&(C=!0,N=V.clientX-M,B=V.clientY-L,le.style.cursor="grabbing")}),le.addEventListener("pointermove",V=>{if(x.has(V.pointerId)&&x.set(V.pointerId,{x:V.clientX,y:V.clientY}),x.size===2){const ie=Array.from(x.values()),_e=Math.hypot(ie[0].x-ie[1].x,ie[0].y-ie[1].y);j>0&&_e>0&&(T=Math.max(.4,Math.min(5,Y*(_e/j))),Re());return}C&&(M=V.clientX-N,L=V.clientY-B,Re())});const Ie=V=>{if(x.delete(V.pointerId),x.size===1){const ie=Array.from(x.values())[0];C=!0,N=ie.x-M,B=ie.y-L}else C=!1,j=0,le.style.cursor="grab"};le.addEventListener("pointerup",Ie),le.addEventListener("pointercancel",Ie),le.addEventListener("dblclick",()=>{T=T===1?2:1,M=0,L=0,Re()})}return}if(A){Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#06090e;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:900;color:#8b5cf6;background:rgba(139,92,246,0.15);padding:3px 8px;border-radius:4px;">${f(i.ext)}</span>
            <span style="font-weight:700;color:#e2e8f0;">${a("مشغل الفيديو","Video Player")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#94a3b8;">${f(c)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <select id="video-playback-rate" class="doc-viewer-select" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 8px;font-size:11px;font-weight:700;cursor:pointer;">
              <option value="0.75">0.75x</option>
              <option value="1" selected>1.0x ${a("عادي","Normal")}</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2.0x</option>
            </select>
            <button type="button" class="btn btn-sm" id="video-pip-btn" style="background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${w("eye",13)} <span>PiP</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="video-download-btn" style="padding:4px 12px;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${w("download",13)} <span>${a("تنزيل الفيديو","Download Video")}</span>
            </button>
          </div>
        </div>

        <div id="video-player-stage" style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;background:#000;overflow:hidden;">
          <div id="video-loading-overlay" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:5;background:rgba(0,0,0,0.45);color:#e2e8f0;font-size:13px;font-weight:700;">
            ${a("جارٍ تحميل الفيديو...","Loading video...")}
          </div>
          <video
            id="darc-main-video-player"
            controls
            autoplay
            playsinline
            webkit-playsinline
            preload="metadata"
            style="max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;outline:none;"
          ></video>
        </div>

        ${S?`
          <div style="padding:8px 16px;background:rgba(15,23,42,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
            <span style="font-size:11px;color:#94a3b8;white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${w("pin",12)} <span>${a("محطات الجولة:","Keyframes:")}</span></span>
            <button type="button" class="video-jump-btn" data-sec="0" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:00 ${a("المدخل والمجلس","Majlis & Entry")}
            </button>
            <button type="button" class="video-jump-btn" data-sec="4" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:04 ${a("الصالة الرئيسية والبهو","Main Hall")}
            </button>
            <button type="button" class="video-jump-btn" data-sec="8" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:08 ${a("المسبح والحديقة الخلفية","Courtyard & Pool")}
            </button>
          </div>
        `:""}
      </div>
    `;const T=document.getElementById("darc-main-video-player");if(T){const D=document.getElementById("video-loading-overlay"),M=()=>{D&&D.isConnected&&(D.style.display="none")};T.addEventListener("loadedmetadata",M),T.addEventListener("canplay",M),T.addEventListener("playing",M);const L=()=>{M();const C=document.getElementById("video-player-stage");!C||!C.isConnected||(C.innerHTML=`
          <div style="color:#e2e8f0;text-align:center;padding:24px;max-width:460px;">
            <p style="margin:0 0 12px;line-height:1.6;">${n==="mov"?a("هذا الفيديو بصيغة MOV (قد يستخدم ترميز HEVC غير مدعوم في هذا المتصفح). يمكنك تنزيله أو تشغيله في Safari.","This MOV video may use a codec (e.g. HEVC) unsupported in this browser. Download it or open in Safari."):a("تعذر تشغيل الفيديو داخل المستعرض.","Could not stream video in browser.")}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${w("download",13)} ${a("تنزيل الفيديو","Download Video")}</button>
          </div>
        `,document.getElementById("video-err-dl")?.addEventListener("click",()=>pe(t.id)))};if(S)T.src=ze(t);else{let C=!1;T.crossOrigin="use-credentials",T.poster=Te(t.id,"?thumbnail=1&size=1600"),T.addEventListener("error",()=>{if(!(!C&&(!t.size||t.size<=26214400))||$.signal.aborted){L();return}C=!0,Dn(t,$.signal).then(N=>{$.signal.aborted||!T.isConnected||(N.ok&&N.blobUrl?(T.removeAttribute("crossorigin"),T.src=N.blobUrl):L())}).catch(()=>L())}),T.src=Te(t.id,"?stream=1")}document.querySelectorAll(".video-jump-btn").forEach(C=>{C.addEventListener("click",()=>{const N=parseFloat(C.dataset.sec||"0");T.currentTime=N,T.play().catch(()=>{})})}),document.getElementById("video-playback-rate")?.addEventListener("change",C=>{T.playbackRate=parseFloat(C.target.value||"1")}),document.getElementById("video-pip-btn")?.addEventListener("click",async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():T.requestPictureInPicture&&await T.requestPictureInPicture()}catch{}})}document.getElementById("video-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(E){Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${f(i.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${f(t.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${f(c)} • ${f(r)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${a("جارٍ تحميل الملف الصوتي...","Loading audio stream...")}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${w("download",13)} ${a("تنزيل الملف الصوتي","Download Audio")}
          </button>
        </div>
      </div>
    `,document.getElementById("audio-download-btn")?.addEventListener("click",()=>pe(t.id));const T=document.getElementById("audio-player-container");if(T){const D=(M,L)=>{T.innerHTML="";const C=document.createElement("audio");return C.id="darc-main-audio-player",C.controls=!0,C.autoplay=!0,C.preload="metadata",C.style.width="100%",L&&(C.crossOrigin="use-credentials"),C.src=M,T.appendChild(C),C};if(S){const M=ze(t);M&&D(M,!1)}else{let M=!1;D(Te(t.id,"?stream=1"),!0)?.addEventListener("error",()=>{if(M||$.signal.aborted){T.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button.");return}M=!0,Dn(t,$.signal).then(L=>{$.signal.aborted||!T.isConnected||(L.ok&&L.blobUrl?D(L.blobUrl,!1):T.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))}).catch(()=>{T.isConnected&&(T.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))})})}}return}if(m){Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:#0f766e;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="background:#ffffff;color:#0f766e;padding:4px 8px;border-radius:6px;font-weight:900;font-size:12px;">CSV</span>
            <span style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f(t.originalName)}</span>
          </div>
          <button type="button" class="btn btn-sm" id="csv-download-btn" style="background:#ffffff;color:#0f766e;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
            ${w("download",13)} ${a("تنزيل CSV","Download CSV")}
          </button>
        </div>
        <div id="csv-viewer-body" style="flex:1;overflow:auto;padding:16px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${a("جارٍ قراءة بيانات الجدول...","Loading CSV table...")}</div>
        </div>
      </div>
    `,document.getElementById("csv-download-btn")?.addEventListener("click",()=>pe(t.id));const T=D=>{const M=[];let L=[],C="",N=!1;for(let B=0;B<D.length;B++){const x=D[B],j=D[B+1];N?x==='"'&&j==='"'?(C+='"',B++):x==='"'?N=!1:C+=x:x==='"'?N=!0:x===","?(L.push(C),C=""):x==="\r"&&j===`
`?(L.push(C),M.push(L),L=[],C="",B++):x===`
`||x==="\r"?(L.push(C),M.push(L),L=[],C=""):C+=x}return(C.length||L.length)&&(L.push(C),M.push(L)),M.filter(B=>B.some(x=>x.trim()!==""))};G(ze(t),$.signal,524288).then(({text:D,truncated:M})=>{const L=document.getElementById("csv-viewer-body");if($.signal.aborted||!L||!L.isConnected)return;const C=T(D),N=C.length>500,B=C.slice(0,500),x=M||N;if(!B.length){L.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("ملف CSV فارغ.","CSV file is empty.")}</div>`;return}const j=B[0],Y=B.slice(1);L.innerHTML=`
          ${x?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${a("يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.","Showing first 512 KB / 500 rows for performance.")}</div>`:""}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${j.map(H=>`<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${f(H)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${Y.map(H=>`
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${j.map((J,be)=>`<td style="padding:8px 12px;">${f(H[be]??"")}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}).catch(()=>{const D=document.getElementById("csv-viewer-body");D&&D.isConnected&&(D.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("تعذر قراءة ملف CSV. استخدم زر التنزيل.","Could not load CSV data. Use the Download button.")}</div>`)});return}if(I){Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);padding:10px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};padding:2px 8px;border-radius:6px;font-weight:800;font-size:11px;flex-shrink:0;">${f(i.ext)}</span>
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f(t.originalName)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="text-copy-btn" disabled>${w("copy",13)} ${a("نسخ المحتوى","Copy Text")}</button>
            <button type="button" class="btn btn-primary btn-sm" id="text-download-btn">${w("download",13)} ${a("تنزيل","Download")}</button>
          </div>
        </div>
        <div id="text-viewer-body" style="flex:1;overflow:auto;padding:18px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${a("جارٍ تحميل محتوى الملف...","Loading file content...")}</div>
        </div>
      </div>
    `,document.getElementById("text-download-btn")?.addEventListener("click",()=>pe(t.id)),G(ze(t),$.signal,524288).then(({text:T,truncated:D})=>{const M=document.getElementById("text-viewer-body");if($.signal.aborted||!M||!M.isConnected)return;let L=T;if(n==="json"&&!D)try{L=JSON.stringify(JSON.parse(L),null,2)}catch{}const C=["json","xml","yaml","yml","sql","css","scss","ts","py","ini"].includes(n)?"ltr":"auto";let N="";if(n==="ics"){const x=L.replace(/\r?\n[ \t]/g,""),j=le=>{const At=x.match(new RegExp(`^${le}(?:;[^:]*)?:(.*)$`,"im"));return At?At[1].trim().replace(/\\n/g," ").replace(/\\,/g,","):""},Y=j("SUMMARY"),H=j("DTSTART"),J=j("DTEND"),be=j("LOCATION");(Y||H||be)&&(N=`
              <div style="margin-bottom:14px;padding:12px 14px;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;display:grid;gap:6px;font-size:12px;">
                <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:var(--teal, #0d6269);">${w("calendar",14)} <span>${f(Y||a("حدث تقويم","Calendar Event"))}</span></div>
                ${H?`<div><strong>${a("البداية:","Start:")}</strong> <span dir="ltr">${f(H)}</span>${J?` · <strong>${a("النهاية:","End:")}</strong> <span dir="ltr">${f(J)}</span>`:""}</div>`:""}
                ${be?`<div><strong>${a("الموقع:","Location:")}</strong> ${f(be)}</div>`:""}
              </div>
            `)}M.innerHTML=`
          ${D?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${a("تم اقتطاع العرض عند 512 كيلوبايت للأداء.","Preview truncated at 512 KB for performance.")}</div>`:""}
          ${N}
          <pre dir="${C}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${f(L)}</pre>
        `;const B=document.getElementById("text-copy-btn");B&&(B.disabled=!1,B.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(L),oe(a("تم نسخ محتوى الملف.","Copied text to clipboard."))}catch{}}))}).catch(()=>{const T=document.getElementById("text-viewer-body");T&&T.isConnected&&(T.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("تعذر قراءة محتوى الملف. استخدم زر التنزيل.","Could not load text content. Use the Download button.")}</div>`)});return}if(u||d){if(!S&&(n!=="dxf"||(t.size||0)>15728640)){q({title:t.originalName,subtitle:d?a("نموذج BIM هندسي","BIM Engineering Model"):a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:n==="dxf"?a("حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.","This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive."):a("ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.","Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive."),primaryDownloadLabel:a("تنزيل ملف CAD / BIM","Download CAD / BIM")});return}let T=null;const D=ze(t),M={WALLS:"#4ade80",COLUMNS:"#f87171",AXES:"#38bdf8",DIMS:"#f472b6",DOORS:"#facc15",WINDOWS:"#60a5fa"},L=`
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#38bdf8;">
        <input type="checkbox" id="layer-axes" checked style="cursor:pointer;" /> ${a("المحاور (Axes)","Axes")}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#4ade80;">
        <input type="checkbox" id="layer-columns" checked style="cursor:pointer;" /> ${a("الأعمدة (Columns)","Columns")}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#facc15;">
        <input type="checkbox" id="layer-walls" checked style="cursor:pointer;" /> ${a("الجدران والكمرات (Walls)","Walls")}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#f472b6;">
        <input type="checkbox" id="layer-dims" checked style="cursor:pointer;" /> ${a("الأبعاد (Dimensions)","Dimensions")}
      </label>
    `;Z.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0c1015;user-select:none;">
        <!-- CAD Inspection Top Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(16,20,24,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:20;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 200px;">
            <span style="font-weight:900;color:#0284c7;background:rgba(2,132,199,0.15);padding:3px 8px;border-radius:4px;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">
              ${w("compass",13)} <span>CAD 2D</span>
            </span>
            <span style="font-weight:700;color:#f8fafc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${f(t.originalName)}">${f(t.originalName)}</span>
            <span style="color:#64748b;flex-shrink:0;">•</span>
            <span id="cad-coords" style="font-family:monospace;color:#38bdf8;font-size:11px;flex-shrink:0;">X: 0.00m | Y: 0.00m</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="cad-zoom-in" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${w("plus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-zoom-out" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${w("minus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-reset" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;">⤢ 100%</button>
            <button type="button" class="btn btn-sm" id="cad-download-btn" style="background:#0284c7;border:none;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${w("download",13)} <span>${a("تنزيل DWG / DXF","Download CAD")}</span>
            </button>
          </div>
        </div>

        <!-- Layer Toggles Bar -->
        <div class="cad-layer-bar touch-scroll" style="padding:6px 16px;background:rgba(12,16,21,0.9);border-bottom:1px solid #1e293b;display:flex;align-items:center;gap:12px;font-size:11px;color:#94a3b8;overflow-x:auto;">
          <span style="font-weight:700;color:#cbd5e1;">${a("الطبقات:","Layers:")}</span>
          ${L}
        </div>

        <!-- Interactive 2D Vector CAD Canvas -->
        <div id="cad-canvas-box" style="flex:1;width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;touch-action:none;">
          <canvas id="cad-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      </div>
    `;const C=document.getElementById("cad-canvas"),N=document.getElementById("cad-canvas-box"),B=document.getElementById("cad-coords");if(C&&N){let Yt=function(){const K=Math.min(window.devicePixelRatio||1,2);C.width=N.clientWidth*K,C.height=N.clientHeight*K,we()},we=function(){if(!x||!C.isConnected)return;const K=Math.min(window.devicePixelRatio||1,2),ce=C.width/K,Ke=C.height/K;x.save(),x.scale(K,K),x.clearRect(0,0,ce,Ke),x.fillStyle="#0b1016",x.fillRect(0,0,ce,Ke),x.translate(ce/2+Y,Ke/2+H),x.scale(j,j),x.lineWidth=1/j,x.strokeStyle="rgba(255, 255, 255, 0.04)";for(let O=-400;O<=400;O+=20)x.beginPath(),x.moveTo(O,-300),x.lineTo(O,300),x.stroke();for(let O=-300;O<=300;O+=20)x.beginPath(),x.moveTo(-400,O),x.lineTo(400,O),x.stroke();x.strokeStyle="rgba(2, 132, 199, 0.12)";for(let O=-400;O<=400;O+=100)x.beginPath(),x.moveTo(O,-300),x.lineTo(O,300),x.stroke();for(let O=-300;O<=300;O+=100)x.beginPath(),x.moveTo(-400,O),x.lineTo(400,O),x.stroke();if(T&&T.entities&&T.entities.length>0){const O=new Set;Z.querySelectorAll(".cad-layer-chk:checked").forEach(ee=>O.add(ee.dataset.cadLayer)),T.entities.forEach(ee=>{if(!O.has(ee.layer))return;const Et=M[(ee.layer||"").toUpperCase()]||"#38bdf8";if(ee.type==="LINE"&&Number.isFinite(ee.x1)&&Number.isFinite(ee.y1)&&Number.isFinite(ee.x2)&&Number.isFinite(ee.y2))x.beginPath(),x.moveTo(ee.x1*20,-ee.y1*20),x.lineTo(ee.x2*20,-ee.y2*20),x.strokeStyle=Et,x.lineWidth=Math.max(1,2.5/j),x.stroke();else if(ee.type==="POINT"&&Number.isFinite(ee.x1)&&Number.isFinite(ee.y1)){x.fillStyle=Et,x.strokeStyle="#ffffff",x.lineWidth=1/j;const Me=Math.max(6,12/j);x.fillRect(ee.x1*20-Me/2,-ee.y1*20-Me/2,Me,Me),x.strokeRect(ee.x1*20-Me/2,-ee.y1*20-Me/2,Me,Me)}else if(ee.type==="CIRCLE"&&Number.isFinite(ee.x1)&&Number.isFinite(ee.y1)){const Me=Math.max(1,(Number.isFinite(ee.radius)&&ee.radius>0?ee.radius:1)*20);x.beginPath(),x.arc(ee.x1*20,-ee.y1*20,Me,0,Math.PI*2),x.strokeStyle=Et,x.lineWidth=Math.max(1,2/j),x.stroke()}}),x.restore();return}if(!S){x.restore();return}const De=[{label:"1",x:-240},{label:"2",x:-120},{label:"3",x:0},{label:"4",x:120},{label:"5",x:240}],Ye=[{label:"A",y:-160},{label:"B",y:-60},{label:"C",y:60},{label:"D",y:160}];if(At?.checked&&(x.strokeStyle="rgba(56, 189, 248, 0.55)",x.setLineDash([8/j,4/j,2/j,4/j]),x.lineWidth=1.2/j,De.forEach(O=>{x.beginPath(),x.moveTo(O.x,-210),x.lineTo(O.x,210),x.stroke(),x.setLineDash([]),x.fillStyle="#0284c7",x.beginPath(),x.arc(O.x,-225,12,0,Math.PI*2),x.arc(O.x,225,12,0,Math.PI*2),x.fill(),x.fillStyle="#ffffff",x.font="bold 11px sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText(O.label,O.x,-225),x.fillText(O.label,O.x,225),x.setLineDash([8/j,4/j,2/j,4/j])}),Ye.forEach(O=>{x.beginPath(),x.moveTo(-290,O.y),x.lineTo(290,O.y),x.stroke(),x.setLineDash([]),x.fillStyle="#0284c7",x.beginPath(),x.arc(-305,O.y,12,0,Math.PI*2),x.arc(305,O.y,12,0,Math.PI*2),x.fill(),x.fillStyle="#ffffff",x.font="bold 11px sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText(O.label,-305,O.y),x.fillText(O.label,305,O.y),x.setLineDash([8/j,4/j,2/j,4/j])}),x.setLineDash([])),Jt?.checked&&(x.strokeStyle="#facc15",x.lineWidth=2.5/j,x.strokeRect(-240,-160,480,320),x.strokeRect(-120,-160,240,100),x.strokeRect(-240,60,240,100),x.strokeStyle="#38bdf8",x.strokeRect(120,60,140,100)),Re?.checked&&(x.fillStyle="#4ade80",x.strokeStyle="#ffffff",x.lineWidth=1/j,De.forEach(O=>{Ye.forEach(ee=>{x.fillRect(O.x-9,ee.y-9,18,18),x.strokeRect(O.x-9,ee.y-9,18,18),x.beginPath(),x.moveTo(O.x-9,ee.y-9),x.lineTo(O.x+9,ee.y+9),x.stroke()})})),Kt?.checked){x.strokeStyle="#f472b6",x.fillStyle="#f472b6",x.lineWidth=1.2/j,x.font="bold 10px monospace",x.textAlign="center";for(let O=0;O<De.length-1;O++){const ee=De[O].x,Et=De[O+1].x,Me=(ee+Et)/2;x.beginPath(),x.moveTo(ee,-190),x.lineTo(Et,-190),x.stroke(),x.fillText("6.00m",Me,-196)}}x.restore()};const x=C.getContext("2d");let j=1,Y=0,H=0,J=!1,be=0,le=0;const At=document.getElementById("layer-axes"),Re=document.getElementById("layer-columns"),Jt=document.getElementById("layer-walls"),Kt=document.getElementById("layer-dims");D&&typeof window<"u"&&window.fetch&&fetch(D,{...D.includes("/api/")?{credentials:"include"}:{},signal:$.signal}).then(K=>K.ok?K.text():"").then(K=>{if(!($.signal.aborted||!C.isConnected)){if(K&&!K.startsWith("AutoCAD Binary DXF")&&(K.includes("SECTION")||K.includes("ENTITIES"))){const ce=Ha(K);if(ce&&ce.entities&&ce.entities.length>0){T=ce;const Ke=Z.querySelector(".cad-layer-bar");Ke&&(Ke.innerHTML=`<span style="font-weight:700;color:#cbd5e1;">${a("الطبقات:","Layers:")}</span>`+ce.layers.map((De,Ye)=>`
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${M[De.toUpperCase()]||`hsl(${Ye*75%360}, 85%, 65%)`};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${f(De)}" checked style="cursor:pointer;" /> ${f(De)}
                        </label>
                      `).join(""),Ke.querySelectorAll(".cad-layer-chk").forEach(De=>De.addEventListener("change",we))),we();return}}S||q({title:t.originalName,subtitle:a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:a("تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.","This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive."),primaryDownloadLabel:a("تنزيل ملف CAD","Download CAD")})}}).catch(()=>{!$.signal.aborted&&!S&&q({title:t.originalName,subtitle:a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:a("تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.","Could not fetch DXF data for inline preview. You can download the file directly."),primaryDownloadLabel:a("تنزيل ملف CAD","Download CAD")})});const Ie=setTimeout(Yt,50);window.addEventListener("resize",Yt),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>{clearTimeout(Ie),window.removeEventListener("resize",Yt)}),Z.querySelectorAll(".cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims").forEach(K=>{K?.addEventListener("change",we)});const V=new Map;let ie=0,_e=1;document.getElementById("cad-zoom-in")?.addEventListener("click",()=>{j=Math.min(4,j*1.25),we()}),document.getElementById("cad-zoom-out")?.addEventListener("click",()=>{j=Math.max(.3,j*.8),we()}),document.getElementById("cad-reset")?.addEventListener("click",()=>{j=1,Y=0,H=0,we()}),N.addEventListener("wheel",K=>{K.preventDefault();const ce=K.deltaY<0?1.15:.87;j=Math.max(.3,Math.min(4,j*ce)),we()},{passive:!1}),N.addEventListener("pointerdown",K=>{V.set(K.pointerId,{x:K.clientX,y:K.clientY});try{N.setPointerCapture(K.pointerId)}catch{}if(V.size===2){const ce=Array.from(V.values());ie=Math.hypot(ce[0].x-ce[1].x,ce[0].y-ce[1].y)||1,_e=j,J=!1}else J=!0,be=K.clientX-Y,le=K.clientY-H,N.style.cursor="grabbing"}),N.addEventListener("pointermove",K=>{V.has(K.pointerId)&&V.set(K.pointerId,{x:K.clientX,y:K.clientY});const ce=N.getBoundingClientRect(),Ke=((K.clientX-ce.left-ce.width/2-Y)/j/20).toFixed(2),De=((K.clientY-ce.top-ce.height/2-H)/j/20).toFixed(2);if(B&&(B.textContent=`X: ${Ke}m | Y: ${De}m`),V.size===2){const Ye=Array.from(V.values()),O=Math.hypot(Ye[0].x-Ye[1].x,Ye[0].y-Ye[1].y);ie>0&&O>0&&(j=Math.max(.3,Math.min(4,_e*(O/ie))),we());return}J&&(Y=K.clientX-be,H=K.clientY-le,we())});const na=K=>{V.delete(K.pointerId),V.size<2&&(ie=0),J=!1,N.style.cursor="crosshair"};N.addEventListener("pointerup",na),N.addEventListener("pointercancel",na)}document.getElementById("cad-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(b){let L=function(){const C=T[D],N=M.toLowerCase().trim(),B=C.rows.filter(J=>N?J.code.toLowerCase().includes(N)||J.desc.toLowerCase().includes(N)||J.unit.toLowerCase().includes(N):!0),x=B.reduce((J,be)=>J+be.total,0),j=document.getElementById("excel-interactive-table-body"),Y=document.getElementById("excel-sheet-subtotal"),H=document.getElementById("excel-filtered-count");H&&(H.textContent=`${B.length} ${a("بند","items")}`),Y&&(Y.textContent=`${x.toLocaleString()} ${a("ر.س","SAR")}`),j&&(j.innerHTML=B.map(J=>`
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${f(J.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${f(J.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${f(J.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${J.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${J.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${J.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${w("check",11)} ${a("معتمد","Approved")}</span>
            </td>
          </tr>
        `).join(""))};if(!S){q({title:t.originalName,subtitle:a("جدول بيانات Microsoft Excel","Microsoft Excel Spreadsheet"),headerBg:"#107c41",badgeText:"XLSX",noteText:a("ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.","Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked."),primaryDownloadLabel:a("تنزيل ملف Excel","Download Spreadsheet")});return}const T=[{id:"structural",title:a("أعمال الهيكل الإنشائي والعظم","Structural & Concrete Works"),rows:[{code:"01.01",desc:a("حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس","Excavation & site prep to foundation depth"),unit:"م3",qty:1200,rate:45,total:54e3,status:"approved"},{code:"01.02",desc:a("خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد","Plain blinding concrete C20 (100mm) under footings"),unit:"م3",qty:180,rate:280,total:50400,status:"approved"},{code:"01.03",desc:a("خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات","Reinforced concrete C35 SRC for footings and column necks"),unit:"م3",qty:420,rate:390,total:163800,status:"approved"},{code:"01.04",desc:a("حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)","Deformed high-strength rebar Grade 60 (ASTM A615)"),unit:"طن",qty:48,rate:3250,total:156e3,status:"approved"},{code:"01.05",desc:a("خرسانة مسلحة للأعمدة والجدران الاستنادية C40","Reinforced concrete C40 for columns and retaining walls"),unit:"م3",qty:260,rate:420,total:109200,status:"approved"},{code:"01.06",desc:a("عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم","Waterproofing bituminous primer + 4mm modified bitumen membrane"),unit:"م2",qty:850,rate:65,total:55250,status:"approved"},{code:"01.07",desc:a("أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة","Hollow-block and flat slab concrete with drop beams"),unit:"م3",qty:520,rate:410,total:213200,status:"approved"}]},{id:"finishes",title:a("التشطيبات المعمارية الفاخرة","Architectural Finishes"),rows:[{code:"02.01",desc:a("تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية","Italian Travertine stone cladding for exterior facades"),unit:"م2",qty:640,rate:480,total:307200,status:"approved"},{code:"02.02",desc:a("واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco","Double-glazed thermally broken curtain walls (Schüco profile)"),unit:"م2",qty:220,rate:1150,total:253e3,status:"approved"},{code:"02.03",desc:a("أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية","Statuario Italian marble flooring for main majlis & halls"),unit:"م2",qty:380,rate:620,total:235600,status:"approved"},{code:"02.04",desc:a("أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية","Moisture-resistant gypsum ceilings with magnetic track lighting"),unit:"م2",qty:580,rate:195,total:113100,status:"approved"},{code:"02.05",desc:a("أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية","Natural walnut flush doors (3.2m height) with concealed hinges"),unit:"عدد",qty:18,rate:4800,total:86400,status:"approved"},{code:"02.06",desc:a("دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات","Luxury decorative microcement internal wall finishes"),unit:"م2",qty:1200,rate:85,total:102e3,status:"approved"}]},{id:"mep",title:a("الأنظمة الكهروميكانيكية والتكييف","MEP & HVAC Systems"),rows:[{code:"03.01",desc:a("نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي","Inverter VRF central concealed AC system with smart zone thermostats"),unit:"نظام",qty:1,rate:28e4,total:28e4,status:"approved"},{code:"03.02",desc:a("شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت","Acoustic PPR plumbing & drainage networks with booster pumps"),unit:"مقطوعية",qty:1,rate:95e3,total:95e3,status:"approved"},{code:"03.03",desc:a("نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX","KNX Smart Home automation for lighting, climate and shading"),unit:"نظام",qty:1,rate:145e3,total:145e3,status:"approved"},{code:"03.04",desc:a("لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك","Schneider Electric main electrical distribution boards & RCBOs"),unit:"لوحة",qty:6,rate:14e3,total:84e3,status:"approved"},{code:"03.05",desc:a("أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة","Advanced addressable fire alarm, smoke detectors & clean agent extinguishers"),unit:"نظام",qty:1,rate:48e3,total:48e3,status:"approved"}]}];let D=0,M="";Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <!-- Excel Green Header -->
        <div style="background:#107c41;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 8px rgba(16,124,65,0.25);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#107c41;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">X</div>
            <div>
              <div style="font-weight:800;font-size:14px;letter-spacing:-0.2px;">${f(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Excel Spreadsheet • ${a("جداول حساب الكميات والمقايسة المعتمدة","Approved Bill of Quantities")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="excel-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${w("printer",13)} ${a("طباعة المقايسة","Print BOQ")}
            </button>
            <button type="button" class="btn btn-sm" id="excel-direct-download" style="background:#ffffff;color:#107c41;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${w("download",13)} ${a("تنزيل ملف XLSX الأصلي","Download XLSX")}
            </button>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;">
          <!-- Sheet Tabs -->
          <div style="display:flex;align-items:center;gap:6px;overflow-x:auto;" class="touch-scroll">
            ${T.map((C,N)=>`
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${N}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${N===0?"#107c41":"var(--line, #e2e8f0)"};background:${N===0?"#107c41":"var(--surface, #ffffff)"};color:${N===0?"#ffffff":"var(--ink, #0f172a)"};white-space:nowrap;transition:all 0.15s ease;">
                ${f(C.title)}
              </button>
            `).join("")}
          </div>

          <!-- Live Search Input -->
          <div style="position:relative;min-width:240px;flex:1;max-width:360px;">
            <input 
              type="search" 
              id="excel-live-search" 
              placeholder="${a("بحث في بنود جدول الكميات...","Search BOQ items...")}" 
              style="width:100%;padding:7px 12px;font-size:12px;border:1px solid var(--line, #e2e8f0);border-radius:8px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);outline:none;box-sizing:border-box;"
            />
          </div>
        </div>

        <!-- Spreadsheet Grid Container -->
        <div style="flex:1;overflow:auto;position:relative;" class="touch-scroll doc-custom-scrollbar">
          <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:start;">
            <thead style="position:sticky;top:0;background:var(--surface-soft, #f1f5f9);z-index:5;border-bottom:2px solid var(--line, #cbd5e1);color:var(--ink, #0f172a);font-weight:800;">
              <tr>
                <th style="padding:10px 14px;text-align:start;white-space:nowrap;">${a("رقم البند","Item #")}</th>
                <th style="padding:10px 14px;text-align:start;">${a("التوصيف والمواصفات الهندسية","Description & Engineering Specs")}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${a("الوحدة","Unit")}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${a("الكمية","Qty")}</th>
                <th style="padding:10px 14px;text-align:end;white-space:nowrap;">${a("السعر الفردي (ر.س)","Rate (SAR)")}</th>
                <th style="padding:10px 14px;text-align:end;white-space:nowrap;">${a("الإجمالي (ر.س)","Total (SAR)")}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${a("الحالة","Status")}</th>
              </tr>
            </thead>
            <tbody id="excel-interactive-table-body">
              <!-- Rendered dynamically -->
            </tbody>
          </table>
        </div>

        <!-- Spreadsheet Footer Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 20px;background:var(--surface-soft, #f8fafc);border-top:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;font-size:12px;">
          <div style="display:flex;align-items:center;gap:10px;color:var(--ink-soft, #475569);font-weight:700;">
            <span id="excel-filtered-count">0 بند</span>
            <span>•</span>
            <span>${a("العملة: ريال سعودي (SAR)","Currency: Saudi Riyal (SAR)")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-weight:700;color:var(--ink-soft, #475569);">${a("إجمالي القسم المحدد:","Subtotal:")}</span>
            <span id="excel-sheet-subtotal" style="font-size:15px;font-weight:900;color:#107c41;font-family:monospace;">0 ر.س</span>
          </div>
        </div>
      </div>
    `,L(),document.querySelectorAll(".excel-sheet-tab-btn").forEach(C=>{C.addEventListener("click",()=>{D=parseInt(C.dataset.sheetIdx,10)||0,document.querySelectorAll(".excel-sheet-tab-btn").forEach((N,B)=>{B===D?(N.style.background="#107c41",N.style.borderColor="#107c41",N.style.color="#ffffff"):(N.style.background="var(--surface, #ffffff)",N.style.borderColor="var(--line, #e2e8f0)",N.style.color="var(--ink, #0f172a)")}),L()})}),document.getElementById("excel-live-search")?.addEventListener("input",C=>{M=C.target.value||"",L()}),document.getElementById("excel-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("excel-direct-download")?.addEventListener("click",()=>pe(t.id));return}if(k){if(!S){q({title:t.originalName,subtitle:a("مستند Microsoft Word","Microsoft Word Document"),headerBg:"#2b579a",badgeText:"DOCX",noteText:a("مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.","Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text."),primaryDownloadLabel:a("تنزيل مستند Word","Download Word File")});return}Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#1e242c;overflow:hidden;">
        <!-- Word Header -->
        <div style="background:#2b579a;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(43,87,154,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#2b579a;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">W</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${f(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Word Document • ${a("دفاتر الشروط والمواصفات الفنية المعتمدة","Approved Technical Specifications Document")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="word-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${w("printer",13)} ${a("طباعة الوثيقة","Print Specs")}
            </button>
            <button type="button" class="btn btn-sm" id="word-download-btn" style="background:#ffffff;color:#2b579a;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${w("download",13)} ${a("تنزيل DOCX الأصلي","Download DOCX")}
            </button>
          </div>
        </div>

        <!-- Section Navigation Chips -->
        <div style="padding:8px 18px;background:rgba(15,23,42,0.9);border-bottom:1px solid #334155;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
          <span style="font-size:11px;color:#94a3b8;font-weight:700;white-space:nowrap;">${a("فهرس البنود:","Index:")}</span>
          <a href="#spec-sec-1" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">1. ${a("الاشتراطات العامة","General")}</a>
          <a href="#spec-sec-2" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">2. ${a("الخرسانة والحديد","Structural")}</a>
          <a href="#spec-sec-3" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">3. ${a("العوازل والواجهات","Insulation & Facades")}</a>
          <a href="#spec-sec-4" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">4. ${a("كود البناء SBC","SBC Codes")}</a>
        </div>

        <!-- Executive Document Body (A4 styled layout) -->
        <div style="flex:1;overflow-y:auto;padding:24px 16px;display:flex;justify-content:center;background:#0d1117;" class="touch-scroll doc-custom-scrollbar">
          <div style="width:100%;max-width:880px;background:#ffffff;color:#0f172a;border-radius:12px;box-shadow:0 15px 40px rgba(0,0,0,0.5);padding:clamp(20px, 4vw, 48px);box-sizing:border-box;font-family:system-ui, -apple-system, sans-serif;line-height:1.7;">
            
            <!-- Document Formal Letterhead -->
            <div style="border-bottom:2px solid #2b579a;padding-bottom:18px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
              <div>
                <h1 style="margin:0 0 6px;font-size:22px;color:#2b579a;font-weight:900;">DARC DESIGN TEAM</h1>
                <p style="margin:0;font-size:13px;color:#64748b;font-weight:700;">${a("قسم إدارة الجودة والمواصفات الهندسية التنفيذية","Engineering Quality & Technical Specifications Division")}</p>
              </div>
              <div style="text-align:end;font-size:11px;color:#64748b;">
                <div><strong>${a("رقم الوثيقة:","Doc Code:")}</strong> SPEC-2026-VILLA-01-REV03</div>
                <div><strong>${a("تاريخ الاعتماد:","Date:")}</strong> 2026-11-01</div>
                <div><span class="status-badge approved" style="font-size:10px;display:inline-flex;align-items:center;gap:4px;margin-top:4px;">${w("check",11)} ${a("معتمد للتنفيذ","Approved for Construction")}</span></div>
              </div>
            </div>

            <!-- Title -->
            <div style="background:#f1f5f9;border-inline-start:4px solid #2b579a;padding:14px 18px;margin-bottom:30px;border-radius:4px;">
              <h2 style="margin:0 0 4px;font-size:17px;font-weight:900;color:#0f172a;">${a("دفتر المواصفات الفنية العامة والخاصة لمشروع فيلا النخيل السكنية","General & Particular Technical Specifications for Palm Villa Project")}</h2>
              <p style="margin:0;font-size:12px;color:#475569;">${a("مطابقة للمخططات المعمارية والإنشائية المعتمدة وكود البناء السعودي (SBC)","Compliant with Approved Drawings and the Saudi Building Code (SBC)")}</p>
            </div>

            <!-- Section 1 -->
            <section id="spec-sec-1" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">1. ${a("الاشتراطات العامة وضبط الجودة بالموقع","1. General Requirements & Site Quality Control")}</h3>
              <p style="font-size:13px;color:#334155;margin:0 0 10px;">
                ${a("يلتزم المقاول المنفذ بالتقيد التام بجميع المخططات المعتمدة الصادرة عن استشاري المشروع (DARC Design Team). لا يُسمح بإجراء أي تعديل أو استبدال في المواد أو الأبعاد دون الحصول على اعتماد خطي مسبق (RFI / Material Approval Request).","The contractor shall strictly adhere to all approved drawings issued by the consultant (DARC Design Team). No modifications or substitutions shall be executed without prior written approval.")}
              </p>
              <ul style="font-size:13px;color:#334155;padding-inline-start:20px;margin:0;">
                <li>${a("تقديم عينات المواد والتشطيبات للاستشاري قبل التوريد بمدة لا تقل عن 15 يوماً.","Submit material samples at least 15 days prior to site delivery.")}</li>
                <li>${a("توثيق جميع مراحل الصب والتأسيس بتقرير مصور واختبارات مختبر معتمد.","Document all concrete pours with certified third-party lab testing.")}</li>
              </ul>
            </section>

            <!-- Section 2 -->
            <section id="spec-sec-2" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">2. ${a("مواصفات الأعمال الخرسانية وحديد التسليح","2. Concrete & Structural Steel Specifications")}</h3>
              <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:14px;border:1px solid #cbd5e1;">
                <thead>
                  <tr style="background:#f8fafc;color:#0f172a;">
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:start;">${a("العنصر الإنشائي","Structural Element")}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${a("رتبة الخرسانة (f’c)","Concrete Grade")}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${a("نوع الإسمنت","Cement Type")}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${a("هبوط الخرسانة (Slump)","Slump Test")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${a("القواعد والرقاب والميد","Footings & Grade Beams")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;font-weight:800;color:#2b579a;">C35 (35 MPa)</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${a("مقاوم للأملاح Type V","Sulfate Resistant")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">120 ± 25 mm</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${a("الأعمدة والأسقف والكمرات","Columns & Slabs")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;font-weight:800;color:#2b579a;">C40 (40 MPa)</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${a("بورتلاندي عادي Type I","Ordinary Portland")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">140 ± 25 mm</td>
                  </tr>
                </tbody>
              </table>
              <p style="font-size:12px;color:#475569;margin:0;">
                ${a("حديد التسليح: مطابق للمواصفة ASTM A615 Grade 60 بحد خضوع لا يقل عن 420 ميجاباسكال، مع حماية أطراف التشريك والربط بسلك مجلفن نمرة 18.","Reinforcing steel: Conforming to ASTM A615 Grade 60 with yield strength not less than 420 MPa.")}
              </p>
            </section>

            <!-- Section 3 -->
            <section id="spec-sec-3" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">3. ${a("أنظمة العزل والكسوات المعمارية والواجهات","3. Insulation, Facades & Cladding")}</h3>
              <p style="font-size:13px;color:#334155;margin:0 0 10px;">
                ${a("تُنفذ العوازل المائية للأسطح بنظام الممبرين المزدوج (Dual Layer 4mm SBS Membrane) مع ضمان لا يقل عن 10 سنوات، وتُعزل الجدران الخارجية بألواح بوليسترين مبثوق XPS سمك 75مم لتحقيق معامل انتقال حراري U-value مطابق لمعايير المركز السعودي لكفاءة الطاقة (SEEC).","Waterproofing for roof slabs shall be executed with dual 4mm SBS modified membrane carrying a 10-year warranty. External walls insulated with 75mm XPS.")}
              </p>
            </section>

            <!-- Section 4 -->
            <section id="spec-sec-4">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">4. ${a("الالتزام بكود البناء السعودي (SBC)","4. Compliance with Saudi Building Code")}</h3>
              <p style="font-size:13px;color:#334155;margin:0;">
                ${a("تمت صياغة واعتماد هذه المواصفات لتتوافق بشكل كامل مع اشتراطات SBC 201 (المعماري)، SBC 304 (الخرساني)، SBC 601 (كفاءة الطاقة)، و SBC 801 (الحماية من الحريق).","These specifications comply fully with SBC 201 (Architectural), SBC 304 (Structural Concrete), SBC 601 (Energy), and SBC 801 (Fire Protection).")}
              </p>
            </section>
          </div>
        </div>
      </div>
    `,document.getElementById("word-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("word-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(h){let M=function(){const j=T[D],Y=document.getElementById("ppt-slide-canvas-viewport"),H=document.getElementById("ppt-slide-counter"),J=document.getElementById("ppt-slide-dots-container");H&&(H.textContent=`${a("شريحة","Slide")} ${D+1} / ${T.length}`),J&&(J.innerHTML=T.map((be,le)=>`
          <button type="button" class="ppt-dot" data-dot-idx="${le}" style="width:${le===D?"24px":"8px"};height:8px;border-radius:4px;border:none;background:${le===D?"#d24726":"rgba(255,255,255,0.3)"};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${a("انتقال للشريحة","Go to slide")} ${le+1}"></button>
        `).join(""),J.querySelectorAll(".ppt-dot").forEach(be=>{be.addEventListener("click",()=>{D=parseInt(be.dataset.dotIdx,10)||0,M()})})),Y&&(Y.style.backgroundColor=j.theme,Y.innerHTML=j.html,document.getElementById("ppt-slide-download-btn")?.addEventListener("click",()=>pe(t.id)))};if(!S){q({title:t.originalName,subtitle:a("عرض تقديمي PowerPoint","Microsoft PowerPoint Presentation"),headerBg:"#d24726",badgeText:"PPTX",noteText:a("العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.","Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview."),primaryDownloadLabel:a("تنزيل العرض التقديمي","Download Presentation")});return}const T=[{number:1,title:a("فلسفة التصميم والمفهوم المعماري","Design Philosophy & Architectural Concept"),subtitle:a("فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase","Palm Villa Luxury Residence — Concept Deliverables"),theme:"#090d13",accent:"#d24726",html:`
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(16px, 4vw, 40px);box-sizing:border-box;">
            <span style="font-size:12px;font-weight:900;color:#d24726;background:rgba(210,71,38,0.18);padding:4px 14px;border-radius:20px;letter-spacing:1px;margin-bottom:16px;">
              DARC ARCHITECTURAL PORTFOLIO 2026
            </span>
            <h1 style="font-size:clamp(22px, 4vw, 38px);font-weight:900;color:#ffffff;margin:0 0 12px;line-height:1.2;">
              PALM VILLA LUXURY CONCEPT
            </h1>
            <p style="font-size:clamp(13px, 1.8vw, 16px);color:#94a3b8;max-width:620px;line-height:1.6;margin:0 0 24px;">
              ${a("دمج العمارة النجدية المعاصرة بالخطوط الهندسية الحديثة، مع تعزيز الانفتاح البصري والخصوصية العائلية المطلقة.","Seamless blend of contemporary regional architecture and modern minimalism, maximizing indoor-outdoor spatial harmony.")}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;font-size:12px;color:#cbd5e1;">
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${w("pin",12)} ${a("الرياض / نخلة جميرا","Riyadh / Palm Jumeirah")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${w("compass",12)} ${a("المساحة المبنية: 1,450 م2","BUA: 1,450 sqm")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${w("building",12)} ${a("الإصدار: Rev 03","Revision: Rev 03")}</span>
            </div>
          </div>
        `},{number:2,title:a("دراسة الكتلة والتوجيه البيئي","Massing & Solar Shading Analysis"),subtitle:a("تحليل مسار الشمس وحركة الرياح لتخفيض الأحمال الحرارية بنسبة 35%","Solar path & wind direction study yielding 35% thermal load reduction"),theme:"#0d1117",accent:"#0284c7",html:`
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#0284c7;font-weight:800;font-size:12px;text-transform:uppercase;">Analysis & Simulation</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${a("دراسة التوجيه ومسار الإشعاع الشمسي","Microclimate & Solar Shading Analysis")}</h2>
              <p style="color:#94a3b8;font-size:13px;line-height:1.7;margin:0 0 16px;">
                ${a("تم توجيه الفتحات الزجاجية الكبرى نحو الشمال والشمال الشرقي، مع استخدام كواسر شمسية عمودية (Vertical Louvers) في الواجهات الغربية والجنوبية لتجنب وهج الشمس المباشر.","Primary fenestrations oriented towards North and Northeast, complemented by motorized architectural louvers on the West elevation to mitigate solar heat gain.")}
              </p>
              <div style="display:grid;gap:8px;font-size:12px;">
                <div style="background:rgba(2,132,199,0.1);border-inline-start:3px solid #0284c7;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-info">${w("zap",14)}</span> ${a("توفير سنوي مقدر بنسبة 32% في استهلاك طاقة التكييف.","32% estimated annual HVAC cooling load reduction.")}</div>
                <div style="background:rgba(16,185,129,0.1);border-inline-start:3px solid #10b981;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-success">${w("leaf",14)}</span> ${a("استغلال الإضاءة الطبيعية لتقليل الاعتماد على الإنارة الاصطناعية النهارية.","Optimal daylight autonomy across all active family spaces.")}</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px dashed #334155;border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#f59e0b;display:flex;justify-content:center;">${w("sun",44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${a("توزيع الإشعاع الشمسي المباشر","Direct Radiation Spectrum")}</h4>
              <p style="color:#64748b;font-size:11px;margin:0;">SBC 601 Certified Passive Thermal Envelope</p>
            </div>
          </div>
        `},{number:3,title:a("المخطط التوجيهي والفصل الحركي","Zoning & Circulation Flow"),subtitle:a("التدرج من الفضاءات العامة إلى غرف النوم العائلية الخاصة","Public hospitality zones to private family living quarters"),theme:"#090d13",accent:"#10b981",html:`
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#10b981;font-weight:800;font-size:12px;">Spatial Hierarchy</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${a("التوزيع الفضائي والتدرج الوظيفي","Spatial Flow & Privacy Gradients")}</h2>
              <ul style="color:#cbd5e1;font-size:13px;line-height:1.8;padding-inline-start:20px;margin:0;">
                <li><strong>${a("الجناح الرسمي (Ground Floor Majlis):","Formal Majlis:")}</strong> ${a("مدخل مستقل، بهو استقبال واسع، دورات مياه وصالة طعام فاخرة.","Dedicated guest entrance, expansive atrium, and luxury formal dining.")}</li>
                <li><strong>${a("قلب الفيلا (Central Family Living):","Family Heart:")}</strong> ${a("صالة عائلية بارتفاع مزدوج (Double Height) مطلة على الحديقة والمسبح.","Double-height living space with panoramic glazed connection to pool.")}</li>
                <li><strong>${a("الجناح الخاص (First Floor Suites):","Private Suites:")}</strong> ${a("4 أجنحة نوم ماستر مع تراسات معلقة وغرفة معيشة خاصة.","4 Master bedroom suites with cantilevered balconies.")}</li>
              </ul>
            </div>
            <div style="background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.25);border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#10b981;display:flex;justify-content:center;">${w("building",44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${a("مخطط الحركة والخصوصية التامة","Circulation & Privacy Blueprint")}</h4>
              <p style="color:#94a3b8;font-size:12px;margin:0;">${a("فصل تام لحركة الضيوف عن خصوصية أهل المنزل.","Zero visual overlap between guest circulation and family quarters.")}</p>
            </div>
          </div>
        `},{number:4,title:a("لوحة المواد والكسوات المعمارية","Materiality & Texture Palette"),subtitle:a("حجر ترافنتينو، خشب تيرموود معالج، زجاج عاكس وألمنيوم برونزي","Travertine stone, thermo-treated oak, bronze anodized aluminum"),theme:"#0c1015",accent:"#f59e0b",html:`
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:0 0 20px;font-weight:900;">${a("لوحة المواد والتشطيبات الفاخرة المعتمدة","Curated Architectural Material Board")}</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;">
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#e2d9cc;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${a("حجر ترافنتينو بيج روماني","Roman Travertine")}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${a("ملمس طبيعي معالج للواجهات الخارجية وممرات المدخل.","Honed unfilled finish for primary exterior facades.")}</p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#654321;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${a("خشب تيرموود معالج بالحرارة","Thermo-Wood Slats")}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${a("مقاوم للعوامل الجوية والحرارة العالية مع كواسر شمسية.","Weather-resistant acoustic external louvers.")}</p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#38bdf8;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${a("زجاج Low-E مزدوج العزل","Low-E Performance Glass")}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${a("عزل صوتي 42dB مع نفاذية ضوء ممتازة وعزل حراري.","U-value: 1.1 W/m²K, 42dB acoustic isolation.")}</p>
              </div>
            </div>
          </div>
        `},{number:5,title:a("الابتكار الإنشائي والحلول الهندسية","Structural Innovation & Cantilevers"),subtitle:a("أطراف معلقة (Cantilevers) بطول 4.20م مع بلاطات لاكمرية مسبقة الإجهاد","Post-tensioned 4.2m cantilevers creating column-free covered terraces"),theme:"#090d13",accent:"#8b5cf6",html:`
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#8b5cf6;font-weight:800;font-size:12px;">Structural Feasibility</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${a("الحلول الإنشائية للأسقف الطائرة","Post-Tensioned Cantilevered Structure")}</h2>
              <p style="color:#94a3b8;font-size:13px;line-height:1.7;margin:0 0 16px;">
                ${a("استخدام كمرات مدفونة بنظام الكابلات مسبقة الإجهاد (Post-Tension) لإلغاء أي أعمدة في منطقة المسبح والجلسة الخارجية المفتوحة، مما يمنح إطلالة بانورامية كاملة بدون عوائق بصرية.","Integration of post-tensioned embedded transfer girders enables a 4.2m column-free overhang across the poolside terrace for uninterrupted panoramic outdoor living.")}
              </p>
            </div>
            <div style="background:rgba(139,92,246,0.06);border:1px solid rgba(139,92,246,0.25);border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#8b5cf6;display:flex;justify-content:center;">${w("construction",44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${a("بروز حر بطول 4.20م بدون أعمدة","4.20m Column-Free Overhang")}</h4>
              <p style="color:#94a3b8;font-size:12px;margin:0;">${a("التحقق الإنشائي وفق كود SBC 304","SBC 304 Reinforced Concrete Verification")}</p>
            </div>
          </div>
        `},{number:6,title:a("السيناريوهات الليلية وتصميم الإنارة","Nightscape & Lighting Symphony"),subtitle:a("درجات حرارة لونية دافئة (2700K - 3000K) مع إنارة جدارية مخفية","Warm 2700K-3000K indirect wash lighting emphasizing facade depth"),theme:"#070a0f",accent:"#f43f5e",html:`
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(16px, 4vw, 40px);box-sizing:border-box;">
            <span style="color:#f43f5e;font-weight:800;font-size:12px;margin-bottom:12px;">Illumination Design</span>
            <h2 style="color:#ffffff;font-size:clamp(20px, 3vw, 30px);font-weight:900;margin:0 0 16px;">${a("الرؤية الليلية وتوزيع الإنارة المعمارية","Architectural Nightscape & Facade Lighting")}</h2>
            <p style="color:#94a3b8;font-size:14px;max-width:620px;line-height:1.7;margin:0 0 24px;">
              ${a("تم تصميم الإنارة المعمارية لتعزيز بروز كتل الحجر والخشب ليلاً بدون أي تلوث ضوئي، مع تخصيص مسارات إنارة أرضية خفية حول المسبح والحدائق العلوية.","Indirect warm linear wash illumination elevates natural textures, while shielded low-glare ground fixtures define evening circulation.")}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn btn-primary" id="ppt-slide-download-btn" style="background:#d24726;border:none;padding:10px 22px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${w("download",14)} ${a("تنزيل العرض التقديمي الكامل (PPTX)","Download Complete Presentation (PPTX)")}
              </button>
            </div>
          </div>
        `}];let D=0;Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d13;color:#f0f6fc;overflow:hidden;user-select:none;">
        <!-- PPT Header -->
        <div style="background:#d24726;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(210,71,38,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d24726;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">P</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${f(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft PowerPoint Presentation • ${a("عرض المفهوم المعماري الأولي","Concept Design Presentation Deck")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${a("شريحة","Slide")} 1 / ${T.length}</span>
            <button type="button" class="btn btn-sm" id="ppt-download-btn" style="background:#ffffff;color:#d24726;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${w("download",13)} ${a("تنزيل PPTX الأصلي","Download PPTX")}
            </button>
          </div>
        </div>

        <!-- Slide Display Viewport with Touch Navigation -->
        <div style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;" id="ppt-touch-wrapper">
          <!-- Slide Canvas -->
          <div id="ppt-slide-canvas-viewport" style="width:100%;height:100%;overflow:hidden;transition:background-color 0.3s ease;">
            <!-- Slide Injected Here -->
          </div>

          <!-- Prev/Next Overlay Buttons (Apple HIG touch friendly >= 48px) -->
          <button type="button" id="ppt-prev-btn" style="position:absolute;inset-inline-start:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${a("الشريحة السابقة","Previous Slide")}">
            ${s.lang==="ar"?"›":"‹"}
          </button>
          <button type="button" id="ppt-next-btn" style="position:absolute;inset-inline-end:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${a("الشريحة التالية","Next Slide")}">
            ${s.lang==="ar"?"‹":"›"}
          </button>
        </div>

        <!-- Bottom Controls & Dots Indicator -->
        <div style="padding:10px 18px;background:rgba(10,14,20,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div id="ppt-slide-dots-container" style="display:flex;align-items:center;gap:6px;">
            <!-- Dots injected dynamically -->
          </div>
          <div style="font-size:11px;color:#94a3b8;">
            ${a("استخدم الأسهم ‹ › أو اسحب الشاشة للتنقل بين الشرائح","Use ‹ › arrows or touch swipe to navigate slides")}
          </div>
        </div>
      </div>
    `,M();const L=()=>{D=(D+1)%T.length,M()},C=()=>{D=(D-1+T.length)%T.length,M()};document.getElementById("ppt-next-btn")?.addEventListener("click",L),document.getElementById("ppt-prev-btn")?.addEventListener("click",C);const N=()=>s.lang==="ar"||typeof document<"u"&&document.documentElement?.dir==="rtl",B=j=>{const Y=N();j.key==="ArrowRight"?Y?C():L():j.key==="ArrowLeft"?Y?L():C():j.key==="ArrowDown"?L():j.key==="ArrowUp"&&C()};window.addEventListener("keydown",B),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>window.removeEventListener("keydown",B));const x=document.getElementById("ppt-touch-wrapper");if(x){let j=0;x.addEventListener("touchstart",Y=>{j=Y.changedTouches[0].screenX},{passive:!0}),x.addEventListener("touchend",Y=>{const H=Y.changedTouches[0].screenX-j;if(Math.abs(H)>40){const J=N();H<0?J?C():L():J?L():C()}},{passive:!0})}document.getElementById("ppt-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(g){Z.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink);overflow:hidden;">
        <!-- Zip Header -->
        <div style="background:#d97706;color:#ffffff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d97706;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">${w("package",18)}</div>
            <div>
              <div style="font-weight:800;font-size:15px;">${f(t.originalName)}</div>
              <div style="font-size:12px;opacity:0.9;">Archive Deliverable Package • ${c}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="zip-download-btn" style="background:#ffffff;color:#d97706;border:none;padding:6px 16px;border-radius:6px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${w("download",13)} ${a("تنزيل كامل الحزمة المضغوطة","Download Full Archive")}
          </button>
        </div>

        <!-- Archive Workspace Viewport -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;">
          <div style="max-width:540px;">
            <div style="margin-bottom:16px;color:#d97706;display:flex;justify-content:center;">${w("package",48)}</div>
            <h3 style="color:var(--ink);font-size:18px;font-weight:800;margin:0 0 8px 0;">${f(t.originalName)}</h3>
            <p style="color:var(--ink-soft);font-size:13px;line-height:1.6;margin:0 0 24px 0;">
              ${a("ملف أرشيف مضغوط حقيقي معتمد. يحتوي على كامل مخرجات المشروع الهندسية جاهزة للتنزيل وفك الضغط.","Authentic archive deliverable. Ready for direct binary download and local extraction.")}
            </p>
            <button type="button" class="btn btn-primary" id="zip-cta-download" style="padding:10px 22px;border-radius:8px;font-weight:800;background:#d97706;color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              ${w("download",14)} ${a("تنزيل الحزمة المضغوطة الآن","Download Archive Now")} (${c})
            </button>
          </div>
        </div>
      </div>
    `,document.getElementById("zip-download-btn")?.addEventListener("click",()=>pe(t.id)),document.getElementById("zip-cta-download")?.addEventListener("click",()=>pe(t.id));return}Z.innerHTML=`
    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;background:var(--surface, #ffffff);">
      <div style="width:80px;height:80px;border-radius:20px;background:${i.bg};color:${i.color};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;margin-bottom:20px;border:2px solid ${i.border};">
        ${i.ext}
      </div>
      <h2 style="font-size:22px;font-weight:900;margin:0 0 8px 0;color:var(--ink);">${f(t.originalName)}</h2>
      <p style="color:var(--ink-soft);font-size:14px;max-width:480px;line-height:1.6;margin:0 0 24px 0;">
        ${a("هذا المستند المعماري جاهز للتنزيل المباشر أو الفتح عبر التطبيق الهندسي المختص.","This architectural document is ready for direct download or local desktop review.")}
      </p>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn btn-primary" id="fallback-download-btn" style="padding:10px 24px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
          ${w("download",14)} ${a("تنزيل الملف الآن","Download File")} (${c})
        </button>
      </div>
    </div>
  `,document.getElementById("fallback-download-btn")?.addEventListener("click",()=>pe(t.id))}document.getElementById("btn-engine-native")?.addEventListener("click",()=>X("native")),document.getElementById("btn-engine-drive")?.addEventListener("click",()=>X("drive")),X("native")}var Sr=nt({openUploadDrawingModal:()=>_r,renderDocStatusControl:()=>Fi,renderDocThumbnail:()=>ii,renderDocuments:()=>Tr,renderSupersededNotice:()=>Ui});function ii(e,t=null,n="card"){const i=t||St(e?.originalName,e?.mimeType),r=xe()||!!(e&&(String(e.id).startsWith("doc_demo")||e.isDemo||e.projectId?.startsWith("prj_demo_"))),o=(e?.originalName||"").split(".").pop()?.toLowerCase()||"",l=["jpg","jpeg","png","webp","gif","bmp"].includes(o),c=i.isImg||i.isVideo||i.isPdf,p=e?ze(e):"";let u="",d="";e?.id&&!r&&c?(u=Te(e.id,`?thumbnail=1&size=${n==="card"?600:240}`),d=l?Te(e.id,"?stream=1"):""):r&&i.isImg&&p&&(u=p);const m=u.includes("/api/")||d.includes("/api/"),b="var f=this.getAttribute('data-fallback-src');if(f&&this.src!==f){this.setAttribute('data-fallback-src','');this.src=f;return;}this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';var p=this.parentElement&&this.parentElement.querySelector('.doc-video-play-chip');if(p)p.style.display='none';";if(n==="card"){const h=`
      <div style="display:${u?"none":"flex"};position:relative;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
          <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
            ${f(i.ext)}
          </span>
          <span style="font-size:11px;font-weight:700;color:var(--muted);">${f(i.label)}</span>
        </div>
      </div>
    `;if(!u)return h;const g=i.isVideo?`
      <div class="doc-video-play-chip" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;">
        <span style="width:42px;height:42px;border-radius:50%;background:rgba(15,23,42,0.72);backdrop-filter:blur(4px);border:1.5px solid rgba(255,255,255,0.4);color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,0.35);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>
        </span>
      </div>
    `:"";return`
      <img
        src="${f(u)}"
        ${m?'crossorigin="use-credentials"':""}
        ${d?`data-fallback-src="${f(d)}"`:""}
        alt="${f(e.originalName||"")}"
        loading="lazy"
        decoding="async"
        style="width:100%;height:100%;object-fit:cover;transition:transform 0.3s ease;"
        onerror="${b}"
      />
      ${h}
      ${g}
    `}const k=`
    <span class="file-format-badge" style="display:${u?"none":"inline-flex"};align-items:center;justify-content:center;width:36px;height:36px;background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:10px;font-weight:900;border-radius:8px;flex-shrink:0;letter-spacing:0.4px;">
      ${f(i.ext)}
    </span>
  `;return u?`
    <span style="position:relative;display:inline-flex;width:36px;height:36px;border-radius:8px;overflow:hidden;flex-shrink:0;background:var(--surface-soft);border:1px solid var(--line);align-items:center;justify-content:center;">
      <img
        src="${f(u)}"
        ${m?'crossorigin="use-credentials"':""}
        ${d?`data-fallback-src="${f(d)}"`:""}
        alt="${f(e.originalName||"")}"
        loading="lazy"
        decoding="async"
        style="width:100%;height:100%;object-fit:cover;"
        onerror="${b}"
      />
      ${k}
    </span>
  `:k}function Tr(){const e=s.data?.documents||[],t=s.data?.projects||[],n=s.data?.tasks||[],i=(s.searches?.documents||"").trim().toLowerCase(),r=s.docProjectFilter||"all",o=s.docDisciplineFilter||"all",l=s.docStatusFilter||"all",c=s.docSortOrder||"newest",p=s.docViewMode||"grid",u=s.data?.user?.id,d=re(),m=d||R("approve_tasks")||R("review_tasks")||R("edit_tasks"),b=R("upload_documents")||d,k=new Map(t.map(y=>[y.id,y]));new Map(n.map(y=>[y.id,y])),new Map(e.map(y=>[y.id,y]));const h=new Set(n.filter(y=>!y.deletedAt&&!y.deleted_at).map(y=>y.id)),g=new Set(t.filter(y=>!y.deletedAt&&!y.deleted_at).map(y=>y.id)),v=e.filter(y=>{if(y.deletedAt||y.deleted_at||y.projectId&&!g.has(y.projectId)||!y.projectId&&y.taskId&&!h.has(y.taskId)||r!=="all"&&y.projectId!==r||o!=="all"&&wn(y)!==o||l!=="all"&&(y.status||"draft")!==l)return!1;if(i){const F=We(i),te=We(y.originalName||y.name||""),Q=k.get(y.projectId),Z=We(Q?.code||""),U=We(a(Q?.nameAr,Q?.nameEn||"")),X=We(xn(y.originalName)||""),z=(St(y.originalName,y.mimeType).ext||"").toLowerCase();if(!(te.includes(F)||Z.includes(F)||U.includes(F)||X.includes(F)||z.includes(F)))return!1}return!0});v.sort((y,F)=>c==="oldest"?new Date(y.createdAt||0)-new Date(F.createdAt||0):c==="name"?(y.originalName||"").localeCompare(F.originalName||""):c==="size"?(F.size||0)-(y.size||0):new Date(F.createdAt||0)-new Date(y.createdAt||0));const A=v.reduce((y,F)=>y+(F.size||0),0),E=A>1073741824?(A/1073741824).toFixed(1)+" GB":A>1048576?(A/1048576).toFixed(1)+" MB":Math.round(A/1024)+" KB",I=v.filter(y=>y.status==="approved").length,S=v.filter(y=>(y.status||"draft")==="review").length;return`
    <!-- Header -->
    <div class="page-head">
      <div>
        <p class="eyebrow">${a("مركز المخرجات والمخططات الهندسية","DELIVERABLES & BLUEPRINTS CENTER")}</p>
        <h1>${P("documents")}</h1>
        <p>${a("إدارة وتحميل ومعاينة المخططات المعمارية والإنشائية، ومتابعة إصدارات المخرجات (V1, V2, V3) واعتماداتها.","Manage, upload, and preview architectural drawings, track revisions (V1, V2, V3), and engineering approvals.")}</p>
      </div>
      <div class="page-actions">
        ${b?`
          <button class="btn btn-primary" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:7px;">
            ${w("upload",15)}
            <span>${a("رفع مخطط / ملف جديد","Upload Drawing / File")}</span>
          </button>
        `:""}
        ${d||R("manage_trash")?`
          <button class="btn btn-soft btn-sm" data-action="sync-drive-documents" style="display:inline-flex;align-items:center;gap:6px;" title="${a("فحص ومزامنة المستندات مع Google Drive لإزالة أي ملفات محذوفة خارجياً","Check and sync documents with Google Drive to reconcile externally deleted files")}">
            ${w("refresh",14)}
            <span>${a("مزامنة Drive","Sync Drive")}</span>
          </button>
        `:""}
        <button class="btn btn-soft btn-sm" data-action="go-to-trash" style="display:inline-flex;align-items:center;gap:6px;" title="${a("الانتقال لسلة المحذوفات لاستعراض واستعادة الملفات والمشاريع المحذوفة","Go to trash bin to review and restore deleted files and projects")}">
          ${w("trash",15)}
          <span>${a("سلة المهملات","Trash")}</span>
        </button>
        <span class="mini-badge badge-pulse" style="padding:6px 12px;font-weight:700;font-size:12px;display:inline-flex;align-items:center;gap:6px;">
          <span>${v.length} ${a("مخرج","files")}</span>
          <span style="opacity:0.6;">•</span>
          <span>${E}</span>
        </span>
      </div>
    </div>

    <!-- Quick Stats Metric Pills -->
    <div class="documents-stats-strip" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--teal);"></span>
        <span>${a("معتمد للتنفيذ:","Approved:")} <strong>${I}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber);"></span>
        <span>${a("قيد المراجعة الفنية:","Under Review:")} <strong>${S}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        ${w("folder",12)}
        <span>${a("المشاريع النشطة:","Active Projects:")} <strong>${t.filter(y=>!y.deletedAt&&!y.deleted_at).length}</strong></span>
      </div>
    </div>

    <!-- Unified Responsive View Toolbar -->
    <div class="view-toolbar documents-toolbar" style="gap:10px;flex-wrap:wrap;align-items:center;">
      <div class="view-toolbar-start documents-toolbar-start" style="flex:1 1 auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        
        <!-- 0ms Instant In-Place Search Box -->
        <div class="search-box documents-search-box" style="min-width:240px;flex:1 1 260px;">
          ${w("search",15)}
          <input 
            type="search" 
            placeholder="${a("بحث برقم المخطط أو الاسم أو الامتداد (DWG, PDF, RVT)...","Search by drawing name, code, or format (DWG, PDF, RVT)...")}" 
            value="${f(s.searches?.documents||"")}" 
            data-search="documents" 
            data-action="search-documents" 
          />
        </div>

        <!-- Project Selector -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${w("building",13)} ${a("المشروع:","Project:")}</span>
          <select data-action="doc-project-filter" class="filter-select select-compact documents-select" style="min-width:160px;">
            <option value="all" ${r==="all"?"selected":""}>${a("— جميع المشاريع —","— All Projects —")}</option>
            ${t.filter(y=>!y.deletedAt&&!y.deleted_at).map(y=>`<option value="${f(y.id)}" ${r===y.id?"selected":""}>${f(y.code)} - ${f(a(y.nameAr,y.nameEn))}</option>`).join("")}
          </select>
        </div>

        <!-- Discipline Filter -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${w("layers",13)} ${a("التخصص:","Discipline:")}</span>
          <select data-action="doc-discipline-filter" class="filter-select select-compact documents-select" style="min-width:140px;">
            <option value="all" ${o==="all"?"selected":""}>${a("— كل التخصصات —","— All Disciplines —")}</option>
            <option value="architectural" ${o==="architectural"?"selected":""}>${a("معماري (Architectural)","Architectural")}</option>
            <option value="structural" ${o==="structural"?"selected":""}>${a("إنشائي (Structural)","Structural")}</option>
            <option value="mep" ${o==="mep"?"selected":""}>${a("كهروميكانيكي (MEP)","MEP Systems")}</option>
            <option value="boq" ${o==="boq"?"selected":""}>${a("كميات ومواصفات (BOQ)","BOQ & Specs")}</option>
            <option value="contracts" ${o==="contracts"?"selected":""}>${a("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
          </select>
        </div>

        <!-- Status Filter -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${w("shield",13)} ${a("الحالة:","Status:")}</span>
          <select data-action="doc-status-filter" class="filter-select select-compact documents-select" style="min-width:130px;">
            <option value="all" ${l==="all"?"selected":""}>${a("— كل الحالات —","— All Statuses —")}</option>
            <option value="approved" ${l==="approved"?"selected":""}>${a("معتمد للتنفيذ","Approved")}</option>
            <option value="review" ${l==="review"?"selected":""}>${a("قيد المراجعة","Under Review")}</option>
            <option value="draft" ${l==="draft"?"selected":""}>${a("مسودة عمل","Draft")}</option>
            <option value="superseded" ${l==="superseded"?"selected":""}>${a("مستبدل بنسخة أحدث","Superseded")}</option>
          </select>
        </div>

        <!-- Sort Order -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${w("clock",13)} ${a("الترتيب:","Sort:")}</span>
          <select data-action="doc-sort-order" class="filter-select select-compact documents-select" style="min-width:130px;">
            <option value="newest" ${c==="newest"?"selected":""}>${a("الأحدث رفعاً","Newest First")}</option>
            <option value="oldest" ${c==="oldest"?"selected":""}>${a("الأقدم رفعاً","Oldest First")}</option>
            <option value="name" ${c==="name"?"selected":""}>${a("الاسم (أ - ي)","Name (A-Z)")}</option>
            <option value="size" ${c==="size"?"selected":""}>${a("الحجم (الأكبر)","Size (Largest)")}</option>
          </select>
        </div>

      </div>

      <!-- View Switcher (Grid vs Table) -->
      <div class="view-toolbar-end documents-toolbar-end" style="display:flex;align-items:center;gap:8px;">
        <div class="doc-view-toggle" style="display:inline-flex;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:3px;gap:2px;">
          <button 
            type="button" 
            class="btn btn-sm ${p==="grid"?"active":""}" 
            data-action="toggle-doc-view" 
            data-view-mode="grid"
            style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${p==="grid"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
            title="${a("عرض الشبكة المعمارية","Visual Blueprint Grid")}"
          >
            ${w("grid",14)}
            <span>${a("شبكة","Grid")}</span>
          </button>
          <button 
            type="button" 
            class="btn btn-sm ${p==="table"?"active":""}" 
            data-action="toggle-doc-view" 
            data-view-mode="table"
            style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${p==="table"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
            title="${a("عرض الجدول التنفيذي","Engineering Data Table")}"
          >
            ${w("list",14)}
            <span>${a("جدول","Table")}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Active Documents Presentation Mode -->
    ${p==="grid"?Ar(v,t,n,m,d,u):Er(v,t,n,m,d,u)}
  `}function Fi(e,t,n,i=!1){const r=e.status||"draft";if(!t)return`
      <span class="status-badge ${f(r)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${f(Pt(r))}
      </span>
    `;const o=i?"font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;":"width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;",l=n||r==="approved",c=n||r==="superseded";return`
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${f(e.id)}" style="${o}">
      <option value="draft" ${r==="draft"?"selected":""}>${a(i?"مسودة عمل":"مسودة عمل (Draft)","Draft")}</option>
      <option value="review" ${r==="review"?"selected":""}>${i?a("قيد المراجعة","Review"):a("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
      ${l?`<option value="approved" ${r==="approved"?"selected":""} ${n?"":"disabled"}>${a(i?"معتمد للتنفيذ":"معتمد للتنفيذ (Approved)","Approved")}</option>`:""}
      ${c?`<option value="superseded" ${r==="superseded"?"selected":""} ${n?"":"disabled"}>${a(i?"مستبدل بنسخة أحدث":"مستبدل بنسخة أحدث (Superseded)","Superseded")}</option>`:""}
    </select>
  `}function Ui(e,t){const n=e.supersededBy||e.superseded_by;if(!n&&e.status!=="superseded")return"";const i=n?t.get(n):null;return i?`
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${a("استُبدل بـ:","Superseded by:")}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${f(i.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${f(i.originalName||i.id)}
        </button>
      </div>
    `:""}function Ar(e,t,n,i,r,o){if(!e.length)return qa();const l=new Map(t.map(d=>[d.id,d])),c=new Map(n.map(d=>[d.id,d])),p=new Map(e.map(d=>[d.id,d])),u=r||R("approve_tasks");return`
    <div class="documents-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:16px;margin-top:14px;">
      ${e.map(d=>{const m=l.get(d.projectId),b=c.get(d.taskId),k=St(d.originalName,d.mimeType),h=xn(d.originalName)||"V1",g=wn(d),v=ei(g),A=d.size>1048576?(d.size/1048576).toFixed(1)+" MB":Math.round((d.size||0)/1024)+" KB",E=r||R("delete_documents")||d.uploaderId===o,I=r||R("upload_documents")||R("edit_tasks")||d.uploaderId===o,S=$n(d);return`
          <div class="doc-blueprint-card" data-doc-id="${f(d.id)}" style="background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 16px rgba(0,0,0,0.03);transition:transform 0.2s cubic-bezier(0.16,1,0.3,1),box-shadow 0.2s cubic-bezier(0.16,1,0.3,1),border-color 0.2s;">
            
            <!-- Blueprint Thumbnail Banner -->
            <div class="doc-card-banner" data-action="preview-doc" data-doc-id="${f(d.id)}" style="height:148px;position:relative;background:var(--surface-soft);overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none;border-bottom:1px solid var(--line);">
              ${ii(d,k,"card")}

              <!-- Top Floating Badges (Discipline & Version) -->
              <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:3;">
                <span style="background:${v.bg};color:${v.color};border:1px solid ${v.border};font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);">
                  ${a(v.labelAr,v.labelEn)}
                </span>
                <span class="version-badge" style="background:rgba(15,23,42,0.78);color:#ffffff;border:1px solid rgba(255,255,255,0.15);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);">
                  ${h}
                </span>
              </div>

              <!-- Hover Eye Overlay Button -->
              <div class="doc-card-hover-overlay" style="position:absolute;inset:0;background:rgba(8,14,18,0.45);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);opacity:0;transition:opacity 0.2s ease;display:flex;align-items:center;justify-content:center;z-index:4;">
                <span class="btn btn-sm" style="background:#ffffff;color:#0f172a;font-weight:800;font-size:12px;padding:6px 14px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:inline-flex;align-items:center;gap:6px;">
                  ${w("eye",14)} <span>${a("معاينة سريعة","Quick Preview")}</span>
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="doc-card-body" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;flex:1;">
              
              <!-- Title -->
              <div>
                <h4 
                  data-action="preview-doc" 
                  data-doc-id="${f(d.id)}" 
                  style="margin:0;font-size:13.5px;font-weight:800;color:var(--ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;" 
                  title="${f(d.originalName)}"
                >
                  ${f(d.originalName)}
                </h4>
                <div style="display:flex;align-items:center;gap:6px;margin-top:3px;font-size:11px;color:var(--muted);">
                  <span>${A}</span>
                  <span>•</span>
                  <span>${ft(d.createdAt,!0)}</span>
                </div>
                ${Ui(d,p)}
              </div>

              <!-- Project & Task Attribution Tags -->
              <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px;">
                <div style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);min-width:0;">
                  ${w("building",12)}
                  ${m?`
                    <span 
                      data-action="open-project" 
                      data-project-id="${f(m.id)}" 
                      style="font-weight:700;color:var(--teal);cursor:pointer;text-decoration:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;"
                      title="${f(m.code)} - ${f(a(m.nameAr,m.nameEn))}"
                    >
                      ${f(m.code)} - ${f(a(m.nameAr,m.nameEn))}
                    </span>
                  `:'<span style="color:var(--muted);">—</span>'}
                </div>

                <div style="display:flex;align-items:center;gap:6px;color:var(--muted);min-width:0;">
                  ${w("checklist",12)}
                  ${b?`
                    <span 
                      data-action="open-task" 
                      data-task-id="${f(b.id)}" 
                      style="cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-soft);min-width:0;"
                    >
                      ${f(a(b.titleAr,b.titleEn))}
                    </span>
                  `:`<span>${a("مخطط عام للمشروع","General Project Drawing")}</span>`}
                </div>
              </div>

              <!-- Approval Status Selector / Badge -->
              <div style="margin-top:auto;padding-top:6px;">
                ${Fi(d,i,u,!1)}
              </div>

            </div>

            <!-- Card Bottom Actions Bar -->
            <div class="doc-card-actions" style="padding:8px 14px;border-top:1px solid var(--line);background:var(--surface-soft);display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="preview-doc" 
                  data-doc-id="${f(d.id)}" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--teal);"
                  title="${a("معاينة المخطط في المشغل المدمج","Preview Drawing")}"
                >
                  ${w("eye",13)}
                  <span>${a("معاينة","Preview")}</span>
                </button>

                <a 
                  href="${f(S)}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn btn-sm btn-ghost" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--ink-soft);text-decoration:none;"
                  title="${a("فتح في Google Drive","Open in Google Drive")}"
                >
                  ${w("external",12)}
                  <span>Drive</span>
                </a>
              </div>

              <div style="display:inline-flex;align-items:center;gap:4px;">
                ${I?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="rename-doc" 
                    data-doc-id="${f(d.id)}" 
                    style="padding:5px;color:var(--ink-soft);" 
                    title="${a("إعادة تسمية الملف","Rename")}"
                  >
                    ${w("edit",14)}
                  </button>
                `:""}

                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="download-doc" 
                  data-doc-id="${f(d.id)}" 
                  style="padding:5px;color:var(--blue);" 
                  title="${a("تحميل المخطط مباشرة","Download")}"
                >
                  ${w("download",14)}
                </button>

                ${E?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="delete-doc" 
                    data-doc-id="${f(d.id)}" 
                    style="padding:5px;color:var(--red);" 
                    title="${a("نقل لسلة المهملات","Move to trash")}"
                  >
                    ${w("trash",14)}
                  </button>
                `:""}
              </div>
            </div>

          </div>
        `}).join("")}
    </div>
  `}function Er(e,t,n,i,r,o){if(!e.length)return qa();const l=new Map(t.map(d=>[d.id,d])),c=new Map(n.map(d=>[d.id,d])),p=new Map(e.map(d=>[d.id,d])),u=r||R("approve_tasks");return`
    <div class="panel" style="margin-top:14px;">
      <div class="table-wrap">
        <table class="data-table documents-table">
          <thead>
            <tr>
              <th>${a("المخطط / المخرج الهندسي","Drawing / Deliverable")}</th>
              <th>${P("projects")}</th>
              <th>${P("tasks")}</th>
              <th>${a("الإصدار","Revision")}</th>
              <th>${a("التخصص","Discipline")}</th>
              <th>${a("الحالة الهندسية","Status")}</th>
              <th>${a("الحجم","Size")}</th>
              <th>${a("تاريخ الرفع","Upload Date")}</th>
              <th style="text-align:end;">${a("الإجراءات","Actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(d=>{const m=l.get(d.projectId),b=c.get(d.taskId),k=St(d.originalName,d.mimeType),h=xn(d.originalName)||"V1",g=wn(d),v=ei(g),A=d.size>1048576?(d.size/1048576).toFixed(1)+" MB":Math.round((d.size||0)/1024)+" KB",E=r||R("delete_documents")||d.uploaderId===o,I=r||R("upload_documents")||R("edit_tasks")||d.uploaderId===o,S=$n(d);return`
                <tr data-doc-id="${f(d.id)}" class="doc-row">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${f(d.id)}">
                      ${ii(d,k,"mini")}
                      <div style="min-width:0;">
                        <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${f(d.originalName)}">
                          ${f(d.originalName)}
                        </strong>
                        <span style="font-size:11px;color:var(--muted);">${k.label}</span>
                        ${Ui(d,p)}
                      </div>
                    </div>
                  </td>
                  <td>
                    ${m?`<span class="badge badge-neutral" style="font-size:11px;cursor:pointer;" data-action="open-project" data-project-id="${f(m.id)}">${f(m.code)}</span>`:"—"}
                  </td>
                  <td>
                    ${b?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${f(b.id)}">${f(a(b.titleAr,b.titleEn))}</span>`:`<span style="color:var(--muted);font-size:11px;">${a("مخطط عام","General Drawing")}</span>`}
                  </td>
                  <td>
                    <span class="version-badge" style="display:inline-block;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);">
                      ${h}
                    </span>
                  </td>
                  <td>
                    <span style="background:${v.bg};color:${v.color};border:1px solid ${v.border};font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;">
                      ${a(v.labelAr,v.labelEn)}
                    </span>
                  </td>
                  <td>
                    <div class="doc-status-cell">
                      ${Fi(d,i,u,!0)}
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${A}</td>
                  <td style="font-size:12px;color:var(--ink-soft);">${ft(d.createdAt,!0)}</td>
                  <td style="text-align:end;">
                    <div style="display:inline-flex;align-items:center;gap:4px;">
                      <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${f(d.id)}" style="padding:5px;" title="${a("معاينة","Preview")}">
                        ${w("eye",14)}
                      </button>
                      <a href="${f(S)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="padding:5px;color:var(--teal);text-decoration:none;" title="${a("فتح في Google Drive","Open in Google Drive")}">
                        ${w("external",13)}
                      </a>
                      ${I?`
                        <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${f(d.id)}" style="padding:5px;color:var(--ink-soft);" title="${a("إعادة تسمية الملف","Rename")}">
                          ${w("edit",14)}
                        </button>
                      `:""}
                      <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${f(d.id)}" style="padding:5px;color:var(--blue);" title="${a("تحميل المخطط","Download")}">
                        ${w("download",14)}
                      </button>
                      ${E?`
                        <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${f(d.id)}" style="padding:5px;color:var(--red);" title="${a("نقل لسلة المهملات","Move to trash")}">
                          ${w("trash",14)}
                        </button>
                      `:""}
                    </div>
                  </td>
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `}function qa(){return`
    <div class="empty" style="padding:60px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:14px;margin-top:16px;text-align:center;">
      <div style="color:var(--teal);margin-bottom:12px;">${w("document",40)}</div>
      <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink);">${a("لا توجد مخططات أو ملفات مطابقة","No blueprints or documents found")}</h3>
      <p style="margin:0 0 16px;font-size:13px;color:var(--muted);max-width:440px;margin-inline:auto;">
        ${a("لم يتم العثور على أي ملفات تطابق معايير البحث والفلترة المحددة. يمكنك تعديل خيارات التصفية أو رفع مخرج هندسي جديد.","No deliverables match the specified filters. Try adjusting your search or upload a new engineering drawing.")}
      </p>
      ${R("upload_documents")||re()?`
        <button class="btn btn-primary btn-sm" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
          ${w("upload",14)}
          <span>${a("رفع مخطط جديد الآن","Upload New Drawing")}</span>
        </button>
      `:""}
    </div>
  `}function _r(e=null){const t=(s.data?.projects||[]).filter(m=>!m.deletedAt&&!m.deleted_at),n=e||t[0]?.id||"",i=s.data?.tasks?.filter(m=>m.projectId===n&&!m.deletedAt&&!m.deleted_at)||[],r=re()||R("approve_tasks"),o=r||R("review_tasks"),l=xe(),c=l?10485760:10737418240,p=l?"10MB":"10GB",u=`
    <form id="upload-drawing-form" style="padding:16px 20px 20px;display:grid;gap:16px;">
      ${t.length?"":`
        <div style="padding:10px 14px;border-radius:10px;background:rgba(217,119,6,0.1);border:1px solid rgba(217,119,6,0.3);color:var(--amber, #d97706);font-size:12px;font-weight:700;">
          ${a("لا توجد مشاريع نشطة متاحة للرفع. أنشئ مشروعاً أولاً ثم ارفع المخططات.","No active projects available for upload. Create a project first.")}
        </div>
      `}
      <div class="form-grid" style="gap:14px;">
        <div class="field">
          <label style="font-size:12px;font-weight:700;">${a("المشروع المستهدف *","Target Project *")}</label>
          <select id="drawing-upload-project" required ${t.length?"":"disabled"}>
            ${t.length?t.map(m=>`<option value="${f(m.id)}" ${m.id===n?"selected":""}>${f(m.code)} - ${f(a(m.nameAr,m.nameEn))}</option>`).join(""):`<option value="">${a("— لا توجد مشاريع نشطة —","— No active projects —")}</option>`}
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${a("المهمة الهندسية (اختياري)","Engineering Task (Optional)")}</label>
          <select id="drawing-upload-task" ${t.length?"":"disabled"}>
            <option value="">${a("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>
            ${i.map(m=>`<option value="${f(m.id)}">${f(a(m.titleAr,m.titleEn))}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="form-grid" style="gap:14px;">
        <div class="field">
          <label style="font-size:12px;font-weight:700;">${a("التخصص الهندسي","Engineering Discipline")}</label>
          <select id="drawing-upload-discipline">
            <option value="architectural">${a("معماري (Architectural)","Architectural")}</option>
            <option value="structural">${a("إنشائي (Structural)","Structural")}</option>
            <option value="mep">${a("كهروميكانيكي (MEP)","MEP")}</option>
            <option value="boq">${a("كميات ومواصفات (BOQ & Specs)","BOQ & Specs")}</option>
            <option value="contracts">${a("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
            <option value="general">${a("مستندات عامة","General")}</option>
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${a("الحالة الهندسية المبدئية","Initial Approval Status")}</label>
          <select id="drawing-upload-status">
            <option value="draft" ${o?"":"selected"}>${a("مسودة عمل (Draft)","Draft")}</option>
            <option value="review" ${o?"selected":""}>${a("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
            ${r?`<option value="approved">${a("معتمد للتنفيذ (Approved for Construction)","Approved for Construction")}</option>`:""}
          </select>
        </div>
      </div>

      <!-- File Upload Dropzone -->
      <div class="field">
        <label style="font-size:12px;font-weight:700;">${a("الملفات والمخططات *","Drawings & Files *")}</label>
        <div id="drawing-dropzone" style="border:2px dashed var(--line);border-radius:12px;padding:24px 16px;text-align:center;background:var(--surface);cursor:pointer;transition:border-color 0.2s;">
          <div style="color:var(--teal);margin-bottom:8px;">${w("upload",28)}</div>
          <p style="margin:0 0 4px;font-size:13px;font-weight:700;color:var(--ink);">${a("اسحب وأفلت المخططات هنا أو انقر للاختيار","Drag & drop drawings here or click to browse")}</p>
          <p style="margin:0;font-size:11px;color:var(--muted);">${a(`يدعم ملفات هندسية: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (الحد الأقصى ${p} لكل ملف)`,`Supports engineering files: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (Up to ${p} per file)`)}</p>
          <input type="file" multiple id="drawing-file-input" style="display:none;" />
        </div>
        <div id="drawing-upload-validation-error" style="display:none;margin-top:8px;padding:8px 12px;border-radius:8px;background:rgba(220,38,38,0.08);border:1px solid rgba(220,38,38,0.28);color:var(--red, #dc2626);font-size:12px;font-weight:600;line-height:1.5;"></div>
        <div id="drawing-selected-files-list" style="margin-top:10px;display:grid;gap:6px;max-width:100%;"></div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${a("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary btn-sm" id="start-drawing-upload-btn" style="font-weight:700;" disabled>
          ${w("upload",14)} <span>${a("بدء الرفع المباشر","Start Resumable Upload")}</span>
        </button>
      </div>
    </form>
  `,d=document.getElementById("modal-root");if(d){d.innerHTML=vn(a("رفع مخطط أو مخرج هندسي جديد","Upload Architectural Deliverable / Drawing"),a("رفع ملفات CAD و BIM و PDF مع توثيق الإصدارات والتخصص الهندسي.","Upload CAD, BIM, and PDF files with revision numbering and discipline tagging."),u,"upload-drawing","modal-lg");const m=document.getElementById("drawing-upload-project"),b=document.getElementById("drawing-upload-task");m&&b&&m.addEventListener("change",()=>{const z=m.value,q=s.data?.tasks?.filter(G=>G.projectId===z&&!G.deletedAt&&!G.deleted_at)||[];b.innerHTML=`<option value="">${a("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>`+q.map(G=>`<option value="${f(G.id)}">${f(a(G.titleAr,G.titleEn))}</option>`).join("")});const k=document.getElementById("drawing-dropzone"),h=document.getElementById("drawing-file-input"),g=document.getElementById("drawing-selected-files-list"),v=document.getElementById("drawing-upload-validation-error"),A=document.getElementById("start-drawing-upload-btn");let E=[];const I=new Map,S=new Set(["jpg","jpeg","png","webp","gif"]),y=z=>`${z.name}|${z.size}|${z.lastModified}`,F=z=>{const q=y(z),G=I.get(q);if(G){try{URL.revokeObjectURL(G)}catch{}I.delete(q)}},te=()=>{for(const z of I.values())try{URL.revokeObjectURL(z)}catch{}I.clear()};let Q=null;typeof MutationObserver<"u"&&(Q=new MutationObserver(()=>{document.getElementById("upload-drawing-form")||(te(),Q.disconnect())}),Q.observe(d,{childList:!0})),d.querySelector('[data-action="close-modal"]')?.addEventListener("click",te);const Z=()=>{if(!E.length){g.innerHTML="",A.disabled=!0;return}A.disabled=!t.length||!m?.value,g.innerHTML=E.map((z,q)=>{const G=St(z.name,z.type),_=(z.name||"").split(".").pop()?.toLowerCase()||"",$=z.size>1048576?(z.size/1048576).toFixed(1)+" MB":Math.round(z.size/1024)+" KB";let T=`<span class="file-format-badge" style="background:${G.bg};color:${G.color};border:1px solid ${G.border};font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;flex-shrink:0;">${f(G.ext)}</span>`;if(S.has(_)&&typeof URL<"u"&&typeof URL.createObjectURL=="function"){const D=y(z);let M=I.get(D);M||(M=URL.createObjectURL(z),I.set(D,M)),T=`<img src="${f(M)}" alt="" style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--line);flex-shrink:0;" />`}return`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:12px;max-width:100%;min-width:0;box-sizing:border-box;">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              ${T}
              <span style="font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;">${f(z.name)}</span>
              <span style="color:var(--muted);font-size:11px;flex-shrink:0;">(${$})</span>
            </div>
            <button type="button" data-file-remove="${q}" style="background:transparent;border:0;color:var(--red);cursor:pointer;font-size:16px;flex-shrink:0;" title="${a("إزالة الملف","Remove file")}">&times;</button>
          </div>
        `}).join(""),g.querySelectorAll("[data-file-remove]").forEach(z=>{z.addEventListener("click",()=>{const q=parseInt(z.dataset.fileRemove,10),[G]=E.splice(q,1);G&&F(G),h&&(h.value=""),v&&!E.length&&(v.style.display="none",v.innerHTML=""),Z()})})},U=z=>{const q=new Set(E.map(y)),G=[];let _=0;for(const $ of Array.from(z||[])){if(!$)continue;if($.size<=0){G.push(`${f($.name)}: ${a("الملف فارغ (0 بايت).","File is empty (0 bytes).")}`);continue}if($.size>c){G.push(`${f($.name)}: ${a(`يتجاوز الحد الأقصى (${p}).`,`Exceeds ${p} limit.`)}`);continue}if(Da($,$.type)){G.push(`${f($.name)}: ${a("نوع الملف محظور لأسباب أمنية.","File type blocked for security.")}`);continue}const T=y($);q.has(T)||(q.add(T),E.push($),_++)}v&&(G.length?(v.innerHTML=G.join("<br>"),v.style.display="block",oe(a(`تم استبعاد ${G.length} ملف غير صالح.`,`Rejected ${G.length} invalid file(s).`),!0)):_>0&&(v.style.display="none",v.innerHTML="")),Z()};k&&h&&(k.addEventListener("click",()=>h.click()),h.addEventListener("change",()=>{h.files?.length&&(U(h.files),h.value="")}),k.addEventListener("dragover",z=>{z.preventDefault(),k.style.borderColor="var(--teal)"}),k.addEventListener("dragleave",()=>{k.style.borderColor="var(--line)"}),k.addEventListener("drop",z=>{z.preventDefault(),k.style.borderColor="var(--line)",z.dataTransfer?.files?.length&&U(z.dataTransfer.files)}));const X=document.getElementById("upload-drawing-form");X&&X.addEventListener("submit",async z=>{if(z.preventDefault(),!E.length)return;const q=m.value;if(!q)return;const G=b.value||null,_=document.getElementById("drawing-upload-discipline")?.value||"architectural",$=document.getElementById("drawing-upload-status")?.value||"draft",T=[...E];te(),Q?.disconnect(),Ft(),typeof window.uploadDirectFiles=="function"&&window.uploadDirectFiles({files:T,projectId:q,taskId:G,discipline:_,status:$})})}}var $s=nt({STATUS_OPTIONS:()=>no,buildAssigneeChipsHtml:()=>Xi,buildRemindersListHtml:()=>Ji,canUserMoveTask:()=>mt,canUserUploadToTask:()=>Hi,drawTimelineArrows:()=>Ir,filterTasks:()=>Za,formatRemindAtDate:()=>Qa,getSavedTaskSort:()=>Sn,getTaskSortOrder:()=>$t,initTaskModalWidgets:()=>eo,openTaskModal:()=>Cr,renderBoard:()=>Ka,renderCalendar:()=>Vi,renderTaskAssignees:()=>Wa,renderTaskBadgesRow:()=>Ga,renderTaskComments:()=>Ki,renderTaskDocuments:()=>to,renderTaskMetaRow:()=>Va,renderTaskSortSelect:()=>Ja,renderTasks:()=>Dr,renderTimeline:()=>Gi,renderTimelinePanel:()=>Ya,setSavedTaskSort:()=>Pi,sortTasks:()=>Wi,sortTasksByImportance:()=>Xa,taskCard:()=>ai,verifyBoardSymmetry:()=>oi});function Wa(e){const t=s.data?.users||[],n=s._userMap||new Map(t.map(d=>[d.id,d])),i=e.assignee||n.get(e.assigneeId),r=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||[],o=(Array.isArray(r)?r:[]).map(d=>n.get(d)).filter(Boolean),l=e.customFields?.externalAssignees||e.customFields?.external_assignees||[],c=Array.isArray(l)?l:[],p=i?a(i.name,i.nameEn||i.name):"";let u=`<div class="task-assignees-wrap task-assignee" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;flex:1;"${p?` title="${f(p)}"`:""}>`;return i||o.length?(u+='<div class="avatar-stack" style="display:flex;align-items:center;flex-shrink:0;">',i&&(u+=`<span title="${f(p)}">${dt(i,"mini-avatar")}</span>`),o.slice(0,2).forEach(d=>{u+=`<span title="${f(a(d.name,d.nameEn||d.name))}" style="margin-inline-start:-8px;">${dt(d,"mini-avatar")}</span>`}),o.length>2&&(u+=`<span class="avatar-more" style="margin-inline-start:-8px;background:var(--surface-soft);border:1px solid var(--line);border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;font-size:9px;font-weight:bold;color:var(--ink-soft);" title="${o.slice(2).map(d=>f(a(d.name,d.nameEn||d.name))).join("، ")}">+${o.length-2}</span>`),u+="</div>",i&&(u+=`<span class="task-primary-name" title="${f(p)}">${f(p)}</span>`)):c.length||(u+='<span class="task-unassigned" style="font-size:11px;color:var(--muted);">—</span>'),c.length&&(c.slice(0,2).forEach(d=>{u+=`<span class="external-assignee-badge" title="${f(d)}">${w("globe",11)} <span class="ext-assignee-label">${f(d)}</span> <small style="opacity:0.8;flex-shrink:0;">(${a("خارجي","Ext")})</small></span>`}),c.length>2&&(u+=`<span style="font-size:10px;color:var(--amber);flex-shrink:0;" title="${c.slice(2).map(f).join("، ")}">+${c.length-2}</span>`)),u+="</div>",u}function Hi(e){if(!e)return!1;if(re())return!0;if(!R("upload_documents")&&!R("edit_tasks"))return!1;const t=s.data?.user?.id;if(!t)return!1;if(mt(e))return!0;const n=e.projectId||e.project_id;if(n&&Array.isArray(s.data?.projects)){const i=s.data.projects.find(r=>r.id===n);if(i){const r=i.managerId||i.manager_id,o=i.ownerId||i.owner_id||i.leadId||i.lead_id||i.createdById||i.created_by;if(r===t||o===t||Array.isArray(i.members)&&i.members.some(l=>(l.userId||l.id||l)===t)||Array.isArray(i.memberIds)&&i.memberIds.includes(t))return!0}}return!1}function Va(e,t=!0){const n=!!e._isOfflinePending,i=f(e.templateId?e.templateId.replace("tpl-","#"):"#CUSTOM");return`
    <div class="task-card-meta-line">
      <div class="task-card-code-wrap">
        ${t?`<span class="task-drag-handle" title="${a("اسحب لتحريك المهمة","Drag to reorder")}" aria-hidden="true"><span class="drag-handle-dots">⋮⋮</span></span>`:""}
        <span class="task-code">${i}</span>
      </div>
      ${n?`<span class="badge badge-amber badge-offline-pending" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;border-radius:4px;white-space:nowrap;line-height:1.2;" title="${a("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${w("hourglass",10)} <span>${a("معلقة","Pending")}</span></span>`:""}
    </div>
  `}function Ga(e,t=0,n=0,i=""){const r=e.priority?`<span class="priority-badge ${f(e.priority)}">${f(Mi(e.priority))}</span>`:"",o=t>0||n>0?`
    <div class="task-card-counters" style="display:inline-flex;align-items:center;gap:4px;margin-inline-start:auto;">
      ${t>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${t} ${a("تعليقات","comments")}">${w("chat",11)} ${t}</span>`:""}
      ${n>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${n} ${a("مرفقات","attachments")}">${w("link",11)} ${n}</span>`:""}
    </div>
  `:"";return`
    <div class="task-card-badges-line">
      ${r}
      ${i||""}
      ${o}
    </div>
  `}function ai(e){const t=Aa(e),n=t==="overdue"||Xt(e);let i="",r="";t==="overdue"?(r="is-overdue",i=`<span class="overdue-tag" style="display:inline-flex;align-items:center;gap:3px;color:var(--red);background:var(--red-soft);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;white-space:nowrap;">${w("alert",11)} ${a("متأخرة","Overdue")}</span>`):t==="due_24h"?(r="is-due-24h",i=`<span class="due-tag-24h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 24 ساعة على موعد التسليم","Due in less than 24 hours")}">${w("clock",11)} ${a("خلال 24 ساعة","Due in 24h")}</span>`):t==="due_48h"?(r="is-due-48h",i=`<span class="due-tag-48h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 48 ساعة على موعد التسليم","Due within 48 hours")}">${w("clock",11)} ${a("خلال 48 ساعة","Due in 48h")}</span>`):t==="due_72h"&&(r="is-due-72h",i=`<span class="due-tag-72h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 72 ساعة على موعد التسليم","Due within 72 hours")}">${w("clock",11)} ${a("خلال 72 ساعة","Due in 72h")}</span>`);const o=n?"var(--red)":t==="due_24h"?"#ea580c":t==="due_48h"?"#d97706":t==="due_72h"?"#0284c7":"var(--muted)",l=s._commentCounts?s._commentCounts[e.id]||0:(s.data?.comments||[]).filter(b=>(b.taskId===e.id||b.task_id===e.id)&&!b.deletedAt&&!b.deleted_at).length,c=s._docCounts?s._docCounts[e.id]||0:(s.data?.documents||[]).filter(b=>(b.taskId===e.id||b.task_id===e.id)&&!b.deletedAt&&!b.deleted_at).length,p=Math.max(0,Math.min(100,Number(e.progress)||0)),u=p===100?"var(--mint-strong)":p>=80?"var(--amber)":p>0?"var(--blue)":"var(--line)",d=mt(e),m=a(e.titleAr,e.titleEn);return`<article class="task-card ${r} ${d?"":"not-draggable"}" draggable="false" tabindex="0" role="button"${d?' aria-roledescription="sortable task card"':""} aria-label="${f(m)}" data-action="open-task" data-task-id="${f(e.id)}">
    <header class="task-card-header">
      ${Va(e,d)}
      ${Ga(e,l,c,i)}
    </header>
    <h4 class="task-card-title">${f(m)}</h4>
    ${(()=>{const b=String(a(e.descriptionAr||e.description,e.descriptionEn||e.description)||"").replace(/\s+/g," ").trim();if(!b)return"";const k=b.length>120?b.substring(0,120).trim()+"...":b;return`<p class="task-card-desc" style="margin:3px 0 8px;font-size:11px;color:var(--ink-soft);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;" title="${f(b)}">${f(k)}</p>`})()}
    <div class="task-meta-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px;color:var(--ink-soft);min-width:0;">
      <span class="task-category" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f(a(e.categoryAr,e.categoryEn)||"")}</span>
      ${e.dueDate?`<span class="task-due-date" style="display:inline-flex;align-items:center;gap:3px;flex-shrink:0;white-space:nowrap;color:${o};font-weight:${n||t?"700":"500"};">${w("calendar",11)} ${ft(e.dueDate)}</span>`:""}
    </div>
    <div class="task-card-foot">
      ${Wa(e)}
      <span class="task-progress" style="font-size:11px;font-weight:700;flex-shrink:0;color:${p===100?"var(--mint-strong)":"var(--teal)"};">${p}%</span>
    </div>
    <!-- Mini progress bar -->
    <div class="task-card-mini-bar" style="height:3px;background:var(--line);border-radius:2px;overflow:hidden;margin-top:8px;">
      <div style="height:100%;width:${p}%;background:${u};border-radius:2px;transition:width .3s;"></div>
    </div>
  </article>`}function $t(e){if(!e)return 999999;const t=[e.sortOrder,e.sort_order,e.customFields?.sortOrder,e.customFields?.sort_order,e.custom_fields?.sortOrder,e.custom_fields?.sort_order];for(const n of t)if(typeof n=="number"&&Number.isFinite(n))return n;return 999999}var qn={urgent:4,high:3,medium:2,low:1};function Wn(e){if(!e)return null;const t=String(e).trim();if(!t)return null;const n=t.split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/),i=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3]),23,59,59,999).getTime():new Date(t).getTime();return Number.isFinite(i)?i:null}function qi(e,t){const n=s.lang==="ar"?"ar":"en",i=a(e?.titleAr,e?.titleEn)||"",r=a(t?.titleAr,t?.titleEn)||"",o=i.localeCompare(r,n);return o!==0?o:String(e?.id||"").localeCompare(String(t?.id||""))}function yi(e,t,n=!0){if(n){const o=$t(e),l=$t(t);if(o!==l)return o-l}const i=qn[e?.priority]||2,r=qn[t?.priority]||2;return i!==r?r-i:qi(e,t)}function Xa(e=[]){const t=Date.now();return[...e].sort((n,i)=>{const r=n.status==="blocked"?1:0,o=i.status==="blocked"?1:0;if(r!==o)return o-r;const l=Wn(n.dueDate),c=Wn(i.dueDate),p=["done","completed","canceled"].includes(n.status),u=["done","completed","canceled"].includes(i.status),d=l!==null&&l<t&&!p?1:0,m=c!==null&&c<t&&!u?1:0;if(d!==m)return m-d;const b=qn[n.priority]||2,k=qn[i.priority]||2;if(b!==k)return k-b;if(l!==null&&c!==null){if(l!==c)return l-c}else{if(l!==null&&c===null)return-1;if(l===null&&c!==null)return 1}const h=$t(n),g=$t(i);return h!==g?h-g:qi(n,i)})}function Sn(){try{return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{return"custom"}}function Ja(e,t="sort-project-tasks"){const n=e||Sn();return`
    <div class="sort-box">
      <span>${a("الترتيب:","Sort:")}</span>
      <select class="filter-select select-compact" data-action="${t}">
        <option value="custom" ${n==="custom"?"selected":""}>${a("ترتيب مخصص (السحب والإسقاط)","Custom (Drag & Drop)")}</option>
        <option value="importance" ${n==="importance"?"selected":""}>${a("حسب الأهمية والأولوية","By Importance & Priority")}</option>
        <option value="deadline" ${n==="deadline"?"selected":""}>${a("الأقرب استحقاقاً","Earliest Deadline")}</option>
        <option value="alpha" ${n==="alpha"?"selected":""}>${a("أبجدياً","Alphabetical")}</option>
      </select>
    </div>
  `}function Wi(e=[],t=Sn()){return t==="deadline"?[...e].sort((n,i)=>{const r=Wn(n.dueDate),o=Wn(i.dueDate);if(r!==null&&o!==null){if(r!==o)return r-o}else{if(r!==null&&o===null)return-1;if(r===null&&o!==null)return 1}return yi(n,i,!0)}):t==="custom"?[...e].sort((n,i)=>{const r=$t(n)-$t(i);return r!==0?r:yi(n,i,!1)}):t==="alpha"?[...e].sort((n,i)=>qi(n,i)):Xa(e)}function Ka(e,t=Sn()){const n=Array.isArray(e)?e:[],i=s.data?.users||[];s._userMap=new Map(i.map(c=>[c.id,c]));const r={};for(const c of s.data?.comments||[]){if(c.deletedAt||c.deleted_at)continue;const p=c.taskId||c.task_id;p&&(r[p]=(r[p]||0)+1)}const o={};for(const c of s.data?.documents||[]){if(c.deletedAt||c.deleted_at)continue;const p=c.taskId||c.task_id;p&&(o[p]=(o[p]||0)+1)}s._commentCounts=r,s._docCounts=o;const l=[{key:"not_started",dot:"",label:P("notStarted")},{key:"in_progress",dot:"blue",label:P("inProgress")},{key:"review",dot:"amber",label:a("مراجعة / اعتماد","Review / approval"),statuses:["review","approval","blocked"]},{key:"done",dot:"green",label:P("done")}];return(n.some(c=>c.status==="canceled")||s.taskFilter==="canceled")&&l.push({key:"canceled",dot:"muted",label:P("canceled")}),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{oi()}),`<div class="board">${l.map(c=>{const p=Wi(n.filter(u=>(c.statuses||[c.key]).includes(u.status)),t);return`<section class="board-column" data-status="${c.key}"><div class="board-column-head"><div class="board-column-title"><span class="column-dot ${c.dot}"></span>${c.label}</div><span class="board-count">${p.length}</span></div><div class="board-cards">${p.map(ai).join("")}<div class="empty" style="min-height:150px;pointer-events:none;${p.length?"display:none;":""}">${P("noTasks")}</div></div></section>`}).join("")}</div>`}function oi(){if(typeof document>"u")return;const e=document.querySelector(".board, .tasks-board");e&&(e.style.display||e.style.gridTemplateColumns)&&(e.style.display="",e.style.gridTemplateColumns="",e.style.gridAutoColumns="",e.querySelectorAll(".board-column").forEach(t=>{t.style.width="",t.style.minWidth="",t.style.maxWidth="",t.style.flex=""}))}if(typeof window<"u"&&!window._boardResizeBound){window._boardResizeBound=!0;let e=null;window.addEventListener("resize",()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{oi()})},{passive:!0})}typeof window<"u"&&(window.verifyBoardSymmetry=oi);function hi(e){if(!e)return null;const t=String(e).trim().split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t)return`${t[1]}-${t[2]}-${t[3]}`;const n=new Date(e);return isNaN(n.getTime())?null:`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function da(e){const t=hi(e);if(!t)return null;const[n,i,r]=t.split("-").map(Number);return new Date(n,i-1,r,12,0,0,0)}function Vi(e,t){const n=s.calendarDate?new Date(s.calendarDate):new Date,i=n.getFullYear(),r=n.getMonth(),o=Tt(),l=`${s.lang==="ar"?["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][r]:["January","February","March","April","May","June","July","August","September","October","November","December"][r]} ${i}`;let c=l;if(o==="hijri")try{const g=new Date(i,r,15,12,0,0),v=s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";c=`${new Intl.DateTimeFormat(v,{month:"long",year:"numeric"}).format(g)} <span style="font-size:11px;color:var(--muted);font-weight:500;">(${l})</span>`}catch{}const p=s.lang==="ar"?["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],u=new Date(i,r,1).getDay(),d=new Date(i,r+1,0).getDate(),m=new Date,b=m.getFullYear()===i&&m.getMonth()===r;let k="";for(let g=0;g<u;g++)k+='<div class="calendar-day empty" style="min-height:85px;background:var(--surface-soft);opacity:0.25;border:1px solid var(--line);border-radius:6px;"></div>';const h=Wi((e||[]).filter(g=>!g.deletedAt&&!g.deleted_at));for(let g=1;g<=d;g++){const v=b&&m.getDate()===g,A=`${i}-${String(r+1).padStart(2,"0")}-${String(g).padStart(2,"0")}`;let E="";if(o==="hijri")try{const S=new Date(i,r,g,12,0,0),y=s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";E=`<span style="font-size:9px;color:var(--teal);font-weight:600;">${new Intl.DateTimeFormat(y,{day:"numeric",month:"short"}).format(S)}</span>`}catch{}const I=h.filter(S=>{const y=hi(S.startDate),F=hi(S.dueDate);return!y&&!F?!1:y&&F&&y<=F?A>=y&&A<=F:F===A||y===A});k+=`
      <div class="calendar-day ${v?"is-today":""}" style="min-height:95px;min-width:0;overflow:hidden;border:1px solid ${v?"var(--teal)":"var(--line)"};border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;font-weight:${v?"bold":"600"};color:${v?"var(--teal)":"var(--ink)"};">
          <span>${g}</span>
          ${E}
          ${v?`<span style="font-size:9px;background:var(--teal);color:#fff;border-radius:4px;padding:1px 4px;">${a("اليوم","Today")}</span>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;overflow-y:auto;max-height:85px;">
          ${I.map(S=>{const y=Hn(S);return`
              <div class="calendar-task-pill status-${f(S.status||"not_started")}" data-action="open-task" data-task-id="${f(S.id)}" style="--pill-bg:${y.bgColor};--pill-border:${y.borderColor};--pill-accent:${y.color};--pill-ink:${y.textColor};" title="${f(a(S.titleAr,S.titleEn))} — ${f(y.label)}">
                <span style="font-weight:700;">${f(a(S.titleAr,S.titleEn))}</span>
              </div>
            `}).join("")}
        </div>
      </div>
    `}return`
    <div class="calendar-outer" style="background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;">
      <div class="calendar-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <h3 style="margin:0;font-size:15px;color:var(--ink);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${w("calendar",16)} <span>${c}</span>
        </h3>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="btn btn-ghost btn-sm" data-action="prev-calendar-month" style="font-size:11px;">${w(s.lang==="ar"?"arrow":"arrowLeft",12)} ${a("السابق","Prev")}</button>
          <button class="btn btn-soft btn-sm" data-action="today-calendar-month" style="font-size:11px;">${a("اليوم","Today")}</button>
          <button class="btn btn-ghost btn-sm" data-action="next-calendar-month" style="font-size:11px;">${a("التالي","Next")} ${w(s.lang==="ar"?"arrowLeft":"arrow",12)}</button>
        </div>
      </div>
      <div class="calendar-wrapper" style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <div style="min-width:540px;">
          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;text-align:center;margin-bottom:6px;font-size:11px;font-weight:700;color:var(--ink-soft);">
            ${p.map(g=>`<div style="padding:6px 0;background:var(--surface-soft);border-radius:6px;border:1px solid var(--line);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g}</div>`).join("")}
          </div>

          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;">
            ${k}
          </div>
        </div>
      </div>
    </div>
  `}function Gi(e){const t=(e||[]).filter(h=>!h.deletedAt&&!h.deleted_at).map(h=>({task:h,startObj:da(h.startDate),dueObj:da(h.dueDate)})).filter(h=>h.startObj&&h.dueObj).sort((h,g)=>{const v=h.startObj.getTime()-g.startObj.getTime();return v!==0?v:yi(h.task,g.task,!0)});if(!t.length)return`<div class="empty" style="min-height:300px">${w("calendar",24)}<span>${a("لا توجد مهام مجدولة زمنياً في هذا المشروع.","No scheduled tasks in this project.")}</span></div>`;let n=Math.min(...t.map(h=>h.startObj.getTime())),i=Math.max(...t.map(h=>h.dueObj.getTime()));const r=Math.max(7,Math.ceil((i-n)/864e5)),o=s.timelineScale||(r>45?"month":r>14?"week":"day"),l=Tt()==="hijri"?s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":s.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory";let c="",p="",u=600,d=()=>1,m=()=>1;if(o==="month"){const h=new Date(n);h.setDate(1);const g=new Date(i);g.setMonth(g.getMonth()+1),g.setDate(0);const v=[],A=new Date(h);for(;A<=g;)v.push(new Date(A)),A.setMonth(A.getMonth()+1);const E=Math.max(1,v.length);p=`repeat(${E}, minmax(90px, 1fr))`,u=E*90,c=v.map((I,S)=>{const y=new Intl.DateTimeFormat(l,{month:"short",year:"numeric"}).format(I);return`<div class="timeline-col-head" style="grid-row:1;grid-column:${S+1};">${f(y)}</div>`}).join(""),d=I=>{const S=(I.getFullYear()-h.getFullYear())*12+(I.getMonth()-h.getMonth());return Math.max(1,S+1)},m=(I,S)=>{const y=(S.getFullYear()-I.getFullYear())*12+(S.getMonth()-I.getMonth());return Math.max(1,y+1)}}else if(o==="week"){n-=6048e5,i+=6048e5;const g=Math.max(4,Math.ceil((i-n)/6048e5));p=`repeat(${g}, minmax(70px, 1fr))`,u=g*70;for(let v=0;v<g;v++){const A=new Date(n+v*7*864e5),E=new Intl.DateTimeFormat(l,{month:"short",day:"numeric"}).format(A);c+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${v+1};"><span>${a("أسبوع","W")} ${v+1}</span><span style="font-size:9px;color:var(--muted);">${f(E)}</span></div>`}d=v=>Math.max(1,Math.floor((v.getTime()-n)/6048e5)+1),m=(v,A)=>Math.max(1,Math.ceil((Math.max(0,A.getTime()-v.getTime())+864e5)/6048e5))}else{n-=2592e5,i+=2592e5;const g=Math.max(7,Math.ceil((i-n)/864e5));p=`repeat(${g}, minmax(44px, 1fr))`,u=g*44;for(let v=0;v<g;v++){const A=new Date(n+v*864e5),E=A.getDay()===5||A.getDay()===6,I=new Intl.DateTimeFormat(l,{day:"numeric"}).format(A),S=new Intl.DateTimeFormat(l,{month:"short"}).format(A);c+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${v+1};background:${E?"var(--surface-soft)":"transparent"};"><span>${f(I)}</span><span style="font-size:9px;color:var(--muted);">${f(S)}</span></div>`}d=v=>Math.max(1,Math.floor((v.getTime()-n)/864e5)+1),m=(v,A)=>Math.max(1,Math.round(Math.max(0,A.getTime()-v.getTime())/864e5)+1)}const b=t.map(({task:h})=>{const g=Hn(h);return`
      <div class="timeline-task-cell" data-action="open-task" data-task-id="${f(h.id)}" style="height:48px;padding:6px 12px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;cursor:pointer;background:var(--surface);box-sizing:border-box;" title="${f(a(h.titleAr,h.titleEn))}">
        <span style="width:8px;height:8px;border-radius:50%;background:${g.color};flex-shrink:0;"></span>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;">
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">${f(h.templateId?h.templateId.replace("tpl-","#"):"#")}</span>
            <span style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);">${f(a(h.titleAr,h.titleEn))}</span>
          </div>
          <span style="font-size:9px;color:var(--muted);">${f(g.label)}</span>
        </div>
      </div>
    `}).join(""),k=t.map(({task:h,startObj:g,dueObj:v},A)=>{const E=d(g),I=E+m(g,v),S=A+2,y=Hn(h);return`<div style="display:contents" class="timeline-row" data-task-id="${f(h.id)}" data-row="${A}">
      <div style="grid-row:${S};grid-column:1 / -1;height:48px;border-bottom:1px solid var(--line);pointer-events:none;box-sizing:border-box;"></div>
      <div class="timeline-bar" data-action="open-task" data-task-id="${f(h.id)}" style="grid-row:${S};grid-column:${E} / ${I};align-self:center;margin:0 4px;height:32px;display:flex;align-items:center;background:${y.color};border:1px solid ${y.borderColor};border-radius:6px;padding:4px 10px;color:#fff;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.12);position:relative;z-index:2;transition:transform 0.2s, opacity 0.2s;box-sizing:border-box;" title="${f(a(h.titleAr,h.titleEn))} — ${f(y.label)}">
        <span style="font-weight:700;opacity:0.95;margin-inline-end:4px;">${f(h.templateId?h.templateId.replace("tpl-","#"):"#")}</span> ${f(a(h.titleAr,h.titleEn))}
        ${(h.dependencies||h.customFields?.dependencies||[]).length?`<span style="margin-inline-start:auto;opacity:0.85">${w("link",10)}</span>`:""}
      </div>
    </div>`}).join("");return`
    <div class="timeline-split-wrapper">
      <div class="timeline-left-column">
        <div class="timeline-left-head">
          <span>${a("المهام والجدول","Tasks & Timeline")}</span>
          <span class="badge badge-sm" style="font-size:10px;">${t.length}</span>
        </div>
        <div style="overflow-y:hidden;">
          ${b}
        </div>
      </div>

      <div class="timeline-container" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;position:relative;">
        <div style="display:grid;grid-template-columns:${p};grid-auto-rows:48px;min-width:${u}px;position:relative;">
          ${c}
          ${k}
          <svg class="timeline-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg>
        </div>
      </div>
    </div>
  `}function Ya(e,t){const n=s.timelineView||"gantt",i=s.timelineScale||"month";return`
    <div class="panel">
      <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 class="panel-title">${a("المخطط الزمني والتقويم","Timeline & Calendar")}</h2>
          <p class="panel-subtitle">${a("متابعة تسلسل المهام ومواعيد التسليم وفق المعايير المعمارية العالمية.","Track task flow and milestone deadlines using global engineering standards.")}</p>
        </div>
        
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${n==="gantt"?`
            <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:2px;gap:2px;">
              <button class="btn btn-xs ${i==="day"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="day" style="font-size:10px;padding:3px 8px;">
                ${a("يومي","Day")}
              </button>
              <button class="btn btn-xs ${i==="week"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="week" style="font-size:10px;padding:3px 8px;">
                ${a("أسبوعي","Week")}
              </button>
              <button class="btn btn-xs ${i==="month"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="month" style="font-size:10px;padding:3px 8px;">
                ${a("شهري","Month")}
              </button>
            </div>
          `:""}

          <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:3px;gap:3px;">
            <button class="btn btn-sm ${n==="gantt"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="gantt" style="font-size:11px;padding:4px 10px;">
              ${w("clock",12)} ${a("مخطط جانت","Gantt Chart")}
            </button>
            <button class="btn btn-sm ${n==="calendar"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="calendar" style="font-size:11px;padding:4px 10px;">
              ${w("calendar",12)} ${a("عرض التقويم","Calendar View")}
            </button>
          </div>
        </div>
      </div>
      
      ${n==="calendar"?Vi(e,t):Gi(e)}
    </div>
  `}typeof window<"u"&&(window.__timelineExports={renderTimelinePanel:Ya,renderCalendar:Vi,renderTimeline:Gi});function Za(e){const t=We(s.searches?.tasks||"");return e.filter(n=>{const i=!t||We(`${n.titleAr||""} ${n.titleEn||""} ${n.categoryAr||""} ${n.categoryEn||""}`).includes(t),r=s.taskFilter==="all"||s.taskFilter==="mine"&&ti(n,s.data?.user?.id)||s.taskFilter==="due_soon"&&Ii(n)||s.taskFilter==="overdue"&&Xt(n)||s.taskFilter==="blocked"&&n.status==="blocked"||s.taskFilter==="canceled"&&n.status==="canceled",o=!s.taskProjectFilter||s.taskProjectFilter==="all"||n.projectId===s.taskProjectFilter,l=!s.taskPriorityFilter||s.taskPriorityFilter==="all"||n.priority===s.taskPriorityFilter;return i&&r&&o&&l})}function Dr(){const e=Za((s.data?.tasks||[]).filter(r=>!r.deletedAt&&!r.deleted_at)),t=[["all",P("all")],["mine",a("مسندة لي","Assigned to me")],["due_soon",a("تستحق قريباً","Due soon")],["overdue",P("overdue")],["blocked",P("blocked")],["canceled",P("canceled")]],n=s.myTaskSort||Sn(),i=!!(s.searches?.tasks&&s.searches.tasks.trim()||s.taskFilter&&s.taskFilter!=="all"||s.taskProjectFilter&&s.taskProjectFilter!=="all"||s.taskPriorityFilter&&s.taskPriorityFilter!=="all");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${a("حركة التنفيذ","EXECUTION")}</p>
        <h1>${P("myTasks")}</h1>
        <p>${a("نظّم العمل حسب الحالة، الموعد، والمسؤولية.","Organize work by status, deadline, and ownership.")}</p>
      </div>
      <div class="page-actions">
        ${R("create_tasks")?`<button class="btn btn-primary" data-action="new-task">${w("plus",15)} ${P("addTask")}</button>`:""}
      </div>
    </div>

    <div class="tasks-toolbar">
      <div class="tasks-toolbar-row tasks-toolbar-row-top">
        <div class="segmented-control" role="tablist">
          ${t.map(([r,o])=>`
            <button class="segmented-tab ${s.taskFilter===r?"active":""}" data-action="task-filter" data-filter="${r}" role="tab" aria-selected="${s.taskFilter===r?"true":"false"}">
              ${o}
            </button>
          `).join("")}
        </div>
        <div class="search-box tasks-search-box">
          ${w("search",15)}
          <input data-search="tasks" value="${f(s.searches?.tasks||"")}" placeholder="${a("بحث في المهام...","Search tasks...")}" />
        </div>
      </div>
      <div class="tasks-toolbar-row tasks-toolbar-row-bottom">
        <div class="tasks-toolbar-filters">
          <select class="filter-select select-compact" data-action="task-project-filter" style="min-width:180px;">
            <option value="all">${a("كل المشاريع","All Projects")}</option>
            ${(s.data?.projects||[]).filter(r=>!r.deletedAt&&!r.deleted_at).map(r=>`<option value="${f(r.id)}" ${s.taskProjectFilter===r.id?"selected":""}>${f(a(r.nameAr,r.nameEn))}</option>`).join("")}
          </select>
          <select class="filter-select select-compact" data-action="task-priority-filter" style="min-width:140px;">
            <option value="all">${a("كل الأولويات","All Priorities")}</option>
            <option value="urgent" ${s.taskPriorityFilter==="urgent"?"selected":""}>${a("عاجلة","Urgent")}</option>
            <option value="high" ${s.taskPriorityFilter==="high"?"selected":""}>${a("عالية","High")}</option>
            <option value="medium" ${s.taskPriorityFilter==="medium"?"selected":""}>${a("متوسطة","Medium")}</option>
            <option value="low" ${s.taskPriorityFilter==="low"?"selected":""}>${a("منخفضة","Low")}</option>
          </select>
        </div>
        <div class="tasks-toolbar-sort">
          ${Ja(n,"sort-my-tasks")}
        </div>
      </div>
    </div>

    ${!e.length&&i?`
      <div class="tasks-empty-filter-banner" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 16px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:12px;">
        <span style="font-size:12px;color:var(--ink-soft);display:inline-flex;align-items:center;gap:6px;">${w("checklist",15)} ${a("لا توجد مهام تطابق الفلاتر المحددة حالياً.","No tasks match the active filters.")}</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="clear-task-filters">${w("close",12)} ${a("مسح الفلاتر","Clear filters")}</button>
      </div>
    `:""}
    ${Ka(e,n)}
  `}function Qa(e){return Ci(e,{includeSeconds:!1}).full}function Xi(e=[],t=[],n=!0){const i=s.data?.users||[];let r="";return e.forEach(o=>{const l=i.find(c=>c.id===o)||{name:o,id:o};r+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--ink);">
        ${dt(l,"mini-avatar")}
        <span style="font-weight:500;">${f(a(l.name,l.nameEn||l.name))}</span>
        ${n?`<button type="button" class="btn-remove-chip-user" data-uid="${f(o)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:13px;line-height:1;" title="${a("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),t.forEach(o=>{r+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--teal-soft);border:1px solid var(--teal);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--teal);">
        <span style="display:inline-flex;align-items:center;">${w("globe",11)}</span>
        <span style="font-weight:600;">${f(o)}</span>
        <span style="font-size:9px;background:var(--teal);color:#fff;border-radius:8px;padding:1px 4px;">${a("خارجي","Ext")}</span>
        ${n?`<button type="button" class="btn-remove-chip-ext" data-ext="${f(o)}" style="border:none;background:none;cursor:pointer;color:var(--teal);padding:0 2px;font-size:13px;line-height:1;" title="${a("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),r}function Ji(e=[],t=!0){return e.length?e.map((n,i)=>`
    <div class="reminder-card-row" data-idx="${i}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;">
      <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
        <span style="color:var(--teal);display:inline-flex;align-items:center;">${w("clock",14)}</span>
        <strong style="color:var(--ink);">${f(Qa(n.remindAt))}</strong>
        ${n.noteAr?`<span style="color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${f(n.noteAr)}">(${f(n.noteAr)})</span>`:""}
      </div>
      ${t?`
        <button type="button" class="btn-delete-reminder" data-idx="${i}" data-rem-id="${f(n.id||"")}" style="border:none;background:none;cursor:pointer;color:var(--red);padding:2px 6px;border-radius:4px;display:flex;align-items:center;transition:opacity 0.15s;" title="${a("حذف التذكير","Delete reminder")}">
          ${w("trash",13)}
        </button>
      `:""}
    </div>
  `).join(""):`<div style="font-size:11px;color:var(--muted);padding:6px;text-align:center;">${a("لا توجد مواعيد تذكير مجدولة لهذه المهمة","No scheduled reminders for this task")}</div>`}function Cr(e=null,t=null,n=null){const i=s.data?.templates?.find(y=>y.id===(t||e?.templateId)),r=(s.data?.projects||[]).filter(y=>!y.deletedAt&&!y.deleted_at),o=e?.projectId||n||s.activeProjectId||r[0]?.id||"",l=!e||mt(e),c=!e||re()||R("edit_tasks"),p=l?"":"disabled",u=s.data?.user?.id,d=Array.isArray(e?.customFields?.additionalAssignees)?e.customFields.additionalAssignees:Array.isArray(e?.customFields?.additional_assignees)?e.customFields.additional_assignees:[],m=Array.isArray(e?.customFields?.externalAssignees)?e.customFields.externalAssignees:Array.isArray(e?.customFields?.external_assignees)?e.customFields.external_assignees:[],b=new Map;if(e?.id&&Array.isArray(s.data?.reminders))for(const y of s.data.reminders)(y.taskId===e.id||y.task_id===e.id)&&y.id&&b.set(y.id,y);if(Array.isArray(e?.customFields?.reminders)){for(const y of e.customFields.reminders)if(y&&y.remindAt&&(!y.id||!b.has(y.id))){const F=y.id||`cf_${y.remindAt}_${y.noteAr||""}`;b.has(F)||b.set(F,y)}}let k=Array.from(b.values());!k.length&&e?.remindAt&&(k=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:e.remindAt,noteAr:""}]);const h=e?.progress!==void 0?e.progress:e?.status==="done"?100:e?.status==="review"||e?.status==="approval"?80:e?.status==="in_progress"?50:0,g=d.length>0||m.length>0,v=g?Xi(d,m,l):"",A=Ji(k,l),E=`<form id="task-form" data-task-id="${f(e?.id||"")}" data-initial-progress="${f(String(h))}" data-readonly="${l?"false":"true"}"${t?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${f(e?.typeAr||i?.typeAr||(i?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${f(e?.typeEn||i?.typeEn||(i?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${f(JSON.stringify(d))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${f(JSON.stringify(m))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${f(JSON.stringify(k))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${l?"":`
      <div style="padding:10px 12px;margin-bottom:12px;background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;font-size:11px;color:var(--ink-soft);display:flex;align-items:center;gap:8px;">
        ${w("lock",14)} <span>${a("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <div class="form-grid">
      <!-- Section 1: Basic Details & Standard Library -->
      <div style="font-size:12px;font-weight:700;color:var(--teal);margin:4px 0 2px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
        ${w("checklist",14)} <span>${a("البيانات الأساسية والمكتبة القياسية","Basic Details & Standard Library")}</span>
      </div>

      <div class="field full">
        <label>${a("المشروع التابع له","Project")} *</label>
        <select name="projectId" id="task-project-select" required ${p}>
          ${r.map(y=>`<option value="${f(y.id)}" ${y.id===o?"selected":""}>${f(a(y.nameAr,y.nameEn))} (${f(y.code)})</option>`).join("")}
        </select>
      </div>

      <div class="field full">
        <label>${P("taskTitle")} *</label>
        <input name="titleAr" id="task-title-ar" value="${f(e?.titleAr||i?.nameAr||"")}" placeholder="${a("اسم المخرج أو المهمة","Deliverable or task name")}" required ${p} />
      </div>
      <div class="field">
        <label>${P("nameEn")}</label>
        <input name="titleEn" id="task-title-en" value="${f(e?.titleEn||i?.nameEn||"")}" placeholder="${a("Task / Deliverable Name (EN)","Task / Deliverable Name (EN)")}" ${p} />
      </div>
      <div class="field">
        <label>${P("addFromLibrary")}</label>
        <select name="templateId" id="task-template-select" ${p}>
          <option value="">${a("مهمة مخصصة","Custom task")}</option>
          ${(s.data?.templates||[]).map(y=>`<option value="${f(y.id)}" ${(e?.templateId||t)===y.id?"selected":""}>${f(y.code)} — ${f(a(y.nameAr,y.nameEn))}</option>`).join("")}
        </select>
      </div>

      <!-- Section 2: Ownership & Team -->
      <div style="font-size:12px;font-weight:700;color:var(--teal);margin:12px 0 4px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
        ${w("users",14)} <span>${a("المسؤوليات وفريق العمل","Ownership & Team")}</span>
      </div>

      <div class="field full">
        <label>${a("المسؤول الرئيسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" ${!l||!c?"disabled":""}>
          <option value="">${a("— بدون تحديد —","— Unassigned —")}</option>
          ${(s.data?.users||[]).filter(y=>y.status!=="inactive"||e&&e.assigneeId===y.id).map(y=>`<option value="${f(y.id)}" ${(e?e.assigneeId===y.id:u===y.id)?"selected":""}>${f(a(y.name,y.nameEn||y.name))}${y.status==="inactive"?` (${P("inactiveAccount")})`:""}</option>`).join("")}
        </select>
      </div>

      <!-- قائمة منسدلة موحدة وسريعة للبحث والتحديد للأعضاء والمسؤولين الخارجيين -->
      <div class="field full" style="position:relative;">
        <label style="display:flex;align-items:center;justify-content:space-between;">
          <span>${a("فريق العمل والمسؤولون المشاركون (داخلي وخارجي)","Collaborators & Assignees (Team & External)")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${a("اختر من الفريق أو اكتب اسماً خارجياً واضغط إضافة","Pick team members or type external name")}</span>
        </label>

        <!-- الشارات المحددة حالياً (Pre-rendered for zero layout shift) -->
        <div id="assignees-chips-container" style="display:${g?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${v}
        </div>

        ${l?`
        <!-- حقل البحث والإضافة السريعة -->
        <div style="position:relative;display:flex;gap:6px;">
          <input type="text" id="assignee-combobox-search" placeholder="${a("ابحث عن عضو بالفريق أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          <button type="button" id="btn-add-external-quick" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
            ${w("plus",11)} <span>${a("إضافة كمسؤول خارجي","Add external")}</span>
          </button>
        </div>

        <!-- القائمة المنسدلة للبحث والاختيار -->
        <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
        </div>
        `:""}
      </div>

      <!-- Section 3: Status, Scheduling & Reminders -->
      <div style="font-size:12px;font-weight:700;color:var(--teal);margin:12px 0 4px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
        ${w("clock",14)} <span>${a("الحالة والجدولة والتذكيرات","Status, Scheduling & Reminders")}</span>
      </div>

      <div class="field">
        <label style="display:flex;align-items:center;justify-content:space-between;">
          <span>${P("status")}</span>
          <span id="task-auto-progress-badge" style="font-size:11px;font-weight:600;color:var(--teal);">(${h}%)</span>
        </label>
        <select name="status" id="task-status-select" ${p}>${no().map(([y,F])=>{const te=e?.status===y?!0:y==="review"?R("review_tasks")||R("edit_tasks")||re()||!e?.reviewerId||e?.reviewerId===u:y==="approval"||y==="done"?R("approve_tasks")||R("edit_tasks")||re()||!e?.approverId||e?.approverId===u:!0;return`<option value="${y}" ${e?.status===y?"selected":""}${te?"":" disabled"}>${F}</option>`}).join("")}</select>
      </div>
      <div class="field">
        <label>${P("priority")}</label>
        <select name="priority" ${p}>${["low","medium","high","urgent"].map(y=>`<option value="${y}" ${(e?.priority||"medium")===y?"selected":""}>${Mi(y)}</option>`).join("")}</select>
      </div>
      <div class="field">
        <label>${P("startDate")}</label>
        <input type="date" name="startDate" id="task-start-date" value="${f((e?.startDate||"").split("T")[0])}" ${p} />
      </div>
      <div class="field">
        <label>${P("dueDate")}</label>
        <input type="date" name="dueDate" id="task-due-date" value="${f((e?.dueDate||"").split("T")[0])}" min="${f((e?.startDate||"").split("T")[0])}" ${p} />
      </div>

      <!-- أداة التذكيرات المتعددة التفاعلية -->
      <div class="field full" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;padding:12px;">
        <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <span style="font-weight:600;display:flex;align-items:center;gap:6px;">
            ${w("bell",13)} ${a("تذكيرات المهمة (إشعار نظام + بريد إلكتروني للمسؤول)","Task Reminders (System Notification + Email to Assignee)")}
          </span>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${a("يمكنك إضافة أكثر من موعد تذكير وحذف ما تشاء","Add multiple reminders and delete any")}</span>
        </label>

        <!-- قائمة التذكيرات المضافة (Pre-rendered for zero layout shift) -->
        <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
          ${A}
        </div>

        ${l?`
        <!-- صف إضافة تذكير جديد -->
        <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
          <input type="text" id="new-reminder-note" class="input" placeholder="${a("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
          <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
            ${w("plus",11)} <span>${a("إضافة تذكير","Add Reminder")}</span>
          </button>
        </div>
        `:""}
      </div>

      <!-- Section 4: Details & Deliverables -->
      <div style="font-size:12px;font-weight:700;color:var(--teal);margin:12px 0 4px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
        ${w("edit",14)} <span>${a("تفاصيل ومخرجات المهمة","Task Details & Deliverables")}</span>
      </div>

      <div class="field full">
        <label>${P("description")}</label>
        <textarea name="descriptionAr" placeholder="${a("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${p}>${f(e?.descriptionAr||"")}</textarea>
      </div>
    </div>
    <div class="modal-actions" style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:10px;">
      <div>
        ${e&&(R("delete_tasks")||re())?`
          <button type="button" class="btn btn-ghost" data-action="delete-task" data-task-id="${f(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${a("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${w("trash",14)} ${a("حذف المهمة","Delete Task")}
          </button>
        `:""}
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${P(l?"cancel":"close")}</button>
        ${l?`<button type="submit" class="btn btn-primary">${w("check",14)} ${P(e?"save":"create")}</button>`:""}
      </div>
    </div>
  </form>`;let I=E,S="";if(e){S="modal-lg";const y=Hi(e);I=`
      <div class="task-modal-layout">
        <div class="task-modal-col task-modal-main">
          <h3 style="margin:0 0 15px;font-size:14px;">${a("تفاصيل المهمة","Task Details")}</h3>
          ${E}
        </div>
        <div class="task-modal-col task-modal-side">
          <div class="task-documents-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h3 style="margin:0;font-size:14px;display:flex;align-items:center;gap:6px;">
                ${a("المخططات والملفات","Documents & Files")}
              </h3>
              ${y?`
              <label class="btn btn-soft btn-sm" style="cursor:pointer;margin:0;" id="task-upload-btn">
                ${w("plus",12)} ${a("اختيار ملفات","Choose Files")}
                <input type="file" multiple id="task-upload-input" data-task-id="${f(e.id)}" style="display:none;" />
              </label>
              `:""}
            </div>
            ${y?`
            <div id="task-dropzone" data-action="trigger-upload" data-task-id="${f(e.id)}" style="border:2px dashed var(--border);border-radius:10px;padding:16px 12px;text-align:center;background:var(--surface-soft);cursor:pointer;transition:all 0.2s ease;margin-bottom:12px;">
              <div style="display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;">
                <span style="color:var(--brand-teal);">${w("upload",22)}</span>
                <div style="font-size:12px;font-weight:600;color:var(--ink);">${a("اسحب المخططات والملفات وأفلتها هنا، أو اضغط للتصفح","Drag & drop files here, or click to browse")}</div>
                <div style="font-size:10px;color:var(--muted);">${a(`دعم كامل لملفات CAD و PDF و 3D و الصور حتى ${xe()?"10MB":"10GB"}`,`Full support for CAD, PDF, 3D & images up to ${xe()?"10MB":"10GB"}`)}</div>
              </div>
              <div id="upload-progress-container" style="display:none;margin-top:12px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,0.04);text-align:start;">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink);margin-bottom:6px;gap:8px;">
                  <span id="upload-progress-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${a("جاري الرفع...","Uploading...")}</span>
                  <strong id="upload-progress-percent" style="color:var(--brand-teal);font-variant-numeric:tabular-nums;flex-shrink:0;">0%</strong>
                </div>
                <div style="height:6px;background:var(--line);border-radius:3px;overflow:hidden;position:relative;">
                  <div id="upload-progress-bar" style="width:0%;height:100%;background:linear-gradient(90deg, var(--brand-teal), #00c2cb);border-radius:3px;transition:width 0.15s ease;"></div>
                </div>
              </div>
            </div>
            `:`
            <div style="padding:10px 12px;margin-bottom:12px;background:var(--surface-soft);border:1px dashed var(--line);border-radius:8px;font-size:11px;color:var(--muted);text-align:center;display:flex;align-items:center;justify-content:center;gap:6px;">
              ${w("lock",13)} <span>${a("إرفاق ورفع الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","File attachments restricted to project managers and task assignees.")}</span>
            </div>
            `}
            <div id="task-documents-list">${to(e)}</div>
          </div>
          <div class="task-comments-section" style="flex:1;display:flex;flex-direction:column;">
            <h3 style="margin:0 0 15px;font-size:14px;">${a("النقاشات والتعليقات","Discussion & Comments")}</h3>
            <div id="task-comments-list" style="flex:1;min-height:200px;max-height:300px;overflow-y:auto;background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:15px;margin-bottom:15px;">${Ki(e)}</div>
            <form id="task-comment-form" data-task-id="${f(e.id)}" style="display:flex;gap:8px;position:relative;">
              <input type="text" name="content" autocomplete="off" placeholder="${a("اكتب تعليقاً... (استخدم @ للإشارة)","Write a comment... (use @ to mention)")}" style="flex:1;padding:10px 15px;border-radius:20px;border:1px solid var(--border);font-size:13px;" required />
              <button type="submit" class="btn btn-primary" style="border-radius:20px;padding:0 20px;">${a("إرسال","Send")}</button>
              <div id="mention-dropdown" style="display:none;position:absolute;bottom:45px;left:0;right:0;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.1);max-height:150px;overflow-y:auto;z-index:10;padding:5px;"></div>
            </form>
          </div>
        </div>
      </div>
    `}document.getElementById("modal-root").innerHTML=vn(e?a("تعديل المهمة","Edit task"):P("addTask"),a("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),I,"task",S),eo(e)}function eo(e){const t=document.getElementById("modal-root");if(!t)return;const n=t.querySelector("#task-form"),i=n?.dataset?.readonly!=="true",r=t.querySelector("#task-start-date"),o=t.querySelector("#task-due-date");r&&o&&(r.addEventListener("change",()=>{o.min=r.value||"",o.value&&r.value&&r.value>o.value&&(o.value=r.value)}),o.addEventListener("change",()=>{r.value&&o.value&&o.value<r.value&&(o.value=r.value)}));const l=t.querySelector("#task-additional-assignees-input"),c=t.querySelector("#task-external-assignees-input"),p=t.querySelector("#assignees-chips-container"),u=t.querySelector("#assignee-combobox-search"),d=t.querySelector("#assignee-combobox-dropdown"),m=t.querySelector("#btn-add-external-quick");let b=[];try{b=JSON.parse(l?.value||"[]")}catch{b=[]}let k=[];try{k=JSON.parse(c?.value||"[]")}catch{k=[]}function h(){l&&(l.value=JSON.stringify(b)),c&&(c.value=JSON.stringify(k))}function g(){if(p){if(b.length===0&&k.length===0){p.style.display="none",p.innerHTML="",h();return}p.style.display="flex",p.innerHTML=Xi(b,k,i),h()}}function v(U=""){if(!d||!i)return;const X=U.trim().toLowerCase(),z=(s.data?.users||[]).filter($=>$.status!=="inactive"),q=t.querySelector("#task-primary-assignee")?.value,G=z.filter($=>{if($.id===q)return!1;if(!X)return!0;const T=($.name||"").toLowerCase(),D=($.nameEn||"").toLowerCase(),M=($.email||"").toLowerCase();return T.includes(X)||D.includes(X)||M.includes(X)});let _="";X&&(_+=`
        <div class="dropdown-ext-action" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--teal-soft);color:var(--teal);border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-bottom:4px;">
          <span style="display:flex;align-items:center;gap:4px;">${w("plus",11)} <span>${a("إضافة مسؤول خارجي:","Add external assignee:")} "${f(U.trim())}"</span></span>
          <span style="font-size:10px;background:var(--teal);color:#fff;border-radius:4px;padding:2px 6px;">${a("إضافة سريعة","Quick Add")}</span>
        </div>
      `),G.length===0&&!X?_+=`<div style="padding:10px;font-size:11px;color:var(--muted);text-align:center;">${a("لا يوجد مستخدمين آخرين","No other users")}</div>`:G.forEach($=>{const T=b.includes($.id);_+=`
          <div class="combobox-user-row" data-uid="${f($.id)}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;cursor:pointer;transition:background 0.1s;font-size:12px;margin-bottom:2px;">
            <div style="display:inline-flex;align-items:center;gap:8px;">
              <input type="checkbox" class="user-chk" data-uid="${f($.id)}" ${T?"checked":""} style="margin:0;cursor:pointer;pointer-events:none;" />
              ${dt($,"mini-avatar")}
              <div>
                <strong style="color:var(--ink);">${f(a($.name,$.nameEn||$.name))}</strong>
                <span style="font-size:10px;color:var(--muted);display:block;">${f(a($.jobTitleAr,$.jobTitleEn)||$.email||"")}</span>
              </div>
            </div>
            ${T?`<span style="display:inline-flex;align-items:center;color:var(--teal);">${w("check",13)}</span>`:""}
          </div>
        `}),d.innerHTML=_,d.style.display="block"}h(),u&&(u.addEventListener("focus",()=>{v(u.value)}),u.addEventListener("input",()=>{const U=u.value.trim();v(U),m&&(m.style.display=U.length>1?"inline-flex":"none")}),u.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault();const X=u.value.trim();X&&(k.includes(X)||(k.push(X),g()),u.value="",m&&(m.style.display="none"),d&&(d.style.display="none"))}})),m&&m.addEventListener("click",()=>{const U=u?.value.trim();U&&(k.includes(U)||(k.push(U),g()),u.value="",m.style.display="none",d&&(d.style.display="none"))}),d&&d.addEventListener("click",U=>{if(U.target.closest(".dropdown-ext-action")){const z=u?.value.trim();z&&!k.includes(z)&&(k.push(z),g()),u&&(u.value=""),m&&(m.style.display="none"),d.style.display="none";return}const X=U.target.closest(".combobox-user-row");if(X){const z=X.dataset.uid;b.includes(z)?b=b.filter(q=>q!==z):b.push(z),g(),v(u?.value||"")}}),p&&p.addEventListener("click",U=>{const X=U.target.closest(".btn-remove-chip-user");if(X){const q=X.dataset.uid;b=b.filter(G=>G!==q),g(),d&&d.style.display==="block"&&v(u?.value||"");return}const z=U.target.closest(".btn-remove-chip-ext");if(z){const q=z.dataset.ext;k=k.filter(G=>G!==q),g()}});const A=t.querySelector("#task-reminders-input"),E=t.querySelector("#task-deleted-reminders-input"),I=t.querySelector("#task-reminders-list"),S=t.querySelector("#new-reminder-datetime"),y=t.querySelector("#new-reminder-note"),F=t.querySelector("#btn-add-reminder");let te=[];try{te=JSON.parse(A?.value||"[]")}catch{te=[]}Array.isArray(te)||(te=[]);const Q=[];function Z(){I&&(A&&(A.value=JSON.stringify(te)),E&&(E.value=JSON.stringify(Q)),I.innerHTML=Ji(te,i))}F&&i&&F.addEventListener("click",()=>{const U=S?.value;if(!U){oe(a("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const X=new Date(U);if(isNaN(X.getTime())){oe(a("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const z=y?.value.trim()||"",q={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:X.toISOString(),noteAr:z};te.push(q),S&&(S.value=""),y&&(y.value=""),Z(),oe(a("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),I&&i&&I.addEventListener("click",U=>{const X=U.target.closest(".btn-delete-reminder");if(X){const z=Number(X.dataset.idx),q=X.dataset.remId;!isNaN(z)&&z>=0&&z<te.length&&(te.splice(z,1),q&&!q.startsWith("rem_temp_")&&!Q.includes(q)&&Q.push(q),Z(),oe(a("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),n&&n.addEventListener("mousedown",U=>{d?.contains(U.target)||u?.contains(U.target)||m?.contains(U.target)||(d&&(d.style.display="none"),m&&(m.style.display="none"))}),e&&e.id&&!e.id.startsWith("demo_")&&Xe(`/api/tasks/${encodeURIComponent(e.id)}/comments`,{silent:!0}).then(U=>{if(U&&Array.isArray(U.comments)){s.data&&!s.data.comments&&(s.data.comments=[]);const X=new Map((s.data?.comments||[]).map(q=>[q.id,q]));for(const q of U.comments)X.set(q.id,q);s.data&&(s.data.comments=Array.from(X.values()));const z=document.getElementById("task-comments-list");z&&document.getElementById("task-comment-form")?.dataset?.taskId===e.id&&(z.innerHTML=Ki(e))}}).catch(()=>{})}function Ki(e){if(!e)return"";const t=(s.data?.comments||[]).filter(n=>(n.taskId===e.id||n.task_id===e.id)&&!n.deletedAt&&!n.deleted_at).sort((n,i)=>(new Date(n.createdAt).getTime()||0)-(new Date(i.createdAt).getTime()||0));return t.length?`<div style="display:flex;flex-direction:column;gap:12px;">${t.map(n=>{const i=n.user||(s.data?.users||[]).find(p=>p.id===n.userId)||s.data?.user||{name:"DARC Member",id:""},r=!!(i.id&&s.data?.user?.id&&i.id===s.data?.user?.id),o=r||typeof re=="function"&&re(),l=f(n.content).replace(/@([\p{L}\p{N}_.\-]+)/gu,'<strong class="comment-mention">@$1</strong>'),c=Ci(n.createdAt,{includeSeconds:!1}).full||ft(n.createdAt,!0);return`
      <div class="task-comment-item ${r?"is-me":"is-other"}" data-comment-id="${f(n.id)}" style="display:flex;gap:10px;flex-direction:${r?"row-reverse":"row"};">
        ${dt(i)}
        <div style="display:flex;flex-direction:column;align-items:${r?"flex-end":"flex-start"};max-width:85%;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:var(--ink);">${f(a(i.name,i.nameEn||i.name))}</strong>
            <span style="font-size:10px;color:var(--muted);">${f(c)}</span>
            ${o?`
              <div class="comment-item-actions" style="display:inline-flex;align-items:center;gap:3px;margin-inline-start:6px;">
                <button type="button" class="btn-comment-action" data-action="edit-task-comment" data-comment-id="${f(n.id)}" data-task-id="${f(e.id)}" title="${a("تعديل التعليق","Edit comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;" onmouseover="this.style.color='var(--blue)'" onmouseout="this.style.color='var(--muted)'">
                  ${w("edit",12)}
                </button>
                <button type="button" class="btn-comment-action" data-action="delete-task-comment" data-comment-id="${f(n.id)}" data-task-id="${f(e.id)}" title="${a("حذف التعليق","Delete comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;" onmouseover="this.style.color='var(--red)'" onmouseout="this.style.color='var(--muted)'">
                  ${w("trash",12)}
                </button>
              </div>
            `:""}
          </div>
          <div id="comment-bubble-${f(n.id)}" class="task-comment-bubble ${r?"is-me":"is-other"}">${l}</div>
        </div>
      </div>
    `}).join("")}</div>`:`<div class="empty" style="padding:40px 10px;min-height:auto;">${w("chat",18)}<span style="font-size:12px;">${a("لا توجد تعليقات","No comments yet")}</span></div>`}function to(e){if(!e)return"";const t=(s.data?.documents||[]).filter(i=>(i.taskId===e.id||i.task_id===e.id)&&!i.deletedAt&&!i.deleted_at).sort((i,r)=>(new Date(r.createdAt).getTime()||0)-(new Date(i.createdAt).getTime()||0));if(!t.length)return`<div class="empty" style="padding:20px 10px;min-height:auto;">${w("document",18)}<span style="font-size:12px;">${a("لا توجد ملفات مرفوعة","No documents uploaded")}</span></div>`;const n=Hi(e);return`<div class="doc-list" style="display:flex;flex-direction:column;gap:8px;">${t.map(i=>`
    <div class="doc-item" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;transition:background 0.15s ease;flex-wrap:wrap;gap:8px;">
      <div style="display:flex;align-items:center;gap:10px;overflow:hidden;flex:1;min-width:160px;cursor:pointer;" data-action="preview-doc" data-doc-id="${f(i.id)}">
        ${ii(i,null,"mini")}
        <div style="display:flex;flex-direction:column;overflow:hidden;flex:1;min-width:0;">
          <strong style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;color:var(--ink);" title="${f(i.originalName)}">${f(i.originalName)}</strong>
          <span style="font-size:11px;color:var(--muted);">${ft(i.createdAt,!0)} · ${f(i.user?a(i.user.name,i.user.nameEn||i.user.name):"Team Member")} · ${(i.size||0)>1048576?((i.size||0)/1048576).toFixed(1)+"MB":Math.round((i.size||0)/1024)+"KB"}</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="copy-doc-link" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${a("نسخ رابط Google Drive","Copy Drive link")}">${w("link",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="preview-doc" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${a("معاينة المخطط في نافذة منبثقة","Preview in popup modal")}">${w("eye",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="download-doc" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--blue);display:inline-flex;align-items:center;justify-content:center;" title="${a("تحميل المخطط","Download")}">${w("download",14)}</button>
        ${n&&(R("review_tasks")||R("approve_tasks")||R("upload_documents")||re())?`
          <select class="doc-status-select select-compact" data-doc-id="${f(i.id)}" style="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;min-height:32px;">
            <option value="draft" ${i.status==="draft"?"selected":""}>${a("مسودة","Draft")}</option>
            ${R("review_tasks")||re()?`<option value="review" ${i.status==="review"?"selected":""}>${a("مراجعة","Review")}</option>`:""}
            ${R("approve_tasks")||re()?`<option value="approved" ${i.status==="approved"?"selected":""}>${a("معتمد","Approved")}</option>`:""}
            <option value="superseded" ${i.status==="superseded"?"selected":""}>${a("ملغى","Superseded")}</option>
          </select>
        `:""}
        ${n&&(R("upload_documents")||re())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="rename-doc" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;" title="${a("إعادة تسمية","Rename")}">${w("edit",14)}</button>`:""}
        ${n&&(R("delete_documents")||re())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="delete-doc" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--red);" title="${a("حذف","Delete")}">${w("trash",14)}</button>`:""}
      </div>
    </div>
  `).join("")}</div>`}function no(){return[["not_started",P("notStarted")],["in_progress",P("inProgress")],["review",P("review")],["approval",P("approval")],["done",P("done")],["blocked",P("blocked")],["canceled",P("canceled")]]}var la="";function Ir(){const e=document.querySelector(".timeline-container > div"),t=document.querySelector(".timeline-svg");if(!e||!t)return;const n=Array.from(document.querySelectorAll(".timeline-bar")),i=e.getBoundingClientRect(),r=new Map((s.data?.tasks||[]).map(d=>[d.id,d])),o=n.map(d=>{const m=d.dataset.taskId,b=r.get(m),k=(b?.dependencies||b?.customFields?.dependencies||[]).join(",");return`${m}:${b?.startDate||""}:${b?.dueDate||""}:${k}`}).join("|"),l=`${Math.round(i.width)}_${s.lang}_${o}`;if(l===la&&t.hasChildNodes())return;la=l,t.innerHTML="";const c={};n.forEach(d=>{const m=d.getBoundingClientRect();c[d.dataset.taskId]={left:m.left-i.left,right:m.right-i.left,top:m.top-i.top,bottom:m.bottom-i.top,width:m.width,height:m.height,center:m.top-i.top+m.height/2}});let p="";const u=s.lang==="ar";n.forEach(d=>{const m=d.dataset.taskId,b=(s.data?.tasks||[]).find(g=>g.id===m),k=b?.dependencies||b?.customFields?.dependencies||[];if(!b||!k.length)return;const h=c[m];h&&k.forEach(g=>{const v=c[g];if(!v)return;const A=u?v.left:v.right,E=v.center,I=u?h.right:h.left,S=h.center,y=A+(u?-20:20);p+=`<path d="M ${A} ${E} C ${y} ${E}, ${y} ${S}, ${I} ${S}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead)" opacity="0.6"/>`})}),t.innerHTML=`
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--ink-soft)" />
      </marker>
    </defs>
    ${p}
  `}var Mr="wss://yjfmrpwkjstxldnwegob.supabase.co/realtime/v1/websocket?apikey=sb_publishable_Zr7mRIWo5djcRpwq4Ihl0A_Eb3AA8gJ&vsn=1.0.0",io=typeof navigator<"u"&&!!navigator.connection?.saveData,Lr=3e5,Pr=io?1e4:3e4,jr=io?500:250,Rr=25e3,Nr=45e3,zr=50,si=null,ca=!1,nn=!1,Dt=null,de=null,Ln=null,Rt=null,Ge=null,di=null,Ct=null,pa=0,Nt=0,je=!1,Ht=Date.now(),vi=0,Cn=null,Vn=0,ao=null,oo=0,ro=0;function so(){return!!(de&&de.readyState===1)}function Br(){return{connected:so(),hibernating:je,reconnectAttempts:Nt,latencyMs:ao,carrierDrops:oo,messagesReceived:ro,lastActivity:Ht,socketReadyState:de?de.readyState:3}}typeof window<"u"&&(window.getRealtimeDiagnostics=Br);var Oe=new Map;function Or(e){if(!e||typeof e!="string")return;const t=Date.now();Oe.set(e,t);for(const[n,i]of Oe.entries())t-i>4e3&&Oe.delete(n);if(Oe.size>zr){const n=Oe.keys().next().value;n&&Oe.delete(n)}}function qt(){return Qn()}function xe(){return typeof window>"u"?!1:!!(s.data?.isDemo||s.currentUser?.isDemo||s.data?.user&&(s.data.user.id==="usr_demo"||s.data.user.isDemo)||s.currentUser&&(s.currentUser.id==="usr_demo"||s.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}var Gn=new Set(["__proto__","constructor","prototype"]),lo=new Set(["custom_fields","permissions","details"]);function an(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(an);const t={};for(const[n,i]of Object.entries(e)){if(Gn.has(n))continue;const r=n.indexOf("_")===-1?n:n.replace(/_([a-z0-9])/g,(o,l)=>l.toUpperCase());Gn.has(r)||(t[r]=i!==null&&typeof i=="object"&&!lo.has(n)?an(i):i)}return t}function on(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(on);const t={};for(const[n,i]of Object.entries(e))Gn.has(n)||(t[n]=i!==null&&typeof i=="object"&&!lo.has(n)?on(i):i);return t}function Mt(e){if(!e||!s.data||!Array.isArray(s.data.tasks)||!Array.isArray(s.data.projects))return;const t=s.data.projects.find(p=>p.id===e);if(!t)return;const n=s.data.tasks.filter(p=>p.projectId===e&&!p.deletedAt&&!p.deleted_at).filter(p=>p.status!=="canceled");let i=0,r=0;for(const p of n){const u=Number(p.weight)||1,d=Number(p.progress)||0;i+=u,r+=u*(d/100)}const o=i>0?Math.round(r/i*100):0;t.progress!==o&&(t.progress=o),t.totalWeight=i;const l=n.length>0,c=l&&n.every(p=>p.status==="done"||p.status==="completed");l&&c&&o===100?t.lifecycle="completed":t.lifecycle==="completed"&&(!c||o<100)&&(t.lifecycle="active")}function Pn(){if(typeof document>"u")return;const e=document.querySelector('[data-action="show-notifications"]');if(!e)return;const t=(s.data?.notifications||[]).filter(i=>!ot(i)).length;let n=e.querySelector(".notification-dot");t>0?n||e.insertAdjacentHTML("beforeend",'<span class="notification-dot"></span>'):n&&n.remove()}function Fr(){if(!(typeof window>"u"))try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;(!Dt||Dt.state==="closed")&&(Dt=new e),Dt.state==="suspended"&&Dt.resume().catch(()=>{});const t=Dt,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(587.33,t.currentTime),n.frequency.exponentialRampToValueAtTime(880,t.currentTime+.15),i.gain.setValueAtTime(.06,t.currentTime),i.gain.exponentialRampToValueAtTime(.001,t.currentTime+.35),n.connect(i),i.connect(t.destination),n.start(),n.stop(t.currentTime+.36)}catch{}}function Yi(e){return e?["review","approval","blocked"].includes(e)?"review":["done","completed"].includes(e)?"done":e==="in_progress"?"in_progress":"not_started":"not_started"}typeof window<"u"&&(window.getColumnKeyForStatus=Yi);function co(){const e=s.view==="project-detail"?s.projectTaskSort||s.taskSortPref:s.myTaskSort||s.taskSortPref;if(e)return e;try{if(typeof localStorage<"u")return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{}return"custom"}function ri(){return typeof window>"u"?!1:!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask)}function po(e,t,n){const i=e.querySelector(".empty");if(i&&(i.style.display="none"),co()==="custom"&&n){const r=Se(n),o=new Map((s.data?.tasks||[]).map(c=>[c.id,c])),l=Array.from(e.querySelectorAll(".task-card")).find(c=>{const p=o.get(c.dataset.taskId);return p&&Se(p)>r});if(l){e.insertBefore(t,l);return}}i&&i.parentNode===e?e.insertBefore(t,i):e.appendChild(t)}function uo(e){return!e||!s||s.view!=="tasks"&&s.view!=="project-detail"?!0:Ca(e)}function fo(e,t,n){if(typeof document>"u"||!e)return!1;if(ri())return window._pendingRenderAfterDrag=!0,!0;const i=document.querySelector(`.task-card[data-task-id="${e}"]`);if(!i)return!1;if(n==="DELETE"||t?.deletedAt||t?.deleted_at){const d=i.closest(".board-column");if(i.remove(),d){const m=d.querySelectorAll('.task-card:not([style*="display: none"])'),b=d.querySelector(".board-count");if(b&&(b.textContent=String(m.length)),m.length===0){const k=d.querySelector(".board-cards"),h=k?.querySelector(".empty");if(h)h.style.display="";else if(k){const g=typeof window.t=="function"?window.t("noTasks"):"No tasks";k.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${g}</div>`)}}}return!0}const r=(s.data?.tasks||[]).find(d=>d.id===e);if(!r)return!1;const o=i.closest(".board-column"),l=o&&o.dataset.status||"not_started",c=Yi(r.status);if(!uo(r)){if(i.remove(),o){const d=o.querySelectorAll('.task-card:not([style*="display: none"])'),m=o.querySelector(".board-count");if(m&&(m.textContent=String(d.length)),d.length===0){const b=o.querySelector(".board-cards"),k=b?.querySelector(".empty");if(k)k.style.display="";else if(b){const h=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";b.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${h}</div>`)}}}return!0}const p=document.createElement("div");p.innerHTML=ai(r);const u=p.firstElementChild;if(!u)return!1;if(o&&l!==c){const d=document.querySelector(`.board-column[data-status="${c}"]`);if(d){const m=d.querySelector(".board-cards");if(m){po(m,u,r),i.remove();const b=o.querySelectorAll('.task-card:not([style*="display: none"])'),k=o.querySelector(".board-count");if(k&&(k.textContent=String(b.length)),b.length===0){const v=o.querySelector(".board-cards .empty");if(v)v.style.display="";else{const A=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";o.querySelector(".board-cards")?.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${A}</div>`)}}const h=d.querySelectorAll('.task-card:not([style*="display: none"])'),g=d.querySelector(".board-count");g&&(g.textContent=String(h.length))}else i.replaceWith(u)}else i.replaceWith(u)}else i.replaceWith(u);return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),u.style.transition="box-shadow 0.3s ease",u.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{u&&(u.style.boxShadow="")},800),!0}function Ur(e){if(typeof document>"u"||!Array.isArray(e))return!1;if(ri())return window._pendingRenderAfterDrag=!0,!0;let t=!1;const n=new Set;for(const i of e)if(i.id){const r=document.querySelector(`.task-card[data-task-id="${i.id}"]`);if(r){const l=r.closest(".board-column");l&&n.add(l)}fo(i.id,i)&&(t=!0);const o=document.querySelector(`.task-card[data-task-id="${i.id}"]`);if(o){const l=o.closest(".board-column");l&&n.add(l)}}if(co()==="custom"&&s.data?.tasks&&n.size>0){const i=new Map(s.data.tasks.map(r=>[r.id,r]));n.forEach(r=>{const o=r.querySelector(".board-cards");if(!o)return;const l=o.querySelector(".empty"),c=Array.from(o.querySelectorAll(".task-card"));c.length<=1||(c.sort((p,u)=>{const d=i.get(p.dataset.taskId),m=i.get(u.dataset.taskId);return Se(d)-Se(m)}),c.forEach(p=>{l&&l.parentNode===o?o.insertBefore(p,l):o.appendChild(p)}))})}return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),t}function Hr(e){if(typeof document>"u"||!e||!e.id)return!1;if(ri())return window._pendingRenderAfterDrag=!0,!0;if(document.querySelector(`.task-card[data-task-id="${e.id}"]`)||!uo(e))return!0;const t=Yi(e.status),n=document.querySelector(`.board-column[data-status="${t}"]`);if(!n)return!1;const i=n.querySelector(".board-cards");if(!i)return!1;const r=document.createElement("div");r.innerHTML=ai(e);const o=r.firstElementChild;if(!o)return!1;po(i,o,e);const l=n.querySelectorAll('.task-card:not([style*="display: none"])'),c=n.querySelector(".board-count");return c&&(c.textContent=String(l.length)),typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),o.style.transition="box-shadow 0.3s ease",o.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{o&&(o.style.boxShadow="")},1e3),!0}function qr(){if(!(typeof window>"u"||typeof document>"u")){if(ri()){window._pendingRenderAfterDrag=!0;return}if(typeof requestAnimationFrame>"u"){typeof ye=="function"?ye():typeof Ve=="function"&&Ve();return}Cn&&cancelAnimationFrame(Cn),Cn=requestAnimationFrame(()=>{Cn=null,typeof ye=="function"?ye():typeof Ve=="function"&&Ve()})}}function jn(e,t,n,i){if(!s.data||!e)return!1;if(e==="company"){const k=n?on(an(n)):null;if(k){if(s.data.company={...s.data.company,...k},typeof localStorage<"u"&&k.logoUrl&&!xe())try{localStorage.setItem("darc_company_logo",k.logoUrl)}catch{}return Ve(),!0}return!1}if(!["tasks","projects","comments","documents","notifications"].includes(e))return!1;const r=n?on(an(n)):null,o=i?on(an(i)):null,l=r&&r.id||o&&o.id;if(!l&&t!=="BATCH_REORDER")return!1;const c=r?._clientMutationId||r?.clientMutationId||o?._clientMutationId;if(c&&Oe.has(c))return!0;const p=typeof window<"u";if(l&&(Oe.has(l)||p&&window._recentlyMovedTasks?.has?.(l))){const k=p?window._recentlyMovedTasks?.get?.(l):null,h=(s.data[e]||[]).find(A=>A.id===l),g=r?.updatedAt||r?.updated_at,v=g?new Date(g).getTime():NaN;if(k&&Date.now()-k.timestamp<5e3&&(isNaN(v)||v<=k.timestamp+1500))return!0;if(h&&r&&r.updatedAt&&h.updatedAt){const A=new Date(h.updatedAt).getTime();if(!isNaN(v)&&!isNaN(A)&&v<A)return!0}}const u=s.data?.user?.roleId==="admin"||s.data?.user?.role_id==="admin";if(r&&e==="notifications"){const k=r.userId||r.user_id;if(k&&k!==s.data?.user?.id)return!1}else if(!u&&r&&(e==="tasks"||e==="documents"||e==="comments")){const k=r.projectId||(e==="comments"?s.data?.tasks?.find(h=>h.id===r.taskId)?.projectId:null);if(k&&!s.data?.projects?.some(h=>h.id===k))return st("missing_project_dependency"),!1}Array.isArray(s.data[e])||(s.data[e]=[]);const d=s.data[e];let m=!1;const b=!!(r?.deletedAt||r?.deleted_at);if(t==="BATCH_REORDER"&&Array.isArray(r?.items)){const k=new Set,h=new Set((s.data?.projects||[]).map(g=>g.id));for(const g of r.items){if(!g?.id)continue;const v=d.find(A=>A.id===g.id);if(v){const A=v.projectId||g.projectId||g.project_id;if(!u&&A&&!h.has(A))continue;const E=typeof window<"u"?window._recentlyMovedTasks?.get?.(g.id):null;if(E&&Date.now()-E.timestamp<5e3){const S=g.updatedAt?new Date(g.updatedAt).getTime():NaN;if(isNaN(S)||S<=E.timestamp+1500)continue}g.status&&v.status!==g.status&&(v.status=g.status,m=!0);const I=typeof g.sortOrder=="number"&&Number.isFinite(g.sortOrder)?g.sortOrder:typeof g.sort_order=="number"&&Number.isFinite(g.sort_order)?g.sort_order:null;I!==null&&Se(v)!==I&&(v.sortOrder=I,v.sort_order=I,v.customFields||(v.customFields={}),v.customFields.sortOrder=I,v.customFields.sort_order=I,m=!0),typeof g.progress=="number"&&v.progress!==g.progress&&(v.progress=g.progress,m=!0),g.updatedAt&&(v.updatedAt=g.updatedAt),v.projectId&&k.add(v.projectId)}}m&&e==="tasks"&&k.forEach(g=>Mt(g))}else if(t==="DELETE"||b){const k=d.length;let h=null;e==="tasks"&&(h=d.find(g=>g.id===l)?.projectId||o?.projectId||r?.projectId),s.data[e]=d.filter(g=>g.id!==l),s.data[e].length!==k&&(m=!0),e==="tasks"&&h?Mt(h):e==="projects"?Array.isArray(s.data.tasks)&&(s.data.tasks=s.data.tasks.filter(g=>g.projectId!==l)):e==="notifications"&&(Pn(),typeof bt=="function"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&bt())}else if(t==="UPDATE"&&r){const k=d.findIndex(h=>h.id===l);if(k!==-1){const h=d[k],g=h.updatedAt||h.updated_at||h.createdAt||h.created_at,v=r.updatedAt||r.updated_at||r.createdAt||r.created_at;if(g&&v){const A=new Date(g).getTime(),E=new Date(v).getTime();if(!isNaN(A)&&!isNaN(E)&&E<A)return!0}for(const[A,E]of Object.entries(r))Gn.has(A)||(d[k][A]=E);m=!0}else d.unshift(r),m=!0;e==="tasks"?(r.projectId&&Mt(r.projectId),o?.projectId&&o.projectId!==r.projectId&&Mt(o.projectId)):e==="notifications"&&(Pn(),typeof bt=="function"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&bt())}else if(t==="INSERT"&&r){if(d.some(k=>k.id===l)||(d.unshift(r),m=!0),e==="tasks"&&r.projectId)Mt(r.projectId);else if(e==="notifications"){const k=s.data?.user?.id,h=r.userId||r.user_id,g=ot(r);if(k&&h===k&&!g){Pn();const v=s.lang==="ar"?r.titleAr||r.messageAr||r.bodyAr||r.content||r.titleEn||a("إشعار جديد","New notification"):r.titleEn||r.messageEn||r.bodyEn||(r.content!==r.titleAr&&r.content!==r.messageAr?r.content:"")||r.titleAr||a("إشعار جديد","New notification");v&&oe(v,!1);const A=s.lang==="ar"?r.messageAr||r.bodyAr||r.content||"":r.messageEn||r.bodyEn||r.content||"",E=r.taskId?r.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(r.projectId)}&task=${encodeURIComponent(r.taskId)}`:`${window.location.origin}/#tasks?task=${encodeURIComponent(r.taskId)}`:r.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(r.projectId)}`:window.location.href;hr({title:v,body:A,icon:"/favicon.ico",tag:r.id||"darc-alert",url:E}).catch(()=>{}),typeof bt=="function"&&document.querySelector(".modal-notifications")&&bt()}}}if(m){ln();let k=!1;e==="tasks"&&((t==="UPDATE"||t==="DELETE"||b)&&(r||l)?k=fo(l,r,b?"DELETE":t):t==="BATCH_REORDER"&&Array.isArray(r?.items)?k=Ur(r.items):t==="INSERT"&&r&&r.id&&(k=Hr(r)));const h=e==="tasks"?r?.id||o?.id||l:r?.taskId||o?.taskId;if(h&&typeof document<"u"){const g=document.getElementById("task-form");if(e==="tasks"&&g&&g.dataset.taskId===h){if(t==="DELETE"||b)typeof Ft=="function"&&Ft(),oe(a("تم حذف هذه المهمة من قبل عضو آخر في الفريق.","This task was deleted by another team member."),!0);else if(t==="UPDATE"&&r){const A=(s.data?.tasks||[]).find(E=>E.id===h);if(A)if(g.dataset.dirty==="true"){if(!g.querySelector(".realtime-stale-banner")){const E=document.createElement("div");E.className="realtime-stale-banner",E.style.cssText="grid-column:1/-1;padding:10px 12px;margin-bottom:10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);color:var(--ink);font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;",E.innerHTML=`<span>${a("قام عضو آخر بتحديث هذه المهمة أثناء تعديلك لها.","Another team member updated this task while you are editing.")}</span><button type="button" class="btn btn-soft btn-sm" data-action="open-task" data-task-id="${f(h)}">${a("تحديث النموذج","Reload")}</button>`,g.prepend(E)}}else{const E=g.querySelector('input[name="titleAr"]'),I=g.querySelector('input[name="titleEn"]'),S=g.querySelector('select[name="status"]'),y=g.querySelector('select[name="priority"]'),F=g.querySelector('select[name="assigneeId"]'),te=g.querySelector('input[name="startDate"]'),Q=g.querySelector('input[name="dueDate"]'),Z=g.querySelector('textarea[name="descriptionAr"]'),U=g.querySelector("#task-auto-progress-badge");E&&A.titleAr!==void 0&&(E.value=A.titleAr||""),I&&A.titleEn!==void 0&&(I.value=A.titleEn||""),S&&A.status&&(S.value=A.status),y&&A.priority&&(y.value=A.priority),F&&(F.value=A.assigneeId||""),te&&(te.value=(A.startDate||"").split("T")[0]),Q&&(Q.value=(A.dueDate||"").split("T")[0]),Z&&A.descriptionAr!==void 0&&(Z.value=A.descriptionAr||""),U&&A.progress!==void 0&&(U.textContent=`(${A.progress}%)`,U.dataset.initialProgress=String(A.progress)),oe(a("تمت مزامنة تحديثات المهمة تلقائياً.","Task updates synced automatically."))}}}const v=(s.data?.tasks||[]).find(A=>A.id===h);if(v){if(e==="comments"){const A=document.getElementById("task-comment-form");if(A&&A.dataset.taskId===h){const E=document.getElementById("task-comments-list");if(E&&typeof window.renderTaskComments=="function"){const I=E.scrollHeight-E.scrollTop-E.clientHeight<32,S=E.scrollTop;E.innerHTML=window.renderTaskComments(v),E.scrollTop=I?E.scrollHeight:S}}}if(e==="documents"){const A=document.getElementById("task-dropzone");if(A&&A.dataset.taskId===h){const E=document.getElementById("task-documents-list");E&&typeof window.renderTaskDocuments=="function"&&(E.innerHTML=window.renderTaskDocuments(v))}}}}return k||qr(),!0}return!1}function st(e="realtime",t=!1){if(!qt()||je&&e!=="tab_visible"&&e!=="user_active"&&e!=="online"||typeof document<"u"&&document.hidden||!s.data||!s.view)return;si&&clearTimeout(si);const n=async()=>{try{await Ni(!0)}catch(i){console.warn("[Realtime] Sync error:",String(e),i.message)}};t?n():si=setTimeout(n,jr)}function Xn(e,t,n,i={}){e&&e.readyState===WebSocket.OPEN&&(pa++,e.send(JSON.stringify({topic:t,event:n,payload:i,ref:String(pa)})))}function Wr(){return Date.now()-Ht>12e4?Nr:Rr}function mo(e){Zi();const t=()=>{const n=Wr();Ln=setTimeout(()=>{e&&e.readyState===WebSocket.OPEN&&(Vn=Date.now(),Xn(e,"phoenix","heartbeat"),t())},n)};t()}function Zi(){Ln&&(clearTimeout(Ln),Ln=null)}function Jn(e="disconnect"){if(nn=!0,Zi(),Ge&&(clearTimeout(Ge),Ge=null),Rt&&(clearTimeout(Rt),Rt=null),de){try{de.close(1e3,e)}catch{}de=null}}function xi(e="idle"){je||(je=!0,Jn(e))}function en(e="wake_up"){const t=je;je=!1,qt()&&(typeof navigator<"u"&&!navigator.onLine||(de&&de.readyState===WebSocket.OPEN?(Ge&&clearTimeout(Ge),Ge=setTimeout(()=>{console.warn("[Realtime] Socket health probe timed out (zombie connection detected). Reconnecting cleanly..."),Ge=null,Jn("zombie_probe_timeout"),zt(),st("zombie_recovery",!0)},2500),Vn=Date.now(),Xn(de,"phoenix","heartbeat")):de&&de.readyState===WebSocket.CONNECTING?(Jn("hung_connecting"),zt()):(!de||de.readyState===WebSocket.CLOSED||de.readyState===WebSocket.CLOSING)&&zt(),(t||e==="tab_visible"||e==="pageshow"||e==="focus"||e==="online")&&st(e,!0)))}function zt(){if(!(typeof WebSocket>"u")&&!(typeof navigator<"u"&&!navigator.onLine)&&qt()&&!je&&!xe()&&!(de&&(de.readyState===WebSocket.CONNECTING||de.readyState===WebSocket.OPEN))){nn=!1;try{const e=new WebSocket(Mr);de=e,e.onopen=()=>{Nt=0,mo(e),Xn(e,"realtime:darc_live","phx_join",{config:{broadcast:{ack:!1,self:!1}}}),["tasks","projects","comments","documents","notifications","company"].forEach(t=>{Xn(e,`realtime:public:${t}`,"phx_join",{config:{postgres_changes:[{event:"*",schema:"public",table:t}]}})})},e.onmessage=t=>{try{Ge&&(clearTimeout(Ge),Ge=null),ro++;const{event:n,topic:i,payload:r}=JSON.parse(t.data);if(n==="phx_reply"){Vn&&(ao=Math.max(1,Date.now()-Vn));return}if(n==="phx_close"||xe())return;if(n==="postgres_changes"&&r?.data){const{table:o,type:l,record:c,old_record:p}=r.data;if(jn(o,l,c,p))return}if((n==="INSERT"||n==="UPDATE"||n==="DELETE")&&i?.startsWith("realtime:public:")){const o=i.split(":")[2];if(jn(o,n,r?.record||r?.new,r?.old_record||r?.old))return}if(i==="realtime:darc_live"&&(n==="broadcast"||n==="STATE_MUTATION"||n==="GRANULAR_DELTA")){const o=r?.payload||r,l=o?.mutationId||o?.id||o?.entityId;if(l&&Oe.has(l))return;if(o?.delta){const{table:c,action:p,record:u,oldRecord:d}=o.delta;if(jn(c,p,u,d))return}st("edge_broadcast");return}(n==="broadcast"||i==="realtime:darc_live"||typeof i=="string"&&i.startsWith("realtime:public:"))&&st("supabase_ws")}catch{}},e.onerror=()=>{},e.onclose=t=>{if(Zi(),de=null,!nn&&!je&&t?.reason!=="logout"&&t?.reason!=="unauthorized_401"&&oo++,!(nn||!qt()||je)&&!(t?.reason==="logout"||t?.reason==="unauthorized_401")&&typeof navigator<"u"&&navigator.onLine){Nt++;const n=Math.min(3e4,Math.pow(2,Math.min(Nt,5))*1e3)+Math.floor(Math.random()*800);Rt&&clearTimeout(Rt),Rt=setTimeout(()=>{zt()},n)}}}catch(e){console.warn("[Realtime] WebSocket init failed:",e.message)}}}function ua(){const e=Date.now();if(e-vi>1e4){const t=e-Ht>12e4;vi=e,Ht=e,t&&de&&de.readyState===WebSocket.OPEN&&mo(de),je&&(typeof document>"u"||!document.hidden)&&en("user_active")}}function Vr(){di&&clearInterval(di),di=setInterval(()=>{const e=Date.now();for(const[t,n]of Oe.entries())e-n>8e3&&Oe.delete(t);je||typeof document<"u"&&document.hidden||Date.now()-Ht>=Lr&&xi("inactivity_idle")},6e4)}function Gr(){qt()&&(je=!1,nn=!1,zt())}function Ss(){if(!ca){if(ca=!0,qt()&&zt(),Vr(),typeof window<"u"&&(["pointerdown","keydown","scroll","touchstart"].forEach(e=>{window.addEventListener(e,ua,{passive:!0})}),window.addEventListener("mousemove",ua,{passive:!0})),typeof document<"u"&&(document.addEventListener("visibilitychange",()=>{document.hidden?(Ct&&clearTimeout(Ct),Ct=setTimeout(()=>{xi("tab_hidden")},Pr)):(Ct&&(clearTimeout(Ct),Ct=null),Ht=Date.now(),vi=Date.now(),en("tab_visible"))}),typeof window<"u"&&(window.addEventListener("pageshow",()=>en("pageshow"),{passive:!0}),window.addEventListener("focus",()=>en("focus"),{passive:!0}))),typeof BroadcastChannel<"u"){const e=new BroadcastChannel("darc_state_sync");e.onmessage=t=>{if(!!t.data?.isDemo===xe())if(t.data?.type==="GRANULAR_DELTA"&&t.data.delta){const{table:n,action:i,record:r,oldRecord:o}=t.data.delta;jn(n,i,r,o)}else t.data?.type==="STATE_MUTATION"&&st("broadcast_channel",!0)},window._darcBroadcastChannel=e}window.addEventListener("online",async()=>{s.isOffline=!1,Nt=0;const e=window.api,t=typeof window.choose=="function"?window.choose:(i=>i),n=typeof window.showToast=="function"?window.showToast:console.log;if(en("online"),e){const i=await os(e);i&&i.synced>0?n(t(`تمت استعادة الاتصال ومزامنة ${i.synced} عمليات معلقة بنجاح!`,`Internet restored! Synced ${i.synced} pending actions successfully!`),!1):n(t("تمت استعادة الاتصال بالإنترنت","Internet connection restored"),!1)}st("online")}),window.addEventListener("offline",()=>{if(s.isOffline=!0,Nt=0,xi("offline"),typeof window.renderApp=="function"&&window.renderApp(),typeof window.showToast=="function"){const e=typeof window.choose=="function"?window.choose("أنت في وضع عدم الاتصال (Offline Mode) — يمكنك مواصلة العمل وسيتم الرفع فور عودة الإنترنت","Offline Mode — you can continue working, changes will auto-sync on reconnect"):"أنت في وضع عدم الاتصال (Offline Mode)";window.showToast(e,!0)}}),setInterval(()=>{xe()&&st("demo_periodic_sync",!0)},6e4)}}function Xr(e=null){if(typeof window<"u"&&window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:e?"GRANULAR_DELTA":"STATE_MUTATION",delta:e,timestamp:Date.now(),isDemo:xe()})}catch{}}typeof window<"u"&&(window.isRealtimeConnected=so,window.ensureRealtimeConnected=Gr,window.updateNotificationDotInDom=Pn,window.notifyStateMutation=Xr,window.disconnectSupabaseRealtime=Jn,window.recordRecentLocalMutation=Or,window.recalculateProjectProgressInMemory=Mt);var Jr=Date.now(),go=0,rn=typeof document<"u"&&document.visibilityState==="visible"?Date.now():0;function bo(){if(rn>0){const e=Date.now();go+=Math.max(0,Math.round((e-rn)/1e3)),rn=typeof document<"u"&&document.visibilityState==="visible"?e:0}}var sn=0,dn=0,li=null,un=Date.now(),Rn=[],Zt=new Map,Kr=/(password|token|secret|authorization|cookie|creditCard|apiKey|turnstile|sessionToken)/i;function Wt(e){if(e==null)return e;if(typeof e=="string")return e.replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi,"Bearer [REDACTED_JWT]").replace(/ey[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*/g,"[REDACTED_JWT]").replace(/\b[A-Fa-f0-9]{32,64}\b/g,"[REDACTED_HASH]").replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,"[REDACTED_CARD]").replace(/(password|secret|token|apiKey)=(?:[^\s&]+)/gi,"$1=[REDACTED]");if(Array.isArray(e))return e.map(Wt);if(typeof e=="object"){const t={};for(const[n,i]of Object.entries(e))Kr.test(n)?t[n]="[REDACTED]":t[n]=Wt(i);return t}return e}function Pe(e="action",t="",n=null){const i=new Date,r=i.toTimeString().split(" ")[0]+"."+String(i.getMilliseconds()).padStart(3,"0"),o=Wt(String(t||"").slice(0,250)),l=n?Wt(n):null;Rn.push({time:r,timestamp:i.getTime(),category:String(e).slice(0,40),message:o,metadata:l?JSON.stringify(l).slice(0,300):null}),Rn.length>25&&Rn.shift()}function yo(){return[...Rn]}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?rn=Date.now():(bo(),rn=0)});if(typeof window<"u"){if(window.addEventListener("webglcontextlost",e=>{e.preventDefault(),console.warn("[WebGL Context Guard] Context loss intercepted; executing LOD vertex decimation and GPU memory purge."),Pe("webgl.guard","WebGL Context Lost intercepted. Auto-recovery and LOD mesh decimation active.")},!1),window.addEventListener("webglcontextrestored",()=>{console.info("[WebGL Context Guard] WebGL context successfully restored with optimized buffer allocation."),Pe("webgl.guard","WebGL Context successfully restored with optimized buffer allocation.")},!1),window.addEventListener("hashchange",()=>{Pe("navigation",`الانتقال إلى: ${window.location.hash||"#dashboard"}`)}),typeof document<"u"&&document.addEventListener("click",e=>{try{const t=e.target.closest('button, a, [data-action], input[type="submit"], .nav-item, .tab-item');if(!t)return;const n=t.getAttribute("data-action")||t.getAttribute("href")||t.className||t.tagName,i=(t.innerText||t.value||t.title||"").trim().slice(0,40);Pe("ui.click",`النقر على: ${i?`"${i}" `:""}[${n}]`)}catch{}},{passive:!0,capture:!0}),!window.__DARC_CONSOLE_HOOKED__){window.__DARC_CONSOLE_HOOKED__=!0;const e=console.warn,t=console.error;console.warn=(...n)=>{try{const i=n.map(r=>typeof r=="object"?JSON.stringify(r):String(r)).join(" ");!i.includes("[Telemetry]")&&!i.includes("[WebGL Context Guard]")&&!i.includes("[Offline Outbox]")&&Pe("console.warn",i.slice(0,160))}catch{}e.apply(console,n)},console.error=(...n)=>{try{const i=n.map(r=>typeof r=="object"?JSON.stringify(r):String(r)).join(" ");!i.includes("[Telemetry]")&&!i.includes("API Failed")&&Pe("console.error",i.slice(0,160))}catch{}t.apply(console,n)}}try{"PerformanceObserver"in window&&PerformanceObserver.supportedEntryTypes?.includes("longtask")&&new PerformanceObserver(e=>{dn+=e.getEntries().length}).observe({type:"longtask",buffered:!0})}catch{}document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&fn(!1,!0)}),window.addEventListener("pagehide",()=>{fn(!1,!0)})}function Qi(){return typeof performance<"u"&&performance.memory?.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:42.5}function ho(){if(typeof navigator>"u")return{os:"Unknown",browser:"Unknown"};const e=navigator.userAgent;let t="Chrome";e.includes("Edg/")?t="Edge":e.includes("Safari/")&&!e.includes("Chrome/")?t="Safari":e.includes("Firefox/")&&(t="Firefox");let n="macOS";return e.includes("Win")?n="Windows":e.includes("Android")?n="Android":e.includes("iPhone")||e.includes("iPad")?n="iOS":e.includes("Linux")&&(n="Linux"),{os:n,browser:t}}function vo(){if(typeof window>"u")return"desktop";const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"}async function Yr(e,t={}){sn++;const{os:n,browser:i}=ho(),r=vo(),o=typeof window<"u"&&window.screen?`${window.screen.width} x ${window.screen.height} (Scale: ${window.devicePixelRatio||1}x)`:"Unknown",l=e||{},c=String(l.message||l.reason||l||"Unknown client error"),p=String(l.stack||t.stack||"No stack trace provided."),u=l.name||t.errorType||"ClientRuntimeError",d=Wt(c),m=Wt(p),b=`${u}:${d.slice(0,80)}`,k=Date.now();if(k-(Zt.get(b)||0)<15e3)return Pe("error.throttled",`${u}: ${d.slice(0,100)} (Throttled local)`),{ok:!0,throttled:!0};if(Zt.set(b,k),Zt.size>50)for(const[A,E]of Zt.entries())k-E>6e4&&Zt.delete(A);Pe("error",`${u}: ${d}`);const h=s.data?.user||{},g=xe(),v={userId:h.id||(g?"usr_demo":"anonymous"),isDemo:g,userName:h.name||(g?"Demo":"Guest"),userEmail:h.email||(g?"demo@darc-design.bond":"anonymous@darc-design.bond"),userRole:h.jobTitleAr||s.data?.role?.nameAr||"مهندس مساحة العمل",avatarColor:h.avatarColor||"#0d6269",errorType:u,errorMessage:d,stackTrace:m,deviceType:r,browser:i,os:n,screenResolution:o,memoryMb:Qi(),currentView:s.view?`#${s.view}`:typeof window<"u"&&window.location.hash||"#dashboard",breadcrumbs:yo(),severity:t.severity||"high",titleAr:t.titleAr||`خطأ تشغيلي في مساحة العمل (${u})`,titleEn:t.titleEn||`Workspace Runtime Error (${u})`};try{return await Xe("/api/telemetry/report-error",{method:"POST",body:JSON.stringify(v),silent:!0})}catch{if(typeof navigator<"u"&&navigator.sendBeacon)try{const E=new Blob([JSON.stringify(v)],{type:"application/json"});navigator.sendBeacon((gn||"")+"/api/telemetry/report-error",E)}catch{}}}async function fn(e=!1,t=!1){const n=Date.now(),i=Math.max(5,Math.round((n-un)/1e3));un=n;let r=null,o=null,l=!1;try{typeof localStorage<"u"&&(r=localStorage.getItem("darc_vid"),r||(r="vid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),localStorage.setItem("darc_vid",r))),typeof sessionStorage<"u"&&(o=sessionStorage.getItem("darc_sid"),o||(o="sid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),sessionStorage.setItem("darc_sid",o),l=!0))}catch{}const{os:c,browser:p}=ho(),u=vo(),d=xe(),m={userId:s.data?.user?.id||"anonymous",isDemo:d,sessionId:o,visitorId:r,isNewVisit:l,os:c,browser:p,deviceType:u,durationSeconds:i,memoryMb:Qi(),errorCount:sn,longTaskCount:dn,currentView:s.view||(typeof window<"u"&&(window.location.hash.includes("login")||window.location.hash.includes("forgot")||!s.data?.user)?"login":"dashboard")};if(m.memoryMb>140&&(e=!0),t&&typeof navigator<"u"&&navigator.sendBeacon)try{const b=new Blob([JSON.stringify(m)],{type:"application/json"}),k=(gn||"")+"/api/telemetry/heartbeat";navigator.sendBeacon(k,b)&&(sn=0,dn=0);return}catch{}try{const b=await Xe("/api/telemetry/heartbeat",{method:"POST",body:JSON.stringify(m),silent:!0});if(sn=0,dn=0,Kn)try{Kn.postMessage({type:"HEARTBEAT_DISPATCHED",tabId:Zr,ts:n})}catch{}return b}catch{}}var xo=Date.now(),Kn=null,Zr="tab_"+Math.random().toString(36).slice(2,8);if(typeof window<"u"&&"BroadcastChannel"in window)try{Kn=new BroadcastChannel("darc_telemetry_sync"),Kn.onmessage=e=>{const t=e.data;t&&t.type==="HEARTBEAT_DISPATCHED"&&(un=Math.max(un,Number(t.ts)||Date.now()))}}catch{}if(typeof window<"u"){const e=()=>{xo=Date.now()};["pointerdown","keydown","touchstart"].forEach(t=>{window.addEventListener(t,e,{passive:!0})})}typeof window<"u"&&(window.sendHeartbeat=fn);function Ts(){li&&clearInterval(li);const e=typeof navigator<"u"&&navigator.connection?.saveData?9e4:45e3;setTimeout(()=>fn(!1),300),li=setInterval(()=>{if(typeof document<"u"&&document.visibilityState==="visible"){const t=Date.now()-xo>12e4,n=Date.now()-un<e*.8;!t&&!n&&fn(!1)}},e)}function As(){return bo(),{totalSessionDurationSeconds:Math.round((Date.now()-Jr)/1e3),activeDurationSeconds:go,memoryMb:Qi(),errorCount:sn,longTaskCount:dn,recentBreadcrumbs:yo()}}var Qr="darc_offline_db",es=1,ct="cache_store",Vt="darc_offline_bootstrap",Fe="darc_offline_mutations_queue",wi="darc_offline_dead_letter_queue",ci=!1,pi=null,ki=0,Be=null,Nn=!1;function ea(){return typeof indexedDB>"u"?Promise.resolve(null):(pi||(pi=new Promise(e=>{try{const t=indexedDB.open(Qr,es);t.onupgradeneeded=n=>{const i=n.target.result;i.objectStoreNames.contains(ct)||i.createObjectStore(ct)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})),pi)}async function ts(e){const t=await ea();return t?new Promise(n=>{try{const i=t.transaction(ct,"readonly").objectStore(ct).get(e);i.onsuccess=()=>n(i.result||null),i.onerror=()=>n(null)}catch{n(null)}}):null}async function ns(e,t){const n=await ea();return n?new Promise(i=>{try{const r=n.transaction(ct,"readwrite").objectStore(ct).put(t,e);r.onsuccess=()=>i(!0),r.onerror=()=>i(!1)}catch{i(!1)}}):!1}async function fa(e){const t=await ea();return t?new Promise(n=>{try{const i=t.transaction(ct,"readwrite").objectStore(ct).delete(e);i.onsuccess=()=>n(!0),i.onerror=()=>n(!1)}catch{n(!1)}}):!1}function is(){return typeof navigator<"u"?navigator.onLine:!0}function Ce(e){if(!e||!e.user)return;const t=ki,n={timestamp:Date.now(),data:e};if(ns(Vt,n).catch(()=>{}),typeof localStorage<"u"){Be!==null&&(Nn&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Be):clearTimeout(Be),Be=null);const i=()=>{if(Be=null,t===ki)try{const r=JSON.stringify(n);if(r.length>3670016){console.warn("[Offline] Payload exceeds 3.5MB, bypassing localStorage and relying exclusively on IndexedDB");return}localStorage.setItem(Vt,r)}catch(r){console.warn("[Offline] localStorage quota exceeded, relying on IndexedDB:",r.message)}};typeof requestIdleCallback=="function"?(Nn=!0,Be=requestIdleCallback(i,{timeout:2e3})):(Nn=!1,Be=setTimeout(i,50))}}function wo(){if(typeof localStorage<"u")try{const e=localStorage.getItem(Vt);if(e){const t=JSON.parse(e);if(t?.data&&t.data.user)return t.data}}catch{}return null}async function ma(){const e=await ts(Vt);return e?.data&&e.data.user?e.data:wo()}async function $i(){if(ki++,Be!==null&&(Nn&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Be):clearTimeout(Be),Be=null),typeof localStorage<"u")try{localStorage.removeItem(Vt),localStorage.removeItem(Fe),localStorage.removeItem(wi)}catch{}await Promise.all([fa(Vt),fa(Fe)]),at()}function at(){typeof window<"u"&&window.dispatchEvent(new CustomEvent("darc:queue-change",{detail:{count:mn().length}}))}function Bt(e){return typeof crypto<"u"&&crypto.randomUUID?e+"_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):e+"_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-8)}function ga({path:e,method:t="POST",body:n=null,description:i=""}){if(typeof localStorage>"u")return null;try{const r=localStorage.getItem(Fe),o=r?JSON.parse(r):[];if(t==="DELETE"){if(e.startsWith("/api/tasks/")&&!e.includes("/comments/")){const c=e.split("/")[3],p=o.some(d=>d.method==="POST"&&d.path==="/api/tasks"&&d.body?.id===c),u=[];for(const d of o){if(d.method==="PATCH"&&d.path==="/api/tasks/reorder"&&Array.isArray(d.body?.items)){const m=d.body.items.filter(b=>b?.id!==c);m.length>0&&u.push({...d,body:{...d.body,items:m}});continue}(d.path==="/api/tasks"&&d.body?.id===c||d.path===`/api/tasks/${c}`||d.path.startsWith(`/api/tasks/${c}/`))&&(p||d.method!=="DELETE")||u.push(d)}if(p)return localStorage.setItem(Fe,JSON.stringify(u)),at(),{id:"compacted",compacted:!0};o.length=0,o.push(...u)}else if(e.startsWith("/api/projects/")){const c=e.split("/")[3];if(o.some(p=>p.method==="POST"&&p.path==="/api/projects"&&p.body?.id===c)){const p=new Set(o.filter(d=>d.method==="POST"&&d.path==="/api/tasks"&&d.body?.projectId===c&&d.body?.id).map(d=>d.body.id)),u=[];for(const d of o){if(d.method==="PATCH"&&d.path==="/api/tasks/reorder"&&Array.isArray(d.body?.items)){const m=d.body.items.filter(b=>!p.has(b?.id));m.length>0&&u.push({...d,body:{...d.body,items:m}});continue}d.path==="/api/projects"&&d.body?.id===c||d.path===`/api/projects/${c}`||d.method==="POST"&&d.path==="/api/tasks"&&d.body?.projectId===c||[...p].some(m=>d.path===`/api/tasks/${m}`||d.path.startsWith(`/api/tasks/${m}/`))||u.push(d)}return localStorage.setItem(Fe,JSON.stringify(u)),at(),{id:"compacted",compacted:!0}}}else if(e.startsWith("/api/documents/")){const c=decodeURIComponent(e.split("/")[3]||"");if(c){const p=o.filter(u=>!(u.method==="PATCH"&&(u.path===`/api/documents/${c}`||u.path===`/api/documents/${encodeURIComponent(c)}`)));o.length=0,o.push(...p)}}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&n?.items&&Array.isArray(n.items)){let c=-1;for(let p=o.length-1;p>=0;p--){const u=o[p];if(u.method==="PATCH"&&u.path==="/api/tasks/reorder"){c=p;break}if(u.path?.startsWith("/api/tasks"))break}if(c!==-1){const p=o[c],u=new Map((p.body?.items||[]).map(d=>[d.id,d]));return n.items.forEach(d=>u.set(d.id,d)),p.body={items:Array.from(u.values())},p.createdAt=new Date().toISOString(),localStorage.setItem(Fe,JSON.stringify(o)),at(),p}}if(t==="PATCH"&&e!=="/api/tasks/reorder"&&n&&typeof n=="object"){const c=o.findIndex(p=>p.method==="PATCH"&&p.path===e);if(c!==-1){const p=o[c],u=p.body?.customFields||n.customFields?{...p.body?.customFields||{},...n.customFields||{}}:void 0;return p.body={...p.body||{},...n,...u?{customFields:u}:{}},p.createdAt=new Date().toISOString(),localStorage.setItem(Fe,JSON.stringify(o)),at(),p}}const l={id:"mut_"+Date.now()+"_"+Math.random().toString(36).substring(2,8),path:e,method:t,body:n,description:i,createdAt:new Date().toISOString()};return o.push(l),localStorage.setItem(Fe,JSON.stringify(o)),at(),console.log("[Offline Outbox] Enqueued mutation:",l),l}catch(r){return console.warn("[Offline Outbox] Failed to enqueue mutation:",r.message),null}}function mn(){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(Fe);return e?JSON.parse(e):[]}catch{return[]}}function as(){typeof localStorage>"u"||(localStorage.removeItem(Fe),at())}function ui(e,t,n=400){if(!(typeof localStorage>"u"||!e))try{const i=localStorage.getItem(wi),r=i?JSON.parse(i):[];r.unshift({id:e.id,path:e.path,method:e.method,description:e.description||"",failedAt:new Date().toISOString(),reason:String(t||"Client rejection"),status:Number(n||400)}),r.length>20&&(r.length=20),localStorage.setItem(wi,JSON.stringify(r)),typeof window<"u"&&typeof window.recordBreadcrumb=="function"&&window.recordBreadcrumb("offline.deadletter",`Rejected: ${e.method} ${e.path} (${n})`)}catch(i){console.warn("[Offline DeadLetter] Failed to record:",i.message)}}function ba(e,t,n,i){if(!i||!i.data)return{ok:!0,queued:!0,offline:!0};const r=new Date().toISOString();if(t==="POST"&&e==="/api/tasks"&&n){const o=n.id||Bt("tsk");n.id=o;const l={id:o,code:"OFFLINE",projectId:n.projectId,titleAr:n.titleAr,titleEn:n.titleEn||n.titleAr,descriptionAr:n.descriptionAr||"",descriptionEn:n.descriptionEn||"",status:n.status||"not_started",priority:n.priority||"medium",categoryAr:n.categoryAr||"عام",categoryEn:n.categoryEn||"General",weight:Number(n.weight||1),progress:Number(n.progress||0),assigneeId:n.assigneeId||null,assignee:i.data.users?.find(p=>p.id===n.assigneeId)||null,reviewerId:n.reviewerId||null,startDate:n.startDate||null,dueDate:n.dueDate||null,customFields:n.customFields||{},createdAt:r,updatedAt:r,_isOfflinePending:!0};i.data.tasks||(i.data.tasks=[]);const c=i.data.tasks.findIndex(p=>p.id===o);return c!==-1?i.data.tasks[c]=l:i.data.tasks.unshift(l),Ce(i.data),{ok:!0,queued:!0,offline:!0,task:l}}if(t==="PATCH"&&e.startsWith("/api/tasks/")&&e!=="/api/tasks/reorder"&&n){const o=e.split("/")[3],l=(i.data.tasks||[]).findIndex(c=>c.id===o);if(l!==-1){const c=i.data.tasks[l],p=n.customFields||n.custom_fields?{...c.customFields||c.custom_fields||{},...n.customFields||n.custom_fields||{}}:c.customFields,u={...c,...n,...p!==void 0?{customFields:p}:{},updatedAt:r,_isOfflinePending:!0};if(n.status!==void 0&&n.progress===void 0){const d={not_started:0,in_progress:50,review:80,approval:80,done:100}[n.status];d!==void 0&&(u.progress=d)}return n.assigneeId!==void 0&&(u.assignee=i.data.users?.find(d=>d.id===n.assigneeId)||null),i.data.tasks[l]=u,Ce(i.data),{ok:!0,queued:!0,offline:!0,task:u}}}if(t==="DELETE"&&e.startsWith("/api/tasks/")){const o=e.split("/")[3];return i.data.tasks&&(i.data.tasks=i.data.tasks.filter(l=>l.id!==o),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e==="/api/projects"&&n){const o=n.id||Bt("prj");n.id=o;const l={id:o,code:n.code||"DARC-OFF-"+Date.now().toString(36).slice(-4).toUpperCase(),nameAr:n.nameAr||n.name||"مشروع محلي جديد",nameEn:n.nameEn||n.name||"New Offline Project",clientAr:n.clientAr||"",clientEn:n.clientEn||"",descriptionAr:n.descriptionAr||"",descriptionEn:n.descriptionEn||"",lifecycle:n.lifecycle||"planning",health:n.health||"on_track",progress:0,progressMode:"weighted",managerId:n.managerId||i.data.user?.id,memberIds:Array.isArray(n.memberIds)?n.memberIds:[],startDate:n.startDate||null,dueDate:n.dueDate||null,createdAt:r,updatedAt:r,_isOfflinePending:!0};i.data.projects||(i.data.projects=[]);const c=i.data.projects.findIndex(p=>p.id===o);return c!==-1?i.data.projects[c]=l:i.data.projects.unshift(l),Ce(i.data),{ok:!0,queued:!0,offline:!0,project:l}}if(t==="PATCH"&&e.startsWith("/api/projects/")&&n){const o=e.split("/")[3],l=(i.data.projects||[]).findIndex(c=>c.id===o);if(l!==-1){const c={...i.data.projects[l],...n,updatedAt:r,_isOfflinePending:!0};return i.data.projects[l]=c,Ce(i.data),{ok:!0,queued:!0,offline:!0,project:c}}}if(t==="DELETE"&&e.startsWith("/api/projects/")){const o=e.split("/")[3];return i.data.projects&&(i.data.projects=i.data.projects.filter(l=>l.id!==o),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e.includes("/comments")&&n){const o=e.split("/")[3],l={id:n.id||Bt("cmt"),taskId:o,userId:i.data.user?.id,content:n.content,createdAt:r,_isOfflinePending:!0};return n.id=l.id,i.data.comments||(i.data.comments=[]),i.data.comments.some(c=>c.id===l.id)||i.data.comments.push(l),Ce(i.data),{ok:!0,queued:!0,offline:!0,comment:l}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&n&&Array.isArray(n.items))return i.data.tasks&&(n.items.forEach(o=>{const l=i.data.tasks.find(c=>c.id===o.id);if(l){if(o.status){l.status=o.status;const p={not_started:0,in_progress:50,review:80,approval:80,done:100}[o.status];p!==void 0&&(l.progress=p)}const c=typeof o.sortOrder=="number"&&Number.isFinite(o.sortOrder)?o.sortOrder:typeof o.sort_order=="number"&&Number.isFinite(o.sort_order)?o.sort_order:null;c!==null&&(l.sortOrder=c,l.sort_order=c,l.customFields={...l.customFields||{},sortOrder:c,sort_order:c}),o.customFields&&(l.customFields={...l.customFields||{},...o.customFields}),l.updatedAt=r,l._isOfflinePending=!0}}),Ce(i.data)),{ok:!0,queued:!0,offline:!0};if(t==="PATCH"&&e.startsWith("/api/documents/")&&n){const o=decodeURIComponent(e.split("/")[3]||""),l=(i.data.documents||[]).findIndex(c=>c.id===o);if(l!==-1){const c={...i.data.documents[l],...n.originalName!==void 0?{originalName:n.originalName}:{},...n.status!==void 0?{status:n.status}:{},updatedAt:r,_isOfflinePending:!0};return i.data.documents[l]=c,Ce(i.data),{ok:!0,queued:!0,offline:!0,document:c}}}if(t==="DELETE"&&e.startsWith("/api/documents/")){const o=decodeURIComponent(e.split("/")[3]||"");return i.data.documents&&(i.data.documents=i.data.documents.filter(l=>l.id!==o),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}return{ok:!0,queued:!0,offline:!0}}async function os(e){return typeof navigator<"u"&&navigator.locks&&typeof navigator.locks.request=="function"?await navigator.locks.request("darc_offline_sync_lock",{ifAvailable:!0},async t=>t?await ya(e):(console.log("[Offline Sync] Another tab is currently synchronizing outbox mutations. Skipping redundant execution."),{total:0,synced:0,failed:0,locked:!0})):await ya(e)}async function ya(e){if(ci)return{total:0,synced:0,failed:0};const t=mn();if(!t.length)return{total:0,synced:0,failed:0};ci=!0,console.log(`[Offline Sync] Replaying ${t.length} pending mutations...`);let n=0,i=0,r=!1,o=!1;const l=/^\/api\/(tasks|projects|documents|reminders|comments|notifications)(\/|$)/,c=new Set(["POST","PATCH","PUT","DELETE"]);try{for(let p=0;p<t.length;p++){const u=t[p];if(!u||!u.path||typeof u.path!="string"||!l.test(u.path)||!c.has(u.method)){console.warn("[Offline Sync] Dropping unauthorized/malformed queue mutation:",u?.id,u?.path),ui(u,"Unauthorized or malformed path",400),i++;continue}try{const d={method:u.method,headers:{"X-Offline-Replay":"true","X-Offline-Id":u.id,"X-Idempotency-Key":u.id}};u.body&&(d.body=typeof u.body=="string"?u.body:JSON.stringify(u.body));const m=await e(u.path,d);if(m&&m.error&&!m.ok)console.warn("[Offline Sync] Dropping unprocessable mutation:",u.id,m.error),ui(u,m.error,m.status||422),i++;else if(n++,u.path==="/api/tasks/reorder"&&Array.isArray(u.body?.items))u.body.items.forEach(b=>{b?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(b.id)});else{const b=u.body&&typeof u.body=="object"&&u.body.id||typeof u.path=="string"&&u.path.split("/")[3];b&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(b)}}catch(d){console.error("[Offline Sync] Failed to replay mutation:",u.id,u.path,d.message);const m=typeof d.status=="number"&&d.status>0;if(m&&d.status===401){o=!0;break}const b=m&&(d.status===412||d.status===409),k=m&&(d.status>=500||d.status===429||d.status===408),h=m&&d.status>=400&&d.status<500&&!b&&!k,g=String(d.message||"");if(k||!h&&!b&&(typeof navigator<"u"&&!navigator.onLine||!m&&d.name==="TypeError"||g.includes("تعذر الاتصال")||g.includes("Unable to connect")||g.includes("Failed to fetch")||g.includes("NetworkError"))){const v=t.slice(p);typeof localStorage<"u"&&localStorage.setItem(Fe,JSON.stringify(v)),r=!0;break}if(b&&(Pe("offline.conflict",`تعارض في النسخ للمعاملة: ${u.path} (${d.status})`),Yr(d,{source:"syncPendingMutations.conflict",mutationId:u.id,path:u.path,severity:"warning"}),typeof window<"u")){const v=new CustomEvent("darc:sync-conflict",{detail:{item:u,error:d.message,status:d.status}});window.dispatchEvent(v),typeof window.showToast=="function"&&window.showToast("تنبيه: حدث تعارض في مزامنة بيانات الميدان، تم حفظ التعديل محلياً للمراجعة",!0)}console.warn("[Offline Sync] Poison pill archived in Dead-Letter Queue (Client Error / 4xx):",u.id,u.path,"HTTP status:",d.status||"Client Error"),ui(u,d.message,d.status||400),i++}}!r&&!o&&(as(),["tasks","projects","comments","documents"].forEach(p=>{Array.isArray(s.data?.[p])&&s.data[p].forEach(u=>{u._isOfflinePending&&delete u._isOfflinePending})}),s.data&&Ce(s.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(p=>p.remove()))}finally{ci=!1,at()}return{total:t.length,synced:n,deadLettered:i,failed:r?t.length-n-i:0}}var gn=typeof window<"u"&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?window.location.port==="8787"?`${window.location.protocol}//${window.location.hostname}:8787`:window.__API_BASE__!==void 0?window.__API_BASE__:"":typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:"",zn=typeof sessionStorage<"u"?sessionStorage.getItem("darc_bootstrap_etag"):null;function ln(){zn=null;try{typeof sessionStorage<"u"&&sessionStorage.removeItem("darc_bootstrap_etag")}catch{}}typeof document<"u"&&document.getElementById("darc-global-progress")?.remove();async function Xe(e,t={}){const n=["POST","PATCH","PUT","DELETE"].includes(t.method),i=e.startsWith("/api/auth")||e.startsWith("/api/telemetry")||e==="/api/health",r=!!(t.headers&&(t.headers["X-Offline-Replay"]==="true"||t.headers["X-Offline-Replay"]===!0));let o=null;if(n&&t.body)try{o=typeof t.body=="string"?JSON.parse(t.body):t.body}catch{}t.method==="POST"&&o&&typeof o=="object"&&!r&&(e==="/api/tasks"&&!o.id?(o.id=Bt("tsk"),t.body=JSON.stringify(o)):e==="/api/projects"&&!o.id?(o.id=Bt("prj"),t.body=JSON.stringify(o)):e.includes("/comments")&&!o.id&&(o.id=Bt("cmt"),t.body=JSON.stringify(o)));const l=typeof FormData<"u"&&t.body instanceof FormData,c=typeof e=="string"&&(e==="/api/documents"||e.startsWith("/api/documents/session")||e.startsWith("/api/documents/chunk")||e.startsWith("/api/documents/finalize"));if(typeof navigator<"u"&&!navigator.onLine&&n&&!i){if(r)throw new Error(a("تعذر الاتصال بالخادم، ما زال النظام دون اتصال.","Unable to connect to server. System is still offline."));if(l||c){const y=a("لا يمكن رفع المخططات أو الملفات في وضع عدم الاتصال. يرجى الاتصال بالإنترنت لإتمام الرفع.","File and drawing uploads are not supported offline. Please reconnect to upload.");throw oe(y,!0),new Error(y)}const I=ga({path:e,method:t.method,body:o}),S=ba(e,t.method,o,s);return oe(a("أنت في وضع عدم الاتصال: تم حفظ العملية محلياً وستُرفع تلقائياً عند عودة الاتصال","Offline mode: action saved locally and will auto-sync on reconnect"),!1),{ok:!0,queued:!0,offline:!0,id:I?.id,...S}}const p=Qn();if(!i&&!p){ln(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),tt.clear(),$i(),s.data=null,s.view="login",typeof window<"u"&&(typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted"),window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin());const I=new Error(a("تم إنهاء الجلسة أو حذف ملفات تعريف الارتباط.","Session ended or cookies cleared."));throw I.status=401,I}const u=!!(t.silent||t.headers&&t.headers["X-Silent"]),d=typeof localStorage<"u"&&!!localStorage.getItem("darc_offline_bootstrap"),m=!!zn&&(u||!!s.data||d),b=n?`mut_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`:null,k={...t.body&&!l?{"Content-Type":"application/json"}:{},...b?{"X-Mutation-ID":b}:{},...e==="/api/bootstrap"&&m?{"If-None-Match":zn}:{},...e==="/api/bootstrap"&&!m?{"Cache-Control":"no-cache, no-store"}:{},...t.headers||{}},h={...t,headers:k,credentials:"include"};e==="/api/bootstrap"&&!m&&(h.cache="no-cache");const g=typeof performance<"u"?performance.now():Date.now();let v;try{v=await fetch(gn+e,h);const I=Math.round((typeof performance<"u"?performance.now():Date.now())-g);e.startsWith("/api/telemetry")||Pe("http.request",`${t.method||"GET"} ${e} (${v.status} - ${I}ms)`)}catch(I){if(I?.name==="AbortError"||t.signal?.aborted)throw I;if(n&&!i&&!r){if(l||c){const F=a("انقطع الاتصال بالإنترنت أثناء الرفع. يرجى إعادة المحاولة عند استقرار الشبكة.","Internet disconnected during file upload. Please retry once reconnected.");throw oe(F,!0),new Error(F)}const S=ga({path:e,method:t.method,body:o}),y=ba(e,t.method,o,s);return oe(a("تعذر الاتصال بالخادم: تم حفظ العملية محلياً للمزامنة التلقائية","Connection lost: action saved locally for auto-sync"),!1),{ok:!0,queued:!0,offline:!0,id:S?.id,...y}}throw new Error(a("تعذر الاتصال بالخادم، يرجى التحقق من اتصال الإنترنت.","Unable to connect to server. Please check your internet connection."))}if(v.status===304)return null;if(!v.ok){const I=await v.text();v.status!==401&&console.error("[API Failed]",e,"Status:",v.status,"Response:",I);let S={};try{S=JSON.parse(I)}catch{}if(v.status===401&&(ln(),$a(!1),typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("unauthorized_401"),e!=="/api/auth/login")){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),tt.clear();try{$i()}catch{}s.data=null,s.view="login",typeof window<"u"&&(window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin())}Pe("api.error",`${t.method||"GET"} ${e} (Status ${v.status}: ${S.error||"Failed"})`);const y=S.error||(I&&I.length<200&&!I.includes("<!DOCTYPE")?I:null)||a(`فشل الطلب على المسار ${e} (رمز الحالة ${v.status})`,`Request failed for ${e} (Status ${v.status})`),F=new Error(y);throw F.status=v.status,F.code=S.code||`HTTP_${v.status}`,F.retryAfter=S.retryAfter||(v.headers.get("Retry-After")?parseInt(v.headers.get("Retry-After"),10):null),F.rawResponse=I,F}const A=v.headers.get("ETag");if(A&&e==="/api/bootstrap"){zn=A;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_bootstrap_etag",A)}catch{}}let E;try{const I=await v.text();E=I?JSON.parse(I):{ok:!0}}catch(I){if(e.startsWith("/api/bootstrap")||!n&&!i)throw console.error("[API] JSON parse failed on path:",e,I.message),new Error(a("فشل استلام بيانات النظام بشكل صحيح من الخادم.","Failed to parse workspace data from server."));E={ok:!0}}if(["POST","PATCH","PUT","DELETE"].includes(t.method)){!t.skipBootstrapInvalidation&&!String(e).startsWith("/api/documents/session")&&ln();let I=o&&typeof o.id=="string"?o.id:null;if(!I&&E&&typeof E=="object"&&(I=E.id||E.task?.id||E.project?.id||E.comment?.id||E.document?.id||E.data?.id),!I&&typeof e=="string"){const S=e.split("/");S.length>=4&&S[3]&&!S[3].includes("?")&&(I=S[3])}if(e==="/api/tasks/reorder"&&Array.isArray(o?.items)&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"?o.items.forEach(S=>{S?.id&&window.recordRecentLocalMutation(S.id)}):I&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(I),b&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(b),e!=="/api/auth/login"&&e!=="/api/auth/logout"){let S=null;if(E){if(E.task)S={table:"tasks",action:t.method==="POST"?"INSERT":"UPDATE",record:E.task};else if(E.project)S={table:"projects",action:t.method==="POST"?"INSERT":"UPDATE",record:E.project};else if(E.comment)S={table:"comments",action:t.method==="POST"?"INSERT":"UPDATE",record:E.comment};else if(E.document)S={table:"documents",action:t.method==="POST"?"INSERT":"UPDATE",record:E.document};else if(e==="/api/tasks/reorder"&&!t.skipCrossTabBroadcast){const y=Array.isArray(E.appliedItems)?E.appliedItems:Array.isArray(E.items)?E.items:o?.items;Array.isArray(y)&&(S={table:"tasks",action:"BATCH_REORDER",record:{items:y}})}}if(!S&&t.method==="DELETE"&&I){const y=e.split("/");e.startsWith("/api/tasks/")&&y[4]==="comments"&&y[5]?S={table:"comments",action:"DELETE",record:{id:y[5],taskId:y[3]}}:e.startsWith("/api/tasks/")?S={table:"tasks",action:"DELETE",record:{id:I}}:e.startsWith("/api/projects/")?S={table:"projects",action:"DELETE",record:{id:I}}:e.startsWith("/api/documents/")?S={table:"documents",action:"DELETE",record:{id:I}}:e.startsWith("/api/comments/")&&(S={table:"comments",action:"DELETE",record:{id:I}})}if(typeof window<"u"&&!t.skipCrossTabBroadcast){if(typeof window.notifyStateMutation=="function")window.notifyStateMutation(S);else if(window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:S?"GRANULAR_DELTA":"STATE_MUTATION",delta:S,timestamp:Date.now()})}catch{}}}}return E}typeof window<"u"&&(window.api=Xe);var fe=null,Le=null,bn=64,xt=null,me=-1,se=-1,Ot=-1,Qe=0,Tn=!1,W=null,ne=null,pt=0,ut=0,He=0,qe=0,ke=!1,yn=!1,$e=null,Ue=null,ve=null,Je="mouse",ha=typeof window<"u"?window.innerWidth:0,Qt=new Map,va=Promise.resolve(),It=65536;function kt(e){if(!e||e.style?.display==="none")return!0;if(typeof window<"u"&&typeof window.getComputedStyle=="function"){const t=window.getComputedStyle(e);if(t&&t.display==="none")return!0}return!1}function rs(e,t){return t==="review"?["review","approval","blocked"].includes(e):e===t}function Yn(e){if(!e)return;const t=e.querySelector(".board-cards");if(!t)return;const n=Array.from(t.querySelectorAll(".task-card")).filter(o=>!kt(o)),i=e.querySelector(".board-count");i&&(i.textContent=String(n.length));const r=t.querySelector(".empty");r&&(r.style.display=n.length===0?"":"none")}var Ne=null,ae=null,Bn=null,Lt=null;function yt(e){let t=document.getElementById("dnd-live-announcer");t||(t=document.createElement("div"),t.id="dnd-live-announcer",t.className="sr-only",t.setAttribute("aria-live","assertive"),t.setAttribute("aria-atomic","true"),document.body.appendChild(t)),t.textContent="",setTimeout(()=>{t.textContent=e},40)}function ko(e){fe||(fe=document.createElement("div"),fe.className="drag-placeholder");const t=Math.max(48,Math.min(220,e||bn||64));return fe.style.height=`${t}px`,fe.innerHTML=`<span>↓ ${a("الموضع الجديد للمهمة","Drop position")}</span>`,fe}function $o(){fe&&fe.parentNode&&fe.parentNode.removeChild(fe)}function ta(e,t){const n=Array.from(e.querySelectorAll(".task-card:not(.is-dragging):not(#active-drag-ghost)")).filter(i=>!kt(i));return n.length===0?null:n.reduce((i,r)=>{const o=r.getBoundingClientRect(),l=t-(o.top+o.height/2);return l<0&&l>i.offset?{offset:l,element:r}:i},{offset:Number.NEGATIVE_INFINITY}).element}function ss(){if(typeof window>"u")return"reverse";if(window.__rtlScrollType)return window.__rtlScrollType;try{const e=document.createElement("div");e.dir="rtl",e.style.width="4px",e.style.height="4px",e.style.position="absolute",e.style.top="-9999px",e.style.overflow="scroll",document.body.appendChild(e);let t="reverse";return e.scrollLeft>0?t="default":(e.scrollLeft=1,e.scrollLeft===0&&(t="negative")),document.body.removeChild(e),window.__rtlScrollType=t,t}catch{return"reverse"}}var Ae=null,Ee=null,he=null,cn=null;function ds(){if(typeof document>"u"||!(window.innerWidth<=880||Je==="touch")||he&&he.parentNode)return;const e=Array.from(document.querySelectorAll(".board-column"));if(!e.length)return;he=document.createElement("div"),he.id="dnd-column-dock",he.className="dnd-column-dock",he.setAttribute("role","toolbar"),he.setAttribute("aria-label",a("التنقل السريع بين الأعمدة","Quick column navigator"));let t="";e.forEach(n=>{const i=n.dataset.status,r=n.querySelector(".board-column-title"),o=n.querySelector(".column-dot"),l=o?o.className:"column-dot",c=n.querySelector(".board-count"),p=r?r.innerText.trim():i,u=c?c.innerText.trim():"0";t+=`
      <div class="dock-column-pill" data-dock-status="${f(i)}">
        <span class="${f(l)}" style="width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0;"></span>
        <span class="dock-pill-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:85px;">${f(p)}</span>
        <span class="dock-pill-count">${f(u)}</span>
      </div>
    `}),he.innerHTML=t,document.body.appendChild(he),requestAnimationFrame(()=>{he?.classList.add("is-visible")})}function So(){if(cn=null,he){he.classList.remove("is-visible");const e=he;he=null,setTimeout(()=>{e&&e.parentNode&&e.parentNode.removeChild(e)},220)}}function ls(){typeof document>"u"||(Ae||(Ae=document.createElement("div"),Ae.className="dnd-edge-hotzone left",document.body.appendChild(Ae)),Ee||(Ee=document.createElement("div"),Ee.className="dnd-edge-hotzone right",document.body.appendChild(Ee)))}function cs(){Ae&&Ae.parentNode&&(Ae.parentNode.removeChild(Ae),Ae=null),Ee&&Ee.parentNode&&(Ee.parentNode.removeChild(Ee),Ee=null)}var On=-1,Si=null,Ti=-1;function To(e,t){if(!Tn||e<0||t<0)return;let n=document.elementFromPoint(e,t)?.closest(".board-column");const i=document.querySelector(".board, .tasks-board, .board-columns");if(!n&&i){const o=i.getBoundingClientRect();if(t>=o.top-80&&t<=o.bottom+80){const l=Array.from(document.querySelectorAll(".board-column"));l.length>0&&(n=l.reduce((c,p)=>{const u=p.getBoundingClientRect(),d=Math.abs(e-(u.left+u.width/2));return d<c.dist?{col:p,dist:d}:c},{col:null,dist:1/0}).col)}}if(!n){document.querySelectorAll(".board-column").forEach(o=>o.classList.remove("drag-over"));return}document.querySelectorAll(".board-column").forEach(o=>o.classList.toggle("drag-over",o===n));const r=n.querySelector(".board-cards");if(r){if(Si===n&&On>=0&&Math.abs(t-On)<14)return;Si=n,On=t;const o=ko(bn),l=ta(r,t);l==null?(!r.contains(o)||r.lastElementChild!==o)&&r.appendChild(o):o.nextElementSibling!==l&&r.insertBefore(o,l)}}function ps(){if(xt)return;function e(){if(!Tn){xt=null;return}if(me>=0&&se>=0){let t=!1;const n=document.querySelector(".board, .board-columns, .tasks-board, [data-board]"),i=typeof window<"u"&&window.innerWidth<=768,r=i?75:85,o=i?24:28;if(n){let h=0;const g=typeof window<"u"&&window.visualViewport?.width||window.innerWidth,v=ne?ne.getBoundingClientRect():null,A=me<r||v&&v.left<35,E=me>g-r||v&&v.right>g-35;if(A){const I=Math.max(0,me<r?r-me:35),S=Math.min(1.5,Math.max(.15,I/r));h=-Math.max(4,Math.round(Math.pow(S,1.3)*o))}else if(E){const I=Math.max(0,me>g-r?me-(g-r):35),S=Math.min(1.5,Math.max(.15,I/r));h=Math.max(4,Math.round(Math.pow(S,1.3)*o))}if(h!==0){const I=n.scrollLeft;try{n.scrollBy({left:h,behavior:"instant"})}catch{}if(n.scrollLeft===I){const S=(document.documentElement.dir==="rtl"||typeof getComputedStyle=="function"&&getComputedStyle(n).direction==="rtl")&&ss()==="reverse"?-1:1;n.scrollLeft+=h*S}if(n.scrollLeft!==I&&(t=!0),t?h<0?(Ae?.classList.add("is-active"),Ee?.classList.remove("is-active")):(Ee?.classList.add("is-active"),Ae?.classList.remove("is-active")):(Ae?.classList.remove("is-active"),Ee?.classList.remove("is-active")),i){const S=document.elementFromPoint(window.innerWidth/2,window.innerHeight/2)?.closest(".board-column");if(S){const y=Array.from(document.querySelectorAll(".board-column")).indexOf(S);if(y!==-1&&y!==Ti&&(Ti=y,typeof navigator<"u"&&navigator.vibrate))try{navigator.vibrate(12)}catch{}}}}else Ae?.classList.remove("is-active"),Ee?.classList.remove("is-active")}const l=95,c=26,p=document.getElementById("main-content")||document.querySelector(".workspace-content"),u=p?p.getBoundingClientRect():null,d=u?Math.max(60,u.top+60):80,m=u?Math.min(window.innerHeight-30,u.bottom-60):window.innerHeight-80;if(se>m){const h=Math.min(1.5,Math.max(.2,(se-m)/l)),g=Math.max(4,Math.round(h*c));if(p&&p.scrollHeight>p.clientHeight){const v=p.scrollTop;p.scrollTop+=g,p.scrollTop!==v&&(t=!0)}if(document.documentElement.scrollHeight>window.innerHeight){const v=window.scrollY;window.scrollBy({top:g,behavior:"instant"}),window.scrollY!==v&&(t=!0)}}else if(se<d){const h=Math.min(1.5,Math.max(.2,(d-se)/l)),g=-Math.max(4,Math.round(h*c));if(p&&p.scrollHeight>p.clientHeight){const v=p.scrollTop;p.scrollTop+=g,p.scrollTop!==v&&(t=!0)}if(document.documentElement.scrollHeight>window.innerHeight){const v=window.scrollY;window.scrollBy({top:g,behavior:"instant"}),window.scrollY!==v&&(t=!0)}}const b=document.elementFromPoint(me,se),k=b?.closest(".board-cards")||b?.closest(".board-column")?.querySelector(".board-cards");if(k&&k.scrollHeight>k.clientHeight){const h=k.getBoundingClientRect(),g=60;if(se>h.top&&se<h.top+g){const v=(g-(se-h.top))/g;k.scrollTop-=Math.max(3,Math.round(v*18)),t=!0}else if(se<h.bottom&&se>h.bottom-g){const v=(se-(h.bottom-g))/g;k.scrollTop+=Math.max(3,Math.round(v*18)),t=!0}}t&&To(me,se)}xt=requestAnimationFrame(e)}xt=requestAnimationFrame(e)}function Ao(){xt&&(cancelAnimationFrame(xt),xt=null)}async function Fn(e,t,n=null){if(!e){ge();return}e.classList.remove("drag-over");const i=n||Le;Le=null;const r=e.dataset.status;if(!i||!r){ge();return}const o=(s.data?.tasks||[]).find(_=>_.id===i);if(!o){ge();return}const l=e.querySelector(".board-cards");if(!l){ge();return}const c=o.status===r||r==="review"&&["review","approval","blocked"].includes(o.status);if(!c&&r==="done"&&o.dependencies&&o.dependencies.length&&o.dependencies.filter(_=>{const $=s.data.tasks.find(T=>T.id===_);return $&&$.status!=="done"&&$.status!=="completed"}).length)return ge(),oe(a("لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها.","Cannot complete task before its dependencies."),!0);const p=Array.from(l.querySelectorAll(".task-card")).filter(_=>_.dataset.taskId!==i&&!kt(_)),u=p.map(_=>_.dataset.taskId).filter(Boolean);let d=u.length;if(fe&&fe.parentNode===l)if(!fe.previousElementSibling||fe.previousElementSibling.classList?.contains("empty"))d=0;else{let _=fe.nextElementSibling;for(;_&&(!_.classList?.contains("task-card")||_.dataset?.taskId===i||_.classList?.contains("is-dragging"));)_=_.nextElementSibling;if(_&&_.dataset?.taskId&&_.dataset.taskId!==i){const $=u.indexOf(_.dataset.taskId);d=$!==-1?$:u.length}else d=u.length}else if(p.length>0){const _=t&&t>0?t:se>0?se:0,$=p[0].getBoundingClientRect(),T=p[p.length-1].getBoundingClientRect();if(_<=$.top+$.height*.45)d=0;else if(_>=T.bottom-T.height*.45)d=u.length;else{const D=ta(l,_);if(D&&D.dataset.taskId!==i){const M=u.indexOf(D.dataset.taskId);M!==-1&&(d=M)}}}else d=0;const m=Array.from(l.querySelectorAll(".task-card")).filter(_=>!kt(_)).findIndex(_=>_.dataset.taskId===i);if(c&&m!==-1&&(d===m||d===m+1)){ge();return}const b=(s.view==="project-detail"?s.projectTaskSort||s.taskSortPref:s.myTaskSort||s.taskSortPref)==="custom",k=document.querySelector(`.board-column .task-card[data-task-id="${i}"]`),h=k?k.closest(".board-column"):null;ge();const g=[...u];g.splice(d,0,i);let v=It,A=!1;if(g.length<=1)v=It;else if(d===0){const _=(s.data?.tasks||[]).find($=>$.id===g[1]);if(!ht(_))A=!0;else{const $=Se(_);v=$>1?Math.floor($/2):0,(v<1||v>=$)&&(A=!0)}}else if(d===g.length-1){const _=(s.data?.tasks||[]).find($=>$.id===g[g.length-2]);ht(_)?v=Se(_)+It:A=!0}else{const _=(s.data?.tasks||[]).find(T=>T.id===g[d-1]),$=(s.data?.tasks||[]).find(T=>T.id===g[d+1]);if(!ht(_)||!ht($))A=!0;else{const T=Se(_),D=Se($);D-T>1?v=Math.floor((T+D)/2):A=!0}}const E=[];if(A){const _=new Set(g),$=Array.from(l.querySelectorAll(".task-card")).map(D=>D.dataset.taskId).filter(D=>D&&!_.has(D));$.forEach(D=>_.add(D));const T=(s.data?.tasks||[]).filter(D=>!D.deletedAt&&!D.deleted_at&&!_.has(D.id)&&rs(D.status,r)).sort((D,M)=>Se(D)-Se(M)).map(D=>D.id);E.push(...$,...T)}const I=A?[...g,...E]:[i],S=new Map;I.forEach(_=>{const $=(s.data?.tasks||[]).find(T=>T.id===_);$&&(Qt.has(_)||Qt.set(_,{id:$.id,status:$.status,sortOrder:ht($)?Se($):null,progress:$.progress,updatedAt:$.updatedAt,customFields:JSON.parse(JSON.stringify($.customFields||$.custom_fields||{}))}),S.set(_,Qt.get(_)))});const y=o.status;r==="review"&&["review","approval","blocked"].includes(o.status)||(o.status=r);const F=new Date().toISOString();if(o.updatedAt=F,y!==o.status){const _={not_started:0,in_progress:50,review:80,approval:80,done:100};_[o.status]!==void 0?o.progress=_[o.status]:o.status==="blocked"&&(y==="done"||(Number(o.progress)||0)>=100)&&(o.progress=80)}const te=Date.now();window._recentlyMovedTasks||(window._recentlyMovedTasks=new Map);const Q=[],Z=(_,$)=>{_.sortOrder=$,_.sort_order=$,_.updatedAt=F,_.customFields||(_.customFields={}),_.customFields.sortOrder=$,_.customFields.sort_order=$,_.custom_fields||(_.custom_fields={}),_.custom_fields.sortOrder=$,_.custom_fields.sort_order=$,window._recentlyMovedTasks.set(_.id,{status:_.status,sortOrder:$,progress:_.progress,timestamp:te}),Q.push({id:_.id,status:_.status,sortOrder:$})};if(A){g.forEach(($,T)=>{const D=(s.data?.tasks||[]).find(M=>M.id===$);D&&Z(D,(T+1)*It)});const _=g.length*It;E.forEach(($,T)=>{const D=(s.data?.tasks||[]).find(M=>M.id===$);D&&Z(D,_+(T+1)*It)})}else Z(o,v);for(const[_,$]of window._recentlyMovedTasks.entries())te-$.timestamp>45e3&&window._recentlyMovedTasks.delete(_);if(Pi("custom"),s.taskSortPref="custom",s.projectTaskSort="custom",s.myTaskSort="custom",b&&k&&l&&y!=="done"&&o.status!=="done"){const _=p[d]||null;if(_&&_.parentNode===l)l.insertBefore(k,_);else{const M=l.querySelector(".empty");M&&M.parentNode===l?l.insertBefore(k,M):l.appendChild(k)}const $=Math.max(0,Math.min(100,Number(o.progress||0))),T=k.querySelector(".task-progress");T&&(T.textContent=`${$}%`);const D=k.querySelector(".task-progress-bar > div");D&&(D.style.width=`${$}%`),h&&h!==e&&Yn(h),Yn(e)}else ye(!0);const U=document.querySelector(".board, .tasks-board, .board-columns")?.querySelector(`.board-column[data-status="${r}"]`),X=typeof window<"u"&&window.innerWidth<=768;if(U&&X)try{U.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}catch{}if(typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(20)}catch{}y!==r&&document.querySelectorAll(`.board-column[data-status="${r}"] .board-count, .board-column[data-status="${y}"] .board-count`).forEach(_=>{_.classList.remove("count-updated"),_.offsetWidth,_.classList.add("count-updated"),setTimeout(()=>_.classList.remove("count-updated"),350)});const z=document.querySelector(`.task-card[data-task-id="${i}"]`);z&&(z.classList.add("just-dropped"),setTimeout(()=>z?.classList.remove("just-dropped"),450));const q=e.querySelector(".board-column-title"),G=q?q.innerText.trim():r;yt(a(`تم إفلات المهمة في عمود: ${G}، الموضع ${d+1}.`,`Dropped task into column: ${G}, position ${d+1}.`)),Q.forEach(_=>{_?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(_.id)}),typeof window<"u"&&typeof window.notifyStateMutation=="function"&&window.notifyStateMutation({table:"tasks",action:"BATCH_REORDER",record:{items:Q}}),window._reorderSyncTimer&&clearTimeout(window._reorderSyncTimer),window._pendingReorderBatch=window._pendingReorderBatch||new Map,Q.forEach(_=>{window._pendingReorderBatch.set(_.id,_)}),window._pendingBatchSnapshots=window._pendingBatchSnapshots||new Map,S.forEach((_,$)=>{window._pendingBatchSnapshots.has($)||window._pendingBatchSnapshots.set($,_)}),window._reorderSyncTimer=setTimeout(()=>{const _=Array.from(window._pendingReorderBatch.values());window._pendingReorderBatch.clear();const $=new Map(window._pendingBatchSnapshots);window._pendingBatchSnapshots.clear();const T=te;va=va.then(async()=>{try{const D=await Xe("/api/tasks/reorder",{method:"PATCH",body:JSON.stringify({items:_}),skipCrossTabBroadcast:!0}),M=Array.isArray(D?.items)?D.items:D?.appliedItems;Array.isArray(M)&&M.forEach(L=>{const C=(s.data?.tasks||[]).find(N=>N.id===L.id);C&&(L.updatedAt&&(C.updatedAt=L.updatedAt),typeof L.progress=="number"&&(C.progress=L.progress),typeof L.sortOrder=="number"&&Number.isFinite(L.sortOrder)&&(C.sortOrder=L.sortOrder,C.sort_order=L.sortOrder))}),_.forEach(L=>{const C=window._recentlyMovedTasks?.get(L.id);(!C||C.timestamp<=T)&&Qt.delete(L.id)})}catch(D){console.warn("Reorder sync error, performing local rollback:",D),$.forEach(M=>{const L=window._recentlyMovedTasks?.get(M.id);if(L&&L.timestamp>T)return;Qt.delete(M.id);const C=(s.data?.tasks||[]).find(N=>N.id===M.id);C&&(C.status=M.status,M.sortOrder!==null&&Number.isFinite(M.sortOrder)?(C.sortOrder=M.sortOrder,C.sort_order=M.sortOrder):(delete C.sortOrder,delete C.sort_order),C.progress=M.progress,M.updatedAt&&(C.updatedAt=M.updatedAt),C.customFields=M.customFields)}),ye(!0),oe(a("فشل حفظ الترتيب الجديد في الخادم. تم التراجع عن التعديل تلقائياً.","Failed to save task order to server. Reverted automatically."),!0)}})},10)}function ge(){if(ve&&(clearTimeout(ve),ve=null),ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,W){try{$e!=null&&W.releasePointerCapture($e)}catch{}W.style.opacity="",W.style.pointerEvents="",W.style.touchAction="",W.classList.remove("is-dragging"),W.classList.remove("is-touch-charging"),W.classList.remove("is-touch-holding")}W=null;const e=document.querySelector(".board, .board-columns, .tasks-board, [data-board]");e&&(e.style.scrollSnapType=""),document.body.classList.remove("is-touch-dragging"),$e=null,Ue=null,ke=!1,yn=!1,Tn=!1,fs=!1,hn=!1,window._isDraggingTask=!1,window._isTouchHoldingTask=!1,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,Le=null,ae&&(ae.classList.remove("is-keyboard-grabbed"),ae.setAttribute("aria-grabbed","false")),Ne=null,ae=null,Bn=null,Lt=null,me=-1,se=-1,Ot=-1,Qe=0,On=-1,Si=null,Ti=-1,Je="mouse",Ae?.classList.remove("is-active"),Ee?.classList.remove("is-active"),So(),cs(),Ao(),document.querySelectorAll(".board-column").forEach(t=>t.classList.remove("drag-over")),$o(),document.body.style.userSelect="",document.body.style.webkitUserSelect="",document.body.style.cursor="",window._pendingRenderAfterDrag&&(window._pendingRenderAfterDrag=!1,requestAnimationFrame(()=>ye(!0)))}function Zn(e,t,n=Je){if(!W||ke)return;Je=n;const i=W.dataset.taskId;if(!W.isConnected&&i){const g=document.querySelector(`.task-card[data-task-id="${i}"]`);g&&(W=g)}const r=(s.data?.tasks||[]).find(g=>g.id===W.dataset.taskId);if(!mt(r)){ge();return}if(e===0&&t===0&&(pt!==0||ut!==0)&&(e=pt,t=ut),ke=!0,Tn=!0,window._isDraggingTask=!0,window._isTouchHoldingTask=!1,Le=W.dataset.taskId,window._activeDraggedTaskId=Le,me=e,se=t,Ot=e,Qe=0,typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(35)}catch{}const o=W.getBoundingClientRect();bn=o.height;const l=(W.closest(".board-column")||document.querySelector(".board-column"))?.getBoundingClientRect(),c=l?Math.round(l.width-24):260,p=Math.max(230,Math.min(320,c)),u=o&&Number.isFinite(o.width)&&o.width>=180&&o.width<=400?Math.round(o.width):p;He=e-o.left,qe=t-o.top,(isNaN(He)||He<=0||He>u)&&(He=u/2),(isNaN(qe)||qe<=0||qe>(o.height||120))&&(qe=(o.height||120)/2);const d=n==="touch"?32:0,m=Math.round(e-He),b=Math.round(t-qe-d),k=document.querySelector(".board, .board-columns, .tasks-board, [data-board]");if(k&&(k.style.scrollSnapType="none"),ne=W.cloneNode(!0),ne.id="active-drag-ghost",ne.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    width: ${u}px;
    min-width: 230px;
    max-width: 320px;
    box-sizing: border-box;
    contain: none;
    content-visibility: visible;
    pointer-events: none;
    z-index: 10000;
    opacity: 0.98;
    transform: translate3d(${m}px, ${b}px, 0) scale(1.025);
    box-shadow: 0 20px 42px -8px rgba(13, 98, 105, 0.28), 0 8px 18px rgba(0, 0, 0, 0.12);
    border: 1.5px solid var(--brand-teal, #0d6269);
    background: var(--surface, #ffffff);
    border-radius: 12px;
    will-change: transform;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    transition: none !important;
    cursor: grabbing !important;
  `,document.body.appendChild(ne),$e!=null&&W)try{W.releasePointerCapture($e)}catch{}W.classList.remove("is-touch-charging"),W.classList.remove("is-touch-holding"),W.classList.add("is-dragging"),W.style.opacity="0.22",W.style.pointerEvents="none",document.body.classList.add("is-touch-dragging"),document.body.style.userSelect="none",document.body.style.webkitUserSelect="none",document.body.style.cursor="grabbing",ls(),ds();const h=W.closest(".board-column");if(h){h.classList.add("drag-over");const g=h.querySelector(".board-cards");if(g){const v=ko(bn),A=ta(g,t);A==null?g.appendChild(v):g.insertBefore(v,A)}}ps()}function Eo(e,t,n=Je){if(!Tn||!ne||e===0&&t===0&&(pt!==0||ut!==0)||!Number.isFinite(e)||!Number.isFinite(t))return;if(Je=n,me=e,se=t,n==="touch")Qe=0;else{const l=Ot>=0?e-Ot:0,c=Math.max(-2,Math.min(2,(Math.abs(l)<1.5?0:l)*.12));Qe+=(c-Qe)*.22,Math.abs(Qe)<.12&&(Qe=0)}Ot=e;const i=n==="touch"?32:0,r=Math.round(e-He),o=Math.round(t-qe-i);if(Number.isFinite(r)&&Number.isFinite(o)){const l=Qe!==0?` rotate(${Qe.toFixed(1)}deg)`:"";ne.style.transform=`translate3d(${r}px, ${o}px, 0) scale(1.025)${l}`}if(he){const l=he.getBoundingClientRect(),c=t>=l.top-15&&t<=l.bottom+18&&e>=l.left-10&&e<=l.right+10,p=he.querySelectorAll(".dock-column-pill");let u=null;if(c?p.forEach(d=>{const m=d.getBoundingClientRect(),b=e>=m.left&&e<=m.right&&t>=m.top-15&&t<=m.bottom+15;d.classList.toggle("is-hovered",b),b&&(u=d.dataset.dockStatus)}):p.forEach(d=>d.classList.remove("is-hovered")),u&&u!==cn){if(cn=u,typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(14)}catch{}}else u||(cn=null)}To(e,t)}async function _o(e,t){if(yn)return;if(ve&&(clearTimeout(ve),ve=null),W&&(W.classList.remove("is-touch-charging"),W.classList.remove("is-touch-holding")),!ke&&!Le){ge();return}yn=!0,Ao();const n=typeof document.elementFromPoint=="function"?document.elementFromPoint(e,t)?.closest?.(".dock-column-pill"):null,i=cn||n?.dataset?.dockStatus||null;if(i&&Le){const o=document.querySelector(`.board-column[data-status="${i}"]`),l=Le;if(Le=null,window._justDroppedTaskId=l,window._justDroppedAt=Date.now(),window._isDraggingTask=!1,$o(),ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,So(),o&&l){await Fn(o,Number.MAX_SAFE_INTEGER,l);return}}const r=Math.hypot(e-pt,t-ut);if(window._justDroppedTaskId=Le,window._justDroppedAt=Date.now(),window._isDraggingTask=!1,r>4&&Le){let o=document.elementFromPoint(e,t)?.closest(".board-column")||fe&&fe.closest(".board-column");if(!o){const p=Array.from(document.querySelectorAll(".board-column"));p.length>0&&(o=p.reduce((u,d)=>{const m=d.getBoundingClientRect(),b=Math.abs(e-(m.left+m.width/2));return b<u.dist?{col:d,dist:b}:u},{col:null,dist:1/0}).col)}const l=Le,c=fe&&fe.parentNode?fe.getBoundingClientRect():null;if(ne&&c&&c.width>0&&c.height>0){ne.style.transition="transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.14s ease, opacity 0.14s ease",ne.style.transform=`translate3d(${c.left}px, ${c.top}px, 0) scale(1) rotate(0deg)`,ne.style.boxShadow="0 4px 14px rgba(13, 98, 105, 0.12)",setTimeout(async()=>{ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,o&&l?await Fn(o,t,l):ge()},130);return}if(o&&l){ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,await Fn(o,t,l);return}}ge()}var us=14,fs=!1,hn=!1,Ai=!1;document.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse"||ke||$e!=null||e.isPrimary===!1)return;const t=e.target instanceof Element?e.target:e.target?.parentElement||null,n=t?.closest?.(".task-card");if(!n||t?.closest?.("button, a, input, select, textarea, .btn, .tag, [data-prevent-drag]"))return;const i=(s.data?.tasks||[]).find(o=>o.id===n.dataset.taskId);if(!mt(i))return;W=n,$e=e.pointerId,pt=e.clientX,ut=e.clientY,me=e.clientX,se=e.clientY,Ot=e.clientX,ke=!1,hn=!1;const r=n.getBoundingClientRect();if(bn=r.height,He=e.clientX-r.left,qe=e.clientY-r.top,isNaN(He)&&(He=r.width/2),isNaN(qe)&&(qe=r.height/2),Ai=!!t?.closest?.(".task-drag-handle"),e.pointerType==="touch")Je="touch",window._isTouchHoldingTask=!0,Ai?Zn(e.clientX,e.clientY,"touch"):(n.classList.add("is-touch-charging"),ve=setTimeout(()=>{if(ve=null,W&&!hn&&!ke){if(n.classList.remove("is-touch-charging"),typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(28)}catch{}Zn(me>=0?me:pt,se>=0?se:ut,"touch")}},260));else{Je=e.pointerType||"mouse";try{n.setPointerCapture(e.pointerId)}catch{}}},{passive:!0});document.addEventListener("pointermove",e=>{if(!(!W||hn)&&!($e!=null&&e.pointerId!==$e)){if(me=e.clientX,se=e.clientY,!ke){const t=Math.hypot(e.clientX-pt,e.clientY-ut);if(e.pointerType==="touch"){if(Je="touch",Ai)t>=4&&Zn(e.clientX,e.clientY,"touch");else if(t>us){hn=!0,window._isTouchHoldingTask=!1,ve&&(clearTimeout(ve),ve=null),W&&(W.classList.remove("is-touch-charging"),W.classList.remove("is-touch-holding"));return}}else if(Je=e.pointerType||"mouse",t>=6)Zn(e.clientX,e.clientY,e.pointerType||"mouse");else return}ke&&(e.cancelable&&e.preventDefault(),Eo(e.clientX,e.clientY,e.pointerType))}},{passive:!1});document.addEventListener("pointerup",async e=>{if(!($e!=null&&e.pointerId!==$e)&&!yn){if(ve&&(clearTimeout(ve),ve=null),W&&(W.classList.remove("is-touch-charging"),W.classList.remove("is-touch-holding")),$e!=null&&W)try{W.releasePointerCapture($e)}catch{}if(!ke){ge();return}await _o(e.clientX,e.clientY)}});document.addEventListener("pointercancel",e=>{$e!=null&&e.pointerId!==$e||ge()});window.addEventListener("blur",()=>{(ke||W)&&ge()});document.addEventListener("visibilitychange",()=>{document.hidden&&(ke||W)&&ge()});window.addEventListener("orientationchange",()=>{(ke||W)&&ge()});window.addEventListener("resize",()=>{const e=typeof window<"u"?window.innerWidth:0,t=Math.abs(e-ha)>2;ha=e,t&&(ke||W)&&ge()});window.addEventListener("touchstart",e=>{Ue==null&&e.changedTouches&&e.changedTouches.length>0&&(e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.(".task-card")&&(Ue=e.changedTouches[0].identifier)},{passive:!0});window.addEventListener("touchmove",e=>{if(ke&&(e.cancelable&&e.preventDefault(),e.touches&&e.touches.length>0)){const t=Array.from(e.touches),n=Ue!=null?t.find(i=>i.identifier===Ue):t[0];n&&(n.clientX>0||n.clientY>0)&&(me=n.clientX,se=n.clientY,Eo(n.clientX,n.clientY,"touch"))}},{passive:!1});window.addEventListener("touchend",async e=>{const t=Array.from(e.changedTouches||[]);if(!(Ue!=null&&!t.some(n=>n.identifier===Ue))&&(window._isTouchHoldingTask=!1,ve&&(clearTimeout(ve),ve=null),!yn))if(ke){const n=t.find(i=>Ue==null||i.identifier===Ue)||t[0]||null;await _o(n?n.clientX:me>=0?me:pt,n?n.clientY:se>=0?se:ut)}else W&&ge()},{passive:!0});window.addEventListener("touchcancel",e=>{const t=Array.from(e.changedTouches||[]);Ue!=null&&t.length>0&&!t.some(n=>n.identifier===Ue)||ge()});document.addEventListener("dragstart",e=>{(e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.(".task-card")&&e.preventDefault()});document.addEventListener("click",e=>{if(window._justDroppedAt&&Date.now()-window._justDroppedAt<400){const t=e.target instanceof Element?e.target.closest(".task-card"):null;t&&(!window._justDroppedTaskId||t.dataset.taskId===window._justDroppedTaskId)&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation())}},!0);document.addEventListener("keydown",async e=>{if((e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.('input, textarea, select, [contenteditable="true"]')||document.querySelector(".modal-overlay, #taskModal, .modal-backdrop"))return;const t=document.activeElement?.closest?.(".task-card");if((e.key===" "||e.altKey&&(e.key==="m"||e.key==="M"))&&t){const n=(s.data?.tasks||[]).find(i=>i.id===t.dataset.taskId);if(!mt(n))return;if(e.preventDefault(),Ne)Ne===n.id&&(ae?.classList.remove("is-keyboard-grabbed"),ae?.setAttribute("aria-grabbed","false"),Ne=null,ae=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,yt(a("تم إلغاء الإمساك بالمهمة.","Task released.")));else{Ne=n.id,ae=t,Bn=n.status,Lt=ht(n)?Se(n):null,window._isKeyboardDraggingTask=!0,window._activeDraggedTaskId=n.id,t.classList.add("is-keyboard-grabbed"),t.setAttribute("aria-grabbed","true");const i=t.closest(".board-column")?.querySelector(".board-column-title")?.innerText?.trim()||"",r=a(n.titleAr,n.titleEn);yt(a(`تم الإمساك بالمهمة "${r}". العمود الحالي: ${i}. استخدم الأسهم للتحريك، Enter للإفلات، Escape للإلغاء.`,`Grabbed task "${r}". Current column: ${i}. Use arrow keys to move, Enter to drop, Escape to cancel.`))}return}if(Ne&&ae){const n=(s.data?.tasks||[]).find(c=>c.id===Ne);if(!n)return;const i=ae.closest(".board-column");if(!i)return;const r=Array.from(document.querySelectorAll(".board-column")),o=r.indexOf(i),l=document.documentElement.dir==="rtl"||s.lang==="ar";if(e.key==="ArrowUp"){e.preventDefault();let c=ae.previousElementSibling;for(;c&&(!c.classList.contains("task-card")||kt(c));)c=c.previousElementSibling;c&&c.classList.contains("task-card")&&(i.querySelector(".board-cards").insertBefore(ae,c),ae.focus(),yt(a("تم التحريك للأعلى.","Moved up.")));return}if(e.key==="ArrowDown"){e.preventDefault();let c=ae.nextElementSibling;for(;c&&(!c.classList.contains("task-card")||kt(c));)c=c.nextElementSibling;c&&c.classList.contains("task-card")&&(i.querySelector(".board-cards").insertBefore(c,ae),ae.focus(),yt(a("تم التحريك للأسفل.","Moved down.")));return}if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const c=l?"ArrowLeft":"ArrowRight",p=e.key===c?o+1:o-1;if(p>=0&&p<r.length){const u=r[p],d=u.querySelector(".board-cards");if(d){const m=d.querySelector(".empty");m&&m.parentNode===d?d.insertBefore(ae,m):d.appendChild(ae),Yn(i),Yn(u),ae.focus();const b=u.querySelector(".board-column-title")?.innerText?.trim()||"";yt(a(`تم النقل إلى عمود: ${b}.`,`Moved to column: ${b}.`))}}return}if(e.key==="Enter"){e.preventDefault();const c=ae.closest(".board-column"),p=Ne,u=Array.from(c?.querySelectorAll(".board-cards .task-card")||[]).filter(h=>!kt(h)),d=u.indexOf(ae),m=d>0?u[d-1]:null,b=d!==-1&&d+1<u.length?u[d+1]:null;let k=0;if(b)k=b.getBoundingClientRect().top+2;else if(m)k=m.getBoundingClientRect().bottom+10;else{const h=ae.getBoundingClientRect();k=h?h.top+10:0}ae.classList.remove("is-keyboard-grabbed"),ae.setAttribute("aria-grabbed","false"),Ne=null,ae=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,c&&p&&(await Fn(c,k,p),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{document.querySelector(`.task-card[data-task-id="${p}"]`)?.focus({preventScroll:!0})}));return}if(e.key==="Escape"){e.preventDefault();const c=Ne;ae.classList.remove("is-keyboard-grabbed"),ae.setAttribute("aria-grabbed","false"),Ne=null,ae=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,n.status=Bn,Lt!==null?(n.sortOrder=Lt,n.sort_order=Lt):(delete n.sortOrder,delete n.sort_order),Bn=null,Lt=null,ye(!0),typeof requestAnimationFrame=="function"&&c&&requestAnimationFrame(()=>{document.querySelector(`.task-card[data-task-id="${c}"]`)?.focus({preventScroll:!0})}),yt(a("تم إلغاء النقل وإعادة المهمة لمكانها الأصلي.","Move cancelled. Task returned to original position."));return}}});export{En as $,Sr as A,Ca as At,Bi as B,$a as Bt,Cr as C,re as Ct,Ja as D,Xt as Dt,to as E,ot as Et,ws as F,Li as Ft,Ni as G,bs as Gt,vr as H,Pt as Ht,bt as I,er as It,ye as J,vn as Jt,br as K,Ft as Kt,hr as L,No as Lt,ii as M,Gt as Mt,Ui as N,Qo as Nt,Gi as O,Di as Ot,ks as P,Mi as Pt,gr as Q,s as Qt,Na as R,Lo as Rt,Sn as S,Sa as St,Ki as T,Da as Tt,ue as U,P as Ut,xs as V,zo as Vt,rt as W,Ko as Wt,vs as X,oe as Xt,ja as Y,Mo as Yt,Ra as Z,gs as Zt,xe as _,nr as _t,wo as a,Zo as at,Hi as b,Qn as bt,os as c,ft as ct,Pe as d,f as dt,hs as et,Yr as f,ir as ft,Ss as g,Tt as gt,Br as h,Wo as ht,$i as i,R as it,Fi as j,We as jt,$s as k,ti as kt,As as l,tt as lt,Gr as m,qo as mt,Xe as n,_a as nt,mn as o,Yo as ot,fn as p,Ci as pt,Ve as q,Ei as qt,ln as r,dt as rt,Ce as s,a as st,gn as t,ys as tt,Ts as u,Go as ut,Fr as v,tr as vt,Ka as w,Uo as wt,Ir as x,w as xt,Pn as y,Bo as yt,zi as z,Pi as zt};
