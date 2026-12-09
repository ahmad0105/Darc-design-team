import{t as Ve}from"./rolldown-runtime-BQ-_32WO.js";import{$ as Y,Bt as ke,Kt as it,St as Pe,Vt as Ae,Wt as We,Yt as de,Zt as j,_ as me,_t as ye,at as xe,bt as d,gt as Be,it as Se,kt as ge,lt as ze,n as Xe,nt as e,qt as nt,rt as Me,st as a,t as Ge}from"./core-dragdrop-Lkb8JoKa.js";var ut=Ve({GDRIVE_ROOT_FOLDER_ID:()=>qe,GDRIVE_ROOT_FOLDER_URL:()=>De,closeDocumentPreviewModal:()=>Ee,downloadDocument:()=>H,getDocumentShareableLink:()=>he,getRealAssetUrl:()=>ie,handleCopyDocLink:()=>Ye,openDocumentPreviewModal:()=>rt,parseDxfAscii:()=>Ze,registerActiveBlobUrl:()=>Re,revokeAllActiveBlobUrls:()=>Qe}),qe="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH",De=`https://drive.google.com/drive/folders/${qe}?usp=sharing`;function pe(o,t=""){return`${(typeof Ge=="string"?Ge:"").replace(/\/+$/,"")}/api/documents/${encodeURIComponent(o)}${t}`}function ve(o){if(!o||typeof o!="string")return null;try{const t=new URL(o.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function ue(o=""){const t=String(o||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function _e(o){const t=ve(o);if(!t||!ue(t.hostname))return null;const p=o.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);return p&&p[1]&&!p[1].startsWith("demo_")&&p[1]!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?p[1]:null}function he(o){if(me()||o&&(String(o.id).startsWith("doc_demo")||o.isDemo||String(o.driveFileId||"").startsWith("demo_"))){const l=o?.originalName;return l&&Ke.has(l)?`/assets/${encodeURIComponent(l)}`:o?.diskFilename&&!o.diskFilename.includes("drive.google.com")&&(o.diskFilename.startsWith("/")||/^https?:\/\//i.test(o.diskFilename))?o.diskFilename:"/assets/DARC-VILLA-ARCH-A101_Rev03.pdf"}if(!o)return De;const t=o.driveFileId||o.drive_file_id;if(t&&!String(t).startsWith("demo_")&&String(t).length>=25&&t!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")return`https://drive.google.com/file/d/${encodeURIComponent(t)}/view?usp=sharing`;const p=o.diskFilename||o.disk_filename||o.viewLink||o.webViewLink||"",r=ve(p);if(r&&ue(r.hostname)){if(p.includes("1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"))return De;if(r.pathname.includes("/folders/"))return r.toString();const l=_e(p);if(l&&l.length>=25)return`https://drive.google.com/file/d/${encodeURIComponent(l)}/view?usp=sharing`}if(r&&!ue(r.hostname)){const l=r.hostname.toLowerCase();if(l!=="localhost"&&l!=="127.0.0.1"&&!p.includes("demo_sample"))return r.toString()}return De}var Ke=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);function ie(o){if(!o)return"";if(o.blobUrl&&typeof o.blobUrl=="string"&&o.blobUrl.startsWith("blob:"))return o.blobUrl;if(o._blobUrl&&typeof o._blobUrl=="string"&&o._blobUrl.startsWith("blob:"))return o._blobUrl;const t=xe.get(o.id)||xe.get(o.originalName);if(t&&typeof t=="string"&&t.startsWith("blob:"))return t;const p=!!(o.id?.startsWith("doc_demo_")||o.projectId?.startsWith("prj_demo_")||me()),r=(o.originalName||"").trim();if(p){if(r==="darc-walkthrough.mp4")return"/assets/DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4";if(r&&Ke.has(r))return`/assets/${encodeURIComponent(r)}`}const l=ve((o.diskFilename||o.disk_filename||o.url||"").trim());if(l&&!ue(l.hostname))return l.toString();if(o.id)return pe(o.id,"?stream=1");const h=r.replace(/[/\\:*?"<>|\x00-\x1f]/g,"_");return h?`/assets/${encodeURIComponent(h)}`:""}async function Ye(o,t=null){if(!o)return;const p=he(o);let r=!1;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(p),r=!0;else{const l=document.createElement("textarea");l.value=p,l.style.position="fixed",l.style.opacity="0",document.body.appendChild(l),l.select(),r=document.execCommand("copy"),l.remove()}}catch(l){console.warn("[DocViewer] Clipboard writeText failed:",l),window.prompt(e("انسخ رابط Google Drive من هنا:","Copy Google Drive link:"),p),r=!0}if(r){if(t){const h=t.innerHTML;t.innerHTML=`${d("check",14)} <span style="font-size:11px;font-weight:700;">${e("تم النسخ","Copied")}</span>`,t.style.color="var(--mint-strong, #10b981)",t.style.transition="all 0.2s ease",setTimeout(()=>{t.innerHTML=h,t.style.color=""},2200)}const l=me()||o&&(String(o.id).startsWith("doc_demo")||o.isDemo||String(o.driveFileId||"").startsWith("demo_"));de(e(l?"تم نسخ رابط المستند بنجاح":"تم نسخ رابط المخرج الهندسي في Google Drive بنجاح",l?"Document link copied successfully":"Google Drive deliverable link copied"))}}async function H(o){if(!o)return;let t=(j.data?.documents||[]).find(l=>l.id===o);if(!t)try{const l=await Xe(`/api/documents/${encodeURIComponent(o)}`);l&&l.document&&(t=l.document)}catch{}if(!t){de(e("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}de(e(`جاري بدء تحميل "${t.originalName}"...`,`Starting download of "${t.originalName}"...`));const p=(t.originalName||"document").replace(/[/\\:*?"<>|\x00-\x1f]/g,"_"),r=me()||String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_");try{let l=null;const h=t.id&&!r?pe(t.id,"?download=1"):ie(t);if(h&&!ue(ve(h)?.hostname))try{const k=h.includes("/api/"),c=await fetch(h,k?{credentials:"include"}:void 0);c.ok&&(l=await c.blob())}catch(k){console.warn("[DocViewer] Real asset fetch error:",k)}if(l){const k=URL.createObjectURL(l);Oe.add(k);const c=document.createElement("a");c.href=k,c.download=p,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>{try{URL.revokeObjectURL(k)}catch{}Oe.delete(k)},3e4),de(e(`تم تنزيل المستند الأصلي "${t.originalName}" بنجاح`,`Downloaded "${t.originalName}" successfully`));return}const C=t.driveFileId&&!String(t.driveFileId).startsWith("demo_")&&t.driveFileId!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?t.driveFileId:_e(t.diskFilename||t.disk_filename||"");if(C){const k=`https://drive.google.com/uc?export=download&id=${encodeURIComponent(C)}`,c=document.createElement("a");c.href=k,c.target="_blank",c.rel="noopener noreferrer",c.download=p,document.body.appendChild(c),c.click(),c.remove(),de(e(`تم بدء تنزيل "${t.originalName}" من Google Drive بنجاح.`,`Downloaded "${t.originalName}" from Google Drive.`));return}window.open(pe(t.id,"?download=1"),"_blank","noopener,noreferrer"),de(e(`تم بدء تنزيل "${t.originalName}" بنجاح.`,`Downloaded "${t.originalName}" successfully.`))}catch(l){console.error("[DocViewer] Local download creation failed:",l),window.open(pe(t.id,"?download=1"),"_blank","noopener,noreferrer")}}var be=new Set,Oe=new Set,Te=null;function Re(o){o&&typeof o=="string"&&o.startsWith("blob:")&&be.add(o)}function Qe(){typeof URL>"u"||typeof URL.revokeObjectURL!="function"||(be.forEach(o=>{try{URL.revokeObjectURL(o)}catch{}}),be.clear())}function ot(o){if(!o)return!1;for(const t of xe.cache.values())if(t?.url===o)return!0;return!1}async function $e(o,t=null){const p=ie(o);if(!p)return{ok:!1,error:"Missing asset URL"};if(p.startsWith("blob:"))return{ok:!0,blobUrl:p,blob:null,fromCache:!0};const r=ve(p);if(r&&ue(r.hostname))return{ok:!1,error:"External Drive link cannot be fetched directly"};const l=o.id||o.originalName,h=l?xe.get(l):null;if(h&&h.startsWith("blob:"))return{ok:!0,blobUrl:h,blob:null,fromCache:!0};const C=p.includes("/api/"),k=await fetch(p,{...C?{credentials:"include"}:{},...t?{signal:t}:{}});if(!k.ok)return{ok:!1,status:k.status,error:`HTTP ${k.status}`};const c=await k.blob(),I=URL.createObjectURL(c);return l?xe.set(l,I,c.size):Re(I),{ok:!0,blobUrl:I,blob:c,mimeType:c.type||k.headers.get("content-type")||""}}function Ee(o=!1){const t=document.getElementById("preview-modal-overlay");if(!t)return;t.querySelectorAll("video, audio").forEach(r=>{try{r.pause(),r.removeAttribute("src"),r.load()}catch{}}),t.querySelectorAll("canvas").forEach(r=>{try{r.width=0,r.height=0}catch{}}),t.querySelectorAll("iframe, object").forEach(r=>{try{r.src="about:blank",r.data="about:blank"}catch{}}),Qe(),window.__docPreviewKeyHandler&&(window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=null),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(r=>{try{r()}catch{}}),window.__docPreviewCleanups=[]),t.style.display="none",t.innerHTML="",document.body.style.overflow="",o||We(!0,!1);const p=Te;if(Te=null,p&&typeof p.focus=="function"&&p.isConnected)try{p.focus({preventScroll:!0})}catch{}}function at(){if(document.getElementById("darc-doc-viewer-responsive-styles"))return;const o=document.createElement("style");o.id="darc-doc-viewer-responsive-styles",o.textContent=`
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
  `,document.head.appendChild(o)}function Ze(o){if(!o||typeof o!="string"||o.startsWith("AutoCAD Binary DXF"))return null;const t=o.split(/\r?\n/);if(t.length<4)return null;const p=[],r=new Set;let l=!1,h=null;for(let C=0;C<t.length-1;C+=2){const k=t[C].trim(),c=t[C+1]?.trim()||"",I=parseInt(k,10);if(!isNaN(I)){if(I===0){if(c!=="SECTION")if(c==="ENDSEC")l&&h&&p.push(h),h=null,l=!1;else{if(c==="EOF")break;l&&(h&&p.push(h),h={type:c,layer:"0"})}}else if(I===2&&c==="ENTITIES")l=!0;else if(l&&h)if(I===8)h.layer=c||"0",r.add(h.layer);else if(I===10){const n=Number(c);Number.isFinite(n)&&(h.x1=n)}else if(I===20){const n=Number(c);Number.isFinite(n)&&(h.y1=n)}else if(I===11){const n=Number(c);Number.isFinite(n)&&(h.x2=n)}else if(I===21){const n=Number(c);Number.isFinite(n)&&(h.y2=n)}else if(I===40){const n=Number(c);Number.isFinite(n)&&n>=0&&(h.radius=n)}else if(I===50){const n=Number(c);Number.isFinite(n)&&(h.startAngle=n)}else if(I===51){const n=Number(c);Number.isFinite(n)&&(h.endAngle=n)}else if(I===62){const n=parseInt(c,10);Number.isInteger(n)&&(h.colorIndex=n)}else I===1&&(h.text=c)}}return l&&h&&p.push(h),p.length>0&&r.size===0&&r.add("0"),{entities:p,layers:Array.from(r)}}async function rt(o){if(!o)return;at();let t=(j.data?.documents||[]).find(y=>y.id===o);if(!t)try{const y=await Xe(`/api/documents/${encodeURIComponent(o)}`);y&&(y.id||y.document?.id)&&(t=y.document||y,j.data&&!j.data.documents&&(j.data.documents=[]),j.data?.documents&&j.data.documents.push(t))}catch(y){console.warn("[DocViewer] Failed to fetch doc on demand:",y)}if(!t){de(e("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}const p=(t.originalName||"").split(".").pop()?.toLowerCase()||"",r=ye(t.originalName,t.mimeType),l=ze(t.originalName)||"V1",h=Se(t),C=Be(h),k=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",c=p==="pdf"||r.isPdf,I=["dwg","dxf"].includes(p)||r.isCad,n=["rvt","rfa","ifc","skp","pln","3ds"].includes(p)||r.isBim,P=p==="csv"||t.mimeType&&t.mimeType.includes("csv"),V=(["xlsx","xls"].includes(p)||r.isExcel)&&!P,F=["docx","doc","rtf","odt"].includes(p)||r.isWord,K=["pptx","ppt","key"].includes(p)||r.isPpt,te=["zip","rar","7z","tar"].includes(p)||r.isZip,M=["jpg","jpeg","png","webp","svg","heic","gif","bmp"].includes(p)||r.isImg,A=["mp4","webm","mov","m4v","ogv"].includes(p)||t.mimeType&&t.mimeType.startsWith("video/"),X=["mp3","wav","ogg","m4a","aac","flac"].includes(p)||t.mimeType&&t.mimeType.startsWith("audio/"),N=["txt","json","md","log","xml","yaml","yml"].includes(p)||t.mimeType&&t.mimeType.startsWith("text/")&&!P,T=me()||t&&(String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_")),u=he(t),O=t.driveFileId||t.drive_file_id;let le=null;if(O&&!String(O).startsWith("demo_")&&String(O).length>=20&&O!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")le=`https://drive.google.com/file/d/${encodeURIComponent(O)}/preview`;else{const y=_e(t.diskFilename||t.disk_filename||t.viewLink||t.webViewLink||t.url||"");y&&(le=`https://drive.google.com/file/d/${encodeURIComponent(y)}/preview`)}let W=document.getElementById("preview-modal-overlay");W||(W=document.createElement("div"),W.id="preview-modal-overlay",document.body.appendChild(W)),W.style.display==="flex"&&W.innerHTML.trim()!==""||(Te=document.activeElement,nt("doc-preview")),W.setAttribute("role","dialog"),W.setAttribute("aria-modal","true"),W.setAttribute("aria-label",t.originalName||e("معاينة المستند","Document preview")),W.innerHTML=`
    <div class="doc-modal-container">
      <!-- Universal Responsive Modal Header -->
      <div class="doc-modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line, #e2e8f0);background:var(--surface, #ffffff);flex-wrap:wrap;gap:8px;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 220px;">
          <span style="background:${r.bg};color:${r.color};border:1px solid ${r.border};font-size:11px;font-weight:900;padding:4px 8px;border-radius:6px;flex-shrink:0;">
            ${r.ext}
          </span>
          <div style="min-width:0;flex:1;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:var(--ink, #0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${a(t.originalName)}">
              ${a(t.originalName)}
            </h3>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;font-size:11px;color:var(--muted, #64748b);flex-wrap:wrap;">
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${l}</span>
              <span>•</span>
              <span style="background:${C.bg};color:${C.color};border:1px solid ${C.border};padding:1px 6px;border-radius:4px;font-weight:800;">${e(C.labelAr,C.labelEn)}</span>
              <span>•</span>
              <span>${k}</span>
              <span>•</span>
              <span class="status-badge ${a(t.status||"draft")}" style="font-size:10px;padding:2px 7px;">${a(ke(t.status||"draft"))}</span>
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

          <button type="button" class="btn btn-soft btn-sm" id="modal-copy-link-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--teal, #0d6269);" title="${e(T?"نسخ رابط المستند":"نسخ رابط Google Drive",T?"Copy Document Link":"Copy Drive Link")}">
            ${d("link",14)} <span class="btn-label">${e("نسخ الرابط","Copy Link")}</span>
          </button>
          <a href="${a(u)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${e(T?"فتح المستند":"فتح في Google Drive",T?"Open Document":"Open in Drive")}">
            ${d("external",13)} <span class="btn-label">${T?e("فتح الملف","Open File"):"Google Drive"}</span>
          </a>
          <button type="button" class="btn btn-primary btn-sm" id="modal-download-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;background:var(--brand-teal, #0d6269);color:#ffffff;" title="${e("تحميل المخطط","Download")}">
            ${d("download",14)} <span class="btn-label">${e("تنزيل الملف","Download")}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="close-doc-preview-btn" style="padding:6px;min-width:44px;min-height:44px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;" aria-label="${e("إغلاق","Close")}" title="${e("إغلاق (Esc)","Close (Esc)")}">
            ${d("close",18)}
          </button>
        </div>
      </div>

      <!-- Main Viewer Viewport -->
      <div id="doc-viewer-viewport" class="touch-scroll" style="flex:1;position:relative;background:#0d1117;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <!-- Injected format viewer below -->
      </div>
    </div>
  `,W.style.display="flex",document.body.style.overflow="hidden",window.__docPreviewKeyHandler&&window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=y=>{y.key==="Escape"&&Ee()},window.addEventListener("keydown",window.__docPreviewKeyHandler),document.getElementById("modal-copy-link-btn")?.addEventListener("click",y=>{Ye(t,y.currentTarget)}),document.getElementById("modal-download-btn")?.addEventListener("click",()=>{H(t.id)}),document.getElementById("close-doc-preview-btn")?.addEventListener("click",()=>Ee(!1)),document.getElementById("close-doc-preview-btn")?.focus({preventScroll:!0}),W.onclick=y=>{y.target===W&&Ee(!1)};const _=document.getElementById("doc-viewer-viewport");if(!_)return;function Ce(){_.querySelectorAll("video, audio").forEach(y=>{try{y.pause(),y.removeAttribute("src"),y.load()}catch{}}),_.querySelectorAll("iframe, object").forEach(y=>{try{y.src="about:blank",y.data="about:blank"}catch{}}),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(y=>{try{y()}catch{}}),window.__docPreviewCleanups=[]);for(const y of Array.from(be))if(!ot(y)){try{URL.revokeObjectURL(y)}catch{}be.delete(y)}}function se(y){const s=document.getElementById("btn-engine-native"),b=document.getElementById("btn-engine-drive");s&&b&&(y==="native"?(s.style.background="var(--brand-teal, #0d6269)",s.style.color="#ffffff",b.style.background="transparent",b.style.color="var(--ink-soft, #475569)"):(b.style.background="var(--brand-teal, #0d6269)",b.style.color="#ffffff",s.style.background="transparent",s.style.color="var(--ink-soft, #475569)")),Ce(),_.innerHTML="",y==="drive"?Le():et()}function Le(){le?_.innerHTML=`
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${e("مستعرض Google Drive السحابي الرسمي","Official Google Drive Cloud Viewer")}</span>
            </div>
            <a href="${a(u)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${d("external",12)} ${e("فتح في علامة تبويب جديدة","Open in New Tab")}
            </a>
          </div>
          <iframe 
            src="${a(le)}" 
            style="flex:1;width:100%;height:100%;border:none;background:#ffffff;" 
            allow="autoplay; encrypted-media; fullscreen"
            title="Google Drive Preview"
          ></iframe>
        </div>
      `:(_.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:30px;box-sizing:border-box;">
          <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:32px 24px;max-width:480px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
            <div style="color:var(--teal, #0d6269);margin-bottom:14px;display:flex;justify-content:center;">${d("external",36)}</div>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#f8fafc;">${e("معاينة Google Drive السحابية","Google Drive Cloud Preview")}</h4>
            <p style="margin:0 0 18px;font-size:13px;color:#94a3b8;line-height:1.6;">
              ${e("هذا الملف مخزن في بيئة العمل المحلية أو كعينة هندسية، ولا يتوفر له رابط تضمين مباشر من Drive. نوصي باستخدام المستعرض المدمج فائق الدقة.","This file is hosted locally or as a demo showcase asset and does not have an active Google Drive embed link. We recommend using the high-fidelity native viewer.")}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-revert-native" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${d("eye",13)} <span>${e("العودة للمستعرض المدمج","Back to Native Viewer")}</span>
              </button>
              <a href="${a(u)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${d("external",13)} <span>${e("مجلد Google Drive","Google Drive Folder")}</span>
              </a>
            </div>
          </div>
        </div>
      `,document.getElementById("btn-revert-native")?.addEventListener("click",()=>se("native")))}function ce({title:y,subtitle:s,headerBg:b,badgeText:m,noteText:f,primaryDownloadLabel:v}){const g=Me(t.createdAt||t.created_at||t.uploadedAt),$=t.status||"draft";_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${b};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${b};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${a(m)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${a(s)} • ${a(k)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${b};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${d("download",13)} ${a(v||e("تنزيل الملف الأصلي","Download Original"))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            <div style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${r.bg};color:${r.color};border:2px solid ${r.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${a(r.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${a(y||t.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${a(f)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الإصدار","Revision")}</div><div style="font-weight:800;">${a(l)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الحجم","Size")}</div><div style="font-weight:800;">${a(k)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("التخصص","Discipline")}</div><div style="font-weight:800;">${a(e(C.labelAr,C.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الحالة","Status")}</div><div><span class="status-badge ${a($)}" style="font-size:10px;padding:2px 8px;">${a(ke($))}</span></div></div>
              ${g?`<div><div style="color:var(--muted, #64748b);font-size:11px;">${e("التاريخ","Date")}</div><div style="font-weight:700;">${a(g)}</div></div>`:""}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${d("download",14)} ${a(v||e("تنزيل الملف","Download File"))} (${a(k)})
              </button>
              ${le?`
                <button type="button" class="btn btn-soft" id="honest-card-drive-btn" style="padding:10px 18px;border-radius:8px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                  ${d("external",14)} ${e("عرض عبر Google Drive","Preview via Google Drive")}
                </button>
              `:""}
            </div>
          </div>
        </div>
      </div>
    `,document.getElementById("honest-card-header-dl")?.addEventListener("click",()=>H(t.id)),document.getElementById("honest-card-cta-dl")?.addEventListener("click",()=>H(t.id)),document.getElementById("honest-card-drive-btn")?.addEventListener("click",()=>se("drive"))}async function Ne(y,s,b=524288){const m=y.includes("/api/"),f=await fetch(y,{...m?{credentials:"include",headers:{Range:`bytes=0-${b-1}`}}:{},signal:s});if(!f.ok&&f.status!==206)throw new Error(`HTTP ${f.status}`);if(!f.body||typeof f.body.getReader!="function"){const L=await f.text();return{text:L.slice(0,b),truncated:L.length>b}}const v=f.body.getReader(),g=new TextDecoder("utf-8");let $="",i=0,x=f.status===206;try{for(;;){const{done:L,value:z}=await v.read();if(L)break;if(z&&z.byteLength){const E=b-i;if(z.byteLength>=E){$+=g.decode(z.subarray(0,E),{stream:!1}),i+=E,x=!0;try{await v.cancel()}catch{}break}i+=z.byteLength,$+=g.decode(z,{stream:!0})}}x||($+=g.decode())}finally{try{v.releaseLock()}catch{}}return{text:$,truncated:x}}function et(){const y=new AbortController;if(window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>y.abort()),c){const s=t.status||"draft",b=T?e("عينة استعراضية معتمدة","Demo Showcase Blueprint"):ke(s);_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${e("عارض مستندات PDF","PDF Document Viewer")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${a(b)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="pdf-open-newtab" style="background:#0284c7;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ↗ ${e("نافذة كاملة مستقلة","Full Window")}
            </button>
            <button type="button" class="btn btn-sm" id="pdf-download-btn" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${d("download",12)} ${e("تنزيل PDF","Download PDF")}
            </button>
          </div>
        </div>

        <div id="pdf-frame-container" style="flex:1;width:100%;height:100%;background:#525659;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <div style="color:#e2e8f0;font-size:13px;font-weight:700;padding:24px;text-align:center;">
            ${e("جارٍ تحميل مستند PDF...","Loading PDF document...")}
          </div>
        </div>
      </div>
    `;let m=T?ie(t):"";const f=()=>{if(!T){window.open(pe(t.id,"?stream=1"),"_blank","noopener,noreferrer");return}const g=m||pe(t.id,"?stream=1");g&&(g.startsWith("blob:")?window.open(g,"_blank"):window.open(g,"_blank","noopener,noreferrer"))};document.getElementById("pdf-open-newtab")?.addEventListener("click",f),document.getElementById("pdf-download-btn")?.addEventListener("click",()=>{H(t.id)});const v=g=>{const $=document.getElementById("pdf-frame-container");if(!$||!$.isConnected)return;m=g;const i="#toolbar=1&navpanes=1&scrollbar=1",x=typeof navigator<"u"&&navigator.userAgent||"",L=/iPad|iPhone|iPod|Android/i.test(x)||typeof navigator<"u"&&navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||typeof window<"u"&&window.innerWidth<=768?`
        <div style="padding:8px 12px;background:#0f172a;border-bottom:1px solid #334155;color:#cbd5e1;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0;">
          <span>${e("على أجهزة الجوال/iOS قد تعرض المعاينة المدمجة الصفحة الأولى فقط.","On iOS/mobile browsers, inline PDF preview may show page 1 only.")}</span>
          <div style="display:inline-flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-sm" id="pdf-mobile-open-btn" style="background:#0284c7;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${e("فتح PDF الكامل","Open Full PDF")}</button>
            <button type="button" class="btn btn-sm" id="pdf-mobile-dl-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${e("تنزيل","Download")}</button>
          </div>
        </div>
      `:"";$.style.flexDirection="column",$.innerHTML=`
        ${L}
        <iframe
          id="pdf-native-frame"
          src="${a(g)}${i}"
          style="flex:1;width:100%;height:100%;border:none;display:block;background:#525659;"
          title="${a(t.originalName)}"
          allow="fullscreen"
        ></iframe>
      `,document.getElementById("pdf-mobile-open-btn")?.addEventListener("click",f),document.getElementById("pdf-mobile-dl-btn")?.addEventListener("click",()=>H(t.id))};T&&m?v(m):$e(t,y.signal).then(g=>{if(!y.signal.aborted)if(g.ok&&g.blobUrl)v(g.blobUrl);else{const $=document.getElementById("pdf-frame-container");if(!$||!$.isConnected)return;$.innerHTML=`
              <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:24px;max-width:480px;">
                <p style="margin-bottom:14px;font-size:14px;color:#e2e8f0;line-height:1.6;">
                  ${e("تعذر تحميل المعاينة المدمجة لملف PDF. يمكنك تنزيله مباشرة أو فتحه عبر Google Drive.","Could not load embedded PDF preview. You can download it directly or open it via Google Drive.")}
                </p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
                  <button type="button" class="btn btn-primary" id="pdf-fallback-dl" style="padding:8px 18px;font-weight:700;">
                    ${d("download",14)} ${e("تنزيل PDF","Download PDF")}
                  </button>
                  ${le?`
                    <button type="button" class="btn btn-soft" id="pdf-fallback-drive" style="padding:8px 18px;font-weight:700;">
                      ${d("external",14)} ${e("عرض عبر Google Drive","Open in Drive")}
                    </button>
                  `:""}
                </div>
              </div>
            `,document.getElementById("pdf-fallback-dl")?.addEventListener("click",()=>H(t.id)),document.getElementById("pdf-fallback-drive")?.addEventListener("click",()=>se("drive"))}}).catch(()=>{});return}if(M){let Ie=function(){const Z=G?.clientWidth||800,B=G?.clientHeight||600,R=Math.max(160,Z*Math.max(1,s)*.65),q=Math.max(160,B*Math.max(1,s)*.65);m=Math.max(-R,Math.min(R,m)),f=Math.max(-q,Math.min(q,f))},ne=function(){Ie(),z&&(z.style.transform=`translate(${m}px, ${f}px) scale(${s}) rotate(${b}deg)`),Q&&(Q.textContent=`${Math.round(s*100)}%`)};_.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0a0e14;user-select:none;">
        <div style="position:absolute;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center;box-sizing:border-box;background:rgba(15,23,42,0.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);padding:6px 12px;border-radius:30px;display:flex;align-items:center;gap:8px;z-index:20;box-shadow:0 10px 25px rgba(0,0,0,0.5);color:#fff;font-size:12px;">
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-in" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${e("تكبير","Zoom In")}">${d("plus",14)}</button>
          <span id="img-zoom-level" style="font-weight:700;min-width:44px;text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-out" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${e("تصغير","Zoom Out")}">${d("minus",14)}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-rotate-btn" style="color:#38bdf8;padding:4px 8px;font-weight:700;" title="${e("تدوير 90 درجة","Rotate 90")}">↻ 90°</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-reset-btn" style="color:#fff;padding:4px 8px;font-weight:700;" title="${e("إعادة ضبط","Reset")}">⤢ 100%</button>
        </div>

        <div id="img-pan-viewport" style="flex:1;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;touch-action:none;">
          <div id="img-loading-state" style="color:#cbd5e1;font-size:13px;font-weight:700;">${e("جارٍ تحميل الصورة...","Loading image...")}</div>
          <img
            id="active-preview-img"
            src=""
            alt="${a(t.originalName)}"
            style="display:none;max-width:92%;max-height:88%;object-fit:contain;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,0.7);transition:transform 0.08s ease;transform-origin:center center;pointer-events:none;"
          />
        </div>
      </div>
    `;let s=1,b=0,m=0,f=0,v=!1,g=0,$=0;const i=new Map;let x=0,L=1;const z=document.getElementById("active-preview-img"),E=document.getElementById("img-loading-state"),Q=document.getElementById("img-zoom-level"),G=document.getElementById("img-pan-viewport");if($e(t,y.signal).then(Z=>{if(!(y.signal.aborted||!z||!z.isConnected))if(Z.ok&&Z.blobUrl){let B=Z.blobUrl;if(p==="svg"&&Z.blob&&Z.blob.type!=="image/svg+xml"){const R=new Blob([Z.blob],{type:"image/svg+xml"});B=URL.createObjectURL(R),Re(B)}z.src=B,z.style.display="block",E&&E.remove()}else T?(z.src=ie(t),z.style.display="block",E&&E.remove()):E&&(E.innerHTML=`
            <div style="text-align:center;padding:24px;">
              <p style="margin:0 0 12px;color:#e2e8f0;">${e("تعذر تحميل معاينة الصورة.","Could not load image preview.")}</p>
              <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${d("download",13)} ${e("تنزيل الصورة","Download Image")}</button>
            </div>
          `,document.getElementById("img-error-dl")?.addEventListener("click",()=>H(t.id)))}).catch(()=>{}),document.getElementById("img-zoom-in")?.addEventListener("click",()=>{s=Math.min(5,s+.25),ne()}),document.getElementById("img-zoom-out")?.addEventListener("click",()=>{s=Math.max(.4,s-.25),ne()}),document.getElementById("img-rotate-btn")?.addEventListener("click",()=>{b=(b+90)%360,ne()}),document.getElementById("img-reset-btn")?.addEventListener("click",()=>{s=1,b=0,m=0,f=0,ne()}),G){G.addEventListener("wheel",B=>{B.preventDefault();const R=B.deltaY<0?.15:-.15;s=Math.max(.4,Math.min(5,s+R)),ne()},{passive:!1}),G.addEventListener("pointerdown",B=>{i.set(B.pointerId,{x:B.clientX,y:B.clientY});try{G.setPointerCapture(B.pointerId)}catch{}if(i.size===2){const R=Array.from(i.values());x=Math.hypot(R[0].x-R[1].x,R[0].y-R[1].y)||1,L=s,v=!1}else i.size===1&&(v=!0,g=B.clientX-m,$=B.clientY-f,G.style.cursor="grabbing")}),G.addEventListener("pointermove",B=>{if(i.has(B.pointerId)&&i.set(B.pointerId,{x:B.clientX,y:B.clientY}),i.size===2){const R=Array.from(i.values()),q=Math.hypot(R[0].x-R[1].x,R[0].y-R[1].y);x>0&&q>0&&(s=Math.max(.4,Math.min(5,L*(q/x))),ne());return}v&&(m=B.clientX-g,f=B.clientY-$,ne())});const Z=B=>{if(i.delete(B.pointerId),i.size===1){const R=Array.from(i.values())[0];v=!0,g=R.x-m,$=R.y-f}else v=!1,x=0,G.style.cursor="grab"};G.addEventListener("pointerup",Z),G.addEventListener("pointercancel",Z),G.addEventListener("dblclick",()=>{s=s===1?2:1,m=0,f=0,ne()})}return}if(A){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#06090e;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:900;color:#8b5cf6;background:rgba(139,92,246,0.15);padding:3px 8px;border-radius:4px;">${a(r.ext)}</span>
            <span style="font-weight:700;color:#e2e8f0;">${e("مشغل الفيديو","Video Player")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#94a3b8;">${a(k)}</span>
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
              ${d("eye",13)} <span>PiP</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="video-download-btn" style="padding:4px 12px;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${d("download",13)} <span>${e("تنزيل الفيديو","Download Video")}</span>
            </button>
          </div>
        </div>

        <div id="video-player-stage" style="flex:1;position:relative;display:flex;align-items:center;justify-content:center;background:#000;overflow:hidden;">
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

        ${T?`
          <div style="padding:8px 16px;background:rgba(15,23,42,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
            <span style="font-size:11px;color:#94a3b8;white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${d("pin",12)} <span>${e("محطات الجولة:","Keyframes:")}</span></span>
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
    `;const s=document.getElementById("darc-main-video-player");if(s){const b=()=>{const m=document.getElementById("video-player-stage");!m||!m.isConnected||(m.innerHTML=`
          <div style="color:#e2e8f0;text-align:center;padding:24px;">
            <p style="margin:0 0 12px;">${e("تعذر تشغيل الفيديو داخل المستعرض.","Could not stream video in browser.")}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${d("download",13)} ${e("تنزيل الفيديو","Download Video")}</button>
          </div>
        `,document.getElementById("video-err-dl")?.addEventListener("click",()=>H(t.id)))};if(T)s.src=ie(t);else{let m=!1;s.crossOrigin="use-credentials",s.addEventListener("error",()=>{if(m||y.signal.aborted){b();return}m=!0,$e(t,y.signal).then(f=>{y.signal.aborted||!s.isConnected||(f.ok&&f.blobUrl?(s.removeAttribute("crossorigin"),s.src=f.blobUrl):b())}).catch(()=>b())}),s.src=pe(t.id,"?stream=1")}document.querySelectorAll(".video-jump-btn").forEach(m=>{m.addEventListener("click",()=>{const f=parseFloat(m.dataset.sec||"0");s.currentTime=f,s.play().catch(()=>{})})}),document.getElementById("video-playback-rate")?.addEventListener("change",m=>{s.playbackRate=parseFloat(m.target.value||"1")}),document.getElementById("video-pip-btn")?.addEventListener("click",async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():s.requestPictureInPicture&&await s.requestPictureInPicture()}catch{}})}document.getElementById("video-download-btn")?.addEventListener("click",()=>H(t.id));return}if(X){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${a(r.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${a(t.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${a(k)} • ${a(l)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${e("جارٍ تحميل الملف الصوتي...","Loading audio stream...")}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${d("download",13)} ${e("تنزيل الملف الصوتي","Download Audio")}
          </button>
        </div>
      </div>
    `,document.getElementById("audio-download-btn")?.addEventListener("click",()=>H(t.id));const s=document.getElementById("audio-player-container");if(s){const b=(m,f)=>(s.innerHTML=`<audio id="darc-main-audio-player" controls autoplay ${f?'crossorigin="use-credentials"':""} style="width:100%;" src="${a(m)}"></audio>`,document.getElementById("darc-main-audio-player"));if(T){const m=ie(t);m&&b(m,!1)}else{let m=!1;b(pe(t.id,"?stream=1"),!0)?.addEventListener("error",()=>{if(m||y.signal.aborted){s.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button.");return}m=!0,$e(t,y.signal).then(f=>{y.signal.aborted||!s.isConnected||(f.ok&&f.blobUrl?b(f.blobUrl,!1):s.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))}).catch(()=>{s.isConnected&&(s.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))})})}}return}if(P){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:#0f766e;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="background:#ffffff;color:#0f766e;padding:4px 8px;border-radius:6px;font-weight:900;font-size:12px;">CSV</span>
            <span style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a(t.originalName)}</span>
          </div>
          <button type="button" class="btn btn-sm" id="csv-download-btn" style="background:#ffffff;color:#0f766e;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
            ${d("download",13)} ${e("تنزيل CSV","Download CSV")}
          </button>
        </div>
        <div id="csv-viewer-body" style="flex:1;overflow:auto;padding:16px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${e("جارٍ قراءة بيانات الجدول...","Loading CSV table...")}</div>
        </div>
      </div>
    `,document.getElementById("csv-download-btn")?.addEventListener("click",()=>H(t.id));const s=b=>{const m=[];let f=[],v="",g=!1;for(let $=0;$<b.length;$++){const i=b[$],x=b[$+1];g?i==='"'&&x==='"'?(v+='"',$++):i==='"'?g=!1:v+=i:i==='"'?g=!0:i===","?(f.push(v),v=""):i==="\r"&&x===`
`?(f.push(v),m.push(f),f=[],v="",$++):i===`
`||i==="\r"?(f.push(v),m.push(f),f=[],v=""):v+=i}return(v.length||f.length)&&(f.push(v),m.push(f)),m.filter($=>$.some(i=>i.trim()!==""))};Ne(ie(t),y.signal,524288).then(({text:b,truncated:m})=>{const f=document.getElementById("csv-viewer-body");if(y.signal.aborted||!f||!f.isConnected)return;const v=s(b),g=v.length>500,$=v.slice(0,500),i=m||g;if(!$.length){f.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("ملف CSV فارغ.","CSV file is empty.")}</div>`;return}const x=$[0],L=$.slice(1);f.innerHTML=`
          ${i?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${e("يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.","Showing first 512 KB / 500 rows for performance.")}</div>`:""}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${x.map(z=>`<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${a(z)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${L.map(z=>`
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${x.map((E,Q)=>`<td style="padding:8px 12px;">${a(z[Q]??"")}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}).catch(()=>{const b=document.getElementById("csv-viewer-body");b&&b.isConnected&&(b.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("تعذر قراءة ملف CSV. استخدم زر التنزيل.","Could not load CSV data. Use the Download button.")}</div>`)});return}if(N){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);padding:10px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="background:${r.bg};color:${r.color};border:1px solid ${r.border};padding:2px 8px;border-radius:6px;font-weight:800;font-size:11px;flex-shrink:0;">${a(r.ext)}</span>
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${a(t.originalName)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="text-copy-btn" disabled>${d("copy",13)} ${e("نسخ المحتوى","Copy Text")}</button>
            <button type="button" class="btn btn-primary btn-sm" id="text-download-btn">${d("download",13)} ${e("تنزيل","Download")}</button>
          </div>
        </div>
        <div id="text-viewer-body" style="flex:1;overflow:auto;padding:18px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${e("جارٍ تحميل محتوى الملف...","Loading file content...")}</div>
        </div>
      </div>
    `,document.getElementById("text-download-btn")?.addEventListener("click",()=>H(t.id)),Ne(ie(t),y.signal,524288).then(({text:s,truncated:b})=>{const m=document.getElementById("text-viewer-body");if(y.signal.aborted||!m||!m.isConnected)return;let f=s;if(p==="json"&&!b)try{f=JSON.stringify(JSON.parse(f),null,2)}catch{}const v=["json","xml","yaml","yml"].includes(p)?"ltr":"auto";m.innerHTML=`
          ${b?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${e("تم اقتطاع العرض عند 512 كيلوبايت للأداء.","Preview truncated at 512 KB for performance.")}</div>`:""}
          <pre dir="${v}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${a(f)}</pre>
        `;const g=document.getElementById("text-copy-btn");g&&(g.disabled=!1,g.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(f),de(e("تم نسخ محتوى الملف.","Copied text to clipboard."))}catch{}}))}).catch(()=>{const s=document.getElementById("text-viewer-body");s&&s.isConnected&&(s.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("تعذر قراءة محتوى الملف. استخدم زر التنزيل.","Could not load text content. Use the Download button.")}</div>`)});return}if(I||n){if(!T&&(p!=="dxf"||(t.size||0)>15728640)){ce({title:t.originalName,subtitle:n?e("نموذج BIM هندسي","BIM Engineering Model"):e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:r.ext,noteText:p==="dxf"?e("حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.","This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive."):e("ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.","Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive."),primaryDownloadLabel:e("تنزيل ملف CAD / BIM","Download CAD / BIM")});return}let s=null;const b=ie(t),m={WALLS:"#4ade80",COLUMNS:"#f87171",AXES:"#38bdf8",DIMS:"#f472b6",DOORS:"#facc15",WINDOWS:"#60a5fa"},f=`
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
    `;_.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0c1015;user-select:none;">
        <!-- CAD Inspection Top Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(16,20,24,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:20;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 200px;">
            <span style="font-weight:900;color:#0284c7;background:rgba(2,132,199,0.15);padding:3px 8px;border-radius:4px;display:inline-flex;align-items:center;gap:4px;flex-shrink:0;">
              ${d("compass",13)} <span>CAD 2D</span>
            </span>
            <span style="font-weight:700;color:#f8fafc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(t.originalName)}">${a(t.originalName)}</span>
            <span style="color:#64748b;flex-shrink:0;">•</span>
            <span id="cad-coords" style="font-family:monospace;color:#38bdf8;font-size:11px;flex-shrink:0;">X: 0.00m | Y: 0.00m</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="cad-zoom-in" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${d("plus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-zoom-out" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${d("minus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-reset" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;">⤢ 100%</button>
            <button type="button" class="btn btn-sm" id="cad-download-btn" style="background:#0284c7;border:none;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${d("download",13)} <span>${e("تنزيل DWG / DXF","Download CAD")}</span>
            </button>
          </div>
        </div>

        <!-- Layer Toggles Bar -->
        <div class="cad-layer-bar touch-scroll" style="padding:6px 16px;background:rgba(12,16,21,0.9);border-bottom:1px solid #1e293b;display:flex;align-items:center;gap:12px;font-size:11px;color:#94a3b8;overflow-x:auto;">
          <span style="font-weight:700;color:#cbd5e1;">${e("الطبقات:","Layers:")}</span>
          ${f}
        </div>

        <!-- Interactive 2D Vector CAD Canvas -->
        <div id="cad-canvas-box" style="flex:1;width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;touch-action:none;">
          <canvas id="cad-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      </div>
    `;const v=document.getElementById("cad-canvas"),g=document.getElementById("cad-canvas-box"),$=document.getElementById("cad-coords");if(v&&g){let R=function(){const D=Math.min(window.devicePixelRatio||1,2);v.width=g.clientWidth*D,v.height=g.clientHeight*D,q()},q=function(){if(!i||!v.isConnected)return;const D=Math.min(window.devicePixelRatio||1,2),U=v.width/D,ae=v.height/D;i.save(),i.scale(D,D),i.clearRect(0,0,U,ae),i.fillStyle="#0b1016",i.fillRect(0,0,U,ae),i.translate(U/2+L,ae/2+z),i.scale(x,x),i.lineWidth=1/x,i.strokeStyle="rgba(255, 255, 255, 0.04)";for(let w=-400;w<=400;w+=20)i.beginPath(),i.moveTo(w,-300),i.lineTo(w,300),i.stroke();for(let w=-300;w<=300;w+=20)i.beginPath(),i.moveTo(-400,w),i.lineTo(400,w),i.stroke();i.strokeStyle="rgba(2, 132, 199, 0.12)";for(let w=-400;w<=400;w+=100)i.beginPath(),i.moveTo(w,-300),i.lineTo(w,300),i.stroke();for(let w=-300;w<=300;w+=100)i.beginPath(),i.moveTo(-400,w),i.lineTo(400,w),i.stroke();if(s&&s.entities&&s.entities.length>0){const w=new Set;_.querySelectorAll(".cad-layer-chk:checked").forEach(S=>w.add(S.dataset.cadLayer)),s.entities.forEach(S=>{if(!w.has(S.layer))return;const fe=m[(S.layer||"").toUpperCase()]||"#38bdf8";if(S.type==="LINE"&&Number.isFinite(S.x1)&&Number.isFinite(S.y1)&&Number.isFinite(S.x2)&&Number.isFinite(S.y2))i.beginPath(),i.moveTo(S.x1*20,-S.y1*20),i.lineTo(S.x2*20,-S.y2*20),i.strokeStyle=fe,i.lineWidth=Math.max(1,2.5/x),i.stroke();else if(S.type==="POINT"&&Number.isFinite(S.x1)&&Number.isFinite(S.y1)){i.fillStyle=fe,i.strokeStyle="#ffffff",i.lineWidth=1/x;const ee=Math.max(6,12/x);i.fillRect(S.x1*20-ee/2,-S.y1*20-ee/2,ee,ee),i.strokeRect(S.x1*20-ee/2,-S.y1*20-ee/2,ee,ee)}else if(S.type==="CIRCLE"&&Number.isFinite(S.x1)&&Number.isFinite(S.y1)){const ee=Math.max(1,(Number.isFinite(S.radius)&&S.radius>0?S.radius:1)*20);i.beginPath(),i.arc(S.x1*20,-S.y1*20,ee,0,Math.PI*2),i.strokeStyle=fe,i.lineWidth=Math.max(1,2/x),i.stroke()}}),i.restore();return}if(!T){i.restore();return}const J=[{label:"1",x:-240},{label:"2",x:-120},{label:"3",x:0},{label:"4",x:120},{label:"5",x:240}],re=[{label:"A",y:-160},{label:"B",y:-60},{label:"C",y:60},{label:"D",y:160}];if(Ie?.checked&&(i.strokeStyle="rgba(56, 189, 248, 0.55)",i.setLineDash([8/x,4/x,2/x,4/x]),i.lineWidth=1.2/x,J.forEach(w=>{i.beginPath(),i.moveTo(w.x,-210),i.lineTo(w.x,210),i.stroke(),i.setLineDash([]),i.fillStyle="#0284c7",i.beginPath(),i.arc(w.x,-225,12,0,Math.PI*2),i.arc(w.x,225,12,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(w.label,w.x,-225),i.fillText(w.label,w.x,225),i.setLineDash([8/x,4/x,2/x,4/x])}),re.forEach(w=>{i.beginPath(),i.moveTo(-290,w.y),i.lineTo(290,w.y),i.stroke(),i.setLineDash([]),i.fillStyle="#0284c7",i.beginPath(),i.arc(-305,w.y,12,0,Math.PI*2),i.arc(305,w.y,12,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(w.label,-305,w.y),i.fillText(w.label,305,w.y),i.setLineDash([8/x,4/x,2/x,4/x])}),i.setLineDash([])),Z?.checked&&(i.strokeStyle="#facc15",i.lineWidth=2.5/x,i.strokeRect(-240,-160,480,320),i.strokeRect(-120,-160,240,100),i.strokeRect(-240,60,240,100),i.strokeStyle="#38bdf8",i.strokeRect(120,60,140,100)),ne?.checked&&(i.fillStyle="#4ade80",i.strokeStyle="#ffffff",i.lineWidth=1/x,J.forEach(w=>{re.forEach(S=>{i.fillRect(w.x-9,S.y-9,18,18),i.strokeRect(w.x-9,S.y-9,18,18),i.beginPath(),i.moveTo(w.x-9,S.y-9),i.lineTo(w.x+9,S.y+9),i.stroke()})})),B?.checked){i.strokeStyle="#f472b6",i.fillStyle="#f472b6",i.lineWidth=1.2/x,i.font="bold 10px monospace",i.textAlign="center";for(let w=0;w<J.length-1;w++){const S=J[w].x,fe=J[w+1].x,ee=(S+fe)/2;i.beginPath(),i.moveTo(S,-190),i.lineTo(fe,-190),i.stroke(),i.fillText("6.00m",ee,-196)}}i.restore()};const i=v.getContext("2d");let x=1,L=0,z=0,E=!1,Q=0,G=0;const Ie=document.getElementById("layer-axes"),ne=document.getElementById("layer-columns"),Z=document.getElementById("layer-walls"),B=document.getElementById("layer-dims");b&&typeof window<"u"&&window.fetch&&fetch(b,{...b.includes("/api/")?{credentials:"include"}:{},signal:y.signal}).then(D=>D.ok?D.text():"").then(D=>{if(!(y.signal.aborted||!v.isConnected)){if(D&&!D.startsWith("AutoCAD Binary DXF")&&(D.includes("SECTION")||D.includes("ENTITIES"))){const U=Ze(D);if(U&&U.entities&&U.entities.length>0){s=U;const ae=_.querySelector(".cad-layer-bar");ae&&(ae.innerHTML=`<span style="font-weight:700;color:#cbd5e1;">${e("الطبقات:","Layers:")}</span>`+U.layers.map((J,re)=>`
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${m[J.toUpperCase()]||`hsl(${re*75%360}, 85%, 65%)`};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${a(J)}" checked style="cursor:pointer;" /> ${a(J)}
                        </label>
                      `).join(""),ae.querySelectorAll(".cad-layer-chk").forEach(J=>J.addEventListener("change",q))),q();return}}T||ce({title:t.originalName,subtitle:e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:r.ext,noteText:e("تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.","This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive."),primaryDownloadLabel:e("تنزيل ملف CAD","Download CAD")})}}).catch(()=>{!y.signal.aborted&&!T&&ce({title:t.originalName,subtitle:e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:r.ext,noteText:e("تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.","Could not fetch DXF data for inline preview. You can download the file directly."),primaryDownloadLabel:e("تنزيل ملف CAD","Download CAD")})});const tt=setTimeout(R,50);window.addEventListener("resize",R),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>{clearTimeout(tt),window.removeEventListener("resize",R)}),_.querySelectorAll(".cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims").forEach(D=>{D?.addEventListener("change",q)});const oe=new Map;let we=0,Ue=1;document.getElementById("cad-zoom-in")?.addEventListener("click",()=>{x=Math.min(4,x*1.25),q()}),document.getElementById("cad-zoom-out")?.addEventListener("click",()=>{x=Math.max(.3,x*.8),q()}),document.getElementById("cad-reset")?.addEventListener("click",()=>{x=1,L=0,z=0,q()}),g.addEventListener("wheel",D=>{D.preventDefault();const U=D.deltaY<0?1.15:.87;x=Math.max(.3,Math.min(4,x*U)),q()},{passive:!1}),g.addEventListener("pointerdown",D=>{oe.set(D.pointerId,{x:D.clientX,y:D.clientY});try{g.setPointerCapture(D.pointerId)}catch{}if(oe.size===2){const U=Array.from(oe.values());we=Math.hypot(U[0].x-U[1].x,U[0].y-U[1].y)||1,Ue=x,E=!1}else E=!0,Q=D.clientX-L,G=D.clientY-z,g.style.cursor="grabbing"}),g.addEventListener("pointermove",D=>{oe.has(D.pointerId)&&oe.set(D.pointerId,{x:D.clientX,y:D.clientY});const U=g.getBoundingClientRect(),ae=((D.clientX-U.left-U.width/2-L)/x/20).toFixed(2),J=((D.clientY-U.top-U.height/2-z)/x/20).toFixed(2);if($&&($.textContent=`X: ${ae}m | Y: ${J}m`),oe.size===2){const re=Array.from(oe.values()),w=Math.hypot(re[0].x-re[1].x,re[0].y-re[1].y);we>0&&w>0&&(x=Math.max(.3,Math.min(4,Ue*(w/we))),q());return}E&&(L=D.clientX-Q,z=D.clientY-G,q())});const He=D=>{oe.delete(D.pointerId),oe.size<2&&(we=0),E=!1,g.style.cursor="crosshair"};g.addEventListener("pointerup",He),g.addEventListener("pointercancel",He)}document.getElementById("cad-download-btn")?.addEventListener("click",()=>H(t.id));return}if(V){let f=function(){const v=s[b],g=m.toLowerCase().trim(),$=v.rows.filter(E=>g?E.code.toLowerCase().includes(g)||E.desc.toLowerCase().includes(g)||E.unit.toLowerCase().includes(g):!0),i=$.reduce((E,Q)=>E+Q.total,0),x=document.getElementById("excel-interactive-table-body"),L=document.getElementById("excel-sheet-subtotal"),z=document.getElementById("excel-filtered-count");z&&(z.textContent=`${$.length} ${e("بند","items")}`),L&&(L.textContent=`${i.toLocaleString()} ${e("ر.س","SAR")}`),x&&(x.innerHTML=$.map(E=>`
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${a(E.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${a(E.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${a(E.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${E.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${E.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${E.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${d("check",11)} ${e("معتمد","Approved")}</span>
            </td>
          </tr>
        `).join(""))};if(!T){ce({title:t.originalName,subtitle:e("جدول بيانات Microsoft Excel","Microsoft Excel Spreadsheet"),headerBg:"#107c41",badgeText:"XLSX",noteText:e("ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.","Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked."),primaryDownloadLabel:e("تنزيل ملف Excel","Download Spreadsheet")});return}const s=[{id:"structural",title:e("أعمال الهيكل الإنشائي والعظم","Structural & Concrete Works"),rows:[{code:"01.01",desc:e("حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس","Excavation & site prep to foundation depth"),unit:"م3",qty:1200,rate:45,total:54e3,status:"approved"},{code:"01.02",desc:e("خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد","Plain blinding concrete C20 (100mm) under footings"),unit:"م3",qty:180,rate:280,total:50400,status:"approved"},{code:"01.03",desc:e("خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات","Reinforced concrete C35 SRC for footings and column necks"),unit:"م3",qty:420,rate:390,total:163800,status:"approved"},{code:"01.04",desc:e("حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)","Deformed high-strength rebar Grade 60 (ASTM A615)"),unit:"طن",qty:48,rate:3250,total:156e3,status:"approved"},{code:"01.05",desc:e("خرسانة مسلحة للأعمدة والجدران الاستنادية C40","Reinforced concrete C40 for columns and retaining walls"),unit:"م3",qty:260,rate:420,total:109200,status:"approved"},{code:"01.06",desc:e("عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم","Waterproofing bituminous primer + 4mm modified bitumen membrane"),unit:"م2",qty:850,rate:65,total:55250,status:"approved"},{code:"01.07",desc:e("أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة","Hollow-block and flat slab concrete with drop beams"),unit:"م3",qty:520,rate:410,total:213200,status:"approved"}]},{id:"finishes",title:e("التشطيبات المعمارية الفاخرة","Architectural Finishes"),rows:[{code:"02.01",desc:e("تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية","Italian Travertine stone cladding for exterior facades"),unit:"م2",qty:640,rate:480,total:307200,status:"approved"},{code:"02.02",desc:e("واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco","Double-glazed thermally broken curtain walls (Schüco profile)"),unit:"م2",qty:220,rate:1150,total:253e3,status:"approved"},{code:"02.03",desc:e("أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية","Statuario Italian marble flooring for main majlis & halls"),unit:"م2",qty:380,rate:620,total:235600,status:"approved"},{code:"02.04",desc:e("أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية","Moisture-resistant gypsum ceilings with magnetic track lighting"),unit:"م2",qty:580,rate:195,total:113100,status:"approved"},{code:"02.05",desc:e("أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية","Natural walnut flush doors (3.2m height) with concealed hinges"),unit:"عدد",qty:18,rate:4800,total:86400,status:"approved"},{code:"02.06",desc:e("دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات","Luxury decorative microcement internal wall finishes"),unit:"م2",qty:1200,rate:85,total:102e3,status:"approved"}]},{id:"mep",title:e("الأنظمة الكهروميكانيكية والتكييف","MEP & HVAC Systems"),rows:[{code:"03.01",desc:e("نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي","Inverter VRF central concealed AC system with smart zone thermostats"),unit:"نظام",qty:1,rate:28e4,total:28e4,status:"approved"},{code:"03.02",desc:e("شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت","Acoustic PPR plumbing & drainage networks with booster pumps"),unit:"مقطوعية",qty:1,rate:95e3,total:95e3,status:"approved"},{code:"03.03",desc:e("نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX","KNX Smart Home automation for lighting, climate and shading"),unit:"نظام",qty:1,rate:145e3,total:145e3,status:"approved"},{code:"03.04",desc:e("لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك","Schneider Electric main electrical distribution boards & RCBOs"),unit:"لوحة",qty:6,rate:14e3,total:84e3,status:"approved"},{code:"03.05",desc:e("أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة","Advanced addressable fire alarm, smoke detectors & clean agent extinguishers"),unit:"نظام",qty:1,rate:48e3,total:48e3,status:"approved"}]}];let b=0,m="";_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <!-- Excel Green Header -->
        <div style="background:#107c41;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 8px rgba(16,124,65,0.25);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#107c41;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">X</div>
            <div>
              <div style="font-weight:800;font-size:14px;letter-spacing:-0.2px;">${a(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Excel Spreadsheet • ${e("جداول حساب الكميات والمقايسة المعتمدة","Approved Bill of Quantities")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="excel-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${d("printer",13)} ${e("طباعة المقايسة","Print BOQ")}
            </button>
            <button type="button" class="btn btn-sm" id="excel-direct-download" style="background:#ffffff;color:#107c41;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${d("download",13)} ${e("تنزيل ملف XLSX الأصلي","Download XLSX")}
            </button>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;">
          <!-- Sheet Tabs -->
          <div style="display:flex;align-items:center;gap:6px;overflow-x:auto;" class="touch-scroll">
            ${s.map((v,g)=>`
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${g}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${g===0?"#107c41":"var(--line, #e2e8f0)"};background:${g===0?"#107c41":"var(--surface, #ffffff)"};color:${g===0?"#ffffff":"var(--ink, #0f172a)"};white-space:nowrap;transition:all 0.15s ease;">
                ${a(v.title)}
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
    `,f(),document.querySelectorAll(".excel-sheet-tab-btn").forEach(v=>{v.addEventListener("click",()=>{b=parseInt(v.dataset.sheetIdx,10)||0,document.querySelectorAll(".excel-sheet-tab-btn").forEach((g,$)=>{$===b?(g.style.background="#107c41",g.style.borderColor="#107c41",g.style.color="#ffffff"):(g.style.background="var(--surface, #ffffff)",g.style.borderColor="var(--line, #e2e8f0)",g.style.color="var(--ink, #0f172a)")}),f()})}),document.getElementById("excel-live-search")?.addEventListener("input",v=>{m=v.target.value||"",f()}),document.getElementById("excel-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("excel-direct-download")?.addEventListener("click",()=>H(t.id));return}if(F){if(!T){ce({title:t.originalName,subtitle:e("مستند Microsoft Word","Microsoft Word Document"),headerBg:"#2b579a",badgeText:"DOCX",noteText:e("مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.","Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text."),primaryDownloadLabel:e("تنزيل مستند Word","Download Word File")});return}_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#1e242c;overflow:hidden;">
        <!-- Word Header -->
        <div style="background:#2b579a;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(43,87,154,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#2b579a;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">W</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${a(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Word Document • ${e("دفاتر الشروط والمواصفات الفنية المعتمدة","Approved Technical Specifications Document")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="word-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${d("printer",13)} ${e("طباعة الوثيقة","Print Specs")}
            </button>
            <button type="button" class="btn btn-sm" id="word-download-btn" style="background:#ffffff;color:#2b579a;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${d("download",13)} ${e("تنزيل DOCX الأصلي","Download DOCX")}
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
                <div><span class="status-badge approved" style="font-size:10px;display:inline-flex;align-items:center;gap:4px;margin-top:4px;">${d("check",11)} ${e("معتمد للتنفيذ","Approved for Construction")}</span></div>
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
    `,document.getElementById("word-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("word-download-btn")?.addEventListener("click",()=>H(t.id));return}if(K){let m=function(){const x=s[b],L=document.getElementById("ppt-slide-canvas-viewport"),z=document.getElementById("ppt-slide-counter"),E=document.getElementById("ppt-slide-dots-container");z&&(z.textContent=`${e("شريحة","Slide")} ${b+1} / ${s.length}`),E&&(E.innerHTML=s.map((Q,G)=>`
          <button type="button" class="ppt-dot" data-dot-idx="${G}" style="width:${G===b?"24px":"8px"};height:8px;border-radius:4px;border:none;background:${G===b?"#d24726":"rgba(255,255,255,0.3)"};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${e("انتقال للشريحة","Go to slide")} ${G+1}"></button>
        `).join(""),E.querySelectorAll(".ppt-dot").forEach(Q=>{Q.addEventListener("click",()=>{b=parseInt(Q.dataset.dotIdx,10)||0,m()})})),L&&(L.style.backgroundColor=x.theme,L.innerHTML=x.html,document.getElementById("ppt-slide-download-btn")?.addEventListener("click",()=>H(t.id)))};if(!T){ce({title:t.originalName,subtitle:e("عرض تقديمي PowerPoint","Microsoft PowerPoint Presentation"),headerBg:"#d24726",badgeText:"PPTX",noteText:e("العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.","Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview."),primaryDownloadLabel:e("تنزيل العرض التقديمي","Download Presentation")});return}const s=[{number:1,title:e("فلسفة التصميم والمفهوم المعماري","Design Philosophy & Architectural Concept"),subtitle:e("فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase","Palm Villa Luxury Residence — Concept Deliverables"),theme:"#090d13",accent:"#d24726",html:`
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
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${d("pin",12)} ${e("الرياض / نخلة جميرا","Riyadh / Palm Jumeirah")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${d("compass",12)} ${e("المساحة المبنية: 1,450 م2","BUA: 1,450 sqm")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${d("building",12)} ${e("الإصدار: Rev 03","Revision: Rev 03")}</span>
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
                <div style="background:rgba(2,132,199,0.1);border-inline-start:3px solid #0284c7;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-info">${d("zap",14)}</span> ${e("توفير سنوي مقدر بنسبة 32% في استهلاك طاقة التكييف.","32% estimated annual HVAC cooling load reduction.")}</div>
                <div style="background:rgba(16,185,129,0.1);border-inline-start:3px solid #10b981;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-success">${d("leaf",14)}</span> ${e("استغلال الإضاءة الطبيعية لتقليل الاعتماد على الإنارة الاصطناعية النهارية.","Optimal daylight autonomy across all active family spaces.")}</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px dashed #334155;border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#f59e0b;display:flex;justify-content:center;">${d("sun",44)}</div>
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
              <div style="margin-bottom:12px;color:#10b981;display:flex;justify-content:center;">${d("building",44)}</div>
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
              <div style="margin-bottom:12px;color:#8b5cf6;display:flex;justify-content:center;">${d("construction",44)}</div>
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
                ${d("download",14)} ${e("تنزيل العرض التقديمي الكامل (PPTX)","Download Complete Presentation (PPTX)")}
              </button>
            </div>
          </div>
        `}];let b=0;_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d13;color:#f0f6fc;overflow:hidden;user-select:none;">
        <!-- PPT Header -->
        <div style="background:#d24726;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(210,71,38,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d24726;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">P</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${a(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft PowerPoint Presentation • ${e("عرض المفهوم المعماري الأولي","Concept Design Presentation Deck")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${e("شريحة","Slide")} 1 / ${s.length}</span>
            <button type="button" class="btn btn-sm" id="ppt-download-btn" style="background:#ffffff;color:#d24726;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${d("download",13)} ${e("تنزيل PPTX الأصلي","Download PPTX")}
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
            ${j.lang==="ar"?"›":"‹"}
          </button>
          <button type="button" id="ppt-next-btn" style="position:absolute;inset-inline-end:14px;top:50%;transform:translateY(-50%);width:48px;height:48px;border-radius:50%;background:rgba(15,23,42,0.8);border:1px solid rgba(255,255,255,0.2);color:#ffffff;font-size:22px;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:10;box-shadow:0 8px 24px rgba(0,0,0,0.5);transition:all 0.15s ease;" title="${e("الشريحة التالية","Next Slide")}">
            ${j.lang==="ar"?"‹":"›"}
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
    `,m();const f=()=>{b=(b+1)%s.length,m()},v=()=>{b=(b-1+s.length)%s.length,m()};document.getElementById("ppt-next-btn")?.addEventListener("click",f),document.getElementById("ppt-prev-btn")?.addEventListener("click",v);const g=()=>j.lang==="ar"||typeof document<"u"&&document.documentElement?.dir==="rtl",$=x=>{const L=g();x.key==="ArrowRight"?L?v():f():x.key==="ArrowLeft"?L?f():v():x.key==="ArrowDown"?f():x.key==="ArrowUp"&&v()};window.addEventListener("keydown",$),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>window.removeEventListener("keydown",$));const i=document.getElementById("ppt-touch-wrapper");if(i){let x=0;i.addEventListener("touchstart",L=>{x=L.changedTouches[0].screenX},{passive:!0}),i.addEventListener("touchend",L=>{const z=L.changedTouches[0].screenX-x;if(Math.abs(z)>40){const E=g();z<0?E?v():f():E?f():v()}},{passive:!0})}document.getElementById("ppt-download-btn")?.addEventListener("click",()=>H(t.id));return}if(te){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink);overflow:hidden;">
        <!-- Zip Header -->
        <div style="background:#d97706;color:#ffffff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d97706;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">${d("package",18)}</div>
            <div>
              <div style="font-weight:800;font-size:15px;">${a(t.originalName)}</div>
              <div style="font-size:12px;opacity:0.9;">Archive Deliverable Package • ${k}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="zip-download-btn" style="background:#ffffff;color:#d97706;border:none;padding:6px 16px;border-radius:6px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${d("download",13)} ${e("تنزيل كامل الحزمة المضغوطة","Download Full Archive")}
          </button>
        </div>

        <!-- Archive Workspace Viewport -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;">
          <div style="max-width:540px;">
            <div style="margin-bottom:16px;color:#d97706;display:flex;justify-content:center;">${d("package",48)}</div>
            <h3 style="color:var(--ink);font-size:18px;font-weight:800;margin:0 0 8px 0;">${a(t.originalName)}</h3>
            <p style="color:var(--ink-soft);font-size:13px;line-height:1.6;margin:0 0 24px 0;">
              ${e("ملف أرشيف مضغوط حقيقي معتمد. يحتوي على كامل مخرجات المشروع الهندسية جاهزة للتنزيل وفك الضغط.","Authentic archive deliverable. Ready for direct binary download and local extraction.")}
            </p>
            <button type="button" class="btn btn-primary" id="zip-cta-download" style="padding:10px 22px;border-radius:8px;font-weight:800;background:#d97706;color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              ${d("download",14)} ${e("تنزيل الحزمة المضغوطة الآن","Download Archive Now")} (${k})
            </button>
          </div>
        </div>
      </div>
    `,document.getElementById("zip-download-btn")?.addEventListener("click",()=>H(t.id)),document.getElementById("zip-cta-download")?.addEventListener("click",()=>H(t.id));return}_.innerHTML=`
    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;background:var(--surface, #ffffff);">
      <div style="width:80px;height:80px;border-radius:20px;background:${r.bg};color:${r.color};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;margin-bottom:20px;border:2px solid ${r.border};">
        ${r.ext}
      </div>
      <h2 style="font-size:22px;font-weight:900;margin:0 0 8px 0;color:var(--ink);">${a(t.originalName)}</h2>
      <p style="color:var(--ink-soft);font-size:14px;max-width:480px;line-height:1.6;margin:0 0 24px 0;">
        ${e("هذا المستند المعماري جاهز للتنزيل المباشر أو الفتح عبر التطبيق الهندسي المختص.","This architectural document is ready for direct download or local desktop review.")}
      </p>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn btn-primary" id="fallback-download-btn" style="padding:10px 24px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
          ${d("download",14)} ${e("تنزيل الملف الآن","Download File")} (${k})
        </button>
      </div>
    </div>
  `,document.getElementById("fallback-download-btn")?.addEventListener("click",()=>H(t.id))}document.getElementById("btn-engine-native")?.addEventListener("click",()=>se("native")),document.getElementById("btn-engine-drive")?.addEventListener("click",()=>se("drive")),se("native")}var gt=Ve({openUploadDrawingModal:()=>pt,renderDocStatusControl:()=>je,renderDocuments:()=>lt,renderSupersededNotice:()=>Fe});function lt(){const o=j.data?.documents||[],t=j.data?.projects||[],p=j.data?.tasks||[],r=(j.searches?.documents||"").trim().toLowerCase(),l=j.docProjectFilter||"all",h=j.docDisciplineFilter||"all",C=j.docStatusFilter||"all",k=j.docSortOrder||"newest",c=j.docViewMode||"grid",I=j.data?.user?.id,n=Pe(),P=n||Y("approve_tasks")||Y("review_tasks")||Y("edit_tasks"),V=Y("upload_documents")||n,F=new Map(t.map(u=>[u.id,u]));new Map(p.map(u=>[u.id,u])),new Map(o.map(u=>[u.id,u]));const K=new Set(p.filter(u=>!u.deletedAt&&!u.deleted_at).map(u=>u.id)),te=new Set(t.filter(u=>!u.deletedAt&&!u.deleted_at).map(u=>u.id)),M=o.filter(u=>{if(u.deletedAt||u.deleted_at||u.projectId&&!te.has(u.projectId)||!u.projectId&&u.taskId&&!K.has(u.taskId)||l!=="all"&&u.projectId!==l||h!=="all"&&Se(u)!==h||C!=="all"&&(u.status||"draft")!==C)return!1;if(r){const O=ge(r),le=ge(u.originalName||u.name||""),W=F.get(u.projectId),_=ge(W?.code||""),Ce=ge(e(W?.nameAr,W?.nameEn||"")),se=ge(ze(u.originalName)||""),Le=(ye(u.originalName,u.mimeType).ext||"").toLowerCase();if(!(le.includes(O)||_.includes(O)||Ce.includes(O)||se.includes(O)||Le.includes(O)))return!1}return!0});M.sort((u,O)=>k==="oldest"?new Date(u.createdAt||0)-new Date(O.createdAt||0):k==="name"?(u.originalName||"").localeCompare(O.originalName||""):k==="size"?(O.size||0)-(u.size||0):new Date(O.createdAt||0)-new Date(u.createdAt||0));const A=M.reduce((u,O)=>u+(O.size||0),0),X=A>1073741824?(A/1073741824).toFixed(1)+" GB":A>1048576?(A/1048576).toFixed(1)+" MB":Math.round(A/1024)+" KB",N=M.filter(u=>u.status==="approved").length,T=M.filter(u=>(u.status||"draft")==="review").length;return`
    <!-- Header -->
    <div class="page-head">
      <div>
        <p class="eyebrow">${e("مركز المخرجات والمخططات الهندسية","DELIVERABLES & BLUEPRINTS CENTER")}</p>
        <h1>${Ae("documents")}</h1>
        <p>${e("إدارة وتحميل ومعاينة المخططات المعمارية والإنشائية، ومتابعة إصدارات المخرجات (V1, V2, V3) واعتماداتها.","Manage, upload, and preview architectural drawings, track revisions (V1, V2, V3), and engineering approvals.")}</p>
      </div>
      <div class="page-actions">
        ${V?`
          <button class="btn btn-primary" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:7px;">
            ${d("upload",15)}
            <span>${e("رفع مخطط / ملف جديد","Upload Drawing / File")}</span>
          </button>
        `:""}
        <button class="btn btn-soft btn-sm" data-action="go-to-trash" style="display:inline-flex;align-items:center;gap:6px;" title="${e("الانتقال لسلة المحذوفات لاستعراض واستعادة الملفات والمشاريع المحذوفة","Go to trash bin to review and restore deleted files and projects")}">
          ${d("trash",15)}
          <span>${e("سلة المهملات","Trash")}</span>
        </button>
        <span class="mini-badge badge-pulse" style="padding:6px 12px;font-weight:700;font-size:12px;display:inline-flex;align-items:center;gap:6px;">
          <span>${M.length} ${e("مخرج","files")}</span>
          <span style="opacity:0.6;">•</span>
          <span>${X}</span>
        </span>
      </div>
    </div>

    <!-- Quick Stats Metric Pills -->
    <div class="documents-stats-strip" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--teal);"></span>
        <span>${e("معتمد للتنفيذ:","Approved:")} <strong>${N}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber);"></span>
        <span>${e("قيد المراجعة الفنية:","Under Review:")} <strong>${T}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        ${d("folder",12)}
        <span>${e("المشاريع النشطة:","Active Projects:")} <strong>${t.filter(u=>!u.deletedAt&&!u.deleted_at).length}</strong></span>
      </div>
    </div>

    <!-- Unified Responsive View Toolbar -->
    <div class="view-toolbar documents-toolbar" style="gap:10px;flex-wrap:wrap;align-items:center;">
      <div class="view-toolbar-start documents-toolbar-start" style="flex:1 1 auto;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        
        <!-- 0ms Instant In-Place Search Box -->
        <div class="search-box documents-search-box" style="min-width:240px;flex:1 1 260px;">
          ${d("search",15)}
          <input 
            type="search" 
            placeholder="${e("بحث برقم المخطط أو الاسم أو الامتداد (DWG, PDF, RVT)...","Search by drawing name, code, or format (DWG, PDF, RVT)...")}" 
            value="${a(j.searches?.documents||"")}" 
            data-search="documents" 
            data-action="search-documents" 
          />
        </div>

        <!-- Project Selector -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${d("building",13)} ${e("المشروع:","Project:")}</span>
          <select data-action="doc-project-filter" class="filter-select select-compact documents-select" style="min-width:160px;">
            <option value="all" ${l==="all"?"selected":""}>${e("— جميع المشاريع —","— All Projects —")}</option>
            ${t.filter(u=>!u.deletedAt&&!u.deleted_at).map(u=>`<option value="${a(u.id)}" ${l===u.id?"selected":""}>${a(u.code)} - ${a(e(u.nameAr,u.nameEn))}</option>`).join("")}
          </select>
        </div>

        <!-- Discipline Filter -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${d("layers",13)} ${e("التخصص:","Discipline:")}</span>
          <select data-action="doc-discipline-filter" class="filter-select select-compact documents-select" style="min-width:140px;">
            <option value="all" ${h==="all"?"selected":""}>${e("— كل التخصصات —","— All Disciplines —")}</option>
            <option value="architectural" ${h==="architectural"?"selected":""}>${e("معماري (Architectural)","Architectural")}</option>
            <option value="structural" ${h==="structural"?"selected":""}>${e("إنشائي (Structural)","Structural")}</option>
            <option value="mep" ${h==="mep"?"selected":""}>${e("كهروميكانيكي (MEP)","MEP Systems")}</option>
            <option value="boq" ${h==="boq"?"selected":""}>${e("كميات ومواصفات (BOQ)","BOQ & Specs")}</option>
            <option value="contracts" ${h==="contracts"?"selected":""}>${e("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
          </select>
        </div>

        <!-- Status Filter -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${d("shield",13)} ${e("الحالة:","Status:")}</span>
          <select data-action="doc-status-filter" class="filter-select select-compact documents-select" style="min-width:130px;">
            <option value="all" ${C==="all"?"selected":""}>${e("— كل الحالات —","— All Statuses —")}</option>
            <option value="approved" ${C==="approved"?"selected":""}>${e("معتمد للتنفيذ","Approved")}</option>
            <option value="review" ${C==="review"?"selected":""}>${e("قيد المراجعة","Under Review")}</option>
            <option value="draft" ${C==="draft"?"selected":""}>${e("مسودة عمل","Draft")}</option>
            <option value="superseded" ${C==="superseded"?"selected":""}>${e("مستبدل بنسخة أحدث","Superseded")}</option>
          </select>
        </div>

        <!-- Sort Order -->
        <div class="sort-box documents-filter-group" style="flex:0 1 auto;">
          <span class="documents-filter-label">${d("clock",13)} ${e("الترتيب:","Sort:")}</span>
          <select data-action="doc-sort-order" class="filter-select select-compact documents-select" style="min-width:130px;">
            <option value="newest" ${k==="newest"?"selected":""}>${e("الأحدث رفعاً","Newest First")}</option>
            <option value="oldest" ${k==="oldest"?"selected":""}>${e("الأقدم رفعاً","Oldest First")}</option>
            <option value="name" ${k==="name"?"selected":""}>${e("الاسم (أ - ي)","Name (A-Z)")}</option>
            <option value="size" ${k==="size"?"selected":""}>${e("الحجم (الأكبر)","Size (Largest)")}</option>
          </select>
        </div>

      </div>

      <!-- View Switcher (Grid vs Table) -->
      <div class="view-toolbar-end documents-toolbar-end" style="display:flex;align-items:center;gap:8px;">
        <div class="doc-view-toggle" style="display:inline-flex;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:3px;gap:2px;">
          <button 
            type="button" 
            class="btn btn-sm ${c==="grid"?"active":""}" 
            data-action="toggle-doc-view" 
            data-view-mode="grid"
            style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${c==="grid"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
            title="${e("عرض الشبكة المعمارية","Visual Blueprint Grid")}"
          >
            ${d("grid",14)}
            <span>${e("شبكة","Grid")}</span>
          </button>
          <button 
            type="button" 
            class="btn btn-sm ${c==="table"?"active":""}" 
            data-action="toggle-doc-view" 
            data-view-mode="table"
            style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${c==="table"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
            title="${e("عرض الجدول التنفيذي","Engineering Data Table")}"
          >
            ${d("list",14)}
            <span>${e("جدول","Table")}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Active Documents Presentation Mode -->
    ${c==="grid"?st(M,t,p,P,n,I):dt(M,t,p,P,n,I)}
  `}function je(o,t,p,r=!1){const l=o.status||"draft";if(!t)return`
      <span class="status-badge ${a(l)}" style="font-size:11px;display:inline-block;padding:3px 8px;border-radius:6px;">
        ${a(ke(l))}
      </span>
    `;const h=r?"font-size:11px;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;":"width:100%;font-size:11.5px;font-weight:700;padding:5px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);cursor:pointer;",C=p||l==="approved",k=p||l==="superseded";return`
    <select class="select-compact doc-status-select" data-action="change-doc-status" data-doc-id="${a(o.id)}" style="${h}">
      <option value="draft" ${l==="draft"?"selected":""}>${r?e("مسودة عمل","Draft"):e("مسودة عمل (Draft)","Draft")}</option>
      <option value="review" ${l==="review"?"selected":""}>${r?e("قيد المراجعة","Review"):e("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
      ${C?`<option value="approved" ${l==="approved"?"selected":""} ${p?"":"disabled"}>${r?e("معتمد للتنفيذ","Approved"):e("معتمد للتنفيذ (Approved)","Approved")}</option>`:""}
      ${k?`<option value="superseded" ${l==="superseded"?"selected":""} ${p?"":"disabled"}>${r?e("مستبدل بنسخة أحدث","Superseded"):e("مستبدل بنسخة أحدث (Superseded)","Superseded")}</option>`:""}
    </select>
  `}function Fe(o,t){const p=o.supersededBy||o.superseded_by;if(!p&&o.status!=="superseded")return"";const r=p?t.get(p):null;return r?`
      <div style="margin-top:4px;font-size:11px;color:var(--amber, #d97706);display:flex;align-items:center;gap:4px;">
        <span style="flex-shrink:0;">${e("استُبدل بـ:","Superseded by:")}</span>
        <button type="button" class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${a(r.id)}" style="padding:0 4px;min-height:auto;font-size:11px;font-weight:700;color:var(--teal);text-decoration:underline;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px;">
          ${a(r.originalName||r.id)}
        </button>
      </div>
    `:""}function st(o,t,p,r,l,h){if(!o.length)return Je();const C=new Map(t.map(n=>[n.id,n])),k=new Map(p.map(n=>[n.id,n])),c=new Map(o.map(n=>[n.id,n])),I=l||Y("approve_tasks");return`
    <div class="documents-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:16px;margin-top:14px;">
      ${o.map(n=>{const P=C.get(n.projectId),V=k.get(n.taskId),F=ye(n.originalName,n.mimeType),K=ze(n.originalName)||"V1",te=Se(n),M=Be(te),A=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB",X=l||Y("delete_documents")||n.uploaderId===h,N=l||Y("upload_documents")||Y("edit_tasks")||n.uploaderId===h,T=ie(n),u=he(n);return`
          <div class="doc-blueprint-card" data-doc-id="${a(n.id)}" style="background:var(--surface);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 16px rgba(0,0,0,0.03);transition:transform 0.2s cubic-bezier(0.16,1,0.3,1),box-shadow 0.2s cubic-bezier(0.16,1,0.3,1),border-color 0.2s;">
            
            <!-- Blueprint Thumbnail Banner -->
            <div class="doc-card-banner" data-action="preview-doc" data-doc-id="${a(n.id)}" style="height:148px;position:relative;background:var(--surface-soft);overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none;border-bottom:1px solid var(--line);">
              ${F.isImg&&T?`
                <img 
                  src="${a(T)}" 
                  alt="${a(n.originalName)}" 
                  loading="lazy" 
                  decoding="async" 
                  style="width:100%;height:100%;object-fit:cover;transition:transform 0.3s ease;" 
                  onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
                />
                <div style="display:none;width:100%;height:100%;align-items:center;justify-content:center;flex-direction:column;gap:8px;">
                  <span style="background:${F.bg};color:${F.color};border:1px solid ${F.border};font-size:12px;font-weight:900;padding:6px 14px;border-radius:8px;">${F.ext}</span>
                </div>
              `:`
                <!-- Architectural Blueprint Vector Grid Backdrop -->
                <div class="doc-blueprint-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(13,98,105,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(13,98,105,0.05) 1px, transparent 1px);background-size:14px 14px;pointer-events:none;"></div>
                <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;z-index:2;">
                  <span style="background:${F.bg};color:${F.color};border:1px solid ${F.border};font-size:13px;font-weight:900;padding:6px 16px;border-radius:8px;letter-spacing:0.8px;box-shadow:0 4px 12px rgba(0,0,0,0.04);">
                    ${F.ext}
                  </span>
                  <span style="font-size:11px;font-weight:700;color:var(--muted);">${F.label}</span>
                </div>
              `}

              <!-- Top Floating Badges (Discipline & Version) -->
              <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:3;">
                <span style="background:${M.bg};color:${M.color};border:1px solid ${M.border};font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);">
                  ${e(M.labelAr,M.labelEn)}
                </span>
                <span class="version-badge" style="background:rgba(15,23,42,0.78);color:#ffffff;border:1px solid rgba(255,255,255,0.15);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);">
                  ${K}
                </span>
              </div>

              <!-- Hover Eye Overlay Button -->
              <div class="doc-card-hover-overlay" style="position:absolute;inset:0;background:rgba(8,14,18,0.45);backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);opacity:0;transition:opacity 0.2s ease;display:flex;align-items:center;justify-content:center;z-index:4;">
                <span class="btn btn-sm" style="background:#ffffff;color:#0f172a;font-weight:800;font-size:12px;padding:6px 14px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:inline-flex;align-items:center;gap:6px;">
                  ${d("eye",14)} <span>${e("معاينة سريعة","Quick Preview")}</span>
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="doc-card-body" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;flex:1;">
              
              <!-- Title -->
              <div>
                <h4 
                  data-action="preview-doc" 
                  data-doc-id="${a(n.id)}" 
                  style="margin:0;font-size:13.5px;font-weight:800;color:var(--ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;" 
                  title="${a(n.originalName)}"
                >
                  ${a(n.originalName)}
                </h4>
                <div style="display:flex;align-items:center;gap:6px;margin-top:3px;font-size:11px;color:var(--muted);">
                  <span>${A}</span>
                  <span>•</span>
                  <span>${Me(n.createdAt,!0)}</span>
                </div>
                ${Fe(n,c)}
              </div>

              <!-- Project & Task Attribution Tags -->
              <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px;">
                <div style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);min-width:0;">
                  ${d("building",12)}
                  ${P?`
                    <span 
                      data-action="open-project" 
                      data-project-id="${a(P.id)}" 
                      style="font-weight:700;color:var(--teal);cursor:pointer;text-decoration:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;"
                      title="${a(P.code)} - ${a(e(P.nameAr,P.nameEn))}"
                    >
                      ${a(P.code)} - ${a(e(P.nameAr,P.nameEn))}
                    </span>
                  `:'<span style="color:var(--muted);">—</span>'}
                </div>

                <div style="display:flex;align-items:center;gap:6px;color:var(--muted);min-width:0;">
                  ${d("checklist",12)}
                  ${V?`
                    <span 
                      data-action="open-task" 
                      data-task-id="${a(V.id)}" 
                      style="cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-soft);min-width:0;"
                    >
                      ${a(e(V.titleAr,V.titleEn))}
                    </span>
                  `:`<span>${e("مخطط عام للمشروع","General Project Drawing")}</span>`}
                </div>
              </div>

              <!-- Approval Status Selector / Badge -->
              <div style="margin-top:auto;padding-top:6px;">
                ${je(n,r,I,!1)}
              </div>

            </div>

            <!-- Card Bottom Actions Bar -->
            <div class="doc-card-actions" style="padding:8px 14px;border-top:1px solid var(--line);background:var(--surface-soft);display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="preview-doc" 
                  data-doc-id="${a(n.id)}" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--teal);"
                  title="${e("معاينة المخطط في المشغل المدمج","Preview Drawing")}"
                >
                  ${d("eye",13)}
                  <span>${e("معاينة","Preview")}</span>
                </button>

                <a 
                  href="${a(u)}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn btn-sm btn-ghost" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--ink-soft);text-decoration:none;"
                  title="${e("فتح في Google Drive","Open in Google Drive")}"
                >
                  ${d("external",12)}
                  <span>Drive</span>
                </a>
              </div>

              <div style="display:inline-flex;align-items:center;gap:4px;">
                ${N?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="rename-doc" 
                    data-doc-id="${a(n.id)}" 
                    style="padding:5px;color:var(--ink-soft);" 
                    title="${e("إعادة تسمية الملف","Rename")}"
                  >
                    ${d("edit",14)}
                  </button>
                `:""}

                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="download-doc" 
                  data-doc-id="${a(n.id)}" 
                  style="padding:5px;color:var(--blue);" 
                  title="${e("تحميل المخطط مباشرة","Download")}"
                >
                  ${d("download",14)}
                </button>

                ${X?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="delete-doc" 
                    data-doc-id="${a(n.id)}" 
                    style="padding:5px;color:var(--red);" 
                    title="${e("نقل لسلة المهملات","Move to trash")}"
                  >
                    ${d("trash",14)}
                  </button>
                `:""}
              </div>
            </div>

          </div>
        `}).join("")}
    </div>
  `}function dt(o,t,p,r,l,h){if(!o.length)return Je();const C=new Map(t.map(n=>[n.id,n])),k=new Map(p.map(n=>[n.id,n])),c=new Map(o.map(n=>[n.id,n])),I=l||Y("approve_tasks");return`
    <div class="panel" style="margin-top:14px;">
      <div class="table-wrap">
        <table class="data-table documents-table">
          <thead>
            <tr>
              <th>${e("المخطط / المخرج الهندسي","Drawing / Deliverable")}</th>
              <th>${Ae("projects")}</th>
              <th>${Ae("tasks")}</th>
              <th>${e("الإصدار","Revision")}</th>
              <th>${e("التخصص","Discipline")}</th>
              <th>${e("الحالة الهندسية","Status")}</th>
              <th>${e("الحجم","Size")}</th>
              <th>${e("تاريخ الرفع","Upload Date")}</th>
              <th style="text-align:end;">${e("الإجراءات","Actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${o.map(n=>{const P=C.get(n.projectId),V=k.get(n.taskId),F=ye(n.originalName,n.mimeType),K=ze(n.originalName)||"V1",te=Se(n),M=Be(te),A=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB",X=l||Y("delete_documents")||n.uploaderId===h,N=l||Y("upload_documents")||Y("edit_tasks")||n.uploaderId===h,T=he(n);return`
                <tr data-doc-id="${a(n.id)}" class="doc-row">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${a(n.id)}">
                      <span class="file-format-badge" style="background:${F.bg};color:${F.color};border:1px solid ${F.border};font-size:10px;font-weight:900;padding:4px 7px;border-radius:6px;flex-shrink:0;letter-spacing:0.5px;">
                        ${F.ext}
                      </span>
                      <div style="min-width:0;">
                        <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${a(n.originalName)}">
                          ${a(n.originalName)}
                        </strong>
                        <span style="font-size:11px;color:var(--muted);">${F.label}</span>
                        ${Fe(n,c)}
                      </div>
                    </div>
                  </td>
                  <td>
                    ${P?`<span class="badge badge-neutral" style="font-size:11px;cursor:pointer;" data-action="open-project" data-project-id="${a(P.id)}">${a(P.code)}</span>`:"—"}
                  </td>
                  <td>
                    ${V?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${a(V.id)}">${a(e(V.titleAr,V.titleEn))}</span>`:`<span style="color:var(--muted);font-size:11px;">${e("مخطط عام","General Drawing")}</span>`}
                  </td>
                  <td>
                    <span class="version-badge" style="display:inline-block;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);">
                      ${K}
                    </span>
                  </td>
                  <td>
                    <span style="background:${M.bg};color:${M.color};border:1px solid ${M.border};font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;">
                      ${e(M.labelAr,M.labelEn)}
                    </span>
                  </td>
                  <td>
                    <div class="doc-status-cell">
                      ${je(n,r,I,!0)}
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${A}</td>
                  <td style="font-size:12px;color:var(--ink-soft);">${Me(n.createdAt,!0)}</td>
                  <td style="text-align:end;">
                    <div style="display:inline-flex;align-items:center;gap:4px;">
                      <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${a(n.id)}" style="padding:5px;" title="${e("معاينة","Preview")}">
                        ${d("eye",14)}
                      </button>
                      <a href="${a(T)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="padding:5px;color:var(--teal);text-decoration:none;" title="${e("فتح في Google Drive","Open in Google Drive")}">
                        ${d("external",13)}
                      </a>
                      ${N?`
                        <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--ink-soft);" title="${e("إعادة تسمية الملف","Rename")}">
                          ${d("edit",14)}
                        </button>
                      `:""}
                      <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--blue);" title="${e("تحميل المخطط","Download")}">
                        ${d("download",14)}
                      </button>
                      ${X?`
                        <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${a(n.id)}" style="padding:5px;color:var(--red);" title="${e("نقل لسلة المهملات","Move to trash")}">
                          ${d("trash",14)}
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
  `}function Je(){return`
    <div class="empty" style="padding:60px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:14px;margin-top:16px;text-align:center;">
      <div style="color:var(--teal);margin-bottom:12px;">${d("document",40)}</div>
      <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink);">${e("لا توجد مخططات أو ملفات مطابقة","No blueprints or documents found")}</h3>
      <p style="margin:0 0 16px;font-size:13px;color:var(--muted);max-width:440px;margin-inline:auto;">
        ${e("لم يتم العثور على أي ملفات تطابق معايير البحث والفلترة المحددة. يمكنك تعديل خيارات التصفية أو رفع مخرج هندسي جديد.","No deliverables match the specified filters. Try adjusting your search or upload a new engineering drawing.")}
      </p>
      ${Y("upload_documents")||Pe()?`
        <button class="btn btn-primary btn-sm" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
          ${d("upload",14)}
          <span>${e("رفع مخطط جديد الآن","Upload New Drawing")}</span>
        </button>
      `:""}
    </div>
  `}function pt(o=null){const t=(j.data?.projects||[]).filter(c=>!c.deletedAt&&!c.deleted_at),p=o||t[0]?.id||"",r=j.data?.tasks?.filter(c=>c.projectId===p&&!c.deletedAt&&!c.deleted_at)||[],l=Pe()||Y("approve_tasks"),h=l||Y("review_tasks"),C=`
    <form id="upload-drawing-form" style="padding:16px 20px 20px;display:grid;gap:16px;">
      ${t.length?"":`
        <div style="padding:10px 14px;border-radius:10px;background:rgba(217,119,6,0.1);border:1px solid rgba(217,119,6,0.3);color:var(--amber, #d97706);font-size:12px;font-weight:700;">
          ${e("لا توجد مشاريع نشطة متاحة للرفع. أنشئ مشروعاً أولاً ثم ارفع المخططات.","No active projects available for upload. Create a project first.")}
        </div>
      `}
      <div class="form-grid" style="gap:14px;">
        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("المشروع المستهدف *","Target Project *")}</label>
          <select id="drawing-upload-project" required ${t.length?"":"disabled"}>
            ${t.length?t.map(c=>`<option value="${a(c.id)}" ${c.id===p?"selected":""}>${a(c.code)} - ${a(e(c.nameAr,c.nameEn))}</option>`).join(""):`<option value="">${e("— لا توجد مشاريع نشطة —","— No active projects —")}</option>`}
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("المهمة الهندسية (اختياري)","Engineering Task (Optional)")}</label>
          <select id="drawing-upload-task" ${t.length?"":"disabled"}>
            <option value="">${e("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>
            ${r.map(c=>`<option value="${a(c.id)}">${a(e(c.titleAr,c.titleEn))}</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="form-grid" style="gap:14px;">
        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("التخصص الهندسي","Engineering Discipline")}</label>
          <select id="drawing-upload-discipline">
            <option value="architectural">${e("معماري (Architectural)","Architectural")}</option>
            <option value="structural">${e("إنشائي (Structural)","Structural")}</option>
            <option value="mep">${e("كهروميكانيكي (MEP)","MEP")}</option>
            <option value="boq">${e("كميات ومواصفات (BOQ & Specs)","BOQ & Specs")}</option>
            <option value="contracts">${e("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
            <option value="general">${e("مستندات عامة","General")}</option>
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("الحالة الهندسية المبدئية","Initial Approval Status")}</label>
          <select id="drawing-upload-status">
            <option value="draft" ${h?"":"selected"}>${e("مسودة عمل (Draft)","Draft")}</option>
            <option value="review" ${h?"selected":""}>${e("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
            ${l?`<option value="approved">${e("معتمد للتنفيذ (Approved for Construction)","Approved for Construction")}</option>`:""}
          </select>
        </div>
      </div>

      <!-- File Upload Dropzone -->
      <div class="field">
        <label style="font-size:12px;font-weight:700;">${e("الملفات والمخططات *","Drawings & Files *")}</label>
        <div id="drawing-dropzone" style="border:2px dashed var(--line);border-radius:12px;padding:24px 16px;text-align:center;background:var(--surface);cursor:pointer;transition:border-color 0.2s;">
          <div style="color:var(--teal);margin-bottom:8px;">${d("upload",28)}</div>
          <p style="margin:0 0 4px;font-size:13px;font-weight:700;color:var(--ink);">${e("اسحب وأفلت المخططات هنا أو انقر للاختيار","Drag & drop drawings here or click to browse")}</p>
          <p style="margin:0;font-size:11px;color:var(--muted);">${e("يدعم ملفات هندسية عملاقة: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (حتى 100GB برفع مستأنف فائق السرعة)","Supports massive engineering files: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (Up to 100GB with resumable chunks)")}</p>
          <input type="file" multiple id="drawing-file-input" style="display:none;" />
        </div>
        <div id="drawing-selected-files-list" style="margin-top:10px;display:grid;gap:6px;max-width:100%;"></div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary btn-sm" id="start-drawing-upload-btn" style="font-weight:700;" disabled>
          ${d("upload",14)} <span>${e("بدء الرفع المباشر","Start Resumable Upload")}</span>
        </button>
      </div>
    </form>
  `,k=document.getElementById("modal-root");if(k){k.innerHTML=it(e("رفع مخطط أو مخرج هندسي جديد","Upload Architectural Deliverable / Drawing"),e("رفع ملفات CAD و BIM و PDF مع توثيق الإصدارات والتخصص الهندسي.","Upload CAD, BIM, and PDF files with revision numbering and discipline tagging."),C,"upload-drawing","modal-lg");const c=document.getElementById("drawing-upload-project"),I=document.getElementById("drawing-upload-task");c&&I&&c.addEventListener("change",()=>{const A=c.value,X=j.data?.tasks?.filter(N=>N.projectId===A&&!N.deletedAt&&!N.deleted_at)||[];I.innerHTML=`<option value="">${e("— مخطط عام لكامل المشروع —","— General Project Drawing —")}</option>`+X.map(N=>`<option value="${a(N.id)}">${a(e(N.titleAr,N.titleEn))}</option>`).join("")});const n=document.getElementById("drawing-dropzone"),P=document.getElementById("drawing-file-input"),V=document.getElementById("drawing-selected-files-list"),F=document.getElementById("start-drawing-upload-btn");let K=[];const te=()=>{if(!K.length){V.innerHTML="",F.disabled=!0;return}F.disabled=!t.length||!c?.value,V.innerHTML=K.map((A,X)=>{const N=ye(A.name,A.type),T=A.size>1048576?(A.size/1048576).toFixed(1)+" MB":Math.round(A.size/1024)+" KB";return`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:12px;max-width:100%;min-width:0;box-sizing:border-box;">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              <span class="file-format-badge" style="background:${N.bg};color:${N.color};border:1px solid ${N.border};font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;flex-shrink:0;">${N.ext}</span>
              <span style="font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;">${a(A.name)}</span>
              <span style="color:var(--muted);font-size:11px;flex-shrink:0;">(${T})</span>
            </div>
            <button type="button" data-file-remove="${X}" style="background:transparent;border:0;color:var(--red);cursor:pointer;font-size:16px;flex-shrink:0;" title="${e("إزالة الملف","Remove file")}">&times;</button>
          </div>
        `}).join(""),V.querySelectorAll("[data-file-remove]").forEach(A=>{A.addEventListener("click",()=>{const X=parseInt(A.dataset.fileRemove,10);K.splice(X,1),P&&(P.value=""),te()})})};n&&P&&(n.addEventListener("click",()=>P.click()),P.addEventListener("change",()=>{P.files?.length&&(K=Array.from(P.files),te())}),n.addEventListener("dragover",A=>{A.preventDefault(),n.style.borderColor="var(--teal)"}),n.addEventListener("dragleave",()=>{n.style.borderColor="var(--line)"}),n.addEventListener("drop",A=>{A.preventDefault(),n.style.borderColor="var(--line)",A.dataTransfer?.files?.length&&(K=Array.from(A.dataTransfer.files),te())}));const M=document.getElementById("upload-drawing-form");M&&M.addEventListener("submit",async A=>{if(A.preventDefault(),!K.length)return;const X=c.value;if(!X)return;const N=I.value||null,T=document.getElementById("drawing-upload-discipline")?.value||"architectural",u=document.getElementById("drawing-upload-status")?.value||"draft";We(),typeof window.uploadDirectFiles=="function"&&window.uploadDirectFiles({files:K,projectId:X,taskId:N,discipline:T,status:u})})}}export{ut as i,je as n,Fe as r,gt as t};
