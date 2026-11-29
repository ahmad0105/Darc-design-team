import{t as W}from"./rolldown-runtime-BQ-_32WO.js";import{At as Y,B as C,Bt as K,Ft as h,Ht as G,Mt as J,R as I,Vt as O,Wt as i,_t as g,a as Q,d as Z,et as t,it as v,n as D,p as N,r as X,s as ee,zt as M}from"./core-dragdrop-CGsX2hZY.js";var ce=W({AUTH_VERSION:()=>te,calculatePasswordStrength:()=>V,cleanupTurnstile:()=>A,getActiveTurnstileSiteKey:()=>F,initTurnstile:()=>H,loadTurnstileScript:()=>U,openForcePasswordModal:()=>se,renderActivation:()=>re,renderLogin:()=>oe,renderResetPassword:()=>B,renderStrengthMeterHtml:()=>P});function j(){let e="/company-logo.png";if(typeof localStorage<"u")try{const n=localStorage.getItem("darc_company_logo");n&&(n.startsWith("data:image/")||n.startsWith("http")||n.startsWith("/"))&&(e=n)}catch{}return e}var te="6.9.1",ne="0x4AAAAAAFr3zLr2zpRS2ah4",ie="1x00000000000000000000AA";function F(){if(typeof window<"u"){const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1"||e.endsWith(".local"))return ie}return ne}var m=null,S=null,b=null,E=!1;function U(){return typeof window>"u"||window.turnstile?Promise.resolve():S||(S=new Promise(e=>{if(window.onloadTurnstileCallback=()=>{e()},document.getElementById("cf-turnstile-script")){window.turnstile&&e();return}const n=document.createElement("script");n.id="cf-turnstile-script",n.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback",n.async=!0,n.defer=!0,n.onerror=()=>{console.warn("[Turnstile] Script failed to load, fallback mode enabled"),e()},document.body.appendChild(n)}),S)}function A(){if(!(typeof window>"u")){if(b=null,window.turnstile&&m!==null){try{window.turnstile.remove(m)}catch{}m=null}try{const e=document.getElementById("turnstile-container");e&&(e.innerHTML=""),document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(a=>{try{a.remove()}catch{}});const n=document.getElementById("cf-turnstile-script");n&&n.remove(),S=null}catch{}}}async function H(){if(!(typeof window>"u")&&document.getElementById("turnstile-container")&&!E){E=!0;try{if(window.turnstile||await U(),!window.turnstile){E=!1;return}const e=document.getElementById("turnstile-container");if(!e){E=!1;return}if(m!==null){try{window.turnstile.remove(m)}catch{}m=null}b=null,m=window.turnstile.render(e,{sitekey:F(),theme:i.theme==="dark"?"dark":"light",language:i.lang==="ar"?"ar":"en",appearance:"always",callback:n=>{b=n},"error-callback":n=>{console.warn("[Turnstile] Handshake notice (shielded):",n),b="fallback_client"},"expired-callback":()=>{if(b=null,window.turnstile&&m!==null)try{window.turnstile.reset(m)}catch{}}})}catch(e){console.warn("[Turnstile] Init notice:",e),b="fallback_client"}finally{E=!1}}}typeof window<"u"&&(window.__darcInitTurnstile=H,window.cleanupTurnstile=A);async function ae(){if(typeof window>"u")return"fallback_client";if(!window.turnstile||m===null)try{await H()}catch{}if(b)return b;if(m!==null)try{const e=window.turnstile.getResponse(m);if(e)return b=e,e}catch{}return new Promise(e=>{let n=!1;const a=setTimeout(()=>{n||(n=!0,e(b||"fallback_client"))},3500),s=setInterval(()=>{if(n){clearInterval(s);return}if(b){n=!0,clearTimeout(a),clearInterval(s),e(b);return}if(m!==null&&window.turnstile)try{const r=window.turnstile.getResponse(m);if(r){n=!0,clearTimeout(a),clearInterval(s),b=r,e(r);return}}catch{}},35)})}function V(e){const n=String(e||"");if(!n)return{score:0,label:"",percent:0,color:"var(--line)"};let a=0;return n.length>=10&&(a+=1),/[a-z]/.test(n)&&/[A-Z]/.test(n)&&(a+=1),/\d/.test(n)&&(a+=1),/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(n)&&(a+=1),a===1?{score:1,label:i.lang==="ar"?"ضعيفة جداً":"Very weak",percent:25,color:"var(--red)"}:a===2?{score:2,label:i.lang==="ar"?"متوسطة":"Fair",percent:50,color:"var(--amber)"}:a===3?{score:3,label:i.lang==="ar"?"جيدة":"Good",percent:75,color:"var(--blue)"}:{score:4,label:i.lang==="ar"?"قوية وممتازة":"Strong & Secure",percent:100,color:"var(--mint-strong)"}}function P(e="strength"){return`
    <div id="${e}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${e}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${e}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${i.lang==="ar"?"10 أحرف + أرقام ورموز":"10+ chars, mixed, digits & symbols"}</span>
      </div>
    </div>
  `}function z(e,n,a,s,r){const f=document.getElementById(e);if(!f)return;const w=f.querySelector(`input[name="${n}"]`),l=f.querySelector(`input[name="${a}"]`),c=f.querySelector(r||'button[type="submit"]'),y=document.getElementById(`${s}-meter-wrap`),p=document.getElementById(`${s}-meter-bar`),x=document.getElementById(`${s}-meter-label`),u=document.getElementById(`${s}-match-indicator`);function L(){const $=w?w.value:"",T=l?l.value:"";if($&&y&&p&&x){y.style.display="flex";const o=V($);p.style.width=`${o.percent}%`,p.style.background=o.color,x.textContent=o.label,x.style.color=o.color}else y&&(y.style.display="none");l&&u&&(T?$===T?(u.style.display="block",u.style.color="var(--mint-strong)",u.textContent=i.lang==="ar"?"كلمتا المرور متطابقتان":"Passwords match",c&&(c.disabled=!1)):(u.style.display="block",u.style.color="var(--red)",u.textContent=i.lang==="ar"?"كلمتا المرور غير متطابقتين":"Passwords do not match",c&&(c.disabled=!0)):(u.style.display="none",c&&(c.disabled=!1)))}w?.addEventListener("input",L),l?.addEventListener("input",L)}function R(){document.querySelectorAll('[data-action="toggle-password-visibility"]').forEach(e=>{e.onclick=n=>{n.preventDefault();const a=e.getAttribute("data-target"),s=a?document.getElementById(a):e.parentElement.querySelector("input");if(!s)return;const r=s.type==="password";s.type=r?"text":"password",e.style.color=r?"var(--teal)":"var(--ink-soft)";const f=r?i.lang==="ar"?"إخفاء كلمة المرور":"Hide password":i.lang==="ar"?"إظهار كلمة المرور":"Show password";e.setAttribute("aria-label",f),e.setAttribute("title",f),r?e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';try{s.focus()}catch{}}}),document.querySelectorAll('input[type="password"]').forEach(e=>{const n=a=>{const s=a.getModifierState&&a.getModifierState("CapsLock");let r=e.parentElement.parentElement.querySelector(".capslock-warning");s?r||(r=document.createElement("div"),r.className="capslock-warning",r.style.fontSize="11px",r.style.color="var(--amber)",r.style.marginTop="4px",r.style.display="flex",r.style.alignItems="center",r.style.gap="4px",r.innerHTML=`<span class="ui-inline-icon icon-warning">${g("alert",13)}</span> <span>${i.lang==="ar"?"زر الحروف الكبيرة (Caps Lock) مفعّل":"Caps Lock is active"}</span>`,e.parentElement.parentElement.appendChild(r)):r&&r.remove()};e.addEventListener("keydown",n),e.addEventListener("keyup",n)})}function q(e,n=60){if(!e)return;e.disabled=!0;let a=n;const s=e.innerHTML,r=setInterval(()=>{if(!e.isConnected){clearInterval(r);return}a--,e.innerHTML=`<span>${i.lang==="ar"?`يرجى الانتظار (${a} ثانية)...`:`Please wait (${a}s)...`}</span>`,a<=0&&(clearInterval(r),e.disabled=!1,e.innerHTML=s)},1e3)}function oe(e="",n="login",a=!1){i.view="login",M();try{Z("auth.view",`عرض شاشة الدخول (${n})`),typeof N=="function"&&N(!1)}catch{}if(typeof window<"u"){const l=n==="forgot"?"#forgot":"#login";window.location.hash!==l&&(window.history&&window.history.replaceState?window.history.replaceState(null,"",l):window.location.hash=l)}document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light";let s="";const r=e?`<div class="login-demo" style="border-color:${a?"#cce3e0":"var(--red-soft)"};background:${a?"#f0f9f7":"var(--red-soft)"};color:${a?"var(--teal)":"var(--red)"};margin-top:0;margin-bottom:15px">${g(a?"check":"alert",15)}<span>${v(e)}</span></div>`:"",f=(typeof localStorage<"u"?localStorage.getItem("darc_last_email"):"")||"";n==="login"?s=`
      <form id="login-form">
        <div class="field">
          <label for="login-email">${h("emailAddress")}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${v(f)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${h("password")}</label>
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
            <input type="checkbox" id="remember-email-check" ${f?"checked":""} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${t("تذكر بريدي الإلكتروني على هذا الجهاز","Remember my email on this device")}</span>
          </label>
        </div>
        <div id="login-error-container">${r}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${g(i.lang==="ar"?"arrowLeft":"arrowRight",16)} ${h("login")}</button>
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${g("sparkles",15)}</span>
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
          <span>${g("zap",14)}</span>
          <span>${t("تعبئة تلقائية ودخول فوري","Auto-fill & Sign In")}</span>
        </button>
      </div>
    `:n==="forgot"&&(s=`
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${h("emailAddress")}</label><input id="forgot-email" name="email" type="email" placeholder="name@darc.com" value="${v(f)}" required /></div>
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
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${j()}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span>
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
              <div><p class="eyebrow">${n==="login"?t("مرحبًا بعودتك","WELCOME BACK"):t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${n==="login"?h("login"):t("نسيت كلمة المرور","Forgot Password")}</h2><p class="intro">${n==="login"?h("loginIntro"):t("أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.","Enter your email to receive a reset link.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${i.theme==="dark"?"الوضع النهاري":"الوضع الليلي"}" aria-label="${i.theme==="dark"?t("التبديل إلى الوضع النهاري","Switch to light theme"):t("التبديل إلى الوضع الليلي","Switch to dark theme")}">${g(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${i.lang==="ar"?"Switch interface language to English":"التحويل إلى اللغة العربية"}">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            ${s}
          </div>
        </section>
      </div>
    </div>`,R();const w=(l,c=!1)=>{const y=document.getElementById("login-error-container");y?y.innerHTML=l?`
        <div class="login-demo" style="border-color:${c?"rgba(16,185,129,0.3)":"rgba(239,68,68,0.3)"};background:${c?"var(--mint)":"rgba(239,68,68,0.08)"};color:${c?"var(--mint-strong)":"var(--red)"};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${g(c?"check":"alert",16)}
          <span>${v(l)}</span>
        </div>`:"":l&&G(l,!c)};document.getElementById("login-form")?.addEventListener("submit",async l=>{l.preventDefault();const c=new FormData(l.currentTarget),y=String(c.get("email")||"").trim(),p=String(c.get("password")||""),x=document.getElementById("remember-email-check")?.checked,u=l.currentTarget.querySelector('button[type="submit"]'),L=`${g(i.lang==="ar"?"arrowLeft":"arrowRight",16)} ${h("login")}`;w(""),u.disabled=!0,u.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${g("clock",15)} ${t("جاري التحقق وتسجيل الدخول...","Verifying & signing in...")}</span>`;const $=y.trim().toLowerCase()==="demo@darc-design.bond"||y.trim().toLowerCase()==="demo@darc.local";let T="bypass_dev";$||(T=await ae());try{const o=await D("/api/auth/login",{method:"POST",body:JSON.stringify({email:y,password:p,turnstileToken:T})});if(A(),typeof localStorage<"u"&&(o?.token&&localStorage.setItem("darc_token",o.token),x?localStorage.setItem("darc_last_email",y):localStorage.removeItem("darc_last_email")),J(!0),Y({theme:i.theme,lang:i.lang}),i.view="dashboard",o?.bootstrap){i.data=o.bootstrap,ee(o.bootstrap),C(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),I(!0).catch(()=>{});return}const d=Q();if(d&&d.user&&(d.user.id===o?.user?.id||o?.user?.email===d.user?.email)){d.user=o.user||d.user,i.data=d,C(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),I(!0).catch(()=>{});return}X(),O(),await I(),C(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(o){if(console.error("Login Error:",o),typeof window<"u"&&window.turnstile&&m!==null)try{window.turnstile.reset(m)}catch{}u&&(u.disabled=!1,u.innerHTML=L);let d=o.message;if(typeof navigator<"u"&&!navigator.onLine)d=t("لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.","No internet connection. Please check your network and try again.");else if(o.code==="TURNSTILE_CHALLENGE_REQUIRED"||o.message&&(o.message.includes("متكررة")||o.message.includes("TURNSTILE_CHALLENGE_REQUIRED")||o.message.includes("أوقف مانع الإعلانات"))){d=t("يلزم إتمام التحقق الأمني للمتابعة (أوقف مانع الإعلانات إن وُجد).","Security check required to proceed (disable ad-blocker if active).");const k=Number(o.retryAfter)||30,_=document.querySelector('#login-form button[type="submit"]');_&&k>0&&q(_,k)}else if(o.message&&(o.message.includes("Turnstile")||o.message.includes("التحقق الأمني")))d=t("فشل التحقق الأمني التلقائي (Cloudflare Turnstile). يرجى تحديث الصفحة والمحاولة مجدداً.","Security check (Turnstile) failed. Please refresh the page and try again.");else if(o.message&&(o.message.includes("429")||o.message.includes("كثيرة")||o.message.includes("rate")))d=t("تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.","Too many login attempts. For security, please wait one minute before trying again."),q(document.querySelector('#login-form button[type="submit"]'),60);else if(o.message&&(o.message.includes("401")||o.message.includes("غير صحيحة")||o.message.includes("credentials"))){d=t("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.","Incorrect email or password. Please verify your credentials and try again.");const k=document.getElementById("login-password");if(k){k.value="";try{k.focus()}catch{}}}else o.message&&(o.message.includes("مفعل")||o.message.includes("موقوف")||o.message.includes("inactive"))?d=t("حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.","This account is suspended or inactive. Please contact your system administrator."):(!d||d.includes("Failed to fetch")||d.includes("NetworkError")||d.includes("Network request failed"))&&(d=t("تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.","Could not reach the authentication server. Please check your connection and try again."));w(d)}}),document.getElementById("forgot-form")?.addEventListener("submit",async l=>{l.preventDefault();const c=new FormData(l.currentTarget),y=String(c.get("email")||"").trim(),p=l.currentTarget.querySelector('button[type="submit"]'),x=p?p.innerHTML:"";p&&(p.disabled=!0,p.innerHTML=`<span>${t("جاري إرسال الرابط...","Sending reset link...")}</span>`);try{await D("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email:y})}),p&&(p.disabled=!1,p.innerHTML=x),w(t("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح","Password reset link sent to your email successfully"),!0)}catch(u){p&&(p.disabled=!1,p.innerHTML=x),w(u.message)}}),n==="login"?H():A()}function re(e,n=""){M(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light",document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${j()}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("تفعيل حساب الفريق","Team account activation")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${t("خطوة واحدة للبدء","ONE STEP TO START")}</p><h1>${t("أكمل حسابك وانضم إلى مساحة العمل.","Finish your account and join the workspace.")}</h1><p>${t("اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.","Choose a secure password to access your projects and assigned work.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t("دعوة DARC الرسمية","DARC INVITE")}</p><h2>${t("تفعيل الحساب","Activate account")}</h2><p class="intro">${t("يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.","Your password must be at least 10 characters with numbers and symbols.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${g(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="activation-form">
              <input type="hidden" name="token" value="${v(e)}" />
              <div class="field">
                <label for="act-pass">${h("password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${P("act")}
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
              ${n?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${g("alert",15)}<span>${v(n)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit">${g("shield",16)} ${t("تفعيل الحساب والدخول","Activate and sign in")}</button>
            </form>
            <div class="login-demo">${g("lock",16)}<span>${t("جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.","Your session is encrypted and your password is never stored in plain text.")}</span></div>
          </div>
        </section>
      </div>
    </div>`,R(),z("activation-form","password","passwordConfirm","act",'#activation-form button[type="submit"]')}function B(e,n=""){M(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",i.lang==="en"),document.documentElement.lang=i.lang,document.documentElement.dir=i.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=i.theme||"light";const a=typeof e=="string"&&/^[a-zA-Z0-9_-]{24,128}$/.test(e.trim())?e.trim():null,s=!a&&!n?t("رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.","Invalid or missing password reset link. Please request a new link."):"";document.getElementById("app").innerHTML=`
    <div class="login-shell ${i.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${j()}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("استعادة كلمة المرور","Password Recovery")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h1>${t("اختر كلمة مرور جديدة لحسابك.","Choose a new password for your account.")}</h1><p>${t("كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.","Password should be strong and unique.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${t("كلمة مرور جديدة","New Password")}</h2><p class="intro">${t("أدخل كلمة المرور الجديدة وقم بتأكيدها.","Enter and confirm your new password.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${g(i.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${i.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${v(a||"")}" />
              <div class="field">
                <label for="rst-pass">${t("كلمة المرور الجديدة","New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${P("rst")}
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
              ${n||s?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${g("alert",15)}<span>${v(n||s)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit" ${a?"":"disabled"}>${t("حفظ وتسجيل الدخول","Save and login")}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`,R(),z("reset-form","newPassword","newPasswordConfirm","rst",'#reset-form button[type="submit"]'),document.getElementById("reset-form")?.addEventListener("submit",async r=>{r.preventDefault();const f=new FormData(r.currentTarget),w=f.get("newPassword");if(w!==f.get("newPasswordConfirm")){B(e,t("كلمتا المرور غير متطابقتين.","Passwords do not match."));return}const l=r.currentTarget.querySelector('button[type="submit"]');l.disabled=!0;try{await D("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:e,newPassword:w})}),window.history.replaceState({},"",window.location.pathname),O(),await I(),C()}catch(c){B(e,c.message)}})}function se(e){const n=e.status==="pending",a=`
    <form id="force-password-form" data-user-id="${e.id}" data-is-pending="${n}">
      <div class="field">
        <label for="force-pass-input">${n?t("كلمة المرور للبدء","Initial password"):t("كلمة المرور الجديدة","New password")}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${P("force")}
        ${e.email?n?"":`<small class="field-hint" style="margin-top:6px;display:block;">${t("سيتم طرد المستخدم من جميع أجهزته فوراً.","The user will be signed out of all devices immediately.")}</small>`:`<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${g("alert",12)} ${t("تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.","Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.")}</small>`}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${h("cancel")}</button>
        <button type="submit" class="btn btn-primary">${n?t("تفعيل الحساب","Activate account"):t("حفظ وتغيير","Save and change")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=K(n?t("تفعيل الحساب يدوياً","Activate account manually"):t("تغيير كلمة المرور إجبارياً","Force change password"),n?t(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${v(e.name)}.`,`Set an initial password to activate ${v(e.name)}'s account.`):t(`تعيين كلمة مرور جديدة لحساب ${v(e.name)}`,`Set a new password for ${v(e.name)}`),a,"force-password"),R(),z("force-password-form","newPassword",null,"force",'#force-password-form button[type="submit"]')}export{B as a,oe as i,se as n,re as r,ce as t};
