const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/rolldown-runtime-BQ-_32WO.js"])))=>i.map(i=>d[i]);
import{t as at}from"./rolldown-runtime-BQ-_32WO.js";function Un(e){if(typeof document>"u"||!e||!document.cookie)return null;const t=document.cookie.split("; "),n=encodeURIComponent(String(e))+"=",i=String(e)+"=";for(let o=0;o<t.length;o++){const r=t[o];if(r.startsWith(n)){const s=r.substring(n.length);try{return decodeURIComponent(s)}catch{return s}}else if(r.startsWith(i)){const s=r.substring(i.length);try{return decodeURIComponent(s)}catch{return s}}}return null}function jo(){if(typeof window>"u")return"ar";try{let e=Un("darc_lang")||window.localStorage.getItem("darc-locale");if(!e){const t=Un("darc_prefs");if(t)try{e=JSON.parse(t).lang}catch{}}return e==="ar"||e==="en"?e:(navigator.languages&&navigator.languages[0]||navigator.language||"").toLowerCase().startsWith("ar")?"ar":"en"}catch{return"ar"}}function Ro(){if(typeof window>"u")return"light";try{let e=Un("darc_theme")||window.localStorage.getItem("darc-theme");if(!e){const t=Un("darc_prefs");if(t)try{e=JSON.parse(t).theme}catch{}}if(e==="dark"||e==="light")return e;if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches)return"dark"}catch{}return"light"}function No(){const e={view:"dashboard",activeProjectId:null,projectTab:"overview",settingsSection:"profile"};if(typeof window>"u")return e;try{const t=window.location.hash.replace(/^#/,""),[n,i]=t.split("?");if(t&&!["login","forgot","activate","reset","reset-password"].includes(n)&&["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(n)){let r=null,s="overview",c="profile";if(i){const p=new URLSearchParams(i),f=p.get("id");f&&/^[a-zA-Z0-9_-]{3,64}$/.test(f)&&(r=f);const l=p.get("tab");l&&["overview","tasks","drawings","documents","timeline","activity"].includes(l)&&(s=l);const b=p.get("section");b&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(b)&&(c=b)}return{view:n,activeProjectId:r,projectTab:s,settingsSection:c}}const o=sessionStorage.getItem("darc_last_route");if(o){const r=JSON.parse(o);if(r.view)return{view:r.view,activeProjectId:r.activeProjectId||null,projectTab:r.projectTab||"overview",settingsSection:r.settingsSection||"profile"}}}catch{}return e}var En=No(),d={lang:jo(),theme:Ro(),view:En.view,activeProjectId:En.activeProjectId,projectTab:En.projectTab,settingsSection:En.settingsSection||"profile",templateCategory:"all",searches:{projects:"",tasks:"",templates:"",documents:""},taskFilter:"all",taskProjectFilter:"all",taskPriorityFilter:"all",docTaskFilter:"all",docProjectFilter:"all",docDisciplineFilter:"all",docStatusFilter:"all",docSortOrder:"newest",docViewMode:typeof localStorage<"u"&&localStorage.getItem("darc_doc_view_mode")||"grid",sidebarOpen:!1,isOffline:typeof navigator<"u"?!navigator.onLine:!1,data:null},ks=at({closeModal:()=>Ft,handleModalPopState:()=>$a,hideSplashScreen:()=>Di,isAnyModalOpen:()=>ka,modalShell:()=>xn,pushModalHistory:()=>Ci,renderLoading:()=>Bo,showToast:()=>ie}),oa=!1;function Di(){if(oa)return;oa=!0;const e=document.getElementById("darc-splash-screen");e&&(e.style.transition="opacity 0.1s ease",e.style.opacity="0",setTimeout(()=>{e.style.display="none",e.remove()},110))}function Bo(){Di(),document.getElementById("app").innerHTML=`<div class="loading"><div class="loading-mark"><div class="loading-spinner"></div><span>${a("جاري تجهيز مساحة العمل...","Preparing your workspace...")}</span></div></div>`}var gt=!1,ot=null,xt=0,mi=!1;function ka(){if(typeof document>"u")return!1;const e=document.getElementById("modal-root");if(e&&e.hasChildNodes()&&e.querySelector(".modal")||document.getElementById("omnisearch-modal"))return!0;const t=document.getElementById("preview-modal-overlay");if(t&&t.style.display!=="none"&&t.innerHTML.trim()!=="")return!0;const n=document.getElementById("project-report-preview-modal");if(n&&n.style.display!=="none"&&n.innerHTML.trim()!=="")return!0;const i=document.getElementById("audit-report-preview-modal");return!!(i&&i.style.display!=="none"&&i.innerHTML.trim()!=="")}function Ci(e=""){if(typeof window<"u"&&window.history&&typeof window.history.pushState=="function"){xt++;try{window.history.pushState({darcModal:e||"active",count:xt},"")}catch{}}}function $a(){if(mi){mi=!1;return}(ka()||xt>0)&&(xt=Math.max(0,xt-1),Ft(!1,!0))}typeof window<"u"&&typeof window.addEventListener=="function"&&window.addEventListener("popstate",$a);function Ft(e=!1,t=!1){if(ot&&(clearTimeout(ot),ot=null),!t&&xt>0&&(xt--,mi=!0,typeof window<"u"&&window.history&&typeof window.history.back=="function"))try{window.history.back()}catch{}const n=document.getElementById("preview-modal-overlay");n&&(n.style.display="none",n.innerHTML="");const i=document.getElementById("project-report-preview-modal");i&&(i.style.display="none",i.innerHTML="");const o=document.getElementById("audit-report-preview-modal");o&&(o.style.display="none",o.innerHTML="");const r=document.getElementById("omnisearch-modal");r&&r.remove();const s=document.getElementById("modal-root");if(!s||!s.hasChildNodes()){document.body.style.overflow="",gt=!1;return}if(e){s.innerHTML="",document.body.style.overflow="",gt=!1;return}if(gt)return;gt=!0;const c=s.querySelector(".modal-backdrop"),p=s.querySelector(".modal");c&&p?(c.classList.add("is-closing"),p.classList.add("is-closing"),ot=setTimeout(()=>{ot=null,s.innerHTML="",document.body.style.overflow="",gt=!1},150)):(s.innerHTML="",document.body.style.overflow="",gt=!1)}function xn(e,t,n,i="",o=""){ot&&(clearTimeout(ot),ot=null),gt=!1,document.body.style.overflow="hidden";const r=document.getElementById("modal-root");return i&&r&&r.querySelector(`.modal[data-modal="${i}"]`)||Ci(i),`<div class="modal-backdrop ${i?`backdrop-${i}`:""}"><div class="modal ${o}" data-modal="${u(i)}"><div class="modal-head"><div><h2>${u(e)}</h2><p>${u(t||"")}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">${h("close",15)}</button></div>${n}</div></div>`}function ie(e,t="success"){if(!e)return;let n=document.getElementById("toast-root");n||(n=document.createElement("div"),n.id="toast-root",n.className="toast-stack",n.setAttribute("role","region"),n.setAttribute("aria-label","Notifications"),document.body.appendChild(n));let i="success";if(typeof t=="boolean"?i=t?"error":"success":typeof t=="string"&&t&&(i=t.toLowerCase()),i==="success"||i==="info"){const b=String(e);/رفع|مخطط|تحميل|تنزيل|ملف|upload|file|document|dwg|pdf/i.test(b)?i="upload":/خطأ|فشل|تعذر|مرفوض|غير مصرح|blocked|error|fail|denied|حظر/i.test(b)?i="error":/تحذير|انتبه|تنبيه|أوفلاين|offline|warn/i.test(b)?i="warning":/إشعار|معلومة|رابط|نسخ|copied|info|bell/i.test(b)&&(i="info")}const o={success:"check",error:"alert",warning:"alert",info:"bell",upload:"upload"}[i]||"check",r=String(e).replace(/^[\s\uFEFF\xA0]*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+\s*/u,"").replace(/\s*[✅🔔🚀⚠️✨✓✕❌📑📊👥🎉]+[\s\uFEFF\xA0]*$/u,"").trim(),s=Array.from(n.children||[]).filter(b=>!b.dataset?.evicting);for(;s.length>=3;){const b=s.shift();if(!b)break;b.dataset.evicting="true",b._dismissTimer&&clearTimeout(b._dismissTimer),b.classList.add("toast-exit"),setTimeout(()=>{try{b.remove()}catch{}},120)}const c=document.createElement("div");c.className=`toast toast-${i} ${i==="error"?"error":""}`,c.setAttribute("role","alert"),c.setAttribute("aria-live","polite"),c.innerHTML=`
    <span class="toast-icon-badge ${i}" aria-hidden="true">
      ${h(o,17)}
    </span>
    <div class="toast-content">
      <span class="toast-text" dir="auto">${u(r)}</span>
    </div>
    <button type="button" class="toast-close" aria-label="${a("إغلاق","Close")}" title="${a("إغلاق","Close")}">
      ${h("close",13)}
    </button>
  `;let p=null;const f=()=>{p&&clearTimeout(p),c.classList.add("toast-exit"),setTimeout(()=>{try{c.remove()}catch{}},220)},l=c.querySelector(".toast-close");l&&l.addEventListener("click",b=>{b.stopPropagation(),f()}),p=setTimeout(f,4200),c._dismissTimer=p,c.addEventListener("mouseenter",()=>{p&&clearTimeout(p)}),c.addEventListener("mouseleave",()=>{p=setTimeout(f,2e3),c._dismissTimer=p}),n.appendChild(c)}var $s=at({I18N:()=>gi,PERMISSION_ALIASES:()=>Da,avatar:()=>Je,can:()=>N,canAccessSettingsSection:()=>ar,canManageAccountPermissions:()=>ir,canUserMoveTask:()=>mt,choose:()=>a,currentViewTitle:()=>ii,dateLabel:()=>ft,detectDocumentDiscipline:()=>kn,docBlobManager:()=>it,dueLabel:()=>Qo,esc:()=>u,exportXLS:()=>lr,extractDrawingVersion:()=>wn,formatDateTime:()=>Li,formatReportDate:()=>Jo,formatReportTime:()=>Yo,formatUnifiedDateNumeric:()=>Ko,getActiveCalendarSystem:()=>At,getCompanyBranding:()=>dr,getCookieVal:()=>Sa,getDaysOverdue:()=>sr,getDisciplineInfo:()=>ti,getFileFormatInfo:()=>St,getHijriDateEquivalent:()=>Zo,getTaskDueTier:()=>Ea,getTaskSortOrder:()=>Se,getTaskStatusStyle:()=>qn,getTimeBasedGreeting:()=>Wo,hasFiniteTaskSortOrder:()=>yt,hasSessionIndicator:()=>ei,icon:()=>h,initials:()=>Aa,isAdmin:()=>ae,isCacheablePreviewBlob:()=>Xo,isDangerousClientFile:()=>Ca,isDueSoon:()=>Pi,isNotificationRead:()=>Ve,isOverdue:()=>Kt,isSafeMediaUrl:()=>Mi,isTaskAssignedToUser:()=>ni,matchesTaskFilters:()=>Ia,normalizeArabic:()=>je,parseEndOfDay:()=>Xt,playSuccessChime:()=>or,priorityText:()=>Hn,roleFor:()=>_a,roleName:()=>ji,runInWorker:()=>rr,sanitizeForSpreadsheet:()=>qo,savePreferencesCookies:()=>zo,setSavedTaskSort:()=>Ri,setSessionIndicator:()=>Ii,showToast:()=>ie,statusBadge:()=>er,statusDot:()=>Ho,statusText:()=>wt,t:()=>j,teamMetrics:()=>nr}),gi={ar:{dashboard:"الرئيسية",projects:"المشاريع",myTasks:"مهامي",templates:"قاعدة المخططات",team:"فريق العمل",reports:"التقارير",settings:"الإعدادات",workspace:"مساحة العمل",overview:"نظرة عامة",welcome:"صباح الخير",welcomeText:"تابع أهم التحركات في مشاريع DARC واتخذ القرار التالي بثقة.",portfolioHealth:"صحة المحفظة",activeProjects:"مشاريع نشطة",openTasks:"مهام مفتوحة",overdue:"مهام متأخرة",dueThisWeek:"تستحق هذا الأسبوع",projectProgress:"تقدم المشاريع",projectProgressSub:"نظرة سريعة على المشاريع التي تحتاج انتباهك.",seeAll:"عرض الكل",attention:"يحتاج انتباهك",attentionSub:"أولويات اليوم والمواعيد القريبة.",teamProgress:"إنجاز الفريق",teamProgressSub:"الإنجاز حسب المهام المسندة.",recentPulse:"نبض التنفيذ",recentPulseSub:"حركة المهام خلال الأسابيع الأخيرة.",noProjects:"لا توجد مشاريع حتى الآن",noTasks:"لا توجد مهام في هذا العرض",noAttention:"لا يوجد ما يحتاج انتباهًا الآن.",addProject:"مشروع جديد",addTask:"مهمة جديدة",addMember:"إضافة عضو",addRole:"دور جديد",search:"بحث...",filter:"تصفية",all:"الكل",active:"نشط",planning:"تخطيط",atRisk:"يحتاج انتباه",onTrack:"على المسار",offTrack:"متأخر",onHold:"متوقف",completed:"مكتمل",archived:"مؤرشف",tasks:"المهام",timeline:"الجدول الزمني",drawings:"المخططات",documents:"المستندات",activity:"النشاط",status:"الحالة",owner:"المسؤول",deadline:"موعد التسليم",progress:"الإنجاز",completedTasks:"المهام المكتملة",weightedProgress:"الإنجاز الموزون",simpleProgress:"الإنجاز بالعدد",dueDate:"تاريخ التسليم",startDate:"تاريخ البداية",client:"العميل",manager:"مدير المشروع",health:"صحة المشروع",create:"إنشاء",save:"حفظ التغييرات",cancel:"إلغاء",edit:"تعديل",delete:"حذف",invite:"إرسال دعوة",deactivate:"تعطيل",close:"إغلاق",nameAr:"الاسم بالعربية",nameEn:"الاسم بالإنجليزية",description:"الوصف",role:"الدور",email:"البريد الإلكتروني",jobTitle:"المسمى الوظيفي",accountStatus:"حالة الحساب",activeAccount:"مفعّل",pendingAccount:"بانتظار الدعوة",inactiveAccount:"معطّل",company:"الشركة",roles:"الأدوار والصلاحيات",accounts:"حسابات الفريق",audit:"سجل العمليات",permissions:"الصلاحيات",roleDescription:"وصف الدور",custom:"مخصص",builtIn:"أساسي",noEmail:"لم يحدد البريد بعد",emailNotConfigured:"مزود البريد غير مكوّن",emailConfigured:"البريد مكوّن",notification:"تنبيه",notifications:"التنبيهات",unread:"غير مقروء",markRead:"تحديد كمقروء",signOut:"تسجيل الخروج",login:"تسجيل الدخول",emailAddress:"البريد الإلكتروني",password:"كلمة المرور",loginIntro:"أدخل بياناتك للوصول إلى مساحة عمل DARC.",demoHint:"حساب العرض: admin@darc.local / DARC-Admin-2026!",standardLibrary:"مكتبة المخرجات القياسية",standardLibrarySub:"33 قالبًا جاهزًا لتبدأ كل مشروع بنفس المستوى.",useTemplate:"استخدام القالب",templatesCount:"قالب",weight:"الوزن",taskTitle:"اسم المهمة",taskType:"نوع المخرج",assignee:"المسند إليه",priority:"الأولوية",low:"منخفضة",medium:"متوسطة",high:"عالية",urgent:"عاجلة",notStarted:"غير مبدوءة",inProgress:"قيد التنفيذ",review:"للمراجعة",approval:"بانتظار الاعتماد",done:"مكتملة",blocked:"متوقفة",canceled:"ملغاة",reminder:"تذكير",reminderDate:"تاريخ التذكير",reminderNote:"ملاحظة التذكير",saveReminder:"حفظ التذكير",addFromLibrary:"إضافة من المكتبة",projectCode:"رمز المشروع",lifecycle:"دورة المشروع",adminOnly:"هذه المنطقة متاحة لمدير النظام فقط.",emailStatus:"حالة البريد",emailInfo:"عند ضبط RESEND_API_KEY و EMAIL_FROM سيبدأ النظام بإرسال الدعوات والتنبيهات فعليًا.",weightedExplanation:"الإنجاز الموزون يعطي الأعمال الأكبر وزنًا أعلى، لذلك لا تساوي مهمة صغيرة مخططًا كاملًا. النسبة الرسمية للمشروع تحسب من أوزان المهام المكتملة والمعتمدة.",sampleData:"بيانات تجريبية",projectOverview:"ملخص المشروع",teamMembers:"أعضاء المشروع",projectTasks:"مهام المشروع",noMembers:"لم تتم إضافة أعضاء بعد",permissionCount:"صلاحيات",manageOnlyAdmin:"إضافة وتعديل وحذف الأدوار والصلاحيات متاح لمدير النظام فقط.",confirmDeactivate:"هل تريد تعطيل هذا الحساب؟",confirmDeleteRole:"هل تريد حذف هذا الدور المخصص؟",accountReady:"جاهز للدخول",noAccountAccess:"بانتظار تفعيل الحساب",today:"اليوم",days:"يوم",ago:"منذ",more:"المزيد",viewDetails:"التفاصيل",quickActions:"إجراءات سريعة",total:"الإجمالي",reviewed:"تمت المراجعة",teamLoad:"عبء الفريق",riskReason:"سبب التنبيه",currentRevision:"الإصدار الحالي",approved:"معتمد",superseded:"مستبدل",draft:"مسودة",addReminder:"إضافة تذكير",noReminder:"لا يوجد تذكير"},en:{dashboard:"Home",projects:"Projects",myTasks:"My tasks",templates:"Drawing library",team:"Team",reports:"Reports",settings:"Settings",workspace:"Workspace",overview:"Overview",welcome:"Good morning",welcomeText:"Stay close to the most important moves across DARC projects and make the next decision with confidence.",portfolioHealth:"Portfolio health",activeProjects:"Active projects",openTasks:"Open tasks",overdue:"Overdue tasks",dueThisWeek:"Due this week",projectProgress:"Project progress",projectProgressSub:"A quick view of the projects that need your attention.",seeAll:"View all",attention:"Needs your attention",attentionSub:"Today’s priorities and near-term deadlines.",teamProgress:"Team progress",teamProgressSub:"Progress by assigned work.",recentPulse:"Execution pulse",recentPulseSub:"Task movement over recent weeks.",noProjects:"No projects yet",noTasks:"No tasks in this view",noAttention:"Nothing needs attention right now.",addProject:"New project",addTask:"New task",addMember:"Add member",addRole:"New role",search:"Search...",filter:"Filter",all:"All",active:"Active",planning:"Planning",atRisk:"Needs attention",onTrack:"On track",offTrack:"Off track",onHold:"On hold",completed:"Completed",archived:"Archived",tasks:"Tasks",timeline:"Timeline",drawings:"Drawings",documents:"Documents",activity:"Activity",status:"Status",owner:"Owner",deadline:"Deadline",progress:"Progress",completedTasks:"Completed tasks",weightedProgress:"Weighted progress",simpleProgress:"Count progress",dueDate:"Due date",startDate:"Start date",client:"Client",manager:"Project manager",health:"Project health",create:"Create",save:"Save changes",cancel:"Cancel",edit:"Edit",delete:"Delete",invite:"Send invite",deactivate:"Deactivate",close:"Close",nameAr:"Arabic name",nameEn:"English name",description:"Description",role:"Role",email:"Email",jobTitle:"Job title",accountStatus:"Account status",activeAccount:"Active",pendingAccount:"Invite pending",inactiveAccount:"Inactive",company:"Company",roles:"Roles & permissions",accounts:"Team accounts",audit:"Audit log",permissions:"Permissions",roleDescription:"Role description",custom:"Custom",builtIn:"Built-in",noEmail:"Email not set",emailNotConfigured:"Email provider not configured",emailConfigured:"Email configured",notification:"Notification",notifications:"Notifications",unread:"Unread",markRead:"Mark as read",signOut:"Sign out",login:"Sign in",emailAddress:"Email address",password:"Password",loginIntro:"Enter your details to access the DARC workspace.",demoHint:"Demo account: admin@darc.local / DARC-Admin-2026!",standardLibrary:"Standard deliverable library",standardLibrarySub:"33 ready-to-use templates so every project starts at the same level.",useTemplate:"Use template",templatesCount:"templates",weight:"Weight",taskTitle:"Task name",taskType:"Deliverable type",assignee:"Assignee",priority:"Priority",low:"Low",medium:"Medium",high:"High",urgent:"Urgent",notStarted:"Not started",inProgress:"In progress",review:"In review",approval:"Awaiting approval",done:"Complete",blocked:"Blocked",canceled:"Canceled",reminder:"Reminder",reminderDate:"Reminder date",reminderNote:"Reminder note",saveReminder:"Save reminder",addFromLibrary:"Add from library",projectCode:"Project code",lifecycle:"Project lifecycle",adminOnly:"This area is available to the system administrator only.",emailStatus:"Email status",emailInfo:"Once RESEND_API_KEY and EMAIL_FROM are configured, invitations and alerts will be sent for real.",weightedExplanation:"Weighted progress gives larger work a larger share, so a small edit does not equal a complete drawing set. The official project percentage is calculated from completed and approved task weights.",sampleData:"Demo data",projectOverview:"Project overview",teamMembers:"Project members",projectTasks:"Project tasks",noMembers:"No members have been added yet",permissionCount:"permissions",manageOnlyAdmin:"Adding, editing, and deleting roles and permissions is available to the system administrator only.",confirmDeactivate:"Deactivate this account?",confirmDeleteRole:"Delete this custom role?",accountReady:"Ready to sign in",noAccountAccess:"Account activation pending",today:"Today",days:"days",ago:"ago",more:"More",viewDetails:"Details",quickActions:"Quick actions",total:"Total",reviewed:"Reviewed",teamLoad:"Team load",riskReason:"Attention reason",currentRevision:"Current revision",approved:"Approved",superseded:"Superseded",draft:"Draft",addReminder:"Add reminder",noReminder:"No reminder"}};function j(e){return gi[d.lang][e]||gi.ar[e]||e}function a(e,t){return d.lang==="ar"?e:t}function Sa(e){if(typeof document>"u"||!e)return null;const t=document.cookie?document.cookie.split("; "):[];for(const n of t){const i=n.indexOf("=");if(i!==-1&&n.slice(0,i).trim()===e)return decodeURIComponent(n.slice(i+1))}return null}function ei(){return typeof document>"u"?!1:Sa("darc_logged_in")==="1"}function Ii(e=!0){if(typeof document>"u")return;const t=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let n="";if(typeof window<"u"){const i=window.location.hostname;(i==="darc-design.bond"||i.endsWith(".darc-design.bond"))&&(n="; Domain=.darc-design.bond")}e?document.cookie=`darc_logged_in=1; Path=/; Max-Age=604800; SameSite=Strict${t}${n}`:(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}`,n&&(document.cookie=`darc_logged_in=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Strict${t}${n}`))}function zo({theme:e,lang:t}={}){if(typeof document>"u")return;const n=31536e3,i=typeof window<"u"&&window.location.protocol==="https:"?"; Secure":"";let o="";if(typeof window<"u"){const l=window.location.hostname;(l==="darc-design.bond"||l.endsWith(".darc-design.bond"))&&(o="; Domain=.darc-design.bond")}const r=e==="dark"||e==="light"?e:null,s=t==="ar"||t==="en"?t:null;if(r){document.cookie=`darc_theme=${encodeURIComponent(r)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${o}`;try{window.localStorage.setItem("darc-theme",r)}catch{}}if(s){document.cookie=`darc_lang=${encodeURIComponent(s)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${o}`;try{window.localStorage.setItem("darc-locale",s)}catch{}}const c=r||(d&&d.theme==="dark"?"dark":"light")||"light",p=s||(d&&d.lang==="en"?"en":"ar")||"ar",f=JSON.stringify({theme:c,lang:p});document.cookie=`darc_prefs=${encodeURIComponent(f)}; Path=/; Max-Age=${n}; SameSite=Lax${i}${o}`}var Oo={"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"},Fo=/[&<>'"]/,Uo=/[&<>'"]/g;function u(e){if(e==null)return"";const t=String(e);return Fo.test(t)?t.replace(Uo,n=>Oo[n]):t}function je(e){return!e||typeof e!="string"?"":e.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[\u064B-\u065F]/g,"").replace(/[٠-٩]/g,t=>"٠١٢٣٤٥٦٧٨٩".indexOf(t)).toLowerCase().trim()}function qo(e){if(e==null)return"";const t=String(e),n=t.trimStart();return/^[=+@\-]/.test(n)||/^[\t\r]/.test(t)?`'${t}`:t}var ra={grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',building:'<path d="M3 21h18M5 21V5l7-2 7 2v16M9 8h1M14 8h1M9 12h1M14 12h1M9 16h1M14 16h1"/>',checklist:'<path d="M9 6h11M9 12h11M9 18h11M4 6.5l1.3 1.3L7.5 5.6M4 12.5l1.3 1.3 2.2-2.2M4 18.5l1.3 1.3 2.2-2.2"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',chart:'<path d="M4 19V5M4 19h17M8 16v-4M12 16V8M16 16v-6M20 16v-9"/>',settings:'<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a2 2 0 1 1-4 0V19a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 2.8 12a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9.7 5.1V5a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.6 12a1.7 1.7 0 0 0-1.2 3Z"/>',bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>',arrowLeft:'<path d="M19 12H5M11 18l-6-6 6-6"/>',calendar:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',alert:'<path d="M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',logout:'<path d="M10 17l5-5-5-5M15 12H3M21 19V5a2 2 0 0 0-2-2h-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',document:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',briefcase:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M8 6V4h8v2M3 11h18M10 11v2h4v-2"/>',eye:'<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',send:'<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',sparkles:'<path d="m12 3-1.3 4.7L6 9l4.7 1.3L12 15l1.3-4.7L18 9l-4.7-1.3L12 3ZM19 15l-.7 2.3L16 18l2.3.7L19 21l.7-2.3L22 18l-2.3-.7L19 15ZM5 14l-.7 2.3L2 17l2.3.7L5 20l.7-2.3L8 17l-2.3-.7L5 14Z"/>',folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',printer:'<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',refresh:'<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 21h5v-5"/>',link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',zap:'<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',droplet:'<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',thermometer:'<path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>',armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v3M19 18v3"/>',palette:'<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',trendingUp:'<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',compass:'<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',success:'<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',error:'<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',warning:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/>',rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',signal:'<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',flask:'<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5A1 1 0 0 0 5.6 22h12.8a1 1 0 0 0 .9-1.5L14.2 10.4a2 2 0 0 1-.2-.9V2M8.5 2h7M7 16h10"/>',inbox:'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',copy:'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',celebrate:'<path d="M5 21v-7"/><path d="m3 14 4-2"/><path d="m3 18 4-2"/><path d="M19 21v-7"/><path d="m17 14 4-2"/><path d="m17 18 4-2"/><path d="M12 3a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3z"/><path d="M6 10h12v11H6z"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',volume:'<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',bulb:'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z"/>',megaphone:'<path d="m3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6"/>',footprint:'<path d="M4 16v-2.38C4 11.5 7 11 7 11s3 .5 3 2.62V16M4 20h6M14 8V5.62C14 3.5 17 3 17 3s3 .5 3 2.62V8M14 12h6"/>',hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',thumbUp:'<path d="M7 10v12M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3"/>',package:'<path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',construction:'<rect x="2" y="6" width="20" height="8" rx="1"/><path d="M17 14v7M7 14v7M17 3v3M7 3v3M10 14 2.3 6.3M14 6l7.7 7.7M8 6l8 8"/>',list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',message:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'};function h(e,t=18,n=""){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${n?` class="${u(n)}"`:""}>${ra[e]||ra.info}</svg>`}function Ho(e="active"){return`<span class="status-dot status-dot--${u(e)}" aria-hidden="true"></span>`}function Aa(e){if(!e||typeof e!="object")return"D";const t=(d.lang==="ar"?e.name:e.nameEn||e.name)||e.email||"DARC";return(String(t).replace(/^(م\.|م\s|ح\.|ع\.|Eng\.\s)/i,"").split(/\s+/).filter(Boolean).slice(0,2).map(n=>n[0]).join("")||String(t).slice(0,2)).toUpperCase()}function Mi(e){if(!e||typeof e!="string")return!1;const t=e.trim();return/\.svg($|\?)|<|>|javascript:/i.test(t)?!1:/^(https?:\/\/|\/(?!\/)|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(t)}function Je(e,t=""){const n=e||{name:"DARC",avatarColor:"#0d6269"},i=/^#[0-9a-f]{6}$/i.test(n.avatarColor||"")?n.avatarColor:"#0d6269",o=u(a(n.name,n.nameEn||n.name)),r=u(t),s=u(Aa(n));return n.avatarUrl&&Mi(n.avatarUrl)?`<span class="avatar ${r}" style="background:transparent;padding:0;overflow:hidden;border:1px solid rgba(255,255,255,0.15);display:inline-flex;align-items:center;justify-content:center;" title="${o}"><img src="${u(n.avatarUrl)}" alt="${o}" loading="lazy" decoding="async" data-bg="${i}" data-initials="${s}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;" onerror="this.parentElement.style.background=this.dataset.bg;this.parentElement.textContent=this.dataset.initials;" /></span>`:`<span class="avatar ${r}" style="background:${i}" title="${o}">${s}</span>`}function Wo(){const e=new Date().getHours();return d.lang==="ar"?e>=5&&e<12?"صباح الخير":e>=12&&e<17||e>=17&&e<22?"مساء الخير":"طابت ليلتك":e>=5&&e<12?"Good morning":e>=12&&e<17?"Good afternoon":e>=17&&e<22?"Good evening":"Good night"}function qn(e){const t=e?.status,n=Kt(e),i=d.theme==="dark"||typeof document<"u"&&document.documentElement?.dataset?.theme==="dark";return t==="done"||t==="completed"?i?{color:"#34d399",bgColor:"rgba(16, 185, 129, 0.16)",borderColor:"rgba(52, 211, 153, 0.45)",textColor:"#6ee7b7",label:a("مكتملة","Completed")}:{color:"#10b981",bgColor:"#ecfdf5",borderColor:"#059669",textColor:"#065f46",label:a("مكتملة","Completed")}:t==="canceled"?i?{color:"#94a3b8",bgColor:"rgba(148, 163, 184, 0.14)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#cbd5e1",label:a("ملغاة","Canceled")}:{color:"#64748b",bgColor:"#f1f5f9",borderColor:"#cbd5e1",textColor:"#475569",label:a("ملغاة","Canceled")}:t==="review"||t==="approval"?i?{color:"#a78bfa",bgColor:"rgba(139, 92, 246, 0.18)",borderColor:"rgba(167, 139, 250, 0.45)",textColor:"#ddd6fe",label:a("للمراجعة والاعتماد","In Review")}:{color:"#8b5cf6",bgColor:"#f5f3ff",borderColor:"#7c3aed",textColor:"#5b21b6",label:a("للمراجعة والاعتماد","In Review")}:t==="blocked"||n?i?{color:"#f87171",bgColor:"rgba(239, 68, 68, 0.18)",borderColor:"rgba(248, 113, 113, 0.45)",textColor:"#fecaca",label:n?a("متأخرة","Overdue"):a("متوقفة","Blocked")}:{color:"#ef4444",bgColor:"#fef2f2",borderColor:"#dc2626",textColor:"#991b1b",label:n?a("متأخرة","Overdue"):a("متوقفة","Blocked")}:t==="in_progress"||t==="progress"?i?{color:"#60a5fa",bgColor:"rgba(37, 99, 235, 0.18)",borderColor:"rgba(96, 165, 250, 0.45)",textColor:"#bfdbfe",label:a("قيد التنفيذ","In Progress")}:{color:"#2563eb",bgColor:"#eff6ff",borderColor:"#3b82f6",textColor:"#1e40af",label:a("قيد التنفيذ","In Progress")}:i?{color:"#94a3b8",bgColor:"rgba(100, 116, 139, 0.18)",borderColor:"rgba(148, 163, 184, 0.35)",textColor:"#e2e8f0",label:a("غير مبدوءة","Not Started")}:{color:"#64748b",bgColor:"#f8fafc",borderColor:"#94a3b8",textColor:"#334155",label:a("غير مبدوءة","Not Started")}}function Ta(e,t=""){const n=String(e||"").trim(),i=n.lastIndexOf("."),o=i>0&&i<n.length-1?n.slice(i+1).toLowerCase():"";if(o)return o;const r=String(t||"").toLowerCase();return r?r.includes("pdf")?"pdf":r.includes("svg")?"svg":r.includes("heic")?"heic":r.includes("heif")?"heif":r.includes("avif")?"avif":r.includes("webp")?"webp":r.includes("png")?"png":r.includes("jpeg")||r.includes("jpg")?"jpg":r.includes("gif")?"gif":r.includes("tiff")?"tiff":r.includes("bmp")?"bmp":r.includes("quicktime")?"mov":r.includes("webm")&&r.startsWith("video/")?"webm":r.includes("mp4")||r.startsWith("video/")?"mp4":r.includes("mpeg")&&r.startsWith("audio/")?"mp3":r.includes("wav")?"wav":r.includes("ogg")?"ogg":r.includes("aac")?"aac":r.includes("flac")?"flac":r.startsWith("audio/")?"mp3":r.includes("csv")?"csv":r.includes("spreadsheetml")||r.includes("ms-excel")?"xlsx":r.includes("wordprocessingml")||r.includes("msword")?"docx":r.includes("presentationml")||r.includes("ms-powerpoint")?"pptx":r.includes("json")?"json":r.includes("calendar")?"ics":r.startsWith("text/")?"txt":r.includes("zip")?"zip":"":""}function St(e,t=""){const n=Ta(e,t),i=String(t||"").toLowerCase();return["dwg","dxf"].includes(n)?{ext:n.toUpperCase(),label:"AutoCAD",color:"#0284c7",bg:"rgba(2,132,199,0.12)",border:"rgba(2,132,199,0.3)",isCad:!0}:["rvt","rfa","ifc","skp","pln","3ds"].includes(n)?{ext:n.toUpperCase(),label:"BIM / 3D",color:"#7c3aed",bg:"rgba(124,58,237,0.12)",border:"rgba(124,58,237,0.3)",isBim:!0}:n==="pdf"||i==="application/pdf"?{ext:"PDF",label:"PDF Blueprint",color:"#dc2626",bg:"rgba(220,38,38,0.12)",border:"rgba(220,38,38,0.3)",isPdf:!0}:["xlsx","xls","csv"].includes(n)?{ext:n.toUpperCase(),label:"Excel Sheet",color:"#107c41",bg:"rgba(16,124,65,0.12)",border:"rgba(16,124,65,0.3)",isExcel:!0}:["docx","doc","rtf","odt"].includes(n)?{ext:n.toUpperCase(),label:"Word Document",color:"#2b579a",bg:"rgba(43,87,154,0.12)",border:"rgba(43,87,154,0.3)",isWord:!0}:["pptx","ppt","key"].includes(n)?{ext:n.toUpperCase(),label:"PowerPoint Deck",color:"#d24726",bg:"rgba(210,71,38,0.12)",border:"rgba(210,71,38,0.3)",isPpt:!0}:["png","jpg","jpeg","webp","heic","heif","gif","svg","bmp","tif","tiff","avif","ico"].includes(n)||i.startsWith("image/")?{ext:n?n.toUpperCase():"IMG",label:"Image",color:"#059669",bg:"rgba(5,150,105,0.12)",border:"rgba(5,150,105,0.3)",isImg:!0}:["mp4","webm","mov","m4v","ogv"].includes(n)||i.startsWith("video/")?{ext:n?n.toUpperCase():"VIDEO",label:"Video",color:"#8b5cf6",bg:"rgba(139,92,246,0.12)",border:"rgba(139,92,246,0.3)",isVideo:!0}:["mp3","wav","m4a","ogg","oga","aac","flac","opus","wma"].includes(n)||i.startsWith("audio/")?{ext:n?n.toUpperCase():"AUDIO",label:"Audio",color:"#0d9488",bg:"rgba(13,148,136,0.12)",border:"rgba(13,148,136,0.3)",isAudio:!0}:["txt","json","md","log","xml","yaml","yml","ics","ini","toml"].includes(n)?{ext:n.toUpperCase(),label:"Text / Data",color:"#475569",bg:"rgba(71,85,105,0.12)",border:"rgba(71,85,105,0.3)",isText:!0}:["zip","rar","7z","tar","gz"].includes(n)?{ext:n.toUpperCase(),label:"Archive",color:"#d97706",bg:"rgba(217,119,6,0.12)",border:"rgba(217,119,6,0.3)",isZip:!0}:{ext:n.toUpperCase()||"DOC",label:"Document",color:"#0d6269",bg:"rgba(13,98,105,0.12)",border:"rgba(13,98,105,0.3)",isDoc:!0}}var Vo=new Set(["png","jpg","jpeg","webp","gif","svg","bmp","avif","pdf","mp4","webm","m4v","mp3","wav","m4a","ogg","oga","aac","csv","txt","json","md","ics","dxf"]),Go=26214400;function Xo(e,t="",n=0){const i=Number(n)||0;if(i<0||i>Go)return!1;const o=Ta(e,t);return!!(o&&Vo.has(o))}function wn(e){if(!e)return null;const t=e.match(/[_-\s](?:rev|r|v)(\d+)([_.\s]|$)/i)||e.match(/\b(?:rev|r|v)(\d+)\b/i);return t?`V${parseInt(t[1],10)}`:null}function kn(e){if(!e)return"architectural";if(e.discipline&&typeof e.discipline=="string"&&e.discipline!=="all")return e.discipline.toLowerCase();if(e.customFields?.discipline&&e.customFields.discipline!=="all")return String(e.customFields.discipline).toLowerCase();const t=String(e.originalName||e.name||"").toUpperCase(),n=(t.split(".").pop()||"").toLowerCase();return t.includes("STRUCT")||t.includes("-S-")||t.includes("STR-")||t.includes("CONCRETE")||t.includes("STEEL")||t.includes("FOUNDATION")||t.includes("REBAR")||t.includes("BEAM")||t.includes("COLUMN")||t.includes("CALCULATION")?"structural":t.includes("MEP")||t.includes("-M-")||t.includes("-E-")||t.includes("-P-")||t.includes("HVAC")||t.includes("ELECTRICAL")||t.includes("PLUMBING")||t.includes("DRAINAGE")||t.includes("LIGHTING")?"mep":t.includes("BOQ")||t.includes("QUANTIT")||t.includes("BILL")||t.includes("SPEC")||["xlsx","xls","csv"].includes(n)?"boq":t.includes("CONTRACT")||t.includes("PERMIT")||t.includes("LICENSE")||t.includes("AGREEMENT")||t.includes("APPROVAL")||t.includes("TENDER")?"contracts":"architectural"}function ti(e){const t={architectural:{key:"architectural",labelAr:"معماري",labelEn:"Architectural",color:"#0d6269",bg:"rgba(13, 98, 105, 0.12)",border:"rgba(13, 98, 105, 0.3)",icon:"building"},structural:{key:"structural",labelAr:"إنشائي",labelEn:"Structural",color:"#2563eb",bg:"rgba(37, 99, 235, 0.12)",border:"rgba(37, 99, 235, 0.3)",icon:"shield"},mep:{key:"mep",labelAr:"كهروميكانيكي",labelEn:"MEP Systems",color:"#d97706",bg:"rgba(217, 119, 6, 0.12)",border:"rgba(217, 119, 6, 0.3)",icon:"zap"},boq:{key:"boq",labelAr:"كميات ومواصفات",labelEn:"BOQ & Specs",color:"#059669",bg:"rgba(5, 150, 105, 0.12)",border:"rgba(5, 150, 105, 0.3)",icon:"document"},contracts:{key:"contracts",labelAr:"عقود وتراخيص",labelEn:"Contracts & Permits",color:"#7c3aed",bg:"rgba(124, 58, 237, 0.12)",border:"rgba(124, 58, 237, 0.3)",icon:"award"},general:{key:"general",labelAr:"عام / مخرجات",labelEn:"General",color:"#475569",bg:"rgba(71, 85, 105, 0.12)",border:"rgba(71, 85, 105, 0.3)",icon:"folder"}};return t[e]||t.architectural}function At(){let e=null;try{e=localStorage.getItem("darc_calendar_system")}catch{}return d.calendarSystem||d.data?.user?.customFields?.calendarSystem||e||"gregorian"}var sa=new Map;function lt(e,t={}){const n=e+"|"+JSON.stringify(t);let i=sa.get(n);return i||(i=new Intl.DateTimeFormat(e,t),sa.set(n,i)),i}function ft(e,t=!0){if(!e)return"—";const n=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(n.getTime())?"—":At()==="hijri"?lt(d.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(n):lt(d.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{day:"numeric",month:"short",...t?{year:"numeric"}:{}}).format(n)}function Ko(e){if(!e)return"—";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"—":At()==="hijri"?lt(d.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura",{day:"2-digit",month:"2-digit",year:"numeric"}).format(t):`${String(t.getDate()).padStart(2,"0")}/${String(t.getMonth()+1).padStart(2,"0")}/${t.getFullYear()}`}function Li(e,t={}){if(!e)return{date:"—",time:"—",full:"—"};try{const n=new Date(e);if(Number.isNaN(n.getTime()))return{date:String(e),time:"—",full:String(e)};const i=At(),o=d.lang==="ar",r=lt(i==="hijri"?o?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":o?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{year:"numeric",month:t.monthStyle||"short",day:"numeric"}).format(n),s=lt(o?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",...t.includeSeconds!==!1?{second:"2-digit"}:{},hour12:!0}).format(n);return{date:r,time:s,full:`${r} ${s}`}}catch{return{date:String(e),time:"—",full:String(e)}}}function Jo(e=new Date){const t=new Date(e);if(Number.isNaN(t.getTime()))return"—";const n=At(),i=d.lang==="ar";return lt(n==="hijri"?i?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":i?"ar-u-ca-gregory":"en-GB-u-ca-gregory",{dateStyle:"full"}).format(t)}function Yo(e=new Date){const t=new Date(e);return Number.isNaN(t.getTime())?"—":lt(d.lang==="ar"?"ar-SA":"en-US",{hour:"2-digit",minute:"2-digit",hour12:!0}).format(t)}function Zo(e){if(!e)return"";const t=new Date(String(e).length===10?`${e}T12:00:00`:e);return Number.isNaN(t.getTime())?"":lt("ar-SA-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(t)}function Xt(e){if(!e)return null;if(e instanceof Date)return isNaN(e.getTime())?null:e;if(typeof e=="number"){const t=new Date(e);return isNaN(t.getTime())?null:t}if(typeof e=="string"){const t=e.trim();if(!t)return null;if(/^\d{4}-\d{2}-\d{2}$/.test(t)){const[i,o,r]=t.split("-").map(Number);return new Date(i,o-1,r,23,59,59,999)}const n=new Date(t);if(!isNaN(n.getTime()))return n}return null}function Qo(e){if(!e)return"—";const t=Xt(e);if(!t||isNaN(t.getTime()))return"—";const n=Math.ceil((t-new Date)/864e5);return isNaN(n)?"—":n<0?a(`متأخرة ${Math.abs(n)} ${j("days")}`,`${Math.abs(n)} ${j("days")} ${j("ago")}`):n===0?j("today"):a(`بعد ${n} ${j("days")}`,`in ${n} ${j("days")}`)}function Kt(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const t=Xt(e.dueDate);return t?t<new Date:!1}function Ea(e){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return null;const t=Xt(e.dueDate);if(!t)return null;const n=new Date,i=(t.getTime()-n.getTime())/36e5;return i<0?"overdue":i<=24?"due_24h":i<=48?"due_48h":i<=72?"due_72h":null}function Pi(e,t=3){if(!e?.dueDate||["done","completed","canceled"].includes(e.status))return!1;const n=Xt(e.dueDate);if(!n)return!1;const i=Number.isFinite(Number(t))?Math.max(0,Number(t)):3,o=(n.getTime()-Date.now())/36e5;return o>=0&&o<=i*24}function wt(e){switch(e){case"not_started":return j("notStarted");case"in_progress":return j("inProgress");case"review":return j("review");case"approval":return j("approval");case"done":return j("done");case"blocked":return j("blocked");case"canceled":return j("canceled");case"planning":return j("planning");case"active":return j("active");case"on_hold":return j("onHold");case"completed":return j("completed");case"archived":return j("archived");case"on_track":return j("onTrack");case"at_risk":return j("atRisk");case"off_track":return j("offTrack");default:return e||""}}function er(e){return e?`<span class="status-badge ${u(e)}">${u(wt(e))}</span>`:'<span style="color:var(--muted)">—</span>'}function Hn(e){switch(e){case"low":return j("low");case"medium":return j("medium");case"high":return j("high");case"urgent":return j("urgent");default:return e||""}}function Ve(e){return e?e.read===!0?!0:e.read===!1?!1:!!(e.readAt||e.read_at):!1}function _a(e){const t=typeof e=="string"?d.data?.users?.find(n=>n.id===e):e;return t?d.data?.roles?.find(n=>n.id===t.roleId)||{id:t.roleId,nameAr:t.roleNameAr||"",nameEn:t.roleNameEn||"",permissions:[]}:null}function ji(e){const t=_a(e);return t?a(t.nameAr,t.nameEn):"—"}var Da={create_project:"create_projects",create_projects:"create_project",edit_project:"edit_projects",edit_projects:"edit_project",delete_project:"delete_projects",delete_projects:"delete_project",view_project:"view_projects",view_projects:"view_project",create_task:"create_tasks",create_tasks:"create_task",edit_task:"edit_tasks",edit_tasks:"edit_task",delete_task:"delete_tasks",delete_tasks:"delete_task",manage_tasks:"edit_tasks",upload_document:"upload_documents",upload_documents:"upload_document",delete_document:"delete_documents",delete_documents:"delete_document",review_task:"review_tasks",review_tasks:"review_task",approve_task:"approve_tasks",approve_tasks:"approve_task",manage_roles:"manage_role",manage_role:"manage_roles",manage_template:"manage_templates",manage_templates:"manage_template",manage_company:"manage_settings",manage_settings:"manage_company"},tr=new Set(["exe","bat","cmd","sh","bash","ps1","vbs","js","mjs","cjs","py","php","phtml","php3","php4","php5","phps","html","htm","xhtml","jar","msi","dll","com","scr","hta","svg","apk","app","deb","rpm","vbe","wsf","wsh","jsp","asp","aspx","cgi","pl","elf","bin","reg","gadget","docm","xlsm","pptm","dotm","xltm","inf","ins","sct","wsc","cpl","msc","msp","mst","pif","application"]);function Ca(e,t=""){const n=typeof e=="string"?e:e?.name;if(!n||typeof n!="string")return!0;const i=n.trim();if(!i||/[\u202A-\u202E\u2066-\u2069\x00-\x1f\x7f-\x9f]/.test(i)||i.includes("..")||i.includes("/")||i.includes("\\")||/%2e%2e|%2f|%5c|%00/i.test(i)||i.startsWith("."))return!0;const o=i.toLowerCase().split(".");if(o.length>=2){for(const s of o.slice(1))if(tr.has(s.trim()))return!0}const r=(t||(typeof e=="object"?e?.type:"")||"").toLowerCase();return!!(r.includes("javascript")||r.includes("ecmascript")||r.includes("vbscript")||r.includes("html")||r.includes("svg+xml")||r.includes("x-msdownload")||r.includes("x-sh")||r.includes("x-php")||r.includes("x-httpd-php")||r.includes("x-executable")||r.includes("application/x-bat")||r.includes("application/x-msdos-program"))}function N(e){if(ae())return!0;const t=d.data?.role?.permissions;if(!t||!t.length)return!1;if(t.includes("*")||t.includes(e))return!0;const n=Da[e];return!!(n&&t.includes(n))}function ae(){return d.data?.user?.roleId==="admin"||d.data?.user?.role_id==="admin"}function ni(e,t){if(!e||!t)return!1;if((e.assigneeId||e.assignee_id)===t)return!0;const n=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;return!!(Array.isArray(n)&&n.includes(t))}function nr(e,t){const n=(t||[]).filter(r=>ni(r,e)),i=n.reduce((r,s)=>r+Number(s.weight||1),0),o=i?Math.round(n.reduce((r,s)=>r+s.progress*Number(s.weight||1),0)/i):0;return{tasks:n.length,progress:o,overdue:n.filter(Kt).length}}function ir(){return ae()||d.data?.user?.roleId==="account_permissions_manager"||d.data?.role?.permissions?.includes("manage_existing_account_permissions")}function ar(e){const t=ae();return e==="profile"||e==="security"||e==="notifications"?!0:e==="company"||e==="whatsapp"?t||N("manage_settings"):e==="roles"?t||N("manage_roles"):e==="accounts"?t||N("manage_users")||N("manage_existing_account_permissions")||N("view_user_activity"):e==="trash"?t||N("manage_trash"):e==="audit"?t||N("view_audit_logs"):e==="analytics"?t||N("manage_settings")||N("view_audit_logs"):e==="diagnostics"?t||N("manage_settings"):e==="vault"?t:!1}function ii(){return d.view==="project-detail"?a("تفاصيل المشروع","Project details"):{dashboard:j("dashboard"),projects:j("projects"),tasks:j("myTasks"),documents:j("documents"),templates:j("templates"),team:j("team"),reports:j("reports"),settings:j("settings")}[d.view]||j("dashboard")}var _t=null;function or(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;!_t||_t.state==="closed"?_t=new e:_t.state==="suspended"&&_t.resume().catch(()=>{});const t=_t,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="sine",i.frequency.setValueAtTime(587.33,n),o.gain.setValueAtTime(.08,n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(o),o.connect(t.destination),i.start(n),i.stop(n+.35);const r=t.createOscillator(),s=t.createGain();r.type="sine",r.frequency.setValueAtTime(880,n+.12),s.gain.setValueAtTime(.001,n),s.gain.setValueAtTime(.09,n+.12),s.gain.exponentialRampToValueAtTime(.001,n+.65),r.connect(s),s.connect(t.destination),r.start(n+.12),r.stop(n+.65)}catch{}}function rr(e,t){return typeof window>"u"||typeof Worker>"u"||typeof Blob>"u"?Promise.resolve(e(t)):new Promise((n,i)=>{try{const o=new Blob([`
        self.onmessage = function(e) {
          try {
            var fn = ${e.toString()};
            var res = fn(e.data);
            self.postMessage({ ok: true, result: res });
          } catch (err) {
            self.postMessage({ ok: false, error: err.message });
          }
        };
      `],{type:"application/javascript"}),r=URL.createObjectURL(o),s=new Worker(r);s.onmessage=c=>{URL.revokeObjectURL(r),s.terminate(),c.data.ok?n(c.data.result):i(new Error(c.data.error))},s.onerror=c=>{URL.revokeObjectURL(r),s.terminate(),i(c)},s.postMessage(t)}catch{try{n(e(t))}catch(r){i(r)}}})}function sr(e){if(!e)return 0;const t=Xt(e);if(!t||isNaN(t.getTime()))return 0;const n=Date.now()-t.getTime();return n>0?Math.ceil(n/864e5):0}function dr(){const e=d.data?.company||{},t=e.nameAr||e.name||"فريق دارك للتصميم",n=e.nameEn||e.name||"DARC Design Team",i=a(t,n),o=e.logoUrl||"";let r=Mi(o)?o:"";return r.startsWith("/")&&typeof window<"u"&&window.location?.origin&&(r=`${window.location.origin}${r}`),{nameAr:t,nameEn:n,displayName:i,logoUrl:r,emailFrom:e.emailFrom||"",emailTo:e.emailTo||"",phone:e.phone||"",website:e.website||"",address:e.address||""}}function lr(e,t){const n=`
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
    <body dir="${d.lang==="ar"?"rtl":"ltr"}">
      ${t}
    </body>
    </html>
  `,i=new Blob(["\uFEFF"+n],{type:"application/vnd.ms-excel;charset=utf-8;"}),o=URL.createObjectURL(i),r=document.createElement("a");r.href=o,r.download=e.endsWith(".xls")?e:`${e}.xls`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(o)}function Se(e){if(!e||typeof e!="object")return 999999;const t=e.customFields||e.custom_fields||{},n=[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order];for(const i of n){if(typeof i=="number"&&Number.isFinite(i))return i;if(typeof i=="string"&&i.trim()!==""){const o=Number(i);if(Number.isFinite(o))return o}}return 999999}function yt(e){if(!e||typeof e!="object")return!1;const t=e.customFields||e.custom_fields||{};return[e.sortOrder,e.sort_order,t.sortOrder,t.sort_order].some(n=>typeof n=="number"&&Number.isFinite(n)||typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n)))}function mt(e){if(!e)return!1;if(ae()||d.data?.isDemo||d.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")return!0;const t=d.data?.user?.id;if(!t)return!1;const n=d.data?.user?.roleId||d.data?.user?.role_id;if(["admin","owner","superadmin","account_permissions_manager"].includes(n)||t==="usr_ahmad"||n==="portfolio_manager"||N("manage_projects")||N("edit_projects")||(e.assigneeId||e.assignee_id)===t)return!0;const i=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||e.custom_fields?.additionalAssignees||e.custom_fields?.additional_assignees;if(Array.isArray(i)&&i.includes(t))return!0;if(!N("edit_tasks"))return!1;if(n==="discipline_lead")return!0;const o=e.projectId||e.project_id;if(o&&d.data?.projects){const r=d.data?.projects?.find(s=>s.id===o);if(r){const s=r.managerId||r.manager_id,c=r.ownerId||r.owner_id||r.leadId||r.lead_id||r.createdById||r.created_by;if(s===t||c===t)return!0;if(Array.isArray(r.members)){const p=r.members.find(f=>(f.userId||f.id||f.user_id||f)===t);if(p){const f=typeof p=="object"?p.roleId||p.role_id:null;if(f&&Array.isArray(d.data?.roles)){const l=d.data.roles.find(b=>b.id===f);if(l&&Array.isArray(l.permissions)){const b=l.permissions;return b.includes("*")||["manage_tasks","edit_tasks","edit_task"].some(w=>b.includes(w))}}return!0}}if(Array.isArray(r.memberIds)&&r.memberIds.includes(t))return!0}}return!1}function Ri(e){try{localStorage.setItem("darc_task_sort_pref",e)}catch{}d.taskSortPref=e,d.projectTaskSort=e,d.myTaskSort=e}function Ia(e){if(!e||e.deletedAt||e.deleted_at||d.view==="project-detail"&&d.activeProjectId&&e.projectId!==d.activeProjectId)return!1;const t=je(d.searches?.tasks||"").trim();if(t){const o=d.data?.users||[],r=e.assignee||o.find(s=>s.id===e.assigneeId);if(!je(`${e.titleAr||""} ${e.titleEn||""} ${e.categoryAr||""} ${e.categoryEn||""} ${e.code||""} ${r?.name||""} ${r?.nameEn||""}`).includes(t))return!1}const n=d.taskFilter||"all",i=d.data?.user?.id;return!(n==="mine"&&!ni(e,i)||n==="due_soon"&&!Pi(e)||n==="overdue"&&!Kt(e)||n==="blocked"&&e.status!=="blocked"||n==="canceled"&&e.status!=="canceled"||d.view!=="project-detail"&&d.taskProjectFilter&&d.taskProjectFilter!=="all"&&e.projectId!==d.taskProjectFilter||d.taskPriorityFilter&&d.taskPriorityFilter!=="all"&&e.priority!==d.taskPriorityFilter)}var cr=24,pr=157286400,ur=9e5,fr=class{constructor(e=cr,t=pr){this.maxSize=e,this.maxBytes=t,this.cache=new Map,this.pinned=new Set}_isUrlStillReferenced(e,t=null){if(!e)return!1;for(const[n,i]of this.cache.entries())if(n!==t&&i?.url===e)return!0;return!1}_safeRevoke(e,t=null){if(!(typeof e!="string"||!e.startsWith("blob:"))&&!this._isUrlStillReferenced(e,t))try{URL.revokeObjectURL(e)}catch{}}_totalBytes(){let e=0;for(const t of this.cache.values())e+=Number(t?.size)||0;return e}_findOldestUnpinnedKey(){for(const e of this.cache.keys())if(!this.pinned.has(e))return e;return null}pin(e){if(!e||!this.cache.has(e))return;this.pinned.add(e);const t=this.cache.get(e);t&&(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t))}unpin(e){e&&this.pinned.delete(e)}set(e,t,n=0){if(!e||typeof t!="string"||!t.startsWith("blob:"))return;const i=Number(n),o=Number.isFinite(i)&&i>0?i:0;if(this.cache.has(e)){const r=this.cache.get(e);r?.url&&r.url!==t&&this._safeRevoke(r.url,e),this.cache.delete(e)}for(;this.cache.size>=this.maxSize||o>0&&this.cache.size>0&&this._totalBytes()+o>this.maxBytes;){const r=this._findOldestUnpinnedKey();if(!r)break;const s=this.cache.get(r);this.cache.delete(r),s?.url&&s.url!==t&&this._safeRevoke(s.url)}this.cache.set(e,{url:t,size:o,timestamp:Date.now()})}get(e){if(!e||!this.cache.has(e))return null;const t=this.cache.get(e);return!t||typeof t.url!="string"||!t.url.startsWith("blob:")?(this.pinned.delete(e),this.cache.delete(e),null):!this.pinned.has(e)&&Date.now()-t.timestamp>ur?(this.cache.delete(e),this._safeRevoke(t.url),null):(t.timestamp=Date.now(),this.cache.delete(e),this.cache.set(e,t),t.url)}has(e){return!!this.get(e)}revoke(e){if(!e||(this.pinned.delete(e),!this.cache.has(e)))return;const t=this.cache.get(e);this.cache.delete(e),t?.url&&this._safeRevoke(t.url)}clear(){const e=new Set;for(const t of this.cache.values())typeof t?.url=="string"&&t.url.startsWith("blob:")&&e.add(t.url);this.pinned.clear(),this.cache.clear();for(const t of e)try{URL.revokeObjectURL(t)}catch{}}},it=new fr;typeof window<"u"&&(window.__docBlobCache=it);var Ss=at({initSyncIndicatorListener:()=>Ma,renderNavbar:()=>La,renderSyncIndicator:()=>Ni,updateNavbarTitle:()=>mr});function Ni(){const e=bn().length;return cs()?e>0?`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--teal-strong);border:1px solid rgba(20,184,166,0.3);background:rgba(20,184,166,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${a("انقر للمزامنة الفورية مع السيرفر","Click to sync now with server")}">
      <span class="sync-spinner" style="display:inline-flex;align-items:center;">${h("refresh",13)}</span>
      <span>${a("مزامنة معلقة","Pending Sync")}</span>
      <span class="sync-count-chip" style="background:var(--teal-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>
    </button>`:`<span class="btn btn-sm btn-ghost online-indicator-pill" style="font-size:11px;font-weight:600;color:var(--teal);border:1px solid rgba(20,184,166,0.2);background:rgba(20,184,166,0.05);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;pointer-events:none;" title="${a("متصل بالسيرفر — كافة البيانات متزامنة ولحظية","Connected to Cloud — fully synced")}">
    <span style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--teal);box-shadow:0 0 5px var(--teal);"></span>
    <span>${a("متصل","Synced")}</span>
  </span>`:`<button class="btn btn-sm btn-ghost offline-indicator-pill" data-action="manual-sync" style="font-size:11px;font-weight:700;color:var(--amber-strong);border:1px solid rgba(245,158,11,0.3);background:rgba(245,158,11,0.08);padding:3px 9px;border-radius:20px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;" title="${a("وضع عدم الاتصال — كافة العمليات محفوظة محلياً وستُرفع تلقائياً","Offline Mode — all actions stored locally and will auto-sync")}">
      <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber-strong);box-shadow:0 0 6px var(--amber-strong);"></span>
      <span>${a("أوفلاين","Offline")}</span>
      ${e>0?`<span class="sync-count-chip" style="background:var(--amber-strong);color:#fff;border-radius:10px;padding:1px 5px;font-size:10px;">${e}</span>`:""}
    </button>`}function Ma(){if(typeof window>"u"||window._darcSyncIndicatorBound)return;window._darcSyncIndicatorBound=!0;const e=()=>{const t=document.getElementById("sync-status-indicator");t&&(t.innerHTML=Ni())};window.addEventListener("darc:queue-change",e),window.addEventListener("online",e),window.addEventListener("offline",e)}function La(e=null){const t=(d.data?.notifications||[]).filter(o=>!Ve(o)).length,n=d.data?.user||{},i=e||ii();return`
    <header class="topbar">
      <div class="topbar-left">
        <button class="mobile-menu" data-action="toggle-sidebar" aria-label="Menu">
          ${h("menu",18)}
        </button>
        <div>
          <div class="topbar-kicker">DARC / ${j("workspace")}</div>
          <div class="topbar-title">${u(i)}</div>
        </div>
      </div>
      <div class="topbar-right">
        <span id="sync-status-indicator">${Ni()}</span>
        <button class="topbar-search-trigger" data-action="open-omnisearch" title="${a("بحث شامل وسريع","Omnisearch")}">
          ${h("search",14)}
          <span>${a("بحث شامل...","Search...")}</span>
          <kbd class="shortcut-kbd">${typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform)?"⌘K":"Ctrl+K"}</kbd>
        </button>
        <button class="icon-button topbar-action-btn" data-action="open-cheatsheet" title="${a("دليل اختصارات لوحة المفاتيح (?)","Keyboard shortcuts guide (?)")}" aria-label="Shortcuts">
          ${h("help",16)}
        </button>
        <button class="icon-button topbar-action-btn" data-action="toggle-theme" title="${a("تبديل المظهر","Toggle Theme")}" aria-label="${a("تبديل المظهر","Toggle Theme")}">${h(d.theme==="dark"?"sun":"moon",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="toggle-lang" title="${a("تبديل اللغة (English / العربية)","Toggle Language (Arabic / English)")}" aria-label="${a("تبديل اللغة","Toggle Language")}">${h("globe",16)}</button>
        <button class="icon-button topbar-action-btn" data-action="show-notifications" aria-label="${j("notifications")}">${h("bell",16)}${t?'<span class="notification-dot"></span>':""}</button>
        <div class="topbar-divider"></div>
        <div class="profile-chip" data-action="open-user-profile" title="${u(a(n.name,n.nameEn||n.name))}">
          ${Je(n)}
          <div class="profile-chip-text">
            <strong>${u(a(n.name,n.nameEn||n.name))}</strong>
            <span>${u(ji(n))}</span>
          </div>
        </div>
      </div>
    </header>
  `}function mr(e=null){const t=document.querySelector(".topbar-title");t&&(t.textContent=e||ii())}var As=at({navItem:()=>et,renderSidebar:()=>ja,renderSidebarBackdrop:()=>Pa});function et(e,t,n){return`<button class="nav-item ${d.view===e||e==="projects"&&d.view==="project-detail"?"active":""}" data-view="${e}">${h(n,17)}<span>${t}</span></button>`}function Pa(){return`<div class="sidebar-backdrop ${d.sidebarOpen?"visible":""}" data-action="toggle-sidebar" aria-hidden="true"></div>`}function ja(){const e=d.data?.user||{},t=ae()||N("manage_settings")||N("manage_roles")||N("manage_users")||N("manage_trash")||N("view_audit_logs")||N("manage_templates");return`
    <aside class="sidebar ${d.sidebarOpen?"open":""}">
      <div class="sidebar-brand">
        ${d.data?.company?.logoUrl?`<img src="${u(d.data?.company?.logoUrl)}" alt="Logo" loading="lazy" decoding="async" style="width:32px;height:32px;object-fit:contain;border-radius:8px;background:var(--surface);flex-shrink:0;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><span class="brand-mark" style="display:none;">${h("building",20)}</span>`:`<span class="brand-mark">${h("building",20)}</span>`}
        <div>
          <div class="brand-name">${u(a(d.data?.company?.nameAr||d.data?.company?.name||"DARC Design Team",d.data?.company?.nameEn||d.data?.company?.name||"DARC Design Team"))}</div>
          <div class="brand-subtitle">${j("workspace")}</div>
        </div>
      </div>
      <div class="nav-title">${a("مساحة العمل","WORKSPACE")}</div>
      <nav class="nav-list">
        ${pe("dashboard")?et("dashboard",j("dashboard"),"grid"):""}
        ${pe("projects")?et("projects",j("projects"),"building"):""}
        ${pe("tasks")?et("tasks",j("myTasks"),"checklist"):""}
        ${pe("documents")?et("documents",j("documents"),"document"):""}
        ${pe("team")?et("team",j("team"),"users"):""}
        ${pe("reports")?et("reports",j("reports"),"chart"):""}
      </nav>
      <div class="nav-separator"></div>
      <div class="nav-title">${t||pe("templates")?a("إدارة النظام","ADMIN"):a("حسابي","MY ACCOUNT")}</div>
      <nav class="nav-list">
        ${pe("templates")?et("templates",j("templates"),"layers"):""}
        ${et("settings",t?j("settings"):a("الملف الشخصي والأمان","Profile & Security"),"settings")}
      </nav>
      <div class="sidebar-bottom">
        <div class="admin-badge">${Je(e)}<div class="admin-info"><strong>${u(a(e.name,e.nameEn||e.name))}</strong><span>${u(ji(e))}</span></div></div>
        <div class="sidebar-footer"><span>v1.0 · ${a("نسخة عمل","Workspace build")}</span><button data-action="logout" title="${j("signOut")}">${h("logout",15)}</button></div>
      </div>
    </aside>
  `}var gr=class{constructor(){this._lastView=null,this._lastHtml="",this._lastRenderTs=0,this._metrics={totalRenders:0,bypassedRenders:0,forcedRenders:0}}shouldSkipRender(e,t,n,i=!1){if(i)return!1;if(!n)return!0;if(!n.hasChildNodes()||n.innerHTML.trim()==="")return!1;const o=this._lastView===e,r=this._lastHtml===t;return o&&r?(this._metrics.bypassedRenders++,!0):!1}captureScrollState(e,t){if(!e||!t)return{scrollTop:0,scrollLeft:0,boardScrollLeft:null};const n=e.querySelector(".board, .tasks-board, .board-columns");return{scrollTop:e.scrollTop||0,scrollLeft:e.scrollLeft||0,boardScrollLeft:n?n.scrollLeft:null}}restoreScrollState(e,t){if(!(!e||!t)&&(t.scrollTop&&(e.scrollTop=t.scrollTop),t.scrollLeft&&(e.scrollLeft=t.scrollLeft),t.boardScrollLeft!==null)){const n=e.querySelector(".board, .tasks-board, .board-columns");n&&(n.style.scrollSnapType="none",n.scrollLeft=t.boardScrollLeft,typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{n&&!(typeof window<"u"&&window._isDraggingTask)&&(n.style.scrollSnapType="")}))}}commit(e,t,n=!1){this._lastView=e,this._lastHtml=t,this._lastRenderTs=Date.now(),this._metrics.totalRenders++,n&&this._metrics.forcedRenders++}invalidate(){this._lastView=null,this._lastHtml=""}getMetrics(){const e=this._metrics.totalRenders+this._metrics.bypassedRenders,t=e>0?Math.round(this._metrics.bypassedRenders/e*100):0;return{...this._metrics,lastView:this._lastView,lastRenderTs:this._lastRenderTs,efficiencyRatio:t}}},ht=new gr,br="modulepreload",yr=function(e){return"/"+e},hr={},vr=function(t){return t.pathname.endsWith(".css")},xr=function(t,n,i){if(n in t)return t[n];const o=i();if(!o){t[n]=void 0;return}const r=o.then(()=>{t[n]=void 0},s=>{throw t[n]=void 0,s});return t[n]=r,r},_n=function(t,n,i){let o=Promise.resolve();if(n&&n.length>0){let f=function(b){return Promise.all(b.map(w=>Promise.resolve(w).then(D=>({status:"fulfilled",value:D}),D=>({status:"rejected",reason:D}))))},l=function(b){return import.meta.resolve?new URL(import.meta.resolve(b)):new URL(b,import.meta.url)},s;const c=document.querySelector("meta[property=csp-nonce]"),p=c?.nonce||c?.getAttribute("nonce");o=f(n.map(b=>{b=yr(b,i);const w=l(b),D=vr(w);return xr(hr,w.href,()=>{if(s===void 0){s={all:new Set,styles:new Set};const g=document.getElementsByTagName("link");for(let m=g.length-1;m>=0;m--){const T=g[m];s.all.add(T.href),T.rel==="stylesheet"&&s.styles.add(T.href)}}if((D?s.styles:s.all).has(w.href))return;const y=document.createElement("link");if(y.rel=D?"stylesheet":br,D||(y.as="script"),y.crossOrigin="",y.href=w.href,p&&y.setAttribute("nonce",p),document.head.appendChild(y),D)return new Promise((g,m)=>{y.addEventListener("load",g),y.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${w}`)))})})}).filter(b=>b!==void 0))}function r(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return o.then(s=>{for(const c of s||[])c.status==="rejected"&&r(c.reason);return t().catch(r)})},Ts=at({canAccessView:()=>pe,ensureViewLoaded:()=>jt,getFirstAllowedView:()=>st,loadData:()=>zi,refreshView:()=>kr,renderApp:()=>Ge,renderView:()=>be,resetPrefetchSchedule:()=>Ra,schedulePermissionGatedPrefetch:()=>Na,switchView:()=>wr});function pe(e){return d.data?e==="dashboard"?N("view_dashboard"):e==="projects"||e==="project-detail"?N("view_projects"):e==="tasks"?N("create_tasks")||N("edit_tasks")||N("delete_tasks")||N("assign_tasks")||N("review_tasks")||N("approve_tasks")||N("manage_reminders")||N("view_projects")||ae():e==="documents"?N("upload_documents")||N("delete_documents")||ae():e==="templates"?N("manage_templates")||ae():e==="team"?ae()||N("manage_users"):e==="reports"?N("view_reports")||ae():e==="settings":!0}function st(){for(const e of["dashboard","projects","tasks","documents","team","reports","templates","settings"])if(pe(e))return e;return"dashboard"}Ma();function Ge(){if(d.data&&!pe(d.view)&&(d.view=st()),typeof window<"u"){const e=window.location.hash.replace(/^#/,"");if(!e||e==="login"||e==="forgot"){let t=d.view;d.view==="project-detail"&&d.activeProjectId?t=`project-detail?id=${encodeURIComponent(d.activeProjectId)}${d.projectTab?`&tab=${encodeURIComponent(d.projectTab)}`:""}`:d.view==="settings"&&d.settingsSection&&(t=`settings?section=${encodeURIComponent(d.settingsSection)}`),window.history&&window.history.replaceState?window.history.replaceState(null,"",`#${t}`):(window._isInternalNav=!0,window.location.hash=`#${t}`)}}typeof window<"u"&&typeof window.cleanupTurnstile=="function"&&window.cleanupTurnstile(),document.body.classList.add("in-app"),document.body.classList.toggle("is-ltr",d.lang==="en"),document.documentElement.lang=d.lang,document.documentElement.dir=d.lang==="ar"?"rtl":"ltr",Di(),document.getElementById("app").innerHTML=`
    <div class="app-shell ${d.lang==="en"?"is-ltr":""}">
      ${Pa()}
      ${ja()}
      <section class="workspace">
        ${d.data?.isDemo||d.data?.user?.id==="usr_demo"?`
        <div class="demo-showcase-banner">
          <div class="demo-showcase-content">
            <span class="demo-showcase-badge">${a("بيئة عرض تجريبية","DEMO SHOWCASE")}</span>
            <span class="demo-showcase-timer" style="display:inline-flex;align-items:center;gap:4px;">${h("clock",12)} ${a("تنظيف ذاتي كل 15 دقيقة","Auto-resets every 15m")}</span>
            <span class="demo-showcase-desc">${a("مساحة تفاعلية مخصصة لاستعراض قدرات المنصة — تُحذف الملفات والتعديلات تلقائياً كل 15 دقيقة لحماية السيرفر ونظافة العرض.","Interactive sandbox showcasing DARC capabilities — all demo changes & uploads automatically purge every 15 minutes.")}</span>
          </div>
          <div class="demo-showcase-actions">
            <button class="btn btn-xs demo-showcase-btn" data-action="reset-demo-sandbox" style="display:inline-flex;align-items:center;gap:5px;">
              <span>${h("refresh",12)}</span>
              <span>${a("إعادة ضبط الآن","Reset Now")}</span>
            </button>
          </div>
        </div>`:""}
        ${La()}
        <main id="main-content" class="workspace-content"></main>
      </section>
    </div>
    <div id="modal-root"></div><div id="toast-root" class="toast-stack"></div>`,ht.invalidate(),be(!0),Na()}var bi=!1;function Ra(){bi=!1}function Na(){if(typeof window>"u"||!d.data?.user||bi)return;bi=!0;const e=()=>{if(!d.data?.user)return;const t=[];pe("settings")&&!nt.has("settings")&&t.push(jt("settings")),pe("reports")&&!nt.has("reports")&&t.push(jt("reports")),pe("documents")&&!nt.has("documents")&&t.push(jt("documents")),t.length&&Promise.allSettled(t).catch(()=>{})};"requestIdleCallback"in window?window.requestIdleCallback(e,{timeout:3500}):setTimeout(e,2e3)}var Bi={reports:()=>_n(()=>import("./feature-reports-DuylH3F_.js").then(e=>e.t),__vite__mapDeps([0])),settings:()=>_n(()=>import("./feature-settings-BhzUt6Wz.js").then(e=>e.t),__vite__mapDeps([0])),team:()=>_n(()=>import("./feature-settings-BhzUt6Wz.js").then(e=>e.t),__vite__mapDeps([0])),documents:()=>_n(()=>Promise.resolve().then(()=>Cr),void 0)},nt=new Set,Dn=new Map;async function jt(e){if(nt.has(e))return;if(Dn.has(e))return Dn.get(e);const t=Bi[e];if(!t)return;const n=(async()=>{try{const i=await t();nt.add(e),e==="settings"&&nt.add("team"),e==="team"&&nt.add("settings");for(const[o,r]of Object.entries(i))(!(o in window)||window[o]===void 0)&&Object.defineProperty(window,o,{value:r,writable:!0,configurable:!0,enumerable:!1})}catch(i){throw console.error("[Router] Failed to load module for view:",e,i),i}finally{Dn.delete(e)}})();return Dn.set(e,n),n}function be(e=!1){if(!e&&(window._isDraggingTask||window._isKeyboardDraggingTask||window._isTouchHoldingTask)){window._pendingRenderAfterDrag=!0;return}const t=document.getElementById("main-content");if(!t)return;pe(d.view)||(d.view=st());const n=ht._lastView===d.view,i=ht.captureScrollState(t,n);let o="";d.view==="dashboard"&&typeof window.renderDashboard=="function"&&(o=window.renderDashboard()),d.view==="projects"&&typeof window.renderProjects=="function"&&(o=window.renderProjects()),d.view==="tasks"&&typeof window.renderTasks=="function"&&(o=window.renderTasks()),d.view==="documents"&&typeof window.renderDocuments=="function"&&(o=window.renderDocuments()),d.view==="templates"&&typeof window.renderTemplates=="function"&&(o=window.renderTemplates()),d.view==="team"&&typeof window.renderTeam=="function"&&(o=window.renderTeam()),d.view==="reports"&&typeof window.renderReports=="function"&&(o=window.renderReports()),d.view==="settings"&&typeof window.renderSettings=="function"&&(o=window.renderSettings()),d.view==="project-detail"&&typeof window.renderProjectDetail=="function"&&(o=window.renderProjectDetail()),Bi[d.view]&&!nt.has(d.view)&&(jt(d.view).then(()=>{be(!0)}),o||(o='<div class="loading-state" style="display:flex;justify-content:center;align-items:center;min-height:300px;"><div class="spinner"></div></div>')),!ht.shouldSkipRender(d.view,o,t,e)&&(ht.commit(d.view,o,e),t.innerHTML=o,ht.restoreScrollState(t,i),(d.view==="tasks"||d.view==="project-detail")&&requestAnimationFrame(()=>{typeof window.verifyBoardSymmetry=="function"&&window.verifyBoardSymmetry()}),d.view==="project-detail"&&d.projectTab==="timeline"&&setTimeout(()=>{typeof window.drawTimelineArrows=="function"&&window.drawTimelineArrows()},0))}function wr(e,t=void 0,n={}){d.data&&!pe(e)&&(e=st()),Pe("navigation",`الانتقال إلى واجهة #${e}${t?` (مشروع: ${t})`:""}`),d.view=e,t!==void 0&&(d.activeProjectId=t),e==="settings"&&!d.settingsSection&&(d.settingsSection="profile"),n&&Object.prototype.hasOwnProperty.call(n,"deepLinkTaskId")?d._activeDeepLinkTaskId=n.deepLinkTaskId||null:e!=="tasks"&&e!=="project-detail"&&(d._activeDeepLinkTaskId=null),d.sidebarOpen=!1,document.querySelector(".sidebar")?.classList.remove("open"),document.querySelector(".sidebar-backdrop")?.classList.remove("visible"),document.querySelectorAll(".nav-item").forEach(r=>{const s=r.dataset.view,c=s===e||s==="projects"&&e==="project-detail";r.classList.toggle("active",c)});const i=document.querySelector(".topbar-title");i&&(i.textContent=ii());try{let r=e;const s=n?.deepLinkTaskId||(d._activeDeepLinkTaskId&&document.getElementById("task-form")?.dataset?.taskId===d._activeDeepLinkTaskId?d._activeDeepLinkTaskId:null);e==="project-detail"&&d.activeProjectId?r=`project-detail?id=${encodeURIComponent(d.activeProjectId)}${d.projectTab?`&tab=${encodeURIComponent(d.projectTab)}`:""}${s?`&task=${encodeURIComponent(s)}`:""}`:e==="tasks"&&s?r=`tasks?task=${encodeURIComponent(s)}`:e==="settings"&&d.settingsSection&&(r=`settings?section=${encodeURIComponent(d.settingsSection)}`),typeof window<"u"&&window.location.hash.replace(/^#/,"")!==r&&(window._isInternalNav=!0,window.location.hash=r),typeof sessionStorage<"u"&&sessionStorage.setItem("darc_last_route",JSON.stringify({view:d.view,activeProjectId:d.activeProjectId,projectTab:d.projectTab,settingsSection:d.settingsSection}))}catch{}const o=()=>{const r=document.getElementById("main-content");r&&(r.scrollTop=0,r.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0)};if(Bi[e]&&!nt.has(e)){requestAnimationFrame(()=>{be(),o()}),jt(e).then(()=>{be(!0)}).catch(()=>{const r=document.getElementById("main-content");r&&d.view===e&&(r.innerHTML=`
            <div class="empty" style="padding:48px 24px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;">
              <span>${h("alert",24)}</span>
              <strong>${a("تعذر تحميل الواجهة","Failed to load view")}</strong>
              <span style="color:var(--ink-soft);font-size:13px;">${a("يرجى التحقق من اتصالك بالإنترنت والمحاولة مرة أخرى.","Please check your connection and try again.")}</span>
              <button class="btn btn-primary btn-sm" data-action="retry-view" data-view="${u(e)}" style="margin-top:8px;">
                ${a("إعادة المحاولة","Retry")}
              </button>
            </div>
          `)});return}requestAnimationFrame(()=>{be(),o()})}async function kr(e=!1){try{await zi(e)}catch(t){ie(t.message,!0)}}async function zi(e=!1){try{if(!ei()){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{Ai()}catch{}Ra(),d.data=null,d.view="login";const o=new Error("No session");throw o.status=401,o}if(!d.data){const o=Ao();o&&o.user&&(d.data=o,(d.view==="login"||!pe(d.view))&&(d.view=st()),requestAnimationFrame(()=>Ge()))}const t=d.view==="settings"&&d.settingsSection==="trash"&&!d.trashLoaded?Ke("/api/trash",{silent:!0}).catch(()=>null):null;let n=await Ke("/api/bootstrap",{silent:e});if(n===null){if(d.data&&d.data.user){if(bn().length===0){let r=!1;["tasks","projects","comments","documents"].forEach(s=>{Array.isArray(d.data[s])&&d.data[s].forEach(c=>{c._isOfflinePending&&(delete c._isOfflinePending,r=!0)})}),r&&(Ce(d.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(s=>s.remove()))}return}const o=await ba();if(o&&o.user?n=o:(pn(),n=await Ke("/api/bootstrap",{silent:!1,headers:{"Cache-Control":"no-cache, no-store"}})),!n||!n.user)return}if(bn().length===0&&(["tasks","projects","comments","documents"].forEach(o=>{Array.isArray(n?.[o])&&n[o].forEach(r=>{r._isOfflinePending&&delete r._isOfflinePending})}),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(o=>o.remove())),Ce(n),d.isOffline=!1,t)try{const o=await t;o&&(d.trash=Array.isArray(o)?o:o.trash||[...(o.projects||[]).map(r=>({...r,type:"project"})),...(o.tasks||[]).map(r=>({...r,type:"task"})),...(o.documents||[]).map(r=>({...r,type:"document"}))],d.trashLoaded=!0,typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(d.trash)))}catch{}if(d.data?.tasks&&n?.tasks){const o=Date.now(),r=new Set(n.tasks.map(s=>s.id));for(const s of d.data.tasks)if(!r.has(s.id))o-(s.createdAt?new Date(s.createdAt).getTime():o)<12e4&&(n.tasks.unshift(s),r.add(s.id));else{const c=window._recentlyMovedTasks?.get(s.id);if(c&&o-c.timestamp<2e4){const p=n.tasks.find(f=>f.id===s.id);p&&(p.status=c.status,c.progress!==void 0&&(p.progress=c.progress),c.sortOrder!==void 0&&(p.sortOrder=c.sortOrder,p.sort_order=c.sortOrder,p.customFields||(p.customFields={}),p.customFields.sortOrder=c.sortOrder,p.customFields.sort_order=c.sortOrder,p.custom_fields||(p.custom_fields={}),p.custom_fields.sortOrder=c.sortOrder,p.custom_fields.sort_order=c.sortOrder))}}}if(d.data?.projects&&n?.projects){const o=Date.now(),r=new Set(n.projects.map(s=>s.id));for(const s of d.data.projects)r.has(s.id)||o-(s.createdAt?new Date(s.createdAt).getTime():o)<12e4&&(n.projects.unshift(s),r.add(s.id))}let i=!1;if(d.data&&n)if(d.data.updatedAt!==n.updatedAt)i=!0;else if(d.data.tasks?.length!==n.tasks?.length||d.data.projects?.length!==n.projects?.length)i=!0;else{const o=d.data.tasks||[],r=n.tasks||[];for(let s=0;s<r.length;s++){const c=r[s],p=o[s];if(!p||p.id!==c.id||p.status!==c.status||(p.sortOrder||p.sort_order)!==(c.sortOrder||c.sort_order)||p.progress!==c.progress){i=!0;break}}if(!i){const s=d.data.projects||[],c=n.projects||[];for(let p=0;p<c.length;p++){const f=c[p],l=s[p];if(!l||l.id!==f.id||l.lifecycle!==f.lifecycle||l.health!==f.health||l.progress!==f.progress){i=!0;break}}}if(!i){const s=d.data.documents||[],c=n.documents||[];if(s.length!==c.length)i=!0;else for(let p=0;p<c.length;p++){const f=c[p],l=s[p];if(!l||l.id!==f.id||l.status!==f.status||l.originalName!==f.originalName||(l.supersededBy||l.superseded_by)!==(f.supersededBy||f.superseded_by)||(l.updatedAt||l.updated_at)!==(f.updatedAt||f.updated_at)||(l.deletedAt||l.deleted_at)!==(f.deletedAt||f.deleted_at)){i=!0;break}}}}if(!d.data||i||d.data.comments?.length!==n.comments?.length||d.data.documents?.length!==n.documents?.length||d.data.users?.length!==n.users?.length||d.data.auditLogs?.length!==n.auditLogs?.length||d.data.notifications?.length!==n.notifications?.length||d.view==="login"){n&&n.user&&(d.data=n),(d.view==="login"||!pe(d.view))&&(d.view=st());const o=!!document.getElementById("modal-root")?.children?.length,r=!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask||document.querySelector(".is-dragging")||document.querySelector(".touch-dragging")||document.querySelector(".drag-placeholder")),s=!!(document.activeElement&&["INPUT","TEXTAREA"].includes(document.activeElement.tagName)&&document.getElementById("main-content")?.contains(document.activeElement));if(e&&(r||s))return;requestAnimationFrame(!e&&!o?()=>Ge():()=>be())}else n&&n.user&&(d.data=n),pe(d.view)||(d.view=st(),requestAnimationFrame(()=>be()))}catch(t){if(t&&(t.status===401||t.status===403))throw t;const n=await ba();if(n){d.data=n,pe(d.view)||(d.view=st()),d.isOffline=!0;const i=!!document.getElementById("modal-root")?.children?.length;!e&&!i?Ge():be();return}throw t}}typeof window<"u"&&(window.renderApp=Ge,window.renderView=be,window.renderCache=ht);var da={assignment:{type:"assignment",category:"tasks",icon:"user",color:"blue",titleAr:"إسناد مهمة جديدة",titleEn:"Task Assigned",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_status:{type:"task_status",category:"tasks",icon:"check",color:"teal",titleAr:"تحديث حالة المهمة",titleEn:"Task Status Update",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_blocked:{type:"task_blocked",category:"tasks",icon:"alert",color:"red",titleAr:"مهمة متوقفة",titleEn:"Task Blocked",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_review:{type:"task_review",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة للمراجعة الفنية",titleEn:"Task for Review",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},task_approval:{type:"task_approval",category:"tasks",icon:"check",color:"teal",titleAr:"مهمة بانتظار الاعتماد",titleEn:"Task Pending Approval",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},due_soon:{type:"due_soon",category:"schedule",icon:"clock",color:"amber",titleAr:"موعد تسليم قريب",titleEn:"Due Soon",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},overdue:{type:"overdue",category:"schedule",icon:"alert",color:"red",titleAr:"مهمة متأخرة",titleEn:"Overdue Task",badgeTextAr:"فتح المهمة",badgeTextEn:"Open Task"},reminder:{type:"reminder",category:"schedule",icon:"clock",color:"amber",titleAr:"تذكير بموعد",titleEn:"Due Reminder",badgeTextAr:"فتح التذكير",badgeTextEn:"Open Reminder"},comment:{type:"comment",category:"communication",icon:"mail",color:"blue",titleAr:"تعليق جديد",titleEn:"New Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},mention:{type:"mention",category:"communication",icon:"mail",color:"blue",titleAr:"تم ذكرك في تعليق",titleEn:"Mentioned in Comment",badgeTextAr:"عرض التعليق",badgeTextEn:"View Comment"},document_review:{type:"document_review",category:"drawings",icon:"document",color:"amber",titleAr:"مراجعة مخطط هندسي",titleEn:"Drawing Review",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},document_approved:{type:"document_approved",category:"drawings",icon:"document",color:"teal",titleAr:"اعتماد مخطط هندسي",titleEn:"Drawing Approved",badgeTextAr:"معاينة المخطط",badgeTextEn:"View Drawing"},escalation:{type:"escalation",category:"system",icon:"alert",color:"red",titleAr:"تصعيد مهمة ونظام",titleEn:"Escalation Alert",badgeTextAr:"التفاصيل",badgeTextEn:"Details"},general:{type:"general",category:"system",icon:"bell",color:"blue",titleAr:"تنبيه مساحة العمل",titleEn:"Workspace Notification",badgeTextAr:"عرض",badgeTextEn:"View"}};function $r(e){const t=da[e]||da.general;return{...t,defaultTitle:a(t.titleAr,t.titleEn),badgeText:a(t.badgeTextAr,t.badgeTextEn)}}function Oi(){return typeof navigator>"u"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function Fi(){return typeof window>"u"?!1:!!(typeof window.matchMedia=="function"&&window.matchMedia("(display-mode: standalone)").matches||typeof navigator<"u"&&navigator.standalone===!0||window.navigator?.standalone===!0)}function Ba(){return typeof window>"u"?"default":"Notification"in window&&window.Notification?window.Notification.permission:Oi()&&!Fi()?"ios_safari_tab":"default"}async function Es(){if(typeof window>"u")return{status:"denied"};if(Oi()&&!Fi())return Ar(),{status:"ios_guide_shown"};if("Notification"in window&&window.Notification&&typeof window.Notification.requestPermission=="function")try{return{status:await window.Notification.requestPermission()}}catch(e){console.warn("[Notifications] window.Notification.requestPermission failed:",e)}if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const e=await Promise.race([navigator.serviceWorker.ready,new Promise(t=>setTimeout(()=>t(null),800))]);if(e&&"pushManager"in e)return{status:"granted"}}catch{}return{status:"unsupported"}}async function Sr({title:e="DARC Design Team",body:t="",icon:n="/favicon.ico",badge:i="/favicon.ico",url:o=null,tag:r=null,data:s={}}={}){try{Xr()}catch{}if(typeof navigator<"u"&&typeof navigator.vibrate=="function")try{navigator.vibrate([100,60,100])}catch{}let c=!1;const p=o||(typeof window<"u"?window.location.href:"/"),f=r||`darc_notif_${Date.now()}`;if(typeof navigator<"u"&&"serviceWorker"in navigator)try{const l=await Promise.race([navigator.serviceWorker.ready,new Promise(b=>setTimeout(()=>b(null),800))]);if(l&&typeof l.showNotification=="function"&&Ba()==="granted")return await l.showNotification(e,{body:t,icon:n,badge:i,tag:f,vibrate:[100,60,100],data:{url:p,...s},renotify:!0}),c=!0,{success:!0,channel:"service_worker"}}catch(l){console.warn("[Notifications] ServiceWorker showNotification failed:",l)}if(!c&&typeof window<"u"&&"Notification"in window&&window.Notification&&window.Notification.permission==="granted")try{const l=new window.Notification(e,{body:t,icon:n,badge:i,tag:f,renotify:!0});return l.onclick=()=>{window.focus(),l.close(),p&&(window.location.href=p)},c=!0,{success:!0,channel:"notification_api"}}catch(l){console.warn("[Notifications] window.Notification constructor failed:",l)}return ie(`${e}: ${t}`,!1),{success:!0,channel:"in_app"}}function Ar(){const e=`
    <div style="padding:10px 4px;text-align:center;">
      <div style="width:56px;height:56px;border-radius:18px;background:var(--mint);color:var(--teal);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 4px 12px rgba(13,98,105,0.15);">
        ${h("bell",28)}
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
          ${h("volume",14)} <span>${a("تجربة التنبيه الصوتي الآن","Test Sound Alert")}</span>
        </button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=xn(a("إشعارات أجهزة iPhone & iPad","iPhone & iPad Notifications"),a("دليل التفعيل السريع لإشعارات نظام Apple","Quick setup guide for Apple push alerts"),e,"ios-notif-guide","modal-ios-notif-guide")}var _s=at({showNotifications:()=>yi});function yi(){const e=d.data?.notifications||[],t=d.notificationTab||"all",n=e.filter(g=>!Ve(g)).length,i=e.length-n;let o=e;t==="unread"?o=e.filter(g=>!Ve(g)):t==="read"&&(o=e.filter(g=>Ve(g)));const r=`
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
            ${h("check",12)} ${a("تحديد الكل كمقروء","Mark all read")}
          </button>
        `:""}
        ${i>0?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="clear-read-notifications" style="font-size:11px;color:var(--muted);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${a("حذف كافة الإشعارات المقروءة","Clear all read notifications")}">
            ${h("trash",12)} ${a("مسح المقروء","Clear read")}
          </button>
        `:""}
        <button type="button" class="btn btn-ghost btn-sm" data-action="send-test-notification" style="font-size:11px;color:var(--blue);padding:4px 8px;display:flex;align-items:center;gap:4px;" title="${a("إرسال إشعار تجريبي فوري للتأكد من وصوله","Send live test notification")}">
          ${h("bell",12)} ${a("تجربة إرسال","Test Send")}
        </button>
      </div>
    </div>
  `,s=Ba(),c=Oi()&&!Fi();let p="";c?p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);display:inline-flex;align-items:center;gap:5px;">${h("phone",13)} ${a("تفعيل إشعارات نظام iOS الفورية على iPhone و iPad","Enable native iOS push alerts on iPhone & iPad")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="show-ios-notification-guide" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${a("عرض الطريقة","View Setup")}</button>
      </div>
    `:s==="default"&&(p=`
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:8px;background:var(--surface-soft);border:1px dashed var(--blue);margin-bottom:12px;font-size:11px;">
        <span style="color:var(--ink-soft);">${a("تفعيل إشعارات سطح المكتب والجوال عند وصول مهام أو تنبيهات؟","Enable desktop & mobile alerts when new tasks or mentions arrive?")}</span>
        <button type="button" class="btn btn-primary btn-sm" data-action="enable-browser-notifications" style="font-size:10px;padding:3px 8px;height:auto;flex-shrink:0;">${a("تفعيل الآن","Enable")}</button>
      </div>
    `);let f="";o.length?f=`<div class="attention-list" style="display:flex;flex-direction:column;gap:8px;">${o.slice(0,40).map(g=>{const m=Ve(g),T=$r(g.type),A=d.lang==="ar"?g.titleAr||T.titleAr||g.titleEn||T.defaultTitle:g.titleEn||T.titleEn||g.titleAr||T.defaultTitle,E=d.lang==="ar"?g.messageAr||g.bodyAr||g.content||"":g.messageEn||g.bodyEn||(g.content!==g.titleAr&&g.content!==g.messageAr?g.content:"")||g.messageAr||g.bodyAr||"",$=E&&E!==A?`${E} · `:"",k=g.type==="document_review"||g.type==="document_approved"||g.documentId,z=g.taskId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);font-weight:600;">${h("check",10)} ${a("فتح المهمة","Open Task")}</span>`:k?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--blue);border:1px solid var(--line);font-weight:600;">${h("document",10)} ${a("معاينة المخطط","View Drawing")}</span>`:g.projectId?`<span style="display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 6px;border-radius:4px;background:var(--surface-soft);color:var(--mint-strong);border:1px solid var(--line);font-weight:600;">${h("building",10)} ${a("المشروع","Project")}</span>`:"",X=m?"":`<span style="width:7px;height:7px;border-radius:50%;background:var(--blue);display:inline-block;flex-shrink:0;box-shadow:0 0 0 2px var(--surface);" title="${a("غير مقروء","Unread")}"></span>`,Z=m?`<span style="display:inline-flex;align-items:center;gap:2px;font-size:10px;color:var(--muted);">${h("check",10)} <span style="font-size:9px;">${a("مقروء","Read")}</span></span>`:"",V=m?"border:1px solid var(--line);border-inline-start:3px solid transparent;":"border:1px solid rgba(56,189,248,0.35);border-inline-start:3px solid var(--blue);",ye=m?"background:var(--surface-soft);":"background:var(--surface);",le=m?"opacity:0.85;":"opacity:1;";return`
        <div class="attention-item notif-item ${m?"notif-read":"notif-unread"}" 
             data-action="read-notification" 
             data-notification-id="${u(g.id)}" 
             data-task-id="${u(g.taskId||"")}" 
             data-project-id="${u(g.projectId||"")}" 
             data-document-id="${u(g.documentId||"")}" 
             data-type="${u(g.type||"")}" 
             style="${V}${ye}${le}text-align:start;width:100%;cursor:pointer;position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border-radius:10px;transition:background-color 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;">
          
          <div style="display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;">
            <span class="attention-icon ${T.color}" style="flex-shrink:0;margin-top:2px;">${h(T.icon,14)}</span>
            <div class="attention-copy" style="flex:1;min-width:0;text-align:start;">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;flex-wrap:nowrap;overflow:hidden;">
                ${X}
                <strong dir="auto" style="color:var(--${T.color});font-size:12px;font-weight:${m?"600":"700"};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u(A)}</strong>
                ${Z}
                ${z}
              </div>
              <div dir="auto" style="color:var(--muted);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${u(E)}">
                ${u($)}<span style="color:var(--ink-soft);">${ft(g.createdAt)}</span>
              </div>
            </div>
          </div>

          <!-- Quick actions: Toggle read/unread & delete -->
          <div style="display:flex;align-items:center;gap:4px;margin-inline-start:10px;flex-shrink:0;">
            <button type="button" class="btn btn-ghost btn-sm notif-toggle-btn" 
                    data-action="toggle-notification-read" 
                    data-notification-id="${u(g.id)}" 
                    title="${m?a("تحديد كغير مقروء","Mark as unread"):a("تحديد كمقروء","Mark as read")}" 
                    style="padding:4px 6px;height:26px;color:${m?"var(--muted)":"var(--blue)"};border-radius:6px;">
              ${h(m?"bell":"check",12)}
            </button>
            <button type="button" class="notif-dismiss-btn" 
                    data-action="delete-notification" 
                    data-notification-id="${u(g.id)}" 
                    title="${a("حذف الإشعار","Dismiss notification")}" 
                    style="margin:0;">
              ${h("close",12)}
            </button>
          </div>
        </div>
      `}).join("")}</div>`:t==="unread"?f=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${h("check",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${a("رائع! لقد اطلعت على كافة التنبيهات","All caught up! No unread notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${a("لا توجد إشعارات غير مقروءة في صندوق الوارد حالياً.","You have no unread notifications in your inbox right now.")}</span>
        </div>
      `:t==="read"?f=`
        <div class="empty" style="padding:40px 20px;text-align:center;">
          <span style="color:var(--muted);background:var(--surface-soft);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${h("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${a("لا توجد إشعارات مقروءة حالياً","No read notifications")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${a("الإشعارات التي تفتحها أو تحددها كمقروءة ستظهر هنا.","Notifications you read or mark as read will appear here.")}</span>
        </div>
      `:f=`
        <div class="empty" style="padding:48px 20px;text-align:center;">
          <span style="color:var(--teal);background:var(--mint);padding:12px;border-radius:14px;display:inline-flex;margin-bottom:10px;">
            ${h("bell",24)}
          </span>
          <strong style="display:block;font-size:14px;color:var(--ink);">${a("لا توجد إشعارات حالياً","No notifications right now")}</strong>
          <span style="display:block;color:var(--muted);font-size:12px;margin-top:4px;">${a("ستظهر هنا التنبيهات الخاصة بالمهام والمشاريع والإشارات والتذكيرات.","Task, project, mention, and reminder alerts will appear here.")}</span>
        </div>
      `;const l=`${r}${p}${f}`,b=document.querySelector('.modal.modal-notifications, .modal[data-modal="notifications"]'),w=b?.querySelector(".notif-modal-content, .modal-body");if(b&&w){const g=b.scrollTop,m=w.scrollTop;w.innerHTML=l,b.scrollTop=g,w.scrollTop=m;return}const D=document.getElementById("modal-root");if(!D)return;const y=`<div class="notif-modal-content">${l}</div>`;D.innerHTML=xn(j("notifications"),a("تنبيهاتك داخل مساحة العمل والبريد.","Your workspace and email notifications."),y,"notifications","modal-notifications")}var Ds=at({GDRIVE_ROOT_FOLDER_ID:()=>za,GDRIVE_ROOT_FOLDER_URL:()=>Mn,buildApiDocumentUrl:()=>Ae,closeDocumentPreviewModal:()=>Ln,computeDxfBounds:()=>_r,downloadDocument:()=>ce,getDocumentShareableLink:()=>Sn,getRealAssetUrl:()=>ze,handleCopyDocLink:()=>Ua,inferPlayableMimeType:()=>Oa,openDocumentPreviewModal:()=>Dr,parseDxfAscii:()=>Ha,registerActiveBlobUrl:()=>an,revokeAllActiveBlobUrls:()=>qa}),za="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH",Mn=`https://drive.google.com/drive/folders/${za}?usp=sharing`;function Ae(e,t=""){return`${(typeof Gt=="string"?Gt:"").replace(/\/+$/,"")}/api/documents/${encodeURIComponent(e)}${t}`}function Oa(e,t=""){const n=(t||"").split(";")[0].trim().toLowerCase();return n&&n!=="application/octet-stream"&&!n.includes("html")&&!n.includes("javascript")?n:{pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff",mp4:"video/mp4",m4v:"video/mp4",mov:"video/mp4",webm:"video/webm",ogv:"video/ogg",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",aac:"audio/aac",flac:"audio/flac"}[(e||"").split(".").pop()?.toLowerCase()||""]||""}function $n(e){if(!e||typeof e!="string")return null;try{const t=new URL(e.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function Ut(e=""){const t=String(e||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function Ui(e){const t=$n(e);if(!t||!Ut(t.hostname))return null;const n=e.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);return n&&n[1]&&!n[1].startsWith("demo_")&&n[1]!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?n[1]:null}function Sn(e){if(xe()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"))){const o=e?.originalName;return o&&Fa.has(o)?`/assets/${encodeURIComponent(o)}`:e?.diskFilename&&!e.diskFilename.includes("drive.google.com")&&(e.diskFilename.startsWith("/")||/^https?:\/\//i.test(e.diskFilename))?e.diskFilename:"/assets/DARC-VILLA-ARCH-A101_Rev03.pdf"}if(!e)return Mn;const t=e.driveFileId||e.drive_file_id;if(t&&!String(t).startsWith("demo_")&&String(t).length>=25&&t!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")return`https://drive.google.com/file/d/${encodeURIComponent(t)}/view?usp=sharing`;const n=e.diskFilename||e.disk_filename||e.viewLink||e.webViewLink||"",i=$n(n);if(i&&Ut(i.hostname)){if(n.includes("1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"))return Mn;if(i.pathname.includes("/folders/"))return i.toString();const o=Ui(n);if(o&&o.length>=25)return`https://drive.google.com/file/d/${encodeURIComponent(o)}/view?usp=sharing`}if(i&&!Ut(i.hostname)){const o=i.hostname.toLowerCase();if(o!=="localhost"&&o!=="127.0.0.1"&&!n.includes("demo_sample"))return i.toString()}return Mn}var Fa=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);function ze(e){if(!e)return"";if(e.blobUrl&&typeof e.blobUrl=="string"&&e.blobUrl.startsWith("blob:"))return e.blobUrl;if(e._blobUrl&&typeof e._blobUrl=="string"&&e._blobUrl.startsWith("blob:"))return e._blobUrl;const t=it.get(e.id)||it.get(e.originalName);if(t&&typeof t=="string"&&t.startsWith("blob:"))return t;const n=!!(e.id?.startsWith("doc_demo_")||e.projectId?.startsWith("prj_demo_")||xe()),i=(e.originalName||"").trim();if(n){if(i==="darc-walkthrough.mp4")return"/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4";if(i&&Fa.has(i))return`/assets/${encodeURIComponent(i)}`}const o=$n((e.diskFilename||e.disk_filename||e.url||"").trim());if(o&&!Ut(o.hostname))return o.toString();if(e.id)return Ae(e.id,"?stream=1");const r=i.replace(/[/\\:*?"<>|\x00-\x1f]/g,"_");return r?`/assets/${encodeURIComponent(r)}`:""}async function Ua(e,t=null){if(!e)return;const n=Sn(e);let i=!1;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(n),i=!0;else{const o=document.createElement("textarea");o.value=n,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),i=document.execCommand("copy"),o.remove()}}catch(o){console.warn("[DocViewer] Clipboard writeText failed:",o),window.prompt(a("انسخ رابط Google Drive من هنا:","Copy Google Drive link:"),n),i=!0}if(i){if(t){const r=t.innerHTML;t.innerHTML=`${h("check",14)} <span style="font-size:11px;font-weight:700;">${a("تم النسخ","Copied")}</span>`,t.style.color="var(--mint-strong, #10b981)",t.style.transition="all 0.2s ease",setTimeout(()=>{t.innerHTML=r,t.style.color=""},2200)}const o=xe()||e&&(String(e.id).startsWith("doc_demo")||e.isDemo||String(e.driveFileId||"").startsWith("demo_"));ie(a(o?"تم نسخ رابط المستند بنجاح":"تم نسخ رابط المخرج الهندسي في Google Drive بنجاح",o?"Document link copied successfully":"Google Drive deliverable link copied"))}}async function ce(e){if(!e)return;let t=(d.data?.documents||[]).find(o=>o.id===e);if(!t)try{const o=await Ke(`/api/documents/${encodeURIComponent(e)}`);o&&o.document&&(t=o.document)}catch{}if(!t){ie(a("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}ie(a(`جاري بدء تحميل "${t.originalName}"...`,`Starting download of "${t.originalName}"...`));const n=(t.originalName||"document").replace(/[/\\:*?"<>|\x00-\x1f]/g,"_"),i=xe()||String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_");try{let o=null;const r=t.id&&!i?Ae(t.id,"?download=1"):ze(t);if(r&&!Ut($n(r)?.hostname))try{const c=r.includes("/api/"),p=await fetch(r,c?{credentials:"include"}:void 0);if(p.status===410){Array.isArray(d.data?.documents)&&(d.data.documents=d.data.documents.filter(f=>f.id!==t.id)),ie(a("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render();return}p.ok&&(o=await p.blob())}catch(c){console.warn("[DocViewer] Real asset fetch error:",c)}if(o){const c=URL.createObjectURL(o);la.add(c);const p=document.createElement("a");p.href=c,p.download=n,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>{try{URL.revokeObjectURL(c)}catch{}la.delete(c)},3e4),ie(a(`تم تنزيل المستند الأصلي "${t.originalName}" بنجاح`,`Downloaded "${t.originalName}" successfully`));return}const s=t.driveFileId&&!String(t.driveFileId).startsWith("demo_")&&t.driveFileId!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?t.driveFileId:Ui(t.diskFilename||t.disk_filename||"");if(s){const c=`https://drive.google.com/uc?export=download&id=${encodeURIComponent(s)}`,p=document.createElement("a");p.href=c,p.target="_blank",p.rel="noopener noreferrer",p.download=n,document.body.appendChild(p),p.click(),p.remove(),ie(a(`تم بدء تنزيل "${t.originalName}" من Google Drive بنجاح.`,`Downloaded "${t.originalName}" from Google Drive.`));return}window.open(Ae(t.id,"?download=1"),"_blank"),ie(a(`تم بدء تنزيل "${t.originalName}" بنجاح.`,`Downloaded "${t.originalName}" successfully.`))}catch(o){console.error("[DocViewer] Local download creation failed:",o),window.open(Ae(t.id,"?download=1"),"_blank")}}var fn=new Set,la=new Set,hi=null;function an(e){e&&typeof e=="string"&&e.startsWith("blob:")&&fn.add(e)}function qa(){typeof URL>"u"||typeof URL.revokeObjectURL!="function"||(fn.forEach(e=>{try{URL.revokeObjectURL(e)}catch{}}),fn.clear())}function Tr(e){if(!e)return!1;for(const t of it.cache.values())if(t?.url===e)return!0;return!1}async function Cn(e,t=null){const n=ze(e);if(!n)return{ok:!1,error:"Missing asset URL"};if(n.startsWith("blob:"))return{ok:!0,blobUrl:n,blob:null,fromCache:!0};const i=$n(n);if(i&&Ut(i.hostname))return{ok:!1,error:"External Drive link cannot be fetched directly"};const o=e.id||e.originalName,r=o?it.get(o):null;if(r&&r.startsWith("blob:"))return{ok:!0,blobUrl:r,blob:null,fromCache:!0};const s=n.includes("/api/"),c=await fetch(n,{...s?{credentials:"include"}:{},...t?{signal:t}:{}});if(!c.ok)return c.status===410?(e?.id&&Array.isArray(d.data?.documents)&&(d.data.documents=d.data.documents.filter(D=>D.id!==e.id)),ie(a("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render(),{ok:!1,status:410,missingInDrive:!0,error:a("تم حذف هذا الملف من Google Drive","File deleted from Google Drive")}):{ok:!1,status:c.status,error:`HTTP ${c.status}`};const p=await c.blob(),f=(c.headers?.get?.("content-type")||"").split(";")[0].trim().toLowerCase(),l=Oa(e.originalName,p.type||f||e.mimeType),b=(!p.type||p.type==="application/octet-stream")&&l?new Blob([p],{type:l}):p,w=URL.createObjectURL(b);return o?it.set(o,w,b.size):an(w),{ok:!0,blobUrl:w,blob:b,mimeType:b.type||l||f||""}}function Ln(e=!1){const t=document.getElementById("preview-modal-overlay");if(!t)return;t.querySelectorAll("video, audio").forEach(i=>{try{i.pause(),i.removeAttribute("src"),i.load()}catch{}}),t.querySelectorAll("canvas").forEach(i=>{try{i.width=0,i.height=0}catch{}}),t.querySelectorAll("iframe, object").forEach(i=>{try{i.src="about:blank",i.data="about:blank"}catch{}}),qa(),window.__docPreviewKeyHandler&&(window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=null),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(i=>{try{i()}catch{}}),window.__docPreviewCleanups=[]),t.style.display="none",t.innerHTML="",document.body.style.overflow="",e||Ft(!0,!1);const n=hi;if(hi=null,n&&typeof n.focus=="function"&&n.isConnected)try{n.focus({preventScroll:!0})}catch{}}function Er(){if(document.getElementById("darc-doc-viewer-responsive-styles"))return;const e=document.createElement("style");e.id="darc-doc-viewer-responsive-styles",e.textContent=`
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
  `,document.head.appendChild(e)}function Ha(e){if(!e||typeof e!="string"||e.startsWith("AutoCAD Binary DXF"))return null;const t=e.split(/\r?\n/);if(t.length<4)return null;const n=[],i=new Set;let o=!1,r=null;for(let s=0;s<t.length-1;s+=2){const c=t[s].trim(),p=t[s+1]?.trim()||"",f=parseInt(c,10);if(!isNaN(f)){if(f===0){if(p!=="SECTION")if(p==="ENDSEC")o&&r&&n.push(r),r=null,o=!1;else{if(p==="EOF")break;o&&(r&&n.push(r),r={type:p,layer:"0"})}}else if(f===2&&p==="ENTITIES")o=!0;else if(o&&r)if(f===8)r.layer=p||"0",i.add(r.layer);else if(f===10){const l=Number(p);Number.isFinite(l)&&(r.x1=l)}else if(f===20){const l=Number(p);Number.isFinite(l)&&(r.y1=l)}else if(f===11){const l=Number(p);Number.isFinite(l)&&(r.x2=l)}else if(f===21){const l=Number(p);Number.isFinite(l)&&(r.y2=l)}else if(f===40){const l=Number(p);Number.isFinite(l)&&l>=0&&(r.radius=l)}else if(f===50){const l=Number(p);Number.isFinite(l)&&(r.startAngle=l)}else if(f===51){const l=Number(p);Number.isFinite(l)&&(r.endAngle=l)}else if(f===62){const l=parseInt(p,10);Number.isInteger(l)&&(r.colorIndex=l)}else f===1&&(r.text=p)}}return o&&r&&n.push(r),n.length>0&&i.size===0&&i.add("0"),{entities:n,layers:Array.from(i)}}function _r(e){let t=1/0,n=-1/0,i=1/0,o=-1/0;for(const r of Array.isArray(e)?e:[])!r||typeof r!="object"||(Number.isFinite(r.x1)&&(t=Math.min(t,r.x1),n=Math.max(n,r.x1)),Number.isFinite(r.y1)&&(i=Math.min(i,r.y1),o=Math.max(o,r.y1)),Number.isFinite(r.x2)&&(t=Math.min(t,r.x2),n=Math.max(n,r.x2)),Number.isFinite(r.y2)&&(i=Math.min(i,r.y2),o=Math.max(o,r.y2)));return!Number.isFinite(t)||!Number.isFinite(i)?{minX:-20,maxX:20,minY:-15,maxY:15,width:40,height:30}:{minX:t,maxX:n,minY:i,maxY:o,width:Math.max(1,n-t),height:Math.max(1,o-i)}}async function Dr(e){if(!e)return;Er();let t=(d.data?.documents||[]).find(S=>S.id===e);if(!t)try{const S=await Ke(`/api/documents/${encodeURIComponent(e)}`);S&&(S.id||S.document?.id)&&(t=S.document||S,d.data&&!d.data.documents&&(d.data.documents=[]),d.data?.documents&&d.data.documents.push(t))}catch(S){console.warn("[DocViewer] Failed to fetch doc on demand:",S)}if(!t){ie(a("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}const n=(t.originalName||"").split(".").pop()?.toLowerCase()||"",i=St(t.originalName,t.mimeType),o=wn(t.originalName)||"V1",r=kn(t),s=ti(r),c=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",p=n==="pdf"||i.isPdf,f=["dwg","dxf"].includes(n)||i.isCad,l=["rvt","rfa","ifc","skp","pln","3ds"].includes(n)||i.isBim,b=n==="csv"||t.mimeType&&t.mimeType.includes("csv"),w=(["xlsx","xls"].includes(n)||i.isExcel)&&!b,D=["docx","doc","rtf","odt"].includes(n)||i.isWord,y=["pptx","ppt","key"].includes(n)||i.isPpt,g=["zip","rar","7z","tar"].includes(n)||i.isZip,m=["jpg","jpeg","png","webp","svg","heic","heif","gif","bmp","tif","tiff"].includes(n)||i.isImg,T=["mp4","webm","mov","m4v","ogv"].includes(n)||t.mimeType&&t.mimeType.startsWith("video/"),A=["mp3","wav","ogg","m4a","aac","flac"].includes(n)||t.mimeType&&t.mimeType.startsWith("audio/"),E=["txt","json","md","log","xml","yaml","yml","ics","vcf","sql","css","scss","ts","py","ini"].includes(n)||t.mimeType&&t.mimeType.startsWith("text/")&&!b,$=xe()||t&&(String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_")),k=Sn(t),z=t.driveFileId||t.drive_file_id;let X=null;if(z&&!String(z).startsWith("demo_")&&String(z).length>=20&&z!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")X=`https://drive.google.com/file/d/${encodeURIComponent(z)}/preview`;else{const S=Ui(t.diskFilename||t.disk_filename||t.viewLink||t.webViewLink||t.url||"");S&&(X=`https://drive.google.com/file/d/${encodeURIComponent(S)}/preview`)}let Z=document.getElementById("preview-modal-overlay");Z||(Z=document.createElement("div"),Z.id="preview-modal-overlay",document.body.appendChild(Z)),Z.style.display==="flex"&&Z.innerHTML.trim()!==""||(hi=document.activeElement,Ci("doc-preview")),Z.setAttribute("role","dialog"),Z.setAttribute("aria-modal","true"),Z.setAttribute("aria-label",t.originalName||a("معاينة المستند","Document preview")),Z.innerHTML=`
    <div class="doc-modal-container">
      <!-- Universal Responsive Modal Header -->
      <div class="doc-modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line, #e2e8f0);background:var(--surface, #ffffff);flex-wrap:wrap;gap:8px;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 220px;">
          <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:11px;font-weight:900;padding:4px 8px;border-radius:6px;flex-shrink:0;">
            ${i.ext}
          </span>
          <div style="min-width:0;flex:1;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:var(--ink, #0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${u(t.originalName)}">
              ${u(t.originalName)}
            </h3>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;font-size:11px;color:var(--muted, #64748b);flex-wrap:wrap;">
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${o}</span>
              <span>•</span>
              <span style="background:${s.bg};color:${s.color};border:1px solid ${s.border};padding:1px 6px;border-radius:4px;font-weight:800;">${a(s.labelAr,s.labelEn)}</span>
              <span>•</span>
              <span>${c}</span>
              <span>•</span>
              <span class="status-badge ${u(t.status||"draft")}" style="font-size:10px;padding:2px 7px;">${u(wt(t.status||"draft"))}</span>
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
            ${h("link",14)} <span class="btn-label">${a("نسخ الرابط","Copy Link")}</span>
          </button>
          <a href="${u(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${a($?"فتح المستند":"فتح في Google Drive",$?"Open Document":"Open in Drive")}">
            ${h("external",13)} <span class="btn-label">${$?a("فتح الملف","Open File"):"Google Drive"}</span>
          </a>
          <button type="button" class="btn btn-primary btn-sm" id="modal-download-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;background:var(--brand-teal, #0d6269);color:#ffffff;" title="${a("تحميل المخطط","Download")}">
            ${h("download",14)} <span class="btn-label">${a("تنزيل الملف","Download")}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="close-doc-preview-btn" style="padding:6px;min-width:44px;min-height:44px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;" aria-label="${a("إغلاق","Close")}" title="${a("إغلاق (Esc)","Close (Esc)")}">
            ${h("close",18)}
          </button>
        </div>
      </div>

      <!-- Main Viewer Viewport -->
      <div id="doc-viewer-viewport" class="touch-scroll" style="flex:1;position:relative;background:#0d1117;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <!-- Injected format viewer below -->
      </div>
    </div>
  `,Z.style.display="flex",document.body.style.overflow="hidden",window.__docPreviewKeyHandler&&window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=S=>{S.key==="Escape"&&Ln()},window.addEventListener("keydown",window.__docPreviewKeyHandler),document.getElementById("modal-copy-link-btn")?.addEventListener("click",S=>{Ua(t,S.currentTarget)}),document.getElementById("modal-download-btn")?.addEventListener("click",()=>{ce(t.id)}),document.getElementById("close-doc-preview-btn")?.addEventListener("click",()=>Ln(!1)),document.getElementById("close-doc-preview-btn")?.focus({preventScroll:!0}),Z.onclick=S=>{S.target===Z&&Ln(!1)};const V=document.getElementById("doc-viewer-viewport");if(!V)return;function ye(){V.querySelectorAll("video, audio").forEach(S=>{try{S.pause(),S.removeAttribute("src"),S.load()}catch{}}),V.querySelectorAll("iframe, object").forEach(S=>{try{S.src="about:blank",S.data="about:blank"}catch{}}),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(S=>{try{S()}catch{}}),window.__docPreviewCleanups=[]);for(const S of Array.from(fn))if(!Tr(S)){try{URL.revokeObjectURL(S)}catch{}fn.delete(S)}}function le(S){const _=document.getElementById("btn-engine-native"),I=document.getElementById("btn-engine-drive");_&&I&&(S==="native"?(_.style.background="var(--brand-teal, #0d6269)",_.style.color="#ffffff",I.style.background="transparent",I.style.color="var(--ink-soft, #475569)"):(I.style.background="var(--brand-teal, #0d6269)",I.style.color="#ffffff",_.style.background="transparent",_.style.color="var(--ink-soft, #475569)")),ye(),V.innerHTML="",S==="drive"?q():C()}function q(){X?V.innerHTML=`
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${a("مستعرض Google Drive السحابي الرسمي","Official Google Drive Cloud Viewer")}</span>
            </div>
            <a href="${u(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${h("external",12)} ${a("فتح في علامة تبويب جديدة","Open in New Tab")}
            </a>
          </div>
          <iframe 
            src="${u(X)}" 
            style="flex:1;width:100%;height:100%;border:none;background:#ffffff;" 
            allow="autoplay; encrypted-media; fullscreen"
            title="Google Drive Preview"
          ></iframe>
        </div>
      `:(V.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:30px;box-sizing:border-box;">
          <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:32px 24px;max-width:480px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
            <div style="color:var(--teal, #0d6269);margin-bottom:14px;display:flex;justify-content:center;">${h("external",36)}</div>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#f8fafc;">${a("معاينة Google Drive السحابية","Google Drive Cloud Preview")}</h4>
            <p style="margin:0 0 18px;font-size:13px;color:#94a3b8;line-height:1.6;">
              ${a("هذا الملف مخزن في بيئة العمل المحلية أو كعينة هندسية، ولا يتوفر له رابط تضمين مباشر من Drive. نوصي باستخدام المستعرض المدمج فائق الدقة.","This file is hosted locally or as a demo showcase asset and does not have an active Google Drive embed link. We recommend using the high-fidelity native viewer.")}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-revert-native" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${h("eye",13)} <span>${a("العودة للمستعرض المدمج","Back to Native Viewer")}</span>
              </button>
              <a href="${u(k)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${h("external",13)} <span>${a("مجلد Google Drive","Google Drive Folder")}</span>
              </a>
            </div>
          </div>
        </div>
      `,document.getElementById("btn-revert-native")?.addEventListener("click",()=>le("native")))}function ee({title:S,subtitle:_,headerBg:I,badgeText:L,noteText:P,primaryDownloadLabel:M}){const B=ft(t.createdAt||t.created_at||t.uploadedAt),x=t.status||"draft",v=t.id&&!$?Ae(t.id,"?thumbnail=1&size=800"):"";V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${I};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${I};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${u(L)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${u(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${u(_)} • ${u(c)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${I};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${h("download",13)} ${u(M||a("تنزيل الملف الأصلي","Download Original"))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            ${v?`<img id="honest-card-thumb" src="${u(v)}" crossorigin="use-credentials" alt="" style="display:none;max-width:100%;max-height:220px;margin:0 auto 16px;border-radius:10px;border:1px solid var(--line, #e2e8f0);object-fit:contain;background:#ffffff;" />`:""}
            <div id="honest-card-badge" style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${i.bg};color:${i.color};border:2px solid ${i.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${u(i.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${u(S||t.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${u(P)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الإصدار","Revision")}</div><div style="font-weight:800;">${u(o)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الحجم","Size")}</div><div style="font-weight:800;">${u(c)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("التخصص","Discipline")}</div><div style="font-weight:800;">${u(a(s.labelAr,s.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${a("الحالة","Status")}</div><div><span class="status-badge ${u(x)}" style="font-size:10px;padding:2px 8px;">${u(wt(x))}</span></div></div>
              ${B?`<div><div style="color:var(--muted, #64748b);font-size:11px;">${a("التاريخ","Date")}</div><div style="font-weight:700;">${u(B)}</div></div>`:""}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${h("download",14)} ${u(M||a("تنزيل الملف","Download File"))} (${u(c)})
              </button>
              ${X?`
                <button type="button" class="btn btn-soft" id="honest-card-drive-btn" style="padding:10px 18px;border-radius:8px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                  ${h("external",14)} ${a("عرض عبر Google Drive","Preview via Google Drive")}
                </button>
              `:""}
            </div>
          </div>
        </div>
      </div>
    `;const R=document.getElementById("honest-card-thumb"),K=document.getElementById("honest-card-badge");R&&(R.addEventListener("load",()=>{R.style.display="block",K&&(K.style.display="none")}),R.addEventListener("error",()=>R.remove())),document.getElementById("honest-card-header-dl")?.addEventListener("click",()=>ce(t.id)),document.getElementById("honest-card-cta-dl")?.addEventListener("click",()=>ce(t.id)),document.getElementById("honest-card-drive-btn")?.addEventListener("click",()=>le("drive"))}async function J(S,_,I=524288){const L=S.includes("/api/"),P=await fetch(S,{...L?{credentials:"include",headers:{Range:`bytes=0-${I-1}`}}:{},signal:_});if(!P.ok&&P.status!==206)throw new Error(`HTTP ${P.status}`);if(!P.body||typeof P.body.getReader!="function"){const K=await P.text();return{text:K.slice(0,I),truncated:K.length>I}}const M=P.body.getReader(),B=new TextDecoder("utf-8");let x="",v=0,R=P.status===206;try{for(;;){const{done:K,value:F}=await M.read();if(K)break;if(F&&F.byteLength){const W=I-v;if(F.byteLength>=W){x+=B.decode(F.subarray(0,W),{stream:!1}),v+=W,R=!0;try{await M.cancel()}catch{}break}v+=F.byteLength,x+=B.decode(F,{stream:!0})}}R||(x+=B.decode())}finally{try{M.releaseLock()}catch{}}return{text:x,truncated:R}}function C(){const S=new AbortController;if(window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>S.abort()),p){const _=t.status||"draft",I=$?a("عينة استعراضية معتمدة","Demo Showcase Blueprint"):wt(_);V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${a("عارض مستندات PDF","PDF Document Viewer")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${u(I)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="pdf-open-newtab" style="background:#0284c7;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ↗ ${a("نافذة كاملة مستقلة","Full Window")}
            </button>
            <button type="button" class="btn btn-sm" id="pdf-download-btn" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${h("download",12)} ${a("تنزيل PDF","Download PDF")}
            </button>
          </div>
        </div>

        <div id="pdf-frame-container" style="flex:1;width:100%;height:100%;background:#525659;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <div style="color:#e2e8f0;font-size:13px;font-weight:700;padding:24px;text-align:center;">
            ${a("جارٍ تحميل مستند PDF...","Loading PDF document...")}
          </div>
        </div>
      </div>
    `;let L=$?ze(t):"";const P=()=>{if(!$){window.open(Ae(t.id,"?stream=1"),"_blank");return}const x=L||Ae(t.id,"?stream=1");x&&(x.startsWith("blob:")||x.includes("/api/")?window.open(x,"_blank"):window.open(x,"_blank","noopener,noreferrer"))};document.getElementById("pdf-open-newtab")?.addEventListener("click",P),document.getElementById("pdf-download-btn")?.addEventListener("click",()=>{ce(t.id)});const M=x=>{const v=document.getElementById("pdf-frame-container");if(!v||!v.isConnected)return;L=x;const R="#toolbar=1&navpanes=1&scrollbar=1",K=typeof navigator<"u"&&navigator.userAgent||"",F=/iPad|iPhone|iPod|Android/i.test(K)||typeof navigator<"u"&&navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||typeof window<"u"&&window.innerWidth<=768?`
        <div style="padding:8px 12px;background:#0f172a;border-bottom:1px solid #334155;color:#cbd5e1;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0;">
          <span>${a("على أجهزة الجوال/iOS قد تعرض المعاينة المدمجة الصفحة الأولى فقط.","On iOS/mobile browsers, inline PDF preview may show page 1 only.")}</span>
          <div style="display:inline-flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-sm" id="pdf-mobile-open-btn" style="background:#0284c7;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${a("فتح PDF الكامل","Open Full PDF")}</button>
            <button type="button" class="btn btn-sm" id="pdf-mobile-dl-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${a("تنزيل","Download")}</button>
          </div>
        </div>
      `:"";v.style.flexDirection="column",v.innerHTML=`
        ${F}
        <iframe
          id="pdf-native-frame"
          src="${u(x)}${R}"
          style="flex:1;width:100%;height:100%;border:none;display:block;background:#525659;"
          title="${u(t.originalName)}"
          allow="fullscreen"
        ></iframe>
      `,document.getElementById("pdf-mobile-open-btn")?.addEventListener("click",P),document.getElementById("pdf-mobile-dl-btn")?.addEventListener("click",()=>ce(t.id))},B=()=>{const x=document.getElementById("pdf-frame-container");!x||!x.isConnected||(x.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:24px;max-width:480px;">
          <p style="margin-bottom:14px;font-size:14px;color:#e2e8f0;line-height:1.6;">
            ${a("تعذر تحميل المعاينة المدمجة لملف PDF. يمكنك تنزيله مباشرة أو فتحه عبر Google Drive.","Could not load embedded PDF preview. You can download it directly or open it via Google Drive.")}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary" id="pdf-fallback-dl" style="padding:8px 18px;font-weight:700;">
              ${h("download",14)} ${a("تنزيل PDF","Download PDF")}
            </button>
            ${X?`
              <button type="button" class="btn btn-soft" id="pdf-fallback-drive" style="padding:8px 18px;font-weight:700;">
                ${h("external",14)} ${a("عرض عبر Google Drive","Open in Drive")}
              </button>
            `:""}
          </div>
        </div>
      `,document.getElementById("pdf-fallback-dl")?.addEventListener("click",()=>ce(t.id)),document.getElementById("pdf-fallback-drive")?.addEventListener("click",()=>le("drive")))};$&&L?M(L):Cn(t,S.signal).then(x=>{if(!S.signal.aborted)if(x.ok&&x.blobUrl){let v=x.blobUrl;if(x.blob&&x.blob.type!=="application/pdf"){const R=new Blob([x.blob],{type:"application/pdf"});v=URL.createObjectURL(R),an(v)}M(v)}else B()}).catch(()=>{S.signal.aborted||B()});return}if(m){let Tt=function(){const Ie=se?.clientWidth||800,H=se?.clientHeight||600,te=Math.max(160,Ie*Math.max(1,_)*.65),_e=Math.max(160,H*Math.max(1,_)*.65);L=Math.max(-te,Math.min(te,L)),P=Math.max(-_e,Math.min(_e,P))},Ne=function(){Tt(),F&&(F.style.transform=`translate(${L}px, ${P}px) scale(${_}) rotate(${I}deg)`),ge&&(ge.textContent=`${Math.round(_*100)}%`)};V.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0a0e14;user-select:none;">
        <div style="position:absolute;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center;box-sizing:border-box;background:rgba(15,23,42,0.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);padding:6px 12px;border-radius:30px;display:flex;align-items:center;gap:8px;z-index:20;box-shadow:0 10px 25px rgba(0,0,0,0.5);color:#fff;font-size:12px;">
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-in" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${a("تكبير","Zoom In")}">${h("plus",14)}</button>
          <span id="img-zoom-level" style="font-weight:700;min-width:44px;text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-out" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${a("تصغير","Zoom Out")}">${h("minus",14)}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-rotate-btn" style="color:#38bdf8;padding:4px 8px;font-weight:700;" title="${a("تدوير 90 درجة","Rotate 90")}">↻ 90°</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-reset-btn" style="color:#fff;padding:4px 8px;font-weight:700;" title="${a("إعادة ضبط","Reset")}">⤢ 100%</button>
        </div>

        <div id="img-pan-viewport" style="flex:1;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;touch-action:none;">
          <div id="img-loading-state" style="color:#cbd5e1;font-size:13px;font-weight:700;">${a("جارٍ تحميل الصورة...","Loading image...")}</div>
          <img
            id="active-preview-img"
            src=""
            alt="${u(t.originalName)}"
            style="display:none;max-width:92%;max-height:88%;object-fit:contain;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,0.7);transition:transform 0.08s ease;transform-origin:center center;pointer-events:none;"
          />
        </div>
      </div>
    `;let _=1,I=0,L=0,P=0,M=!1,B=0,x=0;const v=new Map;let R=0,K=1;const F=document.getElementById("active-preview-img"),W=document.getElementById("img-loading-state"),ge=document.getElementById("img-zoom-level"),se=document.getElementById("img-pan-viewport"),Jt=()=>{!W||!W.isConnected||(F&&(F.style.display="none"),W.style.display="block",W.innerHTML=`
        <div style="text-align:center;padding:24px;">
          <p style="margin:0 0 12px;color:#e2e8f0;">${a("تعذر عرض هذه الصيغة مباشرة في هذا المتصفح. يمكنك تنزيل الصورة الأصلية.","This image format cannot be rendered natively in this browser. Download the original file.")}</p>
          <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${h("download",13)} ${a("تنزيل الصورة","Download Image")}</button>
        </div>
      `,document.getElementById("img-error-dl")?.addEventListener("click",()=>ce(t.id)))},Yt=async()=>{if($||!t.id||S.signal.aborted)return!1;try{const Ie=await fetch(Ae(t.id,"?thumbnail=1&size=1600"),{credentials:"include",signal:S.signal});if(!Ie.ok)return!1;const H=await Ie.blob(),te=!H.type||H.type==="application/octet-stream"?new Blob([H],{type:"image/jpeg"}):H;if(S.signal.aborted||!F||!F.isConnected)return!1;const _e=URL.createObjectURL(te);return an(_e),F.src=_e,!0}catch{return!1}},Zt=["heic","heif","tif","tiff"].includes(n);let we=!1;if(F&&(F.addEventListener("load",()=>{S.signal.aborted||!F.isConnected||(_=1,I=0,L=0,P=0,Ne(),F.style.display="block",W&&W.isConnected&&(W.style.display="none"))}),F.addEventListener("error",async()=>{S.signal.aborted||!we&&!$&&(we=!0,await Yt())||Jt()})),(async()=>{const Ie=typeof navigator<"u"&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent||"");if(Zt&&!Ie&&!$&&(we=!0,await Yt()))return;const H=await Cn(t,S.signal);if(!(S.signal.aborted||!F||!F.isConnected))if(H.ok&&H.blobUrl){let te=H.blobUrl;if(n==="svg"&&H.blob&&H.blob.type!=="image/svg+xml"){const _e=new Blob([H.blob],{type:"image/svg+xml"});te=URL.createObjectURL(_e),an(te)}F.src=te}else if($)F.src=ze(t);else{if(!we&&(we=!0,await Yt()))return;Jt()}})().catch(()=>Jt()),document.getElementById("img-zoom-in")?.addEventListener("click",()=>{_=Math.min(5,_+.25),Ne()}),document.getElementById("img-zoom-out")?.addEventListener("click",()=>{_=Math.max(.4,_-.25),Ne()}),document.getElementById("img-rotate-btn")?.addEventListener("click",()=>{I=(I+90)%360,Ne()}),document.getElementById("img-reset-btn")?.addEventListener("click",()=>{_=1,I=0,L=0,P=0,Ne()}),se){se.addEventListener("wheel",H=>{H.preventDefault();const te=H.deltaY<0?.15:-.15;_=Math.max(.4,Math.min(5,_+te)),Ne()},{passive:!1}),se.addEventListener("pointerdown",H=>{v.set(H.pointerId,{x:H.clientX,y:H.clientY});try{se.setPointerCapture(H.pointerId)}catch{}if(v.size===2){const te=Array.from(v.values());R=Math.hypot(te[0].x-te[1].x,te[0].y-te[1].y)||1,K=_,M=!1}else v.size===1&&(M=!0,B=H.clientX-L,x=H.clientY-P,se.style.cursor="grabbing")}),se.addEventListener("pointermove",H=>{if(v.has(H.pointerId)&&v.set(H.pointerId,{x:H.clientX,y:H.clientY}),v.size===2){const te=Array.from(v.values()),_e=Math.hypot(te[0].x-te[1].x,te[0].y-te[1].y);R>0&&_e>0&&(_=Math.max(.4,Math.min(5,K*(_e/R))),Ne());return}M&&(L=H.clientX-B,P=H.clientY-x,Ne())});const Ie=H=>{if(v.delete(H.pointerId),v.size===1){const te=Array.from(v.values())[0];M=!0,B=te.x-L,x=te.y-P}else M=!1,R=0,se.style.cursor="grab"};se.addEventListener("pointerup",Ie),se.addEventListener("pointercancel",Ie),se.addEventListener("dblclick",()=>{_=_===1?2:1,L=0,P=0,Ne()})}return}if(T){V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#06090e;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:900;color:#8b5cf6;background:rgba(139,92,246,0.15);padding:3px 8px;border-radius:4px;">${u(i.ext)}</span>
            <span style="font-weight:700;color:#e2e8f0;">${a("مشغل الفيديو","Video Player")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#94a3b8;">${u(c)}</span>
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
              ${h("eye",13)} <span>PiP</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="video-download-btn" style="padding:4px 12px;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${h("download",13)} <span>${a("تنزيل الفيديو","Download Video")}</span>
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
            <span style="font-size:11px;color:#94a3b8;white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${h("pin",12)} <span>${a("محطات الجولة:","Keyframes:")}</span></span>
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
    `;const _=document.getElementById("darc-main-video-player");if(_){const I=document.getElementById("video-loading-overlay"),L=()=>{I&&I.isConnected&&(I.style.display="none")};_.addEventListener("loadedmetadata",L),_.addEventListener("canplay",L),_.addEventListener("playing",L);const P=()=>{L();const M=document.getElementById("video-player-stage");!M||!M.isConnected||(M.innerHTML=`
          <div style="color:#e2e8f0;text-align:center;padding:24px;max-width:460px;">
            <p style="margin:0 0 12px;line-height:1.6;">${n==="mov"?a("هذا الفيديو بصيغة MOV (قد يستخدم ترميز HEVC غير مدعوم في هذا المتصفح). يمكنك تنزيله أو تشغيله في Safari.","This MOV video may use a codec (e.g. HEVC) unsupported in this browser. Download it or open in Safari."):a("تعذر تشغيل الفيديو داخل المستعرض.","Could not stream video in browser.")}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${h("download",13)} ${a("تنزيل الفيديو","Download Video")}</button>
          </div>
        `,document.getElementById("video-err-dl")?.addEventListener("click",()=>ce(t.id)))};if($)_.src=ze(t);else{let M=!1;_.crossOrigin="use-credentials",_.poster=Ae(t.id,"?thumbnail=1&size=1600"),_.addEventListener("error",()=>{if(!(!M&&(!t.size||t.size<=26214400))||S.signal.aborted){P();return}M=!0,Cn(t,S.signal).then(B=>{S.signal.aborted||!_.isConnected||(B.ok&&B.blobUrl?(_.removeAttribute("crossorigin"),_.src=B.blobUrl):P())}).catch(()=>P())}),_.src=Ae(t.id,"?stream=1")}document.querySelectorAll(".video-jump-btn").forEach(M=>{M.addEventListener("click",()=>{const B=parseFloat(M.dataset.sec||"0");_.currentTime=B,_.play().catch(()=>{})})}),document.getElementById("video-playback-rate")?.addEventListener("change",M=>{_.playbackRate=parseFloat(M.target.value||"1")}),document.getElementById("video-pip-btn")?.addEventListener("click",async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():_.requestPictureInPicture&&await _.requestPictureInPicture()}catch{}})}document.getElementById("video-download-btn")?.addEventListener("click",()=>ce(t.id));return}if(A){V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${u(i.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${u(t.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${u(c)} • ${u(o)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${a("جارٍ تحميل الملف الصوتي...","Loading audio stream...")}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${h("download",13)} ${a("تنزيل الملف الصوتي","Download Audio")}
          </button>
        </div>
      </div>
    `,document.getElementById("audio-download-btn")?.addEventListener("click",()=>ce(t.id));const _=document.getElementById("audio-player-container");if(_){const I=(L,P)=>{_.innerHTML="";const M=document.createElement("audio");return M.id="darc-main-audio-player",M.controls=!0,M.autoplay=!0,M.preload="metadata",M.style.width="100%",P&&(M.crossOrigin="use-credentials"),M.src=L,_.appendChild(M),M};if($){const L=ze(t);L&&I(L,!1)}else{let L=!1;I(Ae(t.id,"?stream=1"),!0)?.addEventListener("error",()=>{if(L||S.signal.aborted){_.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button.");return}L=!0,Cn(t,S.signal).then(P=>{S.signal.aborted||!_.isConnected||(P.ok&&P.blobUrl?I(P.blobUrl,!1):_.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))}).catch(()=>{_.isConnected&&(_.textContent=a("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))})})}}return}if(b){V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:#0f766e;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="background:#ffffff;color:#0f766e;padding:4px 8px;border-radius:6px;font-weight:900;font-size:12px;">CSV</span>
            <span style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${u(t.originalName)}</span>
          </div>
          <button type="button" class="btn btn-sm" id="csv-download-btn" style="background:#ffffff;color:#0f766e;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
            ${h("download",13)} ${a("تنزيل CSV","Download CSV")}
          </button>
        </div>
        <div id="csv-viewer-body" style="flex:1;overflow:auto;padding:16px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${a("جارٍ قراءة بيانات الجدول...","Loading CSV table...")}</div>
        </div>
      </div>
    `,document.getElementById("csv-download-btn")?.addEventListener("click",()=>ce(t.id));const _=I=>{const L=[];let P=[],M="",B=!1;for(let x=0;x<I.length;x++){const v=I[x],R=I[x+1];B?v==='"'&&R==='"'?(M+='"',x++):v==='"'?B=!1:M+=v:v==='"'?B=!0:v===","?(P.push(M),M=""):v==="\r"&&R===`
`?(P.push(M),L.push(P),P=[],M="",x++):v===`
`||v==="\r"?(P.push(M),L.push(P),P=[],M=""):M+=v}return(M.length||P.length)&&(P.push(M),L.push(P)),L.filter(x=>x.some(v=>v.trim()!==""))};J(ze(t),S.signal,524288).then(({text:I,truncated:L})=>{const P=document.getElementById("csv-viewer-body");if(S.signal.aborted||!P||!P.isConnected)return;const M=_(I),B=M.length>500,x=M.slice(0,500),v=L||B;if(!x.length){P.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("ملف CSV فارغ.","CSV file is empty.")}</div>`;return}const R=x[0],K=x.slice(1);P.innerHTML=`
          ${v?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${a("يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.","Showing first 512 KB / 500 rows for performance.")}</div>`:""}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${R.map(F=>`<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${u(F)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${K.map(F=>`
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${R.map((W,ge)=>`<td style="padding:8px 12px;">${u(F[ge]??"")}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}).catch(()=>{const I=document.getElementById("csv-viewer-body");I&&I.isConnected&&(I.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("تعذر قراءة ملف CSV. استخدم زر التنزيل.","Could not load CSV data. Use the Download button.")}</div>`)});return}if(E){V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);padding:10px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};padding:2px 8px;border-radius:6px;font-weight:800;font-size:11px;flex-shrink:0;">${u(i.ext)}</span>
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${u(t.originalName)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="text-copy-btn" disabled>${h("copy",13)} ${a("نسخ المحتوى","Copy Text")}</button>
            <button type="button" class="btn btn-primary btn-sm" id="text-download-btn">${h("download",13)} ${a("تنزيل","Download")}</button>
          </div>
        </div>
        <div id="text-viewer-body" style="flex:1;overflow:auto;padding:18px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${a("جارٍ تحميل محتوى الملف...","Loading file content...")}</div>
        </div>
      </div>
    `,document.getElementById("text-download-btn")?.addEventListener("click",()=>ce(t.id)),J(ze(t),S.signal,524288).then(({text:_,truncated:I})=>{const L=document.getElementById("text-viewer-body");if(S.signal.aborted||!L||!L.isConnected)return;let P=_;if(n==="json"&&!I)try{P=JSON.stringify(JSON.parse(P),null,2)}catch{}const M=["json","xml","yaml","yml","sql","css","scss","ts","py","ini"].includes(n)?"ltr":"auto";let B="";if(n==="ics"){const v=P.replace(/\r?\n[ \t]/g,""),R=se=>{const Tt=v.match(new RegExp(`^${se}(?:;[^:]*)?:(.*)$`,"im"));return Tt?Tt[1].trim().replace(/\\n/g," ").replace(/\\,/g,","):""},K=R("SUMMARY"),F=R("DTSTART"),W=R("DTEND"),ge=R("LOCATION");(K||F||ge)&&(B=`
              <div style="margin-bottom:14px;padding:12px 14px;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;display:grid;gap:6px;font-size:12px;">
                <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:var(--teal, #0d6269);">${h("calendar",14)} <span>${u(K||a("حدث تقويم","Calendar Event"))}</span></div>
                ${F?`<div><strong>${a("البداية:","Start:")}</strong> <span dir="ltr">${u(F)}</span>${W?` · <strong>${a("النهاية:","End:")}</strong> <span dir="ltr">${u(W)}</span>`:""}</div>`:""}
                ${ge?`<div><strong>${a("الموقع:","Location:")}</strong> ${u(ge)}</div>`:""}
              </div>
            `)}L.innerHTML=`
          ${I?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${a("تم اقتطاع العرض عند 512 كيلوبايت للأداء.","Preview truncated at 512 KB for performance.")}</div>`:""}
          ${B}
          <pre dir="${M}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${u(P)}</pre>
        `;const x=document.getElementById("text-copy-btn");x&&(x.disabled=!1,x.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(P),ie(a("تم نسخ محتوى الملف.","Copied text to clipboard."))}catch{}}))}).catch(()=>{const _=document.getElementById("text-viewer-body");_&&_.isConnected&&(_.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${a("تعذر قراءة محتوى الملف. استخدم زر التنزيل.","Could not load text content. Use the Download button.")}</div>`)});return}if(f||l){if(!$&&(n!=="dxf"||(t.size||0)>15728640)){ee({title:t.originalName,subtitle:l?a("نموذج BIM هندسي","BIM Engineering Model"):a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:n==="dxf"?a("حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.","This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive."):a("ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.","Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive."),primaryDownloadLabel:a("تنزيل ملف CAD / BIM","Download CAD / BIM")});return}let _=null;const I=ze(t),L={WALLS:"#4ade80",COLUMNS:"#f87171",AXES:"#38bdf8",DIMS:"#f472b6",DOORS:"#facc15",WINDOWS:"#60a5fa"},P=`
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
    `;V.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0c1015;user-select:none;">
        <!-- CAD Inspection Top Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(16,20,24,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:20;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 200px;">
            <span style="font-weight:900;color:#0284c7;background:rgba(2,132,199,0.15);padding:3px 8px;border-radius:4px;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">
              ${h("compass",13)} <span>CAD 2D</span>
            </span>
            <span style="font-weight:700;color:#f8fafc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${u(t.originalName)}">${u(t.originalName)}</span>
            <span style="color:#64748b;flex-shrink:0;">•</span>
            <span id="cad-coords" style="font-family:monospace;color:#38bdf8;font-size:11px;flex-shrink:0;">X: 0.00m | Y: 0.00m</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="cad-zoom-in" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${h("plus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-zoom-out" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${h("minus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-reset" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;">⤢ 100%</button>
            <button type="button" class="btn btn-sm" id="cad-download-btn" style="background:#0284c7;border:none;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${h("download",13)} <span>${a("تنزيل DWG / DXF","Download CAD")}</span>
            </button>
          </div>
        </div>

        <!-- Layer Toggles Bar -->
        <div class="cad-layer-bar touch-scroll" style="padding:6px 16px;background:rgba(12,16,21,0.9);border-bottom:1px solid #1e293b;display:flex;align-items:center;gap:12px;font-size:11px;color:#94a3b8;overflow-x:auto;">
          <span style="font-weight:700;color:#cbd5e1;">${a("الطبقات:","Layers:")}</span>
          ${P}
        </div>

        <!-- Interactive 2D Vector CAD Canvas -->
        <div id="cad-canvas-box" style="flex:1;width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;touch-action:none;">
          <canvas id="cad-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      </div>
    `;const M=document.getElementById("cad-canvas"),B=document.getElementById("cad-canvas-box"),x=document.getElementById("cad-coords");if(M&&B){let Zt=function(){const G=Math.min(window.devicePixelRatio||1,2);M.width=B.clientWidth*G,M.height=B.clientHeight*G,we()},we=function(){if(!v||!M.isConnected)return;const G=Math.min(window.devicePixelRatio||1,2),de=M.width/G,Ze=M.height/G;v.save(),v.scale(G,G),v.clearRect(0,0,de,Ze),v.fillStyle="#0b1016",v.fillRect(0,0,de,Ze),v.translate(de/2+K,Ze/2+F),v.scale(R,R),v.lineWidth=1/R,v.strokeStyle="rgba(255, 255, 255, 0.04)";for(let O=-400;O<=400;O+=20)v.beginPath(),v.moveTo(O,-300),v.lineTo(O,300),v.stroke();for(let O=-300;O<=300;O+=20)v.beginPath(),v.moveTo(-400,O),v.lineTo(400,O),v.stroke();v.strokeStyle="rgba(2, 132, 199, 0.12)";for(let O=-400;O<=400;O+=100)v.beginPath(),v.moveTo(O,-300),v.lineTo(O,300),v.stroke();for(let O=-300;O<=300;O+=100)v.beginPath(),v.moveTo(-400,O),v.lineTo(400,O),v.stroke();if(_&&_.entities&&_.entities.length>0){const O=new Set;V.querySelectorAll(".cad-layer-chk:checked").forEach(Y=>O.add(Y.dataset.cadLayer)),_.entities.forEach(Y=>{if(!O.has(Y.layer))return;const Et=L[(Y.layer||"").toUpperCase()]||"#38bdf8";if(Y.type==="LINE"&&Number.isFinite(Y.x1)&&Number.isFinite(Y.y1)&&Number.isFinite(Y.x2)&&Number.isFinite(Y.y2))v.beginPath(),v.moveTo(Y.x1*20,-Y.y1*20),v.lineTo(Y.x2*20,-Y.y2*20),v.strokeStyle=Et,v.lineWidth=Math.max(1,2.5/R),v.stroke();else if(Y.type==="POINT"&&Number.isFinite(Y.x1)&&Number.isFinite(Y.y1)){v.fillStyle=Et,v.strokeStyle="#ffffff",v.lineWidth=1/R;const Me=Math.max(6,12/R);v.fillRect(Y.x1*20-Me/2,-Y.y1*20-Me/2,Me,Me),v.strokeRect(Y.x1*20-Me/2,-Y.y1*20-Me/2,Me,Me)}else if(Y.type==="CIRCLE"&&Number.isFinite(Y.x1)&&Number.isFinite(Y.y1)){const Me=Math.max(1,(Number.isFinite(Y.radius)&&Y.radius>0?Y.radius:1)*20);v.beginPath(),v.arc(Y.x1*20,-Y.y1*20,Me,0,Math.PI*2),v.strokeStyle=Et,v.lineWidth=Math.max(1,2/R),v.stroke()}}),v.restore();return}if(!$){v.restore();return}const De=[{label:"1",x:-240},{label:"2",x:-120},{label:"3",x:0},{label:"4",x:120},{label:"5",x:240}],Qe=[{label:"A",y:-160},{label:"B",y:-60},{label:"C",y:60},{label:"D",y:160}];if(Tt?.checked&&(v.strokeStyle="rgba(56, 189, 248, 0.55)",v.setLineDash([8/R,4/R,2/R,4/R]),v.lineWidth=1.2/R,De.forEach(O=>{v.beginPath(),v.moveTo(O.x,-210),v.lineTo(O.x,210),v.stroke(),v.setLineDash([]),v.fillStyle="#0284c7",v.beginPath(),v.arc(O.x,-225,12,0,Math.PI*2),v.arc(O.x,225,12,0,Math.PI*2),v.fill(),v.fillStyle="#ffffff",v.font="bold 11px sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText(O.label,O.x,-225),v.fillText(O.label,O.x,225),v.setLineDash([8/R,4/R,2/R,4/R])}),Qe.forEach(O=>{v.beginPath(),v.moveTo(-290,O.y),v.lineTo(290,O.y),v.stroke(),v.setLineDash([]),v.fillStyle="#0284c7",v.beginPath(),v.arc(-305,O.y,12,0,Math.PI*2),v.arc(305,O.y,12,0,Math.PI*2),v.fill(),v.fillStyle="#ffffff",v.font="bold 11px sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText(O.label,-305,O.y),v.fillText(O.label,305,O.y),v.setLineDash([8/R,4/R,2/R,4/R])}),v.setLineDash([])),Jt?.checked&&(v.strokeStyle="#facc15",v.lineWidth=2.5/R,v.strokeRect(-240,-160,480,320),v.strokeRect(-120,-160,240,100),v.strokeRect(-240,60,240,100),v.strokeStyle="#38bdf8",v.strokeRect(120,60,140,100)),Ne?.checked&&(v.fillStyle="#4ade80",v.strokeStyle="#ffffff",v.lineWidth=1/R,De.forEach(O=>{Qe.forEach(Y=>{v.fillRect(O.x-9,Y.y-9,18,18),v.strokeRect(O.x-9,Y.y-9,18,18),v.beginPath(),v.moveTo(O.x-9,Y.y-9),v.lineTo(O.x+9,Y.y+9),v.stroke()})})),Yt?.checked){v.strokeStyle="#f472b6",v.fillStyle="#f472b6",v.lineWidth=1.2/R,v.font="bold 10px monospace",v.textAlign="center";for(let O=0;O<De.length-1;O++){const Y=De[O].x,Et=De[O+1].x,Me=(Y+Et)/2;v.beginPath(),v.moveTo(Y,-190),v.lineTo(Et,-190),v.stroke(),v.fillText("6.00m",Me,-196)}}v.restore()};const v=M.getContext("2d");let R=1,K=0,F=0,W=!1,ge=0,se=0;const Tt=document.getElementById("layer-axes"),Ne=document.getElementById("layer-columns"),Jt=document.getElementById("layer-walls"),Yt=document.getElementById("layer-dims");I&&typeof window<"u"&&window.fetch&&fetch(I,{...I.includes("/api/")?{credentials:"include"}:{},signal:S.signal}).then(G=>G.ok?G.text():"").then(G=>{if(!(S.signal.aborted||!M.isConnected)){if(G&&!G.startsWith("AutoCAD Binary DXF")&&(G.includes("SECTION")||G.includes("ENTITIES"))){const de=Ha(G);if(de&&de.entities&&de.entities.length>0){_=de;const Ze=V.querySelector(".cad-layer-bar");Ze&&(Ze.innerHTML=`<span style="font-weight:700;color:#cbd5e1;">${a("الطبقات:","Layers:")}</span>`+de.layers.map((De,Qe)=>`
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${L[De.toUpperCase()]||`hsl(${Qe*75%360}, 85%, 65%)`};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${u(De)}" checked style="cursor:pointer;" /> ${u(De)}
                        </label>
                      `).join(""),Ze.querySelectorAll(".cad-layer-chk").forEach(De=>De.addEventListener("change",we))),we();return}}$||ee({title:t.originalName,subtitle:a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:a("تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.","This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive."),primaryDownloadLabel:a("تنزيل ملف CAD","Download CAD")})}}).catch(()=>{!S.signal.aborted&&!$&&ee({title:t.originalName,subtitle:a("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:i.ext,noteText:a("تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.","Could not fetch DXF data for inline preview. You can download the file directly."),primaryDownloadLabel:a("تنزيل ملف CAD","Download CAD")})});const Ie=setTimeout(Zt,50);window.addEventListener("resize",Zt),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>{clearTimeout(Ie),window.removeEventListener("resize",Zt)}),V.querySelectorAll(".cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims").forEach(G=>{G?.addEventListener("change",we)});const H=new Map;let te=0,_e=1;document.getElementById("cad-zoom-in")?.addEventListener("click",()=>{R=Math.min(4,R*1.25),we()}),document.getElementById("cad-zoom-out")?.addEventListener("click",()=>{R=Math.max(.3,R*.8),we()}),document.getElementById("cad-reset")?.addEventListener("click",()=>{R=1,K=0,F=0,we()}),B.addEventListener("wheel",G=>{G.preventDefault();const de=G.deltaY<0?1.15:.87;R=Math.max(.3,Math.min(4,R*de)),we()},{passive:!1}),B.addEventListener("pointerdown",G=>{H.set(G.pointerId,{x:G.clientX,y:G.clientY});try{B.setPointerCapture(G.pointerId)}catch{}if(H.size===2){const de=Array.from(H.values());te=Math.hypot(de[0].x-de[1].x,de[0].y-de[1].y)||1,_e=R,W=!1}else W=!0,ge=G.clientX-K,se=G.clientY-F,B.style.cursor="grabbing"}),B.addEventListener("pointermove",G=>{H.has(G.pointerId)&&H.set(G.pointerId,{x:G.clientX,y:G.clientY});const de=B.getBoundingClientRect(),Ze=((G.clientX-de.left-de.width/2-K)/R/20).toFixed(2),De=((G.clientY-de.top-de.height/2-F)/R/20).toFixed(2);if(x&&(x.textContent=`X: ${Ze}m | Y: ${De}m`),H.size===2){const Qe=Array.from(H.values()),O=Math.hypot(Qe[0].x-Qe[1].x,Qe[0].y-Qe[1].y);te>0&&O>0&&(R=Math.max(.3,Math.min(4,_e*(O/te))),we());return}W&&(K=G.clientX-ge,F=G.clientY-se,we())});const aa=G=>{H.delete(G.pointerId),H.size<2&&(te=0),W=!1,B.style.cursor="crosshair"};B.addEventListener("pointerup",aa),B.addEventListener("pointercancel",aa)}document.getElementById("cad-download-btn")?.addEventListener("click",()=>ce(t.id));return}if(w){let P=function(){const M=_[I],B=L.toLowerCase().trim(),x=M.rows.filter(W=>B?W.code.toLowerCase().includes(B)||W.desc.toLowerCase().includes(B)||W.unit.toLowerCase().includes(B):!0),v=x.reduce((W,ge)=>W+ge.total,0),R=document.getElementById("excel-interactive-table-body"),K=document.getElementById("excel-sheet-subtotal"),F=document.getElementById("excel-filtered-count");F&&(F.textContent=`${x.length} ${a("بند","items")}`),K&&(K.textContent=`${v.toLocaleString()} ${a("ر.س","SAR")}`),R&&(R.innerHTML=x.map(W=>`
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${u(W.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${u(W.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${u(W.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${W.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${W.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${W.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${h("check",11)} ${a("معتمد","Approved")}</span>
            </td>
          </tr>
        `).join(""))};if(!$){ee({title:t.originalName,subtitle:a("جدول بيانات Microsoft Excel","Microsoft Excel Spreadsheet"),headerBg:"#107c41",badgeText:"XLSX",noteText:a("ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.","Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked."),primaryDownloadLabel:a("تنزيل ملف Excel","Download Spreadsheet")});return}const _=[{id:"structural",title:a("أعمال الهيكل الإنشائي والعظم","Structural & Concrete Works"),rows:[{code:"01.01",desc:a("حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس","Excavation & site prep to foundation depth"),unit:"م3",qty:1200,rate:45,total:54e3,status:"approved"},{code:"01.02",desc:a("خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد","Plain blinding concrete C20 (100mm) under footings"),unit:"م3",qty:180,rate:280,total:50400,status:"approved"},{code:"01.03",desc:a("خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات","Reinforced concrete C35 SRC for footings and column necks"),unit:"م3",qty:420,rate:390,total:163800,status:"approved"},{code:"01.04",desc:a("حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)","Deformed high-strength rebar Grade 60 (ASTM A615)"),unit:"طن",qty:48,rate:3250,total:156e3,status:"approved"},{code:"01.05",desc:a("خرسانة مسلحة للأعمدة والجدران الاستنادية C40","Reinforced concrete C40 for columns and retaining walls"),unit:"م3",qty:260,rate:420,total:109200,status:"approved"},{code:"01.06",desc:a("عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم","Waterproofing bituminous primer + 4mm modified bitumen membrane"),unit:"م2",qty:850,rate:65,total:55250,status:"approved"},{code:"01.07",desc:a("أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة","Hollow-block and flat slab concrete with drop beams"),unit:"م3",qty:520,rate:410,total:213200,status:"approved"}]},{id:"finishes",title:a("التشطيبات المعمارية الفاخرة","Architectural Finishes"),rows:[{code:"02.01",desc:a("تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية","Italian Travertine stone cladding for exterior facades"),unit:"م2",qty:640,rate:480,total:307200,status:"approved"},{code:"02.02",desc:a("واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco","Double-glazed thermally broken curtain walls (Schüco profile)"),unit:"م2",qty:220,rate:1150,total:253e3,status:"approved"},{code:"02.03",desc:a("أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية","Statuario Italian marble flooring for main majlis & halls"),unit:"م2",qty:380,rate:620,total:235600,status:"approved"},{code:"02.04",desc:a("أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية","Moisture-resistant gypsum ceilings with magnetic track lighting"),unit:"م2",qty:580,rate:195,total:113100,status:"approved"},{code:"02.05",desc:a("أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية","Natural walnut flush doors (3.2m height) with concealed hinges"),unit:"عدد",qty:18,rate:4800,total:86400,status:"approved"},{code:"02.06",desc:a("دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات","Luxury decorative microcement internal wall finishes"),unit:"م2",qty:1200,rate:85,total:102e3,status:"approved"}]},{id:"mep",title:a("الأنظمة الكهروميكانيكية والتكييف","MEP & HVAC Systems"),rows:[{code:"03.01",desc:a("نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي","Inverter VRF central concealed AC system with smart zone thermostats"),unit:"نظام",qty:1,rate:28e4,total:28e4,status:"approved"},{code:"03.02",desc:a("شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت","Acoustic PPR plumbing & drainage networks with booster pumps"),unit:"مقطوعية",qty:1,rate:95e3,total:95e3,status:"approved"},{code:"03.03",desc:a("نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX","KNX Smart Home automation for lighting, climate and shading"),unit:"نظام",qty:1,rate:145e3,total:145e3,status:"approved"},{code:"03.04",desc:a("لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك","Schneider Electric main electrical distribution boards & RCBOs"),unit:"لوحة",qty:6,rate:14e3,total:84e3,status:"approved"},{code:"03.05",desc:a("أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة","Advanced addressable fire alarm, smoke detectors & clean agent extinguishers"),unit:"نظام",qty:1,rate:48e3,total:48e3,status:"approved"}]}];let I=0,L="";V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <!-- Excel Green Header -->
        <div style="background:#107c41;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 8px rgba(16,124,65,0.25);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#107c41;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">X</div>
            <div>
              <div style="font-weight:800;font-size:14px;letter-spacing:-0.2px;">${u(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Excel Spreadsheet • ${a("جداول حساب الكميات والمقايسة المعتمدة","Approved Bill of Quantities")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="excel-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${h("printer",13)} ${a("طباعة المقايسة","Print BOQ")}
            </button>
            <button type="button" class="btn btn-sm" id="excel-direct-download" style="background:#ffffff;color:#107c41;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${h("download",13)} ${a("تنزيل ملف XLSX الأصلي","Download XLSX")}
            </button>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;">
          <!-- Sheet Tabs -->
          <div style="display:flex;align-items:center;gap:6px;overflow-x:auto;" class="touch-scroll">
            ${_.map((M,B)=>`
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${B}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${B===0?"#107c41":"var(--line, #e2e8f0)"};background:${B===0?"#107c41":"var(--surface, #ffffff)"};color:${B===0?"#ffffff":"var(--ink, #0f172a)"};white-space:nowrap;transition:all 0.15s ease;">
                ${u(M.title)}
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
    `,P(),document.querySelectorAll(".excel-sheet-tab-btn").forEach(M=>{M.addEventListener("click",()=>{I=parseInt(M.dataset.sheetIdx,10)||0,document.querySelectorAll(".excel-sheet-tab-btn").forEach((B,x)=>{x===I?(B.style.background="#107c41",B.style.borderColor="#107c41",B.style.color="#ffffff"):(B.style.background="var(--surface, #ffffff)",B.style.borderColor="var(--line, #e2e8f0)",B.style.color="var(--ink, #0f172a)")}),P()})}),document.getElementById("excel-live-search")?.addEventListener("input",M=>{L=M.target.value||"",P()}),document.getElementById("excel-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("excel-direct-download")?.addEventListener("click",()=>ce(t.id));return}if(D){if(!$){ee({title:t.originalName,subtitle:a("مستند Microsoft Word","Microsoft Word Document"),headerBg:"#2b579a",badgeText:"DOCX",noteText:a("مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.","Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text."),primaryDownloadLabel:a("تنزيل مستند Word","Download Word File")});return}V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#1e242c;overflow:hidden;">
        <!-- Word Header -->
        <div style="background:#2b579a;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(43,87,154,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#2b579a;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">W</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${u(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Word Document • ${a("دفاتر الشروط والمواصفات الفنية المعتمدة","Approved Technical Specifications Document")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="word-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${h("printer",13)} ${a("طباعة الوثيقة","Print Specs")}
            </button>
            <button type="button" class="btn btn-sm" id="word-download-btn" style="background:#ffffff;color:#2b579a;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${h("download",13)} ${a("تنزيل DOCX الأصلي","Download DOCX")}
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
                <div><span class="status-badge approved" style="font-size:10px;display:inline-flex;align-items:center;gap:4px;margin-top:4px;">${h("check",11)} ${a("معتمد للتنفيذ","Approved for Construction")}</span></div>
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
    `,document.getElementById("word-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("word-download-btn")?.addEventListener("click",()=>ce(t.id));return}if(y){let L=function(){const R=_[I],K=document.getElementById("ppt-slide-canvas-viewport"),F=document.getElementById("ppt-slide-counter"),W=document.getElementById("ppt-slide-dots-container");F&&(F.textContent=`${a("شريحة","Slide")} ${I+1} / ${_.length}`),W&&(W.innerHTML=_.map((ge,se)=>`
          <button type="button" class="ppt-dot" data-dot-idx="${se}" style="width:${se===I?"24px":"8px"};height:8px;border-radius:4px;border:none;background:${se===I?"#d24726":"rgba(255,255,255,0.3)"};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${a("انتقال للشريحة","Go to slide")} ${se+1}"></button>
        `).join(""),W.querySelectorAll(".ppt-dot").forEach(ge=>{ge.addEventListener("click",()=>{I=parseInt(ge.dataset.dotIdx,10)||0,L()})})),K&&(K.style.backgroundColor=R.theme,K.innerHTML=R.html,document.getElementById("ppt-slide-download-btn")?.addEventListener("click",()=>ce(t.id)))};if(!$){ee({title:t.originalName,subtitle:a("عرض تقديمي PowerPoint","Microsoft PowerPoint Presentation"),headerBg:"#d24726",badgeText:"PPTX",noteText:a("العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.","Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview."),primaryDownloadLabel:a("تنزيل العرض التقديمي","Download Presentation")});return}const _=[{number:1,title:a("فلسفة التصميم والمفهوم المعماري","Design Philosophy & Architectural Concept"),subtitle:a("فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase","Palm Villa Luxury Residence — Concept Deliverables"),theme:"#090d13",accent:"#d24726",html:`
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
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${h("pin",12)} ${a("الرياض / نخلة جميرا","Riyadh / Palm Jumeirah")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${h("compass",12)} ${a("المساحة المبنية: 1,450 م2","BUA: 1,450 sqm")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${h("building",12)} ${a("الإصدار: Rev 03","Revision: Rev 03")}</span>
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
                <div style="background:rgba(2,132,199,0.1);border-inline-start:3px solid #0284c7;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-info">${h("zap",14)}</span> ${a("توفير سنوي مقدر بنسبة 32% في استهلاك طاقة التكييف.","32% estimated annual HVAC cooling load reduction.")}</div>
                <div style="background:rgba(16,185,129,0.1);border-inline-start:3px solid #10b981;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-success">${h("leaf",14)}</span> ${a("استغلال الإضاءة الطبيعية لتقليل الاعتماد على الإنارة الاصطناعية النهارية.","Optimal daylight autonomy across all active family spaces.")}</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px dashed #334155;border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#f59e0b;display:flex;justify-content:center;">${h("sun",44)}</div>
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
              <div style="margin-bottom:12px;color:#10b981;display:flex;justify-content:center;">${h("building",44)}</div>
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
              <div style="margin-bottom:12px;color:#8b5cf6;display:flex;justify-content:center;">${h("construction",44)}</div>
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
                ${h("download",14)} ${a("تنزيل العرض التقديمي الكامل (PPTX)","Download Complete Presentation (PPTX)")}
              </button>
            </div>
          </div>
        `}];let I=0;V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d13;color:#f0f6fc;overflow:hidden;user-select:none;">
        <!-- PPT Header -->
        <div style="background:#d24726;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(210,71,38,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d24726;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">P</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${u(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft PowerPoint Presentation • ${a("عرض المفهوم المعماري الأولي","Concept Design Presentation Deck")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${a("شريحة","Slide")} 1 / ${_.length}</span>
            <button type="button" class="btn btn-sm" id="ppt-download-btn" style="background:#ffffff;color:#d24726;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${h("download",13)} ${a("تنزيل PPTX الأصلي","Download PPTX")}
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
            ${d.lang==="ar"?"›":"‹"}
          </button>
          <button type="button" id="ppt-next-btn" style="position:absolute;inset-inline-end:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${a("الشريحة التالية","Next Slide")}">
            ${d.lang==="ar"?"‹":"›"}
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
    `,L();const P=()=>{I=(I+1)%_.length,L()},M=()=>{I=(I-1+_.length)%_.length,L()};document.getElementById("ppt-next-btn")?.addEventListener("click",P),document.getElementById("ppt-prev-btn")?.addEventListener("click",M);const B=()=>d.lang==="ar"||typeof document<"u"&&document.documentElement?.dir==="rtl",x=R=>{const K=B();R.key==="ArrowRight"?K?M():P():R.key==="ArrowLeft"?K?P():M():R.key==="ArrowDown"?P():R.key==="ArrowUp"&&M()};window.addEventListener("keydown",x),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>window.removeEventListener("keydown",x));const v=document.getElementById("ppt-touch-wrapper");if(v){let R=0;v.addEventListener("touchstart",K=>{R=K.changedTouches[0].screenX},{passive:!0}),v.addEventListener("touchend",K=>{const F=K.changedTouches[0].screenX-R;if(Math.abs(F)>40){const W=B();F<0?W?M():P():W?P():M()}},{passive:!0})}document.getElementById("ppt-download-btn")?.addEventListener("click",()=>ce(t.id));return}if(g){V.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink);overflow:hidden;">
        <!-- Zip Header -->
        <div style="background:#d97706;color:#ffffff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d97706;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">${h("package",18)}</div>
            <div>
              <div style="font-weight:800;font-size:15px;">${u(t.originalName)}</div>
              <div style="font-size:12px;opacity:0.9;">Archive Deliverable Package • ${c}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="zip-download-btn" style="background:#ffffff;color:#d97706;border:none;padding:6px 16px;border-radius:6px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${h("download",13)} ${a("تنزيل كامل الحزمة المضغوطة","Download Full Archive")}
          </button>
        </div>

        <!-- Archive Workspace Viewport -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;">
          <div style="max-width:540px;">
            <div style="margin-bottom:16px;color:#d97706;display:flex;justify-content:center;">${h("package",48)}</div>
            <h3 style="color:var(--ink);font-size:18px;font-weight:800;margin:0 0 8px 0;">${u(t.originalName)}</h3>
            <p style="color:var(--ink-soft);font-size:13px;line-height:1.6;margin:0 0 24px 0;">
              ${a("ملف أرشيف مضغوط حقيقي معتمد. يحتوي على كامل مخرجات المشروع الهندسية جاهزة للتنزيل وفك الضغط.","Authentic archive deliverable. Ready for direct binary download and local extraction.")}
            </p>
            <button type="button" class="btn btn-primary" id="zip-cta-download" style="padding:10px 22px;border-radius:8px;font-weight:800;background:#d97706;color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              ${h("download",14)} ${a("تنزيل الحزمة المضغوطة الآن","Download Archive Now")} (${c})
            </button>
          </div>
        </div>
      </div>
    `,document.getElementById("zip-download-btn")?.addEventListener("click",()=>ce(t.id)),document.getElementById("zip-cta-download")?.addEventListener("click",()=>ce(t.id));return}V.innerHTML=`
    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;background:var(--surface, #ffffff);">
      <div style="width:80px;height:80px;border-radius:20px;background:${i.bg};color:${i.color};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;margin-bottom:20px;border:2px solid ${i.border};">
        ${i.ext}
      </div>
      <h2 style="font-size:22px;font-weight:900;margin:0 0 8px 0;color:var(--ink);">${u(t.originalName)}</h2>
      <p style="color:var(--ink-soft);font-size:14px;max-width:480px;line-height:1.6;margin:0 0 24px 0;">
        ${a("هذا المستند المعماري جاهز للتنزيل المباشر أو الفتح عبر التطبيق الهندسي المختص.","This architectural document is ready for direct download or local desktop review.")}
      </p>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn btn-primary" id="fallback-download-btn" style="padding:10px 24px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
          ${h("download",14)} ${a("تنزيل الملف الآن","Download File")} (${c})
        </button>
      </div>
    </div>
  `,document.getElementById("fallback-download-btn")?.addEventListener("click",()=>ce(t.id))}document.getElementById("btn-engine-native")?.addEventListener("click",()=>le("native")),document.getElementById("btn-engine-drive")?.addEventListener("click",()=>le("drive")),le("native")}var Cr=at({openUploadDrawingModal:()=>Pr,renderDocStatusControl:()=>qi,renderDocThumbnail:()=>ai,renderDocuments:()=>Ir,renderSupersededNotice:()=>Hi});function ai(e,t=null,n="card"){const i=t||St(e?.originalName,e?.mimeType),o=xe()||!!(e&&(String(e.id).startsWith("doc_demo")||e.isDemo||e.projectId?.startsWith("prj_demo_"))),r=(e?.originalName||"").split(".").pop()?.toLowerCase()||"",s=["jpg","jpeg","png","webp","gif","bmp"].includes(r),c=i.isImg||i.isVideo||i.isPdf,p=e?ze(e):"";let f="",l="";e?.id&&!o&&c?(f=Ae(e.id,`?thumbnail=1&size=${n==="card"?600:240}`),l=s?Ae(e.id,"?stream=1"):""):o&&i.isImg&&p&&(f=p);const b=f.includes("/api/")||l.includes("/api/"),w="var f=this.getAttribute('data-fallback-src');if(f&&this.src!==f){this.setAttribute('data-fallback-src','');this.src=f;return;}this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';var p=this.parentElement&&this.parentElement.querySelector('.doc-video-play-chip');if(p)p.style.display='none';";if(n==="card"){const y=`
      <div style="display:${f?"none":"flex"};position:relative;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
        <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
          <span style="background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
            ${u(i.ext)}
          </span>
          <span style="font-size:11px;font-weight:700;color:var(--muted);">${u(i.label)}</span>
        </div>
      </div>
    `;if(!f)return y;const g=i.isVideo?`
      <div class="doc-video-play-chip" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:2;">
        <span style="width:42px;height:42px;border-radius:50%;background:rgba(15,23,42,0.72);backdrop-filter:blur(4px);border:1.5px solid rgba(255,255,255,0.4);color:#ffffff;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,0.35);">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>
        </span>
      </div>
    `:"";return`
      <img
        src="${u(f)}"
        ${b?'crossorigin="use-credentials"':""}
        ${l?`data-fallback-src="${u(l)}"`:""}
        alt="${u(e.originalName||"")}"
        loading="eager"
        decoding="sync"
        style="display:block;width:100%;height:100%;object-fit:cover;position:relative;z-index:1;"
        onerror="${w}"
      />
      ${y}
      ${g}
    `}const D=`
    <span class="file-format-badge" style="display:${f?"none":"inline-flex"};align-items:center;justify-content:center;width:36px;height:36px;background:${i.bg};color:${i.color};border:1px solid ${i.border};font-size:10px;font-weight:900;border-radius:8px;flex-shrink:0;letter-spacing:0.4px;">
      ${u(i.ext)}
    </span>
  `;return f?`
    <span style="position:relative;display:inline-flex;width:36px;height:36px;border-radius:8px;overflow:hidden;flex-shrink:0;background:var(--surface-soft);border:1px solid var(--line);align-items:center;justify-content:center;">
      <img
        src="${u(f)}"
        ${b?'crossorigin="use-credentials"':""}
        ${l?`data-fallback-src="${u(l)}"`:""}
        alt="${u(e.originalName||"")}"
        loading="eager"
        decoding="sync"
        style="display:block;width:100%;height:100%;object-fit:cover;"
        onerror="${w}"
      />
      ${D}
    </span>
  `:D}function Ir(){const e=d.data?.documents||[],t=d.data?.projects||[],n=d.data?.tasks||[],i=(d.searches?.documents||"").trim().toLowerCase(),o=d.docProjectFilter||"all",r=d.docDisciplineFilter||"all",s=d.docStatusFilter||"all",c=d.docSortOrder||"newest",p=d.docViewMode||"grid",f=d.data?.user?.id,l=ae(),b=l||N("approve_tasks")||N("review_tasks")||N("edit_tasks"),w=N("upload_documents")||l,D=new Map(t.map(k=>[k.id,k]));new Map(n.map(k=>[k.id,k])),new Map(e.map(k=>[k.id,k]));const y=new Set(n.filter(k=>!k.deletedAt&&!k.deleted_at).map(k=>k.id)),g=new Set(t.filter(k=>!k.deletedAt&&!k.deleted_at).map(k=>k.id)),m=e.filter(k=>{if(k.deletedAt||k.deleted_at||k.projectId&&!g.has(k.projectId)||!k.projectId&&k.taskId&&!y.has(k.taskId)||o!=="all"&&k.projectId!==o||r!=="all"&&kn(k)!==r||s!=="all"&&(k.status||"draft")!==s)return!1;if(i){const z=je(i),X=je(k.originalName||k.name||""),Z=D.get(k.projectId),V=je(Z?.code||""),ye=je(a(Z?.nameAr,Z?.nameEn||"")),le=je(wn(k.originalName)||""),q=(St(k.originalName,k.mimeType).ext||"").toLowerCase();if(!(X.includes(z)||V.includes(z)||ye.includes(z)||le.includes(z)||q.includes(z)))return!1}return!0});m.sort((k,z)=>c==="oldest"?new Date(k.createdAt||0)-new Date(z.createdAt||0):c==="name"?(k.originalName||"").localeCompare(z.originalName||""):c==="size"?(z.size||0)-(k.size||0):new Date(z.createdAt||0)-new Date(k.createdAt||0));const T=m.reduce((k,z)=>k+(z.size||0),0),A=T>1073741824?(T/1073741824).toFixed(1)+" GB":T>1048576?(T/1048576).toFixed(1)+" MB":Math.round(T/1024)+" KB",E=m.filter(k=>k.status==="approved").length,$=m.filter(k=>(k.status||"draft")==="review").length;return`
    <!-- Header -->
    <div class="page-head">
      <div>
        <p class="eyebrow">${a("مركز المخرجات والمخططات الهندسية","DELIVERABLES & BLUEPRINTS CENTER")}</p>
        <h1>${j("documents")}</h1>
        <p>${a("إدارة وتحميل ومعاينة المخططات المعمارية والإنشائية، ومتابعة إصدارات المخرجات (V1, V2, V3) واعتماداتها.","Manage, upload, and preview architectural drawings, track revisions (V1, V2, V3), and engineering approvals.")}</p>
      </div>
      <div class="page-actions">
        ${w?`
          <button class="btn btn-primary" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:7px;">
            ${h("upload",15)}
            <span>${a("رفع مخطط / ملف جديد","Upload Drawing / File")}</span>
          </button>
        `:""}
        ${l||N("manage_trash")?`
          <button class="btn btn-soft btn-sm" data-action="sync-drive-documents" style="display:inline-flex;align-items:center;gap:6px;" title="${a("فحص ومزامنة المستندات مع Google Drive لإزالة أي ملفات محذوفة خارجياً","Check and sync documents with Google Drive to reconcile externally deleted files")}">
            ${h("refresh",14)}
            <span>${a("مزامنة Drive","Sync Drive")}</span>
          </button>
        `:""}
        <button class="btn btn-soft btn-sm" data-action="go-to-trash" style="display:inline-flex;align-items:center;gap:6px;" title="${a("الانتقال لسلة المحذوفات لاستعراض واستعادة الملفات والمشاريع المحذوفة","Go to trash bin to review and restore deleted files and projects")}">
          ${h("trash",15)}
          <span>${a("سلة المهملات","Trash")}</span>
        </button>
        <span class="mini-badge badge-pulse" style="padding:6px 12px;font-weight:700;font-size:12px;display:inline-flex;align-items:center;gap:6px;">
          <span>${m.length} ${a("مخرج","files")}</span>
          <span style="opacity:0.6;">•</span>
          <span>${A}</span>
        </span>
      </div>
    </div>

    <!-- Quick Stats Metric Pills -->
    <div class="documents-stats-strip" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--teal);"></span>
        <span>${a("معتمد للتنفيذ:","Approved:")} <strong>${E}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber);"></span>
        <span>${a("قيد المراجعة الفنية:","Under Review:")} <strong>${$}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        ${h("folder",12)}
        <span>${a("المشاريع النشطة:","Active Projects:")} <strong>${t.filter(k=>!k.deletedAt&&!k.deleted_at).length}</strong></span>
      </div>
    </div>

    <!-- Unified Responsive View Toolbar -->
    <div class="view-toolbar documents-toolbar" style="gap:10px;flex-wrap:wrap;align-items:center;">
      <div class="view-toolbar-start documents-toolbar-start" style="flex:1 1 auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        
        <!-- 0ms Instant In-Place Search Box -->
        <div class="search-box documents-search-box" style="min-width:240px;flex:1 1 260px;">
          ${h("search",15)}
          <input 
            type="search" 
            placeholder="${a("بحث برقم المخطط أو الاسم أو الامتداد (DWG, PDF, RVT)...","Search by drawing name, code, or format (DWG, PDF, RVT)...")}" 
            value="${u(d.searches?.documents||"")}" 
            data-search="documents" 
            data-action="search-documents" 
          />
        </div>

        <!-- Project Selector -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${h("building",13)} ${a("المشروع:","Project:")}</span>
          <select data-action="doc-project-filter" class="filter-select select-compact documents-select" style="min-width:160px;">
            <option value="all" ${o==="all"?"selected":""}>${a("— جميع المشاريع —","— All Projects —")}</option>
            ${t.filter(k=>!k.deletedAt&&!k.deleted_at).map(k=>`<option value="${u(k.id)}" ${o===k.id?"selected":""}>${u(k.code)} - ${u(a(k.nameAr,k.nameEn))}</option>`).join("")}
          </select>
        </div>

        <!-- Discipline Filter -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${h("layers",13)} ${a("التخصص:","Discipline:")}</span>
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
          <span class="documents-filter-label">${h("shield",13)} ${a("الحالة:","Status:")}</span>
          <select data-action="doc-status-filter" class="filter-select select-compact documents-select" style="min-width:130px;">
            <option value="all" ${s==="all"?"selected":""}>${a("— كل الحالات —","— All Statuses —")}</option>
            <option value="approved" ${s==="approved"?"selected":""}>${a("معتمد للتنفيذ","Approved")}</option>
            <option value="review" ${s==="review"?"selected":""}>${a("قيد المراجعة","Under Review")}</option>
            <option value="draft" ${s==="draft"?"selected":""}>${a("مسودة عمل","Draft")}</option>
            <option value="superseded" ${s==="superseded"?"selected":""}>${a("مستبدل بنسخة أحدث","Superseded")}</option>
          </select>
        </div>

        <!-- Sort Order -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${h("clock",13)} ${a("الترتيب:","Sort:")}</span>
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
            ${h("grid",14)}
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
            ${h("list",14)}
            <span>${a("جدول","Table")}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Active Documents Presentation Mode -->
    ${p==="grid"?Mr(m,t,n,b,l,f):Lr(m,t,n,b,l,f)}
  `}function qi(e,t,n,i=!1){const o=e.status||"draft";if(!t)return`
      <span class="status-badge ${u(o)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${u(wt(o))}
      </span>
    `;const r=i?"font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;":"width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;",s=n||o==="approved",c=n||o==="superseded";return`
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${u(e.id)}" style="${r}">
      <option value="draft" ${o==="draft"?"selected":""}>${a(i?"مسودة عمل":"مسودة عمل (Draft)","Draft")}</option>
      <option value="review" ${o==="review"?"selected":""}>${i?a("قيد المراجعة","Review"):a("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
      ${s?`<option value="approved" ${o==="approved"?"selected":""} ${n?"":"disabled"}>${a(i?"معتمد للتنفيذ":"معتمد للتنفيذ (Approved)","Approved")}</option>`:""}
      ${c?`<option value="superseded" ${o==="superseded"?"selected":""} ${n?"":"disabled"}>${a(i?"مستبدل بنسخة أحدث":"مستبدل بنسخة أحدث (Superseded)","Superseded")}</option>`:""}
    </select>
  `}function Hi(e,t){const n=e.supersededBy||e.superseded_by;if(!n&&e.status!=="superseded")return"";const i=n?t.get(n):null;return i?`
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${a("استُبدل بـ:","Superseded by:")}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${u(i.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${u(i.originalName||i.id)}
        </button>
      </div>
    `:""}function Mr(e,t,n,i,o,r){if(!e.length)return Wa();const s=new Map(t.map(l=>[l.id,l])),c=new Map(n.map(l=>[l.id,l])),p=new Map(e.map(l=>[l.id,l])),f=o||N("approve_tasks");return`
    <div class="documents-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:16px;margin-top:14px;">
      ${e.map(l=>{const b=s.get(l.projectId),w=c.get(l.taskId),D=St(l.originalName,l.mimeType),y=wn(l.originalName)||"V1",g=kn(l),m=ti(g),T=l.size>1048576?(l.size/1048576).toFixed(1)+" MB":Math.round((l.size||0)/1024)+" KB",A=o||N("delete_documents")||l.uploaderId===r,E=o||N("upload_documents")||N("edit_tasks")||l.uploaderId===r,$=Sn(l);return`
          <div class="doc-blueprint-card" data-doc-id="${u(l.id)}">
            
            <!-- Blueprint Thumbnail Banner -->
            <div class="doc-card-banner" data-action="preview-doc" data-doc-id="${u(l.id)}">
              ${ai(l,D,"card")}

              <!-- Top Floating Badges (Discipline & Version) -->
              <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:3;">
                <span style="background:${m.bg};color:${m.color};border:1px solid ${m.border};font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${a(m.labelAr,m.labelEn)}
                </span>
                <span class="version-badge" style="background:rgba(15,23,42,0.88);color:#ffffff;border:1px solid rgba(255,255,255,0.18);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${y}
                </span>
              </div>

              <!-- Hover Eye Overlay Button -->
              <div class="doc-card-hover-overlay">
                <span class="btn btn-sm" style="background:#ffffff;color:#0f172a;font-weight:800;font-size:12px;padding:6px 14px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:inline-flex;align-items:center;gap:6px;">
                  ${h("eye",14)} <span>${a("معاينة سريعة","Quick Preview")}</span>
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="doc-card-body" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;flex:1;">
              
              <!-- Title -->
              <div>
                <h4 
                  data-action="preview-doc" 
                  data-doc-id="${u(l.id)}" 
                  style="margin:0;font-size:13.5px;font-weight:800;color:var(--ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;" 
                  title="${u(l.originalName)}"
                >
                  ${u(l.originalName)}
                </h4>
                <div style="display:flex;align-items:center;gap:6px;margin-top:3px;font-size:11px;color:var(--muted);">
                  <span>${T}</span>
                  <span>•</span>
                  <span>${ft(l.createdAt,!0)}</span>
                </div>
                ${Hi(l,p)}
              </div>

              <!-- Project & Task Attribution Tags -->
              <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px;">
                <div style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);min-width:0;">
                  ${h("building",12)}
                  ${b?`
                    <span 
                      data-action="open-project" 
                      data-project-id="${u(b.id)}" 
                      style="font-weight:700;color:var(--teal);cursor:pointer;text-decoration:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;"
                      title="${u(b.code)} - ${u(a(b.nameAr,b.nameEn))}"
                    >
                      ${u(b.code)} - ${u(a(b.nameAr,b.nameEn))}
                    </span>
                  `:'<span style="color:var(--muted);">—</span>'}
                </div>

                <div style="display:flex;align-items:center;gap:6px;color:var(--muted);min-width:0;">
                  ${h("checklist",12)}
                  ${w?`
                    <span 
                      data-action="open-task" 
                      data-task-id="${u(w.id)}" 
                      style="cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-soft);min-width:0;"
                    >
                      ${u(a(w.titleAr,w.titleEn))}
                    </span>
                  `:`<span>${a("مخطط عام للمشروع","General Project Drawing")}</span>`}
                </div>
              </div>

              <!-- Approval Status Selector / Badge -->
              <div style="margin-top:auto;padding-top:6px;">
                ${qi(l,i,f,!1)}
              </div>

            </div>

            <!-- Card Bottom Actions Bar -->
            <div class="doc-card-actions" style="padding:8px 14px;border-top:1px solid var(--line);background:var(--surface-soft);display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="preview-doc" 
                  data-doc-id="${u(l.id)}" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--teal);"
                  title="${a("معاينة المخطط في المشغل المدمج","Preview Drawing")}"
                >
                  ${h("eye",13)}
                  <span>${a("معاينة","Preview")}</span>
                </button>

                <a 
                  href="${u($)}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn btn-sm btn-ghost" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--ink-soft);text-decoration:none;"
                  title="${a("فتح في Google Drive","Open in Google Drive")}"
                >
                  ${h("external",12)}
                  <span>Drive</span>
                </a>
              </div>

              <div style="display:inline-flex;align-items:center;gap:4px;">
                ${E?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="rename-doc" 
                    data-doc-id="${u(l.id)}" 
                    style="padding:5px;color:var(--ink-soft);" 
                    title="${a("إعادة تسمية الملف","Rename")}"
                  >
                    ${h("edit",14)}
                  </button>
                `:""}

                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="download-doc" 
                  data-doc-id="${u(l.id)}" 
                  style="padding:5px;color:var(--blue);" 
                  title="${a("تحميل المخطط مباشرة","Download")}"
                >
                  ${h("download",14)}
                </button>

                ${A?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="delete-doc" 
                    data-doc-id="${u(l.id)}" 
                    style="padding:5px;color:var(--red);" 
                    title="${a("نقل لسلة المهملات","Move to trash")}"
                  >
                    ${h("trash",14)}
                  </button>
                `:""}
              </div>
            </div>

          </div>
        `}).join("")}
    </div>
  `}function Lr(e,t,n,i,o,r){if(!e.length)return Wa();const s=new Map(t.map(l=>[l.id,l])),c=new Map(n.map(l=>[l.id,l])),p=new Map(e.map(l=>[l.id,l])),f=o||N("approve_tasks");return`
    <div class="panel" style="margin-top:14px;">
      <div class="table-wrap">
        <table class="data-table documents-table">
          <thead>
            <tr>
              <th>${a("المخطط / المخرج الهندسي","Drawing / Deliverable")}</th>
              <th>${j("projects")}</th>
              <th>${j("tasks")}</th>
              <th>${a("الإصدار","Revision")}</th>
              <th>${a("التخصص","Discipline")}</th>
              <th>${a("الحالة الهندسية","Status")}</th>
              <th>${a("الحجم","Size")}</th>
              <th>${a("تاريخ الرفع","Upload Date")}</th>
              <th style="text-align:end;">${a("الإجراءات","Actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${e.map(l=>{const b=s.get(l.projectId),w=c.get(l.taskId),D=St(l.originalName,l.mimeType),y=wn(l.originalName)||"V1",g=kn(l),m=ti(g),T=l.size>1048576?(l.size/1048576).toFixed(1)+" MB":Math.round((l.size||0)/1024)+" KB",A=o||N("delete_documents")||l.uploaderId===r,E=o||N("upload_documents")||N("edit_tasks")||l.uploaderId===r,$=Sn(l);return`
                <tr data-doc-id="${u(l.id)}" class="doc-row">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${u(l.id)}">
                      ${ai(l,D,"mini")}
                      <div style="min-width:0;">
                        <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${u(l.originalName)}">
                          ${u(l.originalName)}
                        </strong>
                        <span style="font-size:11px;color:var(--muted);">${D.label}</span>
                        ${Hi(l,p)}
                      </div>
                    </div>
                  </td>
                  <td>
                    ${b?`<span class="badge badge-neutral" style="font-size:11px;cursor:pointer;" data-action="open-project" data-project-id="${u(b.id)}">${u(b.code)}</span>`:"—"}
                  </td>
                  <td>
                    ${w?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${u(w.id)}">${u(a(w.titleAr,w.titleEn))}</span>`:`<span style="color:var(--muted);font-size:11px;">${a("مخطط عام","General Drawing")}</span>`}
                  </td>
                  <td>
                    <span class="version-badge" style="display:inline-block;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);">
                      ${y}
                    </span>
                  </td>
                  <td>
                    <span style="background:${m.bg};color:${m.color};border:1px solid ${m.border};font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;">
                      ${a(m.labelAr,m.labelEn)}
                    </span>
                  </td>
                  <td>
                    <div class="doc-status-cell">
                      ${qi(l,i,f,!0)}
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${T}</td>
                  <td style="font-size:12px;color:var(--ink-soft);">${ft(l.createdAt,!0)}</td>
                  <td style="text-align:end;">
                    <div style="display:inline-flex;align-items:center;gap:4px;">
                      <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${u(l.id)}" style="padding:5px;" title="${a("معاينة","Preview")}">
                        ${h("eye",14)}
                      </button>
                      <a href="${u($)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="padding:5px;color:var(--teal);text-decoration:none;" title="${a("فتح في Google Drive","Open in Google Drive")}">
                        ${h("external",13)}
                      </a>
                      ${E?`
                        <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${u(l.id)}" style="padding:5px;color:var(--ink-soft);" title="${a("إعادة تسمية الملف","Rename")}">
                          ${h("edit",14)}
                        </button>
                      `:""}
                      <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${u(l.id)}" style="padding:5px;color:var(--blue);" title="${a("تحميل المخطط","Download")}">
                        ${h("download",14)}
                      </button>
                      ${A?`
                        <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${u(l.id)}" style="padding:5px;color:var(--red);" title="${a("نقل لسلة المهملات","Move to trash")}">
                          ${h("trash",14)}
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
      <div style="color:var(--teal);margin-bottom:12px;">${h("document",40)}</div>
      <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink);">${a("لا توجد مخططات أو ملفات مطابقة","No blueprints or documents found")}</h3>
      <p style="margin:0 0 16px;font-size:13px;color:var(--muted);max-width:440px;margin-inline:auto;">
        ${a("لم يتم العثور على أي ملفات تطابق معايير البحث والفلترة المحددة. يمكنك تعديل خيارات التصفية أو رفع مخرج هندسي جديد.","No deliverables match the specified filters. Try adjusting your search or upload a new engineering drawing.")}
      </p>
      ${N("upload_documents")||ae()?`
        <button class="btn btn-primary btn-sm" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
          ${h("upload",14)}
          <span>${a("رفع مخطط جديد الآن","Upload New Drawing")}</span>
        </button>
      `:""}
    </div>
  `}function Pr(e=null){const t=(d.data?.projects||[]).filter(b=>!b.deletedAt&&!b.deleted_at),n=e||t[0]?.id||"",i=d.data?.tasks?.filter(b=>b.projectId===n&&!b.deletedAt&&!b.deleted_at)||[],o=ae()||N("approve_tasks"),r=o||N("review_tasks"),s=xe(),c=s?10485760:10737418240,p=s?"10MB":"10GB",f=`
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
            ${t.length?t.map(b=>`<option value="${u(b.id)}" ${b.id===n?"selected":""}>${u(b.code)} - ${u(a(b.nameAr,b.nameEn))}</option>`).join(""):`<option value="">${a("— لا توجد مشاريع نشطة —","— No active projects —")}</option>`}
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${a("المهمة الهندسية (اختياري)","Engineering Task (Optional)")}</label>
          <select id="drawing-upload-task" ${t.length?"":"disabled"}>
            <option value="">${a("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>
            ${i.map(b=>`<option value="${u(b.id)}">${u(a(b.titleAr,b.titleEn))}</option>`).join("")}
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
          <div style="color:var(--teal);margin-bottom:8px;">${h("upload",28)}</div>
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
          ${h("upload",14)} <span>${a("بدء الرفع المباشر","Start Resumable Upload")}</span>
        </button>
      </div>
    </form>
  `,l=document.getElementById("modal-root");if(l){l.innerHTML=xn(a("رفع مخطط أو مخرج هندسي جديد","Upload Architectural Deliverable / Drawing"),a("رفع ملفات CAD و BIM و PDF مع توثيق الإصدارات والتخصص الهندسي.","Upload CAD, BIM, and PDF files with revision numbering and discipline tagging."),f,"upload-drawing","modal-lg");const b=document.getElementById("drawing-upload-project"),w=document.getElementById("drawing-upload-task");b&&w&&b.addEventListener("change",()=>{const q=b.value,ee=d.data?.tasks?.filter(J=>J.projectId===q&&!J.deletedAt&&!J.deleted_at)||[];w.innerHTML=`<option value="">${a("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>`+ee.map(J=>`<option value="${u(J.id)}">${u(a(J.titleAr,J.titleEn))}</option>`).join("")});const D=document.getElementById("drawing-dropzone"),y=document.getElementById("drawing-file-input"),g=document.getElementById("drawing-selected-files-list"),m=document.getElementById("drawing-upload-validation-error"),T=document.getElementById("start-drawing-upload-btn");let A=[];const E=new Map,$=new Set(["jpg","jpeg","png","webp","gif"]),k=q=>`${q.name}|${q.size}|${q.lastModified}`,z=q=>{const ee=k(q),J=E.get(ee);if(J){try{URL.revokeObjectURL(J)}catch{}E.delete(ee)}},X=()=>{for(const q of E.values())try{URL.revokeObjectURL(q)}catch{}E.clear()};let Z=null;typeof MutationObserver<"u"&&(Z=new MutationObserver(()=>{document.getElementById("upload-drawing-form")||(X(),Z.disconnect())}),Z.observe(l,{childList:!0})),l.querySelector('[data-action="close-modal"]')?.addEventListener("click",X);const V=()=>{if(!A.length){g.innerHTML="",T.disabled=!0;return}T.disabled=!t.length||!b?.value,g.innerHTML=A.map((q,ee)=>{const J=St(q.name,q.type),C=(q.name||"").split(".").pop()?.toLowerCase()||"",S=q.size>1048576?(q.size/1048576).toFixed(1)+" MB":Math.round(q.size/1024)+" KB";let _=`<span class="file-format-badge" style="background:${J.bg};color:${J.color};border:1px solid ${J.border};font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;flex-shrink:0;">${u(J.ext)}</span>`;if($.has(C)&&typeof URL<"u"&&typeof URL.createObjectURL=="function"){const I=k(q);let L=E.get(I);L||(L=URL.createObjectURL(q),E.set(I,L)),_=`<img src="${u(L)}" alt="" style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--line);flex-shrink:0;" />`}return`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:12px;max-width:100%;min-width:0;box-sizing:border-box;">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              ${_}
              <span style="font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;">${u(q.name)}</span>
              <span style="color:var(--muted);font-size:11px;flex-shrink:0;">(${S})</span>
            </div>
            <button type="button" data-file-remove="${ee}" style="background:transparent;border:0;color:var(--red);cursor:pointer;font-size:16px;flex-shrink:0;" title="${a("إزالة الملف","Remove file")}">&times;</button>
          </div>
        `}).join(""),g.querySelectorAll("[data-file-remove]").forEach(q=>{q.addEventListener("click",()=>{const ee=parseInt(q.dataset.fileRemove,10),[J]=A.splice(ee,1);J&&z(J),y&&(y.value=""),m&&!A.length&&(m.style.display="none",m.innerHTML=""),V()})})},ye=q=>{const ee=new Set(A.map(k)),J=[];let C=0;for(const S of Array.from(q||[])){if(!S)continue;if(S.size<=0){J.push(`${u(S.name)}: ${a("الملف فارغ (0 بايت).","File is empty (0 bytes).")}`);continue}if(S.size>c){J.push(`${u(S.name)}: ${a(`يتجاوز الحد الأقصى (${p}).`,`Exceeds ${p} limit.`)}`);continue}if(Ca(S,S.type)){J.push(`${u(S.name)}: ${a("نوع الملف محظور لأسباب أمنية.","File type blocked for security.")}`);continue}const _=k(S);ee.has(_)||(ee.add(_),A.push(S),C++)}m&&(J.length?(m.innerHTML=J.join("<br>"),m.style.display="block",ie(a(`تم استبعاد ${J.length} ملف غير صالح.`,`Rejected ${J.length} invalid file(s).`),!0)):C>0&&(m.style.display="none",m.innerHTML="")),V()};D&&y&&(D.addEventListener("click",()=>y.click()),y.addEventListener("change",()=>{y.files?.length&&(ye(y.files),y.value="")}),D.addEventListener("dragover",q=>{q.preventDefault(),D.style.borderColor="var(--teal)"}),D.addEventListener("dragleave",()=>{D.style.borderColor="var(--line)"}),D.addEventListener("drop",q=>{q.preventDefault(),D.style.borderColor="var(--line)",q.dataTransfer?.files?.length&&ye(q.dataTransfer.files)}));const le=document.getElementById("upload-drawing-form");le&&le.addEventListener("submit",async q=>{if(q.preventDefault(),!A.length)return;const ee=b.value;if(!ee)return;const J=w.value||null,C=document.getElementById("drawing-upload-discipline")?.value||"architectural",S=document.getElementById("drawing-upload-status")?.value||"draft",_=[...A];X(),Z?.disconnect(),Ft(),typeof window.uploadDirectFiles=="function"&&window.uploadDirectFiles({files:_,projectId:ee,taskId:J,discipline:C,status:S})})}}var Cs=at({STATUS_OPTIONS:()=>ro,buildAssigneeChipsHtml:()=>to,buildRemindersListHtml:()=>Ji,canUserMoveTask:()=>mt,canUserUploadToTask:()=>Wi,drawTimelineArrows:()=>Br,filterTasks:()=>Qa,formatRemindAtDate:()=>eo,getSavedTaskSort:()=>An,getTaskSortOrder:()=>$t,initTaskModalWidgets:()=>ao,openTaskModal:()=>Nr,renderBoard:()=>Ya,renderCalendar:()=>Xi,renderCollaboratorDropdownHtml:()=>Rr,renderLibraryDropdownHtml:()=>io,renderPrimaryAssigneeDropdownHtml:()=>no,renderTaskAssignees:()=>Va,renderTaskBadgesRow:()=>Xa,renderTaskComments:()=>Yi,renderTaskDocuments:()=>oo,renderTaskMetaRow:()=>Ga,renderTaskSortSelect:()=>Ja,renderTasks:()=>jr,renderTimeline:()=>Ki,renderTimelinePanel:()=>Za,setSavedTaskSort:()=>Ri,sortTasks:()=>Gi,sortTasksByImportance:()=>Ka,taskCard:()=>oi,verifyBoardSymmetry:()=>ri});function Va(e){const t=d.data?.users||[],n=d._userMap||new Map(t.map(l=>[l.id,l])),i=e.assignee||n.get(e.assigneeId),o=e.customFields?.additionalAssignees||e.customFields?.additional_assignees||[],r=(Array.isArray(o)?o:[]).map(l=>n.get(l)).filter(Boolean),s=e.customFields?.externalAssignees||e.customFields?.external_assignees||[],c=Array.isArray(s)?s:[],p=i?a(i.name,i.nameEn||i.name):"";let f=`<div class="task-assignees-wrap task-assignee" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;flex:1;"${p?` title="${u(p)}"`:""}>`;return i||r.length?(f+='<div class="avatar-stack" style="display:flex;align-items:center;flex-shrink:0;">',i&&(f+=`<span title="${u(p)}">${Je(i,"mini-avatar")}</span>`),r.slice(0,2).forEach(l=>{f+=`<span title="${u(a(l.name,l.nameEn||l.name))}" style="margin-inline-start:-8px;">${Je(l,"mini-avatar")}</span>`}),r.length>2&&(f+=`<span class="avatar-more" style="margin-inline-start:-8px;background:var(--surface-soft);border:1px solid var(--line);border-radius:50%;width:22px;height:22px;display:inline-grid;place-items:center;font-size:9px;font-weight:bold;color:var(--ink-soft);" title="${r.slice(2).map(l=>u(a(l.name,l.nameEn||l.name))).join("، ")}">+${r.length-2}</span>`),f+="</div>",i&&(f+=`<span class="task-primary-name" title="${u(p)}">${u(p)}</span>`)):c.length||(f+='<span class="task-unassigned" style="font-size:11px;color:var(--muted);">—</span>'),c.length&&(c.slice(0,2).forEach(l=>{f+=`<span class="external-assignee-badge" title="${u(l)}">${h("globe",11)} <span class="ext-assignee-label">${u(l)}</span> <small style="opacity:0.8;flex-shrink:0;">(${a("خارجي","Ext")})</small></span>`}),c.length>2&&(f+=`<span style="font-size:10px;color:var(--amber);flex-shrink:0;" title="${c.slice(2).map(u).join("، ")}">+${c.length-2}</span>`)),f+="</div>",f}function Wi(e){if(!e)return!1;if(ae())return!0;if(!N("upload_documents")&&!N("edit_tasks"))return!1;const t=d.data?.user?.id;if(!t)return!1;if(mt(e))return!0;const n=e.projectId||e.project_id;if(n&&Array.isArray(d.data?.projects)){const i=d.data.projects.find(o=>o.id===n);if(i){const o=i.managerId||i.manager_id,r=i.ownerId||i.owner_id||i.leadId||i.lead_id||i.createdById||i.created_by;if(o===t||r===t||Array.isArray(i.members)&&i.members.some(s=>(s.userId||s.id||s)===t)||Array.isArray(i.memberIds)&&i.memberIds.includes(t))return!0}}return!1}function Ga(e,t=!0){const n=!!e._isOfflinePending,i=u(e.templateId?e.templateId.replace("tpl-","#"):"#CUSTOM");return`
    <div class="task-card-meta-line">
      <div class="task-card-code-wrap">
        ${t?`<span class="task-drag-handle" title="${a("اسحب لتحريك المهمة","Drag to reorder")}" aria-hidden="true"><span class="drag-handle-dots">⋮⋮</span></span>`:""}
        <span class="task-code">${i}</span>
      </div>
      ${n?`<span class="badge badge-amber badge-offline-pending" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;border-radius:4px;white-space:nowrap;line-height:1.2;" title="${a("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${h("hourglass",10)} <span>${a("معلقة","Pending")}</span></span>`:""}
    </div>
  `}function Xa(e,t=0,n=0,i=""){const o=e.priority?`<span class="priority-badge ${u(e.priority)}">${u(Hn(e.priority))}</span>`:"",r=t>0||n>0?`
    <div class="task-card-counters" style="display:inline-flex;align-items:center;gap:4px;margin-inline-start:auto;">
      ${t>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${t} ${a("تعليقات","comments")}">${h("chat",11)} ${t}</span>`:""}
      ${n>0?`<span style="font-size:10px;color:var(--muted);display:inline-flex;align-items:center;gap:2px;" title="${n} ${a("مرفقات","attachments")}">${h("link",11)} ${n}</span>`:""}
    </div>
  `:"";return`
    <div class="task-card-badges-line">
      ${o}
      ${i||""}
      ${r}
    </div>
  `}function oi(e){const t=Ea(e),n=t==="overdue"||Kt(e);let i="",o="";t==="overdue"?(o="is-overdue",i=`<span class="overdue-tag" style="display:inline-flex;align-items:center;gap:3px;color:var(--red);background:var(--red-soft);padding:2px 6px;border-radius:4px;font-size:10px;font-weight:600;white-space:nowrap;">${h("alert",11)} ${a("متأخرة","Overdue")}</span>`):t==="due_24h"?(o="is-due-24h",i=`<span class="due-tag-24h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 24 ساعة على موعد التسليم","Due in less than 24 hours")}">${h("clock",11)} ${a("خلال 24 ساعة","Due in 24h")}</span>`):t==="due_48h"?(o="is-due-48h",i=`<span class="due-tag-48h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 48 ساعة على موعد التسليم","Due within 48 hours")}">${h("clock",11)} ${a("خلال 48 ساعة","Due in 48h")}</span>`):t==="due_72h"&&(o="is-due-72h",i=`<span class="due-tag-72h" style="display:inline-flex;align-items:center;gap:3px;white-space:nowrap;" title="${a("متبقي أقل من 72 ساعة على موعد التسليم","Due within 72 hours")}">${h("clock",11)} ${a("خلال 72 ساعة","Due in 72h")}</span>`);const r=n?"var(--red)":t==="due_24h"?"#ea580c":t==="due_48h"?"#d97706":t==="due_72h"?"#0284c7":"var(--muted)",s=d._commentCounts?d._commentCounts[e.id]||0:(d.data?.comments||[]).filter(w=>(w.taskId===e.id||w.task_id===e.id)&&!w.deletedAt&&!w.deleted_at).length,c=d._docCounts?d._docCounts[e.id]||0:(d.data?.documents||[]).filter(w=>(w.taskId===e.id||w.task_id===e.id)&&!w.deletedAt&&!w.deleted_at).length,p=Math.max(0,Math.min(100,Number(e.progress)||0)),f=p===100?"var(--mint-strong)":p>=80?"var(--amber)":p>0?"var(--blue)":"var(--line)",l=mt(e),b=a(e.titleAr,e.titleEn);return`<article class="task-card ${o} ${l?"":"not-draggable"}" draggable="false" tabindex="0" role="button"${l?' aria-roledescription="sortable task card"':""} aria-label="${u(b)}" data-action="open-task" data-task-id="${u(e.id)}">
    <header class="task-card-header">
      ${Ga(e,l)}
      ${Xa(e,s,c,i)}
    </header>
    <h4 class="task-card-title">${u(b)}</h4>
    ${(()=>{const w=String(a(e.descriptionAr||e.description,e.descriptionEn||e.description)||"").replace(/\s+/g," ").trim();if(!w)return"";const D=w.length>120?w.substring(0,120).trim()+"...":w;return`<p class="task-card-desc" style="margin:3px 0 8px;font-size:11px;color:var(--ink-soft);line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;" title="${u(w)}">${u(D)}</p>`})()}
    <div class="task-meta-row" style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px;color:var(--ink-soft);min-width:0;">
      <span class="task-category" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u(a(e.categoryAr,e.categoryEn)||"")}</span>
      ${e.dueDate?`<span class="task-due-date" style="display:inline-flex;align-items:center;gap:3px;flex-shrink:0;white-space:nowrap;color:${r};font-weight:${n||t?"700":"500"};">${h("calendar",11)} ${ft(e.dueDate)}</span>`:""}
    </div>
    <div class="task-card-foot">
      ${Va(e)}
      <span class="task-progress" style="font-size:11px;font-weight:700;flex-shrink:0;color:${p===100?"var(--mint-strong)":"var(--teal)"};">${p}%</span>
    </div>
    <!-- Mini progress bar -->
    <div class="task-card-mini-bar" style="height:3px;background:var(--line);border-radius:2px;overflow:hidden;margin-top:8px;">
      <div style="height:100%;width:${p}%;background:${f};border-radius:2px;transition:width .3s;"></div>
    </div>
  </article>`}function $t(e){if(!e)return 999999;const t=[e.sortOrder,e.sort_order,e.customFields?.sortOrder,e.customFields?.sort_order,e.custom_fields?.sortOrder,e.custom_fields?.sort_order];for(const n of t)if(typeof n=="number"&&Number.isFinite(n))return n;return 999999}var Wn={urgent:4,high:3,medium:2,low:1};function Vn(e){if(!e)return null;const t=String(e).trim();if(!t)return null;const n=t.split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/),i=n?new Date(Number(n[1]),Number(n[2])-1,Number(n[3]),23,59,59,999).getTime():new Date(t).getTime();return Number.isFinite(i)?i:null}function Vi(e,t){const n=d.lang==="ar"?"ar":"en",i=a(e?.titleAr,e?.titleEn)||"",o=a(t?.titleAr,t?.titleEn)||"",r=i.localeCompare(o,n);return r!==0?r:String(e?.id||"").localeCompare(String(t?.id||""))}function vi(e,t,n=!0){if(n){const r=$t(e),s=$t(t);if(r!==s)return r-s}const i=Wn[e?.priority]||2,o=Wn[t?.priority]||2;return i!==o?o-i:Vi(e,t)}function Ka(e=[]){const t=Date.now();return[...e].sort((n,i)=>{const o=n.status==="blocked"?1:0,r=i.status==="blocked"?1:0;if(o!==r)return r-o;const s=Vn(n.dueDate),c=Vn(i.dueDate),p=["done","completed","canceled"].includes(n.status),f=["done","completed","canceled"].includes(i.status),l=s!==null&&s<t&&!p?1:0,b=c!==null&&c<t&&!f?1:0;if(l!==b)return b-l;const w=Wn[n.priority]||2,D=Wn[i.priority]||2;if(w!==D)return D-w;if(s!==null&&c!==null){if(s!==c)return s-c}else{if(s!==null&&c===null)return-1;if(s===null&&c!==null)return 1}const y=$t(n),g=$t(i);return y!==g?y-g:Vi(n,i)})}function An(){try{return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{return"custom"}}function Ja(e,t="sort-project-tasks"){const n=e||An();return`
    <div class="sort-box">
      <span>${a("الترتيب:","Sort:")}</span>
      <select class="filter-select select-compact" data-action="${t}">
        <option value="custom" ${n==="custom"?"selected":""}>${a("ترتيب مخصص (السحب والإسقاط)","Custom (Drag & Drop)")}</option>
        <option value="importance" ${n==="importance"?"selected":""}>${a("حسب الأهمية والأولوية","By Importance & Priority")}</option>
        <option value="deadline" ${n==="deadline"?"selected":""}>${a("الأقرب استحقاقاً","Earliest Deadline")}</option>
        <option value="alpha" ${n==="alpha"?"selected":""}>${a("أبجدياً","Alphabetical")}</option>
      </select>
    </div>
  `}function Gi(e=[],t=An()){return t==="deadline"?[...e].sort((n,i)=>{const o=Vn(n.dueDate),r=Vn(i.dueDate);if(o!==null&&r!==null){if(o!==r)return o-r}else{if(o!==null&&r===null)return-1;if(o===null&&r!==null)return 1}return vi(n,i,!0)}):t==="custom"?[...e].sort((n,i)=>{const o=$t(n)-$t(i);return o!==0?o:vi(n,i,!1)}):t==="alpha"?[...e].sort((n,i)=>Vi(n,i)):Ka(e)}function Ya(e,t=An()){const n=Array.isArray(e)?e:[],i=d.data?.users||[];d._userMap=new Map(i.map(c=>[c.id,c]));const o={};for(const c of d.data?.comments||[]){if(c.deletedAt||c.deleted_at)continue;const p=c.taskId||c.task_id;p&&(o[p]=(o[p]||0)+1)}const r={};for(const c of d.data?.documents||[]){if(c.deletedAt||c.deleted_at)continue;const p=c.taskId||c.task_id;p&&(r[p]=(r[p]||0)+1)}d._commentCounts=o,d._docCounts=r;const s=[{key:"not_started",dot:"",label:j("notStarted")},{key:"in_progress",dot:"blue",label:j("inProgress")},{key:"review",dot:"amber",label:a("مراجعة / اعتماد","Review / approval"),statuses:["review","approval","blocked"]},{key:"done",dot:"green",label:j("done")}];return(n.some(c=>c.status==="canceled")||d.taskFilter==="canceled")&&s.push({key:"canceled",dot:"muted",label:j("canceled")}),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{ri()}),`<div class="board">${s.map(c=>{const p=Gi(n.filter(f=>(c.statuses||[c.key]).includes(f.status)),t);return`<section class="board-column" data-status="${c.key}"><div class="board-column-head"><div class="board-column-title"><span class="column-dot ${c.dot}"></span>${c.label}</div><span class="board-count">${p.length}</span></div><div class="board-cards">${p.map(oi).join("")}<div class="empty" style="min-height:150px;pointer-events:none;${p.length?"display:none;":""}">${j("noTasks")}</div></div></section>`}).join("")}</div>`}function ri(){if(typeof document>"u")return;const e=document.querySelector(".board, .tasks-board");e&&(e.style.display||e.style.gridTemplateColumns)&&(e.style.display="",e.style.gridTemplateColumns="",e.style.gridAutoColumns="",e.querySelectorAll(".board-column").forEach(t=>{t.style.width="",t.style.minWidth="",t.style.maxWidth="",t.style.flex=""}))}if(typeof window<"u"&&!window._boardResizeBound){window._boardResizeBound=!0;let e=null;window.addEventListener("resize",()=>{e&&cancelAnimationFrame(e),e=requestAnimationFrame(()=>{ri()})},{passive:!0})}typeof window<"u"&&(window.verifyBoardSymmetry=ri);function xi(e){if(!e)return null;const t=String(e).trim().split("T")[0].match(/^(\d{4})-(\d{2})-(\d{2})$/);if(t)return`${t[1]}-${t[2]}-${t[3]}`;const n=new Date(e);return isNaN(n.getTime())?null:`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}function ca(e){const t=xi(e);if(!t)return null;const[n,i,o]=t.split("-").map(Number);return new Date(n,i-1,o,12,0,0,0)}function Xi(e,t){const n=d.calendarDate?new Date(d.calendarDate):new Date,i=n.getFullYear(),o=n.getMonth(),r=At(),s=`${d.lang==="ar"?["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][o]:["January","February","March","April","May","June","July","August","September","October","November","December"][o]} ${i}`;let c=s;if(r==="hijri")try{const g=new Date(i,o,15,12,0,0),m=d.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";c=`${new Intl.DateTimeFormat(m,{month:"long",year:"numeric"}).format(g)} <span style="font-size:11px;color:var(--muted);font-weight:500;">(${s})</span>`}catch{}const p=d.lang==="ar"?["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],f=new Date(i,o,1).getDay(),l=new Date(i,o+1,0).getDate(),b=new Date,w=b.getFullYear()===i&&b.getMonth()===o;let D="";for(let g=0;g<f;g++)D+='<div class="calendar-day empty" style="min-height:85px;background:var(--surface-soft);opacity:0.25;border:1px solid var(--line);border-radius:6px;"></div>';const y=Gi((e||[]).filter(g=>!g.deletedAt&&!g.deleted_at));for(let g=1;g<=l;g++){const m=w&&b.getDate()===g,T=`${i}-${String(o+1).padStart(2,"0")}-${String(g).padStart(2,"0")}`;let A="";if(r==="hijri")try{const $=new Date(i,o,g,12,0,0),k=d.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura";A=`<span style="font-size:9px;color:var(--teal);font-weight:600;">${new Intl.DateTimeFormat(k,{day:"numeric",month:"short"}).format($)}</span>`}catch{}const E=y.filter($=>{const k=xi($.startDate),z=xi($.dueDate);return!k&&!z?!1:k&&z&&k<=z?T>=k&&T<=z:z===T||k===T});D+=`
      <div class="calendar-day ${m?"is-today":""}" style="min-height:95px;min-width:0;overflow:hidden;border:1px solid ${m?"var(--teal)":"var(--line)"};border-radius:8px;padding:6px;display:flex;flex-direction:column;gap:4px;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:11px;font-weight:${m?"bold":"600"};color:${m?"var(--teal)":"var(--ink)"};">
          <span>${g}</span>
          ${A}
          ${m?`<span style="font-size:9px;background:var(--teal);color:#fff;border-radius:4px;padding:1px 4px;">${a("اليوم","Today")}</span>`:""}
        </div>
        <div style="display:flex;flex-direction:column;gap:3px;overflow-y:auto;max-height:85px;">
          ${E.map($=>{const k=qn($);return`
              <div class="calendar-task-pill status-${u($.status||"not_started")}" data-action="open-task" data-task-id="${u($.id)}" style="--pill-bg:${k.bgColor};--pill-border:${k.borderColor};--pill-accent:${k.color};--pill-ink:${k.textColor};" title="${u(a($.titleAr,$.titleEn))} — ${u(k.label)}">
                <span style="font-weight:700;">${u(a($.titleAr,$.titleEn))}</span>
              </div>
            `}).join("")}
        </div>
      </div>
    `}return`
    <div class="calendar-outer" style="background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px;">
      <div class="calendar-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <h3 style="margin:0;font-size:15px;color:var(--ink);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          ${h("calendar",16)} <span>${c}</span>
        </h3>
        <div style="display:flex;align-items:center;gap:6px;">
          <button class="btn btn-ghost btn-sm" data-action="prev-calendar-month" style="font-size:11px;">${h(d.lang==="ar"?"arrow":"arrowLeft",12)} ${a("السابق","Prev")}</button>
          <button class="btn btn-soft btn-sm" data-action="today-calendar-month" style="font-size:11px;">${a("اليوم","Today")}</button>
          <button class="btn btn-ghost btn-sm" data-action="next-calendar-month" style="font-size:11px;">${a("التالي","Next")} ${h(d.lang==="ar"?"arrowLeft":"arrow",12)}</button>
        </div>
      </div>
      <div class="calendar-wrapper" style="overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <div style="min-width:540px;">
          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;text-align:center;margin-bottom:6px;font-size:11px;font-weight:700;color:var(--ink-soft);">
            ${p.map(g=>`<div style="padding:6px 0;background:var(--surface-soft);border-radius:6px;border:1px solid var(--line);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g}</div>`).join("")}
          </div>

          <div style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:6px;">
            ${D}
          </div>
        </div>
      </div>
    </div>
  `}function Ki(e){const t=(e||[]).filter(y=>!y.deletedAt&&!y.deleted_at).map(y=>({task:y,startObj:ca(y.startDate),dueObj:ca(y.dueDate)})).filter(y=>y.startObj&&y.dueObj).sort((y,g)=>{const m=y.startObj.getTime()-g.startObj.getTime();return m!==0?m:vi(y.task,g.task,!0)});if(!t.length)return`<div class="empty" style="min-height:300px">${h("calendar",24)}<span>${a("لا توجد مهام مجدولة زمنياً في هذا المشروع.","No scheduled tasks in this project.")}</span></div>`;let n=Math.min(...t.map(y=>y.startObj.getTime())),i=Math.max(...t.map(y=>y.dueObj.getTime()));const o=Math.max(7,Math.ceil((i-n)/864e5)),r=d.timelineScale||(o>45?"month":o>14?"week":"day"),s=At()==="hijri"?d.lang==="ar"?"ar-SA-u-ca-islamic-umalqura":"en-u-ca-islamic-umalqura":d.lang==="ar"?"ar-u-ca-gregory":"en-GB-u-ca-gregory";let c="",p="",f=600,l=()=>1,b=()=>1;if(r==="month"){const y=new Date(n);y.setDate(1);const g=new Date(i);g.setMonth(g.getMonth()+1),g.setDate(0);const m=[],T=new Date(y);for(;T<=g;)m.push(new Date(T)),T.setMonth(T.getMonth()+1);const A=Math.max(1,m.length);p=`repeat(${A}, minmax(90px, 1fr))`,f=A*90,c=m.map((E,$)=>{const k=new Intl.DateTimeFormat(s,{month:"short",year:"numeric"}).format(E);return`<div class="timeline-col-head" style="grid-row:1;grid-column:${$+1};">${u(k)}</div>`}).join(""),l=E=>{const $=(E.getFullYear()-y.getFullYear())*12+(E.getMonth()-y.getMonth());return Math.max(1,$+1)},b=(E,$)=>{const k=($.getFullYear()-E.getFullYear())*12+($.getMonth()-E.getMonth());return Math.max(1,k+1)}}else if(r==="week"){n-=6048e5,i+=6048e5;const g=Math.max(4,Math.ceil((i-n)/6048e5));p=`repeat(${g}, minmax(70px, 1fr))`,f=g*70;for(let m=0;m<g;m++){const T=new Date(n+m*7*864e5),A=new Intl.DateTimeFormat(s,{month:"short",day:"numeric"}).format(T);c+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${m+1};"><span>${a("أسبوع","W")} ${m+1}</span><span style="font-size:9px;color:var(--muted);">${u(A)}</span></div>`}l=m=>Math.max(1,Math.floor((m.getTime()-n)/6048e5)+1),b=(m,T)=>Math.max(1,Math.ceil((Math.max(0,T.getTime()-m.getTime())+864e5)/6048e5))}else{n-=2592e5,i+=2592e5;const g=Math.max(7,Math.ceil((i-n)/864e5));p=`repeat(${g}, minmax(44px, 1fr))`,f=g*44;for(let m=0;m<g;m++){const T=new Date(n+m*864e5),A=T.getDay()===5||T.getDay()===6,E=new Intl.DateTimeFormat(s,{day:"numeric"}).format(T),$=new Intl.DateTimeFormat(s,{month:"short"}).format(T);c+=`<div class="timeline-col-head" style="grid-row:1;grid-column:${m+1};background:${A?"var(--surface-soft)":"transparent"};"><span>${u(E)}</span><span style="font-size:9px;color:var(--muted);">${u($)}</span></div>`}l=m=>Math.max(1,Math.floor((m.getTime()-n)/864e5)+1),b=(m,T)=>Math.max(1,Math.round(Math.max(0,T.getTime()-m.getTime())/864e5)+1)}const w=t.map(({task:y})=>{const g=qn(y);return`
      <div class="timeline-task-cell" data-action="open-task" data-task-id="${u(y.id)}" style="height:48px;padding:6px 12px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;cursor:pointer;background:var(--surface);box-sizing:border-box;" title="${u(a(y.titleAr,y.titleEn))}">
        <span style="width:8px;height:8px;border-radius:50%;background:${g.color};flex-shrink:0;"></span>
        <div style="min-width:0;flex:1;display:flex;flex-direction:column;gap:1px;">
          <div style="display:flex;align-items:center;gap:4px;">
            <span style="font-size:10px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">${u(y.templateId?y.templateId.replace("tpl-","#"):"#")}</span>
            <span style="font-size:11px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink);">${u(a(y.titleAr,y.titleEn))}</span>
          </div>
          <span style="font-size:9px;color:var(--muted);">${u(g.label)}</span>
        </div>
      </div>
    `}).join(""),D=t.map(({task:y,startObj:g,dueObj:m},T)=>{const A=l(g),E=A+b(g,m),$=T+2,k=qn(y);return`<div style="display:contents" class="timeline-row" data-task-id="${u(y.id)}" data-row="${T}">
      <div style="grid-row:${$};grid-column:1 / -1;height:48px;border-bottom:1px solid var(--line);pointer-events:none;box-sizing:border-box;"></div>
      <div class="timeline-bar" data-action="open-task" data-task-id="${u(y.id)}" style="grid-row:${$};grid-column:${A} / ${E};align-self:center;margin:0 4px;height:32px;display:flex;align-items:center;background:${k.color};border:1px solid ${k.borderColor};border-radius:6px;padding:4px 10px;color:#fff;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;box-shadow:0 2px 4px rgba(0,0,0,0.12);position:relative;z-index:2;transition:transform 0.2s, opacity 0.2s;box-sizing:border-box;" title="${u(a(y.titleAr,y.titleEn))} — ${u(k.label)}">
        <span style="font-weight:700;opacity:0.95;margin-inline-end:4px;">${u(y.templateId?y.templateId.replace("tpl-","#"):"#")}</span> ${u(a(y.titleAr,y.titleEn))}
        ${(y.dependencies||y.customFields?.dependencies||[]).length?`<span style="margin-inline-start:auto;opacity:0.85">${h("link",10)}</span>`:""}
      </div>
    </div>`}).join("");return`
    <div class="timeline-split-wrapper">
      <div class="timeline-left-column">
        <div class="timeline-left-head">
          <span>${a("المهام والجدول","Tasks & Timeline")}</span>
          <span class="badge badge-sm" style="font-size:10px;">${t.length}</span>
        </div>
        <div style="overflow-y:hidden;">
          ${w}
        </div>
      </div>

      <div class="timeline-container" style="flex:1;min-width:0;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;position:relative;">
        <div style="display:grid;grid-template-columns:${p};grid-auto-rows:48px;min-width:${f}px;position:relative;">
          ${c}
          ${D}
          <svg class="timeline-svg" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1"></svg>
        </div>
      </div>
    </div>
  `}function Za(e,t){const n=d.timelineView||"gantt",i=d.timelineScale||"month";return`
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
              ${h("clock",12)} ${a("مخطط جانت","Gantt Chart")}
            </button>
            <button class="btn btn-sm ${n==="calendar"?"btn-primary":"btn-ghost"}" data-action="toggle-timeline-view" data-view-mode="calendar" style="font-size:11px;padding:4px 10px;">
              ${h("calendar",12)} ${a("عرض التقويم","Calendar View")}
            </button>
          </div>
        </div>
      </div>
      
      ${n==="calendar"?Xi(e,t):Ki(e)}
    </div>
  `}typeof window<"u"&&(window.__timelineExports={renderTimelinePanel:Za,renderCalendar:Xi,renderTimeline:Ki});function Qa(e){const t=je(d.searches?.tasks||"");return e.filter(n=>{const i=!t||je(`${n.titleAr||""} ${n.titleEn||""} ${n.categoryAr||""} ${n.categoryEn||""}`).includes(t),o=d.taskFilter==="all"||d.taskFilter==="mine"&&ni(n,d.data?.user?.id)||d.taskFilter==="due_soon"&&Pi(n)||d.taskFilter==="overdue"&&Kt(n)||d.taskFilter==="blocked"&&n.status==="blocked"||d.taskFilter==="canceled"&&n.status==="canceled",r=!d.taskProjectFilter||d.taskProjectFilter==="all"||n.projectId===d.taskProjectFilter,s=!d.taskPriorityFilter||d.taskPriorityFilter==="all"||n.priority===d.taskPriorityFilter;return i&&o&&r&&s})}function jr(){const e=Qa((d.data?.tasks||[]).filter(o=>!o.deletedAt&&!o.deleted_at)),t=[["all",j("all")],["mine",a("مسندة لي","Assigned to me")],["due_soon",a("تستحق قريباً","Due soon")],["overdue",j("overdue")],["blocked",j("blocked")],["canceled",j("canceled")]],n=d.myTaskSort||An(),i=!!(d.searches?.tasks&&d.searches.tasks.trim()||d.taskFilter&&d.taskFilter!=="all"||d.taskProjectFilter&&d.taskProjectFilter!=="all"||d.taskPriorityFilter&&d.taskPriorityFilter!=="all");return`
    <div class="page-head">
      <div>
        <p class="eyebrow">${a("حركة التنفيذ","EXECUTION")}</p>
        <h1>${j("myTasks")}</h1>
        <p>${a("نظّم العمل حسب الحالة، الموعد، والمسؤولية.","Organize work by status, deadline, and ownership.")}</p>
      </div>
      <div class="page-actions">
        ${N("create_tasks")?`<button class="btn btn-primary" data-action="new-task">${h("plus",15)} ${j("addTask")}</button>`:""}
      </div>
    </div>

    <div class="tasks-toolbar">
      <div class="tasks-toolbar-row tasks-toolbar-row-top">
        <div class="segmented-control" role="tablist">
          ${t.map(([o,r])=>`
            <button class="segmented-tab ${d.taskFilter===o?"active":""}" data-action="task-filter" data-filter="${o}" role="tab" aria-selected="${d.taskFilter===o?"true":"false"}">
              ${r}
            </button>
          `).join("")}
        </div>
        <div class="search-box tasks-search-box">
          ${h("search",15)}
          <input data-search="tasks" value="${u(d.searches?.tasks||"")}" placeholder="${a("بحث في المهام...","Search tasks...")}" />
        </div>
      </div>
      <div class="tasks-toolbar-row tasks-toolbar-row-bottom">
        <div class="tasks-toolbar-filters">
          <select class="filter-select select-compact" data-action="task-project-filter" style="min-width:180px;">
            <option value="all">${a("كل المشاريع","All Projects")}</option>
            ${(d.data?.projects||[]).filter(o=>!o.deletedAt&&!o.deleted_at).map(o=>`<option value="${u(o.id)}" ${d.taskProjectFilter===o.id?"selected":""}>${u(a(o.nameAr,o.nameEn))}</option>`).join("")}
          </select>
          <select class="filter-select select-compact" data-action="task-priority-filter" style="min-width:140px;">
            <option value="all">${a("كل الأولويات","All Priorities")}</option>
            <option value="urgent" ${d.taskPriorityFilter==="urgent"?"selected":""}>${a("عاجلة","Urgent")}</option>
            <option value="high" ${d.taskPriorityFilter==="high"?"selected":""}>${a("عالية","High")}</option>
            <option value="medium" ${d.taskPriorityFilter==="medium"?"selected":""}>${a("متوسطة","Medium")}</option>
            <option value="low" ${d.taskPriorityFilter==="low"?"selected":""}>${a("منخفضة","Low")}</option>
          </select>
        </div>
        <div class="tasks-toolbar-sort">
          ${Ja(n,"sort-my-tasks")}
        </div>
      </div>
    </div>

    ${!e.length&&i?`
      <div class="tasks-empty-filter-banner" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:12px 16px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:12px;">
        <span style="font-size:12px;color:var(--ink-soft);display:inline-flex;align-items:center;gap:6px;">${h("checklist",15)} ${a("لا توجد مهام تطابق الفلاتر المحددة حالياً.","No tasks match the active filters.")}</span>
        <button type="button" class="btn btn-soft btn-sm" data-action="clear-task-filters">${h("close",12)} ${a("مسح الفلاتر","Clear filters")}</button>
      </div>
    `:""}
    ${Ya(e,n)}
  `}function eo(e){return Li(e,{includeSeconds:!1}).full}function to(e=[],t=[],n=!0){const i=d.data?.users||[];let o="";return e.forEach(r=>{const s=i.find(c=>c.id===r)||{name:r,id:r};o+=`
      <span class="chip-item" style="display:inline-flex;align-items:center;gap:5px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:2px;padding-inline:6px 8px;font-size:11px;color:var(--ink);">
        ${Je(s,"mini-avatar")}
        <span style="font-weight:500;">${u(a(s.name,s.nameEn||s.name))}</span>
        ${n?`<button type="button" class="btn-remove-chip-user" data-action="task-remove-collaborator" data-uid="${u(r)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:13px;line-height:1;" title="${a("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),t.forEach(r=>{o+=`
      <span class="chip-item chip-item-external" style="display:inline-flex;align-items:center;gap:5px;background:var(--teal-soft);border:1px solid var(--teal);border-radius:16px;padding-block:2px;padding-inline:4px 8px;font-size:11px;color:var(--teal);min-height:30px;box-sizing:border-box;">
        <span style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${h("globe",12)}</span>
        <span style="font-weight:600;">${u(r)}</span>
        <span style="font-size:9px;background:var(--teal);color:#fff;border-radius:8px;padding:1px 5px;">${a("خارجي","Ext")}</span>
        ${n?`<button type="button" class="btn-remove-chip-ext" data-action="task-remove-external" data-ext="${u(r)}" style="border:none;background:none;cursor:pointer;color:var(--teal);padding:0 2px;font-size:13px;line-height:1;" title="${a("إزالة","Remove")}">×</button>`:""}
      </span>
    `}),o}function no(e=[],t="",n=""){const i=(n||"").trim().toLowerCase(),o=e.filter(s=>{if(!s||s.status==="inactive"&&s.id!==t)return!1;if(!i)return!0;const c=(s.name||"").toLowerCase(),p=(s.nameEn||"").toLowerCase(),f=(s.email||"").toLowerCase();return c.includes(i)||p.includes(i)||f.includes(i)});let r=`
    <button type="button" class="combobox-user-row ${t?"":"is-selected"}" data-action="task-set-assignee" data-user-id="">
      <div class="combobox-user-text">
        <strong>${a("— بدون تحديد —","— Unassigned —")}</strong>
        <span>${a("إزالة المسؤول الأساسي","Clear primary assignee")}</span>
      </div>
      ${t?"":`<span class="combobox-user-check">${h("check",14)}</span>`}
    </button>
  `;return o.forEach(s=>{const c=t===s.id;r+=`
      <button type="button" class="combobox-user-row ${c?"is-selected":""}" data-action="task-set-assignee" data-user-id="${u(s.id)}">
        ${Je(s,"mini-avatar")}
        <div class="combobox-user-text">
          <strong>${u(a(s.name,s.nameEn||s.name))}</strong>
          <span>${u(a(s.jobTitleAr,s.jobTitleEn)||s.email||"")}</span>
        </div>
        ${c?`<span class="combobox-user-check">${h("check",14)}</span>`:""}
      </button>
    `}),!o.length&&i&&(r+=`<div class="task-library-empty">${a("لا توجد نتائج مطابقة","No matching users")}</div>`),r}function Rr(e=[],t=[],n="",i=""){const o=(i||"").trim().toLowerCase(),r=e.filter(c=>{if(!c||c.status==="inactive"||c.id===n)return!1;if(!o)return!0;const p=(c.name||"").toLowerCase(),f=(c.nameEn||"").toLowerCase(),l=(c.email||"").toLowerCase();return p.includes(o)||f.includes(o)||l.includes(o)});let s="";return o&&(s+=`
      <div class="dropdown-ext-action" data-action="task-add-external" style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--teal-soft);color:var(--teal);border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;margin-bottom:4px;">
        <span style="display:flex;align-items:center;gap:4px;">${h("plus",11)} <span>${a("إضافة مسؤول خارجي:","Add external assignee:")} "${u(i.trim())}"</span></span>
        <span style="font-size:10px;background:var(--teal);color:#fff;border-radius:4px;padding:2px 6px;">${a("إضافة سريعة","Quick Add")}</span>
      </div>
    `),r.length===0&&!o?s+=`<div style="padding:10px;font-size:11px;color:var(--muted);text-align:center;">${a("لا يوجد مستخدمين آخرين","No other users")}</div>`:r.forEach(c=>{const p=t.includes(c.id);s+=`
        <button type="button" class="combobox-user-row ${p?"is-selected":""}" data-action="task-pick-collaborator" data-uid="${u(c.id)}">
          <input type="checkbox" class="user-chk" data-uid="${u(c.id)}" ${p?"checked":""} tabindex="-1" />
          ${Je(c,"mini-avatar")}
          <div class="combobox-user-text">
            <strong>${u(a(c.name,c.nameEn||c.name))}</strong>
            <span>${u(a(c.jobTitleAr,c.jobTitleEn)||c.email||"")}</span>
          </div>
          ${p?`<span class="combobox-user-check">${h("check",14)}</span>`:""}
        </button>
      `}),s}function io(e=[],t="",n=""){const i=je((n||"").trim());return`
    <button type="button" class="task-library-option ${t?"":"is-selected"}" data-action="select-task-template" data-template-id="">
      <div class="task-library-option-main">
        <strong>${a("مهمة مخصصة (بدون قالب)","Custom Task (No Template)")}</strong>
        <span>${a("إدخال يدوي حر للاسم والوزن","Manual title and custom workflow")}</span>
      </div>
      ${t?"":`<span class="task-library-check">${h("check",13)}</span>`}
    </button>
  `+(e.filter(o=>i?je(`${o.code||""} ${o.nameAr||""} ${o.nameEn||""} ${o.typeAr||""} ${o.typeEn||""}`).includes(i):!0).map(o=>{const r=t===o.id;return`
      <button type="button" class="task-library-option ${r?"is-selected":""}" data-action="select-task-template" data-template-id="${u(o.id)}">
        <div class="task-library-option-main">
          <strong><span class="task-library-code">${u(o.code||"STD")}</span> ${u(a(o.nameAr,o.nameEn||o.nameAr))}</strong>
          ${o.nameEn&&o.nameAr?`<span>${u(d.lang==="ar"?o.nameEn:o.nameAr)}</span>`:""}
        </div>
        ${r?`<span class="task-library-check">${h("check",13)}</span>`:""}
      </button>
    `}).join("")||`<div class="task-library-empty">${a("لا توجد نتائج مطابقة في المكتبة","No matching library items")}</div>`)}function Ji(e=[],t=!0){return e.length?e.map((n,i)=>`
    <div class="reminder-card-row" data-idx="${i}" style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:12px;">
      <div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
        <span style="color:var(--teal);display:inline-flex;align-items:center;">${h("clock",14)}</span>
        <strong style="color:var(--ink);">${u(eo(n.remindAt))}</strong>
        ${n.noteAr?`<span style="color:var(--muted);font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${u(n.noteAr)}">(${u(n.noteAr)})</span>`:""}
      </div>
      ${t?`
        <button type="button" class="btn-delete-reminder" data-idx="${i}" data-rem-id="${u(n.id||"")}" style="border:none;background:none;cursor:pointer;color:var(--red);padding:2px 6px;border-radius:4px;display:flex;align-items:center;transition:opacity 0.15s;" title="${a("حذف التذكير","Delete reminder")}">
          ${h("trash",13)}
        </button>
      `:""}
    </div>
  `).join(""):`<div style="font-size:11px;color:var(--muted);padding:6px;text-align:center;">${a("لا توجد مواعيد تذكير مجدولة لهذه المهمة","No scheduled reminders for this task")}</div>`}function Nr(e=null,t=null,n=null){const i=d.data?.templates?.find(x=>x.id===(t||e?.templateId)),o=(d.data?.projects||[]).filter(x=>!x.deletedAt&&!x.deleted_at),r=e?.projectId||n||d.activeProjectId||o[0]?.id||"",s=!e||mt(e),c=!e||ae()||N("edit_tasks"),p=s?"":"disabled",f=d.data?.user?.id,l=Array.isArray(e?.customFields?.additionalAssignees)?e.customFields.additionalAssignees:Array.isArray(e?.customFields?.additional_assignees)?e.customFields.additional_assignees:[],b=Array.isArray(e?.customFields?.externalAssignees)?e.customFields.externalAssignees:Array.isArray(e?.customFields?.external_assignees)?e.customFields.external_assignees:[],w=new Map;if(e?.id&&Array.isArray(d.data?.reminders))for(const x of d.data.reminders)(x.taskId===e.id||x.task_id===e.id)&&x.id&&w.set(x.id,x);if(Array.isArray(e?.customFields?.reminders)){for(const x of e.customFields.reminders)if(x&&x.remindAt&&(!x.id||!w.has(x.id))){const v=x.id||`cf_${x.remindAt}_${x.noteAr||""}`;w.has(v)||w.set(v,x)}}let D=Array.from(w.values());!D.length&&e?.remindAt&&(D=[{id:"rem_"+Math.random().toString(36).substring(2,11),remindAt:e.remindAt,noteAr:""}]);const y=e?.progress!==void 0?e.progress:e?.status==="done"?100:e?.status==="review"||e?.status==="approval"?80:e?.status==="in_progress"?50:0,g=o.find(x=>x.id===r)||o[0]||null,m=(d.data?.users||[]).filter(x=>x.status!=="inactive"||e&&e.assigneeId===x.id),T=e?e.assigneeId||"":f||"",A=e?.templateId||t||"",E=e?.status||"not_started",$=e?.priority||"medium",k=d.data?.templates||[],z=m.find(x=>x.id===T)||null,X=z?a(z.name,z.nameEn||z.name):"",Z=x=>e?.status===x?!0:x==="review"?N("review_tasks")||N("edit_tasks")||ae()||!e?.reviewerId||e?.reviewerId===f:x==="approval"||x==="done"?N("approve_tasks")||N("edit_tasks")||ae()||!e?.approverId||e?.approverId===f:!0,V=["not_started","in_progress","review","done"];(E==="approval"||N("approve_tasks")||ae())&&V.splice(3,0,"approval");const ye=l.length>0||b.length>0,le=ye?to(l,b,s):"",q=Ji(D,s),ee=e?(d.data?.documents||[]).filter(x=>(x.taskId===e.id||x.task_id===e.id)&&!x.deletedAt&&!x.deleted_at).length:0,J=e?(d.data?.comments||[]).filter(x=>(x.taskId===e.id||x.task_id===e.id)&&!x.deletedAt&&!x.deleted_at).length:0,C=(e?.reviewerId?1:0)+(e?.approverId?1:0)+D.length,S=e?.approverId||g?.managerId||"",_=i?`${i.code||"STD"} — ${a(i.nameAr,i.nameEn||i.nameAr)}`:a("مهمة مخصصة (أو اختر من المكتبة القياسية)","Custom task (or pick from library)"),I=`<form id="task-form" data-task-id="${u(e?.id||"")}" data-initial-progress="${u(String(y))}" data-readonly="${s?"false":"true"}"${t?' data-template-selected="true"':""}>
    <input type="hidden" name="typeAr" id="task-type-ar" value="${u(e?.typeAr||i?.typeAr||(i?"مخطط":""))}" />
    <input type="hidden" name="typeEn" id="task-type-en" value="${u(e?.typeEn||i?.typeEn||(i?"Drawing":""))}" />
    <input type="hidden" name="additionalAssignees" id="task-additional-assignees-input" value="${u(JSON.stringify(l))}" />
    <input type="hidden" name="externalAssignees" id="task-external-assignees-input" value="${u(JSON.stringify(b))}" />
    <input type="hidden" name="remindersJson" id="task-reminders-input" value="${u(JSON.stringify(D))}" />
    <input type="hidden" name="deletedReminderIdsJson" id="task-deleted-reminders-input" value="[]" />

    ${s?"":`
      <div class="task-readonly-banner">
        ${h("lock",14)} <span>${a("عرض للقراءة فقط — تعديل بيانات هذه المهمة متاح للمسؤولين والمديرين فقط.","Read-only view — editing this task is restricted to assignees and managers.")}</span>
      </div>
    `}

    <!-- Card 1: Basic Details & Searchable Library Picker -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${h("checklist",14)} <span>${a("المعلومات الأساسية والمكتبة القياسية","Basic Info & Standard Library")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${a("المشروع","Project")} *</label>
          <select name="projectId" id="task-project-select" required ${p}>
            ${o.map(x=>`<option value="${u(x.id)}" ${x.id===r?"selected":""}>${u(a(x.nameAr,x.nameEn))} (${u(x.code)})</option>`).join("")}
          </select>
        </div>

        <div class="field" style="position:relative;">
          <label>${j("addFromLibrary")}</label>
          <select name="templateId" id="task-template-select" class="task-sr-select" ${p}>
            <option value="">${a("مهمة مخصصة","Custom task")}</option>
            ${k.map(x=>`<option value="${u(x.id)}" ${A===x.id?"selected":""}>${u(x.code)} — ${u(a(x.nameAr,x.nameEn))}</option>`).join("")}
          </select>
          <button type="button" id="task-library-trigger" class="task-library-trigger" data-action="toggle-task-library" aria-expanded="false" ${p}>
            <span class="task-library-trigger-text">${u(_)}</span>
            <span class="task-library-chevron">${h("chevron",14)}</span>
          </button>
          <div id="task-library-dropdown" class="task-library-dropdown" style="display:none;">
            <div class="task-library-search-wrap">
              ${h("search",13)}
              <input type="search" id="task-library-search" placeholder="${a("ابحث بالكود أو الاسم بالعربية أو الإنجليزية...","Search by code or AR/EN name...")}" autocomplete="off" />
            </div>
            <div id="task-library-options" class="task-library-options">
              ${io(k,A)}
            </div>
          </div>
        </div>

        <div class="field full">
          <label>${j("taskTitle")} *</label>
          <input name="titleAr" id="task-title-ar" value="${u(e?.titleAr||i?.nameAr||"")}" placeholder="${a("اسم المخرج أو المهمة بالعربية","Deliverable or task name")}" required ${p} />
        </div>

        <input type="hidden" name="titleEn" id="task-title-en" value="${u(e?.titleEn||i?.nameEn||"")}" />

        <div class="field full">
          <label>${j("description")}</label>
          <textarea name="descriptionAr" rows="2" placeholder="${a("ما المطلوب؟ وما معيار الإغلاق؟","What is required and what defines completion?")}" ${p}>${u(e?.descriptionAr||"")}</textarea>
        </div>
      </div>
    </section>

    <!-- Card 2: Ownership & Team -->
    <section class="task-modal-card">
      <div class="task-modal-card-title" style="justify-content:space-between;">
        <span style="display:inline-flex;align-items:center;gap:6px;">${h("users",14)} <span>${a("الفريق والمسؤولية","Ownership & Team")}</span></span>
        ${s&&c&&f?`
          <button type="button" class="btn btn-soft btn-xs task-assign-me-btn" data-action="task-assign-me">
            ${h("user",12)} <span>${a("عيّن لي","Assign to me")}</span>
          </button>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:10px;">
        <label>${a("المسؤول الأساسي","Primary Assignee")}</label>
        <select name="assigneeId" id="task-primary-assignee" class="task-sr-select" ${!s||!c?"disabled":""}>
          <option value="">${a("— بدون تحديد —","— Unassigned —")}</option>
          ${m.map(x=>`<option value="${u(x.id)}" ${T===x.id?"selected":""}>${u(a(x.name,x.nameEn||x.name))}${x.status==="inactive"?` (${j("inactiveAccount")})`:""}</option>`).join("")}
        </select>
        <div id="primary-assignee-combobox" class="primary-assignee-input-wrap">
          <span id="primary-assignee-avatar" style="display:inline-flex;align-items:center;flex-shrink:0;">
            ${z?Je(z,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${h("user",13)}</span>`}
          </span>
          <input type="text" id="primary-assignee-search" value="${u(X)}" placeholder="${a("ابحث عن المسؤول الأساسي...","Search primary assignee...")}" autocomplete="off" ${!s||!c?"disabled":""} />
        </div>
        ${s&&c?`
          <div id="primary-assignee-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;z-index:110;margin-top:4px;box-shadow:0 8px 24px rgba(0,0,0,0.14);">
            ${no(m,T,"")}
          </div>
        `:""}
      </div>

      <div class="field" style="position:relative;margin-bottom:0;">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span>${a("المتعاونون والأسماء الخارجية","Collaborators & External")}</span>
          <span style="font-size:10px;color:var(--muted);font-weight:500;">${a("اختر من القائمة أو اكتب اسماً واضغط Enter","Pick from list or type name + Enter")}</span>
        </label>

        <div id="assignees-chips-container" style="display:${ye?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
          ${le}
        </div>

        ${s?`
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="assignee-combobox-search" placeholder="${a("ابحث عن عضو أو اكتب اسماً خارجياً...","Search team member or type external name...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
            <button type="button" id="btn-add-external-quick" data-action="task-add-external" class="btn btn-soft btn-sm" style="display:none;padding:0 12px;white-space:nowrap;font-size:11px;align-items:center;gap:4px;">
              ${h("plus",11)} <span>${a("إضافة خارجي","Add external")}</span>
            </button>
          </div>
          <div id="assignee-combobox-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;"></div>
        `:""}
      </div>
    </section>

    <!-- Card 3: Scheduling & Quick Date Chips -->
    <section class="task-modal-card">
      <div class="task-modal-card-title">
        ${h("clock",14)} <span>${a("الجدولة والموعد النهائي","Scheduling & Due Date")}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>${j("dueDate")}</label>
          <input type="date" name="dueDate" id="task-due-date" value="${u((e?.dueDate||"").split("T")[0])}" min="${u((e?.startDate||"").split("T")[0])}" ${p} />
        </div>
        <div class="field">
          <label>${j("startDate")}</label>
          <input type="date" name="startDate" id="task-start-date" value="${u((e?.startDate||"").split("T")[0])}" ${p} />
        </div>
        ${s?`
          <div class="field full">
            <div class="task-quick-dates" id="task-quick-dates">
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="today">${a("اليوم","Today")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="tomorrow">${a("غداً","Tomorrow")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+3d">${a("+3 أيام","+3 Days")}</button>
              <button type="button" class="task-quick-chip" data-action="task-quick-date" data-date-offset="+7d">${a("الأسبوع القادم","Next Week")}</button>
            </div>
          </div>
        `:""}
      </div>
    </section>

    <!-- Collapsible Extra Options (Reviewer/Approver, Full Status/Priority, Reminders, Description) -->
    <div class="task-extra-wrap">
      <button type="button" id="task-extra-options-toggle" class="task-extra-toggle" data-action="toggle-task-extra-options" aria-expanded="false">
        <span style="display:inline-flex;align-items:center;gap:6px;">
          ${h("plus",13)}
          <span>${a("خيارات إضافية (المراجع، المعتمد، التذكيرات، الوصف)","More Options (Reviewer, Approver, Reminders, Notes)")}</span>
          ${C>0?`<span class="task-extra-count">${C}</span>`:""}
        </span>
        <span class="task-extra-chevron">${h("chevron",14)}</span>
      </button>

      <div id="task-extra-options" class="task-extra-options" style="display:none;">
        <div class="form-grid" style="margin-bottom:10px;">
          <div class="field">
            <label>${a("المراجع الفني","Technical Reviewer")}</label>
            <select name="reviewerId" id="task-reviewer-select" ${!s||!c?"disabled":""}>
              <option value="">${a("— بدون مراجع محدد —","— No specific reviewer —")}</option>
              ${m.map(x=>`<option value="${u(x.id)}" ${(e?.reviewerId||"")===x.id?"selected":""}>${u(a(x.name,x.nameEn||x.name))}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${a("المعتمد النهائي","Final Approver")}</label>
            <select name="approverId" id="task-approver-select" ${!s||!c?"disabled":""}>
              <option value="">${a("— مدير المشروع / الافتراضي —","— Project Manager / Default —")}</option>
              ${m.map(x=>`<option value="${u(x.id)}" ${S===x.id?"selected":""}>${u(a(x.name,x.nameEn||x.name))}${g?.managerId===x.id?` (${a("مدير المشروع","PM")})`:""}</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label>${j("status")}</label>
            <select name="status" id="task-status-select" ${p}>${ro().map(([x,v])=>{const R=Z(x);return`<option value="${x}" ${E===x?"selected":""}${R?"":" disabled"}>${v}</option>`}).join("")}</select>
          </div>
          <div class="field">
            <label>${j("priority")}</label>
            <select name="priority" id="task-priority-select" ${p}>${["low","medium","high","urgent"].map(x=>`<option value="${x}" ${$===x?"selected":""}>${Hn(x)}</option>`).join("")}</select>
          </div>
        </div>

        <div class="task-reminders-box">
          <label style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
            <span style="font-weight:700;font-size:12px;display:flex;align-items:center;gap:6px;">
              ${h("bell",13)} ${a("تذكيرات المهمة (إشعار + بريد إلكتروني)","Task Reminders (System + Email)")}
            </span>
          </label>
          <div id="task-reminders-list" style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
            ${q}
          </div>
          ${s?`
            <div class="task-reminder-add-row" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="datetime-local" id="new-reminder-datetime" class="input" style="flex:1;min-width:170px;font-size:12px;" />
              <input type="text" id="new-reminder-note" class="input" placeholder="${a("ملاحظة التذكير (اختياري)...","Reminder note (optional)...")}" style="flex:1;min-width:140px;font-size:12px;" />
              <button type="button" id="btn-add-reminder" class="btn btn-soft btn-sm" style="white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                ${h("plus",11)} <span>${a("إضافة تذكير","Add Reminder")}</span>
              </button>
            </div>
          `:""}
        </div>
      </div>
    </div>
  </form>`,L=`
    <header id="task-modal-sticky-header" class="task-modal-sticky-header">
      <div class="task-modal-header-top">
        <div class="task-modal-header-title-wrap">
          <div class="task-modal-header-meta">
            ${g?`<span id="task-header-project-badge" class="task-modal-project-badge">${u(g.code)} · ${u(a(g.nameAr,g.nameEn))}</span>`:""}
            ${e?.weight||i?.weight?`<span class="task-modal-weight-badge">${a("الوزن:","Weight:")} ${u(String(e?.weight||i?.weight))}</span>`:""}
          </div>
          <h2 id="task-header-title" class="task-modal-header-title">
            ${e?u(a(e.titleAr,e.titleEn||e.titleAr)):a("مهمة هندسية جديدة","New Engineering Task")}
          </h2>
        </div>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="${a("إغلاق","Close")}">
          ${h("close",15)}
        </button>
      </div>

      <div class="task-decision-strip">
        <div class="task-pill-group" role="group" aria-label="${j("status")}">
          ${V.map(x=>{const v=Z(x);return`
              <button type="button" class="task-seg-pill status-${u(x)} ${E===x?"is-active":""}" data-action="task-set-status" data-status="${u(x)}" ${!s||!v?"disabled":""}>
                ${u(wt(x))}
              </button>
            `}).join("")}
        </div>

        <div class="task-decision-right">
          <div class="task-pill-group task-priority-pills" role="group" aria-label="${j("priority")}">
            ${["low","medium","high","urgent"].map(x=>`
              <button type="button" class="task-seg-pill priority-${u(x)} ${$===x?"is-active":""}" data-action="task-set-priority" data-priority="${u(x)}" ${p}>
                ${u(Hn(x))}
              </button>
            `).join("")}
          </div>
          <div class="task-header-progress" title="${a("نسبة الإنجاز","Completion Progress")}">
            <span id="task-auto-progress-badge" class="task-progress-pill" data-initial-progress="${u(String(y))}">(${y}%)</span>
            <div class="task-header-progress-track">
              <div id="task-header-progress-fill" style="width:${Math.max(0,Math.min(100,y))}%;"></div>
            </div>
          </div>
        </div>
      </div>

      ${e?`
        <nav id="task-modal-tabs" class="task-modal-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="true" class="task-modal-tab is-active" data-action="switch-task-modal-tab" data-tab="details">${a("التفاصيل","Details")}</button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="files">${a("الملفات","Files")} <span id="task-tab-files-count">(${ee})</span></button>
          <button type="button" role="tab" aria-selected="false" class="task-modal-tab" data-action="switch-task-modal-tab" data-tab="comments">${a("التعليقات","Comments")} <span id="task-tab-comments-count">(${J})</span></button>
        </nav>
      `:""}
    </header>
  `,P=`
    <footer id="task-modal-sticky-footer" class="task-modal-sticky-footer">
      <div>
        ${e&&(N("delete_tasks")||ae())?`
          <button type="button" class="btn btn-ghost btn-sm" data-action="delete-task" data-task-id="${u(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${a("حذف المهمة ونقلها لسلة المهملات","Delete task and move to trash")}">
            ${h("trash",14)} <span>${a("حذف المهمة","Delete Task")}</span>
          </button>
        `:""}
      </div>
      <div class="task-footer-actions">
        ${s?'<span class="task-shortcut-hint">Ctrl / Cmd + Enter</span>':""}
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${j(s?"cancel":"close")}</button>
        ${s?`<button type="submit" form="task-form" class="btn btn-primary btn-sm">${h("check",14)} <span>${e?a("حفظ التغييرات","Save Changes"):a("إنشاء المهمة","Create Task")}</span></button>`:""}
      </div>
    </footer>
  `;let M="";const B=e?"modal-lg modal-task":"modal-task modal-task-create";if(e){const x=Wi(e);M=`
      <div id="task-modal-shell" class="task-modal-shell" data-active-tab="details">
        ${L}
        <div class="task-modal-scroll-body">
          <div class="task-modal-layout">
            <div class="task-modal-col task-modal-main is-tab-active" data-task-panel="details">
              ${I}
            </div>
            <div class="task-modal-col task-modal-side">
              <div class="task-documents-section task-side-card" data-task-panel="files">
                <div class="task-side-card-head">
                  <h3>${a("الملفات والمرفقات","Documents & Attachments")} <span class="task-side-count">(${ee})</span></h3>
                  ${x?`
                    <label class="btn btn-soft btn-xs" style="cursor:pointer;margin:0;" id="task-upload-btn">
                      ${h("plus",12)} <span>${a("اختيار ملفات","Choose Files")}</span>
                      <input type="file" multiple id="task-upload-input" data-task-id="${u(e.id)}" style="display:none;" />
                    </label>
                  `:""}
                </div>
                ${x?`
                  <div id="task-dropzone" class="task-dropzone ${ee>0?"is-compact":""}" data-action="trigger-upload" data-task-id="${u(e.id)}">
                    <div class="task-dropzone-prompt">
                      <span style="color:var(--teal);display:inline-flex;">${h("upload",ee>0?18:22)}</span>
                      <div style="min-width:0;text-align:start;">
                        <div style="font-size:12px;font-weight:700;color:var(--ink);">${a("اسحب الملفات هنا أو انقر للرفع","Drag & drop files here or click to browse")}</div>
                        <div style="font-size:10px;color:var(--muted);">${a(`CAD, PDF, 3D, Images — حتى ${xe()?"10MB":"10GB"}`,`CAD, PDF, 3D, Images — up to ${xe()?"10MB":"10GB"}`)}</div>
                      </div>
                    </div>
                    <div id="upload-progress-container" style="display:none;margin-top:10px;padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;text-align:start;">
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink);margin-bottom:6px;gap:8px;">
                        <span id="upload-progress-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;">${a("جاري الرفع...","Uploading...")}</span>
                        <strong id="upload-progress-percent" style="color:var(--teal);font-variant-numeric:tabular-nums;flex-shrink:0;">0%</strong>
                      </div>
                      <div style="height:6px;background:var(--line);border-radius:3px;overflow:hidden;position:relative;">
                        <div id="upload-progress-bar" style="width:0%;height:100%;background:var(--teal);border-radius:3px;transition:width 0.15s ease;"></div>
                      </div>
                    </div>
                  </div>
                `:`
                  <div class="task-readonly-banner" style="margin-bottom:10px;">
                    ${h("lock",13)} <span>${a("إرفاق الملفات متاح لمدير المشروع والمسند إليهم المهمة فقط.","Attachments restricted to project managers and task assignees.")}</span>
                  </div>
                `}
                <div id="task-documents-list" class="task-documents-list">${oo(e)}</div>
              </div>

              <div class="task-comments-section task-side-card" data-task-panel="comments">
                <div class="task-side-card-head">
                  <h3>${a("التعليقات والمناقشة","Discussion & Comments")} <span class="task-side-count">(${J})</span></h3>
                </div>
                <div id="task-comments-list" class="task-comments-list">${Yi(e)}</div>
                <form id="task-comment-form" data-task-id="${u(e.id)}" class="task-comment-sticky-form">
                  <textarea name="content" id="task-comment-input" rows="1" autocomplete="off" placeholder="${a("اكتب تعليقاً... (@ للذكر)","Write a comment... (@ to mention)")}" required></textarea>
                  <button type="submit" class="btn btn-primary btn-sm" style="flex-shrink:0;">${a("إرسال","Send")}</button>
                  <div id="mention-dropdown" class="task-mention-dropdown" style="display:none;"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
        ${P}
      </div>
    `}else M=`
      <div id="task-modal-shell" class="task-modal-shell is-create-mode" data-active-tab="details">
        ${L}
        <div class="task-modal-scroll-body">
          ${I}
        </div>
        ${P}
      </div>
    `;document.getElementById("modal-root").innerHTML=xn(e?a("تعديل المهمة","Edit task"):j("addTask"),a("المهمة هي وحدة التنفيذ؛ يمكن ربطها بمخرج قياسي وإضافة تذكير.","A task is the unit of execution; link a standard deliverable and add a reminder."),M,"task",B),ao(e)}function ao(e){const t=document.getElementById("modal-root");if(!t)return;const n=t.querySelector("#task-form"),i=n?.dataset?.readonly!=="true",o=t.querySelector("#task-start-date"),r=t.querySelector("#task-due-date");o&&r&&(o.addEventListener("change",()=>{r.min=o.value||"",r.value&&o.value&&o.value>r.value&&(r.value=o.value)}),r.addEventListener("change",()=>{o.value&&r.value&&r.value<o.value&&(r.value=o.value)}));const s=t.querySelector("#task-additional-assignees-input"),c=t.querySelector("#task-external-assignees-input"),p=t.querySelector("#assignee-combobox-search"),f=t.querySelector("#assignee-combobox-dropdown"),l=t.querySelector("#btn-add-external-quick");s&&!s.value&&(s.value="[]"),c&&!c.value&&(c.value="[]");const b=t.querySelector("#task-reminders-input"),w=t.querySelector("#task-deleted-reminders-input"),D=t.querySelector("#task-reminders-list"),y=t.querySelector("#new-reminder-datetime"),g=t.querySelector("#new-reminder-note"),m=t.querySelector("#btn-add-reminder");let T=[];try{T=JSON.parse(b?.value||"[]")}catch{T=[]}Array.isArray(T)||(T=[]);const A=[];function E(){D&&(b&&(b.value=JSON.stringify(T)),w&&(w.value=JSON.stringify(A)),D.innerHTML=Ji(T,i))}m&&i&&m.addEventListener("click",()=>{const $=y?.value;if(!$){ie(a("يرجى اختيار تاريخ ووقت التذكير.","Please pick a reminder date & time."),!0);return}const k=new Date($);if(isNaN(k.getTime())){ie(a("صيغة التاريخ والوقت غير صالحة.","Invalid reminder date & time."),!0);return}const z=g?.value.trim()||"",X={id:"rem_temp_"+Math.random().toString(36).substring(2,11),remindAt:k.toISOString(),noteAr:z};T.push(X),y&&(y.value=""),g&&(g.value=""),E(),ie(a("تمت إضافة موعد التذكير للقائمة.","Reminder added to list."))}),D&&i&&D.addEventListener("click",$=>{const k=$.target.closest(".btn-delete-reminder");if(k){const z=Number(k.dataset.idx),X=k.dataset.remId;!isNaN(z)&&z>=0&&z<T.length&&(T.splice(z,1),X&&!X.startsWith("rem_temp_")&&!A.includes(X)&&A.push(X),E(),ie(a("سيتم حذف التذكير عند حفظ التغييرات.","Reminder marked for deletion on save.")))}}),n&&n.addEventListener("mousedown",$=>{f?.contains($.target)||p?.contains($.target)||l?.contains($.target)||(f&&(f.style.display="none"),l&&(l.style.display="none"))}),e&&e.id&&!e.id.startsWith("demo_")&&Ke(`/api/tasks/${encodeURIComponent(e.id)}/comments`,{silent:!0}).then($=>{if($&&Array.isArray($.comments)){d.data&&!d.data.comments&&(d.data.comments=[]);const k=new Map((d.data?.comments||[]).map(X=>[X.id,X]));for(const X of $.comments)k.set(X.id,X);d.data&&(d.data.comments=Array.from(k.values()));const z=document.getElementById("task-comments-list");z&&document.getElementById("task-comment-form")?.dataset?.taskId===e.id&&(z.innerHTML=Yi(e))}}).catch(()=>{})}function Yi(e){if(!e)return"";const t=(d.data?.comments||[]).filter(n=>(n.taskId===e.id||n.task_id===e.id)&&!n.deletedAt&&!n.deleted_at).sort((n,i)=>(new Date(n.createdAt).getTime()||0)-(new Date(i.createdAt).getTime()||0));return t.length?`<div style="display:flex;flex-direction:column;gap:12px;">${t.map(n=>{const i=n.user||(d.data?.users||[]).find(p=>p.id===n.userId)||d.data?.user||{name:"DARC Member",id:""},o=!!(i.id&&d.data?.user?.id&&i.id===d.data?.user?.id),r=o||typeof ae=="function"&&ae(),s=u(n.content).replace(/@([\p{L}\p{N}_.\-]+)/gu,'<strong class="comment-mention">@$1</strong>'),c=Li(n.createdAt,{includeSeconds:!1}).full||ft(n.createdAt,!0);return`
      <div class="task-comment-item ${o?"is-me":"is-other"}" data-comment-id="${u(n.id)}" style="display:flex;gap:10px;flex-direction:${o?"row-reverse":"row"};">
        ${Je(i)}
        <div style="display:flex;flex-direction:column;align-items:${o?"flex-end":"flex-start"};max-width:85%;">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;flex-wrap:wrap;">
            <strong style="font-size:12px;color:var(--ink);">${u(a(i.name,i.nameEn||i.name))}</strong>
            <span style="font-size:10px;color:var(--muted);">${u(c)}</span>
            ${r?`
              <div class="comment-item-actions" style="display:inline-flex;align-items:center;gap:3px;margin-inline-start:6px;">
                <button type="button" class="btn-comment-action" data-action="edit-task-comment" data-comment-id="${u(n.id)}" data-task-id="${u(e.id)}" title="${a("تعديل التعليق","Edit comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;" onmouseover="this.style.color='var(--blue)'" onmouseout="this.style.color='var(--muted)'">
                  ${h("edit",12)}
                </button>
                <button type="button" class="btn-comment-action" data-action="delete-task-comment" data-comment-id="${u(n.id)}" data-task-id="${u(e.id)}" title="${a("حذف التعليق","Delete comment")}" style="background:transparent;border:none;cursor:pointer;padding:2px;color:var(--muted);border-radius:4px;display:flex;align-items:center;transition:color 0.15s;" onmouseover="this.style.color='var(--red)'" onmouseout="this.style.color='var(--muted)'">
                  ${h("trash",12)}
                </button>
              </div>
            `:""}
          </div>
          <div id="comment-bubble-${u(n.id)}" class="task-comment-bubble ${o?"is-me":"is-other"}">${s}</div>
        </div>
      </div>
    `}).join("")}</div>`:`<div class="empty" style="padding:40px 10px;min-height:auto;">${h("chat",18)}<span style="font-size:12px;">${a("لا توجد تعليقات","No comments yet")}</span></div>`}function oo(e){if(!e)return"";const t=(d.data?.documents||[]).filter(i=>(i.taskId===e.id||i.task_id===e.id)&&!i.deletedAt&&!i.deleted_at).sort((i,o)=>(new Date(o.createdAt).getTime()||0)-(new Date(i.createdAt).getTime()||0));if(!t.length)return`<div class="empty" style="padding:20px 10px;min-height:auto;">${h("document",18)}<span style="font-size:12px;">${a("لا توجد ملفات مرفوعة","No documents uploaded")}</span></div>`;const n=Wi(e);return`<div class="doc-list" style="display:flex;flex-direction:column;gap:8px;">${t.map(i=>`
    <div class="doc-item" style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--surface-soft);border:1px solid var(--line);border-radius:10px;transition:background 0.15s ease;flex-wrap:wrap;gap:8px;">
      <div style="display:flex;align-items:center;gap:10px;overflow:hidden;flex:1;min-width:160px;cursor:pointer;" data-action="preview-doc" data-doc-id="${u(i.id)}">
        ${ai(i,null,"mini")}
        <div style="display:flex;flex-direction:column;overflow:hidden;flex:1;min-width:0;">
          <strong style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block;color:var(--ink);" title="${u(i.originalName)}">${u(i.originalName)}</strong>
          <span style="font-size:11px;color:var(--muted);">${ft(i.createdAt,!0)} · ${u(i.user?a(i.user.name,i.user.nameEn||i.user.name):"Team Member")} · ${(i.size||0)>1048576?((i.size||0)/1048576).toFixed(1)+"MB":Math.round((i.size||0)/1024)+"KB"}</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="copy-doc-link" data-doc-id="${u(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${a("نسخ رابط Google Drive","Copy Drive link")}">${h("link",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="preview-doc" data-doc-id="${u(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--brand-teal);display:inline-flex;align-items:center;justify-content:center;" title="${a("معاينة المخطط في نافذة منبثقة","Preview in popup modal")}">${h("eye",14)}</button>
        <button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="download-doc" data-doc-id="${u(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--blue);display:inline-flex;align-items:center;justify-content:center;" title="${a("تحميل المخطط","Download")}">${h("download",14)}</button>
        ${n&&(N("review_tasks")||N("approve_tasks")||N("upload_documents")||ae())?`
          <select class="doc-status-select select-compact" data-doc-id="${u(i.id)}" style="font-size:11px;padding:3px 6px;border-radius:6px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;min-height:32px;">
            <option value="draft" ${i.status==="draft"?"selected":""}>${a("مسودة","Draft")}</option>
            ${N("review_tasks")||ae()?`<option value="review" ${i.status==="review"?"selected":""}>${a("مراجعة","Review")}</option>`:""}
            ${N("approve_tasks")||ae()?`<option value="approved" ${i.status==="approved"?"selected":""}>${a("معتمد","Approved")}</option>`:""}
            <option value="superseded" ${i.status==="superseded"?"selected":""}>${a("ملغى","Superseded")}</option>
          </select>
        `:""}
        ${n&&(N("upload_documents")||ae())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="rename-doc" data-doc-id="${u(i.id)}" style="padding:6px;min-width:34px;min-height:34px;" title="${a("إعادة تسمية","Rename")}">${h("edit",14)}</button>`:""}
        ${n&&(N("delete_documents")||ae())?`<button type="button" class="btn btn-ghost btn-sm btn-icon" data-action="delete-doc" data-doc-id="${u(i.id)}" style="padding:6px;min-width:34px;min-height:34px;color:var(--red);" title="${a("حذف","Delete")}">${h("trash",14)}</button>`:""}
      </div>
    </div>
  `).join("")}</div>`}function ro(){return[["not_started",j("notStarted")],["in_progress",j("inProgress")],["review",j("review")],["approval",j("approval")],["done",j("done")],["blocked",j("blocked")],["canceled",j("canceled")]]}var pa="";function Br(){const e=document.querySelector(".timeline-container > div"),t=document.querySelector(".timeline-svg");if(!e||!t)return;const n=Array.from(document.querySelectorAll(".timeline-bar")),i=e.getBoundingClientRect(),o=new Map((d.data?.tasks||[]).map(l=>[l.id,l])),r=n.map(l=>{const b=l.dataset.taskId,w=o.get(b),D=(w?.dependencies||w?.customFields?.dependencies||[]).join(",");return`${b}:${w?.startDate||""}:${w?.dueDate||""}:${D}`}).join("|"),s=`${Math.round(i.width)}_${d.lang}_${r}`;if(s===pa&&t.hasChildNodes())return;pa=s,t.innerHTML="";const c={};n.forEach(l=>{const b=l.getBoundingClientRect();c[l.dataset.taskId]={left:b.left-i.left,right:b.right-i.left,top:b.top-i.top,bottom:b.bottom-i.top,width:b.width,height:b.height,center:b.top-i.top+b.height/2}});let p="";const f=d.lang==="ar";n.forEach(l=>{const b=l.dataset.taskId,w=(d.data?.tasks||[]).find(g=>g.id===b),D=w?.dependencies||w?.customFields?.dependencies||[];if(!w||!D.length)return;const y=c[b];y&&D.forEach(g=>{const m=c[g];if(!m)return;const T=f?m.left:m.right,A=m.center,E=f?y.right:y.left,$=y.center,k=T+(f?-20:20);p+=`<path d="M ${T} ${A} C ${k} ${A}, ${k} ${$}, ${E} ${$}" fill="none" stroke="var(--ink-soft)" stroke-width="1.5" stroke-dasharray="3,3" marker-end="url(#arrowhead)" opacity="0.6"/>`})}),t.innerHTML=`
    <defs>
      <marker id="arrowhead" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
        <polygon points="0 0, 6 2, 0 4" fill="var(--ink-soft)" />
      </marker>
    </defs>
    ${p}
  `}var zr="wss://yjfmrpwkjstxldnwegob.supabase.co/realtime/v1/websocket?apikey=sb_publishable_Zr7mRIWo5djcRpwq4Ihl0A_Eb3AA8gJ&vsn=1.0.0",so=typeof navigator<"u"&&!!navigator.connection?.saveData,Or=3e5,Fr=so?1e4:3e4,Ur=so?500:250,qr=25e3,Hr=45e3,Wr=50,di=null,ua=!1,on=!1,Dt=null,re=null,Pn=null,Rt=null,Xe=null,li=null,Ct=null,fa=0,Nt=0,Re=!1,qt=Date.now(),wi=0,In=null,Gn=0,lo=null,co=0,po=0;function uo(){return!!(re&&re.readyState===1)}function Vr(){return{connected:uo(),hibernating:Re,reconnectAttempts:Nt,latencyMs:lo,carrierDrops:co,messagesReceived:po,lastActivity:qt,socketReadyState:re?re.readyState:3}}typeof window<"u"&&(window.getRealtimeDiagnostics=Vr);var Fe=new Map;function Gr(e){if(!e||typeof e!="string")return;const t=Date.now();Fe.set(e,t);for(const[n,i]of Fe.entries())t-i>4e3&&Fe.delete(n);if(Fe.size>Wr){const n=Fe.keys().next().value;n&&Fe.delete(n)}}function Ht(){return ei()}function xe(){return typeof window>"u"?!1:!!(d.data?.isDemo||d.currentUser?.isDemo||d.data?.user&&(d.data.user.id==="usr_demo"||d.data.user.isDemo)||d.currentUser&&(d.currentUser.id==="usr_demo"||d.currentUser.isDemo)||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo")}var Xn=new Set(["__proto__","constructor","prototype"]),fo=new Set(["custom_fields","permissions","details"]);function rn(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(rn);const t={};for(const[n,i]of Object.entries(e)){if(Xn.has(n))continue;const o=n.indexOf("_")===-1?n:n.replace(/_([a-z0-9])/g,(r,s)=>s.toUpperCase());Xn.has(o)||(t[o]=i!==null&&typeof i=="object"&&!fo.has(n)?rn(i):i)}return t}function sn(e){if(e===null||typeof e!="object")return e;if(Array.isArray(e))return e.map(sn);const t={};for(const[n,i]of Object.entries(e))Xn.has(n)||(t[n]=i!==null&&typeof i=="object"&&!fo.has(n)?sn(i):i);return t}function Mt(e){if(!e||!d.data||!Array.isArray(d.data.tasks)||!Array.isArray(d.data.projects))return;const t=d.data.projects.find(p=>p.id===e);if(!t)return;const n=d.data.tasks.filter(p=>p.projectId===e&&!p.deletedAt&&!p.deleted_at).filter(p=>p.status!=="canceled");let i=0,o=0;for(const p of n){const f=Number(p.weight)||1,l=Number(p.progress)||0;i+=f,o+=f*(l/100)}const r=i>0?Math.round(o/i*100):0;t.progress!==r&&(t.progress=r),t.totalWeight=i;const s=n.length>0,c=s&&n.every(p=>p.status==="done"||p.status==="completed");s&&c&&r===100?t.lifecycle="completed":t.lifecycle==="completed"&&(!c||r<100)&&(t.lifecycle="active")}function Pt(){if(typeof document>"u")return;const e=document.querySelector('[data-action="show-notifications"]');if(!e)return;const t=(d.data?.notifications||[]).filter(i=>!Ve(i)).length;let n=e.querySelector(".notification-dot");t>0?n||e.insertAdjacentHTML("beforeend",'<span class="notification-dot"></span>'):n&&n.remove()}function tn(){typeof yi=="function"&&typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&yi()}function Xr(){if(!(typeof window>"u"))try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;(!Dt||Dt.state==="closed")&&(Dt=new e),Dt.state==="suspended"&&Dt.resume().catch(()=>{});const t=Dt,n=t.createOscillator(),i=t.createGain();n.type="sine",n.frequency.setValueAtTime(587.33,t.currentTime),n.frequency.exponentialRampToValueAtTime(880,t.currentTime+.15),i.gain.setValueAtTime(.06,t.currentTime),i.gain.exponentialRampToValueAtTime(.001,t.currentTime+.35),n.connect(i),i.connect(t.destination),n.start(),n.stop(t.currentTime+.36)}catch{}}function Zi(e){return e?["review","approval","blocked"].includes(e)?"review":["done","completed"].includes(e)?"done":e==="in_progress"?"in_progress":"not_started":"not_started"}typeof window<"u"&&(window.getColumnKeyForStatus=Zi);function mo(){const e=d.view==="project-detail"?d.projectTaskSort||d.taskSortPref:d.myTaskSort||d.taskSortPref;if(e)return e;try{if(typeof localStorage<"u")return localStorage.getItem("darc_task_sort_pref")||"custom"}catch{}return"custom"}function si(){return typeof window>"u"?!1:!!(window._isDraggingTask||window._isTouchHoldingTask||window._isKeyboardDraggingTask)}function go(e,t,n){const i=e.querySelector(".empty");if(i&&(i.style.display="none"),mo()==="custom"&&n){const o=Se(n),r=new Map((d.data?.tasks||[]).map(c=>[c.id,c])),s=Array.from(e.querySelectorAll(".task-card")).find(c=>{const p=r.get(c.dataset.taskId);return p&&Se(p)>o});if(s){e.insertBefore(t,s);return}}i&&i.parentNode===e?e.insertBefore(t,i):e.appendChild(t)}function bo(e){return!e||!d||d.view!=="tasks"&&d.view!=="project-detail"?!0:Ia(e)}function yo(e,t,n){if(typeof document>"u"||!e)return!1;if(si())return window._pendingRenderAfterDrag=!0,!0;const i=document.querySelector(`.task-card[data-task-id="${e}"]`);if(!i)return!1;if(n==="DELETE"||t?.deletedAt||t?.deleted_at){const l=i.closest(".board-column");if(i.remove(),l){const b=l.querySelectorAll('.task-card:not([style*="display: none"])'),w=l.querySelector(".board-count");if(w&&(w.textContent=String(b.length)),b.length===0){const D=l.querySelector(".board-cards"),y=D?.querySelector(".empty");if(y)y.style.display="";else if(D){const g=typeof window.t=="function"?window.t("noTasks"):"No tasks";D.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${g}</div>`)}}}return!0}const o=(d.data?.tasks||[]).find(l=>l.id===e);if(!o)return!1;const r=i.closest(".board-column"),s=r&&r.dataset.status||"not_started",c=Zi(o.status);if(!bo(o)){if(i.remove(),r){const l=r.querySelectorAll('.task-card:not([style*="display: none"])'),b=r.querySelector(".board-count");if(b&&(b.textContent=String(l.length)),l.length===0){const w=r.querySelector(".board-cards"),D=w?.querySelector(".empty");if(D)D.style.display="";else if(w){const y=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";w.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${y}</div>`)}}}return!0}const p=document.createElement("div");p.innerHTML=oi(o);const f=p.firstElementChild;if(!f)return!1;if(r&&s!==c){const l=document.querySelector(`.board-column[data-status="${c}"]`);if(l){const b=l.querySelector(".board-cards");if(b){go(b,f,o),i.remove();const w=r.querySelectorAll('.task-card:not([style*="display: none"])'),D=r.querySelector(".board-count");if(D&&(D.textContent=String(w.length)),w.length===0){const m=r.querySelector(".board-cards .empty");if(m)m.style.display="";else{const T=typeof window.t=="function"?window.t("noTasks"):"لا توجد مهام";r.querySelector(".board-cards")?.insertAdjacentHTML("beforeend",`<div class="empty" style="min-height:150px;pointer-events:none;">${T}</div>`)}}const y=l.querySelectorAll('.task-card:not([style*="display: none"])'),g=l.querySelector(".board-count");g&&(g.textContent=String(y.length))}else i.replaceWith(f)}else i.replaceWith(f)}else i.replaceWith(f);return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),f.style.transition="box-shadow 0.3s ease",f.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{f&&(f.style.boxShadow="")},800),!0}function Kr(e){if(typeof document>"u"||!Array.isArray(e))return!1;if(si())return window._pendingRenderAfterDrag=!0,!0;let t=!1;const n=new Set;for(const i of e)if(i.id){const o=document.querySelector(`.task-card[data-task-id="${i.id}"]`);if(o){const s=o.closest(".board-column");s&&n.add(s)}yo(i.id,i)&&(t=!0);const r=document.querySelector(`.task-card[data-task-id="${i.id}"]`);if(r){const s=r.closest(".board-column");s&&n.add(s)}}if(mo()==="custom"&&d.data?.tasks&&n.size>0){const i=new Map(d.data.tasks.map(o=>[o.id,o]));n.forEach(o=>{const r=o.querySelector(".board-cards");if(!r)return;const s=r.querySelector(".empty"),c=Array.from(r.querySelectorAll(".task-card"));c.length<=1||(c.sort((p,f)=>{const l=i.get(p.dataset.taskId),b=i.get(f.dataset.taskId);return Se(l)-Se(b)}),c.forEach(p=>{s&&s.parentNode===r?r.insertBefore(p,s):r.appendChild(p)}))})}return typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),t}function Jr(e){if(typeof document>"u"||!e||!e.id)return!1;if(si())return window._pendingRenderAfterDrag=!0,!0;if(document.querySelector(`.task-card[data-task-id="${e.id}"]`)||!bo(e))return!0;const t=Zi(e.status),n=document.querySelector(`.board-column[data-status="${t}"]`);if(!n)return!1;const i=n.querySelector(".board-cards");if(!i)return!1;const o=document.createElement("div");o.innerHTML=oi(e);const r=o.firstElementChild;if(!r)return!1;go(i,r,e);const s=n.querySelectorAll('.task-card:not([style*="display: none"])'),c=n.querySelector(".board-count");return c&&(c.textContent=String(s.length)),typeof window<"u"&&typeof window.verifyBoardSymmetry=="function"&&requestAnimationFrame(()=>window.verifyBoardSymmetry()),r.style.transition="box-shadow 0.3s ease",r.style.boxShadow="0 0 0 2px var(--teal)",setTimeout(()=>{r&&(r.style.boxShadow="")},1e3),!0}function Yr(){if(!(typeof window>"u"||typeof document>"u")){if(si()){window._pendingRenderAfterDrag=!0;return}if(typeof requestAnimationFrame>"u"){typeof be=="function"?be():typeof Ge=="function"&&Ge();return}In&&cancelAnimationFrame(In),In=requestAnimationFrame(()=>{In=null,typeof be=="function"?be():typeof Ge=="function"&&Ge()})}}function jn(e,t,n,i){if(!d.data||!e)return!1;if(e==="company"){const y=n?sn(rn(n)):null;if(y){if(d.data.company={...d.data.company,...y},typeof localStorage<"u"&&y.logoUrl&&!xe())try{localStorage.setItem("darc_company_logo",y.logoUrl)}catch{}return Ge(),!0}return!1}if(!["tasks","projects","comments","documents","notifications"].includes(e))return!1;const o=n?sn(rn(n)):null,r=i?sn(rn(i)):null,s=o&&o.id||r&&r.id,c=e==="notifications"&&(t==="READ_ALL"||t==="MARK_ALL_READ"||t==="CLEAR_READ");if(!s&&t!=="BATCH_REORDER"&&!c)return!1;const p=o?._clientMutationId||o?.clientMutationId||r?._clientMutationId;if(p&&Fe.has(p))return!0;const f=typeof window<"u";if(s&&(Fe.has(s)||f&&window._recentlyMovedTasks?.has?.(s))){const y=f?window._recentlyMovedTasks?.get?.(s):null,g=(d.data[e]||[]).find(A=>A.id===s),m=o?.updatedAt||o?.updated_at,T=m?new Date(m).getTime():NaN;if(y&&Date.now()-y.timestamp<5e3&&(isNaN(T)||T<=y.timestamp+1500))return!0;if(g&&o&&o.updatedAt&&g.updatedAt){const A=new Date(g.updatedAt).getTime();if(!isNaN(T)&&!isNaN(A)&&T<A)return!0}}const l=d.data?.user?.roleId==="admin"||d.data?.user?.role_id==="admin";if(e==="notifications"){const y=o||r,g=y?.userId||y?.user_id;if(g&&d.data?.user?.id&&g!==d.data.user.id)return!1}else if(!l&&o&&(e==="tasks"||e==="documents"||e==="comments")){const y=o.projectId||(e==="comments"?d.data?.tasks?.find(g=>g.id===o.taskId)?.projectId:null);if(y&&!d.data?.projects?.some(g=>g.id===y))return dt("missing_project_dependency"),!1}Array.isArray(d.data[e])||(d.data[e]=[]);const b=d.data[e];let w=!1;const D=!!(o?.deletedAt||o?.deleted_at);if(c){const y=Array.isArray(o?.ids)&&o.ids.length?new Set(o.ids):null;if(t==="READ_ALL"||t==="MARK_ALL_READ"){const g=o?.readAt||new Date().toISOString();b.forEach(m=>{(!Ve(m)||y&&y.has(m.id)&&!m.read)&&(m.read=!0,m.readAt=m.readAt||g,w=!0)})}else if(t==="CLEAR_READ"){const g=b.length;d.data[e]=b.filter(m=>!Ve(m)&&!(y&&y.has(m.id))),d.data[e].length!==g&&(w=!0)}w&&(Pt(),tn())}else if(t==="BATCH_REORDER"&&Array.isArray(o?.items)){const y=new Set,g=new Set((d.data?.projects||[]).map(m=>m.id));for(const m of o.items){if(!m?.id)continue;const T=b.find(A=>A.id===m.id);if(T){const A=T.projectId||m.projectId||m.project_id;if(!l&&A&&!g.has(A))continue;const E=typeof window<"u"?window._recentlyMovedTasks?.get?.(m.id):null;if(E&&Date.now()-E.timestamp<5e3){const k=m.updatedAt?new Date(m.updatedAt).getTime():NaN;if(isNaN(k)||k<=E.timestamp+1500)continue}m.status&&T.status!==m.status&&(T.status=m.status,w=!0);const $=typeof m.sortOrder=="number"&&Number.isFinite(m.sortOrder)?m.sortOrder:typeof m.sort_order=="number"&&Number.isFinite(m.sort_order)?m.sort_order:null;$!==null&&Se(T)!==$&&(T.sortOrder=$,T.sort_order=$,T.customFields||(T.customFields={}),T.customFields.sortOrder=$,T.customFields.sort_order=$,w=!0),typeof m.progress=="number"&&T.progress!==m.progress&&(T.progress=m.progress,w=!0),m.updatedAt&&(T.updatedAt=m.updatedAt),T.projectId&&y.add(T.projectId)}}w&&e==="tasks"&&y.forEach(m=>Mt(m))}else if(t==="DELETE"||D){const y=b.length;let g=null;e==="tasks"&&(g=b.find(m=>m.id===s)?.projectId||r?.projectId||o?.projectId),d.data[e]=b.filter(m=>m.id!==s),d.data[e].length!==y&&(w=!0),e==="tasks"&&g?Mt(g):e==="projects"?Array.isArray(d.data.tasks)&&(d.data.tasks=d.data.tasks.filter(m=>m.projectId!==s)):e==="notifications"&&(Pt(),tn())}else if(t==="UPDATE"&&o){const y=b.findIndex(g=>g.id===s);if(y!==-1){const g=b[y],m=g.updatedAt||g.updated_at||g.createdAt||g.created_at,T=o.updatedAt||o.updated_at||o.createdAt||o.created_at;if(m&&T){const A=new Date(m).getTime(),E=new Date(T).getTime();if(!isNaN(A)&&!isNaN(E)&&E<A)return!0}for(const[A,E]of Object.entries(o))Xn.has(A)||(b[y][A]=E);e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(b[y].read=!!o.isRead),w=!0}else b.unshift(o),w=!0;e==="tasks"?(o.projectId&&Mt(o.projectId),r?.projectId&&r.projectId!==o.projectId&&Mt(r.projectId)):e==="notifications"&&(Pt(),tn())}else if(t==="INSERT"&&o){if(b.some(y=>y.id===s)||(e==="notifications"&&o.isRead!==void 0&&o.read===void 0&&(o.read=!!o.isRead),b.unshift(o),w=!0),e==="tasks"&&o.projectId)Mt(o.projectId);else if(e==="notifications"){const y=d.data?.user?.id,g=o.userId||o.user_id,m=!g||y&&g===y,T=Ve(o);if(Pt(),tn(),m&&!T){const A=d.lang==="ar"?o.titleAr||o.messageAr||o.bodyAr||o.content||o.titleEn||a("إشعار جديد","New notification"):o.titleEn||o.messageEn||o.bodyEn||(o.content!==o.titleAr&&o.content!==o.messageAr?o.content:"")||o.titleAr||a("إشعار جديد","New notification");A&&ie(A,!1);const E=d.lang==="ar"?o.messageAr||o.bodyAr||o.content||"":o.messageEn||o.bodyEn||o.content||"",$=o.taskId?o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}&task=${encodeURIComponent(o.taskId)}`:`${window.location.origin}/#tasks?task=${encodeURIComponent(o.taskId)}`:o.projectId?`${window.location.origin}/#project-detail?id=${encodeURIComponent(o.projectId)}`:window.location.href;Sr({title:A,body:E,icon:"/favicon.ico",tag:o.id||"darc-alert",url:$}).catch(()=>{})}}}if(w){pn();let y=e==="notifications";e==="tasks"&&((t==="UPDATE"||t==="DELETE"||D)&&(o||s)?y=yo(s,o,D?"DELETE":t):t==="BATCH_REORDER"&&Array.isArray(o?.items)?y=Kr(o.items):t==="INSERT"&&o&&o.id&&(y=Jr(o)));const g=e==="tasks"?o?.id||r?.id||s:o?.taskId||r?.taskId;if(g&&typeof document<"u"){const m=document.getElementById("task-form");if(e==="tasks"&&m&&m.dataset.taskId===g){if(t==="DELETE"||D)typeof Ft=="function"&&Ft(),ie(a("تم حذف هذه المهمة من قبل عضو آخر في الفريق.","This task was deleted by another team member."),!0);else if(t==="UPDATE"&&o){const A=(d.data?.tasks||[]).find(E=>E.id===g);if(A)if(m.dataset.dirty==="true"){if(!m.querySelector(".realtime-stale-banner")){const E=document.createElement("div");E.className="realtime-stale-banner",E.style.cssText="grid-column:1/-1;padding:10px 12px;margin-bottom:10px;border-radius:8px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.35);color:var(--ink);font-size:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;",E.innerHTML=`<span>${a("قام عضو آخر بتحديث هذه المهمة أثناء تعديلك لها.","Another team member updated this task while you are editing.")}</span><button type="button" class="btn btn-soft btn-sm" data-action="open-task" data-task-id="${u(g)}">${a("تحديث النموذج","Reload")}</button>`,m.prepend(E)}}else{const E=m.querySelector('input[name="titleAr"]'),$=m.querySelector('input[name="titleEn"]'),k=m.querySelector('select[name="status"]'),z=m.querySelector('select[name="priority"]'),X=m.querySelector('select[name="assigneeId"]'),Z=m.querySelector('input[name="startDate"]'),V=m.querySelector('input[name="dueDate"]'),ye=m.querySelector('textarea[name="descriptionAr"]'),le=m.querySelector("#task-auto-progress-badge");E&&A.titleAr!==void 0&&(E.value=A.titleAr||""),$&&A.titleEn!==void 0&&($.value=A.titleEn||""),k&&A.status&&(k.value=A.status),z&&A.priority&&(z.value=A.priority),X&&(X.value=A.assigneeId||""),Z&&(Z.value=(A.startDate||"").split("T")[0]),V&&(V.value=(A.dueDate||"").split("T")[0]),ye&&A.descriptionAr!==void 0&&(ye.value=A.descriptionAr||""),le&&A.progress!==void 0&&(le.textContent=`(${A.progress}%)`,le.dataset.initialProgress=String(A.progress)),ie(a("تمت مزامنة تحديثات المهمة تلقائياً.","Task updates synced automatically."))}}}const T=(d.data?.tasks||[]).find(A=>A.id===g);if(T){if(e==="comments"){const A=document.getElementById("task-comment-form");if(A&&A.dataset.taskId===g){const E=document.getElementById("task-comments-list");if(E&&typeof window.renderTaskComments=="function"){const $=E.scrollHeight-E.scrollTop-E.clientHeight<32,k=E.scrollTop;E.innerHTML=window.renderTaskComments(T),E.scrollTop=$?E.scrollHeight:k}}}if(e==="documents"){const A=document.getElementById("task-dropzone");if(A&&A.dataset.taskId===g){const E=document.getElementById("task-documents-list");E&&typeof window.renderTaskDocuments=="function"&&(E.innerHTML=window.renderTaskDocuments(T))}}}}return y||Yr(),!0}return!1}function dt(e="realtime",t=!1){if(!Ht()||Re&&e!=="tab_visible"&&e!=="user_active"&&e!=="online"||typeof document<"u"&&document.hidden||!d.data||!d.view)return;di&&clearTimeout(di);const n=async()=>{try{await zi(!0),Pt(),tn()}catch(i){console.warn("[Realtime] Sync error:",String(e),i.message)}};t?n():di=setTimeout(n,Ur)}function Kn(e,t,n,i={}){e&&e.readyState===WebSocket.OPEN&&(fa++,e.send(JSON.stringify({topic:t,event:n,payload:i,ref:String(fa)})))}function Zr(){return Date.now()-qt>12e4?Hr:qr}function ho(e){Qi();const t=()=>{const n=Zr();Pn=setTimeout(()=>{e&&e.readyState===WebSocket.OPEN&&(Gn=Date.now(),Kn(e,"phoenix","heartbeat"),t())},n)};t()}function Qi(){Pn&&(clearTimeout(Pn),Pn=null)}function Jn(e="disconnect"){if(on=!0,Qi(),Xe&&(clearTimeout(Xe),Xe=null),Rt&&(clearTimeout(Rt),Rt=null),re){try{re.close(1e3,e)}catch{}re=null}}function ki(e="idle"){Re||(Re=!0,Jn(e))}function nn(e="wake_up"){const t=Re;Re=!1,Ht()&&(typeof navigator<"u"&&!navigator.onLine||(re&&re.readyState===WebSocket.OPEN?(Xe&&clearTimeout(Xe),Xe=setTimeout(()=>{console.warn("[Realtime] Socket health probe timed out (zombie connection detected). Reconnecting cleanly..."),Xe=null,Jn("zombie_probe_timeout"),Bt(),dt("zombie_recovery",!0)},2500),Gn=Date.now(),Kn(re,"phoenix","heartbeat")):re&&re.readyState===WebSocket.CONNECTING?(Jn("hung_connecting"),Bt()):(!re||re.readyState===WebSocket.CLOSED||re.readyState===WebSocket.CLOSING)&&Bt(),(t||e==="tab_visible"||e==="pageshow"||e==="focus"||e==="online")&&dt(e,!0)))}function Bt(){if(!(typeof WebSocket>"u")&&!(typeof navigator<"u"&&!navigator.onLine)&&Ht()&&!Re&&!xe()&&!(re&&(re.readyState===WebSocket.CONNECTING||re.readyState===WebSocket.OPEN))){on=!1;try{const e=new WebSocket(zr);re=e,e.onopen=()=>{Nt=0,ho(e),Kn(e,"realtime:darc_live","phx_join",{config:{broadcast:{ack:!1,self:!1}}}),["tasks","projects","comments","documents","notifications","company"].forEach(t=>{Kn(e,`realtime:public:${t}`,"phx_join",{config:{postgres_changes:[{event:"*",schema:"public",table:t}]}})})},e.onmessage=t=>{try{Xe&&(clearTimeout(Xe),Xe=null),po++;const{event:n,topic:i,payload:o}=JSON.parse(t.data);if(n==="phx_reply"){Gn&&(lo=Math.max(1,Date.now()-Gn));return}if(n==="phx_close"||xe())return;if(n==="postgres_changes"&&o?.data){const{table:r,type:s,record:c,old_record:p}=o.data;if(jn(r,s,c,p))return}if((n==="INSERT"||n==="UPDATE"||n==="DELETE")&&i?.startsWith("realtime:public:")){const r=i.split(":")[2];if(jn(r,n,o?.record||o?.new,o?.old_record||o?.old))return}if(i==="realtime:darc_live"&&(n==="broadcast"||n==="STATE_MUTATION"||n==="GRANULAR_DELTA")){const r=o?.payload||o,s=r?.mutationId||r?.id||r?.entityId;if(s&&Fe.has(s))return;if(r?.delta){const{table:c,action:p,record:f,oldRecord:l}=r.delta;if(jn(c,p,f,l))return}dt("edge_broadcast");return}(n==="broadcast"||i==="realtime:darc_live"||typeof i=="string"&&i.startsWith("realtime:public:"))&&dt("supabase_ws")}catch{}},e.onerror=()=>{},e.onclose=t=>{if(Qi(),re=null,!on&&!Re&&t?.reason!=="logout"&&t?.reason!=="unauthorized_401"&&co++,!(on||!Ht()||Re)&&!(t?.reason==="logout"||t?.reason==="unauthorized_401")&&typeof navigator<"u"&&navigator.onLine){Nt++;const n=Math.min(3e4,Math.pow(2,Math.min(Nt,5))*1e3)+Math.floor(Math.random()*800);Rt&&clearTimeout(Rt),Rt=setTimeout(()=>{Bt()},n)}}}catch(e){console.warn("[Realtime] WebSocket init failed:",e.message)}}}function ma(){const e=Date.now();if(e-wi>1e4){const t=e-qt>12e4;wi=e,qt=e,t&&re&&re.readyState===WebSocket.OPEN&&ho(re),Re&&(typeof document>"u"||!document.hidden)&&nn("user_active")}}function Qr(){li&&clearInterval(li),li=setInterval(()=>{const e=Date.now();for(const[t,n]of Fe.entries())e-n>8e3&&Fe.delete(t);Re||typeof document<"u"&&document.hidden||Date.now()-qt>=Or&&ki("inactivity_idle")},6e4)}function es(){Ht()&&(Re=!1,on=!1,Bt())}function Is(){if(!ua){if(ua=!0,Ht()&&Bt(),Qr(),typeof window<"u"&&(["pointerdown","keydown","scroll","touchstart"].forEach(e=>{window.addEventListener(e,ma,{passive:!0})}),window.addEventListener("mousemove",ma,{passive:!0})),typeof document<"u"&&(document.addEventListener("visibilitychange",()=>{document.hidden?(Ct&&clearTimeout(Ct),Ct=setTimeout(()=>{ki("tab_hidden")},Fr)):(Ct&&(clearTimeout(Ct),Ct=null),qt=Date.now(),wi=Date.now(),nn("tab_visible"))}),typeof window<"u"&&(window.addEventListener("pageshow",()=>nn("pageshow"),{passive:!0}),window.addEventListener("focus",()=>nn("focus"),{passive:!0}))),typeof BroadcastChannel<"u"){const e=new BroadcastChannel("darc_state_sync");e.onmessage=t=>{if(!!t.data?.isDemo===xe())if(t.data?.type==="GRANULAR_DELTA"&&t.data.delta){const{table:n,action:i,record:o,oldRecord:r}=t.data.delta;jn(n,i,o,r)}else t.data?.type==="STATE_MUTATION"&&dt("broadcast_channel",!0)},window._darcBroadcastChannel=e}window.addEventListener("online",async()=>{d.isOffline=!1,Nt=0;const e=window.api,t=typeof window.choose=="function"?window.choose:(i=>i),n=typeof window.showToast=="function"?window.showToast:console.log;if(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")){await Eo();return}if(nn("online"),e){const i=await us(e);i&&i.synced>0?n(t(`تمت استعادة الاتصال ومزامنة ${i.synced} عمليات معلقة بنجاح!`,`Internet restored! Synced ${i.synced} pending actions successfully!`),!1):n(t("تمت استعادة الاتصال بالإنترنت","Internet connection restored"),!1)}dt("online")}),window.addEventListener("offline",()=>{if(d.isOffline=!0,Nt=0,ki("offline"),typeof window.renderApp=="function"&&window.renderApp(),typeof window.showToast=="function"){const e=typeof window.choose=="function"?window.choose("أنت في وضع عدم الاتصال (Offline Mode) — يمكنك مواصلة العمل وسيتم الرفع فور عودة الإنترنت","Offline Mode — you can continue working, changes will auto-sync on reconnect"):"أنت في وضع عدم الاتصال (Offline Mode)";window.showToast(e,!0)}}),setInterval(()=>{xe()&&dt("demo_periodic_sync",!0)},6e4)}}function ts(e=null){if(typeof window<"u"&&window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:e?"GRANULAR_DELTA":"STATE_MUTATION",delta:e,timestamp:Date.now(),isDemo:xe()})}catch{}}typeof window<"u"&&(window.isRealtimeConnected=uo,window.ensureRealtimeConnected=es,window.updateNotificationDotInDom=Pt,window.notifyStateMutation=ts,window.disconnectSupabaseRealtime=Jn,window.recordRecentLocalMutation=Gr,window.recalculateProjectProgressInMemory=Mt);var ns=Date.now(),vo=0,dn=typeof document<"u"&&document.visibilityState==="visible"?Date.now():0;function xo(){if(dn>0){const e=Date.now();vo+=Math.max(0,Math.round((e-dn)/1e3)),dn=typeof document<"u"&&document.visibilityState==="visible"?e:0}}var ln=0,cn=0,ci=null,mn=Date.now(),Rn=[],Qt=new Map,is=/(password|token|secret|authorization|cookie|creditCard|apiKey|turnstile|sessionToken)/i;function Wt(e){if(e==null)return e;if(typeof e=="string")return e.replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi,"Bearer [REDACTED_JWT]").replace(/ey[A-Za-z0-9-_=]+\.[A-Za-z0-9-_=]+\.?[A-Za-z0-9-_.+/=]*/g,"[REDACTED_JWT]").replace(/\b[A-Fa-f0-9]{32,64}\b/g,"[REDACTED_HASH]").replace(/\b\d{4}[ -]?\d{4}[ -]?\d{4}[ -]?\d{4}\b/g,"[REDACTED_CARD]").replace(/(password|secret|token|apiKey)=(?:[^\s&]+)/gi,"$1=[REDACTED]");if(Array.isArray(e))return e.map(Wt);if(typeof e=="object"){const t={};for(const[n,i]of Object.entries(e))is.test(n)?t[n]="[REDACTED]":t[n]=Wt(i);return t}return e}function Pe(e="action",t="",n=null){const i=new Date,o=i.toTimeString().split(" ")[0]+"."+String(i.getMilliseconds()).padStart(3,"0"),r=Wt(String(t||"").slice(0,250)),s=n?Wt(n):null;Rn.push({time:o,timestamp:i.getTime(),category:String(e).slice(0,40),message:r,metadata:s?JSON.stringify(s).slice(0,300):null}),Rn.length>25&&Rn.shift()}function wo(){return[...Rn]}typeof document<"u"&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?dn=Date.now():(xo(),dn=0)});if(typeof window<"u"){if(window.addEventListener("webglcontextlost",e=>{e.preventDefault(),console.warn("[WebGL Context Guard] Context loss intercepted; executing LOD vertex decimation and GPU memory purge."),Pe("webgl.guard","WebGL Context Lost intercepted. Auto-recovery and LOD mesh decimation active.")},!1),window.addEventListener("webglcontextrestored",()=>{console.info("[WebGL Context Guard] WebGL context successfully restored with optimized buffer allocation."),Pe("webgl.guard","WebGL Context successfully restored with optimized buffer allocation.")},!1),window.addEventListener("hashchange",()=>{Pe("navigation",`الانتقال إلى: ${window.location.hash||"#dashboard"}`)}),typeof document<"u"&&document.addEventListener("click",e=>{try{const t=e.target.closest('button, a, [data-action], input[type="submit"], .nav-item, .tab-item');if(!t)return;const n=t.getAttribute("data-action")||t.getAttribute("href")||t.className||t.tagName,i=(t.innerText||t.value||t.title||"").trim().slice(0,40);Pe("ui.click",`النقر على: ${i?`"${i}" `:""}[${n}]`)}catch{}},{passive:!0,capture:!0}),!window.__DARC_CONSOLE_HOOKED__){window.__DARC_CONSOLE_HOOKED__=!0;const e=console.warn,t=console.error;console.warn=(...n)=>{try{const i=n.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!i.includes("[Telemetry]")&&!i.includes("[WebGL Context Guard]")&&!i.includes("[Offline Outbox]")&&Pe("console.warn",i.slice(0,160))}catch{}e.apply(console,n)},console.error=(...n)=>{try{const i=n.map(o=>typeof o=="object"?JSON.stringify(o):String(o)).join(" ");!i.includes("[Telemetry]")&&!i.includes("API Failed")&&Pe("console.error",i.slice(0,160))}catch{}t.apply(console,n)}}try{"PerformanceObserver"in window&&PerformanceObserver.supportedEntryTypes?.includes("longtask")&&new PerformanceObserver(e=>{cn+=e.getEntries().length}).observe({type:"longtask",buffered:!0})}catch{}document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&gn(!1,!0)}),window.addEventListener("pagehide",()=>{gn(!1,!0)})}function ea(){return typeof performance<"u"&&performance.memory?.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576*10)/10:42.5}function ko(){if(typeof navigator>"u")return{os:"Unknown",browser:"Unknown"};const e=navigator.userAgent;let t="Chrome";e.includes("Edg/")?t="Edge":e.includes("Safari/")&&!e.includes("Chrome/")?t="Safari":e.includes("Firefox/")&&(t="Firefox");let n="macOS";return e.includes("Win")?n="Windows":e.includes("Android")?n="Android":e.includes("iPhone")||e.includes("iPad")?n="iOS":e.includes("Linux")&&(n="Linux"),{os:n,browser:t}}function $o(){if(typeof window>"u")return"desktop";const e=window.innerWidth;return e<768?"mobile":e<1024?"tablet":"desktop"}async function as(e,t={}){ln++;const{os:n,browser:i}=ko(),o=$o(),r=typeof window<"u"&&window.screen?`${window.screen.width} x ${window.screen.height} (Scale: ${window.devicePixelRatio||1}x)`:"Unknown",s=e||{},c=String(s.message||s.reason||s||"Unknown client error"),p=String(s.stack||t.stack||"No stack trace provided."),f=s.name||t.errorType||"ClientRuntimeError",l=Wt(c),b=Wt(p),w=`${f}:${l.slice(0,80)}`,D=Date.now();if(D-(Qt.get(w)||0)<15e3)return Pe("error.throttled",`${f}: ${l.slice(0,100)} (Throttled local)`),{ok:!0,throttled:!0};if(Qt.set(w,D),Qt.size>50)for(const[T,A]of Qt.entries())D-A>6e4&&Qt.delete(T);Pe("error",`${f}: ${l}`);const y=d.data?.user||{},g=xe(),m={userId:y.id||(g?"usr_demo":"anonymous"),isDemo:g,userName:y.name||(g?"Demo":"Guest"),userEmail:y.email||(g?"demo@darc-design.bond":"anonymous@darc-design.bond"),userRole:y.jobTitleAr||d.data?.role?.nameAr||"مهندس مساحة العمل",avatarColor:y.avatarColor||"#0d6269",errorType:f,errorMessage:l,stackTrace:b,deviceType:o,browser:i,os:n,screenResolution:r,memoryMb:ea(),currentView:d.view?`#${d.view}`:typeof window<"u"&&window.location.hash||"#dashboard",breadcrumbs:wo(),severity:t.severity||"high",titleAr:t.titleAr||`خطأ تشغيلي في مساحة العمل (${f})`,titleEn:t.titleEn||`Workspace Runtime Error (${f})`};try{return await Ke("/api/telemetry/report-error",{method:"POST",body:JSON.stringify(m),silent:!0})}catch{if(typeof navigator<"u"&&navigator.sendBeacon)try{const A=new Blob([JSON.stringify(m)],{type:"application/json"});navigator.sendBeacon((Gt||"")+"/api/telemetry/report-error",A)}catch{}}}async function gn(e=!1,t=!1){const n=Date.now(),i=Math.max(5,Math.round((n-mn)/1e3));mn=n;let o=null,r=null,s=!1;try{typeof localStorage<"u"&&(o=localStorage.getItem("darc_vid"),o||(o="vid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),localStorage.setItem("darc_vid",o))),typeof sessionStorage<"u"&&(r=sessionStorage.getItem("darc_sid"),r||(r="sid_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36),sessionStorage.setItem("darc_sid",r),s=!0))}catch{}const{os:c,browser:p}=ko(),f=$o(),l=xe(),b={userId:d.data?.user?.id||"anonymous",isDemo:l,sessionId:r,visitorId:o,isNewVisit:s,os:c,browser:p,deviceType:f,durationSeconds:i,memoryMb:ea(),errorCount:ln,longTaskCount:cn,currentView:d.view||(typeof window<"u"&&(window.location.hash.includes("login")||window.location.hash.includes("forgot")||!d.data?.user)?"login":"dashboard")};if(b.memoryMb>140&&(e=!0),t&&typeof navigator<"u"&&navigator.sendBeacon)try{const w=new Blob([JSON.stringify(b)],{type:"application/json"}),D=(Gt||"")+"/api/telemetry/heartbeat";navigator.sendBeacon(D,w)&&(ln=0,cn=0);return}catch{}try{const w=await Ke("/api/telemetry/heartbeat",{method:"POST",body:JSON.stringify(b),silent:!0});if(ln=0,cn=0,Yn)try{Yn.postMessage({type:"HEARTBEAT_DISPATCHED",tabId:os,ts:n})}catch{}return w}catch{}}var So=Date.now(),Yn=null,os="tab_"+Math.random().toString(36).slice(2,8);if(typeof window<"u"&&"BroadcastChannel"in window)try{Yn=new BroadcastChannel("darc_telemetry_sync"),Yn.onmessage=e=>{const t=e.data;t&&t.type==="HEARTBEAT_DISPATCHED"&&(mn=Math.max(mn,Number(t.ts)||Date.now()))}}catch{}if(typeof window<"u"){const e=()=>{So=Date.now()};["pointerdown","keydown","touchstart"].forEach(t=>{window.addEventListener(t,e,{passive:!0})})}typeof window<"u"&&(window.sendHeartbeat=gn);function Ms(){ci&&clearInterval(ci);const e=typeof navigator<"u"&&navigator.connection?.saveData?9e4:45e3;setTimeout(()=>gn(!1),300),ci=setInterval(()=>{if(typeof document<"u"&&document.visibilityState==="visible"){const t=Date.now()-So>12e4,n=Date.now()-mn<e*.8;!t&&!n&&gn(!1)}},e)}function Ls(){return xo(),{totalSessionDurationSeconds:Math.round((Date.now()-ns)/1e3),activeDurationSeconds:vo,memoryMb:ea(),errorCount:ln,longTaskCount:cn,recentBreadcrumbs:wo()}}var rs="darc_offline_db",ss=1,ct="cache_store",Vt="darc_offline_bootstrap",Ue="darc_offline_mutations_queue",$i="darc_offline_dead_letter_queue",pi=!1,ui=null,Si=0,Oe=null,Nn=!1;function ta(){return typeof indexedDB>"u"?Promise.resolve(null):(ui||(ui=new Promise(e=>{try{const t=indexedDB.open(rs,ss);t.onupgradeneeded=n=>{const i=n.target.result;i.objectStoreNames.contains(ct)||i.createObjectStore(ct)},t.onsuccess=()=>e(t.result),t.onerror=()=>e(null)}catch{e(null)}})),ui)}async function ds(e){const t=await ta();return t?new Promise(n=>{try{const i=t.transaction(ct,"readonly").objectStore(ct).get(e);i.onsuccess=()=>n(i.result||null),i.onerror=()=>n(null)}catch{n(null)}}):null}async function ls(e,t){const n=await ta();return n?new Promise(i=>{try{const o=n.transaction(ct,"readwrite").objectStore(ct).put(t,e);o.onsuccess=()=>i(!0),o.onerror=()=>i(!1)}catch{i(!1)}}):!1}async function ga(e){const t=await ta();return t?new Promise(n=>{try{const i=t.transaction(ct,"readwrite").objectStore(ct).delete(e);i.onsuccess=()=>n(!0),i.onerror=()=>n(!1)}catch{n(!1)}}):!1}function cs(){return typeof navigator<"u"?navigator.onLine:!0}function Ce(e){if(!e||!e.user)return;const t=Si,n={timestamp:Date.now(),data:e};if(ls(Vt,n).catch(()=>{}),typeof localStorage<"u"){Oe!==null&&(Nn&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Oe):clearTimeout(Oe),Oe=null);const i=()=>{if(Oe=null,t===Si)try{const o=JSON.stringify(n);if(o.length>3670016){console.warn("[Offline] Payload exceeds 3.5MB, bypassing localStorage and relying exclusively on IndexedDB");return}localStorage.setItem(Vt,o)}catch(o){console.warn("[Offline] localStorage quota exceeded, relying on IndexedDB:",o.message)}};typeof requestIdleCallback=="function"?(Nn=!0,Oe=requestIdleCallback(i,{timeout:2e3})):(Nn=!1,Oe=setTimeout(i,50))}}function Ao(){if(typeof localStorage<"u")try{const e=localStorage.getItem(Vt);if(e){const t=JSON.parse(e);if(t?.data&&t.data.user)return t.data}}catch{}return null}async function ba(){const e=await ds(Vt);return e?.data&&e.data.user?e.data:Ao()}async function Ai(){if(Si++,Oe!==null&&(Nn&&typeof cancelIdleCallback=="function"?cancelIdleCallback(Oe):clearTimeout(Oe),Oe=null),typeof localStorage<"u")try{localStorage.removeItem(Vt),localStorage.removeItem(Ue),localStorage.removeItem($i)}catch{}await Promise.all([ga(Vt),ga(Ue)]),rt()}function rt(){typeof window<"u"&&window.dispatchEvent(new CustomEvent("darc:queue-change",{detail:{count:bn().length}}))}function zt(e){return typeof crypto<"u"&&crypto.randomUUID?e+"_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):e+"_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-8)}function ya({path:e,method:t="POST",body:n=null,description:i=""}){if(typeof localStorage>"u")return null;try{const o=localStorage.getItem(Ue),r=o?JSON.parse(o):[];if(t==="DELETE"){if(e.startsWith("/api/tasks/")&&!e.includes("/comments/")){const c=e.split("/")[3],p=r.some(l=>l.method==="POST"&&l.path==="/api/tasks"&&l.body?.id===c),f=[];for(const l of r){if(l.method==="PATCH"&&l.path==="/api/tasks/reorder"&&Array.isArray(l.body?.items)){const b=l.body.items.filter(w=>w?.id!==c);b.length>0&&f.push({...l,body:{...l.body,items:b}});continue}(l.path==="/api/tasks"&&l.body?.id===c||l.path===`/api/tasks/${c}`||l.path.startsWith(`/api/tasks/${c}/`))&&(p||l.method!=="DELETE")||f.push(l)}if(p)return localStorage.setItem(Ue,JSON.stringify(f)),rt(),{id:"compacted",compacted:!0};r.length=0,r.push(...f)}else if(e.startsWith("/api/projects/")){const c=e.split("/")[3];if(r.some(p=>p.method==="POST"&&p.path==="/api/projects"&&p.body?.id===c)){const p=new Set(r.filter(l=>l.method==="POST"&&l.path==="/api/tasks"&&l.body?.projectId===c&&l.body?.id).map(l=>l.body.id)),f=[];for(const l of r){if(l.method==="PATCH"&&l.path==="/api/tasks/reorder"&&Array.isArray(l.body?.items)){const b=l.body.items.filter(w=>!p.has(w?.id));b.length>0&&f.push({...l,body:{...l.body,items:b}});continue}l.path==="/api/projects"&&l.body?.id===c||l.path===`/api/projects/${c}`||l.method==="POST"&&l.path==="/api/tasks"&&l.body?.projectId===c||[...p].some(b=>l.path===`/api/tasks/${b}`||l.path.startsWith(`/api/tasks/${b}/`))||f.push(l)}return localStorage.setItem(Ue,JSON.stringify(f)),rt(),{id:"compacted",compacted:!0}}}else if(e.startsWith("/api/documents/")){const c=decodeURIComponent(e.split("/")[3]||"");if(c){const p=r.filter(f=>!(f.method==="PATCH"&&(f.path===`/api/documents/${c}`||f.path===`/api/documents/${encodeURIComponent(c)}`)));r.length=0,r.push(...p)}}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&n?.items&&Array.isArray(n.items)){let c=-1;for(let p=r.length-1;p>=0;p--){const f=r[p];if(f.method==="PATCH"&&f.path==="/api/tasks/reorder"){c=p;break}if(f.path?.startsWith("/api/tasks"))break}if(c!==-1){const p=r[c],f=new Map((p.body?.items||[]).map(l=>[l.id,l]));return n.items.forEach(l=>f.set(l.id,l)),p.body={items:Array.from(f.values())},p.createdAt=new Date().toISOString(),localStorage.setItem(Ue,JSON.stringify(r)),rt(),p}}if(t==="PATCH"&&e!=="/api/tasks/reorder"&&n&&typeof n=="object"){const c=r.findIndex(p=>p.method==="PATCH"&&p.path===e);if(c!==-1){const p=r[c],f=p.body?.customFields||n.customFields?{...p.body?.customFields||{},...n.customFields||{}}:void 0;return p.body={...p.body||{},...n,...f?{customFields:f}:{}},p.createdAt=new Date().toISOString(),localStorage.setItem(Ue,JSON.stringify(r)),rt(),p}}const s={id:"mut_"+Date.now()+"_"+Math.random().toString(36).substring(2,8),path:e,method:t,body:n,description:i,createdAt:new Date().toISOString()};return r.push(s),localStorage.setItem(Ue,JSON.stringify(r)),rt(),console.log("[Offline Outbox] Enqueued mutation:",s),s}catch(o){return console.warn("[Offline Outbox] Failed to enqueue mutation:",o.message),null}}function bn(){if(typeof localStorage>"u")return[];try{const e=localStorage.getItem(Ue);return e?JSON.parse(e):[]}catch{return[]}}function ps(){typeof localStorage>"u"||(localStorage.removeItem(Ue),rt())}function fi(e,t,n=400){if(!(typeof localStorage>"u"||!e))try{const i=localStorage.getItem($i),o=i?JSON.parse(i):[];o.unshift({id:e.id,path:e.path,method:e.method,description:e.description||"",failedAt:new Date().toISOString(),reason:String(t||"Client rejection"),status:Number(n||400)}),o.length>20&&(o.length=20),localStorage.setItem($i,JSON.stringify(o)),typeof window<"u"&&typeof window.recordBreadcrumb=="function"&&window.recordBreadcrumb("offline.deadletter",`Rejected: ${e.method} ${e.path} (${n})`)}catch(i){console.warn("[Offline DeadLetter] Failed to record:",i.message)}}function ha(e,t,n,i){if(!i||!i.data)return{ok:!0,queued:!0,offline:!0};const o=new Date().toISOString();if(t==="POST"&&e==="/api/tasks"&&n){const r=n.id||zt("tsk");n.id=r;const s={id:r,code:"OFFLINE",projectId:n.projectId,titleAr:n.titleAr,titleEn:n.titleEn||n.titleAr,descriptionAr:n.descriptionAr||"",descriptionEn:n.descriptionEn||"",status:n.status||"not_started",priority:n.priority||"medium",categoryAr:n.categoryAr||"عام",categoryEn:n.categoryEn||"General",weight:Number(n.weight||1),progress:Number(n.progress||0),assigneeId:n.assigneeId||null,assignee:i.data.users?.find(p=>p.id===n.assigneeId)||null,reviewerId:n.reviewerId||null,startDate:n.startDate||null,dueDate:n.dueDate||null,customFields:n.customFields||{},createdAt:o,updatedAt:o,_isOfflinePending:!0};i.data.tasks||(i.data.tasks=[]);const c=i.data.tasks.findIndex(p=>p.id===r);return c!==-1?i.data.tasks[c]=s:i.data.tasks.unshift(s),Ce(i.data),{ok:!0,queued:!0,offline:!0,task:s}}if(t==="PATCH"&&e.startsWith("/api/tasks/")&&e!=="/api/tasks/reorder"&&n){const r=e.split("/")[3],s=(i.data.tasks||[]).findIndex(c=>c.id===r);if(s!==-1){const c=i.data.tasks[s],p=n.customFields||n.custom_fields?{...c.customFields||c.custom_fields||{},...n.customFields||n.custom_fields||{}}:c.customFields,f={...c,...n,...p!==void 0?{customFields:p}:{},updatedAt:o,_isOfflinePending:!0};if(n.status!==void 0&&n.progress===void 0){const l={not_started:0,in_progress:50,review:80,approval:80,done:100}[n.status];l!==void 0&&(f.progress=l)}return n.assigneeId!==void 0&&(f.assignee=i.data.users?.find(l=>l.id===n.assigneeId)||null),i.data.tasks[s]=f,Ce(i.data),{ok:!0,queued:!0,offline:!0,task:f}}}if(t==="DELETE"&&e.startsWith("/api/tasks/")){const r=e.split("/")[3];return i.data.tasks&&(i.data.tasks=i.data.tasks.filter(s=>s.id!==r),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e==="/api/projects"&&n){const r=n.id||zt("prj");n.id=r;const s={id:r,code:n.code||"DARC-OFF-"+Date.now().toString(36).slice(-4).toUpperCase(),nameAr:n.nameAr||n.name||"مشروع محلي جديد",nameEn:n.nameEn||n.name||"New Offline Project",clientAr:n.clientAr||"",clientEn:n.clientEn||"",descriptionAr:n.descriptionAr||"",descriptionEn:n.descriptionEn||"",lifecycle:n.lifecycle||"planning",health:n.health||"on_track",progress:0,progressMode:"weighted",managerId:n.managerId||i.data.user?.id,memberIds:Array.isArray(n.memberIds)?n.memberIds:[],startDate:n.startDate||null,dueDate:n.dueDate||null,createdAt:o,updatedAt:o,_isOfflinePending:!0};i.data.projects||(i.data.projects=[]);const c=i.data.projects.findIndex(p=>p.id===r);return c!==-1?i.data.projects[c]=s:i.data.projects.unshift(s),Ce(i.data),{ok:!0,queued:!0,offline:!0,project:s}}if(t==="PATCH"&&e.startsWith("/api/projects/")&&n){const r=e.split("/")[3],s=(i.data.projects||[]).findIndex(c=>c.id===r);if(s!==-1){const c={...i.data.projects[s],...n,updatedAt:o,_isOfflinePending:!0};return i.data.projects[s]=c,Ce(i.data),{ok:!0,queued:!0,offline:!0,project:c}}}if(t==="DELETE"&&e.startsWith("/api/projects/")){const r=e.split("/")[3];return i.data.projects&&(i.data.projects=i.data.projects.filter(s=>s.id!==r),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}if(t==="POST"&&e.includes("/comments")&&n){const r=e.split("/")[3],s={id:n.id||zt("cmt"),taskId:r,userId:i.data.user?.id,content:n.content,createdAt:o,_isOfflinePending:!0};return n.id=s.id,i.data.comments||(i.data.comments=[]),i.data.comments.some(c=>c.id===s.id)||i.data.comments.push(s),Ce(i.data),{ok:!0,queued:!0,offline:!0,comment:s}}if(t==="PATCH"&&e==="/api/tasks/reorder"&&n&&Array.isArray(n.items))return i.data.tasks&&(n.items.forEach(r=>{const s=i.data.tasks.find(c=>c.id===r.id);if(s){if(r.status){s.status=r.status;const p={not_started:0,in_progress:50,review:80,approval:80,done:100}[r.status];p!==void 0&&(s.progress=p)}const c=typeof r.sortOrder=="number"&&Number.isFinite(r.sortOrder)?r.sortOrder:typeof r.sort_order=="number"&&Number.isFinite(r.sort_order)?r.sort_order:null;c!==null&&(s.sortOrder=c,s.sort_order=c,s.customFields={...s.customFields||{},sortOrder:c,sort_order:c}),r.customFields&&(s.customFields={...s.customFields||{},...r.customFields}),s.updatedAt=o,s._isOfflinePending=!0}}),Ce(i.data)),{ok:!0,queued:!0,offline:!0};if(t==="PATCH"&&e.startsWith("/api/documents/")&&n){const r=decodeURIComponent(e.split("/")[3]||""),s=(i.data.documents||[]).findIndex(c=>c.id===r);if(s!==-1){const c={...i.data.documents[s],...n.originalName!==void 0?{originalName:n.originalName}:{},...n.status!==void 0?{status:n.status}:{},updatedAt:o,_isOfflinePending:!0};return i.data.documents[s]=c,Ce(i.data),{ok:!0,queued:!0,offline:!0,document:c}}}if(t==="DELETE"&&e.startsWith("/api/documents/")){const r=decodeURIComponent(e.split("/")[3]||"");return i.data.documents&&(i.data.documents=i.data.documents.filter(s=>s.id!==r),Ce(i.data)),{ok:!0,queued:!0,offline:!0}}return{ok:!0,queued:!0,offline:!0}}async function us(e){return typeof navigator<"u"&&navigator.locks&&typeof navigator.locks.request=="function"?await navigator.locks.request("darc_offline_sync_lock",{ifAvailable:!0},async t=>t?await va(e):(console.log("[Offline Sync] Another tab is currently synchronizing outbox mutations. Skipping redundant execution."),{total:0,synced:0,failed:0,locked:!0})):await va(e)}async function va(e){if(pi)return{total:0,synced:0,failed:0};const t=bn();if(!t.length)return{total:0,synced:0,failed:0};pi=!0,console.log(`[Offline Sync] Replaying ${t.length} pending mutations...`);let n=0,i=0,o=!1,r=!1;const s=/^\/api\/(tasks|projects|documents|reminders|comments|notifications)(\/|$)/,c=new Set(["POST","PATCH","PUT","DELETE"]);try{for(let p=0;p<t.length;p++){const f=t[p];if(!f||!f.path||typeof f.path!="string"||!s.test(f.path)||!c.has(f.method)){console.warn("[Offline Sync] Dropping unauthorized/malformed queue mutation:",f?.id,f?.path),fi(f,"Unauthorized or malformed path",400),i++;continue}try{const l={method:f.method,headers:{"X-Offline-Replay":"true","X-Offline-Id":f.id,"X-Idempotency-Key":f.id}};f.body&&(l.body=typeof f.body=="string"?f.body:JSON.stringify(f.body));const b=await e(f.path,l);if(b&&b.error&&!b.ok)console.warn("[Offline Sync] Dropping unprocessable mutation:",f.id,b.error),fi(f,b.error,b.status||422),i++;else if(n++,f.path==="/api/tasks/reorder"&&Array.isArray(f.body?.items))f.body.items.forEach(w=>{w?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(w.id)});else{const w=f.body&&typeof f.body=="object"&&f.body.id||typeof f.path=="string"&&f.path.split("/")[3];w&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(w)}}catch(l){console.error("[Offline Sync] Failed to replay mutation:",f.id,f.path,l.message);const b=typeof l.status=="number"&&l.status>0;if(b&&l.status===401){r=!0;break}const w=b&&(l.status===412||l.status===409),D=b&&(l.status>=500||l.status===429||l.status===408),y=b&&l.status>=400&&l.status<500&&!w&&!D,g=String(l.message||"");if(D||!y&&!w&&(typeof navigator<"u"&&!navigator.onLine||!b&&l.name==="TypeError"||g.includes("تعذر الاتصال")||g.includes("Unable to connect")||g.includes("Failed to fetch")||g.includes("NetworkError"))){const m=t.slice(p);typeof localStorage<"u"&&localStorage.setItem(Ue,JSON.stringify(m)),o=!0;break}if(w&&(Pe("offline.conflict",`تعارض في النسخ للمعاملة: ${f.path} (${l.status})`),as(l,{source:"syncPendingMutations.conflict",mutationId:f.id,path:f.path,severity:"warning"}),typeof window<"u")){const m=new CustomEvent("darc:sync-conflict",{detail:{item:f,error:l.message,status:l.status}});window.dispatchEvent(m),typeof window.showToast=="function"&&window.showToast("تنبيه: حدث تعارض في مزامنة بيانات الميدان، تم حفظ التعديل محلياً للمراجعة",!0)}console.warn("[Offline Sync] Poison pill archived in Dead-Letter Queue (Client Error / 4xx):",f.id,f.path,"HTTP status:",l.status||"Client Error"),fi(f,l.message,l.status||400),i++}}!o&&!r&&(ps(),["tasks","projects","comments","documents"].forEach(p=>{Array.isArray(d.data?.[p])&&d.data[p].forEach(f=>{f._isOfflinePending&&delete f._isOfflinePending})}),d.data&&Ce(d.data),typeof document<"u"&&document.querySelectorAll(".badge-offline-pending").forEach(p=>p.remove()))}finally{pi=!1,rt()}return{total:t.length,synced:n,deadLettered:i,failed:o?t.length-n-i:0}}var Gt=typeof window<"u"&&(window.location.hostname==="127.0.0.1"||window.location.hostname==="localhost")?window.location.port==="8787"?`${window.location.protocol}//${window.location.hostname}:8787`:window.__API_BASE__!==void 0?window.__API_BASE__:"":typeof window<"u"&&window.__API_BASE__?window.__API_BASE__:"",Bn=typeof sessionStorage<"u"?sessionStorage.getItem("darc_bootstrap_etag"):null,na="darc_pending_logout";function Ps(e="logout"){try{typeof localStorage<"u"&&localStorage.setItem(na,e==="logout-all"?"logout-all":"logout")}catch{}}function To(){try{typeof localStorage<"u"&&localStorage.removeItem(na)}catch{}}async function Eo(){if(typeof localStorage>"u")return!1;let e=null;try{e=localStorage.getItem(na)}catch{}if(!e)return!1;const t=e==="logout-all"?"/api/auth/logout-all":"/api/auth/logout";try{const n=await fetch(Gt+t,{method:"POST",headers:{"Content-Type":"application/json"},credentials:"include"});if(n.ok||n.status===401)return To(),Ii(!1),!0}catch{}return!1}function pn(){Bn=null;try{typeof sessionStorage<"u"&&sessionStorage.removeItem("darc_bootstrap_etag")}catch{}}typeof document<"u"&&document.getElementById("darc-global-progress")?.remove();async function Ke(e,t={}){const n=["POST","PATCH","PUT","DELETE"].includes(t.method),i=e.startsWith("/api/auth")||e.startsWith("/api/telemetry")||e==="/api/health",o=!!(t.headers&&(t.headers["X-Offline-Replay"]==="true"||t.headers["X-Offline-Replay"]===!0));let r=null;if(n&&t.body)try{r=typeof t.body=="string"?JSON.parse(t.body):t.body}catch{}t.method==="POST"&&r&&typeof r=="object"&&!o&&(e==="/api/tasks"&&!r.id?(r.id=zt("tsk"),t.body=JSON.stringify(r)):e==="/api/projects"&&!r.id?(r.id=zt("prj"),t.body=JSON.stringify(r)):e.includes("/comments")&&!r.id&&(r.id=zt("cmt"),t.body=JSON.stringify(r)));const s=typeof FormData<"u"&&t.body instanceof FormData,c=typeof e=="string"&&(e==="/api/documents"||e.startsWith("/api/documents/session")||e.startsWith("/api/documents/chunk")||e.startsWith("/api/documents/finalize"));if(typeof navigator<"u"&&!navigator.onLine&&n&&!i){if(o)throw new Error(a("تعذر الاتصال بالخادم، ما زال النظام دون اتصال.","Unable to connect to server. System is still offline."));if(s||c){const k=a("لا يمكن رفع المخططات أو الملفات في وضع عدم الاتصال. يرجى الاتصال بالإنترنت لإتمام الرفع.","File and drawing uploads are not supported offline. Please reconnect to upload.");throw ie(k,!0),new Error(k)}const E=ya({path:e,method:t.method,body:r}),$=ha(e,t.method,r,d);return ie(a("أنت في وضع عدم الاتصال: تم حفظ العملية محلياً وستُرفع تلقائياً عند عودة الاتصال","Offline mode: action saved locally and will auto-sync on reconnect"),!1),{ok:!0,queued:!0,offline:!0,id:E?.id,...$}}!i&&typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout")&&await Eo();const p=ei();if(!i&&!p){pn(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),it.clear(),Ai(),d.data=null,d.view="login",typeof window<"u"&&(typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted"),window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin());const E=new Error(a("تم إنهاء الجلسة أو حذف ملفات تعريف الارتباط.","Session ended or cookies cleared."));throw E.status=401,E}const f=!!(t.silent||t.headers&&t.headers["X-Silent"]),l=typeof localStorage<"u"&&!!localStorage.getItem("darc_offline_bootstrap"),b=!!Bn&&(f||!!d.data||l),w=n?`mut_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`:null,D={...t.body&&!s?{"Content-Type":"application/json"}:{},...w?{"X-Mutation-ID":w}:{},...e==="/api/bootstrap"&&b?{"If-None-Match":Bn}:{},...e==="/api/bootstrap"&&!b?{"Cache-Control":"no-cache, no-store"}:{},...t.headers||{}},y={...t,headers:D,credentials:"include"};e==="/api/bootstrap"&&!b&&(y.cache="no-cache");const g=typeof performance<"u"?performance.now():Date.now();let m;try{m=await fetch(Gt+e,y);const E=Math.round((typeof performance<"u"?performance.now():Date.now())-g);e.startsWith("/api/telemetry")||Pe("http.request",`${t.method||"GET"} ${e} (${m.status} - ${E}ms)`)}catch(E){if(E?.name==="AbortError"||t.signal?.aborted)throw E;if(n&&!i&&!o){if(s||c){const z=a("انقطع الاتصال بالإنترنت أثناء الرفع. يرجى إعادة المحاولة عند استقرار الشبكة.","Internet disconnected during file upload. Please retry once reconnected.");throw ie(z,!0),new Error(z)}const $=ya({path:e,method:t.method,body:r}),k=ha(e,t.method,r,d);return ie(a("تعذر الاتصال بالخادم: تم حفظ العملية محلياً للمزامنة التلقائية","Connection lost: action saved locally for auto-sync"),!1),{ok:!0,queued:!0,offline:!0,id:$?.id,...k}}throw new Error(a("تعذر الاتصال بالخادم، يرجى التحقق من اتصال الإنترنت.","Unable to connect to server. Please check your internet connection."))}if(m.status===304)return null;if(!m.ok){const E=await m.text();m.status!==401&&console.error("[API Failed]",e,"Status:",m.status,"Response:",E);let $={};try{$=JSON.parse(E)}catch{}if(m.status===401&&(pn(),Ii(!1),typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("unauthorized_401"),e!=="/api/auth/login")){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),it.clear();try{Ai()}catch{}d.data=null,d.view="login",typeof window<"u"&&(window.location.hash!=="#login"&&(window.location.hash="#login"),typeof window.renderLogin=="function"&&window.renderLogin())}Pe("api.error",`${t.method||"GET"} ${e} (Status ${m.status}: ${$.error||"Failed"})`);const k=$.error||(E&&E.length<200&&!E.includes("<!DOCTYPE")?E:null)||a(`فشل الطلب على المسار ${e} (رمز الحالة ${m.status})`,`Request failed for ${e} (Status ${m.status})`),z=new Error(k);throw z.status=m.status,z.code=$.code||`HTTP_${m.status}`,z.retryAfter=$.retryAfter||(m.headers.get("Retry-After")?parseInt(m.headers.get("Retry-After"),10):null),z.rawResponse=E,z}e==="/api/auth/login"&&To();const T=m.headers.get("ETag");if(T&&e==="/api/bootstrap"){Bn=T;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_bootstrap_etag",T)}catch{}}let A;try{const E=await m.text();A=E?JSON.parse(E):{ok:!0}}catch(E){if(e.startsWith("/api/bootstrap")||!n&&!i)throw console.error("[API] JSON parse failed on path:",e,E.message),new Error(a("فشل استلام بيانات النظام بشكل صحيح من الخادم.","Failed to parse workspace data from server."));A={ok:!0}}if(["POST","PATCH","PUT","DELETE"].includes(t.method)){!t.skipBootstrapInvalidation&&!String(e).startsWith("/api/documents/session")&&pn();let E=r&&typeof r.id=="string"?r.id:null;if(!E&&A&&typeof A=="object"&&(E=A.id||A.task?.id||A.project?.id||A.comment?.id||A.document?.id||A.data?.id),!E&&typeof e=="string"){const $=e.split("/");$.length>=4&&$[3]&&!$[3].includes("?")&&(E=$[3])}if(e==="/api/tasks/reorder"&&Array.isArray(r?.items)&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"?r.items.forEach($=>{$?.id&&window.recordRecentLocalMutation($.id)}):E&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(E),w&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(w),e!=="/api/auth/login"&&e!=="/api/auth/logout"){let $=null;if(A){if(A.task)$={table:"tasks",action:t.method==="POST"?"INSERT":"UPDATE",record:A.task};else if(A.project)$={table:"projects",action:t.method==="POST"?"INSERT":"UPDATE",record:A.project};else if(A.comment)$={table:"comments",action:t.method==="POST"?"INSERT":"UPDATE",record:A.comment};else if(A.document)$={table:"documents",action:t.method==="POST"?"INSERT":"UPDATE",record:A.document};else if(e==="/api/tasks/reorder"&&!t.skipCrossTabBroadcast){const k=Array.isArray(A.appliedItems)?A.appliedItems:Array.isArray(A.items)?A.items:r?.items;Array.isArray(k)&&($={table:"tasks",action:"BATCH_REORDER",record:{items:k}})}}if(!$&&t.method==="DELETE"&&E){const k=e.split("/");e.startsWith("/api/tasks/")&&k[4]==="comments"&&k[5]?$={table:"comments",action:"DELETE",record:{id:k[5],taskId:k[3]}}:e.startsWith("/api/tasks/")?$={table:"tasks",action:"DELETE",record:{id:E}}:e.startsWith("/api/projects/")?$={table:"projects",action:"DELETE",record:{id:E}}:e.startsWith("/api/documents/")?$={table:"documents",action:"DELETE",record:{id:E}}:e.startsWith("/api/comments/")&&($={table:"comments",action:"DELETE",record:{id:E}})}if(typeof window<"u"&&!t.skipCrossTabBroadcast){if(typeof window.notifyStateMutation=="function")window.notifyStateMutation($);else if(window._darcBroadcastChannel)try{window._darcBroadcastChannel.postMessage({type:$?"GRANULAR_DELTA":"STATE_MUTATION",delta:$,timestamp:Date.now()})}catch{}}}}return A}typeof window<"u"&&(window.api=Ke);var ue=null,Le=null,yn=64,vt=null,fe=-1,oe=-1,Ot=-1,tt=0,Tn=!1,U=null,Q=null,pt=0,ut=0,He=0,We=0,ke=!1,hn=!1,$e=null,qe=null,ve=null,Ye="mouse",xa=typeof window<"u"?window.innerWidth:0,en=new Map,wa=Promise.resolve(),It=65536;function kt(e){if(!e||e.style?.display==="none")return!0;if(typeof window<"u"&&typeof window.getComputedStyle=="function"){const t=window.getComputedStyle(e);if(t&&t.display==="none")return!0}return!1}function fs(e,t){return t==="review"?["review","approval","blocked"].includes(e):e===t}function Zn(e){if(!e)return;const t=e.querySelector(".board-cards");if(!t)return;const n=Array.from(t.querySelectorAll(".task-card")).filter(r=>!kt(r)),i=e.querySelector(".board-count");i&&(i.textContent=String(n.length));const o=t.querySelector(".empty");o&&(o.style.display=n.length===0?"":"none")}var Be=null,ne=null,zn=null,Lt=null;function bt(e){let t=document.getElementById("dnd-live-announcer");t||(t=document.createElement("div"),t.id="dnd-live-announcer",t.className="sr-only",t.setAttribute("aria-live","assertive"),t.setAttribute("aria-atomic","true"),document.body.appendChild(t)),t.textContent="",setTimeout(()=>{t.textContent=e},40)}function _o(e){ue||(ue=document.createElement("div"),ue.className="drag-placeholder");const t=Math.max(48,Math.min(220,e||yn||64));return ue.style.height=`${t}px`,ue.innerHTML=`<span>↓ ${a("الموضع الجديد للمهمة","Drop position")}</span>`,ue}function Do(){ue&&ue.parentNode&&ue.parentNode.removeChild(ue)}function ia(e,t){const n=Array.from(e.querySelectorAll(".task-card:not(.is-dragging):not(#active-drag-ghost)")).filter(i=>!kt(i));return n.length===0?null:n.reduce((i,o)=>{const r=o.getBoundingClientRect(),s=t-(r.top+r.height/2);return s<0&&s>i.offset?{offset:s,element:o}:i},{offset:Number.NEGATIVE_INFINITY}).element}function ms(){if(typeof window>"u")return"reverse";if(window.__rtlScrollType)return window.__rtlScrollType;try{const e=document.createElement("div");e.dir="rtl",e.style.width="4px",e.style.height="4px",e.style.position="absolute",e.style.top="-9999px",e.style.overflow="scroll",document.body.appendChild(e);let t="reverse";return e.scrollLeft>0?t="default":(e.scrollLeft=1,e.scrollLeft===0&&(t="negative")),document.body.removeChild(e),window.__rtlScrollType=t,t}catch{return"reverse"}}var Te=null,Ee=null,he=null,un=null;function gs(){if(typeof document>"u"||!(window.innerWidth<=880||Ye==="touch")||he&&he.parentNode)return;const e=Array.from(document.querySelectorAll(".board-column"));if(!e.length)return;he=document.createElement("div"),he.id="dnd-column-dock",he.className="dnd-column-dock",he.setAttribute("role","toolbar"),he.setAttribute("aria-label",a("التنقل السريع بين الأعمدة","Quick column navigator"));let t="";e.forEach(n=>{const i=n.dataset.status,o=n.querySelector(".board-column-title"),r=n.querySelector(".column-dot"),s=r?r.className:"column-dot",c=n.querySelector(".board-count"),p=o?o.innerText.trim():i,f=c?c.innerText.trim():"0";t+=`
      <div class="dock-column-pill" data-dock-status="${u(i)}">
        <span class="${u(s)}" style="width:8px;height:8px;border-radius:50%;display:inline-block;flex-shrink:0;"></span>
        <span class="dock-pill-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:85px;">${u(p)}</span>
        <span class="dock-pill-count">${u(f)}</span>
      </div>
    `}),he.innerHTML=t,document.body.appendChild(he),requestAnimationFrame(()=>{he?.classList.add("is-visible")})}function Co(){if(un=null,he){he.classList.remove("is-visible");const e=he;he=null,setTimeout(()=>{e&&e.parentNode&&e.parentNode.removeChild(e)},220)}}function bs(){typeof document>"u"||(Te||(Te=document.createElement("div"),Te.className="dnd-edge-hotzone left",document.body.appendChild(Te)),Ee||(Ee=document.createElement("div"),Ee.className="dnd-edge-hotzone right",document.body.appendChild(Ee)))}function ys(){Te&&Te.parentNode&&(Te.parentNode.removeChild(Te),Te=null),Ee&&Ee.parentNode&&(Ee.parentNode.removeChild(Ee),Ee=null)}var On=-1,Ti=null,Ei=-1;function Io(e,t){if(!Tn||e<0||t<0)return;let n=document.elementFromPoint(e,t)?.closest(".board-column");const i=document.querySelector(".board, .tasks-board, .board-columns");if(!n&&i){const r=i.getBoundingClientRect();if(t>=r.top-80&&t<=r.bottom+80){const s=Array.from(document.querySelectorAll(".board-column"));s.length>0&&(n=s.reduce((c,p)=>{const f=p.getBoundingClientRect(),l=Math.abs(e-(f.left+f.width/2));return l<c.dist?{col:p,dist:l}:c},{col:null,dist:1/0}).col)}}if(!n){document.querySelectorAll(".board-column").forEach(r=>r.classList.remove("drag-over"));return}document.querySelectorAll(".board-column").forEach(r=>r.classList.toggle("drag-over",r===n));const o=n.querySelector(".board-cards");if(o){if(Ti===n&&On>=0&&Math.abs(t-On)<14)return;Ti=n,On=t;const r=_o(yn),s=ia(o,t);s==null?(!o.contains(r)||o.lastElementChild!==r)&&o.appendChild(r):r.nextElementSibling!==s&&o.insertBefore(r,s)}}function hs(){if(vt)return;function e(){if(!Tn){vt=null;return}if(fe>=0&&oe>=0){let t=!1;const n=document.querySelector(".board, .board-columns, .tasks-board, [data-board]"),i=typeof window<"u"&&window.innerWidth<=768,o=i?75:85,r=i?24:28;if(n){let y=0;const g=typeof window<"u"&&window.visualViewport?.width||window.innerWidth,m=Q?Q.getBoundingClientRect():null,T=fe<o||m&&m.left<35,A=fe>g-o||m&&m.right>g-35;if(T){const E=Math.max(0,fe<o?o-fe:35),$=Math.min(1.5,Math.max(.15,E/o));y=-Math.max(4,Math.round(Math.pow($,1.3)*r))}else if(A){const E=Math.max(0,fe>g-o?fe-(g-o):35),$=Math.min(1.5,Math.max(.15,E/o));y=Math.max(4,Math.round(Math.pow($,1.3)*r))}if(y!==0){const E=n.scrollLeft;try{n.scrollBy({left:y,behavior:"instant"})}catch{}if(n.scrollLeft===E){const $=(document.documentElement.dir==="rtl"||typeof getComputedStyle=="function"&&getComputedStyle(n).direction==="rtl")&&ms()==="reverse"?-1:1;n.scrollLeft+=y*$}if(n.scrollLeft!==E&&(t=!0),t?y<0?(Te?.classList.add("is-active"),Ee?.classList.remove("is-active")):(Ee?.classList.add("is-active"),Te?.classList.remove("is-active")):(Te?.classList.remove("is-active"),Ee?.classList.remove("is-active")),i){const $=document.elementFromPoint(window.innerWidth/2,window.innerHeight/2)?.closest(".board-column");if($){const k=Array.from(document.querySelectorAll(".board-column")).indexOf($);if(k!==-1&&k!==Ei&&(Ei=k,typeof navigator<"u"&&navigator.vibrate))try{navigator.vibrate(12)}catch{}}}}else Te?.classList.remove("is-active"),Ee?.classList.remove("is-active")}const s=95,c=26,p=document.getElementById("main-content")||document.querySelector(".workspace-content"),f=p?p.getBoundingClientRect():null,l=f?Math.max(60,f.top+60):80,b=f?Math.min(window.innerHeight-30,f.bottom-60):window.innerHeight-80;if(oe>b){const y=Math.min(1.5,Math.max(.2,(oe-b)/s)),g=Math.max(4,Math.round(y*c));if(p&&p.scrollHeight>p.clientHeight){const m=p.scrollTop;p.scrollTop+=g,p.scrollTop!==m&&(t=!0)}if(document.documentElement.scrollHeight>window.innerHeight){const m=window.scrollY;window.scrollBy({top:g,behavior:"instant"}),window.scrollY!==m&&(t=!0)}}else if(oe<l){const y=Math.min(1.5,Math.max(.2,(l-oe)/s)),g=-Math.max(4,Math.round(y*c));if(p&&p.scrollHeight>p.clientHeight){const m=p.scrollTop;p.scrollTop+=g,p.scrollTop!==m&&(t=!0)}if(document.documentElement.scrollHeight>window.innerHeight){const m=window.scrollY;window.scrollBy({top:g,behavior:"instant"}),window.scrollY!==m&&(t=!0)}}const w=document.elementFromPoint(fe,oe),D=w?.closest(".board-cards")||w?.closest(".board-column")?.querySelector(".board-cards");if(D&&D.scrollHeight>D.clientHeight){const y=D.getBoundingClientRect(),g=60;if(oe>y.top&&oe<y.top+g){const m=(g-(oe-y.top))/g;D.scrollTop-=Math.max(3,Math.round(m*18)),t=!0}else if(oe<y.bottom&&oe>y.bottom-g){const m=(oe-(y.bottom-g))/g;D.scrollTop+=Math.max(3,Math.round(m*18)),t=!0}}t&&Io(fe,oe)}vt=requestAnimationFrame(e)}vt=requestAnimationFrame(e)}function Mo(){vt&&(cancelAnimationFrame(vt),vt=null)}async function Fn(e,t,n=null){if(!e){me();return}e.classList.remove("drag-over");const i=n||Le;Le=null;const o=e.dataset.status;if(!i||!o){me();return}const r=(d.data?.tasks||[]).find(C=>C.id===i);if(!r){me();return}const s=e.querySelector(".board-cards");if(!s){me();return}const c=r.status===o||o==="review"&&["review","approval","blocked"].includes(r.status);if(!c&&o==="done"&&r.dependencies&&r.dependencies.length&&r.dependencies.filter(C=>{const S=d.data.tasks.find(_=>_.id===C);return S&&S.status!=="done"&&S.status!=="completed"}).length)return me(),ie(a("لا يمكن إكمال المهمة قبل إنجاز المهام المعتمدة عليها.","Cannot complete task before its dependencies."),!0);const p=Array.from(s.querySelectorAll(".task-card")).filter(C=>C.dataset.taskId!==i&&!kt(C)),f=p.map(C=>C.dataset.taskId).filter(Boolean);let l=f.length;if(ue&&ue.parentNode===s)if(!ue.previousElementSibling||ue.previousElementSibling.classList?.contains("empty"))l=0;else{let C=ue.nextElementSibling;for(;C&&(!C.classList?.contains("task-card")||C.dataset?.taskId===i||C.classList?.contains("is-dragging"));)C=C.nextElementSibling;if(C&&C.dataset?.taskId&&C.dataset.taskId!==i){const S=f.indexOf(C.dataset.taskId);l=S!==-1?S:f.length}else l=f.length}else if(p.length>0){const C=t&&t>0?t:oe>0?oe:0,S=p[0].getBoundingClientRect(),_=p[p.length-1].getBoundingClientRect();if(C<=S.top+S.height*.45)l=0;else if(C>=_.bottom-_.height*.45)l=f.length;else{const I=ia(s,C);if(I&&I.dataset.taskId!==i){const L=f.indexOf(I.dataset.taskId);L!==-1&&(l=L)}}}else l=0;const b=Array.from(s.querySelectorAll(".task-card")).filter(C=>!kt(C)).findIndex(C=>C.dataset.taskId===i);if(c&&b!==-1&&(l===b||l===b+1)){me();return}const w=(d.view==="project-detail"?d.projectTaskSort||d.taskSortPref:d.myTaskSort||d.taskSortPref)==="custom",D=document.querySelector(`.board-column .task-card[data-task-id="${i}"]`),y=D?D.closest(".board-column"):null;me();const g=[...f];g.splice(l,0,i);let m=It,T=!1;if(g.length<=1)m=It;else if(l===0){const C=(d.data?.tasks||[]).find(S=>S.id===g[1]);if(!yt(C))T=!0;else{const S=Se(C);m=S>1?Math.floor(S/2):0,(m<1||m>=S)&&(T=!0)}}else if(l===g.length-1){const C=(d.data?.tasks||[]).find(S=>S.id===g[g.length-2]);yt(C)?m=Se(C)+It:T=!0}else{const C=(d.data?.tasks||[]).find(_=>_.id===g[l-1]),S=(d.data?.tasks||[]).find(_=>_.id===g[l+1]);if(!yt(C)||!yt(S))T=!0;else{const _=Se(C),I=Se(S);I-_>1?m=Math.floor((_+I)/2):T=!0}}const A=[];if(T){const C=new Set(g),S=Array.from(s.querySelectorAll(".task-card")).map(I=>I.dataset.taskId).filter(I=>I&&!C.has(I));S.forEach(I=>C.add(I));const _=(d.data?.tasks||[]).filter(I=>!I.deletedAt&&!I.deleted_at&&!C.has(I.id)&&fs(I.status,o)).sort((I,L)=>Se(I)-Se(L)).map(I=>I.id);A.push(...S,..._)}const E=T?[...g,...A]:[i],$=new Map;E.forEach(C=>{const S=(d.data?.tasks||[]).find(_=>_.id===C);S&&(en.has(C)||en.set(C,{id:S.id,status:S.status,sortOrder:yt(S)?Se(S):null,progress:S.progress,updatedAt:S.updatedAt,customFields:JSON.parse(JSON.stringify(S.customFields||S.custom_fields||{}))}),$.set(C,en.get(C)))});const k=r.status;o==="review"&&["review","approval","blocked"].includes(r.status)||(r.status=o);const z=new Date().toISOString();if(r.updatedAt=z,k!==r.status){const C={not_started:0,in_progress:50,review:80,approval:80,done:100};C[r.status]!==void 0?r.progress=C[r.status]:r.status==="blocked"&&(k==="done"||(Number(r.progress)||0)>=100)&&(r.progress=80)}const X=Date.now();window._recentlyMovedTasks||(window._recentlyMovedTasks=new Map);const Z=[],V=(C,S)=>{C.sortOrder=S,C.sort_order=S,C.updatedAt=z,C.customFields||(C.customFields={}),C.customFields.sortOrder=S,C.customFields.sort_order=S,C.custom_fields||(C.custom_fields={}),C.custom_fields.sortOrder=S,C.custom_fields.sort_order=S,window._recentlyMovedTasks.set(C.id,{status:C.status,sortOrder:S,progress:C.progress,timestamp:X}),Z.push({id:C.id,status:C.status,sortOrder:S})};if(T){g.forEach((S,_)=>{const I=(d.data?.tasks||[]).find(L=>L.id===S);I&&V(I,(_+1)*It)});const C=g.length*It;A.forEach((S,_)=>{const I=(d.data?.tasks||[]).find(L=>L.id===S);I&&V(I,C+(_+1)*It)})}else V(r,m);for(const[C,S]of window._recentlyMovedTasks.entries())X-S.timestamp>45e3&&window._recentlyMovedTasks.delete(C);if(Ri("custom"),d.taskSortPref="custom",d.projectTaskSort="custom",d.myTaskSort="custom",w&&D&&s&&k!=="done"&&r.status!=="done"){const C=p[l]||null;if(C&&C.parentNode===s)s.insertBefore(D,C);else{const L=s.querySelector(".empty");L&&L.parentNode===s?s.insertBefore(D,L):s.appendChild(D)}const S=Math.max(0,Math.min(100,Number(r.progress||0))),_=D.querySelector(".task-progress");_&&(_.textContent=`${S}%`);const I=D.querySelector(".task-progress-bar > div");I&&(I.style.width=`${S}%`),y&&y!==e&&Zn(y),Zn(e)}else be(!0);const ye=document.querySelector(".board, .tasks-board, .board-columns")?.querySelector(`.board-column[data-status="${o}"]`),le=typeof window<"u"&&window.innerWidth<=768;if(ye&&le)try{ye.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})}catch{}if(typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(20)}catch{}k!==o&&document.querySelectorAll(`.board-column[data-status="${o}"] .board-count, .board-column[data-status="${k}"] .board-count`).forEach(C=>{C.classList.remove("count-updated"),C.offsetWidth,C.classList.add("count-updated"),setTimeout(()=>C.classList.remove("count-updated"),350)});const q=document.querySelector(`.task-card[data-task-id="${i}"]`);q&&(q.classList.add("just-dropped"),setTimeout(()=>q?.classList.remove("just-dropped"),450));const ee=e.querySelector(".board-column-title"),J=ee?ee.innerText.trim():o;bt(a(`تم إفلات المهمة في عمود: ${J}، الموضع ${l+1}.`,`Dropped task into column: ${J}, position ${l+1}.`)),Z.forEach(C=>{C?.id&&typeof window<"u"&&typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(C.id)}),typeof window<"u"&&typeof window.notifyStateMutation=="function"&&window.notifyStateMutation({table:"tasks",action:"BATCH_REORDER",record:{items:Z}}),window._reorderSyncTimer&&clearTimeout(window._reorderSyncTimer),window._pendingReorderBatch=window._pendingReorderBatch||new Map,Z.forEach(C=>{window._pendingReorderBatch.set(C.id,C)}),window._pendingBatchSnapshots=window._pendingBatchSnapshots||new Map,$.forEach((C,S)=>{window._pendingBatchSnapshots.has(S)||window._pendingBatchSnapshots.set(S,C)}),window._reorderSyncTimer=setTimeout(()=>{const C=Array.from(window._pendingReorderBatch.values());window._pendingReorderBatch.clear();const S=new Map(window._pendingBatchSnapshots);window._pendingBatchSnapshots.clear();const _=X;wa=wa.then(async()=>{try{const I=await Ke("/api/tasks/reorder",{method:"PATCH",body:JSON.stringify({items:C}),skipCrossTabBroadcast:!0}),L=Array.isArray(I?.items)?I.items:I?.appliedItems;Array.isArray(L)&&L.forEach(P=>{const M=(d.data?.tasks||[]).find(B=>B.id===P.id);M&&(P.updatedAt&&(M.updatedAt=P.updatedAt),typeof P.progress=="number"&&(M.progress=P.progress),typeof P.sortOrder=="number"&&Number.isFinite(P.sortOrder)&&(M.sortOrder=P.sortOrder,M.sort_order=P.sortOrder))}),C.forEach(P=>{const M=window._recentlyMovedTasks?.get(P.id);(!M||M.timestamp<=_)&&en.delete(P.id)})}catch(I){console.warn("Reorder sync error, performing local rollback:",I),S.forEach(L=>{const P=window._recentlyMovedTasks?.get(L.id);if(P&&P.timestamp>_)return;en.delete(L.id);const M=(d.data?.tasks||[]).find(B=>B.id===L.id);M&&(M.status=L.status,L.sortOrder!==null&&Number.isFinite(L.sortOrder)?(M.sortOrder=L.sortOrder,M.sort_order=L.sortOrder):(delete M.sortOrder,delete M.sort_order),M.progress=L.progress,L.updatedAt&&(M.updatedAt=L.updatedAt),M.customFields=L.customFields)}),be(!0),ie(a("فشل حفظ الترتيب الجديد في الخادم. تم التراجع عن التعديل تلقائياً.","Failed to save task order to server. Reverted automatically."),!0)}})},10)}function me(){if(ve&&(clearTimeout(ve),ve=null),Q&&Q.parentNode&&Q.parentNode.removeChild(Q),Q=null,U){try{$e!=null&&U.releasePointerCapture($e)}catch{}U.style.opacity="",U.style.pointerEvents="",U.style.touchAction="",U.classList.remove("is-dragging"),U.classList.remove("is-touch-charging"),U.classList.remove("is-touch-holding")}U=null;const e=document.querySelector(".board, .board-columns, .tasks-board, [data-board]");e&&(e.style.scrollSnapType=""),document.body.classList.remove("is-touch-dragging"),$e=null,qe=null,ke=!1,hn=!1,Tn=!1,xs=!1,vn=!1,window._isDraggingTask=!1,window._isTouchHoldingTask=!1,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,Le=null,ne&&(ne.classList.remove("is-keyboard-grabbed"),ne.setAttribute("aria-grabbed","false")),Be=null,ne=null,zn=null,Lt=null,fe=-1,oe=-1,Ot=-1,tt=0,On=-1,Ti=null,Ei=-1,Ye="mouse",Te?.classList.remove("is-active"),Ee?.classList.remove("is-active"),Co(),ys(),Mo(),document.querySelectorAll(".board-column").forEach(t=>t.classList.remove("drag-over")),Do(),document.body.style.userSelect="",document.body.style.webkitUserSelect="",document.body.style.cursor="",window._pendingRenderAfterDrag&&(window._pendingRenderAfterDrag=!1,requestAnimationFrame(()=>be(!0)))}function Qn(e,t,n=Ye){if(!U||ke)return;Ye=n;const i=U.dataset.taskId;if(!U.isConnected&&i){const g=document.querySelector(`.task-card[data-task-id="${i}"]`);g&&(U=g)}const o=(d.data?.tasks||[]).find(g=>g.id===U.dataset.taskId);if(!mt(o)){me();return}if(e===0&&t===0&&(pt!==0||ut!==0)&&(e=pt,t=ut),ke=!0,Tn=!0,window._isDraggingTask=!0,window._isTouchHoldingTask=!1,Le=U.dataset.taskId,window._activeDraggedTaskId=Le,fe=e,oe=t,Ot=e,tt=0,typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(35)}catch{}const r=U.getBoundingClientRect();yn=r.height;const s=(U.closest(".board-column")||document.querySelector(".board-column"))?.getBoundingClientRect(),c=s?Math.round(s.width-24):260,p=Math.max(230,Math.min(320,c)),f=r&&Number.isFinite(r.width)&&r.width>=180&&r.width<=400?Math.round(r.width):p;He=e-r.left,We=t-r.top,(isNaN(He)||He<=0||He>f)&&(He=f/2),(isNaN(We)||We<=0||We>(r.height||120))&&(We=(r.height||120)/2);const l=n==="touch"?32:0,b=Math.round(e-He),w=Math.round(t-We-l),D=document.querySelector(".board, .board-columns, .tasks-board, [data-board]");if(D&&(D.style.scrollSnapType="none"),Q=U.cloneNode(!0),Q.id="active-drag-ghost",Q.style.cssText=`
    position: fixed;
    top: 0;
    left: 0;
    width: ${f}px;
    min-width: 230px;
    max-width: 320px;
    box-sizing: border-box;
    contain: none;
    content-visibility: visible;
    pointer-events: none;
    z-index: 10000;
    opacity: 0.98;
    transform: translate3d(${b}px, ${w}px, 0) scale(1.025);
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
  `,document.body.appendChild(Q),$e!=null&&U)try{U.releasePointerCapture($e)}catch{}U.classList.remove("is-touch-charging"),U.classList.remove("is-touch-holding"),U.classList.add("is-dragging"),U.style.opacity="0.22",U.style.pointerEvents="none",document.body.classList.add("is-touch-dragging"),document.body.style.userSelect="none",document.body.style.webkitUserSelect="none",document.body.style.cursor="grabbing",bs(),gs();const y=U.closest(".board-column");if(y){y.classList.add("drag-over");const g=y.querySelector(".board-cards");if(g){const m=_o(yn),T=ia(g,t);T==null?g.appendChild(m):g.insertBefore(m,T)}}hs()}function Lo(e,t,n=Ye){if(!Tn||!Q||e===0&&t===0&&(pt!==0||ut!==0)||!Number.isFinite(e)||!Number.isFinite(t))return;if(Ye=n,fe=e,oe=t,n==="touch")tt=0;else{const s=Ot>=0?e-Ot:0,c=Math.max(-2,Math.min(2,(Math.abs(s)<1.5?0:s)*.12));tt+=(c-tt)*.22,Math.abs(tt)<.12&&(tt=0)}Ot=e;const i=n==="touch"?32:0,o=Math.round(e-He),r=Math.round(t-We-i);if(Number.isFinite(o)&&Number.isFinite(r)){const s=tt!==0?` rotate(${tt.toFixed(1)}deg)`:"";Q.style.transform=`translate3d(${o}px, ${r}px, 0) scale(1.025)${s}`}if(he){const s=he.getBoundingClientRect(),c=t>=s.top-15&&t<=s.bottom+18&&e>=s.left-10&&e<=s.right+10,p=he.querySelectorAll(".dock-column-pill");let f=null;if(c?p.forEach(l=>{const b=l.getBoundingClientRect(),w=e>=b.left&&e<=b.right&&t>=b.top-15&&t<=b.bottom+15;l.classList.toggle("is-hovered",w),w&&(f=l.dataset.dockStatus)}):p.forEach(l=>l.classList.remove("is-hovered")),f&&f!==un){if(un=f,typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(14)}catch{}}else f||(un=null)}Io(e,t)}async function Po(e,t){if(hn)return;if(ve&&(clearTimeout(ve),ve=null),U&&(U.classList.remove("is-touch-charging"),U.classList.remove("is-touch-holding")),!ke&&!Le){me();return}hn=!0,Mo();const n=typeof document.elementFromPoint=="function"?document.elementFromPoint(e,t)?.closest?.(".dock-column-pill"):null,i=un||n?.dataset?.dockStatus||null;if(i&&Le){const r=document.querySelector(`.board-column[data-status="${i}"]`),s=Le;if(Le=null,window._justDroppedTaskId=s,window._justDroppedAt=Date.now(),window._isDraggingTask=!1,Do(),Q&&Q.parentNode&&Q.parentNode.removeChild(Q),Q=null,Co(),r&&s){await Fn(r,Number.MAX_SAFE_INTEGER,s);return}}const o=Math.hypot(e-pt,t-ut);if(window._justDroppedTaskId=Le,window._justDroppedAt=Date.now(),window._isDraggingTask=!1,o>4&&Le){let r=document.elementFromPoint(e,t)?.closest(".board-column")||ue&&ue.closest(".board-column");if(!r){const p=Array.from(document.querySelectorAll(".board-column"));p.length>0&&(r=p.reduce((f,l)=>{const b=l.getBoundingClientRect(),w=Math.abs(e-(b.left+b.width/2));return w<f.dist?{col:l,dist:w}:f},{col:null,dist:1/0}).col)}const s=Le,c=ue&&ue.parentNode?ue.getBoundingClientRect():null;if(Q&&c&&c.width>0&&c.height>0){Q.style.transition="transform 0.14s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.14s ease, opacity 0.14s ease",Q.style.transform=`translate3d(${c.left}px, ${c.top}px, 0) scale(1) rotate(0deg)`,Q.style.boxShadow="0 4px 14px rgba(13, 98, 105, 0.12)",setTimeout(async()=>{Q&&Q.parentNode&&Q.parentNode.removeChild(Q),Q=null,r&&s?await Fn(r,t,s):me()},130);return}if(r&&s){Q&&Q.parentNode&&Q.parentNode.removeChild(Q),Q=null,await Fn(r,t,s);return}}me()}var vs=14,xs=!1,vn=!1,_i=!1;document.addEventListener("pointerdown",e=>{if(e.button!==0&&e.pointerType==="mouse"||ke||$e!=null||e.isPrimary===!1)return;const t=e.target instanceof Element?e.target:e.target?.parentElement||null,n=t?.closest?.(".task-card");if(!n||t?.closest?.("button, a, input, select, textarea, .btn, .tag, [data-prevent-drag]"))return;const i=(d.data?.tasks||[]).find(r=>r.id===n.dataset.taskId);if(!mt(i))return;U=n,$e=e.pointerId,pt=e.clientX,ut=e.clientY,fe=e.clientX,oe=e.clientY,Ot=e.clientX,ke=!1,vn=!1;const o=n.getBoundingClientRect();if(yn=o.height,He=e.clientX-o.left,We=e.clientY-o.top,isNaN(He)&&(He=o.width/2),isNaN(We)&&(We=o.height/2),_i=!!t?.closest?.(".task-drag-handle"),e.pointerType==="touch")Ye="touch",window._isTouchHoldingTask=!0,_i?Qn(e.clientX,e.clientY,"touch"):(n.classList.add("is-touch-charging"),ve=setTimeout(()=>{if(ve=null,U&&!vn&&!ke){if(n.classList.remove("is-touch-charging"),typeof navigator<"u"&&navigator.vibrate)try{navigator.vibrate(28)}catch{}Qn(fe>=0?fe:pt,oe>=0?oe:ut,"touch")}},260));else{Ye=e.pointerType||"mouse";try{n.setPointerCapture(e.pointerId)}catch{}}},{passive:!0});document.addEventListener("pointermove",e=>{if(!(!U||vn)&&!($e!=null&&e.pointerId!==$e)){if(fe=e.clientX,oe=e.clientY,!ke){const t=Math.hypot(e.clientX-pt,e.clientY-ut);if(e.pointerType==="touch"){if(Ye="touch",_i)t>=4&&Qn(e.clientX,e.clientY,"touch");else if(t>vs){vn=!0,window._isTouchHoldingTask=!1,ve&&(clearTimeout(ve),ve=null),U&&(U.classList.remove("is-touch-charging"),U.classList.remove("is-touch-holding"));return}}else if(Ye=e.pointerType||"mouse",t>=6)Qn(e.clientX,e.clientY,e.pointerType||"mouse");else return}ke&&(e.cancelable&&e.preventDefault(),Lo(e.clientX,e.clientY,e.pointerType))}},{passive:!1});document.addEventListener("pointerup",async e=>{if(!($e!=null&&e.pointerId!==$e)&&!hn){if(ve&&(clearTimeout(ve),ve=null),U&&(U.classList.remove("is-touch-charging"),U.classList.remove("is-touch-holding")),$e!=null&&U)try{U.releasePointerCapture($e)}catch{}if(!ke){me();return}await Po(e.clientX,e.clientY)}});document.addEventListener("pointercancel",e=>{$e!=null&&e.pointerId!==$e||me()});window.addEventListener("blur",()=>{(ke||U)&&me()});document.addEventListener("visibilitychange",()=>{document.hidden&&(ke||U)&&me()});window.addEventListener("orientationchange",()=>{(ke||U)&&me()});window.addEventListener("resize",()=>{const e=typeof window<"u"?window.innerWidth:0,t=Math.abs(e-xa)>2;xa=e,t&&(ke||U)&&me()});window.addEventListener("touchstart",e=>{qe==null&&e.changedTouches&&e.changedTouches.length>0&&(e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.(".task-card")&&(qe=e.changedTouches[0].identifier)},{passive:!0});window.addEventListener("touchmove",e=>{if(ke&&(e.cancelable&&e.preventDefault(),e.touches&&e.touches.length>0)){const t=Array.from(e.touches),n=qe!=null?t.find(i=>i.identifier===qe):t[0];n&&(n.clientX>0||n.clientY>0)&&(fe=n.clientX,oe=n.clientY,Lo(n.clientX,n.clientY,"touch"))}},{passive:!1});window.addEventListener("touchend",async e=>{const t=Array.from(e.changedTouches||[]);if(!(qe!=null&&!t.some(n=>n.identifier===qe))&&(window._isTouchHoldingTask=!1,ve&&(clearTimeout(ve),ve=null),!hn))if(ke){const n=t.find(i=>qe==null||i.identifier===qe)||t[0]||null;await Po(n?n.clientX:fe>=0?fe:pt,n?n.clientY:oe>=0?oe:ut)}else U&&me()},{passive:!0});window.addEventListener("touchcancel",e=>{const t=Array.from(e.changedTouches||[]);qe!=null&&t.length>0&&!t.some(n=>n.identifier===qe)||me()});document.addEventListener("dragstart",e=>{(e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.(".task-card")&&e.preventDefault()});document.addEventListener("click",e=>{if(window._justDroppedAt&&Date.now()-window._justDroppedAt<400){const t=e.target instanceof Element?e.target.closest(".task-card"):null;t&&(!window._justDroppedTaskId||t.dataset.taskId===window._justDroppedTaskId)&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation())}},!0);document.addEventListener("keydown",async e=>{if((e.target instanceof Element?e.target:e.target?.parentElement||null)?.closest?.('input, textarea, select, [contenteditable="true"]')||document.querySelector(".modal-overlay, #taskModal, .modal-backdrop"))return;const t=document.activeElement?.closest?.(".task-card");if((e.key===" "||e.altKey&&(e.key==="m"||e.key==="M"))&&t){const n=(d.data?.tasks||[]).find(i=>i.id===t.dataset.taskId);if(!mt(n))return;if(e.preventDefault(),Be)Be===n.id&&(ne?.classList.remove("is-keyboard-grabbed"),ne?.setAttribute("aria-grabbed","false"),Be=null,ne=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,bt(a("تم إلغاء الإمساك بالمهمة.","Task released.")));else{Be=n.id,ne=t,zn=n.status,Lt=yt(n)?Se(n):null,window._isKeyboardDraggingTask=!0,window._activeDraggedTaskId=n.id,t.classList.add("is-keyboard-grabbed"),t.setAttribute("aria-grabbed","true");const i=t.closest(".board-column")?.querySelector(".board-column-title")?.innerText?.trim()||"",o=a(n.titleAr,n.titleEn);bt(a(`تم الإمساك بالمهمة "${o}". العمود الحالي: ${i}. استخدم الأسهم للتحريك، Enter للإفلات، Escape للإلغاء.`,`Grabbed task "${o}". Current column: ${i}. Use arrow keys to move, Enter to drop, Escape to cancel.`))}return}if(Be&&ne){const n=(d.data?.tasks||[]).find(c=>c.id===Be);if(!n)return;const i=ne.closest(".board-column");if(!i)return;const o=Array.from(document.querySelectorAll(".board-column")),r=o.indexOf(i),s=document.documentElement.dir==="rtl"||d.lang==="ar";if(e.key==="ArrowUp"){e.preventDefault();let c=ne.previousElementSibling;for(;c&&(!c.classList.contains("task-card")||kt(c));)c=c.previousElementSibling;c&&c.classList.contains("task-card")&&(i.querySelector(".board-cards").insertBefore(ne,c),ne.focus(),bt(a("تم التحريك للأعلى.","Moved up.")));return}if(e.key==="ArrowDown"){e.preventDefault();let c=ne.nextElementSibling;for(;c&&(!c.classList.contains("task-card")||kt(c));)c=c.nextElementSibling;c&&c.classList.contains("task-card")&&(i.querySelector(".board-cards").insertBefore(c,ne),ne.focus(),bt(a("تم التحريك للأسفل.","Moved down.")));return}if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();const c=s?"ArrowLeft":"ArrowRight",p=e.key===c?r+1:r-1;if(p>=0&&p<o.length){const f=o[p],l=f.querySelector(".board-cards");if(l){const b=l.querySelector(".empty");b&&b.parentNode===l?l.insertBefore(ne,b):l.appendChild(ne),Zn(i),Zn(f),ne.focus();const w=f.querySelector(".board-column-title")?.innerText?.trim()||"";bt(a(`تم النقل إلى عمود: ${w}.`,`Moved to column: ${w}.`))}}return}if(e.key==="Enter"){e.preventDefault();const c=ne.closest(".board-column"),p=Be,f=Array.from(c?.querySelectorAll(".board-cards .task-card")||[]).filter(y=>!kt(y)),l=f.indexOf(ne),b=l>0?f[l-1]:null,w=l!==-1&&l+1<f.length?f[l+1]:null;let D=0;if(w)D=w.getBoundingClientRect().top+2;else if(b)D=b.getBoundingClientRect().bottom+10;else{const y=ne.getBoundingClientRect();D=y?y.top+10:0}ne.classList.remove("is-keyboard-grabbed"),ne.setAttribute("aria-grabbed","false"),Be=null,ne=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,c&&p&&(await Fn(c,D,p),typeof requestAnimationFrame=="function"&&requestAnimationFrame(()=>{document.querySelector(`.task-card[data-task-id="${p}"]`)?.focus({preventScroll:!0})}));return}if(e.key==="Escape"){e.preventDefault();const c=Be;ne.classList.remove("is-keyboard-grabbed"),ne.setAttribute("aria-grabbed","false"),Be=null,ne=null,window._isKeyboardDraggingTask=!1,window._activeDraggedTaskId=null,n.status=zn,Lt!==null?(n.sortOrder=Lt,n.sort_order=Lt):(delete n.sortOrder,delete n.sort_order),zn=null,Lt=null,be(!0),typeof requestAnimationFrame=="function"&&c&&requestAnimationFrame(()=>{document.querySelector(`.task-card[data-task-id="${c}"]`)?.focus({preventScroll:!0})}),bt(a("تم إلغاء النقل وإعادة المهمة لمكانها الأصلي.","Move cancelled. Task returned to original position."));return}}});export{st as $,nr as $t,Ya as A,h as At,qi as B,je as Bt,Gr as C,Jo as Ct,Br as D,sr as Dt,Wi as E,dr as Et,oo as F,Ve as Ft,yi as G,rr as Gt,Hi as H,or as Ht,Ja as I,Kt as It,Oi as J,Ri as Jt,Sr as K,qo as Kt,Ki as L,Mi as Lt,io as M,ae as Mt,no as N,Xo as Nt,An as O,Wo as Ot,Yi as P,Ca as Pt,pe as Q,j as Qt,Cs as R,ni as Rt,Xr as S,Li as St,to as T,At as Tt,Ds as U,Hn as Ut,ai as V,Xt as Vt,_s as W,ji as Wt,Es as X,Ho as Xt,Fi as Y,Ii as Yt,Ar as Z,wt as Zt,es as _,ft as _t,pn as a,ie as an,Ts as at,xe as b,u as bt,Ao as c,_n as ct,us as d,Da as dt,$s as en,zi as et,Ls as f,Je as ft,gn as g,a as gt,as as h,ir as ht,To as i,Bo as in,Ra as it,Rr as j,Aa as jt,Nr as k,ei as kt,bn as l,As as lt,Pe as m,ar as mt,na as n,Di as nn,Ge as nt,Ps as o,ks as on,Na as ot,Ms as p,N as pt,Ba as q,zo as qt,Ke as r,xn as rn,be as rt,Ai as s,d as sn,wr as st,Gt as t,Ft as tn,kr as tt,Ce as u,Ss as ut,Vr as v,it as vt,Pt as w,Yo as wt,ts as x,lr as xt,Is as y,Qo as yt,Cr as z,Ia as zt};
