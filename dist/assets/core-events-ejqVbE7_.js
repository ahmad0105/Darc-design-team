const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/rolldown-runtime-BQ-_32WO.js"])))=>i.map(i=>d[i]);
import{t as Lt}from"./rolldown-runtime-BQ-_32WO.js";import{$ as Kt,$t as Ue,A as wn,Bt as xn,C as Et,D as $a,E as At,Et as Fa,F as Vt,G as qe,Gt as ia,H as kn,I as $n,It as _,Jt as ft,K as at,Kt as Wt,L as En,Lt as Sn,M as sa,N as In,Nt as He,O as Tn,Ot as vt,P as Yt,Pt as b,Q as Dt,Qt as An,Rt as oa,S as Pn,St as ra,T as _n,Tt as Bt,U as jn,Ut as da,V as Dn,Vt as Cn,Wt as W,X as Ln,Xt as K,Z as Bn,Zt as mt,_ as Oe,_t as Te,a as De,an as O,b as Re,c as qa,ct as ce,d as la,et as pe,fn as a,ft as me,g as Ea,gt as t,i as Sa,it as Ia,j as Nn,k as ye,l as ca,ln as gt,m as zn,mt as yt,nn as T,nt as te,o as Ta,on as pa,pt as A,r as S,rt as I,s as Ie,sn as bt,st as se,t as Mn,tn as ue,tt as ie,u as Ce,un as h,w as ee,x as We,xt as g,yt as $e,zt as Ge}from"./core-dragdrop-BMycKenn.js";function ua(){return typeof window<"u"&&typeof window.PublicKeyCredential<"u"&&typeof navigator<"u"&&!!navigator.credentials&&typeof navigator.credentials.create=="function"&&typeof navigator.credentials.get=="function"}function ot(e){const s=String(e).replace(/-/g,"+").replace(/_/g,"/").padEnd(Math.ceil(String(e).length/4)*4,"="),i=atob(s),c=new Uint8Array(i.length);for(let l=0;l<i.length;l++)c[l]=i.charCodeAt(l);return c.buffer}function je(e){if(!e)return"";const s=new Uint8Array(e);let i="";for(let c=0;c<s.byteLength;c++)i+=String.fromCharCode(s[c]);return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}async function Rn(e="Apple Passkey"){if(!ua())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const s=await S("/api/auth/passkeys/register/options",{method:"POST",body:"{}"}),i={...s,challenge:ot(s.challenge),user:{...s.user,id:ot(s.user.id)},excludeCredentials:Array.isArray(s.excludeCredentials)?s.excludeCredentials.map(p=>({...p,id:ot(p.id)})):[]},c=await navigator.credentials.create({publicKey:i});if(!c)throw new Error("تم إلغاء إنشاء مفتاح المرور.");const l={id:c.id,rawId:je(c.rawId),type:c.type,authenticatorAttachment:c.authenticatorAttachment||void 0,clientExtensionResults:typeof c.getClientExtensionResults=="function"?c.getClientExtensionResults():{},response:{attestationObject:je(c.response.attestationObject),clientDataJSON:je(c.response.clientDataJSON),transports:typeof c.response.getTransports=="function"?c.response.getTransports():["internal"]}};return await S("/api/auth/passkeys/register/verify",{method:"POST",body:JSON.stringify({credential:l,name:e})})}async function Aa(e=""){if(!ua())throw new Error("المتصفح الحالي لا يدعم Apple Passkeys / WebAuthn.");const s=await S("/api/auth/passkey/login/options",{method:"POST",body:JSON.stringify({email:e||void 0})}),i={...s,challenge:ot(s.challenge),allowCredentials:Array.isArray(s.allowCredentials)?s.allowCredentials.map(p=>({...p,id:ot(p.id)})):void 0},c=await navigator.credentials.get({publicKey:i});if(!c)throw new Error("تم إلغاء التحقق بمفتاح المرور.");const l={id:c.id,rawId:je(c.rawId),type:c.type,authenticatorAttachment:c.authenticatorAttachment||void 0,clientExtensionResults:typeof c.getClientExtensionResults=="function"?c.getClientExtensionResults():{},response:{authenticatorData:je(c.response.authenticatorData),clientDataJSON:je(c.response.clientDataJSON),signature:je(c.response.signature),userHandle:c.response.userHandle?je(c.response.userHandle):null}};return await S("/api/auth/passkey/login/verify",{method:"POST",body:JSON.stringify({credential:l,theme:a.theme,lang:a.lang})})}var li=Lt({AUTH_VERSION:()=>On,calculatePasswordStrength:()=>Ja,cleanupTurnstile:()=>rt,getActiveTurnstileSiteKey:()=>Ua,initTurnstile:()=>Nt,loadTurnstileScript:()=>Ha,openForcePasswordModal:()=>Ka,renderActivation:()=>wt,renderLogin:()=>ae,renderResetPassword:()=>Ze,renderStrengthMeterHtml:()=>zt});function fa(){let e="/company-logo.png";if(typeof localStorage<"u")try{const s=localStorage.getItem("darc_company_logo");Cn(s)&&(e=s)}catch{}return e}var On="6.9.1",Fn="0x4AAAAAAFr3zLr2zpRS2ah4",qn="1x00000000000000000000AA";function Ua(){if(typeof window<"u"){const e=window.location.hostname;if(e==="localhost"||e==="127.0.0.1"||e.endsWith(".local"))return qn}return Fn}var V=null,it=null,Se=null,nt=!1,Qe=null,St=null,st=!1;function Ha(){return typeof window>"u"||window.turnstile?Promise.resolve():it||(it=new Promise(e=>{if(window.onloadTurnstileCallback=()=>{e()},document.getElementById("cf-turnstile-script")){window.turnstile&&e();return}const s=document.createElement("script");s.id="cf-turnstile-script",s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onloadTurnstileCallback",s.async=!0,s.defer=!0,s.onerror=()=>{console.warn("[Turnstile] Script failed to load, fallback mode enabled"),e()},document.body.appendChild(s)}),it)}function rt(){if(!(typeof window>"u")){if(Se=null,Qe&&(clearTimeout(Qe),Qe=null),window.turnstile&&V!==null){try{window.turnstile.remove(V)}catch{}V=null}try{const e=document.getElementById("turnstile-container");e&&(e.innerHTML=""),document.querySelectorAll('iframe[src*="challenges.cloudflare.com"]').forEach(i=>{try{i.remove()}catch{}});const s=document.getElementById("cf-turnstile-script");s&&s.remove(),it=null}catch{}}}async function Nt(){if(!(typeof window>"u")&&document.getElementById("turnstile-container")&&!nt){nt=!0;try{if(window.turnstile||await Ha(),!window.turnstile){nt=!1;return}const e=document.getElementById("turnstile-container");if(!e){nt=!1;return}if(V!==null){try{window.turnstile.remove(V)}catch{}V=null}Se=null,V=window.turnstile.render(e,{sitekey:Ua(),theme:a.theme==="dark"?"dark":"light",language:a.lang==="ar"?"ar":"en",appearance:"always",callback:s=>{Pa(s),Qe&&clearTimeout(Qe),Qe=setTimeout(()=>{if(window.turnstile&&V!==null&&!st)try{window.turnstile.reset(V)}catch{}},24e4)},"error-callback":s=>{console.warn("[Turnstile] Handshake notice (shielded):",s),Pa("fallback_client")},"expired-callback":()=>{if(Se=null,window.turnstile&&V!==null)try{window.turnstile.reset(V)}catch{}}})}catch(e){console.warn("[Turnstile] Init notice:",e),Se="fallback_client"}finally{nt=!1}}}var Pt=[];function Pa(e){if(Se=e,Pt.length>0){const s=Pt.slice();Pt=[],s.forEach(i=>i(e))}}typeof window<"u"&&(window.__darcInitTurnstile=Nt,window.cleanupTurnstile=rt);async function Un(){if(typeof window>"u")return"fallback_client";if(!window.turnstile||V===null)try{await Nt()}catch{}if(Se)return Se;if(V!==null&&window.turnstile)try{const e=window.turnstile.getResponse(V);if(e)return Se=e,e}catch{}return new Promise(e=>{let s=!1;const i=p=>{s||(s=!0,clearTimeout(c),clearInterval(l),e(p||"fallback_client"))};Pt.push(i);const c=setTimeout(()=>{i(Se||"fallback_client")},3500),l=setInterval(()=>{if(s){clearInterval(l);return}if(V!==null&&window.turnstile)try{const p=window.turnstile.getResponse(V);p&&i(p)}catch{}},50)})}function Ja(e){const s=String(e||"");if(!s)return{score:0,label:"",percent:0,color:"var(--line)"};let i=0;return s.length>=10&&(i+=1),/[a-z]/.test(s)&&/[A-Z]/.test(s)&&(i+=1),/\d/.test(s)&&(i+=1),/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`§±]/.test(s)&&(i+=1),i===1?{score:1,label:a.lang==="ar"?"ضعيفة جداً":"Very weak",percent:25,color:"var(--red)"}:i===2?{score:2,label:a.lang==="ar"?"متوسطة":"Fair",percent:50,color:"var(--amber)"}:i===3?{score:3,label:a.lang==="ar"?"جيدة":"Good",percent:75,color:"var(--blue)"}:{score:4,label:a.lang==="ar"?"قوية وممتازة":"Strong & Secure",percent:100,color:"var(--mint-strong)"}}function zt(e="strength"){return`
    <div id="${e}-meter-wrap" style="margin-top:6px;display:none;flex-direction:column;gap:4px;">
      <div style="height:4px;width:100%;background:var(--line);border-radius:2px;overflow:hidden;display:flex;">
        <div id="${e}-meter-bar" style="height:100%;width:0%;transition:width 0.25s ease, background 0.25s ease;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
        <span id="${e}-meter-label" style="font-weight:600;"></span>
        <span style="color:var(--muted);">${a.lang==="ar"?"10 أحرف + أرقام ورموز":"10+ chars, mixed, digits & symbols"}</span>
      </div>
    </div>
  `}function ma(e,s,i,c,l){const p=document.getElementById(e);if(!p)return;const f=p.querySelector(`input[name="${s}"]`),r=p.querySelector(`input[name="${i}"]`),d=p.querySelector(l||'button[type="submit"]'),n=document.getElementById(`${c}-meter-wrap`),o=document.getElementById(`${c}-meter-bar`),u=document.getElementById(`${c}-meter-label`),m=document.getElementById(`${c}-match-indicator`);function y(){const v=f?f.value:"",w=r?r.value:"";if(v&&n&&o&&u){n.style.display="flex";const x=Ja(v);o.style.width=`${x.percent}%`,o.style.background=x.color,u.textContent=x.label,u.style.color=x.color}else n&&(n.style.display="none");r&&m&&(w?v===w?(m.style.display="block",m.style.color="var(--mint-strong)",m.textContent=a.lang==="ar"?"كلمتا المرور متطابقتان":"Passwords match",d&&(d.disabled=!1)):(m.style.display="block",m.style.color="var(--red)",m.textContent=a.lang==="ar"?"كلمتا المرور غير متطابقتين":"Passwords do not match",d&&(d.disabled=!0)):(m.style.display="none",d&&(d.disabled=!1)))}f?.addEventListener("input",y),r?.addEventListener("input",y)}function Mt(){document.querySelectorAll('[data-action="toggle-password-visibility"]').forEach(e=>{e.onclick=s=>{s.preventDefault();const i=e.getAttribute("data-target"),c=i?document.getElementById(i):e.parentElement.querySelector("input");if(!c)return;const l=c.type==="password";c.type=l?"text":"password",e.style.color=l?"var(--teal)":"var(--ink-soft)";const p=l?a.lang==="ar"?"إخفاء كلمة المرور":"Hide password":a.lang==="ar"?"إظهار كلمة المرور":"Show password";e.setAttribute("aria-label",p),e.setAttribute("title",p),l?e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':e.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';try{c.focus()}catch{}}}),document.querySelectorAll('input[type="password"]').forEach(e=>{const s=i=>{const c=i.getModifierState&&i.getModifierState("CapsLock");let l=e.parentElement.parentElement.querySelector(".capslock-warning");c?l||(l=document.createElement("div"),l.className="capslock-warning",l.style.fontSize="11px",l.style.color="var(--amber)",l.style.marginTop="4px",l.style.display="flex",l.style.alignItems="center",l.style.gap="4px",l.innerHTML=`<span class="ui-inline-icon icon-warning">${b("alert",13)}</span> <span>${a.lang==="ar"?"زر الحروف الكبيرة (Caps Lock) مفعّل":"Caps Lock is active"}</span>`,e.parentElement.parentElement.appendChild(l)):l&&l.remove()};e.addEventListener("keydown",s),e.addEventListener("keyup",s)})}function _a(e,s=60){if(!e)return;e.disabled=!0;let i=s;const c=e.innerHTML,l=setInterval(()=>{if(!e.isConnected){clearInterval(l);return}i--,e.innerHTML=`<span>${a.lang==="ar"?`يرجى الانتظار (${i} ثانية)...`:`Please wait (${i}s)...`}</span>`,i<=0&&(clearInterval(l),e.disabled=!1,e.innerHTML=c)},1e3)}function ae(e="",s="login",i=!1){a.view="login",pa();try{zn("auth.view",`عرض شاشة الدخول (${s})`),typeof Ea=="function"&&Ea(!1)}catch{}if(typeof window<"u"){const r=s==="forgot"?"#forgot":"#login";window.location.hash!==r&&(window.history&&window.history.replaceState?window.history.replaceState(null,"",r):window.location.hash=r)}document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",a.lang==="en"),document.documentElement.lang=a.lang,document.documentElement.dir=a.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=a.theme||"light";let c="";const l=e?`<div class="login-demo" style="border-color:${i?"#cce3e0":"var(--red-soft)"};background:${i?"#f0f9f7":"var(--red-soft)"};color:${i?"var(--teal)":"var(--red)"};margin-top:0;margin-bottom:15px">${b(i?"check":"alert",15)}<span>${g(e)}</span></div>`:"",p=(typeof localStorage<"u"?localStorage.getItem("darc_last_email"):"")||"";s==="login"?c=`
      <form id="login-form">
        <div class="field">
          <label for="login-email">${T("emailAddress")}</label>
          <input id="login-email" name="email" type="email" autocomplete="username" placeholder="name@darc.com" value="${g(p)}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label for="login-password">${T("password")}</label>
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
            <input type="checkbox" id="remember-email-check" ${p?"checked":""} style="cursor:pointer;accent-color:var(--teal);" />
            <span>${t("تذكر بريدي الإلكتروني على هذا الجهاز","Remember my email on this device")}</span>
          </label>
        </div>
        <div id="login-error-container">${l}</div>
        <div id="turnstile-container" style="margin-bottom:12px;min-height:0;display:flex;justify-content:center;"></div>
        <button class="btn btn-primary btn-block" type="submit">${b(a.lang==="ar"?"arrowLeft":"arrowRight",16)} ${T("login")}</button>
        ${ua()?`
        <button type="button" id="passkey-login-btn" class="btn btn-soft btn-block" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px;border:1px solid var(--line);">
          ${b("lock",15)}
          <span>${t("الدخول باستخدام Apple Passkey / البصمة","Sign in with Apple Passkey")}</span>
        </button>`:""}
      </form>
      <div class="demo-showcase-box" style="margin-top:20px;padding:14px 16px;border-radius:10px;background:var(--surface-soft, rgba(13,98,105,0.06));border:1px dashed rgba(20,184,166,0.4);display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:var(--brand-teal, #0d6269);">
            <span>${b("sparkles",15)}</span>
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
          <span>${b("zap",14)}</span>
          <span>${t("تعبئة تلقائية ودخول فوري","Auto-fill & Sign In")}</span>
        </button>
      </div>
    `:s==="forgot"&&(c=`
      <form id="forgot-form">
        <div class="field"><label for="forgot-email">${T("emailAddress")}</label><input id="forgot-email" name="email" type="email" placeholder="name@darc.com" value="${g(p)}" required /></div>
        ${l}
        <button class="btn btn-primary btn-block" type="submit">${t("إرسال رابط الاستعادة","Send reset link")}</button>
        <div style="text-align:center;margin-top:15px"><button type="button" class="btn-link" data-action="goto-login" style="font-size:13px;color:var(--ink-soft);background:none;border:none;padding:0;cursor:pointer;text-decoration:none;">${t("العودة لتسجيل الدخول","Back to login")}</button></div>
      </form>
    `),document.getElementById("app").innerHTML=`
    <div class="login-shell ${a.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup">
            <span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${g(fa())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span>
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
              <div><p class="eyebrow">${s==="login"?t("مرحبًا بعودتك","WELCOME BACK"):t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${s==="login"?T("login"):t("نسيت كلمة المرور","Forgot Password")}</h2><p class="intro">${s==="login"?T("loginIntro"):t("أدخل بريدك الإلكتروني لاستلام رابط استعادة كلمة المرور.","Enter your email to receive a reset link.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme" title="${a.theme==="dark"?"الوضع النهاري":"الوضع الليلي"}" aria-label="${a.theme==="dark"?t("التبديل إلى الوضع النهاري","Switch to light theme"):t("التبديل إلى الوضع الليلي","Switch to dark theme")}">${b(a.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang" aria-label="${a.lang==="ar"?"Switch interface language to English":"التحويل إلى اللغة العربية"}">${a.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            ${c}
          </div>
        </section>
      </div>
    </div>`,Mt();const f=(r,d=!1)=>{const n=document.getElementById("login-error-container");n?n.innerHTML=r?`
        <div class="login-demo" style="border-color:${d?"rgba(16,185,129,0.3)":"rgba(239,68,68,0.3)"};background:${d?"var(--mint)":"rgba(239,68,68,0.08)"};color:${d?"var(--mint-strong)":"var(--red)"};margin-top:0;margin-bottom:15px;padding:10px 14px;border-radius:8px;font-size:12.5px;display:flex;align-items:center;gap:8px;line-height:1.5;">
          ${b(d?"check":"alert",16)}
          <span>${g(r)}</span>
        </div>`:"":r&&h(r,!d)};document.getElementById("login-form")?.addEventListener("submit",async r=>{if(r.preventDefault(),st)return;const d=new FormData(r.currentTarget),n=String(d.get("email")||"").trim(),o=String(d.get("password")||""),u=document.getElementById("remember-email-check")?.checked,m=r.currentTarget.querySelector('button[type="submit"]'),y=`${b(a.lang==="ar"?"arrowLeft":"arrowRight",16)} ${T("login")}`;f(""),st=!0,m&&(m.disabled=!0,m.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${b("clock",15)} ${t("جاري التحقق وتسجيل الدخول...","Verifying & signing in...")}</span>`),St&&St.abort(),St=new AbortController;const v=n.trim().toLowerCase()==="demo@darc-design.bond"||n.trim().toLowerCase()==="demo@darc.local";let w="bypass_dev";v||(w=await Un());try{let x=await S("/api/auth/login",{method:"POST",signal:St.signal,body:JSON.stringify({email:n,password:o,turnstileToken:w,theme:a.theme,lang:a.lang})});if(x?.requiresPasskey2fa&&(m&&(m.innerHTML=`<span style="display:inline-flex;align-items:center;gap:6px;">${b("lock",15)} ${t("يرجى التأكيد عبر Apple Passkey...","Confirm with Apple Passkey...")}</span>`),x=await Aa(x.email||n)),st=!1,rt(),typeof localStorage<"u"&&(u?localStorage.setItem("darc_last_email",n):localStorage.removeItem("darc_last_email")),Ue(!0),mt({theme:a.theme,lang:a.lang}),a.view="dashboard",x?.bootstrap){a.data=x.bootstrap,Ce(x.bootstrap),te(),Oe(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),pe(!0).catch(()=>{});return}const E=qa();if(E&&E.user&&(E.user.id===x?.user?.id||x?.user?.email===E.user?.email)){E.user=x.user||E.user,a.data=E,te(),Oe(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),pe(!0).catch(()=>{});return}if(E)try{await Ie()}catch{}De(),gt(),await pe(),te(),Oe(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(x){if(st=!1,console.error("Login Error:",x),typeof window<"u"&&window.turnstile&&V!==null)try{window.turnstile.reset(V)}catch{}m&&(m.disabled=!1,m.innerHTML=y);let E=x.message;if(typeof navigator<"u"&&!navigator.onLine)E=t("لا يوجد اتصال بالإنترنت. يرجى التحقق من الشبكة وإعادة المحاولة.","No internet connection. Please check your network and try again.");else if(x.code==="TURNSTILE_CHALLENGE_REQUIRED"||x.message&&(x.message.includes("متكررة")||x.message.includes("TURNSTILE_CHALLENGE_REQUIRED")||x.message.includes("أوقف مانع الإعلانات"))){E=t("يلزم إتمام التحقق الأمني للمتابعة (أوقف مانع الإعلانات إن وُجد).","Security check required to proceed (disable ad-blocker if active).");const P=Number(x.retryAfter)||30,z=document.querySelector('#login-form button[type="submit"]');z&&P>0&&_a(z,P)}else if(x.message&&(x.message.includes("Turnstile")||x.message.includes("التحقق الأمني")))E=t("فشل التحقق الأمني التلقائي (Cloudflare Turnstile). يرجى تحديث الصفحة والمحاولة مجدداً.","Security check (Turnstile) failed. Please refresh the page and try again.");else if(x.message&&(x.message.includes("429")||x.message.includes("كثيرة")||x.message.includes("rate")))E=t("تم تجاوز عدد محاولات الدخول المسموحة لحماية الحساب. يرجى الانتظار دقيقة واحدة قبل المحاولة مجدداً.","Too many login attempts. For security, please wait one minute before trying again."),_a(document.querySelector('#login-form button[type="submit"]'),60);else if(x.message&&(x.message.includes("401")||x.message.includes("غير صحيحة")||x.message.includes("credentials"))){E=t("البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى التحقق من صحة المدخلات وإعادة المحاولة.","Incorrect email or password. Please verify your credentials and try again.");const P=document.getElementById("login-password");if(P){P.value="";try{P.focus()}catch{}}}else x.message&&(x.message.includes("مفعل")||x.message.includes("موقوف")||x.message.includes("inactive"))?E=t("حسابك معطل أو غير مفعل حالياً. يرجى التواصل مع مسؤول النظام لإعادة التفعيل.","This account is suspended or inactive. Please contact your system administrator."):(!E||E.includes("Failed to fetch")||E.includes("NetworkError")||E.includes("Network request failed"))&&(E=t("تعذر الاتصال بخادم تسجيل الدخول. يرجى التأكد من استقرار الإنترنت وإعادة المحاولة.","Could not reach the authentication server. Please check your connection and try again."));f(E)}}),document.getElementById("passkey-login-btn")?.addEventListener("click",async()=>{const r=document.getElementById("passkey-login-btn"),d=String(document.getElementById("login-email")?.value||"").trim(),n=r?.innerHTML||"";f(""),r&&(r.disabled=!0,r.innerHTML=`<span>${t("جاري التحقق عبر Apple Passkey...","Verifying Apple Passkey...")}</span>`);try{const o=await Aa(d);if(rt(),Ue(!0),mt({theme:a.theme,lang:a.lang}),a.view="dashboard",o?.bootstrap){a.data=o.bootstrap,Ce(o.bootstrap),te(),Oe(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad(),pe(!0).catch(()=>{});return}De(),gt(),await pe(),te(),Oe(),typeof window.startLiveSync=="function"&&window.startLiveSync(),typeof window._scheduleFeatureLoad=="function"&&window._scheduleFeatureLoad()}catch(o){r&&(r.disabled=!1,r.innerHTML=n),f(o?.message||t("فشل تسجيل الدخول عبر Apple Passkey.","Apple Passkey sign-in failed."))}}),document.getElementById("forgot-form")?.addEventListener("submit",async r=>{r.preventDefault();const d=new FormData(r.currentTarget),n=String(d.get("email")||"").trim(),o=r.currentTarget.querySelector('button[type="submit"]'),u=o?o.innerHTML:"";o&&(o.disabled=!0,o.innerHTML=`<span>${t("جاري إرسال الرابط...","Sending reset link...")}</span>`);try{await S("/api/auth/forgot-password",{method:"POST",body:JSON.stringify({email:n})}),o&&(o.disabled=!1,o.innerHTML=u),f(t("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح","Password reset link sent to your email successfully"),!0)}catch(m){o&&(o.disabled=!1,o.innerHTML=u),f(m.message)}}),s==="login"?Nt():rt()}function wt(e,s=""){pa(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",a.lang==="en"),document.documentElement.lang=a.lang,document.documentElement.dir=a.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=a.theme||"light",document.getElementById("app").innerHTML=`
    <div class="login-shell ${a.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${g(fa())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("تفعيل حساب الفريق","Team account activation")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${t("خطوة واحدة للبدء","ONE STEP TO START")}</p><h1>${t("أكمل حسابك وانضم إلى مساحة العمل.","Finish your account and join the workspace.")}</h1><p>${t("اختر كلمة مرور آمنة للوصول إلى المشاريع والمهام المسندة إليك.","Choose a secure password to access your projects and assigned work.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t("دعوة DARC الرسمية","DARC INVITE")}</p><h2>${t("تفعيل الحساب","Activate account")}</h2><p class="intro">${t("يجب أن تحتوي كلمة المرور على 10 أحرف على الأقل مع رموز وأرقام.","Your password must be at least 10 characters with numbers and symbols.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${b(a.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${a.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="activation-form">
              <input type="hidden" name="token" value="${g(e)}" />
              <div class="field">
                <label for="act-pass">${T("password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="act-pass" name="password" type="password" minlength="10" autocomplete="new-password" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required />
                  <button type="button" data-action="toggle-password-visibility" data-target="act-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${zt("act")}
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
              ${s?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${b("alert",15)}<span>${g(s)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit">${b("shield",16)} ${t("تفعيل الحساب والدخول","Activate and sign in")}</button>
            </form>
            <div class="login-demo">${b("lock",16)}<span>${t("جلسة الدخول مشفرة ولا يتم تخزين كلمة المرور بنص صريح أبداً.","Your session is encrypted and your password is never stored in plain text.")}</span></div>
          </div>
        </section>
      </div>
    </div>`,Mt(),ma("activation-form","password","passwordConfirm","act",'#activation-form button[type="submit"]')}function Ze(e,s=""){pa(),document.body.classList.remove("in-app"),document.body.classList.toggle("is-ltr",a.lang==="en"),document.documentElement.lang=a.lang,document.documentElement.dir=a.lang==="ar"?"rtl":"ltr",document.documentElement.dataset.theme=a.theme||"light";const i=typeof e=="string"&&/^[a-zA-Z0-9_-]{24,128}$/.test(e.trim())?e.trim():null,c=!i&&!s?t("رابط إعادة تعيين كلمة المرور غير صالح أو مفقود. يرجى طلب رابط جديد.","Invalid or missing password reset link. Please request a new link."):"";document.getElementById("app").innerHTML=`
    <div class="login-shell ${a.lang==="en"?"is-ltr":""}">
      <div class="login-wrap">
        <section class="login-art">
          <div class="login-geometry"></div>
          <div class="brand-lockup"><span class="brand-mark" style="padding:0;overflow:hidden;background:#0d6269;border:1px solid rgba(255,255,255,0.22);"><img src="${g(fa())}" alt="DARC Design Team" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.onerror=null;this.parentElement.innerHTML='<span style=\\'font-weight:900;font-size:22px;color:#fff;\\'>D</span>';" /></span><div><div class="brand-name">DARC Design Team</div><div class="brand-subtitle">${t("استعادة كلمة المرور","Password Recovery")}</div></div></div>
          <div class="login-art-content"><p class="eyebrow">${t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h1>${t("اختر كلمة مرور جديدة لحسابك.","Choose a new password for your account.")}</h1><p>${t("كلمة المرور يجب أن تكون قوية وغير مستخدمة من قبل.","Password should be strong and unique.")}</p></div>
          <div class="login-note">© 2026 DARC Design Team</div>
        </section>
        <section class="login-card">
          <div class="login-card-inner">
            <div class="page-head" style="align-items:flex-start;margin-bottom:0">
              <div><p class="eyebrow">${t("استعادة الحساب","ACCOUNT RECOVERY")}</p><h2>${t("كلمة مرور جديدة","New Password")}</h2><p class="intro">${t("أدخل كلمة المرور الجديدة وقم بتأكيدها.","Enter and confirm your new password.")}</p></div>
              <div style="display:flex;align-items:center;gap:6px;">
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-theme">${b(a.theme==="dark"?"sun":"moon",16)}</button>
                <button class="btn btn-ghost btn-sm" type="button" data-action="toggle-lang">${a.lang==="ar"?"EN":"عربي"}</button>
              </div>
            </div>
            <form id="reset-form">
              <input type="hidden" name="token" value="${g(i||"")}" />
              <div class="field">
                <label for="rst-pass">${t("كلمة المرور الجديدة","New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass" name="newPassword" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${i?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                ${zt("rst")}
              </div>
              <div class="field">
                <label for="rst-pass-confirm">${t("تأكيد كلمة المرور الجديدة","Confirm New Password")}</label>
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="rst-pass-confirm" name="newPasswordConfirm" type="password" minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" required ${i?"":"disabled"} />
                  <button type="button" data-action="toggle-password-visibility" data-target="rst-pass-confirm" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <div id="rst-match-indicator" style="font-size:11px;font-weight:600;margin-top:4px;display:none;"></div>
              </div>
              ${s||c?`<div class="login-demo" style="border-color:var(--red-soft);background:var(--red-soft);color:var(--red);margin-top:0;margin-bottom:15px">${b("alert",15)}<span>${g(s||c)}</span></div>`:""}
              <button class="btn btn-primary btn-block" type="submit" ${i?"":"disabled"}>${t("حفظ وتسجيل الدخول","Save and login")}</button>
            </form>
          </div>
        </section>
      </div>
    </div>`,Mt(),ma("reset-form","newPassword","newPasswordConfirm","rst",'#reset-form button[type="submit"]'),document.getElementById("reset-form")?.addEventListener("submit",async l=>{l.preventDefault();const p=new FormData(l.currentTarget),f=p.get("newPassword");if(f!==p.get("newPasswordConfirm")){Ze(e,t("كلمتا المرور غير متطابقتين.","Passwords do not match."));return}const r=l.currentTarget.querySelector('button[type="submit"]');r.disabled=!0;try{await S("/api/auth/reset-password",{method:"POST",body:JSON.stringify({token:i||e,newPassword:f})});try{await Ie()}catch{}De(),Ue(!0),window.history.replaceState({},"",window.location.pathname),gt(),await pe(),te(),Oe(),typeof window.startLiveSync=="function"&&window.startLiveSync()}catch(d){Ze(e,d.message)}})}function Ka(e){const s=e.status==="pending",i=`
    <form id="force-password-form" data-user-id="${g(e.id)}" data-is-pending="${s}">
      <div class="field">
        <label for="force-pass-input">${s?t("كلمة المرور للبدء","Initial password"):t("كلمة المرور الجديدة","New password")}</label>
        <div style="position:relative;display:flex;align-items:center;">
          <input id="force-pass-input" name="newPassword" type="password" required minlength="10" placeholder="••••••••••" style="width:100%;padding-inline-end:40px;" />
          <button type="button" data-action="toggle-password-visibility" data-target="force-pass-input" style="position:absolute;inset-inline-end:10px;background:none;border:none;color:var(--ink-soft);cursor:pointer;padding:4px;display:flex;align-items:center;justify-content:center;" title="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}" aria-label="${t("إظهار/إخفاء كلمة المرور","Show/Hide password")}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        ${zt("force")}
        ${e.email?s?"":`<small class="field-hint" style="margin-top:6px;display:block;">${t("سيتم طرد المستخدم من جميع أجهزته فوراً.","The user will be signed out of all devices immediately.")}</small>`:`<small class="field-hint" style="color:var(--red);margin-top:8px;display:flex;align-items:center;gap:4px;">${b("alert",12)} ${t("تنبيه: هذا الحساب لا يملك بريداً إلكترونياً، لذا لن يتمكن من تسجيل الدخول. يرجى إضافة بريد إلكتروني للحساب من واجهة التعديل.","Warning: This account has no email, so they will not be able to log in. Please add an email to the account first.")}</small>`}
      </div>
      <div class="form-actions" style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${T("cancel")}</button>
        <button type="submit" class="btn btn-primary">${s?t("تفعيل الحساب","Activate account"):t("حفظ وتغيير","Save and change")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=bt(s?t("تفعيل الحساب يدوياً","Activate account manually"):t("تغيير كلمة المرور إجبارياً","Force change password"),s?t(`قم بتعيين كلمة مرور مبدئية لتفعيل حساب ${g(e.name)}.`,`Set an initial password to activate ${g(e.name)}'s account.`):t(`تعيين كلمة مرور جديدة لحساب ${g(e.name)}`,`Set a new password for ${g(e.name)}`),i,"force-password"),Mt(),ma("force-password-form","newPassword",null,"force",'#force-password-form button[type="submit"]')}var ci=Lt({buildProjectMemberChipsHtml:()=>Gt,checkProjectCodeStatus:()=>Hn,exportPortfolioPDF:()=>sn,exportPortfolioXLS:()=>an,exportProjectPDF:()=>Qt,exportProjectXLS:()=>nn,exportXLS:()=>ra,getCompanyBranding:()=>vt,getDaysLeftBadge:()=>ga,getNextAvailableProjectCode:()=>Wa,getProjectTeam:()=>Jn,getProjectTeamData:()=>xt,openCloneModal:()=>tn,openProjectModal:()=>ht,projectCard:()=>Xa,renderAuditForProject:()=>Va,renderInPagePrintModal:()=>ya,renderProjectCardTeamAvatars:()=>Qa,renderProjectDetail:()=>Kn,renderProjectOverviewTab:()=>Za,renderProjectTeamAvatars:()=>Ya,renderProjectTimelineBar:()=>Ga,renderProjects:()=>en});function Va(e){const s=(a.data?.auditLogs||[]).filter(i=>i.details?.projectId===e||i.entityType==="project"&&i.entityId===e);return s.length?`<div class="audit-list">${s.map(i=>`<div class="audit-row"><span class="audit-dot"></span><div class="audit-copy"><strong>${g(i.user?t(i.user.name,i.user.nameEn||i.user.name):"DARC")} · ${g(i.action)}</strong><span>${g(i.entityType)} · ${Te(i.createdAt,!0)}</span></div></div>`).join("")}</div>`:`<div class="empty">${b("check",18)}<span>${t("لا توجد تغييرات مسجلة بعد.","No changes recorded yet.")}</span></div>`}function ga(e){if(!e)return"";const s=ia(e);if(!s||isNaN(s.getTime()))return"";const i=Math.ceil((s-new Date)/864e5);if(isNaN(i))return"";let c="var(--mint-strong)",l="var(--mint)",p="";return i<0?(c="var(--red)",l="var(--red-soft)",p=t(`متأخر ${Math.abs(i)} يوم`,`${Math.abs(i)}d overdue`)):i===0?(c="var(--red)",l="var(--red-soft)",p=t("يستحق اليوم","Due today")):i<=2?(c="var(--red)",l="var(--red-soft)",p=t(`باقي ${i} يوم`,`${i}d left`)):i<=7?(c="var(--amber)",l="var(--amber-soft)",p=t(`باقي ${i} أيام`,`${i}d left`)):(c="var(--mint-strong)",l="var(--mint)",p=t(`باقي ${i} يوم`,`${i}d left`)),`<span class="days-left-badge" style="display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:12px;font-size:10px;font-weight:700;color:${c};background:${l};border:1px solid currentColor;">${b("clock",11)} ${p}</span>`}function Wa(e=null){const s=e?String(e).replace(/\D/g,""):"",i=s.length>=2?s.slice(-2):String(new Date().getFullYear()).slice(-2),c=a.data?.projects||[],l=Array.isArray(a.trash)?a.trash.filter(d=>d.type==="project"||d.code):[],p=[...c,...l];let f=0,r=3;for(const d of p){if(!d.code)continue;const n=String(d.code).trim().match(/^DARC-(\d{2})-(\d+)$/i);if(n&&n[1]===i){const o=n[2];o.length>r&&(r=o.length);const u=parseInt(o,10);!isNaN(u)&&u>f&&(f=u)}}return`DARC-${i}-${String(f+1).padStart(r,"0")}`}function Hn(e,s=null){if(!e||!String(e).trim())return{valid:!1,message:t("كود المشروع مطلوب.","Project code is required."),status:"error"};const i=String(e).trim().toUpperCase(),c=(a.data?.projects||[]).filter(p=>!p.deletedAt&&!p.deleted_at).find(p=>p.code&&p.code.toUpperCase()===i&&p.id!==s);if(c)return{valid:!1,status:"error",message:t(`الكود مستخدم بالفعل لمشروع: "${t(c.nameAr,c.nameEn)}"`,`Code is already used by: "${t(c.nameAr,c.nameEn)}"`)};const l=(Array.isArray(a.trash)?a.trash.filter(p=>(p.type==="project"||p.code)&&p.id!==s):[]).find(p=>p.code&&p.code.toUpperCase()===i);return l?{valid:!1,status:"warning",message:t(`محجوز لمشروع في سلة المحذوفات (فترة الـ 30 يوماً): "${t(l.nameAr,l.nameEn)}"`,`Reserved for a project in trash (30-day window): "${t(l.nameAr,l.nameEn)}"`)}:{valid:!0,status:"success",message:t("كود مميز ومتاح للاستخدام","Unique and available")}}function xt(e){if(!e)return{internalMembers:[],externalMembers:[]};const s=a.data?.users||[],i=(a.data?.tasks||[]).filter(p=>p.projectId===e.id&&!p.deletedAt&&!p.deleted_at),c=new Set,l=new Set;return e.managerId&&c.add(e.managerId),Array.isArray(e.memberIds)&&e.memberIds.forEach(p=>p&&c.add(p)),Array.isArray(e.members)&&e.members.forEach(p=>{const f=typeof p=="string"?p:p.userId||p.id||p.user_id;f&&c.add(f)}),i.forEach(p=>{p.assigneeId&&c.add(p.assigneeId),(p.customFields?.additionalAssignees||p.customFields?.additional_assignees||[]).forEach(f=>c.add(f)),(p.customFields?.externalAssignees||p.customFields?.external_assignees||[]).forEach(f=>{f&&typeof f=="string"&&f.trim()&&l.add(f.trim())})}),{internalMembers:Array.from(c).map(p=>s.find(f=>f.id===p)).filter(Boolean),externalMembers:Array.from(l)}}function Jn(e){return xt(e).internalMembers}function Ya(e,s=4,i=!0,c=[]){if((!e||!e.length)&&(!c||!c.length))return`<span style="font-size:11px;color:var(--muted);">${t("لا يوجد فريق محدد","No team assigned")}</span>`;const l=(e||[]).slice(0,s),p=(e||[]).length-s,f=(e||[]).map(d=>t(d.name,d.nameEn||d.name)).join("، ");let r='<div class="project-team-stack" style="display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;position:relative;vertical-align:middle;">';return l.forEach(d=>{const n=t(d.name,d.nameEn||d.name),o=i?`data-action="filter-by-member" data-member-id="${g(d.id)}" style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);transition:all .15s ease;" onmouseover="this.style.borderColor='var(--brand-teal)';this.style.background='var(--mint)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:'style="display:inline-flex;align-items:center;gap:5px;background:var(--surface-soft);padding-block:2px;padding-inline:3px 8px;border-radius:999px;border:1px solid var(--line);"';r+=`
      <span class="team-member-chip" ${o} title="${g(n)} (${g(ft(d))})">
        ${me(d,"mini-avatar")}
        <span style="font-size:11px;font-weight:600;color:var(--ink);">${g(n)}</span>
      </span>
    `}),p>0&&(r+=`<span class="team-count-chip" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:999px;padding:2px 7px;display:inline-flex;align-items:center;font-size:10.5px;font-weight:700;color:var(--ink-soft);box-shadow:var(--shadow-sm);" title="${g(f)}">+${p} ${t("آخرين","more")}</span>`),c&&c.length>0&&(r+=`<span class="mini-badge" style="font-size:10px;padding:2px 6px;background:var(--surface-soft);color:var(--teal);border:1px solid var(--line);border-radius:999px;display:inline-flex;align-items:center;gap:3px;" title="${g(c.join("، "))}">${b("globe",11)} +${c.length} ${t("خارجي","ext")}</span>`),r+=`<div class="team-hover-tooltip" style="display:none;position:absolute;top:calc(100% + 4px);inset-inline-start:0;background:var(--surface);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);padding:10px 14px;z-index:90;width:330px;max-width:330px;pointer-events:auto;">
    <strong style="display:block;font-size:12px;color:var(--ink);margin-bottom:8px;border-bottom:1px solid var(--line);padding-bottom:4px;">${t("فريق العمل الداخلي","Internal Team")} (${(e||[]).length})</strong>
    <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:6px;scrollbar-width:thin;">

      ${(e||[]).map(d=>`
        <div ${i?`data-action="filter-by-member" data-member-id="${g(d.id)}" title="${g(t("فلترة مهام "+(d.name||""),"Filter tasks of "+(d.nameEn||d.name||"")))}"`:""} style="display:flex;align-items:center;gap:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;${i?"cursor:pointer;transition:all 0.15s;":""}" ${i?`onmouseover="this.style.borderColor='var(--teal)';this.style.background='var(--teal-subtle)'" onmouseout="this.style.borderColor='var(--line)';this.style.background='var(--surface-soft)'"`:""}>
          ${me(d,"micro-avatar")}
          <div style="display:flex;flex-direction:column;line-height:1.1;white-space:nowrap;">
            <span style="font-size:11px;color:var(--ink);font-weight:600;">${g(t(d.name,d.nameEn||d.name))}</span>
            <span style="font-size:9px;color:var(--muted);">${g(ft(d))}</span>
          </div>
        </div>
      `).join("")}
    </div>
    
    ${c&&c.length>0?`
      <hr style="border:0;border-top:1px dashed var(--line);margin:8px 0 6px;" />
      <strong style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--teal);margin-bottom:6px;">${b("globe",12)} ${t("الشركاء والمتعاونون الخارجيون","External Partners")} (${c.length})</strong>
      <div style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin;">
        ${c.map(d=>`
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink);background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;padding:4px 8px;flex-shrink:0;white-space:nowrap;">
            <span style="display:inline-flex;align-items:center;color:var(--teal);">${b("globe",11)}</span>
            <span style="font-weight:500;">${g(d)}</span>
          </div>
        `).join("")}
      </div>
    `:""}

    ${i?`<div style="margin-top:6px;padding-top:4px;border-top:1px dashed var(--line);font-size:9px;color:var(--teal);display:flex;align-items:center;gap:4px;">${b("bulb",11)} <span>${t("اضغط على أي عضو لفلترة مهامه","Click member to filter tasks")}</span></div>`:""}
  </div>`,r+="</div>",r}function Ga(e){if(!e.dueDate)return"";const s=ia(e.dueDate);if(!s||isNaN(s.getTime()))return"";const i=new Date(e.startDate||e.createdAt||Date.now()-2592e6),c=new Date,l=s.getTime()-i.getTime();let p=0;l>0&&!isNaN(l)&&(p=Math.min(100,Math.max(0,Math.round((c.getTime()-i.getTime())/l*100))));const f=c>s,r=f?"var(--red)":p>=80&&!f?"var(--amber)":"var(--blue)";return`
    <div class="project-timeline-indicator" style="background:var(--surface-soft);border:1px solid var(--line);border-radius:12px;padding:12px 16px;margin:14px 0;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:11px;flex-wrap:wrap;gap:6px;">
        <span style="color:var(--ink-soft);display:flex;align-items:center;gap:4px;">
          ${b("clock",12)}
          <strong>${t("المؤشر الزمني للمشروع","Project Schedule Elapsed")}</strong>: 
          <span style="color:${r};font-weight:bold;">${f?t("انتهى موعد التسليم!","Deadline passed!"):t(`مضى ${p}% من الوقت`,`${p}% time elapsed`)}</span>
        </span>
        <span style="color:var(--muted);font-size:10px;display:inline-flex;align-items:center;gap:4px;">${Te(e.startDate)} <span style="opacity:0.6;">→</span> ${Te(e.dueDate)}</span>
      </div>
      <div class="progress-track" style="height:6px;background:var(--line);border-radius:6px;overflow:hidden;position:relative;">
        <div class="progress-fill" style="width:${p}%;background:${r};height:100%;border-radius:6px;transition:width 0.4s ease;"></div>
      </div>
    </div>
  `}function Qa(e=[],s=[],i=3){const c=e.length+s.length;if(c===0)return'<span style="font-size:11px;color:var(--muted);">—</span>';const l=e.slice(0,i),p=c-l.length;[...e.map(r=>t(r.name,r.nameEn||r.name)),...s].join("، ");let f=`<div class="project-card-team-stack" tabindex="0" role="button" aria-haspopup="true" aria-label="${t("عرض فريق العمل","View Team")}">`;return f+='<div class="project-card-avatar-stack" style="display:inline-flex;align-items:center;">',l.forEach((r,d)=>{f+=`
      <div style="margin-inline-start:${d===0?"0":"-8px"};position:relative;z-index:${10-d};border:2px solid var(--surface);border-radius:50%;overflow:hidden;flex-shrink:0;">
        ${me(r,"mini-avatar")}
      </div>
    `}),p>0&&(f+=`
      <div style="margin-inline-start:-8px;position:relative;z-index:0;width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:2px solid var(--surface);display:flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:700;color:var(--ink-soft);flex-shrink:0;">
        +${p}
      </div>
    `),s&&s.length>0&&p<=0&&(f+=`<span style="margin-inline-start:4px;font-size:9.5px;color:var(--teal);background:var(--mint);padding:1px 5px;border-radius:999px;font-weight:700;display:inline-flex;align-items:center;">${b("globe",10)}</span>`),f+="</div>",f+=`
    <div class="project-card-team-popup" onclick="event.stopPropagation();">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid var(--line);">
        <strong style="font-size:11px;color:var(--ink);">${t("فريق العمل","Team Members")}</strong>
        <span class="mini-badge" style="font-size:9.5px;padding:1px 6px;">${c}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${e.map(r=>`
          <div style="display:flex;align-items:center;gap:8px;padding:3px 4px;border-radius:6px;transition:background 0.15s ease;" onmouseover="this.style.background='var(--surface-soft)'" onmouseout="this.style.background='transparent'">
            ${me(r,"micro-avatar")}
            <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1;">
              <span style="font-size:11px;font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g(t(r.name,r.nameEn||r.name))}</span>
              <span style="font-size:9px;color:var(--muted);">${g(ft(r))}</span>
            </div>
          </div>
        `).join("")}
      </div>
      ${s&&s.length>0?`
        <div style="margin-top:8px;padding-top:6px;border-top:1px dashed var(--line);">
          <span style="font-size:9.5px;font-weight:700;color:var(--teal);display:flex;align-items:center;gap:4px;margin-bottom:4px;">${b("globe",11)} ${t("الشركاء الخارجيون","External Partners")} (${s.length})</span>
          <div style="display:flex;flex-direction:column;gap:3px;">
            ${s.map(r=>`
              <div style="font-size:10.5px;color:var(--ink-soft);padding:2px 4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                • ${g(r)}
              </div>
            `).join("")}
          </div>
        </div>
      `:""}
    </div>
  `,f+="</div>",f}function Xa(e){const{internalMembers:s,externalMembers:i}=xt(e),c=e.manager||(a.data?.users||[]).find(r=>r.id===e.managerId),l=ga(e.dueDate),p=t(e.descriptionAr||e.clientAr,e.descriptionEn||e.clientEn),f=Math.max(0,Math.min(100,Number(e?.progress)||0));return`<article class="project-card">
    <div class="project-card-top">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;cursor:pointer;" data-action="open-project" data-project-id="${g(e.id)}">
        <span class="project-card-symbol">${b("building",19)}</span>
        <div style="min-width:0;flex:1;">
          <span class="eyebrow" style="font-size:10px;margin-bottom:2px;display:block;">${g(e.code)}</span>
          <h3 class="project-card-title" title="${g(t(e.nameAr,e.nameEn))}">${g(t(e.nameAr,e.nameEn))}</h3>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;align-self:flex-start;">
        ${e._isOfflinePending?`<span class="badge badge-amber" style="font-size:9px;padding:1px 5px;display:inline-flex;align-items:center;gap:3px;" title="${t("بانتظار المزامنة مع السيرفر","Pending cloud sync")}">${b("hourglass",10)} ${t("معلقة","Pending")}</span>`:""}
        <span class="status-badge ${g(e.health)}">${g(ue(e.health))}</span>
      </div>
    </div>
    
    <p class="project-card-desc" title="${g(p||"")}">
      ${p?g(p):`<span style="color:var(--muted);font-style:italic;">${t("لا يوجد وصف مسجل لهذا المشروع","No description registered")}</span>`}
    </p>
    
    <div class="project-card-meta-row">
      <div class="project-card-manager" style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        ${me(c,"mini-avatar")}
        <div style="display:flex;flex-direction:column;line-height:1.2;min-width:0;">
          <span style="font-size:9px;color:var(--muted);">${T("manager")}</span>
          <strong style="font-size:11px;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${g(c?t(c.name,c.nameEn||c.name):"—")}</strong>
        </div>
      </div>
      <div class="project-card-team" style="display:flex;flex-direction:column;align-items:flex-end;line-height:1.2;flex-shrink:0;">
        <span style="font-size:9px;color:var(--muted);margin-bottom:3px;">${T("team")} (${s.length+i.length})</span>
        ${Qa(s,i,3)}
      </div>
    </div>

    <div class="project-card-bottom">
      <div class="project-card-date">
        <span style="display:block;margin-bottom:3px;">${T("deadline")}</span>
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <strong>${e.dueDate?Te(e.dueDate,!0):"—"}</strong>
          ${l}
        </div>
      </div>
      <div class="project-card-progress">
        <span>${f}%</span>
        <div class="progress-track"><div class="progress-fill ${e.health==="off_track"?"red":e.health==="at_risk"?"amber":""}" style="width:${f}%"></div></div>
      </div>
    </div>

    <button class="btn btn-soft btn-sm" style="width:100%;" data-action="open-project" data-project-id="${g(e.id)}">
      ${T("viewDetails")} ${b(a.lang==="ar"?"arrowLeft":"arrow",13)}
    </button>
  </article>`}function Za(e,s,i,c=[]){const l=e.manager||(a.data?.users||[]).find(d=>d.id===e.managerId),p=s.filter(d=>d.status==="done").length,f=s.filter(d=>d.status==="in_progress").length,r=s.filter(xn).length;return`
    <div class="project-overview-panel" style="display:flex;flex-direction:column;gap:20px;">
      <!-- Stats Row -->
      <div class="metrics-grid">
        <div class="metric-card teal" style="padding:14px 18px;">
          <span class="metric-label">${t("إجمالي المهام","Total Tasks")}</span>
          <div class="metric-value">${s.length}</div>
          <span class="metric-note up">${p} ${T("done")}</span>
        </div>
        <div class="metric-card blue" style="padding:14px 18px;">
          <span class="metric-label">${t("قيد التنفيذ","In Progress")}</span>
          <div class="metric-value">${f}</div>
          <span class="metric-note">${t("عمل جارٍ","Active work")}</span>
        </div>
        <div class="metric-card ${r?"red":"teal"}" style="padding:14px 18px;">
          <span class="metric-label">${T("overdue")}</span>
          <div class="metric-value">${r}</div>
          <span class="metric-note ${r?"alert":"up"}">${r?t("تحتاج تدخلاً عاجلاً","Needs urgent action"):t("لا يوجد تأخير","On track")}</span>
        </div>
        <div class="metric-card amber" style="padding:14px 18px;">
          <span class="metric-label">${t("فريق العمل","Team Size")}</span>
          <div class="metric-value">${i.length+(c?.length||0)}</div>
          <span class="metric-note">${t("أعضاء مساهمون","Active contributors")}</span>
        </div>
      </div>

      <!-- Schedule Timeline Bar -->
      ${Ga(e)}

      <!-- Details Grid -->
      <div class="project-details-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 280px), 1fr));gap:16px;">
        <!-- Left: Project Scope & Client -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${b("document",16)}
            ${t("نطاق وتفاصيل المشروع","Project Scope & Details")}
          </h3>
          <p style="color:var(--ink-soft);font-size:13px;line-height:1.7;margin-bottom:18px;">
            ${g(e.descriptionAr||e.descriptionEn||t("لا يوجد وصف مسجل لهذا المشروع حالياً.","No description available for this project."))}
          </p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--surface-soft);padding:14px;border-radius:10px;border:1px solid var(--line);">
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${T("client")}</span>
              <strong style="font-size:13px;color:var(--ink);">${g(t(e.clientAr,e.clientEn)||"—")}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${T("lifecycle")}</span>
              <strong style="font-size:13px;color:var(--ink);">${g(ue(e.lifecycle))}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${T("startDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${Te(e.startDate,!0)}</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--muted);display:block;">${T("dueDate")}</span>
              <strong style="font-size:12px;color:var(--ink);">${Te(e.dueDate,!0)}</strong>
            </div>
          </div>
        </div>

        <!-- Right: Team & Leadership -->
        <div class="panel" style="padding:20px;">
          <h3 style="margin:0 0 14px;font-size:14px;display:flex;align-items:center;gap:8px;">
            ${b("users",16)}
            ${t("القيادة وفريق العمل","Leadership & Team")}
          </h3>

          <!-- Manager card -->
          <div style="display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--line);border-radius:10px;margin-bottom:16px;background:var(--surface);">
            ${me(l)}
            <div style="flex:1;">
              <span style="font-size:10px;color:var(--teal);font-weight:700;text-transform:uppercase;">${T("manager")}</span>
              <strong style="font-size:13px;color:var(--ink);display:block;">${g(l?t(l.name,l.nameEn||l.name):"—")}</strong>
              <span style="font-size:11px;color:var(--muted);">${g(l?.email||"")}</span>
            </div>
          </div>

          <!-- Members list -->
          <span style="font-size:11px;color:var(--muted);margin-bottom:8px;display:block;">${t("أعضاء الفريق الداخلي:","Internal Team Members:")}</span>
          <div style="display:flex;flex-direction:column;gap:8px;max-height:220px;overflow-y:auto;">
            ${i.map(d=>{const n=s.filter(o=>o.assigneeId===d.id).length;return`
                <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    ${me(d,"mini-avatar")}
                    <div>
                      <strong style="display:block;font-size:12px;color:var(--ink);">${g(t(d.name,d.nameEn||d.name))}</strong>
                      <span style="font-size:10px;color:var(--muted);">${g(ft(d))}</span>
                    </div>
                  </div>
                  <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${n} ${T("tasks")}</span>
                </div>
              `}).join("")}
          </div>

          ${c&&c.length>0?`
            <hr style="border:0;border-top:1px dashed var(--line);margin:14px 0 10px;" />
            <span style="font-size:11px;color:var(--teal);font-weight:bold;margin-bottom:8px;display:flex;align-items:center;gap:6px;">
              ${b("globe",13)} ${t("الشركاء والمتعاونون الخارجيون:","External Partners & Collaborators:")}
            </span>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:180px;overflow-y:auto;">
              ${c.map(d=>{const n=s.filter(o=>(o.customFields?.externalAssignees||o.customFields?.external_assignees||[]).includes(d)).length;return`
                  <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;background:var(--surface-soft);border-radius:8px;font-size:12px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                      <span style="color:var(--teal);display:inline-flex;align-items:center;">${b("globe",14)}</span>
                      <div>
                        <strong style="display:block;font-size:12px;color:var(--ink);">${g(d)}</strong>
                        <span style="font-size:10px;color:var(--muted);">${t("شريك / جهة خارجية","External Partner")}</span>
                      </div>
                    </div>
                    <span class="mini-badge" style="font-size:10px;padding:2px 6px;">${n} ${T("tasks")}</span>
                  </div>
                `}).join("")}
            </div>
          `:""}
        </div>
      </div>
    </div>
  `}function en(){const e=W(a.searches?.projects||"");let s=(a.data?.projects||[]).filter(c=>!c.deletedAt&&!c.deleted_at).filter(c=>!e||W(`${c.nameAr||""} ${c.nameEn||""} ${c.code||""} ${c.clientAr||""} ${c.clientEn||""}`).includes(e));const i=a.projectSort||"default";return i==="alpha-asc"?s.sort((c,l)=>(t(c.nameAr,c.nameEn)||"").localeCompare(t(l.nameAr,l.nameEn)||"",a.lang==="ar"?"ar":"en")):i==="alpha-desc"?s.sort((c,l)=>(t(l.nameAr,l.nameEn)||"").localeCompare(t(c.nameAr,c.nameEn)||"",a.lang==="ar"?"ar":"en")):i==="progress-asc"?s.sort((c,l)=>(Number(c.progress)||0)-(Number(l.progress)||0)):i==="progress-desc"&&s.sort((c,l)=>(Number(l.progress)||0)-(Number(c.progress)||0)),`<div class="page-head"><div><p class="eyebrow">${t("المحفظة","PORTFOLIO")}</p><h1>${T("projects")}</h1><p>${t("كل مشروع في صورة واحدة: الحالة، الإنجاز، الفريق، والموعد التالي.","One view for every project: health, progress, team, and next deadline.")}</p></div><div class="page-actions">${A("create_projects")?`<button class="btn btn-primary" data-action="new-project">${b("plus",15)} ${T("addProject")}</button>`:""}</div></div><div class="view-toolbar"><div class="view-toolbar-start"><div class="search-box">${b("search",15)}<input data-search="projects" value="${g(a.searches?.projects||"")}" placeholder="${T("search")}" /></div><div class="sort-box"><span>${t("الترتيب:","Sort:")}</span><select id="sort-projects" class="select-compact" data-action="sort-projects"><option value="default" ${i==="default"?"selected":""}>${t("الافتراضي","Default")}</option><option value="alpha-asc" ${i==="alpha-asc"?"selected":""}>${t("أبجدياً (أ - ي)","Alphabetical (A - Z)")}</option><option value="alpha-desc" ${i==="alpha-desc"?"selected":""}>${t("أبجدياً (ي - أ)","Alphabetical (Z - A)")}</option><option value="progress-asc" ${i==="progress-asc"?"selected":""}>${t("نسبة الإنجاز (تصاعدي 0% ← 100%)","Progress (Low to High)")}</option><option value="progress-desc" ${i==="progress-desc"?"selected":""}>${t("نسبة الإنجاز (تنازلي 100% ← 0%)","Progress (High to Low)")}</option></select></div></div><div class="view-toolbar-end"><span class="mini-badge" style="padding:8px 10px;color:var(--ink-soft);background:var(--surface-soft)">${s.length} ${t("مشاريع","projects")}</span></div></div>${s.length?`<div class="project-cards">${s.map(Xa).join("")}</div>`:`<section class="panel"><div class="empty">${b("building",18)}<span>${T("noProjects")}</span></div></section>`}`}function Kn(){const e=a.data?.projects?.find(u=>u.id===a.activeProjectId&&!u.deletedAt&&!u.deleted_at);if(!e)return a.view="projects",en();const s=(a.data?.tasks||[]).filter(u=>u.projectId===e.id&&!u.deletedAt&&!u.deleted_at),{internalMembers:i,externalMembers:c}=xt(e),l=a.projectTab||"tasks",p=a.projectMemberFilter||null,f=p?s.filter(u=>u.assigneeId===p||(u.customFields?.additionalAssignees||u.customFields?.additional_assignees||[]).includes(p)):s,r=p?a.data?.users?.find(u=>u.id===p):null;let d="";if(l==="overview")d=Za(e,s,i,c);else if(l==="tasks"){const u=a.projectTaskSort||Tn();d=`
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">${T("projectTasks")} ${p?`<span style="font-size:12px;color:var(--teal);font-weight:normal;">(${t("مهام","Tasks of")}: ${g(t(r?.name,r?.nameEn||r?.name))})</span>`:""}</h2>
            <p class="panel-subtitle">${t("توزيع المهام حسب دورة العمل الحالية مرتبة تلقائياً بحسب تفضيل الترتيب.","Tasks grouped by current workflow state, automatically sorted.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${$n(u,"sort-project-tasks")}
            ${p?`<button class="btn btn-ghost btn-sm" data-action="clear-member-filter" style="font-size:11px;">${b("close",12)} ${t("إلغاء الفلترة","Clear filter")}</button>`:""}
            ${A("create_tasks")?`<button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${g(e.id)}" title="${t("اضغط N للإضافة السريعة","Press N to add quickly")}">${b("plus",14)} ${T("addTask")} <kbd class="shortcut-kbd" style="margin-inline-start:4px;">N</kbd></button>`:""}
          </div>
        </div>
        ${!f.length&&p?`
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:10px 14px;margin-bottom:14px;background:var(--surface-soft);border:1px dashed var(--border);border-radius:10px;">
            <span style="font-size:12px;color:var(--ink-soft);">${t("لا توجد مهام مسندة لهذا العضو حالياً.","No tasks assigned to this member.")}</span>
            <button class="btn btn-soft btn-sm" data-action="clear-member-filter" style="font-size:11px;">${b("close",12)} ${t("إلغاء الفلترة","Clear filter")}</button>
          </div>
        `:""}
        ${wn(f,u)}
      </div>
    `}else if(l==="timeline"){const{renderTimelinePanel:u}=window.__timelineExports||{};d=u?u(f,e):`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${t("المخطط الزمني والتقويم","Timeline & Calendar")}</h2></div></div>${En(f)}</div>`}else if(l==="drawings"){const u=(a.data?.documents||[]).filter($=>($.projectId===e.id||$.project_id===e.id)&&!$.deletedAt&&!$.deleted_at),m=s.filter($=>$.typeAr==="مخطط"||$.typeEn==="Drawing"||$.templateId),y=a.docTaskFilter||"all",v=a.data?.user?.id,w=_(),x=w||A("approve_tasks"),E=x||A("review_tasks")||A("edit_tasks"),P=new Map(s.map($=>[$.id,$])),z=new Map(u.map($=>[$.id,$])),B=y==="all"?u:u.filter($=>($.taskId||$.task_id)===y);d=`
      <div class="panel">
        <div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <h2 class="panel-title">${t("المخططات والمستندات الهندسية","Drawings & Documents")}</h2>
            <p class="panel-subtitle">${t("جميع المخططات والملفات المرفوعة لهذا المشروع مع إمكانية الفلترة حسب المهمة والمعاينة الفورية.","All blueprints and files uploaded for this project, with task filtering and instant preview.")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <!-- Filter by Task dropdown -->
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="font-size:12px;color:var(--ink-soft);">${t("المهمة:","Task:")}</span>
              <select data-action="filter-project-docs-task" class="filter-select select-compact" style="max-width:100%;min-width:140px;">
                <option value="all" ${y==="all"?"selected":""}>${t("— جميع المهام —","— All Tasks —")}</option>
                ${s.map($=>`<option value="${g($.id)}" ${y===$.id?"selected":""}>${g(t($.titleAr,$.titleEn))}</option>`).join("")}
              </select>
            </div>
            ${A("create_tasks")?`
              <button class="btn btn-soft btn-sm" data-action="new-task" data-project-id="${g(e.id)}">
                ${b("plus",12)} ${t("إضافة مخرج / مخطط","Add Deliverable / Drawing")}
              </button>
            `:""}
          </div>
        </div>

        <!-- Section 1: Uploaded Files (Direct previews) -->
        <div style="margin-bottom:24px;">
          <h3 style="margin:0 0 12px;font-size:13px;color:var(--teal);display:flex;align-items:center;gap:6px;">
            ${b("document",14)} ${t("الملفات والمخططات المرفوعة","Uploaded Files & Blueprints")} (${B.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${t("اسم المخطط / الملف","Blueprint / File Name")}</th>
                  <th>${T("tasks")}</th>
                  <th>${t("الحالة","Status")}</th>
                  <th>${t("الحجم","Size")}</th>
                  <th>${t("تاريخ الرفع","Upload Date")}</th>
                  <th style="text-align:end;">${t("الإجراءات","Actions")}</th>
                </tr>
              </thead>
              <tbody>
                ${B.length>0?B.map($=>{const k=P.get($.taskId||$.task_id),N=$.size>1048576?($.size/1048576).toFixed(1)+" MB":Math.round(($.size||0)/1024)+" KB",F=w||A("delete_documents")||$.uploaderId===v,ve=w||A("upload_documents")||A("edit_tasks")||$.uploaderId===v;return`
                    <tr data-doc-id="${g($.id)}">
                      <td>
                        <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${g($.id)}">
                          ${kn($,null,"mini")}
                          <div style="min-width:0;">
                            <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${g($.originalName)}">
                              ${g($.originalName)}
                            </strong>
                            <span style="font-size:11px;color:var(--muted);">${g($.mimeType||"application/octet-stream")}</span>
                            ${jn($,z)}
                          </div>
                        </div>
                      </td>
                      <td>
                        ${k?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${g(k.id)}">${g(t(k.titleAr,k.titleEn))}</span>`:"—"}
                      </td>
                      <td>
                        <div class="doc-status-cell">
                          ${Dn($,E,x,!0)}
                        </div>
                      </td>
                      <td style="font-size:12px;color:var(--ink-soft);">${N}</td>
                      <td style="font-size:12px;color:var(--ink-soft);">${Te($.createdAt,!0)}</td>
                      <td style="text-align:end;">
                        <div style="display:inline-flex;align-items:center;gap:4px;">
                          <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${g($.id)}" style="padding:5px;" title="${t("معاينة المخطط","Preview")}">
                            ${b("eye",14)}
                          </button>
                          <button class="btn btn-ghost btn-sm" data-action="copy-doc-link" data-doc-id="${g($.id)}" style="padding:5px;color:var(--teal);" title="${t("نسخ رابط Google Drive","Copy Drive Link")}">
                            ${b("link",14)}
                          </button>
                          ${ve?`
                            <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${g($.id)}" style="padding:5px;color:var(--ink-soft);" title="${t("إعادة تسمية الملف","Rename")}">
                              ${b("edit",14)}
                            </button>
                          `:""}
                          <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${g($.id)}" style="padding:5px;color:var(--blue);" title="${t("تحميل المخطط","Download")}">
                            ${b("download",14)}
                          </button>
                          ${F?`
                            <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${g($.id)}" style="padding:5px;color:var(--red);" title="${t("نقل لسلة المهملات","Move to trash")}">
                              ${b("trash",14)}
                            </button>
                          `:""}
                        </div>
                      </td>
                    </tr>
                  `}).join(""):`
                  <tr>
                    <td colspan="6">
                      <div class="empty" style="padding:30px 10px;">
                        ${b("document",20)}
                        <span>${t("لا توجد ملفات مرفوعة لهذه المهمة أو المشروع حتى الآن.","No files uploaded for this task/project yet.")}</span>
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
            ${b("checklist",14)} ${t("مخرجات المخططات المجدولة","Scheduled Drawing Tasks")} (${m.length})
          </h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${T("taskTitle")}</th>
                  <th>${T("taskType")}</th>
                  <th>${T("status")}</th>
                  <th>${T("progress")}</th>
                  <th>${T("assignee")}</th>
                </tr>
              </thead>
              <tbody>
                ${m.map($=>{const k=Math.max(0,Math.min(100,Number($.progress)||0));return`
                  <tr data-action="open-task" data-task-id="${g($.id)}" style="cursor:pointer;" title="${t("انقر لعرض وتعديل المهمة ورفع المخططات","Click to open task and manage files")}">
                    <td><span class="table-title">${g(t($.titleAr,$.titleEn))}</span><span class="table-sub">${g($.templateId||"CUSTOM")}</span></td>
                    <td><span class="mini-badge badge-blue" style="font-size:10px;padding:3px 8px;">${g(t($.typeAr,$.typeEn)||t("مخطط","Drawing"))}</span></td>
                    <td><span class="status-badge ${g($.status)}">${g(ue($.status))}</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:6px;">
                        <div style="flex:1;height:5px;background:var(--line);border-radius:3px;overflow:hidden;min-width:40px;">
                          <div style="height:100%;background:${$.status==="done"?"var(--green)":"var(--blue)"};width:${k}%;"></div>
                        </div>
                        <span style="font-size:11px;font-weight:600;">${k}%</span>
                      </div>
                    </td>
                    <td>${$.assignee?g(t($.assignee.name,$.assignee.nameEn||$.assignee.name)):"—"}</td>
                  </tr>
                `}).join("")||`<tr><td colspan="5"><div class="empty">${T("noTasks")}</div></td></tr>`}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `}else l==="activity"&&(d=`<div class="panel"><div class="panel-head"><div><h2 class="panel-title">${T("activity")}</h2><p class="panel-subtitle">${t("كل تغيير مهم يبقى قابلًا للمراجعة.","Every important change remains reviewable.")}</p></div></div>${Va(e.id)}</div>`);const n=e.manager||(a.data?.users||[]).find(u=>u.id===e.managerId),o=ga(e.dueDate);return`
    <div class="project-hero">
      <div class="project-hero-copy">
        <button class="back-button" data-action="back-to-projects">${b(a.lang==="ar"?"arrow":"arrowLeft",15)}</button>
        <div>
          <p class="eyebrow">${g(e.code)} · ${e.demo?T("sampleData"):T("active")}</p>
          <h1>${g(t(e.nameAr,e.nameEn))}</h1>
          <p>${g(t(e.descriptionAr||e.clientAr,e.descriptionEn||e.clientEn))}</p>
          
          <div class="project-hero-meta">
            <span class="meta-chip">
              ${b("user",12)} 
              <strong>${T("manager")}:</strong> ${g(n?t(n.name,n.nameEn||n.name):"—")}
            </span>
            ${e.dueDate?`
              <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;">
                ${b("calendar",12)} ${Te(e.dueDate,!0)}
                ${o}
              </span>
            `:""}
            <span class="meta-chip" style="display:inline-flex;align-items:center;gap:6px;position:relative;">
              ${b("users",12)}
              <span style="font-size:11px;">${T("team")}:</span>
              ${Ya(i,4,!0,c)}
            </span>
            <span class="status-badge ${g(e.health)}">${g(ue(e.health))}</span>
          </div>
        </div>
      </div>
      <div class="project-hero-score">
        <strong>${Math.max(0,Math.min(100,Number(e.progress)||0))}%</strong>
        <span>${T("weightedProgress")}</span>
        ${A("edit_projects")||A("create_projects")||A("delete_projects")||A("view_reports")||_()?`
          <div style="position:relative;margin-top:11px;width:100%">
            <button class="btn btn-soft btn-sm" data-action="toggle-project-menu" style="width:100%">${b("more",15)} ${t("خيارات","Options")}</button>
            <div id="project-menu" class="dropdown-menu" style="display:none;position:absolute;top:100%;${a.lang==="ar"?"right:0;left:auto;":"left:0;right:auto;"};background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.1);z-index:100;min-width:220px;max-width:min(280px,calc(100vw - 36px));padding:5px;margin-top:5px;text-align:start">
              ${A("edit_projects")||_()?`<button class="menu-item" data-action="edit-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${b("edit",14)} ${T("edit")}</button>`:""}
              ${A("create_projects")||_()?`<button class="menu-item" data-action="clone-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px">${b("document",14)} ${t("استنساخ المشروع","Clone Project")}</button>`:""}
              ${A("export_reports")||_()?`
                <button class="menu-item" data-action="export-project-pdf" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--brand-teal);font-weight:600;">
                  ${b("printer",14)} ${t("تقرير تنفيذي معتمد (PDF)","Executive Report (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project-client-pdf" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--ink);">
                  ${b("user",14)} ${t("تقرير تسليمات العميل (PDF)","Client Deliverables (PDF)")}
                </button>
                <button class="menu-item" data-action="export-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;">
                  ${b("document",14)} ${t("تصدير بيانات المهام (Excel)","Export Tasks (Excel)")}
                </button>
              `:""}
              ${A("delete_projects")||_()?`<button class="menu-item" data-action="delete-project" data-project-id="${g(e.id)}" style="display:flex;align-items:center;gap:8px;width:100%;padding:8px 12px;border:0;background:0;cursor:pointer;font-size:13px;color:var(--red)">${b("trash",14)} ${t("حذف المشروع","Delete Project")}</button>`:""}
            </div>
          </div>
        `:""}
      </div>
    </div>

    <!-- Sub Navigation Tabs: 'تفاصيل' instead of 'overview' -->
    <div class="detail-tabs" role="tablist">
      <button class="detail-tab ${l==="tasks"?"active":""}" data-action="project-tab" data-tab="tasks" role="tab" aria-selected="${l==="tasks"?"true":"false"}">${T("tasks")}</button>
      <button class="detail-tab ${l==="overview"?"active":""}" data-action="project-tab" data-tab="overview" role="tab" aria-selected="${l==="overview"?"true":"false"}">${t("تفاصيل","Details")}</button>
      <button class="detail-tab ${l==="timeline"?"active":""}" data-action="project-tab" data-tab="timeline" role="tab" aria-selected="${l==="timeline"?"true":"false"}">${t("المخطط الزمني والتقويم","Timeline & Calendar")}</button>
      <button class="detail-tab ${l==="drawings"?"active":""}" data-action="project-tab" data-tab="drawings" role="tab" aria-selected="${l==="drawings"?"true":"false"}">${T("drawings")}</button>
      <button class="detail-tab ${l==="activity"?"active":""}" data-action="project-tab" data-tab="activity" role="tab" aria-selected="${l==="activity"?"true":"false"}">${T("activity")}</button>
    </div>
    
    ${d}
  `}function Gt(e=[]){const s=a.data?.users||[];return e.map(i=>{const c=s.find(l=>l.id===i)||{name:i,id:i};return`
      <span class="chip-item" data-uid="${g(i)}" style="display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding-block:3px;padding-inline:6px 10px;font-size:12px;color:var(--ink);">
        ${me(c,"mini-avatar")}
        <span style="font-weight:500;">${g(t(c.name,c.nameEn||c.name))}</span>
        <button type="button" class="btn-remove-project-member" data-uid="${g(i)}" style="border:none;background:none;cursor:pointer;color:var(--muted);padding:0 2px;font-size:14px;line-height:1;margin-inline-start:4px;" title="${t("إزالة","Remove")}">×</button>
      </span>
    `}).join("")}function ht(e=null){!a.trashLoaded&&typeof window<"u"&&S("/api/trash",{silent:!0}).then(p=>{p&&(a.trash=Array.isArray(p)?p:p.trash||[...(p.projects||[]).map(f=>({...f,type:"project"})),...(p.tasks||[]).map(f=>({...f,type:"task"})),...(p.documents||[]).map(f=>({...f,type:"document"}))],a.trashLoaded=!0)}).catch(()=>{});const s=e?.code||Wa(),i=e?xt(e).internalMembers.map(p=>p.id):[],c=i.length>0?i:[a.data?.user?.id].filter(Boolean),l=`
    <form id="project-form" data-project-id="${g(e?.id||"")}">
      <input type="hidden" name="memberIds" id="project-members-input" value="${g(JSON.stringify(c))}" />

      <div class="form-grid">
        <!-- Section 1: Core Project Information -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:4px 0 6px;grid-column:1/-1;border-bottom:1px solid var(--line);padding-bottom:4px;display:flex;align-items:center;gap:6px;">
          ${b("building",14)} <span>${t("البيانات الأساسية للمشروع","Core Project Information")}</span>
        </div>

        <div class="field full">
          <label>${T("nameAr")} *</label>
          <input name="nameAr" value="${g(e?.nameAr||"")}" placeholder="${t("مثال: فيلا النخيل — التصميم الداخلي","e.g. Al Nakheel Villa — Interior Design")}" required />
        </div>
        <div class="field">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <label style="margin:0;">${T("projectCode")}</label>
            <span style="font-size:11px;color:var(--teal);font-weight:600;">${t("تلقائي · Auto ISO","Auto ISO")}</span>
          </div>
          <input name="code" id="project-code-input" value="${g(s)}" readonly style="font-family:monospace;font-weight:700;text-transform:uppercase;background:var(--surface-soft);cursor:default;color:var(--ink-soft);" />
        </div>
        <div class="field">
          <label>${T("client")}</label>
          <input name="clientAr" value="${g(e?.clientAr||"")}" placeholder="${t("اسم العميل أو الجهة المالكة","Client or owning entity")}" />
        </div>

        <!-- Section 2: Management & Schedule -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${b("calendar",14)} <span>${t("الجدولة والإدارة","Management & Schedule")}</span>
        </div>

        <div class="field full">
          <label>${T("manager")}</label>
          <select name="managerId" id="project-manager-select">
            <option value="">${t("— بدون تحديد —","— Unassigned —")}</option>
            ${(a.data?.users||[]).map(p=>`<option value="${g(p.id)}" ${(e?e.managerId===p.id:a.data?.user?.id===p.id)?"selected":""}>${g(t(p.name,p.nameEn||p.name))}</option>`).join("")}
          </select>
        </div>
        <div class="field">
          <label>${t("أولوية المشروع","Project Priority")}</label>
          <select name="priority">
            <option value="low" ${e?.priority==="low"||e?.customFields?.priority==="low"?"selected":""}>${t("منخفضة","Low")}</option>
            <option value="medium" ${!e||e?.priority==="medium"||e?.customFields?.priority==="medium"||!e?.priority?"selected":""}>${t("متوسطة","Medium")}</option>
            <option value="high" ${e?.priority==="high"||e?.customFields?.priority==="high"?"selected":""}>${t("عالية","High")}</option>
            <option value="urgent" ${e?.priority==="urgent"||e?.customFields?.priority==="urgent"?"selected":""}>${t("حرجة / عاجلة","Urgent")}</option>
          </select>
        </div>
        <div class="field">
          <label>${t("حالة المشروع","Project Status")}</label>
          <select name="lifecycle">
            <option value="active" ${!e||e.lifecycle==="active"?"selected":""}>${t("نشط (قيد التنفيذ)","Active (In Progress)")}</option>
            <option value="planning" ${e?.lifecycle==="planning"?"selected":""}>${t("تخطيط","Planning")}</option>
            <option value="on_hold" ${e?.lifecycle==="on_hold"?"selected":""}>${t("معلق / متوقف","On Hold")}</option>
            <option value="completed" ${e?.lifecycle==="completed"?"selected":""}>${t("مكتمل","Completed")}</option>
            <option value="archived" ${e?.lifecycle==="archived"?"selected":""}>${t("مؤرشف","Archived")}</option>
          </select>
        </div>
        <div class="field">
          <label>${T("startDate")}</label>
          <input type="date" name="startDate" value="${g((e?.startDate||"").split("T")[0])}" />
        </div>
        <div class="field">
          <label>${T("dueDate")}</label>
          <input type="date" name="dueDate" value="${g((e?.dueDate||"").split("T")[0])}" />
        </div>

        <!-- Section 3: Project Team Members -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            ${b("users",14)} <span>${t("أعضاء فريق المشروع والمشاركون","Project Team Members & Collaborators")}</span>
          </div>
          <span style="font-size:10px;color:var(--muted);font-weight:normal;">${t("اختر من الفريق لإعطائهم حق الوصول للمشروع","Select team members who can access this project")}</span>
        </div>

        <div class="field full" style="position:relative;">
          <!-- الشارات المحددة حالياً (Pre-rendered for zero layout shift) -->
          <div id="project-members-chips-container" style="display:${c.length?"flex":"none"};flex-wrap:wrap;gap:6px;min-height:36px;padding:6px;background:var(--surface-soft);border:1px solid var(--line);border-radius:8px;margin-bottom:6px;align-items:center;">
            ${Gt(c)}
          </div>

          <!-- حقل البحث والإضافة السريعة -->
          <div style="position:relative;display:flex;gap:6px;">
            <input type="text" id="project-member-search" placeholder="${t("ابحث عن عضو لإضافته لفريق المشروع...","Search team member to add to project team...")}" autocomplete="off" style="flex:1;padding:8px 12px;font-size:12px;" />
          </div>

          <!-- القائمة المنسدلة للبحث والاختيار -->
          <div id="project-member-dropdown" style="display:none;position:absolute;top:100%;left:0;right:0;max-height:220px;overflow-y:auto;background:var(--surface);border:1px solid var(--line);border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:100;margin-top:4px;padding:4px;">
          </div>
        </div>

        <!-- Section 4: Scope & Notes -->
        <div style="font-size:12px;font-weight:700;color:var(--teal);margin:16px 0 6px;grid-column:1/-1;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;gap:6px;">
          ${b("document",14)} <span>${t("نطاق المشروع والملاحظات","Scope & Notes")}</span>
        </div>

        <div class="field full">
          <label>${t("وصف ونطاق المشروع","Project Scope & Description")}</label>
          <textarea name="descriptionAr" placeholder="${t("وصف مختصر لنطاق العمل، المعايير المعتمدة، وأي ملاحظات خاصة...","Brief description of scope, design criteria, and special notes...")}">${g(e?.descriptionAr||"")}</textarea>
        </div>
      </div>

      <div class="modal-actions" style="display:flex;align-items:center;justify-content:space-between;width:100%;flex-wrap:wrap;gap:10px;margin-top:20px;">
        <div>
          ${e&&(A("delete_projects")||_())?`
            <button type="button" class="btn btn-ghost" data-action="delete-project" data-project-id="${g(e.id)}" style="color:var(--red);display:inline-flex;align-items:center;gap:6px;" title="${t("حذف المشروع ونقله لسلة المهملات","Delete project and move to trash")}">
              ${b("trash",14)} ${t("حذف المشروع","Delete Project")}
            </button>
          `:""}
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button type="button" class="btn btn-ghost" data-action="close-modal">${T("cancel")}</button>
          <button type="submit" class="btn btn-primary">${b("check",14)} ${e?T("save"):T("create")}</button>
        </div>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=bt(e?t("تعديل بيانات المشروع","Edit Project"):T("addProject"),t("إدارة البيانات الأساسية وحالة متابعة المشروع والجدول الزمني.","Manage project details, schedule, and workflow health."),l,"project"),setTimeout(()=>{const p=document.getElementById("project-member-search"),f=document.getElementById("project-member-dropdown"),r=document.getElementById("project-members-chips-container"),d=document.getElementById("project-members-input"),n=document.getElementById("project-manager-select");if(!p||!f||!r||!d)return;let o=[...c];function u(){r.innerHTML=Gt(o),r.style.display=o.length?"flex":"none",d.value=JSON.stringify(o),r.querySelectorAll(".btn-remove-project-member").forEach(v=>{v.addEventListener("click",w=>{w.stopPropagation();const x=v.dataset.uid;o=o.filter(E=>E!==x),u()})})}n&&n.addEventListener("change",()=>{const v=n.value;v&&!o.includes(v)&&(o.push(v),u())});function m(v=""){const w=v.toLowerCase().trim(),x=(a.data?.users||[]).filter(E=>!o.includes(E.id)&&(!w||E.name&&E.name.toLowerCase().includes(w)||E.nameEn&&E.nameEn.toLowerCase().includes(w)||E.email&&E.email.toLowerCase().includes(w)));x.length?(f.innerHTML=x.map(E=>`
          <div class="project-member-opt" data-uid="${g(E.id)}" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:6px;cursor:pointer;font-size:12px;">
            ${me(E,"mini-avatar")}
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--ink);">${g(t(E.name,E.nameEn||E.name))}</div>
              <div style="font-size:10px;color:var(--muted);">${g(E.roleId||"")}</div>
            </div>
            <span style="font-size:11px;color:var(--teal);display:inline-flex;align-items:center;gap:3px;">${b("plus",11)} ${t("إضافة","Add")}</span>
          </div>
        `).join(""),f.querySelectorAll(".project-member-opt").forEach(E=>{E.addEventListener("mouseenter",()=>E.style.background="var(--surface-soft)"),E.addEventListener("mouseleave",()=>E.style.background="transparent"),E.addEventListener("click",()=>{const P=E.dataset.uid;P&&!o.includes(P)&&(o.push(P),u(),p.value="",f.style.display="none")})})):f.innerHTML=`<div style="padding:8px 12px;font-size:12px;color:var(--muted);">${t("لا يوجد أعضاء مطابقون","No matching members")}</div>`,f.style.display="block"}p.addEventListener("focus",()=>m(p.value)),p.addEventListener("input",()=>m(p.value));const y=v=>{if(!p.isConnected){document.removeEventListener("click",y);return}!p.contains(v.target)&&!f.contains(v.target)&&(f.style.display="none")};document.addEventListener("click",y),u()},50)}function tn(e){const s=`
    <form id="clone-form" data-project-id="${g(e.id)}">
      <p style="margin-top:0;margin-bottom:20px;color:var(--ink-soft);font-size:13px">${t("أنت على وشك استنساخ المشروع:","You are about to clone the project:")} <strong style="color:var(--ink)">${g(t(e.nameAr,e.nameEn))}</strong></p>
      <div class="form-grid">
        <div class="field full">
          <label>${T("nameAr")}</label>
          <input name="nameAr" value="${g(e.nameAr)} (${t("نسخة","Copy")})" required />
        </div>
      </div>
      
      <div class="field full">
        <label>${t("تاريخ التسليم المتوقع","Expected Due Date")}</label>
        <input name="dueDate" type="date" value="${g((e.dueDate||"").split("T")[0])}" />
      </div>

      <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:15px;margin-top:20px;display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:13px">${t("إعدادات النسخ المتقدمة","Advanced Clone Settings")}</strong>
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneTasks" checked style="width:16px;height:16px;margin:0">
          ${t("نسخ جميع المهام والهيكلة (Tasks)","Clone all tasks & structure")}
        </label>
        
        <div style="padding-inline-start:26px">
          <label style="display:flex;align-items:center;gap:8px;font-weight:400;color:var(--ink-soft);cursor:pointer">
            <input type="checkbox" name="keepAssignees" style="width:14px;height:14px;margin:0">
            ${t("الاحتفاظ بالمسند إليهم (Keep Assignees)","Keep Task Assignees")}
          </label>
        </div>
        
        <hr style="border:0;border-top:1px solid var(--border);margin:4px 0" />
        
        <label style="display:flex;align-items:center;gap:10px;font-weight:500;cursor:pointer">
          <input type="checkbox" name="cloneMembers" checked style="width:16px;height:16px;margin:0">
          ${t("استنساخ أعضاء فريق العمل (Team)","Clone team members")}
        </label>
      </div>
      
      <div class="modal-actions" style="margin-top:24px">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${T("cancel")}</button>
        <button type="submit" class="btn btn-primary">${b("document",14)} ${t("استنساخ المشروع","Clone Project")}</button>
      </div>
    </form>
  `;document.getElementById("modal-root").innerHTML=bt(t("استنساخ المشروع","Clone Project"),t("أداة إنشاء قوالب المشاريع السريعة","Rapid project templating tool"),s,"clone");const i=document.getElementById("clone-form"),c=i.querySelector('input[name="cloneTasks"]'),l=i.querySelector('input[name="keepAssignees"]');c.addEventListener("change",p=>{l.disabled=!p.target.checked,p.target.checked||(l.checked=!1)}),i.addEventListener("submit",async p=>{p.preventDefault();const f=i.querySelector('button[type="submit"]');f.disabled=!0;try{const r={nameAr:i.nameAr.value,nameEn:i.nameEn.value,dueDate:i.dueDate.value,cloneTasks:i.cloneTasks.checked,keepAssignees:i.keepAssignees.checked,cloneMembers:i.cloneMembers.checked},d=await S(`/api/projects/${e.id}/clone`,{method:"POST",body:JSON.stringify(r)});O(),d?.project?.id&&(a.view="project-detail",a.activeProjectId=d.project.id),await ie(),h(t("تم استنساخ المشروع بنجاح.","Project cloned successfully."))}catch(r){h(r.message,!0),f.disabled=!1}})}function an(){const e=(a.data?.projects||[]).filter(p=>!p.deletedAt&&!p.deleted_at);if(!e||!e.length){h(t("لا توجد بيانات لتصديرها.","No data to export."),!0);return}const s=vt(),i=Bt(),c=11;let l="<table>";l+=`<tr><td colspan="${c}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${s.logoUrl?`<img src="${g(s.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${g(s.displayName)}</span>
  </td></tr>`,l+=`<tr><td colspan="${c}" class="subtitle">${t("تقرير حالة مشاريع المحفظة الهندسية","Portfolio Projects Status Report")}</td></tr>`,l+=`<tr><td colspan="${c}" class="meta">${t("تاريخ الإصدار:","Generated on:")} ${i}</td></tr>`,l+=`<tr><td colspan="${c}" style="border:none;"></td></tr>`,l+=`<tr class="header">
    <td>${t("كود المشروع","Code")}</td>
    <td>${t("اسم المشروع (عربي)","Project Name (Ar)")}</td>
    <td>${t("اسم المشروع (إنجليزي)","Project Name (En)")}</td>
    <td>${t("العميل / المالك","Client")}</td>
    <td>${t("مدير المشروع","Manager")}</td>
    <td>${t("المرحلة","Lifecycle")}</td>
    <td>${t("الصحة التشغيلية","Health")}</td>
    <td>${t("تاريخ البدء","Start Date")}</td>
    <td>${t("تاريخ التسليم","Due Date")}</td>
    <td>${t("نسبة الإنجاز","Progress %")}</td>
    <td>${t("عدد أعضاء الفريق","Team Size")}</td>
  </tr>`,e.forEach(p=>{const f=p.manager?t(p.manager.name,p.manager.nameEn||p.manager.name):"";l+=`<tr>
      <td>${g(K(p.code))}</td>
      <td>${g(K(p.nameAr))}</td>
      <td>${g(K(p.nameEn))}</td>
      <td>${g(K(t(p.clientAr,p.clientEn)))}</td>
      <td>${g(K(f))}</td>
      <td>${g(K(ue(p.lifecycle)))}</td>
      <td>${g(K(ue(p.health)))}</td>
      <td>${g(K(p.startDate||""))}</td>
      <td>${g(K(p.dueDate||""))}</td>
      <td>${p.progress||0}%</td>
      <td>${p.memberCount||0}</td>
    </tr>`}),l+="</table>",ra(`DARC_Portfolio_Report_${new Date().toISOString().split("T")[0]}`,l),h(t("تم بدء تحميل تقرير المحفظة.","Portfolio report download started.")),S("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:t("تقرير حالة مشاريع المحفظة (Excel)","Portfolio Projects Report (Excel)"),count:e.length}})}).catch(()=>{})}function nn(e){const s=(a.data?.projects||[]).find(o=>o.id===e&&!o.deletedAt&&!o.deleted_at);if(!s)return;const i=(a.data?.tasks||[]).filter(o=>o.projectId===e&&!o.deletedAt&&!o.deleted_at);if(!i.length){h(t("لا توجد مهام لهذا المشروع لتصديرها.","No tasks to export."),!0);return}const c=vt(),l=a.data?.users||[],p=new Map(l.map(o=>[o.id,o]));function f(o){if(!o)return"—";const u=p.get(o);return u?t(u.name,u.nameEn||u.name):o}const r=Bt(),d=11;let n="<table>";n+=`<tr><td colspan="${d}" class="title" style="background:#0d6269;color:#ffffff;font-size:18px;font-weight:bold;text-align:center;padding:14px;">
    ${c.logoUrl?`<img src="${g(c.logoUrl)}" height="42" loading="lazy" decoding="async" style="vertical-align:middle;margin-inline-end:12px;" />`:""}
    <span style="vertical-align:middle;">${g(c.displayName)}</span>
  </td></tr>`,n+=`<tr><td colspan="${d}" class="subtitle">${t("تقرير مهام ومخرجات المشروع:","Project Tasks & Deliverables Report:")} ${g(t(s.nameAr,s.nameEn))} (${g(s.code)})</td></tr>`,n+=`<tr><td colspan="${d}" class="meta">${t("العميل / المالك:","Client:")} ${g(t(s.clientAr,s.clientEn))||"—"} | ${t("تاريخ الإصدار:","Generated on:")} ${r}</td></tr>`,n+=`<tr><td colspan="${d}" style="border:none;"></td></tr>`,n+=`<tr class="header">
    <td>${t("كود المخرج","Code")}</td>
    <td>${t("المهمة (عربي)","Task (Ar)")}</td>
    <td>${t("المهمة (إنجليزي)","Task (En)")}</td>
    <td>${t("التخصص / القسم","Category")}</td>
    <td>${t("المنفذ المسؤول","Assignee")}</td>
    <td>${t("المراجع الهندسي","Reviewer")}</td>
    <td>${t("المعتمد النهائي","Approver")}</td>
    <td>${t("الحالة","Status")}</td>
    <td>${t("تاريخ البدء","Start Date")}</td>
    <td>${t("تاريخ التسليم","Due Date")}</td>
    <td>${t("الإنجاز","Progress %")}</td>
  </tr>`,i.forEach((o,u)=>{const m=o.templateId?o.templateId.replace("tpl-","#"):o.id?`#${o.id.slice(-6)}`:`#${u+1}`,y=f(o.assigneeId||o.assignee_id),v=f(o.reviewerId||o.reviewer_id),w=f(o.approverId||o.approver_id);n+=`<tr>
      <td style="text-align:center;font-weight:bold;">${g(K(m))}</td>
      <td>${g(K(o.titleAr))}</td>
      <td>${g(K(o.titleEn))}</td>
      <td>${g(K(t(o.categoryAr,o.categoryEn)))}</td>
      <td>${g(K(y))}</td>
      <td style="color:#0369a1;">${g(K(v))}</td>
      <td style="color:#047857;">${g(K(w))}</td>
      <td>${g(K(ue(o.status)))}</td>
      <td>${g(K(o.startDate||""))}</td>
      <td>${g(K(o.dueDate||""))}</td>
      <td style="font-weight:bold;">${o.progress||0}%</td>
    </tr>`}),n+="</table>",ra(`DARC_Project_${s.code}_${new Date().toISOString().split("T")[0]}`,n),h(t("تم بدء تحميل تقرير المهام.","Report download started.")),S("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:e,details:{title:t(`تقرير مهام مشروع: ${s.nameAr}`,`Project Tasks Report: ${s.nameEn||s.nameAr}`),taskCount:i.length}})}).catch(()=>{})}function Qt(e,s=!1){const i=(a.data?.projects||[]).find(k=>k.id===e&&!k.deletedAt&&!k.deleted_at);if(!i)return;const c=(a.data?.tasks||[]).filter(k=>k.projectId===e&&!k.deletedAt&&!k.deleted_at);if(!c.length){h(t("لا توجد مهام لهذا المشروع لطباعة التقرير.","No tasks to print report."),!0);return}const l=vt(),p=a.data?.users||[],f=new Map(p.map(k=>[k.id,k]));function r(k){if(!k)return"—";const N=f.get(k);return N?t(N.name,N.nameEn||N.name):k}function d(k){if(!k?.dueDate||["done","completed","canceled"].includes(k.status))return!1;const N=ia(k.dueDate);return N?N<new Date:!1}const n=c.length,o=c.filter(k=>["done","completed"].includes(k.status)).length,u=c.filter(k=>["review","approval"].includes(k.status)).length;c.filter(k=>k.status==="in_progress").length;const m=c.filter(k=>d(k)).length,y=new Date,v=Bt(y),w=Fa(y),x=new Map;c.forEach(k=>{const N=t(k.categoryAr,k.categoryEn)||t(k.typeAr,k.typeEn)||t("عام","General"),F=x.get(N)||{total:0,completed:0,weight:0,progressSum:0},ve=Number(k.weight||1);F.total++,["done","completed"].includes(k.status)&&F.completed++,F.weight+=ve,F.progressSum+=(k.progress||0)*ve,x.set(N,F)});const E=Array.from(x.entries()).map(([k,N])=>({name:k,percent:N.weight?Math.round(N.progressSum/N.weight):0,completed:N.completed,total:N.total})),P=s?t("تقرير تسليمات ومخرجات المشروع للمالك والعميل","Client Deliverables & Milestone Brief"):t("تقرير الإنجاز التنفيذي والمخرجات والاعتمادات الهندسية","Official Executive Engineering & Deliverables Audit");s?t("ملخص رسمي لمخرجات ومخططات المشروع المعتمدة وتواريخ التسليم التعاقدية.","Official summary of approved architectural drawings, milestones, and deliverables."):t("بيان تفصيلي بمسار التنفيذ ومسؤوليات المراجعة والاعتماد لكافة مخرجات المشروع.","Detailed execution readout with review and approval sign-offs for all project assets.");const z=c.map((k,N)=>{const F=k.templateId?k.templateId.replace("tpl-","#"):k.id?`#${k.id.slice(-6)}`:`#${N+1}`,ve=t(k.titleAr,k.titleEn),kt=t(k.categoryAr,k.categoryEn)||t(k.typeAr,k.typeEn)||"—",q=ue(k.status),R=k.progress||0,et=k.dueDate||"—";if(s)return`
        <tr>
          <td style="text-align:center;font-weight:bold;color:#475569;">${N+1}</td>
          <td style="text-align:center;font-weight:600;color:#0d6269;">${g(F)}</td>
          <td style="font-weight:600;">${g(ve)}</td>
          <td style="text-align:center;">${g(kt)}</td>
          <td style="text-align:center;"><span class="badge ${g(k.status)}">${g(q)}</span></td>
          <td style="text-align:center;direction:ltr;">${g(et)}</td>
          <td style="text-align:center;font-weight:bold;color:${R===100?"#0d6269":"#1e293b"};">${R}%</td>
        </tr>
      `;const D=r(k.assigneeId||k.assignee_id),L=r(k.reviewerId||k.reviewer_id),M=r(k.approverId||k.approver_id);return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${N+1}</td>
        <td style="text-align:center;font-weight:600;color:#0d6269;">${g(F)}</td>
        <td style="font-weight:600;">${g(ve)}</td>
        <td style="text-align:center;">${g(kt)}</td>
        <td>${g(D)}</td>
        <td style="color:#0369a1;font-weight:600;">${g(L)}</td>
        <td style="color:#047857;font-weight:600;">${g(M)}</td>
        <td style="text-align:center;"><span class="badge ${g(k.status)}">${g(q)}</span></td>
        <td style="text-align:center;direction:ltr;">${g(et)}</td>
        <td style="text-align:center;font-weight:bold;color:${R===100?"#0d6269":"#1e293b"};">${R}%</td>
      </tr>
    `}).join(""),B=`
    <!DOCTYPE html>
    <html lang="${a.lang}" dir="${a.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${g(l.displayName)} - ${g(i.code)} - ${s?"Client_Report":"Executive_Report"}</title>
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
          text-align: ${a.lang==="ar"?"left":"right"};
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
          text-align: ${a.lang==="ar"?"right":"left"};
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
          <strong style="color:#0d6269;font-size:13px;">${g(P)}</strong>
          <div style="font-size:11px;color:#64748b;">${t("معاينة التقرير جاهزة للطباعة أو الحفظ المباشر كملف PDF رسمي.","Ready for printing or saving directly as an official executive PDF file.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${t("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button class="btn-toolbar-ghost" onclick="window.close()">
            <span style="display:inline-flex;align-items:center;gap:4px;">${b("close",12)} ${t("إغلاق","Close")}</span>
          </button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${l.logoUrl?`
            <img src="${g(l.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />
          `:`
            <div class="brand-logo-fallback">D</div>
          `}
          <h1 class="brand-title">${g(l.displayName)}</h1>
          <div class="brand-sub">${t("مكتب الاستشارات والتصميم الهندسي","Architecture & Engineering Consultancy")}</div>
        </div>
        <div class="report-meta-box">
          <div class="report-type-badge">${g(P)}</div>
          <div><strong>${t("كود المشروع:","Project Code:")}</strong> ${g(i.code)}</div>
          <div><strong>${t("تاريخ التقرير:","Report Date:")}</strong> ${g(v)} - ${g(w)}</div>
          <div><strong>${t("حالة المشروع:","Project Status:")}</strong> ${g(ue(i.lifecycle))} (${g(ue(i.health))})</div>
        </div>
      </header>

      <div class="info-strip">
        <div class="info-cell">
          <strong>${t("اسم المشروع","Project Name")}</strong>
          <span>${g(t(i.nameAr,i.nameEn))}</span>
        </div>
        <div class="info-cell">
          <strong>${t("العميل / المالك","Client / Owner")}</strong>
          <span>${g(t(i.clientAr,i.clientEn))||"—"}</span>
        </div>
        <div class="info-cell">
          <strong>${t("الجدول الزمني","Schedule Timeline")}</strong>
          <span>${g(i.startDate||"—")} → ${g(i.dueDate||"—")}</span>
        </div>
        <div class="info-cell">
          <strong>${t("مدير المشروع المسؤول","Project Manager")}</strong>
          <span>${g(r(i.managerId))}</span>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${i.progress||0}%</div>
          <div class="kpi-label">${t("نسبة الإنجاز الإجمالية","Overall Progress")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#047857;">${o} / ${n}</div>
          <div class="kpi-label">${t("المخرجات المعتمدة","Approved Deliverables")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${u}</div>
          <div class="kpi-label">${t("قيد المراجعة والاعتماد","Under Review")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:${m>0?"#b91c1c":"#64748b"};">${m}</div>
          <div class="kpi-label">${t("المخرجات المتأخرة","Overdue Deliverables")}</div>
        </div>
      </div>

      ${E.length?`
        <div class="disc-section">
          <strong style="font-size:11px;color:#334155;">${t("مؤشرات الإنجاز بحسب التخصص الهندسي:","Engineering Discipline Progress Breakdown:")}</strong>
          <div class="disc-grid">
            ${E.map(k=>`
              <div class="disc-item">
                <div style="display:flex;justify-content:space-between;font-weight:600;">
                  <span>${g(k.name)}</span>
                  <span>${k.percent}% (${k.completed}/${k.total})</span>
                </div>
                <div class="disc-bar-bg">
                  <div class="disc-bar-fill" style="width:${k.percent}%;"></div>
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
            <th style="width:75px;">${t("الكود","Code")}</th>
            <th>${s?t("اسم المخرج الهندسي / المخطط","Deliverable / Drawing Title"):t("المهمة والمخرج القياسي","Deliverable & Task Title")}</th>
            <th style="width:90px;">${t("التخصص","Discipline")}</th>
            ${s?"":`
              <th style="width:105px;">${t("المنفذ","Assignee")}</th>
              <th style="width:105px;">${t("المراجع","Reviewer")}</th>
              <th style="width:105px;">${t("المعتمد","Approver")}</th>
            `}
            <th style="width:80px;">${t("الحالة","Status")}</th>
            <th style="width:85px;">${t("موعد التسليم","Target Due")}</th>
            <th style="width:55px;">${t("الإنجاز","Progress")}</th>
          </tr>
        </thead>
        <tbody>
          ${z}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">
          ${t("ختم المكتب الهندسي والاستشاري المعتمد","Official Engineering Consultancy Stamp")}
        </div>
        <div class="signature-box">
          <div class="signature-title">${t("مهندس ومدير المشروع","Project Manager")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${g(r(i.managerId))}</div>
          <div class="signature-line">${t("التوقيع والمصادقة","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div class="signature-title">${t("الاعتماد والاستشاري العام","Approved By Lead Consultant")}</div>
          <div style="font-weight:600;font-size:11px;color:#334155;margin-top:6px;">${g(l.displayName)}</div>
          <div class="signature-line">${t("التوقيع والاعتماد النهائي","Sign & Authorization")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${g(l.displayName)} — ${t("وثيقة إدارية معتمدة صادرة عبر منصة دارك","Official Governance Document via DARC Platform")}</div>
        <div>${t("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${g(v)}</div>
      </footer>
    </body>
    </html>
  `,$=window.open("","_blank","width=1100,height=900");$?($.document.open(),$.document.write(B),$.document.close()):ya(B),h(t("تم تجهيز التقرير الرسمي للطباعة والتصدير PDF.","Executive report ready for Print / PDF export.")),S("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"project",entityId:e,details:{title:P,type:s?"client_pdf":"executive_pdf",taskCount:n}})}).catch(()=>{})}function sn(){const e=(a.data?.projects||[]).filter(y=>!y.deletedAt&&!y.deleted_at);if(!e||!e.length){h(t("لا توجد مشاريع لتصدير التقرير.","No projects to export."),!0);return}const s=vt(),i=new Date,c=Bt(i),l=Fa(i),p=e.length,f=e.filter(y=>y.health==="on_track").length,r=e.filter(y=>y.health==="at_risk").length,d=e.filter(y=>y.health==="off_track").length,n=e.map((y,v)=>{const w=y.manager?t(y.manager.name,y.manager.nameEn||y.manager.name):"—";return`
      <tr>
        <td style="text-align:center;font-weight:bold;color:#475569;">${v+1}</td>
        <td style="text-align:center;font-weight:700;color:#0d6269;">${g(y.code)}</td>
        <td style="font-weight:700;">${g(t(y.nameAr,y.nameEn))}</td>
        <td>${g(t(y.clientAr,y.clientEn))||"—"}</td>
        <td>${g(w)}</td>
        <td style="text-align:center;"><span class="badge ${g(y.lifecycle)}">${g(ue(y.lifecycle))}</span></td>
        <td style="text-align:center;"><span class="badge ${g(y.health)}">${g(ue(y.health))}</span></td>
        <td style="text-align:center;direction:ltr;">${g(y.startDate||"—")}</td>
        <td style="text-align:center;direction:ltr;">${g(y.dueDate||"—")}</td>
        <td style="text-align:center;font-weight:bold;color:${y.progress===100?"#0d6269":"#0f172a"};">${y.progress||0}%</td>
      </tr>
    `}).join(""),o=t("تقرير الأداء ومتابعة المشاريع للمحفظة الهندسية","Official Portfolio Projects Status & Operations Readout"),u=`
    <!DOCTYPE html>
    <html lang="${a.lang}" dir="${a.lang==="ar"?"rtl":"ltr"}">
    <head>
      <meta charset="utf-8" />
      <title>${g(s.displayName)} - Portfolio_Report_${new Date().toISOString().split("T")[0]}</title>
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
        th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: ${a.lang==="ar"?"right":"left"}; vertical-align: middle; }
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
          <strong style="color:#0d6269;font-size:13px;">${g(o)}</strong>
          <div style="font-size:11px;color:#64748b;">${t("معاينة تقرير المحفظة جاهزة للطباعة أو الحفظ كـ PDF.","Portfolio report preview ready for print / save as PDF.")}</div>
        </div>
        <div style="display:flex;gap:8px;">
          <button class="btn-toolbar" onclick="window.print()"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-inline-end:4px;"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>${t("طباعة / حفظ كـ PDF","Print / Save as PDF")}</button>
          <button class="btn-toolbar-ghost" onclick="window.close()"><span style="display:inline-flex;align-items:center;gap:4px;">${b("close",12)} ${t("إغلاق","Close")}</span></button>
        </div>
      </div>

      <header class="report-header">
        <div>
          ${s.logoUrl?`<img src="${g(s.logoUrl)}" alt="Logo" loading="lazy" decoding="async" class="brand-logo-img" />`:""}
          <h1 class="brand-title">${g(s.displayName)}</h1>
          <div style="font-size:11px;color:#64748b;">${t("الإدارة الهندسية وضبط الجودة والمشاريع","Engineering Operations & Project Portfolio Readout")}</div>
        </div>
        <div style="text-align:${a.lang==="ar"?"left":"right"};font-size:11px;color:#334155;line-height:1.6;">
          <div style="display:inline-block;background:#e6f4f5;color:#0d6269;font-weight:800;padding:3px 10px;border-radius:4px;font-size:11px;border:1px solid #bce1e4;margin-bottom:4px;">${t("تقرير حالة المحفظة","Portfolio Status Report")}</div>
          <div><strong>${t("تاريخ التقرير:","Report Date:")}</strong> ${g(c)} - ${g(l)}</div>
          <div><strong>${t("إجمالي المشاريع:","Total Projects:")}</strong> ${p}</div>
        </div>
      </header>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-val">${p}</div>
          <div class="kpi-label">${t("إجمالي مشاريع المحفظة","Total Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#166534;">${f}</div>
          <div class="kpi-label">${t("مشاريع تسير وفق الخطة","On Track Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#b45309;">${r}</div>
          <div class="kpi-label">${t("مشاريع تحت المراقبة (مخاطر)","At Risk Projects")}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val" style="color:#991b1b;">${d}</div>
          <div class="kpi-label">${t("مشاريع متأخرة أو حرجة","Off Track / Delayed")}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:30px;">#</th>
            <th style="width:75px;">${t("كود المشروع","Code")}</th>
            <th>${t("اسم المشروع","Project Name")}</th>
            <th>${t("العميل / المالك","Client / Owner")}</th>
            <th>${t("مدير المشروع","Manager")}</th>
            <th style="width:80px;">${t("المرحلة","Lifecycle")}</th>
            <th style="width:80px;">${t("الصحة التشغيلية","Health")}</th>
            <th style="width:85px;">${t("تاريخ البدء","Start Date")}</th>
            <th style="width:85px;">${t("تاريخ التسليم","Due Date")}</th>
            <th style="width:65px;">${t("الإنجاز","Progress %")}</th>
          </tr>
        </thead>
        <tbody>
          ${n}
        </tbody>
      </table>

      <div class="signature-section">
        <div class="stamp-box">${t("ختم الإدارة الهندسية والمكتب الاستشاري","Engineering Management Official Stamp")}</div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${t("مسؤول ضبط المشاريع (PMO)","PMO Lead")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${t("التوقيع والتاريخ","Sign & Date")}</div>
        </div>
        <div class="signature-box">
          <div style="font-size:11px;font-weight:700;color:#1e293b;">${t("المدير التنفيذي العام","Executive Director")}</div>
          <div style="border-top:1px dashed #94a3b8;margin-top:35px;padding-top:4px;font-size:10px;color:#64748b;">${t("المصادقة والاعتماد","Sign & Approval")}</div>
        </div>
      </div>

      <footer class="report-footer">
        <div>${g(s.displayName)} — ${t("تقرير إداري معتمد لمحفظة المشاريع","Official Portfolio Readout")}</div>
        <div>${t("صفحة 1 من 1","Page 1 of 1")}</div>
        <div>${g(c)}</div>
      </footer>
    </body>
    </html>
  `,m=window.open("","_blank","width=1200,height=900");m?(m.document.open(),m.document.write(u),m.document.close()):ya(u),h(t("تم تجهيز تقرير المحفظة للطباعة والتصدير PDF.","Portfolio report ready for Print / PDF export.")),S("/api/audit",{method:"POST",body:JSON.stringify({action:"export_report",entityType:"report",details:{title:o,type:"portfolio_pdf",count:p}})}).catch(()=>{})}function ya(e){let s=document.getElementById("print-modal-overlay");s||(s=document.createElement("div"),s.id="print-modal-overlay",s.style.position="fixed",s.style.inset="0",s.style.zIndex="1400",s.style.background="rgba(0, 0, 0, 0.75)",s.style.backdropFilter="blur(4px)",s.style.display="flex",s.style.flexDirection="column",s.style.alignItems="center",s.style.justifyContent="center",s.style.padding="15px",document.body.appendChild(s)),s.innerHTML=`
    <div style="background:var(--surface, #ffffff);color:var(--ink);width:95%;max-width:1150px;height:92vh;border-radius:12px;box-shadow:0 25px 50px rgba(0,0,0,0.4);overflow:hidden;display:flex;flex-direction:column;border:1px solid var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-bottom:1px solid var(--line);background:var(--surface-soft);flex-wrap:wrap;gap:8px;">
        <strong style="color:var(--brand-teal);font-size:14px;">${t("معاينة التقرير الرسمي المعتمد (PDF Preview)","Official Approved Report (PDF Preview)")}</strong>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-print-iframe" style="display:flex;align-items:center;gap:6px;">
            ${b("printer",14)} ${t("طباعة / حفظ كـ PDF","Print / Save as PDF")}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-close-print-modal">${b("close",14)}</button>
        </div>
      </div>
      <div style="flex:1;overflow:hidden;position:relative;background:#ffffff;">
        <iframe id="print-preview-iframe" style="width:100%;height:100%;border:none;background:#ffffff;" srcdoc="${g(e)}"></iframe>
      </div>
    </div>
  `,s.style.display="flex";const i=()=>{s.style.display="none",s.innerHTML="",window.removeEventListener("keydown",c)},c=l=>{l.key==="Escape"&&i()};window.addEventListener("keydown",c),document.getElementById("btn-close-print-modal")?.addEventListener("click",i),document.getElementById("btn-print-iframe")?.addEventListener("click",()=>{const l=document.getElementById("print-preview-iframe");l&&l.contentWindow&&(l.contentWindow.focus(),l.contentWindow.print())})}var pi=Lt({TEMPLATE_CATEGORIES:()=>dt,getNextAvailableTemplateCode:()=>ha,isTemplateCodeReserved:()=>on,openTemplateModal:()=>Xt,renderTemplates:()=>Vn}),dt=[{id:"architectural",ar:"معماري",en:"Architectural",iconName:"building"},{id:"electrical",ar:"كهرباء — إلكتروميكانيك",en:"Electrical",iconName:"zap"},{id:"plumbing",ar:"سباكة — إلكتروميكانيك",en:"Plumbing",iconName:"droplet"},{id:"hvac",ar:"تكييف — إلكتروميكانيك",en:"HVAC",iconName:"thermometer"},{id:"fire",ar:"حريق — إلكتروميكانيك",en:"Fire Protection",iconName:"flame"},{id:"low_current",ar:"تيار خفيف",en:"Low Current",iconName:"signal"},{id:"sections",ar:"مقاطع",en:"Sections",iconName:"layers"},{id:"detail",ar:"تفصيلي",en:"Detailed",iconName:"search"},{id:"site",ar:"موقع عام",en:"Site Plan",iconName:"globe"},{id:"quantity",ar:"جداول كميات",en:"Quantity Tables",iconName:"chart"},{id:"documents",ar:"وثائق وخطابات",en:"Documents & Letters",iconName:"document"}];function Vn(){const e=W(a.searches?.templates||""),s=[...a.data?.templates||[]].sort((p,f)=>(parseInt(p.code,10)||0)-(parseInt(f.code,10)||0)),i=new Map;dt.forEach(p=>i.set(p.id,0)),s.forEach(p=>{i.set(p.categoryId,(i.get(p.categoryId)||0)+1)});const c=a.templateCategory||"all",l=dt.map(p=>{if(c!=="all"&&c!==p.id)return null;const f=s.filter(r=>r.categoryId!==p.id?!1:e?W(`${r.nameAr} ${r.nameEn} ${r.code} ${r.typeAr} ${r.typeEn}`).includes(e):!0);return f.length?{...p,items:f}:null}).filter(Boolean);return`<div class="page-head">
    <div>
      <p class="eyebrow">${t("مخرجات DARC القياسية","DARC STANDARD DELIVERABLES")}</p>
      <h1>${T("templates")}</h1>
      <p>${T("standardLibrarySub")}</p>
    </div>
    <div class="page-actions">
      <span class="mini-badge badge-pulse" style="padding:7px 12px;font-weight:700;">${s.length} ${T("templatesCount")}</span>
      ${A("manage_templates")?`<button class="btn btn-primary" data-action="new-template" style="margin-${a.lang==="ar"?"right":"left"}:10px">${b("plus",15)} ${t("إضافة قالب","Add Template")}</button>`:""}
    </div>
  </div>
  <div class="view-toolbar">
    <div class="view-toolbar-start">
      <div class="search-box">
        ${b("search",15)}
        <input data-search="templates" value="${g(a.searches?.templates||"")}" placeholder="${T("search")}" />
      </div>
    </div>
  </div>
  <div class="template-layout">
    <aside class="template-sidebar">
      <button class="template-category-tab ${c==="all"?"active":""}" data-action="template-category" data-category="all">
        <span class="category-icon">${b("layers",15)}</span>
        <span>${T("all")}</span>
        <small>${s.length}</small>
      </button>
      ${dt.map(p=>`
        <button class="template-category-tab ${c===p.id?"active":""}" data-action="template-category" data-category="${g(p.id)}">
          <span class="category-icon">${b(p.iconName||"document",16)}</span>
          <span>${g(t(p.ar,p.en))}</span>
          <small>${i.get(p.id)||0}</small>
        </button>
      `).join("")}
    </aside>
    <div>
      ${l.length?l.map(p=>`
        <section class="template-section">
          <div class="template-section-head">
            <span class="category-icon">${b(p.iconName||"document",18)}</span>
            <div>
              <h3>${g(t(p.ar,p.en))}</h3>
              <span>${p.items.length} ${T("templatesCount")}</span>
            </div>
          </div>
          <div class="template-grid">
            ${p.items.map(f=>`
              <article class="template-item" style="position:relative;cursor:${A("manage_templates")?"pointer":"default"};" ${A("manage_templates")?`data-action="edit-template" data-template-id="${g(f.id)}"`:""}>
                <span class="template-number">${g(f.code)}</span>
                <div class="template-copy">
                  <strong>${g(t(f.nameAr,f.nameEn))}</strong>
                  <span>${g(a.lang==="ar"?f.nameEn:f.nameAr)}</span>
                </div>
                ${A("manage_templates")?`<button class="template-action" data-action="edit-template" data-template-id="${g(f.id)}" title="${T("edit")}" style="margin-${a.lang==="ar"?"right":"left"}:auto">${b("edit",14)}</button>`:""}
              </article>
            `).join("")}
          </div>
        </section>
      `).join(""):`
        <section class="panel">
          <div class="empty">
            ${b("layers",18)}
            <span>${T("noTasks")}</span>
          </div>
        </section>
      `}
    </div>
  </div>`}function ha(e=[]){const s=new Set;for(const c of e)if(c?.code!==void 0&&c?.code!==null){const l=String(c.code).trim();if(/^\d+$/.test(l)){const p=parseInt(l,10);p>0&&s.add(p)}}let i=1;for(;s.has(i);)i++;return i<10?`0${i}`:`${i}`}function on(e,s=null,i=[]){if(!e||typeof e!="string")return!1;const c=e.trim().toLowerCase();if(!c)return!1;const l=/^\d+$/.test(c)?parseInt(c,10):null;return i.some(p=>{if(!p||s&&p.id===s||p.code===void 0||p.code===null)return!1;const f=String(p.code).trim().toLowerCase();return f?!!(f===c||l!==null&&/^\d+$/.test(f)&&l===parseInt(f,10)):!1})}function Xt(e=null){if(!A("manage_templates"))return h(t("ليس لديك صلاحية تنفيذ هذا الإجراء.","You do not have permission to perform this action."),!0);const s=dt.map(p=>`<option value="${g(p.id)}" ${e?.categoryId===p.id?"selected":""}>${g(t(p.ar,p.en))}</option>`).join(""),i=!!(e&&e.id),c=i?"":ha(a.data?.templates||[]),l=`<form id="template-form" data-template-id="${g(e?.id||"")}">
    <div class="form-grid">
      <div class="field full">
        <label>${T("nameAr")}</label>
        <input name="nameAr" value="${g(e?.nameAr||"")}" required />
      </div>
      ${i?`
      <div class="field">
        <label>${t("الكود","Code")} <span style="font-size:11px;font-weight:normal;color:var(--ink-soft);">${t("(فريد ولا يتكرر)","(Unique, no duplicates)")}</span></label>
        <input name="code" value="${g(e?.code||"")}" placeholder="e.g. 01" required />
      </div>
      `:`
      <div class="field" style="background:var(--surface-soft);padding:10px 14px;border-radius:8px;border:1px dashed var(--line);display:flex;align-items:center;justify-content:space-between;">
        <div>
          <span style="font-size:12px;font-weight:600;color:var(--ink);display:block;">${t("الكود التلقائي","Auto-assigned Code")}</span>
          <span style="font-size:11px;color:var(--ink-soft);">${t("يتم تعيينه تلقائياً ابتداءً من 1","Assigned automatically starting from 1")}</span>
        </div>
        <span class="badge" style="font-size:14px;font-weight:700;background:rgba(20,184,166,0.12);color:var(--brand-teal);padding:4px 10px;border-radius:6px;">#${g(c)}</span>
      </div>
      `}
      <div class="field">
        <label>${t("التصنيف","Category")}</label>
        <select name="categoryId" required>${s}</select>
      </div>
      <div class="field">
        <label>${t("النوع","Type")}</label>
        <input name="typeAr" value="${g(e?.typeAr||"مخطط")}" required />
      </div>
      <div class="field">
        <label>${t("الوزن الافتراضي","Default Weight")}</label>
        <input name="defaultWeight" type="number" min="1" value="${e?.defaultWeight||1}" required />
      </div>
      <div class="field">
        <label>${t("المدة الافتراضية (أيام)","Default Duration (Days)")}</label>
        <input name="defaultDuration" type="number" min="1" value="${e?.defaultDuration||5}" required />
      </div>
    </div>
    <div class="modal-actions" style="display:flex;justify-content:space-between;width:100%">
      ${i?`<button type="button" class="btn btn-ghost" data-action="delete-template" data-template-id="${g(e.id)}" style="color:var(--red)">${b("trash",14)} ${T("delete")}</button>`:"<div></div>"}
      <div style="display:flex;gap:10px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${T("cancel")}</button>
        <button type="submit" class="btn btn-primary">${b("check",14)} ${i?T("save"):T("create")}</button>
      </div>
    </div>
  </form>`;document.getElementById("modal-root").innerHTML=bt(i?t("تعديل قالب","Edit Template"):t("إضافة قالب جديد","Add New Template"),t("القوالب تساعد الفريق على إدراج المهام بسرعة وبمعايير ثابتة.","Templates help the team insert tasks quickly with standard criteria."),l,"template")}var Wn=typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform),Zt=Wn?"⌘K":"Ctrl+K",he=0,le=[];function rn(){const e=document.getElementById("omnisearch-modal");e&&e.remove(),document.body.style.overflow="hidden";const s=t(`ابحث في المشاريع، المهام، والأعضاء... (${Zt})`,`Search projects, tasks, team... (${Zt})`),i=`
    <div id="omnisearch-modal" class="omnisearch-backdrop">
      <div class="omnisearch-box">
        <div class="omnisearch-input-wrap">
          <span style="color:var(--teal);display:flex;">${b("search",18)}</span>
          <input 
            id="omnisearch-input" 
            type="text" 
            autocomplete="off" 
            placeholder="${g(s)}" 
          />
          <button class="btn btn-ghost btn-sm" data-action="close-omnisearch" style="padding:4px 8px;">
            <kbd class="shortcut-kbd">ESC</kbd>
          </button>
        </div>
        <div id="omnisearch-results-container" class="omnisearch-results">
          ${Da("")}
        </div>
        <div class="omnisearch-foot">
          <div class="omni-shortcuts-hint">
            <span><kbd class="shortcut-kbd">↑</kbd> <kbd class="shortcut-kbd">↓</kbd> ${t("للتنقل","to navigate")}</span>
            <span><kbd class="shortcut-kbd">↵</kbd> ${t("للاختيار","to select")}</span>
            <span><kbd class="shortcut-kbd">ESC</kbd> ${t("للإغلاق","to close")}</span>
          </div>
          <button class="btn btn-ghost btn-sm" data-action="open-cheatsheet" style="font-size:11px;padding:2px 6px;">
            ${b("sparkles",12)} ${t("دليل الاختصارات (?)","Shortcuts (?)")}
          </button>
        </div>
      </div>
    </div>
  `;document.body.insertAdjacentHTML("beforeend",i);const c=document.getElementById("omnisearch-modal");c&&c.addEventListener("click",p=>{p.target===c&&Je()});const l=document.getElementById("omnisearch-input");if(l){l.addEventListener("focus",()=>{l.placeholder=""}),l.addEventListener("blur",()=>{l.value||(l.placeholder=s)}),l.focus();let p=null;l.addEventListener("input",f=>{he=0,p&&cancelAnimationFrame(p);const r=f.target.value;p=requestAnimationFrame(()=>{const d=document.getElementById("omnisearch-results-container");d&&(d.innerHTML=Da(r))})}),l.addEventListener("keydown",Yn)}}function Je(){const e=document.getElementById("omnisearch-modal");e&&e.remove(),document.querySelector(".modal-backdrop")||(document.body.style.overflow="")}function Yn(e){e.key==="ArrowDown"?(e.preventDefault(),le.length>0&&(he=(he+1)%le.length,ja())):e.key==="ArrowUp"?(e.preventDefault(),le.length>0&&(he=(he-1+le.length)%le.length,ja())):e.key==="Enter"?(e.preventDefault(),le[he]&&dn(le[he])):e.key==="Escape"&&Je()}function ja(){document.querySelectorAll(".omni-item").forEach((e,s)=>{e.classList.toggle("selected",s===he),s===he&&e.scrollIntoView({block:"nearest"})})}function dn(e){if(Je(),e.type==="action")if(e.id==="new-task"){const s=(a.data?.projects||[]).find(i=>i.id===(a.activeProjectId||a.lastActiveProjectId))||(a.data?.projects||[])[0];ye(null,null,e.targetProjectId||s?.id)}else e.id==="new-project"?ht():e.id==="cheatsheet"?va():e.id==="show-notifications"&&qe();else if(e.type==="project")a.projectTab="tasks",a.lastActiveProjectId=e.id,se("project-detail",e.id);else if(e.type==="task"){const s=a.data?.tasks?.find(i=>i.id===e.id);s&&ye(s)}else if(e.type==="user"){const s=a.data?.users?.find(i=>i.id===e.id);s&&typeof window.openUserModal=="function"&&window.openUserModal(s)}}function Da(e){const s=W(e),i=[],c=(a.data?.projects||[]).find(r=>r.id===(a.activeProjectId||a.lastActiveProjectId))||(a.data?.projects||[])[0],l=c?t(c.nameAr,c.nameEn):"",p=[];(A("create_tasks")||_())&&p.push({type:"action",id:"new-task",targetProjectId:c?.id,title:t("إضافة مهمة جديدة","Create new task"),sub:c?t(`في مشروع: ${l}`,`In project: ${l}`):t("إجراء سريع","Quick action"),icon:"plus",keywords:"new task مهمة إضافة عمل جديد"}),(A("create_projects")||_())&&p.push({type:"action",id:"new-project",title:t("إنشاء مشروع جديد","Create new project"),sub:t("إجراء سريع","Quick action"),icon:"building",keywords:"new project مشروع إنشاء جديد"}),p.push({type:"action",id:"cheatsheet",title:t("عرض دليل اختصارات لوحة المفاتيح","View keyboard shortcuts guide"),sub:t("مساعدة","Help"),icon:"sparkles",keywords:"shortcuts اختصارات كيبورد مساعدة"}),p.push({type:"action",id:"show-notifications",title:t("مركز التنبيهات والإشعارات","Notifications Center"),sub:t("عرض الإشعارات والتنبيهات الحديثة","View recent notifications & alerts"),icon:"bell",keywords:"notifications alerts إشعارات تنبيهات رنين تنبيه"});for(const r of p)(!s||W(r.keywords).includes(s)||W(r.title).includes(s))&&i.push(r);if(i.length<20&&(A("view_projects")||_())){const r=a.data?.projects||[];for(const d of r){if(i.length>=20)break;const n=W(`${d.nameAr||""} ${d.nameEn||""} ${d.code||""} ${d.clientAr||""} ${d.clientEn||""}`);if((!s||n.includes(s))&&(i.push({type:"project",id:d.id,title:t(d.nameAr,d.nameEn),sub:`${d.code} · ${t(d.clientAr,d.clientEn)||""}`,badge:`${Number(d.progress)||0}%`,icon:"building"}),!s&&i.length>=5))break}}if(i.length<20&&Dt("tasks")){const r=a.data?.tasks||[];for(const d of r){if(i.length>=20)break;const n=W(`${d.titleAr||""} ${d.titleEn||""} ${d.categoryAr||""} ${d.categoryEn||""}`);if((!s||n.includes(s))&&(i.push({type:"task",id:d.id,title:t(d.titleAr,d.titleEn),sub:d.dueDate?`${Te(d.dueDate)}`:t(d.categoryAr,d.categoryEn)||"",badge:`${Number(d.progress)||0}%`,icon:"checklist"}),!s&&i.length>=10))break}}if(i.length<20&&(_()||A("manage_users"))){const r=a.data?.users||[];for(const d of r){if(i.length>=20)break;const n=W(`${d.name||""} ${d.nameEn||""} ${d.email||""} ${d.jobTitleAr||""}`);if((!s||n.includes(s))&&(i.push({type:"user",id:d.id,title:t(d.name,d.nameEn||d.name),sub:d.email||"",badge:ft(d),icon:"user"}),!s&&i.length>=15))break}}if(le=i.slice(0,15),!le.length)return`
      <div class="empty" style="padding:30px 10px;text-align:center;">
        <span style="color:var(--muted);display:block;margin-bottom:6px;">${b("search",24)}</span>
        <strong style="color:var(--ink);">${t("لا توجد نتائج مطابقة","No matching results")}</strong>
        <p style="color:var(--muted);font-size:12px;margin:4px 0 0;">${t("جرب البحث بكلمات أخرى أو رمز المشروع.","Try different keywords or project code.")}</p>
      </div>
    `;let f="";return le.map((r,d)=>{let n="";const o=r.type==="action"?t("إجراءات سريعة","Quick Actions"):r.type==="project"?t("المشاريع","Projects"):r.type==="task"?t("المهام والمخرجات","Tasks & Deliverables"):t("فريق العمل","Team");return o!==f&&(f=o,n=`<div class="omni-group-title">${o}</div>`),`
      ${n}
      <div class="omni-item ${d===he?"selected":""}" data-omni-index="${d}" onclick="window.__selectOmniItem(${d})">
        <div class="omni-item-left">
          <span style="color:var(--teal);display:flex;">${b(r.icon,15)}</span>
          <div style="display:flex;flex-direction:column;line-height:1.2;">
            <strong style="font-size:13px;">${g(r.title)}</strong>
            ${r.sub?`<span style="font-size:11px;color:var(--muted);">${g(r.sub)}</span>`:""}
          </div>
        </div>
        ${r.badge?`<span class="omni-badge">${g(r.badge)}</span>`:""}
      </div>
    `}).join("")}typeof window<"u"&&(window.__selectOmniItem=e=>{le[e]&&dn(le[e])});function va(){Je();const e=`
    <div style="padding:4px 0;">
      <p style="color:var(--ink-soft);font-size:13px;margin:0 0 16px 0;">${t("استخدم هذه الاختصارات لزيادة سرعة عملك وإدارة المهام باحترافية كاملة بدون لمس الفأرة:","Use these shortcuts to navigate the workspace and manage tasks at full speed without a mouse:")}</p>
      
      <!-- القسم الأول: التنقل العام والإجراءات السريعة -->
      <div class="cheatsheet-section" style="margin-top:0;">
        <div class="cheatsheet-section-title">
          <span style="display:flex;color:var(--teal);">${b("search",14)}</span>
          <span>${t("التنقل العام والإجراءات السريعة","General & Navigation")}</span>
        </div>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${t("البحث الشامل والأوامر السريعة","Omnisearch & Quick Commands")}</span>
            <kbd class="shortcut-kbd">${Zt}</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("مركز الإشعارات (فتح / إغلاق)","Notifications (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">B</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("إضافة مهمة سريعة (فتح / إغلاق)","Quick New Task (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">N</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("إنشاء مشروع جديد (فتح / إغلاق)","New Project (Toggle Open/Close)")}</span>
            <kbd class="shortcut-kbd">P</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("دليل الاختصارات (فتح / إغلاق)","Shortcuts Guide (Toggle)")}</span>
            <kbd class="shortcut-kbd">? / ؟</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("إغلاق أي نافذة منبثقة أو بحث","Close modal or search")}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("التنقل بين نتائج البحث والقوائم","Navigate search & lists")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${t("تأكيد واختيار العنصر","Confirm & select item")}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
        </div>
      </div>

      <!-- القسم الثاني: لوحة المهام وإعادة الترتيب بالكيبورد -->
      <div class="cheatsheet-section">
        <div class="cheatsheet-section-title" style="display:flex;align-items:center;justify-content:space-between;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span style="display:flex;color:var(--teal);">${b("grid",14)}</span>
            <span>${t("لوحة المهام والسحب والإفلات بالكيبورد","Kanban Board & Keyboard Drag-and-Drop")}</span>
          </div>
        </div>
        <p style="font-size:11px;color:var(--muted);margin:0 0 10px 0;">
          ${t("حدد أي كرت مهمة عبر مفتاح Tab، ثم تحكم به بالكامل فوراً بدون فأرة:","Focus any task card using Tab, then move and drop it without a mouse:")}
        </p>
        <div class="cheatsheet-grid">
          <div class="cheatsheet-row">
            <span>${t("إمساك الكرت / تحريره في مكانه","Grab card / Release in place")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">Space</kbd>
              <span style="font-size:10px;color:var(--muted);">${t("أو","or")}</span>
              <kbd class="shortcut-kbd">Alt + M</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${t("تحريك لأعلى / لأسفل بالعمود","Move up / down in column")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">↑</kbd>
              <kbd class="shortcut-kbd">↓</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${t("نقل بين الأعمدة (يمين / يسار)","Move between columns")}</span>
            <div class="cheatsheet-keys">
              <kbd class="shortcut-kbd">←</kbd>
              <kbd class="shortcut-kbd">→</kbd>
            </div>
          </div>
          <div class="cheatsheet-row">
            <span>${t("تأكيد الإفلات وحفظ الترتيب","Confirm drop & save order")}</span>
            <kbd class="shortcut-kbd">↵ Enter</kbd>
          </div>
          <div class="cheatsheet-row">
            <span>${t("إلغاء النقل وإرجاع المهمة","Cancel move & revert")}</span>
            <kbd class="shortcut-kbd">ESC</kbd>
          </div>
        </div>
      </div>

      <div class="modal-actions" style="margin-top:24px;">
        <button type="button" class="btn btn-primary" data-action="close-modal">${t("فهمت ذلك","Got it")}</button>
      </div>
    </div>
  `;document.getElementById("modal-root").innerHTML=bt(t("دليل اختصارات لوحة المفاتيح","Keyboard Shortcuts Guide"),t("طرق سريعة للتنقل وإنجاز العمل وسحب وإفلات المهام بكفاءة عالية","Work faster with productivity hotkeys & accessible task reordering"),e,"cheatsheet","modal-cheatsheet")}function ui(){window.addEventListener("keydown",e=>{const s=document.activeElement,i=s&&(s.tagName==="INPUT"||s.tagName==="TEXTAREA"||s.tagName==="SELECT"||s.isContentEditable),c=e.code==="KeyK"||e.key?.toLowerCase()==="k"||e.key==="ن";if((e.metaKey||e.ctrlKey)&&c){e.preventDefault(),document.getElementById("omnisearch-modal")?Je():rn();return}if((e.key==="?"||e.key==="؟"||e.code==="Slash"&&e.shiftKey)&&!i){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet')?O():va();return}if((e.code==="KeyN"||e.key?.toLowerCase()==="n"||e.key==="ى")&&!i&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;if(document.querySelector('.modal[data-modal="task"], #task-form'))O();else if(!document.querySelector('.modal:not([data-modal="task"])')){const l=a.view==="project-detail"&&a.activeProjectId?a.activeProjectId:a.data?.projects?.[0]?.id;ye(null,null,l)}return}if((e.code==="KeyP"||e.key?.toLowerCase()==="p"||e.key==="ح")&&!i&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="project"], #project-form')?O():document.querySelector('.modal:not([data-modal="project"])')||ht();return}if((e.code==="KeyB"||e.key?.toLowerCase()==="b"||e.key==="لا")&&!i&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(e.preventDefault(),document.querySelector(".modal.is-closing"))return;document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?O():document.querySelector('.modal:not(.modal-notifications):not([data-modal="notifications"])')||qe();return}if(e.key==="Escape"&&document.getElementById("omnisearch-modal")){e.preventDefault(),Je();return}})}var fi=Lt({getOrCreateFloatingUploadWidget:()=>hn,handleChange:()=>ti,handleClick:()=>Zn,handleInput:()=>ei,handleSubmit:()=>Qn,init:()=>vn,matchesTaskFilters:()=>da,startLiveSync:()=>Ot,updateFloatingUploadWidget:()=>Ye,uploadDirectFiles:()=>xa,uploadTaskFiles:()=>wa}),qt=()=>ce(()=>import("./feature-settings-D_qnLfEt.js").then(e=>e.t),__vite__mapDeps([0])),Ut=()=>ce(()=>import("./feature-settings-D_qnLfEt.js").then(e=>e.i),__vite__mapDeps([0])),Fe=()=>ce(()=>import("./feature-settings-D_qnLfEt.js").then(e=>e.r),__vite__mapDeps([0])),Gn=()=>ce(()=>import("./feature-settings-D_qnLfEt.js").then(e=>e.n),__vite__mapDeps([0])),It=()=>ce(()=>import("./feature-reports-CjT7kCbE.js").then(e=>e.t),__vite__mapDeps([0])),Ht=()=>ce(()=>import("./feature-documents-Da8Q0XYP.js").then(e=>e.n),__vite__mapDeps([0]));function ba(e){if(!e)return null;const s=String(e).replace(/^#/,""),[i,c]=s.split("?"),l=new URLSearchParams(c||(s.includes("=")?s:""));return i==="activate"||l.has("activate")?{mode:"activate",token:l.get("token")||l.get("activate")||""}:i==="reset-password"||i==="reset"||l.has("reset")?{mode:"reset",token:l.get("token")||l.get("reset")||""}:i==="forgot"?{mode:"forgot",token:""}:i==="login"?{mode:"login",token:""}:null}var j=new Set;function Ca(){if(a.taskFilter="all",a.taskProjectFilter="all",a.taskPriorityFilter="all",a.docTaskFilter="all",a.docProjectFilter="all",a.docDisciplineFilter="all",a.docStatusFilter="all",a.docSortOrder="newest",a.searches={projects:"",tasks:"",templates:"",documents:""},a.calendarDate=null,a._activeDeepLinkTaskId=null,typeof localStorage<"u")try{localStorage.removeItem("darc_calendar_system")}catch{}if(typeof sessionStorage<"u")try{sessionStorage.removeItem("darc_trash_cache")}catch{}}async function ea(e){if(!e||!/^[a-zA-Z0-9_-]{3,64}$/.test(e))return;a._activeDeepLinkTaskId=e;let s=(a.data?.tasks||[]).find(i=>i.id===e&&!i.deletedAt&&!i.deleted_at);if(!s)try{const i=await S(`/api/tasks/${encodeURIComponent(e)}`);if(i&&i.id)a.data.tasks||(a.data.tasks=[]),a.data.tasks.some(c=>c.id===i.id)||a.data.tasks.push(i),s=i;else{h(t("تعذر العثور على المهمة أو تم نقلها لسلة المهملات.","Task not found or moved to trash."),!0),a._activeDeepLinkTaskId=null;return}}catch(i){h(i?.message||t("تعذر فتح المهمة المطلوبة أو لا تملك صلاحية الوصول إليها.","Could not open linked task or access denied."),!0),a._activeDeepLinkTaskId=null;return}s&&ye(s)}async function Qn(e){const s=e.target;if(!["project-form","task-form","user-form","role-form","activation-form","task-comment-form","template-form","force-password-form"].includes(s.id)&&!s.dataset.action||(e.preventDefault(),s.dataset.submitting==="true"))return;s.dataset.submitting="true";const i=Object.fromEntries(new FormData(s).entries()),c=s.querySelector('button[type="submit"]');c&&(c.disabled=!0,c.classList.add("is-loading"));try{if(s.id==="activation-form"){if(i.password!==i.passwordConfirm)throw new Error(t("كلمتا المرور غير متطابقتين.","Passwords do not match."));delete i.passwordConfirm,await S("/api/auth/activate",{method:"POST",body:JSON.stringify(i)});try{await Ie()}catch{}if(De(),Ue(!0),window.history.replaceState({},"",window.location.pathname),gt(),await pe(),a.data?.user?.customFields?.calendarSystem){a.calendarSystem=a.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",a.calendarSystem)}catch{}}te(),Oe(),Ot();return}if(s.id==="project-form"){i.startDate||(i.startDate=null),i.dueDate||(i.dueDate=null),i.managerId||(i.managerId=null);let l=[];try{i.memberIds&&(l=JSON.parse(i.memberIds))}catch{}i.managerId&&!l.includes(i.managerId)&&l.push(i.managerId),i.memberIds=l;const p=!!s.dataset.projectId,f=await S(p?`/api/projects/${s.dataset.projectId}`:"/api/projects",{method:p?"PATCH":"POST",body:JSON.stringify(i)}),r=p?(a.data.projects||[]).find(n=>n.id===(f?.project?.id||s.dataset.projectId)):null,d={...f?.project||{},id:f?.project?.id||s.dataset.projectId||`prj_${Date.now()}`,nameAr:i.nameAr,nameEn:f?.project?.nameEn||i.nameEn||r?.nameEn||i.nameAr,code:f?.project?.code||i.code,clientAr:i.clientAr,clientEn:i.clientEn||i.clientAr,managerId:i.managerId,priority:i.priority||"medium",lifecycle:i.lifecycle||"active",startDate:i.startDate,dueDate:i.dueDate,descriptionAr:i.descriptionAr,health:f?.project?.health||"on_track",progress:f?.project?.progress!==void 0?f.project.progress:0,memberIds:f?.project?.memberIds&&f.project.memberIds.length?f.project.memberIds:i.memberIds};if(a.data.projects||(a.data.projects=[]),p){const n=a.data.projects.findIndex(o=>o.id===(f?.project?.id||s.dataset.projectId));n!==-1&&(a.data.projects[n]={...a.data.projects[n],...d})}else{const n=a.data.projects.findIndex(o=>o.id===d.id);n!==-1?a.data.projects[n]={...a.data.projects[n],...d}:a.data.projects.unshift(d)}O(),I(),h(t("تم حفظ المشروع.","Project saved."));return}if(s.id==="task-form"){const l=s.dataset.taskId;i.remindAt,delete i.remindAt,i.templateId=i.templateId||null,i.typeAr=i.typeAr||(i.templateId?"مخطط":null),i.typeEn=i.typeEn||(i.templateId?"Drawing":null),i.startDate||(i.startDate=null),i.dueDate||(i.dueDate=null),i.assigneeId||(i.assigneeId=null),i.reviewerId||(i.reviewerId=null);let p=[];try{p=JSON.parse(i.additionalAssignees||"[]")}catch{p=[...s.querySelectorAll('select[name="additionalAssignees"] option:checked')].map(m=>m.value)}let f=[];try{f=JSON.parse(i.externalAssignees||"[]")}catch{const m=String(i.externalAssignees||"").trim();f=m?m.split(/[,،]+/).map(y=>y.trim()).filter(Boolean):[]}let r=[];try{r=JSON.parse(i.remindersJson||"[]")}catch{r=[]}let d=[];try{d=JSON.parse(i.deletedReminderIdsJson||"[]")}catch{d=[]}if(delete i.additionalAssignees,delete i.externalAssignees,delete i.remindersJson,delete i.deletedReminderIdsJson,delete i.dependencies,delete i.weight,delete i.progress,i.customFields={additional_assignees:p,external_assignees:f},!i.projectId){const u=(a.data?.projects||[]).find(m=>!m.deletedAt&&!m.deleted_at);i.projectId=a.activeProjectId||u?.id}const n=!!l;if(n){const u=(a.data?.tasks||[]).find(m=>m.id===l);u?.updatedAt&&(i.expectedUpdatedAt=u.updatedAt)}let o;try{o=await S(n?`/api/tasks/${encodeURIComponent(l)}`:"/api/tasks",{method:n?"PATCH":"POST",body:JSON.stringify(i)})}catch(u){if(u.status===409||u.code==="CONCURRENT_MODIFICATION_CONFLICT"||u.message&&u.message.includes("تعارض")){await ie(!0),h(u.message||t("تم تعديل هذه المهمة من قبل مستخدم آخر، يرجى إعادة المحاولة.","Task was modified concurrently. Please review and try again."),!0);return}throw u}if(o.task){if(a.data.tasks||(a.data.tasks=[]),n){const m=a.data.tasks.findIndex(y=>y.id===o.task.id);m!==-1&&(a.data.tasks[m]={...a.data.tasks[m],...o.task})}else{const m=a.data.tasks.findIndex(y=>y.id===o.task.id);m!==-1?a.data.tasks[m]={...a.data.tasks[m],...o.task}:a.data.tasks.unshift(o.task),a.view==="tasks"&&(a.taskProjectFilter!=="all"&&a.taskProjectFilter!==o.task.projectId&&(a.taskProjectFilter=o.task.projectId),a.taskFilter==="mine"&&o.task.assigneeId!==a.data.user?.id&&(a.taskFilter="all"))}let u=0;if(Array.isArray(d)&&d.length>0){for(const m of d)if(!(!m||String(m).startsWith("rem_temp_")))try{await S(`/api/reminders/${encodeURIComponent(m)}`,{method:"DELETE"}),Array.isArray(a.data.reminders)&&(a.data.reminders=a.data.reminders.filter(y=>y.id!==m))}catch(y){u++,console.warn("[Reminder delete sync]",y)}}if(Array.isArray(r)&&r.length>0){Array.isArray(a.data.reminders)||(a.data.reminders=[]);for(const m of r)if(!m.id||String(m.id).startsWith("rem_temp_")){const y=m.remindAt?new Date(m.remindAt):null;if(!y||isNaN(y.getTime()))continue;try{const v=await S("/api/reminders",{method:"POST",body:JSON.stringify({taskId:o.task.id,remindAt:y.toISOString(),noteAr:m.noteAr||i.titleAr||"تذكير لمتابعة المهمة"})}),w=v?.reminder||v?.data||(v?.id?v:null);w&&w.id&&!a.data.reminders.some(x=>x.id===w.id)&&a.data.reminders.push(w)}catch(v){u++,console.warn("[Reminder create sync]",v)}}}u>0&&h(t("تم حفظ المهمة، لكن تعذر مزامنة بعض التذكيرات.","Task saved, but some reminders failed to sync."),!0)}a._activeDeepLinkTaskId=null,delete s.dataset.dirty,O(),o.task&&(typeof window.recordRecentLocalMutation=="function"&&window.recordRecentLocalMutation(o.task.id),typeof window.notifyStateMutation=="function"&&window.notifyStateMutation({table:"tasks",action:n?"UPDATE":"INSERT",record:o.task})),I(),h(t("تم حفظ المهمة بنجاح.","Task saved successfully."));return}if(s.id==="task-comment-form"){const l=s.dataset.taskId;if(!l)return;const p=await S(`/api/tasks/${encodeURIComponent(l)}/comments`,{method:"POST",body:JSON.stringify(i)});s.reset(),p.comment&&(a.data.comments||(a.data.comments=[]),a.data.comments.some(d=>d.id===p.comment.id)||a.data.comments.push(p.comment));const f=(a.data.tasks||[]).find(d=>d.id===l)||{id:l},r=document.getElementById("task-comments-list");r&&(r.innerHTML=Yt(f),r.scrollTop=r.scrollHeight),Ct(l);return}if(s.id==="force-password-form"){if(!_()&&!A("manage_users"))throw new Error(t("غير مصرح لك بتعيين كلمة مرور للمستخدمين.","Permission denied to set user password."));const l=s.dataset.userId,p=s.dataset.isPending==="true";await S(`/api/users/${l}/force-password`,{method:"POST",body:JSON.stringify(i)});const f=a.data.users.find(r=>r.id===l);f&&(f.status="active"),O(),I(),h(p?t("تم تفعيل الحساب بنجاح.","Account activated successfully."):t("تم تغيير كلمة المرور وطرد المستخدم بنجاح.","Password changed and user kicked successfully.")),c&&(c.disabled=!1);return}if(s.id==="user-form"){const l=s.dataset.userId,p=!!l;if(!p&&!_()&&!A("manage_users"))throw new Error(t("غير مصرح لك بإضافة مستخدمين جدد.","Permission denied to create new users."));if(p&&!_()&&!A("manage_users")&&!A("manage_existing_account_permissions"))throw new Error(t("غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.","Permission denied to edit user accounts or permissions."));const f=await S(p?`/api/users/${l}`:"/api/users",{method:p?"PATCH":"POST",body:JSON.stringify(i)});if(f.user)if(a.data.users||(a.data.users=[]),p){const r=a.data.users.findIndex(d=>d.id===f.user.id);r!==-1&&(a.data.users[r]={...a.data.users[r],...f.user})}else a.data.users.unshift(f.user);O(),I(),h(t("تم حفظ حساب العضو.","Member account saved."));return}if(s.id==="role-form"){if(!_()&&!A("manage_roles"))throw new Error(t("غير مصرح لك بإدارة وتعديل الأدوار.","Permission denied to manage roles."));const l=s.dataset.roleId,p=[...s.querySelectorAll('input[name="permissions"]:checked')].map(d=>d.value),f=!!l,r=await S(f?`/api/roles/${l}`:"/api/roles",{method:f?"PATCH":"POST",body:JSON.stringify({...i,permissions:p})});if(r.role)if(a.data.roles||(a.data.roles=[]),f){const d=a.data.roles.findIndex(n=>n.id===r.role.id);d!==-1&&(a.data.roles[d]={...a.data.roles[d],...r.role})}else a.data.roles.push(r.role);O(),I(),h(t("تم حفظ الدور بنجاح.","Role saved."));return}if(s.id==="template-form"){const l=s.dataset.templateId,p=!!l;if(!p)i.code=ha(a.data?.templates||[]);else{const n=(i.code||"").trim();if(!n)throw new Error(t("الرمز / الكود مطلوب","Template code is required"));if(on(n,l,a.data?.templates||[])){const o=s.querySelector('input[name="code"]');throw o&&(o.focus(),o.classList.add("input-error")),new Error(t("الرمز / الكود محجوز من قبل","This code is already reserved by another template"))}i.code=n}const f=await S(p?`/api/templates/${l}`:"/api/templates",{method:p?"PATCH":"POST",body:JSON.stringify(i)}),r=p?(a.data.templates||[]).find(n=>n.id===(f.template?.id||l)):null,d=f.template||{id:l||`tpl_${Date.now()}`,nameAr:i.nameAr,nameEn:i.nameEn||r?.nameEn||i.nameAr,code:i.code,categoryId:i.categoryId,typeAr:i.typeAr,typeEn:i.typeEn||r?.typeEn||i.typeAr,defaultWeight:Number(i.defaultWeight)||1,defaultDuration:Number(i.defaultDuration)||5};if(a.data.templates||(a.data.templates=[]),p){const n=a.data.templates.findIndex(o=>o.id===(f.template?.id||l));n!==-1&&(a.data.templates[n]={...a.data.templates[n],...d})}else a.data.templates.push(d);O(),I(),h(t("تم حفظ القالب بنجاح.","Template saved."));return}if(s.dataset.action==="update-profile"){if(i.calendarSystem){a.calendarSystem=i.calendarSystem;try{localStorage.setItem("darc_calendar_system",i.calendarSystem)}catch{}}const l=await S("/api/users/me",{method:"PATCH",body:JSON.stringify(i)});if(l.user){a.data.user={...a.data.user,...l.user};const p=(a.data.users||[]).findIndex(f=>f.id===a.data.user.id);p!==-1&&(a.data.users[p]={...a.data.users[p],...l.user})}I(),h(t("تم حفظ وتحديث الملف الشخصي بنجاح.","Profile updated successfully.")),c&&(c.disabled=!1);return}if(s.dataset.action==="update-company"){if(!_()&&!A("manage_settings"))throw new Error(t("غير مصرح لك بتحديث إعدادات الشركة.","Permission denied to update company settings."));const l=await S("/api/company",{method:"PATCH",body:JSON.stringify(i)});l.company&&(a.data.company={...a.data.company,...l.company}),I(),h(t("تم تحديث بيانات الشركة.","Company data updated.")),c&&(c.disabled=!1);return}if(s.dataset.action==="update-whatsapp"){if(!_()&&!A("manage_settings"))throw new Error(t("غير مصرح لك بتحديث إعدادات التنبيهات.","Permission denied to update alert settings."));const l={enabled:s.querySelector('input[name="enabled"]')?.checked||!1,provider:i.provider||"evolution",instanceName:i.instanceName||"darc-workspace",serverUrl:i.serverUrl||"",apiKey:i.apiKey||"",recipient:i.recipient||"",notifyOnBlocked:s.querySelector('input[name="notifyOnBlocked"]')?.checked||!1,notifyOnApproval:s.querySelector('input[name="notifyOnApproval"]')?.checked||!1,notifyOnDrawing:s.querySelector('input[name="notifyOnDrawing"]')?.checked||!1,notifyOnCollectiveMention:s.querySelector('input[name="notifyOnCollectiveMention"]')?.checked!==!1,sendGroupBroadcast:s.querySelector('input[name="sendGroupBroadcast"]')?.checked||!1},p=await S("/api/whatsapp/config",{method:"POST",body:JSON.stringify({config:l})});p.config&&(a.data.company||(a.data.company={}),a.data.company.customFields||(a.data.company.customFields={}),a.data.company.customFields.whatsapp=p.config,a.data.company.custom_fields&&(a.data.company.custom_fields.whatsapp=p.config)),h(t("تم حفظ إعدادات تنبيهات واتساب بنجاح","WhatsApp alert settings saved successfully")),I(),c&&(c.disabled=!1);return}if(s.dataset.action==="change-password"){if(i.newPassword.length<10)throw new Error(t("كلمة المرور يجب أن تكون 10 أحرف على الأقل.","Password must be at least 10 characters."));await S("/api/auth/change-password",{method:"POST",body:JSON.stringify(i)}),s.reset(),h(t("تم تغيير كلمة المرور بنجاح. تم تسجيل الخروج من باقي الأجهزة.","Password changed successfully. Signed out of other devices.")),c&&(c.disabled=!1);return}}catch(l){s.id==="activation-form"?wt(i.token,l.message):h(l.message,!0)}finally{delete s.dataset.submitting,c&&(c.disabled=!1,c.classList.remove("is-loading"))}}var ln=new Set(["task-library-search","primary-assignee-search","assignee-combobox-search","new-reminder-datetime","new-reminder-note"]);function ge(e=document.getElementById("task-form")){e&&e.dataset.readonly!=="true"&&(e.dataset.dirty="true")}function ta(){if(typeof document>"u")return!0;const e=document.getElementById("task-form");if(!e||e.dataset.readonly==="true"||e.dataset.dirty!=="true")return!0;const s=window.confirm(t("لديك تغييرات غير محفوظة في هذه المهمة. هل تريد إغلاق النافذة وتجاهل التعديلات؟","You have unsaved task changes. Discard changes and close?"));return s&&delete e.dataset.dirty,s}function Ct(e){if(typeof document>"u"||!e)return;const s=(a.data?.documents||[]).filter(r=>(r.taskId===e||r.task_id===e)&&!r.deletedAt&&!r.deleted_at).length,i=(a.data?.comments||[]).filter(r=>(r.taskId===e||r.task_id===e)&&!r.deletedAt&&!r.deleted_at).length,c=document.getElementById("task-tab-files-count"),l=document.getElementById("task-tab-comments-count"),p=document.querySelector(".task-documents-section .task-side-count"),f=document.querySelector(".task-comments-section .task-side-count");c&&(c.textContent=`(${s})`),p&&(p.textContent=`(${s})`),l&&(l.textContent=`(${i})`),f&&(f.textContent=`(${i})`)}function Xn(e,s){const i=document.querySelector("#task-auto-progress-badge"),c=document.getElementById("task-header-progress-fill");let l={not_started:0,in_progress:50,review:80,approval:80,done:100}[s];if(l===void 0){const p=e?.dataset?.taskId,f=p?(a.data?.tasks||[]).find(r=>r.id===p):null;l=Number(i?.dataset?.initialProgress??e?.dataset?.initialProgress??f?.progress??0)}l=Math.max(0,Math.min(100,Number(l)||0)),i&&(i.textContent=`(${l}%)`),c&&(c.style.width=`${l}%`)}function cn(e,s){const i=e?.querySelector("#task-status-select");i&&s!==void 0&&(i.value=s),document.querySelectorAll('.task-seg-pill[data-action="task-set-status"]').forEach(c=>{c.classList.toggle("is-active",c.dataset.status===s)}),Xn(e,s)}function pn(e,s){const i=e?.querySelector("#task-priority-select");i&&s!==void 0&&(i.value=s),document.querySelectorAll('.task-seg-pill[data-action="task-set-priority"]').forEach(c=>{c.classList.toggle("is-active",c.dataset.priority===s)})}function Xe(){const e=document.getElementById("task-additional-assignees-input"),s=document.getElementById("task-external-assignees-input");let i=[],c=[];try{i=JSON.parse(e?.value||"[]")}catch{}try{c=JSON.parse(s?.value||"[]")}catch{}return{selectedUserIds:Array.isArray(i)?i:[],selectedExternals:Array.isArray(c)?c:[]}}function Rt(e=""){const s=document.getElementById("task-form"),i=document.getElementById("assignee-combobox-dropdown");if(!i||s?.dataset?.readonly==="true")return;const{selectedUserIds:c}=Xe(),l=document.getElementById("task-primary-assignee")?.value||"",p=a.data?.users||[];i.innerHTML=Nn(p,c,l,e),i.style.display="block"}function lt(e,s,i=!0){const c=document.getElementById("task-form"),l=c?.dataset?.readonly!=="true",p=document.getElementById("task-additional-assignees-input"),f=document.getElementById("task-external-assignees-input"),r=document.getElementById("assignees-chips-container"),d=document.getElementById("assignee-combobox-dropdown"),n=document.getElementById("assignee-combobox-search");p&&(p.value=JSON.stringify(e)),f&&(f.value=JSON.stringify(s)),r&&(e.length===0&&s.length===0?(r.style.display="none",r.innerHTML=""):(r.style.display="flex",r.innerHTML=_n(e,s,l))),d&&d.style.display==="block"&&Rt(n?.value||""),i&&ge(c)}function un(e=""){const s=document.getElementById("task-form"),i=document.getElementById("primary-assignee-dropdown"),c=document.getElementById("task-primary-assignee");if(!i||s?.dataset?.readonly==="true"||c?.disabled)return;const l=(a.data?.users||[]).filter(p=>p.status!=="inactive"||c?.value&&p.id===c.value);i.innerHTML=In(l,c?.value||"",e),i.style.display="block"}function aa(e,s){const i=e?.querySelector("#task-primary-assignee")||document.getElementById("task-primary-assignee");i&&s!==void 0&&(i.value=s||"");const c=document.getElementById("primary-assignee-avatar"),l=document.getElementById("primary-assignee-search"),p=document.getElementById("primary-assignee-dropdown"),f=s?(a.data?.users||[]).find(r=>r.id===s):null;if(c&&(c.innerHTML=f?me(f,"mini-avatar"):`<span style="width:24px;height:24px;border-radius:50%;background:var(--surface-soft);border:1px solid var(--line);display:inline-flex;align-items:center;justify-content:center;color:var(--muted);">${b("user",13)}</span>`),l&&(l.value=f?t(f.name,f.nameEn||f.name):""),p&&(p.style.display="none"),s){const{selectedUserIds:r,selectedExternals:d}=Xe();if(r.includes(s))lt(r.filter(n=>n!==s),d,!1);else{const n=document.getElementById("assignee-combobox-dropdown"),o=document.getElementById("assignee-combobox-search");n&&n.style.display==="block"&&Rt(o?.value||"")}}}function fn(e){const s={today:0,tomorrow:1,"+3d":3,"+7d":7},i=Object.prototype.hasOwnProperty.call(s,e)?s[e]:Number.isFinite(Number(e))?Number(e):null;if(i===null)return"";const c=new Date;return c.setDate(c.getDate()+i),`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,"0")}-${String(c.getDate()).padStart(2,"0")}`}function mn(e){document.querySelectorAll("#task-quick-dates .task-quick-chip").forEach(s=>{const i=fn(s.dataset.dateOffset);s.classList.toggle("is-active",!!e&&i===e)})}function gn(e,s){const i=a.data?.templates||[],c=e?.querySelector("#task-template-select"),l=document.getElementById("task-library-trigger"),p=l?.querySelector(".task-library-trigger-text"),f=document.getElementById("task-library-dropdown"),r=document.getElementById("task-library-options"),d=document.getElementById("task-library-search"),n=i.find(x=>x.id===s)||null;c&&(c.value=n?n.id:""),p&&(p.textContent=n?`${n.code||"STD"} — ${t(n.nameAr,n.nameEn||n.nameAr)}`:t("مهمة مخصصة (بدون قالب)","Custom Task (No Template)")),r&&(r.innerHTML=sa(i,n?.id||"",d?.value||"")),f&&(f.style.display="none"),l&&l.setAttribute("aria-expanded","false");const o=e?.querySelector('input[name="titleAr"]'),u=e?.querySelector('input[name="titleEn"]'),m=e?.querySelector("#task-type-ar"),y=e?.querySelector("#task-type-en"),v=e?.querySelector('textarea[name="descriptionAr"]'),w=document.getElementById("task-header-title");n?(o&&(!o.value||e.dataset.templateSelected==="true")&&(o.value=n.nameAr),u&&(!u.value||e.dataset.templateSelected==="true")&&(u.value=n.nameEn||""),m&&(m.value=n.typeAr||"مخطط"),y&&(y.value=n.typeEn||"Drawing"),v&&(!v.value||e.dataset.templateSelected==="true")&&(v.value=n.descriptionAr||""),e&&(e.dataset.templateSelected="true"),w&&(w.textContent=t(o?.value||n.nameAr,u?.value||n.nameEn||n.nameAr))):(m&&(m.value=""),y&&(y.value=""),e&&delete e.dataset.templateSelected)}function yn(){const e=document.getElementById("assignee-combobox-search"),s=document.getElementById("btn-add-external-quick"),i=document.getElementById("assignee-combobox-dropdown"),c=e?.value?.trim()||"";if(!c)return!1;const{selectedUserIds:l,selectedExternals:p}=Xe();return p.includes(c)||lt(l,[...p,c],!0),e&&(e.value=""),s&&(s.style.display="none"),i&&(i.style.display="none"),!0}function de(){typeof document<"u"&&document.querySelector('.modal[data-modal="notifications"], .modal-notifications')&&qe()}async function La(){const e="notif_sync_list";if(!j.has(e)){j.add(e);try{const s=await S("/api/notifications",{silent:!0});if(Array.isArray(s?.notifications)&&a.data){const i=a.data.notifications||[],c=s.notifications;(i.length!==c.length||c.some((l,p)=>{const f=i[p];return!f||f.id!==l.id||Ge(f)!==Ge(l)}))&&(a.data.notifications=c,ee(),de(),Ce(a.data))}}catch{}finally{j.delete(e)}}}async function Zn(e){const s=document.getElementById("mention-dropdown"),i=document.getElementById("project-menu");s&&!e.target.closest("#mention-dropdown")&&!e.target.closest('[name="content"]')&&(s.style.display="none"),e.target.closest("#btn-add-reminder, .btn-delete-reminder")&&ge(),i&&!e.target.closest("#project-menu")&&!e.target.closest('[data-action="toggle-project-menu"]')&&(i.style.display="none");const c=document.getElementById("task-library-dropdown"),l=document.getElementById("task-library-trigger");c&&c.style.display!=="none"&&!e.target.closest("#task-library-dropdown")&&!e.target.closest("#task-library-trigger")&&(c.style.display="none",l&&l.setAttribute("aria-expanded","false"));const p=document.getElementById("assignee-combobox-dropdown");p&&p.style.display!=="none"&&!e.target.closest("#assignee-combobox-dropdown")&&!e.target.closest("#assignee-combobox-search")&&!e.target.closest("#btn-add-external-quick")&&(p.style.display="none");const f=document.getElementById("primary-assignee-dropdown");if(f&&f.style.display!=="none"&&!e.target.closest("#primary-assignee-dropdown")&&!e.target.closest("#primary-assignee-combobox")&&(f.style.display="none"),e.target.classList.contains("modal-backdrop")){if(!ta())return;a._activeDeepLinkTaskId=null,O();return}if(e.target.closest("#task-dropzone")&&e.target.id!=="task-upload-input"){const n=document.getElementById("upload-progress-container");if(!n||n.style.display==="none"){const o=document.getElementById("task-upload-input");o&&o.click()}return}const r=e.target.closest("[data-action], [data-view]");if(!r)return;const d=r.dataset.action;if(d==="test-whatsapp"){const n=r.closest('[data-action="test-whatsapp"]');n&&(n.disabled=!0),h(t("جاري إرسال تنبيه تجريبي للواتساب...","Sending test WhatsApp alert..."));try{const o=document.querySelector('input[name="serverUrl"]')?.value||"",u=document.querySelector('input[name="apiKey"]')?.value||"",m=document.querySelector('input[name="recipient"]')?.value||"",y=document.querySelector('input[name="instanceName"]')?.value||"darc-workspace",v=document.querySelector('select[name="provider"]')?.value||"evolution",w=await S("/api/whatsapp/test",{method:"POST",body:JSON.stringify({config:{serverUrl:o,apiKey:u,recipient:m,instanceName:y,provider:v}})});h(w.message||t("تم إرسال الرسالة بنجاح!","Test message sent successfully!"))}catch(o){h(o.message||t("فشل إرسال رسالة الاختبار، تحقق من صحة البيانات.","Failed to send test alert."),!0)}finally{n&&(n.disabled=!1)}return}if(r.classList.contains("menu-item")){const n=r.closest(".dropdown-menu");n&&(n.style.display="none")}if(r.dataset.view){se(r.dataset.view,r.dataset.projectId||void 0);return}if(d==="retry-view"){se(r.dataset.view||a.view);return}if(d==="trigger-avatar-upload"){const n=document.getElementById("user-avatar-file-input");n&&n.click();return}if(d==="trigger-company-logo-upload"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بتغيير شعار الشركة.","Permission denied to change company logo."),!0);return}const n=document.getElementById("company-logo-file-input");n&&n.click();return}if(d==="toggle-theme"){a.theme=a.theme==="dark"?"light":"dark",mt({theme:a.theme}),document.documentElement.dataset.theme=a.theme,document.querySelectorAll('[data-action="toggle-theme"]').forEach(n=>{n.innerHTML=b(a.theme==="dark"?"sun":"moon",18)});return}if(d==="toggle-lang"){if(a.lang=a.lang==="ar"?"en":"ar",mt({lang:a.lang}),document.documentElement.lang=a.lang,document.documentElement.dir=a.lang==="ar"?"rtl":"ltr",document.body.classList.toggle("is-ltr",a.lang==="en"),a.data?.user||He())te();else{const n=ba(window.location.hash);if(n?.mode==="activate")wt(n.token);else if(n?.mode==="reset")Ze(n.token);else{const o=document.getElementById("login-email")?.value||"",u=document.getElementById("login-password")?.value||"",m=!!document.getElementById("forgot-form");if(ae("",m?"forgot":"login"),o){const y=document.getElementById("login-email");y&&(y.value=o)}if(u){const y=document.getElementById("login-password");y&&(y.value=u)}}}return}if(d==="quick-fill-login"){const n=r.closest('[data-action="quick-fill-login"]'),o=document.getElementById("login-email"),u=document.getElementById("login-password"),m=n?.dataset?.email||"demo@darc-design.bond",y=n?.dataset?.pass||"demo123456";if(o&&(o.value=m,o.dispatchEvent(new Event("input",{bubbles:!0})),o.dispatchEvent(new Event("change",{bubbles:!0}))),u&&(u.value=y,u.dispatchEvent(new Event("input",{bubbles:!0})),u.dispatchEvent(new Event("change",{bubbles:!0}))),n?.dataset?.autosubmit==="true"){const v=document.getElementById("login-form");v&&(typeof v.requestSubmit=="function"?v.requestSubmit():v.dispatchEvent(new Event("submit",{cancelable:!0,bubbles:!0})))}return}if(d==="goto-forgot"){e.preventDefault(),typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#forgot"),ae("","forgot");return}if(d==="goto-login"){e.preventDefault(),typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#login"),ae();return}if(d==="toggle-password-visibility"){e.preventDefault();const n=r.closest('[data-action="toggle-password-visibility"]'),o=n?.dataset.target;if(o){const u=document.getElementById(o);if(u){const m=u.type==="password";u.type=m?"text":"password",n.innerHTML=m?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'}}return}if(d==="reset-demo-sandbox"){try{h(t("جاري إعادة ضبط بيانات العرض التجريبي...","Resetting demo sandbox..."),!1);const n=await S("/api/demo/reset",{method:"POST"});n&&n.data&&(a.data=n.data,Ce(n.data),te(),h(t("تمت إعادة ضبط البيانات بنجاح","Demo data reset successfully"),!1))}catch(n){h(n.message,!0)}return}if(d==="toggle-sidebar"){a.sidebarOpen=!a.sidebarOpen,document.querySelector(".sidebar")?.classList.toggle("open",a.sidebarOpen),document.querySelector(".sidebar-backdrop")?.classList.toggle("visible",a.sidebarOpen);return}if(d==="logout"){typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("logout");let n=!1;try{await S("/api/auth/logout",{method:"POST"}),n=!0}catch{}n?Sa():Ta("logout"),Ue(!1),$e.clear(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{await Ie()}catch{try{localStorage.removeItem("darc_offline_bootstrap"),localStorage.removeItem("darc_offline_mutations_queue"),localStorage.removeItem("darc_offline_queue")}catch{}}De(),Ia(),Ca(),a.data=null,a.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),ae();return}if(d==="register-admin-passkey"){if(!_()||Re())return;const n=typeof navigator<"u"&&/Mac|iPhone|iPad/i.test(navigator.userAgent||"")?"Apple Passkey":"Device Passkey";try{const o=await Rn(n);o?.passkey&&(a._adminPasskeys=[...a._adminPasskeys||[],o.passkey],I(),h(t("تم تسجيل Apple Passkey بنجاح.","Apple Passkey registered successfully.")))}catch(o){h(o?.message||t("فشل تسجيل Apple Passkey.","Failed to register Apple Passkey."),!0)}return}if(d==="delete-admin-passkey"){if(!_()||Re())return;const n=r.dataset.credId;if(!n)return;try{const o=await S(`/api/auth/passkeys/${encodeURIComponent(n)}`,{method:"DELETE"});a._adminPasskeys=(a._adminPasskeys||[]).filter(u=>u.id!==n),typeof o?.requirePasskey2fa=="boolean"&&(a._requirePasskey2fa=o.requirePasskey2fa),I(),h(t("تم حذف مفتاح المرور.","Passkey removed."))}catch(o){h(o?.message||t("تعذر حذف مفتاح المرور.","Failed to remove passkey."),!0)}return}if(d==="toggle-passkey-2fa"){if(!_()||Re())return;const n=!!r.checked;try{const o=await S("/api/auth/passkeys/settings",{method:"PATCH",body:JSON.stringify({requirePasskey2fa:n})});a._requirePasskey2fa=!!o?.requirePasskey2fa,h(a._requirePasskey2fa?t("تم تفعيل التحقق الثنائي بـ Apple Passkey.","Apple Passkey 2FA enabled."):t("تم إيقاف التحقق الثنائي بـ Apple Passkey.","Apple Passkey 2FA disabled."))}catch(o){r.checked=!n,h(o?.message||t("تعذر تحديث إعداد التحقق الثنائي.","Failed to update 2FA setting."),!0)}return}if(d==="logout-all"){typeof window<"u"&&typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("logout_all");let n=!1;try{await S("/api/auth/logout-all",{method:"POST"}),n=!0}catch{}n?Sa():Ta("logout-all"),Ue(!1),$e.clear(),typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{await Ie()}catch{try{localStorage.removeItem("darc_offline_bootstrap"),localStorage.removeItem("darc_offline_mutations_queue"),localStorage.removeItem("darc_offline_queue")}catch{}}De(),Ia(),Ca(),a.data=null,a.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),ae();return}if(d==="open-omnisearch"){rn();return}if(d==="close-omnisearch"){Je();return}if(d==="open-cheatsheet"){document.querySelector('.modal[data-modal="cheatsheet"], .modal-cheatsheet')?O():va();return}if(d==="close-modal"){if(!ta())return;a._activeDeepLinkTaskId=null,O();return}if(d==="task-set-status"){if(r.disabled)return;const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;const o=r.dataset.status;if(!o)return;cn(n,o),ge(n);return}if(d==="task-set-priority"){if(r.disabled)return;const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;const o=r.dataset.priority;if(!o)return;pn(n,o),ge(n);return}if(d==="task-set-assignee"){if(r.disabled)return;const n=document.getElementById("task-form"),o=document.getElementById("task-primary-assignee");if(!n||n.dataset.readonly==="true"||o?.disabled)return;aa(n,r.dataset.userId??""),ge(n);return}if(d==="task-assign-me"){const n=document.getElementById("task-form"),o=document.getElementById("task-primary-assignee"),u=a.data?.user?.id;if(!n||n.dataset.readonly==="true"||o?.disabled||!u)return;aa(n,u),ge(n);return}if(d==="task-quick-date"){const n=document.getElementById("task-form"),o=document.getElementById("task-due-date"),u=document.getElementById("task-start-date");if(!n||n.dataset.readonly==="true"||!o||o.disabled)return;const m=r.dataset.dateOffset;let y=fn(m);if(!y)return;u?.value&&y<u.value&&(y=u.value),o.value=y,mn(y),ge(n);return}if(d==="toggle-task-library"){if(r.disabled)return;const n=document.getElementById("task-library-dropdown"),o=document.getElementById("task-library-trigger"),u=document.getElementById("task-library-options"),m=document.getElementById("task-library-search"),y=document.getElementById("task-template-select");if(!n||!o)return;n.style.display!=="none"&&n.style.display!==""?(n.style.display="none",o.setAttribute("aria-expanded","false")):(u&&(u.innerHTML=sa(a.data?.templates||[],y?.value||"",m?.value||"")),n.style.display="block",o.setAttribute("aria-expanded","true"),m&&m.focus());return}if(d==="select-task-template"){const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;gn(n,r.dataset.templateId??""),ge(n);return}if(d==="task-pick-collaborator"){const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;const o=r.dataset.uid;if(!o)return;const{selectedUserIds:u,selectedExternals:m}=Xe();lt(u.includes(o)?u.filter(y=>y!==o):[...u,o],m,!0);return}if(d==="task-add-external"){const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;yn();return}if(d==="task-remove-collaborator"){const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;const o=r.dataset.uid;if(!o)return;const{selectedUserIds:u,selectedExternals:m}=Xe();lt(u.filter(y=>y!==o),m,!0);return}if(d==="task-remove-external"){const n=document.getElementById("task-form");if(!n||n.dataset.readonly==="true")return;const o=r.dataset.ext;if(!o)return;const{selectedUserIds:u,selectedExternals:m}=Xe();lt(u,m.filter(y=>y!==o),!0);return}if(d==="toggle-task-extra-options"){const n=document.getElementById("task-extra-options"),o=document.getElementById("task-extra-options-toggle")||r;if(!n)return;const u=n.style.display!=="none"&&n.style.display!=="";n.style.display=u?"none":"block",o.setAttribute("aria-expanded",u?"false":"true");return}if(d==="switch-task-modal-tab"){const n=r.dataset.tab,o=document.getElementById("task-modal-shell");if(!n||!o)return;o.dataset.activeTab=n,document.querySelectorAll("#task-modal-tabs .task-modal-tab").forEach(u=>{const m=u.dataset.tab===n;u.classList.toggle("is-active",m),u.setAttribute("aria-selected",m?"true":"false")}),o.querySelectorAll("[data-task-panel]").forEach(u=>{u.classList.toggle("is-tab-active",u.dataset.taskPanel===n)});return}if(d==="show-notifications"){document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?O():(qe(),!Re()&&(typeof navigator>"u"||navigator.onLine!==!1)&&La());return}if(d==="delete-notification"){e.stopPropagation();const n=r.dataset.notificationId||r.closest("[data-notification-id]")?.dataset.notificationId;if(!n)return;const o=`notif_del_${n}`;if(j.has(o))return;j.add(o);const u=a.data?.notifications||[],m=u.findIndex(v=>v.id===n),y=m!==-1?u[m]:null;a.data?.notifications&&(a.data.notifications=u.filter(v=>v.id!==n)),ee(),de(),S(`/api/notifications/${encodeURIComponent(n)}`,{method:"DELETE",skipCrossTabBroadcast:!0}).then(()=>{Et(n),We({table:"notifications",action:"DELETE",record:{id:n,userId:a.data?.user?.id}})}).catch(v=>{console.warn("[Notifications] Failed to delete notification:",v),y&&a.data&&(Array.isArray(a.data.notifications)||(a.data.notifications=[]),a.data.notifications.some(w=>w.id===n)||a.data.notifications.splice(Math.min(m,a.data.notifications.length),0,y),ee(),de()),h(v.message||t("تعذر حذف الإشعار.","Failed to delete notification."),!0)}).finally(()=>{j.delete(o)});return}if(d==="clear-read-notifications"){if(e.stopPropagation(),!(a.data?.notifications||[]).filter(u=>Ge(u)).length)return;const n="notif_clear_read";if(j.has(n))return;j.add(n);const o=[...a.data?.notifications||[]];a.data?.notifications&&(a.data.notifications=o.filter(u=>!Ge(u))),ee(),de(),S("/api/notifications/clear-read",{method:"POST",skipCrossTabBroadcast:!0}).then(()=>{We({table:"notifications",action:"CLEAR_READ",record:{userId:a.data?.user?.id}}),h(t("تم مسح التنبيهات المقروءة بنجاح.","Read notifications cleared successfully."))}).catch(u=>{console.warn("[Notifications] Failed to clear read notifications:",u),a.data&&(a.data.notifications=o,ee(),de()),h(u.message||t("تعذر مسح التنبيهات المقروءة.","Failed to clear read notifications."),!0)}).finally(()=>{j.delete(n)});return}if(d==="filter-notifications"){e.stopPropagation(),a.notificationTab=r.dataset.tab||r.closest("[data-tab]")?.dataset.tab||"all",qe();return}if(d==="toggle-notification-read"){e.stopPropagation();const n=r.dataset.notificationId||r.closest("[data-notification-id]")?.dataset.notificationId;if(!n)return;const o=`notif_toggle_${n}`;if(j.has(o))return;const u=(a.data?.notifications||[]).find(w=>w.id===n);if(!u)return;j.add(o);const m=u.read,y=u.readAt,v=!Ge(u);u.read=v,u.readAt=v?new Date().toISOString():null,ee(),de(),S(`/api/notifications/${encodeURIComponent(n)}`,{method:"PATCH",skipCrossTabBroadcast:!0,body:JSON.stringify({read:v})}).then(w=>{w?.notification&&Object.assign(u,w.notification),Et(n),We({table:"notifications",action:"UPDATE",record:w?.notification||u}),ee(),de()}).catch(w=>{console.warn("[Notifications] Failed to toggle read status in background:",w),u.read=m,u.readAt=y,ee(),de(),h(w.message||t("تعذر تحديث حالة الإشعار.","Failed to update notification status."),!0)}).finally(()=>{j.delete(o)});return}if(d==="enable-browser-notifications"){e.stopPropagation(),Ln().then(n=>{n.status==="granted"?(h(t("تم تفعيل إشعارات المتصفح بنجاح!","Browser notifications enabled successfully!")),at({title:t("فريق دارك للتصميم","DARC Design Team"),body:t("إشعارات المتصفح والنظام تعمل بنجاح الآن على هذا الجهاز.","Browser & system notifications are now active on this device."),icon:"/favicon.ico"})):n.status==="denied"?h(t("تم حظر الإشعارات في إعدادات المتصفح. يمكنك السماح بها من أيقونة إعدادات الموقع/القفل.","Notifications are blocked in browser settings. You can allow them via the lock icon beside the address bar."),!0):n.status==="ios_guide_shown"||(h(t("التنبيهات التفاعلية والصوتية مفعلة بنجاح على هذا المتصفح","Interactive in-app alerts and sounds are active on this browser")),at({title:t("فريق دارك للتصميم","DARC Design Team"),body:t("تم تفعيل التنبيهات الصوتية والتفاعلية بنجاح على هذا الجهاز.","Interactive alerts & sound notifications active on this device."),icon:"/favicon.ico"})),document.querySelector('.modal[data-modal="notifications"], .modal-notifications')?qe():a.view==="settings"&&I()});return}if(d==="show-ios-notification-guide"){e.stopPropagation(),Bn();return}if(d==="test-in-app-notification"){e.stopPropagation(),at({title:t("تنبيه فحص النظام الصوتي","Audio & Haptic System Test"),body:t("النغمة التنبيهية والاهتزاز يعملان بنجاح على هذا الهاتف!","Chime and haptic vibration operating smoothly on this phone!"),icon:"/favicon.ico"});return}if(d==="send-test-notification"){e.stopPropagation();const n=a.lang==="en"?"en":"ar";h(t("جاري إرسال إشعار تجريبي من السيرفر...","Sending test notification from server...")),S("/api/notifications/test",{method:"POST",skipCrossTabBroadcast:!0,body:JSON.stringify({lang:n,titleAr:"إشعار فحص النظام المباشر",titleEn:"Live System Test",messageAr:"إشعار فحص النظام المباشر — السيرفر والربط اللحظي يعملان بكفاءة",messageEn:"Live System Test — Backend and Realtime are operating smoothly"})}).then(async o=>{h(t("تم إرسال الإشعار من السيرفر بنجاح!","Test notification dispatched from server!"));const u=o?.notification,m=n==="ar"?u?.titleAr||u?.titleEn||"إشعار فحص النظام المباشر":u?.titleEn||u?.titleAr||"Live System Test",y=n==="ar"?u?.messageAr||u?.bodyAr||u?.content||u?.messageEn||"السيرفر والربط اللحظي يعملان بكفاءة على كافة الأجهزة!":u?.messageEn||u?.bodyEn||(u?.content!==u?.titleAr&&u?.content!==u?.messageAr?u?.content:"")||u?.messageAr||"Backend and realtime operating smoothly on all devices!";at({title:m,body:y,icon:"/favicon.ico"}),o&&o.notification?(a.data.notifications||(a.data.notifications=[]),a.data.notifications.some(v=>v.id===o.notification.id)||a.data.notifications.unshift(o.notification),a.notificationTab==="read"&&(a.notificationTab="all"),Et(o.notification.id),We({table:"notifications",action:"INSERT",record:o.notification}),ee(),de()):(a.notificationTab==="read"&&(a.notificationTab="all"),await La())}).catch(o=>{h(o.message||t("فشل إرسال الإشعار التجريبي","Failed to send test notification"),!0)});return}if(d==="play-test-chime"){e.stopPropagation(),Pn(),h(t("تم تشغيل النغمة التنبيهية","Notification chime played"));return}if(d==="test-browser-notification"){e.stopPropagation(),at({title:t("فريق دارك للتصميم — فحص التنبيه","DARC Design Team — Alert Test"),body:t("هذا اختبار لإشعار المتصفح والجوال — يعمل بنجاح فائق!","This is a test notification for browser & mobile — working smoothly!"),icon:"/favicon.ico"}).then(()=>{h(t("تم إرسال إشعار الفحص بنجاح على هذا الجهاز!","Test alert dispatched successfully on this device!"))});return}if(d==="read-notification"){if(r.dataset.action==="delete-notification"||r.closest('[data-action="delete-notification"]')||r.dataset.action==="toggle-notification-read"||r.closest('[data-action="toggle-notification-read"]'))return;const n=r.dataset.notificationId||r.closest("[data-notification-id]")?.dataset.notificationId,o=(a.data?.notifications||[]).find(w=>w.id===n);if(o&&!Ge(o)){const w=o.read,x=o.readAt;o.read=!0,o.readAt=new Date().toISOString(),ee(),n&&S(`/api/notifications/${encodeURIComponent(n)}`,{method:"PATCH",skipCrossTabBroadcast:!0,body:JSON.stringify({read:!0})}).then(E=>{E?.notification&&Object.assign(o,E.notification),Et(n),We({table:"notifications",action:"UPDATE",record:E?.notification||o}),ee()}).catch(E=>{console.warn("[Notifications] Failed to patch read status in background:",E),o.read=w,o.readAt=x,ee(),de(),h(E.message||t("تعذر تحديث حالة الإشعار.","Failed to update notification status."),!0)})}const u=r.dataset.taskId||o?.taskId,m=r.dataset.documentId||o?.documentId,y=r.dataset.projectId||o?.projectId,v=r.dataset.type||o?.type;if(!u&&!m&&!y){qe();return}if(O(!0),m){const{openDocumentPreviewModal:w}=await ce(async()=>{const{openDocumentPreviewModal:x}=await import("./feature-documents-Da8Q0XYP.js").then(E=>E.n);return{openDocumentPreviewModal:x}},__vite__mapDeps([0]));w(m);return}if(u){let w=(a.data?.tasks||[]).find(x=>x.id===u);if(w){w.projectId&&(a.activeProjectId=w.projectId),ye(w);return}try{const x=await S(`/api/tasks/${u}`);if(x&&x.id){a.data.tasks||(a.data.tasks=[]),a.data.tasks.push(x),x.projectId&&(a.activeProjectId=x.projectId),ye(x);return}}catch(x){console.warn("[Notifications] Failed to fetch task on demand:",x)}}if(v==="document_review"&&y){a.activeProjectId=y,a.projectTab="drawings",se("project-detail",y);return}if(y){a.activeProjectId=y,se("project-detail",y);return}await ie();return}if(d==="mark-all-notifications-read"){e.stopPropagation();const n="notif_read_all";if(j.has(n))return;j.add(n);const o=a.data?.notifications||[],u=o.map(y=>({n:y,read:y.read,readAt:y.readAt})),m=new Date().toISOString();o.forEach(y=>{y.read=!0,y.readAt=y.readAt||m}),ee(),de();try{await S("/api/notifications/read-all",{method:"POST",skipCrossTabBroadcast:!0}),We({table:"notifications",action:"MARK_ALL_READ",record:{userId:a.data?.user?.id,readAt:m}}),h(t("تم تحديد كافة التنبيهات كمقروءة.","All notifications marked as read."))}catch(y){u.forEach(({n:v,read:w,readAt:x})=>{v.read=w,v.readAt=x}),ee(),de(),h(y.message||t("تعذر تحديد التنبيهات كمقروءة.","Failed to mark notifications as read."),!0)}finally{j.delete(n)}return}if(d==="toggle-project-menu"){i&&(i.style.display=i.style.display==="none"?"block":"none");return}if(d==="toggle-doc-view"){const n=r.dataset.viewMode||(a.docViewMode==="grid"?"table":"grid");a.docViewMode=n;try{localStorage.setItem("darc_doc_view_mode",n)}catch{}I();return}if(d==="preview-doc"){const n=r.dataset.docId||r.closest("[data-doc-id]")?.dataset.docId;if(n){const o=`preview_doc_${n}`;if(j.has(o))return;j.add(o);try{const{openDocumentPreviewModal:u}=await Ht();await u(n)}finally{j.delete(o)}}return}if(d==="copy-doc-link"){const n=r.dataset.docId||r.closest("[data-doc-id]")?.dataset.docId,o=a.data?.documents?.find(u=>u.id===n);if(o){const u=r.closest("button")||r,{handleCopyDocLink:m}=await Ht();await m(o,u)}return}if(d==="download-doc"){const n=r.dataset.docId||r.closest("[data-doc-id]")?.dataset.docId;if(n){const o=`download_doc_${n}`;if(j.has(o))return;j.add(o);try{const{downloadDocument:u}=await Ht();await u(n)}finally{j.delete(o)}}return}if(d==="trigger-upload"){const n=document.getElementById("upload-progress-container");if(!n||n.style.display==="none"){const o=document.getElementById("task-upload-input");o&&o.click()}return}if(d==="open-upload-drawing-modal"){const{openUploadDrawingModal:n}=await ce(async()=>{const{openUploadDrawingModal:o}=await import("./feature-documents-Da8Q0XYP.js").then(u=>u.t);return{openUploadDrawingModal:o}},__vite__mapDeps([0]));n(r.dataset.projectId||null);return}if(d==="sync-drive-documents"){const n="sync_drive_documents";if(j.has(n))return;j.add(n);const o=r.innerHTML;r.disabled=!0,r.style.opacity="0.65",r.innerHTML=`${b("refresh",14)} <span>${t("جاري المزامنة...","Syncing...")}</span>`;try{const u=await S("/api/documents/sync-drive",{method:"POST"}),m=Number(u?.checked||0),y=Number(u?.removed||0);if(y>0){const v=new Set(u?.removedIds||[]);Array.isArray(a.data?.documents)&&(a.data.documents=a.data.documents.filter(w=>!v.has(w.id))),h(t(`تمت المزامنة: تم فحص ${m} ملف وإزالة ${y} سجل محذوف من Google Drive.`,`Synced: checked ${m} files and removed ${y} deleted Drive records.`)),te()}else h(t(`جميع الملفات متزامنة (${m} ملف سليم في Google Drive).`,`All files are in sync (${m} healthy files in Google Drive).`))}catch(u){h(u?.message||t("تعذر إتمام المزامنة مع Google Drive","Google Drive sync failed"),!0)}finally{j.delete(n),r&&r.isConnected&&(r.disabled=!1,r.style.opacity="",r.innerHTML=o)}return}if(d==="new-project"){document.querySelector('.modal[data-modal="project"], #project-form')?O():ht();return}if(d==="edit-project"){const n=a.data.projects.find(o=>o.id===r.dataset.projectId);n&&ht(n);return}if(d==="clone-project"){const n=a.data.projects.find(o=>o.id===r.dataset.projectId);n&&tn(n);return}if(d==="rename-doc"){const n=r.dataset.docId;if(!n)return;const o=`rename_doc_${n}`;if(j.has(o))return;const u=a.data?.documents?.find(w=>w.id===n);if(!u)return;const m=window.prompt(t("أدخل الاسم الجديد:","Enter new name:"),u.originalName);if(m===null)return;const y=m.trim();if(!y||y===u.originalName)return;if(oa(y)){h(t("صيغة أو اسم الملف غير مسموح به لأسباب أمنية.","File name or extension is not permitted for security reasons."),!0);return}j.add(o);const v=u.originalName;r.disabled=!0;try{const w=await S(`/api/documents/${encodeURIComponent(n)}`,{method:"PATCH",body:JSON.stringify({originalName:y})});u.originalName=w?.document?.originalName||y,$e.revoke(v),$e.revoke(n),w?.queued&&Ce(a.data),await ie(!0);const x=u.taskId||u.task_id,E=x?a.data?.tasks?.find(P=>P.id===x):null;if(E){const P=document.getElementById("task-documents-list");P&&(P.innerHTML=Vt(E))}h(t("تمت إعادة تسمية المستند بنجاح.","Document renamed successfully."))}catch(w){u.originalName=v,h(w.message,!0)}finally{j.delete(o),r.disabled=!1}return}if(d==="go-to-trash"){a.settingsSection="trash",a.trashLoaded=!1,se("settings");return}if(d==="delete-doc"){const n=r.dataset.docId;if(!n)return;const o=`delete_doc_${n}`;if(j.has(o)||!window.confirm(t("هل أنت متأكد من نقل هذا المستند إلى سلة المهملات؟ يمكنك استعادته خلال 30 يوماً.","Are you sure you want to move this document to trash? You can restore it within 30 days.")))return;j.add(o);const u=(a.data?.documents||[]).findIndex(v=>v.id===n),m=u!==-1?a.data.documents[u]:null,y=m?.taskId||m?.task_id;r.disabled=!0;try{const v=await S(`/api/documents/${encodeURIComponent(n)}`,{method:"DELETE"});if(a.data?.documents&&(a.data.documents=a.data.documents.filter(w=>w.id!==n)),$e.revoke(n),m?.originalName&&$e.revoke(m.originalName),v?.queued&&Ce(a.data),a.trashLoaded=!1,await ie(!0),h(t("تم نقل المستند إلى سلة المهملات بنجاح.","Document moved to trash successfully.")),y){const w=a.data?.tasks?.find(x=>x.id===y);if(w){const x=document.getElementById("task-documents-list");x&&(x.innerHTML=Vt(w)),Ct(y)}}}catch(v){m&&Array.isArray(a.data?.documents)&&!a.data.documents.some(w=>w.id===n)&&a.data.documents.splice(Math.min(u,a.data.documents.length),0,m),h(v.message,!0)}finally{j.delete(o),r.disabled=!1}return}if(d==="delete-project"){if(!window.confirm(t("هل أنت متأكد من رغبتك بحذف هذا المشروع؟ سيتم أرشفته.","Are you sure you want to delete this project? It will be archived.")))return;const n=[...a.data.projects||[]];a.data.projects=a.data.projects.filter(o=>o.id!==r.dataset.projectId),O(),se("projects"),h(t("جاري حذف المشروع...","Deleting project..."));try{await S(`/api/projects/${r.dataset.projectId}`,{method:"DELETE"}),a.trashLoaded=!1,typeof navigator<"u"&&navigator.onLine&&await ie(!0),h(t("تم حذف المشروع بنجاح.","Project deleted successfully."))}catch(o){a.data.projects=n,I(),h(o.message,!0)}return}if(d==="delete-task"){const n=r.dataset.taskId;if(!n)return;const o=`delete_task_${n}`;if(j.has(o)||!window.confirm(t("هل أنت متأكد من حذف هذه المهمة؟ سيتم نقلها لسلة المهملات.","Are you sure you want to delete this task? It will be moved to trash.")))return;j.add(o);const u=(a.data.tasks||[]).findIndex(v=>v.id===n),m=u!==-1?a.data.tasks[u]:null;a.data.tasks=(a.data.tasks||[]).filter(v=>v.id!==n),a._activeDeepLinkTaskId=null;const y=document.getElementById("task-form");y&&delete y.dataset.dirty,O(),I(),h(t("جاري حذف المهمة...","Deleting task..."));try{await S(`/api/tasks/${encodeURIComponent(n)}`,{method:"DELETE"}),a.trashLoaded=!1,typeof navigator<"u"&&navigator.onLine&&await ie(!0),h(t("تم حذف المهمة بنجاح.","Task deleted successfully."))}catch(v){m&&(Array.isArray(a.data.tasks)||(a.data.tasks=[]),a.data.tasks.some(w=>w.id===n)||a.data.tasks.splice(Math.min(u,a.data.tasks.length),0,m)),I(),h(v.message,!0)}finally{j.delete(o)}return}if(d==="edit-task-comment"){const n=r.dataset.commentId,o=r.dataset.taskId;if(!n||!o)return;const u=`edit_comment_${n}`;if(j.has(u))return;const m=(a.data.comments||[]).find(w=>w.id===n);if(!m)return;const y=window.prompt(t("تعديل التعليق:","Edit comment:"),m.content);if(y===null)return;const v=y.trim();if(!v){h(t("لا يمكن ترك التعليق فارغاً.","Comment cannot be empty."),!0);return}if(v===m.content)return;j.add(u),r.disabled=!0,r.classList.add("is-loading");try{const w=await S(`/api/tasks/${encodeURIComponent(o)}/comments/${encodeURIComponent(n)}`,{method:"PATCH",body:JSON.stringify({content:v})});if(w.comment){const x=(a.data.comments||[]).findIndex(z=>z.id===n);x!==-1&&(a.data.comments[x]=w.comment);const E=(a.data.tasks||[]).find(z=>z.id===o)||{id:o},P=document.getElementById("task-comments-list");P&&(P.innerHTML=Yt(E)),h(t("تم تعديل التعليق بنجاح.","Comment updated successfully."))}}catch(w){h(w.message,!0)}finally{j.delete(u),r.disabled=!1,r.classList.remove("is-loading")}return}if(d==="delete-task-comment"){const n=r.dataset.commentId,o=r.dataset.taskId;if(!n||!o)return;const u=`delete_comment_${n}`;if(j.has(u)||!window.confirm(t("هل أنت متأكد من حذف هذا التعليق؟","Are you sure you want to delete this comment?")))return;j.add(u),r.disabled=!0,r.classList.add("is-loading");try{await S(`/api/tasks/${encodeURIComponent(o)}/comments/${encodeURIComponent(n)}`,{method:"DELETE"}),a.data.comments&&(a.data.comments=a.data.comments.filter(v=>v.id!==n));const m=(a.data.tasks||[]).find(v=>v.id===o)||{id:o},y=document.getElementById("task-comments-list");y&&(y.innerHTML=Yt(m)),Ct(o),h(t("تم حذف التعليق بنجاح.","Comment deleted successfully."))}catch(m){h(m.message,!0)}finally{j.delete(u),r.disabled=!1,r.classList.remove("is-loading")}return}if(d==="manual-sync"){if(typeof navigator<"u"&&!navigator.onLine){h(t("أنت في وضع عدم الاتصال حالياً. كافة العمليات محفوظة محلياً وستُرفع تلقائياً عند عودة الاتصال.","You are currently offline. Changes are saved locally and will auto-sync on reconnect."),!1);return}const n=ca();if(!n.length){h(t("جميع البيانات متزامنة ومحدثة بالكامل مع الخادم السحابي.","All data is completely synchronized with cloud server."),!1);return}h(t(`جاري مزامنة ${n.length} عمليات معلقة مع السيرفر...`,`Syncing ${n.length} pending actions with server...`),!1);const o=await la(S);if(o.synced>0){if(h(t(`تمت مزامنة ${o.synced} عمليات بنجاح!`,`Successfully synced ${o.synced} actions!`),!1),await pe(),a.data?.user?.customFields?.calendarSystem){a.calendarSystem=a.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",a.calendarSystem)}catch{}}}else o.failed>0?h(t(`فشلت مزامنة ${o.failed} عمليات، يرجى المحاولة لاحقاً.`,`Failed to sync ${o.failed} actions, please try again.`),!0):o.deadLettered>0&&h(t(`تعذر مزامنة ${o.deadLettered} عمليات لرفضها من الخادم وتم نقلها لسجل العمليات المرفوضة.`,`${o.deadLettered} action(s) were rejected by the server and moved to the dead-letter log.`),!0);return}if(d==="new-task"){document.querySelector('.modal[data-modal="task"], #task-form')?O():ye(null,null,r.dataset.projectId);return}if(d==="new-user"){if(!_()&&!A("manage_users")){h(t("غير مصرح لك بإضافة مستخدمين جدد.","Permission denied to create new users."),!0);return}const{openUserModal:n}=await ce(async()=>{const{openUserModal:o}=await import("./feature-settings-D_qnLfEt.js").then(u=>u.t);return{openUserModal:o}},__vite__mapDeps([0]));n();return}if(d==="new-role"){if(!_()&&!A("manage_roles")){h(t("غير مصرح لك بإنشاء أدوار جديدة.","Permission denied to create new roles."),!0);return}const{openRoleModal:n}=await ce(async()=>{const{openRoleModal:o}=await import("./feature-settings-D_qnLfEt.js").then(u=>u.t);return{openRoleModal:o}},__vite__mapDeps([0]));n();return}if(d==="new-template"){Xt();return}if(d==="edit-template"){const n=a.data.templates.find(o=>o.id===r.dataset.templateId);n&&Xt(n);return}if(d==="delete-template"){if(!window.confirm(t("هل أنت متأكد من حذف هذا القالب؟","Are you sure you want to delete this template?")))return;const n=[...a.data.templates||[]];a.data.templates=a.data.templates.filter(o=>o.id!==r.dataset.templateId),I(),O();try{await S(`/api/templates/${r.dataset.templateId}`,{method:"DELETE"}),await ie(!0),h(t("تم حذف القالب.","Template deleted."))}catch(o){a.data.templates=n,I(),h(o.message,!0)}return}if(d==="open-project"){a.projectTab="tasks",a.projectMemberFilter=null,se("project-detail",r.dataset.projectId);return}if(d==="filter-by-member"){const n=r.dataset.memberId;a.projectMemberFilter=a.projectMemberFilter===n?null:n,a.projectTab="tasks",requestAnimationFrame(()=>I());return}if(d==="clear-member-filter"){a.projectMemberFilter=null,requestAnimationFrame(()=>I());return}if(d==="back-to-projects"){a.projectMemberFilter=null,se("projects",null);return}if(d==="project-tab"){a.projectTab=r.dataset.tab;try{if(typeof window<"u"&&a.activeProjectId&&(window._isInternalNav=!0,window.location.hash=`project-detail?id=${encodeURIComponent(a.activeProjectId)}&tab=${encodeURIComponent(a.projectTab)}`),typeof sessionStorage<"u"){const o=sessionStorage.getItem("darc_last_route"),u=o?JSON.parse(o):{};u.view="project-detail",u.activeProjectId=a.activeProjectId,u.projectTab=a.projectTab,sessionStorage.setItem("darc_last_route",JSON.stringify(u))}}catch{}r.closest(".detail-tabs")?.querySelectorAll(".detail-tab").forEach(o=>o.classList.toggle("active",o===r));const n=document.getElementById("main-content");n&&(n.scrollTop=0),requestAnimationFrame(()=>I());return}if(d==="report-tab"){a.reportsTab=r.dataset.tab,r.closest(".detail-tabs")?.querySelectorAll(".detail-tab").forEach(o=>o.classList.toggle("active",o===r));const n=document.getElementById("main-content");n&&(n.scrollTop=0),requestAnimationFrame(()=>I());return}if(d==="toggle-timeline-view"){a.timelineView=r.dataset.viewMode||"gantt",requestAnimationFrame(()=>I());return}if(d==="toggle-timeline-scale"){a.timelineScale=r.dataset.scale||"month",requestAnimationFrame(()=>I());return}if(d==="prev-calendar-month"){const n=a.calendarDate?new Date(a.calendarDate):new Date;n.setMonth(n.getMonth()-1),a.calendarDate=n,requestAnimationFrame(()=>I());return}if(d==="next-calendar-month"){const n=a.calendarDate?new Date(a.calendarDate):new Date;n.setMonth(n.getMonth()+1),a.calendarDate=n,requestAnimationFrame(()=>I());return}if(d==="today-calendar-month"){a.calendarDate=new Date,requestAnimationFrame(()=>I());return}if(d==="open-task"){if(window._isDraggingTask||window._justDroppedAt&&Date.now()-window._justDroppedAt<400)return;const n=r.dataset.taskId||r.closest("[data-task-id]")?.dataset.taskId;if(!n)return;let o=(a.data?.tasks||[]).find(u=>u.id===n);if(o){ye(o);return}S(`/api/tasks/${encodeURIComponent(n)}`).then(u=>{u&&u.id?(a.data.tasks||(a.data.tasks=[]),a.data.tasks.some(m=>m.id===u.id)||a.data.tasks.push(u),ye(u)):h(t("تعذر العثور على المهمة أو تم نقلها لسلة المهملات.","Task not found or was moved to trash."),!0)}).catch(u=>{h(t("تعذر فتح المهمة: "+u.message,"Could not open task: "+u.message),!0)});return}if(d==="clear-task-filters"){a.taskFilter="all",a.taskProjectFilter="all",a.taskPriorityFilter="all",a.searches&&(a.searches.tasks=""),I();return}if(d==="task-filter"){a.taskFilter=r.dataset.filter,r.closest(".segmented-control, .view-toolbar-start")?.querySelectorAll(".segmented-tab, .filter-tab").forEach(o=>{const u=o===r;o.classList.toggle("active",u),o.getAttribute("role")==="tab"&&o.setAttribute("aria-selected",u?"true":"false")});const n=document.querySelector(".board, .tasks-board, .board-columns");if(n&&(a.view==="tasks"||a.view==="project-detail")){const o=n.querySelectorAll(".task-card");if(o.length){const u=new Map((a.data?.tasks||[]).map(m=>[m.id,m]));o.forEach(m=>{const y=u.get(m.dataset.taskId);y&&(m.style.display=da(y)?"":"none")}),n.querySelectorAll(".board-column").forEach(m=>{const y=m.querySelectorAll('.task-card:not([style*="display: none"])'),v=m.querySelector(".board-count");v&&(v.textContent=String(y.length));const w=m.querySelector(".empty");w&&(w.style.display=y.length===0?"":"none")});return}}requestAnimationFrame(()=>I());return}if(d==="template-category"){a.templateCategory=r.dataset.category,requestAnimationFrame(()=>I());return}if(d==="use-template"){if(!a.data.projects.length)return h(T("noProjects"),!0);ye(null,r.dataset.templateId,a.activeProjectId);return}if(d==="open-user-profile"){a.settingsSection="profile",se("settings");return}if(d==="open-user"){if(!_()&&!A("manage_users")&&!A("manage_existing_account_permissions")){h(t("غير مصرح لك بتعديل بيانات أو صلاحيات المستخدمين.","Permission denied to edit user accounts or permissions."),!0);return}const n=a.data.users.find(o=>o.id===r.dataset.userId);if(n){const{openUserModal:o}=await ce(async()=>{const{openUserModal:u}=await import("./feature-settings-D_qnLfEt.js").then(m=>m.t);return{openUserModal:u}},__vite__mapDeps([0]));o(n)}return}if(d==="impersonate-user"){if(Re()){h(t("خاصية تقمص الحسابات معطلة في بيئة العرض التجريبية لحماية الأمان.","Impersonation is disabled in demo sandbox mode."),!0);return}if(!_()){h(t("هذه الصلاحية خاصة بمدير النظام فقط.","Impersonation is restricted to system admin only."),!0);return}if(!window.confirm(t("هل أنت متأكد أنك تريد الدخول كـ هذا الحساب؟ للعودة ستحتاج لتسجيل الخروج والدخول بحسابك مجدداً.","Are you sure you want to impersonate this account? You will need to sign out and sign back in to return.")))return;try{await S(`/api/users/${r.dataset.userId}/impersonate`,{method:"POST"}),Ue(!0),$e.clear(),De();try{await Ie()}catch{}window.location.reload()}catch(n){h(n.message,!0)}return}if(d==="force-password-user"){if(!_()&&!A("manage_users")){h(t("غير مصرح لك بتعيين كلمة مرور للمستخدمين.","Permission denied to set user password."),!0);return}const n=a.data.users.find(o=>o.id===r.dataset.userId);n&&Ka(n);return}if(d==="invite-user"){if(!_()&&!A("manage_users")){h(t("غير مصرح لك بإرسال دعوات للمستخدمين.","Permission denied to invite users."),!0);return}try{const n=await S(`/api/users/${r.dataset.userId}/invite`,{method:"POST"});await ie(),h(n.emailConfigured?t("تم إرسال الدعوة.","Invitation sent."):t("تم تجهيز الدعوة، لكن مزود البريد غير مكوّن.","Invite prepared, but the email provider is not configured."))}catch(n){h(n.message,!0)}return}if(d==="deactivate-user"){if(!_()&&!A("manage_users")){h(t("غير مصرح لك بتعطيل حسابات المستخدمين.","Permission denied to deactivate users."),!0);return}if(!window.confirm(T("confirmDeactivate")))return;const n=r.dataset.userId,o=a.data.users.find(m=>m.id===n),u=o?o.status:null;o&&(o.status="inactive"),I(),O();try{await S(`/api/users/${n}`,{method:"DELETE"}),await ie(!0),h(t("تم تعطيل الحساب.","Account deactivated."))}catch(m){o&&(o.status=u),I(),h(m.message,!0)}return}if(d==="settings-section"){const n=r.dataset.section||"profile";if(!yt(n)){h(t("غير مصرح لك بالوصول لهذا القسم من الإعدادات.","Access denied to this settings section."),!0);return}a.settingsSection=n;try{if(typeof window<"u"&&(window._isInternalNav=!0,window.location.hash=`settings?section=${encodeURIComponent(a.settingsSection)}`),typeof sessionStorage<"u"){const u=sessionStorage.getItem("darc_last_route"),m=u?JSON.parse(u):{};m.view="settings",m.settingsSection=a.settingsSection,sessionStorage.setItem("darc_last_route",JSON.stringify(m))}}catch{}r.closest(".settings-nav")?.querySelectorAll("button").forEach(u=>u.classList.toggle("active",u===r));const o=()=>{const u=document.getElementById("main-content");u&&(u.scrollTop=0,u.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0),document.documentElement&&(document.documentElement.scrollTop=0),document.body&&(document.body.scrollTop=0)};o(),a.settingsSection==="security"&&_()&&!Re()&&S("/api/auth/passkeys",{silent:!0}).then(u=>{a._adminPasskeys=Array.isArray(u?.passkeys)?u.passkeys:[],a._requirePasskey2fa=!!u?.requirePasskey2fa,I()}).catch(()=>{a._adminPasskeys=[]}),a.settingsSection==="analytics"&&Ut().then(({fetchAnalyticsData:u})=>{u(!0).then(()=>{I(),o()}).catch(()=>{})}).catch(()=>{}),a.settingsSection==="vault"&&Gn().then(({fetchVaultData:u,attachVaultEvents:m})=>{u(!0).then(()=>{I(),o(),m()}).catch(()=>{})}).catch(()=>{}),a.settingsSection==="trash"&&!a.trashLoaded&&S("/api/trash").then(u=>{a.trash=Array.isArray(u)?u:u.trash||[...(u.projects||[]).map(m=>({...m,type:"project"})),...(u.tasks||[]).map(m=>({...m,type:"task"})),...(u.documents||[]).map(m=>({...m,type:"document"}))],a.trashLoaded=!0;try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(a.trash))}catch{}I(),o()}).catch(u=>console.error(u)),requestAnimationFrame(()=>{I(),o()});return}if(d==="refresh-analytics"){if(!yt("analytics")){h(t("غير مصرح لك بعرض وتحديث التحليلات والمراقبة.","Permission denied to view and refresh analytics."),!0);return}try{const{fetchAnalyticsData:n}=await Ut();await n(!0),I(),h(t("تم تحديث مؤشرات التحليلات والمراقبة الحية بنجاح.","Live observability and analytics refreshed successfully."))}catch(n){h(n.message,!0)}return}if(d==="test-anomaly-alert"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بإجراء محاكاة التنبيهات.","Permission denied to simulate anomaly alert."),!0);return}try{await S("/api/telemetry/test-anomaly",{method:"POST"});const{fetchAnalyticsData:n}=await Ut();await n(!0),await pe(!0),te(),h(t("تم رصد استهلاك زائد بنجاح وإرسال إشعار فوري لمركز التنبيهات!","Anomaly detected! Alert notification dispatched to Notification Center!"))}catch(n){h(n.message,!0)}return}if(d==="goto-diagnostics"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بالوصول لتشخيص الأعطال.","Permission denied to access diagnostics."),!0);return}a.settingsSection="diagnostics",typeof history<"u"&&history.replaceState&&history.replaceState(null,"","#settings?section=diagnostics"),I();return}if(d==="refresh-diagnostics"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بتحديث سجل الأعطال.","Permission denied to refresh diagnostics."),!0);return}try{const{fetchDiagnosticsData:n}=await Fe();await n(!0),I(),h(t("تم تحديث سجل الأخطاء وتشخيصات المستخدمين بنجاح.","Diagnostics and incidents refreshed successfully."))}catch(n){h(n.message,!0)}return}if(d==="test-incident-simulate"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بإجراء محاكاة للأعطال.","Permission denied to simulate error incidents."),!0);return}try{await S("/api/telemetry/test-error",{method:"POST"});const{fetchDiagnosticsData:n}=await Fe();await n(!0),await pe(!0),I(),h(t("تم رصد الخطأ وتوثيق خطوات المستخدم وإرسال بريد تنبيه للإدارة بنجاح!","Incident recorded with stack trace and alert email sent to admin!"))}catch(n){h(n.message,!0)}return}if(d==="test-diagnostic-email"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك باختبار إرسال البريد.","Permission denied to test alert email."),!0);return}try{await S("/api/telemetry/test-email",{method:"POST"}),h(t("تم إرسال رسالة اختبار التنبيهات البريدية للإدارة بنجاح!","Test alert email dispatched to admin successfully!"))}catch(n){h(n.message,!0)}return}if(d==="filter-diagnostics-user"){const n=r.dataset.userId||"all",{setDiagnosticsUserFilter:o}=await Fe();o(n),I();return}if(d==="clear-diagnostics-user-filter"){const{setDiagnosticsUserFilter:n}=await Fe();n("all"),I();return}if(d==="resolve-diagnostic-incident"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بمعالجة بلاغات الأعطال.","Permission denied to resolve incidents."),!0);return}const n=r.dataset.incidentId;if(n)try{await S(`/api/telemetry/incidents/${n}/resolve`,{method:"PATCH"});const{fetchDiagnosticsData:o}=await Fe();await o(!0),I(),h(t("تم تحديد المشكلة كمعالجة بنجاح","Incident marked as resolved"))}catch(o){h(o.message,!0)}return}if(d==="copy-debug-bundle"){const n=r.dataset.bundle;n&&typeof navigator<"u"&&navigator.clipboard&&navigator.clipboard.writeText(n).then(()=>{h(t("تم نسخ تقرير المشكلة الفني بالكامل للحافظة.","Full debug bundle copied to clipboard."))}).catch(()=>{h(t("فشل النسخ التلقائي للحافظة","Failed to copy to clipboard"),!0)});return}if(d==="restore-item"){if(!_()&&!A("manage_trash")){h(t("غير مصرح لك باستعادة العناصر المحذوفة.","Permission denied to restore deleted items."),!0);return}const n=r.dataset.type,o=r.dataset.id;if(!n||!o)return;const u=`restore_${n}_${o}`;if(j.has(u))return;j.add(u),r.disabled=!0;try{await S(`/api/restore/${encodeURIComponent(n)}/${encodeURIComponent(o)}`,{method:"POST"});const m=await S("/api/trash");a.trash=Array.isArray(m)?m:m.trash||[...(m.projects||[]).map(y=>({...y,type:"project"})),...(m.tasks||[]).map(y=>({...y,type:"task"})),...(m.documents||[]).map(y=>({...y,type:"document"}))];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(a.trash))}catch{}await ie(),h(t("تمت الاستعادة بنجاح.","Restored successfully."))}catch(m){h(m.message,!0)}finally{j.delete(u),r.disabled=!1}return}if(d==="filter-trash"){if(!_()&&!A("manage_trash"))return;a.trashFilter=r.dataset.filter,requestAnimationFrame(()=>I());return}if(d==="purge-trash-item"){if(!_()&&!A("manage_trash")){h(t("غير مصرح لك بحذف العناصر نهائياً من سلة المهملات.","Permission denied to permanently delete trash items."),!0);return}const n=r.dataset.type,o=r.dataset.id;if(!n||!o)return;const u=`purge_${n}_${o}`;if(j.has(u)||!window.confirm(t("هل أنت متأكد من الحذف النهائي لهذا العنصر؟ لا يمكن التراجع عن هذا الإجراء.","Are you sure you want to permanently delete this item? This action cannot be undone.")))return;j.add(u),r.disabled=!0;try{await S(`/api/trash/${encodeURIComponent(n)}/${encodeURIComponent(o)}`,{method:"DELETE"});const m=await S("/api/trash");a.trash=Array.isArray(m)?m:m.trash||[...(m.projects||[]).map(y=>({...y,type:"project"})),...(m.tasks||[]).map(y=>({...y,type:"task"})),...(m.documents||[]).map(y=>({...y,type:"document"}))];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache",JSON.stringify(a.trash))}catch{}I(),h(t("تم حذف العنصر نهائياً بنجاح.","Item permanently deleted."))}catch(m){h(m.message,!0)}finally{j.delete(u),r.disabled=!1}return}if(d==="empty-trash"){if(!_()&&!A("manage_trash")){h(t("غير مصرح لك بإفراغ سلة المهملات.","Permission denied to empty trash."),!0);return}if(!window.confirm(t("هل أنت متأكد تماماً من إفراغ سلة المهملات بالكامل؟ سيتم مسح كافة العناصر المحذوفة نهائياً ولا يمكن استرجاعها.","Are you sure you want to empty the entire recycle bin? All items will be permanently erased.")))return;try{await S("/api/trash/empty",{method:"DELETE"}),a.trash=[];try{typeof sessionStorage<"u"&&sessionStorage.setItem("darc_trash_cache","[]")}catch{}I(),h(t("تم إفراغ سلة المهملات بالكامل بنجاح.","Trash bin emptied successfully."))}catch(n){h(n.message,!0)}return}if(d==="open-role"){if(!_()&&!A("manage_roles")){h(t("غير مصرح لك بتعديل الأدوار والصلاحيات.","Permission denied to modify roles."),!0);return}const n=a.data.roles.find(o=>o.id===r.dataset.roleId);if(n){const{openRoleModal:o}=await ce(async()=>{const{openRoleModal:u}=await import("./feature-settings-D_qnLfEt.js").then(m=>m.t);return{openRoleModal:u}},__vite__mapDeps([0]));o(n)}return}if(d==="delete-role"){if(!_()&&!A("manage_roles")){h(t("غير مصرح لك بحذف الأدوار.","Permission denied to delete roles."),!0);return}if(!window.confirm(T("confirmDeleteRole")))return;const n=r.dataset.roleId,o=[...a.data.roles||[]];a.data.roles=a.data.roles.filter(u=>u.id!==n),I(),O();try{await S(`/api/roles/${n}`,{method:"DELETE"}),await ie(!0),h(t("تم حذف الدور.","Role deleted."))}catch(u){a.data.roles=o,I(),h(u.message,!0)}return}if(d==="export-csv"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}an();return}if(d==="print-portfolio-pdf"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لطباعة التقارير.","You do not have permission to print reports."),!0);return}sn();return}if(d==="export-disciplines-excel"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportDisciplinesExcel:n}=await It();await n();return}if(d==="export-team-workload-excel"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportTeamWorkloadExcel:n}=await It();await n();return}if(d==="export-risks-excel"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportRisksExcel:n}=await It();await n();return}if(d==="export-drawings-excel"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}const{exportDrawingsExcel:n}=await It();await n();return}if(d==="export-project"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}nn(r.dataset.projectId);return}if(d==="export-project-pdf"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}Qt(r.dataset.projectId,!1);return}if(d==="export-project-client-pdf"){if(!A("export_reports")&&!_()){h(t("ليس لديك صلاحية لتصدير التقارير.","You do not have permission to export reports."),!0);return}Qt(r.dataset.projectId,!0);return}if(d==="export-audit-xls"){if(!A("view_audit_logs")&&!_()){h(t("ليس لديك صلاحية لتصدير سجل الرقابة.","You do not have permission to export audit logs."),!0);return}const{exportAuditLogsXLS:n}=await qt();n();return}if(d==="print-audit-pdf"){if(!A("view_audit_logs")&&!_()){h(t("ليس لديك صلاحية لطباعة سجل الرقابة.","You do not have permission to print audit logs."),!0);return}const{printAuditReport:n}=await qt();n();return}if(d==="load-full-audit"){if(!_()&&!A("view_audit_logs")){h(t("غير مصرح لك باستعراض سجل التدقيق الكامل.","Permission denied to view full audit logs."),!0);return}const{fetchFullAuditHistory:n}=await qt();n();return}if(d==="reset-audit-filters"){a.auditFilterAction="all",a.auditFilterEntity="all",a.auditFilterUser="all",a.auditSearchQuery="",I();return}}var _e=null;function ei(e){const s=e.target,i=s.closest?.("#task-form");if(i&&!ln.has(s.id)&&ge(i),s.id==="task-library-search"){const f=document.getElementById("task-library-options"),r=document.getElementById("task-template-select");f&&(f.innerHTML=sa(a.data?.templates||[],r?.value||"",s.value||""));return}if(s.id==="primary-assignee-search"){un(s.value||"");return}if(s.id==="assignee-combobox-search"){const f=s.value.trim();Rt(f);const r=document.getElementById("btn-add-external-quick");r&&(r.style.display=f.length>1?"inline-flex":"none");return}if(s.id==="task-title-ar"&&i){const f=i.querySelector("#task-title-en");f&&(f.value="");const r=document.getElementById("task-header-title");r&&(r.textContent=s.value?.trim()||t("مهمة هندسية جديدة","New Engineering Task"))}if(e.target.name==="content"&&e.target.closest("#task-comment-form")){const f=e.target.value,r=f.match(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/),d=document.getElementById("mention-dropdown");if(r){const n=r[1].toLowerCase(),o=(a.data?.users||[]).filter(y=>y.status!=="inactive").filter(y=>`${y.name||""} ${y.nameEn||""} ${y.email||""}`.toLowerCase().includes(n)),u=!n||"all".startsWith(n)||"الكل".startsWith(n)||"everyone".startsWith(n)||"الجميع".startsWith(n)||"فريق".startsWith(n);let m="";u&&(m+=`
          <div class="mention-option collective-mention" data-username="all" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line);background:rgba(20,184,166,0.06);">
            <div style="width:28px;height:28px;border-radius:50%;background:var(--brand-teal);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;">${b("megaphone",14)}</div>
            <div style="display:flex;flex-direction:column;gap:1px;text-align:start;">
              <strong style="font-size:12px;color:var(--brand-teal);">@all · ${t("الكل / الجميع (منشن لكافة الفريق والمدير)","Everyone (Team & Management)")}</strong>
              <span style="font-size:10px;color:var(--muted);">${t("إرسال تنبيه مباشر لكل أعضاء المشروع والإدارة عبر واتساب","Direct WhatsApp alert to all project members & managers")}</span>
            </div>
          </div>
        `),o.length&&(m+=o.map(y=>{const v=(y.name||y.nameEn||y.email||"user").trim().split(/\s+/)[0];return`
            <div class="mention-option" data-username="${g(v)}" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:8px;border-bottom:1px solid var(--line);">
              ${me(y,"avatar-sm")}
              <span style="font-size:12px;">${g(t(y.name,y.nameEn||y.name))}</span>
            </div>
          `}).join("")),m?(d.innerHTML=m,d.style.display="block",d.querySelectorAll(".mention-option").forEach(y=>{y.onclick=()=>{const v=y.dataset.username;e.target.value=f.replace(/@([a-zA-Z\u0600-\u06FF0-9_]*)$/,`@${v} `),d.style.display="none",e.target.focus()}})):d.style.display="none"}else d.style.display="none"}if(e.target.dataset.action==="search-trash-input"){a.trashQuery=e.target.value;const f=(e.target.value||"").trim().toLowerCase(),r=document.querySelectorAll(".trash-card, .trash-item, .trash-row, .table-trash tbody tr");if(r.length){r.forEach(n=>{const o=n.textContent.toLowerCase();n.style.display=!f||o.includes(f)?"":"none"});return}const d=e.target.selectionStart;clearTimeout(_e),_e=setTimeout(()=>{I();const n=document.querySelector('[data-action="search-trash-input"]');if(n){n.focus({preventScroll:!0});try{n.setSelectionRange(d,d)}catch{}}},180);return}if(e.target.dataset.action==="search-audit-input"){a.auditSearchQuery=e.target.value;const f=(e.target.value||"").trim().toLowerCase(),r=document.querySelectorAll(".audit-row, .table-audit tbody tr");if(r.length){r.forEach(n=>{const o=n.textContent.toLowerCase();n.style.display=!f||o.includes(f)?"":"none"});return}const d=e.target.selectionStart;clearTimeout(_e),_e=setTimeout(()=>{I();const n=document.querySelector('[data-action="search-audit-input"]');if(n){n.focus({preventScroll:!0});try{n.setSelectionRange(d,d)}catch{}}},180);return}const c=e.target.dataset.search||(e.target.dataset.action==="search-documents"?"documents":null);if(!c)return;const l=(e.target.value||"").trim().toLowerCase();if(a.searches[c]=e.target.value,c==="tasks"){const f=W(l),r=new Map((a.data?.tasks||[]).map(d=>[d.id,d]));document.querySelectorAll(".task-card").forEach(d=>{const n=r.get(d.dataset.taskId);if(n){d.style.display=da(n)?"":"none";return}if(!f){d.style.display="";return}const o=W(d.querySelector("h4, .task-card-title, strong")?.textContent||""),u=W(d.querySelector(".task-code, .badge")?.textContent||""),m=d.querySelector(".task-primary-name, .task-assignee, .avatar"),y=W(m?.getAttribute("title")||m?.textContent||""),v=o.includes(f)||u.includes(f)||y.includes(f);d.style.display=v?"":"none"}),document.querySelectorAll(".board-column").forEach(d=>{const n=d.querySelectorAll('.task-card:not([style*="display: none"])'),o=d.querySelector(".board-count");o&&(o.textContent=String(n.length));const u=d.querySelector(".empty");u&&(u.style.display=n.length===0?"":"none")});return}if(c==="documents"){const f=document.querySelectorAll(".doc-row, .documents-table tbody tr, .doc-blueprint-card");if(!f.length){const P=e.target.selectionStart;clearTimeout(_e),_e=setTimeout(()=>{I();const z=document.querySelector('[data-search="documents"], [data-action="search-documents"]');if(z){z.focus({preventScroll:!0});try{z.setSelectionRange(P,P)}catch{}}},200);return}const r=W(l),d=new Map((a.data?.documents||[]).map(P=>[P.id,P])),n=new Map((a.data?.projects||[]).map(P=>[P.id,P])),o=a.docProjectFilter||"all",u=a.docStatusFilter||"all";let m=0,y=0,v=0;f.forEach(P=>{const z=P.dataset.docId||P.querySelector("[data-doc-id]")?.dataset?.docId,B=z?d.get(z):null;let $=!r||W(P.textContent||"").includes(r);if(B&&$&&(o!=="all"&&B.projectId!==o&&($=!1),u!=="all"&&(B.status||"draft")!==u&&($=!1),$&&r)){const k=n.get(B.projectId);$=W(`${B.originalName||B.name||""} ${k?.code||""} ${k?.nameAr||""} ${k?.nameEn||""} ${P.textContent||""}`).includes(r)}if(P.style.display=$?"":"none",$){m++;const k=B?.status||"draft";k==="approved"?y++:k==="review"&&v++}});const w=document.querySelectorAll(".documents-stats-strip strong");w.length>=2&&(w[0].textContent=String(y),w[1].textContent=String(v));const x=document.querySelector(".page-actions .badge-pulse span");x&&(x.textContent=`${m} ${t("مخرج","files")}`);const E=document.querySelector(".documents-grid, .documents-table");if(E){let P=document.getElementById("documents-search-empty");m===0?(P||(P=document.createElement("div"),P.id="documents-search-empty",P.className="empty",P.style.cssText="grid-column:1/-1;padding:32px 16px;text-align:center;",P.innerHTML=`${b("document",20)}<span>${t("لا توجد ملفات مطابقة للبحث الحالي.","No documents match your current search.")}</span>`,E.appendChild(P)),P.style.display=""):P&&(P.style.display="none")}return}if(c==="projects"){document.querySelectorAll(".project-card, .project-row").forEach(f=>{if(!l){f.style.display="";return}const r=f.textContent.toLowerCase();f.style.display=r.includes(l)?"":"none"});return}if(c==="templates"){document.querySelectorAll(".template-item").forEach(f=>{if(!l){f.style.display="";return}const r=f.textContent.toLowerCase();f.style.display=r.includes(l)?"":"none"});return}const p=e.target.selectionStart;clearTimeout(_e),_e=setTimeout(()=>{I();const f=document.querySelector(`[data-search="${c}"], [data-action="search-documents"]`);if(f){f.focus({preventScroll:!0});try{f.setSelectionRange(p,p)}catch{}}},250)}async function ti(e){if(e.target.dataset.action==="filter-diagnostics-severity"){const{setDiagnosticsSeverityFilter:s}=await Fe();s(e.target.value),I();return}if(e.target.dataset.action==="filter-diagnostics-status"){const{setDiagnosticsStatusFilter:s}=await Fe();s(e.target.value),I();return}if(e.target.dataset.action==="change-doc-status"||e.target.classList.contains("doc-status-select")){const s=e.target,i=s.dataset.docId,c=s.value;if(!i)return;const l=a.data?.documents?.find(r=>r.id===i),p=`doc_status_${i}`;if(j.has(p))return;const f=l?.status||"draft";j.add(p),s.disabled=!0;try{const r=await S(`/api/documents/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({status:c})});l&&(l.status=r?.document?.status||c),r?.queued&&Ce(a.data),await ie(!0),h(t("تم تحديث حالة المخطط بنجاح","Drawing status updated"))}catch(r){s.value=f,l&&(l.status=f),h(r.message,!0)}finally{j.delete(p),s.disabled=!1}return}if(e.target.dataset.action==="filter-report-project"){a.reportProjectFilter=e.target.value,I();return}if(e.target.dataset.action==="filter-report-timeframe"){a.reportTimeframe=e.target.value,I();return}if(e.target.dataset.action==="doc-project-filter"){a.docProjectFilter=e.target.value,I();return}if(e.target.dataset.action==="doc-discipline-filter"){a.docDisciplineFilter=e.target.value,I();return}if(e.target.dataset.action==="doc-status-filter"){a.docStatusFilter=e.target.value,I();return}if(e.target.dataset.action==="doc-sort-order"){a.docSortOrder=e.target.value,I();return}if(e.target.dataset.action==="filter-project-docs-task"){a.docTaskFilter=e.target.value,I();return}if(e.target.dataset.action==="filter-audit-action"){a.auditFilterAction=e.target.value,I();return}if(e.target.dataset.action==="filter-audit-entity"){a.auditFilterEntity=e.target.value,I();return}if(e.target.dataset.action==="filter-audit-user"){a.auditFilterUser=e.target.value,I();return}if(e.target.dataset.action==="sort-project-tasks"||e.target.dataset.action==="sort-my-tasks"){An(e.target.value),I();return}if(e.target.form?.id==="task-form"&&!ln.has(e.target.id)&&ge(e.target.form),e.target.name==="templateId"&&e.target.form?.id==="task-form"){gn(e.target.form,e.target.value);return}if(e.target.name==="status"&&e.target.form?.id==="task-form"){cn(e.target.form,e.target.value);return}if(e.target.name==="priority"&&e.target.form?.id==="task-form"){pn(e.target.form,e.target.value);return}if(e.target.name==="assigneeId"&&e.target.form?.id==="task-form"){aa(e.target.form,e.target.value);return}if(e.target.id==="task-due-date"&&e.target.form?.id==="task-form"){mn(e.target.value);return}if(e.target.id==="task-project-select"&&e.target.form?.id==="task-form"){const s=document.getElementById("task-header-project-badge"),i=(a.data?.projects||[]).find(c=>c.id===e.target.value);s&&i&&(s.textContent=`${i.code} · ${t(i.nameAr,i.nameEn)}`);return}if(e.target.dataset.action==="task-project-filter"){a.taskProjectFilter=e.target.value,I();return}if(e.target.dataset.action==="task-priority-filter"){a.taskPriorityFilter=e.target.value,I();return}if(e.target.id==="sort-projects"||e.target.dataset?.action==="sort-projects"){a.projectSort=e.target.value,I();return}if(e.target.id==="task-upload-input"){const s=e.target.files;if(!s||!s.length)return;const i=e.target.dataset.taskId;try{await wa(s,i)}finally{e.target.value=""}return}if(e.target.id==="user-avatar-file-input"){const s=e.target.files?.[0];if(!s)return;if(s.size>2621440){h(t("حجم الصورة كبير جداً، الحد الأقصى المسموح به هو 2 ميغابايت.","Image is too large. Maximum allowed size is 2MB."),!0),e.target.value="";return}if(!s.type.startsWith("image/")){h(t("يرجى اختيار ملف صورة صالح (JPG, PNG, WebP).","Please select a valid image file (JPG, PNG, WebP)."),!0),e.target.value="";return}try{h(t("جاري معالجة ورفع صورتك الشخصية...","Processing & uploading avatar..."));const i=await Ba(s,256,256),c=await S("/api/users/me",{method:"PATCH",body:JSON.stringify({avatarUrl:i})});if(c.user){a.data.user={...a.data.user,...c.user};const l=(a.data.users||[]).findIndex(p=>p.id===a.data.user.id);l!==-1&&(a.data.users[l]={...a.data.users[l],...c.user})}e.target.value="",te(),Wt(),h(t("تم تحديث صورتك الشخصية وتثبيتها بنجاح!","Avatar updated successfully!"))}catch(i){e.target.value="",h(i.message,!0)}return}if(e.target.id==="company-logo-file-input"){if(!_()&&!A("manage_settings")){h(t("غير مصرح لك بتغيير شعار الشركة.","Permission denied to change company logo."),!0),e.target.value="";return}const s=e.target.files?.[0];if(!s)return;if(s.size>3145728){h(t("حجم الشعار كبير جداً، الحد الأقصى هو 3 ميغابايت.","Logo is too large. Maximum allowed size is 3MB."),!0),e.target.value="";return}if(!s.type.startsWith("image/")){h(t("يرجى اختيار ملف صورة أو شعار صالح.","Please select a valid logo image file."),!0),e.target.value="";return}try{h(t("جاري معالجة ورفع شعار الشركة...","Uploading company logo..."));const i=await Ba(s,400,400),c=await S("/api/company",{method:"PATCH",body:JSON.stringify({logoUrl:i})});if(c.company){if(a.data.company={...a.data.company,...c.company},typeof localStorage<"u"&&c.company.logoUrl){const l=Re()?"darc_demo_company_logo":"darc_company_logo";try{localStorage.setItem(l,c.company.logoUrl)}catch{}}a.data&&Ce(a.data)}e.target.value="",te(),Wt(),h(t("تم تحديث وتثبيت شعار مساحة العمل بنجاح!","Company logo updated successfully!"))}catch(i){e.target.value="",h(i.message,!0)}return}}function Ba(e,s=300,i=300){return new Promise((c,l)=>{const p=new FileReader;p.onerror=()=>l(new Error(t("فشل قراءة ملف الصورة.","Failed to read image file."))),p.onload=()=>{const f=new Image;f.onerror=()=>l(new Error(t("صيغة الصورة تالفة أو غير صالحة.","Corrupted or invalid image format."))),f.onload=()=>{try{const r=f.naturalWidth||f.width,d=f.naturalHeight||f.height;if(r>4096||d>4096||r*d>16e6){l(new Error(t("أبعاد الصورة ضخمة جداً وغير آمنة (Pixel Flood Blocked). يرجى اختيار صورة قياسية.","Image dimensions too large (Pixel Flood Blocked). Please select a standard image.")));return}let n=r,o=d;if(n>s||o>i){const w=Math.min(s/n,i/o);n=Math.round(n*w),o=Math.round(o*w)}const u=document.createElement("canvas");u.width=n,u.height=o;const m=u.getContext("2d");m.imageSmoothingEnabled=!0,m.imageSmoothingQuality="high",m.drawImage(f,0,0,n,o);let y="image/webp",v=u.toDataURL(y,.82);v.startsWith("data:image/webp")||(y="image/jpeg",v=u.toDataURL(y,.82)),v.length>184320&&(v=u.toDataURL(y,.65)),c(v)}catch{l(new Error(t("تعذر معالجة وضغط الصورة.","Failed to process and compress image.")))}},f.src=p.result},p.readAsDataURL(e)})}var Na=26214400,ai=16777216,Tt=8388608,ni=3,za=!1,ct=null;function Ee(e="Upload cancelled"){const s=new Error(e);return s.name="AbortError",s}function _t(e){return!!(e&&(e.name==="AbortError"||e.code==="ABORT_ERR"))}function Jt(e,s){const i=s?Tt:ai;return e<=Tt?e:s||e<=104857600?Tt:i}function ii(e,s){return s?.aborted?Promise.reject(Ee()):new Promise((i,c)=>{const l=setTimeout(()=>{s&&p&&s.removeEventListener("abort",p),i()},e),p=()=>{clearTimeout(l),c(Ee())};s&&s.addEventListener("abort",p,{once:!0})})}function Ma(e){const s=Math.max(0,Number(e)||0);return s>=1073741824?`${(s/1073741824).toFixed(2)} GB`:`${(s/1048576).toFixed(1)} MB`}function Ra(e,s=!1){const i=Math.max(0,Math.round(Number(e)||0));if(i<60)return s?`${i} s`:`${i} ${t("ثانية","s")}`;const c=Math.floor(i/60),l=i%60;return s?`${c}m`:`${c}:${String(l).padStart(2,"0")} ${t("دقيقة","min")}`}function na({url:e,chunk:s,contentRange:i,headers:c={},onProgress:l,signal:p=null}){return p?.aborted?Promise.reject(Ee()):new Promise((f,r)=>{const d=new XMLHttpRequest;let n=!1;const o=()=>{if(!n)try{d.abort()}catch{}},u=()=>{n=!0,p&&p.removeEventListener("abort",o)};p&&p.addEventListener("abort",o,{once:!0}),d.open("PUT",e,!0),e.includes("/api/")&&(d.withCredentials=!0);for(const[m,y]of Object.entries(c))d.setRequestHeader(m,y);i&&d.setRequestHeader("Content-Range",i),d.upload&&l&&(d.upload.onprogress=m=>{m.lengthComputable&&l(m.loaded)}),d.onload=()=>{u(),f({status:d.status,ok:d.status>=200&&d.status<300,headers:{get:m=>d.getResponseHeader(m)},responseText:d.responseText,json:()=>{try{return JSON.parse(d.responseText)}catch{return{}}}})},d.onabort=()=>{u(),r(Ee())},d.onerror=()=>{u(),r(new Error("Network connection error"))},d.ontimeout=()=>{u(),r(new Error("Upload chunk timeout"))},d.timeout=18e4,d.send(s)})}async function si(e,s,i=!1,c=null){if(i||c?.aborted)return null;try{const l=await na({url:e,chunk:new Blob([]),contentRange:`bytes */${s}`,signal:c});if(l.status===308){const p=l.headers.get("Range");if(p){const f=p.match(/bytes=0-(\d+)/);if(f&&f[1])return parseInt(f[1],10)+1}return 0}if(l.ok)return{completed:!0,data:typeof l.json=="function"?await Promise.resolve(l.json()):{}}}catch(l){if(_t(l))throw l}return null}var jt=null,pt=null,ut=null;function hn({projectName:e,taskName:s,totalFiles:i,jobId:c=null}){jt&&(clearTimeout(jt),jt=null),pt&&(clearTimeout(pt),pt=null);let l=document.getElementById("floating-upload-manager");if(l){l.style.opacity="1",l.style.transform="none";const p=l.querySelector("#fum-proj-text"),f=l.querySelector("#fum-task-text"),r=l.querySelector("#fum-indicator"),d=l.querySelector("#fum-header-title"),n=l.querySelector("#fum-cancel-btn"),o=l.querySelector("#fum-close-btn"),u=l.querySelector("#fum-progress-fill"),m=l.querySelector("#fum-pct-text"),y=l.querySelector("#fum-status-badge");p&&e&&(p.textContent=e),f&&s&&(f.textContent=s),r&&(r.className="toast-icon-badge upload",r.innerHTML=b("upload",14)),d&&(d.textContent=t("رفع الملفات في الخلفية","Background File Upload")),n&&(n.style.display="inline-block",n.disabled=!1,n.textContent=t("إلغاء","Cancel")),o&&(o.style.display="none"),u&&(u.style.width="0%"),m&&(m.textContent="0%"),y&&(y.style.display="none")}else{l=document.createElement("div"),l.id="floating-upload-manager",l.setAttribute("dir",a.lang==="ar"?"rtl":"ltr"),l.style.cssText=`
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
    `,l.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:var(--surface-soft);border-bottom:1px solid var(--line);">
        <div style="display:flex;align-items:center;gap:8px;">
          <span id="fum-indicator" class="toast-icon-badge upload" style="width:26px;height:26px;min-width:26px;border-radius:8px;">
            ${b("upload",14)}
          </span>
          <strong id="fum-header-title" style="font-size:12.5px;color:var(--ink);">${t("رفع الملفات في الخلفية","Background File Upload")}</strong>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button id="fum-cancel-btn" type="button" style="background:var(--red-soft);border:1px solid var(--red);color:var(--red);cursor:pointer;padding:2px 8px;font-size:11px;font-weight:700;line-height:1.3;border-radius:6px;" title="${t("إلغاء الرفع","Cancel upload")}">${t("إلغاء","Cancel")}</button>
          <button id="fum-minimize-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;" title="${t("تصغير / توسيع","Minimize / Expand")}">—</button>
          <button id="fum-close-btn" type="button" style="background:transparent;border:none;color:var(--ink-soft);cursor:pointer;padding:2px 6px;font-size:13px;line-height:1;border-radius:4px;display:none;" title="${t("إغلاق","Close")}">${b("close",13)}</button>
        </div>
      </div>
      <div id="fum-body" style="padding:12px 14px;display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;flex-direction:column;gap:3px;font-size:11.5px;color:var(--ink-soft);">
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${t("المشروع:","Project:")}</span>
            <span id="fum-proj-text" style="color:var(--ink);font-weight:600;">${g(e||"—")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            <span style="color:var(--muted);">${t("المهمة:","Task:")}</span>
            <span id="fum-task-text" style="color:var(--ink-soft);">${g(s||"—")}</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
          <span id="fum-file-text" style="color:var(--ink);font-weight:600;max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">...</span>
          <span id="fum-count-text" style="color:var(--muted);font-size:11px;">(1/${i})</span>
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
    `,document.body.appendChild(l);const p=l.querySelector("#fum-minimize-btn"),f=l.querySelector("#fum-body");p.addEventListener("click",()=>{const d=f.style.display==="none";f.style.display=d?"flex":"none",p.textContent=d?"—":"+"});const r=l.querySelector("#fum-cancel-btn");r.addEventListener("click",()=>{ct&&(r.disabled=!0,r.textContent=t("جاري الإلغاء...","Cancelling..."),ct.abort())}),l.querySelector("#fum-close-btn").addEventListener("click",()=>{l.remove()})}return l}function Ye({fileName:e,fileIndex:s,totalFiles:i,pct:c,loadedMB:l,fileSizeMB:p,speedMBs:f,etaText:r,statusNote:d,isError:n,isCancelled:o,isDone:u,jobId:m=null}){if(m&&ut&&m!==ut)return;const y=document.getElementById("floating-upload-manager");if(!y)return;const v=y.querySelector("#fum-file-text"),w=y.querySelector("#fum-count-text"),x=y.querySelector("#fum-progress-fill"),E=y.querySelector("#fum-pct-text"),P=y.querySelector("#fum-speed-text"),z=y.querySelector("#fum-eta-text"),B=y.querySelector("#fum-status-badge"),$=y.querySelector("#fum-indicator"),k=y.querySelector("#fum-header-title"),N=y.querySelector("#fum-cancel-btn"),F=y.querySelector("#fum-close-btn");e&&v&&(v.textContent=e),w&&s&&i&&(w.textContent=`(${s}/${i})`),x&&typeof c=="number"&&(x.style.width=`${c}%`),E&&typeof c=="number"&&(E.textContent=`${c}%`),P&&l!==void 0&&p!==void 0&&(P.textContent=`${l} / ${p} • ${f||"0.0"} MB/s`),z&&r&&(z.textContent=`${t("متبقي:","ETA:")} ${r}`),d&&B?(B.style.display="block",B.textContent=d,B.style.background=n?"var(--red-soft)":"var(--amber-soft)",B.style.color=n?"var(--red)":"var(--amber)",B.style.border=n?"1px solid var(--red)":"1px solid var(--amber)"):!n&&!u&&!o&&B&&(B.style.display="none"),u?($&&($.className="toast-icon-badge success",$.innerHTML=b("check",14)),k&&(k.textContent=t("اكتمل الرفع بنجاح!","Upload Complete!")),E&&(E.textContent="100%"),x&&(x.style.width="100%"),N&&(N.style.display="none"),F&&(F.style.display="inline-block"),B&&(B.style.display="block",B.style.background="var(--mint)",B.style.color="var(--teal-dark)",B.style.border="1px solid var(--mint-strong)",B.textContent=t("تم التوثيق والرفع إلى الخادم بنجاح.","Document saved & uploaded to server.")),jt=setTimeout(()=>{y&&y.parentNode&&(y.style.opacity="0",y.style.transform="translateY(12px)",pt=setTimeout(()=>{pt=null,y.remove()},300))},4500)):o?($&&($.className="toast-icon-badge warning",$.innerHTML=b("alert",14)),k&&(k.textContent=t("تم إلغاء الرفع","Upload Cancelled")),N&&(N.style.display="none"),F&&(F.style.display="inline-block")):n&&($&&($.className="toast-icon-badge error",$.innerHTML=b("alert",14)),k&&(k.textContent=t("فشل في الرفع","Upload Failed")),N&&(N.style.display="none"),F&&(F.style.display="inline-block"))}async function wa(e,s){if(!e||!e.length||!s)return;const i=a.data?.tasks?.find(c=>c.id===s);return xa({files:e,taskId:s,projectId:i?.projectId,status:"draft",isTaskModal:!0})}function Oa(e,s){if(!e||!e.id)return;a.data=a.data||{},a.data.documents=Array.isArray(a.data.documents)?a.data.documents:[];const i=a.data.documents.findIndex(c=>c.id===e.id);if(i!==-1?a.data.documents[i]={...a.data.documents[i],...e}:a.data.documents.unshift(e),De(),typeof window<"u"&&window.__docBlobCache&&s){const c=s.name||e.originalName||"",l=s.type||e.mimeType||"",p=s.size??e.size??0;if(Sn(c,l,p))try{const f=URL.createObjectURL(s);window.__docBlobCache.set(e.id,f,p)}catch{}}}async function xa({files:e,projectId:s=null,taskId:i=null,discipline:c="عام",status:l="draft",isTaskModal:p=!1}){if(!e||!e.length)return;if(typeof navigator<"u"&&!navigator.onLine){h(t("لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.","Cannot upload drawings or files while offline. Please connect to the internet first."),!0);return}const f=i?a.data?.tasks?.find(D=>D.id===i):null;if(f&&!At(f)){h(t("ليس لديك صلاحية لرفع أو إرفاق ملفات في هذه المهمة.","You do not have permission to attach files to this task."),!0);return}if(!f&&!_()&&!A("upload_documents")&&!A("edit_tasks")){h(t("ليس لديك صلاحية لرفع المخططات والملفات.","You do not have permission to upload documents."),!0);return}const r=s||f?.projectId,d=r?a.data?.projects?.find(D=>D.id===r):null,n=a.data?.documents?a.data.documents.filter(D=>!D.deletedAt&&!D.deleted_at&&(i?(D.taskId||D.task_id)===i:D.projectId===r)):[],o=d&&(d.nameEn||d.nameAr)||"Project",u=f?f.titleEn||f.titleAr||"General":c||"General",m=d?t(d.nameAr,d.nameEn||d.nameAr):"Project",y=f?t(f.titleAr,f.titleEn||f.titleAr):c||"General",v={},w=(D,L)=>{const M=`${(D||"").toLowerCase()}|${(L||"").toLowerCase()}`;if(v[M]!==void 0)return v[M]+=1,v[M];let G=0;const fe=(D||"").toLowerCase();return n.forEach(Le=>{const be=(Le.originalName||"").toLowerCase();if(be.endsWith(L)&&(!fe||be.includes(fe))){const Ke=be.match(/_v(\d+)\./);Ke&&parseInt(Ke[1],10)>G&&(G=parseInt(Ke[1],10))}}),v[M]=G+1,v[M]},x=()=>{if(!p||!i)return!1;const D=document.getElementById("task-dropzone"),L=document.getElementById("task-upload-input");return D?.dataset?.taskId===i||L?.dataset?.taskId===i},E=x()?document.getElementById("upload-progress-container"):null,P=x()?document.getElementById("task-dropzone"):null;E&&(E.style.display="block"),P&&(P.style.pointerEvents="none");const z=Symbol("uploadJob");ut=z,hn({projectName:m,taskName:y,totalFiles:e.length,jobId:z});let B=null;const $=D=>(D.preventDefault(),D.returnValue=t("جاري رفع ملفات هندسية كبيرة. مغادرة الصفحة ستوقف الرفع.","Uploading large engineering files. Leaving will abort upload."),D.returnValue);if(typeof window<"u"&&(window.addEventListener("beforeunload",$),"wakeLock"in navigator))try{navigator.wakeLock.request("screen").then(D=>{B=D}).catch(()=>{})}catch{}const k=!!(a.data?.isDemo||a.data?.user?.id==="usr_demo"||typeof localStorage<"u"&&localStorage.getItem("darc_user_id")==="usr_demo"),N=k?10485760:10737418240,F=D=>(D||"").replace(/[/\\:*?"<>|\x00-\x1f\x7f-\x9f\u202A-\u202E\u2066-\u2069]/g,"-").replace(/\s+/g,"_").trim(),ve=F(o)||"Project",kt=F(u)||"General",q=[];for(let D=0;D<e.length;D++){const L=e[D];if(!L.size||L.size===0){h(t(`الملف "${L.name}" فارغ لا يحتوي على بيانات.`,`File "${L.name}" is empty.`),!0);continue}if(L.size>N){const be=k?"10MB":"10GB";h(t(`حجم الملف "${L.name}" يتجاوز الحد الأقصى المسموح (${be}).`,`File "${L.name}" exceeds ${be} limit.`),!0);continue}if(oa(L)){h(t(`صيغة الملف "${L.name}" غير مسموح بها لأسباب أمنية.`,`File type for "${L.name}" is not permitted for security reasons.`),!0);continue}const M=L.name.lastIndexOf("."),G=M!==-1?L.name.substring(M).toLowerCase():"",fe=F(M!==-1?L.name.substring(0,M):L.name)||"Drawing",Le=w(fe,G);q.push({index:q.length,file:L,compiledName:`${ve}_${kt}_${fe}_v${Le}${G}`})}const R=typeof AbortController<"u"?new AbortController:{signal:{aborted:!1},abort(){this.signal.aborted=!0}};ct=R;const et=()=>{if(I(!0),x()&&i){const D=a.data?.tasks?.find(M=>M.id===i),L=document.getElementById("task-documents-list");L&&D&&(L.innerHTML=Vt(D)),Ct(i)}};try{if(!q.length){Ye({jobId:z,isError:!0,statusNote:t("لم يتم رفع أي ملف.","No valid files were uploaded.")});return}const D=q.reduce((Q,C)=>Q+C.file.size,0),L=Ma(D),M=new Array(q.length).fill(0);let G=0,fe=0,Le=Date.now(),be=0,Ke=0;const Ae=({activeFileName:Q=null,statusNote:C=null,force:ne=!1}={})=>{const oe=Date.now(),we=M.reduce((X,Pe,re)=>X+Math.min(Pe,q[re].file.size),0),Ve=(oe-Le)/1e3,Be=we-be;if(Ve>=.25&&Be>0){const X=Be/Ve;fe=fe>0?.3*X+.7*fe:X,Le=oe,be=we}if(!ne&&!C&&oe-Ke<120)return;Ke=oe;const Ne=Math.min(100,Math.round(we/Math.max(D,1)*100)),U=Ma(we),xe=fe>0?fe:we/Math.max((oe-Le)/1e3,.25),ke=(Math.max(xe,0)/1048576).toFixed(1),ze=Math.max(0,D-we),Y=xe>1,Me=Y?Math.round(ze/xe):0,H=Y?Ra(Me,!1):"...",Z=Y?Ra(Me,!0):"...",J=Math.min(q.length,G+1);if(x()){const X=document.getElementById("upload-progress-bar"),Pe=document.getElementById("upload-progress-percent"),re=document.getElementById("upload-progress-text"),tt=document.getElementById("upload-progress-container");if(tt&&(tt.style.display="block"),X&&(X.style.width=`${Ne}%`),Pe&&(Pe.textContent=`${Ne}%`),re){const Ft=Q||q[Math.min(G,q.length-1)]?.file?.name||"";re.textContent=`${t("رفع إلى الخادم","Uploading to server")} (${J}/${q.length}): ${Ft} — ${U} / ${L} (${Ne}%) • ${ke} MB/s • ${t("متبقي:","ETA:")} ${H}`}}Ye({jobId:z,fileName:Q||q[Math.min(G,q.length-1)]?.file?.name,fileIndex:J,totalFiles:q.length,pct:Ne,loadedMB:U,fileSizeMB:L,speedMBs:ke,etaText:Z,statusNote:C})};Ae({activeFileName:q[0].file.name,statusNote:k?t("جاري توثيق الملفات في بيئة العرض...","Registering demo files..."):t("بدء جلسة الرفع المستأنف...","Starting resumable session..."),force:!0});const ka=async Q=>{const{file:C,index:ne,compiledName:oe}=Q;if(R.signal.aborted)throw Ee();const we=async()=>{const Y=(await S("/api/documents/finalize",{method:"POST",signal:R.signal,body:JSON.stringify({driveFileId:`demo_${Date.now()}_${ne}`,projectId:r,taskId:i,compiledName:oe,mimeType:C.type||"application/octet-stream",size:C.size,status:l})}))?.document;if(!Y||!Y.id)throw new Error(t("فشل حفظ المستند في بيئة العرض.","Failed to register demo document."));M[ne]=C.size,G++,Oa(Y,C),et(),Ae({activeFileName:C.name,force:!0})};if(k){await we();return}const Ve=await S("/api/documents/session",{method:"POST",signal:R.signal,skipCrossTabBroadcast:!0,skipBootstrapInvalidation:!0,body:JSON.stringify({compiledName:oe,mimeType:C.type||"application/octet-stream",projectId:r,taskId:i,size:C.size})});if(Ve?.isDemo){await we();return}const Be=Ve?.sessionUrl,Ne=Ve?.uploadToken||"";if(!Be)throw new Error(t("تعذر إنشاء جلسة رفع على الخادم.","Failed to create upload session."));let U=0,xe=null,ke=null,ze=za;for(;U<C.size;){if(R.signal.aborted)throw Ee();let Y=0,Me=!1;for(;!Me&&Y<5;){if(R.signal.aborted)throw Ee();try{let H;if(!ze){const J=Math.min(U+Jt(C.size,!1),C.size),X=C.slice(U,J),Pe=`bytes ${U}-${J-1}/${C.size}`;try{H=await na({url:Be,chunk:X,contentRange:Pe,headers:{},signal:R.signal,onProgress:re=>{M[ne]=Math.min(C.size,U+re),Ae({activeFileName:C.name})}})}catch(re){if(_t(re))throw re;console.warn("[Upload] Direct GDrive upload failed, trying backend proxy:",re.message),ze=!0,(typeof navigator>"u"||navigator.onLine!==!1)&&(za=!0)}}if(ze){const J=Math.min(U+Jt(C.size,!0),C.size),X=C.slice(U,J),Pe=`bytes ${U}-${J-1}/${C.size}`,re={projectId:r,taskId:i,compiledName:oe,mimeType:C.type,size:C.size,status:l},tt={"x-session-url":Be,"x-doc-meta":encodeURIComponent(JSON.stringify(re))};Ne&&(tt["x-upload-token"]=Ne),H=await na({url:`${Mn}/api/documents/chunk`,chunk:X,contentRange:Pe,headers:tt,signal:R.signal,onProgress:Ft=>{M[ne]=Math.min(C.size,U+Ft),Ae({activeFileName:C.name})}})}const Z=Math.min(U+Jt(C.size,ze),C.size);if(H.status===308){const J=H.headers.get("Range");if(J){const X=J.match(/bytes=0-(\d+)/);U=X&&X[1]?parseInt(X[1],10)+1:Z}else U=Z;M[ne]=U,Ae({activeFileName:C.name}),Me=!0}else if(H.ok){const J=typeof H.json=="function"?await Promise.resolve(H.json()):{};xe=J.id||J.document?.id||null,J.document?.id&&(ke=J.document),M[ne]=C.size,U=C.size,Me=!0;break}else{const J=new Error(`Upload returned status ${H.status}`);throw J.status=H.status,H.status>=400&&H.status<500&&H.status!==408&&H.status!==429&&(J.nonRetryable=!0),J}}catch(H){if(_t(H)||H.nonRetryable||R.signal.aborted)throw H;if(Y++,Ae({activeFileName:C.name,statusNote:`${t("إعادة المحاولة","Retrying")} (${Y}/5)...`,force:!0}),Y>=5)throw new Error(`${t("فشل الرفع بعد محاولات متعددة","Upload failed after multiple retries")}: ${H.message}`);await ii(1e3*Math.pow(2,Y-1),R.signal);const Z=await si(Be,C.size,ze,R.signal);if(typeof Z=="number"&&Z>U){U=Z,M[ne]=U,Ae({activeFileName:C.name,force:!0});break}else if(Z&&Z.completed){xe=Z.data?.id||Z.data?.document?.id||null,Z.data?.document?.id&&(ke=Z.data.document),M[ne]=C.size,U=C.size,Me=!0;break}}}}if(xe&&!String(xe).startsWith("doc_")){const Y=await S("/api/documents/finalize",{method:"POST",signal:R.signal,body:JSON.stringify({driveFileId:xe,projectId:r,taskId:i,compiledName:oe,mimeType:C.type,size:C.size,status:l})});Y?.document?.id&&(ke=Y.document)}if(!ke||!ke.id)throw new Error(t("تعذر تأكيد حفظ المستند على الخادم.","Could not verify saved document record on server."));M[ne]=C.size,G++,Oa(ke,C),et(),Ae({activeFileName:C.name,force:!0})},$t=q.filter(Q=>Q.file.size<=Na),bn=q.filter(Q=>Q.file.size>Na);if($t.length>0){let Q=0;const C=Math.min(ni,$t.length),ne=Array.from({length:C},async()=>{for(;Q<$t.length;){if(R.signal.aborted)throw Ee();const oe=Q++;await ka($t[oe])}});await Promise.all(ne)}for(const Q of bn){if(R.signal.aborted)throw Ee();await ka(Q)}Wt(),Ye({jobId:z,fileIndex:q.length,totalFiles:q.length,pct:100,loadedMB:L,fileSizeMB:L,isDone:!0}),h(t("تم رفع المخطط وتوثيقه بنجاح إلى الخادم","Drawing uploaded & registered successfully"),"upload")}catch(D){if(!R.signal.aborted&&typeof R.abort=="function"&&R.abort(),_t(D)){const L=t("تم إلغاء عملية الرفع.","Upload cancelled.");Ye({jobId:z,isCancelled:!0,statusNote:L}),h(L)}else Ye({jobId:z,isError:!0,statusNote:D.message}),h(D.message,!0)}finally{if(ct===R&&(ct=null),ut===z&&(ut=null),typeof window<"u"&&window.removeEventListener("beforeunload",$),B){try{B.release()}catch{}B=null}if(x()){const D=document.getElementById("upload-progress-container"),L=document.getElementById("upload-progress-bar"),M=document.getElementById("task-dropzone");D&&(D.style.display="none"),L&&(L.style.width="0%"),M&&(M.style.pointerEvents="auto");const G=document.getElementById("task-upload-input");G&&(G.value="")}}}typeof window<"u"&&!window._taskDropzoneListenersSet&&(window._taskDropzoneListenersSet=!0,window.addEventListener("dragover",e=>{const s=e.target instanceof Element?e.target:e.target?.parentElement;(!s||!s.closest("#task-dropzone, #drawing-dropzone"))&&e.preventDefault()}),window.addEventListener("drop",e=>{const s=e.target instanceof Element?e.target:e.target?.parentElement;(!s||!s.closest("#task-dropzone, #drawing-dropzone, .task-card"))&&e.preventDefault()}),document.addEventListener("dragover",e=>{const s=e.target instanceof Element?e.target:e.target?.parentElement;if(!s)return;const i=s.closest("#task-dropzone");if(i){e.preventDefault(),i.style.borderColor="var(--brand-teal)",i.style.background="var(--teal-soft)";return}const c=s.closest(".task-card");if(c&&e.dataTransfer?.types?.includes("Files")){const l=c.dataset.taskId,p=l?(a.data?.tasks||[]).find(f=>f.id===l):null;if(!p||!At(p)){e.dataTransfer.dropEffect="none";return}e.preventDefault(),e.dataTransfer.dropEffect="copy",document.querySelectorAll(".task-card.is-file-drag-over").forEach(f=>{f!==c&&f.classList.remove("is-file-drag-over")}),c.classList.add("is-file-drag-over")}}),document.addEventListener("dragleave",e=>{const s=e.target instanceof Element?e.target:e.target?.parentElement;if(!s)return;const i=s.closest("#task-dropzone");if(i){i.style.borderColor="var(--border)",i.style.background="var(--surface-soft)";return}const c=s.closest(".task-card");if(c){const l=e.relatedTarget;(!l||!c.contains(l))&&c.classList.remove("is-file-drag-over")}}),document.addEventListener("drop",e=>{const s=e.target instanceof Element?e.target:e.target?.parentElement;if(!s)return;const i=s.closest("#task-dropzone");if(i){e.preventDefault(),i.style.borderColor="var(--border)",i.style.background="var(--surface-soft)";const l=i.dataset.taskId,p=l?(a.data?.tasks||[]).find(r=>r.id===l):null;if(p&&!At(p)){h(t("ليس لديك صلاحية لإرفاق ملفات في هذه المهمة.","You do not have permission to attach files to this task."),!0);return}const f=e.dataTransfer?.files;f&&f.length&&wa(f,l);return}const c=s.closest(".task-card");if(c&&e.dataTransfer?.files?.length){e.preventDefault(),c.classList.remove("is-file-drag-over");const l=c.dataset.taskId,p=(a.data?.tasks||[]).find(n=>n.id===l);if(!p)return;if(!At(p))return h(t("ليس لديك صلاحية لإرفاق ملفات في هذه المهمة أو المشروع.","You do not have permission to attach files to this task."),!0);if(typeof navigator<"u"&&!navigator.onLine)return h(t("لا يمكن رفع المخططات والملفات أثناء وضع عدم الاتصال. يرجى الاتصال بالإنترنت أولاً.","Cannot upload drawings or files while offline. Please connect to the internet first."),!0);const f=Array.from(e.dataTransfer.files),r=[];let d=0;for(const n of f)oa(n)?d++:r.push(n);d>0&&h(t(`تم حظر ${d} ملف(ات) غير مصرح بها لأسباب أمنية.`,`Blocked ${d} file(s) for security reasons.`),!0),r.length>0&&(h(t(`جاري رفع ${r.length} ملف(ات) وإرفاقها بالمهمة...`,`Uploading ${r.length} file(s) to task...`)),xa({files:r,projectId:p.projectId,taskId:l,discipline:t(p.categoryAr,p.categoryEn||p.categoryAr)||"عام",status:"draft",isTaskModal:!1}))}}));async function vn(){mt({theme:a.theme,lang:a.lang});try{a.calendarSystem=localStorage.getItem("darc_calendar_system")||a.calendarSystem||"gregorian"}catch{}if(typeof window<"u"&&window.matchMedia&&!window._darcThemeListenerBound){window._darcThemeListenerBound=!0;try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",f=>{try{if(!localStorage.getItem("darc-theme")){a.theme=f.matches?"dark":"light",document.documentElement.dataset.theme=a.theme;const r=document.querySelector('[data-action="toggle-theme"]');r&&(r.innerHTML=b(a.theme==="dark"?"sun":"moon",18))}}catch{}})}catch{}}const e=typeof window<"u"?window.location.hash.replace(/^#/,""):"",s=ba(e),i=He()&&!(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout"));if(s?.mode==="activate")return wt(s.token);if(s?.mode==="reset")return Ze(s.token);if(s?.mode==="forgot"&&!i)return ae("","forgot");if(s?.mode==="login"&&!i)return ae();if(!He()){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id");try{Ie()}catch{}a.data=null,a.view="login",typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),ae();return}let c=null;try{if(e){const[f,r]=e.split("?");if(["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(f)&&(a.view=f,r)){const d=new URLSearchParams(r),n=d.get("id");n&&/^[a-zA-Z0-9_-]{3,64}$/.test(n)&&(a.activeProjectId=n);const o=d.get("tab");o&&["overview","tasks","drawings","documents","timeline","activity"].includes(o)&&(a.projectTab=o);const u=d.get("section");u&&["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(u)&&(a.settingsSection=u);const m=d.get("task");m&&/^[a-zA-Z0-9_-]{3,64}$/.test(m)&&(c=m)}}else if(typeof sessionStorage<"u"){const f=sessionStorage.getItem("darc_last_route");if(f){const r=JSON.parse(f);r.view&&(a.view=r.view),r.activeProjectId&&(a.activeProjectId=r.activeProjectId),r.projectTab&&(a.projectTab=r.projectTab),r.settingsSection&&(a.settingsSection=r.settingsSection)}}}catch{}a.view==="settings"&&!a.settingsSection&&(a.settingsSection="profile");const l=qa();let p=!1;l&&l.user?(a.data=l,Dt(a.view)||(a.view=Kt()),te(),c&&(a.data.tasks||[]).some(f=>f.id===c&&!f.deletedAt&&!f.deleted_at)&&(p=!0,ea(c))):gt();try{if(typeof navigator<"u"&&navigator.onLine&&ca().length>0&&await la(S),await pe(),a.view==="settings"&&a.settingsSection&&!yt(a.settingsSection)&&(a.settingsSection="profile",I(!0)),c&&(!p||!document.getElementById("task-form"))&&ea(c),a.data?.user?.customFields?.calendarSystem){a.calendarSystem=a.data.user.customFields.calendarSystem;try{localStorage.setItem("darc_calendar_system",a.calendarSystem)}catch{}}Ot()}catch{typeof window<"u"&&(window.history&&window.history.replaceState?window.history.replaceState(null,"","#login"):window.location.hash="#login"),ae()}}function Ot(){if(typeof window>"u"||window._darcPollingActive)return;window._darcPollingActive=!0;let e=null,s=0,i=!1,c=Date.now(),l=0;const p=()=>{const o=Date.now()-c>45e3;c=Date.now(),o&&Date.now()-l>4e3&&!i&&n()};let f=0;const r=()=>{const o=Date.now();o-f>5e3&&(f=o,p())};window.addEventListener("click",r,{passive:!0}),window.addEventListener("keydown",r,{passive:!0}),window.addEventListener("touchstart",r,{passive:!0}),window.addEventListener("scroll",r,{passive:!0});const d=()=>{e&&clearTimeout(e);const o=typeof window.isRealtimeConnected=="function"&&window.isRealtimeConnected(),u=Date.now()-c>45e3;let m;o?m=u?12e4:6e4:m=u?25e3:12e3;const y=s>0?Math.min(6e4,m*Math.pow(2,s)):m;e=setTimeout(n,y)},n=async()=>{if(typeof document<"u"&&document.hidden){e&&(clearTimeout(e),e=null);return}if(!a.data?.user||!a.view||a.view==="login"){d();return}if(!He()){if(a.data?.user){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),$e.clear();try{Ie()}catch{}a.data=null,a.view="login",typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted_poll"),window.location.hash="#login",ae();return}d();return}if(i){d();return}i=!0,l=Date.now();try{typeof navigator<"u"&&navigator.onLine&&ca().length>0&&await la(S).catch(()=>{}),await pe(!0),s=0}catch{s++}finally{i=!1,d()}};if(d(),typeof document<"u"&&document.addEventListener("visibilitychange",()=>{!document.hidden&&a.data?.user&&a.view&&a.view!=="login"&&(p(),n())}),typeof window.cookieStore<"u"&&typeof window.cookieStore.addEventListener=="function"&&!window._darcCookieListenerBound){window._darcCookieListenerBound=!0;try{window.cookieStore.addEventListener("change",o=>{if(((o.deleted||[]).some(u=>u.name==="darc_logged_in"||u.name==="darc_session")||!He())&&a.data?.user){typeof localStorage<"u"&&localStorage.removeItem("darc_user_id"),$e.clear();try{Ie()}catch{}a.data=null,a.view="login",typeof window.disconnectSupabaseRealtime=="function"&&window.disconnectSupabaseRealtime("cookie_deleted_event"),window.location.hash="#login",ae()}})}catch{}}}typeof window<"u"&&(window.startLiveSync=Ot);typeof window<"u"&&!window._hashChangeListenerSet&&(window._hashChangeListenerSet=!0,window.addEventListener("hashchange",()=>{if(window._isInternalNav){window._isInternalNav=!1;return}const e=window.location.hash.replace(/^#/,"");if(!e)return;const s=ba(e),i=He()&&!(typeof localStorage<"u"&&localStorage.getItem("darc_pending_logout"));if(s?.mode==="login"||s?.mode==="forgot"){if(i){if(a.data?.user){const p=a.view&&a.view!=="login"&&Dt(a.view)?a.view:Kt();se(p)}else vn();return}ae("",s.mode==="forgot"?"forgot":"login");return}if(s?.mode==="activate"){wt(s.token);return}if(s?.mode==="reset"){Ze(s.token);return}const[c,l]=e.split("?");if(["dashboard","projects","tasks","documents","templates","team","reports","settings","project-detail"].includes(c)){if(!He()||!a.data?.user){typeof history<"u"&&history.replaceState?history.replaceState(null,"","#login"):typeof window<"u"&&(window.location.hash="#login"),ae();return}if(a.data&&!Dt(c)){se(Kt());return}let p=a.activeProjectId,f=null;if(l){const r=new URLSearchParams(l),d=r.get("id");d&&/^[a-zA-Z0-9_-]{3,64}$/.test(d)&&(p=d);const n=r.get("tab");n&&["overview","tasks","drawings","documents","timeline","activity"].includes(n)&&(a.projectTab=n);const o=r.get("task");if(o&&/^[a-zA-Z0-9_-]{3,64}$/.test(o)&&(f=o),r.get("section")){const u=r.get("section");c==="settings"&&(!["profile","company","roles","accounts","whatsapp","security","notifications","audit","trash","analytics","diagnostics","vault","preferences"].includes(u)||a.data&&!yt(u))?(a.settingsSection="profile",typeof window<"u"&&window.history&&window.history.replaceState&&window.history.replaceState(null,"","#settings?section=profile")):a.settingsSection=u}}else c==="settings"&&a.data&&!yt(a.settingsSection)&&(a.settingsSection="profile");if(a.view!==c||a.activeProjectId!==p)se(c,p,{deepLinkTaskId:f});else if(f!==void 0&&(a._activeDeepLinkTaskId=f||null),I(),c==="settings"){const r=document.getElementById("main-content");r&&(r.scrollTop=0,r.scrollLeft=0),typeof window<"u"&&window.scrollTo(0,0),document.documentElement&&(document.documentElement.scrollTop=0),document.body&&(document.body.scrollTop=0)}f&&ea(f)}}));typeof document<"u"&&!window._taskModalInteractionsSet&&(window._taskModalInteractionsSet=!0,document.addEventListener("focusin",e=>{if(e.target?.id==="primary-assignee-search"){un("");try{e.target.select()}catch{}return}e.target?.id==="assignee-combobox-search"&&Rt(e.target.value||"")}),document.addEventListener("keydown",e=>{const s=document.getElementById("task-form");if(s){if((e.metaKey||e.ctrlKey)&&e.key==="Enter"){s.dataset.readonly!=="true"&&typeof s.requestSubmit=="function"&&(e.preventDefault(),e.stopImmediatePropagation(),s.requestSubmit());return}if(e.key==="Enter"&&e.target?.id==="assignee-combobox-search"){e.preventDefault(),yn();return}if(e.key==="Enter"&&e.target?.closest?.("#task-comment-form")&&e.target.name==="content"){if(e.shiftKey||e.isComposing)return;const i=document.getElementById("mention-dropdown");if(i&&i.style.display==="block"){const l=i.querySelector(".mention-option");if(l){e.preventDefault(),l.click();return}}e.preventDefault();const c=e.target.closest("#task-comment-form");c&&typeof c.requestSubmit=="function"&&c.requestSubmit();return}if(e.key==="Escape"){const i=document.getElementById("task-library-dropdown");if(i&&i.style.display!=="none"&&i.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),i.style.display="none",document.getElementById("task-library-trigger")?.setAttribute("aria-expanded","false");return}const c=document.getElementById("assignee-combobox-dropdown");if(c&&c.style.display!=="none"&&c.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),c.style.display="none";return}const l=document.getElementById("primary-assignee-dropdown");if(l&&l.style.display!=="none"&&l.style.display!==""){e.preventDefault(),e.stopImmediatePropagation(),l.style.display="none";return}const p=document.getElementById("mention-dropdown");if(p&&p.style.display==="block"){e.preventDefault(),e.stopImmediatePropagation(),p.style.display="none";return}ta()||(e.preventDefault(),e.stopImmediatePropagation())}}},!0));if(typeof window<"u"&&!window._timelineScrollListenerSet){window._timelineScrollListenerSet=!0;let e=!1;window.addEventListener("resize",()=>{a.view==="project-detail"&&a.projectTab==="timeline"&&(e||(e=!0,requestAnimationFrame(()=>{typeof $a=="function"&&$a(),e=!1})))},{passive:!0})}export{Qn as a,pi as c,ei as i,ci as l,ti as n,vn as o,Zn as r,ui as s,fi as t,li as u};
