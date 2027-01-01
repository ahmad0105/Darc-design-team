import{Ft as we,G as re,Ht as Fe,J as p,K as ke,Kt as _,U as Ne,V as e,W as Re,Wt as V,X as _e,dt as m,gt as he,it as je,p as Le,rt as Ue,zt as He}from"./core-boot-DFwRFISI.js";import{C as Se,S as K,_ as Qe,b as ze,v as Ze,w as Te,x as Ie,y as W}from"./core-events-ze0bV-Mt.js";function Ge(y,t=""){const g=(t||"").split(";")[0].trim().toLowerCase();return g&&g!=="application/octet-stream"&&!g.includes("html")&&!g.includes("javascript")?g:{pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff",mp4:"video/mp4",m4v:"video/mp4",mov:"video/mp4",webm:"video/webm",ogv:"video/ogg",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",aac:"audio/aac",flac:"audio/flac"}[(y||"").split(".").pop()?.toLowerCase()||""]||""}async function Xe(y,t=null){if(!y)return;const g=Ie(y);let l=!1;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(g),l=!0;else{const u=document.createElement("textarea");u.value=g,u.style.position="fixed",u.style.opacity="0",document.body.appendChild(u),u.select(),l=document.execCommand("copy"),u.remove()}}catch(u){console.warn("[DocViewer] Clipboard writeText failed:",u),window.prompt(e("انسخ رابط Google Drive من هنا:","Copy Google Drive link:"),g),l=!0}if(l){if(t){const v=t.innerHTML;t.innerHTML=`${m("check",14)} <span style="font-size:11px;font-weight:700;">${e("تم النسخ","Copied")}</span>`,t.style.color="var(--mint-strong, #10b981)",t.style.transition="all 0.2s ease",setTimeout(()=>{t.innerHTML=v,t.style.color=""},2200)}const u=he()||y&&(String(y.id).startsWith("doc_demo")||y.isDemo||String(y.driveFileId||"").startsWith("demo_"));V(e(u?"تم نسخ رابط المستند بنجاح":"تم نسخ رابط المخرج الهندسي في Google Drive بنجاح",u?"Document link copied successfully":"Google Drive deliverable link copied"))}}var Ce=new Set;async function M(y){if(!y)return;let t=(_.data?.documents||[]).find(u=>u.id===y);if(!t)try{const u=await Le(`/api/documents/${encodeURIComponent(y)}`);u&&u.document&&(t=u.document)}catch{}if(!t){V(e("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}V(e(`جاري بدء تحميل "${t.originalName}"...`,`Starting download of "${t.originalName}"...`));const g=(t.originalName||"document").replace(/[/\\:*?"<>|\x00-\x1f]/g,"_"),l=he()||String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_");try{let u=null;const v=t.id&&!l?W(t.id,"?download=1"):K(t);if(v&&!Se(Te(v)?.hostname))try{const z=v.includes("/api/"),E=await fetch(v,z?{credentials:"include"}:void 0);if(E.status===410){Array.isArray(_.data?.documents)&&(_.data.documents=_.data.documents.filter(T=>T.id!==t.id)),V(e("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.renderView=="function"&&window.renderView(!0);return}E.ok&&(u=await E.blob())}catch(z){console.warn("[DocViewer] Real asset fetch error:",z)}if(u){const z=URL.createObjectURL(u);Ce.add(z);const E=document.createElement("a");E.href=z,E.download=g,document.body.appendChild(E),E.click(),E.remove(),setTimeout(()=>{try{URL.revokeObjectURL(z)}catch{}Ce.delete(z)},3e4),V(e(`تم تنزيل المستند الأصلي "${t.originalName}" بنجاح`,`Downloaded "${t.originalName}" successfully`));return}const F=t.driveFileId&&!String(t.driveFileId).startsWith("demo_")&&t.driveFileId!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?t.driveFileId:ze(t.diskFilename||t.disk_filename||"");if(F){const z=`https://drive.google.com/uc?export=download&id=${encodeURIComponent(F)}`,E=document.createElement("a");E.href=z,E.target="_blank",E.rel="noopener noreferrer",E.download=g,document.body.appendChild(E),E.click(),E.remove(),V(e(`تم بدء تنزيل "${t.originalName}" من Google Drive بنجاح.`,`Downloaded "${t.originalName}" from Google Drive.`));return}window.open(W(t.id,"?download=1"),"_blank","noopener"),V(e(`تم بدء تنزيل "${t.originalName}" بنجاح.`,`Downloaded "${t.originalName}" successfully.`))}catch(u){console.error("[DocViewer] Local download creation failed:",u),window.open(W(t.id,"?download=1"),"_blank","noopener")}}var be=new Set,$e=null;function ue(y){y&&typeof y=="string"&&y.startsWith("blob:")&&be.add(y)}function Oe(){typeof URL>"u"||typeof URL.revokeObjectURL!="function"||(be.forEach(y=>{try{URL.revokeObjectURL(y)}catch{}}),be.clear())}function We(y){if(!y)return!1;for(const t of re.cache.values())if(t?.url===y)return!0;return!1}async function me(y,t=null){const g=K(y);if(!g)return{ok:!1,error:"Missing asset URL"};if(g.startsWith("blob:"))return{ok:!0,blobUrl:g,blob:null,fromCache:!0};const l=Te(g);if(l&&Se(l.hostname))return{ok:!1,error:"External Drive link cannot be fetched directly"};const u=y.id||y.originalName,v=12582912,F=u?re.get(u):null;if(F&&F.startsWith("blob:"))return{ok:!0,blobUrl:F,blob:null,fromCache:!0,cacheTier:"ram"};const z=ke.buildKey(y);if(z){const Z=await ke.get(z);if(Z&&Z.blob){if(t?.aborted)return{ok:!1,error:"Aborted"};const J=Z.blob,se=URL.createObjectURL(J);return u&&J.size<=v?re.set(u,se,J.size):ue(se),{ok:!0,blobUrl:se,blob:J,mimeType:Z.mimeType||J.type||"",fromCache:!0,cacheTier:"disk"}}}const E=g.includes("/api/"),T=await fetch(g,{...E?{credentials:"include"}:{},...t?{signal:t}:{}});if(!T.ok)return T.status===410?(y?.id&&Array.isArray(_.data?.documents)&&(_.data.documents=_.data.documents.filter(Z=>Z.id!==y.id)),V(e("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.renderView=="function"&&window.renderView(!0),{ok:!1,status:410,missingInDrive:!0,error:e("تم حذف هذا الملف من Google Drive","File deleted from Google Drive")}):{ok:!1,status:T.status,error:`HTTP ${T.status}`};const L=await T.blob(),ee=(T.headers?.get?.("content-type")||"").split(";")[0].trim().toLowerCase(),de=Ge(y.originalName,L.type||ee||y.mimeType),Q=(!L.type||L.type==="application/octet-stream")&&de?new Blob([L],{type:de}):L,xe=Q.type||de||ee||"";z&&!he()&&ke.set(z,Q,xe).catch(()=>{});const le=URL.createObjectURL(Q);return u&&Q.size<=v?re.set(u,le,Q.size):ue(le),{ok:!0,blobUrl:le,blob:Q,mimeType:xe}}function ye(y=!1){const t=document.getElementById("preview-modal-overlay");if(!t)return;t.querySelectorAll("video, audio").forEach(l=>{try{l.pause(),l.removeAttribute("src"),l.load()}catch{}}),t.querySelectorAll("canvas").forEach(l=>{try{l.width=0,l.height=0}catch{}}),t.querySelectorAll("iframe, object").forEach(l=>{try{l.src="about:blank",l.data="about:blank"}catch{}}),t.querySelectorAll("img").forEach(l=>{try{l.removeAttribute("src")}catch{}}),Oe(),typeof re?.pruneExpired=="function"&&re.pruneExpired(),window.__docPreviewKeyHandler&&(window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=null),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(l=>{try{l()}catch{}}),window.__docPreviewCleanups=[]),t.style.display="none",t.innerHTML="",document.body.style.overflow="",y||He(!0,!1);const g=$e;if($e=null,g&&typeof g.focus=="function"&&g.isConnected)try{g.focus({preventScroll:!0})}catch{}}typeof window<"u"&&(window.closeDocumentPreviewModal=ye);function Ve(){if(document.getElementById("darc-doc-viewer-responsive-styles"))return;const y=document.createElement("style");y.id="darc-doc-viewer-responsive-styles",y.textContent=`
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
  `,document.head.appendChild(y)}function qe(y){if(!y||typeof y!="string"||y.startsWith("AutoCAD Binary DXF"))return null;const t=y.split(/\r?\n/);if(t.length<4)return null;const g=[],l=new Set;let u=!1,v=null;for(let F=0;F<t.length-1;F+=2){const z=t[F].trim(),E=t[F+1]?.trim()||"",T=parseInt(z,10);if(!isNaN(T)){if(T===0){if(E!=="SECTION")if(E==="ENDSEC")u&&v&&g.push(v),v=null,u=!1;else{if(E==="EOF")break;u&&(v&&g.push(v),v={type:E,layer:"0"})}}else if(T===2&&E==="ENTITIES")u=!0;else if(u&&v)if(T===8)v.layer=E||"0",l.add(v.layer);else if(T===10){const L=Number(E);Number.isFinite(L)&&(v.x1=L)}else if(T===20){const L=Number(E);Number.isFinite(L)&&(v.y1=L)}else if(T===11){const L=Number(E);Number.isFinite(L)&&(v.x2=L)}else if(T===21){const L=Number(E);Number.isFinite(L)&&(v.y2=L)}else if(T===40){const L=Number(E);Number.isFinite(L)&&L>=0&&(v.radius=L)}else if(T===50){const L=Number(E);Number.isFinite(L)&&(v.startAngle=L)}else if(T===51){const L=Number(E);Number.isFinite(L)&&(v.endAngle=L)}else if(T===62){const L=parseInt(E,10);Number.isInteger(L)&&(v.colorIndex=L)}else T===1&&(v.text=E)}}return u&&v&&g.push(v),g.length>0&&l.size===0&&l.add("0"),{entities:g,layers:Array.from(l)}}function Je(y){let t=1/0,g=-1/0,l=1/0,u=-1/0;for(const v of Array.isArray(y)?y:[])!v||typeof v!="object"||(Number.isFinite(v.x1)&&(t=Math.min(t,v.x1),g=Math.max(g,v.x1)),Number.isFinite(v.y1)&&(l=Math.min(l,v.y1),u=Math.max(u,v.y1)),Number.isFinite(v.x2)&&(t=Math.min(t,v.x2),g=Math.max(g,v.x2)),Number.isFinite(v.y2)&&(l=Math.min(l,v.y2),u=Math.max(u,v.y2)));return!Number.isFinite(t)||!Number.isFinite(l)?{minX:-20,maxX:20,minY:-15,maxY:15,width:40,height:30}:{minX:t,maxX:g,minY:l,maxY:u,width:Math.max(1,g-t),height:Math.max(1,u-l)}}async function et(y){if(!y)return;Ve();let t=(_.data?.documents||[]).find(r=>r.id===y);if(!t)try{const r=await Le(`/api/documents/${encodeURIComponent(y)}`);r&&(r.id||r.document?.id)&&(t=r.document||r,_.data&&!_.data.documents&&(_.data.documents=[]),_.data?.documents&&_.data.documents.push(t))}catch(r){console.warn("[DocViewer] Failed to fetch doc on demand:",r)}if(!t){V(e("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}const g=(t.originalName||"").split(".").pop()?.toLowerCase()||"",l=je(t.originalName,t.mimeType),u=_e(t.originalName)||"V1",v=Re(t),F=Ue(v),z=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",E=g==="pdf"||l.isPdf,T=["dwg","dxf"].includes(g)||l.isCad,L=["rvt","rfa","ifc","skp","pln","3ds"].includes(g)||l.isBim,ee=g==="csv"||t.mimeType&&t.mimeType.includes("csv"),de=(["xlsx","xls"].includes(g)||l.isExcel)&&!ee,Q=["docx","doc","rtf","odt"].includes(g)||l.isWord,xe=["pptx","ppt","key"].includes(g)||l.isPpt,le=["zip","rar","7z","tar"].includes(g)||l.isZip,Z=["jpg","jpeg","png","webp","svg","heic","heif","gif","bmp","tif","tiff"].includes(g)||l.isImg,J=["mp4","webm","mov","m4v","ogv"].includes(g)||t.mimeType&&t.mimeType.startsWith("video/"),se=["mp3","wav","ogg","m4a","aac","flac"].includes(g)||t.mimeType&&t.mimeType.startsWith("audio/"),Pe=["txt","json","md","log","xml","yaml","yml","ics","vcf","sql","css","scss","ts","py","ini"].includes(g)||t.mimeType&&t.mimeType.startsWith("text/")&&!ee,I=he()||t&&(String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_")),ve=Ie(t),ce=t.driveFileId||t.drive_file_id;let te=null;if(ce&&!String(ce).startsWith("demo_")&&String(ce).length>=20&&ce!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")te=`https://drive.google.com/file/d/${encodeURIComponent(ce)}/preview`;else{const r=t.diskFilename||t.disk_filename||t.viewLink||t.webViewLink||t.url||"",n=ze(r);n&&(te=`https://drive.google.com/file/d/${encodeURIComponent(n)}/preview`)}let j=document.getElementById("preview-modal-overlay");j||(j=document.createElement("div"),j.id="preview-modal-overlay",document.body.appendChild(j)),j.style.display==="flex"&&j.innerHTML.trim()!==""||($e=document.activeElement,Fe("doc-preview")),j.setAttribute("role","dialog"),j.setAttribute("aria-modal","true"),j.setAttribute("aria-label",t.originalName||e("معاينة المستند","Document preview")),j.innerHTML=`
    <div class="doc-modal-container">
      <!-- Universal Responsive Modal Header -->
      <div class="doc-modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line, #e2e8f0);background:var(--surface, #ffffff);flex-wrap:wrap;gap:8px;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 220px;">
          <span style="background:${l.bg};color:${l.color};border:1px solid ${l.border};font-size:11px;font-weight:900;padding:4px 8px;border-radius:6px;flex-shrink:0;">
            ${p(l.ext)}
          </span>
          <div style="min-width:0;flex:1;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:var(--ink, #0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${p(t.originalName)}">
              ${p(t.originalName)}
            </h3>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;font-size:11px;color:var(--muted, #64748b);flex-wrap:wrap;">
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${u}</span>
              <span>•</span>
              <span style="background:${F.bg};color:${F.color};border:1px solid ${F.border};padding:1px 6px;border-radius:4px;font-weight:800;">${e(F.labelAr,F.labelEn)}</span>
              <span>•</span>
              <span>${z}</span>
              <span>•</span>
              <span class="status-badge ${p(t.status||"draft")}" style="font-size:10px;padding:2px 7px;">${p(we(t.status||"draft"))}</span>
            </div>
          </div>
        </div>

        <!-- Action Buttons (Responsive on Mobile) -->
        <div class="doc-modal-header-actions" style="display:flex;align-items:center;gap:6px;flex-shrink:0;flex-wrap:wrap;">
          <!-- Dual Engine Switcher -->
          <div class="doc-viewer-engine-switch" style="display:inline-flex;align-items:center;background:var(--surface-soft, #f1f5f9);border:1px solid var(--line, #e2e8f0);border-radius:8px;padding:2px;gap:2px;">
            <button type="button" class="btn btn-sm" id="btn-engine-native" style="padding:4px 9px;font-size:11px;font-weight:700;border-radius:6px;border:none;cursor:pointer;background:var(--brand-teal, #0d6269);color:#ffffff;transition:all 0.15s;" title="${e("عرض بالمستعرض المدمج فائق الدقة","View in Native High-Fidelity Viewer")}">
              ${e("المستعرض المدمج","Native")}
            </button>
            <button type="button" class="btn btn-sm" id="btn-engine-drive" style="padding:4px 9px;font-size:11px;font-weight:700;border-radius:6px;border:none;cursor:pointer;background:transparent;color:var(--ink-soft, #475569);transition:all 0.15s;" title="${e("عرض بتضمين Google Drive","View in Google Drive Viewer")}">
              Google Drive
            </button>
          </div>

          <button type="button" class="btn btn-soft btn-sm" id="modal-copy-link-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--teal, #0d6269);" title="${e(I?"نسخ رابط المستند":"نسخ رابط Google Drive",I?"Copy Document Link":"Copy Drive Link")}">
            ${m("link",14)} <span class="btn-label">${e("نسخ الرابط","Copy Link")}</span>
          </button>
          <a href="${p(ve)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${e(I?"فتح المستند":"فتح في Google Drive",I?"Open Document":"Open in Drive")}">
            ${m("external",13)} <span class="btn-label">${I?e("فتح الملف","Open File"):"Google Drive"}</span>
          </a>
          <button type="button" class="btn btn-primary btn-sm" id="modal-download-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;background:var(--brand-teal, #0d6269);color:#ffffff;" title="${e("تحميل المخطط","Download")}">
            ${m("download",14)} <span class="btn-label">${e("تنزيل الملف","Download")}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="close-doc-preview-btn" style="padding:6px;min-width:44px;min-height:44px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;" aria-label="${e("إغلاق","Close")}" title="${e("إغلاق (Esc)","Close (Esc)")}">
            ${m("close",18)}
          </button>
        </div>
      </div>

      <!-- Main Viewer Viewport -->
      <div id="doc-viewer-viewport" class="touch-scroll" style="flex:1;position:relative;background:#0d1117;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <!-- Injected format viewer below -->
      </div>
    </div>
  `,j.style.display="flex",document.body.style.overflow="hidden",window.__docPreviewKeyHandler&&window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=r=>{r.key==="Escape"&&ye()},window.addEventListener("keydown",window.__docPreviewKeyHandler),document.getElementById("modal-copy-link-btn")?.addEventListener("click",r=>{Xe(t,r.currentTarget)}),document.getElementById("modal-download-btn")?.addEventListener("click",()=>{M(t.id)}),document.getElementById("close-doc-preview-btn")?.addEventListener("click",()=>ye(!1)),document.getElementById("close-doc-preview-btn")?.focus({preventScroll:!0}),j.onclick=r=>{r.target===j&&ye(!1)};const P=document.getElementById("doc-viewer-viewport");if(!P)return;function Be(){P.querySelectorAll("video, audio").forEach(r=>{try{r.pause(),r.removeAttribute("src"),r.load()}catch{}}),P.querySelectorAll("canvas").forEach(r=>{try{r.width=0,r.height=0}catch{}}),P.querySelectorAll("img").forEach(r=>{try{r.removeAttribute("src")}catch{}}),P.querySelectorAll("iframe, object").forEach(r=>{try{r.src="about:blank",r.data="about:blank"}catch{}}),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(r=>{try{r()}catch{}}),window.__docPreviewCleanups=[]);for(const r of Array.from(be))if(!We(r)){try{URL.revokeObjectURL(r)}catch{}be.delete(r)}}function ie(r){const n=document.getElementById("btn-engine-native"),s=document.getElementById("btn-engine-drive");n&&s&&(r==="native"?(n.style.background="var(--brand-teal, #0d6269)",n.style.color="#ffffff",s.style.background="transparent",s.style.color="var(--ink-soft, #475569)"):(s.style.background="var(--brand-teal, #0d6269)",s.style.color="#ffffff",n.style.background="transparent",n.style.color="var(--ink-soft, #475569)")),Be(),P.innerHTML="",r==="drive"?Ae():Me()}function Ae(){te?P.innerHTML=`
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${e("مستعرض Google Drive السحابي الرسمي","Official Google Drive Cloud Viewer")}</span>
            </div>
            <a href="${p(ve)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${m("external",12)} ${e("فتح في علامة تبويب جديدة","Open in New Tab")}
            </a>
          </div>
          <iframe 
            src="${p(te)}" 
            style="flex:1;width:100%;height:100%;border:none;background:#ffffff;" 
            allow="autoplay; encrypted-media; fullscreen"
            title="Google Drive Preview"
          ></iframe>
        </div>
      `:(P.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:30px;box-sizing:border-box;">
          <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:32px 24px;max-width:480px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
            <div style="color:var(--teal, #0d6269);margin-bottom:14px;display:flex;justify-content:center;">${m("external",36)}</div>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#f8fafc;">${e("معاينة Google Drive السحابية","Google Drive Cloud Preview")}</h4>
            <p style="margin:0 0 18px;font-size:13px;color:#94a3b8;line-height:1.6;">
              ${e("هذا الملف مخزن في بيئة العمل المحلية أو كعينة هندسية، ولا يتوفر له رابط تضمين مباشر من Drive. نوصي باستخدام المستعرض المدمج فائق الدقة.","This file is hosted locally or as a demo showcase asset and does not have an active Google Drive embed link. We recommend using the high-fidelity native viewer.")}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-revert-native" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${m("eye",13)} <span>${e("العودة للمستعرض المدمج","Back to Native Viewer")}</span>
              </button>
              <a href="${p(ve)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${m("external",13)} <span>${e("مجلد Google Drive","Google Drive Folder")}</span>
              </a>
            </div>
          </div>
        </div>
      `,document.getElementById("btn-revert-native")?.addEventListener("click",()=>ie("native")))}function ne({title:r,subtitle:n,headerBg:s,badgeText:b,noteText:d,primaryDownloadLabel:o}){const c=Ne(t.createdAt||t.created_at||t.uploadedAt),f=t.status||"draft",i=t.id&&!I?W(t.id,"?thumbnail=1&size=800"):"";P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${s};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${s};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${p(b)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${p(n)} • ${p(z)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${s};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${m("download",13)} ${p(o||e("تنزيل الملف الأصلي","Download Original"))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            ${i?`<img id="honest-card-thumb" src="${p(i)}" crossorigin="use-credentials" alt="" style="display:none;max-width:100%;max-height:220px;margin:0 auto 16px;border-radius:10px;border:1px solid var(--line, #e2e8f0);object-fit:contain;background:#ffffff;" />`:""}
            <div id="honest-card-badge" style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${l.bg};color:${l.color};border:2px solid ${l.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${p(l.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${p(r||t.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${p(d)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الإصدار","Revision")}</div><div style="font-weight:800;">${p(u)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الحجم","Size")}</div><div style="font-weight:800;">${p(z)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("التخصص","Discipline")}</div><div style="font-weight:800;">${p(e(F.labelAr,F.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الحالة","Status")}</div><div><span class="status-badge ${p(f)}" style="font-size:10px;padding:2px 8px;">${p(we(f))}</span></div></div>
              ${c?`<div><div style="color:var(--muted, #64748b);font-size:11px;">${e("التاريخ","Date")}</div><div style="font-weight:700;">${p(c)}</div></div>`:""}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${m("download",14)} ${p(o||e("تنزيل الملف","Download File"))} (${p(z)})
              </button>
              ${te?`
                <button type="button" class="btn btn-soft" id="honest-card-drive-btn" style="padding:10px 18px;border-radius:8px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                  ${m("external",14)} ${e("عرض عبر Google Drive","Preview via Google Drive")}
                </button>
              `:""}
            </div>
          </div>
        </div>
      </div>
    `;const a=document.getElementById("honest-card-thumb"),D=document.getElementById("honest-card-badge");a&&(a.addEventListener("load",()=>{a.style.display="block",D&&(D.style.display="none")}),a.addEventListener("error",()=>a.remove())),document.getElementById("honest-card-header-dl")?.addEventListener("click",()=>M(t.id)),document.getElementById("honest-card-cta-dl")?.addEventListener("click",()=>M(t.id)),document.getElementById("honest-card-drive-btn")?.addEventListener("click",()=>ie("drive"))}async function De(r,n,s=524288){const b=r.includes("/api/"),d=await fetch(r,{...b?{credentials:"include",headers:{Range:`bytes=0-${s-1}`}}:{},signal:n});if(!d.ok&&d.status!==206)throw new Error(`HTTP ${d.status}`);if(!d.body||typeof d.body.getReader!="function"){const D=await d.text();return{text:D.slice(0,s),truncated:D.length>s}}const o=d.body.getReader(),c=new TextDecoder("utf-8");let f="",i=0,a=d.status===206;try{for(;;){const{done:D,value:h}=await o.read();if(D)break;if(h&&h.byteLength){const k=s-i;if(h.byteLength>=k){f+=c.decode(h.subarray(0,k),{stream:!1}),i+=k,a=!0;try{await o.cancel()}catch{}break}i+=h.byteLength,f+=c.decode(h,{stream:!0})}}a||(f+=c.decode())}finally{try{o.releaseLock()}catch{}}return{text:f,truncated:a}}function Me(){const r=new AbortController;if(window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>r.abort()),E){const n=t.status||"draft",s=I?e("عينة استعراضية معتمدة","Demo Showcase Blueprint"):we(n);P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${e("عارض مستندات PDF","PDF Document Viewer")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${p(s)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="pdf-open-newtab" style="background:#0284c7;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ↗ ${e("نافذة كاملة مستقلة","Full Window")}
            </button>
            <button type="button" class="btn btn-sm" id="pdf-download-btn" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${m("download",12)} ${e("تنزيل PDF","Download PDF")}
            </button>
          </div>
        </div>

        <div id="pdf-frame-container" style="flex:1;width:100%;height:100%;background:#525659;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <div style="color:#e2e8f0;font-size:13px;font-weight:700;padding:24px;text-align:center;">
            ${e("جارٍ تحميل مستند PDF...","Loading PDF document...")}
          </div>
        </div>
      </div>
    `;let b=I?K(t):"";const d=()=>{if(!I){window.open(W(t.id,"?stream=1"),"_blank","noopener");return}const f=b||W(t.id,"?stream=1");f&&(f.startsWith("blob:")||f.includes("/api/")?window.open(f,"_blank","noopener"):window.open(f,"_blank","noopener,noreferrer"))};document.getElementById("pdf-open-newtab")?.addEventListener("click",d),document.getElementById("pdf-download-btn")?.addEventListener("click",()=>{M(t.id)});const o=f=>{const i=document.getElementById("pdf-frame-container");if(!i||!i.isConnected)return;b=f;const a="#toolbar=1&navpanes=1&scrollbar=1",D=typeof navigator<"u"&&navigator.userAgent||"",h=/iPad|iPhone|iPod|Android/i.test(D)||typeof navigator<"u"&&navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||typeof window<"u"&&window.innerWidth<=768?`
        <div style="padding:8px 12px;background:#0f172a;border-bottom:1px solid #334155;color:#cbd5e1;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0;">
          <span>${e("على أجهزة الجوال/iOS قد تعرض المعاينة المدمجة الصفحة الأولى فقط.","On iOS/mobile browsers, inline PDF preview may show page 1 only.")}</span>
          <div style="display:inline-flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-sm" id="pdf-mobile-open-btn" style="background:#0284c7;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${e("فتح PDF الكامل","Open Full PDF")}</button>
            <button type="button" class="btn btn-sm" id="pdf-mobile-dl-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${e("تنزيل","Download")}</button>
          </div>
        </div>
      `:"";i.style.flexDirection="column",i.innerHTML=`
        ${h}
        <iframe
          id="pdf-native-frame"
          src="${p(f)}${a}"
          style="flex:1;width:100%;height:100%;border:none;display:block;background:#525659;"
          title="${p(t.originalName)}"
          allow="fullscreen"
        ></iframe>
      `,document.getElementById("pdf-mobile-open-btn")?.addEventListener("click",d),document.getElementById("pdf-mobile-dl-btn")?.addEventListener("click",()=>M(t.id))},c=()=>{const f=document.getElementById("pdf-frame-container");!f||!f.isConnected||(f.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:24px;max-width:480px;">
          <p style="margin-bottom:14px;font-size:14px;color:#e2e8f0;line-height:1.6;">
            ${e("تعذر تحميل المعاينة المدمجة لملف PDF. يمكنك تنزيله مباشرة أو فتحه عبر Google Drive.","Could not load embedded PDF preview. You can download it directly or open it via Google Drive.")}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary" id="pdf-fallback-dl" style="padding:8px 18px;font-weight:700;">
              ${m("download",14)} ${e("تنزيل PDF","Download PDF")}
            </button>
            ${te?`
              <button type="button" class="btn btn-soft" id="pdf-fallback-drive" style="padding:8px 18px;font-weight:700;">
                ${m("external",14)} ${e("عرض عبر Google Drive","Open in Drive")}
              </button>
            `:""}
          </div>
        </div>
      `,document.getElementById("pdf-fallback-dl")?.addEventListener("click",()=>M(t.id)),document.getElementById("pdf-fallback-drive")?.addEventListener("click",()=>ie("drive")))};I&&b?o(b):me(t,r.signal).then(f=>{if(!r.signal.aborted)if(f.ok&&f.blobUrl){let i=f.blobUrl;if(f.blob&&f.blob.type!=="application/pdf"){const a=new Blob([f.blob],{type:"application/pdf"});i=URL.createObjectURL(a),ue(i)}o(i)}else c()}).catch(()=>{r.signal.aborted||c()});return}if(Z){let oe=function(){const G=B?.clientWidth||800,w=B?.clientHeight||600,S=Math.max(160,G*Math.max(1,n)*.65),U=Math.max(160,w*Math.max(1,n)*.65);b=Math.max(-S,Math.min(S,b)),d=Math.max(-U,Math.min(U,d))},O=function(){oe(),h&&(h.style.transform=`translate(${b}px, ${d}px) scale(${n}) rotate(${s}deg)`),N&&(N.textContent=`${Math.round(n*100)}%`)};P.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0a0e14;user-select:none;">
        <div style="position:absolute;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center;box-sizing:border-box;background:rgba(15,23,42,0.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);padding:6px 12px;border-radius:30px;display:flex;align-items:center;gap:8px;z-index:20;box-shadow:0 10px 25px rgba(0,0,0,0.5);color:#fff;font-size:12px;">
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-in" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${e("تكبير","Zoom In")}">${m("plus",14)}</button>
          <span id="img-zoom-level" style="font-weight:700;min-width:44px;text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-out" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${e("تصغير","Zoom Out")}">${m("minus",14)}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-rotate-btn" style="color:#38bdf8;padding:4px 8px;font-weight:700;" title="${e("تدوير 90 درجة","Rotate 90")}">↻ 90°</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-reset-btn" style="color:#fff;padding:4px 8px;font-weight:700;" title="${e("إعادة ضبط","Reset")}">⤢ 100%</button>
        </div>

        <div id="img-pan-viewport" style="flex:1;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;touch-action:none;">
          <div id="img-loading-state" style="color:#cbd5e1;font-size:13px;font-weight:700;">${e("جارٍ تحميل الصورة...","Loading image...")}</div>
          <img
            id="active-preview-img"
            src=""
            alt="${p(t.originalName)}"
            style="display:none;max-width:92%;max-height:88%;object-fit:contain;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,0.7);transition:transform 0.08s ease;transform-origin:center center;pointer-events:none;"
          />
        </div>
      </div>
    `;let n=1,s=0,b=0,d=0,o=!1,c=0,f=0;const i=new Map;let a=0,D=1;const h=document.getElementById("active-preview-img"),k=document.getElementById("img-loading-state"),N=document.getElementById("img-zoom-level"),B=document.getElementById("img-pan-viewport"),pe=()=>{!k||!k.isConnected||(h&&(h.style.display="none"),k.style.display="block",k.innerHTML=`
        <div style="text-align:center;padding:24px;">
          <p style="margin:0 0 12px;color:#e2e8f0;">${e("تعذر عرض هذه الصيغة مباشرة في هذا المتصفح. يمكنك تنزيل الصورة الأصلية.","This image format cannot be rendered natively in this browser. Download the original file.")}</p>
          <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${m("download",13)} ${e("تنزيل الصورة","Download Image")}</button>
        </div>
      `,document.getElementById("img-error-dl")?.addEventListener("click",()=>M(t.id)))},fe=async()=>{if(I||!t.id||r.signal.aborted)return!1;try{const G=await fetch(W(t.id,"?thumbnail=1&size=1600"),{credentials:"include",signal:r.signal});if(!G.ok)return!1;const w=await G.blob(),S=!w.type||w.type==="application/octet-stream"?new Blob([w],{type:"image/jpeg"}):w;if(r.signal.aborted||!h||!h.isConnected)return!1;const U=URL.createObjectURL(S);return ue(U),h.src=U,!0}catch{return!1}},ge=["heic","heif","tif","tiff"].includes(g);let R=!1;if(h&&(h.addEventListener("load",()=>{r.signal.aborted||!h.isConnected||(n=1,s=0,b=0,d=0,O(),h.style.display="block",k&&k.isConnected&&(k.style.display="none"))}),h.addEventListener("error",async()=>{r.signal.aborted||!R&&!I&&(R=!0,await fe())||pe()})),(async()=>{const G=typeof navigator<"u"&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent||"");if(ge&&!G&&!I&&(R=!0,await fe()))return;const w=await me(t,r.signal);if(!(r.signal.aborted||!h||!h.isConnected))if(w.ok&&w.blobUrl){let S=w.blobUrl;if(g==="svg"&&w.blob&&w.blob.type!=="image/svg+xml"){const U=new Blob([w.blob],{type:"image/svg+xml"});S=URL.createObjectURL(U),ue(S)}h.src=S}else if(I)h.src=K(t);else{if(!R&&(R=!0,await fe()))return;pe()}})().catch(()=>pe()),document.getElementById("img-zoom-in")?.addEventListener("click",()=>{n=Math.min(5,n+.25),O()}),document.getElementById("img-zoom-out")?.addEventListener("click",()=>{n=Math.max(.4,n-.25),O()}),document.getElementById("img-rotate-btn")?.addEventListener("click",()=>{s=(s+90)%360,O()}),document.getElementById("img-reset-btn")?.addEventListener("click",()=>{n=1,s=0,b=0,d=0,O()}),B){B.addEventListener("wheel",w=>{w.preventDefault();const S=w.deltaY<0?.15:-.15;n=Math.max(.4,Math.min(5,n+S)),O()},{passive:!1}),B.addEventListener("pointerdown",w=>{i.set(w.pointerId,{x:w.clientX,y:w.clientY});try{B.setPointerCapture(w.pointerId)}catch{}if(i.size===2){const S=Array.from(i.values());a=Math.hypot(S[0].x-S[1].x,S[0].y-S[1].y)||1,D=n,o=!1}else i.size===1&&(o=!0,c=w.clientX-b,f=w.clientY-d,B.style.cursor="grabbing")}),B.addEventListener("pointermove",w=>{if(i.has(w.pointerId)&&i.set(w.pointerId,{x:w.clientX,y:w.clientY}),i.size===2){const S=Array.from(i.values()),U=Math.hypot(S[0].x-S[1].x,S[0].y-S[1].y);a>0&&U>0&&(n=Math.max(.4,Math.min(5,D*(U/a))),O());return}o&&(b=w.clientX-c,d=w.clientY-f,O())});const G=w=>{if(i.delete(w.pointerId),i.size===1){const S=Array.from(i.values())[0];o=!0,c=S.x-b,f=S.y-d}else o=!1,a=0,B.style.cursor="grab"};B.addEventListener("pointerup",G),B.addEventListener("pointercancel",G),B.addEventListener("dblclick",()=>{n=n===1?2:1,b=0,d=0,O()})}return}if(J){P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#06090e;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:900;color:#8b5cf6;background:rgba(139,92,246,0.15);padding:3px 8px;border-radius:4px;">${p(l.ext)}</span>
            <span style="font-weight:700;color:#e2e8f0;">${e("مشغل الفيديو","Video Player")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#94a3b8;">${p(z)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <select id="video-playback-rate" class="doc-viewer-select" style="background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:6px;padding:4px 8px;font-size:11px;font-weight:700;cursor:pointer;">
              <option value="0.75">0.75x</option>
              <option value="1" selected>1.0x ${e("عادي","Normal")}</option>
              <option value="1.25">1.25x</option>
              <option value="1.5">1.5x</option>
              <option value="2">2.0x</option>
            </select>
            <button type="button" class="btn btn-sm" id="video-pip-btn" style="background:#1e293b;border:1px solid #334155;color:#e2e8f0;padding:4px 10px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${m("eye",13)} <span>PiP</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="video-download-btn" style="padding:4px 12px;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${m("download",13)} <span>${e("تنزيل الفيديو","Download Video")}</span>
            </button>
          </div>
        </div>

        <div id="video-player-stage" style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;background:#000;overflow:hidden;">
          <div id="video-loading-overlay" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:5;background:rgba(0,0,0,0.45);color:#e2e8f0;font-size:13px;font-weight:700;">
            ${e("جارٍ تحميل الفيديو...","Loading video...")}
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

        ${I?`
          <div style="padding:8px 16px;background:rgba(15,23,42,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
            <span style="font-size:11px;color:#94a3b8;white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${m("pin",12)} <span>${e("محطات الجولة:","Keyframes:")}</span></span>
            <button type="button" class="video-jump-btn" data-sec="0" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:00 ${e("المدخل والمجلس","Majlis & Entry")}
            </button>
            <button type="button" class="video-jump-btn" data-sec="4" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:04 ${e("الصالة الرئيسية والبهو","Main Hall")}
            </button>
            <button type="button" class="video-jump-btn" data-sec="8" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:14px;font-size:11px;cursor:pointer;white-space:nowrap;">
              00:08 ${e("المسبح والحديقة الخلفية","Courtyard & Pool")}
            </button>
          </div>
        `:""}
      </div>
    `;const n=document.getElementById("darc-main-video-player");if(n){const s=document.getElementById("video-loading-overlay"),b=()=>{s&&s.isConnected&&(s.style.display="none")};n.addEventListener("loadedmetadata",b),n.addEventListener("canplay",b),n.addEventListener("playing",b);const d=()=>{b();const o=document.getElementById("video-player-stage");!o||!o.isConnected||(o.innerHTML=`
          <div style="color:#e2e8f0;text-align:center;padding:24px;max-width:460px;">
            <p style="margin:0 0 12px;line-height:1.6;">${g==="mov"?e("هذا الفيديو بصيغة MOV (قد يستخدم ترميز HEVC غير مدعوم في هذا المتصفح). يمكنك تنزيله أو تشغيله في Safari.","This MOV video may use a codec (e.g. HEVC) unsupported in this browser. Download it or open in Safari."):e("تعذر تشغيل الفيديو داخل المستعرض.","Could not stream video in browser.")}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${m("download",13)} ${e("تنزيل الفيديو","Download Video")}</button>
          </div>
        `,document.getElementById("video-err-dl")?.addEventListener("click",()=>M(t.id)))};if(I)n.src=K(t);else{let o=!1;n.crossOrigin="use-credentials",n.poster=W(t.id,"?thumbnail=1&size=1600"),n.addEventListener("error",()=>{if(!(!o&&(!t.size||t.size<=26214400))||r.signal.aborted){d();return}o=!0,me(t,r.signal).then(c=>{r.signal.aborted||!n.isConnected||(c.ok&&c.blobUrl?(n.removeAttribute("crossorigin"),n.src=c.blobUrl):d())}).catch(()=>d())}),n.src=W(t.id,"?stream=1")}document.querySelectorAll(".video-jump-btn").forEach(o=>{o.addEventListener("click",()=>{const c=parseFloat(o.dataset.sec||"0");n.currentTime=c,n.play().catch(()=>{})})}),document.getElementById("video-playback-rate")?.addEventListener("change",o=>{n.playbackRate=parseFloat(o.target.value||"1")}),document.getElementById("video-pip-btn")?.addEventListener("click",async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():n.requestPictureInPicture&&await n.requestPictureInPicture()}catch{}})}document.getElementById("video-download-btn")?.addEventListener("click",()=>M(t.id));return}if(se){P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${p(l.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${p(t.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${p(z)} • ${p(u)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${e("جارٍ تحميل الملف الصوتي...","Loading audio stream...")}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${m("download",13)} ${e("تنزيل الملف الصوتي","Download Audio")}
          </button>
        </div>
      </div>
    `,document.getElementById("audio-download-btn")?.addEventListener("click",()=>M(t.id));const n=document.getElementById("audio-player-container");if(n){const s=(b,d)=>{n.innerHTML="";const o=document.createElement("audio");return o.id="darc-main-audio-player",o.controls=!0,o.autoplay=!0,o.preload="metadata",o.style.width="100%",d&&(o.crossOrigin="use-credentials"),o.src=b,n.appendChild(o),o};if(I){const b=K(t);b&&s(b,!1)}else{let b=!1;s(W(t.id,"?stream=1"),!0)?.addEventListener("error",()=>{if(b||r.signal.aborted){n.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button.");return}b=!0,me(t,r.signal).then(d=>{r.signal.aborted||!n.isConnected||(d.ok&&d.blobUrl?s(d.blobUrl,!1):n.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))}).catch(()=>{n.isConnected&&(n.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))})})}}return}if(ee){P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:#0f766e;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="background:#ffffff;color:#0f766e;padding:4px 8px;border-radius:6px;font-weight:900;font-size:12px;">CSV</span>
            <span style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p(t.originalName)}</span>
          </div>
          <button type="button" class="btn btn-sm" id="csv-download-btn" style="background:#ffffff;color:#0f766e;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
            ${m("download",13)} ${e("تنزيل CSV","Download CSV")}
          </button>
        </div>
        <div id="csv-viewer-body" style="flex:1;overflow:auto;padding:16px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${e("جارٍ قراءة بيانات الجدول...","Loading CSV table...")}</div>
        </div>
      </div>
    `,document.getElementById("csv-download-btn")?.addEventListener("click",()=>M(t.id));const n=s=>{const b=[];let d=[],o="",c=!1;for(let f=0;f<s.length;f++){const i=s[f],a=s[f+1];c?i==='"'&&a==='"'?(o+='"',f++):i==='"'?c=!1:o+=i:i==='"'?c=!0:i===","?(d.push(o),o=""):i==="\r"&&a===`
`?(d.push(o),b.push(d),d=[],o="",f++):i===`
`||i==="\r"?(d.push(o),b.push(d),d=[],o=""):o+=i}return(o.length||d.length)&&(d.push(o),b.push(d)),b.filter(f=>f.some(i=>i.trim()!==""))};De(K(t),r.signal,524288).then(({text:s,truncated:b})=>{const d=document.getElementById("csv-viewer-body");if(r.signal.aborted||!d||!d.isConnected)return;const o=n(s),c=o.length>500,f=o.slice(0,500),i=b||c;if(!f.length){d.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("ملف CSV فارغ.","CSV file is empty.")}</div>`;return}const a=f[0],D=f.slice(1);d.innerHTML=`
          ${i?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${e("يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.","Showing first 512 KB / 500 rows for performance.")}</div>`:""}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${a.map(h=>`<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${p(h)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${D.map(h=>`
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${a.map((k,N)=>`<td style="padding:8px 12px;">${p(h[N]??"")}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}).catch(()=>{const s=document.getElementById("csv-viewer-body");s&&s.isConnected&&(s.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("تعذر قراءة ملف CSV. استخدم زر التنزيل.","Could not load CSV data. Use the Download button.")}</div>`)});return}if(Pe){P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);padding:10px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="background:${l.bg};color:${l.color};border:1px solid ${l.border};padding:2px 8px;border-radius:6px;font-weight:800;font-size:11px;flex-shrink:0;">${p(l.ext)}</span>
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p(t.originalName)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="text-copy-btn" disabled>${m("copy",13)} ${e("نسخ المحتوى","Copy Text")}</button>
            <button type="button" class="btn btn-primary btn-sm" id="text-download-btn">${m("download",13)} ${e("تنزيل","Download")}</button>
          </div>
        </div>
        <div id="text-viewer-body" style="flex:1;overflow:auto;padding:18px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${e("جارٍ تحميل محتوى الملف...","Loading file content...")}</div>
        </div>
      </div>
    `,document.getElementById("text-download-btn")?.addEventListener("click",()=>M(t.id)),De(K(t),r.signal,524288).then(({text:n,truncated:s})=>{const b=document.getElementById("text-viewer-body");if(r.signal.aborted||!b||!b.isConnected)return;let d=n;if(g==="json"&&!s)try{d=JSON.stringify(JSON.parse(d),null,2)}catch{}const o=["json","xml","yaml","yml","sql","css","scss","ts","py","ini"].includes(g)?"ltr":"auto";let c="";if(g==="ics"){const i=d.replace(/\r?\n[ \t]/g,""),a=B=>{const oe=i.match(new RegExp(`^${B}(?:;[^:]*)?:(.*)$`,"im"));return oe?oe[1].trim().replace(/\\n/g," ").replace(/\\,/g,","):""},D=a("SUMMARY"),h=a("DTSTART"),k=a("DTEND"),N=a("LOCATION");(D||h||N)&&(c=`
              <div style="margin-bottom:14px;padding:12px 14px;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;display:grid;gap:6px;font-size:12px;">
                <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:var(--teal, #0d6269);">${m("calendar",14)} <span>${p(D||e("حدث تقويم","Calendar Event"))}</span></div>
                ${h?`<div><strong>${e("البداية:","Start:")}</strong> <span dir="ltr">${p(h)}</span>${k?` · <strong>${e("النهاية:","End:")}</strong> <span dir="ltr">${p(k)}</span>`:""}</div>`:""}
                ${N?`<div><strong>${e("الموقع:","Location:")}</strong> ${p(N)}</div>`:""}
              </div>
            `)}b.innerHTML=`
          ${s?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${e("تم اقتطاع العرض عند 512 كيلوبايت للأداء.","Preview truncated at 512 KB for performance.")}</div>`:""}
          ${c}
          <pre dir="${o}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${p(d)}</pre>
        `;const f=document.getElementById("text-copy-btn");f&&(f.disabled=!1,f.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(d),V(e("تم نسخ محتوى الملف.","Copied text to clipboard."))}catch{}}))}).catch(()=>{const n=document.getElementById("text-viewer-body");n&&n.isConnected&&(n.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("تعذر قراءة محتوى الملف. استخدم زر التنزيل.","Could not load text content. Use the Download button.")}</div>`)});return}if(T||L){if(!I&&(g!=="dxf"||(t.size||0)>15728640)){ne({title:t.originalName,subtitle:L?e("نموذج BIM هندسي","BIM Engineering Model"):e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:l.ext,noteText:g==="dxf"?e("حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.","This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive."):e("ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.","Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive."),primaryDownloadLabel:e("تنزيل ملف CAD / BIM","Download CAD / BIM")});return}let n=null;const s=K(t),b={WALLS:"#4ade80",COLUMNS:"#f87171",AXES:"#38bdf8",DIMS:"#f472b6",DOORS:"#facc15",WINDOWS:"#60a5fa"},d=`
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#38bdf8;">
        <input type="checkbox" id="layer-axes" checked style="cursor:pointer;" /> ${e("المحاور (Axes)","Axes")}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#4ade80;">
        <input type="checkbox" id="layer-columns" checked style="cursor:pointer;" /> ${e("الأعمدة (Columns)","Columns")}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#facc15;">
        <input type="checkbox" id="layer-walls" checked style="cursor:pointer;" /> ${e("الجدران والكمرات (Walls)","Walls")}
      </label>
      <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#f472b6;">
        <input type="checkbox" id="layer-dims" checked style="cursor:pointer;" /> ${e("الأبعاد (Dimensions)","Dimensions")}
      </label>
    `;P.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0c1015;user-select:none;">
        <!-- CAD Inspection Top Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(16,20,24,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:20;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 200px;">
            <span style="font-weight:900;color:#0284c7;background:rgba(2,132,199,0.15);padding:3px 8px;border-radius:4px;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">
              ${m("compass",13)} <span>CAD 2D</span>
            </span>
            <span style="font-weight:700;color:#f8fafc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${p(t.originalName)}">${p(t.originalName)}</span>
            <span style="color:#64748b;flex-shrink:0;">•</span>
            <span id="cad-coords" style="font-family:monospace;color:#38bdf8;font-size:11px;flex-shrink:0;">X: 0.00m | Y: 0.00m</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="cad-zoom-in" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${m("plus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-zoom-out" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${m("minus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-reset" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;">⤢ 100%</button>
            <button type="button" class="btn btn-sm" id="cad-download-btn" style="background:#0284c7;border:none;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${m("download",13)} <span>${e("تنزيل DWG / DXF","Download CAD")}</span>
            </button>
          </div>
        </div>

        <!-- Layer Toggles Bar -->
        <div class="cad-layer-bar touch-scroll" style="padding:6px 16px;background:rgba(12,16,21,0.9);border-bottom:1px solid #1e293b;display:flex;align-items:center;gap:12px;font-size:11px;color:#94a3b8;overflow-x:auto;">
          <span style="font-weight:700;color:#cbd5e1;">${e("الطبقات:","Layers:")}</span>
          ${d}
        </div>

        <!-- Interactive 2D Vector CAD Canvas -->
        <div id="cad-canvas-box" style="flex:1;width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;touch-action:none;">
          <canvas id="cad-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      </div>
    `;const o=document.getElementById("cad-canvas"),c=document.getElementById("cad-canvas-box"),f=document.getElementById("cad-coords");if(o&&c){let ge=function(){const $=Math.min(window.devicePixelRatio||1,2);o.width=c.clientWidth*$,o.height=c.clientHeight*$,R()},R=function(){if(!i||!o.isConnected)return;const $=Math.min(window.devicePixelRatio||1,2),A=o.width/$,q=o.height/$;i.save(),i.scale($,$),i.clearRect(0,0,A,q),i.fillStyle="#0b1016",i.fillRect(0,0,A,q),i.translate(A/2+D,q/2+h),i.scale(a,a),i.lineWidth=1/a,i.strokeStyle="rgba(255, 255, 255, 0.04)";for(let x=-400;x<=400;x+=20)i.beginPath(),i.moveTo(x,-300),i.lineTo(x,300),i.stroke();for(let x=-300;x<=300;x+=20)i.beginPath(),i.moveTo(-400,x),i.lineTo(400,x),i.stroke();i.strokeStyle="rgba(2, 132, 199, 0.12)";for(let x=-400;x<=400;x+=100)i.beginPath(),i.moveTo(x,-300),i.lineTo(x,300),i.stroke();for(let x=-300;x<=300;x+=100)i.beginPath(),i.moveTo(-400,x),i.lineTo(400,x),i.stroke();if(n&&n.entities&&n.entities.length>0){const x=new Set;P.querySelectorAll(".cad-layer-chk:checked").forEach(C=>x.add(C.dataset.cadLayer)),n.entities.forEach(C=>{if(!x.has(C.layer))return;const ae=b[(C.layer||"").toUpperCase()]||"#38bdf8";if(C.type==="LINE"&&Number.isFinite(C.x1)&&Number.isFinite(C.y1)&&Number.isFinite(C.x2)&&Number.isFinite(C.y2))i.beginPath(),i.moveTo(C.x1*20,-C.y1*20),i.lineTo(C.x2*20,-C.y2*20),i.strokeStyle=ae,i.lineWidth=Math.max(1,2.5/a),i.stroke();else if(C.type==="POINT"&&Number.isFinite(C.x1)&&Number.isFinite(C.y1)){i.fillStyle=ae,i.strokeStyle="#ffffff",i.lineWidth=1/a;const X=Math.max(6,12/a);i.fillRect(C.x1*20-X/2,-C.y1*20-X/2,X,X),i.strokeRect(C.x1*20-X/2,-C.y1*20-X/2,X,X)}else if(C.type==="CIRCLE"&&Number.isFinite(C.x1)&&Number.isFinite(C.y1)){const X=Math.max(1,(Number.isFinite(C.radius)&&C.radius>0?C.radius:1)*20);i.beginPath(),i.arc(C.x1*20,-C.y1*20,X,0,Math.PI*2),i.strokeStyle=ae,i.lineWidth=Math.max(1,2/a),i.stroke()}}),i.restore();return}if(!I){i.restore();return}const H=[{label:"1",x:-240},{label:"2",x:-120},{label:"3",x:0},{label:"4",x:120},{label:"5",x:240}],Y=[{label:"A",y:-160},{label:"B",y:-60},{label:"C",y:60},{label:"D",y:160}];if(oe?.checked&&(i.strokeStyle="rgba(56, 189, 248, 0.55)",i.setLineDash([8/a,4/a,2/a,4/a]),i.lineWidth=1.2/a,H.forEach(x=>{i.beginPath(),i.moveTo(x.x,-210),i.lineTo(x.x,210),i.stroke(),i.setLineDash([]),i.fillStyle="#0284c7",i.beginPath(),i.arc(x.x,-225,12,0,Math.PI*2),i.arc(x.x,225,12,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(x.label,x.x,-225),i.fillText(x.label,x.x,225),i.setLineDash([8/a,4/a,2/a,4/a])}),Y.forEach(x=>{i.beginPath(),i.moveTo(-290,x.y),i.lineTo(290,x.y),i.stroke(),i.setLineDash([]),i.fillStyle="#0284c7",i.beginPath(),i.arc(-305,x.y,12,0,Math.PI*2),i.arc(305,x.y,12,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(x.label,-305,x.y),i.fillText(x.label,305,x.y),i.setLineDash([8/a,4/a,2/a,4/a])}),i.setLineDash([])),pe?.checked&&(i.strokeStyle="#facc15",i.lineWidth=2.5/a,i.strokeRect(-240,-160,480,320),i.strokeRect(-120,-160,240,100),i.strokeRect(-240,60,240,100),i.strokeStyle="#38bdf8",i.strokeRect(120,60,140,100)),O?.checked&&(i.fillStyle="#4ade80",i.strokeStyle="#ffffff",i.lineWidth=1/a,H.forEach(x=>{Y.forEach(C=>{i.fillRect(x.x-9,C.y-9,18,18),i.strokeRect(x.x-9,C.y-9,18,18),i.beginPath(),i.moveTo(x.x-9,C.y-9),i.lineTo(x.x+9,C.y+9),i.stroke()})})),fe?.checked){i.strokeStyle="#f472b6",i.fillStyle="#f472b6",i.lineWidth=1.2/a,i.font="bold 10px monospace",i.textAlign="center";for(let x=0;x<H.length-1;x++){const C=H[x].x,ae=H[x+1].x,X=(C+ae)/2;i.beginPath(),i.moveTo(C,-190),i.lineTo(ae,-190),i.stroke(),i.fillText("6.00m",X,-196)}}i.restore()};const i=o.getContext("2d");let a=1,D=0,h=0,k=!1,N=0,B=0;const oe=document.getElementById("layer-axes"),O=document.getElementById("layer-columns"),pe=document.getElementById("layer-walls"),fe=document.getElementById("layer-dims");s&&typeof window<"u"&&window.fetch&&fetch(s,{...s.includes("/api/")?{credentials:"include"}:{},signal:r.signal}).then($=>$.ok?$.text():"").then($=>{if(!(r.signal.aborted||!o.isConnected)){if($&&!$.startsWith("AutoCAD Binary DXF")&&($.includes("SECTION")||$.includes("ENTITIES"))){const A=qe($);if(A&&A.entities&&A.entities.length>0){n=A;const q=P.querySelector(".cad-layer-bar");q&&(q.innerHTML=`<span style="font-weight:700;color:#cbd5e1;">${e("الطبقات:","Layers:")}</span>`+A.layers.map((H,Y)=>`
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${b[H.toUpperCase()]||`hsl(${Y*75%360}, 85%, 65%)`};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${p(H)}" checked style="cursor:pointer;" /> ${p(H)}
                        </label>
                      `).join(""),q.querySelectorAll(".cad-layer-chk").forEach(H=>H.addEventListener("change",R))),R();return}}I||ne({title:t.originalName,subtitle:e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:l.ext,noteText:e("تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.","This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive."),primaryDownloadLabel:e("تنزيل ملف CAD","Download CAD")})}}).catch(()=>{!r.signal.aborted&&!I&&ne({title:t.originalName,subtitle:e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:l.ext,noteText:e("تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.","Could not fetch DXF data for inline preview. You can download the file directly."),primaryDownloadLabel:e("تنزيل ملف CAD","Download CAD")})});const G=setTimeout(ge,50);window.addEventListener("resize",ge),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>{clearTimeout(G),window.removeEventListener("resize",ge)}),P.querySelectorAll(".cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims").forEach($=>{$?.addEventListener("change",R)});const w=new Map;let S=0,U=1;document.getElementById("cad-zoom-in")?.addEventListener("click",()=>{a=Math.min(4,a*1.25),R()}),document.getElementById("cad-zoom-out")?.addEventListener("click",()=>{a=Math.max(.3,a*.8),R()}),document.getElementById("cad-reset")?.addEventListener("click",()=>{a=1,D=0,h=0,R()}),c.addEventListener("wheel",$=>{$.preventDefault();const A=$.deltaY<0?1.15:.87;a=Math.max(.3,Math.min(4,a*A)),R()},{passive:!1}),c.addEventListener("pointerdown",$=>{w.set($.pointerId,{x:$.clientX,y:$.clientY});try{c.setPointerCapture($.pointerId)}catch{}if(w.size===2){const A=Array.from(w.values());S=Math.hypot(A[0].x-A[1].x,A[0].y-A[1].y)||1,U=a,k=!1}else k=!0,N=$.clientX-D,B=$.clientY-h,c.style.cursor="grabbing"}),c.addEventListener("pointermove",$=>{w.has($.pointerId)&&w.set($.pointerId,{x:$.clientX,y:$.clientY});const A=c.getBoundingClientRect(),q=(($.clientX-A.left-A.width/2-D)/a/20).toFixed(2),H=(($.clientY-A.top-A.height/2-h)/a/20).toFixed(2);if(f&&(f.textContent=`X: ${q}m | Y: ${H}m`),w.size===2){const Y=Array.from(w.values()),x=Math.hypot(Y[0].x-Y[1].x,Y[0].y-Y[1].y);S>0&&x>0&&(a=Math.max(.3,Math.min(4,U*(x/S))),R());return}k&&(D=$.clientX-N,h=$.clientY-B,R())});const Ee=$=>{w.delete($.pointerId),w.size<2&&(S=0),k=!1,c.style.cursor="crosshair"};c.addEventListener("pointerup",Ee),c.addEventListener("pointercancel",Ee)}document.getElementById("cad-download-btn")?.addEventListener("click",()=>M(t.id));return}if(de){let d=function(){const o=n[s],c=b.toLowerCase().trim(),f=o.rows.filter(k=>c?k.code.toLowerCase().includes(c)||k.desc.toLowerCase().includes(c)||k.unit.toLowerCase().includes(c):!0),i=f.reduce((k,N)=>k+N.total,0),a=document.getElementById("excel-interactive-table-body"),D=document.getElementById("excel-sheet-subtotal"),h=document.getElementById("excel-filtered-count");h&&(h.textContent=`${f.length} ${e("بند","items")}`),D&&(D.textContent=`${i.toLocaleString()} ${e("ر.س","SAR")}`),a&&(a.innerHTML=f.map(k=>`
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${p(k.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${p(k.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${p(k.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${k.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${k.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${k.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${m("check",11)} ${e("معتمد","Approved")}</span>
            </td>
          </tr>
        `).join(""))};if(!I){ne({title:t.originalName,subtitle:e("جدول بيانات Microsoft Excel","Microsoft Excel Spreadsheet"),headerBg:"#107c41",badgeText:"XLSX",noteText:e("ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.","Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked."),primaryDownloadLabel:e("تنزيل ملف Excel","Download Spreadsheet")});return}const n=[{id:"structural",title:e("أعمال الهيكل الإنشائي والعظم","Structural & Concrete Works"),rows:[{code:"01.01",desc:e("حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس","Excavation & site prep to foundation depth"),unit:"م3",qty:1200,rate:45,total:54e3,status:"approved"},{code:"01.02",desc:e("خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد","Plain blinding concrete C20 (100mm) under footings"),unit:"م3",qty:180,rate:280,total:50400,status:"approved"},{code:"01.03",desc:e("خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات","Reinforced concrete C35 SRC for footings and column necks"),unit:"م3",qty:420,rate:390,total:163800,status:"approved"},{code:"01.04",desc:e("حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)","Deformed high-strength rebar Grade 60 (ASTM A615)"),unit:"طن",qty:48,rate:3250,total:156e3,status:"approved"},{code:"01.05",desc:e("خرسانة مسلحة للأعمدة والجدران الاستنادية C40","Reinforced concrete C40 for columns and retaining walls"),unit:"م3",qty:260,rate:420,total:109200,status:"approved"},{code:"01.06",desc:e("عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم","Waterproofing bituminous primer + 4mm modified bitumen membrane"),unit:"م2",qty:850,rate:65,total:55250,status:"approved"},{code:"01.07",desc:e("أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة","Hollow-block and flat slab concrete with drop beams"),unit:"م3",qty:520,rate:410,total:213200,status:"approved"}]},{id:"finishes",title:e("التشطيبات المعمارية الفاخرة","Architectural Finishes"),rows:[{code:"02.01",desc:e("تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية","Italian Travertine stone cladding for exterior facades"),unit:"م2",qty:640,rate:480,total:307200,status:"approved"},{code:"02.02",desc:e("واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco","Double-glazed thermally broken curtain walls (Schüco profile)"),unit:"م2",qty:220,rate:1150,total:253e3,status:"approved"},{code:"02.03",desc:e("أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية","Statuario Italian marble flooring for main majlis & halls"),unit:"م2",qty:380,rate:620,total:235600,status:"approved"},{code:"02.04",desc:e("أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية","Moisture-resistant gypsum ceilings with magnetic track lighting"),unit:"م2",qty:580,rate:195,total:113100,status:"approved"},{code:"02.05",desc:e("أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية","Natural walnut flush doors (3.2m height) with concealed hinges"),unit:"عدد",qty:18,rate:4800,total:86400,status:"approved"},{code:"02.06",desc:e("دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات","Luxury decorative microcement internal wall finishes"),unit:"م2",qty:1200,rate:85,total:102e3,status:"approved"}]},{id:"mep",title:e("الأنظمة الكهروميكانيكية والتكييف","MEP & HVAC Systems"),rows:[{code:"03.01",desc:e("نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي","Inverter VRF central concealed AC system with smart zone thermostats"),unit:"نظام",qty:1,rate:28e4,total:28e4,status:"approved"},{code:"03.02",desc:e("شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت","Acoustic PPR plumbing & drainage networks with booster pumps"),unit:"مقطوعية",qty:1,rate:95e3,total:95e3,status:"approved"},{code:"03.03",desc:e("نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX","KNX Smart Home automation for lighting, climate and shading"),unit:"نظام",qty:1,rate:145e3,total:145e3,status:"approved"},{code:"03.04",desc:e("لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك","Schneider Electric main electrical distribution boards & RCBOs"),unit:"لوحة",qty:6,rate:14e3,total:84e3,status:"approved"},{code:"03.05",desc:e("أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة","Advanced addressable fire alarm, smoke detectors & clean agent extinguishers"),unit:"نظام",qty:1,rate:48e3,total:48e3,status:"approved"}]}];let s=0,b="";P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <!-- Excel Green Header -->
        <div style="background:#107c41;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 8px rgba(16,124,65,0.25);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#107c41;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">X</div>
            <div>
              <div style="font-weight:800;font-size:14px;letter-spacing:-0.2px;">${p(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Excel Spreadsheet • ${e("جداول حساب الكميات والمقايسة المعتمدة","Approved Bill of Quantities")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="excel-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${m("printer",13)} ${e("طباعة المقايسة","Print BOQ")}
            </button>
            <button type="button" class="btn btn-sm" id="excel-direct-download" style="background:#ffffff;color:#107c41;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${m("download",13)} ${e("تنزيل ملف XLSX الأصلي","Download XLSX")}
            </button>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;">
          <!-- Sheet Tabs -->
          <div style="display:flex;align-items:center;gap:6px;overflow-x:auto;" class="touch-scroll">
            ${n.map((o,c)=>`
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${c}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${c===0?"#107c41":"var(--line, #e2e8f0)"};background:${c===0?"#107c41":"var(--surface, #ffffff)"};color:${c===0?"#ffffff":"var(--ink, #0f172a)"};white-space:nowrap;transition:all 0.15s ease;">
                ${p(o.title)}
              </button>
            `).join("")}
          </div>

          <!-- Live Search Input -->
          <div style="position:relative;min-width:240px;flex:1;max-width:360px;">
            <input 
              type="search" 
              id="excel-live-search" 
              placeholder="${e("بحث في بنود جدول الكميات...","Search BOQ items...")}" 
              style="width:100%;padding:7px 12px;font-size:12px;border:1px solid var(--line, #e2e8f0);border-radius:8px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);outline:none;box-sizing:border-box;"
            />
          </div>
        </div>

        <!-- Spreadsheet Grid Container -->
        <div style="flex:1;overflow:auto;position:relative;" class="touch-scroll doc-custom-scrollbar">
          <table style="width:100%;border-collapse:collapse;font-size:12px;text-align:start;">
            <thead style="position:sticky;top:0;background:var(--surface-soft, #f1f5f9);z-index:5;border-bottom:2px solid var(--line, #cbd5e1);color:var(--ink, #0f172a);font-weight:800;">
              <tr>
                <th style="padding:10px 14px;text-align:start;white-space:nowrap;">${e("رقم البند","Item #")}</th>
                <th style="padding:10px 14px;text-align:start;">${e("التوصيف والمواصفات الهندسية","Description & Engineering Specs")}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${e("الوحدة","Unit")}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${e("الكمية","Qty")}</th>
                <th style="padding:10px 14px;text-align:end;white-space:nowrap;">${e("السعر الفردي (ر.س)","Rate (SAR)")}</th>
                <th style="padding:10px 14px;text-align:end;white-space:nowrap;">${e("الإجمالي (ر.س)","Total (SAR)")}</th>
                <th style="padding:10px 14px;text-align:center;white-space:nowrap;">${e("الحالة","Status")}</th>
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
            <span>${e("العملة: ريال سعودي (SAR)","Currency: Saudi Riyal (SAR)")}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-weight:700;color:var(--ink-soft, #475569);">${e("إجمالي القسم المحدد:","Subtotal:")}</span>
            <span id="excel-sheet-subtotal" style="font-size:15px;font-weight:900;color:#107c41;font-family:monospace;">0 ر.س</span>
          </div>
        </div>
      </div>
    `,d(),document.querySelectorAll(".excel-sheet-tab-btn").forEach(o=>{o.addEventListener("click",()=>{s=parseInt(o.dataset.sheetIdx,10)||0,document.querySelectorAll(".excel-sheet-tab-btn").forEach((c,f)=>{f===s?(c.style.background="#107c41",c.style.borderColor="#107c41",c.style.color="#ffffff"):(c.style.background="var(--surface, #ffffff)",c.style.borderColor="var(--line, #e2e8f0)",c.style.color="var(--ink, #0f172a)")}),d()})}),document.getElementById("excel-live-search")?.addEventListener("input",o=>{b=o.target.value||"",d()}),document.getElementById("excel-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("excel-direct-download")?.addEventListener("click",()=>M(t.id));return}if(Q){if(!I){ne({title:t.originalName,subtitle:e("مستند Microsoft Word","Microsoft Word Document"),headerBg:"#2b579a",badgeText:"DOCX",noteText:e("مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.","Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text."),primaryDownloadLabel:e("تنزيل مستند Word","Download Word File")});return}P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#1e242c;overflow:hidden;">
        <!-- Word Header -->
        <div style="background:#2b579a;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(43,87,154,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#2b579a;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">W</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${p(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Word Document • ${e("دفاتر الشروط والمواصفات الفنية المعتمدة","Approved Technical Specifications Document")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="word-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${m("printer",13)} ${e("طباعة الوثيقة","Print Specs")}
            </button>
            <button type="button" class="btn btn-sm" id="word-download-btn" style="background:#ffffff;color:#2b579a;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${m("download",13)} ${e("تنزيل DOCX الأصلي","Download DOCX")}
            </button>
          </div>
        </div>

        <!-- Section Navigation Chips -->
        <div style="padding:8px 18px;background:rgba(15,23,42,0.9);border-bottom:1px solid #334155;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
          <span style="font-size:11px;color:#94a3b8;font-weight:700;white-space:nowrap;">${e("فهرس البنود:","Index:")}</span>
          <a href="#spec-sec-1" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">1. ${e("الاشتراطات العامة","General")}</a>
          <a href="#spec-sec-2" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">2. ${e("الخرسانة والحديد","Structural")}</a>
          <a href="#spec-sec-3" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">3. ${e("العوازل والواجهات","Insulation & Facades")}</a>
          <a href="#spec-sec-4" style="background:#1e293b;border:1px solid #334155;color:#38bdf8;padding:3px 10px;border-radius:12px;font-size:11px;text-decoration:none;white-space:nowrap;">4. ${e("كود البناء SBC","SBC Codes")}</a>
        </div>

        <!-- Executive Document Body (A4 styled layout) -->
        <div style="flex:1;overflow-y:auto;padding:24px 16px;display:flex;justify-content:center;background:#0d1117;" class="touch-scroll doc-custom-scrollbar">
          <div style="width:100%;max-width:880px;background:#ffffff;color:#0f172a;border-radius:12px;box-shadow:0 15px 40px rgba(0,0,0,0.5);padding:clamp(20px, 4vw, 48px);box-sizing:border-box;font-family:system-ui, -apple-system, sans-serif;line-height:1.7;">
            
            <!-- Document Formal Letterhead -->
            <div style="border-bottom:2px solid #2b579a;padding-bottom:18px;margin-bottom:28px;display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
              <div>
                <h1 style="margin:0 0 6px;font-size:22px;color:#2b579a;font-weight:900;">DARC DESIGN TEAM</h1>
                <p style="margin:0;font-size:13px;color:#64748b;font-weight:700;">${e("قسم إدارة الجودة والمواصفات الهندسية التنفيذية","Engineering Quality & Technical Specifications Division")}</p>
              </div>
              <div style="text-align:end;font-size:11px;color:#64748b;">
                <div><strong>${e("رقم الوثيقة:","Doc Code:")}</strong> SPEC-2026-VILLA-01-REV03</div>
                <div><strong>${e("تاريخ الاعتماد:","Date:")}</strong> 2026-11-01</div>
                <div><span class="status-badge approved" style="font-size:10px;display:inline-flex;align-items:center;gap:4px;margin-top:4px;">${m("check",11)} ${e("معتمد للتنفيذ","Approved for Construction")}</span></div>
              </div>
            </div>

            <!-- Title -->
            <div style="background:#f1f5f9;border-inline-start:4px solid #2b579a;padding:14px 18px;margin-bottom:30px;border-radius:4px;">
              <h2 style="margin:0 0 4px;font-size:17px;font-weight:900;color:#0f172a;">${e("دفتر المواصفات الفنية العامة والخاصة لمشروع فيلا النخيل السكنية","General & Particular Technical Specifications for Palm Villa Project")}</h2>
              <p style="margin:0;font-size:12px;color:#475569;">${e("مطابقة للمخططات المعمارية والإنشائية المعتمدة وكود البناء السعودي (SBC)","Compliant with Approved Drawings and the Saudi Building Code (SBC)")}</p>
            </div>

            <!-- Section 1 -->
            <section id="spec-sec-1" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">1. ${e("الاشتراطات العامة وضبط الجودة بالموقع","1. General Requirements & Site Quality Control")}</h3>
              <p style="font-size:13px;color:#334155;margin:0 0 10px;">
                ${e("يلتزم المقاول المنفذ بالتقيد التام بجميع المخططات المعتمدة الصادرة عن استشاري المشروع (DARC Design Team). لا يُسمح بإجراء أي تعديل أو استبدال في المواد أو الأبعاد دون الحصول على اعتماد خطي مسبق (RFI / Material Approval Request).","The contractor shall strictly adhere to all approved drawings issued by the consultant (DARC Design Team). No modifications or substitutions shall be executed without prior written approval.")}
              </p>
              <ul style="font-size:13px;color:#334155;padding-inline-start:20px;margin:0;">
                <li>${e("تقديم عينات المواد والتشطيبات للاستشاري قبل التوريد بمدة لا تقل عن 15 يوماً.","Submit material samples at least 15 days prior to site delivery.")}</li>
                <li>${e("توثيق جميع مراحل الصب والتأسيس بتقرير مصور واختبارات مختبر معتمد.","Document all concrete pours with certified third-party lab testing.")}</li>
              </ul>
            </section>

            <!-- Section 2 -->
            <section id="spec-sec-2" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">2. ${e("مواصفات الأعمال الخرسانية وحديد التسليح","2. Concrete & Structural Steel Specifications")}</h3>
              <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:14px;border:1px solid #cbd5e1;">
                <thead>
                  <tr style="background:#f8fafc;color:#0f172a;">
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:start;">${e("العنصر الإنشائي","Structural Element")}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${e("رتبة الخرسانة (f’c)","Concrete Grade")}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${e("نوع الإسمنت","Cement Type")}</th>
                    <th style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${e("هبوط الخرسانة (Slump)","Slump Test")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${e("القواعد والرقاب والميد","Footings & Grade Beams")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;font-weight:800;color:#2b579a;">C35 (35 MPa)</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${e("مقاوم للأملاح Type V","Sulfate Resistant")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">120 ± 25 mm</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;font-weight:700;">${e("الأعمدة والأسقف والكمرات","Columns & Slabs")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;font-weight:800;color:#2b579a;">C40 (40 MPa)</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">${e("بورتلاندي عادي Type I","Ordinary Portland")}</td>
                    <td style="padding:8px 12px;border:1px solid #cbd5e1;text-align:center;">140 ± 25 mm</td>
                  </tr>
                </tbody>
              </table>
              <p style="font-size:12px;color:#475569;margin:0;">
                ${e("حديد التسليح: مطابق للمواصفة ASTM A615 Grade 60 بحد خضوع لا يقل عن 420 ميجاباسكال، مع حماية أطراف التشريك والربط بسلك مجلفن نمرة 18.","Reinforcing steel: Conforming to ASTM A615 Grade 60 with yield strength not less than 420 MPa.")}
              </p>
            </section>

            <!-- Section 3 -->
            <section id="spec-sec-3" style="margin-bottom:30px;">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">3. ${e("أنظمة العزل والكسوات المعمارية والواجهات","3. Insulation, Facades & Cladding")}</h3>
              <p style="font-size:13px;color:#334155;margin:0 0 10px;">
                ${e("تُنفذ العوازل المائية للأسطح بنظام الممبرين المزدوج (Dual Layer 4mm SBS Membrane) مع ضمان لا يقل عن 10 سنوات، وتُعزل الجدران الخارجية بألواح بوليسترين مبثوق XPS سمك 75مم لتحقيق معامل انتقال حراري U-value مطابق لمعايير المركز السعودي لكفاءة الطاقة (SEEC).","Waterproofing for roof slabs shall be executed with dual 4mm SBS modified membrane carrying a 10-year warranty. External walls insulated with 75mm XPS.")}
              </p>
            </section>

            <!-- Section 4 -->
            <section id="spec-sec-4">
              <h3 style="font-size:15px;color:#2b579a;border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:12px;">4. ${e("الالتزام بكود البناء السعودي (SBC)","4. Compliance with Saudi Building Code")}</h3>
              <p style="font-size:13px;color:#334155;margin:0;">
                ${e("تمت صياغة واعتماد هذه المواصفات لتتوافق بشكل كامل مع اشتراطات SBC 201 (المعماري)، SBC 304 (الخرساني)، SBC 601 (كفاءة الطاقة)، و SBC 801 (الحماية من الحريق).","These specifications comply fully with SBC 201 (Architectural), SBC 304 (Structural Concrete), SBC 601 (Energy), and SBC 801 (Fire Protection).")}
              </p>
            </section>
          </div>
        </div>
      </div>
    `,document.getElementById("word-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("word-download-btn")?.addEventListener("click",()=>M(t.id));return}if(xe){let b=function(){const a=n[s],D=document.getElementById("ppt-slide-canvas-viewport"),h=document.getElementById("ppt-slide-counter"),k=document.getElementById("ppt-slide-dots-container");h&&(h.textContent=`${e("شريحة","Slide")} ${s+1} / ${n.length}`),k&&(k.innerHTML=n.map((N,B)=>`
          <button type="button" class="ppt-dot" data-dot-idx="${B}" style="width:${B===s?"24px":"8px"};height:8px;border-radius:4px;border:none;background:${B===s?"#d24726":"rgba(255,255,255,0.3)"};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${e("انتقال للشريحة","Go to slide")} ${B+1}"></button>
        `).join(""),k.querySelectorAll(".ppt-dot").forEach(N=>{N.addEventListener("click",()=>{s=parseInt(N.dataset.dotIdx,10)||0,b()})})),D&&(D.style.backgroundColor=a.theme,D.innerHTML=a.html,document.getElementById("ppt-slide-download-btn")?.addEventListener("click",()=>M(t.id)))};if(!I){ne({title:t.originalName,subtitle:e("عرض تقديمي PowerPoint","Microsoft PowerPoint Presentation"),headerBg:"#d24726",badgeText:"PPTX",noteText:e("العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.","Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview."),primaryDownloadLabel:e("تنزيل العرض التقديمي","Download Presentation")});return}const n=[{number:1,title:e("فلسفة التصميم والمفهوم المعماري","Design Philosophy & Architectural Concept"),subtitle:e("فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase","Palm Villa Luxury Residence — Concept Deliverables"),theme:"#090d13",accent:"#d24726",html:`
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(16px, 4vw, 40px);box-sizing:border-box;">
            <span style="font-size:12px;font-weight:900;color:#d24726;background:rgba(210,71,38,0.18);padding:4px 14px;border-radius:20px;letter-spacing:1px;margin-bottom:16px;">
              DARC ARCHITECTURAL PORTFOLIO 2026
            </span>
            <h1 style="font-size:clamp(22px, 4vw, 38px);font-weight:900;color:#ffffff;margin:0 0 12px;line-height:1.2;">
              PALM VILLA LUXURY CONCEPT
            </h1>
            <p style="font-size:clamp(13px, 1.8vw, 16px);color:#94a3b8;max-width:620px;line-height:1.6;margin:0 0 24px;">
              ${e("دمج العمارة النجدية المعاصرة بالخطوط الهندسية الحديثة، مع تعزيز الانفتاح البصري والخصوصية العائلية المطلقة.","Seamless blend of contemporary regional architecture and modern minimalism, maximizing indoor-outdoor spatial harmony.")}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;font-size:12px;color:#cbd5e1;">
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${m("pin",12)} ${e("الرياض / نخلة جميرا","Riyadh / Palm Jumeirah")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${m("compass",12)} ${e("المساحة المبنية: 1,450 م2","BUA: 1,450 sqm")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${m("building",12)} ${e("الإصدار: Rev 03","Revision: Rev 03")}</span>
            </div>
          </div>
        `},{number:2,title:e("دراسة الكتلة والتوجيه البيئي","Massing & Solar Shading Analysis"),subtitle:e("تحليل مسار الشمس وحركة الرياح لتخفيض الأحمال الحرارية بنسبة 35%","Solar path & wind direction study yielding 35% thermal load reduction"),theme:"#0d1117",accent:"#0284c7",html:`
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#0284c7;font-weight:800;font-size:12px;text-transform:uppercase;">Analysis & Simulation</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${e("دراسة التوجيه ومسار الإشعاع الشمسي","Microclimate & Solar Shading Analysis")}</h2>
              <p style="color:#94a3b8;font-size:13px;line-height:1.7;margin:0 0 16px;">
                ${e("تم توجيه الفتحات الزجاجية الكبرى نحو الشمال والشمال الشرقي، مع استخدام كواسر شمسية عمودية (Vertical Louvers) في الواجهات الغربية والجنوبية لتجنب وهج الشمس المباشر.","Primary fenestrations oriented towards North and Northeast, complemented by motorized architectural louvers on the West elevation to mitigate solar heat gain.")}
              </p>
              <div style="display:grid;gap:8px;font-size:12px;">
                <div style="background:rgba(2,132,199,0.1);border-inline-start:3px solid #0284c7;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-info">${m("zap",14)}</span> ${e("توفير سنوي مقدر بنسبة 32% في استهلاك طاقة التكييف.","32% estimated annual HVAC cooling load reduction.")}</div>
                <div style="background:rgba(16,185,129,0.1);border-inline-start:3px solid #10b981;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-success">${m("leaf",14)}</span> ${e("استغلال الإضاءة الطبيعية لتقليل الاعتماد على الإنارة الاصطناعية النهارية.","Optimal daylight autonomy across all active family spaces.")}</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px dashed #334155;border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#f59e0b;display:flex;justify-content:center;">${m("sun",44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${e("توزيع الإشعاع الشمسي المباشر","Direct Radiation Spectrum")}</h4>
              <p style="color:#64748b;font-size:11px;margin:0;">SBC 601 Certified Passive Thermal Envelope</p>
            </div>
          </div>
        `},{number:3,title:e("المخطط التوجيهي والفصل الحركي","Zoning & Circulation Flow"),subtitle:e("التدرج من الفضاءات العامة إلى غرف النوم العائلية الخاصة","Public hospitality zones to private family living quarters"),theme:"#090d13",accent:"#10b981",html:`
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#10b981;font-weight:800;font-size:12px;">Spatial Hierarchy</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${e("التوزيع الفضائي والتدرج الوظيفي","Spatial Flow & Privacy Gradients")}</h2>
              <ul style="color:#cbd5e1;font-size:13px;line-height:1.8;padding-inline-start:20px;margin:0;">
                <li><strong>${e("الجناح الرسمي (Ground Floor Majlis):","Formal Majlis:")}</strong> ${e("مدخل مستقل، بهو استقبال واسع، دورات مياه وصالة طعام فاخرة.","Dedicated guest entrance, expansive atrium, and luxury formal dining.")}</li>
                <li><strong>${e("قلب الفيلا (Central Family Living):","Family Heart:")}</strong> ${e("صالة عائلية بارتفاع مزدوج (Double Height) مطلة على الحديقة والمسبح.","Double-height living space with panoramic glazed connection to pool.")}</li>
                <li><strong>${e("الجناح الخاص (First Floor Suites):","Private Suites:")}</strong> ${e("4 أجنحة نوم ماستر مع تراسات معلقة وغرفة معيشة خاصة.","4 Master bedroom suites with cantilevered balconies.")}</li>
              </ul>
            </div>
            <div style="background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.25);border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#10b981;display:flex;justify-content:center;">${m("building",44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${e("مخطط الحركة والخصوصية التامة","Circulation & Privacy Blueprint")}</h4>
              <p style="color:#94a3b8;font-size:12px;margin:0;">${e("فصل تام لحركة الضيوف عن خصوصية أهل المنزل.","Zero visual overlap between guest circulation and family quarters.")}</p>
            </div>
          </div>
        `},{number:4,title:e("لوحة المواد والكسوات المعمارية","Materiality & Texture Palette"),subtitle:e("حجر ترافنتينو، خشب تيرموود معالج، زجاج عاكس وألمنيوم برونزي","Travertine stone, thermo-treated oak, bronze anodized aluminum"),theme:"#0c1015",accent:"#f59e0b",html:`
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:0 0 20px;font-weight:900;">${e("لوحة المواد والتشطيبات الفاخرة المعتمدة","Curated Architectural Material Board")}</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:16px;">
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#e2d9cc;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${e("حجر ترافنتينو بيج روماني","Roman Travertine")}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${e("ملمس طبيعي معالج للواجهات الخارجية وممرات المدخل.","Honed unfilled finish for primary exterior facades.")}</p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#654321;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${e("خشب تيرموود معالج بالحرارة","Thermo-Wood Slats")}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${e("مقاوم للعوامل الجوية والحرارة العالية مع كواسر شمسية.","Weather-resistant acoustic external louvers.")}</p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:10px;padding:16px;">
                <div style="width:36px;height:36px;border-radius:8px;background:#38bdf8;margin-bottom:10px;"></div>
                <h4 style="color:#fff;margin:0 0 4px;font-size:13px;">${e("زجاج Low-E مزدوج العزل","Low-E Performance Glass")}</h4>
                <p style="color:#94a3b8;font-size:11px;margin:0;">${e("عزل صوتي 42dB مع نفاذية ضوء ممتازة وعزل حراري.","U-value: 1.1 W/m²K, 42dB acoustic isolation.")}</p>
              </div>
            </div>
          </div>
        `},{number:5,title:e("الابتكار الإنشائي والحلول الهندسية","Structural Innovation & Cantilevers"),subtitle:e("أطراف معلقة (Cantilevers) بطول 4.20م مع بلاطات لاكمرية مسبقة الإجهاد","Post-tensioned 4.2m cantilevers creating column-free covered terraces"),theme:"#090d13",accent:"#8b5cf6",html:`
          <div style="height:100%;display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:24px;align-items:center;padding:clamp(16px, 3vw, 40px);box-sizing:border-box;">
            <div>
              <span style="color:#8b5cf6;font-weight:800;font-size:12px;">Structural Feasibility</span>
              <h2 style="color:#ffffff;font-size:clamp(18px, 2.5vw, 24px);margin:6px 0 14px;font-weight:900;">${e("الحلول الإنشائية للأسقف الطائرة","Post-Tensioned Cantilevered Structure")}</h2>
              <p style="color:#94a3b8;font-size:13px;line-height:1.7;margin:0 0 16px;">
                ${e("استخدام كمرات مدفونة بنظام الكابلات مسبقة الإجهاد (Post-Tension) لإلغاء أي أعمدة في منطقة المسبح والجلسة الخارجية المفتوحة، مما يمنح إطلالة بانورامية كاملة بدون عوائق بصرية.","Integration of post-tensioned embedded transfer girders enables a 4.2m column-free overhang across the poolside terrace for uninterrupted panoramic outdoor living.")}
              </p>
            </div>
            <div style="background:rgba(139,92,246,0.06);border:1px solid rgba(139,92,246,0.25);border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#8b5cf6;display:flex;justify-content:center;">${m("construction",44)}</div>
              <h4 style="color:#f8fafc;margin:0 0 6px;">${e("بروز حر بطول 4.20م بدون أعمدة","4.20m Column-Free Overhang")}</h4>
              <p style="color:#94a3b8;font-size:12px;margin:0;">${e("التحقق الإنشائي وفق كود SBC 304","SBC 304 Reinforced Concrete Verification")}</p>
            </div>
          </div>
        `},{number:6,title:e("السيناريوهات الليلية وتصميم الإنارة","Nightscape & Lighting Symphony"),subtitle:e("درجات حرارة لونية دافئة (2700K - 3000K) مع إنارة جدارية مخفية","Warm 2700K-3000K indirect wash lighting emphasizing facade depth"),theme:"#070a0f",accent:"#f43f5e",html:`
          <div style="height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:clamp(16px, 4vw, 40px);box-sizing:border-box;">
            <span style="color:#f43f5e;font-weight:800;font-size:12px;margin-bottom:12px;">Illumination Design</span>
            <h2 style="color:#ffffff;font-size:clamp(20px, 3vw, 30px);font-weight:900;margin:0 0 16px;">${e("الرؤية الليلية وتوزيع الإنارة المعمارية","Architectural Nightscape & Facade Lighting")}</h2>
            <p style="color:#94a3b8;font-size:14px;max-width:620px;line-height:1.7;margin:0 0 24px;">
              ${e("تم تصميم الإنارة المعمارية لتعزيز بروز كتل الحجر والخشب ليلاً بدون أي تلوث ضوئي، مع تخصيص مسارات إنارة أرضية خفية حول المسبح والحدائق العلوية.","Indirect warm linear wash illumination elevates natural textures, while shielded low-glare ground fixtures define evening circulation.")}
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn btn-primary" id="ppt-slide-download-btn" style="background:#d24726;border:none;padding:10px 22px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${m("download",14)} ${e("تنزيل العرض التقديمي الكامل (PPTX)","Download Complete Presentation (PPTX)")}
              </button>
            </div>
          </div>
        `}];let s=0;P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d13;color:#f0f6fc;overflow:hidden;user-select:none;">
        <!-- PPT Header -->
        <div style="background:#d24726;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(210,71,38,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d24726;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">P</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${p(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft PowerPoint Presentation • ${e("عرض المفهوم المعماري الأولي","Concept Design Presentation Deck")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${e("شريحة","Slide")} 1 / ${n.length}</span>
            <button type="button" class="btn btn-sm" id="ppt-download-btn" style="background:#ffffff;color:#d24726;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${m("download",13)} ${e("تنزيل PPTX الأصلي","Download PPTX")}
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
          <button type="button" id="ppt-prev-btn" style="position:absolute;inset-inline-start:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${e("الشريحة السابقة","Previous Slide")}">
            ${_.lang==="ar"?"›":"‹"}
          </button>
          <button type="button" id="ppt-next-btn" style="position:absolute;inset-inline-end:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${e("الشريحة التالية","Next Slide")}">
            ${_.lang==="ar"?"‹":"›"}
          </button>
        </div>

        <!-- Bottom Controls & Dots Indicator -->
        <div style="padding:10px 18px;background:rgba(10,14,20,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div id="ppt-slide-dots-container" style="display:flex;align-items:center;gap:6px;">
            <!-- Dots injected dynamically -->
          </div>
          <div style="font-size:11px;color:#94a3b8;">
            ${e("استخدم الأسهم ‹ › أو اسحب الشاشة للتنقل بين الشرائح","Use ‹ › arrows or touch swipe to navigate slides")}
          </div>
        </div>
      </div>
    `,b();const d=()=>{s=(s+1)%n.length,b()},o=()=>{s=(s-1+n.length)%n.length,b()};document.getElementById("ppt-next-btn")?.addEventListener("click",d),document.getElementById("ppt-prev-btn")?.addEventListener("click",o);const c=()=>_.lang==="ar"||typeof document<"u"&&document.documentElement?.dir==="rtl",f=a=>{const D=c();a.key==="ArrowRight"?D?o():d():a.key==="ArrowLeft"?D?d():o():a.key==="ArrowDown"?d():a.key==="ArrowUp"&&o()};window.addEventListener("keydown",f),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>window.removeEventListener("keydown",f));const i=document.getElementById("ppt-touch-wrapper");if(i){let a=0;i.addEventListener("touchstart",D=>{a=D.changedTouches[0].screenX},{passive:!0}),i.addEventListener("touchend",D=>{const h=D.changedTouches[0].screenX-a;if(Math.abs(h)>40){const k=c();h<0?k?o():d():k?d():o()}},{passive:!0})}document.getElementById("ppt-download-btn")?.addEventListener("click",()=>M(t.id));return}if(le){P.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink);overflow:hidden;">
        <!-- Zip Header -->
        <div style="background:#d97706;color:#ffffff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d97706;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">${m("package",18)}</div>
            <div>
              <div style="font-weight:800;font-size:15px;">${p(t.originalName)}</div>
              <div style="font-size:12px;opacity:0.9;">Archive Deliverable Package • ${z}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="zip-download-btn" style="background:#ffffff;color:#d97706;border:none;padding:6px 16px;border-radius:6px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${m("download",13)} ${e("تنزيل كامل الحزمة المضغوطة","Download Full Archive")}
          </button>
        </div>

        <!-- Archive Workspace Viewport -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;">
          <div style="max-width:540px;">
            <div style="margin-bottom:16px;color:#d97706;display:flex;justify-content:center;">${m("package",48)}</div>
            <h3 style="color:var(--ink);font-size:18px;font-weight:800;margin:0 0 8px 0;">${p(t.originalName)}</h3>
            <p style="color:var(--ink-soft);font-size:13px;line-height:1.6;margin:0 0 24px 0;">
              ${e("ملف أرشيف مضغوط حقيقي معتمد. يحتوي على كامل مخرجات المشروع الهندسية جاهزة للتنزيل وفك الضغط.","Authentic archive deliverable. Ready for direct binary download and local extraction.")}
            </p>
            <button type="button" class="btn btn-primary" id="zip-cta-download" style="padding:10px 22px;border-radius:8px;font-weight:800;background:#d97706;color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              ${m("download",14)} ${e("تنزيل الحزمة المضغوطة الآن","Download Archive Now")} (${z})
            </button>
          </div>
        </div>
      </div>
    `,document.getElementById("zip-download-btn")?.addEventListener("click",()=>M(t.id)),document.getElementById("zip-cta-download")?.addEventListener("click",()=>M(t.id));return}P.innerHTML=`
    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;background:var(--surface, #ffffff);">
      <div style="width:80px;height:80px;border-radius:20px;background:${l.bg};color:${l.color};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;margin-bottom:20px;border:2px solid ${l.border};">
        ${p(l.ext)}
      </div>
      <h2 style="font-size:22px;font-weight:900;margin:0 0 8px 0;color:var(--ink);">${p(t.originalName)}</h2>
      <p style="color:var(--ink-soft);font-size:14px;max-width:480px;line-height:1.6;margin:0 0 24px 0;">
        ${e("هذا المستند المعماري جاهز للتنزيل المباشر أو الفتح عبر التطبيق الهندسي المختص.","This architectural document is ready for direct download or local desktop review.")}
      </p>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn btn-primary" id="fallback-download-btn" style="padding:10px 24px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
          ${m("download",14)} ${e("تنزيل الملف الآن","Download File")} (${z})
        </button>
      </div>
    </div>
  `,document.getElementById("fallback-download-btn")?.addEventListener("click",()=>M(t.id))}document.getElementById("btn-engine-native")?.addEventListener("click",()=>ie("native")),document.getElementById("btn-engine-drive")?.addEventListener("click",()=>ie("drive")),ie("native")}export{Qe as GDRIVE_ROOT_FOLDER_ID,Ze as GDRIVE_ROOT_FOLDER_URL,W as buildApiDocumentUrl,ye as closeDocumentPreviewModal,Je as computeDxfBounds,M as downloadDocument,Ie as getDocumentShareableLink,K as getRealAssetUrl,Xe as handleCopyDocLink,Ge as inferPlayableMimeType,et as openDocumentPreviewModal,qe as parseDxfAscii,ue as registerActiveBlobUrl,Oe as revokeAllActiveBlobUrls};
