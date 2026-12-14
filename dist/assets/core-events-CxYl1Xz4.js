const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/rolldown-runtime-BQ-_32WO.js"])))=>i.map(i=>d[i]);
import{t as Re}from"./rolldown-runtime-BQ-_32WO.js";function Ga(e){if(typeof document>"u"||!e||!document.cookie)return null;const t=document.cookie.split("; "),a=encodeURIComponent(String(e))+"=",r=String(e)+"=";for(let o=0;o<t.length;o++){const s=t[o];if(s.startsWith(a)){const p=s.substring(a.length);try{return decodeURIComponent(p)}catch{return p}}else if(s.startsWith(r)){const p=s.substring(r.length);try{return decodeURIComponent(p)}catch{return p}}}return null}function jo(){if(typeof window>"u")return"ar";try{let e=Ga("darc_lang")||window.localStorage.getItem("darc-locale");if(!e){const t=Ga("darc_prefs");if(t)try{e=JSON.parse(t).lang}catch{}}return e==="ar"||e==="en"?e:(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en"}catch{return"ar"}}function Po(){if(typeof window>"u")return"light";try{let e=Ga("darc_theme")||window.localStorage.getItem("darc-theme");if(!e){const t=Ga("darc_prefs");if(t)try{e=JSON.parse(t).theme}catch{}}if(e==="dark"||e==="light")return e;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}function Lo(){const e={view:"dashboard",activeProjectId:null,projectTab:"overview",settingsSection:"profile"};if(typeof window>"u")return e;try{const t=window.location.hash.replace(/^#/,""),[a,r]=t.split("?");if(t&&!["login","forgot","activate","reset","reset-password"].includes(a)&&["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(a)){let s=null,p="overview",l="profile";if(r){const u=new URLSearchParams(r),d=u.get("id");d&&/^[a-zA-Z0-9_-]{3,64}$/.test(d)&&(s=d);const c=u.get("tab");c&&["overview","tasks","drawings","documents","timeline","activity"].includes(c)&&(p=c);const f=u.get("section");f&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(f)&&(l=f)}return{view:a,activeProjectId:s,projectTab:p,settingsSection:l}}const o=sessionStorage.getItem("darc_last_route");if(o){const s=JSON.parse(o);if(s.view)return{view:s.view,activeProjectId:s.activeProjectId||null,projectTab:s.projectTab||"overview",settingsSection:s.settingsSection||"profile"}}}catch{}return e}var Pa=Lo(),n={lang:jo(),theme:Po(),view:Pa.view,activeProjectId:Pa.activeProjectId,projectTab:Pa.projectTab,settingsSection:Pa.settingsSection||"profile",templateCategory:"all",searches:{projects:"",tasks:"",templates:"",documents:""},taskFilter:"all",taskProjectFilter:"all",taskPriorityFilter:"all",docTaskFilter:"all",docProjectFilter:"all",docDisciplineFilter:"all",docStatusFilter:"all",docSortOrder:"newest",docViewMode:typeof localStorage<"u"&&localStorage.getItem("darc_doc_view_mode")||"grid",sidebarOpen:!1,isOffline:typeof navigator<"u"?!navigator.onLine:!1,data:null},ud=Re({closeModal:()=>q,handleModalPopState:()=>lr,hideSplashScreen:()=>Qt,isAnyModalOpen:()=>sr,modalShell:()=>tt,pushModalHistory:()=>dr,renderLoading:()=>Ut,showToast:()=>x}),Li=!1;function Qt(){if(Li)return;Li=!0;const e=document.getElementById("darc-splash-screen");e&&(e.style.transition="opacity 0.1s ease",e.style.opacity="0",setTimeout(()=>{e.style.display="none",e.remove()},110))}function Ut(){Qt(),document.getElementById("app").innerHTML=`<div class="loading"><div class="loading-mark"><div class="loading-spinner"></div><span>${i("جاري تجهيز مساحة العمل...","Preparing your workspace...")}</span></div></div>`}var ht=!1,rt=null,xt=0,Rn=!1;function sr(){if(typeof document>"u")return!1;const e=document.getElementById("modal-root");if(e&&e.hasChildNodes()&&e.querySelector(".modal")||document.getElementById("omnisearch-modal"))return!0;const t=document.getElementById("preview-modal-overlay");if(t&&t.style.display!=="none"&&t.innerHTML.trim()!=="")return!0;const a=document.getElementById("project-report-preview-modal");if(a&&a.style.display!=="none"&&a.innerHTML.trim()!=="")return!0;const r=document.getElementById("audit-report-preview-modal");return!!(r&&r.style.display!=="none"&&r.innerHTML.trim()!=="")}function dr(e=""){if(typeof window<"u"&&window.history&&typeof window.history.pushState=="function"){xt++;try{window.history.pushState({darcModal:e||"active",count:xt},"")}catch{}}}function lr(){if(Rn){Rn=!1;return}(sr()||xt>0)&&(xt=Math.max(0,xt-1),q(!1,!0))}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("popstate",lr);function q(e=!1,t=!1){if(rt&&(clearTimeout(rt),rt=null),!t&&xt>0&&(xt--,Rn=!0,typeof window<"u"&&window.history&&typeof window.history.back=="function"))try{window.history.back()}catch{}const a=document.getElementById("preview-modal-overlay");a&&(a.style.display="none",a.innerHTML="");const r=document.getElementById("project-report-preview-modal");r&&(r.style.display="none",r.innerHTML="");const o=document.getElementById("audit-report-preview-modal");o&&(o.style.display="none",o.innerHTML="");const s=document.getElementById("omnisearch-modal");s&&s.remove();const p=document.getElementById("modal-root");if(!p||!p.hasChildNodes()){document.body.style.overflow="",ht=!1;return}if(e){p.innerHTML="",document.body.style.overflow="",ht=!1;return}if(ht)return;ht=!0;const l=p.querySelector(".modal-backdrop"),u=p.querySelector(".modal");l&&u?(l.classList.add("is-closing"),u.classList.add("is-closing"),rt=setTimeout(()=>{rt=null,p.innerHTML="",document.body.style.overflow="",ht=!1},150)):(p.innerHTML="",document.body.style.overflow="",ht=!1)}function tt(e,t,a,r="",o=""){rt&&(clearTimeout(rt),rt=null),ht=!1,document.body.style.overflow="hidden";const s=document.getElementById("modal-root");return r&&s&&s.querySelector(`.modal[data-modal="${r}"]`)||dr(r),`<div class="modal-backdrop ${r?`backdrop-${r}`:""}"><div class="modal ${o}" data-modal="${m(r)}"><div class="modal-head"><div><h2>${m(e)}</h2><p>${m(t||"")}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="${i("إغلاق","Close")}">${w("close",15)}</button></div>${a}</div></div>`}function x(e,t="success"){if(!e)return;let a=document.getElementById("toast-root");a||(a=document.createElement("div"),a.id="toast-root",a.className="toast-stack",a.setAttribute("role","region"),a.setAttribute("aria-label","Notifications"),document.body.appendChild(a));let r="success";if(typeof t=="boolean"?r=t?"error":"success":typeof t=="string"&&t&&(r=t.toLowerCase()),r==="success"||r==="info"){const f=String(e);/رفع|مخطط|تحميل|تنزيل|ملف|upload|file|document|dwg|pdf/i.test(f)?r="upload":/خطأ|فشل|تعذر|مرفوض|غير مصرح|blocked|error|fail|denied|حظر/i.test(f)?r="error":/تحذير|انتبه|تنبيه|أوفلاين|offline|warn/i.test(f)?r="warning":/إشعار|معلومة|رابط|نسخ|copied|info|bell/i.test(f)&&(r="info")}const o={success:"check",error:"alert",warning:"alert",info:"bell",upload:"upload"}[r]||"check",s=String(e).replace(/^[\s\uFEFF\xA0]*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+\s*/u,"").replace(/\s*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+[\s\uFEFF\xA0]*$/u,"").trim(),p=Array.from(a.children||[]).filter(f=>!f.dataset?.evicting);for(;p.length>=3;){const f=p.shift();if(!f)break;f.dataset.evicting="true",f._dismissTimer&&clearTimeout(f._dismissTimer),f.classList.add("toast-exit"),setTimeout(()=>{try{f.remove()}catch{}},120)}const l=document.createElement("div");l.className=`toast toast-${r} ${r==="error"?"error":""}`,l.setAttribute("role","alert"),l.setAttribute("aria-live","polite"),l.innerHTML=`
    <span class="toast-icon-badge ${r}" aria-hidden="true">
      ${w(o,17)}
    </span>
    <div class="toast-content">
      <span class="toast-text" dir="auto">${m(s)}</span>
    </div>
    <button type="button" class="toast-close" aria-label="${i("إغلاق","Close")}" title="${i("إغلاق","Close")}">
      ${w("close",13)}
    </button>
  `;let u=null;const d=()=>{u&&clearTimeout(u),l.classList.add("toast-exit"),setTimeout(()=>{try{l.remove()}catch{}},220)},c=l.querySelector(".toast-close");c&&c.addEventListener("click",f=>{f.stopPropagation(),d()}),u=setTimeout(d,4200),l._dismissTimer=u,l.addEventListener("mouseenter",()=>{u&&clearTimeout(u)}),l.addEventListener("mouseleave",()=>{u=setTimeout(d,2e3),l._dismissTimer=u}),a.appendChild(l)}var fd=Re({I18N:()=>Nn,PERMISSION_ALIASES:()=>hr,avatar:()=>Y,can:()=>I,canAccessSettingsSection:()=>Wt,canManageAccountPermissions:()=>Zo,canUserMoveTask:()=>_a,choose:()=>i,currentViewTitle:()=>un,dateLabel:()=>be,detectDocumentDiscipline:()=>Uo,docBlobManager:()=>ue,dueLabel:()=>Jo,esc:()=>m,exportXLS:()=>fn,extractDrawingVersion:()=>qo,formatDateTime:()=>ai,formatReportDate:()=>Ta,formatReportTime:()=>ni,formatUnifiedDateNumeric:()=>Wo,getActiveCalendarSystem:()=>Tt,getCompanyBranding:()=>ea,getCookieVal:()=>cr,getDaysOverdue:()=>Qo,getDisciplineInfo:()=>Ho,getFileFormatInfo:()=>fr,getHijriDateEquivalent:()=>Vo,getTaskDueTier:()=>gr,getTaskSortOrder:()=>Vt,getTaskStatusStyle:()=>Ka,getTimeBasedGreeting:()=>Bo,hasFiniteTaskSortOrder:()=>es,hasSessionIndicator:()=>Ve,icon:()=>w,initials:()=>pr,isAdmin:()=>P,isCacheablePreviewBlob:()=>mr,isDangerousClientFile:()=>cn,isDueSoon:()=>ii,isNotificationRead:()=>de,isOverdue:()=>_t,isSafeMediaUrl:()=>ln,isTaskAssignedToUser:()=>pn,matchesTaskFilters:()=>Ia,normalizeArabic:()=>V,parseEndOfDay:()=>at,playSuccessChime:()=>Za,priorityText:()=>Ya,roleFor:()=>yr,roleName:()=>ct,runInWorker:()=>Xo,sanitizeForSpreadsheet:()=>ee,savePreferencesCookies:()=>Ht,setSavedTaskSort:()=>ri,setSessionIndicator:()=>We,showToast:()=>x,statusBadge:()=>Go,statusDot:()=>Oo,statusText:()=>le,t:()=>S,teamMetrics:()=>Yo}),Nn={ar:{dashboard:"الرئيسية",projects:"المشاريع",myTasks:"مهامي",templates:"قاعدة المخططات",team:"فريق العمل",reports:"التقارير",settings:"الإعدادات",workspace:"مساحة العمل",overview:"نظرة عامة",welcome:"صباح الخير",welcomeText:"تابع أهم التحركات في مشاريع DARC واتخذ القرار التالي بثقة.",portfolioHealth:"صحة المحفظة",activeProjects:"مشاريع نشطة",openTasks:"مهام مفتوحة",overdue:"مهام متأخرة",dueThisWeek:"تستحق هذا الأسبوع",projectProgress:"تقدم المشاريع",projectProgressSub:"نظرة سريعة على المشاريع التي تحتاج انتباهك.",seeAll:"عرض الكل",attention:"يحتاج انتباهك",attentionSub:"أولويات اليوم والمواعيد القريبة.",teamProgress:"إنجاز الفريق",teamProgressSub:"الإنجاز حسب المهام المسندة.",recentPulse:"نبض التنفيذ",recentPulseSub:"حركة المهام خلال الأسابيع الأخيرة.",noProjects:"لا توجد مشاريع حتى الآن",noTasks:"لا توجد مهام في هذا العرض",noAttention:"لا يوجد ما يحتاج انتباهًا الآن.",addProject:"مشروع جديد",addTask:"مهمة جديدة",addMember:"إضافة عضو",addRole:"دور جديد",search:"بحث...",filter:"تصفية",all:"الكل",active:"نشط",planning:"تخطيط",atRisk:"يحتاج انتباه",onTrack:"على المسار",offTrack:"متأخر",onHold:"متوقف",completed:"مكتمل",archived:"مؤرشف",tasks:"المهام",timeline:"الجدول الزمني",drawings:"المخططات",documents:"المستندات",activity:"النشاط",status:"الحالة",owner:"المسؤول",deadline:"موعد التسليم",progress:"الإنجاز",completedTasks:"المهام المكتملة",weightedProgress:"الإنجاز الموزون",simpleProgress:"الإنجاز بالعدد",dueDate:"تاريخ التسليم",startDate:"تاريخ البداية",client:"العميل",manager:"مدير المشروع",health:"صحة المشروع",create:"إنشاء",save:"حفظ التغييرات",cancel:"إلغاء",edit:"تعديل",delete:"حذف",invite:"إرسال دعوة",deactivate:"تعطيل",close:"إغلاق",nameAr:"الاسم بالعربية",nameEn:"الاسم بالإنجليزية",description:"الوصف",role:"الدور",email:"البريد الإلكتروني",jobTitle:"المسمى الوظيفي",accountStatus:"حالة الحساب",activeAccount:"مفعّل",pendingAccount:"بانتظار الدعوة",inactiveAccount:"معطّل",company:"الشركة",roles:"الأدوار والصلاحيات",accounts:"حسابات الفريق",audit:"سجل العمليات",permissions:"الصلاحيات",roleDescription:"وصف الدور",custom:"مخصص",builtIn:"أساسي",noEmail:"لم يحدد البريد بعد",emailNotConfigured:"مزود البريد غير مكوّن",emailConfigured:"البريد مكوّن",notification:"تنبيه",notifications:"التنبيهات",unread:"غير مقروء",markRead:"تحديد كمقروء",signOut:"تسجيل الخروج",login:"تسجيل الدخول",emailAddress:"البريد الإلكتروني",password:"كلمة المرور",loginIntro:"أدخل بياناتك للوصول إلى مساحة عمل DARC.",demoHint:"حساب العرض: admin@darc.local / DARC-Admin-2026!",standardLibrary:"مكتبة المخرجات القياسية",standardLibrarySub:"33 قالبًا جاهزًا لتبدأ كل مشروع بنفس المستوى.",useTemplate:"استخدام القالب",templatesCount:"قالب",weight:"الوزن",taskTitle:"اسم المهمة",taskType:"نوع المخرج",assignee:"المسند إليه",priority:"الأولوية",low:"منخفضة",medium:"متوسطة",high:"عالية",urgent:"عاجلة",notStarted:"غير مبدوءة",inProgress:"قيد التنفيذ",review:"للمراجعة",approval:"بانتظار الاعتماد",done:"مكتملة",blocked:"متوقفة",canceled:"ملغاة",reminder:"تذكير",reminderDate:"تاريخ التذكير",reminderNote:"ملاحظة التذكير",saveReminder:"حفظ التذكير",addFromLibrary:"إضافة من المكتبة",projectCode:"رمز المشروع",lifecycle:"دورة المشروع",adminOnly:"هذه المنطقة متاحة لمدير النظام فقط.",emailStatus:"حالة البريد",emailInfo:"عند ضبط RESEND_API_KEY و EMAIL_FROM سيبدأ النظام بإرسال الدعوات والتنبيهات فعليًا.",weightedExplanation:"الإنجاز الموزون يعطي الأعمال الأكبر وزنًا أعلى، لذلك لا تساوي مهمة صغيرة مخططًا كاملًا. النسبة الرسمية للمشروع تحسب من أوزان المهام المكتملة والمعتمدة.",sampleData:"بيانات تجريبية",projectOverview:"ملخص المشروع",teamMembers:"أعضاء المشروع",projectTasks:"مهام المشروع",noMembers:"لم تتم إضافة أعضاء بعد",permissionCount:"صلاحيات",manageOnlyAdmin:"إضافة وتعديل وحذف الأدوار والصلاحيات متاح لمدير النظام فقط.",confirmDeactivate:"هل تريد تعطيل هذا الحساب؟",confirmDeleteRole:"هل تريد حذف هذا الدور المخصص؟",accountReady:"جاهز للدخول",noAccountAccess:"بانتظار تفعيل الحساب",today:"اليوم",days:"يوم",ago:"منذ",more:"المزيد",viewDetails:"التفاصيل",quickActions:"إجراءات سريعة",total:"الإجمالي",reviewed:"تمت المراجعة",teamLoad:"عبء الفريق",riskReason:"سبب التنبيه",currentRevision:"الإصدار الحالي",approved:"معتمد",superseded:"مستبدل",draft:"مسودة",addReminder:"إضافة تذكير",noReminder:"لا يوجد تذكير"},en:{dashboard:"Home",projects:"Projects",myTasks:"My tasks",templates:"Drawing library",team:"Team",reports:"Reports",settings:"Settings",workspace:"Workspace",overview:"Overview",welcome:"Good morning",welcomeText:"Stay close to the most important moves across DARC projects and make the next decision with confidence.",portfolioHealth:"Portfolio health",activeProjects:"Active projects",openTasks:"Open tasks",overdue:"Overdue tasks",dueThisWeek:"Due this week",projectProgress:"Project progress",projectProgressSub:"A quick view of the projects that need your attention.",seeAll:"View all",attention:"Needs your attention",attentionSub:"Today’s priorities and near-term deadlines.",teamProgress:"Team progress",teamProgressSub:"Progress by assigned work.",recentPulse:"Execution pulse",recentPulseSub:"Task movement over recent weeks.",noProjects:"No projects yet",noTasks:"No tasks in this view",noAttention:"Nothing needs attention right now.",addProject:"New project",addTask:"New task",addMember:"Add member",addRole:"New role",search:"Search...",filter:"Filter",all:"All",active:"Active",planning:"Planning",atRisk:"Needs attention",onTrack:"On track",offTrack:"Off track",onHold:"On hold",completed:"Completed",archived:"Archived",tasks:"Tasks",timeline:"Timeline",drawings:"Drawings",documents:"Documents",activity:"Activity",status:"Status",owner:"Owner",deadline:"Deadline",progress:"Progress",completedTasks:"Completed tasks",weightedProgress:"Weighted progress",simpleProgress:"Count progress",dueDate:"Due date",startDate:"Start date",client:"Client",manager:"Project manager",health:"Project health",create:"Create",save:"Save changes",cancel:"Cancel",edit:"Edit",delete:"Delete",invite:"Send invite",deactivate:"Deactivate",close:"Close",nameAr:"Arabic name",nameEn:"English name",description:"Description",role:"Role",email:"Email",jobTitle:"Job title",accountStatus:"Account status",activeAccount:"Active",pendingAccount:"Invite pending",inactiveAccount:"Inactive",company:"Company",roles:"Roles & permissions",accounts:"Team accounts",audit:"Audit log",permissions:"Permissions",roleDescription:"Role description",custom:"Custom",builtIn:"Built-in",noEmail:"Email not set",emailNotConfigured:"Email provider not configured",emailConfigured:"Email configured",notification:"Notification",notifications:"Notifications",unread:"Unread",markRead:"Mark as read",signOut:"Sign out",login:"Sign in",emailAddress:"Email address",password:"Password",loginIntro:"Enter your details to access the DARC workspace.",demoHint:"Demo account: admin@darc.local / DARC-Admin-2026!",standardLibrary:"Standard deliverable library",standardLibrarySub:"33 ready-to-use templates so every project starts at the same level.",useTemplate:"Use template",templatesCount:"templates",weight:"Weight",taskTitle:"Task name",taskType:"Deliverable type",assignee:"Assignee",priority:"Priority",low:"Low",medium:"Medium",high:"High",urgent:"Urgent",notStarted:"Not started",inProgress:"In progress",review:"In review",approval:"Awaiting approval",done:"Complete",blocked:"Blocked",canceled:"Canceled",reminder:"Reminder",reminderDate:"Reminder date",reminderNote:"Reminder note",saveReminder:"Save reminder",addFromLibrary:"Add from library",projectCode:"Project code",lifecycle:"Project lifecycle",adminOnly:"This area is available to the system administrator only.",emailStatus:"Email status",emailInfo:"Once RESEND_API_KEY and EMAIL_FROM are configured, invitations and alerts will be sent for real.",weightedExplanation:"Weighted progress gives larger work a larger share, so a small edit does not equal a complete drawing set. The official project percentage is calculated from completed and approved task weights.",sampleData:"Demo data",projectOverview:"Project overview",teamMembers:"Project members",projectTasks:"Project tasks",noMembers:"No members have been added yet",permissionCount:"permissions",manageOnlyAdmin:"Adding, editing, and deleting roles and permissions is available to the system administrator only.",confirmDeactivate:"Deactivate this account?",confirmDeleteRole:"Delete this custom role?",accountReady:"Ready to sign in",noAccountAccess:"Account activation pending",today:"Today",days:"days",ago:"ago",more:"More",viewDetails:"Details",quickActions:"Quick actions",total:"Total",reviewed:"Reviewed",teamLoad:"Team load",riskReason:"Attention reason",currentRevision:"Current revision",approved:"Approved",superseded:"Superseded",draft:"Draft",addReminder:"Add reminder",noReminder:"No reminder"}};function S(e){return Nn[n.lang][e]||Nn.ar[e]||e}function i(e,t){return n.lang==="ar"?e:t}function cr(e){if(typeof document>"u"||!e)return null;const t=document.cookie?document.cookie.split("; "):[];for(const a of t){const r=a.indexOf("=");if(r!==-1&&a.slice(0,r).trim()===e)return decodeURIComponent(a.slice(r+1))}return null}function Ve(){return typeof document>"u"?!1:cr("darc_logged_in")==="1"}function We(e=!0){if(typeof document>"u")return;const t=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let a="";if(typeof window<"u"){const r=window.location.hostname;(r==="darc-design.bond"||r.endsWith(".darc-design.bond"))&&(a="; Domain=.darc-design.bond")}e?document.cookie=`darc_logged_in=1; Path=/; Max-Age=604800; SameSite=Strict${t}${a}`:(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}`,a&&(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}${a}`))}function Ht({theme:e,lang:t}={}){if(typeof document>"u")return;const a=31536e3,r=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let o="";if(typeof window<"u"){const c=window.location.hostname;(c==="darc-design.bond"||c.endsWith(".darc-design.bond"))&&(o="; Domain=.darc-design.bond")}const s=e==="dark"||e==="light"?e:null,p=t==="ar"||t==="en"?t:null;if(s){document.cookie=`darc_theme=${encodeURIComponent(s)}; Path=/; Max-Age=${a}; SameSite=Lax${r}${o}`;try{window.localStorage.setItem("darc-theme",s)}catch{}}if(p){document.cookie=`darc_lang=${encodeURIComponent(p)}; Path=/; Max-Age=${a}; SameSite=Lax${r}${o}`;try{window.localStorage.setItem("darc-locale",p)}catch{}}const l=s||(n&&n.theme==="dark"?"dark":"light")||"light",u=p||(n&&n.lang==="en"?"en":"ar")||"ar",d=JSON.stringify({theme:l,lang:u});document.cookie=`darc_prefs=${encodeURIComponent(d)}; Path=/; Max-Age=${a}; SameSite=Lax${r}${o}`}var Mo={"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"},Ro=/[&<>'"]/,No=/[&<>'"]/g;function m(e){if(e==null)return"";const t=String(e);return Ro.test(t)?t.replace(No,a=>Mo[a]):t}function V(e){return!e||typeof e!="string"?"":e.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u065F]/g,"").replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)).toLowerCase().trim()}function ee(e){if(e==null)return"";const t=String(e),a=t.trimStart();return/^[=+@\-]/.test(a)||/^[\t\r]/.test(t)?`'${t}`:t}var Mi={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',building:'<path d="M3 21h18M5 21V5l7-2 7 2v16M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/>',checklist:'<path d="M9 6h11M9 12h11M9 18h11M4 6.5l1.3 1.3L7.5 5.6M4 12.5l1.3 1.3 2.2-2.2M4 18.5l1.3 1.3 2.2-2.2"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',chart:'<path d="M4 19V5M4 19h17M8 16v-4M12 16V8M16 16v-6M20 16v-9"/>',settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.8 12a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.7 5.1V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.6 12a1.7 1.7 0 0 0-1.2 3Z"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 18l-6-6 6-6"/>',calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',alert:'<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',logout:'<path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',briefcase:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M3 11h18M10 11v2h4v-2"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',sparkles:'<path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15ZM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14Z"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',refresh:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',thermometer:'<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>',armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v3M19 18v3"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',trendingUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',success:'<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',error:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',signal:'<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',flask:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',celebrate:'<path d="M5 21v-7"/><path d="m3 14 4-2"/><path d="m3 18 4-2"/><path d="M19 21v-7"/><path d="m17 14 4-2"/><path d="m17 18 4-2"/><path d="M12 3a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/><path d="M6 10h12v11H6z"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',footprint:'<path d="M4 16v-2.38C4 11.5 7 11 7 11s3 .5 3 2.62V16M4 20h6M14 8V5.62C14 3.5 17 3 17 3s3 .5 3 2.62V8M14 12h6"/>',hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',thumbUp:'<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>',package:'<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',construction:'<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'};function w(e,t=18,a=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${a?` class="${m(a)}"`:""}>${Mi[e]||Mi.info}</svg>`}function Oo(e="active"){return`<span class="status-dot status-dot--${m(e)}" aria-hidden="true"></span>`}function pr(e){if(!e||typeof e!="object")return"D";const t=(n.lang==="ar"?e.name:e.nameEn||e.name)||e.email||"DARC";return(String(t).replace(/^(م\.|م\s|ح\.|ع\.|Eng\.\s)/i,"").split(/\s+/).filter(Boolean).slice(0,2).map(a=>a[0]).join("")||String(t).slice(0,2)).toUpperCase()}function ln(e){if(!e||typeof e!="string")return!1;const t=e.trim();return/\.svg($|\?)|<|>|javascript:/i.test(t)?!1:/^(https?:\/\/|\/(?!\/)|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(t)}function Y(e,t=""){const a=e||{name:"DARC",avatarColor:"#0d6269"},r=/^#[0-9a-f]{6}$/i.test(a.avatarColor||"")?a.avatarColor:"#0d6269",o=m(i(a.name,a.nameEn||a.name)),s=m(t),p=m(pr(a));return a.avatarUrl&&ln(a.avatarUrl)?`<span class="avatar ${s}" style="background:transparent;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,0.15);display:inline-flex;align-items:center;justify-content:center;" title="${o}"><img src="${m(a.avatarUrl)}" alt="${o}" loading="lazy" decoding="async" data-bg="${r}" data-initials="${p}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" onerror="this.parentElement.style.background=this.dataset.bg;this.parentElement.textContent=this.dataset.initials;" /></span>`:`<span class="avatar ${s}" style="background:${r}" title="${o}">${p}</span>`}function Bo(){const e=new Date().getHours();return n.lang==="ar"?e>=5&&e<12?"صباح الخير":e>=12&&e<17||e>=17&&e<22?"مساء الخير":"طابت ليلتك":e>=5&&e<12?"Good morning":e>=12&&e<17?"Good afternoon":e>=17&&e<22?"Good evening":"Good night"}function Ka(e){const t=e?.status,a=_t(e),r=n.theme==="dark"||typeof document<"u"&&document.documentElement?.dataset?.theme==="dark";return t==="done"||t==="completed"?r?{color:"#34d399",bgColor:"rgba(16, 185, 129, 0.16)",borderColor:"rgba(52, 211, 153, 0.45)",textColor:"#6ee7b7",label:i("مكتملة","Completed")}:{color:"#10b981",bgColor:"#ecfdf5",borderColor:"#059669",textColor:"#065f46",label:i("مكتملة","Completed")}:t==="canceled"?r?{color:"#94a3b8",bgColor:"rgba(148, 163, 184, 0.14)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#cbd5e1",label:i("ملغاة","Canceled")}:{color:"#64748b",bgColor:"#f1f5f9",borderColor:"#cbd5e1",textColor:"#475569",label:i("ملغاة","Canceled")}:t==="review"||t==="approval"?r?{color:"#a78bfa",bgColor:"rgba(139, 92, 246, 0.18)",borderColor:"rgba(167, 139, 250, 0.45)",textColor:"#ddd6fe",label:i("للمراجعة والاعتماد","In Review")}:{color:"#8b5cf6",bgColor:"#f5f3ff",borderColor:"#7c3aed",textColor:"#5b21b6",label:i("للمراجعة والاعتماد","In Review")}:t==="blocked"||a?r?{color:"#f87171",bgColor:"rgba(239, 68, 68, 0.18)",borderColor:"rgba(248, 113, 113, 0.45)",textColor:"#fecaca",label:a?i("متأخرة","Overdue"):i("متوقفة","Blocked")}:{color:"#ef4444",bgColor:"#fef2f2",borderColor:"#dc2626",textColor:"#991b1b",label:a?i("متأخرة","Overdue"):i("متوقفة","Blocked")}:t==="in_progress"||t==="progress"?r?{color:"#60a5fa",bgColor:"rgba(37, 99, 235, 0.18)",borderColor:"rgba(96, 165, 250, 0.45)",textColor:"#bfdbfe",label:i("قيد التنفيذ","In Progress")}:{color:"#2563eb",bgColor:"#eff6ff",borderColor:"#3b82f6",textColor:"#1e40af",label:i("قيد التنفيذ","In Progress")}:r?{color:"#94a3b8",bgColor:"rgba(100, 116, 139, 0.18)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#e2e8f0",label:i("غير مبدوءة","Not Started")}:{color:"#64748b",bgColor:"#f8fafc",borderColor:"#94a3b8",textColor:"#334155",label:i("غير مبدوءة","Not Started")}}function ur(e,t=""){const a=String(e||"").trim(),r=a.lastIndexOf("."),o=r>0&&r<a.length-1?a.slice(r+1).toLowerCase():"";if(o)return o;const s=String(t||"").toLowerCase();return s?s.includes("pdf")?"pdf":s.includes("svg")?"svg":s.includes("heic")?"heic":s.includes("heif")?"heif":s.includes("avif")?"avif":s.includes("webp")?"webp":s.includes("png")?"png":s.includes("jpeg")||s.includes("jpg")?"jpg":s.includes("gif")?"gif":s.includes("tiff")?"tiff":s.includes("bmp")?"bmp":s.includes("quicktime")?"mov":s.includes("webm")&&s.startsWith("video/")?"webm":s.includes("mp4")||s.startsWith("video/")?"mp4":s.includes("mpeg")&&s.startsWith("audio/")?"mp3":s.includes("wav")?"wav":s.includes("ogg")?"ogg":s.includes("aac")?"aac":s.includes("flac")?"flac":s.startsWith("audio/")?"mp3":s.includes("csv")?"csv":s.includes("spreadsheetml")||s.includes("ms-excel")?"xlsx":s.includes("wordprocessingml")||s.includes("msword")?"docx":s.includes("presentationml")||s.includes("ms-powerpoint")?"pptx":s.includes("json")?"json":s.includes("calendar")?"ics":s.startsWith("text/")?"txt":s.includes("zip")?"zip":"":""}function fr(e,t=""){const a=ur(e,t),r=String(t||"").toLowerCase();return["dwg","dxf"].includes(a)?{ext:a.toUpperCase(),label:"AutoCAD",color:"#0284c7",bg:"rgba(2,132,199,0.12)",border:"rgba(2,132,199,0.3)",isCad:!0}:["rvt","rfa","ifc","skp","pln","3ds"].includes(a)?{ext:a.toUpperCase(),label:"BIM / 3D",color:"#7c3aed",bg:"rgba(124,58,237,0.12)",border:"rgba(124,58,237,0.3)",isBim:!0}:a==="pdf"||r==="application/pdf"?{ext:"PDF",label:"PDF Blueprint",color:"#dc2626",bg:"rgba(220,38,38,0.12)",border:"rgba(220,38,38,0.3)",isPdf:!0}:["xlsx","xls","csv"].includes(a)?{ext:a.toUpperCase(),label:"Excel Sheet",color:"#107c41",bg:"rgba(16,124,65,0.12)",border:"rgba(16,124,65,0.3)",isExcel:!0}:["docx","doc","rtf","odt"].includes(a)?{ext:a.toUpperCase(),label:"Word Document",color:"#2b579a",bg:"rgba(43,87,154,0.12)",border:"rgba(43,87,154,0.3)",isWord:!0}:["pptx","ppt","key"].includes(a)?{ext:a.toUpperCase(),label:"PowerPoint Deck",color:"#d24726",bg:"rgba(210,71,38,0.12)",border:"rgba(210,71,38,0.3)",isPpt:!0}:["png","jpg","jpeg","webp","heic","heif","gif","svg","bmp","tif","tiff","avif","ico"].includes(a)||r.startsWith("image/")?{ext:a?a.toUpperCase():"IMG",label:"Image",color:"#059669",bg:"rgba(5,150,105,0.12)",border:"rgba(5,150,105,0.3)",isImg:!0}:["mp4","webm","mov","m4v","ogv"].includes(a)||r.startsWith("video/")?{ext:a?a.toUpperCase():"VIDEO",label:"Video",color:"#8b5cf6",bg:"rgba(139,92,246,0.12)",border:"rgba(139,92,246,0.3)",isVideo:!0}:["mp3","wav","m4a","ogg","oga","aac","flac","opus","wma"].includes(a)||r.startsWith("audio/")?{ext:a?a.toUpperCase():"AUDIO",label:"Audio",color:"#0d9488",bg:"rgba(13,148,136,0.12)",border:"rgba(13,148,136,0.3)",isAudio:!0}:["txt","json","md","log","xml","yaml","yml","ics","ini","toml"].includes(a)?{ext:a.toUpperCase(),label:"Text / Data",color:"#475569",bg:"rgba(71,85,105,0.12)",border:"rgba(71,85,105,0.3)",isText:!0}:["zip","rar","7z","tar","gz"].includes(a)?{ext:a.toUpperCase(),label:"Archive",color:"#d97706",bg:"rgba(217,119,6,0.12)",border:"rgba(217,119,6,0.3)",isZip:!0}:{ext:a.toUpperCase()||"DOC",label:"Document",color:"#0d6269",bg:"rgba(13,98,105,0.12)",border:"rgba(13,98,105,0.3)",isDoc:!0}}var zo=new Set(["png","jpg","jpeg","webp","gif","svg","bmp","avif","pdf","mp4","webm","m4v","mp3","wav","m4a","ogg","oga","aac","csv","txt","json","md","ics","dxf"]),Fo=26214400;function mr(e,t="",a=0){const r=Number(a)||0;if(r<0||r>Fo)return!1;const o=ur(e,t);return!!(o&&zo.has(o))}function qo(e){if(!e)return null;const t=e.match(/[_-\s](?:rev|r|v)(\d+)([_.\s]|$)/i)||e.match(/\b(?:rev|r|v)(\d+)\b/i);return t?`V${parseInt(t[1],10)}`:null}function Uo(e){if(!e)return"architectural";if(e.discipline&&typeof e.discipline=="string"&&e.discipline!=="all")return e.discipline.toLowerCase();if(e.customFields?.discipline&&e.customFields.discipline!=="all")return String(e.customFields.discipline).toLowerCase();const t=String(e.originalName||e.name||"").toUpperCase(),a=(t.split(".").pop()||"").toLowerCase();return t.includes("STRUCT")||t.includes("-S-")||t.includes("STR-")||t.includes("CONCRETE")||t.includes("STEEL")||t.includes("FOUNDATION")||t.includes("REBAR")||t.includes("BEAM")||t.includes("COLUMN")||t.includes("CALCULATION")?"structural":t.includes("MEP")||t.includes("-M-")||t.includes("-E-")||t.includes("-P-")||t.includes("HVAC")||t.includes("ELECTRICAL")||t.includes("PLUMBING")||t.includes("DRAINAGE")||t.includes("LIGHTING")?"mep":t.includes("BOQ")||t.includes("QUANTIT")||t.includes("BILL")||t.includes("SPEC")||["xlsx","xls","csv"].includes(a)?"boq":t.includes("CONTRACT")||t.includes("PERMIT")||t.includes("LICENSE")||t.includes("AGREEMENT")||t.includes("APPROVAL")||t.includes("TENDER")?"contracts":"architectural"}function Ho(e){const t={architectural:{key:"architectural",labelAr:"معماري",labelEn:"Architectural",color:"#0d6269",bg:"rgba(13, 98, 105, 0.12)",border:"rgba(13, 98, 105, 0.3)",icon:"building"},structural:{key:"structural",labelAr:"إنشائي",labelEn:"Structural",color:"#2563eb",bg:"rgba(37, 99, 235, 0.12)",border:"rgba(37, 99, 235, 0.3)",icon:"shield"},mep:{key:"mep",labelAr:"كهروميكانيكي",labelEn:"MEP Systems",color:"#d97706",bg:"rgba(217, 119, 6, 0.12)",border:"rgba(217, 119, 6, 0.3)",icon:"zap"},boq:{key:"boq",labelAr:"كميات ومواصفات",labelEn:"BOQ & Specs",color:"#059669",bg:"rgba(5, 150, 105, 0.12)",border:"rgba(5, 150, 105, 0.3)",icon:"document"},contracts:{key:"contracts",labelAr:"عقود وتراخيص",labelEn:"Contracts & Permits",color:"#7c3aed",bg:"rgba(124, 58, 237, 0.12)",border:"rgba(124, 58, 237, 0.3)",icon:"award"},general:{key:"general",labelAr:"عام / مخرجات",labelEn:"General",color:"#475569",bg:"rgba(71, 85, 105, 0.12)",border:"rgba(71, 85, 105, 0.3)",icon:"folder"}};return t[e]||t.architectural}function Tt(){let e=null;try{e=localStorage.getItem("darc_calendar_system")}catch{}return n.calendarSystem||n.data?.user?.customFields?.calendarSystem||e||"gregorian"}var Ri=new Map;function lt(e,t={}){const a=e+"|"+JSON.stringify(t);let r=Ri.get(a);return r||(r=new Intl.DateTimeFormat(e,t),Ri.set(a,r)),r}function be(e,t=!0){if(!e)return"—";const a=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(a.getTime())?"—":Tt()==="hijri"?lt(n.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(a):lt(n.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(a)}function Wo(e){if(!e)return"—";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"—":Tt()==="hijri"?lt(n.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"2-digit",month:"2-digit",year:"numeric"}).format(t):`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()}`}function ai(e,t={}){if(!e)return{date:"—",time:"—",full:"—"};try{const a=new Date(e);if(Number.isNaN(a.getTime()))return{date:String(e),time:"—",full:String(e)};const r=Tt(),o=n.lang==="ar",s=lt(r==="hijri"?o?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":o?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{year:"numeric",month:t.monthStyle||"short",day:"numeric"}).format(a),p=lt(o?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",...t.includeSeconds!==!1?{second:"2-digit"}:{},hour12:!0}).format(a);return{date:s,time:p,full:`${s} ${p}`}}catch{return{date:String(e),time:"—",full:String(e)}}}function Ta(e=new Date){const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const a=Tt(),r=n.lang==="ar";return lt(a==="hijri"?r?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":r?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{dateStyle:"full"}).format(t)}function ni(e=new Date){const t=new Date(e);return Number.isNaN(t.getTime())?"—":lt(n.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",hour12:!0}).format(t)}function Vo(e){if(!e)return"";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"":lt("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(t)}function at(e){if(!e)return null;if(e instanceof Date)return isNaN(e.getTime())?null:e;if(typeof e=="number"){const t=new Date(e);return isNaN(t.getTime())?null:t}if(typeof e=="string"){const t=e.trim();if(!t)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(t)){const[r,o,s]=t.split("-").map(Number);return new Date(r,o-1,s,23,59,59,999)}const a=new Date(t);if(!isNaN(a.getTime()))return a}return null}function Jo(e){if(!e)return"—";const t=at(e);if(!t||isNaN(t.getTime()))return"—";const a=Math.ceil((t-new Date)/864e5);return isNaN(a)?"—":a<0?i(`متأخرة ${Math.abs(a)} ${S("days")}`,`${Math.abs(a)} ${S("days")} ${S("ago")}`):a===0?S("today"):i(`بعد ${a} ${S("days")}`,`in ${a} ${S("days")}`)}function _t(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const t=at(e.dueDate);return t?t<new Date:!1}function gr(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return null;const t=at(e.dueDate);if(!t)return null;const a=new Date,r=(t.getTime()-a.getTime())/36e5;return r<0?"overdue":r<=24?"due_24h":r<=48?"due_48h":r<=72?"due_72h":null}function ii(e,t=3){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const a=at(e.dueDate);if(!a)return!1;const r=Number.isFinite(Number(t))?Math.max(0,Number(t)):3,o=(a.getTime()-Date.now())/36e5;return o>=0&&o<=r*24}function le(e){switch(e){case"not_started":return S("notStarted");case"in_progress":return S("inProgress");case"review":return S("review");case"approval":return S("approval");case"done":return S("done");case"blocked":return S("blocked");case"canceled":return S("canceled");case"planning":return S("planning");case"active":return S("active");case"on_hold":return S("onHold");case"completed":return S("completed");case"archived":return S("archived");case"on_track":return S("onTrack");case"at_risk":return S("atRisk");case"off_track":return S("offTrack");default:return e||""}}function Go(e){return e?`<span class="status-badge ${m(e)}">${m(le(e))}</span>`:'<span style="color:var(--muted)">—</span>'}function Ya(e){switch(e){case"low":return S("low");case"medium":return S("medium");case"high":return S("high");case"urgent":return S("urgent");default:return e||""}}function de(e){return e?e.read===!0?!0:e.read===!1?!1:!!(e.readAt||e.read_at):!1}function yr(e){const t=typeof e=="string"?n.data?.users?.find(a=>a.id===e):e;return t?n.data?.roles?.find(a=>a.id===t.roleId)||{id:t.roleId,nameAr:t.roleNameAr||"",nameEn:t.roleNameEn||"",permissions:[]}:null}function ct(e){const t=yr(e);return t?i(t.nameAr,t.nameEn):"—"}var hr={create_project:"create_projects",create_projects:"create_project",edit_project:"edit_projects",edit_projects:"edit_project",delete_project:"delete_projects",delete_projects:"delete_project",view_project:"view_projects",view_projects:"view_project",create_task:"create_tasks",create_tasks:"create_task",edit_task:"edit_tasks",edit_tasks:"edit_task",delete_task:"delete_tasks",delete_tasks:"delete_task",manage_tasks:"edit_tasks",upload_document:"upload_documents",upload_documents:"upload_document",delete_document:"delete_documents",delete_documents:"delete_document",review_task:"review_tasks",review_tasks:"review_task",approve_task:"approve_tasks",approve_tasks:"approve_task",manage_roles:"manage_role",manage_role:"manage_roles",manage_template:"manage_templates",manage_templates:"manage_template",manage_company:"manage_settings",manage_settings:"manage_company"},Ko=new Set(["exe","bat","cmd","sh","bash","ps1","vbs","js","mjs","cjs","py","php","phtml","php3","php4","php5","phps","html","htm","xhtml","jar","msi","dll","com","scr","hta","svg","apk","app","deb","rpm","vbe","wsf","wsh","jsp","asp","aspx","cgi","pl","elf","bin","reg","gadget","docm","xlsm","pptm","dotm","xltm","inf","ins","sct","wsc","cpl","msc","msp","mst","pif","application"]);function cn(e,t=""){const a=typeof e=="string"?e:e?.name;if(!a||typeof a!="string")return!0;const r=a.trim();if(!r||/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(r)||r.includes("..")||r.includes("/")||r.includes("\\")||/%2e%2e|%2f|%5c|%00/i.test(r)||r.startsWith("."))return!0;const o=r.toLowerCase().split(".");if(o.length>=2){for(const p of o.slice(1))if(Ko.has(p.trim()))return!0}const s=(t||(typeof e=="object"?e?.type:"")||"").toLowerCase();return!!(s.includes("javascript")||s.includes("ecmascript")||s.includes("vbscript")||s.includes("html")||s.includes("svg+xml")||s.includes("x-msdownload")||s.includes("x-sh")||s.includes("x-php")||s.includes("x-httpd-php")||s.includes("x-executable")||s.includes("application/x-bat")||s.includes("application/x-msdos-program"))}function I(e){if(P())return!0;const t=n.data?.role?.permissions;if(!t||!t.length)return!1;if(t.includes("*")||t.includes(e))return!0;const a=hr[e];return!!(a&&t.includes(a))}function P(){return n.data?.user?.roleId==="admin"||n.data?.user?.role_id==="admin"}function pn(e,t){if(!e||!t)return!1;if((e.assigneeId||e.assignee_id)===t)return!0;const a=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;return!!(Array.isArray(a)&&a.includes(t))}function Yo(e,t){const a=(t||[]).filter(s=>pn(s,e)),r=a.reduce((s,p)=>s+Number(p.weight||1),0),o=r?Math.round(a.reduce((s,p)=>s+p.progress*Number(p.weight||1),0)/r):0;return{tasks:a.length,progress:o,overdue:a.filter(_t).length}}function Zo(){return P()||n.data?.user?.roleId==="account_permissions_manager"||n.data?.role?.permissions?.includes("manage_existing_account_permissions")}function Wt(e){const t=P();return e==="profile"||e==="security"||e==="notifications"?!0:e==="company"||e==="whatsapp"?t||I("manage_settings"):e==="roles"?t||I("manage_roles"):e==="accounts"?t||I("manage_users")||I("manage_existing_account_permissions")||I("view_user_activity"):e==="trash"?t||I("manage_trash"):e==="audit"?t||I("view_audit_logs"):e==="analytics"?t||I("manage_settings")||I("view_audit_logs"):e==="diagnostics"?t||I("manage_settings"):e==="vault"?t:!1}function un(){return n.view==="project-detail"?i("تفاصيل المشروع","Project details"):{dashboard:S("dashboard"),projects:S("projects"),tasks:S("myTasks"),documents:S("documents"),templates:S("templates"),team:S("team"),reports:S("reports"),settings:S("settings")}[n.view]||S("dashboard")}var Dt=null;function Za(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;!Dt||Dt.state==="closed"?Dt=new e:Dt.state==="suspended"&&Dt.resume().catch(()=>{});const t=Dt,a=t.currentTime,r=t.createOscillator(),o=t.createGain();r.type="sine",r.frequency.setValueAtTime(587.33,a),o.gain.setValueAtTime(.08,a),o.gain.exponentialRampToValueAtTime(.001,a+.35),r.connect(o),o.connect(t.destination),r.start(a),r.stop(a+.35);const s=t.createOscillator(),p=t.createGain();s.type="sine",s.frequency.setValueAtTime(880,a+.12),p.gain.setValueAtTime(.001,a),p.gain.setValueAtTime(.09,a+.12),p.gain.exponentialRampToValueAtTime(.001,a+.65),s.connect(p),p.connect(t.destination),s.start(a+.12),s.stop(a+.65)}catch{}}function Xo(e,t){return typeof window>"u"||typeof Worker>"u"||typeof Blob>"u"?Promise.resolve(e(t)):new Promise((a,r)=>{try{const o=new Blob([`
        self.onmessage = function(e) {
          try {
            var fn = ${e.toString()};
            var res = fn(e.data);
            self.postMessage({ ok: true, result: res });
          } catch (err) {
            self.postMessage({ ok: false, error: err.message });
          }
        };
      `],{type:"application/javascript"}),s=URL.createObjectURL(o),p=new Worker(s);p.onmessage=l=>{URL.revokeObjectURL(s),p.terminate(),l.data.ok?a(l.data.result):r(new Error(l.data.error))},p.onerror=l=>{URL.revokeObjectURL(s),p.terminate(),r(l)},p.postMessage(t)}catch{try{a(e(t))}catch(s){r(s)}}})}function Qo(e){if(!e)return 0;const t=at(e);if(!t||isNaN(t.getTime()))return 0;const a=Date.now()-t.getTime();return a>0?Math.ceil(a/864e5):0}function ea(){const e=n.data?.company||{},t=e.nameAr||e.name||"فريق دارك للتصميم",a=e.nameEn||e.name||"DARC Design Team",r=i(t,a),o=e.logoUrl||"";let s=ln(o)?o:"";return s.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(s=`${window.location.origin}${s}`),{nameAr:t,nameEn:a,displayName:r,logoUrl:s,emailFrom:e.emailFrom||"",emailTo:e.emailTo||"",phone:e.phone||"",website:e.website||"",address:e.address||""}}function fn(e,t){const a=`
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
    <body dir="${n.lang==="ar"?"rtl":"ltr"}">
      ${t}
    </body>
    </html>
  `,r=new Blob(["\uFEFF"+a],{type:"application/vnd.ms-excel;charset=utf-8;"}),o=URL.createObjectURL(r),s=document.createElement("a");s.href=o,s.download=e.endsWith(".xls")?e:`${e}.xls`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(o)}function Vt(e){if(!e||typeof e!="object")return 999999;const t=e.customFields||e.custom_fields||{},a=[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order];for(const r of a){if(typeof r=="number"&&Number.isFinite(r))return r;if(typeof r=="string"&&r.trim()!==""){const o=Number(r);if(Number.isFinite(o))return o}}return 999999}function es(e){if(!e||typeof e!="object")return!1;const t=e.customFields||e.custom_fields||{};return[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order].some(a=>typeof a=="number"&&Number.isFinite(a)||typeof a=="string"&&a.trim()!==""&&Number.isFinite(Number(a)))}function _a(e){if(!e)return!1;if(P()||n.data?.isDemo||n.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")return!0;const t=n.data?.user?.id;if(!t)return!1;const a=n.data?.user?.roleId||n.data?.user?.role_id;if(["admin","owner","superadmin","account_permissions_manager"].includes(a)||t==="usr_ahmad"||a==="portfolio_manager"||I("manage_projects")||I("edit_projects")||(e.assigneeId||e.assignee_id)===t)return!0;const r=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;if(Array.isArray(r)&&r.includes(t))return!0;if(!I("edit_tasks"))return!1;if(a==="discipline_lead")return!0;const o=e.projectId||e.project_id;if(o&&n.data?.projects){const s=n.data?.projects?.find(p=>p.id===o);if(s){const p=s.managerId||s.manager_id,l=s.ownerId||s.owner_id||s.leadId||s.lead_id||s.createdById||s.created_by;if(p===t||l===t)return!0;if(Array.isArray(s.members)){const u=s.members.find(d=>(d.userId||d.id||d.user_id||d)===t);if(u){const d=typeof u=="object"?u.roleId||u.role_id:null;if(d&&Array.isArray(n.data?.roles)){const c=n.data.roles.find(f=>f.id===d);if(c&&Array.isArray(c.permissions)){const f=c.permissions;return f.includes("*")||["manage_tasks","edit_tasks","edit_task"].some(g=>f.includes(g))}}return!0}}if(Array.isArray(s.memberIds)&&s.memberIds.includes(t))return!0}}return!1}function ri(e){try{localStorage.setItem("darc_task_sort_pref",e)}catch{}n.taskSortPref=e,n.projectTaskSort=e,n.myTaskSort=e}function Ia(e){if(!e||e.deletedAt||e.deleted_at||n.view==="project-detail"&&n.activeProjectId&&e.projectId!==n.activeProjectId)return!1;const t=V(n.searches?.tasks||"").trim();if(t){const o=n.data?.users||[],s=e.assignee||o.find(p=>p.id===e.assigneeId);if(!V(`${e.titleAr||""} ${e.titleEn||""} ${e.categoryAr||""} ${e.categoryEn||""} ${e.code||""} ${s?.name||""} ${s?.nameEn||""}`).includes(t))return!1}const a=n.taskFilter||"all",r=n.data?.user?.id;return!(a==="mine"&&!pn(e,r)||a==="due_soon"&&!ii(e)||a==="overdue"&&!_t(e)||a==="blocked"&&e.status!=="blocked"||a==="canceled"&&e.status!=="canceled"||n.view!=="project-detail"&&n.taskProjectFilter&&n.taskProjectFilter!=="all"&&e.projectId!==n.taskProjectFilter||n.taskPriorityFilter&&n.taskPriorityFilter!=="all"&&e.priority!==n.taskPriorityFilter)}var ts=24,as=157286400,ns=9e5,is=class{constructor(e=ts,t=as){this.maxSize=e,this.maxBytes=t,this.cache=new Map,this.pinned=new Set}_isUrlStillReferenced(e,t=null){if(!e)return!1;for(const[a,r]of this.cache.entries())if(a!==t&&r?.url===e)return!0;return!1}_safeRevoke(e,t=null){if(!(typeof e!="string"||!e.startsWith("blob:"))&&!this._isUrlStillReferenced(e,t))try{URL.revokeObjectURL(e)}catch{}}_totalBytes(){let e=0;for(const t of this.cache.values())e+=Number(t?.size)||0;return e}_findOldestUnpinnedKey(){for(const e of this.cache.keys())if(!this.pinned.has(e))return e;return null}pin(e){if(!e||!this.cache.has(e))return;this.pinned.add(e);const t=this.cache.get(e);t&&(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t))}unpin(e){e&&this.pinned.delete(e)}set(e,t,a=0){if(!e||typeof t!="string"||!t.startsWith("blob:"))return;const r=Number(a),o=Number.isFinite(r)&&r>0?r:0;if(this.cache.has(e)){const s=this.cache.get(e);s?.url&&s.url!==t&&this._safeRevoke(s.url,e),this.cache.delete(e)}for(;this.cache.size>=this.maxSize||o>0&&this.cache.size>0&&this._totalBytes()+o>this.maxBytes;){const s=this._findOldestUnpinnedKey();if(!s)break;const p=this.cache.get(s);this.cache.delete(s),p?.url&&p.url!==t&&this._safeRevoke(p.url)}this.cache.set(e,{url:t,size:o,timestamp:Date.now()})}get(e){if(!e||!this.cache.has(e))return null;const t=this.cache.get(e);return!t||typeof t.url!="string"||!t.url.startsWith("blob:")?(this.pinned.delete(e),this.cache.delete(e),null):!this.pinned.has(e)&&Date.now()-t.timestamp>ns?(this.cache.delete(e),this._safeRevoke(t.url),null):(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t),t.url)}has(e){return!!this.get(e)}revoke(e){if(!e||(this.pinned.delete(e),!this.cache.has(e)))return;const t=this.cache.get(e);this.cache.delete(e),t?.url&&this._safeRevoke(t.url)}clear(){const e=new Set;for(const t of this.cache.values())typeof t?.url=="string"&&t.url.startsWith("blob:")&&e.add(t.url);this.pinned.clear(),this.cache.clear();for(const t of e)try{URL.revokeObjectURL(t)}catch{}}},ue=new is;typeof window<"u"&&(window.__docBlobCache=ue);var md=Re({initSyncIndicatorListener:()=>br,renderNavbar:()=>vr,renderSyncIndicator:()=>oi,updateNavbarTitle:()=>rs});function oi(){const e=ut().length;return qs()?e>0?`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--teal-strong);border:1px solid rgba(20,184,166,0.3);background:rgba(20,184,166,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${i("انقر للمزامنة الفورية مع السيرفر","Click to sync now with server")}">
      <span class="sync-spinner" style="display:inline-flex;align-items:center;">${w("refresh",13)}</span>
      <span>${i("مزامنة معلقة","Pending Sync")}</span>
      <span class="sync-count-chip" style="background:var(--teal-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>
    </button>`:`<span class="btn btn-sm btn-ghost online-indicator-pill" style="font-size:11px;font-weight:600;color:var(--teal);border:1px solid rgba(20,184,166,0.2);background:rgba(20,184,166,0.05);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;pointer-events:none;" title="${i("متصل بالسيرفر — كافة البيانات متزامنة ولحظية","Connected to Cloud — fully synced")}">
    <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--teal);box-shadow:0 0 5px var(--teal);"></span>
    <span>${i("متصل","Synced")}</span>
  </span>`:`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--amber-strong);border:1px solid rgba(245,158,11,0.3);background:rgba(245,158,11,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${i("وضع عدم الاتصال — كافة العمليات محفوظة محلياً وستُرفع تلقائياً","Offline Mode — all actions stored locally and will auto-sync")}">
      <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber-strong);box-shadow:0 0 6px var(--amber-strong);"></span>
      <span>${i("أوفلاين","Offline")}</span>
      ${e>0?`<span class="sync-count-chip" style="background:var(--amber-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>`:""}
    </button>`}function br(){if(typeof window>"u"||window._darcSyncIndicatorBound)return;window._darcSyncIndicatorBound=!0;const e=()=>{const t=document.getElementById("sync-status-indicator");t&&(t.innerHTML=oi())};window.addEventListener("darc:queue-change",e),window.addEventListener("online",e),window.addEventListener("offline",e)}function vr(e=null){const t=(n.data?.notifications||[]).filter(o=>!de(o)).length,a=n.data?.user||{},r=e||un();return`
    <header class="topbar">
      <div class="topbar-left">
        <button class="mobile-menu" data-action="toggle-sidebar" aria-label="Menu">
          ${w("menu",18)}
        </button>
        <div>
          <div class="topbar-kicker">DARC / ${S("workspace")}</div>
          <div class="topbar-title">${m(r)}</div>
        </div>
      </div>
      <div class="topbar-right">
        <span id="sync-status-indicator">${oi()}</span>
        <button class="topbar-search-trigger" data-action="open-omnisearch" title="${i("بحث شامل وسريع","Omnisearch")}">
          ${w("search",14)}
          <span>${i("بحث شامل...","Search...")}</span>
          <kbd class="shortcut-kbd">${typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl+K"}</kbd>
        </button>
        <button class="icon-button topbar-action-btn" data-action="open-cheatsheet" title="${i("دليل اختصارات لوحة المفاتيح (?)","Keyboard shortcuts guide (?)")}" aria-label="Shortcuts">
          ${w("help",16)}
        </button>
        <button class="icon-button topbar-action-btn" data-action="toggle-theme" title="${i("تبديل المظهر","Toggle Theme")}" aria-label="${i("تبديل المظهر","Toggle Theme")}">${w(n.theme==="dark"?"sun":"moon",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="toggle-lang" title="${i("تبديل اللغة (English / العربية)","Toggle Language (Arabic / English)")}" aria-label="${i("تبديل اللغة","Toggle Language")}">${w("globe",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="show-notifications" aria-label="${S("notifications")}">${w("bell",16)}${t?'<span class="notification-dot"></span>':""}</button>
        <div class="topbar-divider"></div>
        <div class="profile-chip" data-action="open-user-profile" title="${m(i(a.name,a.nameEn||a.name))}">
          ${Y(a)}
          <div class="profile-chip-text">
            <strong>${m(i(a.name,a.nameEn||a.name))}</strong>
            <span>${m(ct(a))}</span>
          </div>
        </div>
      </div>
    </header>
  `}function rs(e=null){const t=document.querySelector(".topbar-title");t&&(t.textContent=e||un())}var gd=Re({navItem:()=>Ye,renderSidebar:()=>xr,renderSidebarBackdrop:()=>wr});function Ye(e,t,a){return`<button class="nav-item ${n.view===e||e==="projects"&&n.view==="project-detail"?"active":""}" data-view="${e}">${w(a,17)}<span>${t}</span></button>`}function wr(){return`<div class="sidebar-backdrop ${n.sidebarOpen?"visible":""}" data-action="toggle-sidebar" aria-hidden="true"></div>`}function xr(){const e=n.data?.user||{},t=P()||I("manage_settings")||I("manage_roles")||I("manage_users")||I("manage_trash")||I("view_audit_logs")||I("manage_templates");return`
    <aside class="sidebar ${n.sidebarOpen?"open":""}">
      <div class="sidebar-brand">
        ${n.data?.company?.logoUrl?`<img src="${m(n.data?.company?.logoUrl)}" alt="Logo" loading="lazy" decoding="async" style="width:32px;height:32px;object-fit:contain;border-radius:8px;background:var(--surface);flex-shrink:0;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><span class="brand-mark" style="display:none;">${w("building",20)}</span>`:`<span class="brand-mark">${w("building",20)}</span>`}
        <div>
          <div class="brand-name">${m(i(n.data?.company?.nameAr||n.data?.company?.name||"DARC Design Team",n.data?.company?.nameEn||n.data?.company?.name||"DARC Design Team"))}</div>
          <div class="brand-subtitle">${S("workspace")}</div>
        </div>
      </div>
      <div class="nav-title">${i("مساحة العمل","WORKSPACE")}</div>
      <nav class="nav-list">
        ${W("dashboard")?Ye("dashboard",S("dashboard"),"grid"):""}
        ${W("projects")?Ye("projects",S("projects"),"building"):""}
        ${W("tasks")?Ye("tasks",S("myTasks"),"checklist"):""}
        ${W("documents")?Ye("documents",S("documents"),"document"):""}
        ${W("team")?Ye("team",S("team"),"users"):""}
        ${W("reports")?Ye("reports",S("reports"),"chart"):""}
      </nav>
      <div class="nav-separator"></div>
      <div class="nav-title">${t||W("templates")?i("إدارة النظام","ADMIN"):i("حسابي","MY ACCOUNT")}</div>
      <nav class="nav-list">
        ${W("templates")?Ye("templates",S("templates"),"layers"):""}
        ${Ye("settings",t?S("settings"):i("الملف الشخصي والأمان","Profile & Security"),"settings")}
      </nav>
      <div class="sidebar-bottom">
        <div class="admin-badge">${Y(e)}<div class="admin-info"><strong>${m(i(e.name,e.nameEn||e.name))}</strong><span>${m(ct(e))}</span></div></div>
        <div class="sidebar-footer"><span>v1.0 · ${i("نسخة عمل","Workspace build")}</span><button data-action="logout" title="${S("signOut")}">${w("logout",15)}</button></div>
      </div>
    </aside>
  `}var os=class{constructor(){this._lastView=null,this._lastHtml="",this._lastRenderTs=0,this._metrics={totalRenders:0,bypassedRenders:0,forcedRenders:0}}shouldSkipRender(e,t,a,r=!1){if(r)return!1;if(!a)return!0;if(!a.hasChildNodes()||a.innerHTML.trim()==="")return!1;const o=this._lastView===e,s=this._lastHtml===t;return o&&s?(this._metrics.bypassedRenders++,!0):!1}captureScrollState(e,t){if(!e||!t)return{scrollTop:0,scrollLeft:0,boardScrollLeft:null,settingsNavScrollLeft:null};const a=e.querySelector(".board, .tasks-board, .board-columns"),r=e.querySelector(".settings-nav");return{scrollTop:e.scrollTop||0,scrollLeft:e.scrollLeft||0,boardScrollLeft:a?a.scrollLeft:null,settingsNavScrollLeft:r?r.scrollLeft:null}}restoreScrollState(e,t){if(!(!e||!t)){if(t.scrollTop&&(e.scrollTop=t.scrollTop),t.scrollLeft&&(e.scrollLeft=t.scrollLeft),t.boardScrollLeft!==null){const a=e.querySelector(".board, .tasks-board, .board-columns");a&&(a.style.scrollSnapType="none",a.scrollLeft=t.boardScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{a&&!(typeof window<"u"&&window._isDraggingTask)&&(a.style.scrollSnapType="")}))}if(t.settingsNavScrollLeft!==null&&t.settingsNavScrollLeft!==void 0){const a=e.querySelector(".settings-nav");a&&(a.scrollLeft=t.settingsNavScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{const r=e.querySelector(".settings-nav");r&&r.scrollLeft!==t.settingsNavScrollLeft&&(r.scrollLeft=t.settingsNavScrollLeft)}))}}}commit(e,t,a=!1){this._lastView=e,this._lastHtml=t,this._lastRenderTs=Date.now(),this._metrics.totalRenders++,a&&this._metrics.forcedRenders++}invalidate(){this._lastView=null,this._lastHtml=""}getMetrics(){const e=this._metrics.totalRenders+this._metrics.bypassedRenders,t=e>0?Math.round(this._metrics.bypassedRenders/e*100):0;return{...this._metrics,lastView:this._lastView,lastRenderTs:this._lastRenderTs,efficiencyRatio:t}}},vt=new os,ss="modulepreload",ds=function(e){return"/"+e},ls={},cs=function(t){return t.pathname.endsWith(".css")},ps=function(t,a,r){if(a in t)return t[a];const o=r();if(!o){t[a]=void 0;return}const s=o.then(()=>{t[a]=void 0},p=>{throw t[a]=void 0,p});return t[a]=s,s},ie=function(t,a,r){let o=Promise.resolve();if(a&&a.length>0){let d=function(f){return Promise.all(f.map(g=>Promise.resolve(g).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))},c=function(f){return import.meta.resolve?new URL(import.meta.resolve(f)):new URL(f,import.meta.url)},p;const l=document.querySelector("meta[property=csp-nonce]"),u=l?.nonce||l?.getAttribute("nonce");o=d(a.map(f=>{f=ds(f,r);const g=c(f),y=cs(g);return ps(ls,g.href,()=>{if(p===void 0){p={all:new Set,styles:new Set};const b=document.getElementsByTagName("link");for(let v=b.length-1;v>=0;v--){const k=b[v];p.all.add(k.href),k.rel==="stylesheet"&&p.styles.add(k.href)}}if((y?p.styles:p.all).has(g.href))return;const h=document.createElement("link");if(h.rel=y?"stylesheet":ss,y||(h.as="script"),h.crossOrigin="",h.href=g.href,u&&h.setAttribute("nonce",u),document.head.appendChild(h),y)return new Promise((b,v)=>{h.addEventListener("load",b),h.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${g}`)))})})}).filter(f=>f!==void 0))}function s(p){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=p,window.dispatchEvent(l),!l.defaultPrevented)throw p}return o.then(p=>{for(const l of p||[])l.status==="rejected"&&s(l.reason);return t().catch(s)})},yd=Re({canAccessView:()=>W,ensureViewLoaded:()=>Rt,getFirstAllowedView:()=>Me,loadData:()=>se,refreshView:()=>ye,renderApp:()=>H,renderView:()=>C,resetPrefetchSchedule:()=>Xa,schedulePermissionGatedPrefetch:()=>$r,switchView:()=>he});function W(e){return n.data?e==="dashboard"?I("view_dashboard"):e==="projects"||e==="project-detail"?I("view_projects"):e==="tasks"?I("create_tasks")||I("edit_tasks")||I("delete_tasks")||I("assign_tasks")||I("review_tasks")||I("approve_tasks")||I("manage_reminders")||I("view_projects")||P():e==="documents"?I("upload_documents")||I("delete_documents")||P():e==="templates"?I("manage_templates")||P():e==="team"?P()||I("manage_users"):e==="reports"?I("view_reports")||P():e==="settings":!0}function Me(){for(const e of["dashboard","projects","tasks","documents","team","reports","templates","settings"])if(W(e))return e;return"dashboard"}br();var En=!1;function kr(){En||typeof window>"u"||(En=!0,ie(()=>import("./dragdrop-DadmoIV3.js").then(e=>{e&&typeof e.bindDragDropRouter=="function"&&e.bindDragDropRouter(C)}),[]).catch(()=>{En=!1}))}function H(){if(n.data&&!W(n.view)&&(n.view=Me()),typeof window<"u"){const e=window.location.hash.replace(/^#/,"");if(!e||e==="login"||e==="forgot"){let t=n.view;n.view==="project-detail"&&n.activeProjectId?t=`project-detail?id=${encodeURIComponent(n.activeProjectId)}${n.projectTab?`&tab=${encodeURIComponent(n.projectTab)}`:""}`:n.view==="settings"&&n.settingsSection&&(t=`settings?section=${encodeURIComponent(n.settingsSection)}`),window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${t}`):(window._isInternalNav=!0,window.location.hash=`#${t}`)}}typeof window<"u"&&typeof window.cleanupTurnstile=="function"&&window.cleanupTurnstile(),document.body.classList.add("in-app"),document.body.classList.toggle("is-ltr",n.lang==="en"),document.documentElement.lang=n.lang,document.documentElement.dir=n.lang==="ar"?"rtl":"ltr",Qt(),document.getElementById("app").innerHTML=`
    <div class="app-shell ${n.lang==="en"?"is-ltr":""}">
      ${wr()}
      ${xr()}
      <section class="workspace">
        ${n.data?.isDemo||n.data?.user?.id==="usr_demo"?`
        <div class="demo-showcase-banner">
          <div class="demo-showcase-content">
            <span class="demo-showcase-badge">${i("بيئة عرض تجريبية","DEMO SHOWCASE")}</span>
            <span class="demo-showcase-timer" style="display:inline-flex;align-items:center;gap:4px;">${w("clock",12)} ${i("تنظيف ذاتي كل 15 دقيقة","Auto-resets every 15m")}</span>
            <span class="demo-showcase-desc">${i("مساحة تفاعلية مخصصة لاستعراض قدرات المنصة — تُحذف الملفات والتعديلات تلقائياً كل 15 دقيقة لحماية السيرفر ونظافة العرض.","Interactive sandbox showcasing DARC capabilities — all demo changes & uploads automatically purge every 15 minutes.")}</span>
          </div>
          <div class="demo-showcase-actions">
            <button class="btn btn-xs demo-showcase-btn" data-action="reset-demo-sandbox" style="display:inline-flex;align-items:center;gap:5px;">
              <span>${w("refresh",12)}</span>
              <span>${i("إعادة ضبط الآن","Reset Now")}</span>
            </button>
          </div>
        </div>`:""}
        ${vr()}
        <main id="main-content" class="workspace-content"></main>
      </section>
    </div>
    <div id="modal-root"></div><div id="toast-root" class="toast-stack"></div>`,vt.invalidate(),C(!0),kr(),$r()}var On=!1;function Xa(){On=!1}function $r(){if(typeof window>"u"||!n.data?.user||On)return;On=!0;const e=()=>{if(!n.data?.user)return;const t=[];W("settings")&&!Qe.has("settings")&&t.push(Rt("settings")),W("reports")&&!Qe.has("reports")&&t.push(Rt("reports")),W("documents")&&!Qe.has("documents")&&t.push(Rt("documents")),t.length&&Promise.allSettled(t).catch(()=>{})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,2e3)}var si={reports:()=>ie(()=>import("./feature-reports-B23JNUmw.js").then(e=>e.t),__vite__mapDeps([0])),settings:()=>ie(()=>import("./feature-settings-NOsUHzwk.js").then(e=>e.t),__vite__mapDeps([0])),team:()=>ie(()=>import("./feature-settings-NOsUHzwk.js").then(e=>e.t),__vite__mapDeps([0])),documents:()=>ie(()=>import("./feature-documents-Ds5Jh4sD.js").then(e=>e.t),__vite__mapDeps([0]))},Qe=new Set,La=new Map;async function Rt(e){if(Qe.has(e))return;if(La.has(e))return La.get(e);const t=si[e];if(!t)return;const a=(async()=>{try{const r=await t();Qe.add(e),e==="settings"&&Qe.add("team"),e==="team"&&Qe.add("settings");for(const[o,s]of Object.entries(r))(!(o in window)||window[o]===void 0)&&Object.defineProperty(window,o,{value:s,writable:!0,configurable:!0,enumerable:!1})}catch(r){throw console.error("[Router] Failed to load module for view:",e,r),r}finally{La.delete(e)}})();return La.set(e,a),a}function C(e=!1){if(!e&&(window._isDraggingTask||window._isKeyboardDraggingTask||window._isTouchHoldingTask)){window._pendingRenderAfterDrag=!0;return}const t=document.getElementById("main-content");if(!t)return;W(n.view)||(n.view=Me());const a=vt._lastView===n.view,r=vt.captureScrollState(t,a);let o="";n.view==="dashboard"&&typeof window.renderDashboard=="function"&&(o=window.renderDashboard()),n.view==="projects"&&typeof window.renderProjects=="function"&&(o=window.renderProjects()),n.view==="tasks"&&typeof window.renderTasks=="function"&&(o=window.renderTasks()),n.view==="documents"&&typeof window.renderDocuments=="function"&&(o=window.renderDocuments()),n.view==="templates"&&typeof window.renderTemplates=="function"&&(o=window.renderTemplates()),n.view==="team"&&typeof window.renderTeam=="function"&&(o=window.renderTeam()),n.view==="reports"&&typeof window.renderReports=="function"&&(o=window.renderReports()),n.view==="settings"&&typeof window.renderSettings=="function"&&(o=window.renderSettings()),n.view==="project-detail"&&typeof window.renderProjectDetail=="function"&&(o=window.renderProjectDetail()),si[n.view]&&!Qe.has(n.view)&&(Rt(n.view).then(()=>{C(!0)}),o||(o='<div class="loading-state" style="display:flex;justify-content:center;align-items:center;min-height:300px;"><div class="spinner"></div></div>')),!vt.shouldSkipRender(n.view,o,t,e)&&(vt.commit(n.view,o,e),t.innerHTML=o,vt.restoreScrollState(t,r),(n.view==="tasks"||n.view==="project-detail")&&requestAnimationFrame(()=>{typeof window.verifyBoardSymmetry=="function"&&window.verifyBoardSymmetry()}),n.view==="project-detail"&&n.projectTab==="timeline"&&setTimeout(()=>{typeof window.drawTimelineArrows=="function"&&window.drawTimelineArrows()},0))}function he(e,t=void 0,a={}){n.data&&!W(e)&&(e=Me()),we("navigation",`الانتقال إلى واجهة #${e}${t?` (مشروع: ${t})`:""}`),n.view=e,t!==void 0&&(n.activeProjectId=t),e==="settings"&&!n.settingsSection&&(n.settingsSection="profile"),a&&Object.prototype.hasOwnProperty.call(a,"deepLinkTaskId")?n._activeDeepLinkTaskId=a.deepLinkTaskId||null:e!=="tasks"&&e!=="project-detail"&&(n._activeDeepLinkTaskId=null),n.sidebarOpen=!1,document.querySelector(".sidebar")?.classList.remove("open"),document.querySelector(".sidebar-backdrop")?.classList.remove("visible"),document.querySelectorAll(".nav-item").forEach(s=>{const p=s.dataset.view,l=p===e||p==="projects"&&e==="project-detail";s.classList.toggle("active",l)});const r=document.querySelector(".topbar-title");r&&(r.textContent=un());try{let s=e;const p=a?.deepLinkTaskId||(n._activeDeepLinkTaskId&&document.getElementById("task-form")?.dataset?.taskId===n._activeDeepLinkTaskId?n._activeDeepLinkTaskId:null);e==="project-detail"&&n.activeProjectId?s=`project-detail?id=${encodeURIComponent(n.activeProjectId)}${n.projectTab?`&tab=${encodeURIComponent(n.projectTab)}`:""}${p?`&task=${encodeURIComponent(p)}`:""}`:e==="tasks"&&p?s=`tasks?task=${encodeURIComponent(p)}`:e==="settings"&&n.settingsSection&&(s=`settings?section=${encodeURIComponent(n.settingsSection)}`),typeof window<"u"&&window.location.hash.replace(/^#/,"")!==s&&(window._isInternalNav=!0,window.location.hash=s),typeof sessionStorage<"u"&&sessionStorage.setItem("darc_last_route",JSON.stringify({view:n.view,activeProjectId:n.activeProjectId,projectTab:n.projectTab,settingsSection:n.settingsSection}))}catch{}const o=()=>{const s=document.getElementById("main-content");s&&(s.scrollTop=0,s.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0)};if(si[e]&&!Qe.has(e)){requestAnimationFrame(()=>{C(),o()}),Rt(e).then(()=>{C(!0)}).catch(()=>{const s=document.getElementById("main-content");s&&n.view===e&&(s.innerHTML=`
            <div class="empty" style="padding:48px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
              <span>${w("alert",24)}</span>
              <strong>${i("تعذر تحميل الواجهة","Failed to load view")}</strong>
              <span style="color:var(--ink-soft);font-size:13px;">${i("يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.","Please check your connection and try again.")}</span>
              <button class="btn btn-primary btn-sm" data-action="retry-view" data-view="${m(e)}" style="margin-top:8px;">
                ${i("إعادة المحاولة","Retry")}
              </button>
            </div>
          `)});return}requestAnimationFrame(()=>{C(),o()})}async function ye(e=!1){try{await se(e)}catch(t){x(t.message,!0)}}async function se(e=!1){try{if(!Ve()){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{xe()}catch{}Xa(),n.data=null,n.view="login";const o=new Error("No session");throw o.status=401,o}if(!n.data){const o=Aa();o&&o.user&&(n.data=o,(n.view==="login"||!W(n.view))&&(n.view=Me()),requestAnimationFrame(()=>H()))}kr();const t=n.view==="settings"&&n.settingsSection==="trash"&&!n.trashLoaded?j("/api/trash",{silent:!0}).catch(()=>null):null;let a=await j("/api/bootstrap",{silent:e});if(a===null){if(n.data&&n.data.user){if(ut().length===0){let s=!1;["tasks","projects","comments","documents"].forEach(p=>{Array.isArray(n.data[p])&&n.data[p].forEach(l=>{l._isOfflinePending&&(delete l._isOfflinePending,s=!0)})}),s&&(K(n.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(p=>p.remove()))}return}const o=await Hi();if(o&&o.user?a=o:(ke(),a=await j("/api/bootstrap",{silent:!1,headers:{"Cache-Control":"no-cache, no-store"}})),!a||!a.user)return}if(ut().length===0&&(["tasks","projects","comments","documents"].forEach(o=>{Array.isArray(a?.[o])&&a[o].forEach(s=>{s._isOfflinePending&&delete s._isOfflinePending})}),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(o=>o.remove())),K(a),n.isOffline=!1,t)try{const o=await t;o&&(n.trash=Array.isArray(o)?o:o.trash||[...(o.projects||[]).map(s=>({...s,type:"project"})),...(o.tasks||[]).map(s=>({...s,type:"task"})),...(o.documents||[]).map(s=>({...s,type:"document"}))],n.trashLoaded=!0,typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(n.trash)))}catch{}if(n.data?.tasks&&a?.tasks){const o=Date.now(),s=new Set(a.tasks.map(p=>p.id));for(const p of n.data.tasks)if(!s.has(p.id))o-(p.createdAt?new Date(p.createdAt).getTime():o)<12e4&&(a.tasks.unshift(p),s.add(p.id));else{const l=window._recentlyMovedTasks?.get(p.id);if(l&&o-l.timestamp<2e4){const u=a.tasks.find(d=>d.id===p.id);u&&(u.status=l.status,l.progress!==void 0&&(u.progress=l.progress),l.sortOrder!==void 0&&(u.sortOrder=l.sortOrder,u.sort_order=l.sortOrder,u.customFields||(u.customFields={}),u.customFields.sortOrder=l.sortOrder,u.customFields.sort_order=l.sortOrder,u.custom_fields||(u.custom_fields={}),u.custom_fields.sortOrder=l.sortOrder,u.custom_fields.sort_order=l.sortOrder))}}}if(n.data?.projects&&a?.projects){const o=Date.now(),s=new Set(a.projects.map(p=>p.id));for(const p of n.data.projects)s.has(p.id)||o-(p.createdAt?new Date(p.createdAt).getTime():o)<12e4&&(a.projects.unshift(p),s.add(p.id))}let r=!1;if(n.data&&a)if(n.data.updatedAt!==a.updatedAt)r=!0;else if(n.data.tasks?.length!==a.tasks?.length||n.data.projects?.length!==a.projects?.length)r=!0;else{const o=n.data.tasks||[],s=a.tasks||[];for(let p=0;p<s.length;p++){const l=s[p],u=o[p];if(!u||u.id!==l.id||u.status!==l.status||(u.sortOrder||u.sort_order)!==(l.sortOrder||l.sort_order)||u.progress!==l.progress){r=!0;break}}if(!r){const p=n.data.projects||[],l=a.projects||[];for(let u=0;u<l.length;u++){const d=l[u],c=p[u];if(!c||c.id!==d.id||c.lifecycle!==d.lifecycle||c.health!==d.health||c.progress!==d.progress){r=!0;break}}}if(!r){const p=n.data.documents||[],l=a.documents||[];if(p.length!==l.length)r=!0;else for(let u=0;u<l.length;u++){const d=l[u],c=p[u];if(!c||c.id!==d.id||c.status!==d.status||c.originalName!==d.originalName||(c.supersededBy||c.superseded_by)!==(d.supersededBy||d.superseded_by)||(c.updatedAt||c.updated_at)!==(d.updatedAt||d.updated_at)||(c.deletedAt||c.deleted_at)!==(d.deletedAt||d.deleted_at)){r=!0;break}}}}if(!n.data||r||n.data.comments?.length!==a.comments?.length||n.data.documents?.length!==a.documents?.length||n.data.users?.length!==a.users?.length||n.data.auditLogs?.length!==a.auditLogs?.length||n.data.notifications?.length!==a.notifications?.length||n.view==="login"){a&&a.user&&(n.data=a),(n.view==="login"||!W(n.view))&&(n.view=Me());const o=!!document.getElementById("modal-root")?.children?.length,s=!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask||document.querySelector(".is-dragging")||document.querySelector(".touch-dragging")||document.querySelector(".drag-placeholder")),p=!!(document.activeElement&&["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&document.getElementById("main-content")?.contains(document.activeElement));if(e&&(s||p))return;requestAnimationFrame(!e&&!o?()=>H():()=>C())}else a&&a.user&&(n.data=a),W(n.view)||(n.view=Me(),requestAnimationFrame(()=>C()))}catch(t){if(t&&(t.status===401||t.status===403))throw t;const a=await Hi();if(a){n.data=a,W(n.view)||(n.view=Me()),n.isOffline=!0;const r=!!document.getElementById("modal-root")?.children?.length;!e&&!r?H():C();return}throw t}}typeof window<"u"&&(window.renderApp=H,window.renderView=C,window.renderCache=vt);var Ni={assignment:{type:"assignment",category:"tasks",icon:"user",color:"blue",titleAr:"إسناد مهمة جديدة",titleEn:"Task Assigned",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_status:{type:"task_status",category:"tasks",icon:"check",color:"teal",titleAr:"تحديث حالة المهمة",titleEn:"Task Status Update",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_blocked:{type:"task_blocked",category:"tasks",icon:"alert",color:"red",titleAr:"مهمة متوقفة",titleEn:"Task Blocked",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_review:{type:"task_review",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة للمراجعة الفنية",titleEn:"Task for Review",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_approval:{type:"task_approval",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة بانتظار الاعتماد",titleEn:"Task Pending Approval",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},due_soon:{type:"due_soon",category:"schedule",icon:"clock",color:"amber",titleAr:"موعد تسليم قريب",titleEn:"Due Soon",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},overdue:{type:"overdue",category:"schedule",icon:"alert",color:"red",titleAr:"مهمة متأخرة",titleEn:"Overdue Task",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},reminder:{type:"reminder",category:"schedule",icon:"clock",color:"amber",titleAr:"تذكير بموعد",titleEn:"Due Reminder",badgeTextAr:"فتح التذكير",badgeTextEn:"Open Reminder"},comment:{type:"comment",category:"communication",icon:"mail",color:"blue",titleAr:"تعليق جديد",titleEn:"New Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},mention:{type:"mention",category:"communication",icon:"mail",color:"blue",titleAr:"تم ذكرك في تعليق",titleEn:"Mentioned in Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},document_review:{type:"document_review",category:"drawings",icon:"document",color:"amber",titleAr:"مراجعة مخطط هندسي",titleEn:"Drawing Review",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},document_approved:{type:"document_approved",category:"drawings",icon:"document",color:"teal",titleAr:"اعتماد مخطط هندسي",titleEn:"Drawing Approved",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},escalation:{type:"escalation",category:"system",icon:"alert",color:"red",titleAr:"تصعيد مهمة ونظام",titleEn:"Escalation Alert",badgeTextAr:"التفاصيل",badgeTextEn:"Details"},general:{type:"general",category:"system",icon:"bell",color:"blue",titleAr:"تنبيه مساحة العمل",titleEn:"Workspace Notification",badgeTextAr:"عرض",badgeTextEn:"View"}};function us(e){const t=Ni[e]||Ni.general;return{...t,defaultTitle:i(t.titleAr,t.titleEn),badgeText:i(t.badgeTextAr,t.badgeTextEn)}}function di(){return typeof navigator>"u"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function li(){return typeof window>"u"?!1:!!(typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||typeof navigator<"u"&&navigator.standalone===!0||window.navigator?.standalone===!0)}function Sr(){return typeof window>"u"?"default":"Notification"in window&&window.Notification?window.Notification.permission:di()&&!li()?"ios_safari_tab":"default"}async function fs(){if(typeof window>"u")return{status:"denied"};if(di()&&!li())return Ar(),{status:"ios_guide_shown"};if("Notification"in window&&window.Notification&&typeof window.Notification.requestPermission=="function")try{return{status:await window.Notification.requestPermission()}}catch(e){console.warn("[Notifications] window.Notification.requestPermission failed:",e)}if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const e=await Promise.race([navigator.serviceWorker.ready,new Promise(t=>setTimeout(()=>t(null),800))]);if(e&&"pushManager"in e)return{status:"granted"}}catch{}return{status:"unsupported"}}async function Pt({title:e="DARC Design Team",body:t="",icon:a="/favicon.ico",badge:r="/favicon.ico",url:o=null,tag:s=null,data:p={}}={}){try{Hr()}catch{}if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate([100,60,100])}catch{}let l=!1;const u=o||(typeof window<"u"?window.location.href:"/"),d=s||`darc_notif_${Date.now()}`;if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const c=await Promise.race([navigator.serviceWorker.ready,new Promise(f=>setTimeout(()=>f(null),800))]);if(c&&typeof c.showNotification=="function"&&Sr()==="granted")return await c.showNotification(e,{body:t,icon:a,badge:r,tag:d,vibrate:[100,60,100],data:{url:u,...p},renotify:!0}),l=!0,{success:!0,channel:"service_worker"}}catch(c){console.warn("[Notifications] ServiceWorker showNotification failed:",c)}if(!l&&typeof window<"u"&&"Notification"in window&&window.Notification&&window.Notification.permission==="granted")try{const c=new window.Notification(e,{body:t,icon:a,badge:r,tag:d,renotify:!0});return c.onclick=()=>{window.focus(),c.close(),u&&(window.location.href=u)},l=!0,{success:!0,channel:"notification_api"}}catch(c){console.warn("[Notifications] window.Notification constructor failed:",c)}return x(`${e}: ${t}`,!1),{success:!0,channel:"in_app"}}function Ar(){const e=`
    <div style="padding:10px 4px;text-align:center;">
      <div style="width:56px;height:56px;border-radius:18px;background:var(--mint);color:var(--teal);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 4px 12px rgba(13,98,105,0.15);">
        ${w("bell",28)}
      </div>

      <h3 style="font-size:16px;font-weight:700;color:var(--ink);margin:0 0 8px;">
        ${i("تفعيل الإشعارات الفورية على iPhone و iPad","Enable Push Notifications on iPhone & iPad")}
      </h3>
      
      <p style="font-size:12px;color:var(--muted);line-height:1.6;margin:0 0 20px;">
        ${i("للحصول على إشعارات النظام الفورية عند وصول مهام ومخططات وتنبيهات حتى عندما يكون الهاتف مغلقاً، يتطلب نظام iOS إضافة الموقع إلى الشاشة الرئيسية.","To receive native iOS system alerts even when your phone is locked, Apple iOS requires adding the platform to your Home Screen.")}
      </p>

      <div style="display:flex;flex-direction:column;gap:12px;text-align:start;background:var(--surface-soft);padding:14px;border-radius:12px;border:1px solid var(--line);margin-bottom:20px;">
        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">1</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${i("اضغط على زر المشاركة (Share) في متصفح Safari","Tap the Share button in Safari")}</strong>
            <span style="font-size:11px;color:var(--muted);">${i("الأيقونة المربعة مع السهم المتجه للأعلى [⎋] أسفل شاشة الهاتف.","The square icon with an upward arrow [⎋] at the bottom of the screen.")}</span>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">2</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${i('اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen)','Select "Add to Home Screen"')}</strong>
            <span style="font-size:11px;color:var(--muted);">${i("ستجد أيقونة دارك الهندسية [+] ضمن قائمة الخيارات.","Look for the DARC icon [+] in the share sheet menu.")}</span>
          </div>
        </div>

        <div style="display:flex;align-items:flex-start;gap:10px;">
          <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">3</span>
          <div>
            <strong style="font-size:12px;color:var(--ink);display:block;">${i("افتح التطبيق من الشاشة الرئيسية واستمتع بالإشعارات","Open DARC from Home Screen")}</strong>
            <span style="font-size:11px;color:var(--muted);">${i("ستظهر لك نافذة السماح بالإشعارات الفورية لنظام iOS مباشرة!","An iOS prompt will appear allowing push notifications seamlessly!")}</span>
          </div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
        <button type="button" class="btn btn-primary btn-sm" data-action="close-modal" style="padding:8px 20px;">
          ${i("فهمت ذلك","Got it")}
        </button>
        <button type="button" class="btn btn-ghost btn-sm" data-action="test-in-app-notification" style="color:var(--teal);display:inline-flex;align-items:center;gap:5px;">
          ${w("volume",14)} <span>${i("تجربة التنبيه الصوتي الآن","Test Sound Alert")}</span>
        </button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=tt(i("إشعارات أجهزة iPhone & iPad","iPhone & iPad Notifications"),i("دليل التفعيل السريع لإشعارات نظام Apple","Quick setup guide for Apple push alerts"),e,"ios-notif-guide","modal-ios-notif-guide")}var hd=Re({showNotifications:()=>Ue});function Ue(){const e=n.data?.notifications||[],t=n.notificationTab||"all",a=e.filter(b=>!de(b)).length,r=e.length-a;let o=e;t==="unread"?o=e.filter(b=>!de(b)):t==="read"&&(o=e.filter(b=>de(b)));const s=`
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--line);flex-wrap:wrap;gap:10px;">
      <!-- Navigation filter tabs -->
      <div class="notif-tabs" style="display:inline-flex;align-items:center;background:var(--surface-soft);padding:3px;border-radius:10px;border:1px solid var(--line);gap:3px;">
        <button type="button" class="btn btn-sm ${t==="all"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="all" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${i("الكل","All")}</span>
          <span style="font-size:10px;opacity:0.85;background:rgba(0,0,0,0.12);padding:1px 5px;border-radius:10px;">${e.length}</span>
        </button>
        <button type="button" class="btn btn-sm ${t==="unread"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="unread" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${i("غير مقروء","Unread")}</span>
          ${a>0?`<span style="font-size:10px;background:var(--amber-strong);color:#fff;padding:1px 5px;border-radius:10px;font-weight:700;">${a}</span>`:'<span style="font-size:10px;opacity:0.85;padding:1px 5px;">0</span>'}
        </button>
        <button type="button" class="btn btn-sm ${t==="read"?"btn-primary":"btn-ghost"}" data-action="filter-notifications" data-tab="read" style="font-size:11px;padding:4px 10px;height:28px;border-radius:7px;display:inline-flex;align-items:center;gap:5px;">
          <span>${i("مقروء","Read")}</span>
          <span style="font-size:10px;opacity:0.85;padding:1px 5px;border-radius:10px;">${r}</span>
        </button>
      </div>

      <!-- Action buttons -->
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${a>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="mark-all-notifications-read" style="font-size:11px;color:var(--teal);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${i("تحديد كافة التنبيهات كمقروءة","Mark all notifications as read")}">
            ${w("check",12)} ${i("تحديد الكل كمقروء","Mark all read")}
          </button>
        `:""}
        ${r>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="clear-read-notifications" style="font-size:11px;color:var(--muted);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${i("حذف كافة الإشعارات المقروءة","Clear all read notifications")}">
            ${w("trash",12)} ${i("مسح المقروء","Clear read")}
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" data-action="send-test-notification" style="font-size:11px;color:var(--blue);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${i("إرسال إشعار تجريبي فوري للتأكد من وصوله","Send live test notification")}">
          ${w("bell",12)} ${i("تجربة إرسال","Test Send")}
        </button>
      </div>
    </div>
  `,p=Sr(),l=di()&&!li();let u="";l?u=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);display:inline-flex;align-items:center;gap:5px;">${w("phone",13)} ${i("تفعيل إشعارات نظام iOS الفورية على iPhone و iPad","Enable native iOS push alerts on iPhone & iPad")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${i("عرض الطريقة","View Setup")}</button>
      </div>
    `:p==="default"&&(u=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);">${i("تفعيل إشعارات سطح المكتب والجوال عند وصول مهام أو تنبيهات؟","Enable desktop & mobile alerts when new tasks or mentions arrive?")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${i("تفعيل الآن","Enable")}</button>
      </div>
    `);let d="";o.length?d=`<div class="attention-list" style="display:flex;flex-direction:column;gap:8px;">${o.slice(0,40).map(b=>{const v=de(b),k=us(b.type),$=n.lang==="ar"?b.titleAr||k.titleAr||b.titleEn||k.defaultTitle:b.titleEn||k.titleEn||b.titleAr||k.defaultTitle,T=n.lang==="ar"?b.messageAr||b.bodyAr||b.content||"":b.messageEn||b.bodyEn||(b.content!==b.titleAr&&b.content!==b.messageAr?b.content:"")||b.messageAr||b.bodyAr||"",E=T&&T!==$?`${T} · `:"",A=b.type==="document_review"||b.type==="document_approved"||b.documentId,_=b.taskId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);font-weight:600;">${w("check",10)} ${i("فتح المهمة","Open Task")}</span>`:A?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--blue);border:1px solid var(--line);font-weight:600;">${w("document",10)} ${i("معاينة المخطط","View Drawing")}</span>`:b.projectId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--mint-strong);border:1px solid var(--line);font-weight:600;">${w("building",10)} ${i("المشروع","Project")}</span>`:"",L=v?"":`<span style="width:7px;height:7px;border-radius:50%;background:var(--blue);display:inline-block;flex-shrink:0;box-shadow:0 0 0 2px var(--surface);" title="${i("غير مقروء","Unread")}"></span>`,B=v?`<span style="display:inline-flex;align-items:center;gap:2px;font-size:10px;color:var(--muted);">${w("check",10)} <span style="font-size:9px;">${i("مقروء","Read")}</span></span>`:"",ae=v?"border:1px solid var(--line);border-inline-start:3px solid transparent;":"border:1px solid rgba(56,189,248,0.35);border-inline-start:3px solid var(--blue);",$e=v?"background:var(--surface-soft);":"background:var(--surface);",z=v?"opacity:0.85;":"opacity:1;";return`
        <div class="attention-item notif-item ${v?"notif-read":"notif-unread"}" 
             data-action="read-notification" 
             data-notification-id="${m(b.id)}" 
             data-task-id="${m(b.taskId||"")}" 
             data-project-id="${m(b.projectId||"")}" 
             data-document-id="${m(b.documentId||"")}" 
             data-type="${m(b.type||"")}" 
             style="${ae}${$e}${z}text-align:start;width:100%;cursor:pointer;position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;transition:background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;">
          
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;">
            <span class="attention-icon ${k.color}" style="flex-shrink:0;margin-top:2px;">${w(k.icon,14)}</span>
            <div class="attention-copy" style="flex:1;min-width:0;text-align:start;">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;flex-wrap:nowrap;overflow:hidden;">
                ${L}
                <strong dir="auto" style="color:var(--${k.color});font-size:12px;font-weight:${v?"600":"700"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m($)}</strong>
                ${B}
                ${_}
              </div>
              <div dir="auto" style="color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m(T)}">
                ${m(E)}<span style="color:var(--ink-soft);">${be(b.createdAt)}</span>
              </div>
            </div>
          </div>

          <!-- Quick actions: Toggle read/unread & delete -->
          <div style="display:flex;align-items:center;gap:4px;margin-inline-start:10px;flex-shrink:0;">
            <button type="button" class="btn btn-ghost btn-sm notif-toggle-btn" 
                    data-action="toggle-notification-read" 
                    data-notification-id="${m(b.id)}" 
                    title="${v?i("تحديد كغير مقروء","Mark as unread"):i("تحديد كمقروء","Mark as read")}" 
                    style="padding:4px 6px;height:26px;color:${v?"var(--muted)":"var(--blue)"};border-radius:6px;">
              ${w(v?"bell":"check",12)}
            </button>
            <button type="button" class="notif-dismiss-btn" 
                    data-action="delete-notification" 
                    data-notification-id="${m(b.id)}" 
                    title="${i("حذف الإشعار","Dismiss notification")}" 
                    style="margin:0;">
              ${w("close",12)}
            </button>
          </div>
        </div>
      `}).join("")}</div>`:t==="unread"?d=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${w("check",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${i("رائع! لقد اطلعت على كافة التنبيهات","All caught up! No unread notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${i("لا توجد إشعارات غير مقروءة في صندوق الوارد حالياً.","You have no unread notifications in your inbox right now.")}</span>
        </div>
      `:t==="read"?d=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--muted);background:var(--surface-soft);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${w("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${i("لا توجد إشعارات مقروءة حالياً","No read notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${i("الإشعارات التي تفتحها أو تحددها كمقروءة ستظهر هنا.","Notifications you read or mark as read will appear here.")}</span>
        </div>
      `:d=`
        <div class="empty" style="padding:48px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${w("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${i("لا توجد إشعارات حالياً","No notifications right now")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${i("ستظهر هنا التنبيهات الخاصة بالمهام والمشاريع والإشارات والتذكيرات.","Task, project, mention, and reminder alerts will appear here.")}</span>
        </div>
      `;const c=`${s}${u}${d}`,f=document.querySelector('.modal.modal-notifications, .modal[data-modal="notifications"]'),g=f?.querySelector(".notif-modal-content, .modal-body");if(f&&g){const b=f.scrollTop,v=g.scrollTop;g.innerHTML=c,f.scrollTop=b,g.scrollTop=v;return}const y=document.getElementById("modal-root");if(!y)return;const h=`<div class="notif-modal-content">${c}</div>`;y.innerHTML=tt(S("notifications"),i("تنبيهاتك داخل مساحة العمل والبريد.","Your workspace and email notifications."),h,"notifications","modal-notifications")}var ms=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);function Er(){return typeof window>"u"?!!(n.data?.isDemo||n.data?.user?.id==="usr_demo"):!!(n.data?.isDemo||n.currentUser?.isDemo||n.data?.user&&(n.data.user.id==="usr_demo"||n.data.user.isDemo)||n.currentUser&&(n.currentUser.id==="usr_demo"||n.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}function gs(e){if(!e||typeof e!="string")return null;try{const t=new URL(e.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function ys(e=""){const t=String(e||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function Bn(e,t=""){return`${(typeof At=="string"?At:"").replace(/\/+$/,"")}/api/documents/${encodeURIComponent(e)}${t}`}function hs(e){if(!e)return"";if(e.blobUrl&&typeof e.blobUrl=="string"&&e.blobUrl.startsWith("blob:"))return e.blobUrl;if(e._blobUrl&&typeof e._blobUrl=="string"&&e._blobUrl.startsWith("blob:"))return e._blobUrl;const t=ue.get(e.id)||ue.get(e.originalName);if(t&&typeof t=="string"&&t.startsWith("blob:"))return t;const a=!!(e.id?.startsWith("doc_demo_")||e.projectId?.startsWith("prj_demo_")||Er()),r=(e.originalName||"").trim();if(a){if(r==="darc-walkthrough.mp4")return"/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4";if(r&&ms.has(r))return`/assets/${encodeURIComponent(r)}`}const o=gs((e.diskFilename||e.disk_filename||e.url||"").trim());if(o&&!ys(o.hostname))return o.toString();if(e.id)return Bn(e.id,"?stream=1");const s=r.replace(/[/\\:*?"<>|\x00-\x1f]/g,"_");return s?`/assets/${encodeURIComponent(s)}`:""}function Tr(e,t=null,a="card"){const r=t||fr(e?.originalName,e?.mimeType),o=Er()||!!(e&&(String(e.id).startsWith("doc_demo")||e.isDemo||e.projectId?.startsWith("prj_demo_"))),s=(e?.originalName||"").split(".").pop()?.toLowerCase()||"",p=["jpg","jpeg","png","webp","gif","bmp"].includes(s),l=r.isImg||r.isVideo||r.isPdf,u=e?hs(e):"";let d="",c="";e?.id&&!o&&l?(d=Bn(e.id,`?thumbnail=1&size=${a==="card"?600:240}`),c=p?Bn(e.id,"?stream=1"):""):o&&r.isImg&&u&&(d=u);const f=d.includes("/api/")||c.includes("/api/"),g="var f=this.getAttribute('data-fallback-src');if(f&&this.src!==f){this.setAttribute('data-fallback-src','');this.src=f;return;}this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';var p=this.parentElement&&this.parentElement.querySelector('.doc-video-play-chip');if(p)p.style.display='none';";if(a==="card"){const h=`
      <div style="display:${d?"none":"flex"};position:relative;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
          <span style="background:${r.bg};color:${r.color};border:1px solid ${r.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
            ${m(r.ext)}
          </span>
          <span style="font-size:11px;font-weight:700;color:var(--muted);">${m(r.label)}</span>
        </div>
      </div>
    `;if(!d)return h;const b=r.isVideo?`
      <div class="doc-video-play-chip" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;">
        <span style="width:42px;height:42px;border-radius:50%;background:rgba(15,23,42,0.72);backdrop-filter:blur(4px);border:1.5px solid rgba(255,255,255,0.4);color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,0.35);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>
        </span>
      </div>
    `:"";return`
      <img
        src="${m(d)}"
        ${f?'crossorigin="use-credentials"':""}
        ${c?`data-fallback-src="${m(c)}"`:""}
        alt="${m(e.originalName||"")}"
        loading="eager"
        decoding="sync"
        style="display:block;width:100%;height:100%;object-fit:cover;position:relative;z-index:1;"
        onerror="${g}"
      />
      ${h}
      ${b}
    `}const y=`
    <span class="file-format-badge" style="display:${d?"none":"inline-flex"};align-items:center;justify-content:center;width:36px;height:36px;background:${r.bg};color:${r.color};border:1px solid ${r.border};font-size:10px;font-weight:900;border-radius:8px;flex-shrink:0;letter-spacing:0.4px;">
      ${m(r.ext)}
    </span>
  `;return d?`
    <span style="position:relative;display:inline-flex;width:36px;height:36px;border-radius:8px;overflow:hidden;flex-shrink:0;background:var(--surface-soft);border:1px solid var(--line);align-items:center;justify-content:center;">
      <img
        src="${m(d)}"
        ${f?'crossorigin="use-credentials"':""}
        ${c?`data-fallback-src="${m(c)}"`:""}
        alt="${m(e.originalName||"")}"
        loading="eager"
        decoding="sync"
        style="display:block;width:100%;height:100%;object-fit:cover;"
        onerror="${g}"
      />
      ${y}
    </span>
  `:y}function bs(e,t,a,r=!1){const o=e.status||"draft";if(!t)return`
      <span class="status-badge ${m(o)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${m(le(o))}
      </span>
    `;const s=r?"font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;":"width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;",p=a||o==="approved",l=a||o==="superseded";return`
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${m(e.id)}" style="${s}">
      <option value="draft" ${o==="draft"?"selected":""}>${i(r?"مسودة عمل":"مسودة عمل (Draft)","Draft")}</option>
      <option value="review" ${o==="review"?"selected":""}>${r?i("قيد المراجعة","Review"):i("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
      ${p?`<option value="approved" ${o==="approved"?"selected":""} ${a?"":"disabled"}>${i(r?"معتمد للتنفيذ":"معتمد للتنفيذ (Approved)","Approved")}</option>`:""}
      ${l?`<option value="superseded" ${o==="superseded"?"selected":""} ${a?"":"disabled"}>${i(r?"مستبدل بنسخة أحدث":"مستبدل بنسخة أحدث (Superseded)","Superseded")}</option>`:""}
    </select>
  `}function vs(e,t){const a=e.supersededBy||e.superseded_by;if(!a&&e.status!=="superseded")return"";const r=a?t.get(a):null;return r?`
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${i("استُبدل بـ:","Superseded by:")}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${m(r.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${m(r.originalName||r.id)}
        </button>
      </div>
    `:""}var bd=Re({STATUS_OPTIONS:()=>Nr,buildAssigneeChipsHtml:()=>gi,buildRemindersListHtml:()=>hi,canUserMoveTask:()=>_a,canUserUploadToTask:()=>kt,drawTimelineArrows:()=>qn,filterTasks:()=>Pr,formatRemindAtDate:()=>Lr,getSavedTaskSort:()=>ta,getTaskSortOrder:()=>$t,initTaskModalWidgets:()=>Rr,openTaskModal:()=>je,renderBoard:()=>fi,renderCalendar:()=>mi,renderCollaboratorDropdownHtml:()=>Mr,renderLibraryDropdownHtml:()=>Da,renderPrimaryAssigneeDropdownHtml:()=>yi,renderTaskAssignees:()=>_r,renderTaskBadgesRow:()=>Dr,renderTaskComments:()=>Jt,renderTaskDocuments:()=>$a,renderTaskMetaRow:()=>Ir,renderTaskSortSelect:()=>pi,renderTasks:()=>ws,renderTimeline:()=>yn,renderTimelinePanel:()=>jr,setSavedTaskSort:()=>ri,sortTasks:()=>ui,sortTasksByImportance:()=>Cr,taskCard:()=>mn,verifyBoardSymmetry:()=>gn});function _r(e){const t=n.data?.users||[],a=n._userMap||new Map(t.map(c=>[c.id,c])),r=e.assignee||a.get(e.assigneeId),o=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||[],s=(Array.isArray(o)?o:[]).map(c=>a.get(c)).filter(Boolean),p=e.customFields?.externalAssignees||e.customFields?.external_assignees||[],l=Array.isArray(p)?p:[],u=r?i(r.name,r.nameEn||r.name):"";let d=`<div class="task-assignees-wrap task-assignee" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;flex:1;"${u?` title="${m(u)}"`:""}>`;return r||s.length?(d+='<div class="avatar-stack" style="display:flex;align-items:center;flex-shrink:0;">',r&&(d+=`<span title="${m(u)}">${Y(r,"mini-avatar")}</span>`),s.slice(0,2).forEach(c=>{d+=`<span title="${m(i(c.name,c.nameEn||c.name))}" style="margin-inline-start:-8px;">${Y(c,"mini-avatar")}</span>`}),s.length>2&&(d+=`<span class="avatar-more" style="margin-inline-start:-8px;background:var(--surface-soft);border:1px solid var(--line);border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;font-size:9px;font-weight:bold;color:var(--ink-soft);" title="${s.slice(2).map(c=>m(i(c.name,c.nameEn||c.name))).join("، ")}">+${s.length-2}</span>`),d+="</div>",r&&(d+=`<span class="task-primary-name" title="${m(u)}">${m(u)}</span>`)):l.length||(d+='<span class="task-unassigned" style="font-size:11px;color:var(--muted);">—</span>'),l.length&&(l.slice(0,2).forEach(c=>{d+=`<span class="external-assignee-badge" title="${m(c)}">${w("globe",11)} <span class="ext-assignee-label">${m(c)}</span> <small style="opacity:0.8;flex-shrink:0;">(${i("خارجي","Ext")})</small></span>`}),l.length>2&&(d+=`<span style="font-size:10px;color:var(--amber);flex-shrink:0;" title="${l.slice(2).map(m).join("، ")}">+${l.length-2}</span>`)),d+="</div>",d}function kt(e){if(!e)return!1;if(P())return!0;if(!I("upload_documents")&&!I("edit_tasks"))return!1;const t=n.data?.user?.id;if(!t)return!1;if(_a(e))return!0;const a=e.projectId||e.project_id;if(a&&Array.isArray(n.data?.projects)){const r=n.data.projects.find(o=>o.id===a);if(r){const o=r.managerId||r.manager_id,s=r.ownerId||r.owner_id||r.leadId||r.lead_id||r.createdById||r.created_by;if(o===t||s===t||Array.isArray(r.members)&&r.members.some(p=>(p.userId||p.id||p)===t)||Array.isArray(r.memberIds)&&r.memberIds.includes(t))return!0}}return!1}function Ir(e,t=!0){const a=!!e._isOfflinePending,r=m(e.templateId?e.templateId.replace("tpl-","#"):"#CUSTOM");return`
    <div class="task-card-meta-line">
      <div class="task-card-code-wrap">
        ${t?`<span class="task-drag-handle" title="${i("اسحب لتحريك المهمة","Drag to reorder")}" aria-hidden="true"><span class="drag-handle-dots">⋮⋮</span></span>`:""}
        <span class="task-code">${r}</span>
      </div>
      ${a?`<span class="badge badge-amber badge-offline-pending" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;border-radius:4px;white-space:nowrap;line-height:1.2;" title="${i("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${w("hourglass",10)} <span>${i("معلقة","Pending")}</span></span>`:""}
    </div>
  `}function Dr(e,t=0,a=0,r=""){const o=e.priority?`<span class="priority-badge ${m(e.priority)}">${m(Ya(e.priority))}</span>`:"",s=t>0||a>0?`
    <div class="task-card-counters" style="display:inline-flex;align-items:center;gap:4px;margin-inline-start:auto;">
      ${t>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${t} ${i("تعليقات","comments")}">${w("chat",11)} ${t}</span>`:""}
      ${a>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${a} ${i("مرفقات","attachments")}">${w("link",11)} ${a}</span>`:""}
    </div>
  `:"";return`
    <div class="task-card-badges-line">
      ${o}
      ${r||""}
      ${s}
    </div>
  `}function mn(e){const t=gr(e),a=t==="overdue"||_t(e);let r="",o="";t==="overdue"?(o="is-overdue",r=`<span class="overdue-tag" style="display:inline-flex;align-items:center;gap:3px;color:var(--red);background:var(--red-soft);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;white-space:nowrap;">${w("alert",11)} ${i("متأخرة","Overdue")}</span>`):t==="due_24h"?(o="is-due-24h",r=`<span class="due-tag-24h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${i("متبقي أقل من 24 ساعة على موعد التسليم","Due in less than 24 hours")}">${w("clock",11)} ${i("خلال 24 ساعة","Due in 24h")}</span>`):t==="due_48h"?(o="is-due-48h",r=`<span class="due-tag-48h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${i("متبقي أقل من 48 ساعة على موعد التسليم","Due within 48 hours")}">${w("clock",11)} ${i("خلال 48 ساعة","Due in 48h")}</span>`):t==="due_72h"&&(o="is-due-72h",r=`<span class="due-tag-72h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${i("متبقي أقل من 72 ساعة على موعد التسليم","Due within 72 hours")}">${w("clock",11)} ${i("خلال 72 ساعة","Due in 72h")}</span>`);const s=a?"var(--red)":t==="due_24h"?"#ea580c":t==="due_48h"?"#d97706":t==="due_72h"?"#0284c7":"var(--muted)",p=n._commentCounts?n._commentCounts[e.id]||0:(n.data?.comments||[]).filter(g=>(g.taskId===e.id||g.task_id===e.id)&&!g.deletedAt&&!g.deleted_at).length,l=n._docCounts?n._docCounts[e.id]||0:(n.data?.documents||[]).filter(g=>(g.taskId===e.id||g.task_id===e.id)&&!g.deletedAt&&!g.deleted_at).length,u=Math.max(0,Math.min(100,Number(e.progress)||0)),d=u===100?"var(--mint-strong)":u>=80?"var(--amber)":u>0?"var(--blue)":"var(--line)",c=_a(e),f=i(e.titleAr,e.titleEn);return`<article class="task-card ${o} ${c?"":"not-draggable"}" draggable="false" tabindex="0" role="button"${c?' aria-roledescription="sortable task card"':""} aria-label="${m(f)}" data-action="open-task" data-task-id="${m(e.id)}">
    <header class="task-card-header">
      ${Ir(e,c)}
      ${Dr(e,p,l,r)}
    </header>
    <h4 class="task-card-title">${m(f)}</h4>
    ${(()=>{const g=String(i(e.descriptionAr||e.description,e.descriptionEn||e.description)||"").replace(/\s+/g," ").trim();if(!g)return"";const y=g.length>120?g.substring(0,120).trim()+"...":g;return`<p class="task-card-desc" style="margin:3px 0 8px;font-size:11px;color:var(--ink-soft);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;" title="${m(g)}">${m(y)}</p>`})()}
    <div class="task-meta-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px;color:var(--ink-soft);min-width:0;">
      <span class="task-category" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m(i(e.categoryAr,e.categoryEn)||"")}</span>
      ${e.dueDate?`<span class="task-due-date" style="display:inline-flex;align-items:center;gap:3px;flex-shrink:0;white-space:nowrap;color:${s};font-weight:${a||t?"700":"500"};">${w("calendar",11)} ${be(e.dueDate)}</span>`:""}
    </div>
    <div class="task-card-foot">
      ${_r(e)}
      <span class="task-progress" style="font-size:11px;font-weight:700;flex-shrink:0;color:${u===100?"var(--mint-strong)":"var(--teal)"};">${u}%</span>
    </div>
    <!-- Mini progress bar -->
    <div class="task-card-mini-bar" style="height:3px;background:var(--line);border-radius:2px;overflow:hidden;margin-top:8px;">
      <div style="height:100%;width:${u}%;background:${d};border-radius:2px;transition:width .3s;"></div>
    </div>
  </article>`}function $t(e){if(!e)return 999999;const t=[e.sortOrder,e.sort_order,e.customFields?.sortOrder,e.customFields?.sort_order,e.custom_fields?.sortOrder,e.custom_fields?.sort_order];for(const a of t)if(typeof a=="number"&&Number.isFinite(a))return a;return 999999}var Qa={urgent:4,high:3,medium:2,low:1};function en(e){if(!e)return null;const t=String(e).trim();if(!t)return null;const a=t.split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/),r=a?new Date(Number(a[1]),Number(a[2])-1,Number(a[3]),23,59,59,999).getTime():new Date(t).getTime();return Number.isFinite(r)?r:null}function ci(e,t){const a=n.lang==="ar"?"ar":"en",r=i(e?.titleAr,e?.titleEn)||"",o=i(t?.titleAr,t?.titleEn)||"",s=r.localeCompare(o,a);return s!==0?s:String(e?.id||"").localeCompare(String(t?.id||""))}function zn(e,t,a=!0){if(a){const s=$t(e),p=$t(t);if(s!==p)return s-p}const r=Qa[e?.priority]||2,o=Qa[t?.priority]||2;return r!==o?o-r:ci(e,t)}function Cr(e=[]){const t=Date.now();return[...e].sort((a,r)=>{const o=a.status==="blocked"?1:0,s=r.status==="blocked"?1:0;if(o!==s)return s-o;const p=en(a.dueDate),l=en(r.dueDate),u=["done","completed","canceled"].includes(a.status),d=["done","completed","canceled"].includes(r.status),c=p!==null&&p<t&&!u?1:0,f=l!==null&&l<t&&!d?1:0;if(c!==f)return f-c;const g=Qa[a.priority]||2,y=Qa[r.priority]||2;if(g!==y)return y-g;if(p!==null&&l!==null){if(p!==l)return p-l}else{if(p!==null&&l===null)return-1;if(p===null&&l!==null)return 1}const h=$t(a),b=$t(r);return h!==b?h-b:ci(a,r)})}function ta(){try{return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{return"custom"}}function pi(e,t="sort-project-tasks"){const a=e||ta();return`
    <div class="sort-box">
      <span>${i("الترتيب:","Sort:")}</span>
      <select class="filter-select select-compact" data-action="${t}">
        <option value="custom" ${a==="custom"?"selected":""}>${i("ترتيب مخصص (السحب والإسقاط)","Custom (Drag & Drop)")}</option>
        <option value="importance" ${a==="importance"?"selected":""}>${i("حسب الأهمية والأولوية","By Importance & Priority")}</option>
        <option value="deadline" ${a==="deadline"?"selected":""}>${i("الأقرب استحقاقاً","Earliest Deadline")}</option>
        <option value="alpha" ${a==="alpha"?"selected":""}>${i("أبجدياً","Alphabetical")}</option>
      </select>
    </div>
  `}function ui(e=[],t=ta()){return t==="deadline"?[...e].sort((a,r)=>{const o=en(a.dueDate),s=en(r.dueDate);if(o!==null&&s!==null){if(o!==s)return o-s}else{if(o!==null&&s===null)return-1;if(o===null&&s!==null)return 1}return zn(a,r,!0)}):t==="custom"?[...e].sort((a,r)=>{const o=$t(a)-$t(r);return o!==0?o:zn(a,r,!1)}):t==="alpha"?[...e].sort((a,r)=>ci(a,r)):Cr(e)}function fi(e,t=ta()){const a=Array.isArray(e)?e:[],r=n.data?.users||[];n._userMap=new Map(r.map(l=>[l.id,l]));const o={};for(const l of n.data?.comments||[]){if(l.deletedAt||l.deleted_at)continue;const u=l.taskId||l.task_id;u&&(o[u]=(o[u]||0)+1)}const s={};for(const l of n.data?.documents||[]){if(l.deletedAt||l.deleted_at)continue;const u=l.taskId||l.task_id;u&&(s[u]=(s[u]||0)+1)}n._commentCounts=o,n._docCounts=s;const p=[{key:"not_started",dot:"",label:S("notStarted")},{key:"in_progress",dot:"blue",label:S("inProgress")},{key:"review",dot:"amber",label:i("مراجعة / اعتماد","Review / approval"),statuses:["review","approval","blocked"]},{key:"done",dot:"green",label:S("done")}];return(a.some(l=>l.status==="canceled")||n.taskFilter==="canceled")&&p.push({key:"canceled",dot:"muted",label:S("canceled")}),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{gn()}),`<div class="board">${p.map(l=>{const u=ui(a.filter(d=>(l.statuses||[l.key]).includes(d.status)),t);return`<section class="board-column" data-status="${l.key}"><div class="board-column-head"><div class="board-column-title"><span class="column-dot ${l.dot}"></span>${l.label}</div><span class="board-count">${u.length}</span></div><div class="board-cards">${u.map(mn).join("")}<div class="empty" style="min-height:150px;pointer-events:none;${u.length?"display:none;":""}">${S("noTasks")}</div></div></section>`}).join("")}</div>`}function gn(){if(typeof document>"u")return;const e=document.querySelector(".board, .tasks-board");e&&(e.style.display||e.style.gridTemplateColumns)&&(e.style.display="",e.style.gridTemplateColumns="",e.style.gridAutoColumns="",e.querySelectorAll(".board-column").forEach(t=>{t.style.width="",t.style.minWidth="",t.style.maxWidth="",t.style.flex=""}))}if(typeof window<"u"&&!window._boardResizeBound){window._boardResizeBound=!0;let e=null;window.addEventListener("resize",()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{gn()})},{passive:!0})}typeof window<"u"&&(window.verifyBoardSymmetry=gn);function Fn(e){if(!e)return null;const t=String(e).trim().split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t)return`${t[1]}-${t[2]}-${t[3]}`;const a=new Date(e);return isNaN(a.getTime())?null:`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,"0")}-${String(a.getDate()).padStart(2,"0")}`}function Oi(e){const t=Fn(e);if(!t)return null;const[a,r,o]=t.split("-").map(Number);return new Date(a,r-1,o,12,0,0,0)}function mi(e,t){const a=n.calendarDate?new Date(n.calendarDate):new Date,r=a.getFullYear(),o=a.getMonth(),s=Tt(),p=`${n.lang==="ar"?["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][o]:["January","February","March","April","May","June","July","August","September","October","November","December"][o]} ${r}`;let l=p;if(s==="hijri")try{const b=new Date(r,o,15,12,0,0),v=n.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";l=`${new Intl.DateTimeFormat(v,{month:"long",year:"numeric"}).format(b)} <span style="font-size:11px;color:var(--muted);font-weight:500;">(${p})</span>`}catch{}const u=n.lang==="ar"?["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],d=new Date(r,o,1).getDay(),c=new Date(r,o+1,0).getDate(),f=new Date,g=f.getFullYear()===r&&f.getMonth()===o;let y="";for(let b=0;b<d;b++)y+='<div class="calendar-day empty" style="min-height:85px;background:var(--surface-soft);opacity:0.25;border:1px solid var(--line);border-radius:6px;"></div>';const h=ui((e||[]).filter(b=>!b.deletedAt&&!b.deleted_at));for(let b=1;b<=c;b++){const v=g&&f.getDate()===b,k=`${r}-${String(o+1).padStart(2,"0")}-${String(b).padStart(2,"0")}`;let $="";if(s==="hijri")try{const E=new Date(r,o,b,12,0,0),A=n.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";$=`<span style="font-size:9px;color:var(--teal);font-weight:600;">${new Intl.DateTimeFormat(A,{day:"numeric",month:"short"}).format(E)}</span>`}catch{}const T=h.filter(E=>{const A=Fn(E.startDate),_=Fn(E.dueDate);return!A&&!_?!1:A&&_&&A<=_?k>=A&&k<=_:_===k||A===k});y+=`
      <div class="calendar-day ${v?"is-today":""}" style="min-height:95px;min-width:0;overflow:hidden;border:1px solid ${v?"var(--teal)":"var(--line)"};border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;font-weight:${v?"bold":"600"};color:${v?"var(--teal)":"var(--ink)"};">
          <span>${b}</span>
          ${$}
          ${v?`<span style="font-size:9px;background:var(--teal);color:#fff;border-radius:4px;padding:1px 4px;">${i("اليوم","Today")}</span>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;overflow-y:auto;max-height:85px;">
          ${T.map(E=>{const A=Ka(E);return`
              <div class="calendar-task-pill status-${m(E.status||"not_started")}" data-action="open-task" data-task-id="${m(E.id)}" style="--pill-bg:${A.bgColor};--pill-border:${A.borderColor};--pill-accent:${A.color};--pill-ink:${A.textColor};" title="${m(i(E.titleAr,E.titleEn))} — ${m(A.label)}">
                <span style="font-weight:700;">${m(i(E.titleAr,E.titleEn))}</span>
              </div>
            `}).join("")}
        </div>
      </div>
    `}return`
    <div class="calendar-outer" style="background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;">
      <div class="calendar-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <h3 style="margin:0;font-size:15px;color:var(--ink);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${w("calendar",16)} <span>${l}</span>
        </h3>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="btn btn-ghost btn-sm" data-action="prev-calendar-month" style="font-size:11px;">${w(n.lang==="ar"?"arrow":"arrowLeft",12)} ${i("السابق","Prev")}</button>
          <button class="btn btn-soft btn-sm" data-action="today-calendar-month" style="font-size:11px;">${i("اليوم","Today")}</button>
          <button class="btn btn-ghost btn-sm" data-action="next-calendar-month" style="font-size:11px;">${i("التالي","Next")} ${w(n.lang==="ar"?"arrowLeft":"arrow",12)}</button>
        </div>
      </div>
      <div class="calendar-wrapper" style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <div style="min-width:540px;">
          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;text-align:center;margin-bottom:6px;font-size:11px;font-weight:700;color:var(--ink-soft);">
            ${u.map(b=>`<div style="padding:6px 0;background:var(--surface-soft);border-radius:6px;border:1px solid var(--line);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b}</div>`).join("")}
          </div>

          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;">
            ${y}
          </div>
        </div>
      </div>
    </div>
  `}function yn(e){const t=(e||[]).filter(h=>!h.deletedAt&&!h.deleted_at).map(h=>({task:h,startObj:Oi(h.startDate),dueObj:Oi(h.dueDate)})).filter(h=>h.startObj&&h.dueObj).sort((h,b)=>{const v=h.startObj.getTime()-b.startObj.getTime();return v!==0?v:zn(h.task,b.task,!0)});if(!t.length)return`<div class="empty" style="min-height:300px">${w("calendar",24)}<span>${i("لا توجد مهام مجدولة زمنياً في هذا المشروع.","No scheduled tasks in this project.")}</span></div>`;let a=Math.min(...t.map(h=>h.startObj.getTime())),r=Math.max(...t.map(h=>h.dueObj.getTime()));const o=Math.max(7,Math.ceil((r-a)/864e5)),s=n.timelineScale||(o>45?"month":o>14?"week":"day"),p=Tt()==="hijri"?n.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":n.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory";let l="",u="",d=600,c=()=>1,f=()=>1;if(s==="month"){const h=new Date(a);h.setDate(1);const b=new Date(r);b.setMonth(b.getMonth()+1),b.setDate(0);const v=[],k=new Date(h);for(;k<=b;)v.push(new Date(k)),k.setMonth(k.getMonth()+1);const $=Math.max(1,v.length);u=`repeat(${$}, minmax(90px, 1fr))`,d=$*90,l=v.map((T,E)=>{const A=new Intl.DateTimeFormat(p,{month:"short",year:"numeric"}).format(T);return`<div class="timeline-col-head" style="grid-row:1;grid-column:${E+1};">${m(A)}</div>`}).join(""),c=T=>{const E=(T.getFullYear()-h.getFullYear())*12+(T.getMonth()-h.getMonth());return Math.max(1,E+1)},f=(T,E)=>{const A=(E.getFullYear()-T.getFullYear())*12+(E.getMonth()-T.getMonth());return Math.max(1,A+1)}}else if(s==="week"){a-=6048e5,r+=6048e5;const b=Math.max(4,Math.ceil((r-a)/6048e5));u=`repeat(${b}, minmax(70px, 1fr))`,d=b*70;for(let v=0;v<b;v++){const k=new Date(a+v*7*864e5),$=new Intl.DateTimeFormat(p,{month:"short",day:"numeric"}).format(k);l+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${v+1};"><span>${i("أسبوع","W")} ${v+1}</span><span style="font-size:9px;color:var(--muted);">${m($)}</span></div>`}c=v=>Math.max(1,Math.floor((v.getTime()-a)/6048e5)+1),f=(v,k)=>Math.max(1,Math.ceil((Math.max(0,k.getTime()-v.getTime())+864e5)/6048e5))}else{a-=2592e5,r+=2592e5;const b=Math.max(7,Math.ceil((r-a)/864e5));u=`repeat(${b}, minmax(44px, 1fr))`,d=b*44;for(let v=0;v<b;v++){const k=new Date(a+v*864e5),$=k.getDay()===5||k.getDay()===6,T=new Intl.DateTimeFormat(p,{day:"numeric"}).format(k),E=new Intl.DateTimeFormat(p,{month:"short"}).format(k);l+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${v+1};background:${$?"var(--surface-soft)":"transparent"};"><span>${m(T)}</span><span style="font-size:9px;color:var(--muted);">${m(E)}</span></div>`}c=v=>Math.max(1,Math.floor((v.getTime()-a)/864e5)+1),f=(v,k)=>Math.max(1,Math.round(Math.max(0,k.getTime()-v.getTime())/864e5)+1)}const g=t.map(({task:h})=>{const b=Ka(h);return`
      <div class="timeline-task-cell" data-action="open-task" data-task-id="${m(h.id)}" style="height:48px;padding:6px 12px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;cursor:pointer;background:var(--surface);box-sizing:border-box;" title="${m(i(h.titleAr,h.titleEn))}">
        <span style="width:8px;height:8px;border-radius:50%;background:${b.color};flex-shrink:0;"></span>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;">
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">${m(h.templateId?h.templateId.replace("tpl-","#"):"#")}</span>
            <span style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);">${m(i(h.titleAr,h.titleEn))}</span>
          </div>
          <span style="font-size:9px;color:var(--muted);">${m(b.label)}</span>
        </div>
      </div>
    `}).join(""),y=t.map(({task:h,startObj:b,dueObj:v},k)=>{const $=c(b),T=$+f(b,v),E=k+2,A=Ka(h);return`<div style="display:contents" class="timeline-row" data-task-id="${m(h.id)}" data-row="${k}">
      <div style="grid-row:${E};grid-column:1 / -1;height:48px;border-bottom:1px solid var(--line);pointer-events:none;box-sizing:border-box;"></div>
      <div class="timeline-bar" data-action="open-task" data-task-id="${m(h.id)}" style="grid-row:${E};grid-column:${$} / ${T};align-self:center;margin:0 4px;height:32px;display:flex;align-items:center;background:${A.color};border:1px solid ${A.borderColor};border-radius:6px;padding:4px 10px;color:#fff;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.12);position:relative;z-index:2;transition:transform 0.2s, opacity 0.2s;box-sizing:border-box;" title="${m(i(h.titleAr,h.titleEn))} — ${m(A.label)}">
        <span style="font-weight:700;opacity:0.95;margin-inline-end:4px;">${m(h.templateId?h.templateId.replace("tpl-","#"):"#")}</span> ${m(i(h.titleAr,h.titleEn))}
        ${(h.dependencies||h.customFields?.dependencies||[]).length?`<span style="margin-inline-start:auto;opacity:0.85">${w("link",10)}</span>`:""}
      </div>
    </div>`}).join("");return`
    <div class="timeline-split-wrapper">
      <div class="timeline-left-column">
        <div class="timeline-left-head">
          <span>${i("المهام والجدول","Tasks & Timeline")}</span>
          <span class="badge badge-sm" style="font-size:10px;">${t.length}</span>
        </div>
        <div style="overflow-y:hidden;">
          ${g}
        </div>
      </div>

      <div class="timeline-container" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;position:relative;">
        <div style="display:grid;grid-template-columns:${u};grid-auto-rows:48px;min-width:${d}px;position:relative;">
          ${l}
          ${y}
          <svg class="timeline-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg>
        </div>
      </div>
    </div>
  `}function jr(e,t){const a=n.timelineView||"gantt",r=n.timelineScale||"month";return`
    <div class="panel">
      <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 class="panel-title">${i("المخطط الزمني والتقويم","Timeline & Calendar")}</h2>
          <p class="panel-subtitle">${i("متابعة تسلسل المهام ومواعيد التسليم وفق المعايير المعمارية العالمية.","Track task flow and milestone deadlines using global engineering standards.")}</p>
        </div>
        
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${a==="gantt"?`
            <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:2px;gap:2px;">
              <button class="btn btn-xs ${r==="day"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="day" style="font-size:10px;padding:3px 8px;">
                ${i("يومي","Day")}
              </button>
              <button class="btn btn-xs ${r==="week"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="week" style="font-size:10px;padding:3px 8px;">
                ${i("أسبوعي","Week")}
              </button>
              <button class="btn btn-xs ${r==="month"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-scale" data-scale="month" style="font-size:10px;padding:3px 8px;">
                ${i("شهري","Month")}
              </button>
            </div>
          `:""}

          <div class="segmented-control" style="display:inline-flex;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:3px;gap:3px;">
            <button class="btn btn-sm ${a==="gantt"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="gantt" style="font-size:11px;padding:4px 10px;">
              ${w("clock",12)} ${i("مخطط جانت","Gantt Chart")}
            </button>
            <button class="btn btn-sm ${a==="calendar"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="calendar" style="font-size:11px;padding:4px 10px;">
              ${w("calendar",12)} ${i("عرض التقويم","Calendar View")}
            </button>
          </div>
        </div>
      </div>
      
      ${a==="calendar"?mi(e,t):yn(e)}
    </div>
  `}typeof window<"u"&&(window.__timelineExports={renderTimelinePanel:jr,renderCalendar:mi,renderTimeline:yn});function Pr(e){const t=V(n.searches?.tasks||"");return e.filter(a=>{const r=!t||V(`${a.titleAr||""} ${a.titleEn||""} ${a.categoryAr||""} ${a.categoryEn||""}`).includes(t),o=n.taskFilter==="all"||n.taskFilter==="mine"&&pn(a,n.data?.user?.id)||n.taskFilter==="due_soon"&&ii(a)||n.taskFilter==="overdue"&&_t(a)||n.taskFilter==="blocked"&&a.status==="blocked"||n.taskFilter==="canceled"&&a.status==="canceled",s=!n.taskProjectFilter||n.taskProjectFilter==="all"||a.projectId===n.taskProjectFilter,p=!n.taskPriorityFilter||n.taskPriorityFilter==="all"||a.priority===n.taskPriorityFilter;return r&&o&&s&&p})}function ws(){const e=Pr((n.data?.tasks||[]).filter(o=>!o.deletedAt&&!o.deleted_at)),t=[["all",S("all")],["mine",i("مسندة لي","Assigned to me")],["due_soon",i("تستحق قريباً","Due soon")],["overdue",S("overdue")],["blocked",S("blocked")],["canceled",S("canceled")]],a=n.myTaskSort||ta(),r=!!(n.searches?.tasks&&n.searches.tasks.trim()||n.taskFilter&&n.taskFilter!=="all"||n.taskProjectFilter&&n.taskProjectFilter!=="all"||n.taskPriorityFilter&&n.taskPriorityFilter!=="all");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${i("حركة التنفيذ","EXECUTION")}</p>
        <h1>${S("myTasks")}</h1>
        <p>${i("نظّم العمل حسب الحالة، الموعد، والمسؤولية.","Organize work by status, deadline, and ownership.")}</p>
      </div>
      <div class="page-actions">
        ${I("create_tasks")?`<button class="btn btn-primary" data-action="new-task">${w("plus",15)} ${S("addTask")}</button>`:""}
      </div>
    </div>

    <div class="tasks-toolbar">
      <div class="tasks-toolbar-row tasks-toolbar-row-top">
        <div class="segmented-control" role="tablist">
          ${t.map(([o,s])=>`
            <button class="segmented-tab ${n.taskFilter===o?"active":""}" data-action="task-filter" data-filter="${o}" role="tab" aria-selected="${n.taskFilter===o?"true":"false"}">
              ${s}
            </button>
          `).join("")}
        </div>
        <div class="search-box tasks-search-box">
          ${w("search",15)}
          <input data-search="tasks" value="${m(n.searches?.tasks||"")}" placeholder="${i("بحث في المهام...","Search tasks...")}" />
        </div>
      </div>
      <div class="tasks-toolbar-row tasks-toolbar-row-bottom">
        <div class="tasks-toolbar-filters">
          <select class="filter-select select-compact" data-action="task-project-filter" style="min-width:180px;">
            <option value="all">${i("كل المشاريع","All Projects")}</option>
            ${(n.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at).map(o=>`<option value="${m(o.id)}" ${n.taskProjectFilter===o.id?"selected":""}>${m(i(o.nameAr,o.nameEn))}</option>`).join("")}
          </select>
          <select class="filter-select select-compact" data-action="task-priority-filter" style="min-width:140px;">
            <option value="all">${i("كل الأولويات","All Priorities")}</option>
            <option value="urgent" ${n.taskPriorityFilter==="urgent"?"selected":""}>${i("عاجلة","Urgent")}</option>
            <option value="high" ${n.taskPriorityFilter==="high"?"selected":""}>${i("عالية","High")}</option>
            <option value="medium" ${n.taskPriorityFilter==="medium"?"selected":""}>${i("متوسطة","Medium")}</option>
            <option value="low" ${n.taskPriorityFilter==="low"?"selected":""}>${i("منخفضة","Low")}</option>
          </select>
        </div>
        <div class="tasks-toolbar-sort">
          ${pi(a,"sort-my-tasks")}
        </div>
      </div>
    </div>

    ${!e.length&&r?`
      <div class="tasks-empty-filter-banner" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 16px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:12px;">
        <span style="font-size:12px;color:var(--ink-soft);display:inline-flex;align-items:center;gap:6px;">${w("checklist",15)} ${i("لا توجد مهام تطابق الفلاتر المحددة حالياً.","No tasks match the active filters.")}</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="clear-task-filters">${w("close",12)} ${i("مسح الفلاتر","Clear filters")}</button>
      </div>
    `:""}
    ${fi(e,a)}
  `}function Lr(e){return ai(e,{includeSeconds:!1}).full}function gi(e=[],t=[],a=!0){const r=n.data?.users||[];let o="";return e.forEach(s=>{const p=r.find(l=>l.id===s)||{name:s,id:s};o+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--ink);">
        ${Y(p,"mini-avatar")}
        <span style="font-weight:500;">${m(i(p.name,p.nameEn||p.name))}</span>
        ${a?`<button type="button" class="btn-remove-chip-user" data-action="task-remove-collaborator" data-uid="${m(s)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:13px;line-height:1;" title="${i("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),t.forEach(s=>{o+=`
      <span class="chip-item chip-item-external" style="display:inline-flex;align-items:center;gap:5px;background:var(--teal-soft);border:1px solid var(--teal);border-radius:16px;padding-block:2px;padding-inline:4px 8px;font-size:11px;color:var(--teal);min-height:30px;box-sizing:border-box;">
        <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${w("globe",12)}</span>
        <span style="font-weight:600;">${m(s)}</span>
        <span style="font-size:9px;background:var(--teal);color:#fff;border-radius:8px;padding:1px 5px;">${i("خارجي","Ext")}</span>
        ${a?`<button type="button" class="btn-remove-chip-ext" data-action="task-remove-external" data-ext="${m(s)}" style="border:none;background:none;cursor:pointer;color:var(--teal);padding:0 2px;font-size:13px;line-height:1;" title="${i("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),o}function yi(e=[],t="",a=""){const r=(a||"").trim().toLowerCase(),o=e.filter(p=>{if(!p||p.status==="inactive"&&p.id!==t)return!1;if(!r)return!0;const l=(p.name||"").toLowerCase(),u=(p.nameEn||"").toLowerCase(),d=(p.email||"").toLowerCase();return l.includes(r)||u.includes(r)||d.includes(r)});let s=`
    <button type="button" class="combobox-user-row ${t?"":"is-selected"}" data-action="task-set-assignee" data-user-id="">
      <div class="combobox-user-text">
        <strong>${i("— بدون تحديد —","— Unassigned —")}</strong>
        <span>${i("إزالة المسؤول الأساسي","Clear primary assignee")}</span>
      </div>
      ${t?"":`<span class="combobox-user-check">${w("check",14)}</span>`}
    </button>
  `;return o.forEach(p=>{const l=t===p.id;s+=`
      <button type="button" class="combobox-user-row ${l?"is-selected":""}" data-action="task-set-assignee" data-user-id="${m(p.id)}">
        ${Y(p,"mini-avatar")}
        <div class="combobox-user-text">
          <strong>${m(i(p.name,p.nameEn||p.name))}</strong>
          <span>${m(i(p.jobTitleAr,p.jobTitleEn)||p.email||"")}</span>
        </div>
        ${l?`<span class="combobox-user-check">${w("check",14)}</span>`:""}
      </button>
    `}),!o.length&&r&&(s+=`<div class="task-library-empty">${i("لا توجد نتائج مطابقة","No matching users")}</div>`),s}function Mr(e=[],t=[],a="",r=""){const o=(r||"").trim().toLowerCase(),s=e.filter(l=>{if(!l||l.status==="inactive"||l.id===a)return!1;if(!o)return!0;const u=(l.name||"").toLowerCase(),d=(l.nameEn||"").toLowerCase(),c=(l.email||"").toLowerCase();return u.includes(o)||d.includes(o)||c.includes(o)});let p="";return o&&(p+=`
      <div class="dropdown-ext-action" data-action="task-add-external" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--teal-soft);color:var(--teal);border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-bottom:4px;">
        <span style="display:flex;align-items:center;gap:4px;">${w("plus",11)} <span>${i("إضافة مسؤول خارجي:","Add external assignee:")} "${m(r.trim())}"</span></span>
        <span style="font-size:10px;background:var(--teal);color:#fff;border-radius:4px;padding:2px 6px;">${i("إضافة سريعة","Quick Add")}</span>
      </div>
    `),s.length===0&&!o?p+=`<div style="padding:10px;font-size:11px;color:var(--muted);text-align:center;">${i("لا يوجد مستخدمين آخرين","No other users")}</div>`:s.forEach(l=>{const u=t.includes(l.id);p+=`
        <button type="button" class="combobox-user-row ${u?"is-selected":""}" data-action="task-pick-collaborator" data-uid="${m(l.id)}">
          <input type="checkbox" class="user-chk" data-uid="${m(l.id)}" ${u?"checked":""} tabindex="-1" />
          ${Y(l,"mini-avatar")}
          <div class="combobox-user-text">
            <strong>${m(i(l.name,l.nameEn||l.name))}</strong>
            <span>${m(i(l.jobTitleAr,l.jobTitleEn)||l.email||"")}</span>
          </div>
          ${u?`<span class="combobox-user-check">${w("check",14)}</span>`:""}
        </button>
      `}),p}function Da(e=[],t="",a=""){const r=V((a||"").trim());return`
    <button type="button" class="task-library-option ${t?"":"is-selected"}" data-action="select-task-template" data-template-id="">
      <div class="task-library-option-main">
        <strong>${i("مهمة مخصصة (بدون قالب)","Custom Task (No Template)")}</strong>
        <span>${i("إدخال يدوي حر للاسم والوزن","Manual title and custom workflow")}</span>
      </div>
      ${t?"":`<span class="task-library-check">${w("check",13)}</span>`}
    </button>
  `+(e.filter(o=>r?V(`${o.code||""} ${o.nameAr||""} ${o.nameEn||""} ${o.typeAr||""} ${o.typeEn||""}`).includes(r):!0).map(o=>{const s=t===o.id;return`
      <button type="button" class="task-library-option ${s?"is-selected":""}" data-action="select-task-template" data-template-id="${m(o.id)}">
        <div class="task-library-option-main">
          <strong><span class="task-library-code">${m(o.code||"STD")}</span> ${m(i(o.nameAr,o.nameEn||o.nameAr))}</strong>
          ${o.nameEn&&o.nameAr?`<span>${m(n.lang==="ar"?o.nameEn:o.nameAr)}</span>`:""}
        </div>
        ${s?`<span class="task-library-check">${w("check",13)}</span>`:""}
      </button>
    `}).join("")||`<div class="task-library-empty">${i("لا توجد نتائج مطابقة في المكتبة","No matching library items")}</div>`)}function hi(e=[],t=!0){return e.length?e.map((a,r)=>`
    <div class="reminder-card-row" data-idx="${r}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;">
      <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
        <span style="color:var(--teal);display:inline-flex;align-items:center;">${w("clock",14)}</span>
        <strong style="color:var(--ink);">${m(Lr(a.remindAt))}</strong>
        ${a.noteAr?`<span style="color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${m(a.noteAr)}">(${m(a.noteAr)})</span>`:""}
      </div>
      ${t?`
        <button type="button" class="btn-delete-reminder" data-idx="${r}" data-rem-id="${m(a.id||"")}" style="border:none;background:none;cursor:pointer;color:var(--red);padding:2px 6px;border-radius:4px;display:flex;align-items:center;transition:opacity 0.15s;" title="${i("حذف التذكير","Delete reminder")}">
          ${w("trash",13)}
        </button>
      `:""}
    </div>
  `).join(""):`<div style="font-size:11px;color:var(--muted);padding:6px;text-align:center;">${i("لا توجد مواعيد تذكير مجدولة لهذه المهمة","No scheduled reminders for this task")}</div>`}function je(e=null,t=null,a=null){const r=n.data?.templates?.find(D=>D.id===(t||e?.templateId)),o=(n.data?.projects||[]).filter(D=>!D.deletedAt&&!D.deleted_at),s=e?.projectId||a||n.activeProjectId||o[0]?.id||"",p=!e||_a(e),l=!e||P()||I("edit_tasks"),u=p?"":"disabled",d=n.data?.user?.id,c=Array.isArray(e?.customFields?.additionalAssignees)?e.customFields.additionalAssignees:Array.isArray(e?.customFields?.additional_assignees)?e.customFields.additional_assignees:[],f=Array.isArray(e?.customFields?.externalAssignees)?e.customFields.externalAssignees:Array.isArray(e?.customFields?.external_assignees)?e.customFields.external_assignees:[],g=new Map;if(e?.id&&Array.isArray(n.data?.reminders))for(const D of n.data.reminders)(D.taskId===e.id||D.task_id===e.id)&&D.id&&g.set(D.id,D);if(Array.isArray(e?.customFields?.reminders)){for(const D of e.customFields.reminders)if(D&&D.remindAt&&(!D.id||!g.has(D.id))){const De=D.id||`cf_${D.remindAt}_${D.noteAr||""}`;g.has(De)||g.set(De,D)}}let y=Array.from(g.values());!y.length&&e?.remindAt&&(y=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:e.remindAt,noteAr:""}]);const h=e?.progress!==void 0?e.progress:e?.status==="done"?100:e?.status==="review"||e?.status==="approval"?80:e?.status==="in_progress"?50:0,b=o.find(D=>D.id===s)||o[0]||null,v=(n.data?.users||[]).filter(D=>D.status!=="inactive"||e&&e.assigneeId===D.id),k=e?e.assigneeId||"":d||"",$=e?.templateId||t||"",T=e?.status||"not_started",E=e?.priority||"medium",A=n.data?.templates||[],_=v.find(D=>D.id===k)||null,L=_?i(_.name,_.nameEn||_.name):"",B=D=>e?.status===D?!0:D==="review"?I("review_tasks")||I("edit_tasks")||P()||!e?.reviewerId||e?.reviewerId===d:D==="approval"||D==="done"?I("approve_tasks")||I("edit_tasks")||P()||!e?.approverId||e?.approverId===d:!0,ae=["not_started","in_progress","review","done"];(T==="approval"||I("approve_tasks")||P())&&ae.splice(3,0,"approval");const $e=c.length>0||f.length>0,z=$e?gi(c,f,p):"",U=hi(y,p),Ne=e?(n.data?.documents||[]).filter(D=>(D.taskId===e.id||D.task_id===e.id)&&!D.deletedAt&&!D.deleted_at).length:0,R=e?(n.data?.comments||[]).filter(D=>(D.taskId===e.id||D.task_id===e.id)&&!D.deletedAt&&!D.deleted_at).length:0,O=(e?.reviewerId?1:0)+(e?.approverId?1:0)+y.length,F=e?.approverId||b?.managerId||"",ne=r?`${r.code||"STD"} — ${i(r.nameAr,r.nameEn||r.nameAr)}`:i("مهمة مخصصة (أو اختر من المكتبة القياسية)","Custom task (or pick from library)"),me=`<form id="task-form" data-task-id="${m(e?.id||"")}" data-initial-progress="${m(String(h))}" data-readonly="${p?"false":"true"}"${t?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${m(e?.typeAr||r?.typeAr||(r?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${m(e?.typeEn||r?.typeEn||(r?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${m(JSON.stringify(c))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${m(JSON.stringify(f))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${m(JSON.stringify(y))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${p?"":`
      <div class="task-readonly-banner">
        ${w("lock",14)} <span>${i("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${w("checklist",14)} <span>${i("المعلومات الأساسية والمكتبة القياسية","Basic Info & Standard Library")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${i("المشروع","Project")} *</label>
          <select name="projectId" id="task-project-select" required ${u}>
            ${o.map(D=>`<option value="${m(D.id)}" ${D.id===s?"selected":""}>${m(i(D.nameAr,D.nameEn))} (${m(D.code)})</option>`).join("")}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${S("addFromLibrary")}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${u}>
            <option value="">${i("مهمة مخصصة","Custom task")}</option>
            ${A.map(D=>`<option value="${m(D.id)}" ${$===D.id?"selected":""}>${m(D.code)} — ${m(i(D.nameAr,D.nameEn))}</option>`).join("")}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${u}>
            <span class="task-library-trigger-text">${m(ne)}</span>
            <span class="task-library-chevron">${w("chevron",14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${w("search",13)}
              <input type="search" id="task-library-search" placeholder="${i("ابحث بالكود أو الاسم بالعربية أو الإنجليزية...","Search by code or AR/EN name...")}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${Da(A,$)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${S("taskTitle")} *</label>
          <input name="titleAr" id="task-title-ar" value="${m(e?.titleAr||r?.nameAr||"")}" placeholder="${i("اسم المخرج أو المهمة بالعربية","Deliverable or task name")}" required ${u} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${m(e?.titleEn||r?.nameEn||"")}" />

        <div class="field full">
          <label>${S("description")}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${i("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${u}>${m(e?.descriptionAr||"")}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${w("users",14)} <span>${i("الفريق والمسؤولية","Ownership & Team")}</span></span>
        ${p&&l&&d?`
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${w("user",12)} <span>${i("عيّن لي","Assign to me")}</span>
          </button>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${i("المسؤول الأساسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${!p||!l?"disabled":""}>
          <option value="">${i("— بدون تحديد —","— Unassigned —")}</option>
          ${v.map(D=>`<option value="${m(D.id)}" ${k===D.id?"selected":""}>${m(i(D.name,D.nameEn||D.name))}${D.status==="inactive"?` (${S("inactiveAccount")})`:""}</option>`).join("")}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${_?Y(_,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${w("user",13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${m(L)}" placeholder="${i("ابحث عن المسؤول الأساسي...","Search primary assignee...")}" autocomplete="off" ${!p||!l?"disabled":""} />
        </div>
        ${p&&l?`
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${yi(v,k,"")}
          </div>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${i("المتعاونون والأسماء الخارجية","Collaborators & External")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${i("اختر من القائمة أو اكتب اسماً واضغط Enter","Pick from list or type name + Enter")}</span>
        </label>

        <div id="assignees-chips-container" style="display:${$e?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${z}
        </div>

        ${p?`
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${i("ابحث عن عضو أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${w("plus",11)} <span>${i("إضافة خارجي","Add external")}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        `:""}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${w("clock",14)} <span>${i("الجدولة والموعد النهائي","Scheduling & Due Date")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${S("dueDate")}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${m((e?.dueDate||"").split("T")[0])}" min="${m((e?.startDate||"").split("T")[0])}" ${u} />
        </div>
        <div class="field">
          <label>${S("startDate")}</label>
          <input type="date" name="startDate" id="task-start-date" value="${m((e?.startDate||"").split("T")[0])}" ${u} />
        </div>
        ${p?`
          <div class="field full">
            <div class="task-quick-dates" id="task-quick-dates">
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="today">${i("اليوم","Today")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="tomorrow">${i("غداً","Tomorrow")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+3d">${i("+3 أيام","+3 Days")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+7d">${i("الأسبوع القادم","Next Week")}</button>
            </div>
          </div>
        `:""}
      </div>
    </section>

    <!-- Collapsible Extra Options (Reviewer/Approver, Full Status/Priority, Reminders, Description) -->
    <div class="task-extra-wrap">
      <button type="button" id="task-extra-options-toggle" class="task-extra-toggle" data-action="toggle-task-extra-options" aria-expanded="false">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          ${w("plus",13)}
          <span>${i("خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)","More Options (Reviewer, Approver, Reminders, Notes)")}</span>
          ${O>0?`<span class="task-extra-count">${O}</span>`:""}
        </span>
        <span class="task-extra-chevron">${w("chevron",14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${i("المراجع الفني","Technical Reviewer")}</label>
            <select name="reviewerId" id="task-reviewer-select" ${!p||!l?"disabled":""}>
              <option value="">${i("— بدون مراجع محدد —","— No specific reviewer —")}</option>
              ${v.map(D=>`<option value="${m(D.id)}" ${(e?.reviewerId||"")===D.id?"selected":""}>${m(i(D.name,D.nameEn||D.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${i("المعتمد النهائي","Final Approver")}</label>
            <select name="approverId" id="task-approver-select" ${!p||!l?"disabled":""}>
              <option value="">${i("— مدير المشروع / الافتراضي —","— Project Manager / Default —")}</option>
              ${v.map(D=>`<option value="${m(D.id)}" ${F===D.id?"selected":""}>${m(i(D.name,D.nameEn||D.name))}${b?.managerId===D.id?` (${i("مدير المشروع","PM")})`:""}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${S("status")}</label>
            <select name="status" id="task-status-select" ${u}>${Nr().map(([D,De])=>{const Sn=B(D);return`<option value="${D}" ${T===D?"selected":""}${Sn?"":" disabled"}>${De}</option>`}).join("")}</select>
          </div>
          <div class="field">
            <label>${S("priority")}</label>
            <select name="priority" id="task-priority-select" ${u}>${["low","medium","high","urgent"].map(D=>`<option value="${D}" ${E===D?"selected":""}>${Ya(D)}</option>`).join("")}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${w("bell",13)} ${i("تذكيرات المهمة (إشعار + بريد إلكتروني)","Task Reminders (System + Email)")}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${U}
          </div>
          ${p?`
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${i("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${w("plus",11)} <span>${i("إضافة تذكير","Add Reminder")}</span>
              </button>
            </div>
          `:""}
        </div>
      </div>
    </div>
  </form>`,Oe=`
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${b?`<span id="task-header-project-badge" class="task-modal-project-badge">${m(b.code)} · ${m(i(b.nameAr,b.nameEn))}</span>`:""}
            ${e?.weight||r?.weight?`<span class="task-modal-weight-badge">${i("الوزن:","Weight:")} ${m(String(e?.weight||r?.weight))}</span>`:""}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${e?m(i(e.titleAr,e.titleEn||e.titleAr)):i("مهمة هندسية جديدة","New Engineering Task")}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${i("إغلاق","Close")}">
          ${w("close",15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${S("status")}">
          ${ae.map(D=>{const De=B(D);return`
              <button type="button" class="task-seg-pill status-${m(D)} ${T===D?"is-active":""}" data-action="task-set-status" data-status="${m(D)}" ${!p||!De?"disabled":""}>
                ${m(le(D))}
              </button>
            `}).join("")}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${S("priority")}">
            ${["low","medium","high","urgent"].map(D=>`
              <button type="button" class="task-seg-pill priority-${m(D)} ${E===D?"is-active":""}" data-action="task-set-priority" data-priority="${m(D)}" ${u}>
                ${m(Ya(D))}
              </button>
            `).join("")}
          </div>
          <div class="task-header-progress" title="${i("نسبة الإنجاز","Completion Progress")}">
            <span id="task-auto-progress-badge" class="task-progress-pill" data-initial-progress="${m(String(h))}">(${h}%)</span>
            <div class="task-header-progress-track">
              <div id="task-header-progress-fill" style="width:${Math.max(0,Math.min(100,h))}%;"></div>
            </div>
          </div>
        </div>
      </div>

      ${e?`
        <nav id="task-modal-tabs" class="task-modal-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" class="task-modal-tab is-active" data-action="switch-task-modal-tab" data-tab="details">${i("التفاصيل","Details")}</button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${i("الملفات","Files")} <span id="task-tab-files-count">(${Ne})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${i("التعليقات","Comments")} <span id="task-tab-comments-count">(${R})</span></button>
        </nav>
      `:""}
    </header>
  `,Se=`
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${e&&(I("delete_tasks")||P())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${m(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${i("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${w("trash",14)} <span>${i("حذف المهمة","Delete Task")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        ${p?'<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>':""}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${S(p?"cancel":"close")}</button>
        ${p?`<button type="submit" form="task-form" class="btn btn-primary btn-sm">${w("check",14)} <span>${e?i("حفظ التغييرات","Save Changes"):i("إنشاء المهمة","Create Task")}</span></button>`:""}
      </div>
    </footer>
  `;let Be="";const ze=e?"modal-lg modal-task":"modal-task modal-task-create";if(e){const D=kt(e);Be=`
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${Oe}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${me}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${i("الملفات والمرفقات","Documents & Attachments")} <span class="task-side-count">(${Ne})</span></h3>
                  ${D?`
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${w("plus",12)} <span>${i("اختيار ملفات","Choose Files")}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${m(e.id)}" style="display:none;" />
                    </label>
                  `:""}
                </div>
                ${D?`
                  <div id="task-dropzone" class="task-dropzone ${Ne>0?"is-compact":""}" data-action="trigger-upload" data-task-id="${m(e.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${w("upload",Ne>0?18:22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${i("اسحب الملفات هنا أو انقر للرفع","Drag & drop files here or click to browse")}</div>
                        <div style="font-size:10px;color:var(--muted);">${i(`CAD, PDF, 3D, Images — حتى ${re()?"10MB":"10GB"}`,`CAD, PDF, 3D, Images — up to ${re()?"10MB":"10GB"}`)}</div>
                      </div>
                    </div>
                    <div id="upload-progress-container" style="display:none;margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;text-align:start;">
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink);margin-bottom:6px;gap:8px;">
                        <span id="upload-progress-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${i("جاري الرفع...","Uploading...")}</span>
                        <strong id="upload-progress-percent" style="color:var(--teal);font-variant-numeric:tabular-nums;flex-shrink:0;">0%</strong>
                      </div>
                      <div style="height:6px;background:var(--line);border-radius:3px;overflow:hidden;position:relative;">
                        <div id="upload-progress-bar" style="width:0%;height:100%;background:var(--teal);border-radius:3px;transition:width 0.15s ease;"></div>
                      </div>
                    </div>
                  </div>
                `:`
                  <div class="task-readonly-banner" style="margin-bottom:10px;">
                    ${w("lock",13)} <span>${i("إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","Attachments restricted to project managers and task assignees.")}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${$a(e)}</div>
              </div>

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${i("التعليقات والمناقشة","Discussion & Comments")} <span class="task-side-count">(${R})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${Jt(e)}</div>
                <form id="task-comment-form" data-task-id="${m(e.id)}" class="task-comment-sticky-form">
                  <textarea name="content" id="task-comment-input" rows="1" autocomplete="off" placeholder="${i("اكتب تعليقاً... (@ للذكر)","Write a comment... (@ to mention)")}" required></textarea>
                  <button type="submit" class="btn btn-primary btn-sm" style="flex-shrink:0;">${i("إرسال","Send")}</button>
                  <div id="mention-dropdown" class="task-mention-dropdown" style="display:none;"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
        ${Se}
      </div>
    `}else Be=`
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${Oe}
        <div class="task-modal-scroll-body">
          ${me}
        </div>
        ${Se}
      </div>
    `;document.getElementById("modal-root").innerHTML=tt(e?i("تعديل المهمة","Edit task"):S("addTask"),i("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),Be,"task",ze),Rr(e)}function Rr(e){const t=document.getElementById("modal-root");if(!t)return;const a=t.querySelector("#task-form"),r=a?.dataset?.readonly!=="true",o=t.querySelector("#task-start-date"),s=t.querySelector("#task-due-date");o&&s&&(o.addEventListener("change",()=>{s.min=o.value||"",s.value&&o.value&&o.value>s.value&&(s.value=o.value)}),s.addEventListener("change",()=>{o.value&&s.value&&s.value<o.value&&(s.value=o.value)}));const p=t.querySelector("#task-additional-assignees-input"),l=t.querySelector("#task-external-assignees-input"),u=t.querySelector("#assignee-combobox-search"),d=t.querySelector("#assignee-combobox-dropdown"),c=t.querySelector("#btn-add-external-quick");p&&!p.value&&(p.value="[]"),l&&!l.value&&(l.value="[]");const f=t.querySelector("#task-reminders-input"),g=t.querySelector("#task-deleted-reminders-input"),y=t.querySelector("#task-reminders-list"),h=t.querySelector("#new-reminder-datetime"),b=t.querySelector("#new-reminder-note"),v=t.querySelector("#btn-add-reminder");let k=[];try{k=JSON.parse(f?.value||"[]")}catch{k=[]}Array.isArray(k)||(k=[]);const $=[];function T(){y&&(f&&(f.value=JSON.stringify(k)),g&&(g.value=JSON.stringify($)),y.innerHTML=hi(k,r))}v&&r&&v.addEventListener("click",()=>{const E=h?.value;if(!E){x(i("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const A=new Date(E);if(isNaN(A.getTime())){x(i("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const _=b?.value.trim()||"",L={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:A.toISOString(),noteAr:_};k.push(L),h&&(h.value=""),b&&(b.value=""),T(),x(i("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),y&&r&&y.addEventListener("click",E=>{const A=E.target.closest(".btn-delete-reminder");if(A){const _=Number(A.dataset.idx),L=A.dataset.remId;!isNaN(_)&&_>=0&&_<k.length&&(k.splice(_,1),L&&!L.startsWith("rem_temp_")&&!$.includes(L)&&$.push(L),T(),x(i("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),a&&a.addEventListener("mousedown",E=>{d?.contains(E.target)||u?.contains(E.target)||c?.contains(E.target)||(d&&(d.style.display="none"),c&&(c.style.display="none"))}),e&&e.id&&!e.id.startsWith("demo_")&&j(`/api/tasks/${encodeURIComponent(e.id)}/comments`,{silent:!0}).then(E=>{if(E&&Array.isArray(E.comments)){n.data&&!n.data.comments&&(n.data.comments=[]);const A=new Map((n.data?.comments||[]).map(L=>[L.id,L]));for(const L of E.comments)A.set(L.id,L);n.data&&(n.data.comments=Array.from(A.values()));const _=document.getElementById("task-comments-list");_&&document.getElementById("task-comment-form")?.dataset?.taskId===e.id&&(_.innerHTML=Jt(e))}}).catch(()=>{})}function Jt(e){if(!e)return"";const t=(n.data?.comments||[]).filter(a=>(a.taskId===e.id||a.task_id===e.id)&&!a.deletedAt&&!a.deleted_at).sort((a,r)=>(new Date(a.createdAt).getTime()||0)-(new Date(r.createdAt).getTime()||0));return t.length?`<div style="display:flex;flex-direction:column;gap:12px;">${t.map(a=>{const r=a.user||(n.data?.users||[]).find(u=>u.id===a.userId)||n.data?.user||{name:"DARC Member",id:""},o=!!(r.id&&n.data?.user?.id&&r.id===n.data?.user?.id),s=o||typeof P=="function"&&P(),p=m(a.content).replace(/@([\p{L}\p{N}_.\-]+)/gu,'<strong class="comment-mention">@$1</strong>'),l=ai(a.createdAt,{includeSeconds:!1}).full||be(a.createdAt,!0);return`
      <div class="task-comment-item ${o?"is-me":"is-other"}" data-comment-id="${m(a.id)}" style="display:flex;gap:10px;flex-direction:${o?"row-reverse":"row"};">
        ${Y(r)}
        <div style="display:flex;flex-direction:column;align-items:${o?"flex-end":"flex-start"};max-width:85%;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:var(--ink);">${m(i(r.name,r.nameEn||r.name))}</strong>
            <span style="font-size:10px;color:var(--muted);">${m(l)}</span>
            ${s?`
              <div class="comment-item-actions" style="display:inline-flex;align-items:center;gap:3px;margin-inline-start:6px;">
                <button type="button" class="btn-comment-action" data-action="edit-task-comment" data-comment-id="${m(a.id)}" data-task-id="${m(e.id)}" title="${i("تعديل التعليق","Edit comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;" onmouseover="this.style.color='var(--blue)'" onmouseout="this.style.color='var(--muted)'">
                  ${w("edit",12)}
                </button>
                <button type="button" class="btn-comment-action" data-action="delete-task-comment" data-comment-id="${m(a.id)}" data-task-id="${m(e.id)}" title="${i("حذف التعليق","Delete comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;" onmouseover="this.style.color='var(--red)'" onmouseout="this.style.color='var(--muted)'">
                  ${w("trash",12)}
                </button>
              </div>
            `:""}
          </div>
          <div id="comment-bubble-${m(a.id)}" class="task-comment-bubble ${o?"is-me":"is-other"}">${p}</div>
        </div>
      </div>
    `}).join("")}</div>`:`<div class="empty" style="padding:40px 10px;min-height:auto;">${w("chat",18)}<span style="font-size:12px;">${i("لا توجد تعليقات","No comments yet")}</span></div>`}function $a(e){if(!e)return"";const t=(n.data?.documents||[]).filter(r=>(r.taskId===e.id||r.task_id===e.id)&&!r.deletedAt&&!r.deleted_at).sort((r,o)=>(new Date(o.createdAt).getTime()||0)-(new Date(r.createdAt).getTime()||0));if(!t.length)return`<div class="empty" style="padding:20px 10px;min-height:auto;">${w("document",18)}<span style="font-size:12px;">${i("لا توجد ملفات مرفوعة","No documents uploaded")}</span></div>`;const a=kt(e);return`<div class="doc-list" style="display:flex;flex-direction:column;gap:8px;">${t.map(r=>`
    <div class="doc-item" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;transition:background 0.15s ease;flex-wrap:wrap;gap:8px;">
      <div style="display:flex;align-items:center;gap:10px;overflow:hidden;flex:1;min-width:160px;cursor:pointer;" data-action="preview-doc" data-doc-id="${m(r.id)}">
        ${Tr(r,null,"mini")}
        <div style="display:flex;flex-direction:column;overflow:hidden;flex:1;min-width:0;">
          <strong style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;color:var(--ink);" title="${m(r.originalName)}">${m(r.originalName)}</strong>
          <span style="font-size:11px;color:var(--muted);">${be(r.createdAt,!0)} · ${m(r.user?i(r.user.name,r.user.nameEn||r.user.name):"Team Member")} · ${(r.size||0)>1048576?((r.size||0)/1048576).toFixed(1)+"MB":Math.round((r.size||0)/1024)+"KB"}</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="copy-doc-link" data-doc-id="${m(r.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${i("نسخ رابط Google Drive","Copy Drive link")}">${w("link",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="preview-doc" data-doc-id="${m(r.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${i("معاينة المخطط في نافذة منبثقة","Preview in popup modal")}">${w("eye",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="download-doc" data-doc-id="${m(r.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--blue);display:inline-flex;align-items:center;justify-content:center;" title="${i("تحميل المخطط","Download")}">${w("download",14)}</button>
        ${a&&(I("review_tasks")||I("approve_tasks")||I("upload_documents")||P())?`
          <select class="doc-status-select select-compact" data-doc-id="${m(r.id)}" style="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;min-height:32px;">
            <option value="draft" ${r.status==="draft"?"selected":""}>${i("مسودة","Draft")}</option>
            ${I("review_tasks")||P()?`<option value="review" ${r.status==="review"?"selected":""}>${i("مراجعة","Review")}</option>`:""}
            ${I("approve_tasks")||P()?`<option value="approved" ${r.status==="approved"?"selected":""}>${i("معتمد","Approved")}</option>`:""}
            <option value="superseded" ${r.status==="superseded"?"selected":""}>${i("ملغى","Superseded")}</option>
          </select>
        `:""}
        ${a&&(I("upload_documents")||P())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="rename-doc" data-doc-id="${m(r.id)}" style="padding:6px;min-width:34px;min-height:34px;" title="${i("إعادة تسمية","Rename")}">${w("edit",14)}</button>`:""}
        ${a&&(I("delete_documents")||P())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="delete-doc" data-doc-id="${m(r.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--red);" title="${i("حذف","Delete")}">${w("trash",14)}</button>`:""}
      </div>
    </div>
  `).join("")}</div>`}function Nr(){return[["not_started",S("notStarted")],["in_progress",S("inProgress")],["review",S("review")],["approval",S("approval")],["done",S("done")],["blocked",S("blocked")],["canceled",S("canceled")]]}var Bi="";function qn(){const e=document.querySelector(".timeline-container > div"),t=document.querySelector(".timeline-svg");if(!e||!t)return;const a=Array.from(document.querySelectorAll(".timeline-bar")),r=e.getBoundingClientRect(),o=new Map((n.data?.tasks||[]).map(c=>[c.id,c])),s=a.map(c=>{const f=c.dataset.taskId,g=o.get(f),y=(g?.dependencies||g?.customFields?.dependencies||[]).join(",");return`${f}:${g?.startDate||""}:${g?.dueDate||""}:${y}`}).join("|"),p=`${Math.round(r.width)}_${n.lang}_${s}`;if(p===Bi&&t.hasChildNodes())return;Bi=p,t.innerHTML="";const l={};a.forEach(c=>{const f=c.getBoundingClientRect();l[c.dataset.taskId]={left:f.left-r.left,right:f.right-r.left,top:f.top-r.top,bottom:f.bottom-r.top,width:f.width,height:f.height,center:f.top-r.top+f.height/2}});let u="";const d=n.lang==="ar";a.forEach(c=>{const f=c.dataset.taskId,g=(n.data?.tasks||[]).find(b=>b.id===f),y=g?.dependencies||g?.customFields?.dependencies||[];if(!g||!y.length)return;const h=l[f];h&&y.forEach(b=>{const v=l[b];if(!v)return;const k=d?v.left:v.right,$=v.center,T=d?h.right:h.left,E=h.center,A=k+(d?-20:20);u+=`<path d="M ${k} ${$} C ${A} ${$}, ${A} ${E}, ${T} ${E}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead)" opacity="0.6"/>`})}),t.innerHTML=`
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--ink-soft)" />
      </marker>
    </defs>
    ${u}
  `}var xs="wss://yjfmrpwkjstxldnwegob.supabase.co/realtime/v1/websocket?apikey=sb_publishable_Zr7mRIWo5djcRpwq4Ihl0A_Eb3AA8gJ&vsn=1.0.0",Or=typeof navigator<"u"&&!!navigator.connection?.saveData,ks=3e5,$s=Or?1e4:3e4,Ss=Or?500:250,As=25e3,Es=45e3,Ts=50,Tn=null,zi=!1,ca=!1,Ct=null,J=null,za=null,Nt=null,He=null,_n=null,jt=null,Fi=0,Ot=0,Ie=!1,Gt=Date.now(),Un=0,Ma=null,tn=0,Br=null,zr=0,Fr=0;function qr(){return!!(J&&J.readyState===1)}function _s(){return{connected:qr(),hibernating:Ie,reconnectAttempts:Ot,latencyMs:Br,carrierDrops:zr,messagesReceived:Fr,lastActivity:Gt,socketReadyState:J?J.readyState:3}}typeof window<"u"&&(window.getRealtimeDiagnostics=_s);var Pe=new Map;function ra(e){if(!e||typeof e!="string")return;const t=Date.now();Pe.set(e,t);for(const[a,r]of Pe.entries())t-r>4e3&&Pe.delete(a);if(Pe.size>Ts){const a=Pe.keys().next().value;a&&Pe.delete(a)}}function Kt(){return Ve()}function re(){return typeof window>"u"?!1:!!(n.data?.isDemo||n.currentUser?.isDemo||n.data?.user&&(n.data.user.id==="usr_demo"||n.data.user.isDemo)||n.currentUser&&(n.currentUser.id==="usr_demo"||n.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}var an=new Set(["__proto__","constructor","prototype"]),Ur=new Set(["custom_fields","permissions","details"]);function pa(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(pa);const t={};for(const[a,r]of Object.entries(e)){if(an.has(a))continue;const o=a.indexOf("_")===-1?a:a.replace(/_([a-z0-9])/g,(s,p)=>p.toUpperCase());an.has(o)||(t[o]=r!==null&&typeof r=="object"&&!Ur.has(a)?pa(r):r)}return t}function ua(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(ua);const t={};for(const[a,r]of Object.entries(e))an.has(a)||(t[a]=r!==null&&typeof r=="object"&&!Ur.has(a)?ua(r):r);return t}function Lt(e){if(!e||!n.data||!Array.isArray(n.data.tasks)||!Array.isArray(n.data.projects))return;const t=n.data.projects.find(u=>u.id===e);if(!t)return;const a=n.data.tasks.filter(u=>u.projectId===e&&!u.deletedAt&&!u.deleted_at).filter(u=>u.status!=="canceled");let r=0,o=0;for(const u of a){const d=Number(u.weight)||1,c=Number(u.progress)||0;r+=d,o+=d*(c/100)}const s=r>0?Math.round(o/r*100):0;t.progress!==s&&(t.progress=s),t.totalWeight=r;const p=a.length>0,l=p&&a.every(u=>u.status==="done"||u.status==="completed");p&&l&&s===100?t.lifecycle="completed":t.lifecycle==="completed"&&(!l||s<100)&&(t.lifecycle="active")}function Q(){if(typeof document>"u")return;const e=document.querySelector('[data-action="show-notifications"]');if(!e)return;const t=(n.data?.notifications||[]).filter(r=>!de(r)).length;let a=e.querySelector(".notification-dot");t>0?a||e.insertAdjacentHTML("beforeend",'<span class="notification-dot"></span>'):a&&a.remove()}function oa(){typeof Ue=="function"&&typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&Ue()}function Hr(){if(!(typeof window>"u"))try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;(!Ct||Ct.state==="closed")&&(Ct=new e),Ct.state==="suspended"&&Ct.resume().catch(()=>{});const t=Ct,a=t.createOscillator(),r=t.createGain();a.type="sine",a.frequency.setValueAtTime(587.33,t.currentTime),a.frequency.exponentialRampToValueAtTime(880,t.currentTime+.15),r.gain.setValueAtTime(.06,t.currentTime),r.gain.exponentialRampToValueAtTime(.001,t.currentTime+.35),a.connect(r),r.connect(t.destination),a.start(),a.stop(t.currentTime+.36)}catch{}}function bi(e){return e?["review","approval","blocked"].includes(e)?"review":["done","completed"].includes(e)?"done":e==="in_progress"?"in_progress":"not_started":"not_started"}typeof window<"u"&&(window.getColumnKeyForStatus=bi);function Wr(){const e=n.view==="project-detail"?n.projectTaskSort||n.taskSortPref:n.myTaskSort||n.taskSortPref;if(e)return e;try{if(typeof localStorage<"u")return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{}return"custom"}function hn(){return typeof window>"u"?!1:!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask)}function Vr(e,t,a){const r=e.querySelector(".empty");if(r&&(r.style.display="none"),Wr()==="custom"&&a){const o=Vt(a),s=new Map((n.data?.tasks||[]).map(l=>[l.id,l])),p=Array.from(e.querySelectorAll(".task-card")).find(l=>{const u=s.get(l.dataset.taskId);return u&&Vt(u)>o});if(p){e.insertBefore(t,p);return}}r&&r.parentNode===e?e.insertBefore(t,r):e.appendChild(t)}function Jr(e){return!e||!n||n.view!=="tasks"&&n.view!=="project-detail"?!0:Ia(e)}function Gr(e,t,a){if(typeof document>"u"||!e)return!1;if(hn())return window._pendingRenderAfterDrag=!0,!0;const r=document.querySelector(`.task-card[data-task-id="${e}"]`);if(!r)return!1;if(a==="DELETE"||t?.deletedAt||t?.deleted_at){const c=r.closest(".board-column");if(r.remove(),c){const f=c.querySelectorAll('.task-card:not([style*="display: none"])'),g=c.querySelector(".board-count");if(g&&(g.textContent=String(f.length)),f.length===0){const y=c.querySelector(".board-cards"),h=y?.querySelector(".empty");if(h)h.style.display="";else if(y){const b=typeof window.t=="function"?window.t("noTasks"):"No tasks";y.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${b}</div>`)}}}return!0}const o=(n.data?.tasks||[]).find(c=>c.id===e);if(!o)return!1;const s=r.closest(".board-column"),p=s&&s.dataset.status||"not_started",l=bi(o.status);if(!Jr(o)){if(r.remove(),s){const c=s.querySelectorAll('.task-card:not([style*="display: none"])'),f=s.querySelector(".board-count");if(f&&(f.textContent=String(c.length)),c.length===0){const g=s.querySelector(".board-cards"),y=g?.querySelector(".empty");if(y)y.style.display="";else if(g){const h=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";g.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${h}</div>`)}}}return!0}const u=document.createElement("div");u.innerHTML=mn(o);const d=u.firstElementChild;if(!d)return!1;if(s&&p!==l){const c=document.querySelector(`.board-column[data-status="${l}"]`);if(c){const f=c.querySelector(".board-cards");if(f){Vr(f,d,o),r.remove();const g=s.querySelectorAll('.task-card:not([style*="display: none"])'),y=s.querySelector(".board-count");if(y&&(y.textContent=String(g.length)),g.length===0){const v=s.querySelector(".board-cards .empty");if(v)v.style.display="";else{const k=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";s.querySelector(".board-cards")?.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${k}</div>`)}}const h=c.querySelectorAll('.task-card:not([style*="display: none"])'),b=c.querySelector(".board-count");b&&(b.textContent=String(h.length))}else r.replaceWith(d)}else r.replaceWith(d)}else r.replaceWith(d);return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),d.style.transition="box-shadow 0.3s ease",d.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{d&&(d.style.boxShadow="")},800),!0}function Is(e){if(typeof document>"u"||!Array.isArray(e))return!1;if(hn())return window._pendingRenderAfterDrag=!0,!0;let t=!1;const a=new Set;for(const r of e)if(r.id){const o=document.querySelector(`.task-card[data-task-id="${r.id}"]`);if(o){const p=o.closest(".board-column");p&&a.add(p)}Gr(r.id,r)&&(t=!0);const s=document.querySelector(`.task-card[data-task-id="${r.id}"]`);if(s){const p=s.closest(".board-column");p&&a.add(p)}}if(Wr()==="custom"&&n.data?.tasks&&a.size>0){const r=new Map(n.data.tasks.map(o=>[o.id,o]));a.forEach(o=>{const s=o.querySelector(".board-cards");if(!s)return;const p=s.querySelector(".empty"),l=Array.from(s.querySelectorAll(".task-card"));l.length<=1||(l.sort((u,d)=>{const c=r.get(u.dataset.taskId),f=r.get(d.dataset.taskId);return Vt(c)-Vt(f)}),l.forEach(u=>{p&&p.parentNode===s?s.insertBefore(u,p):s.appendChild(u)}))})}return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),t}function Ds(e){if(typeof document>"u"||!e||!e.id)return!1;if(hn())return window._pendingRenderAfterDrag=!0,!0;if(document.querySelector(`.task-card[data-task-id="${e.id}"]`)||!Jr(e))return!0;const t=bi(e.status),a=document.querySelector(`.board-column[data-status="${t}"]`);if(!a)return!1;const r=a.querySelector(".board-cards");if(!r)return!1;const o=document.createElement("div");o.innerHTML=mn(e);const s=o.firstElementChild;if(!s)return!1;Vr(r,s,e);const p=a.querySelectorAll('.task-card:not([style*="display: none"])'),l=a.querySelector(".board-count");return l&&(l.textContent=String(p.length)),typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),s.style.transition="box-shadow 0.3s ease",s.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{s&&(s.style.boxShadow="")},1e3),!0}function Cs(){if(!(typeof window>"u"||typeof document>"u")){if(hn()){window._pendingRenderAfterDrag=!0;return}if(typeof requestAnimationFrame>"u"){typeof C=="function"?C():typeof H=="function"&&H();return}Ma&&cancelAnimationFrame(Ma),Ma=requestAnimationFrame(()=>{Ma=null,typeof C=="function"?C():typeof H=="function"&&H()})}}function Fa(e,t,a,r){if(!n.data||!e)return!1;if(e==="company"){const h=a?ua(pa(a)):null;if(h){if(n.data.company={...n.data.company,...h},typeof localStorage<"u"&&h.logoUrl&&!re())try{localStorage.setItem("darc_company_logo",h.logoUrl)}catch{}return H(),!0}return!1}if(!["tasks","projects","comments","documents","notifications"].includes(e))return!1;const o=a?ua(pa(a)):null,s=r?ua(pa(r)):null,p=o&&o.id||s&&s.id,l=e==="notifications"&&(t==="READ_ALL"||t==="MARK_ALL_READ"||t==="CLEAR_READ");if(!p&&t!=="BATCH_REORDER"&&!l)return!1;const u=o?._clientMutationId||o?.clientMutationId||s?._clientMutationId;if(u&&Pe.has(u))return!0;const d=typeof window<"u";if(p&&(Pe.has(p)||d&&window._recentlyMovedTasks?.has?.(p))){const h=d?window._recentlyMovedTasks?.get?.(p):null,b=(n.data[e]||[]).find($=>$.id===p),v=o?.updatedAt||o?.updated_at,k=v?new Date(v).getTime():NaN;if(h&&Date.now()-h.timestamp<5e3&&(isNaN(k)||k<=h.timestamp+1500))return!0;if(b&&o&&o.updatedAt&&b.updatedAt){const $=new Date(b.updatedAt).getTime();if(!isNaN(k)&&!isNaN($)&&k<$)return!0}}const c=n.data?.user?.roleId==="admin"||n.data?.user?.role_id==="admin";if(e==="notifications"){const h=o||s,b=h?.userId||h?.user_id;if(b&&n.data?.user?.id&&b!==n.data.user.id)return!1}else if(!c&&o&&(e==="tasks"||e==="documents"||e==="comments")){const h=o.projectId||(e==="comments"?n.data?.tasks?.find(b=>b.id===o.taskId)?.projectId:null);if(h&&!n.data?.projects?.some(b=>b.id===h))return dt("missing_project_dependency"),!1}Array.isArray(n.data[e])||(n.data[e]=[]);const f=n.data[e];let g=!1;const y=!!(o?.deletedAt||o?.deleted_at);if(l){const h=Array.isArray(o?.ids)&&o.ids.length?new Set(o.ids):null;if(t==="READ_ALL"||t==="MARK_ALL_READ"){const b=o?.readAt||new Date().toISOString();f.forEach(v=>{(!de(v)||h&&h.has(v.id)&&!v.read)&&(v.read=!0,v.readAt=v.readAt||b,g=!0)})}else if(t==="CLEAR_READ"){const b=f.length;n.data[e]=f.filter(v=>!de(v)&&!(h&&h.has(v.id))),n.data[e].length!==b&&(g=!0)}g&&(Q(),oa())}else if(t==="BATCH_REORDER"&&Array.isArray(o?.items)){const h=new Set,b=new Set((n.data?.projects||[]).map(v=>v.id));for(const v of o.items){if(!v?.id)continue;const k=f.find($=>$.id===v.id);if(k){const $=k.projectId||v.projectId||v.project_id;if(!c&&$&&!b.has($))continue;const T=typeof window<"u"?window._recentlyMovedTasks?.get?.(v.id):null;if(T&&Date.now()-T.timestamp<5e3){const A=v.updatedAt?new Date(v.updatedAt).getTime():NaN;if(isNaN(A)||A<=T.timestamp+1500)continue}v.status&&k.status!==v.status&&(k.status=v.status,g=!0);const E=typeof v.sortOrder=="number"&&Number.isFinite(v.sortOrder)?v.sortOrder:typeof v.sort_order=="number"&&Number.isFinite(v.sort_order)?v.sort_order:null;E!==null&&Vt(k)!==E&&(k.sortOrder=E,k.sort_order=E,k.customFields||(k.customFields={}),k.customFields.sortOrder=E,k.customFields.sort_order=E,g=!0),typeof v.progress=="number"&&k.progress!==v.progress&&(k.progress=v.progress,g=!0),v.updatedAt&&(k.updatedAt=v.updatedAt),k.projectId&&h.add(k.projectId)}}g&&e==="tasks"&&h.forEach(v=>Lt(v))}else if(t==="DELETE"||y){const h=f.length;let b=null;e==="tasks"&&(b=f.find(v=>v.id===p)?.projectId||s?.projectId||o?.projectId),n.data[e]=f.filter(v=>v.id!==p),n.data[e].length!==h&&(g=!0),e==="tasks"&&b?Lt(b):e==="projects"?Array.isArray(n.data.tasks)&&(n.data.tasks=n.data.tasks.filter(v=>v.projectId!==p)):e==="notifications"&&(Q(),oa())}else if(t==="UPDATE"&&o){const h=f.findIndex(b=>b.id===p);if(h!==-1){const b=f[h],v=b.updatedAt||b.updated_at||b.createdAt||b.created_at,k=o.updatedAt||o.updated_at||o.createdAt||o.created_at;if(v&&k){const $=new Date(v).getTime(),T=new Date(k).getTime();if(!isNaN($)&&!isNaN(T)&&T<$)return!0}for(const[$,T]of Object.entries(o))an.has($)||(f[h][$]=T);e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(f[h].read=!!o.isRead),g=!0}else f.unshift(o),g=!0;e==="tasks"?(o.projectId&&Lt(o.projectId),s?.projectId&&s.projectId!==o.projectId&&Lt(s.projectId)):e==="notifications"&&(Q(),oa())}else if(t==="INSERT"&&o){if(f.some(h=>h.id===p)||(e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(o.read=!!o.isRead),f.unshift(o),g=!0),e==="tasks"&&o.projectId)Lt(o.projectId);else if(e==="notifications"){const h=n.data?.user?.id,b=o.userId||o.user_id,v=!b||h&&b===h,k=de(o);if(Q(),oa(),v&&!k){const $=n.lang==="ar"?o.titleAr||o.messageAr||o.bodyAr||o.content||o.titleEn||i("إشعار جديد","New notification"):o.titleEn||o.messageEn||o.bodyEn||(o.content!==o.titleAr&&o.content!==o.messageAr?o.content:"")||o.titleAr||i("إشعار جديد","New notification");$&&x($,!1);const T=n.lang==="ar"?o.messageAr||o.bodyAr||o.content||"":o.messageEn||o.bodyEn||o.content||"",E=o.taskId?o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}&task=${encodeURIComponent(o.taskId)}`:`${window.location.origin}/#tasks?task=${encodeURIComponent(o.taskId)}`:o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}`:window.location.href;Pt({title:$,body:T,icon:"/favicon.ico",tag:o.id||"darc-alert",url:E}).catch(()=>{})}}}if(g){ke();let h=e==="notifications";e==="tasks"&&((t==="UPDATE"||t==="DELETE"||y)&&(o||p)?h=Gr(p,o,y?"DELETE":t):t==="BATCH_REORDER"&&Array.isArray(o?.items)?h=Is(o.items):t==="INSERT"&&o&&o.id&&(h=Ds(o)));const b=e==="tasks"?o?.id||s?.id||p:o?.taskId||s?.taskId;if(b&&typeof document<"u"){const v=document.getElementById("task-form");if(e==="tasks"&&v&&v.dataset.taskId===b){if(t==="DELETE"||y)typeof q=="function"&&q(),x(i("تم حذف هذه المهمة من قبل عضو آخر في الفريق.","This task was deleted by another team member."),!0);else if(t==="UPDATE"&&o){const $=(n.data?.tasks||[]).find(T=>T.id===b);if($)if(v.dataset.dirty==="true"){if(!v.querySelector(".realtime-stale-banner")){const T=document.createElement("div");T.className="realtime-stale-banner",T.style.cssText="grid-column:1/-1;padding:10px 12px;margin-bottom:10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);color:var(--ink);font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;",T.innerHTML=`<span>${i("قام عضو آخر بتحديث هذه المهمة أثناء تعديلك لها.","Another team member updated this task while you are editing.")}</span><button type="button" class="btn btn-soft btn-sm" data-action="open-task" data-task-id="${m(b)}">${i("تحديث النموذج","Reload")}</button>`,v.prepend(T)}}else{const T=v.querySelector('input[name="titleAr"]'),E=v.querySelector('input[name="titleEn"]'),A=v.querySelector('select[name="status"]'),_=v.querySelector('select[name="priority"]'),L=v.querySelector('select[name="assigneeId"]'),B=v.querySelector('input[name="startDate"]'),ae=v.querySelector('input[name="dueDate"]'),$e=v.querySelector('textarea[name="descriptionAr"]'),z=v.querySelector("#task-auto-progress-badge");T&&$.titleAr!==void 0&&(T.value=$.titleAr||""),E&&$.titleEn!==void 0&&(E.value=$.titleEn||""),A&&$.status&&(A.value=$.status),_&&$.priority&&(_.value=$.priority),L&&(L.value=$.assigneeId||""),B&&(B.value=($.startDate||"").split("T")[0]),ae&&(ae.value=($.dueDate||"").split("T")[0]),$e&&$.descriptionAr!==void 0&&($e.value=$.descriptionAr||""),z&&$.progress!==void 0&&(z.textContent=`(${$.progress}%)`,z.dataset.initialProgress=String($.progress)),x(i("تمت مزامنة تحديثات المهمة تلقائياً.","Task updates synced automatically."))}}}const k=(n.data?.tasks||[]).find($=>$.id===b);if(k){if(e==="comments"){const $=document.getElementById("task-comment-form");if($&&$.dataset.taskId===b){const T=document.getElementById("task-comments-list");if(T&&typeof window.renderTaskComments=="function"){const E=T.scrollHeight-T.scrollTop-T.clientHeight<32,A=T.scrollTop;T.innerHTML=window.renderTaskComments(k),T.scrollTop=E?T.scrollHeight:A}}}if(e==="documents"){const $=document.getElementById("task-dropzone");if($&&$.dataset.taskId===b){const T=document.getElementById("task-documents-list");T&&typeof window.renderTaskDocuments=="function"&&(T.innerHTML=window.renderTaskDocuments(k))}}}}return h||Cs(),!0}return!1}function dt(e="realtime",t=!1){if(!Kt()||Ie&&e!=="tab_visible"&&e!=="user_active"&&e!=="online"||typeof document<"u"&&document.hidden||!n.data||!n.view)return;Tn&&clearTimeout(Tn);const a=async()=>{try{await se(!0),Q(),oa()}catch(r){console.warn("[Realtime] Sync error:",String(e),r.message)}};t?a():Tn=setTimeout(a,Ss)}function nn(e,t,a,r={}){e&&e.readyState===WebSocket.OPEN&&(Fi++,e.send(JSON.stringify({topic:t,event:a,payload:r,ref:String(Fi)})))}function js(){return Date.now()-Gt>12e4?Es:As}function Kr(e){vi();const t=()=>{const a=js();za=setTimeout(()=>{e&&e.readyState===WebSocket.OPEN&&(tn=Date.now(),nn(e,"phoenix","heartbeat"),t())},a)};t()}function vi(){za&&(clearTimeout(za),za=null)}function rn(e="disconnect"){if(ca=!0,vi(),He&&(clearTimeout(He),He=null),Nt&&(clearTimeout(Nt),Nt=null),J){try{J.close(1e3,e)}catch{}J=null}}function Hn(e="idle"){Ie||(Ie=!0,rn(e))}function sa(e="wake_up"){const t=Ie;Ie=!1,Kt()&&(typeof navigator<"u"&&!navigator.onLine||(J&&J.readyState===WebSocket.OPEN?(He&&clearTimeout(He),He=setTimeout(()=>{console.warn("[Realtime] Socket health probe timed out (zombie connection detected). Reconnecting cleanly..."),He=null,rn("zombie_probe_timeout"),Bt(),dt("zombie_recovery",!0)},2500),tn=Date.now(),nn(J,"phoenix","heartbeat")):J&&J.readyState===WebSocket.CONNECTING?(rn("hung_connecting"),Bt()):(!J||J.readyState===WebSocket.CLOSED||J.readyState===WebSocket.CLOSING)&&Bt(),(t||e==="tab_visible"||e==="pageshow"||e==="focus"||e==="online")&&dt(e,!0)))}function Bt(){if(!(typeof WebSocket>"u")&&!(typeof navigator<"u"&&!navigator.onLine)&&Kt()&&!Ie&&!re()&&!(J&&(J.readyState===WebSocket.CONNECTING||J.readyState===WebSocket.OPEN))){ca=!1;try{const e=new WebSocket(xs);J=e,e.onopen=()=>{Ot=0,Kr(e),nn(e,"realtime:darc_live","phx_join",{config:{broadcast:{ack:!1,self:!1}}}),["tasks","projects","comments","documents","notifications","company"].forEach(t=>{nn(e,`realtime:public:${t}`,"phx_join",{config:{postgres_changes:[{event:"*",schema:"public",table:t}]}})})},e.onmessage=t=>{try{He&&(clearTimeout(He),He=null),Fr++;const{event:a,topic:r,payload:o}=JSON.parse(t.data);if(a==="phx_reply"){tn&&(Br=Math.max(1,Date.now()-tn));return}if(a==="phx_close"||re())return;if(a==="postgres_changes"&&o?.data){const{table:s,type:p,record:l,old_record:u}=o.data;if(Fa(s,p,l,u))return}if((a==="INSERT"||a==="UPDATE"||a==="DELETE")&&r?.startsWith("realtime:public:")){const s=r.split(":")[2];if(Fa(s,a,o?.record||o?.new,o?.old_record||o?.old))return}if(r==="realtime:darc_live"&&(a==="broadcast"||a==="STATE_MUTATION"||a==="GRANULAR_DELTA")){const s=o?.payload||o,p=s?.mutationId||s?.id||s?.entityId;if(p&&Pe.has(p))return;if(s?.delta){const{table:l,action:u,record:d,oldRecord:c}=s.delta;if(Fa(l,u,d,c))return}dt("edge_broadcast");return}(a==="broadcast"||r==="realtime:darc_live"||typeof r=="string"&&r.startsWith("realtime:public:"))&&dt("supabase_ws")}catch{}},e.onerror=()=>{},e.onclose=t=>{if(vi(),J=null,!ca&&!Ie&&t?.reason!=="logout"&&t?.reason!=="unauthorized_401"&&zr++,!(ca||!Kt()||Ie)&&!(t?.reason==="logout"||t?.reason==="unauthorized_401")&&typeof navigator<"u"&&navigator.onLine){Ot++;const a=Math.min(3e4,Math.pow(2,Math.min(Ot,5))*1e3)+Math.floor(Math.random()*800);Nt&&clearTimeout(Nt),Nt=setTimeout(()=>{Bt()},a)}}}catch(e){console.warn("[Realtime] WebSocket init failed:",e.message)}}}function qi(){const e=Date.now();if(e-Un>1e4){const t=e-Gt>12e4;Un=e,Gt=e,t&&J&&J.readyState===WebSocket.OPEN&&Kr(J),Ie&&(typeof document>"u"||!document.hidden)&&sa("user_active")}}function Ps(){_n&&clearInterval(_n),_n=setInterval(()=>{const e=Date.now();for(const[t,a]of Pe.entries())e-a>8e3&&Pe.delete(t);Ie||typeof document<"u"&&document.hidden||Date.now()-Gt>=ks&&Hn("inactivity_idle")},6e4)}function Ze(){Kt()&&(Ie=!1,ca=!1,Bt())}function vd(){if(!zi){if(zi=!0,Kt()&&Bt(),Ps(),typeof window<"u"&&(["pointerdown","keydown","scroll","touchstart"].forEach(e=>{window.addEventListener(e,qi,{passive:!0})}),window.addEventListener("mousemove",qi,{passive:!0})),typeof document<"u"&&(document.addEventListener("visibilitychange",()=>{document.hidden?(jt&&clearTimeout(jt),jt=setTimeout(()=>{Hn("tab_hidden")},$s)):(jt&&(clearTimeout(jt),jt=null),Gt=Date.now(),Un=Date.now(),sa("tab_visible"))}),typeof window<"u"&&(window.addEventListener("pageshow",()=>sa("pageshow"),{passive:!0}),window.addEventListener("focus",()=>sa("focus"),{passive:!0}))),typeof BroadcastChannel<"u"){const e=new BroadcastChannel("darc_state_sync");e.onmessage=t=>{if(!!t.data?.isDemo===re())if(t.data?.type==="GRANULAR_DELTA"&&t.data.delta){const{table:a,action:r,record:o,oldRecord:s}=t.data.delta;Fa(a,r,o,s)}else t.data?.type==="STATE_MUTATION"&&dt("broadcast_channel",!0)},window._darcBroadcastChannel=e}window.addEventListener("online",async()=>{n.isOffline=!1,Ot=0;const e=window.api,t=typeof window.choose=="function"?window.choose:(r=>r),a=typeof window.showToast=="function"?window.showToast:console.log;if(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")){await $i();return}if(sa("online"),e){const r=await bn(e);r&&r.synced>0?a(t(`تمت استعادة الاتصال ومزامنة ${r.synced} عمليات معلقة بنجاح!`,`Internet restored! Synced ${r.synced} pending actions successfully!`),!1):a(t("تمت استعادة الاتصال بالإنترنت","Internet connection restored"),!1)}dt("online")}),window.addEventListener("offline",()=>{if(n.isOffline=!0,Ot=0,Hn("offline"),typeof window.renderApp=="function"&&window.renderApp(),typeof window.showToast=="function"){const e=typeof window.choose=="function"?window.choose("أنت في وضع عدم الاتصال (Offline Mode) — يمكنك مواصلة العمل وسيتم الرفع فور عودة الإنترنت","Offline Mode — you can continue working, changes will auto-sync on reconnect"):"أنت في وضع عدم الاتصال (Offline Mode)";window.showToast(e,!0)}}),setInterval(()=>{re()&&dt("demo_periodic_sync",!0)},6e4)}}function bt(e=null){if(typeof window<"u"&&window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:e?"GRANULAR_DELTA":"STATE_MUTATION",delta:e,timestamp:Date.now(),isDemo:re()})}catch{}}typeof window<"u"&&(window.isRealtimeConnected=qr,window.ensureRealtimeConnected=Ze,window.updateNotificationDotInDom=Q,window.notifyStateMutation=bt,window.disconnectSupabaseRealtime=rn,window.recordRecentLocalMutation=ra,window.recalculateProjectProgressInMemory=Lt);var Ls=Date.now(),Yr=0,fa=typeof document<"u"&&document.visibilityState==="visible"?Date.now():0;function Zr(){if(fa>0){const e=Date.now();Yr+=Math.max(0,Math.round((e-fa)/1e3)),fa=typeof document<"u"&&document.visibilityState==="visible"?e:0}}var ma=0,ga=0,In=null,Sa=Date.now(),qa=[],na=new Map,Ms=/(password|token|secret|authorization|cookie|creditCard|apiKey|turnstile|sessionToken)/i;function Yt(e){if(e==null)return e;if(typeof e=="string")return e.replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi,"Bearer [REDACTED_JWT]").replace(/ey[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*/g,"[REDACTED_JWT]").replace(/\b[A-Fa-f0-9]{32,64}\b/g,"[REDACTED_HASH]").replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,"[REDACTED_CARD]").replace(/(password|secret|token|apiKey)=(?:[^\s&]+)/gi,"$1=[REDACTED]");if(Array.isArray(e))return e.map(Yt);if(typeof e=="object"){const t={};for(const[a,r]of Object.entries(e))Ms.test(a)?t[a]="[REDACTED]":t[a]=Yt(r);return t}return e}function we(e="action",t="",a=null){const r=new Date,o=r.toTimeString().split(" ")[0]+"."+String(r.getMilliseconds()).padStart(3,"0"),s=Yt(String(t||"").slice(0,250)),p=a?Yt(a):null;qa.push({time:o,timestamp:r.getTime(),category:String(e).slice(0,40),message:s,metadata:p?JSON.stringify(p).slice(0,300):null}),qa.length>25&&qa.shift()}function Xr(){return[...qa]}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?fa=Date.now():(Zr(),fa=0)});if(typeof window<"u"){if(window.addEventListener("webglcontextlost",e=>{e.preventDefault(),console.warn("[WebGL Context Guard] Context loss intercepted; executing LOD vertex decimation and GPU memory purge."),we("webgl.guard","WebGL Context Lost intercepted. Auto-recovery and LOD mesh decimation active.")},!1),window.addEventListener("webglcontextrestored",()=>{console.info("[WebGL Context Guard] WebGL context successfully restored with optimized buffer allocation."),we("webgl.guard","WebGL Context successfully restored with optimized buffer allocation.")},!1),window.addEventListener("hashchange",()=>{we("navigation",`الانتقال إلى: ${window.location.hash||"#dashboard"}`)}),typeof document<"u"&&document.addEventListener("click",e=>{try{const t=e.target.closest('button, a, [data-action], input[type="submit"], .nav-item, .tab-item');if(!t)return;const a=t.getAttribute("data-action")||t.getAttribute("href")||t.className||t.tagName,r=(t.innerText||t.value||t.title||"").trim().slice(0,40);we("ui.click",`النقر على: ${r?`"${r}" `:""}[${a}]`)}catch{}},{passive:!0,capture:!0}),!window.__DARC_CONSOLE_HOOKED__){window.__DARC_CONSOLE_HOOKED__=!0;const e=console.warn,t=console.error;console.warn=(...a)=>{try{const r=a.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!r.includes("[Telemetry]")&&!r.includes("[WebGL Context Guard]")&&!r.includes("[Offline Outbox]")&&we("console.warn",r.slice(0,160))}catch{}e.apply(console,a)},console.error=(...a)=>{try{const r=a.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!r.includes("[Telemetry]")&&!r.includes("API Failed")&&we("console.error",r.slice(0,160))}catch{}t.apply(console,a)}}try{"PerformanceObserver"in window&&PerformanceObserver.supportedEntryTypes?.includes("longtask")&&new PerformanceObserver(e=>{ga+=e.getEntries().length}).observe({type:"longtask",buffered:!0})}catch{}document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&St(!1,!0)}),window.addEventListener("pagehide",()=>{St(!1,!0)})}function wi(){return typeof performance<"u"&&performance.memory?.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:42.5}function Qr(){if(typeof navigator>"u")return{os:"Unknown",browser:"Unknown"};const e=navigator.userAgent;let t="Chrome";e.includes("Edg/")?t="Edge":e.includes("Safari/")&&!e.includes("Chrome/")?t="Safari":e.includes("Firefox/")&&(t="Firefox");let a="macOS";return e.includes("Win")?a="Windows":e.includes("Android")?a="Android":e.includes("iPhone")||e.includes("iPad")?a="iOS":e.includes("Linux")&&(a="Linux"),{os:a,browser:t}}function eo(){if(typeof window>"u")return"desktop";const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"}async function Rs(e,t={}){ma++;const{os:a,browser:r}=Qr(),o=eo(),s=typeof window<"u"&&window.screen?`${window.screen.width} x ${window.screen.height} (Scale: ${window.devicePixelRatio||1}x)`:"Unknown",p=e||{},l=String(p.message||p.reason||p||"Unknown client error"),u=String(p.stack||t.stack||"No stack trace provided."),d=p.name||t.errorType||"ClientRuntimeError",c=Yt(l),f=Yt(u),g=`${d}:${c.slice(0,80)}`,y=Date.now();if(y-(na.get(g)||0)<15e3)return we("error.throttled",`${d}: ${c.slice(0,100)} (Throttled local)`),{ok:!0,throttled:!0};if(na.set(g,y),na.size>50)for(const[k,$]of na.entries())y-$>6e4&&na.delete(k);we("error",`${d}: ${c}`);const h=n.data?.user||{},b=re(),v={userId:h.id||(b?"usr_demo":"anonymous"),isDemo:b,userName:h.name||(b?"Demo":"Guest"),userEmail:h.email||(b?"demo@darc-design.bond":"anonymous@darc-design.bond"),userRole:h.jobTitleAr||n.data?.role?.nameAr||"مهندس مساحة العمل",avatarColor:h.avatarColor||"#0d6269",errorType:d,errorMessage:c,stackTrace:f,deviceType:o,browser:r,os:a,screenResolution:s,memoryMb:wi(),currentView:n.view?`#${n.view}`:typeof window<"u"&&window.location.hash||"#dashboard",breadcrumbs:Xr(),severity:t.severity||"high",titleAr:t.titleAr||`خطأ تشغيلي في مساحة العمل (${d})`,titleEn:t.titleEn||`Workspace Runtime Error (${d})`};try{return await j("/api/telemetry/report-error",{method:"POST",body:JSON.stringify(v),silent:!0})}catch{if(typeof navigator<"u"&&navigator.sendBeacon)try{const $=new Blob([JSON.stringify(v)],{type:"application/json"});navigator.sendBeacon((At||"")+"/api/telemetry/report-error",$)}catch{}}}async function St(e=!1,t=!1){const a=Date.now(),r=Math.max(5,Math.round((a-Sa)/1e3));Sa=a;let o=null,s=null,p=!1;try{typeof localStorage<"u"&&(o=localStorage.getItem("darc_vid"),o||(o="vid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),localStorage.setItem("darc_vid",o))),typeof sessionStorage<"u"&&(s=sessionStorage.getItem("darc_sid"),s||(s="sid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),sessionStorage.setItem("darc_sid",s),p=!0))}catch{}const{os:l,browser:u}=Qr(),d=eo(),c=re(),f={userId:n.data?.user?.id||"anonymous",isDemo:c,sessionId:s,visitorId:o,isNewVisit:p,os:l,browser:u,deviceType:d,durationSeconds:r,memoryMb:wi(),errorCount:ma,longTaskCount:ga,currentView:n.view||(typeof window<"u"&&(window.location.hash.includes("login")||window.location.hash.includes("forgot")||!n.data?.user)?"login":"dashboard")};if(f.memoryMb>140&&(e=!0),t&&typeof navigator<"u"&&navigator.sendBeacon)try{const g=new Blob([JSON.stringify(f)],{type:"application/json"}),y=(At||"")+"/api/telemetry/heartbeat";navigator.sendBeacon(y,g)&&(ma=0,ga=0);return}catch{}try{const g=await j("/api/telemetry/heartbeat",{method:"POST",body:JSON.stringify(f),silent:!0});if(ma=0,ga=0,on)try{on.postMessage({type:"HEARTBEAT_DISPATCHED",tabId:Ns,ts:a})}catch{}return g}catch{}}var to=Date.now(),on=null,Ns="tab_"+Math.random().toString(36).slice(2,8);if(typeof window<"u"&&"BroadcastChannel"in window)try{on=new BroadcastChannel("darc_telemetry_sync"),on.onmessage=e=>{const t=e.data;t&&t.type==="HEARTBEAT_DISPATCHED"&&(Sa=Math.max(Sa,Number(t.ts)||Date.now()))}}catch{}if(typeof window<"u"){const e=()=>{to=Date.now()};["pointerdown","keydown","touchstart"].forEach(t=>{window.addEventListener(t,e,{passive:!0})})}typeof window<"u"&&(window.sendHeartbeat=St);function wd(){In&&clearInterval(In);const e=typeof navigator<"u"&&navigator.connection?.saveData?9e4:45e3;setTimeout(()=>St(!1),300),In=setInterval(()=>{if(typeof document<"u"&&document.visibilityState==="visible"){const t=Date.now()-to>12e4,a=Date.now()-Sa<e*.8;!t&&!a&&St(!1)}},e)}function xd(){return Zr(),{totalSessionDurationSeconds:Math.round((Date.now()-Ls)/1e3),activeDurationSeconds:Yr,memoryMb:wi(),errorCount:ma,longTaskCount:ga,recentBreadcrumbs:Xr()}}var Os="darc_offline_db",Bs=1,pt="cache_store",Zt="darc_offline_bootstrap",Le="darc_offline_mutations_queue",Wn="darc_offline_dead_letter_queue",Dn=!1,Cn=null,Vn=0,Ce=null,Ua=!1;function xi(){return typeof indexedDB>"u"?Promise.resolve(null):(Cn||(Cn=new Promise(e=>{try{const t=indexedDB.open(Os,Bs);t.onupgradeneeded=a=>{const r=a.target.result;r.objectStoreNames.contains(pt)||r.createObjectStore(pt)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})),Cn)}async function zs(e){const t=await xi();return t?new Promise(a=>{try{const r=t.transaction(pt,"readonly").objectStore(pt).get(e);r.onsuccess=()=>a(r.result||null),r.onerror=()=>a(null)}catch{a(null)}}):null}async function Fs(e,t){const a=await xi();return a?new Promise(r=>{try{const o=a.transaction(pt,"readwrite").objectStore(pt).put(t,e);o.onsuccess=()=>r(!0),o.onerror=()=>r(!1)}catch{r(!1)}}):!1}async function Ui(e){const t=await xi();return t?new Promise(a=>{try{const r=t.transaction(pt,"readwrite").objectStore(pt).delete(e);r.onsuccess=()=>a(!0),r.onerror=()=>a(!1)}catch{a(!1)}}):!1}function qs(){return typeof navigator<"u"?navigator.onLine:!0}function K(e){if(!e||!e.user)return;const t=Vn,a={timestamp:Date.now(),data:e};if(Fs(Zt,a).catch(()=>{}),typeof localStorage<"u"){Ce!==null&&(Ua&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Ce):clearTimeout(Ce),Ce=null);const r=()=>{if(Ce=null,t===Vn)try{const o=JSON.stringify(a);if(o.length>3670016){console.warn("[Offline] Payload exceeds 3.5MB, bypassing localStorage and relying exclusively on IndexedDB");return}localStorage.setItem(Zt,o)}catch(o){console.warn("[Offline] localStorage quota exceeded, relying on IndexedDB:",o.message)}};typeof requestIdleCallback=="function"?(Ua=!0,Ce=requestIdleCallback(r,{timeout:2e3})):(Ua=!1,Ce=setTimeout(r,50))}}function Aa(){if(typeof localStorage<"u")try{const e=localStorage.getItem(Zt);if(e){const t=JSON.parse(e);if(t?.data&&t.data.user)return t.data}}catch{}return null}async function Hi(){const e=await zs(Zt);return e?.data&&e.data.user?e.data:Aa()}async function xe(){if(Vn++,Ce!==null&&(Ua&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Ce):clearTimeout(Ce),Ce=null),typeof localStorage<"u")try{localStorage.removeItem(Zt),localStorage.removeItem(Le),localStorage.removeItem(Wn)}catch{}await Promise.all([Ui(Zt),Ui(Le)]),ot()}function ot(){typeof window<"u"&&window.dispatchEvent(new CustomEvent("darc:queue-change",{detail:{count:ut().length}}))}function zt(e){return typeof crypto<"u"&&crypto.randomUUID?e+"_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):e+"_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-8)}function Wi({path:e,method:t="POST",body:a=null,description:r=""}){if(typeof localStorage>"u")return null;try{const o=localStorage.getItem(Le),s=o?JSON.parse(o):[];if(t==="DELETE"){if(e.startsWith("/api/tasks/")&&!e.includes("/comments/")){const l=e.split("/")[3],u=s.some(c=>c.method==="POST"&&c.path==="/api/tasks"&&c.body?.id===l),d=[];for(const c of s){if(c.method==="PATCH"&&c.path==="/api/tasks/reorder"&&Array.isArray(c.body?.items)){const f=c.body.items.filter(g=>g?.id!==l);f.length>0&&d.push({...c,body:{...c.body,items:f}});continue}(c.path==="/api/tasks"&&c.body?.id===l||c.path===`/api/tasks/${l}`||c.path.startsWith(`/api/tasks/${l}/`))&&(u||c.method!=="DELETE")||d.push(c)}if(u)return localStorage.setItem(Le,JSON.stringify(d)),ot(),{id:"compacted",compacted:!0};s.length=0,s.push(...d)}else if(e.startsWith("/api/projects/")){const l=e.split("/")[3];if(s.some(u=>u.method==="POST"&&u.path==="/api/projects"&&u.body?.id===l)){const u=new Set(s.filter(c=>c.method==="POST"&&c.path==="/api/tasks"&&c.body?.projectId===l&&c.body?.id).map(c=>c.body.id)),d=[];for(const c of s){if(c.method==="PATCH"&&c.path==="/api/tasks/reorder"&&Array.isArray(c.body?.items)){const f=c.body.items.filter(g=>!u.has(g?.id));f.length>0&&d.push({...c,body:{...c.body,items:f}});continue}c.path==="/api/projects"&&c.body?.id===l||c.path===`/api/projects/${l}`||c.method==="POST"&&c.path==="/api/tasks"&&c.body?.projectId===l||[...u].some(f=>c.path===`/api/tasks/${f}`||c.path.startsWith(`/api/tasks/${f}/`))||d.push(c)}return localStorage.setItem(Le,JSON.stringify(d)),ot(),{id:"compacted",compacted:!0}}}else if(e.startsWith("/api/documents/")){const l=decodeURIComponent(e.split("/")[3]||"");if(l){const u=s.filter(d=>!(d.method==="PATCH"&&(d.path===`/api/documents/${l}`||d.path===`/api/documents/${encodeURIComponent(l)}`)));s.length=0,s.push(...u)}}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&a?.items&&Array.isArray(a.items)){let l=-1;for(let u=s.length-1;u>=0;u--){const d=s[u];if(d.method==="PATCH"&&d.path==="/api/tasks/reorder"){l=u;break}if(d.path?.startsWith("/api/tasks"))break}if(l!==-1){const u=s[l],d=new Map((u.body?.items||[]).map(c=>[c.id,c]));return a.items.forEach(c=>d.set(c.id,c)),u.body={items:Array.from(d.values())},u.createdAt=new Date().toISOString(),localStorage.setItem(Le,JSON.stringify(s)),ot(),u}}if(t==="PATCH"&&e!=="/api/tasks/reorder"&&a&&typeof a=="object"){const l=s.findIndex(u=>u.method==="PATCH"&&u.path===e);if(l!==-1){const u=s[l],d=u.body?.customFields||a.customFields?{...u.body?.customFields||{},...a.customFields||{}}:void 0;return u.body={...u.body||{},...a,...d?{customFields:d}:{}},u.createdAt=new Date().toISOString(),localStorage.setItem(Le,JSON.stringify(s)),ot(),u}}const p={id:"mut_"+Date.now()+"_"+Math.random().toString(36).substring(2,8),path:e,method:t,body:a,description:r,createdAt:new Date().toISOString()};return s.push(p),localStorage.setItem(Le,JSON.stringify(s)),ot(),console.log("[Offline Outbox] Enqueued mutation:",p),p}catch(o){return console.warn("[Offline Outbox] Failed to enqueue mutation:",o.message),null}}function ut(){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(Le);return e?JSON.parse(e):[]}catch{return[]}}function Us(){typeof localStorage>"u"||(localStorage.removeItem(Le),ot())}function jn(e,t,a=400){if(!(typeof localStorage>"u"||!e))try{const r=localStorage.getItem(Wn),o=r?JSON.parse(r):[];o.unshift({id:e.id,path:e.path,method:e.method,description:e.description||"",failedAt:new Date().toISOString(),reason:String(t||"Client rejection"),status:Number(a||400)}),o.length>20&&(o.length=20),localStorage.setItem(Wn,JSON.stringify(o)),typeof window<"u"&&typeof window.recordBreadcrumb=="function"&&window.recordBreadcrumb("offline.deadletter",`Rejected: ${e.method} ${e.path} (${a})`)}catch(r){console.warn("[Offline DeadLetter] Failed to record:",r.message)}}function Vi(e,t,a,r){if(!r||!r.data)return{ok:!0,queued:!0,offline:!0};const o=new Date().toISOString();if(t==="POST"&&e==="/api/tasks"&&a){const s=a.id||zt("tsk");a.id=s;const p={id:s,code:"OFFLINE",projectId:a.projectId,titleAr:a.titleAr,titleEn:a.titleEn||a.titleAr,descriptionAr:a.descriptionAr||"",descriptionEn:a.descriptionEn||"",status:a.status||"not_started",priority:a.priority||"medium",categoryAr:a.categoryAr||"عام",categoryEn:a.categoryEn||"General",weight:Number(a.weight||1),progress:Number(a.progress||0),assigneeId:a.assigneeId||null,assignee:r.data.users?.find(u=>u.id===a.assigneeId)||null,reviewerId:a.reviewerId||null,startDate:a.startDate||null,dueDate:a.dueDate||null,customFields:a.customFields||{},createdAt:o,updatedAt:o,_isOfflinePending:!0};r.data.tasks||(r.data.tasks=[]);const l=r.data.tasks.findIndex(u=>u.id===s);return l!==-1?r.data.tasks[l]=p:r.data.tasks.unshift(p),K(r.data),{ok:!0,queued:!0,offline:!0,task:p}}if(t==="PATCH"&&e.startsWith("/api/tasks/")&&e!=="/api/tasks/reorder"&&a){const s=e.split("/")[3],p=(r.data.tasks||[]).findIndex(l=>l.id===s);if(p!==-1){const l=r.data.tasks[p],u=a.customFields||a.custom_fields?{...l.customFields||l.custom_fields||{},...a.customFields||a.custom_fields||{}}:l.customFields,d={...l,...a,...u!==void 0?{customFields:u}:{},updatedAt:o,_isOfflinePending:!0};if(a.status!==void 0&&a.progress===void 0){const c={not_started:0,in_progress:50,review:80,approval:80,done:100}[a.status];c!==void 0&&(d.progress=c)}return a.assigneeId!==void 0&&(d.assignee=r.data.users?.find(c=>c.id===a.assigneeId)||null),r.data.tasks[p]=d,K(r.data),{ok:!0,queued:!0,offline:!0,task:d}}}if(t==="DELETE"&&e.startsWith("/api/tasks/")){const s=e.split("/")[3];return r.data.tasks&&(r.data.tasks=r.data.tasks.filter(p=>p.id!==s),K(r.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e==="/api/projects"&&a){const s=a.id||zt("prj");a.id=s;const p={id:s,code:a.code||"DARC-OFF-"+Date.now().toString(36).slice(-4).toUpperCase(),nameAr:a.nameAr||a.name||"مشروع محلي جديد",nameEn:a.nameEn||a.name||"New Offline Project",clientAr:a.clientAr||"",clientEn:a.clientEn||"",descriptionAr:a.descriptionAr||"",descriptionEn:a.descriptionEn||"",lifecycle:a.lifecycle||"planning",health:a.health||"on_track",progress:0,progressMode:"weighted",managerId:a.managerId||r.data.user?.id,memberIds:Array.isArray(a.memberIds)?a.memberIds:[],startDate:a.startDate||null,dueDate:a.dueDate||null,createdAt:o,updatedAt:o,_isOfflinePending:!0};r.data.projects||(r.data.projects=[]);const l=r.data.projects.findIndex(u=>u.id===s);return l!==-1?r.data.projects[l]=p:r.data.projects.unshift(p),K(r.data),{ok:!0,queued:!0,offline:!0,project:p}}if(t==="PATCH"&&e.startsWith("/api/projects/")&&a){const s=e.split("/")[3],p=(r.data.projects||[]).findIndex(l=>l.id===s);if(p!==-1){const l={...r.data.projects[p],...a,updatedAt:o,_isOfflinePending:!0};return r.data.projects[p]=l,K(r.data),{ok:!0,queued:!0,offline:!0,project:l}}}if(t==="DELETE"&&e.startsWith("/api/projects/")){const s=e.split("/")[3];return r.data.projects&&(r.data.projects=r.data.projects.filter(p=>p.id!==s),K(r.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e.includes("/comments")&&a){const s=e.split("/")[3],p={id:a.id||zt("cmt"),taskId:s,userId:r.data.user?.id,content:a.content,createdAt:o,_isOfflinePending:!0};return a.id=p.id,r.data.comments||(r.data.comments=[]),r.data.comments.some(l=>l.id===p.id)||r.data.comments.push(p),K(r.data),{ok:!0,queued:!0,offline:!0,comment:p}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&a&&Array.isArray(a.items))return r.data.tasks&&(a.items.forEach(s=>{const p=r.data.tasks.find(l=>l.id===s.id);if(p){if(s.status){p.status=s.status;const u={not_started:0,in_progress:50,review:80,approval:80,done:100}[s.status];u!==void 0&&(p.progress=u)}const l=typeof s.sortOrder=="number"&&Number.isFinite(s.sortOrder)?s.sortOrder:typeof s.sort_order=="number"&&Number.isFinite(s.sort_order)?s.sort_order:null;l!==null&&(p.sortOrder=l,p.sort_order=l,p.customFields={...p.customFields||{},sortOrder:l,sort_order:l}),s.customFields&&(p.customFields={...p.customFields||{},...s.customFields}),p.updatedAt=o,p._isOfflinePending=!0}}),K(r.data)),{ok:!0,queued:!0,offline:!0};if(t==="PATCH"&&e.startsWith("/api/documents/")&&a){const s=decodeURIComponent(e.split("/")[3]||""),p=(r.data.documents||[]).findIndex(l=>l.id===s);if(p!==-1){const l={...r.data.documents[p],...a.originalName!==void 0?{originalName:a.originalName}:{},...a.status!==void 0?{status:a.status}:{},updatedAt:o,_isOfflinePending:!0};return r.data.documents[p]=l,K(r.data),{ok:!0,queued:!0,offline:!0,document:l}}}if(t==="DELETE"&&e.startsWith("/api/documents/")){const s=decodeURIComponent(e.split("/")[3]||"");return r.data.documents&&(r.data.documents=r.data.documents.filter(p=>p.id!==s),K(r.data)),{ok:!0,queued:!0,offline:!0}}return{ok:!0,queued:!0,offline:!0}}async function bn(e){return typeof navigator<"u"&&navigator.locks&&typeof navigator.locks.request=="function"?await navigator.locks.request("darc_offline_sync_lock",{ifAvailable:!0},async t=>t?await Ji(e):(console.log("[Offline Sync] Another tab is currently synchronizing outbox mutations. Skipping redundant execution."),{total:0,synced:0,failed:0,locked:!0})):await Ji(e)}async function Ji(e){if(Dn)return{total:0,synced:0,failed:0};const t=ut();if(!t.length)return{total:0,synced:0,failed:0};Dn=!0,console.log(`[Offline Sync] Replaying ${t.length} pending mutations...`);let a=0,r=0,o=!1,s=!1;const p=/^\/api\/(tasks|projects|documents|reminders|comments|notifications)(\/|$)/,l=new Set(["POST","PATCH","PUT","DELETE"]);try{for(let u=0;u<t.length;u++){const d=t[u];if(!d||!d.path||typeof d.path!="string"||!p.test(d.path)||!l.has(d.method)){console.warn("[Offline Sync] Dropping unauthorized/malformed queue mutation:",d?.id,d?.path),jn(d,"Unauthorized or malformed path",400),r++;continue}try{const c={method:d.method,headers:{"X-Offline-Replay":"true","X-Offline-Id":d.id,"X-Idempotency-Key":d.id}};d.body&&(c.body=typeof d.body=="string"?d.body:JSON.stringify(d.body));const f=await e(d.path,c);if(f&&f.error&&!f.ok)console.warn("[Offline Sync] Dropping unprocessable mutation:",d.id,f.error),jn(d,f.error,f.status||422),r++;else if(a++,d.path==="/api/tasks/reorder"&&Array.isArray(d.body?.items))d.body.items.forEach(g=>{g?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(g.id)});else{const g=d.body&&typeof d.body=="object"&&d.body.id||typeof d.path=="string"&&d.path.split("/")[3];g&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(g)}}catch(c){console.error("[Offline Sync] Failed to replay mutation:",d.id,d.path,c.message);const f=typeof c.status=="number"&&c.status>0;if(f&&c.status===401){s=!0;break}const g=f&&(c.status===412||c.status===409),y=f&&(c.status>=500||c.status===429||c.status===408),h=f&&c.status>=400&&c.status<500&&!g&&!y,b=String(c.message||"");if(y||!h&&!g&&(typeof navigator<"u"&&!navigator.onLine||!f&&c.name==="TypeError"||b.includes("تعذر الاتصال")||b.includes("Unable to connect")||b.includes("Failed to fetch")||b.includes("NetworkError"))){const v=t.slice(u);typeof localStorage<"u"&&localStorage.setItem(Le,JSON.stringify(v)),o=!0;break}if(g&&(we("offline.conflict",`تعارض في النسخ للمعاملة: ${d.path} (${c.status})`),Rs(c,{source:"syncPendingMutations.conflict",mutationId:d.id,path:d.path,severity:"warning"}),typeof window<"u")){const v=new CustomEvent("darc:sync-conflict",{detail:{item:d,error:c.message,status:c.status}});window.dispatchEvent(v),typeof window.showToast=="function"&&window.showToast("تنبيه: حدث تعارض في مزامنة بيانات الميدان، تم حفظ التعديل محلياً للمراجعة",!0)}console.warn("[Offline Sync] Poison pill archived in Dead-Letter Queue (Client Error / 4xx):",d.id,d.path,"HTTP status:",c.status||"Client Error"),jn(d,c.message,c.status||400),r++}}!o&&!s&&(Us(),["tasks","projects","comments","documents"].forEach(u=>{Array.isArray(n.data?.[u])&&n.data[u].forEach(d=>{d._isOfflinePending&&delete d._isOfflinePending})}),n.data&&K(n.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(u=>u.remove()))}finally{Dn=!1,ot()}return{total:t.length,synced:a,deadLettered:r,failed:o?t.length-a-r:0}}var At=typeof window<"u"&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?window.location.port==="8787"?`${window.location.protocol}//${window.location.hostname}:8787`:window.__API_BASE__!==void 0?window.__API_BASE__:"":typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:"",Ha=typeof sessionStorage<"u"?sessionStorage.getItem("darc_bootstrap_etag"):null,ki="darc_pending_logout";function Gi(e="logout"){try{typeof localStorage<"u"&&localStorage.setItem(ki,e==="logout-all"?"logout-all":"logout")}catch{}}function sn(){try{typeof localStorage<"u"&&localStorage.removeItem(ki)}catch{}}async function $i(){if(typeof localStorage>"u")return!1;let e=null;try{e=localStorage.getItem(ki)}catch{}if(!e)return!1;const t=e==="logout-all"?"/api/auth/logout-all":"/api/auth/logout";try{const a=await fetch(At+t,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include"});if(a.ok||a.status===401)return sn(),We(!1),!0}catch{}return!1}function ke(){Ha=null;try{typeof sessionStorage<"u"&&sessionStorage.removeItem("darc_bootstrap_etag")}catch{}}typeof document<"u"&&document.getElementById("darc-global-progress")?.remove();async function j(e,t={}){const a=["POST","PATCH","PUT","DELETE"].includes(t.method),r=e.startsWith("/api/auth")||e.startsWith("/api/telemetry")||e==="/api/health",o=!!(t.headers&&(t.headers["X-Offline-Replay"]==="true"||t.headers["X-Offline-Replay"]===!0));let s=null;if(a&&t.body)try{s=typeof t.body=="string"?JSON.parse(t.body):t.body}catch{}t.method==="POST"&&s&&typeof s=="object"&&!o&&(e==="/api/tasks"&&!s.id?(s.id=zt("tsk"),t.body=JSON.stringify(s)):e==="/api/projects"&&!s.id?(s.id=zt("prj"),t.body=JSON.stringify(s)):e.includes("/comments")&&!s.id&&(s.id=zt("cmt"),t.body=JSON.stringify(s)));const p=typeof FormData<"u"&&t.body instanceof FormData,l=typeof e=="string"&&(e==="/api/documents"||e.startsWith("/api/documents/session")||e.startsWith("/api/documents/chunk")||e.startsWith("/api/documents/finalize"));if(typeof navigator<"u"&&!navigator.onLine&&a&&!r){if(o)throw new Error(i("تعذر الاتصال بالخادم، ما زال النظام دون اتصال.","Unable to connect to server. System is still offline."));if(p||l){const A=i("لا يمكن رفع المخططات أو الملفات في وضع عدم الاتصال. يرجى الاتصال بالإنترنت لإتمام الرفع.","File and drawing uploads are not supported offline. Please reconnect to upload.");throw x(A,!0),new Error(A)}const T=Wi({path:e,method:t.method,body:s}),E=Vi(e,t.method,s,n);return x(i("أنت في وضع عدم الاتصال: تم حفظ العملية محلياً وستُرفع تلقائياً عند عودة الاتصال","Offline mode: action saved locally and will auto-sync on reconnect"),!1),{ok:!0,queued:!0,offline:!0,id:T?.id,...E}}!r&&typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")&&await $i();const u=Ve();if(!r&&!u){ke(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),ue.clear(),xe(),n.data=null,n.view="login",typeof window<"u"&&(typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted"),window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin());const T=new Error(i("تم إنهاء الجلسة أو حذف ملفات تعريف الارتباط.","Session ended or cookies cleared."));throw T.status=401,T}const d=!!(t.silent||t.headers&&t.headers["X-Silent"]),c=typeof localStorage<"u"&&!!localStorage.getItem("darc_offline_bootstrap"),f=!!Ha&&(d||!!n.data||c),g=a?`mut_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`:null,y={...t.body&&!p?{"Content-Type":"application/json"}:{},...g?{"X-Mutation-ID":g}:{},...e==="/api/bootstrap"&&f?{"If-None-Match":Ha}:{},...e==="/api/bootstrap"&&!f?{"Cache-Control":"no-cache, no-store"}:{},...t.headers||{}},h={...t,headers:y,credentials:"include"};e==="/api/bootstrap"&&!f&&(h.cache="no-cache");const b=typeof performance<"u"?performance.now():Date.now();let v;try{v=await fetch(At+e,h);const T=Math.round((typeof performance<"u"?performance.now():Date.now())-b);e.startsWith("/api/telemetry")||we("http.request",`${t.method||"GET"} ${e} (${v.status} - ${T}ms)`)}catch(T){if(T?.name==="AbortError"||t.signal?.aborted)throw T;if(a&&!r&&!o){if(p||l){const _=i("انقطع الاتصال بالإنترنت أثناء الرفع. يرجى إعادة المحاولة عند استقرار الشبكة.","Internet disconnected during file upload. Please retry once reconnected.");throw x(_,!0),new Error(_)}const E=Wi({path:e,method:t.method,body:s}),A=Vi(e,t.method,s,n);return x(i("تعذر الاتصال بالخادم: تم حفظ العملية محلياً للمزامنة التلقائية","Connection lost: action saved locally for auto-sync"),!1),{ok:!0,queued:!0,offline:!0,id:E?.id,...A}}throw new Error(i("تعذر الاتصال بالخادم، يرجى التحقق من اتصال الإنترنت.","Unable to connect to server. Please check your internet connection."))}if(v.status===304)return null;if(!v.ok){const T=await v.text();v.status!==401&&console.error("[API Failed]",e,"Status:",v.status,"Response:",T);let E={};try{E=JSON.parse(T)}catch{}if(v.status===401&&(ke(),We(!1),typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("unauthorized_401"),e!=="/api/auth/login")){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),ue.clear();try{xe()}catch{}n.data=null,n.view="login",typeof window<"u"&&(window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin())}we("api.error",`${t.method||"GET"} ${e} (Status ${v.status}: ${E.error||"Failed"})`);const A=E.error||(T&&T.length<200&&!T.includes("<!DOCTYPE")?T:null)||i(`فشل الطلب على المسار ${e} (رمز الحالة ${v.status})`,`Request failed for ${e} (Status ${v.status})`),_=new Error(A);throw _.status=v.status,_.code=E.code||`HTTP_${v.status}`,_.retryAfter=E.retryAfter||(v.headers.get("Retry-After")?parseInt(v.headers.get("Retry-After"),10):null),_.rawResponse=T,_}const k=v.headers.get("ETag");if(k&&e==="/api/bootstrap"){Ha=k;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_bootstrap_etag",k)}catch{}}let $;try{const T=await v.text();$=T?JSON.parse(T):{ok:!0}}catch(T){if(e.startsWith("/api/bootstrap")||!a&&!r)throw console.error("[API] JSON parse failed on path:",e,T.message),new Error(i("فشل استلام بيانات النظام بشكل صحيح من الخادم.","Failed to parse workspace data from server."));$={ok:!0}}if((e==="/api/auth/login"&&!$?.requiresPasskey2fa||e==="/api/auth/passkey/login/verify"||e==="/api/auth/activate"||e==="/api/auth/reset-password"&&!$?.requiresPasskey2fa)&&sn(),["POST","PATCH","PUT","DELETE"].includes(t.method)){!t.skipBootstrapInvalidation&&!String(e).startsWith("/api/documents/session")&&ke();let T=s&&typeof s.id=="string"?s.id:null;if(!T&&$&&typeof $=="object"&&(T=$.id||$.task?.id||$.project?.id||$.comment?.id||$.document?.id||$.data?.id),!T&&typeof e=="string"){const E=e.split("/");E.length>=4&&E[3]&&!E[3].includes("?")&&(T=E[3])}if(e==="/api/tasks/reorder"&&Array.isArray(s?.items)&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"?s.items.forEach(E=>{E?.id&&window.recordRecentLocalMutation(E.id)}):T&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(T),g&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(g),e!=="/api/auth/login"&&e!=="/api/auth/logout"){let E=null;if($){if($.task)E={table:"tasks",action:t.method==="POST"?"INSERT":"UPDATE",record:$.task};else if($.project)E={table:"projects",action:t.method==="POST"?"INSERT":"UPDATE",record:$.project};else if($.comment)E={table:"comments",action:t.method==="POST"?"INSERT":"UPDATE",record:$.comment};else if($.document)E={table:"documents",action:t.method==="POST"?"INSERT":"UPDATE",record:$.document};else if(e==="/api/tasks/reorder"&&!t.skipCrossTabBroadcast){const A=Array.isArray($.appliedItems)?$.appliedItems:Array.isArray($.items)?$.items:s?.items;Array.isArray(A)&&(E={table:"tasks",action:"BATCH_REORDER",record:{items:A}})}}if(!E&&t.method==="DELETE"&&T){const A=e.split("/");e.startsWith("/api/tasks/")&&A[4]==="comments"&&A[5]?E={table:"comments",action:"DELETE",record:{id:A[5],taskId:A[3]}}:e.startsWith("/api/tasks/")?E={table:"tasks",action:"DELETE",record:{id:T}}:e.startsWith("/api/projects/")?E={table:"projects",action:"DELETE",record:{id:T}}:e.startsWith("/api/documents/")?E={table:"documents",action:"DELETE",record:{id:T}}:e.startsWith("/api/comments/")&&(E={table:"comments",action:"DELETE",record:{id:T}})}if(typeof window<"u"&&!t.skipCrossTabBroadcast){if(typeof window.notifyStateMutation=="function")window.notifyStateMutation(E);else if(window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:E?"GRANULAR_DELTA":"STATE_MUTATION",delta:E,timestamp:Date.now()})}catch{}}}}return $}typeof window<"u"&&(window.api=j);function Si(){return typeof window<"u"&&typeof window.PublicKeyCredential<"u"&&typeof navigator<"u"&&!!navigator.credentials&&typeof navigator.credentials.create=="function"&&typeof navigator.credentials.get=="function"}function ya(e){const t=String(e).replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(String(e).length/4)*4,"="),a=atob(t),r=new Uint8Array(a.length);for(let o=0;o<a.length;o++)r[o]=a.charCodeAt(o);return r.buffer}function st(e){if(!e)return"";const t=new Uint8Array(e);let a="";for(let r=0;r<t.byteLength;r++)a+=String.fromCharCode(t[r]);return btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}async function Hs(e="Apple Passkey"){if(!Si())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const t=await j("/api/auth/passkeys/register/options",{method:"POST",body:"{}"}),a={...t,challenge:ya(t.challenge),user:{...t.user,id:ya(t.user.id)},excludeCredentials:Array.isArray(t.excludeCredentials)?t.excludeCredentials.map(s=>({...s,id:ya(s.id)})):[]},r=await navigator.credentials.create({publicKey:a});if(!r)throw new Error("تم إلغاء إنشاء مفتاح المرور.");const o={id:r.id,rawId:st(r.rawId),type:r.type,authenticatorAttachment:r.authenticatorAttachment||void 0,clientExtensionResults:typeof r.getClientExtensionResults=="function"?r.getClientExtensionResults():{},response:{attestationObject:st(r.response.attestationObject),clientDataJSON:st(r.response.clientDataJSON),transports:typeof r.response.getTransports=="function"?r.response.getTransports():["internal"]}};return await j("/api/auth/passkeys/register/verify",{method:"POST",body:JSON.stringify({credential:o,name:e})})}async function Jn(e="",{mode:t="direct"}={}){if(!Si())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const a=t==="2fa"?"2fa":"direct",r=await j("/api/auth/passkey/login/options",{method:"POST",body:JSON.stringify({email:e||void 0,mode:a})}),o={...r,challenge:ya(r.challenge),allowCredentials:Array.isArray(r.allowCredentials)?r.allowCredentials.map(l=>({...l,id:ya(l.id)})):void 0},s=await navigator.credentials.get({publicKey:o});if(!s)throw new Error("تم إلغاء التحقق بمفتاح المرور.");const p={id:s.id,rawId:st(s.rawId),type:s.type,authenticatorAttachment:s.authenticatorAttachment||void 0,clientExtensionResults:typeof s.getClientExtensionResults=="function"?s.getClientExtensionResults():{},response:{authenticatorData:st(s.response.authenticatorData),clientDataJSON:st(s.response.clientDataJSON),signature:st(s.response.signature),userHandle:s.response.userHandle?st(s.response.userHandle):null}};return await j("/api/auth/passkey/login/verify",{method:"POST",body:JSON.stringify({credential:p,mode:a,theme:n.theme,lang:n.lang})})}var kd=Re({AUTH_VERSION:()=>Ws,calculatePasswordStrength:()=>io,cleanupTurnstile:()=>ha,getActiveTurnstileSiteKey:()=>ao,initTurnstile:()=>vn,loadTurnstileScript:()=>no,openForcePasswordModal:()=>ro,renderActivation:()=>Ca,renderLogin:()=>fe,renderResetPassword:()=>Xt,renderStrengthMeterHtml:()=>wn});function Ai(){let e="/company-logo.png";if(typeof localStorage<"u")try{const t=localStorage.getItem("darc_company_logo");ln(t)&&(e=t)}catch{}return e}var Ws="6.9.1",Vs="0x4AAAAAAFr3zLr2zpRS2ah4",Js="1x00000000000000000000AA";function ao(){if(typeof window<"u"){const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1"||e.endsWith(".local"))return Js}return Vs}var te=null,da=null,et=null,ia=!1,Ft=null,Ra=null,la=!1;function no(){return typeof window>"u"||window.turnstile?Promise.resolve():da||(da=new Promise(e=>{if(window.onloadTurnstileCallback=()=>{e()},document.getElementById("cf-turnstile-script")){window.turnstile&&e();return}const t=document.createElement("script");t.id="cf-turnstile-script",t.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback",t.async=!0,t.defer=!0,t.onerror=()=>{console.warn("[Turnstile] Script failed to load, fallback mode enabled"),e()},document.body.appendChild(t)}),da)}function ha(){if(!(typeof window>"u")){if(et=null,Ft&&(clearTimeout(Ft),Ft=null),window.turnstile&&te!==null){try{window.turnstile.remove(te)}catch{}te=null}try{const e=document.getElementById("turnstile-container");e&&(e.innerHTML=""),document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(a=>{try{a.remove()}catch{}});const t=document.getElementById("cf-turnstile-script");t&&t.remove(),da=null}catch{}}}async function vn(){if(!(typeof window>"u")&&document.getElementById("turnstile-container")&&!ia){ia=!0;try{if(window.turnstile||await no(),!window.turnstile){ia=!1;return}const e=document.getElementById("turnstile-container");if(!e){ia=!1;return}if(te!==null){try{window.turnstile.remove(te)}catch{}te=null}et=null,te=window.turnstile.render(e,{sitekey:ao(),theme:n.theme==="dark"?"dark":"light",language:n.lang==="ar"?"ar":"en",appearance:"always",callback:t=>{Ki(t),Ft&&clearTimeout(Ft),Ft=setTimeout(()=>{if(window.turnstile&&te!==null&&!la)try{window.turnstile.reset(te)}catch{}},24e4)},"error-callback":t=>{console.warn("[Turnstile] Handshake notice (shielded):",t),Ki("fallback_client")},"expired-callback":()=>{if(et=null,window.turnstile&&te!==null)try{window.turnstile.reset(te)}catch{}}})}catch(e){console.warn("[Turnstile] Init notice:",e),et="fallback_client"}finally{ia=!1}}}var Wa=[];function Ki(e){if(et=e,Wa.length>0){const t=Wa.slice();Wa=[],t.forEach(a=>a(e))}}typeof window<"u"&&(window.__darcInitTurnstile=vn,window.cleanupTurnstile=ha);async function Gs(){if(typeof window>"u")return"fallback_client";if(!window.turnstile||te===null)try{await vn()}catch{}if(et)return et;if(te!==null&&window.turnstile)try{const e=window.turnstile.getResponse(te);if(e)return et=e,e}catch{}return new Promise(e=>{let t=!1;const a=s=>{t||(t=!0,clearTimeout(r),clearInterval(o),e(s||"fallback_client"))};Wa.push(a);const r=setTimeout(()=>{a(et||"fallback_client")},3500),o=setInterval(()=>{if(t){clearInterval(o);return}if(te!==null&&window.turnstile)try{const s=window.turnstile.getResponse(te);s&&a(s)}catch{}},50)})}function io(e){const t=String(e||"");if(!t)return{score:0,label:"",percent:0,color:"var(--line)"};let a=0;return t.length>=10&&(a+=1),/[a-z]/.test(t)&&/[A-Z]/.test(t)&&(a+=1),/\d/.test(t)&&(a+=1),/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(t)&&(a+=1),a===1?{score:1,label:n.lang==="ar"?"ضعيفة جداً":"Very weak",percent:25,color:"var(--red)"}:a===2?{score:2,label:n.lang==="ar"?"متوسطة":"Fair",percent:50,color:"var(--amber)"}:a===3?{score:3,label:n.lang==="ar"?"جيدة":"Good",percent:75,color:"var(--blue)"}:{score:4,label:n.lang==="ar"?"قوية وممتازة":"Strong & Secure",percent:100,color:"var(--mint-strong)"}}function wn(e="strength"){return`
    <div id="${e}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${e}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${e}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${n.lang==="ar"?"10 أحرف + أرقام ورموز":"10+ chars, mixed, digits & symbols"}</span>
      </div>
    </div>
  `}function Ei(e,t,a,r,o){const s=document.getElementById(e);if(!s)return;const p=s.querySelector(`input[name="${t}"]`),l=s.querySelector(`input[name="${a}"]`),u=s.querySelector(o||'button[type="submit"]'),d=document.getElementById(`${r}-meter-wrap`),c=document.getElementById(`${r}-meter-bar`),f=document.getElementById(`${r}-meter-label`),g=document.getElementById(`${r}-match-indicator`);function y(){const h=p?p.value:"",b=l?l.value:"";if(h&&d&&c&&f){d.style.display="flex";const v=io(h);c.style.width=`${v.percent}%`,c.style.background=v.color,f.textContent=v.label,f.style.color=v.color}else d&&(d.style.display="none");l&&g&&(b?h===b?(g.style.display="block",g.style.color="var(--mint-strong)",g.textContent=n.lang==="ar"?"كلمتا المرور متطابقتان":"Passwords match",u&&(u.disabled=!1)):(g.style.display="block",g.style.color="var(--red)",g.textContent=n.lang==="ar"?"كلمتا المرور غير متطابقتين":"Passwords do not match",u&&(u.disabled=!0)):(g.style.display="none",u&&(u.disabled=!1)))}p?.addEventListener("input",y),l?.addEventListener("input",y)}function xn(){document.querySelectorAll('[data-action="toggle-password-visibility"]').forEach(e=>{e.onclick=t=>{t.preventDefault();const a=e.getAttribute("data-target"),r=a?document.getElementById(a):e.parentElement.querySelector("input");if(!r)return;const o=r.type==="password";r.type=o?"text":"password",e.style.color=o?"var(--teal)":"var(--ink-soft)";const s=o?n.lang==="ar"?"إخفاء كلمة المرور":"Hide password":n.lang==="ar"?"إظهار كلمة المرور":"Show password";e.setAttribute("aria-label",s),e.setAttribute("title",s),o?e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';try{r.focus()}catch{}}}),document.querySelectorAll('input[type="password"]').forEach(e=>{const t=a=>{const r=a.getModifierState&&a.getModifierState("CapsLock");let o=e.parentElement.parentElement.querySelector(".capslock-warning");r?o||(o=document.createElement("div"),o.className="capslock-warning",o.style.fontSize="11px",o.style.color="var(--amber)",o.style.marginTop="4px",o.style.display="flex",o.style.alignItems="center",o.style.gap="4px",o.innerHTML=`<span class="ui-inline-icon icon-warning">${w("alert",13)}</span> <span>${n.lang==="ar"?"زر الحروف الكبيرة (Caps Lock) مفعّل":"Caps Lock is active"}</span>`,e.parentElement.parentElement.appendChild(o)):o&&o.remove()};e.addEventListener("keydown",t),e.addEventListener("keyup",t)})}function Yi(e,t=60){if(!e)return;e.disabled=!0;let a=t;const r=e.innerHTML,o=setInterval(()=>{if(!e.isConnected){clearInterval(o);return}a--,e.innerHTML=`<span>${n.lang==="ar"?`يرجى الانتظار (${a} ثانية)...`:`Please wait (${a}s)...`}</span>`,a<=0&&(clearInterval(o),e.disabled=!1,e.innerHTML=r)},1e3)}function fe(e="",t="login",a=!1){n.view="login",Qt();try{we("auth.view",`عرض شاشة الدخول (${t})`),typeof St=="function"&&St(!1)}catch{}if(typeof window<"u"){const l=t==="forgot"?"#forgot":"#login";window.location.hash!==l&&(window.history&&window.history.replaceState?window.history.replaceState(null,"",l):window.location.hash=l)}document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",n.lang==="en"),document.documentElement.lang=n.lang,document.documentElement.dir=n.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=n.theme||"light";let r="";const o=e?`<div class="login-demo" style="border-color:${a?"#cce3e0":"var(--red-soft)"};background:${a?"#f0f9f7":"var(--red-soft)"};color:${a?"var(--teal)":"var(--red)"};margin-top:0;margin-bottom:15px">${w(a?"check":"alert",15)}<span>${m(e)}</span></div>`:"",s=(typeof localStorage<"u"?localStorage.getItem("darc_last_email"):"")||"";t==="login"?r=`
      <form id="login-form">
        <div class="field">
          <label for="login-email">${S("emailAddress")}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${m(s)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${S("password")}</label>
            <button type="button" class="btn-link" data-action="goto-forgot" style="font-size:12px;color:var(--blue);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${i("نسيت كلمة المرور؟","Forgot password?")}</button>
          </div>
          <div style="position:relative;display:flex;align-items:center;">
            <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
            <button type="button" data-action="toggle-password-visibility" data-target="login-password" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin:4px 0 16px;font-size:12px;">
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:var(--ink-soft);user-select:none;">
            <input type="checkbox" id="remember-email-check" ${s?"checked":""} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${i("تذكر بريدي الإلكتروني على هذا الجهاز","Remember my email on this device")}</span>
          </label>
        </div>
        <div id="login-error-container">${o}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${w(n.lang==="ar"?"arrowLeft":"arrowRight",16)} ${S("login")}</button>
        ${Si()?`
        <button type="button" id="passkey-login-btn" class="btn btn-soft btn-block" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);">
          ${w("lock",15)}
          <span>${i("الدخول باستخدام Apple Passkey / البصمة","Sign in with Apple Passkey")}</span>
        </button>`:""}
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${w("sparkles",15)}</span>
            <span>${i("بيئة العرض التجريبي (Demo Showcase)","Live Demo Showcase")}</span>
          </div>
          <span style="font-size:10px;background:rgba(20,184,166,0.18);color:var(--teal, #0d6269);padding:2px 8px;border-radius:12px;font-weight:700;">
            ${i("حساب تجريبي Demo","Demo Account")}
          </span>
        </div>
        <div style="font-size:11px;color:var(--ink-soft);display:flex;flex-direction:column;gap:3px;font-family:var(--font-mono, monospace);">
          <div><strong>${i("البريد:","Email:")}</strong> <code>demo@darc-design.bond</code></div>
          <div><strong>${i("كلمة المرور:","Password:")}</strong> <code>demo123456</code></div>
        </div>
        <button type="button" class="btn btn-sm btn-soft" data-action="quick-fill-login" data-email="demo@darc-design.bond" data-pass="demo123456" data-autosubmit="true" style="width:100%;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px;border-radius:6px;cursor:pointer;">
          <span>${w("zap",14)}</span>
          <span>${i("تعبئة تلقائية ودخول فوري","Auto-fill & Sign In")}</span>
        </button>
      </div>
    `:t==="forgot"&&(r=`
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${S("emailAddress")}</label><input id="forgot-email" name="email" type="email" placeholder="name@darc.com" value="${m(s)}" required /></div>
        ${o}
        <button class="btn btn-primary btn-block" type="submit">${i("إرسال رابط الاستعادة","Send reset link")}</button>
        <div style="text-align:center;margin-top:15px"><button type="button" class="btn-link" data-action="goto-login" style="font-size:13px;color:var(--ink-soft);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${i("العودة لتسجيل الدخول","Back to login")}</button></div>
      </form>
    `),document.getElementById("app").innerHTML=`
    <div class="login-shell ${n.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup">
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${m(Ai())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span>
            <div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${i("مساحة تشغيل المشاريع","Project operations workspace")}</div></div>
          </div>
          <div class="login-art-content">
            <p class="eyebrow">${i("وضوح · مسؤولية · إنجاز","CLARITY · OWNERSHIP · DELIVERY")}</p>
            <h1>${i("كل مشروع واضح. كل خطوة محسوبة.","Every project clear. Every move accounted for.")}</h1>
            <p>${i("لوحة هادئة لإدارة التصميم والتنفيذ، تجمع فريق DARC حول أحدث قرار وأهم موعد.","A calm operating layer for design and delivery, bringing the DARC team around the latest decision and the next important deadline.")}</p>
          </div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t==="login"?i("مرحبًا بعودتك","WELCOME BACK"):i("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${t==="login"?S("login"):i("نسيت كلمة المرور","Forgot Password")}</h2><p class="intro">${t==="login"?S("loginIntro"):i("أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.","Enter your email to receive a reset link.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${n.theme==="dark"?"الوضع النهاري":"الوضع الليلي"}" aria-label="${n.theme==="dark"?i("التبديل إلى الوضع النهاري","Switch to light theme"):i("التبديل إلى الوضع الليلي","Switch to dark theme")}">${w(n.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${n.lang==="ar"?"Switch interface language to English":"التحويل إلى اللغة العربية"}">${n.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            ${r}
          </div>
        </section>
      </div>
    </div>`,xn();const p=(l,u=!1)=>{const d=document.getElementById("login-error-container");d?d.innerHTML=l?`
        <div class="login-demo" style="border-color:${u?"rgba(16,185,129,0.3)":"rgba(239,68,68,0.3)"};background:${u?"var(--mint)":"rgba(239,68,68,0.08)"};color:${u?"var(--mint-strong)":"var(--red)"};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${w(u?"check":"alert",16)}
          <span>${m(l)}</span>
        </div>`:"":l&&x(l,!u)};document.getElementById("login-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),la)return;const u=new FormData(l.currentTarget),d=String(u.get("email")||"").trim(),c=String(u.get("password")||""),f=document.getElementById("remember-email-check")?.checked,g=l.currentTarget.querySelector('button[type="submit"]'),y=`${w(n.lang==="ar"?"arrowLeft":"arrowRight",16)} ${S("login")}`;p(""),la=!0,g&&(g.disabled=!0,g.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${w("clock",15)} ${i("جاري التحقق وتسجيل الدخول...","Verifying & signing in...")}</span>`),Ra&&Ra.abort(),Ra=new AbortController;const h=d.trim().toLowerCase()==="demo@darc-design.bond"||d.trim().toLowerCase()==="demo@darc.local";let b="bypass_dev";h||(b=await Gs());try{let v=await j("/api/auth/login",{method:"POST",signal:Ra.signal,body:JSON.stringify({email:d,password:c,turnstileToken:b,theme:n.theme,lang:n.lang})});if(v?.requiresPasskey2fa&&(g&&(g.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${w("lock",15)} ${i("يرجى التأكيد عبر Apple Passkey...","Confirm with Apple Passkey...")}</span>`),v=await Jn(v.email||d,{mode:"2fa"})),la=!1,ha(),typeof localStorage<"u"&&(f?localStorage.setItem("darc_last_email",d):localStorage.removeItem("darc_last_email")),We(!0),Ht({theme:n.theme,lang:n.lang}),n.view="dashboard",typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#dashboard"):window.location.hash="#dashboard"),v?.bootstrap){n.data=v.bootstrap,K(v.bootstrap),H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),se(!0).catch(()=>{});return}const k=Aa();if(k&&k.user&&(k.user.id===v?.user?.id||v?.user?.email===k.user?.email)){k.user=v.user||k.user,n.data=k,H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),se(!0).catch(()=>{});return}if(k)try{await xe()}catch{}ke(),Ut(),await se(),H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(v){if(la=!1,console.error("Login Error:",v),typeof window<"u"&&window.turnstile&&te!==null)try{window.turnstile.reset(te)}catch{}g&&(g.disabled=!1,g.innerHTML=y);let k=v.message;if(typeof navigator<"u"&&!navigator.onLine)k=i("لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.","No internet connection. Please check your network and try again.");else if(v.code==="TURNSTILE_CHALLENGE_REQUIRED"||v.message&&(v.message.includes("متكررة")||v.message.includes("TURNSTILE_CHALLENGE_REQUIRED")||v.message.includes("أوقف مانع الإعلانات"))){k=i("يلزم إتمام التحقق الأمني للمتابعة (أوقف مانع الإعلانات إن وُجد).","Security check required to proceed (disable ad-blocker if active).");const $=Number(v.retryAfter)||30,T=document.querySelector('#login-form button[type="submit"]');T&&$>0&&Yi(T,$)}else if(v.message&&(v.message.includes("Turnstile")||v.message.includes("التحقق الأمني")))k=i("فشل التحقق الأمني التلقائي (Cloudflare Turnstile). يرجى تحديث الصفحة والمحاولة مجدداً.","Security check (Turnstile) failed. Please refresh the page and try again.");else if(v.message&&(v.message.includes("429")||v.message.includes("كثيرة")||v.message.includes("rate")))k=i("تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.","Too many login attempts. For security, please wait one minute before trying again."),Yi(document.querySelector('#login-form button[type="submit"]'),60);else if(v.message&&(v.message.includes("401")||v.message.includes("غير صحيحة")||v.message.includes("credentials"))){k=i("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.","Incorrect email or password. Please verify your credentials and try again.");const $=document.getElementById("login-password");if($){$.value="";try{$.focus()}catch{}}}else v.message&&(v.message.includes("مفعل")||v.message.includes("موقوف")||v.message.includes("inactive"))?k=i("حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.","This account is suspended or inactive. Please contact your system administrator."):(!k||k.includes("Failed to fetch")||k.includes("NetworkError")||k.includes("Network request failed"))&&(k=i("تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.","Could not reach the authentication server. Please check your connection and try again."));p(k)}}),document.getElementById("passkey-login-btn")?.addEventListener("click",async()=>{const l=document.getElementById("passkey-login-btn"),u=String(document.getElementById("login-email")?.value||"").trim(),d=l?.innerHTML||"";p(""),l&&(l.disabled=!0,l.innerHTML=`<span>${i("جاري التحقق عبر Apple Passkey...","Verifying Apple Passkey...")}</span>`);try{const c=await Jn(u);if(ha(),We(!0),Ht({theme:n.theme,lang:n.lang}),n.view="dashboard",typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#dashboard"):window.location.hash="#dashboard"),c?.bootstrap){n.data=c.bootstrap,K(c.bootstrap),H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),se(!0).catch(()=>{});return}const f=Aa();if(f&&f.user&&(f.user.id===c?.user?.id||c?.user?.email===f.user?.email)){f.user=c.user||f.user,n.data=f,H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),se(!0).catch(()=>{});return}if(f)try{await xe()}catch{}ke(),Ut(),await se(),H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(c){l&&(l.disabled=!1,l.innerHTML=d),p(c?.message||i("فشل تسجيل الدخول عبر Apple Passkey.","Apple Passkey sign-in failed."))}}),document.getElementById("forgot-form")?.addEventListener("submit",async l=>{l.preventDefault();const u=new FormData(l.currentTarget),d=String(u.get("email")||"").trim(),c=l.currentTarget.querySelector('button[type="submit"]'),f=c?c.innerHTML:"";c&&(c.disabled=!0,c.innerHTML=`<span>${i("جاري إرسال الرابط...","Sending reset link...")}</span>`);try{await j("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email:d})}),c&&(c.disabled=!1,c.innerHTML=f),p(i("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح","Password reset link sent to your email successfully"),!0)}catch(g){c&&(c.disabled=!1,c.innerHTML=f),p(g.message)}}),t==="login"?vn():ha()}function Ca(e,t=""){Qt(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",n.lang==="en"),document.documentElement.lang=n.lang,document.documentElement.dir=n.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=n.theme||"light",document.getElementById("app").innerHTML=`
    <div class="login-shell ${n.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${m(Ai())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${i("تفعيل حساب الفريق","Team account activation")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${i("خطوة واحدة للبدء","ONE STEP TO START")}</p><h1>${i("أكمل حسابك وانضم إلى مساحة العمل.","Finish your account and join the workspace.")}</h1><p>${i("اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.","Choose a secure password to access your projects and assigned work.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${i("دعوة DARC الرسمية","DARC INVITE")}</p><h2>${i("تفعيل الحساب","Activate account")}</h2><p class="intro">${i("يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.","Your password must be at least 10 characters with numbers and symbols.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${w(n.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${n.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="activation-form">
              <input type="hidden" name="token" value="${m(e)}" />
              <div class="field">
                <label for="act-pass">${S("password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${wn("act")}
              </div>
              <div class="field">
                <label for="act-pass-confirm">${i("تأكيد كلمة المرور","Confirm password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass-confirm" name="passwordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="act-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${t?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${w("alert",15)}<span>${m(t)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit">${w("shield",16)} ${i("تفعيل الحساب والدخول","Activate and sign in")}</button>
            </form>
            <div class="login-demo">${w("lock",16)}<span>${i("جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.","Your session is encrypted and your password is never stored in plain text.")}</span></div>
          </div>
        </section>
      </div>
    </div>`,xn(),Ei("activation-form","password","passwordConfirm","act",'#activation-form button[type="submit"]')}function Xt(e,t=""){Qt(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",n.lang==="en"),document.documentElement.lang=n.lang,document.documentElement.dir=n.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=n.theme||"light";const a=typeof e=="string"&&/^[a-zA-Z0-9_-]{24,128}$/.test(e.trim())?e.trim():null,r=!a&&!t?i("رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.","Invalid or missing password reset link. Please request a new link."):"";document.getElementById("app").innerHTML=`
    <div class="login-shell ${n.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${m(Ai())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${i("استعادة كلمة المرور","Password Recovery")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${i("استعادة الحساب","ACCOUNT RECOVERY")}</p><h1>${i("اختر كلمة مرور جديدة لحسابك.","Choose a new password for your account.")}</h1><p>${i("كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.","Password should be strong and unique.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${i("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${i("كلمة مرور جديدة","New Password")}</h2><p class="intro">${i("أدخل كلمة المرور الجديدة وقم بتأكيدها.","Enter and confirm your new password.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${w(n.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${n.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${m(a||"")}" />
              <div class="field">
                <label for="rst-pass">${i("كلمة المرور الجديدة","New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${wn("rst")}
              </div>
              <div class="field">
                <label for="rst-pass-confirm">${i("تأكيد كلمة المرور الجديدة","Confirm New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass-confirm" name="newPasswordConfirm" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="rst-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${t||r?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${w("alert",15)}<span>${m(t||r)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit" ${a?"":"disabled"}>${i("حفظ وتسجيل الدخول","Save and login")}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`,xn(),Ei("reset-form","newPassword","newPasswordConfirm","rst",'#reset-form button[type="submit"]'),document.getElementById("reset-form")?.addEventListener("submit",async o=>{o.preventDefault();const s=new FormData(o.currentTarget),p=s.get("newPassword");if(p!==s.get("newPasswordConfirm")){Xt(e,i("كلمتا المرور غير متطابقتين.","Passwords do not match."));return}const l=o.currentTarget.querySelector('button[type="submit"]');l.disabled=!0;try{const u=await j("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:a||e,newPassword:p})});if(u?.requiresPasskey2fa)try{l&&(l.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${w("lock",15)} ${i("يرجى التأكيد عبر Apple Passkey...","Confirm with Apple Passkey...")}</span>`),await Jn(u.email||"",{mode:"2fa"})}catch{typeof window<"u"&&window.history?.replaceState&&window.history.replaceState(null,"","#login"),fe(i("تم تحديث كلمة المرور بنجاح. يرجى تأكيد الدخول عبر Apple Passkey للمتابعة.","Password updated successfully. Please confirm sign-in with your Apple Passkey."),"login",!0);return}try{await xe()}catch{}ke(),We(!0),window.history.replaceState({},"",window.location.pathname),Ut(),await se(),H(),Ze(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch(u){Xt(e,u.message)}})}function ro(e){const t=e.status==="pending",a=`
    <form id="force-password-form" data-user-id="${m(e.id)}" data-is-pending="${t}">
      <div class="field">
        <label for="force-pass-input">${t?i("كلمة المرور للبدء","Initial password"):i("كلمة المرور الجديدة","New password")}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${i("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${wn("force")}
        ${e.email?t?"":`<small class="field-hint" style="margin-top:6px;display:block;">${i("سيتم طرد المستخدم من جميع أجهزته فوراً.","The user will be signed out of all devices immediately.")}</small>`:`<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${w("alert",12)} ${i("تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.","Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.")}</small>`}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${S("cancel")}</button>
        <button type="submit" class="btn btn-primary">${t?i("تفعيل الحساب","Activate account"):i("حفظ وتغيير","Save and change")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=tt(t?i("تفعيل الحساب يدوياً","Activate account manually"):i("تغيير كلمة المرور إجبارياً","Force change password"),t?i(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${m(e.name)}.`,`Set an initial password to activate ${m(e.name)}'s account.`):i(`تعيين كلمة مرور جديدة لحساب ${m(e.name)}`,`Set a new password for ${m(e.name)}`),a,"force-password"),xn(),Ei("force-password-form","newPassword",null,"force",'#force-password-form button[type="submit"]')}var $d=Re({buildProjectMemberChipsHtml:()=>Gn,checkProjectCodeStatus:()=>Ks,exportPortfolioPDF:()=>bo,exportPortfolioXLS:()=>yo,exportProjectPDF:()=>Kn,exportProjectXLS:()=>ho,exportXLS:()=>fn,getCompanyBranding:()=>ea,getDaysLeftBadge:()=>Ti,getNextAvailableProjectCode:()=>so,getProjectTeam:()=>Ys,getProjectTeamData:()=>ja,openCloneModal:()=>go,openProjectModal:()=>Ea,projectCard:()=>uo,renderAuditForProject:()=>oo,renderInPagePrintModal:()=>_i,renderProjectCardTeamAvatars:()=>po,renderProjectDetail:()=>Zs,renderProjectOverviewTab:()=>fo,renderProjectTeamAvatars:()=>lo,renderProjectTimelineBar:()=>co,renderProjects:()=>mo});function oo(e){const t=(n.data?.auditLogs||[]).filter(a=>a.details?.projectId===e||a.entityType==="project"&&a.entityId===e);return t.length?`<div class="audit-list">${t.map(a=>`<div class="audit-row"><span class="audit-dot"></span><div class="audit-copy"><strong>${m(a.user?i(a.user.name,a.user.nameEn||a.user.name):"DARC")} · ${m(a.action)}</strong><span>${m(a.entityType)} · ${be(a.createdAt,!0)}</span></div></div>`).join("")}</div>`:`<div class="empty">${w("check",18)}<span>${i("لا توجد تغييرات مسجلة بعد.","No changes recorded yet.")}</span></div>`}function Ti(e){if(!e)return"";const t=at(e);if(!t||isNaN(t.getTime()))return"";const a=Math.ceil((t-new Date)/864e5);if(isNaN(a))return"";let r="var(--mint-strong)",o="var(--mint)",s="";return a<0?(r="var(--red)",o="var(--red-soft)",s=i(`متأخر ${Math.abs(a)} يوم`,`${Math.abs(a)}d overdue`)):a===0?(r="var(--red)",o="var(--red-soft)",s=i("يستحق اليوم","Due today")):a<=2?(r="var(--red)",o="var(--red-soft)",s=i(`باقي ${a} يوم`,`${a}d left`)):a<=7?(r="var(--amber)",o="var(--amber-soft)",s=i(`باقي ${a} أيام`,`${a}d left`)):(r="var(--mint-strong)",o="var(--mint)",s=i(`باقي ${a} يوم`,`${a}d left`)),`<span class="days-left-badge" style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700;color:${r};background:${o};border:1px solid currentColor;">${w("clock",11)} ${s}</span>`}function so(e=null){const t=e?String(e).replace(/\D/g,""):"",a=t.length>=2?t.slice(-2):String(new Date().getFullYear()).slice(-2),r=n.data?.projects||[],o=Array.isArray(n.trash)?n.trash.filter(u=>u.type==="project"||u.code):[],s=[...r,...o];let p=0,l=3;for(const u of s){if(!u.code)continue;const d=String(u.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);if(d&&d[1]===a){const c=d[2];c.length>l&&(l=c.length);const f=parseInt(c,10);!isNaN(f)&&f>p&&(p=f)}}return`DARC-${a}-${String(p+1).padStart(l,"0")}`}function Ks(e,t=null){if(!e||!String(e).trim())return{valid:!1,message:i("كود المشروع مطلوب.","Project code is required."),status:"error"};const a=String(e).trim().toUpperCase(),r=(n.data?.projects||[]).filter(s=>!s.deletedAt&&!s.deleted_at).find(s=>s.code&&s.code.toUpperCase()===a&&s.id!==t);if(r)return{valid:!1,status:"error",message:i(`الكود مستخدم بالفعل لمشروع: "${i(r.nameAr,r.nameEn)}"`,`Code is already used by: "${i(r.nameAr,r.nameEn)}"`)};const o=(Array.isArray(n.trash)?n.trash.filter(s=>(s.type==="project"||s.code)&&s.id!==t):[]).find(s=>s.code&&s.code.toUpperCase()===a);return o?{valid:!1,status:"warning",message:i(`محجوز لمشروع في سلة المحذوفات (فترة الـ 30 يوماً): "${i(o.nameAr,o.nameEn)}"`,`Reserved for a project in trash (30-day window): "${i(o.nameAr,o.nameEn)}"`)}:{valid:!0,status:"success",message:i("كود مميز ومتاح للاستخدام","Unique and available")}}function ja(e){if(!e)return{internalMembers:[],externalMembers:[]};const t=n.data?.users||[],a=(n.data?.tasks||[]).filter(s=>s.projectId===e.id&&!s.deletedAt&&!s.deleted_at),r=new Set,o=new Set;return e.managerId&&r.add(e.managerId),Array.isArray(e.memberIds)&&e.memberIds.forEach(s=>s&&r.add(s)),Array.isArray(e.members)&&e.members.forEach(s=>{const p=typeof s=="string"?s:s.userId||s.id||s.user_id;p&&r.add(p)}),a.forEach(s=>{s.assigneeId&&r.add(s.assigneeId),(s.customFields?.additionalAssignees||s.customFields?.additional_assignees||[]).forEach(p=>r.add(p)),(s.customFields?.externalAssignees||s.customFields?.external_assignees||[]).forEach(p=>{p&&typeof p=="string"&&p.trim()&&o.add(p.trim())})}),{internalMembers:Array.from(r).map(s=>t.find(p=>p.id===s)).filter(Boolean),externalMembers:Array.from(o)}}function Ys(e){return ja(e).internalMembers}function lo(e,t=4,a=!0,r=[]){if((!e||!e.length)&&(!r||!r.length))return`<span style="font-size:11px;color:var(--muted);">${i("لا يوجد فريق محدد","No team assigned")}</span>`;const o=(e||[]).slice(0,t),s=(e||[]).length-t,p=(e||[]).map(u=>i(u.name,u.nameEn||u.name)).join("، ");let l='<div class="project-team-stack" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;position:relative;vertical-align:middle;">';return o.forEach(u=>{const d=i(u.name,u.nameEn||u.name),c=a?`data-action="filter-by-member" data-member-id="${m(u.id)}" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);transition:all .15s ease;" onmouseover="this.style.borderColor='var(--brand-teal)';this.style.background='var(--mint)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:'style="display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);"';l+=`
      <span class="team-member-chip" ${c} title="${m(d)} (${m(ct(u))})">
        ${Y(u,"mini-avatar")}
        <span style="font-size:11px;font-weight:600;color:var(--ink);">${m(d)}</span>
      </span>
    `}),s>0&&(l+=`<span class="team-count-chip" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:2px 7px;display:inline-flex;align-items:center;font-size:10.5px;font-weight:700;color:var(--ink-soft);box-shadow:var(--shadow-sm);" title="${m(p)}">+${s} ${i("آخرين","more")}</span>`),r&&r.length>0&&(l+=`<span class="mini-badge" style="font-size:10px;padding:2px 6px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);border-radius:999px;display:inline-flex;align-items:center;gap:3px;" title="${m(r.join("، "))}">${w("globe",11)} +${r.length} ${i("خارجي","ext")}</span>`),l+=`<div class="team-hover-tooltip" style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);padding:10px 14px;z-index:90;width:330px;max-width:330px;pointer-events:auto;">
    <strong style="display:block;font-size:12px;color:var(--ink);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${i("فريق العمل الداخلي","Internal Team")} (${(e||[]).length})</strong>
    <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;">

      ${(e||[]).map(u=>`
        <div ${a?`data-action="filter-by-member" data-member-id="${m(u.id)}" title="${m(i("فلترة مهام "+(u.name||""),"Filter tasks of "+(u.nameEn||u.name||"")))}"`:""} style="display:flex;align-items:center;gap:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;${a?"cursor:pointer;transition:all 0.15s;":""}" ${a?`onmouseover="this.style.borderColor='var(--teal)';this.style.background='var(--teal-subtle)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:""}>
          ${Y(u,"micro-avatar")}
          <div style="display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;">
            <span style="font-size:11px;color:var(--ink);font-weight:600;">${m(i(u.name,u.nameEn||u.name))}</span>
            <span style="font-size:9px;color:var(--muted);">${m(ct(u))}</span>
          </div>
        </div>
      `).join("")}
    </div>
    
    ${r&&r.length>0?`
      <hr style="border:0;border-top:1px dashed var(--line);margin:8px 0 6px;" />
      <strong style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--teal);margin-bottom:6px;">${w("globe",12)} ${i("الشركاء والمتعاونون الخارجيون","External Partners")} (${r.length})</strong>
      <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;">
        ${r.map(u=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink);background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${w("globe",11)}</span>
            <span style="font-weight:500;">${m(u)}</span>
          </div>
        `).join("")}
      </div>
    `:""}

    ${a?`<div style="margin-top:6px;padding-top:4px;border-top:1px dashed var(--line);font-size:9px;color:var(--teal);display:flex;align-items:center;gap:4px;">${w("bulb",11)} <span>${i("اضغط على أي عضو لفلترة مهامه","Click member to filter tasks")}</span></div>`:""}
  </div>`,l+="</div>",l}function co(e){if(!e.dueDate)return"";const t=at(e.dueDate);if(!t||isNaN(t.getTime()))return"";const a=new Date(e.startDate||e.createdAt||Date.now()-2592e6),r=new Date,o=t.getTime()-a.getTime();let s=0;o>0&&!isNaN(o)&&(s=Math.min(100,Math.max(0,Math.round((r.getTime()-a.getTime())/o*100))));const p=r>t,l=p?"var(--red)":s>=80&&!p?"var(--amber)":"var(--blue)";return`
    <div class="project-timeline-indicator" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:11px;flex-wrap:wrap;gap:6px;">
        <span style="color:var(--ink-soft);display:flex;align-items:center;gap:4px;">
          ${w("clock",12)}
          <strong>${i("المؤشر الزمني للمشروع","Project Schedule Elapsed")}</strong>: 
          <span style="color:${l};font-weight:bold;">${p?i("انتهى موعد التسليم!","Deadline passed!"):i(`مضى ${s}% من الوقت`,`${s}% time elapsed`)}</span>
        </span>
        <span style="color:var(--muted);font-size:10px;display:inline-flex;align-items:center;gap:4px;">${be(e.startDate)} <span style="opacity:0.6;">→</span> ${be(e.dueDate)}</span>
      </div>
      <div class="progress-track" style="height:6px;background:var(--line);border-radius:6px;overflow:hidden;position:relative;">
        <div class="progress-fill" style="width:${s}%;background:${l};height:100%;border-radius:6px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `}function po(e=[],t=[],a=3){const r=e.length+t.length;if(r===0)return'<span style="font-size:11px;color:var(--muted);">—</span>';const o=e.slice(0,a),s=r-o.length;[...e.map(l=>i(l.name,l.nameEn||l.name)),...t].join("، ");let p=`<div class="project-card-team-stack" tabindex="0" role="button" aria-haspopup="true" aria-label="${i("عرض فريق العمل","View Team")}">`;return p+='<div class="project-card-avatar-stack" style="display:inline-flex;align-items:center;">',o.forEach((l,u)=>{p+=`
      <div style="margin-inline-start:${u===0?"0":"-8px"};position:relative;z-index:${10-u};border:2px solid var(--surface);border-radius:50%;overflow:hidden;flex-shrink:0;">
        ${Y(l,"mini-avatar")}
      </div>
    `}),s>0&&(p+=`
      <div style="margin-inline-start:-8px;position:relative;z-index:0;width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">
        +${s}
      </div>
    `),t&&t.length>0&&s<=0&&(p+=`<span style="margin-inline-start:4px;font-size:9.5px;color:var(--teal);background:var(--mint);padding:1px 5px;border-radius:999px;font-weight:700;display:inline-flex;align-items:center;">${w("globe",10)}</span>`),p+="</div>",p+=`
    <div class="project-card-team-popup" onclick="event.stopPropagation();">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid var(--line);">
        <strong style="font-size:11px;color:var(--ink);">${i("فريق العمل","Team Members")}</strong>
        <span class="mini-badge" style="font-size:9.5px;padding:1px 6px;">${r}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${e.map(l=>`
          <div style="display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:6px;transition:background 0.15s ease;" onmouseover="this.style.background='var(--surface-soft)'" onmouseout="this.style.background='transparent'">
            ${Y(l,"micro-avatar")}
            <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1;">
              <span style="font-size:11px;font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m(i(l.name,l.nameEn||l.name))}</span>
              <span style="font-size:9px;color:var(--muted);">${m(ct(l))}</span>
            </div>
          </div>
        `).join("")}
      </div>
      ${t&&t.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);">
          <span style="font-size:9.5px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;margin-bottom:4px;">${w("globe",11)} ${i("الشركاء الخارجيون","External Partners")} (${t.length})</span>
          <div style="display:flex;flex-direction:column;gap:3px;">
            ${t.map(l=>`
              <div style="font-size:10.5px;color:var(--ink-soft);padding:2px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                • ${m(l)}
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </div>
  `,p+="</div>",p}function uo(e){const{internalMembers:t,externalMembers:a}=ja(e),r=e.manager||(n.data?.users||[]).find(l=>l.id===e.managerId),o=Ti(e.dueDate),s=i(e.descriptionAr||e.clientAr,e.descriptionEn||e.clientEn),p=Math.max(0,Math.min(100,Number(e?.progress)||0));return`<article class="project-card">
    <div class="project-card-top">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-action="open-project" data-project-id="${m(e.id)}">
        <span class="project-card-symbol">${w("building",19)}</span>
        <div style="min-width:0;flex:1;">
          <span class="eyebrow" style="font-size:10px;margin-bottom:2px;display:block;">${m(e.code)}</span>
          <h3 class="project-card-title" title="${m(i(e.nameAr,e.nameEn))}">${m(i(e.nameAr,e.nameEn))}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;align-self:flex-start;">
        ${e._isOfflinePending?`<span class="badge badge-amber" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;" title="${i("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${w("hourglass",10)} ${i("معلقة","Pending")}</span>`:""}
        <span class="status-badge ${m(e.health)}">${m(le(e.health))}</span>
      </div>
    </div>
    
    <p class="project-card-desc" title="${m(s||"")}">
      ${s?m(s):`<span style="color:var(--muted);font-style:italic;">${i("لا يوجد وصف مسجل لهذا المشروع","No description registered")}</span>`}
    </p>
    
    <div class="project-card-meta-row">
      <div class="project-card-manager" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        ${Y(r,"mini-avatar")}
        <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;">
          <span style="font-size:9px;color:var(--muted);">${S("manager")}</span>
          <strong style="font-size:11px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${m(r?i(r.name,r.nameEn||r.name):"—")}</strong>
        </div>
      </div>
      <div class="project-card-team" style="display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;flex-shrink:0;">
        <span style="font-size:9px;color:var(--muted);margin-bottom:3px;">${S("team")} (${t.length+a.length})</span>
        ${po(t,a,3)}
      </div>
    </div>

    <div class="project-card-bottom">
      <div class="project-card-date">
        <span style="display:block;margin-bottom:3px;">${S("deadline")}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong>${e.dueDate?be(e.dueDate,!0):"—"}</strong>
          ${o}
        </div>
      </div>
      <div class="project-card-progress">
        <span>${p}%</span>
        <div class="progress-track"><div class="progress-fill ${e.health==="off_track"?"red":e.health==="at_risk"?"amber":""}" style="width:${p}%"></div></div>
      </div>
    </div>

    <button class="btn btn-soft btn-sm" style="width:100%;" data-action="open-project" data-project-id="${m(e.id)}">
      ${S("viewDetails")} ${w(n.lang==="ar"?"arrowLeft":"arrow",13)}
    </button>
  </article>`}function fo(e,t,a,r=[]){const o=e.manager||(n.data?.users||[]).find(u=>u.id===e.managerId),s=t.filter(u=>u.status==="done").length,p=t.filter(u=>u.status==="in_progress").length,l=t.filter(_t).length;return`
    <div class="project-overview-panel" style="display:flex;flex-direction:column;gap:20px;">
      <!-- Stats Row -->
      <div class="metrics-grid">
        <div class="metric-card teal" style="padding:14px 18px;">
          <span class="metric-label">${i("إجمالي المهام","Total Tasks")}</span>
          <div class="metric-value">${t.length}</div>
          <span class="metric-note up">${s} ${S("done")}</span>
        </div>
        <div class="metric-card blue" style="padding:14px 18px;">
          <span class="metric-label">${i("قيد التنفيذ","In Progress")}</span>
          <div class="metric-value">${p}</div>
          <span class="metric-note">${i("عمل جارٍ","Active work")}</span>
        </div>
        <div class="metric-card ${l?"red":"teal"}" style="padding:14px 18px;">
          <span class="metric-label">${S("overdue")}</span>
          <div class="metric-value">${l}</div>
          <span class="metric-note ${l?"alert":"up"}">${l?i("تحتاج تدخلاً عاجلاً","Needs urgent action"):i("لا يوجد تأخير","On track")}</span>
        </div>
        <div class="metric-card amber" style="padding:14px 18px;">
          <span class="metric-label">${i("فريق العمل","Team Size")}</span>
          <div class="metric-value">${a.length+(r?.length||0)}</div>
          <span class="metric-note">${i("أعضاء مساهمون","Active contributors")}</span>
        </div>
      </div>

      <!-- Schedule Timeline Bar -->
      ${co(e)}

      <!-- Details Grid -->
      <div class="project-details-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;">
        <!-- Left: Project Scope & Client -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${w("document",16)}
            ${i("نطاق وتفاصيل المشروع","Project Scope & Details")}
          </h3>
          <p style="color:var(--ink-soft);font-size:13px;line-height:1.7;margin-bottom:18px;">
            ${m(e.descriptionAr||e.descriptionEn||i("لا يوجد وصف مسجل لهذا المشروع حالياً.","No description available for this project."))}
          </p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--surface-soft);padding:14px;border-radius:10px;border:1px solid var(--line);">
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${S("client")}</span>
              <strong style="font-size:13px;color:var(--ink);">${m(i(e.clientAr,e.clientEn)||"—")}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${S("lifecycle")}</span>
              <strong style="font-size:13px;color:var(--ink);">${m(le(e.lifecycle))}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${S("startDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${be(e.startDate,!0)}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${S("dueDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${be(e.dueDate,!0)}</strong>
            </div>
          </div>
        </div>

        <!-- Right: Team & Leadership -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${w("users",16)}
            ${i("القيادة وفريق العمل","Leadership & Team")}
          </h3>

          <!-- Manager card -->
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:10px;margin-bottom:16px;background:var(--surface);">
            ${Y(o)}
            <div style="flex:1;">
              <span style="font-size:10px;color:var(--teal);font-weight:700;text-transform:uppercase;">${S("manager")}</span>
              <strong style="font-size:13px;color:var(--ink);display:block;">${m(o?i(o.name,o.nameEn||o.name):"—")}</strong>
              <span style="font-size:11px;color:var(--muted);">${m(o?.email||"")}</span>
            </div>
          </div>

          <!-- Members list -->
          <span style="font-size:11px;color:var(--muted);margin-bottom:8px;display:block;">${i("أعضاء الفريق الداخلي:","Internal Team Members:")}</span>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;">
            ${a.map(u=>{const d=t.filter(c=>c.assigneeId===u.id).length;return`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${Y(u,"mini-avatar")}
                    <div>
                      <strong style="display:block;font-size:12px;color:var(--ink);">${m(i(u.name,u.nameEn||u.name))}</strong>
                      <span style="font-size:10px;color:var(--muted);">${m(ct(u))}</span>
                    </div>
                  </div>
                  <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${d} ${S("tasks")}</span>
                </div>
              `}).join("")}
          </div>

          ${r&&r.length>0?`
            <hr style="border:0;border-top:1px dashed var(--line);margin:14px 0 10px;" />
            <span style="font-size:11px;color:var(--teal);font-weight:bold;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
              ${w("globe",13)} ${i("الشركاء والمتعاونون الخارجيون:","External Partners & Collaborators:")}
            </span>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;">
              ${r.map(u=>{const d=t.filter(c=>(c.customFields?.externalAssignees||c.customFields?.external_assignees||[]).includes(u)).length;return`
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="color:var(--teal);display:inline-flex;align-items:center;">${w("globe",14)}</span>
                      <div>
                        <strong style="display:block;font-size:12px;color:var(--ink);">${m(u)}</strong>
                        <span style="font-size:10px;color:var(--muted);">${i("شريك / جهة خارجية","External Partner")}</span>
                      </div>
                    </div>
                    <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${d} ${S("tasks")}</span>
                  </div>
                `}).join("")}
            </div>
          `:""}
        </div>
      </div>
    </div>
  `}function mo(){const e=V(n.searches?.projects||"");let t=(n.data?.projects||[]).filter(r=>!r.deletedAt&&!r.deleted_at).filter(r=>!e||V(`${r.nameAr||""} ${r.nameEn||""} ${r.code||""} ${r.clientAr||""} ${r.clientEn||""}`).includes(e));const a=n.projectSort||"default";return a==="alpha-asc"?t.sort((r,o)=>(i(r.nameAr,r.nameEn)||"").localeCompare(i(o.nameAr,o.nameEn)||"",n.lang==="ar"?"ar":"en")):a==="alpha-desc"?t.sort((r,o)=>(i(o.nameAr,o.nameEn)||"").localeCompare(i(r.nameAr,r.nameEn)||"",n.lang==="ar"?"ar":"en")):a==="progress-asc"?t.sort((r,o)=>(Number(r.progress)||0)-(Number(o.progress)||0)):a==="progress-desc"&&t.sort((r,o)=>(Number(o.progress)||0)-(Number(r.progress)||0)),`<div class="page-head"><div><p class="eyebrow">${i("المحفظة","PORTFOLIO")}</p><h1>${S("projects")}</h1><p>${i("كل مشروع في صورة واحدة: الحالة، الإنجاز، الفريق، والموعد التالي.","One view for every project: health, progress, team, and next deadline.")}</p></div><div class="page-actions">${I("create_projects")?`<button class="btn btn-primary" data-action="new-project">${w("plus",15)} ${S("addProject")}</button>`:""}</div></div><div class="view-toolbar"><div class="view-toolbar-start"><div class="search-box">${w("search",15)}<input data-search="projects" value="${m(n.searches?.projects||"")}" placeholder="${S("search")}" /></div><div class="sort-box"><span>${i("الترتيب:","Sort:")}</span><select id="sort-projects" class="select-compact" data-action="sort-projects"><option value="default" ${a==="default"?"selected":""}>${i("الافتراضي","Default")}</option><option value="alpha-asc" ${a==="alpha-asc"?"selected":""}>${i("أبجدياً (أ - ي)","Alphabetical (A - Z)")}</option><option value="alpha-desc" ${a==="alpha-desc"?"selected":""}>${i("أبجدياً (ي - أ)","Alphabetical (Z - A)")}</option><option value="progress-asc" ${a==="progress-asc"?"selected":""}>${i("نسبة الإنجاز (تصاعدي 0% ← 100%)","Progress (Low to High)")}</option><option value="progress-desc" ${a==="progress-desc"?"selected":""}>${i("نسبة الإنجاز (تنازلي 100% ← 0%)","Progress (High to Low)")}</option></select></div></div><div class="view-toolbar-end"><span class="mini-badge" style="padding:8px 10px;color:var(--ink-soft);background:var(--surface-soft)">${t.length} ${i("مشاريع","projects")}</span></div></div>${t.length?`<div class="project-cards">${t.map(uo).join("")}</div>`:`<section class="panel"><div class="empty">${w("building",18)}<span>${S("noProjects")}</span></div></section>`}`}function Zs(){const e=n.data?.projects?.find(f=>f.id===n.activeProjectId&&!f.deletedAt&&!f.deleted_at);if(!e)return n.view="projects",mo();const t=(n.data?.tasks||[]).filter(f=>f.projectId===e.id&&!f.deletedAt&&!f.deleted_at),{internalMembers:a,externalMembers:r}=ja(e),o=n.projectTab||"tasks",s=n.projectMemberFilter||null,p=s?t.filter(f=>f.assigneeId===s||(f.customFields?.additionalAssignees||f.customFields?.additional_assignees||[]).includes(s)):t,l=s?n.data?.users?.find(f=>f.id===s):null;let u="";if(o==="overview")u=fo(e,t,a,r);else if(o==="tasks"){const f=n.projectTaskSort||ta();u=`
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${S("projectTasks")} ${s?`<span style="font-size:12px;color:var(--teal);font-weight:normal;">(${i("مهام","Tasks of")}: ${m(i(l?.name,l?.nameEn||l?.name))})</span>`:""}</h2>
            <p class="panel-subtitle">${i("توزيع المهام حسب دورة العمل الحالية مرتبة تلقائياً بحسب تفضيل الترتيب.","Tasks grouped by current workflow state, automatically sorted.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${pi(f,"sort-project-tasks")}
            ${s?`<button class="btn btn-ghost btn-sm" data-action="clear-member-filter" style="font-size:11px;">${w("close",12)} ${i("إلغاء الفلترة","Clear filter")}</button>`:""}
            ${I("create_tasks")?`<button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${m(e.id)}" title="${i("اضغط N للإضافة السريعة","Press N to add quickly")}">${w("plus",14)} ${S("addTask")} <kbd class="shortcut-kbd" style="margin-inline-start:4px;">N</kbd></button>`:""}
          </div>
        </div>
        ${!p.length&&s?`
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:10px;">
            <span style="font-size:12px;color:var(--ink-soft);">${i("لا توجد مهام مسندة لهذا العضو حالياً.","No tasks assigned to this member.")}</span>
            <button class="btn btn-soft btn-sm" data-action="clear-member-filter" style="font-size:11px;">${w("close",12)} ${i("إلغاء الفلترة","Clear filter")}</button>
          </div>
        `:""}
        ${fi(p,f)}
      </div>
    `}else if(o==="timeline"){const{renderTimelinePanel:f}=window.__timelineExports||{};u=f?f(p,e):`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${i("المخطط الزمني والتقويم","Timeline & Calendar")}</h2></div></div>${yn(p)}</div>`}else if(o==="drawings"){const f=(n.data?.documents||[]).filter(A=>(A.projectId===e.id||A.project_id===e.id)&&!A.deletedAt&&!A.deleted_at),g=t.filter(A=>A.typeAr==="مخطط"||A.typeEn==="Drawing"||A.templateId),y=n.docTaskFilter||"all",h=n.data?.user?.id,b=P(),v=b||I("approve_tasks"),k=v||I("review_tasks")||I("edit_tasks"),$=new Map(t.map(A=>[A.id,A])),T=new Map(f.map(A=>[A.id,A])),E=y==="all"?f:f.filter(A=>(A.taskId||A.task_id)===y);u=`
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 class="panel-title">${i("المخططات والمستندات الهندسية","Drawings & Documents")}</h2>
            <p class="panel-subtitle">${i("جميع المخططات والملفات المرفوعة لهذا المشروع مع إمكانية الفلترة حسب المهمة والمعاينة الفورية.","All blueprints and files uploaded for this project, with task filtering and instant preview.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <!-- Filter by Task dropdown -->
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:12px;color:var(--ink-soft);">${i("المهمة:","Task:")}</span>
              <select data-action="filter-project-docs-task" class="filter-select select-compact" style="max-width:100%;min-width:140px;">
                <option value="all" ${y==="all"?"selected":""}>${i("— جميع المهام —","— All Tasks —")}</option>
                ${t.map(A=>`<option value="${m(A.id)}" ${y===A.id?"selected":""}>${m(i(A.titleAr,A.titleEn))}</option>`).join("")}
              </select>
            </div>
            ${I("create_tasks")?`
              <button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${m(e.id)}">
                ${w("plus",12)} ${i("إضافة مخرج / مخطط","Add Deliverable / Drawing")}
              </button>
            `:""}
          </div>
        </div>

        <!-- Section 1: Uploaded Files (Direct previews) -->
        <div style="margin-bottom:24px;">
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${w("document",14)} ${i("الملفات والمخططات المرفوعة","Uploaded Files & Blueprints")} (${E.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${i("اسم المخطط / الملف","Blueprint / File Name")}</th>
                  <th>${S("tasks")}</th>
                  <th>${i("الحالة","Status")}</th>
                  <th>${i("الحجم","Size")}</th>
                  <th>${i("تاريخ الرفع","Upload Date")}</th>
                  <th style="text-align:end;">${i("الإجراءات","Actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${E.length>0?E.map(A=>{const _=$.get(A.taskId||A.task_id),L=A.size>1048576?(A.size/1048576).toFixed(1)+" MB":Math.round((A.size||0)/1024)+" KB",B=b||I("delete_documents")||A.uploaderId===h,ae=b||I("upload_documents")||I("edit_tasks")||A.uploaderId===h;return`
                    <tr data-doc-id="${m(A.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${m(A.id)}">
                          ${Tr(A,null,"mini")}
                          <div style="min-width:0;">
                            <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${m(A.originalName)}">
                              ${m(A.originalName)}
                            </strong>
                            <span style="font-size:11px;color:var(--muted);">${m(A.mimeType||"application/octet-stream")}</span>
                            ${vs(A,T)}
                          </div>
                        </div>
                      </td>
                      <td>
                        ${_?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${m(_.id)}">${m(i(_.titleAr,_.titleEn))}</span>`:"—"}
                      </td>
                      <td>
                        <div class="doc-status-cell">
                          ${bs(A,k,v,!0)}
                        </div>
                      </td>
                      <td style="font-size:12px;color:var(--ink-soft);">${L}</td>
                      <td style="font-size:12px;color:var(--ink-soft);">${be(A.createdAt,!0)}</td>
                      <td style="text-align:end;">
                        <div style="display:inline-flex;align-items:center;gap:4px;">
                          <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${m(A.id)}" style="padding:5px;" title="${i("معاينة المخطط","Preview")}">
                            ${w("eye",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="copy-doc-link" data-doc-id="${m(A.id)}" style="padding:5px;color:var(--teal);" title="${i("نسخ رابط Google Drive","Copy Drive Link")}">
                            ${w("link",14)}
                          </button>
                          ${ae?`
                            <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${m(A.id)}" style="padding:5px;color:var(--ink-soft);" title="${i("إعادة تسمية الملف","Rename")}">
                              ${w("edit",14)}
                            </button>
                          `:""}
                          <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${m(A.id)}" style="padding:5px;color:var(--blue);" title="${i("تحميل المخطط","Download")}">
                            ${w("download",14)}
                          </button>
                          ${B?`
                            <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${m(A.id)}" style="padding:5px;color:var(--red);" title="${i("نقل لسلة المهملات","Move to trash")}">
                              ${w("trash",14)}
                            </button>
                          `:""}
                        </div>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                    <td colspan="6">
                      <div class="empty" style="padding:30px 10px;">
                        ${w("document",20)}
                        <span>${i("لا توجد ملفات مرفوعة لهذه المهمة أو المشروع حتى الآن.","No files uploaded for this task/project yet.")}</span>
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
            ${w("checklist",14)} ${i("مخرجات المخططات المجدولة","Scheduled Drawing Tasks")} (${g.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${S("taskTitle")}</th>
                  <th>${S("taskType")}</th>
                  <th>${S("status")}</th>
                  <th>${S("progress")}</th>
                  <th>${S("assignee")}</th>
                </tr>
              </thead>
              <tbody>
                ${g.map(A=>{const _=Math.max(0,Math.min(100,Number(A.progress)||0));return`
                  <tr data-action="open-task" data-task-id="${m(A.id)}" style="cursor:pointer;" title="${i("انقر لعرض وتعديل المهمة ورفع المخططات","Click to open task and manage files")}">
                    <td><span class="table-title">${m(i(A.titleAr,A.titleEn))}</span><span class="table-sub">${m(A.templateId||"CUSTOM")}</span></td>
                    <td><span class="mini-badge badge-blue" style="font-size:10px;padding:3px 8px;">${m(i(A.typeAr,A.typeEn)||i("مخطط","Drawing"))}</span></td>
                    <td><span class="status-badge ${m(A.status)}">${m(le(A.status))}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;min-width:40px;">
                          <div style="height:100%;background:${A.status==="done"?"var(--green)":"var(--blue)"};width:${_}%;"></div>
                        </div>
                        <span style="font-size:11px;font-weight:600;">${_}%</span>
                      </div>
                    </td>
                    <td>${A.assignee?m(i(A.assignee.name,A.assignee.nameEn||A.assignee.name)):"—"}</td>
                  </tr>
                `}).join("")||`<tr><td colspan="5"><div class="empty">${S("noTasks")}</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}else o==="activity"&&(u=`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${S("activity")}</h2><p class="panel-subtitle">${i("كل تغيير مهم يبقى قابلًا للمراجعة.","Every important change remains reviewable.")}</p></div></div>${oo(e.id)}</div>`);const d=e.manager||(n.data?.users||[]).find(f=>f.id===e.managerId),c=Ti(e.dueDate);return`
    <div class="project-hero">
      <div class="project-hero-copy">
        <button class="back-button" data-action="back-to-projects">${w(n.lang==="ar"?"arrow":"arrowLeft",15)}</button>
        <div>
          <p class="eyebrow">${m(e.code)} · ${e.demo?S("sampleData"):S("active")}</p>
          <h1>${m(i(e.nameAr,e.nameEn))}</h1>
          <p>${m(i(e.descriptionAr||e.clientAr,e.descriptionEn||e.clientEn))}</p>
          
          <div class="project-hero-meta">
            <span class="meta-chip">
              ${w("user",12)} 
              <strong>${S("manager")}:</strong> ${m(d?i(d.name,d.nameEn||d.name):"—")}
            </span>
            ${e.dueDate?`
              <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;">
                ${w("calendar",12)} ${be(e.dueDate,!0)}
                ${c}
              </span>
            `:""}
            <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;position:relative;">
              ${w("users",12)}
              <span style="font-size:11px;">${S("team")}:</span>
              ${lo(a,4,!0,r)}
            </span>
            <span class="status-badge ${m(e.health)}">${m(le(e.health))}</span>
          </div>
        </div>
      </div>
      <div class="project-hero-score">
        <strong>${Math.max(0,Math.min(100,Number(e.progress)||0))}%</strong>
        <span>${S("weightedProgress")}</span>
        ${I("edit_projects")||I("create_projects")||I("delete_projects")||I("view_reports")||P()?`
          <div style="position:relative;margin-top:11px;width:100%">
            <button class="btn btn-soft btn-sm" data-action="toggle-project-menu" style="width:100%">${w("more",15)} ${i("خيارات","Options")}</button>
            <div id="project-menu" class="dropdown-menu" style="display:none;position:absolute;top:100%;${n.lang==="ar"?"right:0;left:auto;":"left:0;right:auto;"};background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:100;min-width:220px;max-width:min(280px,calc(100vw - 36px));padding:5px;margin-top:5px;text-align:start">
              ${I("edit_projects")||P()?`<button class="menu-item" data-action="edit-project" data-project-id="${m(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${w("edit",14)} ${S("edit")}</button>`:""}
              ${I("create_projects")||P()?`<button class="menu-item" data-action="clone-project" data-project-id="${m(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${w("document",14)} ${i("استنساخ المشروع","Clone Project")}</button>`:""}
              ${I("export_reports")||P()?`
                <button class="menu-item" data-action="export-project-pdf" data-project-id="${m(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--brand-teal);font-weight:600;">
                  ${w("printer",14)} ${i("تقرير تنفيذي معتمد (PDF)","Executive Report (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project-client-pdf" data-project-id="${m(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--ink);">
                  ${w("user",14)} ${i("تقرير تسليمات العميل (PDF)","Client Deliverables (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project" data-project-id="${m(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;">
                  ${w("document",14)} ${i("تصدير بيانات المهام (Excel)","Export Tasks (Excel)")}
                </button>
              `:""}
              ${I("delete_projects")||P()?`<button class="menu-item" data-action="delete-project" data-project-id="${m(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--red)">${w("trash",14)} ${i("حذف المشروع","Delete Project")}</button>`:""}
            </div>
          </div>
        `:""}
      </div>
    </div>

    <!-- Sub Navigation Tabs: 'تفاصيل' instead of 'overview' -->
    <div class="detail-tabs" role="tablist">
      <button class="detail-tab ${o==="tasks"?"active":""}" data-action="project-tab" data-tab="tasks" role="tab" aria-selected="${o==="tasks"?"true":"false"}">${S("tasks")}</button>
      <button class="detail-tab ${o==="overview"?"active":""}" data-action="project-tab" data-tab="overview" role="tab" aria-selected="${o==="overview"?"true":"false"}">${i("تفاصيل","Details")}</button>
      <button class="detail-tab ${o==="timeline"?"active":""}" data-action="project-tab" data-tab="timeline" role="tab" aria-selected="${o==="timeline"?"true":"false"}">${i("المخطط الزمني والتقويم","Timeline & Calendar")}</button>
      <button class="detail-tab ${o==="drawings"?"active":""}" data-action="project-tab" data-tab="drawings" role="tab" aria-selected="${o==="drawings"?"true":"false"}">${S("drawings")}</button>
      <button class="detail-tab ${o==="activity"?"active":""}" data-action="project-tab" data-tab="activity" role="tab" aria-selected="${o==="activity"?"true":"false"}">${S("activity")}</button>
    </div>
    
    ${u}
  `}function Gn(e=[]){const t=n.data?.users||[];return e.map(a=>{const r=t.find(o=>o.id===a)||{name:a,id:a};return`
      <span class="chip-item" data-uid="${m(a)}" style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:3px;padding-inline:6px 10px;font-size:12px;color:var(--ink);">
        ${Y(r,"mini-avatar")}
        <span style="font-weight:500;">${m(i(r.name,r.nameEn||r.name))}</span>
        <button type="button" class="btn-remove-project-member" data-uid="${m(a)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:14px;line-height:1;margin-inline-start:4px;" title="${i("إزالة","Remove")}">×</button>
      </span>
    `}).join("")}function Ea(e=null){!n.trashLoaded&&typeof window<"u"&&j("/api/trash",{silent:!0}).then(s=>{s&&(n.trash=Array.isArray(s)?s:s.trash||[...(s.projects||[]).map(p=>({...p,type:"project"})),...(s.tasks||[]).map(p=>({...p,type:"task"})),...(s.documents||[]).map(p=>({...p,type:"document"}))],n.trashLoaded=!0)}).catch(()=>{});const t=e?.code||so(),a=e?ja(e).internalMembers.map(s=>s.id):[],r=a.length>0?a:[n.data?.user?.id].filter(Boolean),o=`
    <form id="project-form" data-project-id="${m(e?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${m(JSON.stringify(r))}" />

      <div class="form-grid">
        <!-- Section 1: Core Project Information -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:4px 0 6px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          ${w("building",14)} <span>${i("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>

        <div class="field full">
          <label>${S("nameAr")} *</label>
          <input name="nameAr" value="${m(e?.nameAr||"")}" placeholder="${i("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <label style="margin:0;">${S("projectCode")}</label>
            <span style="font-size:11px;color:var(--teal);font-weight:600;">${i("تلقائي · Auto ISO","Auto ISO")}</span>
          </div>
          <input name="code" id="project-code-input" value="${m(t)}" readonly style="font-family:monospace;font-weight:700;text-transform:uppercase;background:var(--surface-soft);cursor:default;color:var(--ink-soft);" />
        </div>
        <div class="field">
          <label>${S("client")}</label>
          <input name="clientAr" value="${m(e?.clientAr||"")}" placeholder="${i("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
        </div>

        <!-- Section 2: Management & Schedule -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${w("calendar",14)} <span>${i("الجدولة والإدارة","Management & Schedule")}</span>
        </div>

        <div class="field full">
          <label>${S("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${i("— بدون تحديد —","— Unassigned —")}</option>
            ${(n.data?.users||[]).map(s=>`<option value="${m(s.id)}" ${(e?e.managerId===s.id:n.data?.user?.id===s.id)?"selected":""}>${m(i(s.name,s.nameEn||s.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label>${i("أولوية المشروع","Project Priority")}</label>
          <select name="priority">
            <option value="low" ${e?.priority==="low"||e?.customFields?.priority==="low"?"selected":""}>${i("منخفضة","Low")}</option>
            <option value="medium" ${!e||e?.priority==="medium"||e?.customFields?.priority==="medium"||!e?.priority?"selected":""}>${i("متوسطة","Medium")}</option>
            <option value="high" ${e?.priority==="high"||e?.customFields?.priority==="high"?"selected":""}>${i("عالية","High")}</option>
            <option value="urgent" ${e?.priority==="urgent"||e?.customFields?.priority==="urgent"?"selected":""}>${i("حرجة / عاجلة","Urgent")}</option>
          </select>
        </div>
        <div class="field">
          <label>${i("حالة المشروع","Project Status")}</label>
          <select name="lifecycle">
            <option value="active" ${!e||e.lifecycle==="active"?"selected":""}>${i("نشط (قيد التنفيذ)","Active (In Progress)")}</option>
            <option value="planning" ${e?.lifecycle==="planning"?"selected":""}>${i("تخطيط","Planning")}</option>
            <option value="on_hold" ${e?.lifecycle==="on_hold"?"selected":""}>${i("معلق / متوقف","On Hold")}</option>
            <option value="completed" ${e?.lifecycle==="completed"?"selected":""}>${i("مكتمل","Completed")}</option>
            <option value="archived" ${e?.lifecycle==="archived"?"selected":""}>${i("مؤرشف","Archived")}</option>
          </select>
        </div>
        <div class="field">
          <label>${S("startDate")}</label>
          <input type="date" name="startDate" value="${m((e?.startDate||"").split("T")[0])}" />
        </div>
        <div class="field">
          <label>${S("dueDate")}</label>
          <input type="date" name="dueDate" value="${m((e?.dueDate||"").split("T")[0])}" />
        </div>

        <!-- Section 3: Project Team Members -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            ${w("users",14)} <span>${i("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</span>
          </div>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${i("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>

        <div class="field full" style="position:relative;">
          <!-- الشارات المحددة حالياً (Pre-rendered for zero layout shift) -->
          <div id="project-members-chips-container" style="display:${r.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${Gn(r)}
          </div>

          <!-- حقل البحث والإضافة السريعة -->
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${i("ابحث عن عضو لإضافته لفريق المشروع...","Search team member to add to project team...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>

          <!-- القائمة المنسدلة للبحث والاختيار -->
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>

        <!-- Section 4: Scope & Notes -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${w("document",14)} <span>${i("نطاق المشروع والملاحظات","Scope & Notes")}</span>
        </div>

        <div class="field full">
          <label>${i("وصف ونطاق المشروع","Project Scope & Description")}</label>
          <textarea name="descriptionAr" placeholder="${i("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${m(e?.descriptionAr||"")}</textarea>
        </div>
      </div>

      <div class="modal-actions" style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:10px;margin-top:20px;">
        <div>
          ${e&&(I("delete_projects")||P())?`
            <button type="button" class="btn btn-ghost" data-action="delete-project" data-project-id="${m(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${i("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
              ${w("trash",14)} ${i("حذف المشروع","Delete Project")}
            </button>
          `:""}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="btn btn-ghost" data-action="close-modal">${S("cancel")}</button>
          <button type="submit" class="btn btn-primary">${w("check",14)} ${S(e?"save":"create")}</button>
        </div>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=tt(e?i("تعديل بيانات المشروع","Edit Project"):S("addProject"),i("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),o,"project"),setTimeout(()=>{const s=document.getElementById("project-member-search"),p=document.getElementById("project-member-dropdown"),l=document.getElementById("project-members-chips-container"),u=document.getElementById("project-members-input"),d=document.getElementById("project-manager-select");if(!s||!p||!l||!u)return;let c=[...r];function f(){l.innerHTML=Gn(c),l.style.display=c.length?"flex":"none",u.value=JSON.stringify(c),l.querySelectorAll(".btn-remove-project-member").forEach(h=>{h.addEventListener("click",b=>{b.stopPropagation();const v=h.dataset.uid;c=c.filter(k=>k!==v),f()})})}d&&d.addEventListener("change",()=>{const h=d.value;h&&!c.includes(h)&&(c.push(h),f())});function g(h=""){const b=h.toLowerCase().trim(),v=(n.data?.users||[]).filter(k=>!c.includes(k.id)&&(!b||k.name&&k.name.toLowerCase().includes(b)||k.nameEn&&k.nameEn.toLowerCase().includes(b)||k.email&&k.email.toLowerCase().includes(b)));v.length?(p.innerHTML=v.map(k=>`
          <div class="project-member-opt" data-uid="${m(k.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${Y(k,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${m(i(k.name,k.nameEn||k.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${m(k.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${w("plus",11)} ${i("إضافة","Add")}</span>
          </div>
        `).join(""),p.querySelectorAll(".project-member-opt").forEach(k=>{k.addEventListener("mouseenter",()=>k.style.background="var(--surface-soft)"),k.addEventListener("mouseleave",()=>k.style.background="transparent"),k.addEventListener("click",()=>{const $=k.dataset.uid;$&&!c.includes($)&&(c.push($),f(),s.value="",p.style.display="none")})})):p.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${i("لا يوجد أعضاء مطابقون","No matching members")}</div>`,p.style.display="block"}s.addEventListener("focus",()=>g(s.value)),s.addEventListener("input",()=>g(s.value));const y=h=>{if(!s.isConnected){document.removeEventListener("click",y);return}!s.contains(h.target)&&!p.contains(h.target)&&(p.style.display="none")};document.addEventListener("click",y),f()},50)}function go(e){const t=`
    <form id="clone-form" data-project-id="${m(e.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${i("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${m(i(e.nameAr,e.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${S("nameAr")}</label>
          <input name="nameAr" value="${m(e.nameAr)} (${i("نسخة","Copy")})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${i("تاريخ التسليم المتوقع","Expected Due Date")}</label>
        <input name="dueDate" type="date" value="${m((e.dueDate||"").split("T")[0])}" />
      </div>

      <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:15px;margin-top:20px;display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:13px">${i("إعدادات النسخ المتقدمة","Advanced Clone Settings")}</strong>
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneTasks" checked style="width:16px;height:16px;margin:0">
          ${i("نسخ جميع المهام والهيكلة (Tasks)","Clone all tasks & structure")}
        </label>
        
        <div style="padding-inline-start:26px">
          <label style="display:flex;align-items:center;gap:8px;font-weight:400;color:var(--ink-soft);cursor:pointer">
            <input type="checkbox" name="keepAssignees" style="width:14px;height:14px;margin:0">
            ${i("الاحتفاظ بالمسند إليهم (Keep Assignees)","Keep Task Assignees")}
          </label>
        </div>
        
        <hr style="border:0;border-top:1px solid var(--border);margin:4px 0" />
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneMembers" checked style="width:16px;height:16px;margin:0">
          ${i("استنساخ أعضاء فريق العمل (Team)","Clone team members")}
        </label>
      </div>
      
      <div class="modal-actions" style="margin-top:24px">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${S("cancel")}</button>
        <button type="submit" class="btn btn-primary">${w("document",14)} ${i("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=tt(i("استنساخ المشروع","Clone Project"),i("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),t,"clone");const a=document.getElementById("clone-form"),r=a.querySelector('input[name="cloneTasks"]'),o=a.querySelector('input[name="keepAssignees"]');r.addEventListener("change",s=>{o.disabled=!s.target.checked,s.target.checked||(o.checked=!1)}),a.addEventListener("submit",async s=>{s.preventDefault();const p=a.querySelector('button[type="submit"]');p.disabled=!0;try{const l={nameAr:a.nameAr.value,nameEn:a.nameEn.value,dueDate:a.dueDate.value,cloneTasks:a.cloneTasks.checked,keepAssignees:a.keepAssignees.checked,cloneMembers:a.cloneMembers.checked},u=await j(`/api/projects/${e.id}/clone`,{method:"POST",body:JSON.stringify(l)});q(),u?.project?.id&&(n.view="project-detail",n.activeProjectId=u.project.id),await ye(),x(i("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(l){x(l.message,!0),p.disabled=!1}})}function yo(){const e=(n.data?.projects||[]).filter(s=>!s.deletedAt&&!s.deleted_at);if(!e||!e.length){x(i("لا توجد بيانات لتصديرها.","No data to export."),!0);return}const t=ea(),a=Ta(),r=11;let o="<table>";o+=`<tr><td colspan="${r}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${t.logoUrl?`<img src="${m(t.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${m(t.displayName)}</span>
  </td></tr>`,o+=`<tr><td colspan="${r}" class="subtitle">${i("تقرير حالة مشاريع المحفظة الهندسية","Portfolio Projects Status Report")}</td></tr>`,o+=`<tr><td colspan="${r}" class="meta">${i("تاريخ الإصدار:","Generated on:")} ${a}</td></tr>`,o+=`<tr><td colspan="${r}" style="border:none;"></td></tr>`,o+=`<tr class="header">
    <td>${i("كود المشروع","Code")}</td>
    <td>${i("اسم المشروع (عربي)","Project Name (Ar)")}</td>
    <td>${i("اسم المشروع (إنجليزي)","Project Name (En)")}</td>
    <td>${i("العميل / المالك","Client")}</td>
    <td>${i("مدير المشروع","Manager")}</td>
    <td>${i("المرحلة","Lifecycle")}</td>
    <td>${i("الصحة التشغيلية","Health")}</td>
    <td>${i("تاريخ البدء","Start Date")}</td>
    <td>${i("تاريخ التسليم","Due Date")}</td>
    <td>${i("نسبة الإنجاز","Progress %")}</td>
    <td>${i("عدد أعضاء الفريق","Team Size")}</td>
  </tr>`,e.forEach(s=>{const p=s.manager?i(s.manager.name,s.manager.nameEn||s.manager.name):"";o+=`<tr>
      <td>${m(ee(s.code))}</td>
      <td>${m(ee(s.nameAr))}</td>
      <td>${m(ee(s.nameEn))}</td>
      <td>${m(ee(i(s.clientAr,s.clientEn)))}</td>
      <td>${m(ee(p))}</td>
      <td>${m(ee(le(s.lifecycle)))}</td>
      <td>${m(ee(le(s.health)))}</td>
      <td>${m(ee(s.startDate||""))}</td>
      <td>${m(ee(s.dueDate||""))}</td>
      <td>${s.progress||0}%</td>
      <td>${s.memberCount||0}</td>
    </tr>`}),o+="</table>",fn(`DARC_Portfolio_Report_${new Date().toISOString().split("T")[0]}`,o),x(i("تم بدء تحميل تقرير المحفظة.","Portfolio report download started.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:i("تقرير حالة مشاريع المحفظة (Excel)","Portfolio Projects Report (Excel)"),count:e.length}})}).catch(()=>{})}function ho(e){const t=(n.data?.projects||[]).find(c=>c.id===e&&!c.deletedAt&&!c.deleted_at);if(!t)return;const a=(n.data?.tasks||[]).filter(c=>c.projectId===e&&!c.deletedAt&&!c.deleted_at);if(!a.length){x(i("لا توجد مهام لهذا المشروع لتصديرها.","No tasks to export."),!0);return}const r=ea(),o=n.data?.users||[],s=new Map(o.map(c=>[c.id,c]));function p(c){if(!c)return"—";const f=s.get(c);return f?i(f.name,f.nameEn||f.name):c}const l=Ta(),u=11;let d="<table>";d+=`<tr><td colspan="${u}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${r.logoUrl?`<img src="${m(r.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${m(r.displayName)}</span>
  </td></tr>`,d+=`<tr><td colspan="${u}" class="subtitle">${i("تقرير مهام ومخرجات المشروع:","Project Tasks & Deliverables Report:")} ${m(i(t.nameAr,t.nameEn))} (${m(t.code)})</td></tr>`,d+=`<tr><td colspan="${u}" class="meta">${i("العميل / المالك:","Client:")} ${m(i(t.clientAr,t.clientEn))||"—"} | ${i("تاريخ الإصدار:","Generated on:")} ${l}</td></tr>`,d+=`<tr><td colspan="${u}" style="border:none;"></td></tr>`,d+=`<tr class="header">
    <td>${i("كود المخرج","Code")}</td>
    <td>${i("المهمة (عربي)","Task (Ar)")}</td>
    <td>${i("المهمة (إنجليزي)","Task (En)")}</td>
    <td>${i("التخصص / القسم","Category")}</td>
    <td>${i("المنفذ المسؤول","Assignee")}</td>
    <td>${i("المراجع الهندسي","Reviewer")}</td>
    <td>${i("المعتمد النهائي","Approver")}</td>
    <td>${i("الحالة","Status")}</td>
    <td>${i("تاريخ البدء","Start Date")}</td>
    <td>${i("تاريخ التسليم","Due Date")}</td>
    <td>${i("الإنجاز","Progress %")}</td>
  </tr>`,a.forEach((c,f)=>{const g=c.templateId?c.templateId.replace("tpl-","#"):c.id?`#${c.id.slice(-6)}`:`#${f+1}`,y=p(c.assigneeId||c.assignee_id),h=p(c.reviewerId||c.reviewer_id),b=p(c.approverId||c.approver_id);d+=`<tr>
      <td style="text-align:center;font-weight:bold;">${m(ee(g))}</td>
      <td>${m(ee(c.titleAr))}</td>
      <td>${m(ee(c.titleEn))}</td>
      <td>${m(ee(i(c.categoryAr,c.categoryEn)))}</td>
      <td>${m(ee(y))}</td>
      <td style="color:#0369a1;">${m(ee(h))}</td>
      <td style="color:#047857;">${m(ee(b))}</td>
      <td>${m(ee(le(c.status)))}</td>
      <td>${m(ee(c.startDate||""))}</td>
      <td>${m(ee(c.dueDate||""))}</td>
      <td style="font-weight:bold;">${c.progress||0}%</td>
    </tr>`}),d+="</table>",fn(`DARC_Project_${t.code}_${new Date().toISOString().split("T")[0]}`,d),x(i("تم بدء تحميل تقرير المهام.","Report download started.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:e,details:{title:i(`تقرير مهام مشروع: ${t.nameAr}`,`Project Tasks Report: ${t.nameEn||t.nameAr}`),taskCount:a.length}})}).catch(()=>{})}function Kn(e,t=!1){const a=(n.data?.projects||[]).find(_=>_.id===e&&!_.deletedAt&&!_.deleted_at);if(!a)return;const r=(n.data?.tasks||[]).filter(_=>_.projectId===e&&!_.deletedAt&&!_.deleted_at);if(!r.length){x(i("لا توجد مهام لهذا المشروع لطباعة التقرير.","No tasks to print report."),!0);return}const o=ea(),s=n.data?.users||[],p=new Map(s.map(_=>[_.id,_]));function l(_){if(!_)return"—";const L=p.get(_);return L?i(L.name,L.nameEn||L.name):_}function u(_){if(!_?.dueDate||["done","completed","canceled"].includes(_.status))return!1;const L=at(_.dueDate);return L?L<new Date:!1}const d=r.length,c=r.filter(_=>["done","completed"].includes(_.status)).length,f=r.filter(_=>["review","approval"].includes(_.status)).length;r.filter(_=>_.status==="in_progress").length;const g=r.filter(_=>u(_)).length,y=new Date,h=Ta(y),b=ni(y),v=new Map;r.forEach(_=>{const L=i(_.categoryAr,_.categoryEn)||i(_.typeAr,_.typeEn)||i("عام","General"),B=v.get(L)||{total:0,completed:0,weight:0,progressSum:0},ae=Number(_.weight||1);B.total++,["done","completed"].includes(_.status)&&B.completed++,B.weight+=ae,B.progressSum+=(_.progress||0)*ae,v.set(L,B)});const k=Array.from(v.entries()).map(([_,L])=>({name:_,percent:L.weight?Math.round(L.progressSum/L.weight):0,completed:L.completed,total:L.total})),$=t?i("تقرير تسليمات ومخرجات المشروع للمالك والعميل","Client Deliverables & Milestone Brief"):i("تقرير الإنجاز التنفيذي والمخرجات والاعتمادات الهندسية","Official Executive Engineering & Deliverables Audit");t?i("ملخص رسمي لمخرجات ومخططات المشروع المعتمدة وتواريخ التسليم التعاقدية.","Official summary of approved architectural drawings, milestones, and deliverables."):i("بيان تفصيلي بمسار التنفيذ ومسؤوليات المراجعة والاعتماد لكافة مخرجات المشروع.","Detailed execution readout with review and approval sign-offs for all project assets.");const T=r.map((_,L)=>{const B=_.templateId?_.templateId.replace("tpl-","#"):_.id?`#${_.id.slice(-6)}`:`#${L+1}`,ae=i(_.titleAr,_.titleEn),$e=i(_.categoryAr,_.categoryEn)||i(_.typeAr,_.typeEn)||"—",z=le(_.status),U=_.progress||0,Ne=_.dueDate||"—";if(t)return`
        <tr>
          <td style="text-align:center;font-weight:bold;color:#475569;">${L+1}</td>
          <td style="text-align:center;font-weight:600;color:#0d6269;">${m(B)}</td>
          <td style="font-weight:600;">${m(ae)}</td>
          <td style="text-align:center;">${m($e)}</td>
          <td style="text-align:center;"><span class="badge ${m(_.status)}">${m(z)}</span></td>
          <td style="text-align:center;direction:ltr;">${m(Ne)}</td>
          <td style="text-align:center;font-weight:bold;color:${U===100?"#0d6269":"#1e293b"};">${U}%</td>
        </tr>
      `;const R=l(_.assigneeId||_.assignee_id),O=l(_.reviewerId||_.reviewer_id),F=l(_.approverId||_.approver_id);return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${L+1}</td>
        <td style="text-align:center;font-weight:600;color:#0d6269;">${m(B)}</td>
        <td style="font-weight:600;">${m(ae)}</td>
        <td style="text-align:center;">${m($e)}</td>
        <td>${m(R)}</td>
        <td style="color:#0369a1;font-weight:600;">${m(O)}</td>
        <td style="color:#047857;font-weight:600;">${m(F)}</td>
        <td style="text-align:center;"><span class="badge ${m(_.status)}">${m(z)}</span></td>
        <td style="text-align:center;direction:ltr;">${m(Ne)}</td>
        <td style="text-align:center;font-weight:bold;color:${U===100?"#0d6269":"#1e293b"};">${U}%</td>
      </tr>
    `}).join(""),E=`
    <!DOCTYPE html>
    <html lang="${n.lang}" dir="${n.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${m(o.displayName)} - ${m(a.code)} - ${t?"Client_Report":"Executive_Report"}</title>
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
          text-align: ${n.lang==="ar"?"left":"right"};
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
          text-align: ${n.lang==="ar"?"right":"left"};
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
          <strong style="color:#0d6269;font-size:13px;">${m($)}</strong>
          <div style="font-size:11px;color:#64748b;">${i("معاينة التقرير جاهزة للطباعة أو الحفظ المباشر كملف PDF رسمي.","Ready for printing or saving directly as an official executive PDF file.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${i("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button class="btn-toolbar-ghost" onclick="window.close()">
            <span style="display:inline-flex;align-items:center;gap:4px;">${w("close",12)} ${i("إغلاق","Close")}</span>
          </button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${o.logoUrl?`
            <img src="${m(o.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />
          `:`
            <div class="brand-logo-fallback">D</div>
          `}
          <h1 class="brand-title">${m(o.displayName)}</h1>
          <div class="brand-sub">${i("مكتب الاستشارات والتصميم الهندسي","Architecture & Engineering Consultancy")}</div>
        </div>
        <div class="report-meta-box">
          <div class="report-type-badge">${m($)}</div>
          <div><strong>${i("كود المشروع:","Project Code:")}</strong> ${m(a.code)}</div>
          <div><strong>${i("تاريخ التقرير:","Report Date:")}</strong> ${m(h)} - ${m(b)}</div>
          <div><strong>${i("حالة المشروع:","Project Status:")}</strong> ${m(le(a.lifecycle))} (${m(le(a.health))})</div>
        </div>
      </header>

      <div class="info-strip">
        <div class="info-cell">
          <strong>${i("اسم المشروع","Project Name")}</strong>
          <span>${m(i(a.nameAr,a.nameEn))}</span>
        </div>
        <div class="info-cell">
          <strong>${i("العميل / المالك","Client / Owner")}</strong>
          <span>${m(i(a.clientAr,a.clientEn))||"—"}</span>
        </div>
        <div class="info-cell">
          <strong>${i("الجدول الزمني","Schedule Timeline")}</strong>
          <span>${m(a.startDate||"—")} → ${m(a.dueDate||"—")}</span>
        </div>
        <div class="info-cell">
          <strong>${i("مدير المشروع المسؤول","Project Manager")}</strong>
          <span>${m(l(a.managerId))}</span>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${a.progress||0}%</div>
          <div class="kpi-label">${i("نسبة الإنجاز الإجمالية","Overall Progress")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#047857;">${c} / ${d}</div>
          <div class="kpi-label">${i("المخرجات المعتمدة","Approved Deliverables")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${f}</div>
          <div class="kpi-label">${i("قيد المراجعة والاعتماد","Under Review")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:${g>0?"#b91c1c":"#64748b"};">${g}</div>
          <div class="kpi-label">${i("المخرجات المتأخرة","Overdue Deliverables")}</div>
        </div>
      </div>

      ${k.length?`
        <div class="disc-section">
          <strong style="font-size:11px;color:#334155;">${i("مؤشرات الإنجاز بحسب التخصص الهندسي:","Engineering Discipline Progress Breakdown:")}</strong>
          <div class="disc-grid">
            ${k.map(_=>`
              <div class="disc-item">
                <div style="display:flex;justify-content:space-between;font-weight:600;">
                  <span>${m(_.name)}</span>
                  <span>${_.percent}% (${_.completed}/${_.total})</span>
                </div>
                <div class="disc-bar-bg">
                  <div class="disc-bar-fill" style="width:${_.percent}%;"></div>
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
            <th style="width:75px;">${i("الكود","Code")}</th>
            <th>${t?i("اسم المخرج الهندسي / المخطط","Deliverable / Drawing Title"):i("المهمة والمخرج القياسي","Deliverable & Task Title")}</th>
            <th style="width:90px;">${i("التخصص","Discipline")}</th>
            ${t?"":`
              <th style="width:105px;">${i("المنفذ","Assignee")}</th>
              <th style="width:105px;">${i("المراجع","Reviewer")}</th>
              <th style="width:105px;">${i("المعتمد","Approver")}</th>
            `}
            <th style="width:80px;">${i("الحالة","Status")}</th>
            <th style="width:85px;">${i("موعد التسليم","Target Due")}</th>
            <th style="width:55px;">${i("الإنجاز","Progress")}</th>
          </tr>
        </thead>
        <tbody>
          ${T}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">
          ${i("ختم المكتب الهندسي والاستشاري المعتمد","Official Engineering Consultancy Stamp")}
        </div>
        <div class="signature-box">
          <div class="signature-title">${i("مهندس ومدير المشروع","Project Manager")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${m(l(a.managerId))}</div>
          <div class="signature-line">${i("التوقيع والمصادقة","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div class="signature-title">${i("الاعتماد والاستشاري العام","Approved By Lead Consultant")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${m(o.displayName)}</div>
          <div class="signature-line">${i("التوقيع والاعتماد النهائي","Sign & Authorization")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${m(o.displayName)} — ${i("وثيقة إدارية معتمدة صادرة عبر منصة دارك","Official Governance Document via DARC Platform")}</div>
        <div>${i("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${m(h)}</div>
      </footer>
    </body>
    </html>
  `,A=window.open("","_blank","width=1100,height=900");A?(A.document.open(),A.document.write(E),A.document.close()):_i(E),x(i("تم تجهيز التقرير الرسمي للطباعة والتصدير PDF.","Executive report ready for Print / PDF export.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:e,details:{title:$,type:t?"client_pdf":"executive_pdf",taskCount:d}})}).catch(()=>{})}function bo(){const e=(n.data?.projects||[]).filter(y=>!y.deletedAt&&!y.deleted_at);if(!e||!e.length){x(i("لا توجد مشاريع لتصدير التقرير.","No projects to export."),!0);return}const t=ea(),a=new Date,r=Ta(a),o=ni(a),s=e.length,p=e.filter(y=>y.health==="on_track").length,l=e.filter(y=>y.health==="at_risk").length,u=e.filter(y=>y.health==="off_track").length,d=e.map((y,h)=>{const b=y.manager?i(y.manager.name,y.manager.nameEn||y.manager.name):"—";return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${h+1}</td>
        <td style="text-align:center;font-weight:700;color:#0d6269;">${m(y.code)}</td>
        <td style="font-weight:700;">${m(i(y.nameAr,y.nameEn))}</td>
        <td>${m(i(y.clientAr,y.clientEn))||"—"}</td>
        <td>${m(b)}</td>
        <td style="text-align:center;"><span class="badge ${m(y.lifecycle)}">${m(le(y.lifecycle))}</span></td>
        <td style="text-align:center;"><span class="badge ${m(y.health)}">${m(le(y.health))}</span></td>
        <td style="text-align:center;direction:ltr;">${m(y.startDate||"—")}</td>
        <td style="text-align:center;direction:ltr;">${m(y.dueDate||"—")}</td>
        <td style="text-align:center;font-weight:bold;color:${y.progress===100?"#0d6269":"#0f172a"};">${y.progress||0}%</td>
      </tr>
    `}).join(""),c=i("تقرير الأداء ومتابعة المشاريع للمحفظة الهندسية","Official Portfolio Projects Status & Operations Readout"),f=`
    <!DOCTYPE html>
    <html lang="${n.lang}" dir="${n.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${m(t.displayName)} - Portfolio_Report_${new Date().toISOString().split("T")[0]}</title>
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
        th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: ${n.lang==="ar"?"right":"left"}; vertical-align: middle; }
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
          <strong style="color:#0d6269;font-size:13px;">${m(c)}</strong>
          <div style="font-size:11px;color:#64748b;">${i("معاينة تقرير المحفظة جاهزة للطباعة أو الحفظ كـ PDF.","Portfolio report preview ready for print / save as PDF.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${i("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
          <button class="btn-toolbar-ghost" onclick="window.close()"><span style="display:inline-flex;align-items:center;gap:4px;">${w("close",12)} ${i("إغلاق","Close")}</span></button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${t.logoUrl?`<img src="${m(t.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />`:""}
          <h1 class="brand-title">${m(t.displayName)}</h1>
          <div style="font-size:11px;color:#64748b;">${i("الإدارة الهندسية وضبط الجودة والمشاريع","Engineering Operations & Project Portfolio Readout")}</div>
        </div>
        <div style="text-align:${n.lang==="ar"?"left":"right"};font-size:11px;color:#334155;line-height:1.6;">
          <div style="display:inline-block;background:#e6f4f5;color:#0d6269;font-weight:800;padding:3px 10px;border-radius:4px;font-size:11px;border:1px solid #bce1e4;margin-bottom:4px;">${i("تقرير حالة المحفظة","Portfolio Status Report")}</div>
          <div><strong>${i("تاريخ التقرير:","Report Date:")}</strong> ${m(r)} - ${m(o)}</div>
          <div><strong>${i("إجمالي المشاريع:","Total Projects:")}</strong> ${s}</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${s}</div>
          <div class="kpi-label">${i("إجمالي مشاريع المحفظة","Total Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#166534;">${p}</div>
          <div class="kpi-label">${i("مشاريع تسير وفق الخطة","On Track Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${l}</div>
          <div class="kpi-label">${i("مشاريع تحت المراقبة (مخاطر)","At Risk Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#991b1b;">${u}</div>
          <div class="kpi-label">${i("مشاريع متأخرة أو حرجة","Off Track / Delayed")}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th style="width:75px;">${i("كود المشروع","Code")}</th>
            <th>${i("اسم المشروع","Project Name")}</th>
            <th>${i("العميل / المالك","Client / Owner")}</th>
            <th>${i("مدير المشروع","Manager")}</th>
            <th style="width:80px;">${i("المرحلة","Lifecycle")}</th>
            <th style="width:80px;">${i("الصحة التشغيلية","Health")}</th>
            <th style="width:85px;">${i("تاريخ البدء","Start Date")}</th>
            <th style="width:85px;">${i("تاريخ التسليم","Due Date")}</th>
            <th style="width:65px;">${i("الإنجاز","Progress %")}</th>
          </tr>
        </thead>
        <tbody>
          ${d}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">${i("ختم الإدارة الهندسية والمكتب الاستشاري","Engineering Management Official Stamp")}</div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${i("مسؤول ضبط المشاريع (PMO)","PMO Lead")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${i("التوقيع والتاريخ","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${i("المدير التنفيذي العام","Executive Director")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${i("المصادقة والاعتماد","Sign & Approval")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${m(t.displayName)} — ${i("تقرير إداري معتمد لمحفظة المشاريع","Official Portfolio Readout")}</div>
        <div>${i("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${m(r)}</div>
      </footer>
    </body>
    </html>
  `,g=window.open("","_blank","width=1200,height=900");g?(g.document.open(),g.document.write(f),g.document.close()):_i(f),x(i("تم تجهيز تقرير المحفظة للطباعة والتصدير PDF.","Portfolio report ready for Print / PDF export.")),j("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:c,type:"portfolio_pdf",count:s}})}).catch(()=>{})}function _i(e){let t=document.getElementById("print-modal-overlay");t||(t=document.createElement("div"),t.id="print-modal-overlay",t.style.position="fixed",t.style.inset="0",t.style.zIndex="1400",t.style.background="rgba(0, 0, 0, 0.75)",t.style.backdropFilter="blur(4px)",t.style.display="flex",t.style.flexDirection="column",t.style.alignItems="center",t.style.justifyContent="center",t.style.padding="15px",document.body.appendChild(t)),t.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${i("معاينة التقرير الرسمي المعتمد (PDF Preview)","Official Approved Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-iframe" style="display:flex;align-items:center;gap:6px;">
            ${w("printer",14)} ${i("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-print-modal">${w("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${m(e)}"></iframe>
      </div>
    </div>
  `,t.style.display="flex";const a=()=>{t.style.display="none",t.innerHTML="",window.removeEventListener("keydown",r)},r=o=>{o.key==="Escape"&&a()};window.addEventListener("keydown",r),document.getElementById("btn-close-print-modal")?.addEventListener("click",a),document.getElementById("btn-print-iframe")?.addEventListener("click",()=>{const o=document.getElementById("print-preview-iframe");o&&o.contentWindow&&(o.contentWindow.focus(),o.contentWindow.print())})}var Sd=Re({TEMPLATE_CATEGORIES:()=>ba,getNextAvailableTemplateCode:()=>Ii,isTemplateCodeReserved:()=>vo,openTemplateModal:()=>Yn,renderTemplates:()=>Xs}),ba=[{id:"architectural",ar:"معماري",en:"Architectural",iconName:"building"},{id:"electrical",ar:"كهرباء — إلكتروميكانيك",en:"Electrical",iconName:"zap"},{id:"plumbing",ar:"سباكة — إلكتروميكانيك",en:"Plumbing",iconName:"droplet"},{id:"hvac",ar:"تكييف — إلكتروميكانيك",en:"HVAC",iconName:"thermometer"},{id:"fire",ar:"حريق — إلكتروميكانيك",en:"Fire Protection",iconName:"flame"},{id:"low_current",ar:"تيار خفيف",en:"Low Current",iconName:"signal"},{id:"sections",ar:"مقاطع",en:"Sections",iconName:"layers"},{id:"detail",ar:"تفصيلي",en:"Detailed",iconName:"search"},{id:"site",ar:"موقع عام",en:"Site Plan",iconName:"globe"},{id:"quantity",ar:"جداول كميات",en:"Quantity Tables",iconName:"chart"},{id:"documents",ar:"وثائق وخطابات",en:"Documents & Letters",iconName:"document"}];function Xs(){const e=V(n.searches?.templates||""),t=[...n.data?.templates||[]].sort((s,p)=>(parseInt(s.code,10)||0)-(parseInt(p.code,10)||0)),a=new Map;ba.forEach(s=>a.set(s.id,0)),t.forEach(s=>{a.set(s.categoryId,(a.get(s.categoryId)||0)+1)});const r=n.templateCategory||"all",o=ba.map(s=>{if(r!=="all"&&r!==s.id)return null;const p=t.filter(l=>l.categoryId!==s.id?!1:e?V(`${l.nameAr} ${l.nameEn} ${l.code} ${l.typeAr} ${l.typeEn}`).includes(e):!0);return p.length?{...s,items:p}:null}).filter(Boolean);return`<div class="page-head">
    <div>
      <p class="eyebrow">${i("مخرجات DARC القياسية","DARC STANDARD DELIVERABLES")}</p>
      <h1>${S("templates")}</h1>
      <p>${S("standardLibrarySub")}</p>
    </div>
    <div class="page-actions">
      <span class="mini-badge badge-pulse" style="padding:7px 12px;font-weight:700;">${t.length} ${S("templatesCount")}</span>
      ${I("manage_templates")?`<button class="btn btn-primary" data-action="new-template" style="margin-${n.lang==="ar"?"right":"left"}:10px">${w("plus",15)} ${i("إضافة قالب","Add Template")}</button>`:""}
    </div>
  </div>
  <div class="view-toolbar">
    <div class="view-toolbar-start">
      <div class="search-box">
        ${w("search",15)}
        <input data-search="templates" value="${m(n.searches?.templates||"")}" placeholder="${S("search")}" />
      </div>
    </div>
  </div>
  <div class="template-layout">
    <aside class="template-sidebar">
      <button class="template-category-tab ${r==="all"?"active":""}" data-action="template-category" data-category="all">
        <span class="category-icon">${w("layers",15)}</span>
        <span>${S("all")}</span>
        <small>${t.length}</small>
      </button>
      ${ba.map(s=>`
        <button class="template-category-tab ${r===s.id?"active":""}" data-action="template-category" data-category="${m(s.id)}">
          <span class="category-icon">${w(s.iconName||"document",16)}</span>
          <span>${m(i(s.ar,s.en))}</span>
          <small>${a.get(s.id)||0}</small>
        </button>
      `).join("")}
    </aside>
    <div>
      ${o.length?o.map(s=>`
        <section class="template-section">
          <div class="template-section-head">
            <span class="category-icon">${w(s.iconName||"document",18)}</span>
            <div>
              <h3>${m(i(s.ar,s.en))}</h3>
              <span>${s.items.length} ${S("templatesCount")}</span>
            </div>
          </div>
          <div class="template-grid">
            ${s.items.map(p=>`
              <article class="template-item" style="position:relative;cursor:${I("manage_templates")?"pointer":"default"};" ${I("manage_templates")?`data-action="edit-template" data-template-id="${m(p.id)}"`:""}>
                <span class="template-number">${m(p.code)}</span>
                <div class="template-copy">
                  <strong>${m(i(p.nameAr,p.nameEn))}</strong>
                  <span>${m(n.lang==="ar"?p.nameEn:p.nameAr)}</span>
                </div>
                ${I("manage_templates")?`<button class="template-action" data-action="edit-template" data-template-id="${m(p.id)}" title="${S("edit")}" style="margin-${n.lang==="ar"?"right":"left"}:auto">${w("edit",14)}</button>`:""}
              </article>
            `).join("")}
          </div>
        </section>
      `).join(""):`
        <section class="panel">
          <div class="empty">
            ${w("layers",18)}
            <span>${S("noTasks")}</span>
          </div>
        </section>
      `}
    </div>
  </div>`}function Ii(e=[]){const t=new Set;for(const r of e)if(r?.code!==void 0&&r?.code!==null){const o=String(r.code).trim();if(/^\d+$/.test(o)){const s=parseInt(o,10);s>0&&t.add(s)}}let a=1;for(;t.has(a);)a++;return a<10?`0${a}`:`${a}`}function vo(e,t=null,a=[]){if(!e||typeof e!="string")return!1;const r=e.trim().toLowerCase();if(!r)return!1;const o=/^\d+$/.test(r)?parseInt(r,10):null;return a.some(s=>{if(!s||t&&s.id===t||s.code===void 0||s.code===null)return!1;const p=String(s.code).trim().toLowerCase();return p?!!(p===r||o!==null&&/^\d+$/.test(p)&&o===parseInt(p,10)):!1})}function Yn(e=null){if(!I("manage_templates"))return x(i("ليس لديك صلاحية تنفيذ هذا الإجراء.","You do not have permission to perform this action."),!0);const t=ba.map(s=>`<option value="${m(s.id)}" ${e?.categoryId===s.id?"selected":""}>${m(i(s.ar,s.en))}</option>`).join(""),a=!!(e&&e.id),r=a?"":Ii(n.data?.templates||[]),o=`<form id="template-form" data-template-id="${m(e?.id||"")}">
    <div class="form-grid">
      <div class="field full">
        <label>${S("nameAr")}</label>
        <input name="nameAr" value="${m(e?.nameAr||"")}" required />
      </div>
      ${a?`
      <div class="field">
        <label>${i("الكود","Code")} <span style="font-size:11px;font-weight:normal;color:var(--ink-soft);">${i("(فريد ولا يتكرر)","(Unique, no duplicates)")}</span></label>
        <input name="code" value="${m(e?.code||"")}" placeholder="e.g. 01" required />
      </div>
      `:`
      <div class="field" style="background:var(--surface-soft);padding:10px 14px;border-radius:8px;border:1px dashed var(--line);display:flex;align-items:center;justify-content:space-between;">
        <div>
          <span style="font-size:12px;font-weight:600;color:var(--ink);display:block;">${i("الكود التلقائي","Auto-assigned Code")}</span>
          <span style="font-size:11px;color:var(--ink-soft);">${i("يتم تعيينه تلقائياً ابتداءً من 1","Assigned automatically starting from 1")}</span>
        </div>
        <span class="badge" style="font-size:14px;font-weight:700;background:rgba(20,184,166,0.12);color:var(--brand-teal);padding:4px 10px;border-radius:6px;">#${m(r)}</span>
      </div>
      `}
      <div class="field">
        <label>${i("التصنيف","Category")}</label>
        <select name="categoryId" required>${t}</select>
      </div>
      <div class="field">
        <label>${i("النوع","Type")}</label>
        <input name="typeAr" value="${m(e?.typeAr||"مخطط")}" required />
      </div>
      <div class="field">
        <label>${i("الوزن الافتراضي","Default Weight")}</label>
        <input name="defaultWeight" type="number" min="1" value="${e?.defaultWeight||1}" required />
      </div>
      <div class="field">
        <label>${i("المدة الافتراضية (أيام)","Default Duration (Days)")}</label>
        <input name="defaultDuration" type="number" min="1" value="${e?.defaultDuration||5}" required />
      </div>
    </div>
    <div class="modal-actions" style="display:flex;justify-content:space-between;width:100%">
      ${a?`<button type="button" class="btn btn-ghost" data-action="delete-template" data-template-id="${m(e.id)}" style="color:var(--red)">${w("trash",14)} ${S("delete")}</button>`:"<div></div>"}
      <div style="display:flex;gap:10px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${S("cancel")}</button>
        <button type="submit" class="btn btn-primary">${w("check",14)} ${S(a?"save":"create")}</button>
      </div>
    </div>
  </form>`;document.getElementById("modal-root").innerHTML=tt(a?i("تعديل قالب","Edit Template"):i("إضافة قالب جديد","Add New Template"),i("القوالب تساعد الفريق على إدراج المهام بسرعة وبمعايير ثابتة.","Templates help the team insert tasks quickly with standard criteria."),o,"template")}var Qs=typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform),Zn=Qs?"⌘K":"Ctrl+K",qe=0,_e=[];function wo(){const e=document.getElementById("omnisearch-modal");e&&e.remove(),document.body.style.overflow="hidden";const t=i(`ابحث في المشاريع، المهام، والأعضاء... (${Zn})`,`Search projects, tasks, team... (${Zn})`),a=`
    <div id="omnisearch-modal" class="omnisearch-backdrop">
      <div class="omnisearch-box">
        <div class="omnisearch-input-wrap">
          <span style="color:var(--teal);display:flex;">${w("search",18)}</span>
          <input 
            id="omnisearch-input" 
            type="text" 
            autocomplete="off" 
            placeholder="${m(t)}" 
          />
          <button class="btn btn-ghost btn-sm" data-action="close-omnisearch" style="padding:4px 8px;">
            <kbd class="shortcut-kbd">ESC</kbd>
          </button>
        </div>
        <div id="omnisearch-results-container" class="omnisearch-results">
          ${Xi("")}
        </div>
        <div class="omnisearch-foot">
          <div class="omni-shortcuts-hint">
            <span><kbd class="shortcut-kbd">↑</kbd> <kbd class="shortcut-kbd">↓</kbd> ${i("للتنقل","to navigate")}</span>
            <span><kbd class="shortcut-kbd">↵</kbd> ${i("للاختيار","to select")}</span>
            <span><kbd class="shortcut-kbd">ESC</kbd> ${i("للإغلاق","to close")}</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-action="open-cheatsheet" style="font-size:11px;padding:2px 6px;">
            ${w("sparkles",12)} ${i("دليل الاختصارات (?)","Shortcuts (?)")}
          </button>
        </div>
      </div>
    </div>
  `;document.body.insertAdjacentHTML("beforeend",a);const r=document.getElementById("omnisearch-modal");r&&r.addEventListener("click",s=>{s.target===r&&Et()});const o=document.getElementById("omnisearch-input");if(o){o.addEventListener("focus",()=>{o.placeholder=""}),o.addEventListener("blur",()=>{o.value||(o.placeholder=t)}),o.focus();let s=null;o.addEventListener("input",p=>{qe=0,s&&cancelAnimationFrame(s);const l=p.target.value;s=requestAnimationFrame(()=>{const u=document.getElementById("omnisearch-results-container");u&&(u.innerHTML=Xi(l))})}),o.addEventListener("keydown",ed)}}function Et(){const e=document.getElementById("omnisearch-modal");e&&e.remove(),document.querySelector(".modal-backdrop")||(document.body.style.overflow="")}function ed(e){e.key==="ArrowDown"?(e.preventDefault(),_e.length>0&&(qe=(qe+1)%_e.length,Zi())):e.key==="ArrowUp"?(e.preventDefault(),_e.length>0&&(qe=(qe-1+_e.length)%_e.length,Zi())):e.key==="Enter"?(e.preventDefault(),_e[qe]&&xo(_e[qe])):e.key==="Escape"&&Et()}function Zi(){document.querySelectorAll(".omni-item").forEach((e,t)=>{e.classList.toggle("selected",t===qe),t===qe&&e.scrollIntoView({block:"nearest"})})}function xo(e){if(Et(),e.type==="action")if(e.id==="new-task"){const t=(n.data?.projects||[]).find(a=>a.id===(n.activeProjectId||n.lastActiveProjectId))||(n.data?.projects||[])[0];je(null,null,e.targetProjectId||t?.id)}else e.id==="new-project"?Ea():e.id==="cheatsheet"?Di():e.id==="show-notifications"&&Ue();else if(e.type==="project")n.projectTab="tasks",n.lastActiveProjectId=e.id,he("project-detail",e.id);else if(e.type==="task"){const t=n.data?.tasks?.find(a=>a.id===e.id);t&&je(t)}else if(e.type==="user"){const t=n.data?.users?.find(a=>a.id===e.id);t&&typeof window.openUserModal=="function"&&window.openUserModal(t)}}function Xi(e){const t=V(e),a=[],r=(n.data?.projects||[]).find(l=>l.id===(n.activeProjectId||n.lastActiveProjectId))||(n.data?.projects||[])[0],o=r?i(r.nameAr,r.nameEn):"",s=[];(I("create_tasks")||P())&&s.push({type:"action",id:"new-task",targetProjectId:r?.id,title:i("إضافة مهمة جديدة","Create new task"),sub:r?i(`في مشروع: ${o}`,`In project: ${o}`):i("إجراء سريع","Quick action"),icon:"plus",keywords:"new task مهمة إضافة عمل جديد"}),(I("create_projects")||P())&&s.push({type:"action",id:"new-project",title:i("إنشاء مشروع جديد","Create new project"),sub:i("إجراء سريع","Quick action"),icon:"building",keywords:"new project مشروع إنشاء جديد"}),s.push({type:"action",id:"cheatsheet",title:i("عرض دليل اختصارات لوحة المفاتيح","View keyboard shortcuts guide"),sub:i("مساعدة","Help"),icon:"sparkles",keywords:"shortcuts اختصارات كيبورد مساعدة"}),s.push({type:"action",id:"show-notifications",title:i("مركز التنبيهات والإشعارات","Notifications Center"),sub:i("عرض الإشعارات والتنبيهات الحديثة","View recent notifications & alerts"),icon:"bell",keywords:"notifications alerts إشعارات تنبيهات رنين تنبيه"});for(const l of s)(!t||V(l.keywords).includes(t)||V(l.title).includes(t))&&a.push(l);if(a.length<20&&(I("view_projects")||P())){const l=n.data?.projects||[];for(const u of l){if(a.length>=20)break;const d=V(`${u.nameAr||""} ${u.nameEn||""} ${u.code||""} ${u.clientAr||""} ${u.clientEn||""}`);if((!t||d.includes(t))&&(a.push({type:"project",id:u.id,title:i(u.nameAr,u.nameEn),sub:`${u.code} · ${i(u.clientAr,u.clientEn)||""}`,badge:`${Number(u.progress)||0}%`,icon:"building"}),!t&&a.length>=5))break}}if(a.length<20&&W("tasks")){const l=n.data?.tasks||[];for(const u of l){if(a.length>=20)break;const d=V(`${u.titleAr||""} ${u.titleEn||""} ${u.categoryAr||""} ${u.categoryEn||""}`);if((!t||d.includes(t))&&(a.push({type:"task",id:u.id,title:i(u.titleAr,u.titleEn),sub:u.dueDate?`${be(u.dueDate)}`:i(u.categoryAr,u.categoryEn)||"",badge:`${Number(u.progress)||0}%`,icon:"checklist"}),!t&&a.length>=10))break}}if(a.length<20&&(P()||I("manage_users"))){const l=n.data?.users||[];for(const u of l){if(a.length>=20)break;const d=V(`${u.name||""} ${u.nameEn||""} ${u.email||""} ${u.jobTitleAr||""}`);if((!t||d.includes(t))&&(a.push({type:"user",id:u.id,title:i(u.name,u.nameEn||u.name),sub:u.email||"",badge:ct(u),icon:"user"}),!t&&a.length>=15))break}}if(_e=a.slice(0,15),!_e.length)return`
      <div class="empty" style="padding:30px 10px;text-align:center;">
        <span style="color:var(--muted);display:block;margin-bottom:6px;">${w("search",24)}</span>
        <strong style="color:var(--ink);">${i("لا توجد نتائج مطابقة","No matching results")}</strong>
        <p style="color:var(--muted);font-size:12px;margin:4px 0 0;">${i("جرب البحث بكلمات أخرى أو رمز المشروع.","Try different keywords or project code.")}</p>
      </div>
    `;let p="";return _e.map((l,u)=>{let d="";const c=l.type==="action"?i("إجراءات سريعة","Quick Actions"):l.type==="project"?i("المشاريع","Projects"):l.type==="task"?i("المهام والمخرجات","Tasks & Deliverables"):i("فريق العمل","Team");return c!==p&&(p=c,d=`<div class="omni-group-title">${c}</div>`),`
      ${d}
      <div class="omni-item ${u===qe?"selected":""}" data-omni-index="${u}" onclick="window.__selectOmniItem(${u})">
        <div class="omni-item-left">
          <span style="color:var(--teal);display:flex;">${w(l.icon,15)}</span>
          <div style="display:flex;flex-direction:column;line-height:1.2;">
            <strong style="font-size:13px;">${m(l.title)}</strong>
            ${l.sub?`<span style="font-size:11px;color:var(--muted);">${m(l.sub)}</span>`:""}
          </div>
        </div>
        ${l.badge?`<span class="omni-badge">${m(l.badge)}</span>`:""}
      </div>
    `}).join("")}typeof window<"u"&&(window.__selectOmniItem=e=>{_e[e]&&xo(_e[e])});function Di(){Et();const e=`
    <div style="padding:4px 0;">
      <p style="color:var(--ink-soft);font-size:13px;margin:0 0 16px 0;">${i("استخدم هذه الاختصارات لزيادة سرعة عملك وإدارة المهام باحترافية كاملة بدون لمس الفأرة:","Use these shortcuts to navigate the workspace and manage tasks at full speed without a mouse:")}</p>
      
      <!-- القسم الأول: التنقل العام والإجراءات السريعة -->
      <div class="cheatsheet-section" style="margin-top:0;">
        <div class="cheatsheet-section-title">
          <span style="display:flex;color:var(--teal);">${w("search",14)}</span>
          <span>${i("التنقل العام والإجراءات السريعة","General & Navigation")}</span>
        </div>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${i("البحث الشامل والأوامر السريعة","Omnisearch & Quick Commands")}</span>
            <kbd class="shortcut-kbd">${Zn}</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("مركز الإشعارات (فتح / إغلاق)","Notifications (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">B</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("إضافة مهمة سريعة (فتح / إغلاق)","Quick New Task (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">N</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("إنشاء مشروع جديد (فتح / إغلاق)","New Project (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">P</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("دليل الاختصارات (فتح / إغلاق)","Shortcuts Guide (Toggle)")}</span>
            <kbd class="shortcut-kbd">? / ؟</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("إغلاق أي نافذة منبثقة أو بحث","Close modal or search")}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("التنقل بين نتائج البحث والقوائم","Navigate search & lists")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${i("تأكيد واختيار العنصر","Confirm & select item")}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
        </div>
      </div>

      <!-- القسم الثاني: لوحة المهام وإعادة الترتيب بالكيبورد -->
      <div class="cheatsheet-section">
        <div class="cheatsheet-section-title" style="display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="display:flex;color:var(--teal);">${w("grid",14)}</span>
            <span>${i("لوحة المهام والسحب والإفلات بالكيبورد","Kanban Board & Keyboard Drag-and-Drop")}</span>
          </div>
        </div>
        <p style="font-size:11px;color:var(--muted);margin:0 0 10px 0;">
          ${i("حدد أي كرت مهمة عبر مفتاح Tab، ثم تحكم به بالكامل فوراً بدون فأرة:","Focus any task card using Tab, then move and drop it without a mouse:")}
        </p>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${i("إمساك الكرت / تحريره في مكانه","Grab card / Release in place")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">Space</kbd>
              <span style="font-size:10px;color:var(--muted);">${i("أو","or")}</span>
              <kbd class="shortcut-kbd">Alt + M</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${i("تحريك لأعلى / لأسفل بالعمود","Move up / down in column")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${i("نقل بين الأعمدة (يمين / يسار)","Move between columns")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">←</kbd>
              <kbd class="shortcut-kbd">→</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${i("تأكيد الإفلات وحفظ الترتيب","Confirm drop & save order")}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${i("إلغاء النقل وإرجاع المهمة","Cancel move & revert")}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
        </div>
      </div>

      <div class="modal-actions" style="margin-top:24px;">
        <button type="button" class="btn btn-primary" data-action="close-modal">${i("فهمت ذلك","Got it")}</button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=tt(i("دليل اختصارات لوحة المفاتيح","Keyboard Shortcuts Guide"),i("طرق سريعة للتنقل وإنجاز العمل وسحب وإفلات المهام بكفاءة عالية","Work faster with productivity hotkeys & accessible task reordering"),e,"cheatsheet","modal-cheatsheet")}function Ad(){window.addEventListener("keydown",e=>{const t=document.activeElement,a=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable),r=e.code==="KeyK"||e.key?.toLowerCase()==="k"||e.key==="ن";if((e.metaKey||e.ctrlKey)&&r){e.preventDefault(),document.getElementById("omnisearch-modal")?Et():wo();return}if((e.key==="?"||e.key==="؟"||e.code==="Slash"&&e.shiftKey)&&!a){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet')?q():Di();return}if((e.code==="KeyN"||e.key?.toLowerCase()==="n"||e.key==="ى")&&!a&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;if(document.querySelector('.modal[data-modal="task"], #task-form'))q();else if(!document.querySelector('.modal:not([data-modal="task"])')){const o=n.view==="project-detail"&&n.activeProjectId?n.activeProjectId:n.data?.projects?.[0]?.id;je(null,null,o)}return}if((e.code==="KeyP"||e.key?.toLowerCase()==="p"||e.key==="ح")&&!a&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="project"], #project-form')?q():document.querySelector('.modal:not([data-modal="project"])')||Ea();return}if((e.code==="KeyB"||e.key?.toLowerCase()==="b"||e.key==="لا")&&!a&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?q():document.querySelector('.modal:not(.modal-notifications):not([data-modal="notifications"])')||Ue();return}if(e.key==="Escape"&&document.getElementById("omnisearch-modal")){e.preventDefault(),Et();return}})}var Ed=Re({getOrCreateFloatingUploadWidget:()=>Do,handleChange:()=>od,handleClick:()=>id,handleInput:()=>rd,handleSubmit:()=>ad,init:()=>Co,matchesTaskFilters:()=>Ia,startLiveSync:()=>$n,updateFloatingUploadWidget:()=>Mt,uploadDirectFiles:()=>Pi,uploadTaskFiles:()=>ji}),Na=()=>ie(()=>import("./feature-settings-NOsUHzwk.js").then(e=>e.t),__vite__mapDeps([0])),Pn=()=>ie(()=>import("./feature-settings-NOsUHzwk.js").then(e=>e.i),__vite__mapDeps([0])),wt=()=>ie(()=>import("./feature-settings-NOsUHzwk.js").then(e=>e.r),__vite__mapDeps([0])),td=()=>ie(()=>import("./feature-settings-NOsUHzwk.js").then(e=>e.n),__vite__mapDeps([0])),Oa=()=>ie(()=>import("./feature-reports-B23JNUmw.js").then(e=>e.t),__vite__mapDeps([0])),Ln=()=>ie(()=>import("./feature-documents-Ds5Jh4sD.js").then(e=>e.n),__vite__mapDeps([0]));function Ci(e){if(!e)return null;const t=String(e).replace(/^#/,""),[a,r]=t.split("?"),o=new URLSearchParams(r||(t.includes("=")?t:""));return a==="activate"||o.has("activate")?{mode:"activate",token:o.get("token")||o.get("activate")||""}:a==="reset-password"||a==="reset"||o.has("reset")?{mode:"reset",token:o.get("token")||o.get("reset")||""}:a==="forgot"?{mode:"forgot",token:""}:a==="login"?{mode:"login",token:""}:null}var M=new Set;function Qi(){if(n.taskFilter="all",n.taskProjectFilter="all",n.taskPriorityFilter="all",n.docTaskFilter="all",n.docProjectFilter="all",n.docDisciplineFilter="all",n.docStatusFilter="all",n.docSortOrder="newest",n.searches={projects:"",tasks:"",templates:"",documents:""},n.calendarDate=null,n._activeDeepLinkTaskId=null,typeof localStorage<"u")try{localStorage.removeItem("darc_calendar_system")}catch{}if(typeof sessionStorage<"u")try{sessionStorage.removeItem("darc_trash_cache")}catch{}}async function Xn(e){if(!e||!/^[a-zA-Z0-9_-]{3,64}$/.test(e))return;n._activeDeepLinkTaskId=e;let t=(n.data?.tasks||[]).find(a=>a.id===e&&!a.deletedAt&&!a.deleted_at);if(!t)try{const a=await j(`/api/tasks/${encodeURIComponent(e)}`);if(a&&a.id)n.data.tasks||(n.data.tasks=[]),n.data.tasks.some(r=>r.id===a.id)||n.data.tasks.push(a),t=a;else{x(i("تعذر العثور على المهمة أو تم نقلها لسلة المهملات.","Task not found or moved to trash."),!0),n._activeDeepLinkTaskId=null;return}}catch(a){x(a?.message||i("تعذر فتح المهمة المطلوبة أو لا تملك صلاحية الوصول إليها.","Could not open linked task or access denied."),!0),n._activeDeepLinkTaskId=null;return}t&&je(t)}async function ad(e){const t=e.target;if(!["project-form","task-form","user-form","role-form","activation-form","task-comment-form","template-form","force-password-form"].includes(t.id)&&!t.dataset.action||(e.preventDefault(),t.dataset.submitting==="true"))return;t.dataset.submitting="true";const a=Object.fromEntries(new FormData(t).entries()),r=t.querySelector('button[type="submit"]');r&&(r.disabled=!0,r.classList.add("is-loading"));try{if(t.id==="activation-form"){if(a.password!==a.passwordConfirm)throw new Error(i("كلمتا المرور غير متطابقتين.","Passwords do not match."));delete a.passwordConfirm,await j("/api/auth/activate",{method:"POST",body:JSON.stringify(a)});try{await xe()}catch{}if(ke(),We(!0),window.history.replaceState({},"",window.location.pathname),Ut(),await se(),n.data?.user?.customFields?.calendarSystem){n.calendarSystem=n.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",n.calendarSystem)}catch{}}H(),Ze(),$n();return}if(t.id==="project-form"){a.startDate||(a.startDate=null),a.dueDate||(a.dueDate=null),a.managerId||(a.managerId=null);let o=[];try{a.memberIds&&(o=JSON.parse(a.memberIds))}catch{}a.managerId&&!o.includes(a.managerId)&&o.push(a.managerId),a.memberIds=o;const s=!!t.dataset.projectId,p=await j(s?`/api/projects/${t.dataset.projectId}`:"/api/projects",{method:s?"PATCH":"POST",body:JSON.stringify(a)}),l=s?(n.data.projects||[]).find(d=>d.id===(p?.project?.id||t.dataset.projectId)):null,u={...p?.project||{},id:p?.project?.id||t.dataset.projectId||`prj_${Date.now()}`,nameAr:a.nameAr,nameEn:p?.project?.nameEn||a.nameEn||l?.nameEn||a.nameAr,code:p?.project?.code||a.code,clientAr:a.clientAr,clientEn:a.clientEn||a.clientAr,managerId:a.managerId,priority:a.priority||"medium",lifecycle:a.lifecycle||"active",startDate:a.startDate,dueDate:a.dueDate,descriptionAr:a.descriptionAr,health:p?.project?.health||"on_track",progress:p?.project?.progress!==void 0?p.project.progress:0,memberIds:p?.project?.memberIds&&p.project.memberIds.length?p.project.memberIds:a.memberIds};if(n.data.projects||(n.data.projects=[]),s){const d=n.data.projects.findIndex(c=>c.id===(p?.project?.id||t.dataset.projectId));d!==-1&&(n.data.projects[d]={...n.data.projects[d],...u})}else{const d=n.data.projects.findIndex(c=>c.id===u.id);d!==-1?n.data.projects[d]={...n.data.projects[d],...u}:n.data.projects.unshift(u)}q(),C(),x(i("تم حفظ المشروع.","Project saved."));return}if(t.id==="task-form"){const o=t.dataset.taskId;a.remindAt,delete a.remindAt,a.templateId=a.templateId||null,a.typeAr=a.typeAr||(a.templateId?"مخطط":null),a.typeEn=a.typeEn||(a.templateId?"Drawing":null),a.startDate||(a.startDate=null),a.dueDate||(a.dueDate=null),a.assigneeId||(a.assigneeId=null),a.reviewerId||(a.reviewerId=null);let s=[];try{s=JSON.parse(a.additionalAssignees||"[]")}catch{s=[...t.querySelectorAll('select[name="additionalAssignees"] option:checked')].map(g=>g.value)}let p=[];try{p=JSON.parse(a.externalAssignees||"[]")}catch{const g=String(a.externalAssignees||"").trim();p=g?g.split(/[,،]+/).map(y=>y.trim()).filter(Boolean):[]}let l=[];try{l=JSON.parse(a.remindersJson||"[]")}catch{l=[]}let u=[];try{u=JSON.parse(a.deletedReminderIdsJson||"[]")}catch{u=[]}if(delete a.additionalAssignees,delete a.externalAssignees,delete a.remindersJson,delete a.deletedReminderIdsJson,delete a.dependencies,delete a.weight,delete a.progress,a.customFields={additional_assignees:s,external_assignees:p},!a.projectId){const f=(n.data?.projects||[]).find(g=>!g.deletedAt&&!g.deleted_at);a.projectId=n.activeProjectId||f?.id}const d=!!o;if(d){const f=(n.data?.tasks||[]).find(g=>g.id===o);f?.updatedAt&&(a.expectedUpdatedAt=f.updatedAt)}let c;try{c=await j(d?`/api/tasks/${encodeURIComponent(o)}`:"/api/tasks",{method:d?"PATCH":"POST",body:JSON.stringify(a)})}catch(f){if(f.status===409||f.code==="CONCURRENT_MODIFICATION_CONFLICT"||f.message&&f.message.includes("تعارض")){await ye(!0),x(f.message||i("تم تعديل هذه المهمة من قبل مستخدم آخر، يرجى إعادة المحاولة.","Task was modified concurrently. Please review and try again."),!0);return}throw f}if(c.task){if(n.data.tasks||(n.data.tasks=[]),d){const g=n.data.tasks.findIndex(y=>y.id===c.task.id);g!==-1&&(n.data.tasks[g]={...n.data.tasks[g],...c.task})}else{const g=n.data.tasks.findIndex(y=>y.id===c.task.id);g!==-1?n.data.tasks[g]={...n.data.tasks[g],...c.task}:n.data.tasks.unshift(c.task),n.view==="tasks"&&(n.taskProjectFilter!=="all"&&n.taskProjectFilter!==c.task.projectId&&(n.taskProjectFilter=c.task.projectId),n.taskFilter==="mine"&&c.task.assigneeId!==n.data.user?.id&&(n.taskFilter="all"))}let f=0;if(Array.isArray(u)&&u.length>0){for(const g of u)if(!(!g||String(g).startsWith("rem_temp_")))try{await j(`/api/reminders/${encodeURIComponent(g)}`,{method:"DELETE"}),Array.isArray(n.data.reminders)&&(n.data.reminders=n.data.reminders.filter(y=>y.id!==g))}catch(y){f++,console.warn("[Reminder delete sync]",y)}}if(Array.isArray(l)&&l.length>0){Array.isArray(n.data.reminders)||(n.data.reminders=[]);for(const g of l)if(!g.id||String(g.id).startsWith("rem_temp_")){const y=g.remindAt?new Date(g.remindAt):null;if(!y||isNaN(y.getTime()))continue;try{const h=await j("/api/reminders",{method:"POST",body:JSON.stringify({taskId:c.task.id,remindAt:y.toISOString(),noteAr:g.noteAr||a.titleAr||"تذكير لمتابعة المهمة"})}),b=h?.reminder||h?.data||(h?.id?h:null);b&&b.id&&!n.data.reminders.some(v=>v.id===b.id)&&n.data.reminders.push(b)}catch(h){f++,console.warn("[Reminder create sync]",h)}}}f>0&&x(i("تم حفظ المهمة، لكن تعذر مزامنة بعض التذكيرات.","Task saved, but some reminders failed to sync."),!0)}n._activeDeepLinkTaskId=null,delete t.dataset.dirty,q(),c.task&&(typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(c.task.id),typeof window.notifyStateMutation=="function"&&window.notifyStateMutation({table:"tasks",action:d?"UPDATE":"INSERT",record:c.task})),C(),x(i("تم حفظ المهمة بنجاح.","Task saved successfully."));return}if(t.id==="task-comment-form"){const o=t.dataset.taskId;if(!o)return;const s=await j(`/api/tasks/${encodeURIComponent(o)}/comments`,{method:"POST",body:JSON.stringify(a)});t.reset(),s.comment&&(n.data.comments||(n.data.comments=[]),n.data.comments.some(u=>u.id===s.comment.id)||n.data.comments.push(s.comment));const p=(n.data.tasks||[]).find(u=>u.id===o)||{id:o},l=document.getElementById("task-comments-list");l&&(l.innerHTML=Jt(p),l.scrollTop=l.scrollHeight),dn(o);return}if(t.id==="force-password-form"){if(!P()&&!I("manage_users"))throw new Error(i("غير مصرح لك بتعيين كلمة مرور للمستخدمين.","Permission denied to set user password."));const o=t.dataset.userId,s=t.dataset.isPending==="true";await j(`/api/users/${o}/force-password`,{method:"POST",body:JSON.stringify(a)});const p=n.data.users.find(l=>l.id===o);p&&(p.status="active"),q(),C(),x(s?i("تم تفعيل الحساب بنجاح.","Account activated successfully."):i("تم تغيير كلمة المرور وطرد المستخدم بنجاح.","Password changed and user kicked successfully.")),r&&(r.disabled=!1);return}if(t.id==="user-form"){const o=t.dataset.userId,s=!!o;if(!s&&!P()&&!I("manage_users"))throw new Error(i("غير مصرح لك بإضافة مستخدمين جدد.","Permission denied to create new users."));if(s&&!P()&&!I("manage_users")&&!I("manage_existing_account_permissions"))throw new Error(i("غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.","Permission denied to edit user accounts or permissions."));const p=await j(s?`/api/users/${o}`:"/api/users",{method:s?"PATCH":"POST",body:JSON.stringify(a)});if(p.user)if(n.data.users||(n.data.users=[]),s){const l=n.data.users.findIndex(u=>u.id===p.user.id);l!==-1&&(n.data.users[l]={...n.data.users[l],...p.user})}else n.data.users.unshift(p.user);q(),C(),x(i("تم حفظ حساب العضو.","Member account saved."));return}if(t.id==="role-form"){if(!P()&&!I("manage_roles"))throw new Error(i("غير مصرح لك بإدارة وتعديل الأدوار.","Permission denied to manage roles."));const o=t.dataset.roleId,s=[...t.querySelectorAll('input[name="permissions"]:checked')].map(u=>u.value),p=!!o,l=await j(p?`/api/roles/${o}`:"/api/roles",{method:p?"PATCH":"POST",body:JSON.stringify({...a,permissions:s})});if(l.role)if(n.data.roles||(n.data.roles=[]),p){const u=n.data.roles.findIndex(d=>d.id===l.role.id);u!==-1&&(n.data.roles[u]={...n.data.roles[u],...l.role})}else n.data.roles.push(l.role);q(),C(),x(i("تم حفظ الدور بنجاح.","Role saved."));return}if(t.id==="template-form"){const o=t.dataset.templateId,s=!!o;if(!s)a.code=Ii(n.data?.templates||[]);else{const d=(a.code||"").trim();if(!d)throw new Error(i("الرمز / الكود مطلوب","Template code is required"));if(vo(d,o,n.data?.templates||[])){const c=t.querySelector('input[name="code"]');throw c&&(c.focus(),c.classList.add("input-error")),new Error(i("الرمز / الكود محجوز من قبل","This code is already reserved by another template"))}a.code=d}const p=await j(s?`/api/templates/${o}`:"/api/templates",{method:s?"PATCH":"POST",body:JSON.stringify(a)}),l=s?(n.data.templates||[]).find(d=>d.id===(p.template?.id||o)):null,u=p.template||{id:o||`tpl_${Date.now()}`,nameAr:a.nameAr,nameEn:a.nameEn||l?.nameEn||a.nameAr,code:a.code,categoryId:a.categoryId,typeAr:a.typeAr,typeEn:a.typeEn||l?.typeEn||a.typeAr,defaultWeight:Number(a.defaultWeight)||1,defaultDuration:Number(a.defaultDuration)||5};if(n.data.templates||(n.data.templates=[]),s){const d=n.data.templates.findIndex(c=>c.id===(p.template?.id||o));d!==-1&&(n.data.templates[d]={...n.data.templates[d],...u})}else n.data.templates.push(u);q(),C(),x(i("تم حفظ القالب بنجاح.","Template saved."));return}if(t.dataset.action==="update-profile"){if(a.calendarSystem){n.calendarSystem=a.calendarSystem;try{localStorage.setItem("darc_calendar_system",a.calendarSystem)}catch{}}const o=await j("/api/users/me",{method:"PATCH",body:JSON.stringify(a)});if(o.user){n.data.user={...n.data.user,...o.user};const s=(n.data.users||[]).findIndex(p=>p.id===n.data.user.id);s!==-1&&(n.data.users[s]={...n.data.users[s],...o.user})}C(),x(i("تم حفظ وتحديث الملف الشخصي بنجاح.","Profile updated successfully.")),r&&(r.disabled=!1);return}if(t.dataset.action==="update-company"){if(!P()&&!I("manage_settings"))throw new Error(i("غير مصرح لك بتحديث إعدادات الشركة.","Permission denied to update company settings."));const o=await j("/api/company",{method:"PATCH",body:JSON.stringify(a)});o.company&&(n.data.company={...n.data.company,...o.company}),C(),x(i("تم تحديث بيانات الشركة.","Company data updated.")),r&&(r.disabled=!1);return}if(t.dataset.action==="update-whatsapp"){if(!P()&&!I("manage_settings"))throw new Error(i("غير مصرح لك بتحديث إعدادات التنبيهات.","Permission denied to update alert settings."));const o={enabled:t.querySelector('input[name="enabled"]')?.checked||!1,provider:a.provider||"evolution",instanceName:a.instanceName||"darc-workspace",serverUrl:a.serverUrl||"",apiKey:a.apiKey||"",recipient:a.recipient||"",notifyOnBlocked:t.querySelector('input[name="notifyOnBlocked"]')?.checked||!1,notifyOnApproval:t.querySelector('input[name="notifyOnApproval"]')?.checked||!1,notifyOnDrawing:t.querySelector('input[name="notifyOnDrawing"]')?.checked||!1,notifyOnCollectiveMention:t.querySelector('input[name="notifyOnCollectiveMention"]')?.checked!==!1,sendGroupBroadcast:t.querySelector('input[name="sendGroupBroadcast"]')?.checked||!1},s=await j("/api/whatsapp/config",{method:"POST",body:JSON.stringify({config:o})});s.config&&(n.data.company||(n.data.company={}),n.data.company.customFields||(n.data.company.customFields={}),n.data.company.customFields.whatsapp=s.config,n.data.company.custom_fields&&(n.data.company.custom_fields.whatsapp=s.config)),x(i("تم حفظ إعدادات تنبيهات واتساب بنجاح","WhatsApp alert settings saved successfully")),C(),r&&(r.disabled=!1);return}if(t.dataset.action==="change-password"){if(a.newPassword.length<10)throw new Error(i("كلمة المرور يجب أن تكون 10 أحرف على الأقل.","Password must be at least 10 characters."));await j("/api/auth/change-password",{method:"POST",body:JSON.stringify(a)}),t.reset(),x(i("تم تغيير كلمة المرور بنجاح. تم تسجيل الخروج من باقي الأجهزة.","Password changed successfully. Signed out of other devices.")),r&&(r.disabled=!1);return}}catch(o){t.id==="activation-form"?Ca(a.token,o.message):x(o.message,!0)}finally{delete t.dataset.submitting,r&&(r.disabled=!1,r.classList.remove("is-loading"))}}var ko=new Set(["task-library-search","primary-assignee-search","assignee-combobox-search","new-reminder-datetime","new-reminder-note"]);function Fe(e=document.getElementById("task-form")){e&&e.dataset.readonly!=="true"&&(e.dataset.dirty="true")}function Qn(){if(typeof document>"u")return!0;const e=document.getElementById("task-form");if(!e||e.dataset.readonly==="true"||e.dataset.dirty!=="true")return!0;const t=window.confirm(i("لديك تغييرات غير محفوظة في هذه المهمة. هل تريد إغلاق النافذة وتجاهل التعديلات؟","You have unsaved task changes. Discard changes and close?"));return t&&delete e.dataset.dirty,t}function dn(e){if(typeof document>"u"||!e)return;const t=(n.data?.documents||[]).filter(l=>(l.taskId===e||l.task_id===e)&&!l.deletedAt&&!l.deleted_at).length,a=(n.data?.comments||[]).filter(l=>(l.taskId===e||l.task_id===e)&&!l.deletedAt&&!l.deleted_at).length,r=document.getElementById("task-tab-files-count"),o=document.getElementById("task-tab-comments-count"),s=document.querySelector(".task-documents-section .task-side-count"),p=document.querySelector(".task-comments-section .task-side-count");r&&(r.textContent=`(${t})`),s&&(s.textContent=`(${t})`),o&&(o.textContent=`(${a})`),p&&(p.textContent=`(${a})`)}function nd(e,t){const a=document.querySelector("#task-auto-progress-badge"),r=document.getElementById("task-header-progress-fill");let o={not_started:0,in_progress:50,review:80,approval:80,done:100}[t];if(o===void 0){const s=e?.dataset?.taskId,p=s?(n.data?.tasks||[]).find(l=>l.id===s):null;o=Number(a?.dataset?.initialProgress??e?.dataset?.initialProgress??p?.progress??0)}o=Math.max(0,Math.min(100,Number(o)||0)),a&&(a.textContent=`(${o}%)`),r&&(r.style.width=`${o}%`)}function $o(e,t){const a=e?.querySelector("#task-status-select");a&&t!==void 0&&(a.value=t),document.querySelectorAll('.task-seg-pill[data-action="task-set-status"]').forEach(r=>{r.classList.toggle("is-active",r.dataset.status===t)}),nd(e,t)}function So(e,t){const a=e?.querySelector("#task-priority-select");a&&t!==void 0&&(a.value=t),document.querySelectorAll('.task-seg-pill[data-action="task-set-priority"]').forEach(r=>{r.classList.toggle("is-active",r.dataset.priority===t)})}function qt(){const e=document.getElementById("task-additional-assignees-input"),t=document.getElementById("task-external-assignees-input");let a=[],r=[];try{a=JSON.parse(e?.value||"[]")}catch{}try{r=JSON.parse(t?.value||"[]")}catch{}return{selectedUserIds:Array.isArray(a)?a:[],selectedExternals:Array.isArray(r)?r:[]}}function kn(e=""){const t=document.getElementById("task-form"),a=document.getElementById("assignee-combobox-dropdown");if(!a||t?.dataset?.readonly==="true")return;const{selectedUserIds:r}=qt(),o=document.getElementById("task-primary-assignee")?.value||"",s=n.data?.users||[];a.innerHTML=Mr(s,r,o,e),a.style.display="block"}function va(e,t,a=!0){const r=document.getElementById("task-form"),o=r?.dataset?.readonly!=="true",s=document.getElementById("task-additional-assignees-input"),p=document.getElementById("task-external-assignees-input"),l=document.getElementById("assignees-chips-container"),u=document.getElementById("assignee-combobox-dropdown"),d=document.getElementById("assignee-combobox-search");s&&(s.value=JSON.stringify(e)),p&&(p.value=JSON.stringify(t)),l&&(e.length===0&&t.length===0?(l.style.display="none",l.innerHTML=""):(l.style.display="flex",l.innerHTML=gi(e,t,o))),u&&u.style.display==="block"&&kn(d?.value||""),a&&Fe(r)}function Ao(e=""){const t=document.getElementById("task-form"),a=document.getElementById("primary-assignee-dropdown"),r=document.getElementById("task-primary-assignee");if(!a||t?.dataset?.readonly==="true"||r?.disabled)return;const o=(n.data?.users||[]).filter(s=>s.status!=="inactive"||r?.value&&s.id===r.value);a.innerHTML=yi(o,r?.value||"",e),a.style.display="block"}function ei(e,t){const a=e?.querySelector("#task-primary-assignee")||document.getElementById("task-primary-assignee");a&&t!==void 0&&(a.value=t||"");const r=document.getElementById("primary-assignee-avatar"),o=document.getElementById("primary-assignee-search"),s=document.getElementById("primary-assignee-dropdown"),p=t?(n.data?.users||[]).find(l=>l.id===t):null;if(r&&(r.innerHTML=p?Y(p,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${w("user",13)}</span>`),o&&(o.value=p?i(p.name,p.nameEn||p.name):""),s&&(s.style.display="none"),t){const{selectedUserIds:l,selectedExternals:u}=qt();if(l.includes(t))va(l.filter(d=>d!==t),u,!1);else{const d=document.getElementById("assignee-combobox-dropdown"),c=document.getElementById("assignee-combobox-search");d&&d.style.display==="block"&&kn(c?.value||"")}}}function Eo(e){const t={today:0,tomorrow:1,"+3d":3,"+7d":7},a=Object.prototype.hasOwnProperty.call(t,e)?t[e]:Number.isFinite(Number(e))?Number(e):null;if(a===null)return"";const r=new Date;return r.setDate(r.getDate()+a),`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,"0")}-${String(r.getDate()).padStart(2,"0")}`}function To(e){document.querySelectorAll("#task-quick-dates .task-quick-chip").forEach(t=>{const a=Eo(t.dataset.dateOffset);t.classList.toggle("is-active",!!e&&a===e)})}function _o(e,t){const a=n.data?.templates||[],r=e?.querySelector("#task-template-select"),o=document.getElementById("task-library-trigger"),s=o?.querySelector(".task-library-trigger-text"),p=document.getElementById("task-library-dropdown"),l=document.getElementById("task-library-options"),u=document.getElementById("task-library-search"),d=a.find(v=>v.id===t)||null;r&&(r.value=d?d.id:""),s&&(s.textContent=d?`${d.code||"STD"} — ${i(d.nameAr,d.nameEn||d.nameAr)}`:i("مهمة مخصصة (بدون قالب)","Custom Task (No Template)")),l&&(l.innerHTML=Da(a,d?.id||"",u?.value||"")),p&&(p.style.display="none"),o&&o.setAttribute("aria-expanded","false");const c=e?.querySelector('input[name="titleAr"]'),f=e?.querySelector('input[name="titleEn"]'),g=e?.querySelector("#task-type-ar"),y=e?.querySelector("#task-type-en"),h=e?.querySelector('textarea[name="descriptionAr"]'),b=document.getElementById("task-header-title");d?(c&&(!c.value||e.dataset.templateSelected==="true")&&(c.value=d.nameAr),f&&(!f.value||e.dataset.templateSelected==="true")&&(f.value=d.nameEn||""),g&&(g.value=d.typeAr||"مخطط"),y&&(y.value=d.typeEn||"Drawing"),h&&(!h.value||e.dataset.templateSelected==="true")&&(h.value=d.descriptionAr||""),e&&(e.dataset.templateSelected="true"),b&&(b.textContent=i(c?.value||d.nameAr,f?.value||d.nameEn||d.nameAr))):(g&&(g.value=""),y&&(y.value=""),e&&delete e.dataset.templateSelected)}function Io(){const e=document.getElementById("assignee-combobox-search"),t=document.getElementById("btn-add-external-quick"),a=document.getElementById("assignee-combobox-dropdown"),r=e?.value?.trim()||"";if(!r)return!1;const{selectedUserIds:o,selectedExternals:s}=qt();return s.includes(r)||va(o,[...s,r],!0),e&&(e.value=""),t&&(t.style.display="none"),a&&(a.style.display="none"),!0}function Te(){typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&Ue()}async function er(){const e="notif_sync_list";if(!M.has(e)){M.add(e);try{const t=await j("/api/notifications",{silent:!0});if(Array.isArray(t?.notifications)&&n.data){const a=n.data.notifications||[],r=t.notifications;(a.length!==r.length||r.some((o,s)=>{const p=a[s];return!p||p.id!==o.id||de(p)!==de(o)}))&&(n.data.notifications=r,Q(),Te(),K(n.data))}}catch{}finally{M.delete(e)}}}async function id(e){const t=document.getElementById("mention-dropdown"),a=document.getElementById("project-menu");t&&!e.target.closest("#mention-dropdown")&&!e.target.closest('[name="content"]')&&(t.style.display="none"),e.target.closest("#btn-add-reminder, .btn-delete-reminder")&&Fe(),a&&!e.target.closest("#project-menu")&&!e.target.closest('[data-action="toggle-project-menu"]')&&(a.style.display="none");const r=document.getElementById("task-library-dropdown"),o=document.getElementById("task-library-trigger");r&&r.style.display!=="none"&&!e.target.closest("#task-library-dropdown")&&!e.target.closest("#task-library-trigger")&&(r.style.display="none",o&&o.setAttribute("aria-expanded","false"));const s=document.getElementById("assignee-combobox-dropdown");s&&s.style.display!=="none"&&!e.target.closest("#assignee-combobox-dropdown")&&!e.target.closest("#assignee-combobox-search")&&!e.target.closest("#btn-add-external-quick")&&(s.style.display="none");const p=document.getElementById("primary-assignee-dropdown");if(p&&p.style.display!=="none"&&!e.target.closest("#primary-assignee-dropdown")&&!e.target.closest("#primary-assignee-combobox")&&(p.style.display="none"),e.target.classList.contains("modal-backdrop")){if(!Qn())return;n._activeDeepLinkTaskId=null,q();return}if(e.target.closest("#task-dropzone")&&e.target.id!=="task-upload-input"){const d=document.getElementById("upload-progress-container");if(!d||d.style.display==="none"){const c=document.getElementById("task-upload-input");c&&c.click()}return}const l=e.target.closest("[data-action], [data-view]");if(!l)return;const u=l.dataset.action;if(u==="test-whatsapp"){const d=l.closest('[data-action="test-whatsapp"]');d&&(d.disabled=!0),x(i("جاري إرسال تنبيه تجريبي للواتساب...","Sending test WhatsApp alert..."));try{const c=document.querySelector('input[name="serverUrl"]')?.value||"",f=document.querySelector('input[name="apiKey"]')?.value||"",g=document.querySelector('input[name="recipient"]')?.value||"",y=document.querySelector('input[name="instanceName"]')?.value||"darc-workspace",h=document.querySelector('select[name="provider"]')?.value||"evolution",b=await j("/api/whatsapp/test",{method:"POST",body:JSON.stringify({config:{serverUrl:c,apiKey:f,recipient:g,instanceName:y,provider:h}})});x(b.message||i("تم إرسال الرسالة بنجاح!","Test message sent successfully!"))}catch(c){x(c.message||i("فشل إرسال رسالة الاختبار، تحقق من صحة البيانات.","Failed to send test alert."),!0)}finally{d&&(d.disabled=!1)}return}if(l.classList.contains("menu-item")){const d=l.closest(".dropdown-menu");d&&(d.style.display="none")}if(l.dataset.view){he(l.dataset.view,l.dataset.projectId||void 0);return}if(u==="retry-view"){he(l.dataset.view||n.view);return}if(u==="trigger-avatar-upload"){const d=document.getElementById("user-avatar-file-input");d&&d.click();return}if(u==="trigger-company-logo-upload"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بتغيير شعار الشركة.","Permission denied to change company logo."),!0);return}const d=document.getElementById("company-logo-file-input");d&&d.click();return}if(u==="toggle-theme"){n.theme=n.theme==="dark"?"light":"dark",Ht({theme:n.theme}),document.documentElement.dataset.theme=n.theme,document.querySelectorAll('[data-action="toggle-theme"]').forEach(d=>{d.innerHTML=w(n.theme==="dark"?"sun":"moon",18)});return}if(u==="toggle-lang"){if(n.lang=n.lang==="ar"?"en":"ar",Ht({lang:n.lang}),document.documentElement.lang=n.lang,document.documentElement.dir=n.lang==="ar"?"rtl":"ltr",document.body.classList.toggle("is-ltr",n.lang==="en"),n.data?.user||Ve())H();else{const d=Ci(window.location.hash);if(d?.mode==="activate")Ca(d.token);else if(d?.mode==="reset")Xt(d.token);else{const c=document.getElementById("login-email")?.value||"",f=document.getElementById("login-password")?.value||"",g=!!document.getElementById("forgot-form");if(fe("",g?"forgot":"login"),c){const y=document.getElementById("login-email");y&&(y.value=c)}if(f){const y=document.getElementById("login-password");y&&(y.value=f)}}}return}if(u==="quick-fill-login"){const d=l.closest('[data-action="quick-fill-login"]'),c=document.getElementById("login-email"),f=document.getElementById("login-password"),g=d?.dataset?.email||"demo@darc-design.bond",y=d?.dataset?.pass||"demo123456";if(c&&(c.value=g,c.dispatchEvent(new Event("input",{bubbles:!0})),c.dispatchEvent(new Event("change",{bubbles:!0}))),f&&(f.value=y,f.dispatchEvent(new Event("input",{bubbles:!0})),f.dispatchEvent(new Event("change",{bubbles:!0}))),d?.dataset?.autosubmit==="true"){const h=document.getElementById("login-form");h&&(typeof h.requestSubmit=="function"?h.requestSubmit():h.dispatchEvent(new Event("submit",{cancelable:!0,bubbles:!0})))}return}if(u==="goto-forgot"){e.preventDefault(),typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#forgot"),fe("","forgot");return}if(u==="goto-login"){e.preventDefault(),typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#login"),fe();return}if(u==="toggle-password-visibility"){e.preventDefault();const d=l.closest('[data-action="toggle-password-visibility"]'),c=d?.dataset.target;if(c){const f=document.getElementById(c);if(f){const g=f.type==="password";f.type=g?"text":"password",d.innerHTML=g?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'}}return}if(u==="reset-demo-sandbox"){try{x(i("جاري إعادة ضبط بيانات العرض التجريبي...","Resetting demo sandbox..."),!1);const d=await j("/api/demo/reset",{method:"POST"});d&&d.data&&(n.data=d.data,K(d.data),H(),x(i("تمت إعادة ضبط البيانات بنجاح","Demo data reset successfully"),!1))}catch(d){x(d.message,!0)}return}if(u==="toggle-sidebar"){n.sidebarOpen=!n.sidebarOpen,document.querySelector(".sidebar")?.classList.toggle("open",n.sidebarOpen),document.querySelector(".sidebar-backdrop")?.classList.toggle("visible",n.sidebarOpen);return}if(u==="logout"){typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("logout");let d=!1;try{await j("/api/auth/logout",{method:"POST"}),d=!0}catch{}d?sn():Gi("logout"),We(!1),ue.clear(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{await xe()}catch{try{localStorage.removeItem("darc_offline_bootstrap"),localStorage.removeItem("darc_offline_mutations_queue"),localStorage.removeItem("darc_offline_queue")}catch{}}ke(),Xa(),Qi(),n._adminPasskeys=null,n._adminPasskeysLoading=!1,n._requirePasskey2fa=!1,n.data=null,n.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),fe();return}if(u==="register-admin-passkey"){if(!P()||re())return;const d=typeof navigator<"u"&&/Mac|iPhone|iPad/i.test(navigator.userAgent||"")?"Apple Passkey":"Device Passkey";try{const c=await Hs(d);c?.passkey&&(n._adminPasskeys=[...n._adminPasskeys||[],c.passkey],C(),x(i("تم تسجيل Apple Passkey بنجاح.","Apple Passkey registered successfully.")))}catch(c){x(c?.message||i("فشل تسجيل Apple Passkey.","Failed to register Apple Passkey."),!0)}return}if(u==="delete-admin-passkey"){if(!P()||re())return;const d=l.dataset.credId;if(!d)return;try{const c=await j(`/api/auth/passkeys/${encodeURIComponent(d)}`,{method:"DELETE"});n._adminPasskeys=(n._adminPasskeys||[]).filter(f=>f.id!==d),typeof c?.requirePasskey2fa=="boolean"&&(n._requirePasskey2fa=c.requirePasskey2fa),C(),x(i("تم حذف مفتاح المرور.","Passkey removed."))}catch(c){x(c?.message||i("تعذر حذف مفتاح المرور.","Failed to remove passkey."),!0)}return}if(u==="toggle-passkey-2fa"){if(!P()||re())return;const d=!!l.checked;try{const c=await j("/api/auth/passkeys/settings",{method:"PATCH",body:JSON.stringify({requirePasskey2fa:d})});n._requirePasskey2fa=!!c?.requirePasskey2fa,x(n._requirePasskey2fa?i("تم تفعيل التحقق الثنائي بـ Apple Passkey.","Apple Passkey 2FA enabled."):i("تم إيقاف التحقق الثنائي بـ Apple Passkey.","Apple Passkey 2FA disabled."))}catch(c){l.checked=!d,x(c?.message||i("تعذر تحديث إعداد التحقق الثنائي.","Failed to update 2FA setting."),!0)}return}if(u==="logout-all"){typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("logout_all");let d=!1;try{await j("/api/auth/logout-all",{method:"POST"}),d=!0}catch{}d?sn():Gi("logout-all"),We(!1),ue.clear(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{await xe()}catch{try{localStorage.removeItem("darc_offline_bootstrap"),localStorage.removeItem("darc_offline_mutations_queue"),localStorage.removeItem("darc_offline_queue")}catch{}}ke(),Xa(),Qi(),n._adminPasskeys=null,n._adminPasskeysLoading=!1,n._requirePasskey2fa=!1,n.data=null,n.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),fe();return}if(u==="open-omnisearch"){wo();return}if(u==="close-omnisearch"){Et();return}if(u==="open-cheatsheet"){document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet')?q():Di();return}if(u==="close-modal"){if(!Qn())return;n._activeDeepLinkTaskId=null,q();return}if(u==="task-set-status"){if(l.disabled)return;const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const c=l.dataset.status;if(!c)return;$o(d,c),Fe(d);return}if(u==="task-set-priority"){if(l.disabled)return;const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const c=l.dataset.priority;if(!c)return;So(d,c),Fe(d);return}if(u==="task-set-assignee"){if(l.disabled)return;const d=document.getElementById("task-form"),c=document.getElementById("task-primary-assignee");if(!d||d.dataset.readonly==="true"||c?.disabled)return;ei(d,l.dataset.userId??""),Fe(d);return}if(u==="task-assign-me"){const d=document.getElementById("task-form"),c=document.getElementById("task-primary-assignee"),f=n.data?.user?.id;if(!d||d.dataset.readonly==="true"||c?.disabled||!f)return;ei(d,f),Fe(d);return}if(u==="task-quick-date"){const d=document.getElementById("task-form"),c=document.getElementById("task-due-date"),f=document.getElementById("task-start-date");if(!d||d.dataset.readonly==="true"||!c||c.disabled)return;const g=l.dataset.dateOffset;let y=Eo(g);if(!y)return;f?.value&&y<f.value&&(y=f.value),c.value=y,To(y),Fe(d);return}if(u==="toggle-task-library"){if(l.disabled)return;const d=document.getElementById("task-library-dropdown"),c=document.getElementById("task-library-trigger"),f=document.getElementById("task-library-options"),g=document.getElementById("task-library-search"),y=document.getElementById("task-template-select");if(!d||!c)return;d.style.display!=="none"&&d.style.display!==""?(d.style.display="none",c.setAttribute("aria-expanded","false")):(f&&(f.innerHTML=Da(n.data?.templates||[],y?.value||"",g?.value||"")),d.style.display="block",c.setAttribute("aria-expanded","true"),g&&g.focus());return}if(u==="select-task-template"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;_o(d,l.dataset.templateId??""),Fe(d);return}if(u==="task-pick-collaborator"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const c=l.dataset.uid;if(!c)return;const{selectedUserIds:f,selectedExternals:g}=qt();va(f.includes(c)?f.filter(y=>y!==c):[...f,c],g,!0);return}if(u==="task-add-external"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;Io();return}if(u==="task-remove-collaborator"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const c=l.dataset.uid;if(!c)return;const{selectedUserIds:f,selectedExternals:g}=qt();va(f.filter(y=>y!==c),g,!0);return}if(u==="task-remove-external"){const d=document.getElementById("task-form");if(!d||d.dataset.readonly==="true")return;const c=l.dataset.ext;if(!c)return;const{selectedUserIds:f,selectedExternals:g}=qt();va(f,g.filter(y=>y!==c),!0);return}if(u==="toggle-task-extra-options"){const d=document.getElementById("task-extra-options"),c=document.getElementById("task-extra-options-toggle")||l;if(!d)return;const f=d.style.display!=="none"&&d.style.display!=="";d.style.display=f?"none":"block",c.setAttribute("aria-expanded",f?"false":"true");return}if(u==="switch-task-modal-tab"){const d=l.dataset.tab,c=document.getElementById("task-modal-shell");if(!d||!c)return;c.dataset.activeTab=d,document.querySelectorAll("#task-modal-tabs .task-modal-tab").forEach(f=>{const g=f.dataset.tab===d;f.classList.toggle("is-active",g),f.setAttribute("aria-selected",g?"true":"false")}),c.querySelectorAll("[data-task-panel]").forEach(f=>{f.classList.toggle("is-tab-active",f.dataset.taskPanel===d)});return}if(u==="show-notifications"){document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?q():(Ue(),!re()&&(typeof navigator>"u"||navigator.onLine!==!1)&&er());return}if(u==="delete-notification"){e.stopPropagation();const d=l.dataset.notificationId||l.closest("[data-notification-id]")?.dataset.notificationId;if(!d)return;const c=`notif_del_${d}`;if(M.has(c))return;M.add(c);const f=n.data?.notifications||[],g=f.findIndex(h=>h.id===d),y=g!==-1?f[g]:null;n.data?.notifications&&(n.data.notifications=f.filter(h=>h.id!==d)),Q(),Te(),j(`/api/notifications/${encodeURIComponent(d)}`,{method:"DELETE",skipCrossTabBroadcast:!0}).then(()=>{ra(d),bt({table:"notifications",action:"DELETE",record:{id:d,userId:n.data?.user?.id}})}).catch(h=>{console.warn("[Notifications] Failed to delete notification:",h),y&&n.data&&(Array.isArray(n.data.notifications)||(n.data.notifications=[]),n.data.notifications.some(b=>b.id===d)||n.data.notifications.splice(Math.min(g,n.data.notifications.length),0,y),Q(),Te()),x(h.message||i("تعذر حذف الإشعار.","Failed to delete notification."),!0)}).finally(()=>{M.delete(c)});return}if(u==="clear-read-notifications"){if(e.stopPropagation(),!(n.data?.notifications||[]).filter(f=>de(f)).length)return;const d="notif_clear_read";if(M.has(d))return;M.add(d);const c=[...n.data?.notifications||[]];n.data?.notifications&&(n.data.notifications=c.filter(f=>!de(f))),Q(),Te(),j("/api/notifications/clear-read",{method:"POST",skipCrossTabBroadcast:!0}).then(()=>{bt({table:"notifications",action:"CLEAR_READ",record:{userId:n.data?.user?.id}}),x(i("تم مسح التنبيهات المقروءة بنجاح.","Read notifications cleared successfully."))}).catch(f=>{console.warn("[Notifications] Failed to clear read notifications:",f),n.data&&(n.data.notifications=c,Q(),Te()),x(f.message||i("تعذر مسح التنبيهات المقروءة.","Failed to clear read notifications."),!0)}).finally(()=>{M.delete(d)});return}if(u==="filter-notifications"){e.stopPropagation(),n.notificationTab=l.dataset.tab||l.closest("[data-tab]")?.dataset.tab||"all",Ue();return}if(u==="toggle-notification-read"){e.stopPropagation();const d=l.dataset.notificationId||l.closest("[data-notification-id]")?.dataset.notificationId;if(!d)return;const c=`notif_toggle_${d}`;if(M.has(c))return;const f=(n.data?.notifications||[]).find(b=>b.id===d);if(!f)return;M.add(c);const g=f.read,y=f.readAt,h=!de(f);f.read=h,f.readAt=h?new Date().toISOString():null,Q(),Te(),j(`/api/notifications/${encodeURIComponent(d)}`,{method:"PATCH",skipCrossTabBroadcast:!0,body:JSON.stringify({read:h})}).then(b=>{b?.notification&&Object.assign(f,b.notification),ra(d),bt({table:"notifications",action:"UPDATE",record:b?.notification||f}),Q(),Te()}).catch(b=>{console.warn("[Notifications] Failed to toggle read status in background:",b),f.read=g,f.readAt=y,Q(),Te(),x(b.message||i("تعذر تحديث حالة الإشعار.","Failed to update notification status."),!0)}).finally(()=>{M.delete(c)});return}if(u==="enable-browser-notifications"){e.stopPropagation(),fs().then(d=>{d.status==="granted"?(x(i("تم تفعيل إشعارات المتصفح بنجاح!","Browser notifications enabled successfully!")),Pt({title:i("فريق دارك للتصميم","DARC Design Team"),body:i("إشعارات المتصفح والنظام تعمل بنجاح الآن على هذا الجهاز.","Browser & system notifications are now active on this device."),icon:"/favicon.ico"})):d.status==="denied"?x(i("تم حظر الإشعارات في إعدادات المتصفح. يمكنك السماح بها من أيقونة إعدادات الموقع/القفل.","Notifications are blocked in browser settings. You can allow them via the lock icon beside the address bar."),!0):d.status==="ios_guide_shown"||(x(i("التنبيهات التفاعلية والصوتية مفعلة بنجاح على هذا المتصفح","Interactive in-app alerts and sounds are active on this browser")),Pt({title:i("فريق دارك للتصميم","DARC Design Team"),body:i("تم تفعيل التنبيهات الصوتية والتفاعلية بنجاح على هذا الجهاز.","Interactive alerts & sound notifications active on this device."),icon:"/favicon.ico"})),document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?Ue():n.view==="settings"&&C()});return}if(u==="show-ios-notification-guide"){e.stopPropagation(),Ar();return}if(u==="test-in-app-notification"){e.stopPropagation(),Pt({title:i("تنبيه فحص النظام الصوتي","Audio & Haptic System Test"),body:i("النغمة التنبيهية والاهتزاز يعملان بنجاح على هذا الهاتف!","Chime and haptic vibration operating smoothly on this phone!"),icon:"/favicon.ico"});return}if(u==="send-test-notification"){e.stopPropagation();const d=n.lang==="en"?"en":"ar";x(i("جاري إرسال إشعار تجريبي من السيرفر...","Sending test notification from server...")),j("/api/notifications/test",{method:"POST",skipCrossTabBroadcast:!0,body:JSON.stringify({lang:d,titleAr:"إشعار فحص النظام المباشر",titleEn:"Live System Test",messageAr:"إشعار فحص النظام المباشر — السيرفر والربط اللحظي يعملان بكفاءة",messageEn:"Live System Test — Backend and Realtime are operating smoothly"})}).then(async c=>{x(i("تم إرسال الإشعار من السيرفر بنجاح!","Test notification dispatched from server!"));const f=c?.notification,g=d==="ar"?f?.titleAr||f?.titleEn||"إشعار فحص النظام المباشر":f?.titleEn||f?.titleAr||"Live System Test",y=d==="ar"?f?.messageAr||f?.bodyAr||f?.content||f?.messageEn||"السيرفر والربط اللحظي يعملان بكفاءة على كافة الأجهزة!":f?.messageEn||f?.bodyEn||(f?.content!==f?.titleAr&&f?.content!==f?.messageAr?f?.content:"")||f?.messageAr||"Backend and realtime operating smoothly on all devices!";Pt({title:g,body:y,icon:"/favicon.ico"}),c&&c.notification?(n.data.notifications||(n.data.notifications=[]),n.data.notifications.some(h=>h.id===c.notification.id)||n.data.notifications.unshift(c.notification),n.notificationTab==="read"&&(n.notificationTab="all"),ra(c.notification.id),bt({table:"notifications",action:"INSERT",record:c.notification}),Q(),Te()):(n.notificationTab==="read"&&(n.notificationTab="all"),await er())}).catch(c=>{x(c.message||i("فشل إرسال الإشعار التجريبي","Failed to send test notification"),!0)});return}if(u==="play-test-chime"){e.stopPropagation(),Hr(),x(i("تم تشغيل النغمة التنبيهية","Notification chime played"));return}if(u==="test-browser-notification"){e.stopPropagation(),Pt({title:i("فريق دارك للتصميم — فحص التنبيه","DARC Design Team — Alert Test"),body:i("هذا اختبار لإشعار المتصفح والجوال — يعمل بنجاح فائق!","This is a test notification for browser & mobile — working smoothly!"),icon:"/favicon.ico"}).then(()=>{x(i("تم إرسال إشعار الفحص بنجاح على هذا الجهاز!","Test alert dispatched successfully on this device!"))});return}if(u==="read-notification"){if(l.dataset.action==="delete-notification"||l.closest('[data-action="delete-notification"]')||l.dataset.action==="toggle-notification-read"||l.closest('[data-action="toggle-notification-read"]'))return;const d=l.dataset.notificationId||l.closest("[data-notification-id]")?.dataset.notificationId,c=(n.data?.notifications||[]).find(b=>b.id===d);if(c&&!de(c)){const b=c.read,v=c.readAt;c.read=!0,c.readAt=new Date().toISOString(),Q(),d&&j(`/api/notifications/${encodeURIComponent(d)}`,{method:"PATCH",skipCrossTabBroadcast:!0,body:JSON.stringify({read:!0})}).then(k=>{k?.notification&&Object.assign(c,k.notification),ra(d),bt({table:"notifications",action:"UPDATE",record:k?.notification||c}),Q()}).catch(k=>{console.warn("[Notifications] Failed to patch read status in background:",k),c.read=b,c.readAt=v,Q(),Te(),x(k.message||i("تعذر تحديث حالة الإشعار.","Failed to update notification status."),!0)})}const f=l.dataset.taskId||c?.taskId,g=l.dataset.documentId||c?.documentId,y=l.dataset.projectId||c?.projectId,h=l.dataset.type||c?.type;if(!f&&!g&&!y){Ue();return}if(q(!0),g){const{openDocumentPreviewModal:b}=await ie(async()=>{const{openDocumentPreviewModal:v}=await import("./feature-documents-Ds5Jh4sD.js").then(k=>k.n);return{openDocumentPreviewModal:v}},__vite__mapDeps([0]));b(g);return}if(f){let b=(n.data?.tasks||[]).find(v=>v.id===f);if(b){b.projectId&&(n.activeProjectId=b.projectId),je(b);return}try{const v=await j(`/api/tasks/${f}`);if(v&&v.id){n.data.tasks||(n.data.tasks=[]),n.data.tasks.push(v),v.projectId&&(n.activeProjectId=v.projectId),je(v);return}}catch(v){console.warn("[Notifications] Failed to fetch task on demand:",v)}}if(h==="document_review"&&y){n.activeProjectId=y,n.projectTab="drawings",he("project-detail",y);return}if(y){n.activeProjectId=y,he("project-detail",y);return}await ye();return}if(u==="mark-all-notifications-read"){e.stopPropagation();const d="notif_read_all";if(M.has(d))return;M.add(d);const c=n.data?.notifications||[],f=c.map(y=>({n:y,read:y.read,readAt:y.readAt})),g=new Date().toISOString();c.forEach(y=>{y.read=!0,y.readAt=y.readAt||g}),Q(),Te();try{await j("/api/notifications/read-all",{method:"POST",skipCrossTabBroadcast:!0}),bt({table:"notifications",action:"MARK_ALL_READ",record:{userId:n.data?.user?.id,readAt:g}}),x(i("تم تحديد كافة التنبيهات كمقروءة.","All notifications marked as read."))}catch(y){f.forEach(({n:h,read:b,readAt:v})=>{h.read=b,h.readAt=v}),Q(),Te(),x(y.message||i("تعذر تحديد التنبيهات كمقروءة.","Failed to mark notifications as read."),!0)}finally{M.delete(d)}return}if(u==="toggle-project-menu"){a&&(a.style.display=a.style.display==="none"?"block":"none");return}if(u==="toggle-doc-view"){const d=l.dataset.viewMode||(n.docViewMode==="grid"?"table":"grid");n.docViewMode=d;try{localStorage.setItem("darc_doc_view_mode",d)}catch{}C();return}if(u==="preview-doc"){const d=l.dataset.docId||l.closest("[data-doc-id]")?.dataset.docId;if(d){const c=`preview_doc_${d}`;if(M.has(c))return;M.add(c);try{const{openDocumentPreviewModal:f}=await Ln();await f(d)}finally{M.delete(c)}}return}if(u==="copy-doc-link"){const d=l.dataset.docId||l.closest("[data-doc-id]")?.dataset.docId,c=n.data?.documents?.find(f=>f.id===d);if(c){const f=l.closest("button")||l,{handleCopyDocLink:g}=await Ln();await g(c,f)}return}if(u==="download-doc"){const d=l.dataset.docId||l.closest("[data-doc-id]")?.dataset.docId;if(d){const c=`download_doc_${d}`;if(M.has(c))return;M.add(c);try{const{downloadDocument:f}=await Ln();await f(d)}finally{M.delete(c)}}return}if(u==="trigger-upload"){const d=document.getElementById("upload-progress-container");if(!d||d.style.display==="none"){const c=document.getElementById("task-upload-input");c&&c.click()}return}if(u==="open-upload-drawing-modal"){const{openUploadDrawingModal:d}=await ie(async()=>{const{openUploadDrawingModal:c}=await import("./feature-documents-Ds5Jh4sD.js").then(f=>f.t);return{openUploadDrawingModal:c}},__vite__mapDeps([0]));d(l.dataset.projectId||null);return}if(u==="sync-drive-documents"){const d="sync_drive_documents";if(M.has(d))return;M.add(d);const c=l.innerHTML;l.disabled=!0,l.style.opacity="0.65",l.innerHTML=`${w("refresh",14)} <span>${i("جاري المزامنة...","Syncing...")}</span>`;try{const f=await j("/api/documents/sync-drive",{method:"POST"}),g=Number(f?.checked||0),y=Number(f?.removed||0);if(y>0){const h=new Set(f?.removedIds||[]);Array.isArray(n.data?.documents)&&(n.data.documents=n.data.documents.filter(b=>!h.has(b.id))),x(i(`تمت المزامنة: تم فحص ${g} ملف وإزالة ${y} سجل محذوف من Google Drive.`,`Synced: checked ${g} files and removed ${y} deleted Drive records.`)),H()}else x(i(`جميع الملفات متزامنة (${g} ملف سليم في Google Drive).`,`All files are in sync (${g} healthy files in Google Drive).`))}catch(f){x(f?.message||i("تعذر إتمام المزامنة مع Google Drive","Google Drive sync failed"),!0)}finally{M.delete(d),l&&l.isConnected&&(l.disabled=!1,l.style.opacity="",l.innerHTML=c)}return}if(u==="new-project"){document.querySelector('.modal[data-modal="project"], #project-form')?q():Ea();return}if(u==="edit-project"){const d=n.data.projects.find(c=>c.id===l.dataset.projectId);d&&Ea(d);return}if(u==="clone-project"){const d=n.data.projects.find(c=>c.id===l.dataset.projectId);d&&go(d);return}if(u==="rename-doc"){const d=l.dataset.docId;if(!d)return;const c=`rename_doc_${d}`;if(M.has(c))return;const f=n.data?.documents?.find(b=>b.id===d);if(!f)return;const g=window.prompt(i("أدخل الاسم الجديد:","Enter new name:"),f.originalName);if(g===null)return;const y=g.trim();if(!y||y===f.originalName)return;if(cn(y)){x(i("صيغة أو اسم الملف غير مسموح به لأسباب أمنية.","File name or extension is not permitted for security reasons."),!0);return}M.add(c);const h=f.originalName;l.disabled=!0;try{const b=await j(`/api/documents/${encodeURIComponent(d)}`,{method:"PATCH",body:JSON.stringify({originalName:y})});f.originalName=b?.document?.originalName||y,ue.revoke(h),ue.revoke(d),b?.queued&&K(n.data),await ye(!0);const v=f.taskId||f.task_id,k=v?n.data?.tasks?.find($=>$.id===v):null;if(k){const $=document.getElementById("task-documents-list");$&&($.innerHTML=$a(k))}x(i("تمت إعادة تسمية المستند بنجاح.","Document renamed successfully."))}catch(b){f.originalName=h,x(b.message,!0)}finally{M.delete(c),l.disabled=!1}return}if(u==="go-to-trash"){n.settingsSection="trash",n.trashLoaded=!1,he("settings");return}if(u==="delete-doc"){const d=l.dataset.docId;if(!d)return;const c=`delete_doc_${d}`;if(M.has(c)||!window.confirm(i("هل أنت متأكد من نقل هذا المستند إلى سلة المهملات؟ يمكنك استعادته خلال 30 يوماً.","Are you sure you want to move this document to trash? You can restore it within 30 days.")))return;M.add(c);const f=(n.data?.documents||[]).findIndex(h=>h.id===d),g=f!==-1?n.data.documents[f]:null,y=g?.taskId||g?.task_id;l.disabled=!0;try{const h=await j(`/api/documents/${encodeURIComponent(d)}`,{method:"DELETE"});if(n.data?.documents&&(n.data.documents=n.data.documents.filter(b=>b.id!==d)),ue.revoke(d),g?.originalName&&ue.revoke(g.originalName),h?.queued&&K(n.data),n.trashLoaded=!1,await ye(!0),x(i("تم نقل المستند إلى سلة المهملات بنجاح.","Document moved to trash successfully.")),y){const b=n.data?.tasks?.find(v=>v.id===y);if(b){const v=document.getElementById("task-documents-list");v&&(v.innerHTML=$a(b)),dn(y)}}}catch(h){g&&Array.isArray(n.data?.documents)&&!n.data.documents.some(b=>b.id===d)&&n.data.documents.splice(Math.min(f,n.data.documents.length),0,g),x(h.message,!0)}finally{M.delete(c),l.disabled=!1}return}if(u==="delete-project"){if(!window.confirm(i("هل أنت متأكد من رغبتك بحذف هذا المشروع؟ سيتم أرشفته.","Are you sure you want to delete this project? It will be archived.")))return;const d=[...n.data.projects||[]];n.data.projects=n.data.projects.filter(c=>c.id!==l.dataset.projectId),q(),he("projects"),x(i("جاري حذف المشروع...","Deleting project..."));try{await j(`/api/projects/${l.dataset.projectId}`,{method:"DELETE"}),n.trashLoaded=!1,typeof navigator<"u"&&navigator.onLine&&await ye(!0),x(i("تم حذف المشروع بنجاح.","Project deleted successfully."))}catch(c){n.data.projects=d,C(),x(c.message,!0)}return}if(u==="delete-task"){const d=l.dataset.taskId;if(!d)return;const c=`delete_task_${d}`;if(M.has(c)||!window.confirm(i("هل أنت متأكد من حذف هذه المهمة؟ سيتم نقلها لسلة المهملات.","Are you sure you want to delete this task? It will be moved to trash.")))return;M.add(c);const f=(n.data.tasks||[]).findIndex(h=>h.id===d),g=f!==-1?n.data.tasks[f]:null;n.data.tasks=(n.data.tasks||[]).filter(h=>h.id!==d),n._activeDeepLinkTaskId=null;const y=document.getElementById("task-form");y&&delete y.dataset.dirty,q(),C(),x(i("جاري حذف المهمة...","Deleting task..."));try{await j(`/api/tasks/${encodeURIComponent(d)}`,{method:"DELETE"}),n.trashLoaded=!1,typeof navigator<"u"&&navigator.onLine&&await ye(!0),x(i("تم حذف المهمة بنجاح.","Task deleted successfully."))}catch(h){g&&(Array.isArray(n.data.tasks)||(n.data.tasks=[]),n.data.tasks.some(b=>b.id===d)||n.data.tasks.splice(Math.min(f,n.data.tasks.length),0,g)),C(),x(h.message,!0)}finally{M.delete(c)}return}if(u==="edit-task-comment"){const d=l.dataset.commentId,c=l.dataset.taskId;if(!d||!c)return;const f=`edit_comment_${d}`;if(M.has(f))return;const g=(n.data.comments||[]).find(b=>b.id===d);if(!g)return;const y=window.prompt(i("تعديل التعليق:","Edit comment:"),g.content);if(y===null)return;const h=y.trim();if(!h){x(i("لا يمكن ترك التعليق فارغاً.","Comment cannot be empty."),!0);return}if(h===g.content)return;M.add(f),l.disabled=!0,l.classList.add("is-loading");try{const b=await j(`/api/tasks/${encodeURIComponent(c)}/comments/${encodeURIComponent(d)}`,{method:"PATCH",body:JSON.stringify({content:h})});if(b.comment){const v=(n.data.comments||[]).findIndex(T=>T.id===d);v!==-1&&(n.data.comments[v]=b.comment);const k=(n.data.tasks||[]).find(T=>T.id===c)||{id:c},$=document.getElementById("task-comments-list");$&&($.innerHTML=Jt(k)),x(i("تم تعديل التعليق بنجاح.","Comment updated successfully."))}}catch(b){x(b.message,!0)}finally{M.delete(f),l.disabled=!1,l.classList.remove("is-loading")}return}if(u==="delete-task-comment"){const d=l.dataset.commentId,c=l.dataset.taskId;if(!d||!c)return;const f=`delete_comment_${d}`;if(M.has(f)||!window.confirm(i("هل أنت متأكد من حذف هذا التعليق؟","Are you sure you want to delete this comment?")))return;M.add(f),l.disabled=!0,l.classList.add("is-loading");try{await j(`/api/tasks/${encodeURIComponent(c)}/comments/${encodeURIComponent(d)}`,{method:"DELETE"}),n.data.comments&&(n.data.comments=n.data.comments.filter(h=>h.id!==d));const g=(n.data.tasks||[]).find(h=>h.id===c)||{id:c},y=document.getElementById("task-comments-list");y&&(y.innerHTML=Jt(g)),dn(c),x(i("تم حذف التعليق بنجاح.","Comment deleted successfully."))}catch(g){x(g.message,!0)}finally{M.delete(f),l.disabled=!1,l.classList.remove("is-loading")}return}if(u==="manual-sync"){if(typeof navigator<"u"&&!navigator.onLine){x(i("أنت في وضع عدم الاتصال حالياً. كافة العمليات محفوظة محلياً وستُرفع تلقائياً عند عودة الاتصال.","You are currently offline. Changes are saved locally and will auto-sync on reconnect."),!1);return}const d=ut();if(!d.length){x(i("جميع البيانات متزامنة ومحدثة بالكامل مع الخادم السحابي.","All data is completely synchronized with cloud server."),!1);return}x(i(`جاري مزامنة ${d.length} عمليات معلقة مع السيرفر...`,`Syncing ${d.length} pending actions with server...`),!1);const c=await bn(j);if(c.synced>0){if(x(i(`تمت مزامنة ${c.synced} عمليات بنجاح!`,`Successfully synced ${c.synced} actions!`),!1),await se(),n.data?.user?.customFields?.calendarSystem){n.calendarSystem=n.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",n.calendarSystem)}catch{}}}else c.failed>0?x(i(`فشلت مزامنة ${c.failed} عمليات، يرجى المحاولة لاحقاً.`,`Failed to sync ${c.failed} actions, please try again.`),!0):c.deadLettered>0&&x(i(`تعذر مزامنة ${c.deadLettered} عمليات لرفضها من الخادم وتم نقلها لسجل العمليات المرفوضة.`,`${c.deadLettered} action(s) were rejected by the server and moved to the dead-letter log.`),!0);return}if(u==="new-task"){document.querySelector('.modal[data-modal="task"], #task-form')?q():je(null,null,l.dataset.projectId);return}if(u==="new-user"){if(!P()&&!I("manage_users")){x(i("غير مصرح لك بإضافة مستخدمين جدد.","Permission denied to create new users."),!0);return}const{openUserModal:d}=await ie(async()=>{const{openUserModal:c}=await import("./feature-settings-NOsUHzwk.js").then(f=>f.t);return{openUserModal:c}},__vite__mapDeps([0]));d();return}if(u==="new-role"){if(!P()&&!I("manage_roles")){x(i("غير مصرح لك بإنشاء أدوار جديدة.","Permission denied to create new roles."),!0);return}const{openRoleModal:d}=await ie(async()=>{const{openRoleModal:c}=await import("./feature-settings-NOsUHzwk.js").then(f=>f.t);return{openRoleModal:c}},__vite__mapDeps([0]));d();return}if(u==="new-template"){Yn();return}if(u==="edit-template"){const d=n.data.templates.find(c=>c.id===l.dataset.templateId);d&&Yn(d);return}if(u==="delete-template"){if(!window.confirm(i("هل أنت متأكد من حذف هذا القالب؟","Are you sure you want to delete this template?")))return;const d=[...n.data.templates||[]];n.data.templates=n.data.templates.filter(c=>c.id!==l.dataset.templateId),C(),q();try{await j(`/api/templates/${l.dataset.templateId}`,{method:"DELETE"}),await ye(!0),x(i("تم حذف القالب.","Template deleted."))}catch(c){n.data.templates=d,C(),x(c.message,!0)}return}if(u==="open-project"){n.projectTab="tasks",n.projectMemberFilter=null,he("project-detail",l.dataset.projectId);return}if(u==="filter-by-member"){const d=l.dataset.memberId;n.projectMemberFilter=n.projectMemberFilter===d?null:d,n.projectTab="tasks",requestAnimationFrame(()=>C());return}if(u==="clear-member-filter"){n.projectMemberFilter=null,requestAnimationFrame(()=>C());return}if(u==="back-to-projects"){n.projectMemberFilter=null,he("projects",null);return}if(u==="project-tab"){n.projectTab=l.dataset.tab;try{if(typeof window<"u"&&n.activeProjectId&&(window._isInternalNav=!0,window.location.hash=`project-detail?id=${encodeURIComponent(n.activeProjectId)}&tab=${encodeURIComponent(n.projectTab)}`),typeof sessionStorage<"u"){const c=sessionStorage.getItem("darc_last_route"),f=c?JSON.parse(c):{};f.view="project-detail",f.activeProjectId=n.activeProjectId,f.projectTab=n.projectTab,sessionStorage.setItem("darc_last_route",JSON.stringify(f))}}catch{}l.closest(".detail-tabs")?.querySelectorAll(".detail-tab").forEach(c=>c.classList.toggle("active",c===l));const d=document.getElementById("main-content");d&&(d.scrollTop=0),requestAnimationFrame(()=>C());return}if(u==="report-tab"){n.reportsTab=l.dataset.tab,l.closest(".detail-tabs")?.querySelectorAll(".detail-tab").forEach(c=>c.classList.toggle("active",c===l));const d=document.getElementById("main-content");d&&(d.scrollTop=0),requestAnimationFrame(()=>C());return}if(u==="toggle-timeline-view"){n.timelineView=l.dataset.viewMode||"gantt",requestAnimationFrame(()=>C());return}if(u==="toggle-timeline-scale"){n.timelineScale=l.dataset.scale||"month",requestAnimationFrame(()=>C());return}if(u==="prev-calendar-month"){const d=n.calendarDate?new Date(n.calendarDate):new Date;d.setMonth(d.getMonth()-1),n.calendarDate=d,requestAnimationFrame(()=>C());return}if(u==="next-calendar-month"){const d=n.calendarDate?new Date(n.calendarDate):new Date;d.setMonth(d.getMonth()+1),n.calendarDate=d,requestAnimationFrame(()=>C());return}if(u==="today-calendar-month"){n.calendarDate=new Date,requestAnimationFrame(()=>C());return}if(u==="open-task"){if(window._isDraggingTask||window._justDroppedAt&&Date.now()-window._justDroppedAt<400)return;const d=l.dataset.taskId||l.closest("[data-task-id]")?.dataset.taskId;if(!d)return;let c=(n.data?.tasks||[]).find(f=>f.id===d);if(c){je(c);return}j(`/api/tasks/${encodeURIComponent(d)}`).then(f=>{f&&f.id?(n.data.tasks||(n.data.tasks=[]),n.data.tasks.some(g=>g.id===f.id)||n.data.tasks.push(f),je(f)):x(i("تعذر العثور على المهمة أو تم نقلها لسلة المهملات.","Task not found or was moved to trash."),!0)}).catch(f=>{x(i("تعذر فتح المهمة: "+f.message,"Could not open task: "+f.message),!0)});return}if(u==="clear-task-filters"){n.taskFilter="all",n.taskProjectFilter="all",n.taskPriorityFilter="all",n.searches&&(n.searches.tasks=""),C();return}if(u==="task-filter"){n.taskFilter=l.dataset.filter,l.closest(".segmented-control, .view-toolbar-start")?.querySelectorAll(".segmented-tab, .filter-tab").forEach(c=>{const f=c===l;c.classList.toggle("active",f),c.getAttribute("role")==="tab"&&c.setAttribute("aria-selected",f?"true":"false")});const d=document.querySelector(".board, .tasks-board, .board-columns");if(d&&(n.view==="tasks"||n.view==="project-detail")){const c=d.querySelectorAll(".task-card");if(c.length){const f=new Map((n.data?.tasks||[]).map(g=>[g.id,g]));c.forEach(g=>{const y=f.get(g.dataset.taskId);y&&(g.style.display=Ia(y)?"":"none")}),d.querySelectorAll(".board-column").forEach(g=>{const y=g.querySelectorAll('.task-card:not([style*="display: none"])'),h=g.querySelector(".board-count");h&&(h.textContent=String(y.length));const b=g.querySelector(".empty");b&&(b.style.display=y.length===0?"":"none")});return}}requestAnimationFrame(()=>C());return}if(u==="template-category"){n.templateCategory=l.dataset.category,requestAnimationFrame(()=>C());return}if(u==="use-template"){if(!n.data.projects.length)return x(S("noProjects"),!0);je(null,l.dataset.templateId,n.activeProjectId);return}if(u==="open-user-profile"){n.settingsSection="profile",he("settings");return}if(u==="open-user"){if(!P()&&!I("manage_users")&&!I("manage_existing_account_permissions")){x(i("غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.","Permission denied to edit user accounts or permissions."),!0);return}const d=n.data.users.find(c=>c.id===l.dataset.userId);if(d){const{openUserModal:c}=await ie(async()=>{const{openUserModal:f}=await import("./feature-settings-NOsUHzwk.js").then(g=>g.t);return{openUserModal:f}},__vite__mapDeps([0]));c(d)}return}if(u==="impersonate-user"){if(re()){x(i("خاصية تقمص الحسابات معطلة في بيئة العرض التجريبية لحماية الأمان.","Impersonation is disabled in demo sandbox mode."),!0);return}if(!P()){x(i("هذه الصلاحية خاصة بمدير النظام فقط.","Impersonation is restricted to system admin only."),!0);return}if(!window.confirm(i("هل أنت متأكد أنك تريد الدخول كـ هذا الحساب؟ للعودة ستحتاج لتسجيل الخروج والدخول بحسابك مجدداً.","Are you sure you want to impersonate this account? You will need to sign out and sign back in to return.")))return;try{await j(`/api/users/${l.dataset.userId}/impersonate`,{method:"POST"}),We(!0),ue.clear(),ke();try{await xe()}catch{}window.location.reload()}catch(d){x(d.message,!0)}return}if(u==="force-password-user"){if(!P()&&!I("manage_users")){x(i("غير مصرح لك بتعيين كلمة مرور للمستخدمين.","Permission denied to set user password."),!0);return}const d=n.data.users.find(c=>c.id===l.dataset.userId);d&&ro(d);return}if(u==="invite-user"){if(!P()&&!I("manage_users")){x(i("غير مصرح لك بإرسال دعوات للمستخدمين.","Permission denied to invite users."),!0);return}try{const d=await j(`/api/users/${l.dataset.userId}/invite`,{method:"POST"});await ye(),x(d.emailConfigured?i("تم إرسال الدعوة.","Invitation sent."):i("تم تجهيز الدعوة، لكن مزود البريد غير مكوّن.","Invite prepared, but the email provider is not configured."))}catch(d){x(d.message,!0)}return}if(u==="deactivate-user"){if(!P()&&!I("manage_users")){x(i("غير مصرح لك بتعطيل حسابات المستخدمين.","Permission denied to deactivate users."),!0);return}if(!window.confirm(S("confirmDeactivate")))return;const d=l.dataset.userId,c=n.data.users.find(g=>g.id===d),f=c?c.status:null;c&&(c.status="inactive"),C(),q();try{await j(`/api/users/${d}`,{method:"DELETE"}),await ye(!0),x(i("تم تعطيل الحساب.","Account deactivated."))}catch(g){c&&(c.status=f),C(),x(g.message,!0)}return}if(u==="settings-section"){const d=l.dataset.section||"profile";if(!Wt(d)){x(i("غير مصرح لك بالوصول لهذا القسم من الإعدادات.","Access denied to this settings section."),!0);return}n.settingsSection=d;try{if(typeof window<"u"&&(window._isInternalNav=!0,window.location.hash=`settings?section=${encodeURIComponent(n.settingsSection)}`),typeof sessionStorage<"u"){const y=sessionStorage.getItem("darc_last_route"),h=y?JSON.parse(y):{};h.view="settings",h.settingsSection=n.settingsSection,sessionStorage.setItem("darc_last_route",JSON.stringify(h))}}catch{}const c=l.closest(".settings-nav"),f=c?c.scrollLeft:null;c?.querySelectorAll("button").forEach(y=>y.classList.toggle("active",y===l));const g=()=>{const y=document.getElementById("main-content");if(y&&(y.scrollTop=0,y.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0),document.documentElement&&(document.documentElement.scrollTop=0),document.body&&(document.body.scrollTop=0),f!==null){const h=document.querySelector(".settings-nav");if(h){h.scrollLeft=f;const b=h.querySelector("button.active");if(b&&typeof b.scrollIntoView=="function")try{b.scrollIntoView({behavior:"auto",block:"nearest",inline:"nearest"})}catch{}}}};g(),n.settingsSection==="security"&&P()&&!re()&&Na().then(({ensureAdminPasskeysLoaded:y})=>{y(!0)}).catch(()=>{}),n.settingsSection==="analytics"&&Pn().then(({fetchAnalyticsData:y})=>{y(!0).then(()=>{C(),g()}).catch(()=>{})}).catch(()=>{}),n.settingsSection==="vault"&&td().then(({fetchVaultData:y,attachVaultEvents:h})=>{y(!0).then(()=>{C(),g(),h()}).catch(()=>{})}).catch(()=>{}),n.settingsSection==="trash"&&!n.trashLoaded&&j("/api/trash").then(y=>{n.trash=Array.isArray(y)?y:y.trash||[...(y.projects||[]).map(h=>({...h,type:"project"})),...(y.tasks||[]).map(h=>({...h,type:"task"})),...(y.documents||[]).map(h=>({...h,type:"document"}))],n.trashLoaded=!0;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(n.trash))}catch{}C(),g()}).catch(y=>console.error(y)),requestAnimationFrame(()=>{C(),g()});return}if(u==="refresh-analytics"){if(!Wt("analytics")){x(i("غير مصرح لك بعرض وتحديث التحليلات والمراقبة.","Permission denied to view and refresh analytics."),!0);return}try{const{fetchAnalyticsData:d}=await Pn();await d(!0),C(),x(i("تم تحديث مؤشرات التحليلات والمراقبة الحية بنجاح.","Live observability and analytics refreshed successfully."))}catch(d){x(d.message,!0)}return}if(u==="test-anomaly-alert"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بإجراء محاكاة التنبيهات.","Permission denied to simulate anomaly alert."),!0);return}try{await j("/api/telemetry/test-anomaly",{method:"POST"});const{fetchAnalyticsData:d}=await Pn();await d(!0),await se(!0),H(),x(i("تم رصد استهلاك زائد بنجاح وإرسال إشعار فوري لمركز التنبيهات!","Anomaly detected! Alert notification dispatched to Notification Center!"))}catch(d){x(d.message,!0)}return}if(u==="goto-diagnostics"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بالوصول لتشخيص الأعطال.","Permission denied to access diagnostics."),!0);return}n.settingsSection="diagnostics",typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#settings?section=diagnostics"),C();return}if(u==="refresh-diagnostics"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بتحديث سجل الأعطال.","Permission denied to refresh diagnostics."),!0);return}try{const{fetchDiagnosticsData:d}=await wt();await d(!0),C(),x(i("تم تحديث سجل الأخطاء وتشخيصات المستخدمين بنجاح.","Diagnostics and incidents refreshed successfully."))}catch(d){x(d.message,!0)}return}if(u==="test-incident-simulate"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بإجراء محاكاة للأعطال.","Permission denied to simulate error incidents."),!0);return}try{await j("/api/telemetry/test-error",{method:"POST"});const{fetchDiagnosticsData:d}=await wt();await d(!0),await se(!0),C(),x(i("تم رصد الخطأ وتوثيق خطوات المستخدم وإرسال بريد تنبيه للإدارة بنجاح!","Incident recorded with stack trace and alert email sent to admin!"))}catch(d){x(d.message,!0)}return}if(u==="test-diagnostic-email"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك باختبار إرسال البريد.","Permission denied to test alert email."),!0);return}try{await j("/api/telemetry/test-email",{method:"POST"}),x(i("تم إرسال رسالة اختبار التنبيهات البريدية للإدارة بنجاح!","Test alert email dispatched to admin successfully!"))}catch(d){x(d.message,!0)}return}if(u==="filter-diagnostics-user"){const d=l.dataset.userId||"all",{setDiagnosticsUserFilter:c}=await wt();c(d),C();return}if(u==="clear-diagnostics-user-filter"){const{setDiagnosticsUserFilter:d}=await wt();d("all"),C();return}if(u==="resolve-diagnostic-incident"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بمعالجة بلاغات الأعطال.","Permission denied to resolve incidents."),!0);return}const d=l.dataset.incidentId;if(d)try{await j(`/api/telemetry/incidents/${d}/resolve`,{method:"PATCH"});const{fetchDiagnosticsData:c}=await wt();await c(!0),C(),x(i("تم تحديد المشكلة كمعالجة بنجاح","Incident marked as resolved"))}catch(c){x(c.message,!0)}return}if(u==="copy-debug-bundle"){const d=l.dataset.bundle;d&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(d).then(()=>{x(i("تم نسخ تقرير المشكلة الفني بالكامل للحافظة.","Full debug bundle copied to clipboard."))}).catch(()=>{x(i("فشل النسخ التلقائي للحافظة","Failed to copy to clipboard"),!0)});return}if(u==="restore-item"){if(!P()&&!I("manage_trash")){x(i("غير مصرح لك باستعادة العناصر المحذوفة.","Permission denied to restore deleted items."),!0);return}const d=l.dataset.type,c=l.dataset.id;if(!d||!c)return;const f=`restore_${d}_${c}`;if(M.has(f))return;M.add(f),l.disabled=!0;try{await j(`/api/restore/${encodeURIComponent(d)}/${encodeURIComponent(c)}`,{method:"POST"});const g=await j("/api/trash");n.trash=Array.isArray(g)?g:g.trash||[...(g.projects||[]).map(y=>({...y,type:"project"})),...(g.tasks||[]).map(y=>({...y,type:"task"})),...(g.documents||[]).map(y=>({...y,type:"document"}))];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(n.trash))}catch{}await ye(),x(i("تمت الاستعادة بنجاح.","Restored successfully."))}catch(g){x(g.message,!0)}finally{M.delete(f),l.disabled=!1}return}if(u==="filter-trash"){if(!P()&&!I("manage_trash"))return;n.trashFilter=l.dataset.filter,requestAnimationFrame(()=>C());return}if(u==="purge-trash-item"){if(!P()&&!I("manage_trash")){x(i("غير مصرح لك بحذف العناصر نهائياً من سلة المهملات.","Permission denied to permanently delete trash items."),!0);return}const d=l.dataset.type,c=l.dataset.id;if(!d||!c)return;const f=`purge_${d}_${c}`;if(M.has(f)||!window.confirm(i("هل أنت متأكد من الحذف النهائي لهذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.","Are you sure you want to permanently delete this item? This action cannot be undone.")))return;M.add(f),l.disabled=!0;try{await j(`/api/trash/${encodeURIComponent(d)}/${encodeURIComponent(c)}`,{method:"DELETE"});const g=await j("/api/trash");n.trash=Array.isArray(g)?g:g.trash||[...(g.projects||[]).map(y=>({...y,type:"project"})),...(g.tasks||[]).map(y=>({...y,type:"task"})),...(g.documents||[]).map(y=>({...y,type:"document"}))];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(n.trash))}catch{}C(),x(i("تم حذف العنصر نهائياً بنجاح.","Item permanently deleted."))}catch(g){x(g.message,!0)}finally{M.delete(f),l.disabled=!1}return}if(u==="empty-trash"){if(!P()&&!I("manage_trash")){x(i("غير مصرح لك بإفراغ سلة المهملات.","Permission denied to empty trash."),!0);return}if(!window.confirm(i("هل أنت متأكد تماماً من إفراغ سلة المهملات بالكامل؟ سيتم مسح كافة العناصر المحذوفة نهائياً ولا يمكن استرجاعها.","Are you sure you want to empty the entire recycle bin? All items will be permanently erased.")))return;try{await j("/api/trash/empty",{method:"DELETE"}),n.trash=[];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache","[]")}catch{}C(),x(i("تم إفراغ سلة المهملات بالكامل بنجاح.","Trash bin emptied successfully."))}catch(d){x(d.message,!0)}return}if(u==="open-role"){if(!P()&&!I("manage_roles")){x(i("غير مصرح لك بتعديل الأدوار والصلاحيات.","Permission denied to modify roles."),!0);return}const d=n.data.roles.find(c=>c.id===l.dataset.roleId);if(d){const{openRoleModal:c}=await ie(async()=>{const{openRoleModal:f}=await import("./feature-settings-NOsUHzwk.js").then(g=>g.t);return{openRoleModal:f}},__vite__mapDeps([0]));c(d)}return}if(u==="delete-role"){if(!P()&&!I("manage_roles")){x(i("غير مصرح لك بحذف الأدوار.","Permission denied to delete roles."),!0);return}if(!window.confirm(S("confirmDeleteRole")))return;const d=l.dataset.roleId,c=[...n.data.roles||[]];n.data.roles=n.data.roles.filter(f=>f.id!==d),C(),q();try{await j(`/api/roles/${d}`,{method:"DELETE"}),await ye(!0),x(i("تم حذف الدور.","Role deleted."))}catch(f){n.data.roles=c,C(),x(f.message,!0)}return}if(u==="export-csv"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}yo();return}if(u==="print-portfolio-pdf"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لطباعة التقارير.","You do not have permission to print reports."),!0);return}bo();return}if(u==="export-disciplines-excel"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportDisciplinesExcel:d}=await Oa();await d();return}if(u==="export-team-workload-excel"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportTeamWorkloadExcel:d}=await Oa();await d();return}if(u==="export-risks-excel"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportRisksExcel:d}=await Oa();await d();return}if(u==="export-drawings-excel"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportDrawingsExcel:d}=await Oa();await d();return}if(u==="export-project"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}ho(l.dataset.projectId);return}if(u==="export-project-pdf"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}Kn(l.dataset.projectId,!1);return}if(u==="export-project-client-pdf"){if(!I("export_reports")&&!P()){x(i("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}Kn(l.dataset.projectId,!0);return}if(u==="export-audit-xls"){if(!I("view_audit_logs")&&!P()){x(i("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const{exportAuditLogsXLS:d}=await Na();d();return}if(u==="print-audit-pdf"){if(!I("view_audit_logs")&&!P()){x(i("ليس لديك صلاحية لطباعة سجل الرقابة.","You do not have permission to print audit logs."),!0);return}const{printAuditReport:d}=await Na();d();return}if(u==="load-full-audit"){if(!P()&&!I("view_audit_logs")){x(i("غير مصرح لك باستعراض سجل التدقيق الكامل.","Permission denied to view full audit logs."),!0);return}const{fetchFullAuditHistory:d}=await Na();d();return}if(u==="reset-audit-filters"){n.auditFilterAction="all",n.auditFilterEntity="all",n.auditFilterUser="all",n.auditSearchQuery="",C();return}}var it=null;function rd(e){const t=e.target,a=t.closest?.("#task-form");if(a&&!ko.has(t.id)&&Fe(a),t.id==="task-library-search"){const p=document.getElementById("task-library-options"),l=document.getElementById("task-template-select");p&&(p.innerHTML=Da(n.data?.templates||[],l?.value||"",t.value||""));return}if(t.id==="primary-assignee-search"){Ao(t.value||"");return}if(t.id==="assignee-combobox-search"){const p=t.value.trim();kn(p);const l=document.getElementById("btn-add-external-quick");l&&(l.style.display=p.length>1?"inline-flex":"none");return}if(t.id==="task-title-ar"&&a){const p=a.querySelector("#task-title-en");p&&(p.value="");const l=document.getElementById("task-header-title");l&&(l.textContent=t.value?.trim()||i("مهمة هندسية جديدة","New Engineering Task"))}if(e.target.name==="content"&&e.target.closest("#task-comment-form")){const p=e.target.value,l=p.match(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/),u=document.getElementById("mention-dropdown");if(l){const d=l[1].toLowerCase(),c=(n.data?.users||[]).filter(y=>y.status!=="inactive").filter(y=>`${y.name||""} ${y.nameEn||""} ${y.email||""}`.toLowerCase().includes(d)),f=!d||"all".startsWith(d)||"الكل".startsWith(d)||"everyone".startsWith(d)||"الجميع".startsWith(d)||"فريق".startsWith(d);let g="";f&&(g+=`
          <div class="mention-option collective-mention" data-username="all" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);background:rgba(20,184,166,0.06);">
            <div style="width:28px;height:28px;border-radius:50%;background:var(--brand-teal);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">${w("megaphone",14)}</div>
            <div style="display:flex;flex-direction:column;gap:1px;text-align:start;">
              <strong style="font-size:12px;color:var(--brand-teal);">@all · ${i("الكل / الجميع (منشن لكافة الفريق والمدير)","Everyone (Team & Management)")}</strong>
              <span style="font-size:10px;color:var(--muted);">${i("إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة عبر واتساب","Direct WhatsApp alert to all project members & managers")}</span>
            </div>
          </div>
        `),c.length&&(g+=c.map(y=>{const h=(y.name||y.nameEn||y.email||"user").trim().split(/\s+/)[0];return`
            <div class="mention-option" data-username="${m(h)}" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line);">
              ${Y(y,"avatar-sm")}
              <span style="font-size:12px;">${m(i(y.name,y.nameEn||y.name))}</span>
            </div>
          `}).join("")),g?(u.innerHTML=g,u.style.display="block",u.querySelectorAll(".mention-option").forEach(y=>{y.onclick=()=>{const h=y.dataset.username;e.target.value=p.replace(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/,`@${h} `),u.style.display="none",e.target.focus()}})):u.style.display="none"}else u.style.display="none"}if(e.target.dataset.action==="search-trash-input"){n.trashQuery=e.target.value;const p=(e.target.value||"").trim().toLowerCase(),l=document.querySelectorAll(".trash-card, .trash-item, .trash-row, .table-trash tbody tr");if(l.length){l.forEach(d=>{const c=d.textContent.toLowerCase();d.style.display=!p||c.includes(p)?"":"none"});return}const u=e.target.selectionStart;clearTimeout(it),it=setTimeout(()=>{C();const d=document.querySelector('[data-action="search-trash-input"]');if(d){d.focus({preventScroll:!0});try{d.setSelectionRange(u,u)}catch{}}},180);return}if(e.target.dataset.action==="search-audit-input"){n.auditSearchQuery=e.target.value;const p=(e.target.value||"").trim().toLowerCase(),l=document.querySelectorAll(".audit-row, .table-audit tbody tr");if(l.length){l.forEach(d=>{const c=d.textContent.toLowerCase();d.style.display=!p||c.includes(p)?"":"none"});return}const u=e.target.selectionStart;clearTimeout(it),it=setTimeout(()=>{C();const d=document.querySelector('[data-action="search-audit-input"]');if(d){d.focus({preventScroll:!0});try{d.setSelectionRange(u,u)}catch{}}},180);return}const r=e.target.dataset.search||(e.target.dataset.action==="search-documents"?"documents":null);if(!r)return;const o=(e.target.value||"").trim().toLowerCase();if(n.searches[r]=e.target.value,r==="tasks"){const p=V(o),l=new Map((n.data?.tasks||[]).map(u=>[u.id,u]));document.querySelectorAll(".task-card").forEach(u=>{const d=l.get(u.dataset.taskId);if(d){u.style.display=Ia(d)?"":"none";return}if(!p){u.style.display="";return}const c=V(u.querySelector("h4, .task-card-title, strong")?.textContent||""),f=V(u.querySelector(".task-code, .badge")?.textContent||""),g=u.querySelector(".task-primary-name, .task-assignee, .avatar"),y=V(g?.getAttribute("title")||g?.textContent||""),h=c.includes(p)||f.includes(p)||y.includes(p);u.style.display=h?"":"none"}),document.querySelectorAll(".board-column").forEach(u=>{const d=u.querySelectorAll('.task-card:not([style*="display: none"])'),c=u.querySelector(".board-count");c&&(c.textContent=String(d.length));const f=u.querySelector(".empty");f&&(f.style.display=d.length===0?"":"none")});return}if(r==="documents"){const p=document.querySelectorAll(".doc-row, .documents-table tbody tr, .doc-blueprint-card");if(!p.length){const $=e.target.selectionStart;clearTimeout(it),it=setTimeout(()=>{C();const T=document.querySelector('[data-search="documents"], [data-action="search-documents"]');if(T){T.focus({preventScroll:!0});try{T.setSelectionRange($,$)}catch{}}},200);return}const l=V(o),u=new Map((n.data?.documents||[]).map($=>[$.id,$])),d=new Map((n.data?.projects||[]).map($=>[$.id,$])),c=n.docProjectFilter||"all",f=n.docStatusFilter||"all";let g=0,y=0,h=0;p.forEach($=>{const T=$.dataset.docId||$.querySelector("[data-doc-id]")?.dataset?.docId,E=T?u.get(T):null;let A=!l||V($.textContent||"").includes(l);if(E&&A&&(c!=="all"&&E.projectId!==c&&(A=!1),f!=="all"&&(E.status||"draft")!==f&&(A=!1),A&&l)){const _=d.get(E.projectId);A=V(`${E.originalName||E.name||""} ${_?.code||""} ${_?.nameAr||""} ${_?.nameEn||""} ${$.textContent||""}`).includes(l)}if($.style.display=A?"":"none",A){g++;const _=E?.status||"draft";_==="approved"?y++:_==="review"&&h++}});const b=document.querySelectorAll(".documents-stats-strip strong");b.length>=2&&(b[0].textContent=String(y),b[1].textContent=String(h));const v=document.querySelector(".page-actions .badge-pulse span");v&&(v.textContent=`${g} ${i("مخرج","files")}`);const k=document.querySelector(".documents-grid, .documents-table");if(k){let $=document.getElementById("documents-search-empty");g===0?($||($=document.createElement("div"),$.id="documents-search-empty",$.className="empty",$.style.cssText="grid-column:1/-1;padding:32px 16px;text-align:center;",$.innerHTML=`${w("document",20)}<span>${i("لا توجد ملفات مطابقة للبحث الحالي.","No documents match your current search.")}</span>`,k.appendChild($)),$.style.display=""):$&&($.style.display="none")}return}if(r==="projects"){document.querySelectorAll(".project-card, .project-row").forEach(p=>{if(!o){p.style.display="";return}const l=p.textContent.toLowerCase();p.style.display=l.includes(o)?"":"none"});return}if(r==="templates"){document.querySelectorAll(".template-item").forEach(p=>{if(!o){p.style.display="";return}const l=p.textContent.toLowerCase();p.style.display=l.includes(o)?"":"none"});return}const s=e.target.selectionStart;clearTimeout(it),it=setTimeout(()=>{C();const p=document.querySelector(`[data-search="${r}"], [data-action="search-documents"]`);if(p){p.focus({preventScroll:!0});try{p.setSelectionRange(s,s)}catch{}}},250)}async function od(e){if(e.target.dataset.action==="filter-diagnostics-severity"){const{setDiagnosticsSeverityFilter:t}=await wt();t(e.target.value),C();return}if(e.target.dataset.action==="filter-diagnostics-status"){const{setDiagnosticsStatusFilter:t}=await wt();t(e.target.value),C();return}if(e.target.dataset.action==="change-doc-status"||e.target.classList.contains("doc-status-select")){const t=e.target,a=t.dataset.docId,r=t.value;if(!a)return;const o=n.data?.documents?.find(l=>l.id===a),s=`doc_status_${a}`;if(M.has(s))return;const p=o?.status||"draft";M.add(s),t.disabled=!0;try{const l=await j(`/api/documents/${encodeURIComponent(a)}`,{method:"PATCH",body:JSON.stringify({status:r})});o&&(o.status=l?.document?.status||r),l?.queued&&K(n.data),await ye(!0),x(i("تم تحديث حالة المخطط بنجاح","Drawing status updated"))}catch(l){t.value=p,o&&(o.status=p),x(l.message,!0)}finally{M.delete(s),t.disabled=!1}return}if(e.target.dataset.action==="filter-report-project"){n.reportProjectFilter=e.target.value,C();return}if(e.target.dataset.action==="filter-report-timeframe"){n.reportTimeframe=e.target.value,C();return}if(e.target.dataset.action==="doc-project-filter"){n.docProjectFilter=e.target.value,C();return}if(e.target.dataset.action==="doc-discipline-filter"){n.docDisciplineFilter=e.target.value,C();return}if(e.target.dataset.action==="doc-status-filter"){n.docStatusFilter=e.target.value,C();return}if(e.target.dataset.action==="doc-sort-order"){n.docSortOrder=e.target.value,C();return}if(e.target.dataset.action==="filter-project-docs-task"){n.docTaskFilter=e.target.value,C();return}if(e.target.dataset.action==="filter-audit-action"){n.auditFilterAction=e.target.value,C();return}if(e.target.dataset.action==="filter-audit-entity"){n.auditFilterEntity=e.target.value,C();return}if(e.target.dataset.action==="filter-audit-user"){n.auditFilterUser=e.target.value,C();return}if(e.target.dataset.action==="sort-project-tasks"||e.target.dataset.action==="sort-my-tasks"){ri(e.target.value),C();return}if(e.target.form?.id==="task-form"&&!ko.has(e.target.id)&&Fe(e.target.form),e.target.name==="templateId"&&e.target.form?.id==="task-form"){_o(e.target.form,e.target.value);return}if(e.target.name==="status"&&e.target.form?.id==="task-form"){$o(e.target.form,e.target.value);return}if(e.target.name==="priority"&&e.target.form?.id==="task-form"){So(e.target.form,e.target.value);return}if(e.target.name==="assigneeId"&&e.target.form?.id==="task-form"){ei(e.target.form,e.target.value);return}if(e.target.id==="task-due-date"&&e.target.form?.id==="task-form"){To(e.target.value);return}if(e.target.id==="task-project-select"&&e.target.form?.id==="task-form"){const t=document.getElementById("task-header-project-badge"),a=(n.data?.projects||[]).find(r=>r.id===e.target.value);t&&a&&(t.textContent=`${a.code} · ${i(a.nameAr,a.nameEn)}`);return}if(e.target.dataset.action==="task-project-filter"){n.taskProjectFilter=e.target.value,C();return}if(e.target.dataset.action==="task-priority-filter"){n.taskPriorityFilter=e.target.value,C();return}if(e.target.id==="sort-projects"||e.target.dataset?.action==="sort-projects"){n.projectSort=e.target.value,C();return}if(e.target.id==="task-upload-input"){const t=e.target.files;if(!t||!t.length)return;const a=e.target.dataset.taskId;try{await ji(t,a)}finally{e.target.value=""}return}if(e.target.id==="user-avatar-file-input"){const t=e.target.files?.[0];if(!t)return;if(t.size>2621440){x(i("حجم الصورة كبير جداً، الحد الأقصى المسموح به هو 2 ميغابايت.","Image is too large. Maximum allowed size is 2MB."),!0),e.target.value="";return}if(!t.type.startsWith("image/")){x(i("يرجى اختيار ملف صورة صالح (JPG, PNG, WebP).","Please select a valid image file (JPG, PNG, WebP)."),!0),e.target.value="";return}try{x(i("جاري معالجة ورفع صورتك الشخصية...","Processing & uploading avatar..."));const a=await tr(t,256,256),r=await j("/api/users/me",{method:"PATCH",body:JSON.stringify({avatarUrl:a})});if(r.user){n.data.user={...n.data.user,...r.user};const o=(n.data.users||[]).findIndex(s=>s.id===n.data.user.id);o!==-1&&(n.data.users[o]={...n.data.users[o],...r.user})}e.target.value="",H(),Za(),x(i("تم تحديث صورتك الشخصية وتثبيتها بنجاح!","Avatar updated successfully!"))}catch(a){e.target.value="",x(a.message,!0)}return}if(e.target.id==="company-logo-file-input"){if(!P()&&!I("manage_settings")){x(i("غير مصرح لك بتغيير شعار الشركة.","Permission denied to change company logo."),!0),e.target.value="";return}const t=e.target.files?.[0];if(!t)return;if(t.size>3145728){x(i("حجم الشعار كبير جداً، الحد الأقصى هو 3 ميغابايت.","Logo is too large. Maximum allowed size is 3MB."),!0),e.target.value="";return}if(!t.type.startsWith("image/")){x(i("يرجى اختيار ملف صورة أو شعار صالح.","Please select a valid logo image file."),!0),e.target.value="";return}try{x(i("جاري معالجة ورفع شعار الشركة...","Uploading company logo..."));const a=await tr(t,400,400),r=await j("/api/company",{method:"PATCH",body:JSON.stringify({logoUrl:a})});if(r.company){if(n.data.company={...n.data.company,...r.company},typeof localStorage<"u"&&r.company.logoUrl){const o=re()?"darc_demo_company_logo":"darc_company_logo";try{localStorage.setItem(o,r.company.logoUrl)}catch{}}n.data&&K(n.data)}e.target.value="",H(),Za(),x(i("تم تحديث وتثبيت شعار مساحة العمل بنجاح!","Company logo updated successfully!"))}catch(a){e.target.value="",x(a.message,!0)}return}}function tr(e,t=300,a=300){return new Promise((r,o)=>{const s=new FileReader;s.onerror=()=>o(new Error(i("فشل قراءة ملف الصورة.","Failed to read image file."))),s.onload=()=>{const p=new Image;p.onerror=()=>o(new Error(i("صيغة الصورة تالفة أو غير صالحة.","Corrupted or invalid image format."))),p.onload=()=>{try{const l=p.naturalWidth||p.width,u=p.naturalHeight||p.height;if(l>4096||u>4096||l*u>16e6){o(new Error(i("أبعاد الصورة ضخمة جداً وغير آمنة (Pixel Flood Blocked). يرجى اختيار صورة قياسية.","Image dimensions too large (Pixel Flood Blocked). Please select a standard image.")));return}let d=l,c=u;if(d>t||c>a){const b=Math.min(t/d,a/c);d=Math.round(d*b),c=Math.round(c*b)}const f=document.createElement("canvas");f.width=d,f.height=c;const g=f.getContext("2d");g.imageSmoothingEnabled=!0,g.imageSmoothingQuality="high",g.drawImage(p,0,0,d,c);let y="image/webp",h=f.toDataURL(y,.82);h.startsWith("data:image/webp")||(y="image/jpeg",h=f.toDataURL(y,.82)),h.length>184320&&(h=f.toDataURL(y,.65)),r(h)}catch{o(new Error(i("تعذر معالجة وضغط الصورة.","Failed to process and compress image.")))}},p.src=s.result},s.readAsDataURL(e)})}var ar=26214400,sd=16777216,Ba=8388608,dd=3,nr=!1,wa=null;function Xe(e="Upload cancelled"){const t=new Error(e);return t.name="AbortError",t}function Va(e){return!!(e&&(e.name==="AbortError"||e.code==="ABORT_ERR"))}function Mn(e,t){const a=t?Ba:sd;return e<=Ba?e:t||e<=104857600?Ba:a}function ld(e,t){return t?.aborted?Promise.reject(Xe()):new Promise((a,r)=>{const o=setTimeout(()=>{t&&s&&t.removeEventListener("abort",s),a()},e),s=()=>{clearTimeout(o),r(Xe())};t&&t.addEventListener("abort",s,{once:!0})})}function ir(e){const t=Math.max(0,Number(e)||0);return t>=1073741824?`${(t/1073741824).toFixed(2)} GB`:`${(t/1048576).toFixed(1)} MB`}function rr(e,t=!1){const a=Math.max(0,Math.round(Number(e)||0));if(a<60)return t?`${a} s`:`${a} ${i("ثانية","s")}`;const r=Math.floor(a/60),o=a%60;return t?`${r}m`:`${r}:${String(o).padStart(2,"0")} ${i("دقيقة","min")}`}function ti({url:e,chunk:t,contentRange:a,headers:r={},onProgress:o,signal:s=null}){return s?.aborted?Promise.reject(Xe()):new Promise((p,l)=>{const u=new XMLHttpRequest;let d=!1;const c=()=>{if(!d)try{u.abort()}catch{}},f=()=>{d=!0,s&&s.removeEventListener("abort",c)};s&&s.addEventListener("abort",c,{once:!0}),u.open("PUT",e,!0),e.includes("/api/")&&(u.withCredentials=!0);for(const[g,y]of Object.entries(r))u.setRequestHeader(g,y);a&&u.setRequestHeader("Content-Range",a),u.upload&&o&&(u.upload.onprogress=g=>{g.lengthComputable&&o(g.loaded)}),u.onload=()=>{f(),p({status:u.status,ok:u.status>=200&&u.status<300,headers:{get:g=>u.getResponseHeader(g)},responseText:u.responseText,json:()=>{try{return JSON.parse(u.responseText)}catch{return{}}}})},u.onabort=()=>{f(),l(Xe())},u.onerror=()=>{f(),l(new Error("Network connection error"))},u.ontimeout=()=>{f(),l(new Error("Upload chunk timeout"))},u.timeout=18e4,u.send(t)})}async function cd(e,t,a=!1,r=null){if(a||r?.aborted)return null;try{const o=await ti({url:e,chunk:new Blob([]),contentRange:`bytes */${t}`,signal:r});if(o.status===308){const s=o.headers.get("Range");if(s){const p=s.match(/bytes=0-(\d+)/);if(p&&p[1])return parseInt(p[1],10)+1}return 0}if(o.ok)return{completed:!0,data:typeof o.json=="function"?await Promise.resolve(o.json()):{}}}catch(o){if(Va(o))throw o}return null}var Ja=null,xa=null,ka=null;function Do({projectName:e,taskName:t,totalFiles:a,jobId:r=null}){Ja&&(clearTimeout(Ja),Ja=null),xa&&(clearTimeout(xa),xa=null);let o=document.getElementById("floating-upload-manager");if(o){o.style.opacity="1",o.style.transform="none";const s=o.querySelector("#fum-proj-text"),p=o.querySelector("#fum-task-text"),l=o.querySelector("#fum-indicator"),u=o.querySelector("#fum-header-title"),d=o.querySelector("#fum-cancel-btn"),c=o.querySelector("#fum-close-btn"),f=o.querySelector("#fum-progress-fill"),g=o.querySelector("#fum-pct-text"),y=o.querySelector("#fum-status-badge");s&&e&&(s.textContent=e),p&&t&&(p.textContent=t),l&&(l.className="toast-icon-badge upload",l.innerHTML=w("upload",14)),u&&(u.textContent=i("رفع الملفات في الخلفية","Background File Upload")),d&&(d.style.display="inline-block",d.disabled=!1,d.textContent=i("إلغاء","Cancel")),c&&(c.style.display="none"),f&&(f.style.width="0%"),g&&(g.textContent="0%"),y&&(y.style.display="none")}else{o=document.createElement("div"),o.id="floating-upload-manager",o.setAttribute("dir",n.lang==="ar"?"rtl":"ltr"),o.style.cssText=`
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
            ${w("upload",14)}
          </span>
          <strong id="fum-header-title" style="font-size:12.5px;color:var(--ink);">${i("رفع الملفات في الخلفية","Background File Upload")}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button id="fum-cancel-btn" type="button" style="background:var(--red-soft);border:1px solid var(--red);color:var(--red);cursor:pointer;padding:2px 8px;font-size:11px;font-weight:700;line-height:1.3;border-radius:6px;" title="${i("إلغاء الرفع","Cancel upload")}">${i("إلغاء","Cancel")}</button>
          <button id="fum-minimize-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;" title="${i("تصغير / توسيع","Minimize / Expand")}">—</button>
          <button id="fum-close-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;display:none;" title="${i("إغلاق","Close")}">${w("close",13)}</button>
        </div>
      </div>
      <div id="fum-body" style="padding:12px 14px;display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:var(--ink-soft);">
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${i("المشروع:","Project:")}</span>
            <span id="fum-proj-text" style="color:var(--ink);font-weight:600;">${m(e||"—")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${i("المهمة:","Task:")}</span>
            <span id="fum-task-text" style="color:var(--ink-soft);">${m(t||"—")}</span>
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
    `,document.body.appendChild(o);const s=o.querySelector("#fum-minimize-btn"),p=o.querySelector("#fum-body");s.addEventListener("click",()=>{const u=p.style.display==="none";p.style.display=u?"flex":"none",s.textContent=u?"—":"+"});const l=o.querySelector("#fum-cancel-btn");l.addEventListener("click",()=>{wa&&(l.disabled=!0,l.textContent=i("جاري الإلغاء...","Cancelling..."),wa.abort())}),o.querySelector("#fum-close-btn").addEventListener("click",()=>{o.remove()})}return o}function Mt({fileName:e,fileIndex:t,totalFiles:a,pct:r,loadedMB:o,fileSizeMB:s,speedMBs:p,etaText:l,statusNote:u,isError:d,isCancelled:c,isDone:f,jobId:g=null}){if(g&&ka&&g!==ka)return;const y=document.getElementById("floating-upload-manager");if(!y)return;const h=y.querySelector("#fum-file-text"),b=y.querySelector("#fum-count-text"),v=y.querySelector("#fum-progress-fill"),k=y.querySelector("#fum-pct-text"),$=y.querySelector("#fum-speed-text"),T=y.querySelector("#fum-eta-text"),E=y.querySelector("#fum-status-badge"),A=y.querySelector("#fum-indicator"),_=y.querySelector("#fum-header-title"),L=y.querySelector("#fum-cancel-btn"),B=y.querySelector("#fum-close-btn");e&&h&&(h.textContent=e),b&&t&&a&&(b.textContent=`(${t}/${a})`),v&&typeof r=="number"&&(v.style.width=`${r}%`),k&&typeof r=="number"&&(k.textContent=`${r}%`),$&&o!==void 0&&s!==void 0&&($.textContent=`${o} / ${s} • ${p||"0.0"} MB/s`),T&&l&&(T.textContent=`${i("متبقي:","ETA:")} ${l}`),u&&E?(E.style.display="block",E.textContent=u,E.style.background=d?"var(--red-soft)":"var(--amber-soft)",E.style.color=d?"var(--red)":"var(--amber)",E.style.border=d?"1px solid var(--red)":"1px solid var(--amber)"):!d&&!f&&!c&&E&&(E.style.display="none"),f?(A&&(A.className="toast-icon-badge success",A.innerHTML=w("check",14)),_&&(_.textContent=i("اكتمل الرفع بنجاح!","Upload Complete!")),k&&(k.textContent="100%"),v&&(v.style.width="100%"),L&&(L.style.display="none"),B&&(B.style.display="inline-block"),E&&(E.style.display="block",E.style.background="var(--mint)",E.style.color="var(--teal-dark)",E.style.border="1px solid var(--mint-strong)",E.textContent=i("تم التوثيق والرفع إلى الخادم بنجاح.","Document saved & uploaded to server.")),Ja=setTimeout(()=>{y&&y.parentNode&&(y.style.opacity="0",y.style.transform="translateY(12px)",xa=setTimeout(()=>{xa=null,y.remove()},300))},4500)):c?(A&&(A.className="toast-icon-badge warning",A.innerHTML=w("alert",14)),_&&(_.textContent=i("تم إلغاء الرفع","Upload Cancelled")),L&&(L.style.display="none"),B&&(B.style.display="inline-block")):d&&(A&&(A.className="toast-icon-badge error",A.innerHTML=w("alert",14)),_&&(_.textContent=i("فشل في الرفع","Upload Failed")),L&&(L.style.display="none"),B&&(B.style.display="inline-block"))}async function ji(e,t){if(!e||!e.length||!t)return;const a=n.data?.tasks?.find(r=>r.id===t);return Pi({files:e,taskId:t,projectId:a?.projectId,status:"draft",isTaskModal:!0})}function or(e,t){if(!e||!e.id)return;n.data=n.data||{},n.data.documents=Array.isArray(n.data.documents)?n.data.documents:[];const a=n.data.documents.findIndex(r=>r.id===e.id);if(a!==-1?n.data.documents[a]={...n.data.documents[a],...e}:n.data.documents.unshift(e),ke(),typeof window<"u"&&window.__docBlobCache&&t){const r=t.name||e.originalName||"",o=t.type||e.mimeType||"",s=t.size??e.size??0;if(mr(r,o,s))try{const p=URL.createObjectURL(t);window.__docBlobCache.set(e.id,p,s)}catch{}}}async function Pi({files:e,projectId:t=null,taskId:a=null,discipline:r="عام",status:o="draft",isTaskModal:s=!1}){if(!e||!e.length)return;if(typeof navigator<"u"&&!navigator.onLine){x(i("لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.","Cannot upload drawings or files while offline. Please connect to the internet first."),!0);return}const p=a?n.data?.tasks?.find(R=>R.id===a):null;if(p&&!kt(p)){x(i("ليس لديك صلاحية لرفع أو إرفاق ملفات في هذه المهمة.","You do not have permission to attach files to this task."),!0);return}if(!p&&!P()&&!I("upload_documents")&&!I("edit_tasks")){x(i("ليس لديك صلاحية لرفع المخططات والملفات.","You do not have permission to upload documents."),!0);return}const l=t||p?.projectId,u=l?n.data?.projects?.find(R=>R.id===l):null,d=n.data?.documents?n.data.documents.filter(R=>!R.deletedAt&&!R.deleted_at&&(a?(R.taskId||R.task_id)===a:R.projectId===l)):[],c=u&&(u.nameEn||u.nameAr)||"Project",f=p?p.titleEn||p.titleAr||"General":r||"General",g=u?i(u.nameAr,u.nameEn||u.nameAr):"Project",y=p?i(p.titleAr,p.titleEn||p.titleAr):r||"General",h={},b=(R,O)=>{const F=`${(R||"").toLowerCase()}|${(O||"").toLowerCase()}`;if(h[F]!==void 0)return h[F]+=1,h[F];let ne=0;const me=(R||"").toLowerCase();return d.forEach(Oe=>{const Se=(Oe.originalName||"").toLowerCase();if(Se.endsWith(O)&&(!me||Se.includes(me))){const Be=Se.match(/_v(\d+)\./);Be&&parseInt(Be[1],10)>ne&&(ne=parseInt(Be[1],10))}}),h[F]=ne+1,h[F]},v=()=>{if(!s||!a)return!1;const R=document.getElementById("task-dropzone"),O=document.getElementById("task-upload-input");return R?.dataset?.taskId===a||O?.dataset?.taskId===a},k=v()?document.getElementById("upload-progress-container"):null,$=v()?document.getElementById("task-dropzone"):null;k&&(k.style.display="block"),$&&($.style.pointerEvents="none");const T=Symbol("uploadJob");ka=T,Do({projectName:g,taskName:y,totalFiles:e.length,jobId:T});let E=null;const A=R=>(R.preventDefault(),R.returnValue=i("جاري رفع ملفات هندسية كبيرة. مغادرة الصفحة ستوقف الرفع.","Uploading large engineering files. Leaving will abort upload."),R.returnValue);if(typeof window<"u"&&(window.addEventListener("beforeunload",A),"wakeLock"in navigator))try{navigator.wakeLock.request("screen").then(R=>{E=R}).catch(()=>{})}catch{}const _=!!(n.data?.isDemo||n.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo"),L=_?10485760:10737418240,B=R=>(R||"").replace(/[/\\:*?"<>|\x00-\x1f\x7f-\x9f\u202A-\u202E\u2066-\u2069]/g,"-").replace(/\s+/g,"_").trim(),ae=B(c)||"Project",$e=B(f)||"General",z=[];for(let R=0;R<e.length;R++){const O=e[R];if(!O.size||O.size===0){x(i(`الملف "${O.name}" فارغ لا يحتوي على بيانات.`,`File "${O.name}" is empty.`),!0);continue}if(O.size>L){const Se=_?"10MB":"10GB";x(i(`حجم الملف "${O.name}" يتجاوز الحد الأقصى المسموح (${Se}).`,`File "${O.name}" exceeds ${Se} limit.`),!0);continue}if(cn(O)){x(i(`صيغة الملف "${O.name}" غير مسموح بها لأسباب أمنية.`,`File type for "${O.name}" is not permitted for security reasons.`),!0);continue}const F=O.name.lastIndexOf("."),ne=F!==-1?O.name.substring(F).toLowerCase():"",me=B(F!==-1?O.name.substring(0,F):O.name)||"Drawing",Oe=b(me,ne);z.push({index:z.length,file:O,compiledName:`${ae}_${$e}_${me}_v${Oe}${ne}`})}const U=typeof AbortController<"u"?new AbortController:{signal:{aborted:!1},abort(){this.signal.aborted=!0}};wa=U;const Ne=()=>{if(C(!0),v()&&a){const R=n.data?.tasks?.find(F=>F.id===a),O=document.getElementById("task-documents-list");O&&R&&(O.innerHTML=$a(R)),dn(a)}};try{if(!z.length){Mt({jobId:T,isError:!0,statusNote:i("لم يتم رفع أي ملف.","No valid files were uploaded.")});return}const R=z.reduce((ce,N)=>ce+N.file.size,0),O=ir(R),F=new Array(z.length).fill(0);let ne=0,me=0,Oe=Date.now(),Se=0,Be=0;const ze=({activeFileName:ce=null,statusNote:N=null,force:ve=!1}={})=>{const Ae=Date.now(),Je=F.reduce((pe,nt,Ee)=>pe+Math.min(nt,z[Ee].file.size),0),It=(Ae-Oe)/1e3,ft=Je-Se;if(It>=.25&&ft>0){const pe=ft/It;me=me>0?.3*pe+.7*me:pe,Oe=Ae,Se=Je}if(!ve&&!N&&Ae-Be<120)return;Be=Ae;const mt=Math.min(100,Math.round(Je/Math.max(R,1)*100)),G=ir(Je),Ge=me>0?me:Je/Math.max((Ae-Oe)/1e3,.25),Ke=(Math.max(Ge,0)/1048576).toFixed(1),gt=Math.max(0,R-Je),oe=Ge>1,yt=oe?Math.round(gt/Ge):0,Z=oe?rr(yt,!1):"...",ge=oe?rr(yt,!0):"...",X=Math.min(z.length,ne+1);if(v()){const pe=document.getElementById("upload-progress-bar"),nt=document.getElementById("upload-progress-percent"),Ee=document.getElementById("upload-progress-text"),aa=document.getElementById("upload-progress-container");if(aa&&(aa.style.display="block"),pe&&(pe.style.width=`${mt}%`),nt&&(nt.textContent=`${mt}%`),Ee){const An=ce||z[Math.min(ne,z.length-1)]?.file?.name||"";Ee.textContent=`${i("رفع إلى الخادم","Uploading to server")} (${X}/${z.length}): ${An} — ${G} / ${O} (${mt}%) • ${Ke} MB/s • ${i("متبقي:","ETA:")} ${Z}`}}Mt({jobId:T,fileName:ce||z[Math.min(ne,z.length-1)]?.file?.name,fileIndex:X,totalFiles:z.length,pct:mt,loadedMB:G,fileSizeMB:O,speedMBs:Ke,etaText:ge,statusNote:N})};ze({activeFileName:z[0].file.name,statusNote:_?i("جاري توثيق الملفات في بيئة العرض...","Registering demo files..."):i("بدء جلسة الرفع المستأنف...","Starting resumable session..."),force:!0});const D=async ce=>{const{file:N,index:ve,compiledName:Ae}=ce;if(U.signal.aborted)throw Xe();const Je=async()=>{const oe=(await j("/api/documents/finalize",{method:"POST",signal:U.signal,body:JSON.stringify({driveFileId:`demo_${Date.now()}_${ve}`,projectId:l,taskId:a,compiledName:Ae,mimeType:N.type||"application/octet-stream",size:N.size,status:o})}))?.document;if(!oe||!oe.id)throw new Error(i("فشل حفظ المستند في بيئة العرض.","Failed to register demo document."));F[ve]=N.size,ne++,or(oe,N),Ne(),ze({activeFileName:N.name,force:!0})};if(_){await Je();return}const It=await j("/api/documents/session",{method:"POST",signal:U.signal,skipCrossTabBroadcast:!0,skipBootstrapInvalidation:!0,body:JSON.stringify({compiledName:Ae,mimeType:N.type||"application/octet-stream",projectId:l,taskId:a,size:N.size})});if(It?.isDemo){await Je();return}const ft=It?.sessionUrl,mt=It?.uploadToken||"";if(!ft)throw new Error(i("تعذر إنشاء جلسة رفع على الخادم.","Failed to create upload session."));let G=0,Ge=null,Ke=null,gt=nr;for(;G<N.size;){if(U.signal.aborted)throw Xe();let oe=0,yt=!1;for(;!yt&&oe<5;){if(U.signal.aborted)throw Xe();try{let Z;if(!gt){const X=Math.min(G+Mn(N.size,!1),N.size),pe=N.slice(G,X),nt=`bytes ${G}-${X-1}/${N.size}`;try{Z=await ti({url:ft,chunk:pe,contentRange:nt,headers:{},signal:U.signal,onProgress:Ee=>{F[ve]=Math.min(N.size,G+Ee),ze({activeFileName:N.name})}})}catch(Ee){if(Va(Ee))throw Ee;console.warn("[Upload] Direct GDrive upload failed, trying backend proxy:",Ee.message),gt=!0,(typeof navigator>"u"||navigator.onLine!==!1)&&(nr=!0)}}if(gt){const X=Math.min(G+Mn(N.size,!0),N.size),pe=N.slice(G,X),nt=`bytes ${G}-${X-1}/${N.size}`,Ee={projectId:l,taskId:a,compiledName:Ae,mimeType:N.type,size:N.size,status:o},aa={"x-session-url":ft,"x-doc-meta":encodeURIComponent(JSON.stringify(Ee))};mt&&(aa["x-upload-token"]=mt),Z=await ti({url:`${At}/api/documents/chunk`,chunk:pe,contentRange:nt,headers:aa,signal:U.signal,onProgress:An=>{F[ve]=Math.min(N.size,G+An),ze({activeFileName:N.name})}})}const ge=Math.min(G+Mn(N.size,gt),N.size);if(Z.status===308){const X=Z.headers.get("Range");if(X){const pe=X.match(/bytes=0-(\d+)/);G=pe&&pe[1]?parseInt(pe[1],10)+1:ge}else G=ge;F[ve]=G,ze({activeFileName:N.name}),yt=!0}else if(Z.ok){const X=typeof Z.json=="function"?await Promise.resolve(Z.json()):{};Ge=X.id||X.document?.id||null,X.document?.id&&(Ke=X.document),F[ve]=N.size,G=N.size,yt=!0;break}else{const X=new Error(`Upload returned status ${Z.status}`);throw X.status=Z.status,Z.status>=400&&Z.status<500&&Z.status!==408&&Z.status!==429&&(X.nonRetryable=!0),X}}catch(Z){if(Va(Z)||Z.nonRetryable||U.signal.aborted)throw Z;if(oe++,ze({activeFileName:N.name,statusNote:`${i("إعادة المحاولة","Retrying")} (${oe}/5)...`,force:!0}),oe>=5)throw new Error(`${i("فشل الرفع بعد محاولات متعددة","Upload failed after multiple retries")}: ${Z.message}`);await ld(1e3*Math.pow(2,oe-1),U.signal);const ge=await cd(ft,N.size,gt,U.signal);if(typeof ge=="number"&&ge>G){G=ge,F[ve]=G,ze({activeFileName:N.name,force:!0});break}else if(ge&&ge.completed){Ge=ge.data?.id||ge.data?.document?.id||null,ge.data?.document?.id&&(Ke=ge.data.document),F[ve]=N.size,G=N.size,yt=!0;break}}}}if(Ge&&!String(Ge).startsWith("doc_")){const oe=await j("/api/documents/finalize",{method:"POST",signal:U.signal,body:JSON.stringify({driveFileId:Ge,projectId:l,taskId:a,compiledName:Ae,mimeType:N.type,size:N.size,status:o})});oe?.document?.id&&(Ke=oe.document)}if(!Ke||!Ke.id)throw new Error(i("تعذر تأكيد حفظ المستند على الخادم.","Could not verify saved document record on server."));F[ve]=N.size,ne++,or(Ke,N),Ne(),ze({activeFileName:N.name,force:!0})},De=z.filter(ce=>ce.file.size<=ar),Sn=z.filter(ce=>ce.file.size>ar);if(De.length>0){let ce=0;const N=Math.min(dd,De.length),ve=Array.from({length:N},async()=>{for(;ce<De.length;){if(U.signal.aborted)throw Xe();const Ae=ce++;await D(De[Ae])}});await Promise.all(ve)}for(const ce of Sn){if(U.signal.aborted)throw Xe();await D(ce)}Za(),Mt({jobId:T,fileIndex:z.length,totalFiles:z.length,pct:100,loadedMB:O,fileSizeMB:O,isDone:!0}),x(i("تم رفع المخطط وتوثيقه بنجاح إلى الخادم","Drawing uploaded & registered successfully"),"upload")}catch(R){if(!U.signal.aborted&&typeof U.abort=="function"&&U.abort(),Va(R)){const O=i("تم إلغاء عملية الرفع.","Upload cancelled.");Mt({jobId:T,isCancelled:!0,statusNote:O}),x(O)}else Mt({jobId:T,isError:!0,statusNote:R.message}),x(R.message,!0)}finally{if(wa===U&&(wa=null),ka===T&&(ka=null),typeof window<"u"&&window.removeEventListener("beforeunload",A),E){try{E.release()}catch{}E=null}if(v()){const R=document.getElementById("upload-progress-container"),O=document.getElementById("upload-progress-bar"),F=document.getElementById("task-dropzone");R&&(R.style.display="none"),O&&(O.style.width="0%"),F&&(F.style.pointerEvents="auto");const ne=document.getElementById("task-upload-input");ne&&(ne.value="")}}}typeof window<"u"&&!window._taskDropzoneListenersSet&&(window._taskDropzoneListenersSet=!0,window.addEventListener("dragover",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;(!t||!t.closest("#task-dropzone, #drawing-dropzone"))&&e.preventDefault()}),window.addEventListener("drop",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;(!t||!t.closest("#task-dropzone, #drawing-dropzone, .task-card"))&&e.preventDefault()}),document.addEventListener("dragover",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;if(!t)return;const a=t.closest("#task-dropzone");if(a){e.preventDefault(),a.style.borderColor="var(--brand-teal)",a.style.background="var(--teal-soft)";return}const r=t.closest(".task-card");if(r&&e.dataTransfer?.types?.includes("Files")){const o=r.dataset.taskId,s=o?(n.data?.tasks||[]).find(p=>p.id===o):null;if(!s||!kt(s)){e.dataTransfer.dropEffect="none";return}e.preventDefault(),e.dataTransfer.dropEffect="copy",document.querySelectorAll(".task-card.is-file-drag-over").forEach(p=>{p!==r&&p.classList.remove("is-file-drag-over")}),r.classList.add("is-file-drag-over")}}),document.addEventListener("dragleave",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;if(!t)return;const a=t.closest("#task-dropzone");if(a){a.style.borderColor="var(--border)",a.style.background="var(--surface-soft)";return}const r=t.closest(".task-card");if(r){const o=e.relatedTarget;(!o||!r.contains(o))&&r.classList.remove("is-file-drag-over")}}),document.addEventListener("drop",e=>{const t=e.target instanceof Element?e.target:e.target?.parentElement;if(!t)return;const a=t.closest("#task-dropzone");if(a){e.preventDefault(),a.style.borderColor="var(--border)",a.style.background="var(--surface-soft)";const o=a.dataset.taskId,s=o?(n.data?.tasks||[]).find(l=>l.id===o):null;if(s&&!kt(s)){x(i("ليس لديك صلاحية لإرفاق ملفات في هذه المهمة.","You do not have permission to attach files to this task."),!0);return}const p=e.dataTransfer?.files;p&&p.length&&ji(p,o);return}const r=t.closest(".task-card");if(r&&e.dataTransfer?.files?.length){e.preventDefault(),r.classList.remove("is-file-drag-over");const o=r.dataset.taskId,s=(n.data?.tasks||[]).find(d=>d.id===o);if(!s)return;if(!kt(s))return x(i("ليس لديك صلاحية لإرفاق ملفات في هذه المهمة أو المشروع.","You do not have permission to attach files to this task."),!0);if(typeof navigator<"u"&&!navigator.onLine)return x(i("لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.","Cannot upload drawings or files while offline. Please connect to the internet first."),!0);const p=Array.from(e.dataTransfer.files),l=[];let u=0;for(const d of p)cn(d)?u++:l.push(d);u>0&&x(i(`تم حظر ${u} ملف(ات) غير مصرح بها لأسباب أمنية.`,`Blocked ${u} file(s) for security reasons.`),!0),l.length>0&&(x(i(`جاري رفع ${l.length} ملف(ات) وإرفاقها بالمهمة...`,`Uploading ${l.length} file(s) to task...`)),Pi({files:l,projectId:s.projectId,taskId:o,discipline:i(s.categoryAr,s.categoryEn||s.categoryAr)||"عام",status:"draft",isTaskModal:!1}))}}));async function Co(){Ht({theme:n.theme,lang:n.lang});try{n.calendarSystem=localStorage.getItem("darc_calendar_system")||n.calendarSystem||"gregorian"}catch{}if(typeof window<"u"&&window.matchMedia&&!window._darcThemeListenerBound){window._darcThemeListenerBound=!0;try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",p=>{try{if(!localStorage.getItem("darc-theme")){n.theme=p.matches?"dark":"light",document.documentElement.dataset.theme=n.theme;const l=document.querySelector('[data-action="toggle-theme"]');l&&(l.innerHTML=w(n.theme==="dark"?"sun":"moon",18))}}catch{}})}catch{}}typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")&&typeof navigator<"u"&&navigator.onLine&&await $i();const e=typeof window<"u"?window.location.hash.replace(/^#/,""):"",t=Ci(e),a=Ve()&&!(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout"));if(t?.mode==="activate")return Ca(t.token);if(t?.mode==="reset")return Xt(t.token);if(t?.mode==="forgot"&&!a)return fe("","forgot");if(t?.mode==="login"&&!a)return fe();if(!a){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{xe()}catch{}n.data=null,n.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),fe();return}let r=null;try{if(e){const[p,l]=e.split("?");if(["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(p)&&(n.view=p,l)){const u=new URLSearchParams(l),d=u.get("id");d&&/^[a-zA-Z0-9_-]{3,64}$/.test(d)&&(n.activeProjectId=d);const c=u.get("tab");c&&["overview","tasks","drawings","documents","timeline","activity"].includes(c)&&(n.projectTab=c);const f=u.get("section");f&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(f)&&(n.settingsSection=f);const g=u.get("task");g&&/^[a-zA-Z0-9_-]{3,64}$/.test(g)&&(r=g)}}else if(typeof sessionStorage<"u"){const p=sessionStorage.getItem("darc_last_route");if(p){const l=JSON.parse(p);l.view&&(n.view=l.view),l.activeProjectId&&(n.activeProjectId=l.activeProjectId),l.projectTab&&(n.projectTab=l.projectTab),l.settingsSection&&(n.settingsSection=l.settingsSection)}}}catch{}if(n.view==="settings"&&!n.settingsSection&&(n.settingsSection="profile"),(t?.mode==="login"||t?.mode==="forgot")&&typeof window<"u"){const p=!n.view||n.view==="login"||n.view==="forgot"?"dashboard":n.view;n.view=p,window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${p}`):window.location.hash=`#${p}`}const o=Aa();let s=!1;o&&o.user?(n.data=o,W(n.view)||(n.view=Me()),H(),r&&(n.data.tasks||[]).some(p=>p.id===r&&!p.deletedAt&&!p.deleted_at)&&(s=!0,Xn(r))):Ut();try{if(typeof navigator<"u"&&navigator.onLine&&ut().length>0&&await bn(j),await se(),n.view==="settings"&&n.settingsSection&&!Wt(n.settingsSection)&&(n.settingsSection="profile",C(!0)),r&&(!s||!document.getElementById("task-form"))&&Xn(r),n.data?.user?.customFields?.calendarSystem){n.calendarSystem=n.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",n.calendarSystem)}catch{}}$n()}catch{typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#login"):window.location.hash="#login"),fe()}}function $n(){if(typeof window>"u"||window._darcPollingActive)return;window._darcPollingActive=!0;let e=null,t=0,a=!1,r=Date.now(),o=0;const s=()=>{const c=Date.now()-r>45e3;r=Date.now(),c&&Date.now()-o>4e3&&!a&&d()};let p=0;const l=()=>{const c=Date.now();c-p>5e3&&(p=c,s())};window.addEventListener("click",l,{passive:!0}),window.addEventListener("keydown",l,{passive:!0}),window.addEventListener("touchstart",l,{passive:!0}),window.addEventListener("scroll",l,{passive:!0});const u=()=>{e&&clearTimeout(e);const c=typeof window.isRealtimeConnected=="function"&&window.isRealtimeConnected(),f=Date.now()-r>45e3;let g;c?g=f?12e4:6e4:g=f?25e3:12e3;const y=t>0?Math.min(6e4,g*Math.pow(2,t)):g;e=setTimeout(d,y)},d=async()=>{if(typeof document<"u"&&document.hidden){e&&(clearTimeout(e),e=null);return}if(!n.data?.user||!n.view||n.view==="login"){u();return}if(!Ve()){if(n.data?.user){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),ue.clear();try{xe()}catch{}n.data=null,n.view="login",typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted_poll"),window.location.hash="#login",fe();return}u();return}if(a){u();return}a=!0,o=Date.now();try{typeof navigator<"u"&&navigator.onLine&&ut().length>0&&await bn(j).catch(()=>{}),await se(!0),t=0}catch{t++}finally{a=!1,u()}};if(u(),typeof document<"u"&&document.addEventListener("visibilitychange",()=>{!document.hidden&&n.data?.user&&n.view&&n.view!=="login"&&(s(),d())}),typeof window.cookieStore<"u"&&typeof window.cookieStore.addEventListener=="function"&&!window._darcCookieListenerBound){window._darcCookieListenerBound=!0;try{window.cookieStore.addEventListener("change",c=>{if(((c.deleted||[]).some(f=>f.name==="darc_logged_in"||f.name==="darc_session")||!Ve())&&n.data?.user){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),ue.clear();try{xe()}catch{}n.data=null,n.view="login",typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted_event"),window.location.hash="#login",fe()}})}catch{}}}typeof window<"u"&&(window.startLiveSync=$n);typeof window<"u"&&!window._hashChangeListenerSet&&(window._hashChangeListenerSet=!0,window.addEventListener("hashchange",()=>{if(window._isInternalNav){window._isInternalNav=!1;return}const e=window.location.hash.replace(/^#/,"");if(!e)return;const t=Ci(e),a=Ve()&&!(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout"));if(t?.mode==="login"||t?.mode==="forgot"){if(a){if(n.data?.user){const s=n.view&&n.view!=="login"&&W(n.view)?n.view:Me();he(s)}else Co();return}fe("",t.mode==="forgot"?"forgot":"login");return}if(t?.mode==="activate"){Ca(t.token);return}if(t?.mode==="reset"){Xt(t.token);return}const[r,o]=e.split("?");if(["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(r)){if(!Ve()||!n.data?.user){typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),fe();return}if(n.data&&!W(r)){he(Me());return}let s=n.activeProjectId,p=null;if(o){const l=new URLSearchParams(o),u=l.get("id");u&&/^[a-zA-Z0-9_-]{3,64}$/.test(u)&&(s=u);const d=l.get("tab");d&&["overview","tasks","drawings","documents","timeline","activity"].includes(d)&&(n.projectTab=d);const c=l.get("task");if(c&&/^[a-zA-Z0-9_-]{3,64}$/.test(c)&&(p=c),l.get("section")){const f=l.get("section");r==="settings"&&(!["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(f)||n.data&&!Wt(f))?(n.settingsSection="profile",typeof window<"u"&&window.history&&window.history.replaceState&&window.history.replaceState(null,"","#settings?section=profile")):n.settingsSection=f}}else r==="settings"&&n.data&&!Wt(n.settingsSection)&&(n.settingsSection="profile");if(n.view!==r||n.activeProjectId!==s)he(r,s,{deepLinkTaskId:p});else if(p!==void 0&&(n._activeDeepLinkTaskId=p||null),C(),r==="settings"){const l=document.getElementById("main-content");l&&(l.scrollTop=0,l.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0),document.documentElement&&(document.documentElement.scrollTop=0),document.body&&(document.body.scrollTop=0)}p&&Xn(p)}}));typeof document<"u"&&!window._taskModalInteractionsSet&&(window._taskModalInteractionsSet=!0,document.addEventListener("focusin",e=>{if(e.target?.id==="primary-assignee-search"){Ao("");try{e.target.select()}catch{}return}e.target?.id==="assignee-combobox-search"&&kn(e.target.value||"")}),document.addEventListener("keydown",e=>{const t=document.getElementById("task-form");if(t){if((e.metaKey||e.ctrlKey)&&e.key==="Enter"){t.dataset.readonly!=="true"&&typeof t.requestSubmit=="function"&&(e.preventDefault(),e.stopImmediatePropagation(),t.requestSubmit());return}if(e.key==="Enter"&&e.target?.id==="assignee-combobox-search"){e.preventDefault(),Io();return}if(e.key==="Enter"&&e.target?.closest?.("#task-comment-form")&&e.target.name==="content"){if(e.shiftKey||e.isComposing)return;const a=document.getElementById("mention-dropdown");if(a&&a.style.display==="block"){const o=a.querySelector(".mention-option");if(o){e.preventDefault(),o.click();return}}e.preventDefault();const r=e.target.closest("#task-comment-form");r&&typeof r.requestSubmit=="function"&&r.requestSubmit();return}if(e.key==="Escape"){const a=document.getElementById("task-library-dropdown");if(a&&a.style.display!=="none"&&a.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),a.style.display="none",document.getElementById("task-library-trigger")?.setAttribute("aria-expanded","false");return}const r=document.getElementById("assignee-combobox-dropdown");if(r&&r.style.display!=="none"&&r.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),r.style.display="none";return}const o=document.getElementById("primary-assignee-dropdown");if(o&&o.style.display!=="none"&&o.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),o.style.display="none";return}const s=document.getElementById("mention-dropdown");if(s&&s.style.display==="block"){e.preventDefault(),e.stopImmediatePropagation(),s.style.display="none";return}Qn()||(e.preventDefault(),e.stopImmediatePropagation())}}},!0));if(typeof window<"u"&&!window._timelineScrollListenerSet){window._timelineScrollListenerSet=!0;let e=!1;window.addEventListener("resize",()=>{n.view==="project-detail"&&n.projectTab==="timeline"&&(e||(e=!0,requestAnimationFrame(()=>{typeof qn=="function"&&qn(),e=!1})))},{passive:!0})}export{Qo as $,yd as A,i as B,bs as C,q as Ct,Sr as D,ud as Dt,hd as E,x as Et,Y as F,m as G,Uo as H,I,ai as J,fn as K,Wt as L,gd as M,md as N,di as O,n as Ot,hr as P,ea as Q,Zo as R,hs as S,fd as St,vs as T,dr as Tt,ue as U,be as V,Jo as W,ni as X,Ta as Y,Tt as Z,_s as _,ri as _t,ad as a,w as at,bd as b,S as bt,Sd as c,cn as ct,j as d,V as dt,Ho as et,ut as f,at as ft,Rs as g,ee as gt,we as h,Xo as ht,rd as i,es as it,$r as j,li as k,$d as l,_t as lt,wd as m,ct as mt,od as n,Vt as nt,Co as o,pr as ot,xd as p,Ya as pt,qo as q,id as r,Bo as rt,Ad as s,P as st,Ed as t,fr as tt,kd as u,pn as ut,vd as v,Oo as vt,Tr as w,tt as wt,Bn as x,Yo as xt,re as y,le as yt,_a as z};
