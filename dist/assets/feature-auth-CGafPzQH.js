import{t as te}from"./rolldown-runtime-BQ-_32WO.js";import{At as f,Lt as ne,Qt as v,Yt as K,_ as R,a as Q,an as ie,bt as y,c as ae,et as _,g as Y,gt as t,in as G,m as oe,nn as O,nt as H,qt as re,r as q,rn as se,s as J,sn as i,u as le}from"./core-dragdrop-DayOUbCv.js";var be=te({AUTH_VERSION:()=>de,calculatePasswordStrength:()=>ee,cleanupTurnstile:()=>D,getActiveTurnstileSiteKey:()=>Z,initTurnstile:()=>B,loadTurnstileScript:()=>X,openForcePasswordModal:()=>fe,renderActivation:()=>me,renderLogin:()=>ge,renderResetPassword:()=>z,renderStrengthMeterHtml:()=>M});function F(){let e="/company-logo.png";if(typeof localStorage<"u")try{const n=localStorage.getItem("darc_company_logo");ne(n)&&(e=n)}catch{}return e}var de="6.9.1",ce="0x4AAAAAAFr3zLr2zpRS2ah4",pe="1x00000000000000000000AA";function Z(){if(typeof window<"u"){const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1"||e.endsWith(".local"))return pe}return ce}var u=null,L=null,h=null,E=!1,$=null,A=null,C=!1;function X(){return typeof window>"u"||window.turnstile?Promise.resolve():L||(L=new Promise(e=>{if(window.onloadTurnstileCallback=()=>{e()},document.getElementById("cf-turnstile-script")){window.turnstile&&e();return}const n=document.createElement("script");n.id="cf-turnstile-script",n.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback",n.async=!0,n.defer=!0,n.onerror=()=>{console.warn("[Turnstile] Script failed to load, fallback mode enabled"),e()},document.body.appendChild(n)}),L)}function D(){if(!(typeof window>"u")){if(h=null,$&&(clearTimeout($),$=null),window.turnstile&&u!==null){try{window.turnstile.remove(u)}catch{}u=null}try{const e=document.getElementById("turnstile-container");e&&(e.innerHTML=""),document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(a=>{try{a.remove()}catch{}});const n=document.getElementById("cf-turnstile-script");n&&n.remove(),L=null}catch{}}}async function B(){if(!(typeof window>"u")&&document.getElementById("turnstile-container")&&!E){E=!0;try{if(window.turnstile||await X(),!window.turnstile){E=!1;return}const e=document.getElementById("turnstile-container");if(!e){E=!1;return}if(u!==null){try{window.turnstile.remove(u)}catch{}u=null}h=null,u=window.turnstile.render(e,{sitekey:Z(),theme:i.theme==="dark"?"dark":"light",language:i.lang==="ar"?"ar":"en",appearance:"always",callback:n=>{V(n),$&&clearTimeout($),$=setTimeout(()=>{if(window.turnstile&&u!==null&&!C)try{window.turnstile.reset(u)}catch{}},24e4)},"error-callback":n=>{console.warn("[Turnstile] Handshake notice (shielded):",n),V("fallback_client")},"expired-callback":()=>{if(h=null,window.turnstile&&u!==null)try{window.turnstile.reset(u)}catch{}}})}catch(e){console.warn("[Turnstile] Init notice:",e),h="fallback_client"}finally{E=!1}}}var P=[];function V(e){if(h=e,P.length>0){const n=P.slice();P=[],n.forEach(a=>a(e))}}typeof window<"u"&&(window.__darcInitTurnstile=B,window.cleanupTurnstile=D);async function ue(){if(typeof window>"u")return"fallback_client";if(!window.turnstile||u===null)try{await B()}catch{}if(h)return h;if(u!==null&&window.turnstile)try{const e=window.turnstile.getResponse(u);if(e)return h=e,e}catch{}return new Promise(e=>{let n=!1;const a=c=>{n||(n=!0,clearTimeout(l),clearInterval(r),e(c||"fallback_client"))};P.push(a);const l=setTimeout(()=>{a(h||"fallback_client")},3500),r=setInterval(()=>{if(n){clearInterval(r);return}if(u!==null&&window.turnstile)try{const c=window.turnstile.getResponse(u);c&&a(c)}catch{}},50)})}function ee(e){const n=String(e||"");if(!n)return{score:0,label:"",percent:0,color:"var(--line)"};let a=0;return n.length>=10&&(a+=1),/[a-z]/.test(n)&&/[A-Z]/.test(n)&&(a+=1),/\d/.test(n)&&(a+=1),/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(n)&&(a+=1),a===1?{score:1,label:i.lang==="ar"?"ضعيفة جداً":"Very weak",percent:25,color:"var(--red)"}:a===2?{score:2,label:i.lang==="ar"?"متوسطة":"Fair",percent:50,color:"var(--amber)"}:a===3?{score:3,label:i.lang==="ar"?"جيدة":"Good",percent:75,color:"var(--blue)"}:{score:4,label:i.lang==="ar"?"قوية وممتازة":"Strong & Secure",percent:100,color:"var(--mint-strong)"}}function M(e="strength"){return`
    <div id="${e}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${e}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${e}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${i.lang==="ar"?"10 أحرف + أرقام ورموز":"10+ chars, mixed, digits & symbols"}</span>
      </div>
    </div>
  `}function U(e,n,a,l,r){const c=document.getElementById(e);if(!c)return;const b=c.querySelector(`input[name="${n}"]`),s=c.querySelector(`input[name="${a}"]`),p=c.querySelector(r||'button[type="submit"]'),w=document.getElementById(`${l}-meter-wrap`),g=document.getElementById(`${l}-meter-bar`),x=document.getElementById(`${l}-meter-label`),m=document.getElementById(`${l}-match-indicator`);function I(){const T=b?b.value:"",S=s?s.value:"";if(T&&w&&g&&x){w.style.display="flex";const o=ee(T);g.style.width=`${o.percent}%`,g.style.background=o.color,x.textContent=o.label,x.style.color=o.color}else w&&(w.style.display="none");s&&m&&(S?T===S?(m.style.display="block",m.style.color="var(--mint-strong)",m.textContent=i.lang==="ar"?"كلمتا المرور متطابقتان":"Passwords match",p&&(p.disabled=!1)):(m.style.display="block",m.style.color="var(--red)",m.textContent=i.lang==="ar"?"كلمتا المرور غير متطابقتين":"Passwords do not match",p&&(p.disabled=!0)):(m.style.display="none",p&&(p.disabled=!1)))}b?.addEventListener("input",I),s?.addEventListener("input",I)}function j(){document.querySelectorAll('[data-action="toggle-password-visibility"]').forEach(e=>{e.onclick=n=>{n.preventDefault();const a=e.getAttribute("data-target"),l=a?document.getElementById(a):e.parentElement.querySelector("input");if(!l)return;const r=l.type==="password";l.type=r?"text":"password",e.style.color=r?"var(--teal)":"var(--ink-soft)";const c=r?i.lang==="ar"?"إخفاء كلمة المرور":"Hide password":i.lang==="ar"?"إظهار كلمة المرور":"Show password";e.setAttribute("aria-label",c),e.setAttribute("title",c),r?e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';try{l.focus()}catch{}}}),document.querySelectorAll('input[type="password"]').forEach(e=>{const n=a=>{const l=a.getModifierState&&a.getModifierState("CapsLock");let r=e.parentElement.parentElement.querySelector(".capslock-warning");l?r||(r=document.createElement("div"),r.className="capslock-warning",r.style.fontSize="11px",r.style.color="var(--amber)",r.style.marginTop="4px",r.style.display="flex",r.style.alignItems="center",r.style.gap="4px",r.innerHTML=`<span class="ui-inline-icon icon-warning">${f("alert",13)}</span> <span>${i.lang==="ar"?"زر الحروف الكبيرة (Caps Lock) مفعّل":"Caps Lock is active"}</span>`,e.parentElement.parentElement.appendChild(r)):r&&r.remove()};e.addEventListener("keydown",n),e.addEventListener("keyup",n)})}function W(e,n=60){if(!e)return;e.disabled=!0;let a=n;const l=e.innerHTML,r=setInterval(()=>{if(!e.isConnected){clearInterval(r);return}a--,e.innerHTML=`<span>${i.lang==="ar"?`يرجى الانتظار (${a} ثانية)...`:`Please wait (${a}s)...`}</span>`,a<=0&&(clearInterval(r),e.disabled=!1,e.innerHTML=l)},1e3)}function ge(e="",n="login",a=!1){i.view="login",O();try{oe("auth.view",`عرض شاشة الدخول (${n})`),typeof Y=="function"&&Y(!1)}catch{}if(typeof window<"u"){const s=n==="forgot"?"#forgot":"#login";window.location.hash!==s&&(window.history&&window.history.replaceState?window.history.replaceState(null,"",s):window.location.hash=s)}document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light";let l="";const r=e?`<div class="login-demo" style="border-color:${a?"#cce3e0":"var(--red-soft)"};background:${a?"#f0f9f7":"var(--red-soft)"};color:${a?"var(--teal)":"var(--red)"};margin-top:0;margin-bottom:15px">${f(a?"check":"alert",15)}<span>${y(e)}</span></div>`:"",c=(typeof localStorage<"u"?localStorage.getItem("darc_last_email"):"")||"";n==="login"?l=`
      <form id="login-form">
        <div class="field">
          <label for="login-email">${v("emailAddress")}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${y(c)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${v("password")}</label>
            <button type="button" class="btn-link" data-action="goto-forgot" style="font-size:12px;color:var(--blue);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${t("نسيت كلمة المرور؟","Forgot password?")}</button>
          </div>
          <div style="position:relative;display:flex;align-items:center;">
            <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
            <button type="button" data-action="toggle-password-visibility" data-target="login-password" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin:4px 0 16px;font-size:12px;">
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:var(--ink-soft);user-select:none;">
            <input type="checkbox" id="remember-email-check" ${c?"checked":""} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${t("تذكر بريدي الإلكتروني على هذا الجهاز","Remember my email on this device")}</span>
          </label>
        </div>
        <div id="login-error-container">${r}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${f(i.lang==="ar"?"arrowLeft":"arrowRight",16)} ${v("login")}</button>
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${f("sparkles",15)}</span>
            <span>${t("بيئة العرض التجريبي (Demo Showcase)","Live Demo Showcase")}</span>
          </div>
          <span style="font-size:10px;background:rgba(20,184,166,0.18);color:var(--teal, #0d6269);padding:2px 8px;border-radius:12px;font-weight:700;">
            ${t("حساب تجريبي Demo","Demo Account")}
          </span>
        </div>
        <div style="font-size:11px;color:var(--ink-soft);display:flex;flex-direction:column;gap:3px;font-family:var(--font-mono, monospace);">
          <div><strong>${t("البريد:","Email:")}</strong> <code>demo@darc-design.bond</code></div>
          <div><strong>${t("كلمة المرور:","Password:")}</strong> <code>demo123456</code></div>
        </div>
        <button type="button" class="btn btn-sm btn-soft" data-action="quick-fill-login" data-email="demo@darc-design.bond" data-pass="demo123456" data-autosubmit="true" style="width:100%;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px;border-radius:6px;cursor:pointer;">
          <span>${f("zap",14)}</span>
          <span>${t("تعبئة تلقائية ودخول فوري","Auto-fill & Sign In")}</span>
        </button>
      </div>
    `:n==="forgot"&&(l=`
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${v("emailAddress")}</label><input id="forgot-email" name="email" type="email" placeholder="name@darc.com" value="${y(c)}" required /></div>
        ${r}
        <button class="btn btn-primary btn-block" type="submit">${t("إرسال رابط الاستعادة","Send reset link")}</button>
        <div style="text-align:center;margin-top:15px"><button type="button" class="btn-link" data-action="goto-login" style="font-size:13px;color:var(--ink-soft);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${t("العودة لتسجيل الدخول","Back to login")}</button></div>
      </form>
    `),document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup">
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${y(F())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span>
            <div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("مساحة تشغيل المشاريع","Project operations workspace")}</div></div>
          </div>
          <div class="login-art-content">
            <p class="eyebrow">${t("وضوح · مسؤولية · إنجاز","CLARITY · OWNERSHIP · DELIVERY")}</p>
            <h1>${t("كل مشروع واضح. كل خطوة محسوبة.","Every project clear. Every move accounted for.")}</h1>
            <p>${t("لوحة هادئة لإدارة التصميم والتنفيذ، تجمع فريق DARC حول أحدث قرار وأهم موعد.","A calm operating layer for design and delivery, bringing the DARC team around the latest decision and the next important deadline.")}</p>
          </div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${n==="login"?t("مرحبًا بعودتك","WELCOME BACK"):t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${n==="login"?v("login"):t("نسيت كلمة المرور","Forgot Password")}</h2><p class="intro">${n==="login"?v("loginIntro"):t("أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.","Enter your email to receive a reset link.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${i.theme==="dark"?"الوضع النهاري":"الوضع الليلي"}" aria-label="${i.theme==="dark"?t("التبديل إلى الوضع النهاري","Switch to light theme"):t("التبديل إلى الوضع الليلي","Switch to dark theme")}">${f(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${i.lang==="ar"?"Switch interface language to English":"التحويل إلى اللغة العربية"}">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            ${l}
          </div>
        </section>
      </div>
    </div>`,j();const b=(s,p=!1)=>{const w=document.getElementById("login-error-container");w?w.innerHTML=s?`
        <div class="login-demo" style="border-color:${p?"rgba(16,185,129,0.3)":"rgba(239,68,68,0.3)"};background:${p?"var(--mint)":"rgba(239,68,68,0.08)"};color:${p?"var(--mint-strong)":"var(--red)"};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${f(p?"check":"alert",16)}
          <span>${y(s)}</span>
        </div>`:"":s&&ie(s,!p)};document.getElementById("login-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),C)return;const p=new FormData(s.currentTarget),w=String(p.get("email")||"").trim(),g=String(p.get("password")||""),x=document.getElementById("remember-email-check")?.checked,m=s.currentTarget.querySelector('button[type="submit"]'),I=`${f(i.lang==="ar"?"arrowLeft":"arrowRight",16)} ${v("login")}`;b(""),C=!0,m&&(m.disabled=!0,m.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${f("clock",15)} ${t("جاري التحقق وتسجيل الدخول...","Verifying & signing in...")}</span>`),A&&A.abort(),A=new AbortController;const T=w.trim().toLowerCase()==="demo@darc-design.bond"||w.trim().toLowerCase()==="demo@darc.local";let S="bypass_dev";T||(S=await ue());try{const o=await q("/api/auth/login",{method:"POST",signal:A.signal,body:JSON.stringify({email:w,password:g,turnstileToken:S,theme:i.theme,lang:i.lang})});if(C=!1,D(),typeof localStorage<"u"&&(x?localStorage.setItem("darc_last_email",w):localStorage.removeItem("darc_last_email")),K(!0),re({theme:i.theme,lang:i.lang}),i.view="dashboard",o?.bootstrap){i.data=o.bootstrap,le(o.bootstrap),H(),R(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),_(!0).catch(()=>{});return}const d=ae();if(d&&d.user&&(d.user.id===o?.user?.id||o?.user?.email===d.user?.email)){d.user=o.user||d.user,i.data=d,H(),R(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),_(!0).catch(()=>{});return}if(d)try{await J()}catch{}Q(),G(),await _(),H(),R(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(o){if(C=!1,console.error("Login Error:",o),typeof window<"u"&&window.turnstile&&u!==null)try{window.turnstile.reset(u)}catch{}m&&(m.disabled=!1,m.innerHTML=I);let d=o.message;if(typeof navigator<"u"&&!navigator.onLine)d=t("لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.","No internet connection. Please check your network and try again.");else if(o.code==="TURNSTILE_CHALLENGE_REQUIRED"||o.message&&(o.message.includes("متكررة")||o.message.includes("TURNSTILE_CHALLENGE_REQUIRED")||o.message.includes("أوقف مانع الإعلانات"))){d=t("يلزم إتمام التحقق الأمني للمتابعة (أوقف مانع الإعلانات إن وُجد).","Security check required to proceed (disable ad-blocker if active).");const k=Number(o.retryAfter)||30,N=document.querySelector('#login-form button[type="submit"]');N&&k>0&&W(N,k)}else if(o.message&&(o.message.includes("Turnstile")||o.message.includes("التحقق الأمني")))d=t("فشل التحقق الأمني التلقائي (Cloudflare Turnstile). يرجى تحديث الصفحة والمحاولة مجدداً.","Security check (Turnstile) failed. Please refresh the page and try again.");else if(o.message&&(o.message.includes("429")||o.message.includes("كثيرة")||o.message.includes("rate")))d=t("تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.","Too many login attempts. For security, please wait one minute before trying again."),W(document.querySelector('#login-form button[type="submit"]'),60);else if(o.message&&(o.message.includes("401")||o.message.includes("غير صحيحة")||o.message.includes("credentials"))){d=t("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.","Incorrect email or password. Please verify your credentials and try again.");const k=document.getElementById("login-password");if(k){k.value="";try{k.focus()}catch{}}}else o.message&&(o.message.includes("مفعل")||o.message.includes("موقوف")||o.message.includes("inactive"))?d=t("حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.","This account is suspended or inactive. Please contact your system administrator."):(!d||d.includes("Failed to fetch")||d.includes("NetworkError")||d.includes("Network request failed"))&&(d=t("تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.","Could not reach the authentication server. Please check your connection and try again."));b(d)}}),document.getElementById("forgot-form")?.addEventListener("submit",async s=>{s.preventDefault();const p=new FormData(s.currentTarget),w=String(p.get("email")||"").trim(),g=s.currentTarget.querySelector('button[type="submit"]'),x=g?g.innerHTML:"";g&&(g.disabled=!0,g.innerHTML=`<span>${t("جاري إرسال الرابط...","Sending reset link...")}</span>`);try{await q("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email:w})}),g&&(g.disabled=!1,g.innerHTML=x),b(t("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح","Password reset link sent to your email successfully"),!0)}catch(m){g&&(g.disabled=!1,g.innerHTML=x),b(m.message)}}),n==="login"?B():D()}function me(e,n=""){O(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light",document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${y(F())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("تفعيل حساب الفريق","Team account activation")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${t("خطوة واحدة للبدء","ONE STEP TO START")}</p><h1>${t("أكمل حسابك وانضم إلى مساحة العمل.","Finish your account and join the workspace.")}</h1><p>${t("اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.","Choose a secure password to access your projects and assigned work.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t("دعوة DARC الرسمية","DARC INVITE")}</p><h2>${t("تفعيل الحساب","Activate account")}</h2><p class="intro">${t("يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.","Your password must be at least 10 characters with numbers and symbols.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${f(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="activation-form">
              <input type="hidden" name="token" value="${y(e)}" />
              <div class="field">
                <label for="act-pass">${v("password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${M("act")}
              </div>
              <div class="field">
                <label for="act-pass-confirm">${t("تأكيد كلمة المرور","Confirm password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass-confirm" name="passwordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="act-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${n?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${f("alert",15)}<span>${y(n)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit">${f("shield",16)} ${t("تفعيل الحساب والدخول","Activate and sign in")}</button>
            </form>
            <div class="login-demo">${f("lock",16)}<span>${t("جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.","Your session is encrypted and your password is never stored in plain text.")}</span></div>
          </div>
        </section>
      </div>
    </div>`,j(),U("activation-form","password","passwordConfirm","act",'#activation-form button[type="submit"]')}function z(e,n=""){O(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light";const a=typeof e=="string"&&/^[a-zA-Z0-9_-]{24,128}$/.test(e.trim())?e.trim():null,l=!a&&!n?t("رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.","Invalid or missing password reset link. Please request a new link."):"";document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${y(F())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("استعادة كلمة المرور","Password Recovery")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h1>${t("اختر كلمة مرور جديدة لحسابك.","Choose a new password for your account.")}</h1><p>${t("كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.","Password should be strong and unique.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${t("كلمة مرور جديدة","New Password")}</h2><p class="intro">${t("أدخل كلمة المرور الجديدة وقم بتأكيدها.","Enter and confirm your new password.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${f(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${y(a||"")}" />
              <div class="field">
                <label for="rst-pass">${t("كلمة المرور الجديدة","New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${M("rst")}
              </div>
              <div class="field">
                <label for="rst-pass-confirm">${t("تأكيد كلمة المرور الجديدة","Confirm New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass-confirm" name="newPasswordConfirm" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="rst-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${n||l?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${f("alert",15)}<span>${y(n||l)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit" ${a?"":"disabled"}>${t("حفظ وتسجيل الدخول","Save and login")}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`,j(),U("reset-form","newPassword","newPasswordConfirm","rst",'#reset-form button[type="submit"]'),document.getElementById("reset-form")?.addEventListener("submit",async r=>{r.preventDefault();const c=new FormData(r.currentTarget),b=c.get("newPassword");if(b!==c.get("newPasswordConfirm")){z(e,t("كلمتا المرور غير متطابقتين.","Passwords do not match."));return}const s=r.currentTarget.querySelector('button[type="submit"]');s.disabled=!0;try{await q("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:a||e,newPassword:b})});try{await J()}catch{}Q(),K(!0),window.history.replaceState({},"",window.location.pathname),G(),await _(),H(),R(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch(p){z(e,p.message)}})}function fe(e){const n=e.status==="pending",a=`
    <form id="force-password-form" data-user-id="${y(e.id)}" data-is-pending="${n}">
      <div class="field">
        <label for="force-pass-input">${n?t("كلمة المرور للبدء","Initial password"):t("كلمة المرور الجديدة","New password")}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${M("force")}
        ${e.email?n?"":`<small class="field-hint" style="margin-top:6px;display:block;">${t("سيتم طرد المستخدم من جميع أجهزته فوراً.","The user will be signed out of all devices immediately.")}</small>`:`<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${f("alert",12)} ${t("تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.","Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.")}</small>`}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${v("cancel")}</button>
        <button type="submit" class="btn btn-primary">${n?t("تفعيل الحساب","Activate account"):t("حفظ وتغيير","Save and change")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=se(n?t("تفعيل الحساب يدوياً","Activate account manually"):t("تغيير كلمة المرور إجبارياً","Force change password"),n?t(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${y(e.name)}.`,`Set an initial password to activate ${y(e.name)}'s account.`):t(`تعيين كلمة مرور جديدة لحساب ${y(e.name)}`,`Set a new password for ${y(e.name)}`),a,"force-password"),j(),U("force-password-form","newPassword",null,"force",'#force-password-form button[type="submit"]')}export{z as a,ge as i,fe as n,me as r,be as t};
