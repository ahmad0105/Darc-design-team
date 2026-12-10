import{t as ie}from"./rolldown-runtime-BQ-_32WO.js";import{At as m,Lt as le,Qt as h,Yt as U,_ as T,a as Y,an as de,bt as w,c as ce,et as E,g as Z,gt as n,in as J,m as pe,nn as K,nt as L,qt as X,r as S,rn as ue,s as ae,sn as o,u as ee}from"./core-dragdrop-L5ePMZaR.js";var $e=ie({isPasskeySupported:()=>O,loginWithPasskey:()=>V,registerAdminPasskey:()=>ge});function O(){return typeof window<"u"&&typeof window.PublicKeyCredential<"u"&&typeof navigator<"u"&&!!navigator.credentials&&typeof navigator.credentials.create=="function"&&typeof navigator.credentials.get=="function"}function H(e){const t=String(e).replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(String(e).length/4)*4,"="),a=atob(t),i=new Uint8Array(a.length);for(let s=0;s<a.length;s++)i[s]=a.charCodeAt(s);return i.buffer}function $(e){if(!e)return"";const t=new Uint8Array(e);let a="";for(let i=0;i<t.byteLength;i++)a+=String.fromCharCode(t[i]);return btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}async function ge(e="Apple Passkey"){if(!O())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const t=await S("/api/auth/passkeys/register/options",{method:"POST",body:"{}"}),a={...t,challenge:H(t.challenge),user:{...t.user,id:H(t.user.id)},excludeCredentials:Array.isArray(t.excludeCredentials)?t.excludeCredentials.map(d=>({...d,id:H(d.id)})):[]},i=await navigator.credentials.create({publicKey:a});if(!i)throw new Error("تم إلغاء إنشاء مفتاح المرور.");const s={id:i.id,rawId:$(i.rawId),type:i.type,authenticatorAttachment:i.authenticatorAttachment||void 0,clientExtensionResults:typeof i.getClientExtensionResults=="function"?i.getClientExtensionResults():{},response:{attestationObject:$(i.response.attestationObject),clientDataJSON:$(i.response.clientDataJSON),transports:typeof i.response.getTransports=="function"?i.response.getTransports():["internal"]}};return await S("/api/auth/passkeys/register/verify",{method:"POST",body:JSON.stringify({credential:s,name:e})})}async function V(e=""){if(!O())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const t=await S("/api/auth/passkey/login/options",{method:"POST",body:JSON.stringify({email:e||void 0})}),a={...t,challenge:H(t.challenge),allowCredentials:Array.isArray(t.allowCredentials)?t.allowCredentials.map(d=>({...d,id:H(d.id)})):void 0},i=await navigator.credentials.get({publicKey:a});if(!i)throw new Error("تم إلغاء التحقق بمفتاح المرور.");const s={id:i.id,rawId:$(i.rawId),type:i.type,authenticatorAttachment:i.authenticatorAttachment||void 0,clientExtensionResults:typeof i.getClientExtensionResults=="function"?i.getClientExtensionResults():{},response:{authenticatorData:$(i.response.authenticatorData),clientDataJSON:$(i.response.clientDataJSON),signature:$(i.response.signature),userHandle:i.response.userHandle?$(i.response.userHandle):null}};return await S("/api/auth/passkey/login/verify",{method:"POST",body:JSON.stringify({credential:s,theme:o.theme,lang:o.lang})})}var Se=ie({AUTH_VERSION:()=>me,calculatePasswordStrength:()=>re,cleanupTurnstile:()=>D,getActiveTurnstileSiteKey:()=>oe,initTurnstile:()=>j,loadTurnstileScript:()=>se,openForcePasswordModal:()=>ve,renderActivation:()=>he,renderLogin:()=>be,renderResetPassword:()=>W,renderStrengthMeterHtml:()=>z});function Q(){let e="/company-logo.png";if(typeof localStorage<"u")try{const t=localStorage.getItem("darc_company_logo");le(t)&&(e=t)}catch{}return e}var me="6.9.1",fe="0x4AAAAAAFr3zLr2zpRS2ah4",ye="1x00000000000000000000AA";function oe(){if(typeof window<"u"){const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1"||e.endsWith(".local"))return ye}return fe}var f=null,R=null,v=null,P=!1,A=null,M=null,_=!1;function se(){return typeof window>"u"||window.turnstile?Promise.resolve():R||(R=new Promise(e=>{if(window.onloadTurnstileCallback=()=>{e()},document.getElementById("cf-turnstile-script")){window.turnstile&&e();return}const t=document.createElement("script");t.id="cf-turnstile-script",t.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback",t.async=!0,t.defer=!0,t.onerror=()=>{console.warn("[Turnstile] Script failed to load, fallback mode enabled"),e()},document.body.appendChild(t)}),R)}function D(){if(!(typeof window>"u")){if(v=null,A&&(clearTimeout(A),A=null),window.turnstile&&f!==null){try{window.turnstile.remove(f)}catch{}f=null}try{const e=document.getElementById("turnstile-container");e&&(e.innerHTML=""),document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(a=>{try{a.remove()}catch{}});const t=document.getElementById("cf-turnstile-script");t&&t.remove(),R=null}catch{}}}async function j(){if(!(typeof window>"u")&&document.getElementById("turnstile-container")&&!P){P=!0;try{if(window.turnstile||await se(),!window.turnstile){P=!1;return}const e=document.getElementById("turnstile-container");if(!e){P=!1;return}if(f!==null){try{window.turnstile.remove(f)}catch{}f=null}v=null,f=window.turnstile.render(e,{sitekey:oe(),theme:o.theme==="dark"?"dark":"light",language:o.lang==="ar"?"ar":"en",appearance:"always",callback:t=>{te(t),A&&clearTimeout(A),A=setTimeout(()=>{if(window.turnstile&&f!==null&&!_)try{window.turnstile.reset(f)}catch{}},24e4)},"error-callback":t=>{console.warn("[Turnstile] Handshake notice (shielded):",t),te("fallback_client")},"expired-callback":()=>{if(v=null,window.turnstile&&f!==null)try{window.turnstile.reset(f)}catch{}}})}catch(e){console.warn("[Turnstile] Init notice:",e),v="fallback_client"}finally{P=!1}}}var N=[];function te(e){if(v=e,N.length>0){const t=N.slice();N=[],t.forEach(a=>a(e))}}typeof window<"u"&&(window.__darcInitTurnstile=j,window.cleanupTurnstile=D);async function we(){if(typeof window>"u")return"fallback_client";if(!window.turnstile||f===null)try{await j()}catch{}if(v)return v;if(f!==null&&window.turnstile)try{const e=window.turnstile.getResponse(f);if(e)return v=e,e}catch{}return new Promise(e=>{let t=!1;const a=d=>{t||(t=!0,clearTimeout(i),clearInterval(s),e(d||"fallback_client"))};N.push(a);const i=setTimeout(()=>{a(v||"fallback_client")},3500),s=setInterval(()=>{if(t){clearInterval(s);return}if(f!==null&&window.turnstile)try{const d=window.turnstile.getResponse(f);d&&a(d)}catch{}},50)})}function re(e){const t=String(e||"");if(!t)return{score:0,label:"",percent:0,color:"var(--line)"};let a=0;return t.length>=10&&(a+=1),/[a-z]/.test(t)&&/[A-Z]/.test(t)&&(a+=1),/\d/.test(t)&&(a+=1),/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(t)&&(a+=1),a===1?{score:1,label:o.lang==="ar"?"ضعيفة جداً":"Very weak",percent:25,color:"var(--red)"}:a===2?{score:2,label:o.lang==="ar"?"متوسطة":"Fair",percent:50,color:"var(--amber)"}:a===3?{score:3,label:o.lang==="ar"?"جيدة":"Good",percent:75,color:"var(--blue)"}:{score:4,label:o.lang==="ar"?"قوية وممتازة":"Strong & Secure",percent:100,color:"var(--mint-strong)"}}function z(e="strength"){return`
    <div id="${e}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${e}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${e}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${o.lang==="ar"?"10 أحرف + أرقام ورموز":"10+ chars, mixed, digits & symbols"}</span>
      </div>
    </div>
  `}function G(e,t,a,i,s){const d=document.getElementById(e);if(!d)return;const b=d.querySelector(`input[name="${t}"]`),l=d.querySelector(`input[name="${a}"]`),p=d.querySelector(s||'button[type="submit"]'),y=document.getElementById(`${i}-meter-wrap`),c=document.getElementById(`${i}-meter-bar`),k=document.getElementById(`${i}-meter-label`),g=document.getElementById(`${i}-match-indicator`);function B(){const C=b?b.value:"",I=l?l.value:"";if(C&&y&&c&&k){y.style.display="flex";const r=re(C);c.style.width=`${r.percent}%`,c.style.background=r.color,k.textContent=r.label,k.style.color=r.color}else y&&(y.style.display="none");l&&g&&(I?C===I?(g.style.display="block",g.style.color="var(--mint-strong)",g.textContent=o.lang==="ar"?"كلمتا المرور متطابقتان":"Passwords match",p&&(p.disabled=!1)):(g.style.display="block",g.style.color="var(--red)",g.textContent=o.lang==="ar"?"كلمتا المرور غير متطابقتين":"Passwords do not match",p&&(p.disabled=!0)):(g.style.display="none",p&&(p.disabled=!1)))}b?.addEventListener("input",B),l?.addEventListener("input",B)}function q(){document.querySelectorAll('[data-action="toggle-password-visibility"]').forEach(e=>{e.onclick=t=>{t.preventDefault();const a=e.getAttribute("data-target"),i=a?document.getElementById(a):e.parentElement.querySelector("input");if(!i)return;const s=i.type==="password";i.type=s?"text":"password",e.style.color=s?"var(--teal)":"var(--ink-soft)";const d=s?o.lang==="ar"?"إخفاء كلمة المرور":"Hide password":o.lang==="ar"?"إظهار كلمة المرور":"Show password";e.setAttribute("aria-label",d),e.setAttribute("title",d),s?e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';try{i.focus()}catch{}}}),document.querySelectorAll('input[type="password"]').forEach(e=>{const t=a=>{const i=a.getModifierState&&a.getModifierState("CapsLock");let s=e.parentElement.parentElement.querySelector(".capslock-warning");i?s||(s=document.createElement("div"),s.className="capslock-warning",s.style.fontSize="11px",s.style.color="var(--amber)",s.style.marginTop="4px",s.style.display="flex",s.style.alignItems="center",s.style.gap="4px",s.innerHTML=`<span class="ui-inline-icon icon-warning">${m("alert",13)}</span> <span>${o.lang==="ar"?"زر الحروف الكبيرة (Caps Lock) مفعّل":"Caps Lock is active"}</span>`,e.parentElement.parentElement.appendChild(s)):s&&s.remove()};e.addEventListener("keydown",t),e.addEventListener("keyup",t)})}function ne(e,t=60){if(!e)return;e.disabled=!0;let a=t;const i=e.innerHTML,s=setInterval(()=>{if(!e.isConnected){clearInterval(s);return}a--,e.innerHTML=`<span>${o.lang==="ar"?`يرجى الانتظار (${a} ثانية)...`:`Please wait (${a}s)...`}</span>`,a<=0&&(clearInterval(s),e.disabled=!1,e.innerHTML=i)},1e3)}function be(e="",t="login",a=!1){o.view="login",K();try{pe("auth.view",`عرض شاشة الدخول (${t})`),typeof Z=="function"&&Z(!1)}catch{}if(typeof window<"u"){const l=t==="forgot"?"#forgot":"#login";window.location.hash!==l&&(window.history&&window.history.replaceState?window.history.replaceState(null,"",l):window.location.hash=l)}document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",o.lang==="en"),document.documentElement.lang=o.lang,document.documentElement.dir=o.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=o.theme||"light";let i="";const s=e?`<div class="login-demo" style="border-color:${a?"#cce3e0":"var(--red-soft)"};background:${a?"#f0f9f7":"var(--red-soft)"};color:${a?"var(--teal)":"var(--red)"};margin-top:0;margin-bottom:15px">${m(a?"check":"alert",15)}<span>${w(e)}</span></div>`:"",d=(typeof localStorage<"u"?localStorage.getItem("darc_last_email"):"")||"";t==="login"?i=`
      <form id="login-form">
        <div class="field">
          <label for="login-email">${h("emailAddress")}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${w(d)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${h("password")}</label>
            <button type="button" class="btn-link" data-action="goto-forgot" style="font-size:12px;color:var(--blue);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${n("نسيت كلمة المرور؟","Forgot password?")}</button>
          </div>
          <div style="position:relative;display:flex;align-items:center;">
            <input id="login-password" name="password" type="password" autocomplete="current-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
            <button type="button" data-action="toggle-password-visibility" data-target="login-password" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;margin:4px 0 16px;font-size:12px;">
          <label style="display:flex;align-items:center;gap:7px;cursor:pointer;color:var(--ink-soft);user-select:none;">
            <input type="checkbox" id="remember-email-check" ${d?"checked":""} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${n("تذكر بريدي الإلكتروني على هذا الجهاز","Remember my email on this device")}</span>
          </label>
        </div>
        <div id="login-error-container">${s}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${m(o.lang==="ar"?"arrowLeft":"arrowRight",16)} ${h("login")}</button>
        ${O()?`
        <button type="button" id="passkey-login-btn" class="btn btn-soft btn-block" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);">
          ${m("lock",15)}
          <span>${n("الدخول باستخدام Apple Passkey / البصمة","Sign in with Apple Passkey")}</span>
        </button>`:""}
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${m("sparkles",15)}</span>
            <span>${n("بيئة العرض التجريبي (Demo Showcase)","Live Demo Showcase")}</span>
          </div>
          <span style="font-size:10px;background:rgba(20,184,166,0.18);color:var(--teal, #0d6269);padding:2px 8px;border-radius:12px;font-weight:700;">
            ${n("حساب تجريبي Demo","Demo Account")}
          </span>
        </div>
        <div style="font-size:11px;color:var(--ink-soft);display:flex;flex-direction:column;gap:3px;font-family:var(--font-mono, monospace);">
          <div><strong>${n("البريد:","Email:")}</strong> <code>demo@darc-design.bond</code></div>
          <div><strong>${n("كلمة المرور:","Password:")}</strong> <code>demo123456</code></div>
        </div>
        <button type="button" class="btn btn-sm btn-soft" data-action="quick-fill-login" data-email="demo@darc-design.bond" data-pass="demo123456" data-autosubmit="true" style="width:100%;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:6px;padding:8px 12px;border-radius:6px;cursor:pointer;">
          <span>${m("zap",14)}</span>
          <span>${n("تعبئة تلقائية ودخول فوري","Auto-fill & Sign In")}</span>
        </button>
      </div>
    `:t==="forgot"&&(i=`
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${h("emailAddress")}</label><input id="forgot-email" name="email" type="email" placeholder="name@darc.com" value="${w(d)}" required /></div>
        ${s}
        <button class="btn btn-primary btn-block" type="submit">${n("إرسال رابط الاستعادة","Send reset link")}</button>
        <div style="text-align:center;margin-top:15px"><button type="button" class="btn-link" data-action="goto-login" style="font-size:13px;color:var(--ink-soft);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${n("العودة لتسجيل الدخول","Back to login")}</button></div>
      </form>
    `),document.getElementById("app").innerHTML=`
    <div class="login-shell ${o.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup">
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${w(Q())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span>
            <div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${n("مساحة تشغيل المشاريع","Project operations workspace")}</div></div>
          </div>
          <div class="login-art-content">
            <p class="eyebrow">${n("وضوح · مسؤولية · إنجاز","CLARITY · OWNERSHIP · DELIVERY")}</p>
            <h1>${n("كل مشروع واضح. كل خطوة محسوبة.","Every project clear. Every move accounted for.")}</h1>
            <p>${n("لوحة هادئة لإدارة التصميم والتنفيذ، تجمع فريق DARC حول أحدث قرار وأهم موعد.","A calm operating layer for design and delivery, bringing the DARC team around the latest decision and the next important deadline.")}</p>
          </div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t==="login"?n("مرحبًا بعودتك","WELCOME BACK"):n("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${t==="login"?h("login"):n("نسيت كلمة المرور","Forgot Password")}</h2><p class="intro">${t==="login"?h("loginIntro"):n("أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.","Enter your email to receive a reset link.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${o.theme==="dark"?"الوضع النهاري":"الوضع الليلي"}" aria-label="${o.theme==="dark"?n("التبديل إلى الوضع النهاري","Switch to light theme"):n("التبديل إلى الوضع الليلي","Switch to dark theme")}">${m(o.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${o.lang==="ar"?"Switch interface language to English":"التحويل إلى اللغة العربية"}">${o.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            ${i}
          </div>
        </section>
      </div>
    </div>`,q();const b=(l,p=!1)=>{const y=document.getElementById("login-error-container");y?y.innerHTML=l?`
        <div class="login-demo" style="border-color:${p?"rgba(16,185,129,0.3)":"rgba(239,68,68,0.3)"};background:${p?"var(--mint)":"rgba(239,68,68,0.08)"};color:${p?"var(--mint-strong)":"var(--red)"};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${m(p?"check":"alert",16)}
          <span>${w(l)}</span>
        </div>`:"":l&&de(l,!p)};document.getElementById("login-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),_)return;const p=new FormData(l.currentTarget),y=String(p.get("email")||"").trim(),c=String(p.get("password")||""),k=document.getElementById("remember-email-check")?.checked,g=l.currentTarget.querySelector('button[type="submit"]'),B=`${m(o.lang==="ar"?"arrowLeft":"arrowRight",16)} ${h("login")}`;b(""),_=!0,g&&(g.disabled=!0,g.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${m("clock",15)} ${n("جاري التحقق وتسجيل الدخول...","Verifying & signing in...")}</span>`),M&&M.abort(),M=new AbortController;const C=y.trim().toLowerCase()==="demo@darc-design.bond"||y.trim().toLowerCase()==="demo@darc.local";let I="bypass_dev";C||(I=await we());try{let r=await S("/api/auth/login",{method:"POST",signal:M.signal,body:JSON.stringify({email:y,password:c,turnstileToken:I,theme:o.theme,lang:o.lang})});if(r?.requiresPasskey2fa&&(g&&(g.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${m("lock",15)} ${n("يرجى التأكيد عبر Apple Passkey...","Confirm with Apple Passkey...")}</span>`),r=await V(r.email||y)),_=!1,D(),typeof localStorage<"u"&&(k?localStorage.setItem("darc_last_email",y):localStorage.removeItem("darc_last_email")),U(!0),X({theme:o.theme,lang:o.lang}),o.view="dashboard",r?.bootstrap){o.data=r.bootstrap,ee(r.bootstrap),L(),T(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),E(!0).catch(()=>{});return}const u=ce();if(u&&u.user&&(u.user.id===r?.user?.id||r?.user?.email===u.user?.email)){u.user=r.user||u.user,o.data=u,L(),T(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),E(!0).catch(()=>{});return}if(u)try{await ae()}catch{}Y(),J(),await E(),L(),T(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(r){if(_=!1,console.error("Login Error:",r),typeof window<"u"&&window.turnstile&&f!==null)try{window.turnstile.reset(f)}catch{}g&&(g.disabled=!1,g.innerHTML=B);let u=r.message;if(typeof navigator<"u"&&!navigator.onLine)u=n("لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.","No internet connection. Please check your network and try again.");else if(r.code==="TURNSTILE_CHALLENGE_REQUIRED"||r.message&&(r.message.includes("متكررة")||r.message.includes("TURNSTILE_CHALLENGE_REQUIRED")||r.message.includes("أوقف مانع الإعلانات"))){u=n("يلزم إتمام التحقق الأمني للمتابعة (أوقف مانع الإعلانات إن وُجد).","Security check required to proceed (disable ad-blocker if active).");const x=Number(r.retryAfter)||30,F=document.querySelector('#login-form button[type="submit"]');F&&x>0&&ne(F,x)}else if(r.message&&(r.message.includes("Turnstile")||r.message.includes("التحقق الأمني")))u=n("فشل التحقق الأمني التلقائي (Cloudflare Turnstile). يرجى تحديث الصفحة والمحاولة مجدداً.","Security check (Turnstile) failed. Please refresh the page and try again.");else if(r.message&&(r.message.includes("429")||r.message.includes("كثيرة")||r.message.includes("rate")))u=n("تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.","Too many login attempts. For security, please wait one minute before trying again."),ne(document.querySelector('#login-form button[type="submit"]'),60);else if(r.message&&(r.message.includes("401")||r.message.includes("غير صحيحة")||r.message.includes("credentials"))){u=n("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.","Incorrect email or password. Please verify your credentials and try again.");const x=document.getElementById("login-password");if(x){x.value="";try{x.focus()}catch{}}}else r.message&&(r.message.includes("مفعل")||r.message.includes("موقوف")||r.message.includes("inactive"))?u=n("حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.","This account is suspended or inactive. Please contact your system administrator."):(!u||u.includes("Failed to fetch")||u.includes("NetworkError")||u.includes("Network request failed"))&&(u=n("تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.","Could not reach the authentication server. Please check your connection and try again."));b(u)}}),document.getElementById("passkey-login-btn")?.addEventListener("click",async()=>{const l=document.getElementById("passkey-login-btn"),p=String(document.getElementById("login-email")?.value||"").trim(),y=l?.innerHTML||"";b(""),l&&(l.disabled=!0,l.innerHTML=`<span>${n("جاري التحقق عبر Apple Passkey...","Verifying Apple Passkey...")}</span>`);try{const c=await V(p);if(D(),U(!0),X({theme:o.theme,lang:o.lang}),o.view="dashboard",c?.bootstrap){o.data=c.bootstrap,ee(c.bootstrap),L(),T(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),E(!0).catch(()=>{});return}Y(),J(),await E(),L(),T(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(c){l&&(l.disabled=!1,l.innerHTML=y),b(c?.message||n("فشل تسجيل الدخول عبر Apple Passkey.","Apple Passkey sign-in failed."))}}),document.getElementById("forgot-form")?.addEventListener("submit",async l=>{l.preventDefault();const p=new FormData(l.currentTarget),y=String(p.get("email")||"").trim(),c=l.currentTarget.querySelector('button[type="submit"]'),k=c?c.innerHTML:"";c&&(c.disabled=!0,c.innerHTML=`<span>${n("جاري إرسال الرابط...","Sending reset link...")}</span>`);try{await S("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email:y})}),c&&(c.disabled=!1,c.innerHTML=k),b(n("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح","Password reset link sent to your email successfully"),!0)}catch(g){c&&(c.disabled=!1,c.innerHTML=k),b(g.message)}}),t==="login"?j():D()}function he(e,t=""){K(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",o.lang==="en"),document.documentElement.lang=o.lang,document.documentElement.dir=o.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=o.theme||"light",document.getElementById("app").innerHTML=`
    <div class="login-shell ${o.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${w(Q())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${n("تفعيل حساب الفريق","Team account activation")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${n("خطوة واحدة للبدء","ONE STEP TO START")}</p><h1>${n("أكمل حسابك وانضم إلى مساحة العمل.","Finish your account and join the workspace.")}</h1><p>${n("اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.","Choose a secure password to access your projects and assigned work.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${n("دعوة DARC الرسمية","DARC INVITE")}</p><h2>${n("تفعيل الحساب","Activate account")}</h2><p class="intro">${n("يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.","Your password must be at least 10 characters with numbers and symbols.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${m(o.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${o.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="activation-form">
              <input type="hidden" name="token" value="${w(e)}" />
              <div class="field">
                <label for="act-pass">${h("password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${z("act")}
              </div>
              <div class="field">
                <label for="act-pass-confirm">${n("تأكيد كلمة المرور","Confirm password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass-confirm" name="passwordConfirm" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="act-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${t?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${m("alert",15)}<span>${w(t)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit">${m("shield",16)} ${n("تفعيل الحساب والدخول","Activate and sign in")}</button>
            </form>
            <div class="login-demo">${m("lock",16)}<span>${n("جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.","Your session is encrypted and your password is never stored in plain text.")}</span></div>
          </div>
        </section>
      </div>
    </div>`,q(),G("activation-form","password","passwordConfirm","act",'#activation-form button[type="submit"]')}function W(e,t=""){K(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",o.lang==="en"),document.documentElement.lang=o.lang,document.documentElement.dir=o.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=o.theme||"light";const a=typeof e=="string"&&/^[a-zA-Z0-9_-]{24,128}$/.test(e.trim())?e.trim():null,i=!a&&!t?n("رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.","Invalid or missing password reset link. Please request a new link."):"";document.getElementById("app").innerHTML=`
    <div class="login-shell ${o.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${w(Q())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${n("استعادة كلمة المرور","Password Recovery")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${n("استعادة الحساب","ACCOUNT RECOVERY")}</p><h1>${n("اختر كلمة مرور جديدة لحسابك.","Choose a new password for your account.")}</h1><p>${n("كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.","Password should be strong and unique.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${n("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${n("كلمة مرور جديدة","New Password")}</h2><p class="intro">${n("أدخل كلمة المرور الجديدة وقم بتأكيدها.","Enter and confirm your new password.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${m(o.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${o.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${w(a||"")}" />
              <div class="field">
                <label for="rst-pass">${n("كلمة المرور الجديدة","New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${z("rst")}
              </div>
              <div class="field">
                <label for="rst-pass-confirm">${n("تأكيد كلمة المرور الجديدة","Confirm New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass-confirm" name="newPasswordConfirm" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${a?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="rst-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${t||i?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${m("alert",15)}<span>${w(t||i)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit" ${a?"":"disabled"}>${n("حفظ وتسجيل الدخول","Save and login")}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`,q(),G("reset-form","newPassword","newPasswordConfirm","rst",'#reset-form button[type="submit"]'),document.getElementById("reset-form")?.addEventListener("submit",async s=>{s.preventDefault();const d=new FormData(s.currentTarget),b=d.get("newPassword");if(b!==d.get("newPasswordConfirm")){W(e,n("كلمتا المرور غير متطابقتين.","Passwords do not match."));return}const l=s.currentTarget.querySelector('button[type="submit"]');l.disabled=!0;try{await S("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:a||e,newPassword:b})});try{await ae()}catch{}Y(),U(!0),window.history.replaceState({},"",window.location.pathname),J(),await E(),L(),T(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch(p){W(e,p.message)}})}function ve(e){const t=e.status==="pending",a=`
    <form id="force-password-form" data-user-id="${w(e.id)}" data-is-pending="${t}">
      <div class="field">
        <label for="force-pass-input">${t?n("كلمة المرور للبدء","Initial password"):n("كلمة المرور الجديدة","New password")}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${n("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${z("force")}
        ${e.email?t?"":`<small class="field-hint" style="margin-top:6px;display:block;">${n("سيتم طرد المستخدم من جميع أجهزته فوراً.","The user will be signed out of all devices immediately.")}</small>`:`<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${m("alert",12)} ${n("تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.","Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.")}</small>`}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${h("cancel")}</button>
        <button type="submit" class="btn btn-primary">${t?n("تفعيل الحساب","Activate account"):n("حفظ وتغيير","Save and change")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=ue(t?n("تفعيل الحساب يدوياً","Activate account manually"):n("تغيير كلمة المرور إجبارياً","Force change password"),t?n(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${w(e.name)}.`,`Set an initial password to activate ${w(e.name)}'s account.`):n(`تعيين كلمة مرور جديدة لحساب ${w(e.name)}`,`Set a new password for ${w(e.name)}`),a,"force-password"),q(),G("force-password-form","newPassword",null,"force",'#force-password-form button[type="submit"]')}export{W as a,be as i,ve as n,$e as o,he as r,Se as t};
