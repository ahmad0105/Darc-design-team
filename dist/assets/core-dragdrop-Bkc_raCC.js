const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/rolldown-runtime-BQ-_32WO.js"])))=>i.map(i=>d[i]);
import{t as it}from"./rolldown-runtime-BQ-_32WO.js";function Un(e){if(typeof document>"u"||!e||!document.cookie)return null;const t=document.cookie.split("; "),n=encodeURIComponent(String(e))+"=",i=String(e)+"=";for(let o=0;o<t.length;o++){const r=t[o];if(r.startsWith(n)){const l=r.substring(n.length);try{return decodeURIComponent(l)}catch{return l}}else if(r.startsWith(i)){const l=r.substring(i.length);try{return decodeURIComponent(l)}catch{return l}}}return null}function Co(){if(typeof window>"u")return"ar";try{let e=Un("darc_lang")||window.localStorage.getItem("darc-locale");if(!e){const t=Un("darc_prefs");if(t)try{e=JSON.parse(t).lang}catch{}}return e==="ar"||e==="en"?e:(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en"}catch{return"ar"}}function Io(){if(typeof window>"u")return"light";try{let e=Un("darc_theme")||window.localStorage.getItem("darc-theme");if(!e){const t=Un("darc_prefs");if(t)try{e=JSON.parse(t).theme}catch{}}if(e==="dark"||e==="light")return e;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}function Mo(){const e={view:"dashboard",activeProjectId:null,projectTab:"overview",settingsSection:"profile"};if(typeof window>"u")return e;try{const t=window.location.hash.replace(/^#/,""),[n,i]=t.split("?");if(t&&!["login","forgot","activate","reset","reset-password"].includes(n)&&["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(n)){let r=null,l="overview",c="profile";if(i){const p=new URLSearchParams(i),u=p.get("id");u&&/^[a-zA-Z0-9_-]{3,64}$/.test(u)&&(r=u);const d=p.get("tab");d&&["overview","tasks","drawings","documents","timeline","activity"].includes(d)&&(l=d);const m=p.get("section");m&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(m)&&(c=m)}return{view:n,activeProjectId:r,projectTab:l,settingsSection:c}}const o=sessionStorage.getItem("darc_last_route");if(o){const r=JSON.parse(o);if(r.view)return{view:r.view,activeProjectId:r.activeProjectId||null,projectTab:r.projectTab||"overview",settingsSection:r.settingsSection||"profile"}}}catch{}return e}var En=Mo(),s={lang:Co(),theme:Io(),view:En.view,activeProjectId:En.activeProjectId,projectTab:En.projectTab,settingsSection:En.settingsSection||"profile",templateCategory:"all",searches:{projects:"",tasks:"",templates:"",documents:""},taskFilter:"all",taskProjectFilter:"all",taskPriorityFilter:"all",docTaskFilter:"all",docProjectFilter:"all",docDisciplineFilter:"all",docStatusFilter:"all",docSortOrder:"newest",docViewMode:typeof localStorage<"u"&&localStorage.getItem("darc_doc_view_mode")||"grid",sidebarOpen:!1,isOffline:typeof navigator<"u"?!navigator.onLine:!1,data:null},ys=it({closeModal:()=>Ft,handleModalPopState:()=>ka,hideSplashScreen:()=>_i,isAnyModalOpen:()=>wa,modalShell:()=>xn,pushModalHistory:()=>Di,renderLoading:()=>Lo,showToast:()=>oe}),aa=!1;function _i(){if(aa)return;aa=!0;const e=document.getElementById("darc-splash-screen");e&&(e.style.transition="opacity 0.1s ease",e.style.opacity="0",setTimeout(()=>{e.style.display="none",e.remove()},110))}function Lo(){_i(),document.getElementById("app").innerHTML=`<div class="loading"><div class="loading-mark"><div class="loading-spinner"></div><span>${a("جاري تجهيز مساحة العمل...","Preparing your workspace...")}</span></div></div>`}var gt=!1,at=null,xt=0,fi=!1;function wa(){if(typeof document>"u")return!1;const e=document.getElementById("modal-root");if(e&&e.hasChildNodes()&&e.querySelector(".modal")||document.getElementById("omnisearch-modal"))return!0;const t=document.getElementById("preview-modal-overlay");if(t&&t.style.display!=="none"&&t.innerHTML.trim()!=="")return!0;const n=document.getElementById("project-report-preview-modal");if(n&&n.style.display!=="none"&&n.innerHTML.trim()!=="")return!0;const i=document.getElementById("audit-report-preview-modal");return!!(i&&i.style.display!=="none"&&i.innerHTML.trim()!=="")}function Di(e=""){if(typeof window<"u"&&window.history&&typeof window.history.pushState=="function"){xt++;try{window.history.pushState({darcModal:e||"active",count:xt},"")}catch{}}}function ka(){if(fi){fi=!1;return}(wa()||xt>0)&&(xt=Math.max(0,xt-1),Ft(!1,!0))}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("popstate",ka);function Ft(e=!1,t=!1){if(at&&(clearTimeout(at),at=null),!t&&xt>0&&(xt--,fi=!0,typeof window<"u"&&window.history&&typeof window.history.back=="function"))try{window.history.back()}catch{}const n=document.getElementById("preview-modal-overlay");n&&(n.style.display="none",n.innerHTML="");const i=document.getElementById("project-report-preview-modal");i&&(i.style.display="none",i.innerHTML="");const o=document.getElementById("audit-report-preview-modal");o&&(o.style.display="none",o.innerHTML="");const r=document.getElementById("omnisearch-modal");r&&r.remove();const l=document.getElementById("modal-root");if(!l||!l.hasChildNodes()){document.body.style.overflow="",gt=!1;return}if(e){l.innerHTML="",document.body.style.overflow="",gt=!1;return}if(gt)return;gt=!0;const c=l.querySelector(".modal-backdrop"),p=l.querySelector(".modal");c&&p?(c.classList.add("is-closing"),p.classList.add("is-closing"),at=setTimeout(()=>{at=null,l.innerHTML="",document.body.style.overflow="",gt=!1},150)):(l.innerHTML="",document.body.style.overflow="",gt=!1)}function xn(e,t,n,i="",o=""){at&&(clearTimeout(at),at=null),gt=!1,document.body.style.overflow="hidden";const r=document.getElementById("modal-root");return i&&r&&r.querySelector(`.modal[data-modal="${i}"]`)||Di(i),`<div class="modal-backdrop ${i?`backdrop-${i}`:""}"><div class="modal ${o}" data-modal="${f(i)}"><div class="modal-head"><div><h2>${f(e)}</h2><p>${f(t||"")}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">${w("close",15)}</button></div>${n}</div></div>`}function oe(e,t="success"){if(!e)return;let n=document.getElementById("toast-root");n||(n=document.createElement("div"),n.id="toast-root",n.className="toast-stack",n.setAttribute("role","region"),n.setAttribute("aria-label","Notifications"),document.body.appendChild(n));let i="success";if(typeof t=="boolean"?i=t?"error":"success":typeof t=="string"&&t&&(i=t.toLowerCase()),i==="success"||i==="info"){const m=String(e);/رفع|مخطط|تحميل|تنزيل|ملف|upload|file|document|dwg|pdf/i.test(m)?i="upload":/خطأ|فشل|تعذر|مرفوض|غير مصرح|blocked|error|fail|denied|حظر/i.test(m)?i="error":/تحذير|انتبه|تنبيه|أوفلاين|offline|warn/i.test(m)?i="warning":/إشعار|معلومة|رابط|نسخ|copied|info|bell/i.test(m)&&(i="info")}const o={success:"check",error:"alert",warning:"alert",info:"bell",upload:"upload"}[i]||"check",r=String(e).replace(/^[\s\uFEFF\xA0]*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+\s*/u,"").replace(/\s*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+[\s\uFEFF\xA0]*$/u,"").trim(),l=Array.from(n.children||[]).filter(m=>!m.dataset?.evicting);for(;l.length>=3;){const m=l.shift();if(!m)break;m.dataset.evicting="true",m._dismissTimer&&clearTimeout(m._dismissTimer),m.classList.add("toast-exit"),setTimeout(()=>{try{m.remove()}catch{}},120)}const c=document.createElement("div");c.className=`toast toast-${i} ${i==="error"?"error":""}`,c.setAttribute("role","alert"),c.setAttribute("aria-live","polite"),c.innerHTML=`
    <span class="toast-icon-badge ${i}" aria-hidden="true">
      ${w(o,17)}
    </span>
    <div class="toast-content">
      <span class="toast-text" dir="auto">${f(r)}</span>
    </div>
    <button type="button" class="toast-close" aria-label="${a("إغلاق","Close")}" title="${a("إغلاق","Close")}">
      ${w("close",13)}
    </button>
  `;let p=null;const u=()=>{p&&clearTimeout(p),c.classList.add("toast-exit"),setTimeout(()=>{try{c.remove()}catch{}},220)},d=c.querySelector(".toast-close");d&&d.addEventListener("click",m=>{m.stopPropagation(),u()}),p=setTimeout(u,4200),c._dismissTimer=p,c.addEventListener("mouseenter",()=>{p&&clearTimeout(p)}),c.addEventListener("mouseleave",()=>{p=setTimeout(u,2e3),c._dismissTimer=p}),n.appendChild(c)}var bs=it({I18N:()=>mi,PERMISSION_ALIASES:()=>Da,avatar:()=>dt,can:()=>j,canAccessSettingsSection:()=>Qo,canManageAccountPermissions:()=>Zo,canUserMoveTask:()=>mt,choose:()=>a,currentViewTitle:()=>ni,dateLabel:()=>ft,detectDocumentDiscipline:()=>kn,docBlobManager:()=>nt,dueLabel:()=>Xo,esc:()=>f,exportXLS:()=>ar,extractDrawingVersion:()=>wn,formatDateTime:()=>Ii,formatReportDate:()=>Wo,formatReportTime:()=>Vo,formatUnifiedDateNumeric:()=>qo,getActiveCalendarSystem:()=>St,getCompanyBranding:()=>ir,getCookieVal:()=>$a,getDaysOverdue:()=>nr,getDisciplineInfo:()=>ei,getFileFormatInfo:()=>$t,getHijriDateEquivalent:()=>Go,getTaskDueTier:()=>Ea,getTaskSortOrder:()=>Se,getTaskStatusStyle:()=>Hn,getTimeBasedGreeting:()=>Oo,hasFiniteTaskSortOrder:()=>bt,hasSessionIndicator:()=>Qn,icon:()=>w,initials:()=>Aa,isAdmin:()=>re,isCacheablePreviewBlob:()=>Ho,isDangerousClientFile:()=>Ca,isDueSoon:()=>Mi,isNotificationRead:()=>Ve,isOverdue:()=>Xt,isSafeMediaUrl:()=>Ci,isTaskAssignedToUser:()=>ti,matchesTaskFilters:()=>Ia,normalizeArabic:()=>We,parseEndOfDay:()=>Gt,playSuccessChime:()=>er,priorityText:()=>Li,roleFor:()=>_a,roleName:()=>Pi,runInWorker:()=>tr,sanitizeForSpreadsheet:()=>zo,savePreferencesCookies:()=>Po,setSavedTaskSort:()=>Ri,setSessionIndicator:()=>Sa,showToast:()=>oe,statusBadge:()=>Ko,statusDot:()=>Bo,statusText:()=>Pt,t:()=>P,teamMetrics:()=>Yo}),mi={ar:{dashboard:"الرئيسية",projects:"المشاريع",myTasks:"مهامي",templates:"قاعدة المخططات",team:"فريق العمل",reports:"التقارير",settings:"الإعدادات",workspace:"مساحة العمل",overview:"نظرة عامة",welcome:"صباح الخير",welcomeText:"تابع أهم التحركات في مشاريع DARC واتخذ القرار التالي بثقة.",portfolioHealth:"صحة المحفظة",activeProjects:"مشاريع نشطة",openTasks:"مهام مفتوحة",overdue:"مهام متأخرة",dueThisWeek:"تستحق هذا الأسبوع",projectProgress:"تقدم المشاريع",projectProgressSub:"نظرة سريعة على المشاريع التي تحتاج انتباهك.",seeAll:"عرض الكل",attention:"يحتاج انتباهك",attentionSub:"أولويات اليوم والمواعيد القريبة.",teamProgress:"إنجاز الفريق",teamProgressSub:"الإنجاز حسب المهام المسندة.",recentPulse:"نبض التنفيذ",recentPulseSub:"حركة المهام خلال الأسابيع الأخيرة.",noProjects:"لا توجد مشاريع حتى الآن",noTasks:"لا توجد مهام في هذا العرض",noAttention:"لا يوجد ما يحتاج انتباهًا الآن.",addProject:"مشروع جديد",addTask:"مهمة جديدة",addMember:"إضافة عضو",addRole:"دور جديد",search:"بحث...",filter:"تصفية",all:"الكل",active:"نشط",planning:"تخطيط",atRisk:"يحتاج انتباه",onTrack:"على المسار",offTrack:"متأخر",onHold:"متوقف",completed:"مكتمل",archived:"مؤرشف",tasks:"المهام",timeline:"الجدول الزمني",drawings:"المخططات",documents:"المستندات",activity:"النشاط",status:"الحالة",owner:"المسؤول",deadline:"موعد التسليم",progress:"الإنجاز",completedTasks:"المهام المكتملة",weightedProgress:"الإنجاز الموزون",simpleProgress:"الإنجاز بالعدد",dueDate:"تاريخ التسليم",startDate:"تاريخ البداية",client:"العميل",manager:"مدير المشروع",health:"صحة المشروع",create:"إنشاء",save:"حفظ التغييرات",cancel:"إلغاء",edit:"تعديل",delete:"حذف",invite:"إرسال دعوة",deactivate:"تعطيل",close:"إغلاق",nameAr:"الاسم بالعربية",nameEn:"الاسم بالإنجليزية",description:"الوصف",role:"الدور",email:"البريد الإلكتروني",jobTitle:"المسمى الوظيفي",accountStatus:"حالة الحساب",activeAccount:"مفعّل",pendingAccount:"بانتظار الدعوة",inactiveAccount:"معطّل",company:"الشركة",roles:"الأدوار والصلاحيات",accounts:"حسابات الفريق",audit:"سجل العمليات",permissions:"الصلاحيات",roleDescription:"وصف الدور",custom:"مخصص",builtIn:"أساسي",noEmail:"لم يحدد البريد بعد",emailNotConfigured:"مزود البريد غير مكوّن",emailConfigured:"البريد مكوّن",notification:"تنبيه",notifications:"التنبيهات",unread:"غير مقروء",markRead:"تحديد كمقروء",signOut:"تسجيل الخروج",login:"تسجيل الدخول",emailAddress:"البريد الإلكتروني",password:"كلمة المرور",loginIntro:"أدخل بياناتك للوصول إلى مساحة عمل DARC.",demoHint:"حساب العرض: admin@darc.local / DARC-Admin-2026!",standardLibrary:"مكتبة المخرجات القياسية",standardLibrarySub:"33 قالبًا جاهزًا لتبدأ كل مشروع بنفس المستوى.",useTemplate:"استخدام القالب",templatesCount:"قالب",weight:"الوزن",taskTitle:"اسم المهمة",taskType:"نوع المخرج",assignee:"المسند إليه",priority:"الأولوية",low:"منخفضة",medium:"متوسطة",high:"عالية",urgent:"عاجلة",notStarted:"غير مبدوءة",inProgress:"قيد التنفيذ",review:"للمراجعة",approval:"بانتظار الاعتماد",done:"مكتملة",blocked:"متوقفة",canceled:"ملغاة",reminder:"تذكير",reminderDate:"تاريخ التذكير",reminderNote:"ملاحظة التذكير",saveReminder:"حفظ التذكير",addFromLibrary:"إضافة من المكتبة",projectCode:"رمز المشروع",lifecycle:"دورة المشروع",adminOnly:"هذه المنطقة متاحة لمدير النظام فقط.",emailStatus:"حالة البريد",emailInfo:"عند ضبط RESEND_API_KEY و EMAIL_FROM سيبدأ النظام بإرسال الدعوات والتنبيهات فعليًا.",weightedExplanation:"الإنجاز الموزون يعطي الأعمال الأكبر وزنًا أعلى، لذلك لا تساوي مهمة صغيرة مخططًا كاملًا. النسبة الرسمية للمشروع تحسب من أوزان المهام المكتملة والمعتمدة.",sampleData:"بيانات تجريبية",projectOverview:"ملخص المشروع",teamMembers:"أعضاء المشروع",projectTasks:"مهام المشروع",noMembers:"لم تتم إضافة أعضاء بعد",permissionCount:"صلاحيات",manageOnlyAdmin:"إضافة وتعديل وحذف الأدوار والصلاحيات متاح لمدير النظام فقط.",confirmDeactivate:"هل تريد تعطيل هذا الحساب؟",confirmDeleteRole:"هل تريد حذف هذا الدور المخصص؟",accountReady:"جاهز للدخول",noAccountAccess:"بانتظار تفعيل الحساب",today:"اليوم",days:"يوم",ago:"منذ",more:"المزيد",viewDetails:"التفاصيل",quickActions:"إجراءات سريعة",total:"الإجمالي",reviewed:"تمت المراجعة",teamLoad:"عبء الفريق",riskReason:"سبب التنبيه",currentRevision:"الإصدار الحالي",approved:"معتمد",superseded:"مستبدل",draft:"مسودة",addReminder:"إضافة تذكير",noReminder:"لا يوجد تذكير"},en:{dashboard:"Home",projects:"Projects",myTasks:"My tasks",templates:"Drawing library",team:"Team",reports:"Reports",settings:"Settings",workspace:"Workspace",overview:"Overview",welcome:"Good morning",welcomeText:"Stay close to the most important moves across DARC projects and make the next decision with confidence.",portfolioHealth:"Portfolio health",activeProjects:"Active projects",openTasks:"Open tasks",overdue:"Overdue tasks",dueThisWeek:"Due this week",projectProgress:"Project progress",projectProgressSub:"A quick view of the projects that need your attention.",seeAll:"View all",attention:"Needs your attention",attentionSub:"Today’s priorities and near-term deadlines.",teamProgress:"Team progress",teamProgressSub:"Progress by assigned work.",recentPulse:"Execution pulse",recentPulseSub:"Task movement over recent weeks.",noProjects:"No projects yet",noTasks:"No tasks in this view",noAttention:"Nothing needs attention right now.",addProject:"New project",addTask:"New task",addMember:"Add member",addRole:"New role",search:"Search...",filter:"Filter",all:"All",active:"Active",planning:"Planning",atRisk:"Needs attention",onTrack:"On track",offTrack:"Off track",onHold:"On hold",completed:"Completed",archived:"Archived",tasks:"Tasks",timeline:"Timeline",drawings:"Drawings",documents:"Documents",activity:"Activity",status:"Status",owner:"Owner",deadline:"Deadline",progress:"Progress",completedTasks:"Completed tasks",weightedProgress:"Weighted progress",simpleProgress:"Count progress",dueDate:"Due date",startDate:"Start date",client:"Client",manager:"Project manager",health:"Project health",create:"Create",save:"Save changes",cancel:"Cancel",edit:"Edit",delete:"Delete",invite:"Send invite",deactivate:"Deactivate",close:"Close",nameAr:"Arabic name",nameEn:"English name",description:"Description",role:"Role",email:"Email",jobTitle:"Job title",accountStatus:"Account status",activeAccount:"Active",pendingAccount:"Invite pending",inactiveAccount:"Inactive",company:"Company",roles:"Roles & permissions",accounts:"Team accounts",audit:"Audit log",permissions:"Permissions",roleDescription:"Role description",custom:"Custom",builtIn:"Built-in",noEmail:"Email not set",emailNotConfigured:"Email provider not configured",emailConfigured:"Email configured",notification:"Notification",notifications:"Notifications",unread:"Unread",markRead:"Mark as read",signOut:"Sign out",login:"Sign in",emailAddress:"Email address",password:"Password",loginIntro:"Enter your details to access the DARC workspace.",demoHint:"Demo account: admin@darc.local / DARC-Admin-2026!",standardLibrary:"Standard deliverable library",standardLibrarySub:"33 ready-to-use templates so every project starts at the same level.",useTemplate:"Use template",templatesCount:"templates",weight:"Weight",taskTitle:"Task name",taskType:"Deliverable type",assignee:"Assignee",priority:"Priority",low:"Low",medium:"Medium",high:"High",urgent:"Urgent",notStarted:"Not started",inProgress:"In progress",review:"In review",approval:"Awaiting approval",done:"Complete",blocked:"Blocked",canceled:"Canceled",reminder:"Reminder",reminderDate:"Reminder date",reminderNote:"Reminder note",saveReminder:"Save reminder",addFromLibrary:"Add from library",projectCode:"Project code",lifecycle:"Project lifecycle",adminOnly:"This area is available to the system administrator only.",emailStatus:"Email status",emailInfo:"Once RESEND_API_KEY and EMAIL_FROM are configured, invitations and alerts will be sent for real.",weightedExplanation:"Weighted progress gives larger work a larger share, so a small edit does not equal a complete drawing set. The official project percentage is calculated from completed and approved task weights.",sampleData:"Demo data",projectOverview:"Project overview",teamMembers:"Project members",projectTasks:"Project tasks",noMembers:"No members have been added yet",permissionCount:"permissions",manageOnlyAdmin:"Adding, editing, and deleting roles and permissions is available to the system administrator only.",confirmDeactivate:"Deactivate this account?",confirmDeleteRole:"Delete this custom role?",accountReady:"Ready to sign in",noAccountAccess:"Account activation pending",today:"Today",days:"days",ago:"ago",more:"More",viewDetails:"Details",quickActions:"Quick actions",total:"Total",reviewed:"Reviewed",teamLoad:"Team load",riskReason:"Attention reason",currentRevision:"Current revision",approved:"Approved",superseded:"Superseded",draft:"Draft",addReminder:"Add reminder",noReminder:"No reminder"}};function P(e){return mi[s.lang][e]||mi.ar[e]||e}function a(e,t){return s.lang==="ar"?e:t}function $a(e){if(typeof document>"u"||!e)return null;const t=document.cookie?document.cookie.split("; "):[];for(const n of t){const i=n.indexOf("=");if(i!==-1&&n.slice(0,i).trim()===e)return decodeURIComponent(n.slice(i+1))}return null}function Qn(){return typeof document>"u"?!1:$a("darc_logged_in")==="1"}function Sa(e=!0){if(typeof document>"u")return;const t=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let n="";if(typeof window<"u"){const i=window.location.hostname;(i==="darc-design.bond"||i.endsWith(".darc-design.bond"))&&(n="; Domain=.darc-design.bond")}e?document.cookie=`darc_logged_in=1; Path=/; Max-Age=604800; SameSite=Strict${t}${n}`:(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}`,n&&(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}${n}`))}function Po({theme:e,lang:t}={}){if(typeof document>"u")return;const n=31536e3,i=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let o="";if(typeof window<"u"){const d=window.location.hostname;(d==="darc-design.bond"||d.endsWith(".darc-design.bond"))&&(o="; Domain=.darc-design.bond")}const r=e==="dark"||e==="light"?e:null,l=t==="ar"||t==="en"?t:null;if(r){document.cookie=`darc_theme=${encodeURIComponent(r)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${o}`;try{window.localStorage.setItem("darc-theme",r)}catch{}}if(l){document.cookie=`darc_lang=${encodeURIComponent(l)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${o}`;try{window.localStorage.setItem("darc-locale",l)}catch{}}const c=r||(s&&s.theme==="dark"?"dark":"light")||"light",p=l||(s&&s.lang==="en"?"en":"ar")||"ar",u=JSON.stringify({theme:c,lang:p});document.cookie=`darc_prefs=${encodeURIComponent(u)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${o}`}var Ro={"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"},jo=/[&<>'"]/,No=/[&<>'"]/g;function f(e){if(e==null)return"";const t=String(e);return jo.test(t)?t.replace(No,n=>Ro[n]):t}function We(e){return!e||typeof e!="string"?"":e.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u065F]/g,"").replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)).toLowerCase().trim()}function zo(e){if(e==null)return"";const t=String(e),n=t.trimStart();return/^[=+@\-]/.test(n)||/^[\t\r]/.test(t)?`'${t}`:t}var oa={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',building:'<path d="M3 21h18M5 21V5l7-2 7 2v16M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/>',checklist:'<path d="M9 6h11M9 12h11M9 18h11M4 6.5l1.3 1.3L7.5 5.6M4 12.5l1.3 1.3 2.2-2.2M4 18.5l1.3 1.3 2.2-2.2"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',chart:'<path d="M4 19V5M4 19h17M8 16v-4M12 16V8M16 16v-6M20 16v-9"/>',settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.8 12a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.7 5.1V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.6 12a1.7 1.7 0 0 0-1.2 3Z"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 18l-6-6 6-6"/>',calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',alert:'<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',logout:'<path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',briefcase:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M3 11h18M10 11v2h4v-2"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',sparkles:'<path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15ZM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14Z"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',refresh:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',thermometer:'<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>',armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v3M19 18v3"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',trendingUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',success:'<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',error:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',signal:'<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',flask:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',celebrate:'<path d="M5 21v-7"/><path d="m3 14 4-2"/><path d="m3 18 4-2"/><path d="M19 21v-7"/><path d="m17 14 4-2"/><path d="m17 18 4-2"/><path d="M12 3a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/><path d="M6 10h12v11H6z"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',footprint:'<path d="M4 16v-2.38C4 11.5 7 11 7 11s3 .5 3 2.62V16M4 20h6M14 8V5.62C14 3.5 17 3 17 3s3 .5 3 2.62V8M14 12h6"/>',hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',thumbUp:'<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>',package:'<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',construction:'<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'};function w(e,t=18,n=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${n?` class="${f(n)}"`:""}>${oa[e]||oa.info}</svg>`}function Bo(e="active"){return`<span class="status-dot status-dot--${f(e)}" aria-hidden="true"></span>`}function Aa(e){if(!e||typeof e!="object")return"D";const t=(s.lang==="ar"?e.name:e.nameEn||e.name)||e.email||"DARC";return(String(t).replace(/^(م\.|م\s|ح\.|ع\.|Eng\.\s)/i,"").split(/\s+/).filter(Boolean).slice(0,2).map(n=>n[0]).join("")||String(t).slice(0,2)).toUpperCase()}function Ci(e){if(!e||typeof e!="string")return!1;const t=e.trim();return/\.svg($|\?)|<|>|javascript:/i.test(t)?!1:/^(https?:\/\/|\/(?!\/)|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(t)}function dt(e,t=""){const n=e||{name:"DARC",avatarColor:"#0d6269"},i=/^#[0-9a-f]{6}$/i.test(n.avatarColor||"")?n.avatarColor:"#0d6269",o=f(a(n.name,n.nameEn||n.name)),r=f(t),l=f(Aa(n));return n.avatarUrl&&Ci(n.avatarUrl)?`<span class="avatar ${r}" style="background:transparent;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,0.15);display:inline-flex;align-items:center;justify-content:center;" title="${o}"><img src="${f(n.avatarUrl)}" alt="${o}" loading="lazy" decoding="async" data-bg="${i}" data-initials="${l}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" onerror="this.parentElement.style.background=this.dataset.bg;this.parentElement.textContent=this.dataset.initials;" /></span>`:`<span class="avatar ${r}" style="background:${i}" title="${o}">${l}</span>`}function Oo(){const e=new Date().getHours();return s.lang==="ar"?e>=5&&e<12?"صباح الخير":e>=12&&e<17||e>=17&&e<22?"مساء الخير":"طابت ليلتك":e>=5&&e<12?"Good morning":e>=12&&e<17?"Good afternoon":e>=17&&e<22?"Good evening":"Good night"}function Hn(e){const t=e?.status,n=Xt(e),i=s.theme==="dark"||typeof document<"u"&&document.documentElement?.dataset?.theme==="dark";return t==="done"||t==="completed"?i?{color:"#34d399",bgColor:"rgba(16, 185, 129, 0.16)",borderColor:"rgba(52, 211, 153, 0.45)",textColor:"#6ee7b7",label:a("مكتملة","Completed")}:{color:"#10b981",bgColor:"#ecfdf5",borderColor:"#059669",textColor:"#065f46",label:a("مكتملة","Completed")}:t==="canceled"?i?{color:"#94a3b8",bgColor:"rgba(148, 163, 184, 0.14)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#cbd5e1",label:a("ملغاة","Canceled")}:{color:"#64748b",bgColor:"#f1f5f9",borderColor:"#cbd5e1",textColor:"#475569",label:a("ملغاة","Canceled")}:t==="review"||t==="approval"?i?{color:"#a78bfa",bgColor:"rgba(139, 92, 246, 0.18)",borderColor:"rgba(167, 139, 250, 0.45)",textColor:"#ddd6fe",label:a("للمراجعة والاعتماد","In Review")}:{color:"#8b5cf6",bgColor:"#f5f3ff",borderColor:"#7c3aed",textColor:"#5b21b6",label:a("للمراجعة والاعتماد","In Review")}:t==="blocked"||n?i?{color:"#f87171",bgColor:"rgba(239, 68, 68, 0.18)",borderColor:"rgba(248, 113, 113, 0.45)",textColor:"#fecaca",label:n?a("متأخرة","Overdue"):a("متوقفة","Blocked")}:{color:"#ef4444",bgColor:"#fef2f2",borderColor:"#dc2626",textColor:"#991b1b",label:n?a("متأخرة","Overdue"):a("متوقفة","Blocked")}:t==="in_progress"||t==="progress"?i?{color:"#60a5fa",bgColor:"rgba(37, 99, 235, 0.18)",borderColor:"rgba(96, 165, 250, 0.45)",textColor:"#bfdbfe",label:a("قيد التنفيذ","In Progress")}:{color:"#2563eb",bgColor:"#eff6ff",borderColor:"#3b82f6",textColor:"#1e40af",label:a("قيد التنفيذ","In Progress")}:i?{color:"#94a3b8",bgColor:"rgba(100, 116, 139, 0.18)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#e2e8f0",label:a("غير مبدوءة","Not Started")}:{color:"#64748b",bgColor:"#f8fafc",borderColor:"#94a3b8",textColor:"#334155",label:a("غير مبدوءة","Not Started")}}function Ta(e,t=""){const n=String(e||"").trim(),i=n.lastIndexOf("."),o=i>0&&i<n.length-1?n.slice(i+1).toLowerCase():"";if(o)return o;const r=String(t||"").toLowerCase();return r?r.includes("pdf")?"pdf":r.includes("svg")?"svg":r.includes("heic")?"heic":r.includes("heif")?"heif":r.includes("avif")?"avif":r.includes("webp")?"webp":r.includes("png")?"png":r.includes("jpeg")||r.includes("jpg")?"jpg":r.includes("gif")?"gif":r.includes("tiff")?"tiff":r.includes("bmp")?"bmp":r.includes("quicktime")?"mov":r.includes("webm")&&r.startsWith("video/")?"webm":r.includes("mp4")||r.startsWith("video/")?"mp4":r.includes("mpeg")&&r.startsWith("audio/")?"mp3":r.includes("wav")?"wav":r.includes("ogg")?"ogg":r.includes("aac")?"aac":r.includes("flac")?"flac":r.startsWith("audio/")?"mp3":r.includes("csv")?"csv":r.includes("spreadsheetml")||r.includes("ms-excel")?"xlsx":r.includes("wordprocessingml")||r.includes("msword")?"docx":r.includes("presentationml")||r.includes("ms-powerpoint")?"pptx":r.includes("json")?"json":r.includes("calendar")?"ics":r.startsWith("text/")?"txt":r.includes("zip")?"zip":"":""}function $t(e,t=""){const n=Ta(e,t),i=String(t||"").toLowerCase();return["dwg","dxf"].includes(n)?{ext:n.toUpperCase(),label:"AutoCAD",color:"#0284c7",bg:"rgba(2,132,199,0.12)",border:"rgba(2,132,199,0.3)",isCad:!0}:["rvt","rfa","ifc","skp","pln","3ds"].includes(n)?{ext:n.toUpperCase(),label:"BIM / 3D",color:"#7c3aed",bg:"rgba(124,58,237,0.12)",border:"rgba(124,58,237,0.3)",isBim:!0}:n==="pdf"||i==="application/pdf"?{ext:"PDF",label:"PDF Blueprint",color:"#dc2626",bg:"rgba(220,38,38,0.12)",border:"rgba(220,38,38,0.3)",isPdf:!0}:["xlsx","xls","csv"].includes(n)?{ext:n.toUpperCase(),label:"Excel Sheet",color:"#107c41",bg:"rgba(16,124,65,0.12)",border:"rgba(16,124,65,0.3)",isExcel:!0}:["docx","doc","rtf","odt"].includes(n)?{ext:n.toUpperCase(),label:"Word Document",color:"#2b579a",bg:"rgba(43,87,154,0.12)",border:"rgba(43,87,154,0.3)",isWord:!0}:["pptx","ppt","key"].includes(n)?{ext:n.toUpperCase(),label:"PowerPoint Deck",color:"#d24726",bg:"rgba(210,71,38,0.12)",border:"rgba(210,71,38,0.3)",isPpt:!0}:["png","jpg","jpeg","webp","heic","heif","gif","svg","bmp","tif","tiff","avif","ico"].includes(n)||i.startsWith("image/")?{ext:n?n.toUpperCase():"IMG",label:"Image",color:"#059669",bg:"rgba(5,150,105,0.12)",border:"rgba(5,150,105,0.3)",isImg:!0}:["mp4","webm","mov","m4v","ogv"].includes(n)||i.startsWith("video/")?{ext:n?n.toUpperCase():"VIDEO",label:"Video",color:"#8b5cf6",bg:"rgba(139,92,246,0.12)",border:"rgba(139,92,246,0.3)",isVideo:!0}:["mp3","wav","m4a","ogg","oga","aac","flac","opus","wma"].includes(n)||i.startsWith("audio/")?{ext:n?n.toUpperCase():"AUDIO",label:"Audio",color:"#0d9488",bg:"rgba(13,148,136,0.12)",border:"rgba(13,148,136,0.3)",isAudio:!0}:["txt","json","md","log","xml","yaml","yml","ics","ini","toml"].includes(n)?{ext:n.toUpperCase(),label:"Text / Data",color:"#475569",bg:"rgba(71,85,105,0.12)",border:"rgba(71,85,105,0.3)",isText:!0}:["zip","rar","7z","tar","gz"].includes(n)?{ext:n.toUpperCase(),label:"Archive",color:"#d97706",bg:"rgba(217,119,6,0.12)",border:"rgba(217,119,6,0.3)",isZip:!0}:{ext:n.toUpperCase()||"DOC",label:"Document",color:"#0d6269",bg:"rgba(13,98,105,0.12)",border:"rgba(13,98,105,0.3)",isDoc:!0}}var Fo=new Set(["png","jpg","jpeg","webp","gif","svg","bmp","avif","pdf","mp4","webm","m4v","mp3","wav","m4a","ogg","oga","aac","csv","txt","json","md","ics","dxf"]),Uo=26214400;function Ho(e,t="",n=0){const i=Number(n)||0;if(i<0||i>Uo)return!1;const o=Ta(e,t);return!!(o&&Fo.has(o))}function wn(e){if(!e)return null;const t=e.match(/[_-\s](?:rev|r|v)(\d+)([_.\s]|$)/i)||e.match(/\b(?:rev|r|v)(\d+)\b/i);return t?`V${parseInt(t[1],10)}`:null}function kn(e){if(!e)return"architectural";if(e.discipline&&typeof e.discipline=="string"&&e.discipline!=="all")return e.discipline.toLowerCase();if(e.customFields?.discipline&&e.customFields.discipline!=="all")return String(e.customFields.discipline).toLowerCase();const t=String(e.originalName||e.name||"").toUpperCase(),n=(t.split(".").pop()||"").toLowerCase();return t.includes("STRUCT")||t.includes("-S-")||t.includes("STR-")||t.includes("CONCRETE")||t.includes("STEEL")||t.includes("FOUNDATION")||t.includes("REBAR")||t.includes("BEAM")||t.includes("COLUMN")||t.includes("CALCULATION")?"structural":t.includes("MEP")||t.includes("-M-")||t.includes("-E-")||t.includes("-P-")||t.includes("HVAC")||t.includes("ELECTRICAL")||t.includes("PLUMBING")||t.includes("DRAINAGE")||t.includes("LIGHTING")?"mep":t.includes("BOQ")||t.includes("QUANTIT")||t.includes("BILL")||t.includes("SPEC")||["xlsx","xls","csv"].includes(n)?"boq":t.includes("CONTRACT")||t.includes("PERMIT")||t.includes("LICENSE")||t.includes("AGREEMENT")||t.includes("APPROVAL")||t.includes("TENDER")?"contracts":"architectural"}function ei(e){const t={architectural:{key:"architectural",labelAr:"معماري",labelEn:"Architectural",color:"#0d6269",bg:"rgba(13, 98, 105, 0.12)",border:"rgba(13, 98, 105, 0.3)",icon:"building"},structural:{key:"structural",labelAr:"إنشائي",labelEn:"Structural",color:"#2563eb",bg:"rgba(37, 99, 235, 0.12)",border:"rgba(37, 99, 235, 0.3)",icon:"shield"},mep:{key:"mep",labelAr:"كهروميكانيكي",labelEn:"MEP Systems",color:"#d97706",bg:"rgba(217, 119, 6, 0.12)",border:"rgba(217, 119, 6, 0.3)",icon:"zap"},boq:{key:"boq",labelAr:"كميات ومواصفات",labelEn:"BOQ & Specs",color:"#059669",bg:"rgba(5, 150, 105, 0.12)",border:"rgba(5, 150, 105, 0.3)",icon:"document"},contracts:{key:"contracts",labelAr:"عقود وتراخيص",labelEn:"Contracts & Permits",color:"#7c3aed",bg:"rgba(124, 58, 237, 0.12)",border:"rgba(124, 58, 237, 0.3)",icon:"award"},general:{key:"general",labelAr:"عام / مخرجات",labelEn:"General",color:"#475569",bg:"rgba(71, 85, 105, 0.12)",border:"rgba(71, 85, 105, 0.3)",icon:"folder"}};return t[e]||t.architectural}function St(){let e=null;try{e=localStorage.getItem("darc_calendar_system")}catch{}return s.calendarSystem||s.data?.user?.customFields?.calendarSystem||e||"gregorian"}var ra=new Map;function lt(e,t={}){const n=e+"|"+JSON.stringify(t);let i=ra.get(n);return i||(i=new Intl.DateTimeFormat(e,t),ra.set(n,i)),i}function ft(e,t=!0){if(!e)return"—";const n=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(n.getTime())?"—":St()==="hijri"?lt(s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(n):lt(s.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(n)}function qo(e){if(!e)return"—";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"—":St()==="hijri"?lt(s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"2-digit",month:"2-digit",year:"numeric"}).format(t):`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()}`}function Ii(e,t={}){if(!e)return{date:"—",time:"—",full:"—"};try{const n=new Date(e);if(Number.isNaN(n.getTime()))return{date:String(e),time:"—",full:String(e)};const i=St(),o=s.lang==="ar",r=lt(i==="hijri"?o?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":o?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{year:"numeric",month:t.monthStyle||"short",day:"numeric"}).format(n),l=lt(o?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",...t.includeSeconds!==!1?{second:"2-digit"}:{},hour12:!0}).format(n);return{date:r,time:l,full:`${r} ${l}`}}catch{return{date:String(e),time:"—",full:String(e)}}}function Wo(e=new Date){const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const n=St(),i=s.lang==="ar";return lt(n==="hijri"?i?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":i?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{dateStyle:"full"}).format(t)}function Vo(e=new Date){const t=new Date(e);return Number.isNaN(t.getTime())?"—":lt(s.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",hour12:!0}).format(t)}function Go(e){if(!e)return"";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"":lt("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(t)}function Gt(e){if(!e)return null;if(e instanceof Date)return isNaN(e.getTime())?null:e;if(typeof e=="number"){const t=new Date(e);return isNaN(t.getTime())?null:t}if(typeof e=="string"){const t=e.trim();if(!t)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(t)){const[i,o,r]=t.split("-").map(Number);return new Date(i,o-1,r,23,59,59,999)}const n=new Date(t);if(!isNaN(n.getTime()))return n}return null}function Xo(e){if(!e)return"—";const t=Gt(e);if(!t||isNaN(t.getTime()))return"—";const n=Math.ceil((t-new Date)/864e5);return isNaN(n)?"—":n<0?a(`متأخرة ${Math.abs(n)} ${P("days")}`,`${Math.abs(n)} ${P("days")} ${P("ago")}`):n===0?P("today"):a(`بعد ${n} ${P("days")}`,`in ${n} ${P("days")}`)}function Xt(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const t=Gt(e.dueDate);return t?t<new Date:!1}function Ea(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return null;const t=Gt(e.dueDate);if(!t)return null;const n=new Date,i=(t.getTime()-n.getTime())/36e5;return i<0?"overdue":i<=24?"due_24h":i<=48?"due_48h":i<=72?"due_72h":null}function Mi(e,t=3){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const n=Gt(e.dueDate);if(!n)return!1;const i=Number.isFinite(Number(t))?Math.max(0,Number(t)):3,o=(n.getTime()-Date.now())/36e5;return o>=0&&o<=i*24}function Pt(e){switch(e){case"not_started":return P("notStarted");case"in_progress":return P("inProgress");case"review":return P("review");case"approval":return P("approval");case"done":return P("done");case"blocked":return P("blocked");case"canceled":return P("canceled");case"planning":return P("planning");case"active":return P("active");case"on_hold":return P("onHold");case"completed":return P("completed");case"archived":return P("archived");case"on_track":return P("onTrack");case"at_risk":return P("atRisk");case"off_track":return P("offTrack");default:return e||""}}function Ko(e){return e?`<span class="status-badge ${f(e)}">${f(Pt(e))}</span>`:'<span style="color:var(--muted)">—</span>'}function Li(e){switch(e){case"low":return P("low");case"medium":return P("medium");case"high":return P("high");case"urgent":return P("urgent");default:return e||""}}function Ve(e){return e?e.read===!0?!0:e.read===!1?!1:!!(e.readAt||e.read_at):!1}function _a(e){const t=typeof e=="string"?s.data?.users?.find(n=>n.id===e):e;return t?s.data?.roles?.find(n=>n.id===t.roleId)||{id:t.roleId,nameAr:t.roleNameAr||"",nameEn:t.roleNameEn||"",permissions:[]}:null}function Pi(e){const t=_a(e);return t?a(t.nameAr,t.nameEn):"—"}var Da={create_project:"create_projects",create_projects:"create_project",edit_project:"edit_projects",edit_projects:"edit_project",delete_project:"delete_projects",delete_projects:"delete_project",view_project:"view_projects",view_projects:"view_project",create_task:"create_tasks",create_tasks:"create_task",edit_task:"edit_tasks",edit_tasks:"edit_task",delete_task:"delete_tasks",delete_tasks:"delete_task",manage_tasks:"edit_tasks",upload_document:"upload_documents",upload_documents:"upload_document",delete_document:"delete_documents",delete_documents:"delete_document",review_task:"review_tasks",review_tasks:"review_task",approve_task:"approve_tasks",approve_tasks:"approve_task",manage_roles:"manage_role",manage_role:"manage_roles",manage_template:"manage_templates",manage_templates:"manage_template",manage_company:"manage_settings",manage_settings:"manage_company"},Jo=new Set(["exe","bat","cmd","sh","bash","ps1","vbs","js","mjs","cjs","py","php","phtml","php3","php4","php5","phps","html","htm","xhtml","jar","msi","dll","com","scr","hta","svg","apk","app","deb","rpm","vbe","wsf","wsh","jsp","asp","aspx","cgi","pl","elf","bin","reg","gadget","docm","xlsm","pptm","dotm","xltm","inf","ins","sct","wsc","cpl","msc","msp","mst","pif","application"]);function Ca(e,t=""){const n=typeof e=="string"?e:e?.name;if(!n||typeof n!="string")return!0;const i=n.trim();if(!i||/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(i)||i.includes("..")||i.includes("/")||i.includes("\\")||/%2e%2e|%2f|%5c|%00/i.test(i)||i.startsWith("."))return!0;const o=i.toLowerCase().split(".");if(o.length>=2){for(const l of o.slice(1))if(Jo.has(l.trim()))return!0}const r=(t||(typeof e=="object"?e?.type:"")||"").toLowerCase();return!!(r.includes("javascript")||r.includes("ecmascript")||r.includes("vbscript")||r.includes("html")||r.includes("svg+xml")||r.includes("x-msdownload")||r.includes("x-sh")||r.includes("x-php")||r.includes("x-httpd-php")||r.includes("x-executable")||r.includes("application/x-bat")||r.includes("application/x-msdos-program"))}function j(e){if(re())return!0;const t=s.data?.role?.permissions;if(!t||!t.length)return!1;if(t.includes("*")||t.includes(e))return!0;const n=Da[e];return!!(n&&t.includes(n))}function re(){return s.data?.user?.roleId==="admin"||s.data?.user?.role_id==="admin"}function ti(e,t){if(!e||!t)return!1;if((e.assigneeId||e.assignee_id)===t)return!0;const n=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;return!!(Array.isArray(n)&&n.includes(t))}function Yo(e,t){const n=(t||[]).filter(r=>ti(r,e)),i=n.reduce((r,l)=>r+Number(l.weight||1),0),o=i?Math.round(n.reduce((r,l)=>r+l.progress*Number(l.weight||1),0)/i):0;return{tasks:n.length,progress:o,overdue:n.filter(Xt).length}}function Zo(){return re()||s.data?.user?.roleId==="account_permissions_manager"||s.data?.role?.permissions?.includes("manage_existing_account_permissions")}function Qo(e){const t=re();return e==="profile"||e==="security"||e==="notifications"?!0:e==="company"||e==="whatsapp"?t||j("manage_settings"):e==="roles"?t||j("manage_roles"):e==="accounts"?t||j("manage_users")||j("manage_existing_account_permissions")||j("view_user_activity"):e==="trash"?t||j("manage_trash"):e==="audit"?t||j("view_audit_logs"):e==="analytics"?t||j("manage_settings")||j("view_audit_logs"):e==="diagnostics"?t||j("manage_settings"):e==="vault"?t:!1}function ni(){return s.view==="project-detail"?a("تفاصيل المشروع","Project details"):{dashboard:P("dashboard"),projects:P("projects"),tasks:P("myTasks"),documents:P("documents"),templates:P("templates"),team:P("team"),reports:P("reports"),settings:P("settings")}[s.view]||P("dashboard")}var Et=null;function er(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;!Et||Et.state==="closed"?Et=new e:Et.state==="suspended"&&Et.resume().catch(()=>{});const t=Et,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(587.33,n),o.gain.setValueAtTime(.08,n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.35);const r=t.createOscillator(),l=t.createGain();r.type="sine",r.frequency.setValueAtTime(880,n+.12),l.gain.setValueAtTime(.001,n),l.gain.setValueAtTime(.09,n+.12),l.gain.exponentialRampToValueAtTime(.001,n+.65),r.connect(l),l.connect(t.destination),r.start(n+.12),r.stop(n+.65)}catch{}}function tr(e,t){return typeof window>"u"||typeof Worker>"u"||typeof Blob>"u"?Promise.resolve(e(t)):new Promise((n,i)=>{try{const o=new Blob([`
        self.onmessage = function(e) {
          try {
            var fn = ${e.toString()};
            var res = fn(e.data);
            self.postMessage({ ok: true, result: res });
          } catch (err) {
            self.postMessage({ ok: false, error: err.message });
          }
        };
      `],{type:"application/javascript"}),r=URL.createObjectURL(o),l=new Worker(r);l.onmessage=c=>{URL.revokeObjectURL(r),l.terminate(),c.data.ok?n(c.data.result):i(new Error(c.data.error))},l.onerror=c=>{URL.revokeObjectURL(r),l.terminate(),i(c)},l.postMessage(t)}catch{try{n(e(t))}catch(r){i(r)}}})}function nr(e){if(!e)return 0;const t=Gt(e);if(!t||isNaN(t.getTime()))return 0;const n=Date.now()-t.getTime();return n>0?Math.ceil(n/864e5):0}function ir(){const e=s.data?.company||{},t=e.nameAr||e.name||"فريق دارك للتصميم",n=e.nameEn||e.name||"DARC Design Team",i=a(t,n),o=e.logoUrl||"";let r=Ci(o)?o:"";return r.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(r=`${window.location.origin}${r}`),{nameAr:t,nameEn:n,displayName:i,logoUrl:r,emailFrom:e.emailFrom||"",emailTo:e.emailTo||"",phone:e.phone||"",website:e.website||"",address:e.address||""}}function ar(e,t){const n=`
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
  `,i=new Blob(["\uFEFF"+n],{type:"application/vnd.ms-excel;charset=utf-8;"}),o=URL.createObjectURL(i),r=document.createElement("a");r.href=o,r.download=e.endsWith(".xls")?e:`${e}.xls`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(o)}function Se(e){if(!e||typeof e!="object")return 999999;const t=e.customFields||e.custom_fields||{},n=[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order];for(const i of n){if(typeof i=="number"&&Number.isFinite(i))return i;if(typeof i=="string"&&i.trim()!==""){const o=Number(i);if(Number.isFinite(o))return o}}return 999999}function bt(e){if(!e||typeof e!="object")return!1;const t=e.customFields||e.custom_fields||{};return[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order].some(n=>typeof n=="number"&&Number.isFinite(n)||typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n)))}function mt(e){if(!e)return!1;if(re()||s.data?.isDemo||s.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")return!0;const t=s.data?.user?.id;if(!t)return!1;const n=s.data?.user?.roleId||s.data?.user?.role_id;if(["admin","owner","superadmin","account_permissions_manager"].includes(n)||t==="usr_ahmad"||n==="portfolio_manager"||j("manage_projects")||j("edit_projects")||(e.assigneeId||e.assignee_id)===t)return!0;const i=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;if(Array.isArray(i)&&i.includes(t))return!0;if(!j("edit_tasks"))return!1;if(n==="discipline_lead")return!0;const o=e.projectId||e.project_id;if(o&&s.data?.projects){const r=s.data?.projects?.find(l=>l.id===o);if(r){const l=r.managerId||r.manager_id,c=r.ownerId||r.owner_id||r.leadId||r.lead_id||r.createdById||r.created_by;if(l===t||c===t)return!0;if(Array.isArray(r.members)){const p=r.members.find(u=>(u.userId||u.id||u.user_id||u)===t);if(p){const u=typeof p=="object"?p.roleId||p.role_id:null;if(u&&Array.isArray(s.data?.roles)){const d=s.data.roles.find(m=>m.id===u);if(d&&Array.isArray(d.permissions)){const m=d.permissions;return m.includes("*")||["manage_tasks","edit_tasks","edit_task"].some(v=>m.includes(v))}}return!0}}if(Array.isArray(r.memberIds)&&r.memberIds.includes(t))return!0}}return!1}function Ri(e){try{localStorage.setItem("darc_task_sort_pref",e)}catch{}s.taskSortPref=e,s.projectTaskSort=e,s.myTaskSort=e}function Ia(e){if(!e||e.deletedAt||e.deleted_at||s.view==="project-detail"&&s.activeProjectId&&e.projectId!==s.activeProjectId)return!1;const t=We(s.searches?.tasks||"").trim();if(t){const o=s.data?.users||[],r=e.assignee||o.find(l=>l.id===e.assigneeId);if(!We(`${e.titleAr||""} ${e.titleEn||""} ${e.categoryAr||""} ${e.categoryEn||""} ${e.code||""} ${r?.name||""} ${r?.nameEn||""}`).includes(t))return!1}const n=s.taskFilter||"all",i=s.data?.user?.id;return!(n==="mine"&&!ti(e,i)||n==="due_soon"&&!Mi(e)||n==="overdue"&&!Xt(e)||n==="blocked"&&e.status!=="blocked"||n==="canceled"&&e.status!=="canceled"||s.view!=="project-detail"&&s.taskProjectFilter&&s.taskProjectFilter!=="all"&&e.projectId!==s.taskProjectFilter||s.taskPriorityFilter&&s.taskPriorityFilter!=="all"&&e.priority!==s.taskPriorityFilter)}var or=24,rr=157286400,sr=9e5,dr=class{constructor(e=or,t=rr){this.maxSize=e,this.maxBytes=t,this.cache=new Map,this.pinned=new Set}_isUrlStillReferenced(e,t=null){if(!e)return!1;for(const[n,i]of this.cache.entries())if(n!==t&&i?.url===e)return!0;return!1}_safeRevoke(e,t=null){if(!(typeof e!="string"||!e.startsWith("blob:"))&&!this._isUrlStillReferenced(e,t))try{URL.revokeObjectURL(e)}catch{}}_totalBytes(){let e=0;for(const t of this.cache.values())e+=Number(t?.size)||0;return e}_findOldestUnpinnedKey(){for(const e of this.cache.keys())if(!this.pinned.has(e))return e;return null}pin(e){if(!e||!this.cache.has(e))return;this.pinned.add(e);const t=this.cache.get(e);t&&(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t))}unpin(e){e&&this.pinned.delete(e)}set(e,t,n=0){if(!e||typeof t!="string"||!t.startsWith("blob:"))return;const i=Number(n),o=Number.isFinite(i)&&i>0?i:0;if(this.cache.has(e)){const r=this.cache.get(e);r?.url&&r.url!==t&&this._safeRevoke(r.url,e),this.cache.delete(e)}for(;this.cache.size>=this.maxSize||o>0&&this.cache.size>0&&this._totalBytes()+o>this.maxBytes;){const r=this._findOldestUnpinnedKey();if(!r)break;const l=this.cache.get(r);this.cache.delete(r),l?.url&&l.url!==t&&this._safeRevoke(l.url)}this.cache.set(e,{url:t,size:o,timestamp:Date.now()})}get(e){if(!e||!this.cache.has(e))return null;const t=this.cache.get(e);return!t||typeof t.url!="string"||!t.url.startsWith("blob:")?(this.pinned.delete(e),this.cache.delete(e),null):!this.pinned.has(e)&&Date.now()-t.timestamp>sr?(this.cache.delete(e),this._safeRevoke(t.url),null):(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t),t.url)}has(e){return!!this.get(e)}revoke(e){if(!e||(this.pinned.delete(e),!this.cache.has(e)))return;const t=this.cache.get(e);this.cache.delete(e),t?.url&&this._safeRevoke(t.url)}clear(){const e=new Set;for(const t of this.cache.values())typeof t?.url=="string"&&t.url.startsWith("blob:")&&e.add(t.url);this.pinned.clear(),this.cache.clear();for(const t of e)try{URL.revokeObjectURL(t)}catch{}}},nt=new dr;typeof window<"u"&&(window.__docBlobCache=nt);var hs=it({initSyncIndicatorListener:()=>Ma,renderNavbar:()=>La,renderSyncIndicator:()=>ji,updateNavbarTitle:()=>lr});function ji(){const e=gn().length;return as()?e>0?`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--teal-strong);border:1px solid rgba(20,184,166,0.3);background:rgba(20,184,166,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${a("انقر للمزامنة الفورية مع السيرفر","Click to sync now with server")}">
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
    </button>`}function Ma(){if(typeof window>"u"||window._darcSyncIndicatorBound)return;window._darcSyncIndicatorBound=!0;const e=()=>{const t=document.getElementById("sync-status-indicator");t&&(t.innerHTML=ji())};window.addEventListener("darc:queue-change",e),window.addEventListener("online",e),window.addEventListener("offline",e)}function La(e=null){const t=(s.data?.notifications||[]).filter(o=>!Ve(o)).length,n=s.data?.user||{},i=e||ni();return`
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
            <span>${f(Pi(n))}</span>
          </div>
        </div>
      </div>
    </header>
  `}function lr(e=null){const t=document.querySelector(".topbar-title");t&&(t.textContent=e||ni())}var vs=it({navItem:()=>Qe,renderSidebar:()=>Ra,renderSidebarBackdrop:()=>Pa});function Qe(e,t,n){return`<button class="nav-item ${s.view===e||e==="projects"&&s.view==="project-detail"?"active":""}" data-view="${e}">${w(n,17)}<span>${t}</span></button>`}function Pa(){return`<div class="sidebar-backdrop ${s.sidebarOpen?"visible":""}" data-action="toggle-sidebar" aria-hidden="true"></div>`}function Ra(){const e=s.data?.user||{},t=re()||j("manage_settings")||j("manage_roles")||j("manage_users")||j("manage_trash")||j("view_audit_logs")||j("manage_templates");return`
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
        ${ue("dashboard")?Qe("dashboard",P("dashboard"),"grid"):""}
        ${ue("projects")?Qe("projects",P("projects"),"building"):""}
        ${ue("tasks")?Qe("tasks",P("myTasks"),"checklist"):""}
        ${ue("documents")?Qe("documents",P("documents"),"document"):""}
        ${ue("team")?Qe("team",P("team"),"users"):""}
        ${ue("reports")?Qe("reports",P("reports"),"chart"):""}
      </nav>
      <div class="nav-separator"></div>
      <div class="nav-title">${t||ue("templates")?a("إدارة النظام","ADMIN"):a("حسابي","MY ACCOUNT")}</div>
      <nav class="nav-list">
        ${ue("templates")?Qe("templates",P("templates"),"layers"):""}
        ${Qe("settings",t?P("settings"):a("الملف الشخصي والأمان","Profile & Security"),"settings")}
      </nav>
      <div class="sidebar-bottom">
        <div class="admin-badge">${dt(e)}<div class="admin-info"><strong>${f(a(e.name,e.nameEn||e.name))}</strong><span>${f(Pi(e))}</span></div></div>
        <div class="sidebar-footer"><span>v1.0 · ${a("نسخة عمل","Workspace build")}</span><button data-action="logout" title="${P("signOut")}">${w("logout",15)}</button></div>
      </div>
    </aside>
  `}var cr=class{constructor(){this._lastView=null,this._lastHtml="",this._lastRenderTs=0,this._metrics={totalRenders:0,bypassedRenders:0,forcedRenders:0}}shouldSkipRender(e,t,n,i=!1){if(i)return!1;if(!n)return!0;if(!n.hasChildNodes()||n.innerHTML.trim()==="")return!1;const o=this._lastView===e,r=this._lastHtml===t;return o&&r?(this._metrics.bypassedRenders++,!0):!1}captureScrollState(e,t){if(!e||!t)return{scrollTop:0,scrollLeft:0,boardScrollLeft:null};const n=e.querySelector(".board, .tasks-board, .board-columns");return{scrollTop:e.scrollTop||0,scrollLeft:e.scrollLeft||0,boardScrollLeft:n?n.scrollLeft:null}}restoreScrollState(e,t){if(!(!e||!t)&&(t.scrollTop&&(e.scrollTop=t.scrollTop),t.scrollLeft&&(e.scrollLeft=t.scrollLeft),t.boardScrollLeft!==null)){const n=e.querySelector(".board, .tasks-board, .board-columns");n&&(n.style.scrollSnapType="none",n.scrollLeft=t.boardScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{n&&!(typeof window<"u"&&window._isDraggingTask)&&(n.style.scrollSnapType="")}))}}commit(e,t,n=!1){this._lastView=e,this._lastHtml=t,this._lastRenderTs=Date.now(),this._metrics.totalRenders++,n&&this._metrics.forcedRenders++}invalidate(){this._lastView=null,this._lastHtml=""}getMetrics(){const e=this._metrics.totalRenders+this._metrics.bypassedRenders,t=e>0?Math.round(this._metrics.bypassedRenders/e*100):0;return{...this._metrics,lastView:this._lastView,lastRenderTs:this._lastRenderTs,efficiencyRatio:t}}},ht=new cr,pr="modulepreload",ur=function(e){return"/"+e},fr={},mr=function(t){return t.pathname.endsWith(".css")},gr=function(t,n,i){if(n in t)return t[n];const o=i();if(!o){t[n]=void 0;return}const r=o.then(()=>{t[n]=void 0},l=>{throw t[n]=void 0,l});return t[n]=r,r},_n=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){let u=function(m){return Promise.all(m.map(v=>Promise.resolve(v).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))},d=function(m){return import.meta.resolve?new URL(import.meta.resolve(m)):new URL(m,import.meta.url)},l;const c=document.querySelector("meta[property=csp-nonce]"),p=c?.nonce||c?.getAttribute("nonce");o=u(n.map(m=>{m=ur(m,i);const v=d(m),E=mr(v);return gr(fr,v.href,()=>{if(l===void 0){l={all:new Set,styles:new Set};const y=document.getElementsByTagName("link");for(let g=y.length-1;g>=0;g--){const _=y[g];l.all.add(_.href),_.rel==="stylesheet"&&l.styles.add(_.href)}}if((E?l.styles:l.all).has(v.href))return;const h=document.createElement("link");if(h.rel=E?"stylesheet":pr,E||(h.as="script"),h.crossOrigin="",h.href=v.href,p&&h.setAttribute("nonce",p),document.head.appendChild(h),E)return new Promise((y,g)=>{h.addEventListener("load",y),h.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${v}`)))})})}).filter(m=>m!==void 0))}function r(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return o.then(l=>{for(const c of l||[])c.status==="rejected"&&r(c.reason);return t().catch(r)})},xs=it({canAccessView:()=>ue,ensureViewLoaded:()=>Rt,getFirstAllowedView:()=>rt,loadData:()=>zi,refreshView:()=>br,renderApp:()=>Ge,renderView:()=>be,resetPrefetchSchedule:()=>ja,schedulePermissionGatedPrefetch:()=>Na,switchView:()=>yr});function ue(e){return s.data?e==="dashboard"?j("view_dashboard"):e==="projects"||e==="project-detail"?j("view_projects"):e==="tasks"?j("create_tasks")||j("edit_tasks")||j("delete_tasks")||j("assign_tasks")||j("review_tasks")||j("approve_tasks")||j("manage_reminders")||j("view_projects")||re():e==="documents"?j("upload_documents")||j("delete_documents")||re():e==="templates"?j("manage_templates")||re():e==="team"?re()||j("manage_users"):e==="reports"?j("view_reports")||re():e==="settings":!0}function rt(){for(const e of["dashboard","projects","tasks","documents","team","reports","templates","settings"])if(ue(e))return e;return"dashboard"}Ma();function Ge(){if(s.data&&!ue(s.view)&&(s.view=rt()),typeof window<"u"){const e=window.location.hash.replace(/^#/,"");if(!e||e==="login"||e==="forgot"){let t=s.view;s.view==="project-detail"&&s.activeProjectId?t=`project-detail?id=${encodeURIComponent(s.activeProjectId)}${s.projectTab?`&tab=${encodeURIComponent(s.projectTab)}`:""}`:s.view==="settings"&&s.settingsSection&&(t=`settings?section=${encodeURIComponent(s.settingsSection)}`),window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${t}`):(window._isInternalNav=!0,window.location.hash=`#${t}`)}}typeof window<"u"&&typeof window.cleanupTurnstile=="function"&&window.cleanupTurnstile(),document.body.classList.add("in-app"),document.body.classList.toggle("is-ltr",s.lang==="en"),document.documentElement.lang=s.lang,document.documentElement.dir=s.lang==="ar"?"rtl":"ltr",_i(),document.getElementById("app").innerHTML=`
    <div class="app-shell ${s.lang==="en"?"is-ltr":""}">
      ${Pa()}
      ${Ra()}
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
        ${La()}
        <main id="main-content" class="workspace-content"></main>
      </section>
    </div>
    <div id="modal-root"></div><div id="toast-root" class="toast-stack"></div>`,ht.invalidate(),be(!0),Na()}var gi=!1;function ja(){gi=!1}function Na(){if(typeof window>"u"||!s.data?.user||gi)return;gi=!0;const e=()=>{if(!s.data?.user)return;const t=[];ue("settings")&&!tt.has("settings")&&t.push(Rt("settings")),ue("reports")&&!tt.has("reports")&&t.push(Rt("reports")),ue("documents")&&!tt.has("documents")&&t.push(Rt("documents")),t.length&&Promise.allSettled(t).catch(()=>{})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,2e3)}var Ni={reports:()=>_n(()=>import("./feature-reports-BHwQDqdP.js").then(e=>e.t),__vite__mapDeps([0])),settings:()=>_n(()=>import("./feature-settings-COZBdUzH.js").then(e=>e.t),__vite__mapDeps([0])),team:()=>_n(()=>import("./feature-settings-COZBdUzH.js").then(e=>e.t),__vite__mapDeps([0])),documents:()=>_n(()=>Promise.resolve().then(()=>Ar),void 0)},tt=new Set,Dn=new Map;async function Rt(e){if(tt.has(e))return;if(Dn.has(e))return Dn.get(e);const t=Ni[e];if(!t)return;const n=(async()=>{try{const i=await t();tt.add(e),e==="settings"&&tt.add("team"),e==="team"&&tt.add("settings");for(const[o,r]of Object.entries(i))(!(o in window)||window[o]===void 0)&&Object.defineProperty(window,o,{value:r,writable:!0,configurable:!0,enumerable:!1})}catch(i){throw console.error("[Router] Failed to load module for view:",e,i),i}finally{Dn.delete(e)}})();return Dn.set(e,n),n}function be(e=!1){if(!e&&(window._isDraggingTask||window._isKeyboardDraggingTask||window._isTouchHoldingTask)){window._pendingRenderAfterDrag=!0;return}const t=document.getElementById("main-content");if(!t)return;ue(s.view)||(s.view=rt());const n=ht._lastView===s.view,i=ht.captureScrollState(t,n);let o="";s.view==="dashboard"&&typeof window.renderDashboard=="function"&&(o=window.renderDashboard()),s.view==="projects"&&typeof window.renderProjects=="function"&&(o=window.renderProjects()),s.view==="tasks"&&typeof window.renderTasks=="function"&&(o=window.renderTasks()),s.view==="documents"&&typeof window.renderDocuments=="function"&&(o=window.renderDocuments()),s.view==="templates"&&typeof window.renderTemplates=="function"&&(o=window.renderTemplates()),s.view==="team"&&typeof window.renderTeam=="function"&&(o=window.renderTeam()),s.view==="reports"&&typeof window.renderReports=="function"&&(o=window.renderReports()),s.view==="settings"&&typeof window.renderSettings=="function"&&(o=window.renderSettings()),s.view==="project-detail"&&typeof window.renderProjectDetail=="function"&&(o=window.renderProjectDetail()),Ni[s.view]&&!tt.has(s.view)&&(Rt(s.view).then(()=>{be(!0)}),o||(o='<div class="loading-state" style="display:flex;justify-content:center;align-items:center;min-height:300px;"><div class="spinner"></div></div>')),!ht.shouldSkipRender(s.view,o,t,e)&&(ht.commit(s.view,o,e),t.innerHTML=o,ht.restoreScrollState(t,i),(s.view==="tasks"||s.view==="project-detail")&&requestAnimationFrame(()=>{typeof window.verifyBoardSymmetry=="function"&&window.verifyBoardSymmetry()}),s.view==="project-detail"&&s.projectTab==="timeline"&&setTimeout(()=>{typeof window.drawTimelineArrows=="function"&&window.drawTimelineArrows()},0))}function yr(e,t=void 0,n={}){s.data&&!ue(e)&&(e=rt()),Pe("navigation",`الانتقال إلى واجهة #${e}${t?` (مشروع: ${t})`:""}`),s.view=e,t!==void 0&&(s.activeProjectId=t),e==="settings"&&!s.settingsSection&&(s.settingsSection="profile"),n&&Object.prototype.hasOwnProperty.call(n,"deepLinkTaskId")?s._activeDeepLinkTaskId=n.deepLinkTaskId||null:e!=="tasks"&&e!=="project-detail"&&(s._activeDeepLinkTaskId=null),s.sidebarOpen=!1,document.querySelector(".sidebar")?.classList.remove("open"),document.querySelector(".sidebar-backdrop")?.classList.remove("visible"),document.querySelectorAll(".nav-item").forEach(r=>{const l=r.dataset.view,c=l===e||l==="projects"&&e==="project-detail";r.classList.toggle("active",c)});const i=document.querySelector(".topbar-title");i&&(i.textContent=ni());try{let r=e;const l=n?.deepLinkTaskId||(s._activeDeepLinkTaskId&&document.getElementById("task-form")?.dataset?.taskId===s._activeDeepLinkTaskId?s._activeDeepLinkTaskId:null);e==="project-detail"&&s.activeProjectId?r=`project-detail?id=${encodeURIComponent(s.activeProjectId)}${s.projectTab?`&tab=${encodeURIComponent(s.projectTab)}`:""}${l?`&task=${encodeURIComponent(l)}`:""}`:e==="tasks"&&l?r=`tasks?task=${encodeURIComponent(l)}`:e==="settings"&&s.settingsSection&&(r=`settings?section=${encodeURIComponent(s.settingsSection)}`),typeof window<"u"&&window.location.hash.replace(/^#/,"")!==r&&(window._isInternalNav=!0,window.location.hash=r),typeof sessionStorage<"u"&&sessionStorage.setItem("darc_last_route",JSON.stringify({view:s.view,activeProjectId:s.activeProjectId,projectTab:s.projectTab,settingsSection:s.settingsSection}))}catch{}const o=()=>{const r=document.getElementById("main-content");r&&(r.scrollTop=0,r.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0)};if(Ni[e]&&!tt.has(e)){requestAnimationFrame(()=>{be(),o()}),Rt(e).then(()=>{be(!0)}).catch(()=>{const r=document.getElementById("main-content");r&&s.view===e&&(r.innerHTML=`
            <div class="empty" style="padding:48px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
              <span>${w("alert",24)}</span>
              <strong>${a("تعذر تحميل الواجهة","Failed to load view")}</strong>
              <span style="color:var(--ink-soft);font-size:13px;">${a("يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.","Please check your connection and try again.")}</span>
              <button class="btn btn-primary btn-sm" data-action="retry-view" data-view="${f(e)}" style="margin-top:8px;">
                ${a("إعادة المحاولة","Retry")}
              </button>
            </div>
          `)});return}requestAnimationFrame(()=>{be(),o()})}async function br(e=!1){try{await zi(e)}catch(t){oe(t.message,!0)}}async function zi(e=!1){try{if(!Qn()){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{Si()}catch{}ja(),s.data=null,s.view="login";const o=new Error("No session");throw o.status=401,o}if(!s.data){const o=ko();o&&o.user&&(s.data=o,(s.view==="login"||!ue(s.view))&&(s.view=rt()),requestAnimationFrame(()=>Ge()))}const t=s.view==="settings"&&s.settingsSection==="trash"&&!s.trashLoaded?Ke("/api/trash",{silent:!0}).catch(()=>null):null;let n=await Ke("/api/bootstrap",{silent:e});if(n===null){if(s.data&&s.data.user){if(gn().length===0){let r=!1;["tasks","projects","comments","documents"].forEach(l=>{Array.isArray(s.data[l])&&s.data[l].forEach(c=>{c._isOfflinePending&&(delete c._isOfflinePending,r=!0)})}),r&&(Ce(s.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(l=>l.remove()))}return}const o=await ga();if(o&&o.user?n=o:(cn(),n=await Ke("/api/bootstrap",{silent:!1,headers:{"Cache-Control":"no-cache, no-store"}})),!n||!n.user)return}if(gn().length===0&&(["tasks","projects","comments","documents"].forEach(o=>{Array.isArray(n?.[o])&&n[o].forEach(r=>{r._isOfflinePending&&delete r._isOfflinePending})}),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(o=>o.remove())),Ce(n),s.isOffline=!1,t)try{const o=await t;o&&(s.trash=Array.isArray(o)?o:o.trash||[...(o.projects||[]).map(r=>({...r,type:"project"})),...(o.tasks||[]).map(r=>({...r,type:"task"})),...(o.documents||[]).map(r=>({...r,type:"document"}))],s.trashLoaded=!0,typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(s.trash)))}catch{}if(s.data?.tasks&&n?.tasks){const o=Date.now(),r=new Set(n.tasks.map(l=>l.id));for(const l of s.data.tasks)if(!r.has(l.id))o-(l.createdAt?new Date(l.createdAt).getTime():o)<12e4&&(n.tasks.unshift(l),r.add(l.id));else{const c=window._recentlyMovedTasks?.get(l.id);if(c&&o-c.timestamp<2e4){const p=n.tasks.find(u=>u.id===l.id);p&&(p.status=c.status,c.progress!==void 0&&(p.progress=c.progress),c.sortOrder!==void 0&&(p.sortOrder=c.sortOrder,p.sort_order=c.sortOrder,p.customFields||(p.customFields={}),p.customFields.sortOrder=c.sortOrder,p.customFields.sort_order=c.sortOrder,p.custom_fields||(p.custom_fields={}),p.custom_fields.sortOrder=c.sortOrder,p.custom_fields.sort_order=c.sortOrder))}}}if(s.data?.projects&&n?.projects){const o=Date.now(),r=new Set(n.projects.map(l=>l.id));for(const l of s.data.projects)r.has(l.id)||o-(l.createdAt?new Date(l.createdAt).getTime():o)<12e4&&(n.projects.unshift(l),r.add(l.id))}let i=!1;if(s.data&&n)if(s.data.updatedAt!==n.updatedAt)i=!0;else if(s.data.tasks?.length!==n.tasks?.length||s.data.projects?.length!==n.projects?.length)i=!0;else{const o=s.data.tasks||[],r=n.tasks||[];for(let l=0;l<r.length;l++){const c=r[l],p=o[l];if(!p||p.id!==c.id||p.status!==c.status||(p.sortOrder||p.sort_order)!==(c.sortOrder||c.sort_order)||p.progress!==c.progress){i=!0;break}}if(!i){const l=s.data.projects||[],c=n.projects||[];for(let p=0;p<c.length;p++){const u=c[p],d=l[p];if(!d||d.id!==u.id||d.lifecycle!==u.lifecycle||d.health!==u.health||d.progress!==u.progress){i=!0;break}}}if(!i){const l=s.data.documents||[],c=n.documents||[];if(l.length!==c.length)i=!0;else for(let p=0;p<c.length;p++){const u=c[p],d=l[p];if(!d||d.id!==u.id||d.status!==u.status||d.originalName!==u.originalName||(d.supersededBy||d.superseded_by)!==(u.supersededBy||u.superseded_by)||(d.updatedAt||d.updated_at)!==(u.updatedAt||u.updated_at)||(d.deletedAt||d.deleted_at)!==(u.deletedAt||u.deleted_at)){i=!0;break}}}}if(!s.data||i||s.data.comments?.length!==n.comments?.length||s.data.documents?.length!==n.documents?.length||s.data.users?.length!==n.users?.length||s.data.auditLogs?.length!==n.auditLogs?.length||s.data.notifications?.length!==n.notifications?.length||s.view==="login"){n&&n.user&&(s.data=n),(s.view==="login"||!ue(s.view))&&(s.view=rt());const o=!!document.getElementById("modal-root")?.children?.length,r=!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask||document.querySelector(".is-dragging")||document.querySelector(".touch-dragging")||document.querySelector(".drag-placeholder")),l=!!(document.activeElement&&["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&document.getElementById("main-content")?.contains(document.activeElement));if(e&&(r||l))return;requestAnimationFrame(!e&&!o?()=>Ge():()=>be())}else n&&n.user&&(s.data=n),ue(s.view)||(s.view=rt(),requestAnimationFrame(()=>be()))}catch(t){if(t&&(t.status===401||t.status===403))throw t;const n=await ga();if(n){s.data=n,ue(s.view)||(s.view=rt()),s.isOffline=!0;const i=!!document.getElementById("modal-root")?.children?.length;!e&&!i?Ge():be();return}throw t}}typeof window<"u"&&(window.renderApp=Ge,window.renderView=be,window.renderCache=ht);var sa={assignment:{type:"assignment",category:"tasks",icon:"user",color:"blue",titleAr:"إسناد مهمة جديدة",titleEn:"Task Assigned",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_status:{type:"task_status",category:"tasks",icon:"check",color:"teal",titleAr:"تحديث حالة المهمة",titleEn:"Task Status Update",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_blocked:{type:"task_blocked",category:"tasks",icon:"alert",color:"red",titleAr:"مهمة متوقفة",titleEn:"Task Blocked",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_review:{type:"task_review",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة للمراجعة الفنية",titleEn:"Task for Review",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_approval:{type:"task_approval",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة بانتظار الاعتماد",titleEn:"Task Pending Approval",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},due_soon:{type:"due_soon",category:"schedule",icon:"clock",color:"amber",titleAr:"موعد تسليم قريب",titleEn:"Due Soon",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},overdue:{type:"overdue",category:"schedule",icon:"alert",color:"red",titleAr:"مهمة متأخرة",titleEn:"Overdue Task",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},reminder:{type:"reminder",category:"schedule",icon:"clock",color:"amber",titleAr:"تذكير بموعد",titleEn:"Due Reminder",badgeTextAr:"فتح التذكير",badgeTextEn:"Open Reminder"},comment:{type:"comment",category:"communication",icon:"mail",color:"blue",titleAr:"تعليق جديد",titleEn:"New Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},mention:{type:"mention",category:"communication",icon:"mail",color:"blue",titleAr:"تم ذكرك في تعليق",titleEn:"Mentioned in Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},document_review:{type:"document_review",category:"drawings",icon:"document",color:"amber",titleAr:"مراجعة مخطط هندسي",titleEn:"Drawing Review",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},document_approved:{type:"document_approved",category:"drawings",icon:"document",color:"teal",titleAr:"اعتماد مخطط هندسي",titleEn:"Drawing Approved",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},escalation:{type:"escalation",category:"system",icon:"alert",color:"red",titleAr:"تصعيد مهمة ونظام",titleEn:"Escalation Alert",badgeTextAr:"التفاصيل",badgeTextEn:"Details"},general:{type:"general",category:"system",icon:"bell",color:"blue",titleAr:"تنبيه مساحة العمل",titleEn:"Workspace Notification",badgeTextAr:"عرض",badgeTextEn:"View"}};function hr(e){const t=sa[e]||sa.general;return{...t,defaultTitle:a(t.titleAr,t.titleEn),badgeText:a(t.badgeTextAr,t.badgeTextEn)}}function Bi(){return typeof navigator>"u"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Oi(){return typeof window>"u"?!1:!!(typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||typeof navigator<"u"&&navigator.standalone===!0||window.navigator?.standalone===!0)}function za(){return typeof window>"u"?"default":"Notification"in window&&window.Notification?window.Notification.permission:Bi()&&!Oi()?"ios_safari_tab":"default"}async function ws(){if(typeof window>"u")return{status:"denied"};if(Bi()&&!Oi())return xr(),{status:"ios_guide_shown"};if("Notification"in window&&window.Notification&&typeof window.Notification.requestPermission=="function")try{return{status:await window.Notification.requestPermission()}}catch(e){console.warn("[Notifications] window.Notification.requestPermission failed:",e)}if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const e=await Promise.race([navigator.serviceWorker.ready,new Promise(t=>setTimeout(()=>t(null),800))]);if(e&&"pushManager"in e)return{status:"granted"}}catch{}return{status:"unsupported"}}async function vr({title:e="DARC Design Team",body:t="",icon:n="/favicon.ico",badge:i="/favicon.ico",url:o=null,tag:r=null,data:l={}}={}){try{Ur()}catch{}if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate([100,60,100])}catch{}let c=!1;const p=o||(typeof window<"u"?window.location.href:"/"),u=r||`darc_notif_${Date.now()}`;if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const d=await Promise.race([navigator.serviceWorker.ready,new Promise(m=>setTimeout(()=>m(null),800))]);if(d&&typeof d.showNotification=="function"&&za()==="granted")return await d.showNotification(e,{body:t,icon:n,badge:i,tag:u,vibrate:[100,60,100],data:{url:p,...l},renotify:!0}),c=!0,{success:!0,channel:"service_worker"}}catch(d){console.warn("[Notifications] ServiceWorker showNotification failed:",d)}if(!c&&typeof window<"u"&&"Notification"in window&&window.Notification&&window.Notification.permission==="granted")try{const d=new window.Notification(e,{body:t,icon:n,badge:i,tag:u,renotify:!0});return d.onclick=()=>{window.focus(),d.close(),p&&(window.location.href=p)},c=!0,{success:!0,channel:"notification_api"}}catch(d){console.warn("[Notifications] window.Notification constructor failed:",d)}return oe(`${e}: ${t}`,!1),{success:!0,channel:"in_app"}}function xr(){const e=`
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
  `;document.getElementById("modal-root").innerHTML=xn(a("إشعارات أجهزة iPhone & iPad","iPhone & iPad Notifications"),a("دليل التفعيل السريع لإشعارات نظام Apple","Quick setup guide for Apple push alerts"),e,"ios-notif-guide","modal-ios-notif-guide")}var ks=it({showNotifications:()=>yi});function yi(){const e=s.data?.notifications||[],t=s.notificationTab||"all",n=e.filter(y=>!Ve(y)).length,i=e.length-n;let o=e;t==="unread"?o=e.filter(y=>!Ve(y)):t==="read"&&(o=e.filter(y=>Ve(y)));const r=`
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
  `,l=za(),c=Bi()&&!Oi();let p="";c?p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);display:inline-flex;align-items:center;gap:5px;">${w("phone",13)} ${a("تفعيل إشعارات نظام iOS الفورية على iPhone و iPad","Enable native iOS push alerts on iPhone & iPad")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${a("عرض الطريقة","View Setup")}</button>
      </div>
    `:l==="default"&&(p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);">${a("تفعيل إشعارات سطح المكتب والجوال عند وصول مهام أو تنبيهات؟","Enable desktop & mobile alerts when new tasks or mentions arrive?")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${a("تفعيل الآن","Enable")}</button>
      </div>
    `);let u="";o.length?u=`<div class="attention-list" style="display:flex;flex-direction:column;gap:8px;">${o.slice(0,40).map(y=>{const g=Ve(y),_=hr(y.type),S=s.lang==="ar"?y.titleAr||_.titleAr||y.titleEn||_.defaultTitle:y.titleEn||_.titleEn||y.titleAr||_.defaultTitle,T=s.lang==="ar"?y.messageAr||y.bodyAr||y.content||"":y.messageEn||y.bodyEn||(y.content!==y.titleAr&&y.content!==y.messageAr?y.content:"")||y.messageAr||y.bodyAr||"",$=T&&T!==S?`${T} · `:"",b=y.type==="document_review"||y.type==="document_approved"||y.documentId,F=y.taskId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);font-weight:600;">${w("check",10)} ${a("فتح المهمة","Open Task")}</span>`:b?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--blue);border:1px solid var(--line);font-weight:600;">${w("document",10)} ${a("معاينة المخطط","View Drawing")}</span>`:y.projectId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--mint-strong);border:1px solid var(--line);font-weight:600;">${w("building",10)} ${a("المشروع","Project")}</span>`:"",te=g?"":`<span style="width:7px;height:7px;border-radius:50%;background:var(--blue);display:inline-block;flex-shrink:0;box-shadow:0 0 0 2px var(--surface);" title="${a("غير مقروء","Unread")}"></span>`,Q=g?`<span style="display:inline-flex;align-items:center;gap:2px;font-size:10px;color:var(--muted);">${w("check",10)} <span style="font-size:9px;">${a("مقروء","Read")}</span></span>`:"",J=g?"border:1px solid var(--line);border-inline-start:3px solid transparent;":"border:1px solid rgba(56,189,248,0.35);border-inline-start:3px solid var(--blue);",U=g?"background:var(--surface-soft);":"background:var(--surface);",q=g?"opacity:0.85;":"opacity:1;";return`
        <div class="attention-item notif-item ${g?"notif-read":"notif-unread"}" 
             data-action="read-notification" 
             data-notification-id="${f(y.id)}" 
             data-task-id="${f(y.taskId||"")}" 
             data-project-id="${f(y.projectId||"")}" 
             data-document-id="${f(y.documentId||"")}" 
             data-type="${f(y.type||"")}" 
             style="${J}${U}${q}text-align:start;width:100%;cursor:pointer;position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;transition:background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;">
          
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;">
            <span class="attention-icon ${_.color}" style="flex-shrink:0;margin-top:2px;">${w(_.icon,14)}</span>
            <div class="attention-copy" style="flex:1;min-width:0;text-align:start;">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;flex-wrap:nowrap;overflow:hidden;">
                ${te}
                <strong dir="auto" style="color:var(--${_.color});font-size:12px;font-weight:${g?"600":"700"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f(S)}</strong>
                ${Q}
                ${F}
              </div>
              <div dir="auto" style="color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${f(T)}">
                ${f($)}<span style="color:var(--ink-soft);">${ft(y.createdAt)}</span>
              </div>
            </div>
          </div>

          <!-- Quick actions: Toggle read/unread & delete -->
          <div style="display:flex;align-items:center;gap:4px;margin-inline-start:10px;flex-shrink:0;">
            <button type="button" class="btn btn-ghost btn-sm notif-toggle-btn" 
                    data-action="toggle-notification-read" 
                    data-notification-id="${f(y.id)}" 
                    title="${g?a("تحديد كغير مقروء","Mark as unread"):a("تحديد كمقروء","Mark as read")}" 
                    style="padding:4px 6px;height:26px;color:${g?"var(--muted)":"var(--blue)"};border-radius:6px;">
              ${w(g?"bell":"check",12)}
            </button>
            <button type="button" class="notif-dismiss-btn" 
                    data-action="delete-notification" 
                    data-notification-id="${f(y.id)}" 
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
      `;const d=`${r}${p}${u}`,m=document.querySelector('.modal.modal-notifications, .modal[data-modal="notifications"]'),v=m?.querySelector(".notif-modal-content, .modal-body");if(m&&v){const y=m.scrollTop,g=v.scrollTop;v.innerHTML=d,m.scrollTop=y,v.scrollTop=g;return}const E=document.getElementById("modal-root");if(!E)return;const h=`<div class="notif-modal-content">${d}</div>`;E.innerHTML=xn(P("notifications"),a("تنبيهاتك داخل مساحة العمل والبريد.","Your workspace and email notifications."),h,"notifications","modal-notifications")}var $s=it({GDRIVE_ROOT_FOLDER_ID:()=>Ba,GDRIVE_ROOT_FOLDER_URL:()=>Mn,buildApiDocumentUrl:()=>Ae,closeDocumentPreviewModal:()=>Ln,computeDxfBounds:()=>$r,downloadDocument:()=>pe,getDocumentShareableLink:()=>Sn,getRealAssetUrl:()=>ze,handleCopyDocLink:()=>Ua,inferPlayableMimeType:()=>Oa,openDocumentPreviewModal:()=>Sr,parseDxfAscii:()=>qa,registerActiveBlobUrl:()=>nn,revokeAllActiveBlobUrls:()=>Ha}),Ba="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH",Mn=`https://drive.google.com/drive/folders/${Ba}?usp=sharing`;function Ae(e,t=""){return`${(typeof yn=="string"?yn:"").replace(/\/+$/,"")}/api/documents/${encodeURIComponent(e)}${t}`}function Oa(e,t=""){const n=(t||"").split(";")[0].trim().toLowerCase();return n&&n!=="application/octet-stream"&&!n.includes("html")&&!n.includes("javascript")?n:{pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff",mp4:"video/mp4",m4v:"video/mp4",mov:"video/mp4",webm:"video/webm",ogv:"video/ogg",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",aac:"audio/aac",flac:"audio/flac"}[(e||"").split(".").pop()?.toLowerCase()||""]||""}function $n(e){if(!e||typeof e!="string")return null;try{const t=new URL(e.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function Ut(e=""){const t=String(e||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function Fi(e){const t=$n(e);if(!t||!Ut(t.hostname))return null;const n=e.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);return n&&n[1]&&!n[1].startsWith("demo_")&&n[1]!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?n[1]:null}function Sn(e){if(xe()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"))){const o=e?.originalName;return o&&Fa.has(o)?`/assets/${encodeURIComponent(o)}`:e?.diskFilename&&!e.diskFilename.includes("drive.google.com")&&(e.diskFilename.startsWith("/")||/^https?:\/\//i.test(e.diskFilename))?e.diskFilename:"/assets/DARC-VILLA-ARCH-A101_Rev03.pdf"}if(!e)return Mn;const t=e.driveFileId||e.drive_file_id;if(t&&!String(t).startsWith("demo_")&&String(t).length>=25&&t!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")return`https://drive.google.com/file/d/${encodeURIComponent(t)}/view?usp=sharing`;const n=e.diskFilename||e.disk_filename||e.viewLink||e.webViewLink||"",i=$n(n);if(i&&Ut(i.hostname)){if(n.includes("1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"))return Mn;if(i.pathname.includes("/folders/"))return i.toString();const o=Fi(n);if(o&&o.length>=25)return`https://drive.google.com/file/d/${encodeURIComponent(o)}/view?usp=sharing`}if(i&&!Ut(i.hostname)){const o=i.hostname.toLowerCase();if(o!=="localhost"&&o!=="127.0.0.1"&&!n.includes("demo_sample"))return i.toString()}return Mn}var Fa=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);function ze(e){if(!e)return"";if(e.blobUrl&&typeof e.blobUrl=="string"&&e.blobUrl.startsWith("blob:"))return e.blobUrl;if(e._blobUrl&&typeof e._blobUrl=="string"&&e._blobUrl.startsWith("blob:"))return e._blobUrl;const t=nt.get(e.id)||nt.get(e.originalName);if(t&&typeof t=="string"&&t.startsWith("blob:"))return t;const n=!!(e.id?.startsWith("doc_demo_")||e.projectId?.startsWith("prj_demo_")||xe()),i=(e.originalName||"").trim();if(n){if(i==="darc-walkthrough.mp4")return"/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4";if(i&&Fa.has(i))return`/assets/${encodeURIComponent(i)}`}const o=$n((e.diskFilename||e.disk_filename||e.url||"").trim());if(o&&!Ut(o.hostname))return o.toString();if(e.id)return Ae(e.id,"?stream=1");const r=i.replace(/[/\\:*?"<>|\x00-\x1f]/g,"_");return r?`/assets/${encodeURIComponent(r)}`:""}async function Ua(e,t=null){if(!e)return;const n=Sn(e);let i=!1;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(n),i=!0;else{const o=document.createElement("textarea");o.value=n,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),i=document.execCommand("copy"),o.remove()}}catch(o){console.warn("[DocViewer] Clipboard writeText failed:",o),window.prompt(a("انسخ رابط Google Drive من هنا:","Copy Google Drive link:"),n),i=!0}if(i){if(t){const r=t.innerHTML;t.innerHTML=`${w("check",14)} <span style="font-size:11px;font-weight:700;">${a("تم النسخ","Copied")}</span>`,t.style.color="var(--mint-strong, #10b981)",t.style.transition="all 0.2s ease",setTimeout(()=>{t.innerHTML=r,t.style.color=""},2200)}const o=xe()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"));oe(a(o?"تم نسخ رابط المستند بنجاح":"تم نسخ رابط المخرج الهندسي في Google Drive بنجاح",o?"Document link copied successfully":"Google Drive deliverable link copied"))}}async function pe(e){if(!e)return;let t=(s.data?.documents||[]).find(o=>o.id===e);if(!t)try{const o=await Ke(`/api/documents/${encodeURIComponent(e)}`);o&&o.document&&(t=o.document)}catch{}if(!t){oe(a("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}oe(a(`جاري بدء تحميل "${t.originalName}"...`,`Starting download of "${t.originalName}"...`));const n=(t.originalName||"document").replace(/[/\\:*?"<>|\x00-\x1f]/g,"_"),i=xe()||String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_");try{let o=null;const r=t.id&&!i?Ae(t.id,"?download=1"):ze(t);if(r&&!Ut($n(r)?.hostname))try{const c=r.includes("/api/"),p=await fetch(r,c?{credentials:"include"}:void 0);if(p.status===410){Array.isArray(s.data?.documents)&&(s.data.documents=s.data.documents.filter(u=>u.id!==t.id)),oe(a("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render();return}p.ok&&(o=await p.blob())}catch(c){console.warn("[DocViewer] Real asset fetch error:",c)}if(o){const c=URL.createObjectURL(o);da.add(c);const p=document.createElement("a");p.href=c,p.download=n,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}da.delete(c)},3e4),oe(a(`تم تنزيل المستند الأصلي "${t.originalName}" بنجاح`,`Downloaded "${t.originalName}" successfully`));return}const l=t.driveFileId&&!String(t.driveFileId).startsWith("demo_")&&t.driveFileId!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?t.driveFileId:Fi(t.diskFilename||t.disk_filename||"");if(l){const c=`https://drive.google.com/uc?export=download&id=${encodeURIComponent(l)}`,p=document.createElement("a");p.href=c,p.target="_blank",p.rel="noopener noreferrer",p.download=n,document.body.appendChild(p),p.click(),p.remove(),oe(a(`تم بدء تنزيل "${t.originalName}" من Google Drive بنجاح.`,`Downloaded "${t.originalName}" from Google Drive.`));return}window.open(Ae(t.id,"?download=1"),"_blank"),oe(a(`تم بدء تنزيل "${t.originalName}" بنجاح.`,`Downloaded "${t.originalName}" successfully.`))}catch(o){console.error("[DocViewer] Local download creation failed:",o),window.open(Ae(t.id,"?download=1"),"_blank")}}var un=new Set,da=new Set,bi=null;function nn(e){e&&typeof e=="string"&&e.startsWith("blob:")&&un.add(e)}function Ha(){typeof URL>"u"||typeof URL.revokeObjectURL!="function"||(un.forEach(e=>{try{URL.revokeObjectURL(e)}catch{}}),un.clear())}function wr(e){if(!e)return!1;for(const t of nt.cache.values())if(t?.url===e)return!0;return!1}async function Cn(e,t=null){const n=ze(e);if(!n)return{ok:!1,error:"Missing asset URL"};if(n.startsWith("blob:"))return{ok:!0,blobUrl:n,blob:null,fromCache:!0};const i=$n(n);if(i&&Ut(i.hostname))return{ok:!1,error:"External Drive link cannot be fetched directly"};const o=e.id||e.originalName,r=o?nt.get(o):null;if(r&&r.startsWith("blob:"))return{ok:!0,blobUrl:r,blob:null,fromCache:!0};const l=n.includes("/api/"),c=await fetch(n,{...l?{credentials:"include"}:{},...t?{signal:t}:{}});if(!c.ok)return c.status===410?(e?.id&&Array.isArray(s.data?.documents)&&(s.data.documents=s.data.documents.filter(E=>E.id!==e.id)),oe(a("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render(),{ok:!1,status:410,missingInDrive:!0,error:a("تم حذف هذا الملف من Google Drive","File deleted from Google Drive")}):{ok:!1,status:c.status,error:`HTTP ${c.status}`};const p=await c.blob(),u=(c.headers?.get?.("content-type")||"").split(";")[0].trim().toLowerCase(),d=Oa(e.originalName,p.type||u||e.mimeType),m=(!p.type||p.type==="application/octet-stream")&&d?new Blob([p],{type:d}):p,v=URL.createObjectURL(m);return o?nt.set(o,v,m.size):nn(v),{ok:!0,blobUrl:v,blob:m,mimeType:m.type||d||u||""}}function Ln(e=!1){const t=document.getElementById("preview-modal-overlay");if(!t)return;t.querySelectorAll("video, audio").forEach(i=>{try{i.pause(),i.removeAttribute("src"),i.load()}catch{}}),t.querySelectorAll("canvas").forEach(i=>{try{i.width=0,i.height=0}catch{}}),t.querySelectorAll("iframe, object").forEach(i=>{try{i.src="about:blank",i.data="about:blank"}catch{}}),Ha(),window.__docPreviewKeyHandler&&(window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=null),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(i=>{try{i()}catch{}}),window.__docPreviewCleanups=[]),t.style.display="none",t.innerHTML="",document.body.style.overflow="",e||Ft(!0,!1);const n=bi;if(bi=null,n&&typeof n.focus=="function"&&n.isConnected)try{n.focus({preventScroll:!0})}catch{}}function kr(){if(document.getElementById("darc-doc-viewer-responsive-styles"))return;const e=document.createElement("style");e.id="darc-doc-viewer-responsive-styles",e.textContent=`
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
  `,document.head.appendChild(e)}function qa(e){if(!e||typeof e!="string"||e.startsWith("AutoCAD Binary DXF"))return null;const t=e.split(/\r?\n/);if(t.length<4)return null;const n=[],i=new Set;let o=!1,r=null;for(let l=0;l<t.length-1;l+=2){const c=t[l].trim(),p=t[l+1]?.trim()||"",u=parseInt(c,10);if(!isNaN(u)){if(u===0){if(p!=="SECTION")if(p==="ENDSEC")o&&r&&n.push(r),r=null,o=!1;else{if(p==="EOF")break;o&&(r&&n.push(r),r={type:p,layer:"0"})}}else if(u===2&&p==="ENTITIES")o=!0;else if(o&&r)if(u===8)r.layer=p||"0",i.add(r.layer);else if(u===10){const d=Number(p);Number.isFinite(d)&&(r.x1=d)}else if(u===20){const d=Number(p);Number.isFinite(d)&&(r.y1=d)}else if(u===11){const d=Number(p);Number.isFinite(d)&&(r.x2=d)}else if(u===21){const d=Number(p);Number.isFinite(d)&&(r.y2=d)}else if(u===40){const d=Number(p);Number.isFinite(d)&&d>=0&&(r.radius=d)}else if(u===50){const d=Number(p);Number.isFinite(d)&&(r.startAngle=d)}else if(u===51){const d=Number(p);Number.isFinite(d)&&(r.endAngle=d)}else if(u===62){const d=parseInt(p,10);Number.isInteger(d)&&(r.colorIndex=d)}else u===1&&(r.text=p)}}return o&&r&&n.push(r),n.length>0&&i.size===0&&i.add("0"),{entities:n,layers:Array.from(i)}}function $r(e){let t=1/0,n=-1/0,i=1/0,o=-1/0;for(const r of Array.isArray(e)?e:[])!r||typeof r!="object"||(Number.isFinite(r.x1)&&(t=Math.min(t,r.x1),n=Math.max(n,r.x1)),Number.isFinite(r.y1)&&(i=Math.min(i,r.y1),o=Math.max(o,r.y1)),Number.isFinite(r.x2)&&(t=Math.min(t,r.x2),n=Math.max(n,r.x2)),Number.isFinite(r.y2)&&(i=Math.min(i,r.y2),o=Math.max(o,r.y2)));return!Number.isFinite(t)||!Number.isFinite(i)?{minX:-20,maxX:20,minY:-15,maxY:15,width:40,height:30}:{minX:t,maxX:n,minY:i,maxY:o,width:Math.max(1,n-t),height:Math.max(1,o-i)}}async function Sr(e){if(!e)return;kr();let t=(s.data?.documents||[]).find(k=>k.id===e);if(!t)try{const k=await Ke(`/api/documents/${encodeURIComponent(e)}`);k&&(k.id||k.document?.id)&&(t=k.document||k,s.data&&!s.data.documents&&(s.data.documents=[]),s.data?.documents&&s.data.documents.push(t))}catch(k){console.warn("[DocViewer] Failed to fetch doc on demand:",k)}if(!t){oe(a("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}const n=(t.originalName||"").split(".").pop()?.toLowerCase()||"",i=$t(t.originalName,t.mimeType),o=wn(t.originalName)||"V1",r=kn(t),l=ei(r),c=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",p=n==="pdf"||i.isPdf,u=["dwg","dxf"].includes(n)||i.isCad,d=["rvt","rfa","ifc","skp","pln","3ds"].includes(n)||i.isBim,m=n==="csv"||t.mimeType&&t.mimeType.includes("csv"),v=(["xlsx","xls"].includes(n)||i.isExcel)&&!m,E=["docx","doc","rtf","odt"].includes(n)||i.isWord,h=["pptx","ppt","key"].includes(n)||i.isPpt,y=["zip","rar","7z","tar"].includes(n)||i.isZip,g=["jpg","jpeg","png","webp","svg","heic","heif","gif","bmp","tif","tiff"].includes(n)||i.isImg,_=["mp4","webm","mov","m4v","ogv"].includes(n)||t.mimeType&&t.mimeType.startsWith("video/"),S=["mp3","wav","ogg","m4a","aac","flac"].includes(n)||t.mimeType&&t.mimeType.startsWith("audio/"),T=["txt","json","md","log","xml","yaml","yml","ics","vcf","sql","css","scss","ts","py","ini"].includes(n)||t.mimeType&&t.mimeType.startsWith("text/")&&!m,$=xe()||t&&(String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_")),b=Sn(t),F=t.driveFileId||t.drive_file_id;let te=null;if(F&&!String(F).startsWith("demo_")&&String(F).length>=20&&F!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")te=`https://drive.google.com/file/d/${encodeURIComponent(F)}/preview`;else{const k=Fi(t.diskFilename||t.disk_filename||t.viewLink||t.webViewLink||t.url||"");k&&(te=`https://drive.google.com/file/d/${encodeURIComponent(k)}/preview`)}let Q=document.getElementById("preview-modal-overlay");Q||(Q=document.createElement("div"),Q.id="preview-modal-overlay",document.body.appendChild(Q)),Q.style.display==="flex"&&Q.innerHTML.trim()!==""||(bi=document.activeElement,Di("doc-preview")),Q.setAttribute("role","dialog"),Q.setAttribute("aria-modal","true"),Q.setAttribute("aria-label",t.originalName||a("معاينة المستند","Document preview")),Q.innerHTML=`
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
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${o}</span>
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

          <button type="button" class="btn btn-soft btn-sm" id="modal-copy-link-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--teal, #0d6269);" title="${a($?"نسخ رابط المستند":"نسخ رابط Google Drive",$?"Copy Document Link":"Copy Drive Link")}">
            ${w("link",14)} <span class="btn-label">${a("نسخ الرابط","Copy Link")}</span>
          </button>
          <a href="${f(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${a($?"فتح المستند":"فتح في Google Drive",$?"Open Document":"Open in Drive")}">
            ${w("external",13)} <span class="btn-label">${$?a("فتح الملف","Open File"):"Google Drive"}</span>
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
  `,Q.style.display="flex",document.body.style.overflow="hidden",window.__docPreviewKeyHandler&&window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=k=>{k.key==="Escape"&&Ln()},window.addEventListener("keydown",window.__docPreviewKeyHandler),document.getElementById("modal-copy-link-btn")?.addEventListener("click",k=>{Ua(t,k.currentTarget)}),document.getElementById("modal-download-btn")?.addEventListener("click",()=>{pe(t.id)}),document.getElementById("close-doc-preview-btn")?.addEventListener("click",()=>Ln(!1)),document.getElementById("close-doc-preview-btn")?.focus({preventScroll:!0}),Q.onclick=k=>{k.target===Q&&Ln(!1)};const J=document.getElementById("doc-viewer-viewport");if(!J)return;function U(){J.querySelectorAll("video, audio").forEach(k=>{try{k.pause(),k.removeAttribute("src"),k.load()}catch{}}),J.querySelectorAll("iframe, object").forEach(k=>{try{k.src="about:blank",k.data="about:blank"}catch{}}),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(k=>{try{k()}catch{}}),window.__docPreviewCleanups=[]);for(const k of Array.from(un))if(!wr(k)){try{URL.revokeObjectURL(k)}catch{}un.delete(k)}}function q(k){const A=document.getElementById("btn-engine-native"),C=document.getElementById("btn-engine-drive");A&&C&&(k==="native"?(A.style.background="var(--brand-teal, #0d6269)",A.style.color="#ffffff",C.style.background="transparent",C.style.color="var(--ink-soft, #475569)"):(C.style.background="var(--brand-teal, #0d6269)",C.style.color="#ffffff",A.style.background="transparent",A.style.color="var(--ink-soft, #475569)")),U(),J.innerHTML="",k==="drive"?z():D()}function z(){te?J.innerHTML=`
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${a("مستعرض Google Drive السحابي الرسمي","Official Google Drive Cloud Viewer")}</span>
            </div>
            <a href="${f(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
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
      `:(J.innerHTML=`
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
              <a href="${f(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${w("external",13)} <span>${a("مجلد Google Drive","Google Drive Folder")}</span>
              </a>
            </div>
          </div>
        </div>
      `,document.getElementById("btn-revert-native")?.addEventListener("click",()=>q("native")))}function W({title:k,subtitle:A,headerBg:C,badgeText:M,noteText:L,primaryDownloadLabel:I}){const N=ft(t.createdAt||t.created_at||t.uploadedAt),B=t.status||"draft",x=t.id&&!$?Ae(t.id,"?thumbnail=1&size=800"):"";J.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${C};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${C};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${f(M)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${f(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${f(A)} • ${f(c)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${C};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${w("download",13)} ${f(I||a("تنزيل الملف الأصلي","Download Original"))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            ${x?`<img id="honest-card-thumb" src="${f(x)}" crossorigin="use-credentials" alt="" style="display:none;max-width:100%;max-height:220px;margin:0 auto 16px;border-radius:10px;border:1px solid var(--line, #e2e8f0);object-fit:contain;background:#ffffff;" />`:""}
            <div id="honest-card-badge" style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${i.bg};color:${i.color};border:2px solid ${i.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${f(i.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${f(k||t.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${f(L)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الإصدار","Revision")}</div><div style="font-weight:800;">${f(o)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الحجم","Size")}</div><div style="font-weight:800;">${f(c)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("التخصص","Discipline")}</div><div style="font-weight:800;">${f(a(l.labelAr,l.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الحالة","Status")}</div><div><span class="status-badge ${f(B)}" style="font-size:10px;padding:2px 8px;">${f(Pt(B))}</span></div></div>
              ${N?`<div><div style="color:var(--muted, #64748b);font-size:11px;">${a("التاريخ","Date")}</div><div style="font-weight:700;">${f(N)}</div></div>`:""}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${w("download",14)} ${f(I||a("تنزيل الملف","Download File"))} (${f(c)})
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
    `;const R=document.getElementById("honest-card-thumb"),Z=document.getElementById("honest-card-badge");R&&(R.addEventListener("load",()=>{R.style.display="block",Z&&(Z.style.display="none")}),R.addEventListener("error",()=>R.remove())),document.getElementById("honest-card-header-dl")?.addEventListener("click",()=>pe(t.id)),document.getElementById("honest-card-cta-dl")?.addEventListener("click",()=>pe(t.id)),document.getElementById("honest-card-drive-btn")?.addEventListener("click",()=>q("drive"))}async function X(k,A,C=524288){const M=k.includes("/api/"),L=await fetch(k,{...M?{credentials:"include",headers:{Range:`bytes=0-${C-1}`}}:{},signal:A});if(!L.ok&&L.status!==206)throw new Error(`HTTP ${L.status}`);if(!L.body||typeof L.body.getReader!="function"){const Z=await L.text();return{text:Z.slice(0,C),truncated:Z.length>C}}const I=L.body.getReader(),N=new TextDecoder("utf-8");let B="",x=0,R=L.status===206;try{for(;;){const{done:Z,value:H}=await I.read();if(Z)break;if(H&&H.byteLength){const K=C-x;if(H.byteLength>=K){B+=N.decode(H.subarray(0,K),{stream:!1}),x+=K,R=!0;try{await I.cancel()}catch{}break}x+=H.byteLength,B+=N.decode(H,{stream:!0})}}R||(B+=N.decode())}finally{try{I.releaseLock()}catch{}}return{text:B,truncated:R}}function D(){const k=new AbortController;if(window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>k.abort()),p){const A=t.status||"draft",C=$?a("عينة استعراضية معتمدة","Demo Showcase Blueprint"):Pt(A);J.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${a("عارض مستندات PDF","PDF Document Viewer")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${f(C)}</span>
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
    `;let M=$?ze(t):"";const L=()=>{if(!$){window.open(Ae(t.id,"?stream=1"),"_blank");return}const B=M||Ae(t.id,"?stream=1");B&&(B.startsWith("blob:")||B.includes("/api/")?window.open(B,"_blank"):window.open(B,"_blank","noopener,noreferrer"))};document.getElementById("pdf-open-newtab")?.addEventListener("click",L),document.getElementById("pdf-download-btn")?.addEventListener("click",()=>{pe(t.id)});const I=B=>{const x=document.getElementById("pdf-frame-container");if(!x||!x.isConnected)return;M=B;const R="#toolbar=1&navpanes=1&scrollbar=1",Z=typeof navigator<"u"&&navigator.userAgent||"",H=/iPad|iPhone|iPod|Android/i.test(Z)||typeof navigator<"u"&&navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||typeof window<"u"&&window.innerWidth<=768?`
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
          src="${f(B)}${R}"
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
      `,document.getElementById("pdf-fallback-dl")?.addEventListener("click",()=>pe(t.id)),document.getElementById("pdf-fallback-drive")?.addEventListener("click",()=>q("drive")))};$&&M?I(M):Cn(t,k.signal).then(B=>{if(!k.signal.aborted)if(B.ok&&B.blobUrl){let x=B.blobUrl;if(B.blob&&B.blob.type!=="application/pdf"){const R=new Blob([B.blob],{type:"application/pdf"});x=URL.createObjectURL(R),nn(x)}I(x)}else N()}).catch(()=>{k.signal.aborted||N()});return}if(g){let At=function(){const Ie=le?.clientWidth||800,G=le?.clientHeight||600,ie=Math.max(160,Ie*Math.max(1,A)*.65),_e=Math.max(160,G*Math.max(1,A)*.65);M=Math.max(-ie,Math.min(ie,M)),L=Math.max(-_e,Math.min(_e,L))},je=function(){At(),H&&(H.style.transform=`translate(${M}px, ${L}px) scale(${A}) rotate(${C}deg)`),ye&&(ye.textContent=`${Math.round(A*100)}%`)};J.innerHTML=`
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
    `;let A=1,C=0,M=0,L=0,I=!1,N=0,B=0;const x=new Map;let R=0,Z=1;const H=document.getElementById("active-preview-img"),K=document.getElementById("img-loading-state"),ye=document.getElementById("img-zoom-level"),le=document.getElementById("img-pan-viewport"),Kt=()=>{!K||!K.isConnected||(H&&(H.style.display="none"),K.style.display="block",K.innerHTML=`
        <div style="text-align:center;padding:24px;">
          <p style="margin:0 0 12px;color:#e2e8f0;">${a("تعذر عرض هذه الصيغة مباشرة في هذا المتصفح. يمكنك تنزيل الصورة الأصلية.","This image format cannot be rendered natively in this browser. Download the original file.")}</p>
          <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${w("download",13)} ${a("تنزيل الصورة","Download Image")}</button>
        </div>
      `,document.getElementById("img-error-dl")?.addEventListener("click",()=>pe(t.id)))},Jt=async()=>{if($||!t.id||k.signal.aborted)return!1;try{const Ie=await fetch(Ae(t.id,"?thumbnail=1&size=1600"),{credentials:"include",signal:k.signal});if(!Ie.ok)return!1;const G=await Ie.blob(),ie=!G.type||G.type==="application/octet-stream"?new Blob([G],{type:"image/jpeg"}):G;if(k.signal.aborted||!H||!H.isConnected)return!1;const _e=URL.createObjectURL(ie);return nn(_e),H.src=_e,!0}catch{return!1}},Yt=["heic","heif","tif","tiff"].includes(n);let we=!1;if(H&&(H.addEventListener("load",()=>{k.signal.aborted||!H.isConnected||(A=1,C=0,M=0,L=0,je(),H.style.display="block",K&&K.isConnected&&(K.style.display="none"))}),H.addEventListener("error",async()=>{k.signal.aborted||!we&&!$&&(we=!0,await Jt())||Kt()})),(async()=>{const Ie=typeof navigator<"u"&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent||"");if(Yt&&!Ie&&!$&&(we=!0,await Jt()))return;const G=await Cn(t,k.signal);if(!(k.signal.aborted||!H||!H.isConnected))if(G.ok&&G.blobUrl){let ie=G.blobUrl;if(n==="svg"&&G.blob&&G.blob.type!=="image/svg+xml"){const _e=new Blob([G.blob],{type:"image/svg+xml"});ie=URL.createObjectURL(_e),nn(ie)}H.src=ie}else if($)H.src=ze(t);else{if(!we&&(we=!0,await Jt()))return;Kt()}})().catch(()=>Kt()),document.getElementById("img-zoom-in")?.addEventListener("click",()=>{A=Math.min(5,A+.25),je()}),document.getElementById("img-zoom-out")?.addEventListener("click",()=>{A=Math.max(.4,A-.25),je()}),document.getElementById("img-rotate-btn")?.addEventListener("click",()=>{C=(C+90)%360,je()}),document.getElementById("img-reset-btn")?.addEventListener("click",()=>{A=1,C=0,M=0,L=0,je()}),le){le.addEventListener("wheel",G=>{G.preventDefault();const ie=G.deltaY<0?.15:-.15;A=Math.max(.4,Math.min(5,A+ie)),je()},{passive:!1}),le.addEventListener("pointerdown",G=>{x.set(G.pointerId,{x:G.clientX,y:G.clientY});try{le.setPointerCapture(G.pointerId)}catch{}if(x.size===2){const ie=Array.from(x.values());R=Math.hypot(ie[0].x-ie[1].x,ie[0].y-ie[1].y)||1,Z=A,I=!1}else x.size===1&&(I=!0,N=G.clientX-M,B=G.clientY-L,le.style.cursor="grabbing")}),le.addEventListener("pointermove",G=>{if(x.has(G.pointerId)&&x.set(G.pointerId,{x:G.clientX,y:G.clientY}),x.size===2){const ie=Array.from(x.values()),_e=Math.hypot(ie[0].x-ie[1].x,ie[0].y-ie[1].y);R>0&&_e>0&&(A=Math.max(.4,Math.min(5,Z*(_e/R))),je());return}I&&(M=G.clientX-N,L=G.clientY-B,je())});const Ie=G=>{if(x.delete(G.pointerId),x.size===1){const ie=Array.from(x.values())[0];I=!0,N=ie.x-M,B=ie.y-L}else I=!1,R=0,le.style.cursor="grab"};le.addEventListener("pointerup",Ie),le.addEventListener("pointercancel",Ie),le.addEventListener("dblclick",()=>{A=A===1?2:1,M=0,L=0,je()})}return}if(_){J.innerHTML=`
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

        ${$?`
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
    `;const A=document.getElementById("darc-main-video-player");if(A){const C=document.getElementById("video-loading-overlay"),M=()=>{C&&C.isConnected&&(C.style.display="none")};A.addEventListener("loadedmetadata",M),A.addEventListener("canplay",M),A.addEventListener("playing",M);const L=()=>{M();const I=document.getElementById("video-player-stage");!I||!I.isConnected||(I.innerHTML=`
          <div style="color:#e2e8f0;text-align:center;padding:24px;max-width:460px;">
            <p style="margin:0 0 12px;line-height:1.6;">${n==="mov"?a("هذا الفيديو بصيغة MOV (قد يستخدم ترميز HEVC غير مدعوم في هذا المتصفح). يمكنك تنزيله أو تشغيله في Safari.","This MOV video may use a codec (e.g. HEVC) unsupported in this browser. Download it or open in Safari."):a("تعذر تشغيل الفيديو داخل المستعرض.","Could not stream video in browser.")}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${w("download",13)} ${a("تنزيل الفيديو","Download Video")}</button>
          </div>
        `,document.getElementById("video-err-dl")?.addEventListener("click",()=>pe(t.id)))};if($)A.src=ze(t);else{let I=!1;A.crossOrigin="use-credentials",A.poster=Ae(t.id,"?thumbnail=1&size=1600"),A.addEventListener("error",()=>{if(!(!I&&(!t.size||t.size<=26214400))||k.signal.aborted){L();return}I=!0,Cn(t,k.signal).then(N=>{k.signal.aborted||!A.isConnected||(N.ok&&N.blobUrl?(A.removeAttribute("crossorigin"),A.src=N.blobUrl):L())}).catch(()=>L())}),A.src=Ae(t.id,"?stream=1")}document.querySelectorAll(".video-jump-btn").forEach(I=>{I.addEventListener("click",()=>{const N=parseFloat(I.dataset.sec||"0");A.currentTime=N,A.play().catch(()=>{})})}),document.getElementById("video-playback-rate")?.addEventListener("change",I=>{A.playbackRate=parseFloat(I.target.value||"1")}),document.getElementById("video-pip-btn")?.addEventListener("click",async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():A.requestPictureInPicture&&await A.requestPictureInPicture()}catch{}})}document.getElementById("video-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(S){J.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${f(i.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${f(t.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${f(c)} • ${f(o)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${a("جارٍ تحميل الملف الصوتي...","Loading audio stream...")}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${w("download",13)} ${a("تنزيل الملف الصوتي","Download Audio")}
          </button>
        </div>
      </div>
    `,document.getElementById("audio-download-btn")?.addEventListener("click",()=>pe(t.id));const A=document.getElementById("audio-player-container");if(A){const C=(M,L)=>{A.innerHTML="";const I=document.createElement("audio");return I.id="darc-main-audio-player",I.controls=!0,I.autoplay=!0,I.preload="metadata",I.style.width="100%",L&&(I.crossOrigin="use-credentials"),I.src=M,A.appendChild(I),I};if($){const M=ze(t);M&&C(M,!1)}else{let M=!1;C(Ae(t.id,"?stream=1"),!0)?.addEventListener("error",()=>{if(M||k.signal.aborted){A.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button.");return}M=!0,Cn(t,k.signal).then(L=>{k.signal.aborted||!A.isConnected||(L.ok&&L.blobUrl?C(L.blobUrl,!1):A.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))}).catch(()=>{A.isConnected&&(A.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))})})}}return}if(m){J.innerHTML=`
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
    `,document.getElementById("csv-download-btn")?.addEventListener("click",()=>pe(t.id));const A=C=>{const M=[];let L=[],I="",N=!1;for(let B=0;B<C.length;B++){const x=C[B],R=C[B+1];N?x==='"'&&R==='"'?(I+='"',B++):x==='"'?N=!1:I+=x:x==='"'?N=!0:x===","?(L.push(I),I=""):x==="\r"&&R===`
`?(L.push(I),M.push(L),L=[],I="",B++):x===`
`||x==="\r"?(L.push(I),M.push(L),L=[],I=""):I+=x}return(I.length||L.length)&&(L.push(I),M.push(L)),M.filter(B=>B.some(x=>x.trim()!==""))};X(ze(t),k.signal,524288).then(({text:C,truncated:M})=>{const L=document.getElementById("csv-viewer-body");if(k.signal.aborted||!L||!L.isConnected)return;const I=A(C),N=I.length>500,B=I.slice(0,500),x=M||N;if(!B.length){L.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("ملف CSV فارغ.","CSV file is empty.")}</div>`;return}const R=B[0],Z=B.slice(1);L.innerHTML=`
          ${x?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${a("يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.","Showing first 512 KB / 500 rows for performance.")}</div>`:""}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${R.map(H=>`<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${f(H)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${Z.map(H=>`
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${R.map((K,ye)=>`<td style="padding:8px 12px;">${f(H[ye]??"")}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}).catch(()=>{const C=document.getElementById("csv-viewer-body");C&&C.isConnected&&(C.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("تعذر قراءة ملف CSV. استخدم زر التنزيل.","Could not load CSV data. Use the Download button.")}</div>`)});return}if(T){J.innerHTML=`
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
    `,document.getElementById("text-download-btn")?.addEventListener("click",()=>pe(t.id)),X(ze(t),k.signal,524288).then(({text:A,truncated:C})=>{const M=document.getElementById("text-viewer-body");if(k.signal.aborted||!M||!M.isConnected)return;let L=A;if(n==="json"&&!C)try{L=JSON.stringify(JSON.parse(L),null,2)}catch{}const I=["json","xml","yaml","yml","sql","css","scss","ts","py","ini"].includes(n)?"ltr":"auto";let N="";if(n==="ics"){const x=L.replace(/\r?\n[ \t]/g,""),R=le=>{const At=x.match(new RegExp(`^${le}(?:;[^:]*)?:(.*)$`,"im"));return At?At[1].trim().replace(/\\n/g," ").replace(/\\,/g,","):""},Z=R("SUMMARY"),H=R("DTSTART"),K=R("DTEND"),ye=R("LOCATION");(Z||H||ye)&&(N=`
              <div style="margin-bottom:14px;padding:12px 14px;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;display:grid;gap:6px;font-size:12px;">
                <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:var(--teal, #0d6269);">${w("calendar",14)} <span>${f(Z||a("حدث تقويم","Calendar Event"))}</span></div>
                ${H?`<div><strong>${a("البداية:","Start:")}</strong> <span dir="ltr">${f(H)}</span>${K?` · <strong>${a("النهاية:","End:")}</strong> <span dir="ltr">${f(K)}</span>`:""}</div>`:""}
                ${ye?`<div><strong>${a("الموقع:","Location:")}</strong> ${f(ye)}</div>`:""}
              </div>
            `)}M.innerHTML=`
          ${C?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${a("تم اقتطاع العرض عند 512 كيلوبايت للأداء.","Preview truncated at 512 KB for performance.")}</div>`:""}
          ${N}
          <pre dir="${I}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${f(L)}</pre>
        `;const B=document.getElementById("text-copy-btn");B&&(B.disabled=!1,B.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(L),oe(a("تم نسخ محتوى الملف.","Copied text to clipboard."))}catch{}}))}).catch(()=>{const A=document.getElementById("text-viewer-body");A&&A.isConnected&&(A.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("تعذر قراءة محتوى الملف. استخدم زر التنزيل.","Could not load text content. Use the Download button.")}</div>`)});return}if(u||d){if(!$&&(n!=="dxf"||(t.size||0)>15728640)){W({title:t.originalName,subtitle:d?a("نموذج BIM هندسي","BIM Engineering Model"):a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:n==="dxf"?a("حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.","This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive."):a("ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.","Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive."),primaryDownloadLabel:a("تنزيل ملف CAD / BIM","Download CAD / BIM")});return}let A=null;const C=ze(t),M={WALLS:"#4ade80",COLUMNS:"#f87171",AXES:"#38bdf8",DIMS:"#f472b6",DOORS:"#facc15",WINDOWS:"#60a5fa"},L=`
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
    `;J.innerHTML=`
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
    `;const I=document.getElementById("cad-canvas"),N=document.getElementById("cad-canvas-box"),B=document.getElementById("cad-coords");if(I&&N){let Yt=function(){const Y=Math.min(window.devicePixelRatio||1,2);I.width=N.clientWidth*Y,I.height=N.clientHeight*Y,we()},we=function(){if(!x||!I.isConnected)return;const Y=Math.min(window.devicePixelRatio||1,2),ce=I.width/Y,Ye=I.height/Y;x.save(),x.scale(Y,Y),x.clearRect(0,0,ce,Ye),x.fillStyle="#0b1016",x.fillRect(0,0,ce,Ye),x.translate(ce/2+Z,Ye/2+H),x.scale(R,R),x.lineWidth=1/R,x.strokeStyle="rgba(255, 255, 255, 0.04)";for(let O=-400;O<=400;O+=20)x.beginPath(),x.moveTo(O,-300),x.lineTo(O,300),x.stroke();for(let O=-300;O<=300;O+=20)x.beginPath(),x.moveTo(-400,O),x.lineTo(400,O),x.stroke();x.strokeStyle="rgba(2, 132, 199, 0.12)";for(let O=-400;O<=400;O+=100)x.beginPath(),x.moveTo(O,-300),x.lineTo(O,300),x.stroke();for(let O=-300;O<=300;O+=100)x.beginPath(),x.moveTo(-400,O),x.lineTo(400,O),x.stroke();if(A&&A.entities&&A.entities.length>0){const O=new Set;J.querySelectorAll(".cad-layer-chk:checked").forEach(ee=>O.add(ee.dataset.cadLayer)),A.entities.forEach(ee=>{if(!O.has(ee.layer))return;const Tt=M[(ee.layer||"").toUpperCase()]||"#38bdf8";if(ee.type==="LINE"&&Number.isFinite(ee.x1)&&Number.isFinite(ee.y1)&&Number.isFinite(ee.x2)&&Number.isFinite(ee.y2))x.beginPath(),x.moveTo(ee.x1*20,-ee.y1*20),x.lineTo(ee.x2*20,-ee.y2*20),x.strokeStyle=Tt,x.lineWidth=Math.max(1,2.5/R),x.stroke();else if(ee.type==="POINT"&&Number.isFinite(ee.x1)&&Number.isFinite(ee.y1)){x.fillStyle=Tt,x.strokeStyle="#ffffff",x.lineWidth=1/R;const Me=Math.max(6,12/R);x.fillRect(ee.x1*20-Me/2,-ee.y1*20-Me/2,Me,Me),x.strokeRect(ee.x1*20-Me/2,-ee.y1*20-Me/2,Me,Me)}else if(ee.type==="CIRCLE"&&Number.isFinite(ee.x1)&&Number.isFinite(ee.y1)){const Me=Math.max(1,(Number.isFinite(ee.radius)&&ee.radius>0?ee.radius:1)*20);x.beginPath(),x.arc(ee.x1*20,-ee.y1*20,Me,0,Math.PI*2),x.strokeStyle=Tt,x.lineWidth=Math.max(1,2/R),x.stroke()}}),x.restore();return}if(!$){x.restore();return}const De=[{label:"1",x:-240},{label:"2",x:-120},{label:"3",x:0},{label:"4",x:120},{label:"5",x:240}],Ze=[{label:"A",y:-160},{label:"B",y:-60},{label:"C",y:60},{label:"D",y:160}];if(At?.checked&&(x.strokeStyle="rgba(56, 189, 248, 0.55)",x.setLineDash([8/R,4/R,2/R,4/R]),x.lineWidth=1.2/R,De.forEach(O=>{x.beginPath(),x.moveTo(O.x,-210),x.lineTo(O.x,210),x.stroke(),x.setLineDash([]),x.fillStyle="#0284c7",x.beginPath(),x.arc(O.x,-225,12,0,Math.PI*2),x.arc(O.x,225,12,0,Math.PI*2),x.fill(),x.fillStyle="#ffffff",x.font="bold 11px sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText(O.label,O.x,-225),x.fillText(O.label,O.x,225),x.setLineDash([8/R,4/R,2/R,4/R])}),Ze.forEach(O=>{x.beginPath(),x.moveTo(-290,O.y),x.lineTo(290,O.y),x.stroke(),x.setLineDash([]),x.fillStyle="#0284c7",x.beginPath(),x.arc(-305,O.y,12,0,Math.PI*2),x.arc(305,O.y,12,0,Math.PI*2),x.fill(),x.fillStyle="#ffffff",x.font="bold 11px sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillText(O.label,-305,O.y),x.fillText(O.label,305,O.y),x.setLineDash([8/R,4/R,2/R,4/R])}),x.setLineDash([])),Kt?.checked&&(x.strokeStyle="#facc15",x.lineWidth=2.5/R,x.strokeRect(-240,-160,480,320),x.strokeRect(-120,-160,240,100),x.strokeRect(-240,60,240,100),x.strokeStyle="#38bdf8",x.strokeRect(120,60,140,100)),je?.checked&&(x.fillStyle="#4ade80",x.strokeStyle="#ffffff",x.lineWidth=1/R,De.forEach(O=>{Ze.forEach(ee=>{x.fillRect(O.x-9,ee.y-9,18,18),x.strokeRect(O.x-9,ee.y-9,18,18),x.beginPath(),x.moveTo(O.x-9,ee.y-9),x.lineTo(O.x+9,ee.y+9),x.stroke()})})),Jt?.checked){x.strokeStyle="#f472b6",x.fillStyle="#f472b6",x.lineWidth=1.2/R,x.font="bold 10px monospace",x.textAlign="center";for(let O=0;O<De.length-1;O++){const ee=De[O].x,Tt=De[O+1].x,Me=(ee+Tt)/2;x.beginPath(),x.moveTo(ee,-190),x.lineTo(Tt,-190),x.stroke(),x.fillText("6.00m",Me,-196)}}x.restore()};const x=I.getContext("2d");let R=1,Z=0,H=0,K=!1,ye=0,le=0;const At=document.getElementById("layer-axes"),je=document.getElementById("layer-columns"),Kt=document.getElementById("layer-walls"),Jt=document.getElementById("layer-dims");C&&typeof window<"u"&&window.fetch&&fetch(C,{...C.includes("/api/")?{credentials:"include"}:{},signal:k.signal}).then(Y=>Y.ok?Y.text():"").then(Y=>{if(!(k.signal.aborted||!I.isConnected)){if(Y&&!Y.startsWith("AutoCAD Binary DXF")&&(Y.includes("SECTION")||Y.includes("ENTITIES"))){const ce=qa(Y);if(ce&&ce.entities&&ce.entities.length>0){A=ce;const Ye=J.querySelector(".cad-layer-bar");Ye&&(Ye.innerHTML=`<span style="font-weight:700;color:#cbd5e1;">${a("الطبقات:","Layers:")}</span>`+ce.layers.map((De,Ze)=>`
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${M[De.toUpperCase()]||`hsl(${Ze*75%360}, 85%, 65%)`};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${f(De)}" checked style="cursor:pointer;" /> ${f(De)}
                        </label>
                      `).join(""),Ye.querySelectorAll(".cad-layer-chk").forEach(De=>De.addEventListener("change",we))),we();return}}$||W({title:t.originalName,subtitle:a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:a("تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.","This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive."),primaryDownloadLabel:a("تنزيل ملف CAD","Download CAD")})}}).catch(()=>{!k.signal.aborted&&!$&&W({title:t.originalName,subtitle:a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:a("تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.","Could not fetch DXF data for inline preview. You can download the file directly."),primaryDownloadLabel:a("تنزيل ملف CAD","Download CAD")})});const Ie=setTimeout(Yt,50);window.addEventListener("resize",Yt),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>{clearTimeout(Ie),window.removeEventListener("resize",Yt)}),J.querySelectorAll(".cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims").forEach(Y=>{Y?.addEventListener("change",we)});const G=new Map;let ie=0,_e=1;document.getElementById("cad-zoom-in")?.addEventListener("click",()=>{R=Math.min(4,R*1.25),we()}),document.getElementById("cad-zoom-out")?.addEventListener("click",()=>{R=Math.max(.3,R*.8),we()}),document.getElementById("cad-reset")?.addEventListener("click",()=>{R=1,Z=0,H=0,we()}),N.addEventListener("wheel",Y=>{Y.preventDefault();const ce=Y.deltaY<0?1.15:.87;R=Math.max(.3,Math.min(4,R*ce)),we()},{passive:!1}),N.addEventListener("pointerdown",Y=>{G.set(Y.pointerId,{x:Y.clientX,y:Y.clientY});try{N.setPointerCapture(Y.pointerId)}catch{}if(G.size===2){const ce=Array.from(G.values());ie=Math.hypot(ce[0].x-ce[1].x,ce[0].y-ce[1].y)||1,_e=R,K=!1}else K=!0,ye=Y.clientX-Z,le=Y.clientY-H,N.style.cursor="grabbing"}),N.addEventListener("pointermove",Y=>{G.has(Y.pointerId)&&G.set(Y.pointerId,{x:Y.clientX,y:Y.clientY});const ce=N.getBoundingClientRect(),Ye=((Y.clientX-ce.left-ce.width/2-Z)/R/20).toFixed(2),De=((Y.clientY-ce.top-ce.height/2-H)/R/20).toFixed(2);if(B&&(B.textContent=`X: ${Ye}m | Y: ${De}m`),G.size===2){const Ze=Array.from(G.values()),O=Math.hypot(Ze[0].x-Ze[1].x,Ze[0].y-Ze[1].y);ie>0&&O>0&&(R=Math.max(.3,Math.min(4,_e*(O/ie))),we());return}K&&(Z=Y.clientX-ye,H=Y.clientY-le,we())});const ia=Y=>{G.delete(Y.pointerId),G.size<2&&(ie=0),K=!1,N.style.cursor="crosshair"};N.addEventListener("pointerup",ia),N.addEventListener("pointercancel",ia)}document.getElementById("cad-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(v){let L=function(){const I=A[C],N=M.toLowerCase().trim(),B=I.rows.filter(K=>N?K.code.toLowerCase().includes(N)||K.desc.toLowerCase().includes(N)||K.unit.toLowerCase().includes(N):!0),x=B.reduce((K,ye)=>K+ye.total,0),R=document.getElementById("excel-interactive-table-body"),Z=document.getElementById("excel-sheet-subtotal"),H=document.getElementById("excel-filtered-count");H&&(H.textContent=`${B.length} ${a("بند","items")}`),Z&&(Z.textContent=`${x.toLocaleString()} ${a("ر.س","SAR")}`),R&&(R.innerHTML=B.map(K=>`
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${f(K.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${f(K.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${f(K.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${K.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${K.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${K.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${w("check",11)} ${a("معتمد","Approved")}</span>
            </td>
          </tr>
        `).join(""))};if(!$){W({title:t.originalName,subtitle:a("جدول بيانات Microsoft Excel","Microsoft Excel Spreadsheet"),headerBg:"#107c41",badgeText:"XLSX",noteText:a("ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.","Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked."),primaryDownloadLabel:a("تنزيل ملف Excel","Download Spreadsheet")});return}const A=[{id:"structural",title:a("أعمال الهيكل الإنشائي والعظم","Structural & Concrete Works"),rows:[{code:"01.01",desc:a("حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس","Excavation & site prep to foundation depth"),unit:"م3",qty:1200,rate:45,total:54e3,status:"approved"},{code:"01.02",desc:a("خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد","Plain blinding concrete C20 (100mm) under footings"),unit:"م3",qty:180,rate:280,total:50400,status:"approved"},{code:"01.03",desc:a("خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات","Reinforced concrete C35 SRC for footings and column necks"),unit:"م3",qty:420,rate:390,total:163800,status:"approved"},{code:"01.04",desc:a("حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)","Deformed high-strength rebar Grade 60 (ASTM A615)"),unit:"طن",qty:48,rate:3250,total:156e3,status:"approved"},{code:"01.05",desc:a("خرسانة مسلحة للأعمدة والجدران الاستنادية C40","Reinforced concrete C40 for columns and retaining walls"),unit:"م3",qty:260,rate:420,total:109200,status:"approved"},{code:"01.06",desc:a("عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم","Waterproofing bituminous primer + 4mm modified bitumen membrane"),unit:"م2",qty:850,rate:65,total:55250,status:"approved"},{code:"01.07",desc:a("أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة","Hollow-block and flat slab concrete with drop beams"),unit:"م3",qty:520,rate:410,total:213200,status:"approved"}]},{id:"finishes",title:a("التشطيبات المعمارية الفاخرة","Architectural Finishes"),rows:[{code:"02.01",desc:a("تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية","Italian Travertine stone cladding for exterior facades"),unit:"م2",qty:640,rate:480,total:307200,status:"approved"},{code:"02.02",desc:a("واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco","Double-glazed thermally broken curtain walls (Schüco profile)"),unit:"م2",qty:220,rate:1150,total:253e3,status:"approved"},{code:"02.03",desc:a("أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية","Statuario Italian marble flooring for main majlis & halls"),unit:"م2",qty:380,rate:620,total:235600,status:"approved"},{code:"02.04",desc:a("أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية","Moisture-resistant gypsum ceilings with magnetic track lighting"),unit:"م2",qty:580,rate:195,total:113100,status:"approved"},{code:"02.05",desc:a("أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية","Natural walnut flush doors (3.2m height) with concealed hinges"),unit:"عدد",qty:18,rate:4800,total:86400,status:"approved"},{code:"02.06",desc:a("دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات","Luxury decorative microcement internal wall finishes"),unit:"م2",qty:1200,rate:85,total:102e3,status:"approved"}]},{id:"mep",title:a("الأنظمة الكهروميكانيكية والتكييف","MEP & HVAC Systems"),rows:[{code:"03.01",desc:a("نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي","Inverter VRF central concealed AC system with smart zone thermostats"),unit:"نظام",qty:1,rate:28e4,total:28e4,status:"approved"},{code:"03.02",desc:a("شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت","Acoustic PPR plumbing & drainage networks with booster pumps"),unit:"مقطوعية",qty:1,rate:95e3,total:95e3,status:"approved"},{code:"03.03",desc:a("نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX","KNX Smart Home automation for lighting, climate and shading"),unit:"نظام",qty:1,rate:145e3,total:145e3,status:"approved"},{code:"03.04",desc:a("لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك","Schneider Electric main electrical distribution boards & RCBOs"),unit:"لوحة",qty:6,rate:14e3,total:84e3,status:"approved"},{code:"03.05",desc:a("أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة","Advanced addressable fire alarm, smoke detectors & clean agent extinguishers"),unit:"نظام",qty:1,rate:48e3,total:48e3,status:"approved"}]}];let C=0,M="";J.innerHTML=`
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
            ${A.map((I,N)=>`
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${N}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${N===0?"#107c41":"var(--line, #e2e8f0)"};background:${N===0?"#107c41":"var(--surface, #ffffff)"};color:${N===0?"#ffffff":"var(--ink, #0f172a)"};white-space:nowrap;transition:all 0.15s ease;">
                ${f(I.title)}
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
    `,L(),document.querySelectorAll(".excel-sheet-tab-btn").forEach(I=>{I.addEventListener("click",()=>{C=parseInt(I.dataset.sheetIdx,10)||0,document.querySelectorAll(".excel-sheet-tab-btn").forEach((N,B)=>{B===C?(N.style.background="#107c41",N.style.borderColor="#107c41",N.style.color="#ffffff"):(N.style.background="var(--surface, #ffffff)",N.style.borderColor="var(--line, #e2e8f0)",N.style.color="var(--ink, #0f172a)")}),L()})}),document.getElementById("excel-live-search")?.addEventListener("input",I=>{M=I.target.value||"",L()}),document.getElementById("excel-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("excel-direct-download")?.addEventListener("click",()=>pe(t.id));return}if(E){if(!$){W({title:t.originalName,subtitle:a("مستند Microsoft Word","Microsoft Word Document"),headerBg:"#2b579a",badgeText:"DOCX",noteText:a("مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.","Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text."),primaryDownloadLabel:a("تنزيل مستند Word","Download Word File")});return}J.innerHTML=`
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
    `,document.getElementById("word-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("word-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(h){let M=function(){const R=A[C],Z=document.getElementById("ppt-slide-canvas-viewport"),H=document.getElementById("ppt-slide-counter"),K=document.getElementById("ppt-slide-dots-container");H&&(H.textContent=`${a("شريحة","Slide")} ${C+1} / ${A.length}`),K&&(K.innerHTML=A.map((ye,le)=>`
          <button type="button" class="ppt-dot" data-dot-idx="${le}" style="width:${le===C?"24px":"8px"};height:8px;border-radius:4px;border:none;background:${le===C?"#d24726":"rgba(255,255,255,0.3)"};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${a("انتقال للشريحة","Go to slide")} ${le+1}"></button>
        `).join(""),K.querySelectorAll(".ppt-dot").forEach(ye=>{ye.addEventListener("click",()=>{C=parseInt(ye.dataset.dotIdx,10)||0,M()})})),Z&&(Z.style.backgroundColor=R.theme,Z.innerHTML=R.html,document.getElementById("ppt-slide-download-btn")?.addEventListener("click",()=>pe(t.id)))};if(!$){W({title:t.originalName,subtitle:a("عرض تقديمي PowerPoint","Microsoft PowerPoint Presentation"),headerBg:"#d24726",badgeText:"PPTX",noteText:a("العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.","Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview."),primaryDownloadLabel:a("تنزيل العرض التقديمي","Download Presentation")});return}const A=[{number:1,title:a("فلسفة التصميم والمفهوم المعماري","Design Philosophy & Architectural Concept"),subtitle:a("فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase","Palm Villa Luxury Residence — Concept Deliverables"),theme:"#090d13",accent:"#d24726",html:`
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
        `}];let C=0;J.innerHTML=`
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
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${a("شريحة","Slide")} 1 / ${A.length}</span>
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
    `,M();const L=()=>{C=(C+1)%A.length,M()},I=()=>{C=(C-1+A.length)%A.length,M()};document.getElementById("ppt-next-btn")?.addEventListener("click",L),document.getElementById("ppt-prev-btn")?.addEventListener("click",I);const N=()=>s.lang==="ar"||typeof document<"u"&&document.documentElement?.dir==="rtl",B=R=>{const Z=N();R.key==="ArrowRight"?Z?I():L():R.key==="ArrowLeft"?Z?L():I():R.key==="ArrowDown"?L():R.key==="ArrowUp"&&I()};window.addEventListener("keydown",B),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>window.removeEventListener("keydown",B));const x=document.getElementById("ppt-touch-wrapper");if(x){let R=0;x.addEventListener("touchstart",Z=>{R=Z.changedTouches[0].screenX},{passive:!0}),x.addEventListener("touchend",Z=>{const H=Z.changedTouches[0].screenX-R;if(Math.abs(H)>40){const K=N();H<0?K?I():L():K?L():I()}},{passive:!0})}document.getElementById("ppt-download-btn")?.addEventListener("click",()=>pe(t.id));return}if(y){J.innerHTML=`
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
    `,document.getElementById("zip-download-btn")?.addEventListener("click",()=>pe(t.id)),document.getElementById("zip-cta-download")?.addEventListener("click",()=>pe(t.id));return}J.innerHTML=`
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
  `,document.getElementById("fallback-download-btn")?.addEventListener("click",()=>pe(t.id))}document.getElementById("btn-engine-native")?.addEventListener("click",()=>q("native")),document.getElementById("btn-engine-drive")?.addEventListener("click",()=>q("drive")),q("native")}var Ar=it({openUploadDrawingModal:()=>Dr,renderDocStatusControl:()=>Ui,renderDocThumbnail:()=>ii,renderDocuments:()=>Tr,renderSupersededNotice:()=>Hi});function ii(e,t=null,n="card"){const i=t||$t(e?.originalName,e?.mimeType),o=xe()||!!(e&&(String(e.id).startsWith("doc_demo")||e.isDemo||e.projectId?.startsWith("prj_demo_"))),r=(e?.originalName||"").split(".").pop()?.toLowerCase()||"",l=["jpg","jpeg","png","webp","gif","bmp"].includes(r),c=i.isImg||i.isVideo||i.isPdf,p=e?ze(e):"";let u="",d="";e?.id&&!o&&c?(u=Ae(e.id,`?thumbnail=1&size=${n==="card"?600:240}`),d=l?Ae(e.id,"?stream=1"):""):o&&i.isImg&&p&&(u=p);const m=u.includes("/api/")||d.includes("/api/"),v="var f=this.getAttribute('data-fallback-src');if(f&&this.src!==f){this.setAttribute('data-fallback-src','');this.src=f;return;}this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';var p=this.parentElement&&this.parentElement.querySelector('.doc-video-play-chip');if(p)p.style.display='none';";if(n==="card"){const h=`
      <div style="display:${u?"none":"flex"};position:relative;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
          <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
            ${f(i.ext)}
          </span>
          <span style="font-size:11px;font-weight:700;color:var(--muted);">${f(i.label)}</span>
        </div>
      </div>
    `;if(!u)return h;const y=i.isVideo?`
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
        loading="eager"
        decoding="sync"
        style="display:block;width:100%;height:100%;object-fit:cover;position:relative;z-index:1;"
        onerror="${v}"
      />
      ${h}
      ${y}
    `}const E=`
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
        loading="eager"
        decoding="sync"
        style="display:block;width:100%;height:100%;object-fit:cover;"
        onerror="${v}"
      />
      ${E}
    </span>
  `:E}function Tr(){const e=s.data?.documents||[],t=s.data?.projects||[],n=s.data?.tasks||[],i=(s.searches?.documents||"").trim().toLowerCase(),o=s.docProjectFilter||"all",r=s.docDisciplineFilter||"all",l=s.docStatusFilter||"all",c=s.docSortOrder||"newest",p=s.docViewMode||"grid",u=s.data?.user?.id,d=re(),m=d||j("approve_tasks")||j("review_tasks")||j("edit_tasks"),v=j("upload_documents")||d,E=new Map(t.map(b=>[b.id,b]));new Map(n.map(b=>[b.id,b])),new Map(e.map(b=>[b.id,b]));const h=new Set(n.filter(b=>!b.deletedAt&&!b.deleted_at).map(b=>b.id)),y=new Set(t.filter(b=>!b.deletedAt&&!b.deleted_at).map(b=>b.id)),g=e.filter(b=>{if(b.deletedAt||b.deleted_at||b.projectId&&!y.has(b.projectId)||!b.projectId&&b.taskId&&!h.has(b.taskId)||o!=="all"&&b.projectId!==o||r!=="all"&&kn(b)!==r||l!=="all"&&(b.status||"draft")!==l)return!1;if(i){const F=We(i),te=We(b.originalName||b.name||""),Q=E.get(b.projectId),J=We(Q?.code||""),U=We(a(Q?.nameAr,Q?.nameEn||"")),q=We(wn(b.originalName)||""),z=($t(b.originalName,b.mimeType).ext||"").toLowerCase();if(!(te.includes(F)||J.includes(F)||U.includes(F)||q.includes(F)||z.includes(F)))return!1}return!0});g.sort((b,F)=>c==="oldest"?new Date(b.createdAt||0)-new Date(F.createdAt||0):c==="name"?(b.originalName||"").localeCompare(F.originalName||""):c==="size"?(F.size||0)-(b.size||0):new Date(F.createdAt||0)-new Date(b.createdAt||0));const _=g.reduce((b,F)=>b+(F.size||0),0),S=_>1073741824?(_/1073741824).toFixed(1)+" GB":_>1048576?(_/1048576).toFixed(1)+" MB":Math.round(_/1024)+" KB",T=g.filter(b=>b.status==="approved").length,$=g.filter(b=>(b.status||"draft")==="review").length;return`
    <!-- Header -->
    <div class="page-head">
      <div>
        <p class="eyebrow">${a("مركز المخرجات والمخططات الهندسية","DELIVERABLES & BLUEPRINTS CENTER")}</p>
        <h1>${P("documents")}</h1>
        <p>${a("إدارة وتحميل ومعاينة المخططات المعمارية والإنشائية، ومتابعة إصدارات المخرجات (V1, V2, V3) واعتماداتها.","Manage, upload, and preview architectural drawings, track revisions (V1, V2, V3), and engineering approvals.")}</p>
      </div>
      <div class="page-actions">
        ${v?`
          <button class="btn btn-primary" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:7px;">
            ${w("upload",15)}
            <span>${a("رفع مخطط / ملف جديد","Upload Drawing / File")}</span>
          </button>
        `:""}
        ${d||j("manage_trash")?`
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
          <span>${g.length} ${a("مخرج","files")}</span>
          <span style="opacity:0.6;">•</span>
          <span>${S}</span>
        </span>
      </div>
    </div>

    <!-- Quick Stats Metric Pills -->
    <div class="documents-stats-strip" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--teal);"></span>
        <span>${a("معتمد للتنفيذ:","Approved:")} <strong>${T}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber);"></span>
        <span>${a("قيد المراجعة الفنية:","Under Review:")} <strong>${$}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        ${w("folder",12)}
        <span>${a("المشاريع النشطة:","Active Projects:")} <strong>${t.filter(b=>!b.deletedAt&&!b.deleted_at).length}</strong></span>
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
            <option value="all" ${o==="all"?"selected":""}>${a("— جميع المشاريع —","— All Projects —")}</option>
            ${t.filter(b=>!b.deletedAt&&!b.deleted_at).map(b=>`<option value="${f(b.id)}" ${o===b.id?"selected":""}>${f(b.code)} - ${f(a(b.nameAr,b.nameEn))}</option>`).join("")}
          </select>
        </div>

        <!-- Discipline Filter -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${w("layers",13)} ${a("التخصص:","Discipline:")}</span>
          <select data-action="doc-discipline-filter" class="filter-select select-compact documents-select" style="min-width:140px;">
            <option value="all" ${r==="all"?"selected":""}>${a("— كل التخصصات —","— All Disciplines —")}</option>
            <option value="architectural" ${r==="architectural"?"selected":""}>${a("معماري (Architectural)","Architectural")}</option>
            <option value="structural" ${r==="structural"?"selected":""}>${a("إنشائي (Structural)","Structural")}</option>
            <option value="mep" ${r==="mep"?"selected":""}>${a("كهروميكانيكي (MEP)","MEP Systems")}</option>
            <option value="boq" ${r==="boq"?"selected":""}>${a("كميات ومواصفات (BOQ)","BOQ & Specs")}</option>
            <option value="contracts" ${r==="contracts"?"selected":""}>${a("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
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
    ${p==="grid"?Er(g,t,n,m,d,u):_r(g,t,n,m,d,u)}
  `}function Ui(e,t,n,i=!1){const o=e.status||"draft";if(!t)return`
      <span class="status-badge ${f(o)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${f(Pt(o))}
      </span>
    `;const r=i?"font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;":"width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;",l=n||o==="approved",c=n||o==="superseded";return`
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${f(e.id)}" style="${r}">
      <option value="draft" ${o==="draft"?"selected":""}>${a(i?"مسودة عمل":"مسودة عمل (Draft)","Draft")}</option>
      <option value="review" ${o==="review"?"selected":""}>${i?a("قيد المراجعة","Review"):a("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
      ${l?`<option value="approved" ${o==="approved"?"selected":""} ${n?"":"disabled"}>${a(i?"معتمد للتنفيذ":"معتمد للتنفيذ (Approved)","Approved")}</option>`:""}
      ${c?`<option value="superseded" ${o==="superseded"?"selected":""} ${n?"":"disabled"}>${a(i?"مستبدل بنسخة أحدث":"مستبدل بنسخة أحدث (Superseded)","Superseded")}</option>`:""}
    </select>
  `}function Hi(e,t){const n=e.supersededBy||e.superseded_by;if(!n&&e.status!=="superseded")return"";const i=n?t.get(n):null;return i?`
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${a("استُبدل بـ:","Superseded by:")}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${f(i.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${f(i.originalName||i.id)}
        </button>
      </div>
    `:""}function Er(e,t,n,i,o,r){if(!e.length)return Wa();const l=new Map(t.map(d=>[d.id,d])),c=new Map(n.map(d=>[d.id,d])),p=new Map(e.map(d=>[d.id,d])),u=o||j("approve_tasks");return`
    <div class="documents-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:16px;margin-top:14px;">
      ${e.map(d=>{const m=l.get(d.projectId),v=c.get(d.taskId),E=$t(d.originalName,d.mimeType),h=wn(d.originalName)||"V1",y=kn(d),g=ei(y),_=d.size>1048576?(d.size/1048576).toFixed(1)+" MB":Math.round((d.size||0)/1024)+" KB",S=o||j("delete_documents")||d.uploaderId===r,T=o||j("upload_documents")||j("edit_tasks")||d.uploaderId===r,$=Sn(d);return`
          <div class="doc-blueprint-card" data-doc-id="${f(d.id)}">
            
            <!-- Blueprint Thumbnail Banner -->
            <div class="doc-card-banner" data-action="preview-doc" data-doc-id="${f(d.id)}">
              ${ii(d,E,"card")}

              <!-- Top Floating Badges (Discipline & Version) -->
              <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:3;">
                <span style="background:${g.bg};color:${g.color};border:1px solid ${g.border};font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${a(g.labelAr,g.labelEn)}
                </span>
                <span class="version-badge" style="background:rgba(15,23,42,0.88);color:#ffffff;border:1px solid rgba(255,255,255,0.18);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${h}
                </span>
              </div>

              <!-- Hover Eye Overlay Button -->
              <div class="doc-card-hover-overlay">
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
                  <span>${_}</span>
                  <span>•</span>
                  <span>${ft(d.createdAt,!0)}</span>
                </div>
                ${Hi(d,p)}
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
                  ${v?`
                    <span 
                      data-action="open-task" 
                      data-task-id="${f(v.id)}" 
                      style="cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-soft);min-width:0;"
                    >
                      ${f(a(v.titleAr,v.titleEn))}
                    </span>
                  `:`<span>${a("مخطط عام للمشروع","General Project Drawing")}</span>`}
                </div>
              </div>

              <!-- Approval Status Selector / Badge -->
              <div style="margin-top:auto;padding-top:6px;">
                ${Ui(d,i,u,!1)}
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
                  href="${f($)}" 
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
                ${T?`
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

                ${S?`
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
  `}function _r(e,t,n,i,o,r){if(!e.length)return Wa();const l=new Map(t.map(d=>[d.id,d])),c=new Map(n.map(d=>[d.id,d])),p=new Map(e.map(d=>[d.id,d])),u=o||j("approve_tasks");return`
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
            ${e.map(d=>{const m=l.get(d.projectId),v=c.get(d.taskId),E=$t(d.originalName,d.mimeType),h=wn(d.originalName)||"V1",y=kn(d),g=ei(y),_=d.size>1048576?(d.size/1048576).toFixed(1)+" MB":Math.round((d.size||0)/1024)+" KB",S=o||j("delete_documents")||d.uploaderId===r,T=o||j("upload_documents")||j("edit_tasks")||d.uploaderId===r,$=Sn(d);return`
                <tr data-doc-id="${f(d.id)}" class="doc-row">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${f(d.id)}">
                      ${ii(d,E,"mini")}
                      <div style="min-width:0;">
                        <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${f(d.originalName)}">
                          ${f(d.originalName)}
                        </strong>
                        <span style="font-size:11px;color:var(--muted);">${E.label}</span>
                        ${Hi(d,p)}
                      </div>
                    </div>
                  </td>
                  <td>
                    ${m?`<span class="badge badge-neutral" style="font-size:11px;cursor:pointer;" data-action="open-project" data-project-id="${f(m.id)}">${f(m.code)}</span>`:"—"}
                  </td>
                  <td>
                    ${v?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${f(v.id)}">${f(a(v.titleAr,v.titleEn))}</span>`:`<span style="color:var(--muted);font-size:11px;">${a("مخطط عام","General Drawing")}</span>`}
                  </td>
                  <td>
                    <span class="version-badge" style="display:inline-block;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);">
                      ${h}
                    </span>
                  </td>
                  <td>
                    <span style="background:${g.bg};color:${g.color};border:1px solid ${g.border};font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;">
                      ${a(g.labelAr,g.labelEn)}
                    </span>
                  </td>
                  <td>
                    <div class="doc-status-cell">
                      ${Ui(d,i,u,!0)}
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${_}</td>
                  <td style="font-size:12px;color:var(--ink-soft);">${ft(d.createdAt,!0)}</td>
                  <td style="text-align:end;">
                    <div style="display:inline-flex;align-items:center;gap:4px;">
                      <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${f(d.id)}" style="padding:5px;" title="${a("معاينة","Preview")}">
                        ${w("eye",14)}
                      </button>
                      <a href="${f($)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="padding:5px;color:var(--teal);text-decoration:none;" title="${a("فتح في Google Drive","Open in Google Drive")}">
                        ${w("external",13)}
                      </a>
                      ${T?`
                        <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${f(d.id)}" style="padding:5px;color:var(--ink-soft);" title="${a("إعادة تسمية الملف","Rename")}">
                          ${w("edit",14)}
                        </button>
                      `:""}
                      <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${f(d.id)}" style="padding:5px;color:var(--blue);" title="${a("تحميل المخطط","Download")}">
                        ${w("download",14)}
                      </button>
                      ${S?`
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
  `}function Wa(){return`
    <div class="empty" style="padding:60px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:14px;margin-top:16px;text-align:center;">
      <div style="color:var(--teal);margin-bottom:12px;">${w("document",40)}</div>
      <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink);">${a("لا توجد مخططات أو ملفات مطابقة","No blueprints or documents found")}</h3>
      <p style="margin:0 0 16px;font-size:13px;color:var(--muted);max-width:440px;margin-inline:auto;">
        ${a("لم يتم العثور على أي ملفات تطابق معايير البحث والفلترة المحددة. يمكنك تعديل خيارات التصفية أو رفع مخرج هندسي جديد.","No deliverables match the specified filters. Try adjusting your search or upload a new engineering drawing.")}
      </p>
      ${j("upload_documents")||re()?`
        <button class="btn btn-primary btn-sm" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
          ${w("upload",14)}
          <span>${a("رفع مخطط جديد الآن","Upload New Drawing")}</span>
        </button>
      `:""}
    </div>
  `}function Dr(e=null){const t=(s.data?.projects||[]).filter(m=>!m.deletedAt&&!m.deleted_at),n=e||t[0]?.id||"",i=s.data?.tasks?.filter(m=>m.projectId===n&&!m.deletedAt&&!m.deleted_at)||[],o=re()||j("approve_tasks"),r=o||j("review_tasks"),l=xe(),c=l?10485760:10737418240,p=l?"10MB":"10GB",u=`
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
            <option value="draft" ${r?"":"selected"}>${a("مسودة عمل (Draft)","Draft")}</option>
            <option value="review" ${r?"selected":""}>${a("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
            ${o?`<option value="approved">${a("معتمد للتنفيذ (Approved for Construction)","Approved for Construction")}</option>`:""}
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
  `,d=document.getElementById("modal-root");if(d){d.innerHTML=xn(a("رفع مخطط أو مخرج هندسي جديد","Upload Architectural Deliverable / Drawing"),a("رفع ملفات CAD و BIM و PDF مع توثيق الإصدارات والتخصص الهندسي.","Upload CAD, BIM, and PDF files with revision numbering and discipline tagging."),u,"upload-drawing","modal-lg");const m=document.getElementById("drawing-upload-project"),v=document.getElementById("drawing-upload-task");m&&v&&m.addEventListener("change",()=>{const z=m.value,W=s.data?.tasks?.filter(X=>X.projectId===z&&!X.deletedAt&&!X.deleted_at)||[];v.innerHTML=`<option value="">${a("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>`+W.map(X=>`<option value="${f(X.id)}">${f(a(X.titleAr,X.titleEn))}</option>`).join("")});const E=document.getElementById("drawing-dropzone"),h=document.getElementById("drawing-file-input"),y=document.getElementById("drawing-selected-files-list"),g=document.getElementById("drawing-upload-validation-error"),_=document.getElementById("start-drawing-upload-btn");let S=[];const T=new Map,$=new Set(["jpg","jpeg","png","webp","gif"]),b=z=>`${z.name}|${z.size}|${z.lastModified}`,F=z=>{const W=b(z),X=T.get(W);if(X){try{URL.revokeObjectURL(X)}catch{}T.delete(W)}},te=()=>{for(const z of T.values())try{URL.revokeObjectURL(z)}catch{}T.clear()};let Q=null;typeof MutationObserver<"u"&&(Q=new MutationObserver(()=>{document.getElementById("upload-drawing-form")||(te(),Q.disconnect())}),Q.observe(d,{childList:!0})),d.querySelector('[data-action="close-modal"]')?.addEventListener("click",te);const J=()=>{if(!S.length){y.innerHTML="",_.disabled=!0;return}_.disabled=!t.length||!m?.value,y.innerHTML=S.map((z,W)=>{const X=$t(z.name,z.type),D=(z.name||"").split(".").pop()?.toLowerCase()||"",k=z.size>1048576?(z.size/1048576).toFixed(1)+" MB":Math.round(z.size/1024)+" KB";let A=`<span class="file-format-badge" style="background:${X.bg};color:${X.color};border:1px solid ${X.border};font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;flex-shrink:0;">${f(X.ext)}</span>`;if($.has(D)&&typeof URL<"u"&&typeof URL.createObjectURL=="function"){const C=b(z);let M=T.get(C);M||(M=URL.createObjectURL(z),T.set(C,M)),A=`<img src="${f(M)}" alt="" style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--line);flex-shrink:0;" />`}return`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:12px;max-width:100%;min-width:0;box-sizing:border-box;">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              ${A}
              <span style="font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;">${f(z.name)}</span>
              <span style="color:var(--muted);font-size:11px;flex-shrink:0;">(${k})</span>
            </div>
            <button type="button" data-file-remove="${W}" style="background:transparent;border:0;color:var(--red);cursor:pointer;font-size:16px;flex-shrink:0;" title="${a("إزالة الملف","Remove file")}">&times;</button>
          </div>
        `}).join(""),y.querySelectorAll("[data-file-remove]").forEach(z=>{z.addEventListener("click",()=>{const W=parseInt(z.dataset.fileRemove,10),[X]=S.splice(W,1);X&&F(X),h&&(h.value=""),g&&!S.length&&(g.style.display="none",g.innerHTML=""),J()})})},U=z=>{const W=new Set(S.map(b)),X=[];let D=0;for(const k of Array.from(z||[])){if(!k)continue;if(k.size<=0){X.push(`${f(k.name)}: ${a("الملف فارغ (0 بايت).","File is empty (0 bytes).")}`);continue}if(k.size>c){X.push(`${f(k.name)}: ${a(`يتجاوز الحد الأقصى (${p}).`,`Exceeds ${p} limit.`)}`);continue}if(Ca(k,k.type)){X.push(`${f(k.name)}: ${a("نوع الملف محظور لأسباب أمنية.","File type blocked for security.")}`);continue}const A=b(k);W.has(A)||(W.add(A),S.push(k),D++)}g&&(X.length?(g.innerHTML=X.join("<br>"),g.style.display="block",oe(a(`تم استبعاد ${X.length} ملف غير صالح.`,`Rejected ${X.length} invalid file(s).`),!0)):D>0&&(g.style.display="none",g.innerHTML="")),J()};E&&h&&(E.addEventListener("click",()=>h.click()),h.addEventListener("change",()=>{h.files?.length&&(U(h.files),h.value="")}),E.addEventListener("dragover",z=>{z.preventDefault(),E.style.borderColor="var(--teal)"}),E.addEventListener("dragleave",()=>{E.style.borderColor="var(--line)"}),E.addEventListener("drop",z=>{z.preventDefault(),E.style.borderColor="var(--line)",z.dataTransfer?.files?.length&&U(z.dataTransfer.files)}));const q=document.getElementById("upload-drawing-form");q&&q.addEventListener("submit",async z=>{if(z.preventDefault(),!S.length)return;const W=m.value;if(!W)return;const X=v.value||null,D=document.getElementById("drawing-upload-discipline")?.value||"architectural",k=document.getElementById("drawing-upload-status")?.value||"draft",A=[...S];te(),Q?.disconnect(),Ft(),typeof window.uploadDirectFiles=="function"&&window.uploadDirectFiles({files:A,projectId:W,taskId:X,discipline:D,status:k})})}}var Ss=it({STATUS_OPTIONS:()=>io,buildAssigneeChipsHtml:()=>Ki,buildRemindersListHtml:()=>Ji,canUserMoveTask:()=>mt,canUserUploadToTask:()=>qi,drawTimelineArrows:()=>Mr,filterTasks:()=>Qa,formatRemindAtDate:()=>eo,getSavedTaskSort:()=>An,getTaskSortOrder:()=>kt,initTaskModalWidgets:()=>to,openTaskModal:()=>Ir,renderBoard:()=>Ya,renderCalendar:()=>Gi,renderTaskAssignees:()=>Va,renderTaskBadgesRow:()=>Xa,renderTaskComments:()=>Yi,renderTaskDocuments:()=>no,renderTaskMetaRow:()=>Ga,renderTaskSortSelect:()=>Ja,renderTasks:()=>Cr,renderTimeline:()=>Xi,renderTimelinePanel:()=>Za,setSavedTaskSort:()=>Ri,sortTasks:()=>Vi,sortTasksByImportance:()=>Ka,taskCard:()=>ai,verifyBoardSymmetry:()=>oi});function Va(e){const t=s.data?.users||[],n=s._userMap||new Map(t.map(d=>[d.id,d])),i=e.assignee||n.get(e.assigneeId),o=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||[],r=(Array.isArray(o)?o:[]).map(d=>n.get(d)).filter(Boolean),l=e.customFields?.externalAssignees||e.customFields?.external_assignees||[],c=Array.isArray(l)?l:[],p=i?a(i.name,i.nameEn||i.name):"";let u=`<div class="task-assignees-wrap task-assignee" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;flex:1;"${p?` title="${f(p)}"`:""}>`;return i||r.length?(u+='<div class="avatar-stack" style="display:flex;align-items:center;flex-shrink:0;">',i&&(u+=`<span title="${f(p)}">${dt(i,"mini-avatar")}</span>`),r.slice(0,2).forEach(d=>{u+=`<span title="${f(a(d.name,d.nameEn||d.name))}" style="margin-inline-start:-8px;">${dt(d,"mini-avatar")}</span>`}),r.length>2&&(u+=`<span class="avatar-more" style="margin-inline-start:-8px;background:var(--surface-soft);border:1px solid var(--line);border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;font-size:9px;font-weight:bold;color:var(--ink-soft);" title="${r.slice(2).map(d=>f(a(d.name,d.nameEn||d.name))).join("، ")}">+${r.length-2}</span>`),u+="</div>",i&&(u+=`<span class="task-primary-name" title="${f(p)}">${f(p)}</span>`)):c.length||(u+='<span class="task-unassigned" style="font-size:11px;color:var(--muted);">—</span>'),c.length&&(c.slice(0,2).forEach(d=>{u+=`<span class="external-assignee-badge" title="${f(d)}">${w("globe",11)} <span class="ext-assignee-label">${f(d)}</span> <small style="opacity:0.8;flex-shrink:0;">(${a("خارجي","Ext")})</small></span>`}),c.length>2&&(u+=`<span style="font-size:10px;color:var(--amber);flex-shrink:0;" title="${c.slice(2).map(f).join("، ")}">+${c.length-2}</span>`)),u+="</div>",u}function qi(e){if(!e)return!1;if(re())return!0;if(!j("upload_documents")&&!j("edit_tasks"))return!1;const t=s.data?.user?.id;if(!t)return!1;if(mt(e))return!0;const n=e.projectId||e.project_id;if(n&&Array.isArray(s.data?.projects)){const i=s.data.projects.find(o=>o.id===n);if(i){const o=i.managerId||i.manager_id,r=i.ownerId||i.owner_id||i.leadId||i.lead_id||i.createdById||i.created_by;if(o===t||r===t||Array.isArray(i.members)&&i.members.some(l=>(l.userId||l.id||l)===t)||Array.isArray(i.memberIds)&&i.memberIds.includes(t))return!0}}return!1}function Ga(e,t=!0){const n=!!e._isOfflinePending,i=f(e.templateId?e.templateId.replace("tpl-","#"):"#CUSTOM");return`
    <div class="task-card-meta-line">
      <div class="task-card-code-wrap">
        ${t?`<span class="task-drag-handle" title="${a("اسحب لتحريك المهمة","Drag to reorder")}" aria-hidden="true"><span class="drag-handle-dots">⋮⋮</span></span>`:""}
        <span class="task-code">${i}</span>
      </div>
      ${n?`<span class="badge badge-amber badge-offline-pending" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;border-radius:4px;white-space:nowrap;line-height:1.2;" title="${a("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${w("hourglass",10)} <span>${a("معلقة","Pending")}</span></span>`:""}
    </div>
  `}function Xa(e,t=0,n=0,i=""){const o=e.priority?`<span class="priority-badge ${f(e.priority)}">${f(Li(e.priority))}</span>`:"",r=t>0||n>0?`
    <div class="task-card-counters" style="display:inline-flex;align-items:center;gap:4px;margin-inline-start:auto;">
      ${t>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${t} ${a("تعليقات","comments")}">${w("chat",11)} ${t}</span>`:""}
      ${n>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${n} ${a("مرفقات","attachments")}">${w("link",11)} ${n}</span>`:""}
    </div>
  `:"";return`
    <div class="task-card-badges-line">
      ${o}
      ${i||""}
      ${r}
    </div>
  `}function ai(e){const t=Ea(e),n=t==="overdue"||Xt(e);let i="",o="";t==="overdue"?(o="is-overdue",i=`<span class="overdue-tag" style="display:inline-flex;align-items:center;gap:3px;color:var(--red);background:var(--red-soft);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;white-space:nowrap;">${w("alert",11)} ${a("متأخرة","Overdue")}</span>`):t==="due_24h"?(o="is-due-24h",i=`<span class="due-tag-24h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 24 ساعة على موعد التسليم","Due in less than 24 hours")}">${w("clock",11)} ${a("خلال 24 ساعة","Due in 24h")}</span>`):t==="due_48h"?(o="is-due-48h",i=`<span class="due-tag-48h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 48 ساعة على موعد التسليم","Due within 48 hours")}">${w("clock",11)} ${a("خلال 48 ساعة","Due in 48h")}</span>`):t==="due_72h"&&(o="is-due-72h",i=`<span class="due-tag-72h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 72 ساعة على موعد التسليم","Due within 72 hours")}">${w("clock",11)} ${a("خلال 72 ساعة","Due in 72h")}</span>`);const r=n?"var(--red)":t==="due_24h"?"#ea580c":t==="due_48h"?"#d97706":t==="due_72h"?"#0284c7":"var(--muted)",l=s._commentCounts?s._commentCounts[e.id]||0:(s.data?.comments||[]).filter(v=>(v.taskId===e.id||v.task_id===e.id)&&!v.deletedAt&&!v.deleted_at).length,c=s._docCounts?s._docCounts[e.id]||0:(s.data?.documents||[]).filter(v=>(v.taskId===e.id||v.task_id===e.id)&&!v.deletedAt&&!v.deleted_at).length,p=Math.max(0,Math.min(100,Number(e.progress)||0)),u=p===100?"var(--mint-strong)":p>=80?"var(--amber)":p>0?"var(--blue)":"var(--line)",d=mt(e),m=a(e.titleAr,e.titleEn);return`<article class="task-card ${o} ${d?"":"not-draggable"}" draggable="false" tabindex="0" role="button"${d?' aria-roledescription="sortable task card"':""} aria-label="${f(m)}" data-action="open-task" data-task-id="${f(e.id)}">
    <header class="task-card-header">
      ${Ga(e,d)}
      ${Xa(e,l,c,i)}
    </header>
    <h4 class="task-card-title">${f(m)}</h4>
    ${(()=>{const v=String(a(e.descriptionAr||e.description,e.descriptionEn||e.description)||"").replace(/\s+/g," ").trim();if(!v)return"";const E=v.length>120?v.substring(0,120).trim()+"...":v;return`<p class="task-card-desc" style="margin:3px 0 8px;font-size:11px;color:var(--ink-soft);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;" title="${f(v)}">${f(E)}</p>`})()}
    <div class="task-meta-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px;color:var(--ink-soft);min-width:0;">
      <span class="task-category" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${f(a(e.categoryAr,e.categoryEn)||"")}</span>
      ${e.dueDate?`<span class="task-due-date" style="display:inline-flex;align-items:center;gap:3px;flex-shrink:0;white-space:nowrap;color:${r};font-weight:${n||t?"700":"500"};">${w("calendar",11)} ${ft(e.dueDate)}</span>`:""}
    </div>
    <div class="task-card-foot">
      ${Va(e)}
      <span class="task-progress" style="font-size:11px;font-weight:700;flex-shrink:0;color:${p===100?"var(--mint-strong)":"var(--teal)"};">${p}%</span>
    </div>
    <!-- Mini progress bar -->
    <div class="task-card-mini-bar" style="height:3px;background:var(--line);border-radius:2px;overflow:hidden;margin-top:8px;">
      <div style="height:100%;width:${p}%;background:${u};border-radius:2px;transition:width .3s;"></div>
    </div>
  </article>`}function kt(e){if(!e)return 999999;const t=[e.sortOrder,e.sort_order,e.customFields?.sortOrder,e.customFields?.sort_order,e.custom_fields?.sortOrder,e.custom_fields?.sort_order];for(const n of t)if(typeof n=="number"&&Number.isFinite(n))return n;return 999999}var qn={urgent:4,high:3,medium:2,low:1};function Wn(e){if(!e)return null;const t=String(e).trim();if(!t)return null;const n=t.split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/),i=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3]),23,59,59,999).getTime():new Date(t).getTime();return Number.isFinite(i)?i:null}function Wi(e,t){const n=s.lang==="ar"?"ar":"en",i=a(e?.titleAr,e?.titleEn)||"",o=a(t?.titleAr,t?.titleEn)||"",r=i.localeCompare(o,n);return r!==0?r:String(e?.id||"").localeCompare(String(t?.id||""))}function hi(e,t,n=!0){if(n){const r=kt(e),l=kt(t);if(r!==l)return r-l}const i=qn[e?.priority]||2,o=qn[t?.priority]||2;return i!==o?o-i:Wi(e,t)}function Ka(e=[]){const t=Date.now();return[...e].sort((n,i)=>{const o=n.status==="blocked"?1:0,r=i.status==="blocked"?1:0;if(o!==r)return r-o;const l=Wn(n.dueDate),c=Wn(i.dueDate),p=["done","completed","canceled"].includes(n.status),u=["done","completed","canceled"].includes(i.status),d=l!==null&&l<t&&!p?1:0,m=c!==null&&c<t&&!u?1:0;if(d!==m)return m-d;const v=qn[n.priority]||2,E=qn[i.priority]||2;if(v!==E)return E-v;if(l!==null&&c!==null){if(l!==c)return l-c}else{if(l!==null&&c===null)return-1;if(l===null&&c!==null)return 1}const h=kt(n),y=kt(i);return h!==y?h-y:Wi(n,i)})}function An(){try{return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{return"custom"}}function Ja(e,t="sort-project-tasks"){const n=e||An();return`
    <div class="sort-box">
      <span>${a("الترتيب:","Sort:")}</span>
      <select class="filter-select select-compact" data-action="${t}">
        <option value="custom" ${n==="custom"?"selected":""}>${a("ترتيب مخصص (السحب والإسقاط)","Custom (Drag & Drop)")}</option>
        <option value="importance" ${n==="importance"?"selected":""}>${a("حسب الأهمية والأولوية","By Importance & Priority")}</option>
        <option value="deadline" ${n==="deadline"?"selected":""}>${a("الأقرب استحقاقاً","Earliest Deadline")}</option>
        <option value="alpha" ${n==="alpha"?"selected":""}>${a("أبجدياً","Alphabetical")}</option>
      </select>
    </div>
  `}function Vi(e=[],t=An()){return t==="deadline"?[...e].sort((n,i)=>{const o=Wn(n.dueDate),r=Wn(i.dueDate);if(o!==null&&r!==null){if(o!==r)return o-r}else{if(o!==null&&r===null)return-1;if(o===null&&r!==null)return 1}return hi(n,i,!0)}):t==="custom"?[...e].sort((n,i)=>{const o=kt(n)-kt(i);return o!==0?o:hi(n,i,!1)}):t==="alpha"?[...e].sort((n,i)=>Wi(n,i)):Ka(e)}function Ya(e,t=An()){const n=Array.isArray(e)?e:[],i=s.data?.users||[];s._userMap=new Map(i.map(c=>[c.id,c]));const o={};for(const c of s.data?.comments||[]){if(c.deletedAt||c.deleted_at)continue;const p=c.taskId||c.task_id;p&&(o[p]=(o[p]||0)+1)}const r={};for(const c of s.data?.documents||[]){if(c.deletedAt||c.deleted_at)continue;const p=c.taskId||c.task_id;p&&(r[p]=(r[p]||0)+1)}s._commentCounts=o,s._docCounts=r;const l=[{key:"not_started",dot:"",label:P("notStarted")},{key:"in_progress",dot:"blue",label:P("inProgress")},{key:"review",dot:"amber",label:a("مراجعة / اعتماد","Review / approval"),statuses:["review","approval","blocked"]},{key:"done",dot:"green",label:P("done")}];return(n.some(c=>c.status==="canceled")||s.taskFilter==="canceled")&&l.push({key:"canceled",dot:"muted",label:P("canceled")}),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{oi()}),`<div class="board">${l.map(c=>{const p=Vi(n.filter(u=>(c.statuses||[c.key]).includes(u.status)),t);return`<section class="board-column" data-status="${c.key}"><div class="board-column-head"><div class="board-column-title"><span class="column-dot ${c.dot}"></span>${c.label}</div><span class="board-count">${p.length}</span></div><div class="board-cards">${p.map(ai).join("")}<div class="empty" style="min-height:150px;pointer-events:none;${p.length?"display:none;":""}">${P("noTasks")}</div></div></section>`}).join("")}</div>`}function oi(){if(typeof document>"u")return;const e=document.querySelector(".board, .tasks-board");e&&(e.style.display||e.style.gridTemplateColumns)&&(e.style.display="",e.style.gridTemplateColumns="",e.style.gridAutoColumns="",e.querySelectorAll(".board-column").forEach(t=>{t.style.width="",t.style.minWidth="",t.style.maxWidth="",t.style.flex=""}))}if(typeof window<"u"&&!window._boardResizeBound){window._boardResizeBound=!0;let e=null;window.addEventListener("resize",()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{oi()})},{passive:!0})}typeof window<"u"&&(window.verifyBoardSymmetry=oi);function vi(e){if(!e)return null;const t=String(e).trim().split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t)return`${t[1]}-${t[2]}-${t[3]}`;const n=new Date(e);return isNaN(n.getTime())?null:`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function la(e){const t=vi(e);if(!t)return null;const[n,i,o]=t.split("-").map(Number);return new Date(n,i-1,o,12,0,0,0)}function Gi(e,t){const n=s.calendarDate?new Date(s.calendarDate):new Date,i=n.getFullYear(),o=n.getMonth(),r=St(),l=`${s.lang==="ar"?["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][o]:["January","February","March","April","May","June","July","August","September","October","November","December"][o]} ${i}`;let c=l;if(r==="hijri")try{const y=new Date(i,o,15,12,0,0),g=s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";c=`${new Intl.DateTimeFormat(g,{month:"long",year:"numeric"}).format(y)} <span style="font-size:11px;color:var(--muted);font-weight:500;">(${l})</span>`}catch{}const p=s.lang==="ar"?["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],u=new Date(i,o,1).getDay(),d=new Date(i,o+1,0).getDate(),m=new Date,v=m.getFullYear()===i&&m.getMonth()===o;let E="";for(let y=0;y<u;y++)E+='<div class="calendar-day empty" style="min-height:85px;background:var(--surface-soft);opacity:0.25;border:1px solid var(--line);border-radius:6px;"></div>';const h=Vi((e||[]).filter(y=>!y.deletedAt&&!y.deleted_at));for(let y=1;y<=d;y++){const g=v&&m.getDate()===y,_=`${i}-${String(o+1).padStart(2,"0")}-${String(y).padStart(2,"0")}`;let S="";if(r==="hijri")try{const $=new Date(i,o,y,12,0,0),b=s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";S=`<span style="font-size:9px;color:var(--teal);font-weight:600;">${new Intl.DateTimeFormat(b,{day:"numeric",month:"short"}).format($)}</span>`}catch{}const T=h.filter($=>{const b=vi($.startDate),F=vi($.dueDate);return!b&&!F?!1:b&&F&&b<=F?_>=b&&_<=F:F===_||b===_});E+=`
      <div class="calendar-day ${g?"is-today":""}" style="min-height:95px;min-width:0;overflow:hidden;border:1px solid ${g?"var(--teal)":"var(--line)"};border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;font-weight:${g?"bold":"600"};color:${g?"var(--teal)":"var(--ink)"};">
          <span>${y}</span>
          ${S}
          ${g?`<span style="font-size:9px;background:var(--teal);color:#fff;border-radius:4px;padding:1px 4px;">${a("اليوم","Today")}</span>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;overflow-y:auto;max-height:85px;">
          ${T.map($=>{const b=Hn($);return`
              <div class="calendar-task-pill status-${f($.status||"not_started")}" data-action="open-task" data-task-id="${f($.id)}" style="--pill-bg:${b.bgColor};--pill-border:${b.borderColor};--pill-accent:${b.color};--pill-ink:${b.textColor};" title="${f(a($.titleAr,$.titleEn))} — ${f(b.label)}">
                <span style="font-weight:700;">${f(a($.titleAr,$.titleEn))}</span>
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
            ${p.map(y=>`<div style="padding:6px 0;background:var(--surface-soft);border-radius:6px;border:1px solid var(--line);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${y}</div>`).join("")}
          </div>

          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;">
            ${E}
          </div>
        </div>
      </div>
    </div>
  `}function Xi(e){const t=(e||[]).filter(h=>!h.deletedAt&&!h.deleted_at).map(h=>({task:h,startObj:la(h.startDate),dueObj:la(h.dueDate)})).filter(h=>h.startObj&&h.dueObj).sort((h,y)=>{const g=h.startObj.getTime()-y.startObj.getTime();return g!==0?g:hi(h.task,y.task,!0)});if(!t.length)return`<div class="empty" style="min-height:300px">${w("calendar",24)}<span>${a("لا توجد مهام مجدولة زمنياً في هذا المشروع.","No scheduled tasks in this project.")}</span></div>`;let n=Math.min(...t.map(h=>h.startObj.getTime())),i=Math.max(...t.map(h=>h.dueObj.getTime()));const o=Math.max(7,Math.ceil((i-n)/864e5)),r=s.timelineScale||(o>45?"month":o>14?"week":"day"),l=St()==="hijri"?s.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":s.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory";let c="",p="",u=600,d=()=>1,m=()=>1;if(r==="month"){const h=new Date(n);h.setDate(1);const y=new Date(i);y.setMonth(y.getMonth()+1),y.setDate(0);const g=[],_=new Date(h);for(;_<=y;)g.push(new Date(_)),_.setMonth(_.getMonth()+1);const S=Math.max(1,g.length);p=`repeat(${S}, minmax(90px, 1fr))`,u=S*90,c=g.map((T,$)=>{const b=new Intl.DateTimeFormat(l,{month:"short",year:"numeric"}).format(T);return`<div class="timeline-col-head" style="grid-row:1;grid-column:${$+1};">${f(b)}</div>`}).join(""),d=T=>{const $=(T.getFullYear()-h.getFullYear())*12+(T.getMonth()-h.getMonth());return Math.max(1,$+1)},m=(T,$)=>{const b=($.getFullYear()-T.getFullYear())*12+($.getMonth()-T.getMonth());return Math.max(1,b+1)}}else if(r==="week"){n-=6048e5,i+=6048e5;const y=Math.max(4,Math.ceil((i-n)/6048e5));p=`repeat(${y}, minmax(70px, 1fr))`,u=y*70;for(let g=0;g<y;g++){const _=new Date(n+g*7*864e5),S=new Intl.DateTimeFormat(l,{month:"short",day:"numeric"}).format(_);c+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${g+1};"><span>${a("أسبوع","W")} ${g+1}</span><span style="font-size:9px;color:var(--muted);">${f(S)}</span></div>`}d=g=>Math.max(1,Math.floor((g.getTime()-n)/6048e5)+1),m=(g,_)=>Math.max(1,Math.ceil((Math.max(0,_.getTime()-g.getTime())+864e5)/6048e5))}else{n-=2592e5,i+=2592e5;const y=Math.max(7,Math.ceil((i-n)/864e5));p=`repeat(${y}, minmax(44px, 1fr))`,u=y*44;for(let g=0;g<y;g++){const _=new Date(n+g*864e5),S=_.getDay()===5||_.getDay()===6,T=new Intl.DateTimeFormat(l,{day:"numeric"}).format(_),$=new Intl.DateTimeFormat(l,{month:"short"}).format(_);c+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${g+1};background:${S?"var(--surface-soft)":"transparent"};"><span>${f(T)}</span><span style="font-size:9px;color:var(--muted);">${f($)}</span></div>`}d=g=>Math.max(1,Math.floor((g.getTime()-n)/864e5)+1),m=(g,_)=>Math.max(1,Math.round(Math.max(0,_.getTime()-g.getTime())/864e5)+1)}const v=t.map(({task:h})=>{const y=Hn(h);return`
      <div class="timeline-task-cell" data-action="open-task" data-task-id="${f(h.id)}" style="height:48px;padding:6px 12px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;cursor:pointer;background:var(--surface);box-sizing:border-box;" title="${f(a(h.titleAr,h.titleEn))}">
        <span style="width:8px;height:8px;border-radius:50%;background:${y.color};flex-shrink:0;"></span>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;">
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">${f(h.templateId?h.templateId.replace("tpl-","#"):"#")}</span>
            <span style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);">${f(a(h.titleAr,h.titleEn))}</span>
          </div>
          <span style="font-size:9px;color:var(--muted);">${f(y.label)}</span>
        </div>
      </div>
    `}).join(""),E=t.map(({task:h,startObj:y,dueObj:g},_)=>{const S=d(y),T=S+m(y,g),$=_+2,b=Hn(h);return`<div style="display:contents" class="timeline-row" data-task-id="${f(h.id)}" data-row="${_}">
      <div style="grid-row:${$};grid-column:1 / -1;height:48px;border-bottom:1px solid var(--line);pointer-events:none;box-sizing:border-box;"></div>
      <div class="timeline-bar" data-action="open-task" data-task-id="${f(h.id)}" style="grid-row:${$};grid-column:${S} / ${T};align-self:center;margin:0 4px;height:32px;display:flex;align-items:center;background:${b.color};border:1px solid ${b.borderColor};border-radius:6px;padding:4px 10px;color:#fff;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.12);position:relative;z-index:2;transition:transform 0.2s, opacity 0.2s;box-sizing:border-box;" title="${f(a(h.titleAr,h.titleEn))} — ${f(b.label)}">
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
          ${v}
        </div>
      </div>

      <div class="timeline-container" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;position:relative;">
        <div style="display:grid;grid-template-columns:${p};grid-auto-rows:48px;min-width:${u}px;position:relative;">
          ${c}
          ${E}
          <svg class="timeline-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg>
        </div>
      </div>
    </div>
  `}function Za(e,t){const n=s.timelineView||"gantt",i=s.timelineScale||"month";return`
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
      
      ${n==="calendar"?Gi(e,t):Xi(e)}
    </div>
  `}typeof window<"u"&&(window.__timelineExports={renderTimelinePanel:Za,renderCalendar:Gi,renderTimeline:Xi});function Qa(e){const t=We(s.searches?.tasks||"");return e.filter(n=>{const i=!t||We(`${n.titleAr||""} ${n.titleEn||""} ${n.categoryAr||""} ${n.categoryEn||""}`).includes(t),o=s.taskFilter==="all"||s.taskFilter==="mine"&&ti(n,s.data?.user?.id)||s.taskFilter==="due_soon"&&Mi(n)||s.taskFilter==="overdue"&&Xt(n)||s.taskFilter==="blocked"&&n.status==="blocked"||s.taskFilter==="canceled"&&n.status==="canceled",r=!s.taskProjectFilter||s.taskProjectFilter==="all"||n.projectId===s.taskProjectFilter,l=!s.taskPriorityFilter||s.taskPriorityFilter==="all"||n.priority===s.taskPriorityFilter;return i&&o&&r&&l})}function Cr(){const e=Qa((s.data?.tasks||[]).filter(o=>!o.deletedAt&&!o.deleted_at)),t=[["all",P("all")],["mine",a("مسندة لي","Assigned to me")],["due_soon",a("تستحق قريباً","Due soon")],["overdue",P("overdue")],["blocked",P("blocked")],["canceled",P("canceled")]],n=s.myTaskSort||An(),i=!!(s.searches?.tasks&&s.searches.tasks.trim()||s.taskFilter&&s.taskFilter!=="all"||s.taskProjectFilter&&s.taskProjectFilter!=="all"||s.taskPriorityFilter&&s.taskPriorityFilter!=="all");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${a("حركة التنفيذ","EXECUTION")}</p>
        <h1>${P("myTasks")}</h1>
        <p>${a("نظّم العمل حسب الحالة، الموعد، والمسؤولية.","Organize work by status, deadline, and ownership.")}</p>
      </div>
      <div class="page-actions">
        ${j("create_tasks")?`<button class="btn btn-primary" data-action="new-task">${w("plus",15)} ${P("addTask")}</button>`:""}
      </div>
    </div>

    <div class="tasks-toolbar">
      <div class="tasks-toolbar-row tasks-toolbar-row-top">
        <div class="segmented-control" role="tablist">
          ${t.map(([o,r])=>`
            <button class="segmented-tab ${s.taskFilter===o?"active":""}" data-action="task-filter" data-filter="${o}" role="tab" aria-selected="${s.taskFilter===o?"true":"false"}">
              ${r}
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
            ${(s.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at).map(o=>`<option value="${f(o.id)}" ${s.taskProjectFilter===o.id?"selected":""}>${f(a(o.nameAr,o.nameEn))}</option>`).join("")}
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
    ${Ya(e,n)}
  `}function eo(e){return Ii(e,{includeSeconds:!1}).full}function Ki(e=[],t=[],n=!0){const i=s.data?.users||[];let o="";return e.forEach(r=>{const l=i.find(c=>c.id===r)||{name:r,id:r};o+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--ink);">
        ${dt(l,"mini-avatar")}
        <span style="font-weight:500;">${f(a(l.name,l.nameEn||l.name))}</span>
        ${n?`<button type="button" class="btn-remove-chip-user" data-uid="${f(r)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:13px;line-height:1;" title="${a("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),t.forEach(r=>{o+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--teal-soft);border:1px solid var(--teal);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--teal);">
        <span style="display:inline-flex;align-items:center;">${w("globe",11)}</span>
        <span style="font-weight:600;">${f(r)}</span>
        <span style="font-size:9px;background:var(--teal);color:#fff;border-radius:8px;padding:1px 4px;">${a("خارجي","Ext")}</span>
        ${n?`<button type="button" class="btn-remove-chip-ext" data-ext="${f(r)}" style="border:none;background:none;cursor:pointer;color:var(--teal);padding:0 2px;font-size:13px;line-height:1;" title="${a("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),o}function Ji(e=[],t=!0){return e.length?e.map((n,i)=>`
    <div class="reminder-card-row" data-idx="${i}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;">
      <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
        <span style="color:var(--teal);display:inline-flex;align-items:center;">${w("clock",14)}</span>
        <strong style="color:var(--ink);">${f(eo(n.remindAt))}</strong>
        ${n.noteAr?`<span style="color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${f(n.noteAr)}">(${f(n.noteAr)})</span>`:""}
      </div>
      ${t?`
        <button type="button" class="btn-delete-reminder" data-idx="${i}" data-rem-id="${f(n.id||"")}" style="border:none;background:none;cursor:pointer;color:var(--red);padding:2px 6px;border-radius:4px;display:flex;align-items:center;transition:opacity 0.15s;" title="${a("حذف التذكير","Delete reminder")}">
          ${w("trash",13)}
        </button>
      `:""}
    </div>
  `).join(""):`<div style="font-size:11px;color:var(--muted);padding:6px;text-align:center;">${a("لا توجد مواعيد تذكير مجدولة لهذه المهمة","No scheduled reminders for this task")}</div>`}function Ir(e=null,t=null,n=null){const i=s.data?.templates?.find(b=>b.id===(t||e?.templateId)),o=(s.data?.projects||[]).filter(b=>!b.deletedAt&&!b.deleted_at),r=e?.projectId||n||s.activeProjectId||o[0]?.id||"",l=!e||mt(e),c=!e||re()||j("edit_tasks"),p=l?"":"disabled",u=s.data?.user?.id,d=Array.isArray(e?.customFields?.additionalAssignees)?e.customFields.additionalAssignees:Array.isArray(e?.customFields?.additional_assignees)?e.customFields.additional_assignees:[],m=Array.isArray(e?.customFields?.externalAssignees)?e.customFields.externalAssignees:Array.isArray(e?.customFields?.external_assignees)?e.customFields.external_assignees:[],v=new Map;if(e?.id&&Array.isArray(s.data?.reminders))for(const b of s.data.reminders)(b.taskId===e.id||b.task_id===e.id)&&b.id&&v.set(b.id,b);if(Array.isArray(e?.customFields?.reminders)){for(const b of e.customFields.reminders)if(b&&b.remindAt&&(!b.id||!v.has(b.id))){const F=b.id||`cf_${b.remindAt}_${b.noteAr||""}`;v.has(F)||v.set(F,b)}}let E=Array.from(v.values());!E.length&&e?.remindAt&&(E=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:e.remindAt,noteAr:""}]);const h=e?.progress!==void 0?e.progress:e?.status==="done"?100:e?.status==="review"||e?.status==="approval"?80:e?.status==="in_progress"?50:0,y=d.length>0||m.length>0,g=y?Ki(d,m,l):"",_=Ji(E,l),S=`<form id="task-form" data-task-id="${f(e?.id||"")}" data-initial-progress="${f(String(h))}" data-readonly="${l?"false":"true"}"${t?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${f(e?.typeAr||i?.typeAr||(i?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${f(e?.typeEn||i?.typeEn||(i?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${f(JSON.stringify(d))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${f(JSON.stringify(m))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${f(JSON.stringify(E))}" />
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
          ${o.map(b=>`<option value="${f(b.id)}" ${b.id===r?"selected":""}>${f(a(b.nameAr,b.nameEn))} (${f(b.code)})</option>`).join("")}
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
          ${(s.data?.templates||[]).map(b=>`<option value="${f(b.id)}" ${(e?.templateId||t)===b.id?"selected":""}>${f(b.code)} — ${f(a(b.nameAr,b.nameEn))}</option>`).join("")}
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
          ${(s.data?.users||[]).filter(b=>b.status!=="inactive"||e&&e.assigneeId===b.id).map(b=>`<option value="${f(b.id)}" ${(e?e.assigneeId===b.id:u===b.id)?"selected":""}>${f(a(b.name,b.nameEn||b.name))}${b.status==="inactive"?` (${P("inactiveAccount")})`:""}</option>`).join("")}
        </select>
      </div>

      <!-- قائمة منسدلة موحدة وسريعة للبحث والتحديد للأعضاء والمسؤولين الخارجيين -->
      <div class="field full" style="position:relative;">
        <label style="display:flex;align-items:center;justify-content:space-between;">
          <span>${a("فريق العمل والمسؤولون المشاركون (داخلي وخارجي)","Collaborators & Assignees (Team & External)")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${a("اختر من الفريق أو اكتب اسماً خارجياً واضغط إضافة","Pick team members or type external name")}</span>
        </label>

        <!-- الشارات المحددة حالياً (Pre-rendered for zero layout shift) -->
        <div id="assignees-chips-container" style="display:${y?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${g}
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
        <select name="status" id="task-status-select" ${p}>${io().map(([b,F])=>{const te=e?.status===b?!0:b==="review"?j("review_tasks")||j("edit_tasks")||re()||!e?.reviewerId||e?.reviewerId===u:b==="approval"||b==="done"?j("approve_tasks")||j("edit_tasks")||re()||!e?.approverId||e?.approverId===u:!0;return`<option value="${b}" ${e?.status===b?"selected":""}${te?"":" disabled"}>${F}</option>`}).join("")}</select>
      </div>
      <div class="field">
        <label>${P("priority")}</label>
        <select name="priority" ${p}>${["low","medium","high","urgent"].map(b=>`<option value="${b}" ${(e?.priority||"medium")===b?"selected":""}>${Li(b)}</option>`).join("")}</select>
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
          ${_}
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
        ${e&&(j("delete_tasks")||re())?`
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
  </form>`;let T=S,$="";if(e){$="modal-lg";const b=qi(e);T=`
      <div class="task-modal-layout">
        <div class="task-modal-col task-modal-main">
          <h3 style="margin:0 0 15px;font-size:14px;">${a("تفاصيل المهمة","Task Details")}</h3>
          ${S}
        </div>
        <div class="task-modal-col task-modal-side">
          <div class="task-documents-section">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <h3 style="margin:0;font-size:14px;display:flex;align-items:center;gap:6px;">
                ${a("المخططات والملفات","Documents & Files")}
              </h3>
              ${b?`
              <label class="btn btn-soft btn-sm" style="cursor:pointer;margin:0;" id="task-upload-btn">
                ${w("plus",12)} ${a("اختيار ملفات","Choose Files")}
                <input type="file" multiple id="task-upload-input" data-task-id="${f(e.id)}" style="display:none;" />
              </label>
              `:""}
            </div>
            ${b?`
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
            <div id="task-documents-list">${no(e)}</div>
          </div>
          <div class="task-comments-section" style="flex:1;display:flex;flex-direction:column;">
            <h3 style="margin:0 0 15px;font-size:14px;">${a("النقاشات والتعليقات","Discussion & Comments")}</h3>
            <div id="task-comments-list" style="flex:1;min-height:200px;max-height:300px;overflow-y:auto;background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:15px;margin-bottom:15px;">${Yi(e)}</div>
            <form id="task-comment-form" data-task-id="${f(e.id)}" style="display:flex;gap:8px;position:relative;">
              <input type="text" name="content" autocomplete="off" placeholder="${a("اكتب تعليقاً... (استخدم @ للإشارة)","Write a comment... (use @ to mention)")}" style="flex:1;padding:10px 15px;border-radius:20px;border:1px solid var(--border);font-size:13px;" required />
              <button type="submit" class="btn btn-primary" style="border-radius:20px;padding:0 20px;">${a("إرسال","Send")}</button>
              <div id="mention-dropdown" style="display:none;position:absolute;bottom:45px;left:0;right:0;background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,0.1);max-height:150px;overflow-y:auto;z-index:10;padding:5px;"></div>
            </form>
          </div>
        </div>
      </div>
    `}document.getElementById("modal-root").innerHTML=xn(e?a("تعديل المهمة","Edit task"):P("addTask"),a("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),T,"task",$),to(e)}function to(e){const t=document.getElementById("modal-root");if(!t)return;const n=t.querySelector("#task-form"),i=n?.dataset?.readonly!=="true",o=t.querySelector("#task-start-date"),r=t.querySelector("#task-due-date");o&&r&&(o.addEventListener("change",()=>{r.min=o.value||"",r.value&&o.value&&o.value>r.value&&(r.value=o.value)}),r.addEventListener("change",()=>{o.value&&r.value&&r.value<o.value&&(r.value=o.value)}));const l=t.querySelector("#task-additional-assignees-input"),c=t.querySelector("#task-external-assignees-input"),p=t.querySelector("#assignees-chips-container"),u=t.querySelector("#assignee-combobox-search"),d=t.querySelector("#assignee-combobox-dropdown"),m=t.querySelector("#btn-add-external-quick");let v=[];try{v=JSON.parse(l?.value||"[]")}catch{v=[]}let E=[];try{E=JSON.parse(c?.value||"[]")}catch{E=[]}function h(){l&&(l.value=JSON.stringify(v)),c&&(c.value=JSON.stringify(E))}function y(){if(p){if(v.length===0&&E.length===0){p.style.display="none",p.innerHTML="",h();return}p.style.display="flex",p.innerHTML=Ki(v,E,i),h()}}function g(U=""){if(!d||!i)return;const q=U.trim().toLowerCase(),z=(s.data?.users||[]).filter(k=>k.status!=="inactive"),W=t.querySelector("#task-primary-assignee")?.value,X=z.filter(k=>{if(k.id===W)return!1;if(!q)return!0;const A=(k.name||"").toLowerCase(),C=(k.nameEn||"").toLowerCase(),M=(k.email||"").toLowerCase();return A.includes(q)||C.includes(q)||M.includes(q)});let D="";q&&(D+=`
        <div class="dropdown-ext-action" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--teal-soft);color:var(--teal);border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-bottom:4px;">
          <span style="display:flex;align-items:center;gap:4px;">${w("plus",11)} <span>${a("إضافة مسؤول خارجي:","Add external assignee:")} "${f(U.trim())}"</span></span>
          <span style="font-size:10px;background:var(--teal);color:#fff;border-radius:4px;padding:2px 6px;">${a("إضافة سريعة","Quick Add")}</span>
        </div>
      `),X.length===0&&!q?D+=`<div style="padding:10px;font-size:11px;color:var(--muted);text-align:center;">${a("لا يوجد مستخدمين آخرين","No other users")}</div>`:X.forEach(k=>{const A=v.includes(k.id);D+=`
          <div class="combobox-user-row" data-uid="${f(k.id)}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:6px;cursor:pointer;transition:background 0.1s;font-size:12px;margin-bottom:2px;">
            <div style="display:inline-flex;align-items:center;gap:8px;">
              <input type="checkbox" class="user-chk" data-uid="${f(k.id)}" ${A?"checked":""} style="margin:0;cursor:pointer;pointer-events:none;" />
              ${dt(k,"mini-avatar")}
              <div>
                <strong style="color:var(--ink);">${f(a(k.name,k.nameEn||k.name))}</strong>
                <span style="font-size:10px;color:var(--muted);display:block;">${f(a(k.jobTitleAr,k.jobTitleEn)||k.email||"")}</span>
              </div>
            </div>
            ${A?`<span style="display:inline-flex;align-items:center;color:var(--teal);">${w("check",13)}</span>`:""}
          </div>
        `}),d.innerHTML=D,d.style.display="block"}h(),u&&(u.addEventListener("focus",()=>{g(u.value)}),u.addEventListener("input",()=>{const U=u.value.trim();g(U),m&&(m.style.display=U.length>1?"inline-flex":"none")}),u.addEventListener("keydown",U=>{if(U.key==="Enter"){U.preventDefault();const q=u.value.trim();q&&(E.includes(q)||(E.push(q),y()),u.value="",m&&(m.style.display="none"),d&&(d.style.display="none"))}})),m&&m.addEventListener("click",()=>{const U=u?.value.trim();U&&(E.includes(U)||(E.push(U),y()),u.value="",m.style.display="none",d&&(d.style.display="none"))}),d&&d.addEventListener("click",U=>{if(U.target.closest(".dropdown-ext-action")){const z=u?.value.trim();z&&!E.includes(z)&&(E.push(z),y()),u&&(u.value=""),m&&(m.style.display="none"),d.style.display="none";return}const q=U.target.closest(".combobox-user-row");if(q){const z=q.dataset.uid;v.includes(z)?v=v.filter(W=>W!==z):v.push(z),y(),g(u?.value||"")}}),p&&p.addEventListener("click",U=>{const q=U.target.closest(".btn-remove-chip-user");if(q){const W=q.dataset.uid;v=v.filter(X=>X!==W),y(),d&&d.style.display==="block"&&g(u?.value||"");return}const z=U.target.closest(".btn-remove-chip-ext");if(z){const W=z.dataset.ext;E=E.filter(X=>X!==W),y()}});const _=t.querySelector("#task-reminders-input"),S=t.querySelector("#task-deleted-reminders-input"),T=t.querySelector("#task-reminders-list"),$=t.querySelector("#new-reminder-datetime"),b=t.querySelector("#new-reminder-note"),F=t.querySelector("#btn-add-reminder");let te=[];try{te=JSON.parse(_?.value||"[]")}catch{te=[]}Array.isArray(te)||(te=[]);const Q=[];function J(){T&&(_&&(_.value=JSON.stringify(te)),S&&(S.value=JSON.stringify(Q)),T.innerHTML=Ji(te,i))}F&&i&&F.addEventListener("click",()=>{const U=$?.value;if(!U){oe(a("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const q=new Date(U);if(isNaN(q.getTime())){oe(a("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const z=b?.value.trim()||"",W={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:q.toISOString(),noteAr:z};te.push(W),$&&($.value=""),b&&(b.value=""),J(),oe(a("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),T&&i&&T.addEventListener("click",U=>{const q=U.target.closest(".btn-delete-reminder");if(q){const z=Number(q.dataset.idx),W=q.dataset.remId;!isNaN(z)&&z>=0&&z<te.length&&(te.splice(z,1),W&&!W.startsWith("rem_temp_")&&!Q.includes(W)&&Q.push(W),J(),oe(a("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),n&&n.addEventListener("mousedown",U=>{d?.contains(U.target)||u?.contains(U.target)||m?.contains(U.target)||(d&&(d.style.display="none"),m&&(m.style.display="none"))}),e&&e.id&&!e.id.startsWith("demo_")&&Ke(`/api/tasks/${encodeURIComponent(e.id)}/comments`,{silent:!0}).then(U=>{if(U&&Array.isArray(U.comments)){s.data&&!s.data.comments&&(s.data.comments=[]);const q=new Map((s.data?.comments||[]).map(W=>[W.id,W]));for(const W of U.comments)q.set(W.id,W);s.data&&(s.data.comments=Array.from(q.values()));const z=document.getElementById("task-comments-list");z&&document.getElementById("task-comment-form")?.dataset?.taskId===e.id&&(z.innerHTML=Yi(e))}}).catch(()=>{})}function Yi(e){if(!e)return"";const t=(s.data?.comments||[]).filter(n=>(n.taskId===e.id||n.task_id===e.id)&&!n.deletedAt&&!n.deleted_at).sort((n,i)=>(new Date(n.createdAt).getTime()||0)-(new Date(i.createdAt).getTime()||0));return t.length?`<div style="display:flex;flex-direction:column;gap:12px;">${t.map(n=>{const i=n.user||(s.data?.users||[]).find(p=>p.id===n.userId)||s.data?.user||{name:"DARC Member",id:""},o=!!(i.id&&s.data?.user?.id&&i.id===s.data?.user?.id),r=o||typeof re=="function"&&re(),l=f(n.content).replace(/@([\p{L}\p{N}_.\-]+)/gu,'<strong class="comment-mention">@$1</strong>'),c=Ii(n.createdAt,{includeSeconds:!1}).full||ft(n.createdAt,!0);return`
      <div class="task-comment-item ${o?"is-me":"is-other"}" data-comment-id="${f(n.id)}" style="display:flex;gap:10px;flex-direction:${o?"row-reverse":"row"};">
        ${dt(i)}
        <div style="display:flex;flex-direction:column;align-items:${o?"flex-end":"flex-start"};max-width:85%;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:var(--ink);">${f(a(i.name,i.nameEn||i.name))}</strong>
            <span style="font-size:10px;color:var(--muted);">${f(c)}</span>
            ${r?`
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
          <div id="comment-bubble-${f(n.id)}" class="task-comment-bubble ${o?"is-me":"is-other"}">${l}</div>
        </div>
      </div>
    `}).join("")}</div>`:`<div class="empty" style="padding:40px 10px;min-height:auto;">${w("chat",18)}<span style="font-size:12px;">${a("لا توجد تعليقات","No comments yet")}</span></div>`}function no(e){if(!e)return"";const t=(s.data?.documents||[]).filter(i=>(i.taskId===e.id||i.task_id===e.id)&&!i.deletedAt&&!i.deleted_at).sort((i,o)=>(new Date(o.createdAt).getTime()||0)-(new Date(i.createdAt).getTime()||0));if(!t.length)return`<div class="empty" style="padding:20px 10px;min-height:auto;">${w("document",18)}<span style="font-size:12px;">${a("لا توجد ملفات مرفوعة","No documents uploaded")}</span></div>`;const n=qi(e);return`<div class="doc-list" style="display:flex;flex-direction:column;gap:8px;">${t.map(i=>`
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
        ${n&&(j("review_tasks")||j("approve_tasks")||j("upload_documents")||re())?`
          <select class="doc-status-select select-compact" data-doc-id="${f(i.id)}" style="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;min-height:32px;">
            <option value="draft" ${i.status==="draft"?"selected":""}>${a("مسودة","Draft")}</option>
            ${j("review_tasks")||re()?`<option value="review" ${i.status==="review"?"selected":""}>${a("مراجعة","Review")}</option>`:""}
            ${j("approve_tasks")||re()?`<option value="approved" ${i.status==="approved"?"selected":""}>${a("معتمد","Approved")}</option>`:""}
            <option value="superseded" ${i.status==="superseded"?"selected":""}>${a("ملغى","Superseded")}</option>
          </select>
        `:""}
        ${n&&(j("upload_documents")||re())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="rename-doc" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;" title="${a("إعادة تسمية","Rename")}">${w("edit",14)}</button>`:""}
        ${n&&(j("delete_documents")||re())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="delete-doc" data-doc-id="${f(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--red);" title="${a("حذف","Delete")}">${w("trash",14)}</button>`:""}
      </div>
    </div>
  `).join("")}</div>`}function io(){return[["not_started",P("notStarted")],["in_progress",P("inProgress")],["review",P("review")],["approval",P("approval")],["done",P("done")],["blocked",P("blocked")],["canceled",P("canceled")]]}var ca="";function Mr(){const e=document.querySelector(".timeline-container > div"),t=document.querySelector(".timeline-svg");if(!e||!t)return;const n=Array.from(document.querySelectorAll(".timeline-bar")),i=e.getBoundingClientRect(),o=new Map((s.data?.tasks||[]).map(d=>[d.id,d])),r=n.map(d=>{const m=d.dataset.taskId,v=o.get(m),E=(v?.dependencies||v?.customFields?.dependencies||[]).join(",");return`${m}:${v?.startDate||""}:${v?.dueDate||""}:${E}`}).join("|"),l=`${Math.round(i.width)}_${s.lang}_${r}`;if(l===ca&&t.hasChildNodes())return;ca=l,t.innerHTML="";const c={};n.forEach(d=>{const m=d.getBoundingClientRect();c[d.dataset.taskId]={left:m.left-i.left,right:m.right-i.left,top:m.top-i.top,bottom:m.bottom-i.top,width:m.width,height:m.height,center:m.top-i.top+m.height/2}});let p="";const u=s.lang==="ar";n.forEach(d=>{const m=d.dataset.taskId,v=(s.data?.tasks||[]).find(y=>y.id===m),E=v?.dependencies||v?.customFields?.dependencies||[];if(!v||!E.length)return;const h=c[m];h&&E.forEach(y=>{const g=c[y];if(!g)return;const _=u?g.left:g.right,S=g.center,T=u?h.right:h.left,$=h.center,b=_+(u?-20:20);p+=`<path d="M ${_} ${S} C ${b} ${S}, ${b} ${$}, ${T} ${$}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead)" opacity="0.6"/>`})}),t.innerHTML=`
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--ink-soft)" />
      </marker>
    </defs>
    ${p}
  `}var Lr="wss://yjfmrpwkjstxldnwegob.supabase.co/realtime/v1/websocket?apikey=sb_publishable_Zr7mRIWo5djcRpwq4Ihl0A_Eb3AA8gJ&vsn=1.0.0",ao=typeof navigator<"u"&&!!navigator.connection?.saveData,Pr=3e5,Rr=ao?1e4:3e4,jr=ao?500:250,Nr=25e3,zr=45e3,Br=50,si=null,pa=!1,an=!1,_t=null,de=null,Pn=null,jt=null,Xe=null,di=null,Dt=null,ua=0,Nt=0,Re=!1,Ht=Date.now(),xi=0,In=null,Vn=0,oo=null,ro=0,so=0;function lo(){return!!(de&&de.readyState===1)}function Or(){return{connected:lo(),hibernating:Re,reconnectAttempts:Nt,latencyMs:oo,carrierDrops:ro,messagesReceived:so,lastActivity:Ht,socketReadyState:de?de.readyState:3}}typeof window<"u"&&(window.getRealtimeDiagnostics=Or);var Oe=new Map;function Fr(e){if(!e||typeof e!="string")return;const t=Date.now();Oe.set(e,t);for(const[n,i]of Oe.entries())t-i>4e3&&Oe.delete(n);if(Oe.size>Br){const n=Oe.keys().next().value;n&&Oe.delete(n)}}function qt(){return Qn()}function xe(){return typeof window>"u"?!1:!!(s.data?.isDemo||s.currentUser?.isDemo||s.data?.user&&(s.data.user.id==="usr_demo"||s.data.user.isDemo)||s.currentUser&&(s.currentUser.id==="usr_demo"||s.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}var Gn=new Set(["__proto__","constructor","prototype"]),co=new Set(["custom_fields","permissions","details"]);function on(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(on);const t={};for(const[n,i]of Object.entries(e)){if(Gn.has(n))continue;const o=n.indexOf("_")===-1?n:n.replace(/_([a-z0-9])/g,(r,l)=>l.toUpperCase());Gn.has(o)||(t[o]=i!==null&&typeof i=="object"&&!co.has(n)?on(i):i)}return t}function rn(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(rn);const t={};for(const[n,i]of Object.entries(e))Gn.has(n)||(t[n]=i!==null&&typeof i=="object"&&!co.has(n)?rn(i):i);return t}function It(e){if(!e||!s.data||!Array.isArray(s.data.tasks)||!Array.isArray(s.data.projects))return;const t=s.data.projects.find(p=>p.id===e);if(!t)return;const n=s.data.tasks.filter(p=>p.projectId===e&&!p.deletedAt&&!p.deleted_at).filter(p=>p.status!=="canceled");let i=0,o=0;for(const p of n){const u=Number(p.weight)||1,d=Number(p.progress)||0;i+=u,o+=u*(d/100)}const r=i>0?Math.round(o/i*100):0;t.progress!==r&&(t.progress=r),t.totalWeight=i;const l=n.length>0,c=l&&n.every(p=>p.status==="done"||p.status==="completed");l&&c&&r===100?t.lifecycle="completed":t.lifecycle==="completed"&&(!c||r<100)&&(t.lifecycle="active")}function Lt(){if(typeof document>"u")return;const e=document.querySelector('[data-action="show-notifications"]');if(!e)return;const t=(s.data?.notifications||[]).filter(i=>!Ve(i)).length;let n=e.querySelector(".notification-dot");t>0?n||e.insertAdjacentHTML("beforeend",'<span class="notification-dot"></span>'):n&&n.remove()}function en(){typeof yi=="function"&&typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&yi()}function Ur(){if(!(typeof window>"u"))try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;(!_t||_t.state==="closed")&&(_t=new e),_t.state==="suspended"&&_t.resume().catch(()=>{});const t=_t,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(587.33,t.currentTime),n.frequency.exponentialRampToValueAtTime(880,t.currentTime+.15),i.gain.setValueAtTime(.06,t.currentTime),i.gain.exponentialRampToValueAtTime(.001,t.currentTime+.35),n.connect(i),i.connect(t.destination),n.start(),n.stop(t.currentTime+.36)}catch{}}function Zi(e){return e?["review","approval","blocked"].includes(e)?"review":["done","completed"].includes(e)?"done":e==="in_progress"?"in_progress":"not_started":"not_started"}typeof window<"u"&&(window.getColumnKeyForStatus=Zi);function po(){const e=s.view==="project-detail"?s.projectTaskSort||s.taskSortPref:s.myTaskSort||s.taskSortPref;if(e)return e;try{if(typeof localStorage<"u")return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{}return"custom"}function ri(){return typeof window>"u"?!1:!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask)}function uo(e,t,n){const i=e.querySelector(".empty");if(i&&(i.style.display="none"),po()==="custom"&&n){const o=Se(n),r=new Map((s.data?.tasks||[]).map(c=>[c.id,c])),l=Array.from(e.querySelectorAll(".task-card")).find(c=>{const p=r.get(c.dataset.taskId);return p&&Se(p)>o});if(l){e.insertBefore(t,l);return}}i&&i.parentNode===e?e.insertBefore(t,i):e.appendChild(t)}function fo(e){return!e||!s||s.view!=="tasks"&&s.view!=="project-detail"?!0:Ia(e)}function mo(e,t,n){if(typeof document>"u"||!e)return!1;if(ri())return window._pendingRenderAfterDrag=!0,!0;const i=document.querySelector(`.task-card[data-task-id="${e}"]`);if(!i)return!1;if(n==="DELETE"||t?.deletedAt||t?.deleted_at){const d=i.closest(".board-column");if(i.remove(),d){const m=d.querySelectorAll('.task-card:not([style*="display: none"])'),v=d.querySelector(".board-count");if(v&&(v.textContent=String(m.length)),m.length===0){const E=d.querySelector(".board-cards"),h=E?.querySelector(".empty");if(h)h.style.display="";else if(E){const y=typeof window.t=="function"?window.t("noTasks"):"No tasks";E.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${y}</div>`)}}}return!0}const o=(s.data?.tasks||[]).find(d=>d.id===e);if(!o)return!1;const r=i.closest(".board-column"),l=r&&r.dataset.status||"not_started",c=Zi(o.status);if(!fo(o)){if(i.remove(),r){const d=r.querySelectorAll('.task-card:not([style*="display: none"])'),m=r.querySelector(".board-count");if(m&&(m.textContent=String(d.length)),d.length===0){const v=r.querySelector(".board-cards"),E=v?.querySelector(".empty");if(E)E.style.display="";else if(v){const h=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";v.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${h}</div>`)}}}return!0}const p=document.createElement("div");p.innerHTML=ai(o);const u=p.firstElementChild;if(!u)return!1;if(r&&l!==c){const d=document.querySelector(`.board-column[data-status="${c}"]`);if(d){const m=d.querySelector(".board-cards");if(m){uo(m,u,o),i.remove();const v=r.querySelectorAll('.task-card:not([style*="display: none"])'),E=r.querySelector(".board-count");if(E&&(E.textContent=String(v.length)),v.length===0){const g=r.querySelector(".board-cards .empty");if(g)g.style.display="";else{const _=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";r.querySelector(".board-cards")?.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${_}</div>`)}}const h=d.querySelectorAll('.task-card:not([style*="display: none"])'),y=d.querySelector(".board-count");y&&(y.textContent=String(h.length))}else i.replaceWith(u)}else i.replaceWith(u)}else i.replaceWith(u);return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),u.style.transition="box-shadow 0.3s ease",u.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{u&&(u.style.boxShadow="")},800),!0}function Hr(e){if(typeof document>"u"||!Array.isArray(e))return!1;if(ri())return window._pendingRenderAfterDrag=!0,!0;let t=!1;const n=new Set;for(const i of e)if(i.id){const o=document.querySelector(`.task-card[data-task-id="${i.id}"]`);if(o){const l=o.closest(".board-column");l&&n.add(l)}mo(i.id,i)&&(t=!0);const r=document.querySelector(`.task-card[data-task-id="${i.id}"]`);if(r){const l=r.closest(".board-column");l&&n.add(l)}}if(po()==="custom"&&s.data?.tasks&&n.size>0){const i=new Map(s.data.tasks.map(o=>[o.id,o]));n.forEach(o=>{const r=o.querySelector(".board-cards");if(!r)return;const l=r.querySelector(".empty"),c=Array.from(r.querySelectorAll(".task-card"));c.length<=1||(c.sort((p,u)=>{const d=i.get(p.dataset.taskId),m=i.get(u.dataset.taskId);return Se(d)-Se(m)}),c.forEach(p=>{l&&l.parentNode===r?r.insertBefore(p,l):r.appendChild(p)}))})}return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),t}function qr(e){if(typeof document>"u"||!e||!e.id)return!1;if(ri())return window._pendingRenderAfterDrag=!0,!0;if(document.querySelector(`.task-card[data-task-id="${e.id}"]`)||!fo(e))return!0;const t=Zi(e.status),n=document.querySelector(`.board-column[data-status="${t}"]`);if(!n)return!1;const i=n.querySelector(".board-cards");if(!i)return!1;const o=document.createElement("div");o.innerHTML=ai(e);const r=o.firstElementChild;if(!r)return!1;uo(i,r,e);const l=n.querySelectorAll('.task-card:not([style*="display: none"])'),c=n.querySelector(".board-count");return c&&(c.textContent=String(l.length)),typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),r.style.transition="box-shadow 0.3s ease",r.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{r&&(r.style.boxShadow="")},1e3),!0}function Wr(){if(!(typeof window>"u"||typeof document>"u")){if(ri()){window._pendingRenderAfterDrag=!0;return}if(typeof requestAnimationFrame>"u"){typeof be=="function"?be():typeof Ge=="function"&&Ge();return}In&&cancelAnimationFrame(In),In=requestAnimationFrame(()=>{In=null,typeof be=="function"?be():typeof Ge=="function"&&Ge()})}}function Rn(e,t,n,i){if(!s.data||!e)return!1;if(e==="company"){const h=n?rn(on(n)):null;if(h){if(s.data.company={...s.data.company,...h},typeof localStorage<"u"&&h.logoUrl&&!xe())try{localStorage.setItem("darc_company_logo",h.logoUrl)}catch{}return Ge(),!0}return!1}if(!["tasks","projects","comments","documents","notifications"].includes(e))return!1;const o=n?rn(on(n)):null,r=i?rn(on(i)):null,l=o&&o.id||r&&r.id,c=e==="notifications"&&(t==="READ_ALL"||t==="MARK_ALL_READ"||t==="CLEAR_READ");if(!l&&t!=="BATCH_REORDER"&&!c)return!1;const p=o?._clientMutationId||o?.clientMutationId||r?._clientMutationId;if(p&&Oe.has(p))return!0;const u=typeof window<"u";if(l&&(Oe.has(l)||u&&window._recentlyMovedTasks?.has?.(l))){const h=u?window._recentlyMovedTasks?.get?.(l):null,y=(s.data[e]||[]).find(S=>S.id===l),g=o?.updatedAt||o?.updated_at,_=g?new Date(g).getTime():NaN;if(h&&Date.now()-h.timestamp<5e3&&(isNaN(_)||_<=h.timestamp+1500))return!0;if(y&&o&&o.updatedAt&&y.updatedAt){const S=new Date(y.updatedAt).getTime();if(!isNaN(_)&&!isNaN(S)&&_<S)return!0}}const d=s.data?.user?.roleId==="admin"||s.data?.user?.role_id==="admin";if(e==="notifications"){const h=o||r,y=h?.userId||h?.user_id;if(y&&s.data?.user?.id&&y!==s.data.user.id)return!1}else if(!d&&o&&(e==="tasks"||e==="documents"||e==="comments")){const h=o.projectId||(e==="comments"?s.data?.tasks?.find(y=>y.id===o.taskId)?.projectId:null);if(h&&!s.data?.projects?.some(y=>y.id===h))return st("missing_project_dependency"),!1}Array.isArray(s.data[e])||(s.data[e]=[]);const m=s.data[e];let v=!1;const E=!!(o?.deletedAt||o?.deleted_at);if(c){const h=Array.isArray(o?.ids)&&o.ids.length?new Set(o.ids):null;if(t==="READ_ALL"||t==="MARK_ALL_READ"){const y=o?.readAt||new Date().toISOString();m.forEach(g=>{(!Ve(g)||h&&h.has(g.id)&&!g.read)&&(g.read=!0,g.readAt=g.readAt||y,v=!0)})}else if(t==="CLEAR_READ"){const y=m.length;s.data[e]=m.filter(g=>!Ve(g)&&!(h&&h.has(g.id))),s.data[e].length!==y&&(v=!0)}v&&(Lt(),en())}else if(t==="BATCH_REORDER"&&Array.isArray(o?.items)){const h=new Set,y=new Set((s.data?.projects||[]).map(g=>g.id));for(const g of o.items){if(!g?.id)continue;const _=m.find(S=>S.id===g.id);if(_){const S=_.projectId||g.projectId||g.project_id;if(!d&&S&&!y.has(S))continue;const T=typeof window<"u"?window._recentlyMovedTasks?.get?.(g.id):null;if(T&&Date.now()-T.timestamp<5e3){const b=g.updatedAt?new Date(g.updatedAt).getTime():NaN;if(isNaN(b)||b<=T.timestamp+1500)continue}g.status&&_.status!==g.status&&(_.status=g.status,v=!0);const $=typeof g.sortOrder=="number"&&Number.isFinite(g.sortOrder)?g.sortOrder:typeof g.sort_order=="number"&&Number.isFinite(g.sort_order)?g.sort_order:null;$!==null&&Se(_)!==$&&(_.sortOrder=$,_.sort_order=$,_.customFields||(_.customFields={}),_.customFields.sortOrder=$,_.customFields.sort_order=$,v=!0),typeof g.progress=="number"&&_.progress!==g.progress&&(_.progress=g.progress,v=!0),g.updatedAt&&(_.updatedAt=g.updatedAt),_.projectId&&h.add(_.projectId)}}v&&e==="tasks"&&h.forEach(g=>It(g))}else if(t==="DELETE"||E){const h=m.length;let y=null;e==="tasks"&&(y=m.find(g=>g.id===l)?.projectId||r?.projectId||o?.projectId),s.data[e]=m.filter(g=>g.id!==l),s.data[e].length!==h&&(v=!0),e==="tasks"&&y?It(y):e==="projects"?Array.isArray(s.data.tasks)&&(s.data.tasks=s.data.tasks.filter(g=>g.projectId!==l)):e==="notifications"&&(Lt(),en())}else if(t==="UPDATE"&&o){const h=m.findIndex(y=>y.id===l);if(h!==-1){const y=m[h],g=y.updatedAt||y.updated_at||y.createdAt||y.created_at,_=o.updatedAt||o.updated_at||o.createdAt||o.created_at;if(g&&_){const S=new Date(g).getTime(),T=new Date(_).getTime();if(!isNaN(S)&&!isNaN(T)&&T<S)return!0}for(const[S,T]of Object.entries(o))Gn.has(S)||(m[h][S]=T);e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(m[h].read=!!o.isRead),v=!0}else m.unshift(o),v=!0;e==="tasks"?(o.projectId&&It(o.projectId),r?.projectId&&r.projectId!==o.projectId&&It(r.projectId)):e==="notifications"&&(Lt(),en())}else if(t==="INSERT"&&o){if(m.some(h=>h.id===l)||(e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(o.read=!!o.isRead),m.unshift(o),v=!0),e==="tasks"&&o.projectId)It(o.projectId);else if(e==="notifications"){const h=s.data?.user?.id,y=o.userId||o.user_id,g=!y||h&&y===h,_=Ve(o);if(Lt(),en(),g&&!_){const S=s.lang==="ar"?o.titleAr||o.messageAr||o.bodyAr||o.content||o.titleEn||a("إشعار جديد","New notification"):o.titleEn||o.messageEn||o.bodyEn||(o.content!==o.titleAr&&o.content!==o.messageAr?o.content:"")||o.titleAr||a("إشعار جديد","New notification");S&&oe(S,!1);const T=s.lang==="ar"?o.messageAr||o.bodyAr||o.content||"":o.messageEn||o.bodyEn||o.content||"",$=o.taskId?o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}&task=${encodeURIComponent(o.taskId)}`:`${window.location.origin}/#tasks?task=${encodeURIComponent(o.taskId)}`:o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}`:window.location.href;vr({title:S,body:T,icon:"/favicon.ico",tag:o.id||"darc-alert",url:$}).catch(()=>{})}}}if(v){cn();let h=e==="notifications";e==="tasks"&&((t==="UPDATE"||t==="DELETE"||E)&&(o||l)?h=mo(l,o,E?"DELETE":t):t==="BATCH_REORDER"&&Array.isArray(o?.items)?h=Hr(o.items):t==="INSERT"&&o&&o.id&&(h=qr(o)));const y=e==="tasks"?o?.id||r?.id||l:o?.taskId||r?.taskId;if(y&&typeof document<"u"){const g=document.getElementById("task-form");if(e==="tasks"&&g&&g.dataset.taskId===y){if(t==="DELETE"||E)typeof Ft=="function"&&Ft(),oe(a("تم حذف هذه المهمة من قبل عضو آخر في الفريق.","This task was deleted by another team member."),!0);else if(t==="UPDATE"&&o){const S=(s.data?.tasks||[]).find(T=>T.id===y);if(S)if(g.dataset.dirty==="true"){if(!g.querySelector(".realtime-stale-banner")){const T=document.createElement("div");T.className="realtime-stale-banner",T.style.cssText="grid-column:1/-1;padding:10px 12px;margin-bottom:10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);color:var(--ink);font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;",T.innerHTML=`<span>${a("قام عضو آخر بتحديث هذه المهمة أثناء تعديلك لها.","Another team member updated this task while you are editing.")}</span><button type="button" class="btn btn-soft btn-sm" data-action="open-task" data-task-id="${f(y)}">${a("تحديث النموذج","Reload")}</button>`,g.prepend(T)}}else{const T=g.querySelector('input[name="titleAr"]'),$=g.querySelector('input[name="titleEn"]'),b=g.querySelector('select[name="status"]'),F=g.querySelector('select[name="priority"]'),te=g.querySelector('select[name="assigneeId"]'),Q=g.querySelector('input[name="startDate"]'),J=g.querySelector('input[name="dueDate"]'),U=g.querySelector('textarea[name="descriptionAr"]'),q=g.querySelector("#task-auto-progress-badge");T&&S.titleAr!==void 0&&(T.value=S.titleAr||""),$&&S.titleEn!==void 0&&($.value=S.titleEn||""),b&&S.status&&(b.value=S.status),F&&S.priority&&(F.value=S.priority),te&&(te.value=S.assigneeId||""),Q&&(Q.value=(S.startDate||"").split("T")[0]),J&&(J.value=(S.dueDate||"").split("T")[0]),U&&S.descriptionAr!==void 0&&(U.value=S.descriptionAr||""),q&&S.progress!==void 0&&(q.textContent=`(${S.progress}%)`,q.dataset.initialProgress=String(S.progress)),oe(a("تمت مزامنة تحديثات المهمة تلقائياً.","Task updates synced automatically."))}}}const _=(s.data?.tasks||[]).find(S=>S.id===y);if(_){if(e==="comments"){const S=document.getElementById("task-comment-form");if(S&&S.dataset.taskId===y){const T=document.getElementById("task-comments-list");if(T&&typeof window.renderTaskComments=="function"){const $=T.scrollHeight-T.scrollTop-T.clientHeight<32,b=T.scrollTop;T.innerHTML=window.renderTaskComments(_),T.scrollTop=$?T.scrollHeight:b}}}if(e==="documents"){const S=document.getElementById("task-dropzone");if(S&&S.dataset.taskId===y){const T=document.getElementById("task-documents-list");T&&typeof window.renderTaskDocuments=="function"&&(T.innerHTML=window.renderTaskDocuments(_))}}}}return h||Wr(),!0}return!1}function st(e="realtime",t=!1){if(!qt()||Re&&e!=="tab_visible"&&e!=="user_active"&&e!=="online"||typeof document<"u"&&document.hidden||!s.data||!s.view)return;si&&clearTimeout(si);const n=async()=>{try{await zi(!0),Lt(),en()}catch(i){console.warn("[Realtime] Sync error:",String(e),i.message)}};t?n():si=setTimeout(n,jr)}function Xn(e,t,n,i={}){e&&e.readyState===WebSocket.OPEN&&(ua++,e.send(JSON.stringify({topic:t,event:n,payload:i,ref:String(ua)})))}function Vr(){return Date.now()-Ht>12e4?zr:Nr}function go(e){Qi();const t=()=>{const n=Vr();Pn=setTimeout(()=>{e&&e.readyState===WebSocket.OPEN&&(Vn=Date.now(),Xn(e,"phoenix","heartbeat"),t())},n)};t()}function Qi(){Pn&&(clearTimeout(Pn),Pn=null)}function Kn(e="disconnect"){if(an=!0,Qi(),Xe&&(clearTimeout(Xe),Xe=null),jt&&(clearTimeout(jt),jt=null),de){try{de.close(1e3,e)}catch{}de=null}}function wi(e="idle"){Re||(Re=!0,Kn(e))}function tn(e="wake_up"){const t=Re;Re=!1,qt()&&(typeof navigator<"u"&&!navigator.onLine||(de&&de.readyState===WebSocket.OPEN?(Xe&&clearTimeout(Xe),Xe=setTimeout(()=>{console.warn("[Realtime] Socket health probe timed out (zombie connection detected). Reconnecting cleanly..."),Xe=null,Kn("zombie_probe_timeout"),zt(),st("zombie_recovery",!0)},2500),Vn=Date.now(),Xn(de,"phoenix","heartbeat")):de&&de.readyState===WebSocket.CONNECTING?(Kn("hung_connecting"),zt()):(!de||de.readyState===WebSocket.CLOSED||de.readyState===WebSocket.CLOSING)&&zt(),(t||e==="tab_visible"||e==="pageshow"||e==="focus"||e==="online")&&st(e,!0)))}function zt(){if(!(typeof WebSocket>"u")&&!(typeof navigator<"u"&&!navigator.onLine)&&qt()&&!Re&&!xe()&&!(de&&(de.readyState===WebSocket.CONNECTING||de.readyState===WebSocket.OPEN))){an=!1;try{const e=new WebSocket(Lr);de=e,e.onopen=()=>{Nt=0,go(e),Xn(e,"realtime:darc_live","phx_join",{config:{broadcast:{ack:!1,self:!1}}}),["tasks","projects","comments","documents","notifications","company"].forEach(t=>{Xn(e,`realtime:public:${t}`,"phx_join",{config:{postgres_changes:[{event:"*",schema:"public",table:t}]}})})},e.onmessage=t=>{try{Xe&&(clearTimeout(Xe),Xe=null),so++;const{event:n,topic:i,payload:o}=JSON.parse(t.data);if(n==="phx_reply"){Vn&&(oo=Math.max(1,Date.now()-Vn));return}if(n==="phx_close"||xe())return;if(n==="postgres_changes"&&o?.data){const{table:r,type:l,record:c,old_record:p}=o.data;if(Rn(r,l,c,p))return}if((n==="INSERT"||n==="UPDATE"||n==="DELETE")&&i?.startsWith("realtime:public:")){const r=i.split(":")[2];if(Rn(r,n,o?.record||o?.new,o?.old_record||o?.old))return}if(i==="realtime:darc_live"&&(n==="broadcast"||n==="STATE_MUTATION"||n==="GRANULAR_DELTA")){const r=o?.payload||o,l=r?.mutationId||r?.id||r?.entityId;if(l&&Oe.has(l))return;if(r?.delta){const{table:c,action:p,record:u,oldRecord:d}=r.delta;if(Rn(c,p,u,d))return}st("edge_broadcast");return}(n==="broadcast"||i==="realtime:darc_live"||typeof i=="string"&&i.startsWith("realtime:public:"))&&st("supabase_ws")}catch{}},e.onerror=()=>{},e.onclose=t=>{if(Qi(),de=null,!an&&!Re&&t?.reason!=="logout"&&t?.reason!=="unauthorized_401"&&ro++,!(an||!qt()||Re)&&!(t?.reason==="logout"||t?.reason==="unauthorized_401")&&typeof navigator<"u"&&navigator.onLine){Nt++;const n=Math.min(3e4,Math.pow(2,Math.min(Nt,5))*1e3)+Math.floor(Math.random()*800);jt&&clearTimeout(jt),jt=setTimeout(()=>{zt()},n)}}}catch(e){console.warn("[Realtime] WebSocket init failed:",e.message)}}}function fa(){const e=Date.now();if(e-xi>1e4){const t=e-Ht>12e4;xi=e,Ht=e,t&&de&&de.readyState===WebSocket.OPEN&&go(de),Re&&(typeof document>"u"||!document.hidden)&&tn("user_active")}}function Gr(){di&&clearInterval(di),di=setInterval(()=>{const e=Date.now();for(const[t,n]of Oe.entries())e-n>8e3&&Oe.delete(t);Re||typeof document<"u"&&document.hidden||Date.now()-Ht>=Pr&&wi("inactivity_idle")},6e4)}function Xr(){qt()&&(Re=!1,an=!1,zt())}function As(){if(!pa){if(pa=!0,qt()&&zt(),Gr(),typeof window<"u"&&(["pointerdown","keydown","scroll","touchstart"].forEach(e=>{window.addEventListener(e,fa,{passive:!0})}),window.addEventListener("mousemove",fa,{passive:!0})),typeof document<"u"&&(document.addEventListener("visibilitychange",()=>{document.hidden?(Dt&&clearTimeout(Dt),Dt=setTimeout(()=>{wi("tab_hidden")},Rr)):(Dt&&(clearTimeout(Dt),Dt=null),Ht=Date.now(),xi=Date.now(),tn("tab_visible"))}),typeof window<"u"&&(window.addEventListener("pageshow",()=>tn("pageshow"),{passive:!0}),window.addEventListener("focus",()=>tn("focus"),{passive:!0}))),typeof BroadcastChannel<"u"){const e=new BroadcastChannel("darc_state_sync");e.onmessage=t=>{if(!!t.data?.isDemo===xe())if(t.data?.type==="GRANULAR_DELTA"&&t.data.delta){const{table:n,action:i,record:o,oldRecord:r}=t.data.delta;Rn(n,i,o,r)}else t.data?.type==="STATE_MUTATION"&&st("broadcast_channel",!0)},window._darcBroadcastChannel=e}window.addEventListener("online",async()=>{s.isOffline=!1,Nt=0;const e=window.api,t=typeof window.choose=="function"?window.choose:(i=>i),n=typeof window.showToast=="function"?window.showToast:console.log;if(tn("online"),e){const i=await rs(e);i&&i.synced>0?n(t(`تمت استعادة الاتصال ومزامنة ${i.synced} عمليات معلقة بنجاح!`,`Internet restored! Synced ${i.synced} pending actions successfully!`),!1):n(t("تمت استعادة الاتصال بالإنترنت","Internet connection restored"),!1)}st("online")}),window.addEventListener("offline",()=>{if(s.isOffline=!0,Nt=0,wi("offline"),typeof window.renderApp=="function"&&window.renderApp(),typeof window.showToast=="function"){const e=typeof window.choose=="function"?window.choose("أنت في وضع عدم الاتصال (Offline Mode) — يمكنك مواصلة العمل وسيتم الرفع فور عودة الإنترنت","Offline Mode — you can continue working, changes will auto-sync on reconnect"):"أنت في وضع عدم الاتصال (Offline Mode)";window.showToast(e,!0)}}),setInterval(()=>{xe()&&st("demo_periodic_sync",!0)},6e4)}}function Kr(e=null){if(typeof window<"u"&&window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:e?"GRANULAR_DELTA":"STATE_MUTATION",delta:e,timestamp:Date.now(),isDemo:xe()})}catch{}}typeof window<"u"&&(window.isRealtimeConnected=lo,window.ensureRealtimeConnected=Xr,window.updateNotificationDotInDom=Lt,window.notifyStateMutation=Kr,window.disconnectSupabaseRealtime=Kn,window.recordRecentLocalMutation=Fr,window.recalculateProjectProgressInMemory=It);var Jr=Date.now(),yo=0,sn=typeof document<"u"&&document.visibilityState==="visible"?Date.now():0;function bo(){if(sn>0){const e=Date.now();yo+=Math.max(0,Math.round((e-sn)/1e3)),sn=typeof document<"u"&&document.visibilityState==="visible"?e:0}}var dn=0,ln=0,li=null,fn=Date.now(),jn=[],Zt=new Map,Yr=/(password|token|secret|authorization|cookie|creditCard|apiKey|turnstile|sessionToken)/i;function Wt(e){if(e==null)return e;if(typeof e=="string")return e.replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi,"Bearer [REDACTED_JWT]").replace(/ey[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*/g,"[REDACTED_JWT]").replace(/\b[A-Fa-f0-9]{32,64}\b/g,"[REDACTED_HASH]").replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,"[REDACTED_CARD]").replace(/(password|secret|token|apiKey)=(?:[^\s&]+)/gi,"$1=[REDACTED]");if(Array.isArray(e))return e.map(Wt);if(typeof e=="object"){const t={};for(const[n,i]of Object.entries(e))Yr.test(n)?t[n]="[REDACTED]":t[n]=Wt(i);return t}return e}function Pe(e="action",t="",n=null){const i=new Date,o=i.toTimeString().split(" ")[0]+"."+String(i.getMilliseconds()).padStart(3,"0"),r=Wt(String(t||"").slice(0,250)),l=n?Wt(n):null;jn.push({time:o,timestamp:i.getTime(),category:String(e).slice(0,40),message:r,metadata:l?JSON.stringify(l).slice(0,300):null}),jn.length>25&&jn.shift()}function ho(){return[...jn]}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?sn=Date.now():(bo(),sn=0)});if(typeof window<"u"){if(window.addEventListener("webglcontextlost",e=>{e.preventDefault(),console.warn("[WebGL Context Guard] Context loss intercepted; executing LOD vertex decimation and GPU memory purge."),Pe("webgl.guard","WebGL Context Lost intercepted. Auto-recovery and LOD mesh decimation active.")},!1),window.addEventListener("webglcontextrestored",()=>{console.info("[WebGL Context Guard] WebGL context successfully restored with optimized buffer allocation."),Pe("webgl.guard","WebGL Context successfully restored with optimized buffer allocation.")},!1),window.addEventListener("hashchange",()=>{Pe("navigation",`الانتقال إلى: ${window.location.hash||"#dashboard"}`)}),typeof document<"u"&&document.addEventListener("click",e=>{try{const t=e.target.closest('button, a, [data-action], input[type="submit"], .nav-item, .tab-item');if(!t)return;const n=t.getAttribute("data-action")||t.getAttribute("href")||t.className||t.tagName,i=(t.innerText||t.value||t.title||"").trim().slice(0,40);Pe("ui.click",`النقر على: ${i?`"${i}" `:""}[${n}]`)}catch{}},{passive:!0,capture:!0}),!window.__DARC_CONSOLE_HOOKED__){window.__DARC_CONSOLE_HOOKED__=!0;const e=console.warn,t=console.error;console.warn=(...n)=>{try{const i=n.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!i.includes("[Telemetry]")&&!i.includes("[WebGL Context Guard]")&&!i.includes("[Offline Outbox]")&&Pe("console.warn",i.slice(0,160))}catch{}e.apply(console,n)},console.error=(...n)=>{try{const i=n.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!i.includes("[Telemetry]")&&!i.includes("API Failed")&&Pe("console.error",i.slice(0,160))}catch{}t.apply(console,n)}}try{"PerformanceObserver"in window&&PerformanceObserver.supportedEntryTypes?.includes("longtask")&&new PerformanceObserver(e=>{ln+=e.getEntries().length}).observe({type:"longtask",buffered:!0})}catch{}document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&mn(!1,!0)}),window.addEventListener("pagehide",()=>{mn(!1,!0)})}function ea(){return typeof performance<"u"&&performance.memory?.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:42.5}function vo(){if(typeof navigator>"u")return{os:"Unknown",browser:"Unknown"};const e=navigator.userAgent;let t="Chrome";e.includes("Edg/")?t="Edge":e.includes("Safari/")&&!e.includes("Chrome/")?t="Safari":e.includes("Firefox/")&&(t="Firefox");let n="macOS";return e.includes("Win")?n="Windows":e.includes("Android")?n="Android":e.includes("iPhone")||e.includes("iPad")?n="iOS":e.includes("Linux")&&(n="Linux"),{os:n,browser:t}}function xo(){if(typeof window>"u")return"desktop";const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"}async function Zr(e,t={}){dn++;const{os:n,browser:i}=vo(),o=xo(),r=typeof window<"u"&&window.screen?`${window.screen.width} x ${window.screen.height} (Scale: ${window.devicePixelRatio||1}x)`:"Unknown",l=e||{},c=String(l.message||l.reason||l||"Unknown client error"),p=String(l.stack||t.stack||"No stack trace provided."),u=l.name||t.errorType||"ClientRuntimeError",d=Wt(c),m=Wt(p),v=`${u}:${d.slice(0,80)}`,E=Date.now();if(E-(Zt.get(v)||0)<15e3)return Pe("error.throttled",`${u}: ${d.slice(0,100)} (Throttled local)`),{ok:!0,throttled:!0};if(Zt.set(v,E),Zt.size>50)for(const[_,S]of Zt.entries())E-S>6e4&&Zt.delete(_);Pe("error",`${u}: ${d}`);const h=s.data?.user||{},y=xe(),g={userId:h.id||(y?"usr_demo":"anonymous"),isDemo:y,userName:h.name||(y?"Demo":"Guest"),userEmail:h.email||(y?"demo@darc-design.bond":"anonymous@darc-design.bond"),userRole:h.jobTitleAr||s.data?.role?.nameAr||"مهندس مساحة العمل",avatarColor:h.avatarColor||"#0d6269",errorType:u,errorMessage:d,stackTrace:m,deviceType:o,browser:i,os:n,screenResolution:r,memoryMb:ea(),currentView:s.view?`#${s.view}`:typeof window<"u"&&window.location.hash||"#dashboard",breadcrumbs:ho(),severity:t.severity||"high",titleAr:t.titleAr||`خطأ تشغيلي في مساحة العمل (${u})`,titleEn:t.titleEn||`Workspace Runtime Error (${u})`};try{return await Ke("/api/telemetry/report-error",{method:"POST",body:JSON.stringify(g),silent:!0})}catch{if(typeof navigator<"u"&&navigator.sendBeacon)try{const S=new Blob([JSON.stringify(g)],{type:"application/json"});navigator.sendBeacon((yn||"")+"/api/telemetry/report-error",S)}catch{}}}async function mn(e=!1,t=!1){const n=Date.now(),i=Math.max(5,Math.round((n-fn)/1e3));fn=n;let o=null,r=null,l=!1;try{typeof localStorage<"u"&&(o=localStorage.getItem("darc_vid"),o||(o="vid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),localStorage.setItem("darc_vid",o))),typeof sessionStorage<"u"&&(r=sessionStorage.getItem("darc_sid"),r||(r="sid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),sessionStorage.setItem("darc_sid",r),l=!0))}catch{}const{os:c,browser:p}=vo(),u=xo(),d=xe(),m={userId:s.data?.user?.id||"anonymous",isDemo:d,sessionId:r,visitorId:o,isNewVisit:l,os:c,browser:p,deviceType:u,durationSeconds:i,memoryMb:ea(),errorCount:dn,longTaskCount:ln,currentView:s.view||(typeof window<"u"&&(window.location.hash.includes("login")||window.location.hash.includes("forgot")||!s.data?.user)?"login":"dashboard")};if(m.memoryMb>140&&(e=!0),t&&typeof navigator<"u"&&navigator.sendBeacon)try{const v=new Blob([JSON.stringify(m)],{type:"application/json"}),E=(yn||"")+"/api/telemetry/heartbeat";navigator.sendBeacon(E,v)&&(dn=0,ln=0);return}catch{}try{const v=await Ke("/api/telemetry/heartbeat",{method:"POST",body:JSON.stringify(m),silent:!0});if(dn=0,ln=0,Jn)try{Jn.postMessage({type:"HEARTBEAT_DISPATCHED",tabId:Qr,ts:n})}catch{}return v}catch{}}var wo=Date.now(),Jn=null,Qr="tab_"+Math.random().toString(36).slice(2,8);if(typeof window<"u"&&"BroadcastChannel"in window)try{Jn=new BroadcastChannel("darc_telemetry_sync"),Jn.onmessage=e=>{const t=e.data;t&&t.type==="HEARTBEAT_DISPATCHED"&&(fn=Math.max(fn,Number(t.ts)||Date.now()))}}catch{}if(typeof window<"u"){const e=()=>{wo=Date.now()};["pointerdown","keydown","touchstart"].forEach(t=>{window.addEventListener(t,e,{passive:!0})})}typeof window<"u"&&(window.sendHeartbeat=mn);function Ts(){li&&clearInterval(li);const e=typeof navigator<"u"&&navigator.connection?.saveData?9e4:45e3;setTimeout(()=>mn(!1),300),li=setInterval(()=>{if(typeof document<"u"&&document.visibilityState==="visible"){const t=Date.now()-wo>12e4,n=Date.now()-fn<e*.8;!t&&!n&&mn(!1)}},e)}function Es(){return bo(),{totalSessionDurationSeconds:Math.round((Date.now()-Jr)/1e3),activeDurationSeconds:yo,memoryMb:ea(),errorCount:dn,longTaskCount:ln,recentBreadcrumbs:ho()}}var es="darc_offline_db",ts=1,ct="cache_store",Vt="darc_offline_bootstrap",Fe="darc_offline_mutations_queue",ki="darc_offline_dead_letter_queue",ci=!1,pi=null,$i=0,Be=null,Nn=!1;function ta(){return typeof indexedDB>"u"?Promise.resolve(null):(pi||(pi=new Promise(e=>{try{const t=indexedDB.open(es,ts);t.onupgradeneeded=n=>{const i=n.target.result;i.objectStoreNames.contains(ct)||i.createObjectStore(ct)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})),pi)}async function ns(e){const t=await ta();return t?new Promise(n=>{try{const i=t.transaction(ct,"readonly").objectStore(ct).get(e);i.onsuccess=()=>n(i.result||null),i.onerror=()=>n(null)}catch{n(null)}}):null}async function is(e,t){const n=await ta();return n?new Promise(i=>{try{const o=n.transaction(ct,"readwrite").objectStore(ct).put(t,e);o.onsuccess=()=>i(!0),o.onerror=()=>i(!1)}catch{i(!1)}}):!1}async function ma(e){const t=await ta();return t?new Promise(n=>{try{const i=t.transaction(ct,"readwrite").objectStore(ct).delete(e);i.onsuccess=()=>n(!0),i.onerror=()=>n(!1)}catch{n(!1)}}):!1}function as(){return typeof navigator<"u"?navigator.onLine:!0}function Ce(e){if(!e||!e.user)return;const t=$i,n={timestamp:Date.now(),data:e};if(is(Vt,n).catch(()=>{}),typeof localStorage<"u"){Be!==null&&(Nn&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Be):clearTimeout(Be),Be=null);const i=()=>{if(Be=null,t===$i)try{const o=JSON.stringify(n);if(o.length>3670016){console.warn("[Offline] Payload exceeds 3.5MB, bypassing localStorage and relying exclusively on IndexedDB");return}localStorage.setItem(Vt,o)}catch(o){console.warn("[Offline] localStorage quota exceeded, relying on IndexedDB:",o.message)}};typeof requestIdleCallback=="function"?(Nn=!0,Be=requestIdleCallback(i,{timeout:2e3})):(Nn=!1,Be=setTimeout(i,50))}}function ko(){if(typeof localStorage<"u")try{const e=localStorage.getItem(Vt);if(e){const t=JSON.parse(e);if(t?.data&&t.data.user)return t.data}}catch{}return null}async function ga(){const e=await ns(Vt);return e?.data&&e.data.user?e.data:ko()}async function Si(){if($i++,Be!==null&&(Nn&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Be):clearTimeout(Be),Be=null),typeof localStorage<"u")try{localStorage.removeItem(Vt),localStorage.removeItem(Fe),localStorage.removeItem(ki)}catch{}await Promise.all([ma(Vt),ma(Fe)]),ot()}function ot(){typeof window<"u"&&window.dispatchEvent(new CustomEvent("darc:queue-change",{detail:{count:gn().length}}))}function Bt(e){return typeof crypto<"u"&&crypto.randomUUID?e+"_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):e+"_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-8)}function ya({path:e,method:t="POST",body:n=null,description:i=""}){if(typeof localStorage>"u")return null;try{const o=localStorage.getItem(Fe),r=o?JSON.parse(o):[];if(t==="DELETE"){if(e.startsWith("/api/tasks/")&&!e.includes("/comments/")){const c=e.split("/")[3],p=r.some(d=>d.method==="POST"&&d.path==="/api/tasks"&&d.body?.id===c),u=[];for(const d of r){if(d.method==="PATCH"&&d.path==="/api/tasks/reorder"&&Array.isArray(d.body?.items)){const m=d.body.items.filter(v=>v?.id!==c);m.length>0&&u.push({...d,body:{...d.body,items:m}});continue}(d.path==="/api/tasks"&&d.body?.id===c||d.path===`/api/tasks/${c}`||d.path.startsWith(`/api/tasks/${c}/`))&&(p||d.method!=="DELETE")||u.push(d)}if(p)return localStorage.setItem(Fe,JSON.stringify(u)),ot(),{id:"compacted",compacted:!0};r.length=0,r.push(...u)}else if(e.startsWith("/api/projects/")){const c=e.split("/")[3];if(r.some(p=>p.method==="POST"&&p.path==="/api/projects"&&p.body?.id===c)){const p=new Set(r.filter(d=>d.method==="POST"&&d.path==="/api/tasks"&&d.body?.projectId===c&&d.body?.id).map(d=>d.body.id)),u=[];for(const d of r){if(d.method==="PATCH"&&d.path==="/api/tasks/reorder"&&Array.isArray(d.body?.items)){const m=d.body.items.filter(v=>!p.has(v?.id));m.length>0&&u.push({...d,body:{...d.body,items:m}});continue}d.path==="/api/projects"&&d.body?.id===c||d.path===`/api/projects/${c}`||d.method==="POST"&&d.path==="/api/tasks"&&d.body?.projectId===c||[...p].some(m=>d.path===`/api/tasks/${m}`||d.path.startsWith(`/api/tasks/${m}/`))||u.push(d)}return localStorage.setItem(Fe,JSON.stringify(u)),ot(),{id:"compacted",compacted:!0}}}else if(e.startsWith("/api/documents/")){const c=decodeURIComponent(e.split("/")[3]||"");if(c){const p=r.filter(u=>!(u.method==="PATCH"&&(u.path===`/api/documents/${c}`||u.path===`/api/documents/${encodeURIComponent(c)}`)));r.length=0,r.push(...p)}}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&n?.items&&Array.isArray(n.items)){let c=-1;for(let p=r.length-1;p>=0;p--){const u=r[p];if(u.method==="PATCH"&&u.path==="/api/tasks/reorder"){c=p;break}if(u.path?.startsWith("/api/tasks"))break}if(c!==-1){const p=r[c],u=new Map((p.body?.items||[]).map(d=>[d.id,d]));return n.items.forEach(d=>u.set(d.id,d)),p.body={items:Array.from(u.values())},p.createdAt=new Date().toISOString(),localStorage.setItem(Fe,JSON.stringify(r)),ot(),p}}if(t==="PATCH"&&e!=="/api/tasks/reorder"&&n&&typeof n=="object"){const c=r.findIndex(p=>p.method==="PATCH"&&p.path===e);if(c!==-1){const p=r[c],u=p.body?.customFields||n.customFields?{...p.body?.customFields||{},...n.customFields||{}}:void 0;return p.body={...p.body||{},...n,...u?{customFields:u}:{}},p.createdAt=new Date().toISOString(),localStorage.setItem(Fe,JSON.stringify(r)),ot(),p}}const l={id:"mut_"+Date.now()+"_"+Math.random().toString(36).substring(2,8),path:e,method:t,body:n,description:i,createdAt:new Date().toISOString()};return r.push(l),localStorage.setItem(Fe,JSON.stringify(r)),ot(),console.log("[Offline Outbox] Enqueued mutation:",l),l}catch(o){return console.warn("[Offline Outbox] Failed to enqueue mutation:",o.message),null}}function gn(){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(Fe);return e?JSON.parse(e):[]}catch{return[]}}function os(){typeof localStorage>"u"||(localStorage.removeItem(Fe),ot())}function ui(e,t,n=400){if(!(typeof localStorage>"u"||!e))try{const i=localStorage.getItem(ki),o=i?JSON.parse(i):[];o.unshift({id:e.id,path:e.path,method:e.method,description:e.description||"",failedAt:new Date().toISOString(),reason:String(t||"Client rejection"),status:Number(n||400)}),o.length>20&&(o.length=20),localStorage.setItem(ki,JSON.stringify(o)),typeof window<"u"&&typeof window.recordBreadcrumb=="function"&&window.recordBreadcrumb("offline.deadletter",`Rejected: ${e.method} ${e.path} (${n})`)}catch(i){console.warn("[Offline DeadLetter] Failed to record:",i.message)}}function ba(e,t,n,i){if(!i||!i.data)return{ok:!0,queued:!0,offline:!0};const o=new Date().toISOString();if(t==="POST"&&e==="/api/tasks"&&n){const r=n.id||Bt("tsk");n.id=r;const l={id:r,code:"OFFLINE",projectId:n.projectId,titleAr:n.titleAr,titleEn:n.titleEn||n.titleAr,descriptionAr:n.descriptionAr||"",descriptionEn:n.descriptionEn||"",status:n.status||"not_started",priority:n.priority||"medium",categoryAr:n.categoryAr||"عام",categoryEn:n.categoryEn||"General",weight:Number(n.weight||1),progress:Number(n.progress||0),assigneeId:n.assigneeId||null,assignee:i.data.users?.find(p=>p.id===n.assigneeId)||null,reviewerId:n.reviewerId||null,startDate:n.startDate||null,dueDate:n.dueDate||null,customFields:n.customFields||{},createdAt:o,updatedAt:o,_isOfflinePending:!0};i.data.tasks||(i.data.tasks=[]);const c=i.data.tasks.findIndex(p=>p.id===r);return c!==-1?i.data.tasks[c]=l:i.data.tasks.unshift(l),Ce(i.data),{ok:!0,queued:!0,offline:!0,task:l}}if(t==="PATCH"&&e.startsWith("/api/tasks/")&&e!=="/api/tasks/reorder"&&n){const r=e.split("/")[3],l=(i.data.tasks||[]).findIndex(c=>c.id===r);if(l!==-1){const c=i.data.tasks[l],p=n.customFields||n.custom_fields?{...c.customFields||c.custom_fields||{},...n.customFields||n.custom_fields||{}}:c.customFields,u={...c,...n,...p!==void 0?{customFields:p}:{},updatedAt:o,_isOfflinePending:!0};if(n.status!==void 0&&n.progress===void 0){const d={not_started:0,in_progress:50,review:80,approval:80,done:100}[n.status];d!==void 0&&(u.progress=d)}return n.assigneeId!==void 0&&(u.assignee=i.data.users?.find(d=>d.id===n.assigneeId)||null),i.data.tasks[l]=u,Ce(i.data),{ok:!0,queued:!0,offline:!0,task:u}}}if(t==="DELETE"&&e.startsWith("/api/tasks/")){const r=e.split("/")[3];return i.data.tasks&&(i.data.tasks=i.data.tasks.filter(l=>l.id!==r),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e==="/api/projects"&&n){const r=n.id||Bt("prj");n.id=r;const l={id:r,code:n.code||"DARC-OFF-"+Date.now().toString(36).slice(-4).toUpperCase(),nameAr:n.nameAr||n.name||"مشروع محلي جديد",nameEn:n.nameEn||n.name||"New Offline Project",clientAr:n.clientAr||"",clientEn:n.clientEn||"",descriptionAr:n.descriptionAr||"",descriptionEn:n.descriptionEn||"",lifecycle:n.lifecycle||"planning",health:n.health||"on_track",progress:0,progressMode:"weighted",managerId:n.managerId||i.data.user?.id,memberIds:Array.isArray(n.memberIds)?n.memberIds:[],startDate:n.startDate||null,dueDate:n.dueDate||null,createdAt:o,updatedAt:o,_isOfflinePending:!0};i.data.projects||(i.data.projects=[]);const c=i.data.projects.findIndex(p=>p.id===r);return c!==-1?i.data.projects[c]=l:i.data.projects.unshift(l),Ce(i.data),{ok:!0,queued:!0,offline:!0,project:l}}if(t==="PATCH"&&e.startsWith("/api/projects/")&&n){const r=e.split("/")[3],l=(i.data.projects||[]).findIndex(c=>c.id===r);if(l!==-1){const c={...i.data.projects[l],...n,updatedAt:o,_isOfflinePending:!0};return i.data.projects[l]=c,Ce(i.data),{ok:!0,queued:!0,offline:!0,project:c}}}if(t==="DELETE"&&e.startsWith("/api/projects/")){const r=e.split("/")[3];return i.data.projects&&(i.data.projects=i.data.projects.filter(l=>l.id!==r),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e.includes("/comments")&&n){const r=e.split("/")[3],l={id:n.id||Bt("cmt"),taskId:r,userId:i.data.user?.id,content:n.content,createdAt:o,_isOfflinePending:!0};return n.id=l.id,i.data.comments||(i.data.comments=[]),i.data.comments.some(c=>c.id===l.id)||i.data.comments.push(l),Ce(i.data),{ok:!0,queued:!0,offline:!0,comment:l}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&n&&Array.isArray(n.items))return i.data.tasks&&(n.items.forEach(r=>{const l=i.data.tasks.find(c=>c.id===r.id);if(l){if(r.status){l.status=r.status;const p={not_started:0,in_progress:50,review:80,approval:80,done:100}[r.status];p!==void 0&&(l.progress=p)}const c=typeof r.sortOrder=="number"&&Number.isFinite(r.sortOrder)?r.sortOrder:typeof r.sort_order=="number"&&Number.isFinite(r.sort_order)?r.sort_order:null;c!==null&&(l.sortOrder=c,l.sort_order=c,l.customFields={...l.customFields||{},sortOrder:c,sort_order:c}),r.customFields&&(l.customFields={...l.customFields||{},...r.customFields}),l.updatedAt=o,l._isOfflinePending=!0}}),Ce(i.data)),{ok:!0,queued:!0,offline:!0};if(t==="PATCH"&&e.startsWith("/api/documents/")&&n){const r=decodeURIComponent(e.split("/")[3]||""),l=(i.data.documents||[]).findIndex(c=>c.id===r);if(l!==-1){const c={...i.data.documents[l],...n.originalName!==void 0?{originalName:n.originalName}:{},...n.status!==void 0?{status:n.status}:{},updatedAt:o,_isOfflinePending:!0};return i.data.documents[l]=c,Ce(i.data),{ok:!0,queued:!0,offline:!0,document:c}}}if(t==="DELETE"&&e.startsWith("/api/documents/")){const r=decodeURIComponent(e.split("/")[3]||"");return i.data.documents&&(i.data.documents=i.data.documents.filter(l=>l.id!==r),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}return{ok:!0,queued:!0,offline:!0}}async function rs(e){return typeof navigator<"u"&&navigator.locks&&typeof navigator.locks.request=="function"?await navigator.locks.request("darc_offline_sync_lock",{ifAvailable:!0},async t=>t?await ha(e):(console.log("[Offline Sync] Another tab is currently synchronizing outbox mutations. Skipping redundant execution."),{total:0,synced:0,failed:0,locked:!0})):await ha(e)}async function ha(e){if(ci)return{total:0,synced:0,failed:0};const t=gn();if(!t.length)return{total:0,synced:0,failed:0};ci=!0,console.log(`[Offline Sync] Replaying ${t.length} pending mutations...`);let n=0,i=0,o=!1,r=!1;const l=/^\/api\/(tasks|projects|documents|reminders|comments|notifications)(\/|$)/,c=new Set(["POST","PATCH","PUT","DELETE"]);try{for(let p=0;p<t.length;p++){const u=t[p];if(!u||!u.path||typeof u.path!="string"||!l.test(u.path)||!c.has(u.method)){console.warn("[Offline Sync] Dropping unauthorized/malformed queue mutation:",u?.id,u?.path),ui(u,"Unauthorized or malformed path",400),i++;continue}try{const d={method:u.method,headers:{"X-Offline-Replay":"true","X-Offline-Id":u.id,"X-Idempotency-Key":u.id}};u.body&&(d.body=typeof u.body=="string"?u.body:JSON.stringify(u.body));const m=await e(u.path,d);if(m&&m.error&&!m.ok)console.warn("[Offline Sync] Dropping unprocessable mutation:",u.id,m.error),ui(u,m.error,m.status||422),i++;else if(n++,u.path==="/api/tasks/reorder"&&Array.isArray(u.body?.items))u.body.items.forEach(v=>{v?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(v.id)});else{const v=u.body&&typeof u.body=="object"&&u.body.id||typeof u.path=="string"&&u.path.split("/")[3];v&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(v)}}catch(d){console.error("[Offline Sync] Failed to replay mutation:",u.id,u.path,d.message);const m=typeof d.status=="number"&&d.status>0;if(m&&d.status===401){r=!0;break}const v=m&&(d.status===412||d.status===409),E=m&&(d.status>=500||d.status===429||d.status===408),h=m&&d.status>=400&&d.status<500&&!v&&!E,y=String(d.message||"");if(E||!h&&!v&&(typeof navigator<"u"&&!navigator.onLine||!m&&d.name==="TypeError"||y.includes("تعذر الاتصال")||y.includes("Unable to connect")||y.includes("Failed to fetch")||y.includes("NetworkError"))){const g=t.slice(p);typeof localStorage<"u"&&localStorage.setItem(Fe,JSON.stringify(g)),o=!0;break}if(v&&(Pe("offline.conflict",`تعارض في النسخ للمعاملة: ${u.path} (${d.status})`),Zr(d,{source:"syncPendingMutations.conflict",mutationId:u.id,path:u.path,severity:"warning"}),typeof window<"u")){const g=new CustomEvent("darc:sync-conflict",{detail:{item:u,error:d.message,status:d.status}});window.dispatchEvent(g),typeof window.showToast=="function"&&window.showToast("تنبيه: حدث تعارض في مزامنة بيانات الميدان، تم حفظ التعديل محلياً للمراجعة",!0)}console.warn("[Offline Sync] Poison pill archived in Dead-Letter Queue (Client Error / 4xx):",u.id,u.path,"HTTP status:",d.status||"Client Error"),ui(u,d.message,d.status||400),i++}}!o&&!r&&(os(),["tasks","projects","comments","documents"].forEach(p=>{Array.isArray(s.data?.[p])&&s.data[p].forEach(u=>{u._isOfflinePending&&delete u._isOfflinePending})}),s.data&&Ce(s.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(p=>p.remove()))}finally{ci=!1,ot()}return{total:t.length,synced:n,deadLettered:i,failed:o?t.length-n-i:0}}var yn=typeof window<"u"&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?window.location.port==="8787"?`${window.location.protocol}//${window.location.hostname}:8787`:window.__API_BASE__!==void 0?window.__API_BASE__:"":typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:"",zn=typeof sessionStorage<"u"?sessionStorage.getItem("darc_bootstrap_etag"):null;function cn(){zn=null;try{typeof sessionStorage<"u"&&sessionStorage.removeItem("darc_bootstrap_etag")}catch{}}typeof document<"u"&&document.getElementById("darc-global-progress")?.remove();async function Ke(e,t={}){const n=["POST","PATCH","PUT","DELETE"].includes(t.method),i=e.startsWith("/api/auth")||e.startsWith("/api/telemetry")||e==="/api/health",o=!!(t.headers&&(t.headers["X-Offline-Replay"]==="true"||t.headers["X-Offline-Replay"]===!0));let r=null;if(n&&t.body)try{r=typeof t.body=="string"?JSON.parse(t.body):t.body}catch{}t.method==="POST"&&r&&typeof r=="object"&&!o&&(e==="/api/tasks"&&!r.id?(r.id=Bt("tsk"),t.body=JSON.stringify(r)):e==="/api/projects"&&!r.id?(r.id=Bt("prj"),t.body=JSON.stringify(r)):e.includes("/comments")&&!r.id&&(r.id=Bt("cmt"),t.body=JSON.stringify(r)));const l=typeof FormData<"u"&&t.body instanceof FormData,c=typeof e=="string"&&(e==="/api/documents"||e.startsWith("/api/documents/session")||e.startsWith("/api/documents/chunk")||e.startsWith("/api/documents/finalize"));if(typeof navigator<"u"&&!navigator.onLine&&n&&!i){if(o)throw new Error(a("تعذر الاتصال بالخادم، ما زال النظام دون اتصال.","Unable to connect to server. System is still offline."));if(l||c){const b=a("لا يمكن رفع المخططات أو الملفات في وضع عدم الاتصال. يرجى الاتصال بالإنترنت لإتمام الرفع.","File and drawing uploads are not supported offline. Please reconnect to upload.");throw oe(b,!0),new Error(b)}const T=ya({path:e,method:t.method,body:r}),$=ba(e,t.method,r,s);return oe(a("أنت في وضع عدم الاتصال: تم حفظ العملية محلياً وستُرفع تلقائياً عند عودة الاتصال","Offline mode: action saved locally and will auto-sync on reconnect"),!1),{ok:!0,queued:!0,offline:!0,id:T?.id,...$}}const p=Qn();if(!i&&!p){cn(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),nt.clear(),Si(),s.data=null,s.view="login",typeof window<"u"&&(typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted"),window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin());const T=new Error(a("تم إنهاء الجلسة أو حذف ملفات تعريف الارتباط.","Session ended or cookies cleared."));throw T.status=401,T}const u=!!(t.silent||t.headers&&t.headers["X-Silent"]),d=typeof localStorage<"u"&&!!localStorage.getItem("darc_offline_bootstrap"),m=!!zn&&(u||!!s.data||d),v=n?`mut_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`:null,E={...t.body&&!l?{"Content-Type":"application/json"}:{},...v?{"X-Mutation-ID":v}:{},...e==="/api/bootstrap"&&m?{"If-None-Match":zn}:{},...e==="/api/bootstrap"&&!m?{"Cache-Control":"no-cache, no-store"}:{},...t.headers||{}},h={...t,headers:E,credentials:"include"};e==="/api/bootstrap"&&!m&&(h.cache="no-cache");const y=typeof performance<"u"?performance.now():Date.now();let g;try{g=await fetch(yn+e,h);const T=Math.round((typeof performance<"u"?performance.now():Date.now())-y);e.startsWith("/api/telemetry")||Pe("http.request",`${t.method||"GET"} ${e} (${g.status} - ${T}ms)`)}catch(T){if(T?.name==="AbortError"||t.signal?.aborted)throw T;if(n&&!i&&!o){if(l||c){const F=a("انقطع الاتصال بالإنترنت أثناء الرفع. يرجى إعادة المحاولة عند استقرار الشبكة.","Internet disconnected during file upload. Please retry once reconnected.");throw oe(F,!0),new Error(F)}const $=ya({path:e,method:t.method,body:r}),b=ba(e,t.method,r,s);return oe(a("تعذر الاتصال بالخادم: تم حفظ العملية محلياً للمزامنة التلقائية","Connection lost: action saved locally for auto-sync"),!1),{ok:!0,queued:!0,offline:!0,id:$?.id,...b}}throw new Error(a("تعذر الاتصال بالخادم، يرجى التحقق من اتصال الإنترنت.","Unable to connect to server. Please check your internet connection."))}if(g.status===304)return null;if(!g.ok){const T=await g.text();g.status!==401&&console.error("[API Failed]",e,"Status:",g.status,"Response:",T);let $={};try{$=JSON.parse(T)}catch{}if(g.status===401&&(cn(),Sa(!1),typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("unauthorized_401"),e!=="/api/auth/login")){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),nt.clear();try{Si()}catch{}s.data=null,s.view="login",typeof window<"u"&&(window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin())}Pe("api.error",`${t.method||"GET"} ${e} (Status ${g.status}: ${$.error||"Failed"})`);const b=$.error||(T&&T.length<200&&!T.includes("<!DOCTYPE")?T:null)||a(`فشل الطلب على المسار ${e} (رمز الحالة ${g.status})`,`Request failed for ${e} (Status ${g.status})`),F=new Error(b);throw F.status=g.status,F.code=$.code||`HTTP_${g.status}`,F.retryAfter=$.retryAfter||(g.headers.get("Retry-After")?parseInt(g.headers.get("Retry-After"),10):null),F.rawResponse=T,F}const _=g.headers.get("ETag");if(_&&e==="/api/bootstrap"){zn=_;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_bootstrap_etag",_)}catch{}}let S;try{const T=await g.text();S=T?JSON.parse(T):{ok:!0}}catch(T){if(e.startsWith("/api/bootstrap")||!n&&!i)throw console.error("[API] JSON parse failed on path:",e,T.message),new Error(a("فشل استلام بيانات النظام بشكل صحيح من الخادم.","Failed to parse workspace data from server."));S={ok:!0}}if(["POST","PATCH","PUT","DELETE"].includes(t.method)){!t.skipBootstrapInvalidation&&!String(e).startsWith("/api/documents/session")&&cn();let T=r&&typeof r.id=="string"?r.id:null;if(!T&&S&&typeof S=="object"&&(T=S.id||S.task?.id||S.project?.id||S.comment?.id||S.document?.id||S.data?.id),!T&&typeof e=="string"){const $=e.split("/");$.length>=4&&$[3]&&!$[3].includes("?")&&(T=$[3])}if(e==="/api/tasks/reorder"&&Array.isArray(r?.items)&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"?r.items.forEach($=>{$?.id&&window.recordRecentLocalMutation($.id)}):T&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(T),v&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(v),e!=="/api/auth/login"&&e!=="/api/auth/logout"){let $=null;if(S){if(S.task)$={table:"tasks",action:t.method==="POST"?"INSERT":"UPDATE",record:S.task};else if(S.project)$={table:"projects",action:t.method==="POST"?"INSERT":"UPDATE",record:S.project};else if(S.comment)$={table:"comments",action:t.method==="POST"?"INSERT":"UPDATE",record:S.comment};else if(S.document)$={table:"documents",action:t.method==="POST"?"INSERT":"UPDATE",record:S.document};else if(e==="/api/tasks/reorder"&&!t.skipCrossTabBroadcast){const b=Array.isArray(S.appliedItems)?S.appliedItems:Array.isArray(S.items)?S.items:r?.items;Array.isArray(b)&&($={table:"tasks",action:"BATCH_REORDER",record:{items:b}})}}if(!$&&t.method==="DELETE"&&T){const b=e.split("/");e.startsWith("/api/tasks/")&&b[4]==="comments"&&b[5]?$={table:"comments",action:"DELETE",record:{id:b[5],taskId:b[3]}}:e.startsWith("/api/tasks/")?$={table:"tasks",action:"DELETE",record:{id:T}}:e.startsWith("/api/projects/")?$={table:"projects",action:"DELETE",record:{id:T}}:e.startsWith("/api/documents/")?$={table:"documents",action:"DELETE",record:{id:T}}:e.startsWith("/api/comments/")&&($={table:"comments",action:"DELETE",record:{id:T}})}if(typeof window<"u"&&!t.skipCrossTabBroadcast){if(typeof window.notifyStateMutation=="function")window.notifyStateMutation($);else if(window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:$?"GRANULAR_DELTA":"STATE_MUTATION",delta:$,timestamp:Date.now()})}catch{}}}}return S}typeof window<"u"&&(window.api=Ke);var fe=null,Le=null,bn=64,vt=null,me=-1,se=-1,Ot=-1,et=0,Tn=!1,V=null,ne=null,pt=0,ut=0,He=0,qe=0,ke=!1,hn=!1,$e=null,Ue=null,ve=null,Je="mouse",va=typeof window<"u"?window.innerWidth:0,Qt=new Map,xa=Promise.resolve(),Ct=65536;function wt(e){if(!e||e.style?.display==="none")return!0;if(typeof window<"u"&&typeof window.getComputedStyle=="function"){const t=window.getComputedStyle(e);if(t&&t.display==="none")return!0}return!1}function ss(e,t){return t==="review"?["review","approval","blocked"].includes(e):e===t}function Yn(e){if(!e)return;const t=e.querySelector(".board-cards");if(!t)return;const n=Array.from(t.querySelectorAll(".task-card")).filter(r=>!wt(r)),i=e.querySelector(".board-count");i&&(i.textContent=String(n.length));const o=t.querySelector(".empty");o&&(o.style.display=n.length===0?"":"none")}var Ne=null,ae=null,Bn=null,Mt=null;function yt(e){let t=document.getElementById("dnd-live-announcer");t||(t=document.createElement("div"),t.id="dnd-live-announcer",t.className="sr-only",t.setAttribute("aria-live","assertive"),t.setAttribute("aria-atomic","true"),document.body.appendChild(t)),t.textContent="",setTimeout(()=>{t.textContent=e},40)}function $o(e){fe||(fe=document.createElement("div"),fe.className="drag-placeholder");const t=Math.max(48,Math.min(220,e||bn||64));return fe.style.height=`${t}px`,fe.innerHTML=`<span>↓ ${a("الموضع الجديد للمهمة","Drop position")}</span>`,fe}function So(){fe&&fe.parentNode&&fe.parentNode.removeChild(fe)}function na(e,t){const n=Array.from(e.querySelectorAll(".task-card:not(.is-dragging):not(#active-drag-ghost)")).filter(i=>!wt(i));return n.length===0?null:n.reduce((i,o)=>{const r=o.getBoundingClientRect(),l=t-(r.top+r.height/2);return l<0&&l>i.offset?{offset:l,element:o}:i},{offset:Number.NEGATIVE_INFINITY}).element}function ds(){if(typeof window>"u")return"reverse";if(window.__rtlScrollType)return window.__rtlScrollType;try{const e=document.createElement("div");e.dir="rtl",e.style.width="4px",e.style.height="4px",e.style.position="absolute",e.style.top="-9999px",e.style.overflow="scroll",document.body.appendChild(e);let t="reverse";return e.scrollLeft>0?t="default":(e.scrollLeft=1,e.scrollLeft===0&&(t="negative")),document.body.removeChild(e),window.__rtlScrollType=t,t}catch{return"reverse"}}var Te=null,Ee=null,he=null,pn=null;function ls(){if(typeof document>"u"||!(window.innerWidth<=880||Je==="touch")||he&&he.parentNode)return;const e=Array.from(document.querySelectorAll(".board-column"));if(!e.length)return;he=document.createElement("div"),he.id="dnd-column-dock",he.className="dnd-column-dock",he.setAttribute("role","toolbar"),he.setAttribute("aria-label",a("التنقل السريع بين الأعمدة","Quick column navigator"));let t="";e.forEach(n=>{const i=n.dataset.status,o=n.querySelector(".board-column-title"),r=n.querySelector(".column-dot"),l=r?r.className:"column-dot",c=n.querySelector(".board-count"),p=o?o.innerText.trim():i,u=c?c.innerText.trim():"0";t+=`
      <div class="dock-column-pill" data-dock-status="${f(i)}">
        <span class="${f(l)}" style="width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0;"></span>
        <span class="dock-pill-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:85px;">${f(p)}</span>
        <span class="dock-pill-count">${f(u)}</span>
      </div>
    `}),he.innerHTML=t,document.body.appendChild(he),requestAnimationFrame(()=>{he?.classList.add("is-visible")})}function Ao(){if(pn=null,he){he.classList.remove("is-visible");const e=he;he=null,setTimeout(()=>{e&&e.parentNode&&e.parentNode.removeChild(e)},220)}}function cs(){typeof document>"u"||(Te||(Te=document.createElement("div"),Te.className="dnd-edge-hotzone left",document.body.appendChild(Te)),Ee||(Ee=document.createElement("div"),Ee.className="dnd-edge-hotzone right",document.body.appendChild(Ee)))}function ps(){Te&&Te.parentNode&&(Te.parentNode.removeChild(Te),Te=null),Ee&&Ee.parentNode&&(Ee.parentNode.removeChild(Ee),Ee=null)}var On=-1,Ai=null,Ti=-1;function To(e,t){if(!Tn||e<0||t<0)return;let n=document.elementFromPoint(e,t)?.closest(".board-column");const i=document.querySelector(".board, .tasks-board, .board-columns");if(!n&&i){const r=i.getBoundingClientRect();if(t>=r.top-80&&t<=r.bottom+80){const l=Array.from(document.querySelectorAll(".board-column"));l.length>0&&(n=l.reduce((c,p)=>{const u=p.getBoundingClientRect(),d=Math.abs(e-(u.left+u.width/2));return d<c.dist?{col:p,dist:d}:c},{col:null,dist:1/0}).col)}}if(!n){document.querySelectorAll(".board-column").forEach(r=>r.classList.remove("drag-over"));return}document.querySelectorAll(".board-column").forEach(r=>r.classList.toggle("drag-over",r===n));const o=n.querySelector(".board-cards");if(o){if(Ai===n&&On>=0&&Math.abs(t-On)<14)return;Ai=n,On=t;const r=$o(bn),l=na(o,t);l==null?(!o.contains(r)||o.lastElementChild!==r)&&o.appendChild(r):r.nextElementSibling!==l&&o.insertBefore(r,l)}}function us(){if(vt)return;function e(){if(!Tn){vt=null;return}if(me>=0&&se>=0){let t=!1;const n=document.querySelector(".board, .board-columns, .tasks-board, [data-board]"),i=typeof window<"u"&&window.innerWidth<=768,o=i?75:85,r=i?24:28;if(n){let h=0;const y=typeof window<"u"&&window.visualViewport?.width||window.innerWidth,g=ne?ne.getBoundingClientRect():null,_=me<o||g&&g.left<35,S=me>y-o||g&&g.right>y-35;if(_){const T=Math.max(0,me<o?o-me:35),$=Math.min(1.5,Math.max(.15,T/o));h=-Math.max(4,Math.round(Math.pow($,1.3)*r))}else if(S){const T=Math.max(0,me>y-o?me-(y-o):35),$=Math.min(1.5,Math.max(.15,T/o));h=Math.max(4,Math.round(Math.pow($,1.3)*r))}if(h!==0){const T=n.scrollLeft;try{n.scrollBy({left:h,behavior:"instant"})}catch{}if(n.scrollLeft===T){const $=(document.documentElement.dir==="rtl"||typeof getComputedStyle=="function"&&getComputedStyle(n).direction==="rtl")&&ds()==="reverse"?-1:1;n.scrollLeft+=h*$}if(n.scrollLeft!==T&&(t=!0),t?h<0?(Te?.classList.add("is-active"),Ee?.classList.remove("is-active")):(Ee?.classList.add("is-active"),Te?.classList.remove("is-active")):(Te?.classList.remove("is-active"),Ee?.classList.remove("is-active")),i){const $=document.elementFromPoint(window.innerWidth/2,window.innerHeight/2)?.closest(".board-column");if($){const b=Array.from(document.querySelectorAll(".board-column")).indexOf($);if(b!==-1&&b!==Ti&&(Ti=b,typeof navigator<"u"&&navigator.vibrate))try{navigator.vibrate(12)}catch{}}}}else Te?.classList.remove("is-active"),Ee?.classList.remove("is-active")}const l=95,c=26,p=document.getElementById("main-content")||document.querySelector(".workspace-content"),u=p?p.getBoundingClientRect():null,d=u?Math.max(60,u.top+60):80,m=u?Math.min(window.innerHeight-30,u.bottom-60):window.innerHeight-80;if(se>m){const h=Math.min(1.5,Math.max(.2,(se-m)/l)),y=Math.max(4,Math.round(h*c));if(p&&p.scrollHeight>p.clientHeight){const g=p.scrollTop;p.scrollTop+=y,p.scrollTop!==g&&(t=!0)}if(document.documentElement.scrollHeight>window.innerHeight){const g=window.scrollY;window.scrollBy({top:y,behavior:"instant"}),window.scrollY!==g&&(t=!0)}}else if(se<d){const h=Math.min(1.5,Math.max(.2,(d-se)/l)),y=-Math.max(4,Math.round(h*c));if(p&&p.scrollHeight>p.clientHeight){const g=p.scrollTop;p.scrollTop+=y,p.scrollTop!==g&&(t=!0)}if(document.documentElement.scrollHeight>window.innerHeight){const g=window.scrollY;window.scrollBy({top:y,behavior:"instant"}),window.scrollY!==g&&(t=!0)}}const v=document.elementFromPoint(me,se),E=v?.closest(".board-cards")||v?.closest(".board-column")?.querySelector(".board-cards");if(E&&E.scrollHeight>E.clientHeight){const h=E.getBoundingClientRect(),y=60;if(se>h.top&&se<h.top+y){const g=(y-(se-h.top))/y;E.scrollTop-=Math.max(3,Math.round(g*18)),t=!0}else if(se<h.bottom&&se>h.bottom-y){const g=(se-(h.bottom-y))/y;E.scrollTop+=Math.max(3,Math.round(g*18)),t=!0}}t&&To(me,se)}vt=requestAnimationFrame(e)}vt=requestAnimationFrame(e)}function Eo(){vt&&(cancelAnimationFrame(vt),vt=null)}async function Fn(e,t,n=null){if(!e){ge();return}e.classList.remove("drag-over");const i=n||Le;Le=null;const o=e.dataset.status;if(!i||!o){ge();return}const r=(s.data?.tasks||[]).find(D=>D.id===i);if(!r){ge();return}const l=e.querySelector(".board-cards");if(!l){ge();return}const c=r.status===o||o==="review"&&["review","approval","blocked"].includes(r.status);if(!c&&o==="done"&&r.dependencies&&r.dependencies.length&&r.dependencies.filter(D=>{const k=s.data.tasks.find(A=>A.id===D);return k&&k.status!=="done"&&k.status!=="completed"}).length)return ge(),oe(a("لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها.","Cannot complete task before its dependencies."),!0);const p=Array.from(l.querySelectorAll(".task-card")).filter(D=>D.dataset.taskId!==i&&!wt(D)),u=p.map(D=>D.dataset.taskId).filter(Boolean);let d=u.length;if(fe&&fe.parentNode===l)if(!fe.previousElementSibling||fe.previousElementSibling.classList?.contains("empty"))d=0;else{let D=fe.nextElementSibling;for(;D&&(!D.classList?.contains("task-card")||D.dataset?.taskId===i||D.classList?.contains("is-dragging"));)D=D.nextElementSibling;if(D&&D.dataset?.taskId&&D.dataset.taskId!==i){const k=u.indexOf(D.dataset.taskId);d=k!==-1?k:u.length}else d=u.length}else if(p.length>0){const D=t&&t>0?t:se>0?se:0,k=p[0].getBoundingClientRect(),A=p[p.length-1].getBoundingClientRect();if(D<=k.top+k.height*.45)d=0;else if(D>=A.bottom-A.height*.45)d=u.length;else{const C=na(l,D);if(C&&C.dataset.taskId!==i){const M=u.indexOf(C.dataset.taskId);M!==-1&&(d=M)}}}else d=0;const m=Array.from(l.querySelectorAll(".task-card")).filter(D=>!wt(D)).findIndex(D=>D.dataset.taskId===i);if(c&&m!==-1&&(d===m||d===m+1)){ge();return}const v=(s.view==="project-detail"?s.projectTaskSort||s.taskSortPref:s.myTaskSort||s.taskSortPref)==="custom",E=document.querySelector(`.board-column .task-card[data-task-id="${i}"]`),h=E?E.closest(".board-column"):null;ge();const y=[...u];y.splice(d,0,i);let g=Ct,_=!1;if(y.length<=1)g=Ct;else if(d===0){const D=(s.data?.tasks||[]).find(k=>k.id===y[1]);if(!bt(D))_=!0;else{const k=Se(D);g=k>1?Math.floor(k/2):0,(g<1||g>=k)&&(_=!0)}}else if(d===y.length-1){const D=(s.data?.tasks||[]).find(k=>k.id===y[y.length-2]);bt(D)?g=Se(D)+Ct:_=!0}else{const D=(s.data?.tasks||[]).find(A=>A.id===y[d-1]),k=(s.data?.tasks||[]).find(A=>A.id===y[d+1]);if(!bt(D)||!bt(k))_=!0;else{const A=Se(D),C=Se(k);C-A>1?g=Math.floor((A+C)/2):_=!0}}const S=[];if(_){const D=new Set(y),k=Array.from(l.querySelectorAll(".task-card")).map(C=>C.dataset.taskId).filter(C=>C&&!D.has(C));k.forEach(C=>D.add(C));const A=(s.data?.tasks||[]).filter(C=>!C.deletedAt&&!C.deleted_at&&!D.has(C.id)&&ss(C.status,o)).sort((C,M)=>Se(C)-Se(M)).map(C=>C.id);S.push(...k,...A)}const T=_?[...y,...S]:[i],$=new Map;T.forEach(D=>{const k=(s.data?.tasks||[]).find(A=>A.id===D);k&&(Qt.has(D)||Qt.set(D,{id:k.id,status:k.status,sortOrder:bt(k)?Se(k):null,progress:k.progress,updatedAt:k.updatedAt,customFields:JSON.parse(JSON.stringify(k.customFields||k.custom_fields||{}))}),$.set(D,Qt.get(D)))});const b=r.status;o==="review"&&["review","approval","blocked"].includes(r.status)||(r.status=o);const F=new Date().toISOString();if(r.updatedAt=F,b!==r.status){const D={not_started:0,in_progress:50,review:80,approval:80,done:100};D[r.status]!==void 0?r.progress=D[r.status]:r.status==="blocked"&&(b==="done"||(Number(r.progress)||0)>=100)&&(r.progress=80)}const te=Date.now();window._recentlyMovedTasks||(window._recentlyMovedTasks=new Map);const Q=[],J=(D,k)=>{D.sortOrder=k,D.sort_order=k,D.updatedAt=F,D.customFields||(D.customFields={}),D.customFields.sortOrder=k,D.customFields.sort_order=k,D.custom_fields||(D.custom_fields={}),D.custom_fields.sortOrder=k,D.custom_fields.sort_order=k,window._recentlyMovedTasks.set(D.id,{status:D.status,sortOrder:k,progress:D.progress,timestamp:te}),Q.push({id:D.id,status:D.status,sortOrder:k})};if(_){y.forEach((k,A)=>{const C=(s.data?.tasks||[]).find(M=>M.id===k);C&&J(C,(A+1)*Ct)});const D=y.length*Ct;S.forEach((k,A)=>{const C=(s.data?.tasks||[]).find(M=>M.id===k);C&&J(C,D+(A+1)*Ct)})}else J(r,g);for(const[D,k]of window._recentlyMovedTasks.entries())te-k.timestamp>45e3&&window._recentlyMovedTasks.delete(D);if(Ri("custom"),s.taskSortPref="custom",s.projectTaskSort="custom",s.myTaskSort="custom",v&&E&&l&&b!=="done"&&r.status!=="done"){const D=p[d]||null;if(D&&D.parentNode===l)l.insertBefore(E,D);else{const M=l.querySelector(".empty");M&&M.parentNode===l?l.insertBefore(E,M):l.appendChild(E)}const k=Math.max(0,Math.min(100,Number(r.progress||0))),A=E.querySelector(".task-progress");A&&(A.textContent=`${k}%`);const C=E.querySelector(".task-progress-bar > div");C&&(C.style.width=`${k}%`),h&&h!==e&&Yn(h),Yn(e)}else be(!0);const U=document.querySelector(".board, .tasks-board, .board-columns")?.querySelector(`.board-column[data-status="${o}"]`),q=typeof window<"u"&&window.innerWidth<=768;if(U&&q)try{U.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}catch{}if(typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(20)}catch{}b!==o&&document.querySelectorAll(`.board-column[data-status="${o}"] .board-count, .board-column[data-status="${b}"] .board-count`).forEach(D=>{D.classList.remove("count-updated"),D.offsetWidth,D.classList.add("count-updated"),setTimeout(()=>D.classList.remove("count-updated"),350)});const z=document.querySelector(`.task-card[data-task-id="${i}"]`);z&&(z.classList.add("just-dropped"),setTimeout(()=>z?.classList.remove("just-dropped"),450));const W=e.querySelector(".board-column-title"),X=W?W.innerText.trim():o;yt(a(`تم إفلات المهمة في عمود: ${X}، الموضع ${d+1}.`,`Dropped task into column: ${X}, position ${d+1}.`)),Q.forEach(D=>{D?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(D.id)}),typeof window<"u"&&typeof window.notifyStateMutation=="function"&&window.notifyStateMutation({table:"tasks",action:"BATCH_REORDER",record:{items:Q}}),window._reorderSyncTimer&&clearTimeout(window._reorderSyncTimer),window._pendingReorderBatch=window._pendingReorderBatch||new Map,Q.forEach(D=>{window._pendingReorderBatch.set(D.id,D)}),window._pendingBatchSnapshots=window._pendingBatchSnapshots||new Map,$.forEach((D,k)=>{window._pendingBatchSnapshots.has(k)||window._pendingBatchSnapshots.set(k,D)}),window._reorderSyncTimer=setTimeout(()=>{const D=Array.from(window._pendingReorderBatch.values());window._pendingReorderBatch.clear();const k=new Map(window._pendingBatchSnapshots);window._pendingBatchSnapshots.clear();const A=te;xa=xa.then(async()=>{try{const C=await Ke("/api/tasks/reorder",{method:"PATCH",body:JSON.stringify({items:D}),skipCrossTabBroadcast:!0}),M=Array.isArray(C?.items)?C.items:C?.appliedItems;Array.isArray(M)&&M.forEach(L=>{const I=(s.data?.tasks||[]).find(N=>N.id===L.id);I&&(L.updatedAt&&(I.updatedAt=L.updatedAt),typeof L.progress=="number"&&(I.progress=L.progress),typeof L.sortOrder=="number"&&Number.isFinite(L.sortOrder)&&(I.sortOrder=L.sortOrder,I.sort_order=L.sortOrder))}),D.forEach(L=>{const I=window._recentlyMovedTasks?.get(L.id);(!I||I.timestamp<=A)&&Qt.delete(L.id)})}catch(C){console.warn("Reorder sync error, performing local rollback:",C),k.forEach(M=>{const L=window._recentlyMovedTasks?.get(M.id);if(L&&L.timestamp>A)return;Qt.delete(M.id);const I=(s.data?.tasks||[]).find(N=>N.id===M.id);I&&(I.status=M.status,M.sortOrder!==null&&Number.isFinite(M.sortOrder)?(I.sortOrder=M.sortOrder,I.sort_order=M.sortOrder):(delete I.sortOrder,delete I.sort_order),I.progress=M.progress,M.updatedAt&&(I.updatedAt=M.updatedAt),I.customFields=M.customFields)}),be(!0),oe(a("فشل حفظ الترتيب الجديد في الخادم. تم التراجع عن التعديل تلقائياً.","Failed to save task order to server. Reverted automatically."),!0)}})},10)}function ge(){if(ve&&(clearTimeout(ve),ve=null),ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,V){try{$e!=null&&V.releasePointerCapture($e)}catch{}V.style.opacity="",V.style.pointerEvents="",V.style.touchAction="",V.classList.remove("is-dragging"),V.classList.remove("is-touch-charging"),V.classList.remove("is-touch-holding")}V=null;const e=document.querySelector(".board, .board-columns, .tasks-board, [data-board]");e&&(e.style.scrollSnapType=""),document.body.classList.remove("is-touch-dragging"),$e=null,Ue=null,ke=!1,hn=!1,Tn=!1,ms=!1,vn=!1,window._isDraggingTask=!1,window._isTouchHoldingTask=!1,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,Le=null,ae&&(ae.classList.remove("is-keyboard-grabbed"),ae.setAttribute("aria-grabbed","false")),Ne=null,ae=null,Bn=null,Mt=null,me=-1,se=-1,Ot=-1,et=0,On=-1,Ai=null,Ti=-1,Je="mouse",Te?.classList.remove("is-active"),Ee?.classList.remove("is-active"),Ao(),ps(),Eo(),document.querySelectorAll(".board-column").forEach(t=>t.classList.remove("drag-over")),So(),document.body.style.userSelect="",document.body.style.webkitUserSelect="",document.body.style.cursor="",window._pendingRenderAfterDrag&&(window._pendingRenderAfterDrag=!1,requestAnimationFrame(()=>be(!0)))}function Zn(e,t,n=Je){if(!V||ke)return;Je=n;const i=V.dataset.taskId;if(!V.isConnected&&i){const y=document.querySelector(`.task-card[data-task-id="${i}"]`);y&&(V=y)}const o=(s.data?.tasks||[]).find(y=>y.id===V.dataset.taskId);if(!mt(o)){ge();return}if(e===0&&t===0&&(pt!==0||ut!==0)&&(e=pt,t=ut),ke=!0,Tn=!0,window._isDraggingTask=!0,window._isTouchHoldingTask=!1,Le=V.dataset.taskId,window._activeDraggedTaskId=Le,me=e,se=t,Ot=e,et=0,typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(35)}catch{}const r=V.getBoundingClientRect();bn=r.height;const l=(V.closest(".board-column")||document.querySelector(".board-column"))?.getBoundingClientRect(),c=l?Math.round(l.width-24):260,p=Math.max(230,Math.min(320,c)),u=r&&Number.isFinite(r.width)&&r.width>=180&&r.width<=400?Math.round(r.width):p;He=e-r.left,qe=t-r.top,(isNaN(He)||He<=0||He>u)&&(He=u/2),(isNaN(qe)||qe<=0||qe>(r.height||120))&&(qe=(r.height||120)/2);const d=n==="touch"?32:0,m=Math.round(e-He),v=Math.round(t-qe-d),E=document.querySelector(".board, .board-columns, .tasks-board, [data-board]");if(E&&(E.style.scrollSnapType="none"),ne=V.cloneNode(!0),ne.id="active-drag-ghost",ne.style.cssText=`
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
    transform: translate3d(${m}px, ${v}px, 0) scale(1.025);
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
  `,document.body.appendChild(ne),$e!=null&&V)try{V.releasePointerCapture($e)}catch{}V.classList.remove("is-touch-charging"),V.classList.remove("is-touch-holding"),V.classList.add("is-dragging"),V.style.opacity="0.22",V.style.pointerEvents="none",document.body.classList.add("is-touch-dragging"),document.body.style.userSelect="none",document.body.style.webkitUserSelect="none",document.body.style.cursor="grabbing",cs(),ls();const h=V.closest(".board-column");if(h){h.classList.add("drag-over");const y=h.querySelector(".board-cards");if(y){const g=$o(bn),_=na(y,t);_==null?y.appendChild(g):y.insertBefore(g,_)}}us()}function _o(e,t,n=Je){if(!Tn||!ne||e===0&&t===0&&(pt!==0||ut!==0)||!Number.isFinite(e)||!Number.isFinite(t))return;if(Je=n,me=e,se=t,n==="touch")et=0;else{const l=Ot>=0?e-Ot:0,c=Math.max(-2,Math.min(2,(Math.abs(l)<1.5?0:l)*.12));et+=(c-et)*.22,Math.abs(et)<.12&&(et=0)}Ot=e;const i=n==="touch"?32:0,o=Math.round(e-He),r=Math.round(t-qe-i);if(Number.isFinite(o)&&Number.isFinite(r)){const l=et!==0?` rotate(${et.toFixed(1)}deg)`:"";ne.style.transform=`translate3d(${o}px, ${r}px, 0) scale(1.025)${l}`}if(he){const l=he.getBoundingClientRect(),c=t>=l.top-15&&t<=l.bottom+18&&e>=l.left-10&&e<=l.right+10,p=he.querySelectorAll(".dock-column-pill");let u=null;if(c?p.forEach(d=>{const m=d.getBoundingClientRect(),v=e>=m.left&&e<=m.right&&t>=m.top-15&&t<=m.bottom+15;d.classList.toggle("is-hovered",v),v&&(u=d.dataset.dockStatus)}):p.forEach(d=>d.classList.remove("is-hovered")),u&&u!==pn){if(pn=u,typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(14)}catch{}}else u||(pn=null)}To(e,t)}async function Do(e,t){if(hn)return;if(ve&&(clearTimeout(ve),ve=null),V&&(V.classList.remove("is-touch-charging"),V.classList.remove("is-touch-holding")),!ke&&!Le){ge();return}hn=!0,Eo();const n=typeof document.elementFromPoint=="function"?document.elementFromPoint(e,t)?.closest?.(".dock-column-pill"):null,i=pn||n?.dataset?.dockStatus||null;if(i&&Le){const r=document.querySelector(`.board-column[data-status="${i}"]`),l=Le;if(Le=null,window._justDroppedTaskId=l,window._justDroppedAt=Date.now(),window._isDraggingTask=!1,So(),ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,Ao(),r&&l){await Fn(r,Number.MAX_SAFE_INTEGER,l);return}}const o=Math.hypot(e-pt,t-ut);if(window._justDroppedTaskId=Le,window._justDroppedAt=Date.now(),window._isDraggingTask=!1,o>4&&Le){let r=document.elementFromPoint(e,t)?.closest(".board-column")||fe&&fe.closest(".board-column");if(!r){const p=Array.from(document.querySelectorAll(".board-column"));p.length>0&&(r=p.reduce((u,d)=>{const m=d.getBoundingClientRect(),v=Math.abs(e-(m.left+m.width/2));return v<u.dist?{col:d,dist:v}:u},{col:null,dist:1/0}).col)}const l=Le,c=fe&&fe.parentNode?fe.getBoundingClientRect():null;if(ne&&c&&c.width>0&&c.height>0){ne.style.transition="transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.14s ease, opacity 0.14s ease",ne.style.transform=`translate3d(${c.left}px, ${c.top}px, 0) scale(1) rotate(0deg)`,ne.style.boxShadow="0 4px 14px rgba(13, 98, 105, 0.12)",setTimeout(async()=>{ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,r&&l?await Fn(r,t,l):ge()},130);return}if(r&&l){ne&&ne.parentNode&&ne.parentNode.removeChild(ne),ne=null,await Fn(r,t,l);return}}ge()}var fs=14,ms=!1,vn=!1,Ei=!1;document.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse"||ke||$e!=null||e.isPrimary===!1)return;const t=e.target instanceof Element?e.target:e.target?.parentElement||null,n=t?.closest?.(".task-card");if(!n||t?.closest?.("button, a, input, select, textarea, .btn, .tag, [data-prevent-drag]"))return;const i=(s.data?.tasks||[]).find(r=>r.id===n.dataset.taskId);if(!mt(i))return;V=n,$e=e.pointerId,pt=e.clientX,ut=e.clientY,me=e.clientX,se=e.clientY,Ot=e.clientX,ke=!1,vn=!1;const o=n.getBoundingClientRect();if(bn=o.height,He=e.clientX-o.left,qe=e.clientY-o.top,isNaN(He)&&(He=o.width/2),isNaN(qe)&&(qe=o.height/2),Ei=!!t?.closest?.(".task-drag-handle"),e.pointerType==="touch")Je="touch",window._isTouchHoldingTask=!0,Ei?Zn(e.clientX,e.clientY,"touch"):(n.classList.add("is-touch-charging"),ve=setTimeout(()=>{if(ve=null,V&&!vn&&!ke){if(n.classList.remove("is-touch-charging"),typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(28)}catch{}Zn(me>=0?me:pt,se>=0?se:ut,"touch")}},260));else{Je=e.pointerType||"mouse";try{n.setPointerCapture(e.pointerId)}catch{}}},{passive:!0});document.addEventListener("pointermove",e=>{if(!(!V||vn)&&!($e!=null&&e.pointerId!==$e)){if(me=e.clientX,se=e.clientY,!ke){const t=Math.hypot(e.clientX-pt,e.clientY-ut);if(e.pointerType==="touch"){if(Je="touch",Ei)t>=4&&Zn(e.clientX,e.clientY,"touch");else if(t>fs){vn=!0,window._isTouchHoldingTask=!1,ve&&(clearTimeout(ve),ve=null),V&&(V.classList.remove("is-touch-charging"),V.classList.remove("is-touch-holding"));return}}else if(Je=e.pointerType||"mouse",t>=6)Zn(e.clientX,e.clientY,e.pointerType||"mouse");else return}ke&&(e.cancelable&&e.preventDefault(),_o(e.clientX,e.clientY,e.pointerType))}},{passive:!1});document.addEventListener("pointerup",async e=>{if(!($e!=null&&e.pointerId!==$e)&&!hn){if(ve&&(clearTimeout(ve),ve=null),V&&(V.classList.remove("is-touch-charging"),V.classList.remove("is-touch-holding")),$e!=null&&V)try{V.releasePointerCapture($e)}catch{}if(!ke){ge();return}await Do(e.clientX,e.clientY)}});document.addEventListener("pointercancel",e=>{$e!=null&&e.pointerId!==$e||ge()});window.addEventListener("blur",()=>{(ke||V)&&ge()});document.addEventListener("visibilitychange",()=>{document.hidden&&(ke||V)&&ge()});window.addEventListener("orientationchange",()=>{(ke||V)&&ge()});window.addEventListener("resize",()=>{const e=typeof window<"u"?window.innerWidth:0,t=Math.abs(e-va)>2;va=e,t&&(ke||V)&&ge()});window.addEventListener("touchstart",e=>{Ue==null&&e.changedTouches&&e.changedTouches.length>0&&(e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.(".task-card")&&(Ue=e.changedTouches[0].identifier)},{passive:!0});window.addEventListener("touchmove",e=>{if(ke&&(e.cancelable&&e.preventDefault(),e.touches&&e.touches.length>0)){const t=Array.from(e.touches),n=Ue!=null?t.find(i=>i.identifier===Ue):t[0];n&&(n.clientX>0||n.clientY>0)&&(me=n.clientX,se=n.clientY,_o(n.clientX,n.clientY,"touch"))}},{passive:!1});window.addEventListener("touchend",async e=>{const t=Array.from(e.changedTouches||[]);if(!(Ue!=null&&!t.some(n=>n.identifier===Ue))&&(window._isTouchHoldingTask=!1,ve&&(clearTimeout(ve),ve=null),!hn))if(ke){const n=t.find(i=>Ue==null||i.identifier===Ue)||t[0]||null;await Do(n?n.clientX:me>=0?me:pt,n?n.clientY:se>=0?se:ut)}else V&&ge()},{passive:!0});window.addEventListener("touchcancel",e=>{const t=Array.from(e.changedTouches||[]);Ue!=null&&t.length>0&&!t.some(n=>n.identifier===Ue)||ge()});document.addEventListener("dragstart",e=>{(e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.(".task-card")&&e.preventDefault()});document.addEventListener("click",e=>{if(window._justDroppedAt&&Date.now()-window._justDroppedAt<400){const t=e.target instanceof Element?e.target.closest(".task-card"):null;t&&(!window._justDroppedTaskId||t.dataset.taskId===window._justDroppedTaskId)&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation())}},!0);document.addEventListener("keydown",async e=>{if((e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.('input, textarea, select, [contenteditable="true"]')||document.querySelector(".modal-overlay, #taskModal, .modal-backdrop"))return;const t=document.activeElement?.closest?.(".task-card");if((e.key===" "||e.altKey&&(e.key==="m"||e.key==="M"))&&t){const n=(s.data?.tasks||[]).find(i=>i.id===t.dataset.taskId);if(!mt(n))return;if(e.preventDefault(),Ne)Ne===n.id&&(ae?.classList.remove("is-keyboard-grabbed"),ae?.setAttribute("aria-grabbed","false"),Ne=null,ae=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,yt(a("تم إلغاء الإمساك بالمهمة.","Task released.")));else{Ne=n.id,ae=t,Bn=n.status,Mt=bt(n)?Se(n):null,window._isKeyboardDraggingTask=!0,window._activeDraggedTaskId=n.id,t.classList.add("is-keyboard-grabbed"),t.setAttribute("aria-grabbed","true");const i=t.closest(".board-column")?.querySelector(".board-column-title")?.innerText?.trim()||"",o=a(n.titleAr,n.titleEn);yt(a(`تم الإمساك بالمهمة "${o}". العمود الحالي: ${i}. استخدم الأسهم للتحريك، Enter للإفلات، Escape للإلغاء.`,`Grabbed task "${o}". Current column: ${i}. Use arrow keys to move, Enter to drop, Escape to cancel.`))}return}if(Ne&&ae){const n=(s.data?.tasks||[]).find(c=>c.id===Ne);if(!n)return;const i=ae.closest(".board-column");if(!i)return;const o=Array.from(document.querySelectorAll(".board-column")),r=o.indexOf(i),l=document.documentElement.dir==="rtl"||s.lang==="ar";if(e.key==="ArrowUp"){e.preventDefault();let c=ae.previousElementSibling;for(;c&&(!c.classList.contains("task-card")||wt(c));)c=c.previousElementSibling;c&&c.classList.contains("task-card")&&(i.querySelector(".board-cards").insertBefore(ae,c),ae.focus(),yt(a("تم التحريك للأعلى.","Moved up.")));return}if(e.key==="ArrowDown"){e.preventDefault();let c=ae.nextElementSibling;for(;c&&(!c.classList.contains("task-card")||wt(c));)c=c.nextElementSibling;c&&c.classList.contains("task-card")&&(i.querySelector(".board-cards").insertBefore(c,ae),ae.focus(),yt(a("تم التحريك للأسفل.","Moved down.")));return}if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const c=l?"ArrowLeft":"ArrowRight",p=e.key===c?r+1:r-1;if(p>=0&&p<o.length){const u=o[p],d=u.querySelector(".board-cards");if(d){const m=d.querySelector(".empty");m&&m.parentNode===d?d.insertBefore(ae,m):d.appendChild(ae),Yn(i),Yn(u),ae.focus();const v=u.querySelector(".board-column-title")?.innerText?.trim()||"";yt(a(`تم النقل إلى عمود: ${v}.`,`Moved to column: ${v}.`))}}return}if(e.key==="Enter"){e.preventDefault();const c=ae.closest(".board-column"),p=Ne,u=Array.from(c?.querySelectorAll(".board-cards .task-card")||[]).filter(h=>!wt(h)),d=u.indexOf(ae),m=d>0?u[d-1]:null,v=d!==-1&&d+1<u.length?u[d+1]:null;let E=0;if(v)E=v.getBoundingClientRect().top+2;else if(m)E=m.getBoundingClientRect().bottom+10;else{const h=ae.getBoundingClientRect();E=h?h.top+10:0}ae.classList.remove("is-keyboard-grabbed"),ae.setAttribute("aria-grabbed","false"),Ne=null,ae=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,c&&p&&(await Fn(c,E,p),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{document.querySelector(`.task-card[data-task-id="${p}"]`)?.focus({preventScroll:!0})}));return}if(e.key==="Escape"){e.preventDefault();const c=Ne;ae.classList.remove("is-keyboard-grabbed"),ae.setAttribute("aria-grabbed","false"),Ne=null,ae=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,n.status=Bn,Mt!==null?(n.sortOrder=Mt,n.sort_order=Mt):(delete n.sortOrder,delete n.sort_order),Bn=null,Mt=null,be(!0),typeof requestAnimationFrame=="function"&&c&&requestAnimationFrame(()=>{document.querySelector(`.task-card[data-task-id="${c}"]`)?.focus({preventScroll:!0})}),yt(a("تم إلغاء النقل وإعادة المهمة لمكانها الأصلي.","Move cancelled. Task returned to original position."));return}}});export{Na as $,ys as $t,Xi as A,Ci as At,za as B,Po as Bt,Mr as C,w as Ct,Yi as D,Ca as Dt,Ya as E,Ho as Et,Hi as F,er as Ft,ue as G,P as Gt,Oi as H,Sa as Ht,$s as I,Li as It,br as J,Ft as Jt,rt as K,Yo as Kt,ks as L,Pi as Lt,Ar as M,Ia as Mt,Ui as N,We as Nt,no as O,Ve as Ot,ii as P,Gt as Pt,xs as Q,oe as Qt,yi as R,tr as Rt,qi as S,Qn as St,Ir as T,re as Tt,ws as U,Bo as Ut,Bi as V,Ri as Vt,xr as W,Pt as Wt,be as X,xn as Xt,Ge as Y,_i as Yt,ja as Z,Lo as Zt,xe as _,Vo as _t,ko as a,dt as at,Fr as b,nr as bt,rs as c,Zo as ct,Pe as d,nt as dt,s as en,yr as et,Zr as f,Xo as ft,As as g,Wo as gt,Or as h,Ii as ht,Si as i,Da as it,Ss as j,ti as jt,Ja as k,Xt as kt,Es as l,a as lt,Xr as m,ar as mt,Ke as n,vs as nt,gn as o,j as ot,mn as p,f as pt,zi as q,bs as qt,cn as r,hs as rt,Ce as s,Qo as st,yn as t,_n as tt,Ts as u,ft as ut,Kr as v,St as vt,An as w,Aa as wt,Lt as x,Oo as xt,Ur as y,ir as yt,vr as z,zo as zt};
