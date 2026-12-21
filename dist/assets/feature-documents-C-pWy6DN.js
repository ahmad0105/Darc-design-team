import{t as qe}from"./rolldown-runtime-BvFgDX7w.js";import{At as pe,C as le,Ct as Me,D as Fe,Dt as Ke,E as Ne,G as ye,H as e,J as o,K as Re,Mt as j,Ot as nt,R as J,T as Ue,U as Oe,W as Ie,X as Pe,ct as f,d as Ye,dt as ot,ht as De,it as Se,kt as at,rt as He,ut as Ge,w as ce,wt as je,x as he}from"./core-events-Nn5Lnxmt.js";var mt=qe({GDRIVE_ROOT_FOLDER_ID:()=>Qe,GDRIVE_ROOT_FOLDER_URL:()=>Ae,buildApiDocumentUrl:()=>le,closeDocumentPreviewModal:()=>Te,computeDxfBounds:()=>dt,downloadDocument:()=>W,getDocumentShareableLink:()=>Ce,getRealAssetUrl:()=>ce,handleCopyDocLink:()=>Je,inferPlayableMimeType:()=>Ze,openDocumentPreviewModal:()=>ct,parseDxfAscii:()=>tt,registerActiveBlobUrl:()=>ve,revokeAllActiveBlobUrls:()=>et}),Qe="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH",Ae=`https://drive.google.com/drive/folders/${Qe}?usp=sharing`;function Ze(r,t=""){const d=(t||"").split(";")[0].trim().toLowerCase();return d&&d!=="application/octet-stream"&&!d.includes("html")&&!d.includes("javascript")?d:{pdf:"application/pdf",jpg:"image/jpeg",jpeg:"image/jpeg",png:"image/png",webp:"image/webp",gif:"image/gif",bmp:"image/bmp",svg:"image/svg+xml",heic:"image/heic",heif:"image/heif",tif:"image/tiff",tiff:"image/tiff",mp4:"video/mp4",m4v:"video/mp4",mov:"video/mp4",webm:"video/webm",ogv:"video/ogg",mp3:"audio/mpeg",wav:"audio/wav",m4a:"audio/mp4",ogg:"audio/ogg",aac:"audio/aac",flac:"audio/flac"}[(r||"").split(".").pop()?.toLowerCase()||""]||""}function Be(r){if(!r||typeof r!="string")return null;try{const t=new URL(r.trim());if(t.protocol==="https:"||t.protocol==="http:")return t}catch{}return null}function Ee(r=""){const t=String(r||"").toLowerCase();return t==="drive.google.com"||t.endsWith(".drive.google.com")||t==="docs.google.com"||t==="drive.usercontent.google.com"}function Ve(r){const t=Be(r);if(!t||!Ee(t.hostname))return null;const d=r.match(/(?:file\/d\/|id=)([a-zA-Z0-9_-]{20,50})/);return d&&d[1]&&!d[1].startsWith("demo_")&&d[1]!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?d[1]:null}function Ce(r){if(he()||r&&(String(r.id).startsWith("doc_demo")||r.isDemo||String(r.driveFileId||"").startsWith("demo_"))){const c=r?.originalName;return c&&rt.has(c)?`/assets/${encodeURIComponent(c)}`:r?.diskFilename&&!r.diskFilename.includes("drive.google.com")&&(r.diskFilename.startsWith("/")||/^https?:\/\//i.test(r.diskFilename))?r.diskFilename:"/assets/DARC-VILLA-ARCH-A101_Rev03.pdf"}if(!r)return Ae;const t=r.driveFileId||r.drive_file_id;if(t&&!String(t).startsWith("demo_")&&String(t).length>=25&&t!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")return`https://drive.google.com/file/d/${encodeURIComponent(t)}/view?usp=sharing`;const d=r.diskFilename||r.disk_filename||r.viewLink||r.webViewLink||"",l=Be(d);if(l&&Ee(l.hostname)){if(d.includes("1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"))return Ae;if(l.pathname.includes("/folders/"))return l.toString();const c=Ve(d);if(c&&c.length>=25)return`https://drive.google.com/file/d/${encodeURIComponent(c)}/view?usp=sharing`}if(l&&!Ee(l.hostname)){const c=l.hostname.toLowerCase();if(c!=="localhost"&&c!=="127.0.0.1"&&!d.includes("demo_sample"))return l.toString()}return Ae}var rt=new Set(["DARC-VILLA-ARCH-A101_Rev03.pdf","SKYLINE-CW-SECTION-DETAILS-DWG.pdf","RED-SEA-RESORT-MASTERPLAN-APPROVED.pdf","DARC-VILLA-BOQ-BILL-OF-QUANTITIES.xlsx","DARC-PALM-VILLA-TECHNICAL-SPECIFICATIONS.docx","DARC-ARCHITECTURAL-CONCEPT-PRESENTATION.pptx","DARC-VILLA-SITE-PROGRESS-WALKTHROUGH.mp4","PALM_VILLA_MAJLIS_3D_RENDER_4K.jpg","DARC-STRUCTURAL-LAYOUT-V2.dwg"]);async function Je(r,t=null){if(!r)return;const d=Ce(r);let l=!1;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(d),l=!0;else{const c=document.createElement("textarea");c.value=d,c.style.position="fixed",c.style.opacity="0",document.body.appendChild(c),c.select(),l=document.execCommand("copy"),c.remove()}}catch(c){console.warn("[DocViewer] Clipboard writeText failed:",c),window.prompt(e("انسخ رابط Google Drive من هنا:","Copy Google Drive link:"),d),l=!0}if(l){if(t){const x=t.innerHTML;t.innerHTML=`${f("check",14)} <span style="font-size:11px;font-weight:700;">${e("تم النسخ","Copied")}</span>`,t.style.color="var(--mint-strong, #10b981)",t.style.transition="all 0.2s ease",setTimeout(()=>{t.innerHTML=x,t.style.color=""},2200)}const c=he()||r&&(String(r.id).startsWith("doc_demo")||r.isDemo||String(r.driveFileId||"").startsWith("demo_"));pe(e(c?"تم نسخ رابط المستند بنجاح":"تم نسخ رابط المخرج الهندسي في Google Drive بنجاح",c?"Document link copied successfully":"Google Drive deliverable link copied"))}}async function W(r){if(!r)return;let t=(j.data?.documents||[]).find(c=>c.id===r);if(!t)try{const c=await Ye(`/api/documents/${encodeURIComponent(r)}`);c&&c.document&&(t=c.document)}catch{}if(!t){pe(e("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}pe(e(`جاري بدء تحميل "${t.originalName}"...`,`Starting download of "${t.originalName}"...`));const d=(t.originalName||"document").replace(/[/\\:*?"<>|\x00-\x1f]/g,"_"),l=he()||String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_");try{let c=null;const x=t.id&&!l?le(t.id,"?download=1"):ce(t);if(x&&!Ee(Be(x)?.hostname))try{const L=x.includes("/api/"),$=await fetch(x,L?{credentials:"include"}:void 0);if($.status===410){Array.isArray(j.data?.documents)&&(j.data.documents=j.data.documents.filter(B=>B.id!==t.id)),pe(e("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render();return}$.ok&&(c=await $.blob())}catch(L){console.warn("[DocViewer] Real asset fetch error:",L)}if(c){const L=URL.createObjectURL(c);Xe.add(L);const $=document.createElement("a");$.href=L,$.download=d,document.body.appendChild($),$.click(),$.remove(),setTimeout(()=>{try{URL.revokeObjectURL(L)}catch{}Xe.delete(L)},3e4),pe(e(`تم تنزيل المستند الأصلي "${t.originalName}" بنجاح`,`Downloaded "${t.originalName}" successfully`));return}const P=t.driveFileId&&!String(t.driveFileId).startsWith("demo_")&&t.driveFileId!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH"?t.driveFileId:Ve(t.diskFilename||t.disk_filename||"");if(P){const L=`https://drive.google.com/uc?export=download&id=${encodeURIComponent(P)}`,$=document.createElement("a");$.href=L,$.target="_blank",$.rel="noopener noreferrer",$.download=d,document.body.appendChild($),$.click(),$.remove(),pe(e(`تم بدء تنزيل "${t.originalName}" من Google Drive بنجاح.`,`Downloaded "${t.originalName}" from Google Drive.`));return}window.open(le(t.id,"?download=1"),"_blank"),pe(e(`تم بدء تنزيل "${t.originalName}" بنجاح.`,`Downloaded "${t.originalName}" successfully.`))}catch(c){console.error("[DocViewer] Local download creation failed:",c),window.open(le(t.id,"?download=1"),"_blank")}}var Le=new Set,Xe=new Set,_e=null;function ve(r){r&&typeof r=="string"&&r.startsWith("blob:")&&Le.add(r)}function et(){typeof URL>"u"||typeof URL.revokeObjectURL!="function"||(Le.forEach(r=>{try{URL.revokeObjectURL(r)}catch{}}),Le.clear())}function lt(r){if(!r)return!1;for(const t of ye.cache.values())if(t?.url===r)return!0;return!1}async function ze(r,t=null){const d=ce(r);if(!d)return{ok:!1,error:"Missing asset URL"};if(d.startsWith("blob:"))return{ok:!0,blobUrl:d,blob:null,fromCache:!0};const l=Be(d);if(l&&Ee(l.hostname))return{ok:!1,error:"External Drive link cannot be fetched directly"};const c=r.id||r.originalName,x=12582912,P=c?ye.get(c):null;if(P&&P.startsWith("blob:"))return{ok:!0,blobUrl:P,blob:null,fromCache:!0,cacheTier:"ram"};const L=Re.buildKey(r);if(L){const A=await Re.get(L);if(A&&A.blob){if(t?.aborted)return{ok:!1,error:"Aborted"};const X=A.blob,q=URL.createObjectURL(X);return c&&X.size<=x?ye.set(c,q,X.size):ve(q),{ok:!0,blobUrl:q,blob:X,mimeType:A.mimeType||X.type||"",fromCache:!0,cacheTier:"disk"}}}const $=d.includes("/api/"),B=await fetch(d,{...$?{credentials:"include"}:{},...t?{signal:t}:{}});if(!B.ok)return B.status===410?(r?.id&&Array.isArray(j.data?.documents)&&(j.data.documents=j.data.documents.filter(A=>A.id!==r.id)),pe(e("تم حذف هذا الملف من Google Drive وتمت مزامنة القائمة تلقائياً.","This file was deleted from Google Drive and the list has been synced."),!0),typeof window.render=="function"&&window.render(),{ok:!1,status:410,missingInDrive:!0,error:e("تم حذف هذا الملف من Google Drive","File deleted from Google Drive")}):{ok:!1,status:B.status,error:`HTTP ${B.status}`};const n=await B.blob(),D=(B.headers?.get?.("content-type")||"").split(";")[0].trim().toLowerCase(),V=Ze(r.originalName,n.type||D||r.mimeType),N=(!n.type||n.type==="application/octet-stream")&&V?new Blob([n],{type:V}):n,Y=N.type||V||D||"";L&&!he()&&Re.set(L,N,Y).catch(()=>{});const ee=URL.createObjectURL(N);return c&&N.size<=x?ye.set(c,ee,N.size):ve(ee),{ok:!0,blobUrl:ee,blob:N,mimeType:Y}}function Te(r=!1){const t=document.getElementById("preview-modal-overlay");if(!t)return;t.querySelectorAll("video, audio").forEach(l=>{try{l.pause(),l.removeAttribute("src"),l.load()}catch{}}),t.querySelectorAll("canvas").forEach(l=>{try{l.width=0,l.height=0}catch{}}),t.querySelectorAll("iframe, object").forEach(l=>{try{l.src="about:blank",l.data="about:blank"}catch{}}),t.querySelectorAll("img").forEach(l=>{try{l.removeAttribute("src")}catch{}}),et(),typeof ye?.pruneExpired=="function"&&ye.pruneExpired(),window.__docPreviewKeyHandler&&(window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=null),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(l=>{try{l()}catch{}}),window.__docPreviewCleanups=[]),t.style.display="none",t.innerHTML="",document.body.style.overflow="",r||Ke(!0,!1);const d=_e;if(_e=null,d&&typeof d.focus=="function"&&d.isConnected)try{d.focus({preventScroll:!0})}catch{}}function st(){if(document.getElementById("darc-doc-viewer-responsive-styles"))return;const r=document.createElement("style");r.id="darc-doc-viewer-responsive-styles",r.textContent=`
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
  `,document.head.appendChild(r)}function tt(r){if(!r||typeof r!="string"||r.startsWith("AutoCAD Binary DXF"))return null;const t=r.split(/\r?\n/);if(t.length<4)return null;const d=[],l=new Set;let c=!1,x=null;for(let P=0;P<t.length-1;P+=2){const L=t[P].trim(),$=t[P+1]?.trim()||"",B=parseInt(L,10);if(!isNaN(B)){if(B===0){if($!=="SECTION")if($==="ENDSEC")c&&x&&d.push(x),x=null,c=!1;else{if($==="EOF")break;c&&(x&&d.push(x),x={type:$,layer:"0"})}}else if(B===2&&$==="ENTITIES")c=!0;else if(c&&x)if(B===8)x.layer=$||"0",l.add(x.layer);else if(B===10){const n=Number($);Number.isFinite(n)&&(x.x1=n)}else if(B===20){const n=Number($);Number.isFinite(n)&&(x.y1=n)}else if(B===11){const n=Number($);Number.isFinite(n)&&(x.x2=n)}else if(B===21){const n=Number($);Number.isFinite(n)&&(x.y2=n)}else if(B===40){const n=Number($);Number.isFinite(n)&&n>=0&&(x.radius=n)}else if(B===50){const n=Number($);Number.isFinite(n)&&(x.startAngle=n)}else if(B===51){const n=Number($);Number.isFinite(n)&&(x.endAngle=n)}else if(B===62){const n=parseInt($,10);Number.isInteger(n)&&(x.colorIndex=n)}else B===1&&(x.text=$)}}return c&&x&&d.push(x),d.length>0&&l.size===0&&l.add("0"),{entities:d,layers:Array.from(l)}}function dt(r){let t=1/0,d=-1/0,l=1/0,c=-1/0;for(const x of Array.isArray(r)?r:[])!x||typeof x!="object"||(Number.isFinite(x.x1)&&(t=Math.min(t,x.x1),d=Math.max(d,x.x1)),Number.isFinite(x.y1)&&(l=Math.min(l,x.y1),c=Math.max(c,x.y1)),Number.isFinite(x.x2)&&(t=Math.min(t,x.x2),d=Math.max(d,x.x2)),Number.isFinite(x.y2)&&(l=Math.min(l,x.y2),c=Math.max(c,x.y2)));return!Number.isFinite(t)||!Number.isFinite(l)?{minX:-20,maxX:20,minY:-15,maxY:15,width:40,height:30}:{minX:t,maxX:d,minY:l,maxY:c,width:Math.max(1,d-t),height:Math.max(1,c-l)}}async function ct(r){if(!r)return;st();let t=(j.data?.documents||[]).find(s=>s.id===r);if(!t)try{const s=await Ye(`/api/documents/${encodeURIComponent(r)}`);s&&(s.id||s.document?.id)&&(t=s.document||s,j.data&&!j.data.documents&&(j.data.documents=[]),j.data?.documents&&j.data.documents.push(t))}catch(s){console.warn("[DocViewer] Failed to fetch doc on demand:",s)}if(!t){pe(e("المستند غير موجود أو تم نقله لسلة المهملات.","Document not found."),!0);return}const d=(t.originalName||"").split(".").pop()?.toLowerCase()||"",l=Se(t.originalName,t.mimeType),c=Pe(t.originalName)||"V1",x=Ie(t),P=He(x),L=t.size>1048576?(t.size/1048576).toFixed(1)+" MB":Math.round((t.size||0)/1024)+" KB",$=d==="pdf"||l.isPdf,B=["dwg","dxf"].includes(d)||l.isCad,n=["rvt","rfa","ifc","skp","pln","3ds"].includes(d)||l.isBim,D=d==="csv"||t.mimeType&&t.mimeType.includes("csv"),V=(["xlsx","xls"].includes(d)||l.isExcel)&&!D,N=["docx","doc","rtf","odt"].includes(d)||l.isWord,Y=["pptx","ppt","key"].includes(d)||l.isPpt,ee=["zip","rar","7z","tar"].includes(d)||l.isZip,A=["jpg","jpeg","png","webp","svg","heic","heif","gif","bmp","tif","tiff"].includes(d)||l.isImg,X=["mp4","webm","mov","m4v","ogv"].includes(d)||t.mimeType&&t.mimeType.startsWith("video/"),q=["mp3","wav","ogg","m4a","aac","flac"].includes(d)||t.mimeType&&t.mimeType.startsWith("audio/"),te=["txt","json","md","log","xml","yaml","yml","ics","vcf","sql","css","scss","ts","py","ini"].includes(d)||t.mimeType&&t.mimeType.startsWith("text/")&&!D,M=he()||t&&(String(t.id).startsWith("doc_demo")||t.isDemo||t.projectId?.startsWith("prj_demo_")),b=Ce(t),K=t.driveFileId||t.drive_file_id;let oe=null;if(K&&!String(K).startsWith("demo_")&&String(K).length>=20&&K!=="1DsElwxs_mdPU16AsL4p5f2wB-a6V2LNH")oe=`https://drive.google.com/file/d/${encodeURIComponent(K)}/preview`;else{const s=Ve(t.diskFilename||t.disk_filename||t.viewLink||t.webViewLink||t.url||"");s&&(oe=`https://drive.google.com/file/d/${encodeURIComponent(s)}/preview`)}let U=document.getElementById("preview-modal-overlay");U||(U=document.createElement("div"),U.id="preview-modal-overlay",document.body.appendChild(U)),U.style.display==="flex"&&U.innerHTML.trim()!==""||(_e=document.activeElement,at("doc-preview")),U.setAttribute("role","dialog"),U.setAttribute("aria-modal","true"),U.setAttribute("aria-label",t.originalName||e("معاينة المستند","Document preview")),U.innerHTML=`
    <div class="doc-modal-container">
      <!-- Universal Responsive Modal Header -->
      <div class="doc-modal-header" style="display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line, #e2e8f0);background:var(--surface, #ffffff);flex-wrap:wrap;gap:8px;z-index:20;">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1 1 220px;">
          <span style="background:${l.bg};color:${l.color};border:1px solid ${l.border};font-size:11px;font-weight:900;padding:4px 8px;border-radius:6px;flex-shrink:0;">
            ${o(l.ext)}
          </span>
          <div style="min-width:0;flex:1;">
            <h3 style="margin:0;font-size:14px;font-weight:800;color:var(--ink, #0f172a);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${o(t.originalName)}">
              ${o(t.originalName)}
            </h3>
            <div style="display:flex;align-items:center;gap:6px;margin-top:2px;font-size:11px;color:var(--muted, #64748b);flex-wrap:wrap;">
              <span class="version-badge" style="background:rgba(13,98,105,0.08);color:var(--teal, #0d6269);padding:1px 6px;border-radius:4px;font-weight:800;">${c}</span>
              <span>•</span>
              <span style="background:${P.bg};color:${P.color};border:1px solid ${P.border};padding:1px 6px;border-radius:4px;font-weight:800;">${e(P.labelAr,P.labelEn)}</span>
              <span>•</span>
              <span>${L}</span>
              <span>•</span>
              <span class="status-badge ${o(t.status||"draft")}" style="font-size:10px;padding:2px 7px;">${o(Me(t.status||"draft"))}</span>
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

          <button type="button" class="btn btn-soft btn-sm" id="modal-copy-link-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--teal, #0d6269);" title="${e(M?"نسخ رابط المستند":"نسخ رابط Google Drive",M?"Copy Document Link":"Copy Drive Link")}">
            ${f("link",14)} <span class="btn-label">${e("نسخ الرابط","Copy Link")}</span>
          </button>
          <a href="${o(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;" title="${e(M?"فتح المستند":"فتح في Google Drive",M?"Open Document":"Open in Drive")}">
            ${f("external",13)} <span class="btn-label">${M?e("فتح الملف","Open File"):"Google Drive"}</span>
          </a>
          <button type="button" class="btn btn-primary btn-sm" id="modal-download-btn" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;background:var(--brand-teal, #0d6269);color:#ffffff;" title="${e("تحميل المخطط","Download")}">
            ${f("download",14)} <span class="btn-label">${e("تنزيل الملف","Download")}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-sm" id="close-doc-preview-btn" style="padding:6px;min-width:44px;min-height:44px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;" aria-label="${e("إغلاق","Close")}" title="${e("إغلاق (Esc)","Close (Esc)")}">
            ${f("close",18)}
          </button>
        </div>
      </div>

      <!-- Main Viewer Viewport -->
      <div id="doc-viewer-viewport" class="touch-scroll" style="flex:1;position:relative;background:#0d1117;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <!-- Injected format viewer below -->
      </div>
    </div>
  `,U.style.display="flex",document.body.style.overflow="hidden",window.__docPreviewKeyHandler&&window.removeEventListener("keydown",window.__docPreviewKeyHandler),window.__docPreviewKeyHandler=s=>{s.key==="Escape"&&Te()},window.addEventListener("keydown",window.__docPreviewKeyHandler),document.getElementById("modal-copy-link-btn")?.addEventListener("click",s=>{Je(t,s.currentTarget)}),document.getElementById("modal-download-btn")?.addEventListener("click",()=>{W(t.id)}),document.getElementById("close-doc-preview-btn")?.addEventListener("click",()=>Te(!1)),document.getElementById("close-doc-preview-btn")?.focus({preventScroll:!0}),U.onclick=s=>{s.target===U&&Te(!1)};const _=document.getElementById("doc-viewer-viewport");if(!_)return;function be(){_.querySelectorAll("video, audio").forEach(s=>{try{s.pause(),s.removeAttribute("src"),s.load()}catch{}}),_.querySelectorAll("canvas").forEach(s=>{try{s.width=0,s.height=0}catch{}}),_.querySelectorAll("img").forEach(s=>{try{s.removeAttribute("src")}catch{}}),_.querySelectorAll("iframe, object").forEach(s=>{try{s.src="about:blank",s.data="about:blank"}catch{}}),Array.isArray(window.__docPreviewCleanups)&&(window.__docPreviewCleanups.forEach(s=>{try{s()}catch{}}),window.__docPreviewCleanups=[]);for(const s of Array.from(Le))if(!lt(s)){try{URL.revokeObjectURL(s)}catch{}Le.delete(s)}}function se(s){const a=document.getElementById("btn-engine-native"),m=document.getElementById("btn-engine-drive");a&&m&&(s==="native"?(a.style.background="var(--brand-teal, #0d6269)",a.style.color="#ffffff",m.style.background="transparent",m.style.color="var(--ink-soft, #475569)"):(m.style.background="var(--brand-teal, #0d6269)",m.style.color="#ffffff",a.style.background="transparent",a.style.color="var(--ink-soft, #475569)")),be(),_.innerHTML="",s==="drive"?T():fe()}function T(){oe?_.innerHTML=`
        <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e293b;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#94a3b8;font-size:12px;flex-wrap:wrap;gap:8px;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
              <span style="font-weight:700;color:#f8fafc;">${e("مستعرض Google Drive السحابي الرسمي","Official Google Drive Cloud Viewer")}</span>
            </div>
            <a href="${o(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" style="color:#38bdf8;background:transparent;border:none;cursor:pointer;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${f("external",12)} ${e("فتح في علامة تبويب جديدة","Open in New Tab")}
            </a>
          </div>
          <iframe 
            src="${o(oe)}" 
            style="flex:1;width:100%;height:100%;border:none;background:#ffffff;" 
            allow="autoplay; encrypted-media; fullscreen"
            title="Google Drive Preview"
          ></iframe>
        </div>
      `:(_.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:30px;box-sizing:border-box;">
          <div style="background:rgba(15,23,42,0.85);border:1px solid #334155;border-radius:14px;padding:32px 24px;max-width:480px;box-shadow:0 20px 40px rgba(0,0,0,0.5);">
            <div style="color:var(--teal, #0d6269);margin-bottom:14px;display:flex;justify-content:center;">${f("external",36)}</div>
            <h4 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#f8fafc;">${e("معاينة Google Drive السحابية","Google Drive Cloud Preview")}</h4>
            <p style="margin:0 0 18px;font-size:13px;color:#94a3b8;line-height:1.6;">
              ${e("هذا الملف مخزن في بيئة العمل المحلية أو كعينة هندسية، ولا يتوفر له رابط تضمين مباشر من Drive. نوصي باستخدام المستعرض المدمج فائق الدقة.","This file is hosted locally or as a demo showcase asset and does not have an active Google Drive embed link. We recommend using the high-fidelity native viewer.")}
            </p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" id="btn-revert-native" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${f("eye",13)} <span>${e("العودة للمستعرض المدمج","Back to Native Viewer")}</span>
              </button>
              <a href="${o(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-sm" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                ${f("external",13)} <span>${e("مجلد Google Drive","Google Drive Folder")}</span>
              </a>
            </div>
          </div>
        </div>
      `,document.getElementById("btn-revert-native")?.addEventListener("click",()=>se("native")))}function O({title:s,subtitle:a,headerBg:m,badgeText:h,noteText:g,primaryDownloadLabel:p}){const y=Oe(t.createdAt||t.created_at||t.uploadedAt),v=t.status||"draft",i=t.id&&!M?le(t.id,"?thumbnail=1&size=800"):"";_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink, #0f172a);overflow:hidden;">
        <div style="background:${m};color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:${m};width:34px;height:34px;border-radius:8px;font-weight:900;font-size:13px;flex-shrink:0;">${o(h)}</div>
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">${o(a)} • ${o(L)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="honest-card-header-dl" style="background:#ffffff;color:${m};border:none;padding:6px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${f("download",13)} ${o(p||e("تنزيل الملف الأصلي","Download Original"))}
          </button>
        </div>

        <div style="flex:1;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;" class="touch-scroll doc-custom-scrollbar">
          <div style="max-width:560px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
            ${i?`<img id="honest-card-thumb" src="${o(i)}" crossorigin="use-credentials" alt="" style="display:none;max-width:100%;max-height:220px;margin:0 auto 16px;border-radius:10px;border:1px solid var(--line, #e2e8f0);object-fit:contain;background:#ffffff;" />`:""}
            <div id="honest-card-badge" style="width:68px;height:68px;margin:0 auto 16px;border-radius:16px;background:${l.bg};color:${l.color};border:2px solid ${l.border};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;">
              ${o(l.ext)}
            </div>
            <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--ink, #0f172a);word-break:break-word;">${o(s||t.originalName)}</h3>
            <p style="margin:0 0 18px;font-size:13px;line-height:1.65;color:var(--ink-soft, #475569);">${o(g)}</p>

            <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(120px, 1fr));gap:10px;text-align:start;background:var(--surface, #ffffff);border:1px solid var(--line, #e2e8f0);border-radius:12px;padding:12px 14px;margin-bottom:20px;font-size:12px;">
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الإصدار","Revision")}</div><div style="font-weight:800;">${o(c)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الحجم","Size")}</div><div style="font-weight:800;">${o(L)}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("التخصص","Discipline")}</div><div style="font-weight:800;">${o(e(P.labelAr,P.labelEn))}</div></div>
              <div><div style="color:var(--muted, #64748b);font-size:11px;">${e("الحالة","Status")}</div><div><span class="status-badge ${o(v)}" style="font-size:10px;padding:2px 8px;">${o(Me(v))}</span></div></div>
              ${y?`<div><div style="color:var(--muted, #64748b);font-size:11px;">${e("التاريخ","Date")}</div><div style="font-weight:700;">${o(y)}</div></div>`:""}
            </div>

            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="honest-card-cta-dl" style="padding:10px 20px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
                ${f("download",14)} ${o(p||e("تنزيل الملف","Download File"))} (${o(L)})
              </button>
              ${oe?`
                <button type="button" class="btn btn-soft" id="honest-card-drive-btn" style="padding:10px 18px;border-radius:8px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
                  ${f("external",14)} ${e("عرض عبر Google Drive","Preview via Google Drive")}
                </button>
              `:""}
            </div>
          </div>
        </div>
      </div>
    `;const u=document.getElementById("honest-card-thumb"),z=document.getElementById("honest-card-badge");u&&(u.addEventListener("load",()=>{u.style.display="block",z&&(z.style.display="none")}),u.addEventListener("error",()=>u.remove())),document.getElementById("honest-card-header-dl")?.addEventListener("click",()=>W(t.id)),document.getElementById("honest-card-cta-dl")?.addEventListener("click",()=>W(t.id)),document.getElementById("honest-card-drive-btn")?.addEventListener("click",()=>se("drive"))}async function R(s,a,m=524288){const h=s.includes("/api/"),g=await fetch(s,{...h?{credentials:"include",headers:{Range:`bytes=0-${m-1}`}}:{},signal:a});if(!g.ok&&g.status!==206)throw new Error(`HTTP ${g.status}`);if(!g.body||typeof g.body.getReader!="function"){const z=await g.text();return{text:z.slice(0,m),truncated:z.length>m}}const p=g.body.getReader(),y=new TextDecoder("utf-8");let v="",i=0,u=g.status===206;try{for(;;){const{done:z,value:k}=await p.read();if(z)break;if(k&&k.byteLength){const S=m-i;if(k.byteLength>=S){v+=y.decode(k.subarray(0,S),{stream:!1}),i+=S,u=!0;try{await p.cancel()}catch{}break}i+=k.byteLength,v+=y.decode(k,{stream:!0})}}u||(v+=y.decode())}finally{try{p.releaseLock()}catch{}}return{text:v,truncated:u}}function fe(){const s=new AbortController;if(window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>s.abort()),$){const a=t.status||"draft",m=M?e("عينة استعراضية معتمدة","Demo Showcase Blueprint"):Me(a);_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#1e242c;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #334155;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="font-weight:900;color:#dc2626;background:rgba(220,38,38,0.15);padding:3px 8px;border-radius:4px;">PDF</span>
            <span style="font-weight:700;color:#38bdf8;">${e("عارض مستندات PDF","PDF Document Viewer")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#2dd4bf;font-size:11px;">● ${o(m)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="pdf-open-newtab" style="background:#0284c7;color:#fff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ↗ ${e("نافذة كاملة مستقلة","Full Window")}
            </button>
            <button type="button" class="btn btn-sm" id="pdf-download-btn" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${f("download",12)} ${e("تنزيل PDF","Download PDF")}
            </button>
          </div>
        </div>

        <div id="pdf-frame-container" style="flex:1;width:100%;height:100%;background:#525659;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;">
          <div style="color:#e2e8f0;font-size:13px;font-weight:700;padding:24px;text-align:center;">
            ${e("جارٍ تحميل مستند PDF...","Loading PDF document...")}
          </div>
        </div>
      </div>
    `;let h=M?ce(t):"";const g=()=>{if(!M){window.open(le(t.id,"?stream=1"),"_blank");return}const v=h||le(t.id,"?stream=1");v&&(v.startsWith("blob:")||v.includes("/api/")?window.open(v,"_blank"):window.open(v,"_blank","noopener,noreferrer"))};document.getElementById("pdf-open-newtab")?.addEventListener("click",g),document.getElementById("pdf-download-btn")?.addEventListener("click",()=>{W(t.id)});const p=v=>{const i=document.getElementById("pdf-frame-container");if(!i||!i.isConnected)return;h=v;const u="#toolbar=1&navpanes=1&scrollbar=1",z=typeof navigator<"u"&&navigator.userAgent||"",k=/iPad|iPhone|iPod|Android/i.test(z)||typeof navigator<"u"&&navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||typeof window<"u"&&window.innerWidth<=768?`
        <div style="padding:8px 12px;background:#0f172a;border-bottom:1px solid #334155;color:#cbd5e1;font-size:11px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;flex-shrink:0;">
          <span>${e("على أجهزة الجوال/iOS قد تعرض المعاينة المدمجة الصفحة الأولى فقط.","On iOS/mobile browsers, inline PDF preview may show page 1 only.")}</span>
          <div style="display:inline-flex;gap:6px;flex-shrink:0;">
            <button type="button" class="btn btn-sm" id="pdf-mobile-open-btn" style="background:#0284c7;color:#fff;border:none;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${e("فتح PDF الكامل","Open Full PDF")}</button>
            <button type="button" class="btn btn-sm" id="pdf-mobile-dl-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;padding:4px 10px;border-radius:6px;font-weight:700;font-size:11px;">${e("تنزيل","Download")}</button>
          </div>
        </div>
      `:"";i.style.flexDirection="column",i.innerHTML=`
        ${k}
        <iframe
          id="pdf-native-frame"
          src="${o(v)}${u}"
          style="flex:1;width:100%;height:100%;border:none;display:block;background:#525659;"
          title="${o(t.originalName)}"
          allow="fullscreen"
        ></iframe>
      `,document.getElementById("pdf-mobile-open-btn")?.addEventListener("click",g),document.getElementById("pdf-mobile-dl-btn")?.addEventListener("click",()=>W(t.id))},y=()=>{const v=document.getElementById("pdf-frame-container");!v||!v.isConnected||(v.innerHTML=`
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#fff;text-align:center;padding:24px;max-width:480px;">
          <p style="margin-bottom:14px;font-size:14px;color:#e2e8f0;line-height:1.6;">
            ${e("تعذر تحميل المعاينة المدمجة لملف PDF. يمكنك تنزيله مباشرة أو فتحه عبر Google Drive.","Could not load embedded PDF preview. You can download it directly or open it via Google Drive.")}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary" id="pdf-fallback-dl" style="padding:8px 18px;font-weight:700;">
              ${f("download",14)} ${e("تنزيل PDF","Download PDF")}
            </button>
            ${oe?`
              <button type="button" class="btn btn-soft" id="pdf-fallback-drive" style="padding:8px 18px;font-weight:700;">
                ${f("external",14)} ${e("عرض عبر Google Drive","Open in Drive")}
              </button>
            `:""}
          </div>
        </div>
      `,document.getElementById("pdf-fallback-dl")?.addEventListener("click",()=>W(t.id)),document.getElementById("pdf-fallback-drive")?.addEventListener("click",()=>se("drive")))};M&&h?p(h):ze(t,s.signal).then(v=>{if(!s.signal.aborted)if(v.ok&&v.blobUrl){let i=v.blobUrl;if(v.blob&&v.blob.type!=="application/pdf"){const u=new Blob([v.blob],{type:"application/pdf"});i=URL.createObjectURL(u),ve(i)}p(i)}else y()}).catch(()=>{s.signal.aborted||y()});return}if(A){let xe=function(){const ae=H?.clientWidth||800,E=H?.clientHeight||600,F=Math.max(160,ae*Math.max(1,a)*.65),ie=Math.max(160,E*Math.max(1,a)*.65);h=Math.max(-F,Math.min(F,h)),g=Math.max(-ie,Math.min(ie,g))},de=function(){xe(),k&&(k.style.transform=`translate(${h}px, ${g}px) scale(${a}) rotate(${m}deg)`),Q&&(Q.textContent=`${Math.round(a*100)}%`)};_.innerHTML=`
      <div style="width:100%;height:100%;position:relative;display:flex;flex-direction:column;background:#0a0e14;user-select:none;">
        <div style="position:absolute;top:16px;left:50%;transform:translateX(-50%);max-width:calc(100% - 20px);flex-wrap:wrap;justify-content:center;box-sizing:border-box;background:rgba(15,23,42,0.88);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);padding:6px 12px;border-radius:30px;display:flex;align-items:center;gap:8px;z-index:20;box-shadow:0 10px 25px rgba(0,0,0,0.5);color:#fff;font-size:12px;">
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-in" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${e("تكبير","Zoom In")}">${f("plus",14)}</button>
          <span id="img-zoom-level" style="font-weight:700;min-width:44px;text-align:center;">100%</span>
          <button type="button" class="btn btn-ghost btn-sm" id="img-zoom-out" style="color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;" title="${e("تصغير","Zoom Out")}">${f("minus",14)}</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-rotate-btn" style="color:#38bdf8;padding:4px 8px;font-weight:700;" title="${e("تدوير 90 درجة","Rotate 90")}">↻ 90°</button>
          <button type="button" class="btn btn-ghost btn-sm" id="img-reset-btn" style="color:#fff;padding:4px 8px;font-weight:700;" title="${e("إعادة ضبط","Reset")}">⤢ 100%</button>
        </div>

        <div id="img-pan-viewport" style="flex:1;width:100%;height:100%;overflow:hidden;display:flex;align-items:center;justify-content:center;cursor:grab;position:relative;touch-action:none;">
          <div id="img-loading-state" style="color:#cbd5e1;font-size:13px;font-weight:700;">${e("جارٍ تحميل الصورة...","Loading image...")}</div>
          <img
            id="active-preview-img"
            src=""
            alt="${o(t.originalName)}"
            style="display:none;max-width:92%;max-height:88%;object-fit:contain;border-radius:8px;box-shadow:0 20px 50px rgba(0,0,0,0.7);transition:transform 0.08s ease;transform-origin:center center;pointer-events:none;"
          />
        </div>
      </div>
    `;let a=1,m=0,h=0,g=0,p=!1,y=0,v=0;const i=new Map;let u=0,z=1;const k=document.getElementById("active-preview-img"),S=document.getElementById("img-loading-state"),Q=document.getElementById("img-zoom-level"),H=document.getElementById("img-pan-viewport"),we=()=>{!S||!S.isConnected||(k&&(k.style.display="none"),S.style.display="block",S.innerHTML=`
        <div style="text-align:center;padding:24px;">
          <p style="margin:0 0 12px;color:#e2e8f0;">${e("تعذر عرض هذه الصيغة مباشرة في هذا المتصفح. يمكنك تنزيل الصورة الأصلية.","This image format cannot be rendered natively in this browser. Download the original file.")}</p>
          <button type="button" class="btn btn-primary btn-sm" id="img-error-dl">${f("download",13)} ${e("تنزيل الصورة","Download Image")}</button>
        </div>
      `,document.getElementById("img-error-dl")?.addEventListener("click",()=>W(t.id)))},$e=async()=>{if(M||!t.id||s.signal.aborted)return!1;try{const ae=await fetch(le(t.id,"?thumbnail=1&size=1600"),{credentials:"include",signal:s.signal});if(!ae.ok)return!1;const E=await ae.blob(),F=!E.type||E.type==="application/octet-stream"?new Blob([E],{type:"image/jpeg"}):E;if(s.signal.aborted||!k||!k.isConnected)return!1;const ie=URL.createObjectURL(F);return ve(ie),k.src=ie,!0}catch{return!1}},ke=["heic","heif","tif","tiff"].includes(d);let Z=!1;if(k&&(k.addEventListener("load",()=>{s.signal.aborted||!k.isConnected||(a=1,m=0,h=0,g=0,de(),k.style.display="block",S&&S.isConnected&&(S.style.display="none"))}),k.addEventListener("error",async()=>{s.signal.aborted||!Z&&!M&&(Z=!0,await $e())||we()})),(async()=>{const ae=typeof navigator<"u"&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent||"");if(ke&&!ae&&!M&&(Z=!0,await $e()))return;const E=await ze(t,s.signal);if(!(s.signal.aborted||!k||!k.isConnected))if(E.ok&&E.blobUrl){let F=E.blobUrl;if(d==="svg"&&E.blob&&E.blob.type!=="image/svg+xml"){const ie=new Blob([E.blob],{type:"image/svg+xml"});F=URL.createObjectURL(ie),ve(F)}k.src=F}else if(M)k.src=ce(t);else{if(!Z&&(Z=!0,await $e()))return;we()}})().catch(()=>we()),document.getElementById("img-zoom-in")?.addEventListener("click",()=>{a=Math.min(5,a+.25),de()}),document.getElementById("img-zoom-out")?.addEventListener("click",()=>{a=Math.max(.4,a-.25),de()}),document.getElementById("img-rotate-btn")?.addEventListener("click",()=>{m=(m+90)%360,de()}),document.getElementById("img-reset-btn")?.addEventListener("click",()=>{a=1,m=0,h=0,g=0,de()}),H){H.addEventListener("wheel",E=>{E.preventDefault();const F=E.deltaY<0?.15:-.15;a=Math.max(.4,Math.min(5,a+F)),de()},{passive:!1}),H.addEventListener("pointerdown",E=>{i.set(E.pointerId,{x:E.clientX,y:E.clientY});try{H.setPointerCapture(E.pointerId)}catch{}if(i.size===2){const F=Array.from(i.values());u=Math.hypot(F[0].x-F[1].x,F[0].y-F[1].y)||1,z=a,p=!1}else i.size===1&&(p=!0,y=E.clientX-h,v=E.clientY-g,H.style.cursor="grabbing")}),H.addEventListener("pointermove",E=>{if(i.has(E.pointerId)&&i.set(E.pointerId,{x:E.clientX,y:E.clientY}),i.size===2){const F=Array.from(i.values()),ie=Math.hypot(F[0].x-F[1].x,F[0].y-F[1].y);u>0&&ie>0&&(a=Math.max(.4,Math.min(5,z*(ie/u))),de());return}p&&(h=E.clientX-y,g=E.clientY-v,de())});const ae=E=>{if(i.delete(E.pointerId),i.size===1){const F=Array.from(i.values())[0];p=!0,y=F.x-h,v=F.y-g}else p=!1,u=0,H.style.cursor="grab"};H.addEventListener("pointerup",ae),H.addEventListener("pointercancel",ae),H.addEventListener("dblclick",()=>{a=a===1?2:1,h=0,g=0,de()})}return}if(X){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;position:relative;background:#06090e;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:rgba(15,23,42,0.95);border-bottom:1px solid #1e293b;color:#e2e8f0;font-size:12px;z-index:10;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-weight:900;color:#8b5cf6;background:rgba(139,92,246,0.15);padding:3px 8px;border-radius:4px;">${o(l.ext)}</span>
            <span style="font-weight:700;color:#e2e8f0;">${e("مشغل الفيديو","Video Player")}</span>
            <span style="color:#64748b;">•</span>
            <span style="color:#94a3b8;">${o(L)}</span>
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
              ${f("eye",13)} <span>PiP</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="video-download-btn" style="padding:4px 12px;font-weight:700;font-size:11px;display:inline-flex;align-items:center;gap:4px;">
              ${f("download",13)} <span>${e("تنزيل الفيديو","Download Video")}</span>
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

        ${M?`
          <div style="padding:8px 16px;background:rgba(15,23,42,0.95);border-top:1px solid #1e293b;display:flex;align-items:center;gap:8px;overflow-x:auto;" class="touch-scroll">
            <span style="font-size:11px;color:#94a3b8;white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:4px;">${f("pin",12)} <span>${e("محطات الجولة:","Keyframes:")}</span></span>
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
    `;const a=document.getElementById("darc-main-video-player");if(a){const m=document.getElementById("video-loading-overlay"),h=()=>{m&&m.isConnected&&(m.style.display="none")};a.addEventListener("loadedmetadata",h),a.addEventListener("canplay",h),a.addEventListener("playing",h);const g=()=>{h();const p=document.getElementById("video-player-stage");!p||!p.isConnected||(p.innerHTML=`
          <div style="color:#e2e8f0;text-align:center;padding:24px;max-width:460px;">
            <p style="margin:0 0 12px;line-height:1.6;">${d==="mov"?e("هذا الفيديو بصيغة MOV (قد يستخدم ترميز HEVC غير مدعوم في هذا المتصفح). يمكنك تنزيله أو تشغيله في Safari.","This MOV video may use a codec (e.g. HEVC) unsupported in this browser. Download it or open in Safari."):e("تعذر تشغيل الفيديو داخل المستعرض.","Could not stream video in browser.")}</p>
            <button type="button" class="btn btn-primary btn-sm" id="video-err-dl">${f("download",13)} ${e("تنزيل الفيديو","Download Video")}</button>
          </div>
        `,document.getElementById("video-err-dl")?.addEventListener("click",()=>W(t.id)))};if(M)a.src=ce(t);else{let p=!1;a.crossOrigin="use-credentials",a.poster=le(t.id,"?thumbnail=1&size=1600"),a.addEventListener("error",()=>{if(!(!p&&(!t.size||t.size<=26214400))||s.signal.aborted){g();return}p=!0,ze(t,s.signal).then(y=>{s.signal.aborted||!a.isConnected||(y.ok&&y.blobUrl?(a.removeAttribute("crossorigin"),a.src=y.blobUrl):g())}).catch(()=>g())}),a.src=le(t.id,"?stream=1")}document.querySelectorAll(".video-jump-btn").forEach(p=>{p.addEventListener("click",()=>{const y=parseFloat(p.dataset.sec||"0");a.currentTime=y,a.play().catch(()=>{})})}),document.getElementById("video-playback-rate")?.addEventListener("change",p=>{a.playbackRate=parseFloat(p.target.value||"1")}),document.getElementById("video-pip-btn")?.addEventListener("click",async()=>{try{document.pictureInPictureElement?await document.exitPictureInPicture():a.requestPictureInPicture&&await a.requestPictureInPicture()}catch{}})}document.getElementById("video-download-btn")?.addEventListener("click",()=>W(t.id));return}if(q){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;background:var(--surface, #ffffff);color:var(--ink, #0f172a);">
        <div style="max-width:520px;width:100%;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:16px;padding:28px 24px;text-align:center;">
          <div style="width:60px;height:60px;margin:0 auto 14px;border-radius:14px;background:rgba(139,92,246,0.12);color:#7c3aed;display:flex;align-items:center;justify-content:center;font-weight:900;">${o(l.ext)}</div>
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;word-break:break-word;">${o(t.originalName)}</h3>
          <div style="font-size:12px;color:var(--muted, #64748b);margin-bottom:18px;">${o(L)} • ${o(c)}</div>
          <div id="audio-player-container" style="margin-bottom:18px;color:var(--muted, #64748b);font-size:12px;">
            ${e("جارٍ تحميل الملف الصوتي...","Loading audio stream...")}
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="audio-download-btn" style="display:inline-flex;align-items:center;gap:6px;">
            ${f("download",13)} ${e("تنزيل الملف الصوتي","Download Audio")}
          </button>
        </div>
      </div>
    `,document.getElementById("audio-download-btn")?.addEventListener("click",()=>W(t.id));const a=document.getElementById("audio-player-container");if(a){const m=(h,g)=>{a.innerHTML="";const p=document.createElement("audio");return p.id="darc-main-audio-player",p.controls=!0,p.autoplay=!0,p.preload="metadata",p.style.width="100%",g&&(p.crossOrigin="use-credentials"),p.src=h,a.appendChild(p),p};if(M){const h=ce(t);h&&m(h,!1)}else{let h=!1;m(le(t.id,"?stream=1"),!0)?.addEventListener("error",()=>{if(h||s.signal.aborted){a.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button.");return}h=!0,ze(t,s.signal).then(g=>{s.signal.aborted||!a.isConnected||(g.ok&&g.blobUrl?m(g.blobUrl,!1):a.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))}).catch(()=>{a.isConnected&&(a.textContent=e("تعذر تشغيل الملف الصوتي. استخدم زر التنزيل.","Could not stream audio. Use the Download button."))})})}}return}if(D){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:#0f766e;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;">
            <span style="background:#ffffff;color:#0f766e;padding:4px 8px;border-radius:6px;font-weight:900;font-size:12px;">CSV</span>
            <span style="font-weight:800;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o(t.originalName)}</span>
          </div>
          <button type="button" class="btn btn-sm" id="csv-download-btn" style="background:#ffffff;color:#0f766e;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
            ${f("download",13)} ${e("تنزيل CSV","Download CSV")}
          </button>
        </div>
        <div id="csv-viewer-body" style="flex:1;overflow:auto;padding:16px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${e("جارٍ قراءة بيانات الجدول...","Loading CSV table...")}</div>
        </div>
      </div>
    `,document.getElementById("csv-download-btn")?.addEventListener("click",()=>W(t.id));const a=m=>{const h=[];let g=[],p="",y=!1;for(let v=0;v<m.length;v++){const i=m[v],u=m[v+1];y?i==='"'&&u==='"'?(p+='"',v++):i==='"'?y=!1:p+=i:i==='"'?y=!0:i===","?(g.push(p),p=""):i==="\r"&&u===`
`?(g.push(p),h.push(g),g=[],p="",v++):i===`
`||i==="\r"?(g.push(p),h.push(g),g=[],p=""):p+=i}return(p.length||g.length)&&(g.push(p),h.push(g)),h.filter(v=>v.some(i=>i.trim()!==""))};R(ce(t),s.signal,524288).then(({text:m,truncated:h})=>{const g=document.getElementById("csv-viewer-body");if(s.signal.aborted||!g||!g.isConnected)return;const p=a(m),y=p.length>500,v=p.slice(0,500),i=h||y;if(!v.length){g.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("ملف CSV فارغ.","CSV file is empty.")}</div>`;return}const u=v[0],z=v.slice(1);g.innerHTML=`
          ${i?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${e("يتم عرض أول 512 كيلوبايت / 500 صف فقط للأداء.","Showing first 512 KB / 500 rows for performance.")}</div>`:""}
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--surface-soft, #f1f5f9);border-bottom:2px solid var(--line, #cbd5e1);">
                ${u.map(k=>`<th style="padding:8px 12px;text-align:start;font-weight:800;white-space:nowrap;">${o(k)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${z.map(k=>`
                <tr style="border-bottom:1px solid var(--line, #e2e8f0);">
                  ${u.map((S,Q)=>`<td style="padding:8px 12px;">${o(k[Q]??"")}</td>`).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        `}).catch(()=>{const m=document.getElementById("csv-viewer-body");m&&m.isConnected&&(m.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("تعذر قراءة ملف CSV. استخدم زر التنزيل.","Could not load CSV data. Use the Download button.")}</div>`)});return}if(te){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <div style="background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);padding:10px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
            <span style="background:${l.bg};color:${l.color};border:1px solid ${l.border};padding:2px 8px;border-radius:6px;font-weight:800;font-size:11px;flex-shrink:0;">${o(l.ext)}</span>
            <span style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${o(t.originalName)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-soft btn-sm" id="text-copy-btn" disabled>${f("copy",13)} ${e("نسخ المحتوى","Copy Text")}</button>
            <button type="button" class="btn btn-primary btn-sm" id="text-download-btn">${f("download",13)} ${e("تنزيل","Download")}</button>
          </div>
        </div>
        <div id="text-viewer-body" style="flex:1;overflow:auto;padding:18px;" class="touch-scroll doc-custom-scrollbar">
          <div style="padding:24px;text-align:center;color:var(--muted, #64748b);font-size:13px;">${e("جارٍ تحميل محتوى الملف...","Loading file content...")}</div>
        </div>
      </div>
    `,document.getElementById("text-download-btn")?.addEventListener("click",()=>W(t.id)),R(ce(t),s.signal,524288).then(({text:a,truncated:m})=>{const h=document.getElementById("text-viewer-body");if(s.signal.aborted||!h||!h.isConnected)return;let g=a;if(d==="json"&&!m)try{g=JSON.stringify(JSON.parse(g),null,2)}catch{}const p=["json","xml","yaml","yml","sql","css","scss","ts","py","ini"].includes(d)?"ltr":"auto";let y="";if(d==="ics"){const i=g.replace(/\r?\n[ \t]/g,""),u=H=>{const xe=i.match(new RegExp(`^${H}(?:;[^:]*)?:(.*)$`,"im"));return xe?xe[1].trim().replace(/\\n/g," ").replace(/\\,/g,","):""},z=u("SUMMARY"),k=u("DTSTART"),S=u("DTEND"),Q=u("LOCATION");(z||k||Q)&&(y=`
              <div style="margin-bottom:14px;padding:12px 14px;background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;display:grid;gap:6px;font-size:12px;">
                <div style="display:flex;align-items:center;gap:6px;font-weight:800;color:var(--teal, #0d6269);">${f("calendar",14)} <span>${o(z||e("حدث تقويم","Calendar Event"))}</span></div>
                ${k?`<div><strong>${e("البداية:","Start:")}</strong> <span dir="ltr">${o(k)}</span>${S?` · <strong>${e("النهاية:","End:")}</strong> <span dir="ltr">${o(S)}</span>`:""}</div>`:""}
                ${Q?`<div><strong>${e("الموقع:","Location:")}</strong> ${o(Q)}</div>`:""}
              </div>
            `)}h.innerHTML=`
          ${m?`<div style="margin-bottom:10px;font-size:12px;color:var(--amber, #d97706);">${e("تم اقتطاع العرض عند 512 كيلوبايت للأداء.","Preview truncated at 512 KB for performance.")}</div>`:""}
          ${y}
          <pre dir="${p}" style="margin:0;white-space:pre-wrap;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12.5px;line-height:1.6;color:var(--ink, #0f172a);background:var(--surface-soft, #f8fafc);border:1px solid var(--line, #e2e8f0);border-radius:10px;padding:16px;">${o(g)}</pre>
        `;const v=document.getElementById("text-copy-btn");v&&(v.disabled=!1,v.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(g),pe(e("تم نسخ محتوى الملف.","Copied text to clipboard."))}catch{}}))}).catch(()=>{const a=document.getElementById("text-viewer-body");a&&a.isConnected&&(a.innerHTML=`<div style="padding:24px;text-align:center;color:var(--muted);">${e("تعذر قراءة محتوى الملف. استخدم زر التنزيل.","Could not load text content. Use the Download button.")}</div>`)});return}if(B||n){if(!M&&(d!=="dxf"||(t.size||0)>15728640)){O({title:t.originalName,subtitle:n?e("نموذج BIM هندسي","BIM Engineering Model"):e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:l.ext,noteText:d==="dxf"?e("حجم ملف DXF يتجاوز 15 ميجابايت، وللحفاظ على أداء المتصفح نوصي بتنزيله أو عرضه عبر برنامج AutoCAD أو Google Drive.","This DXF file exceeds 15 MB. To keep browser performance smooth, download the original file for AutoCAD or preview via Google Drive."):e("ملفات CAD / BIM الثنائية (مثل DWG و RVT و IFC) تتطلب تطبيقاً هندسياً متخصصاً أو معاينة Google Drive. يمكنك تنزيل الملف الأصلي أو التبديل إلى Google Drive.","Binary CAD / BIM files (such as DWG, RVT, and IFC) require dedicated desktop software or Google Drive Cloud Preview. Download the original file or switch to Google Drive."),primaryDownloadLabel:e("تنزيل ملف CAD / BIM","Download CAD / BIM")});return}let a=null;const m=ce(t),h={WALLS:"#4ade80",COLUMNS:"#f87171",AXES:"#38bdf8",DIMS:"#f472b6",DOORS:"#facc15",WINDOWS:"#60a5fa"},g=`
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
              ${f("compass",13)} <span>CAD 2D</span>
            </span>
            <span style="font-weight:700;color:#f8fafc;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(t.originalName)}">${o(t.originalName)}</span>
            <span style="color:#64748b;flex-shrink:0;">•</span>
            <span id="cad-coords" style="font-family:monospace;color:#38bdf8;font-size:11px;flex-shrink:0;">X: 0.00m | Y: 0.00m</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="cad-zoom-in" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${f("plus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-zoom-out" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;display:inline-flex;align-items:center;">${f("minus",14)}</button>
            <button type="button" class="btn btn-sm" id="cad-reset" style="background:#1e293b;border:1px solid #334155;color:#fff;padding:4px 8px;font-weight:700;">⤢ 100%</button>
            <button type="button" class="btn btn-sm" id="cad-download-btn" style="background:#0284c7;border:none;color:#fff;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
              ${f("download",13)} <span>${e("تنزيل DWG / DXF","Download CAD")}</span>
            </button>
          </div>
        </div>

        <!-- Layer Toggles Bar -->
        <div class="cad-layer-bar touch-scroll" style="padding:6px 16px;background:rgba(12,16,21,0.9);border-bottom:1px solid #1e293b;display:flex;align-items:center;gap:12px;font-size:11px;color:#94a3b8;overflow-x:auto;">
          <span style="font-weight:700;color:#cbd5e1;">${e("الطبقات:","Layers:")}</span>
          ${g}
        </div>

        <!-- Interactive 2D Vector CAD Canvas -->
        <div id="cad-canvas-box" style="flex:1;width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;touch-action:none;">
          <canvas id="cad-canvas" style="display:block;width:100%;height:100%;"></canvas>
        </div>
      </div>
    `;const p=document.getElementById("cad-canvas"),y=document.getElementById("cad-canvas-box"),v=document.getElementById("cad-coords");if(p&&y){let ke=function(){const C=Math.min(window.devicePixelRatio||1,2);p.width=y.clientWidth*C,p.height=y.clientHeight*C,Z()},Z=function(){if(!i||!p.isConnected)return;const C=Math.min(window.devicePixelRatio||1,2),G=p.width/C,ue=p.height/C;i.save(),i.scale(C,C),i.clearRect(0,0,G,ue),i.fillStyle="#0b1016",i.fillRect(0,0,G,ue),i.translate(G/2+z,ue/2+k),i.scale(u,u),i.lineWidth=1/u,i.strokeStyle="rgba(255, 255, 255, 0.04)";for(let w=-400;w<=400;w+=20)i.beginPath(),i.moveTo(w,-300),i.lineTo(w,300),i.stroke();for(let w=-300;w<=300;w+=20)i.beginPath(),i.moveTo(-400,w),i.lineTo(400,w),i.stroke();i.strokeStyle="rgba(2, 132, 199, 0.12)";for(let w=-400;w<=400;w+=100)i.beginPath(),i.moveTo(w,-300),i.lineTo(w,300),i.stroke();for(let w=-300;w<=300;w+=100)i.beginPath(),i.moveTo(-400,w),i.lineTo(400,w),i.stroke();if(a&&a.entities&&a.entities.length>0){const w=new Set;_.querySelectorAll(".cad-layer-chk:checked").forEach(I=>w.add(I.dataset.cadLayer)),a.entities.forEach(I=>{if(!w.has(I.layer))return;const me=h[(I.layer||"").toUpperCase()]||"#38bdf8";if(I.type==="LINE"&&Number.isFinite(I.x1)&&Number.isFinite(I.y1)&&Number.isFinite(I.x2)&&Number.isFinite(I.y2))i.beginPath(),i.moveTo(I.x1*20,-I.y1*20),i.lineTo(I.x2*20,-I.y2*20),i.strokeStyle=me,i.lineWidth=Math.max(1,2.5/u),i.stroke();else if(I.type==="POINT"&&Number.isFinite(I.x1)&&Number.isFinite(I.y1)){i.fillStyle=me,i.strokeStyle="#ffffff",i.lineWidth=1/u;const re=Math.max(6,12/u);i.fillRect(I.x1*20-re/2,-I.y1*20-re/2,re,re),i.strokeRect(I.x1*20-re/2,-I.y1*20-re/2,re,re)}else if(I.type==="CIRCLE"&&Number.isFinite(I.x1)&&Number.isFinite(I.y1)){const re=Math.max(1,(Number.isFinite(I.radius)&&I.radius>0?I.radius:1)*20);i.beginPath(),i.arc(I.x1*20,-I.y1*20,re,0,Math.PI*2),i.strokeStyle=me,i.lineWidth=Math.max(1,2/u),i.stroke()}}),i.restore();return}if(!M){i.restore();return}const ne=[{label:"1",x:-240},{label:"2",x:-120},{label:"3",x:0},{label:"4",x:120},{label:"5",x:240}],ge=[{label:"A",y:-160},{label:"B",y:-60},{label:"C",y:60},{label:"D",y:160}];if(xe?.checked&&(i.strokeStyle="rgba(56, 189, 248, 0.55)",i.setLineDash([8/u,4/u,2/u,4/u]),i.lineWidth=1.2/u,ne.forEach(w=>{i.beginPath(),i.moveTo(w.x,-210),i.lineTo(w.x,210),i.stroke(),i.setLineDash([]),i.fillStyle="#0284c7",i.beginPath(),i.arc(w.x,-225,12,0,Math.PI*2),i.arc(w.x,225,12,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(w.label,w.x,-225),i.fillText(w.label,w.x,225),i.setLineDash([8/u,4/u,2/u,4/u])}),ge.forEach(w=>{i.beginPath(),i.moveTo(-290,w.y),i.lineTo(290,w.y),i.stroke(),i.setLineDash([]),i.fillStyle="#0284c7",i.beginPath(),i.arc(-305,w.y,12,0,Math.PI*2),i.arc(305,w.y,12,0,Math.PI*2),i.fill(),i.fillStyle="#ffffff",i.font="bold 11px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText(w.label,-305,w.y),i.fillText(w.label,305,w.y),i.setLineDash([8/u,4/u,2/u,4/u])}),i.setLineDash([])),we?.checked&&(i.strokeStyle="#facc15",i.lineWidth=2.5/u,i.strokeRect(-240,-160,480,320),i.strokeRect(-120,-160,240,100),i.strokeRect(-240,60,240,100),i.strokeStyle="#38bdf8",i.strokeRect(120,60,140,100)),de?.checked&&(i.fillStyle="#4ade80",i.strokeStyle="#ffffff",i.lineWidth=1/u,ne.forEach(w=>{ge.forEach(I=>{i.fillRect(w.x-9,I.y-9,18,18),i.strokeRect(w.x-9,I.y-9,18,18),i.beginPath(),i.moveTo(w.x-9,I.y-9),i.lineTo(w.x+9,I.y+9),i.stroke()})})),$e?.checked){i.strokeStyle="#f472b6",i.fillStyle="#f472b6",i.lineWidth=1.2/u,i.font="bold 10px monospace",i.textAlign="center";for(let w=0;w<ne.length-1;w++){const I=ne[w].x,me=ne[w+1].x,re=(I+me)/2;i.beginPath(),i.moveTo(I,-190),i.lineTo(me,-190),i.stroke(),i.fillText("6.00m",re,-196)}}i.restore()};const i=p.getContext("2d");let u=1,z=0,k=0,S=!1,Q=0,H=0;const xe=document.getElementById("layer-axes"),de=document.getElementById("layer-columns"),we=document.getElementById("layer-walls"),$e=document.getElementById("layer-dims");m&&typeof window<"u"&&window.fetch&&fetch(m,{...m.includes("/api/")?{credentials:"include"}:{},signal:s.signal}).then(C=>C.ok?C.text():"").then(C=>{if(!(s.signal.aborted||!p.isConnected)){if(C&&!C.startsWith("AutoCAD Binary DXF")&&(C.includes("SECTION")||C.includes("ENTITIES"))){const G=tt(C);if(G&&G.entities&&G.entities.length>0){a=G;const ue=_.querySelector(".cad-layer-bar");ue&&(ue.innerHTML=`<span style="font-weight:700;color:#cbd5e1;">${e("الطبقات:","Layers:")}</span>`+G.layers.map((ne,ge)=>`
                        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:${h[ne.toUpperCase()]||`hsl(${ge*75%360}, 85%, 65%)`};font-weight:700;">
                          <input type="checkbox" class="cad-layer-chk" data-cad-layer="${o(ne)}" checked style="cursor:pointer;" /> ${o(ne)}
                        </label>
                      `).join(""),ue.querySelectorAll(".cad-layer-chk").forEach(ne=>ne.addEventListener("change",Z))),Z();return}}M||O({title:t.originalName,subtitle:e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:l.ext,noteText:e("تعذر تحليل هذا الملف كـ DXF نصي داخل المتصفح. يمكنك تنزيل الملف الأصلي وفتحه عبر برنامج AutoCAD أو معاينته عبر Google Drive.","This file could not be parsed as ASCII DXF in the browser. You can download the original file for AutoCAD or preview via Google Drive."),primaryDownloadLabel:e("تنزيل ملف CAD","Download CAD")})}}).catch(()=>{!s.signal.aborted&&!M&&O({title:t.originalName,subtitle:e("ملف رسم هندسي CAD","CAD Engineering Drawing"),headerBg:"#0284c7",badgeText:l.ext,noteText:e("تعذر تحميل ملف DXF للمعاينة المباشرة. يمكنك تنزيله مباشرة.","Could not fetch DXF data for inline preview. You can download the file directly."),primaryDownloadLabel:e("تنزيل ملف CAD","Download CAD")})});const ae=setTimeout(ke,50);window.addEventListener("resize",ke),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>{clearTimeout(ae),window.removeEventListener("resize",ke)}),_.querySelectorAll(".cad-layer-chk, #layer-axes, #layer-columns, #layer-walls, #layer-dims").forEach(C=>{C?.addEventListener("change",Z)});const E=new Map;let F=0,ie=1;document.getElementById("cad-zoom-in")?.addEventListener("click",()=>{u=Math.min(4,u*1.25),Z()}),document.getElementById("cad-zoom-out")?.addEventListener("click",()=>{u=Math.max(.3,u*.8),Z()}),document.getElementById("cad-reset")?.addEventListener("click",()=>{u=1,z=0,k=0,Z()}),y.addEventListener("wheel",C=>{C.preventDefault();const G=C.deltaY<0?1.15:.87;u=Math.max(.3,Math.min(4,u*G)),Z()},{passive:!1}),y.addEventListener("pointerdown",C=>{E.set(C.pointerId,{x:C.clientX,y:C.clientY});try{y.setPointerCapture(C.pointerId)}catch{}if(E.size===2){const G=Array.from(E.values());F=Math.hypot(G[0].x-G[1].x,G[0].y-G[1].y)||1,ie=u,S=!1}else S=!0,Q=C.clientX-z,H=C.clientY-k,y.style.cursor="grabbing"}),y.addEventListener("pointermove",C=>{E.has(C.pointerId)&&E.set(C.pointerId,{x:C.clientX,y:C.clientY});const G=y.getBoundingClientRect(),ue=((C.clientX-G.left-G.width/2-z)/u/20).toFixed(2),ne=((C.clientY-G.top-G.height/2-k)/u/20).toFixed(2);if(v&&(v.textContent=`X: ${ue}m | Y: ${ne}m`),E.size===2){const ge=Array.from(E.values()),w=Math.hypot(ge[0].x-ge[1].x,ge[0].y-ge[1].y);F>0&&w>0&&(u=Math.max(.3,Math.min(4,ie*(w/F))),Z());return}S&&(z=C.clientX-Q,k=C.clientY-H,Z())});const We=C=>{E.delete(C.pointerId),E.size<2&&(F=0),S=!1,y.style.cursor="crosshair"};y.addEventListener("pointerup",We),y.addEventListener("pointercancel",We)}document.getElementById("cad-download-btn")?.addEventListener("click",()=>W(t.id));return}if(V){let g=function(){const p=a[m],y=h.toLowerCase().trim(),v=p.rows.filter(S=>y?S.code.toLowerCase().includes(y)||S.desc.toLowerCase().includes(y)||S.unit.toLowerCase().includes(y):!0),i=v.reduce((S,Q)=>S+Q.total,0),u=document.getElementById("excel-interactive-table-body"),z=document.getElementById("excel-sheet-subtotal"),k=document.getElementById("excel-filtered-count");k&&(k.textContent=`${v.length} ${e("بند","items")}`),z&&(z.textContent=`${i.toLocaleString()} ${e("ر.س","SAR")}`),u&&(u.innerHTML=v.map(S=>`
          <tr style="border-bottom:1px solid var(--line, #e2e8f0);transition:background 0.15s ease;">
            <td style="padding:10px 14px;font-weight:800;font-family:monospace;color:var(--brand-teal, #0d6269);white-space:nowrap;">${o(S.code)}</td>
            <td style="padding:10px 14px;color:var(--ink, #0f172a);font-weight:600;min-width:240px;line-height:1.5;">${o(S.desc)}</td>
            <td style="padding:10px 14px;text-align:center;color:var(--ink-soft, #475569);font-weight:700;">${o(S.unit)}</td>
            <td style="padding:10px 14px;text-align:center;font-weight:800;font-variant-numeric:tabular-nums;">${S.qty.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:700;font-variant-numeric:tabular-nums;">${S.rate.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:end;font-weight:900;color:#107c41;font-variant-numeric:tabular-nums;">${S.total.toLocaleString()}</td>
            <td style="padding:10px 14px;text-align:center;">
              <span class="status-badge approved" style="font-size:10px;padding:2px 8px;font-weight:800;display:inline-flex;align-items:center;gap:4px;">${f("check",11)} ${e("معتمد","Approved")}</span>
            </td>
          </tr>
        `).join(""))};if(!M){O({title:t.originalName,subtitle:e("جدول بيانات Microsoft Excel","Microsoft Excel Spreadsheet"),headerBg:"#107c41",badgeText:"XLSX",noteText:e("ملفات جداول البيانات الثنائية (XLS / XLSX) لا تُعرض ببيانات نموذجية. يمكنك تنزيل الملف الأصلي مباشرة أو عرضه عبر Google Drive إن كان متصلاً.","Binary Excel spreadsheets (XLS / XLSX) are never replaced with mock data. Download the original file directly or preview via Google Drive when linked."),primaryDownloadLabel:e("تنزيل ملف Excel","Download Spreadsheet")});return}const a=[{id:"structural",title:e("أعمال الهيكل الإنشائي والعظم","Structural & Concrete Works"),rows:[{code:"01.01",desc:e("حفر وتجهيز الموقع وترحيل المخلفات لعمق التأسيس","Excavation & site prep to foundation depth"),unit:"م3",qty:1200,rate:45,total:54e3,status:"approved"},{code:"01.02",desc:e("خرسانة عادية للنظافة C20 سمك 10سم أسفل القواعد","Plain blinding concrete C20 (100mm) under footings"),unit:"م3",qty:180,rate:280,total:50400,status:"approved"},{code:"01.03",desc:e("خرسانة مسلحة للقواعد والرقاب C35 مقاوم للأملاح والكلوريدات","Reinforced concrete C35 SRC for footings and column necks"),unit:"م3",qty:420,rate:390,total:163800,status:"approved"},{code:"01.04",desc:e("حديد تسليح عالي المقاومة مشوه Grade 60 (ASTM A615)","Deformed high-strength rebar Grade 60 (ASTM A615)"),unit:"طن",qty:48,rate:3250,total:156e3,status:"approved"},{code:"01.05",desc:e("خرسانة مسلحة للأعمدة والجدران الاستنادية C40","Reinforced concrete C40 for columns and retaining walls"),unit:"م3",qty:260,rate:420,total:109200,status:"approved"},{code:"01.06",desc:e("عوازل مائية للقواعد ورقاب الأعمدة دهان بيتوميني وممبرين 4مم","Waterproofing bituminous primer + 4mm modified bitumen membrane"),unit:"م2",qty:850,rate:65,total:55250,status:"approved"},{code:"01.07",desc:e("أسقف خرسانية هوردي ولاكمرية Flat Slab مع كمرات ساقطة","Hollow-block and flat slab concrete with drop beams"),unit:"م3",qty:520,rate:410,total:213200,status:"approved"}]},{id:"finishes",title:e("التشطيبات المعمارية الفاخرة","Architectural Finishes"),rows:[{code:"02.01",desc:e("تكسيات حجر ترافنتينو إيطالي نخب أول للواجهات الخارجية","Italian Travertine stone cladding for exterior facades"),unit:"م2",qty:640,rate:480,total:307200,status:"approved"},{code:"02.02",desc:e("واجهات زجاجية مزدوجة معزولة حرارياً كيرتن وول قطاع Schüco","Double-glazed thermally broken curtain walls (Schüco profile)"),unit:"م2",qty:220,rate:1150,total:253e3,status:"approved"},{code:"02.03",desc:e("أرضيات رخام ستاتوريو إيطالي للمجالس والصالات الرئيسية","Statuario Italian marble flooring for main majlis & halls"),unit:"م2",qty:380,rate:620,total:235600,status:"approved"},{code:"02.04",desc:e("أسقف معلقة جبسية مقاومة للرطوبة مع مسارات إنارة مغناطيسية","Moisture-resistant gypsum ceilings with magnetic track lighting"),unit:"م2",qty:580,rate:195,total:113100,status:"approved"},{code:"02.05",desc:e("أبواب خشب جوز طبيعي بارتفاع 3.20م مع أقفال ذكية وكوالين خفية","Natural walnut flush doors (3.2m height) with concealed hinges"),unit:"عدد",qty:18,rate:4800,total:86400,status:"approved"},{code:"02.06",desc:e("دهانات داخلية ميكرو سمنت ديكوري فاخر للممرات والصالات","Luxury decorative microcement internal wall finishes"),unit:"م2",qty:1200,rate:85,total:102e3,status:"approved"}]},{id:"mep",title:e("الأنظمة الكهروميكانيكية والتكييف","MEP & HVAC Systems"),rows:[{code:"03.01",desc:e("نظام تكييف مركزي مخفي VRF إنفرتر مع تحكم ذكي غرفي","Inverter VRF central concealed AC system with smart zone thermostats"),unit:"نظام",qty:1,rate:28e4,total:28e4,status:"approved"},{code:"03.02",desc:e("شبكة التغذية والصرف الصحي أنابيب بولي بروبلين ألماني عازل للصوت","Acoustic PPR plumbing & drainage networks with booster pumps"),unit:"مقطوعية",qty:1,rate:95e3,total:95e3,status:"approved"},{code:"03.03",desc:e("نظام سمارت هوم للتحكم بالإنارة والتكييف والستائر بروتوكول KNX","KNX Smart Home automation for lighting, climate and shading"),unit:"نظام",qty:1,rate:145e3,total:145e3,status:"approved"},{code:"03.04",desc:e("لوحات التوزيع الكهربائية والقواطع الذكية شنايدر إلكتريك","Schneider Electric main electrical distribution boards & RCBOs"),unit:"لوحة",qty:6,rate:14e3,total:84e3,status:"approved"},{code:"03.05",desc:e("أنظمة إنذار ومكافحة الحريق وكواشف الدخان المتطورة","Advanced addressable fire alarm, smoke detectors & clean agent extinguishers"),unit:"نظام",qty:1,rate:48e3,total:48e3,status:"approved"}]}];let m=0,h="";_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);overflow:hidden;">
        <!-- Excel Green Header -->
        <div style="background:#107c41;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 8px rgba(16,124,65,0.25);">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#107c41;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">X</div>
            <div>
              <div style="font-weight:800;font-size:14px;letter-spacing:-0.2px;">${o(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Excel Spreadsheet • ${e("جداول حساب الكميات والمقايسة المعتمدة","Approved Bill of Quantities")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="excel-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${f("printer",13)} ${e("طباعة المقايسة","Print BOQ")}
            </button>
            <button type="button" class="btn btn-sm" id="excel-direct-download" style="background:#ffffff;color:#107c41;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${f("download",13)} ${e("تنزيل ملف XLSX الأصلي","Download XLSX")}
            </button>
          </div>
        </div>

        <!-- Filter & Search Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 18px;background:var(--surface-soft, #f8fafc);border-bottom:1px solid var(--line, #e2e8f0);flex-wrap:wrap;gap:10px;">
          <!-- Sheet Tabs -->
          <div style="display:flex;align-items:center;gap:6px;overflow-x:auto;" class="touch-scroll">
            ${a.map((p,y)=>`
              <button type="button" class="excel-sheet-tab-btn" data-sheet-idx="${y}" style="padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid ${y===0?"#107c41":"var(--line, #e2e8f0)"};background:${y===0?"#107c41":"var(--surface, #ffffff)"};color:${y===0?"#ffffff":"var(--ink, #0f172a)"};white-space:nowrap;transition:all 0.15s ease;">
                ${o(p.title)}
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
    `,g(),document.querySelectorAll(".excel-sheet-tab-btn").forEach(p=>{p.addEventListener("click",()=>{m=parseInt(p.dataset.sheetIdx,10)||0,document.querySelectorAll(".excel-sheet-tab-btn").forEach((y,v)=>{v===m?(y.style.background="#107c41",y.style.borderColor="#107c41",y.style.color="#ffffff"):(y.style.background="var(--surface, #ffffff)",y.style.borderColor="var(--line, #e2e8f0)",y.style.color="var(--ink, #0f172a)")}),g()})}),document.getElementById("excel-live-search")?.addEventListener("input",p=>{h=p.target.value||"",g()}),document.getElementById("excel-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("excel-direct-download")?.addEventListener("click",()=>W(t.id));return}if(N){if(!M){O({title:t.originalName,subtitle:e("مستند Microsoft Word","Microsoft Word Document"),headerBg:"#2b579a",badgeText:"DOCX",noteText:e("مستندات Word الثنائية (DOC / DOCX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive دون أي نصوص افتراضية.","Binary Word documents (DOC / DOCX) are ready for direct download or Google Drive Cloud Preview without placeholder text."),primaryDownloadLabel:e("تنزيل مستند Word","Download Word File")});return}_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#1e242c;overflow:hidden;">
        <!-- Word Header -->
        <div style="background:#2b579a;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(43,87,154,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#2b579a;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">W</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${o(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft Word Document • ${e("دفاتر الشروط والمواصفات الفنية المعتمدة","Approved Technical Specifications Document")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="btn btn-sm" id="word-print-btn" style="background:rgba(255,255,255,0.2);color:#ffffff;border:none;padding:5px 12px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">
              ${f("printer",13)} ${e("طباعة الوثيقة","Print Specs")}
            </button>
            <button type="button" class="btn btn-sm" id="word-download-btn" style="background:#ffffff;color:#2b579a;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${f("download",13)} ${e("تنزيل DOCX الأصلي","Download DOCX")}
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
                <div><span class="status-badge approved" style="font-size:10px;display:inline-flex;align-items:center;gap:4px;margin-top:4px;">${f("check",11)} ${e("معتمد للتنفيذ","Approved for Construction")}</span></div>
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
    `,document.getElementById("word-print-btn")?.addEventListener("click",()=>window.print()),document.getElementById("word-download-btn")?.addEventListener("click",()=>W(t.id));return}if(Y){let h=function(){const u=a[m],z=document.getElementById("ppt-slide-canvas-viewport"),k=document.getElementById("ppt-slide-counter"),S=document.getElementById("ppt-slide-dots-container");k&&(k.textContent=`${e("شريحة","Slide")} ${m+1} / ${a.length}`),S&&(S.innerHTML=a.map((Q,H)=>`
          <button type="button" class="ppt-dot" data-dot-idx="${H}" style="width:${H===m?"24px":"8px"};height:8px;border-radius:4px;border:none;background:${H===m?"#d24726":"rgba(255,255,255,0.3)"};cursor:pointer;transition:all 0.2s ease;padding:0;" title="${e("انتقال للشريحة","Go to slide")} ${H+1}"></button>
        `).join(""),S.querySelectorAll(".ppt-dot").forEach(Q=>{Q.addEventListener("click",()=>{m=parseInt(Q.dataset.dotIdx,10)||0,h()})})),z&&(z.style.backgroundColor=u.theme,z.innerHTML=u.html,document.getElementById("ppt-slide-download-btn")?.addEventListener("click",()=>W(t.id)))};if(!M){O({title:t.originalName,subtitle:e("عرض تقديمي PowerPoint","Microsoft PowerPoint Presentation"),headerBg:"#d24726",badgeText:"PPTX",noteText:e("العروض التقديمية الثنائية (PPT / PPTX) جاهزة للتنزيل المباشر أو المعاينة عبر Google Drive.","Binary PowerPoint presentations (PPT / PPTX) are ready for direct download or Google Drive Cloud Preview."),primaryDownloadLabel:e("تنزيل العرض التقديمي","Download Presentation")});return}const a=[{number:1,title:e("فلسفة التصميم والمفهوم المعماري","Design Philosophy & Architectural Concept"),subtitle:e("فيلا النخيل الفاخرة — مخرجات مرحلة المفهوم الأولي Concept Phase","Palm Villa Luxury Residence — Concept Deliverables"),theme:"#090d13",accent:"#d24726",html:`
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
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${f("pin",12)} ${e("الرياض / نخلة جميرا","Riyadh / Palm Jumeirah")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${f("compass",12)} ${e("المساحة المبنية: 1,450 م2","BUA: 1,450 sqm")}</span>
              <span style="background:rgba(255,255,255,0.06);padding:6px 14px;border-radius:8px;border:1px solid rgba(255,255,255,0.1);display:inline-flex;align-items:center;gap:6px;">${f("building",12)} ${e("الإصدار: Rev 03","Revision: Rev 03")}</span>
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
                <div style="background:rgba(2,132,199,0.1);border-inline-start:3px solid #0284c7;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-info">${f("zap",14)}</span> ${e("توفير سنوي مقدر بنسبة 32% في استهلاك طاقة التكييف.","32% estimated annual HVAC cooling load reduction.")}</div>
                <div style="background:rgba(16,185,129,0.1);border-inline-start:3px solid #10b981;padding:8px 12px;color:#e2e8f0;display:flex;align-items:center;gap:6px;"><span class="ui-inline-icon icon-success">${f("leaf",14)}</span> ${e("استغلال الإضاءة الطبيعية لتقليل الاعتماد على الإنارة الاصطناعية النهارية.","Optimal daylight autonomy across all active family spaces.")}</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.03);border:1px dashed #334155;border-radius:12px;padding:24px;text-align:center;">
              <div style="margin-bottom:12px;color:#f59e0b;display:flex;justify-content:center;">${f("sun",44)}</div>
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
              <div style="margin-bottom:12px;color:#10b981;display:flex;justify-content:center;">${f("building",44)}</div>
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
              <div style="margin-bottom:12px;color:#8b5cf6;display:flex;justify-content:center;">${f("construction",44)}</div>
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
                ${f("download",14)} ${e("تنزيل العرض التقديمي الكامل (PPTX)","Download Complete Presentation (PPTX)")}
              </button>
            </div>
          </div>
        `}];let m=0;_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:#090d13;color:#f0f6fc;overflow:hidden;user-select:none;">
        <!-- PPT Header -->
        <div style="background:#d24726;color:#ffffff;padding:12px 18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;box-shadow:0 2px 10px rgba(210,71,38,0.3);z-index:5;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d24726;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">P</div>
            <div>
              <div style="font-weight:800;font-size:14px;">${o(t.originalName)}</div>
              <div style="font-size:11px;opacity:0.9;">Microsoft PowerPoint Presentation • ${e("عرض المفهوم المعماري الأولي","Concept Design Presentation Deck")}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span id="ppt-slide-counter" style="font-size:12px;font-weight:800;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:12px;">${e("شريحة","Slide")} 1 / ${a.length}</span>
            <button type="button" class="btn btn-sm" id="ppt-download-btn" style="background:#ffffff;color:#d24726;border:none;padding:5px 14px;border-radius:6px;font-weight:800;font-size:11px;cursor:pointer;">
              ${f("download",13)} ${e("تنزيل PPTX الأصلي","Download PPTX")}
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
    `,h();const g=()=>{m=(m+1)%a.length,h()},p=()=>{m=(m-1+a.length)%a.length,h()};document.getElementById("ppt-next-btn")?.addEventListener("click",g),document.getElementById("ppt-prev-btn")?.addEventListener("click",p);const y=()=>j.lang==="ar"||typeof document<"u"&&document.documentElement?.dir==="rtl",v=u=>{const z=y();u.key==="ArrowRight"?z?p():g():u.key==="ArrowLeft"?z?g():p():u.key==="ArrowDown"?g():u.key==="ArrowUp"&&p()};window.addEventListener("keydown",v),window.__docPreviewCleanups=window.__docPreviewCleanups||[],window.__docPreviewCleanups.push(()=>window.removeEventListener("keydown",v));const i=document.getElementById("ppt-touch-wrapper");if(i){let u=0;i.addEventListener("touchstart",z=>{u=z.changedTouches[0].screenX},{passive:!0}),i.addEventListener("touchend",z=>{const k=z.changedTouches[0].screenX-u;if(Math.abs(k)>40){const S=y();k<0?S?p():g():S?g():p()}},{passive:!0})}document.getElementById("ppt-download-btn")?.addEventListener("click",()=>W(t.id));return}if(ee){_.innerHTML=`
      <div style="width:100%;height:100%;display:flex;flex-direction:column;background:var(--surface, #ffffff);color:var(--ink);overflow:hidden;">
        <!-- Zip Header -->
        <div style="background:#d97706;color:#ffffff;padding:12px 20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="display:flex;align-items:center;justify-content:center;background:#ffffff;color:#d97706;width:32px;height:32px;border-radius:6px;font-weight:900;font-size:16px;">${f("package",18)}</div>
            <div>
              <div style="font-weight:800;font-size:15px;">${o(t.originalName)}</div>
              <div style="font-size:12px;opacity:0.9;">Archive Deliverable Package • ${L}</div>
            </div>
          </div>
          <button type="button" class="btn btn-sm" id="zip-download-btn" style="background:#ffffff;color:#d97706;border:none;padding:6px 16px;border-radius:6px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
            ${f("download",13)} ${e("تنزيل كامل الحزمة المضغوطة","Download Full Archive")}
          </button>
        </div>

        <!-- Archive Workspace Viewport -->
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;">
          <div style="max-width:540px;">
            <div style="margin-bottom:16px;color:#d97706;display:flex;justify-content:center;">${f("package",48)}</div>
            <h3 style="color:var(--ink);font-size:18px;font-weight:800;margin:0 0 8px 0;">${o(t.originalName)}</h3>
            <p style="color:var(--ink-soft);font-size:13px;line-height:1.6;margin:0 0 24px 0;">
              ${e("ملف أرشيف مضغوط حقيقي معتمد. يحتوي على كامل مخرجات المشروع الهندسية جاهزة للتنزيل وفك الضغط.","Authentic archive deliverable. Ready for direct binary download and local extraction.")}
            </p>
            <button type="button" class="btn btn-primary" id="zip-cta-download" style="padding:10px 22px;border-radius:8px;font-weight:800;background:#d97706;color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;">
              ${f("download",14)} ${e("تنزيل الحزمة المضغوطة الآن","Download Archive Now")} (${L})
            </button>
          </div>
        </div>
      </div>
    `,document.getElementById("zip-download-btn")?.addEventListener("click",()=>W(t.id)),document.getElementById("zip-cta-download")?.addEventListener("click",()=>W(t.id));return}_.innerHTML=`
    <div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;text-align:center;background:var(--surface, #ffffff);">
      <div style="width:80px;height:80px;border-radius:20px;background:${l.bg};color:${l.color};display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;margin-bottom:20px;border:2px solid ${l.border};">
        ${o(l.ext)}
      </div>
      <h2 style="font-size:22px;font-weight:900;margin:0 0 8px 0;color:var(--ink);">${o(t.originalName)}</h2>
      <p style="color:var(--ink-soft);font-size:14px;max-width:480px;line-height:1.6;margin:0 0 24px 0;">
        ${e("هذا المستند المعماري جاهز للتنزيل المباشر أو الفتح عبر التطبيق الهندسي المختص.","This architectural document is ready for direct download or local desktop review.")}
      </p>
      <div style="display:flex;gap:12px;">
        <button type="button" class="btn btn-primary" id="fallback-download-btn" style="padding:10px 24px;border-radius:8px;font-weight:800;display:inline-flex;align-items:center;gap:6px;">
          ${f("download",14)} ${e("تنزيل الملف الآن","Download File")} (${L})
        </button>
      </div>
    </div>
  `,document.getElementById("fallback-download-btn")?.addEventListener("click",()=>W(t.id))}document.getElementById("btn-engine-native")?.addEventListener("click",()=>se("native")),document.getElementById("btn-engine-drive")?.addEventListener("click",()=>se("drive")),se("native")}var yt=qe({buildApiDocumentUrl:()=>le,getRealAssetUrl:()=>ce,openUploadDrawingModal:()=>gt,renderDocStatusControl:()=>Ue,renderDocThumbnail:()=>Ne,renderDocuments:()=>pt,renderSupersededNotice:()=>Fe});function pt(){const r=j.data?.documents||[],t=j.data?.projects||[],d=j.data?.tasks||[],l=(j.searches?.documents||"").trim().toLowerCase(),c=j.docProjectFilter||"all",x=j.docDisciplineFilter||"all",P=j.docStatusFilter||"all",L=j.docSortOrder||"newest",$=j.docViewMode||"grid",B=j.data?.user?.id,n=Ge(),D=n||J("approve_tasks")||J("review_tasks")||J("edit_tasks"),V=J("upload_documents")||n,N=new Map(t.map(b=>[b.id,b]));new Map(d.map(b=>[b.id,b])),new Map(r.map(b=>[b.id,b]));const Y=new Set(d.filter(b=>!b.deletedAt&&!b.deleted_at).map(b=>b.id)),ee=new Set(t.filter(b=>!b.deletedAt&&!b.deleted_at).map(b=>b.id)),A=r.filter(b=>{if(b.deletedAt||b.deleted_at||b.projectId&&!ee.has(b.projectId)||!b.projectId&&b.taskId&&!Y.has(b.taskId)||c!=="all"&&b.projectId!==c||x!=="all"&&Ie(b)!==x||P!=="all"&&(b.status||"draft")!==P)return!1;if(l){const K=De(l),oe=De(b.originalName||b.name||""),U=N.get(b.projectId),_=De(U?.code||""),be=De(e(U?.nameAr,U?.nameEn||"")),se=De(Pe(b.originalName)||""),T=(Se(b.originalName,b.mimeType).ext||"").toLowerCase();if(!(oe.includes(K)||_.includes(K)||be.includes(K)||se.includes(K)||T.includes(K)))return!1}return!0});A.sort((b,K)=>L==="oldest"?new Date(b.createdAt||0)-new Date(K.createdAt||0):L==="name"?(b.originalName||"").localeCompare(K.originalName||""):L==="size"?(K.size||0)-(b.size||0):new Date(K.createdAt||0)-new Date(b.createdAt||0));const X=A.reduce((b,K)=>b+(K.size||0),0),q=X>1073741824?(X/1073741824).toFixed(1)+" GB":X>1048576?(X/1048576).toFixed(1)+" MB":Math.round(X/1024)+" KB",te=A.filter(b=>b.status==="approved").length,M=A.filter(b=>(b.status||"draft")==="review").length;return`
    <!-- Header -->
    <div class="page-head documents-page-head">
      <div class="documents-page-copy">
        <p class="eyebrow">${e("مركز المخرجات والمخططات الهندسية","DELIVERABLES & BLUEPRINTS CENTER")}</p>
        <h1>${je("documents")}</h1>
        <p>${e("إدارة وتحميل ومعاينة المخططات المعمارية والإنشائية، ومتابعة إصدارات المخرجات (V1, V2, V3) واعتماداتها.","Manage, upload, and preview architectural drawings, track revisions (V1, V2, V3), and engineering approvals.")}</p>
      </div>
      <div class="page-actions documents-page-actions">
        ${V?`
          <button class="btn btn-primary btn-sm doc-header-btn doc-header-primary" data-action="open-upload-drawing-modal">
            ${f("upload",15)}
            <span>${e("رفع مخطط / ملف جديد","Upload Drawing / File")}</span>
          </button>
        `:""}
        ${n||J("manage_trash")?`
          <button class="btn btn-soft btn-sm doc-header-btn" data-action="sync-drive-documents" title="${e("فحص ومزامنة المستندات مع Google Drive لإزالة أي ملفات محذوفة خارجياً","Check and sync documents with Google Drive to reconcile externally deleted files")}">
            ${f("refresh",14)}
            <span>${e("مزامنة Drive","Sync Drive")}</span>
          </button>
        `:""}
        <button class="btn btn-soft btn-sm doc-header-btn" data-action="go-to-trash" title="${e("الانتقال لسلة المحذوفات لاستعراض واستعادة الملفات والمشاريع المحذوفة","Go to trash bin to review and restore deleted files and projects")}">
          ${f("trash",15)}
          <span>${e("سلة المهملات","Trash")}</span>
        </button>
        <span class="mini-badge badge-pulse documents-count-pill">
          <span>${A.length} ${e("مخرج","files")}</span>
          <span class="documents-count-sep">•</span>
          <span>${q}</span>
        </span>
      </div>
    </div>

    <!-- Quick Stats Metric Pills -->
    <div class="documents-stats-strip" style="display:flex;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap;">
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--teal);"></span>
        <span>${e("معتمد للتنفيذ:","Approved:")} <strong>${te}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        <span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--amber);"></span>
        <span>${e("قيد المراجعة الفنية:","Under Review:")} <strong>${M}</strong></span>
      </div>
      <div class="mini-badge" style="padding:6px 12px;background:var(--surface);border:1px solid var(--line);font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:6px;">
        ${f("folder",12)}
        <span>${e("المشاريع النشطة:","Active Projects:")} <strong>${t.filter(b=>!b.deletedAt&&!b.deleted_at).length}</strong></span>
      </div>
    </div>

    <!-- Unified Responsive View Toolbar -->
    <div class="view-toolbar documents-toolbar">
      <div class="documents-toolbar-top">
        <!-- 0ms Instant In-Place Search Box -->
        <div class="search-box documents-search-box">
          ${f("search",15)}
          <input 
            type="search" 
            placeholder="${e("بحث برقم المخطط أو الاسم أو الامتداد (DWG, PDF, RVT)...","Search by drawing name, code, or format (DWG, PDF, RVT)...")}" 
            value="${o(j.searches?.documents||"")}" 
            data-search="documents" 
            data-action="search-documents" 
          />
        </div>

        <!-- View Switcher (Grid vs Table) -->
        <div class="documents-toolbar-end">
          <div class="doc-view-toggle" style="display:inline-flex;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:3px;gap:2px;">
            <button 
              type="button" 
              class="btn btn-sm ${$==="grid"?"active":""}" 
              data-action="toggle-doc-view" 
              data-view-mode="grid"
              style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${$==="grid"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
              title="${e("عرض الشبكة المعمارية","Visual Blueprint Grid")}"
            >
              ${f("grid",14)}
              <span>${e("شبكة","Grid")}</span>
            </button>
            <button 
              type="button" 
              class="btn btn-sm ${$==="table"?"active":""}" 
              data-action="toggle-doc-view" 
              data-view-mode="table"
              style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:8px;font-weight:700;font-size:12px;border:none;cursor:pointer;transition:all 0.15s;${$==="table"?"background:var(--teal);color:#fff;box-shadow:0 2px 6px rgba(13,98,105,0.3);":"background:transparent;color:var(--ink-soft);"}"
              title="${e("عرض الجدول التنفيذي","Engineering Data Table")}"
            >
              ${f("list",14)}
              <span>${e("جدول","Table")}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="documents-toolbar-filters">
        <!-- Project Selector -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${f("building",13)} ${e("المشروع:","Project:")}</span>
          <select data-action="doc-project-filter" class="filter-select select-compact documents-select">
            <option value="all" ${c==="all"?"selected":""}>${e("جميع المشاريع","All Projects")}</option>
            ${t.filter(b=>!b.deletedAt&&!b.deleted_at).map(b=>`<option value="${o(b.id)}" ${c===b.id?"selected":""}>${o(b.code)} - ${o(e(b.nameAr,b.nameEn))}</option>`).join("")}
          </select>
        </div>

        <!-- Discipline Filter -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${f("layers",13)} ${e("التخصص:","Discipline:")}</span>
          <select data-action="doc-discipline-filter" class="filter-select select-compact documents-select">
            <option value="all" ${x==="all"?"selected":""}>${e("كل التخصصات","All Disciplines")}</option>
            <option value="architectural" ${x==="architectural"?"selected":""}>${e("معماري (Architectural)","Architectural")}</option>
            <option value="structural" ${x==="structural"?"selected":""}>${e("إنشائي (Structural)","Structural")}</option>
            <option value="mep" ${x==="mep"?"selected":""}>${e("كهروميكانيكي (MEP)","MEP Systems")}</option>
            <option value="boq" ${x==="boq"?"selected":""}>${e("كميات ومواصفات (BOQ)","BOQ & Specs")}</option>
            <option value="contracts" ${x==="contracts"?"selected":""}>${e("عقود وتراخيص (Contracts)","Contracts & Permits")}</option>
          </select>
        </div>

        <!-- Status Filter -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${f("shield",13)} ${e("الحالة:","Status:")}</span>
          <select data-action="doc-status-filter" class="filter-select select-compact documents-select">
            <option value="all" ${P==="all"?"selected":""}>${e("كل الحالات","All Statuses")}</option>
            <option value="approved" ${P==="approved"?"selected":""}>${e("معتمد للتنفيذ","Approved")}</option>
            <option value="review" ${P==="review"?"selected":""}>${e("قيد المراجعة","Under Review")}</option>
            <option value="draft" ${P==="draft"?"selected":""}>${e("مسودة عمل","Draft")}</option>
            <option value="superseded" ${P==="superseded"?"selected":""}>${e("مستبدل بنسخة أحدث","Superseded")}</option>
          </select>
        </div>

        <!-- Sort Order -->
        <div class="sort-box documents-filter-group">
          <span class="documents-filter-label">${f("clock",13)} ${e("الترتيب:","Sort:")}</span>
          <select data-action="doc-sort-order" class="filter-select select-compact documents-select">
            <option value="newest" ${L==="newest"?"selected":""}>${e("الأحدث رفعاً","Newest First")}</option>
            <option value="oldest" ${L==="oldest"?"selected":""}>${e("الأقدم رفعاً","Oldest First")}</option>
            <option value="name" ${L==="name"?"selected":""}>${e("الاسم (أ - ي)","Name (A-Z)")}</option>
            <option value="size" ${L==="size"?"selected":""}>${e("الحجم (الأكبر)","Size (Largest)")}</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Active Documents Presentation Mode -->
    ${$==="grid"?ft(A,t,d,D,n,B):ut(A,t,d,D,n,B)}
  `}function ft(r,t,d,l,c,x){if(!r.length)return it();const P=new Map(t.map(n=>[n.id,n])),L=new Map(d.map(n=>[n.id,n])),$=new Map(r.map(n=>[n.id,n])),B=c||J("approve_tasks");return`
    <div class="documents-grid" style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:16px;margin-top:14px;">
      ${r.map(n=>{const D=P.get(n.projectId),V=L.get(n.taskId),N=Se(n.originalName,n.mimeType),Y=Pe(n.originalName)||"V1",ee=Ie(n),A=He(ee),X=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB",q=c||J("delete_documents")||n.uploaderId===x,te=c||J("upload_documents")||J("edit_tasks")||n.uploaderId===x,M=Ce(n);return`
          <div class="doc-blueprint-card" data-doc-id="${o(n.id)}">
            
            <!-- Blueprint Thumbnail Banner -->
            <div class="doc-card-banner" data-action="preview-doc" data-doc-id="${o(n.id)}">
              ${Ne(n,N,"card")}

              <!-- Top Floating Badges (Discipline & Version) -->
              <div style="position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:3;">
                <span style="background:${A.bg};color:${A.color};border:1px solid ${A.border};font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${e(A.labelAr,A.labelEn)}
                </span>
                <span class="version-badge" style="background:rgba(15,23,42,0.88);color:#ffffff;border:1px solid rgba(255,255,255,0.18);font-size:10px;font-weight:800;padding:2px 8px;border-radius:6px;">
                  ${Y}
                </span>
              </div>

              <!-- Hover Eye Overlay Button -->
              <div class="doc-card-hover-overlay">
                <span class="btn btn-sm" style="background:#ffffff;color:#0f172a;font-weight:800;font-size:12px;padding:6px 14px;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25);display:inline-flex;align-items:center;gap:6px;">
                  ${f("eye",14)} <span>${e("معاينة سريعة","Quick Preview")}</span>
                </span>
              </div>
            </div>

            <!-- Card Body -->
            <div class="doc-card-body" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;flex:1;">
              
              <!-- Title -->
              <div>
                <h4 
                  data-action="preview-doc" 
                  data-doc-id="${o(n.id)}" 
                  style="margin:0;font-size:13.5px;font-weight:800;color:var(--ink);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.4;" 
                  title="${o(n.originalName)}"
                >
                  ${o(n.originalName)}
                </h4>
                <div class="doc-card-meta" style="display:flex;align-items:center;gap:6px;margin-top:3px;font-size:11px;color:var(--muted);">
                  <span>${o(X)} · ${o(Oe(n.createdAt,!0))}</span>
                </div>
                ${Fe(n,$)}
              </div>

              <!-- Project & Task Attribution Tags -->
              <div style="display:flex;flex-direction:column;gap:5px;font-size:11.5px;">
                <div style="display:flex;align-items:center;gap:6px;color:var(--ink-soft);min-width:0;">
                  ${f("building",12)}
                  ${D?`
                    <span 
                      data-action="open-project" 
                      data-project-id="${o(D.id)}" 
                      style="font-weight:700;color:var(--teal);cursor:pointer;text-decoration:none;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;"
                      title="${o(D.code)} - ${o(e(D.nameAr,D.nameEn))}"
                    >
                      ${o(D.code)} - ${o(e(D.nameAr,D.nameEn))}
                    </span>
                  `:'<span style="color:var(--muted);">—</span>'}
                </div>

                <div style="display:flex;align-items:center;gap:6px;color:var(--muted);min-width:0;">
                  ${f("checklist",12)}
                  ${V?`
                    <span 
                      data-action="open-task" 
                      data-task-id="${o(V.id)}" 
                      style="cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink-soft);min-width:0;"
                    >
                      ${o(e(V.titleAr,V.titleEn))}
                    </span>
                  `:`<span>${e("مخطط عام للمشروع","General Project Drawing")}</span>`}
                </div>
              </div>

              <!-- Approval Status Selector / Badge -->
              <div style="margin-top:auto;padding-top:6px;">
                ${Ue(n,l,B,!1)}
              </div>

            </div>

            <!-- Card Bottom Actions Bar -->
            <div class="doc-card-actions" style="padding:8px 14px;border-top:1px solid var(--line);background:var(--surface-soft);display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="preview-doc" 
                  data-doc-id="${o(n.id)}" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--teal);"
                  title="${e("معاينة المخطط في المشغل المدمج","Preview Drawing")}"
                >
                  ${f("eye",13)}
                  <span>${e("معاينة","Preview")}</span>
                </button>

                <a 
                  href="${o(M)}" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn btn-sm btn-ghost" 
                  style="padding:4px 8px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;gap:4px;color:var(--ink-soft);text-decoration:none;"
                  title="${e("فتح في Google Drive","Open in Google Drive")}"
                >
                  ${f("external",12)}
                  <span>Drive</span>
                </a>
              </div>

              <div style="display:inline-flex;align-items:center;gap:4px;">
                ${te?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="rename-doc" 
                    data-doc-id="${o(n.id)}" 
                    style="padding:5px;color:var(--ink-soft);" 
                    title="${e("إعادة تسمية الملف","Rename")}"
                  >
                    ${f("edit",14)}
                  </button>
                `:""}

                <button 
                  type="button" 
                  class="btn btn-sm btn-ghost" 
                  data-action="download-doc" 
                  data-doc-id="${o(n.id)}" 
                  style="padding:5px;color:var(--blue);" 
                  title="${e("تحميل المخطط مباشرة","Download")}"
                >
                  ${f("download",14)}
                </button>

                ${q?`
                  <button 
                    type="button" 
                    class="btn btn-sm btn-ghost" 
                    data-action="delete-doc" 
                    data-doc-id="${o(n.id)}" 
                    style="padding:5px;color:var(--red);" 
                    title="${e("نقل لسلة المهملات","Move to trash")}"
                  >
                    ${f("trash",14)}
                  </button>
                `:""}
              </div>
            </div>

          </div>
        `}).join("")}
    </div>
  `}function ut(r,t,d,l,c,x){if(!r.length)return it();const P=new Map(t.map(n=>[n.id,n])),L=new Map(d.map(n=>[n.id,n])),$=new Map(r.map(n=>[n.id,n])),B=c||J("approve_tasks");return`
    <div class="panel" style="margin-top:14px;">
      <div class="table-wrap">
        <table class="data-table documents-table">
          <thead>
            <tr>
              <th>${e("المخطط / المخرج الهندسي","Drawing / Deliverable")}</th>
              <th>${je("projects")}</th>
              <th>${je("tasks")}</th>
              <th>${e("الإصدار","Revision")}</th>
              <th>${e("التخصص","Discipline")}</th>
              <th>${e("الحالة الهندسية","Status")}</th>
              <th>${e("الحجم","Size")}</th>
              <th>${e("تاريخ الرفع","Upload Date")}</th>
              <th style="text-align:end;">${e("الإجراءات","Actions")}</th>
            </tr>
          </thead>
          <tbody>
            ${r.map(n=>{const D=P.get(n.projectId),V=L.get(n.taskId),N=Se(n.originalName,n.mimeType),Y=Pe(n.originalName)||"V1",ee=Ie(n),A=He(ee),X=n.size>1048576?(n.size/1048576).toFixed(1)+" MB":Math.round((n.size||0)/1024)+" KB",q=c||J("delete_documents")||n.uploaderId===x,te=c||J("upload_documents")||J("edit_tasks")||n.uploaderId===x,M=Ce(n);return`
                <tr data-doc-id="${o(n.id)}" class="doc-row">
                  <td>
                    <div style="display:flex;align-items:center;gap:10px;cursor:pointer;" data-action="preview-doc" data-doc-id="${o(n.id)}">
                      ${Ne(n,N,"mini")}
                      <div style="min-width:0;">
                        <strong style="display:block;font-size:13px;color:var(--ink);max-width:320px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${o(n.originalName)}">
                          ${o(n.originalName)}
                        </strong>
                        <span style="font-size:11px;color:var(--muted);">${N.label}</span>
                        ${Fe(n,$)}
                      </div>
                    </div>
                  </td>
                  <td>
                    ${D?`<span class="badge badge-neutral" style="font-size:11px;cursor:pointer;" data-action="open-project" data-project-id="${o(D.id)}">${o(D.code)}</span>`:"—"}
                  </td>
                  <td>
                    ${V?`<span style="font-size:12px;color:var(--ink);cursor:pointer;" data-action="open-task" data-task-id="${o(V.id)}">${o(e(V.titleAr,V.titleEn))}</span>`:`<span style="color:var(--muted);font-size:11px;">${e("مخطط عام","General Drawing")}</span>`}
                  </td>
                  <td>
                    <span class="version-badge" style="display:inline-block;padding:2px 7px;border-radius:6px;font-size:10px;font-weight:800;background:rgba(13,98,105,0.08);color:var(--teal);border:1px solid rgba(13,98,105,0.2);">
                      ${Y}
                    </span>
                  </td>
                  <td>
                    <span style="background:${A.bg};color:${A.color};border:1px solid ${A.border};font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;">
                      ${e(A.labelAr,A.labelEn)}
                    </span>
                  </td>
                  <td>
                    <div class="doc-status-cell">
                      ${Ue(n,l,B,!0)}
                    </div>
                  </td>
                  <td style="font-size:12px;color:var(--ink-soft);">${X}</td>
                  <td style="font-size:12px;color:var(--ink-soft);">${Oe(n.createdAt,!0)}</td>
                  <td style="text-align:end;">
                    <div style="display:inline-flex;align-items:center;gap:4px;">
                      <button class="btn btn-ghost btn-sm" data-action="preview-doc" data-doc-id="${o(n.id)}" style="padding:5px;" title="${e("معاينة","Preview")}">
                        ${f("eye",14)}
                      </button>
                      <a href="${o(M)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="padding:5px;color:var(--teal);text-decoration:none;" title="${e("فتح في Google Drive","Open in Google Drive")}">
                        ${f("external",13)}
                      </a>
                      ${te?`
                        <button class="btn btn-ghost btn-sm" data-action="rename-doc" data-doc-id="${o(n.id)}" style="padding:5px;color:var(--ink-soft);" title="${e("إعادة تسمية الملف","Rename")}">
                          ${f("edit",14)}
                        </button>
                      `:""}
                      <button class="btn btn-ghost btn-sm" data-action="download-doc" data-doc-id="${o(n.id)}" style="padding:5px;color:var(--blue);" title="${e("تحميل المخطط","Download")}">
                        ${f("download",14)}
                      </button>
                      ${q?`
                        <button class="btn btn-ghost btn-sm" data-action="delete-doc" data-doc-id="${o(n.id)}" style="padding:5px;color:var(--red);" title="${e("نقل لسلة المهملات","Move to trash")}">
                          ${f("trash",14)}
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
  `}function it(){return`
    <div class="empty" style="padding:60px 20px;background:var(--surface);border:1px dashed var(--line);border-radius:14px;margin-top:16px;text-align:center;">
      <div style="color:var(--teal);margin-bottom:12px;">${f("document",40)}</div>
      <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--ink);">${e("لا توجد مخططات أو ملفات مطابقة","No blueprints or documents found")}</h3>
      <p style="margin:0 0 16px;font-size:13px;color:var(--muted);max-width:440px;margin-inline:auto;">
        ${e("لم يتم العثور على أي ملفات تطابق معايير البحث والفلترة المحددة. يمكنك تعديل خيارات التصفية أو رفع مخرج هندسي جديد.","No deliverables match the specified filters. Try adjusting your search or upload a new engineering drawing.")}
      </p>
      ${J("upload_documents")||Ge()?`
        <button class="btn btn-primary btn-sm" data-action="open-upload-drawing-modal" style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
          ${f("upload",14)}
          <span>${e("رفع مخطط جديد الآن","Upload New Drawing")}</span>
        </button>
      `:""}
    </div>
  `}function gt(r=null){const t=(j.data?.projects||[]).filter(D=>!D.deletedAt&&!D.deleted_at),d=r||t[0]?.id||"",l=j.data?.tasks?.filter(D=>D.projectId===d&&!D.deletedAt&&!D.deleted_at)||[],c=Ge()||J("approve_tasks"),x=c||J("review_tasks"),P=he(),L=P?10485760:10737418240,$=P?"10MB":"10GB",B=`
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
            ${t.length?t.map(D=>`<option value="${o(D.id)}" ${D.id===d?"selected":""}>${o(D.code)} - ${o(e(D.nameAr,D.nameEn))}</option>`).join(""):`<option value="">${e("لا توجد مشاريع نشطة","No active projects")}</option>`}
          </select>
        </div>

        <div class="field">
          <label style="font-size:12px;font-weight:700;">${e("المهمة الهندسية (اختياري)","Engineering Task (Optional)")}</label>
          <select id="drawing-upload-task" ${t.length?"":"disabled"}>
            <option value="">${e("مخطط عام لكامل المشروع","General Project Drawing")}</option>
            ${l.map(D=>`<option value="${o(D.id)}">${o(e(D.titleAr,D.titleEn))}</option>`).join("")}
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
            <option value="draft" ${x?"":"selected"}>${e("مسودة عمل (Draft)","Draft")}</option>
            <option value="review" ${x?"selected":""}>${e("قيد المراجعة الفنية (Under Review)","Under Review")}</option>
            ${c?`<option value="approved">${e("معتمد للتنفيذ (Approved for Construction)","Approved for Construction")}</option>`:""}
          </select>
        </div>
      </div>

      <!-- File Upload Dropzone -->
      <div class="field">
        <label style="font-size:12px;font-weight:700;">${e("الملفات والمخططات *","Drawings & Files *")}</label>
        <div id="drawing-dropzone" style="border:2px dashed var(--line);border-radius:12px;padding:24px 16px;text-align:center;background:var(--surface);cursor:pointer;transition:border-color 0.2s;">
          <div style="color:var(--teal);margin-bottom:8px;">${f("upload",28)}</div>
          <p style="margin:0 0 4px;font-size:13px;font-weight:700;color:var(--ink);">${e("اسحب وأفلت المخططات هنا أو انقر للاختيار","Drag & drop drawings here or click to browse")}</p>
          <p style="margin:0;font-size:11px;color:var(--muted);">${e(`يدعم ملفات هندسية: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (الحد الأقصى ${$} لكل ملف)`,`Supports engineering files: DWG, DXF, RVT, IFC, SKP, PDF, ZIP (Up to ${$} per file)`)}</p>
          <input type="file" multiple id="drawing-file-input" style="display:none;" />
        </div>
        <div id="drawing-upload-validation-error" style="display:none;margin-top:8px;padding:8px 12px;border-radius:8px;background:rgba(220,38,38,0.08);border:1px solid rgba(220,38,38,0.28);color:var(--red, #dc2626);font-size:12px;font-weight:600;line-height:1.5;"></div>
        <div id="drawing-selected-files-list" style="margin-top:10px;display:grid;gap:6px;max-width:100%;"></div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
        <button type="button" class="btn btn-soft btn-sm" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary btn-sm" id="start-drawing-upload-btn" style="font-weight:700;" disabled>
          ${f("upload",14)} <span>${e("بدء الرفع المباشر","Start Resumable Upload")}</span>
        </button>
      </div>
    </form>
  `,n=document.getElementById("modal-root");if(n){n.innerHTML=nt(e("رفع مخطط أو مخرج هندسي جديد","Upload Architectural Deliverable / Drawing"),e("رفع ملفات CAD و BIM و PDF مع توثيق الإصدارات والتخصص الهندسي.","Upload CAD, BIM, and PDF files with revision numbering and discipline tagging."),B,"upload-drawing","modal-lg");const D=document.getElementById("drawing-upload-project"),V=document.getElementById("drawing-upload-task");D&&V&&D.addEventListener("change",()=>{const T=D.value,O=j.data?.tasks?.filter(R=>R.projectId===T&&!R.deletedAt&&!R.deleted_at)||[];V.innerHTML=`<option value="">${e("مخطط عام لكامل المشروع","General Project Drawing")}</option>`+O.map(R=>`<option value="${o(R.id)}">${o(e(R.titleAr,R.titleEn))}</option>`).join("")});const N=document.getElementById("drawing-dropzone"),Y=document.getElementById("drawing-file-input"),ee=document.getElementById("drawing-selected-files-list"),A=document.getElementById("drawing-upload-validation-error"),X=document.getElementById("start-drawing-upload-btn");let q=[];const te=new Map,M=new Set(["jpg","jpeg","png","webp","gif"]),b=T=>`${T.name}|${T.size}|${T.lastModified}`,K=T=>{const O=b(T),R=te.get(O);if(R){try{URL.revokeObjectURL(R)}catch{}te.delete(O)}},oe=()=>{for(const T of te.values())try{URL.revokeObjectURL(T)}catch{}te.clear()};let U=null;typeof MutationObserver<"u"&&(U=new MutationObserver(()=>{document.getElementById("upload-drawing-form")||(oe(),U.disconnect())}),U.observe(n,{childList:!0})),n.querySelector('[data-action="close-modal"]')?.addEventListener("click",oe);const _=()=>{if(!q.length){ee.innerHTML="",X.disabled=!0;return}X.disabled=!t.length||!D?.value,ee.innerHTML=q.map((T,O)=>{const R=Se(T.name,T.type),fe=(T.name||"").split(".").pop()?.toLowerCase()||"",s=T.size>1048576?(T.size/1048576).toFixed(1)+" MB":Math.round(T.size/1024)+" KB";let a=`<span class="file-format-badge" style="background:${R.bg};color:${R.color};border:1px solid ${R.border};font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px;flex-shrink:0;">${o(R.ext)}</span>`;if(M.has(fe)&&typeof URL<"u"&&typeof URL.createObjectURL=="function"){const m=b(T);let h=te.get(m);h||(h=URL.createObjectURL(T),te.set(m,h)),a=`<img src="${o(h)}" alt="" style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--line);flex-shrink:0;" />`}return`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;background:var(--surface);border:1px solid var(--line);border-radius:8px;font-size:12px;max-width:100%;min-width:0;box-sizing:border-box;">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              ${a}
              <span style="font-weight:600;color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1;">${o(T.name)}</span>
              <span style="color:var(--muted);font-size:11px;flex-shrink:0;">(${s})</span>
            </div>
            <button type="button" data-file-remove="${O}" style="background:transparent;border:0;color:var(--red);cursor:pointer;font-size:16px;flex-shrink:0;" title="${e("إزالة الملف","Remove file")}">&times;</button>
          </div>
        `}).join(""),ee.querySelectorAll("[data-file-remove]").forEach(T=>{T.addEventListener("click",()=>{const O=parseInt(T.dataset.fileRemove,10),[R]=q.splice(O,1);R&&K(R),Y&&(Y.value=""),A&&!q.length&&(A.style.display="none",A.innerHTML=""),_()})})},be=T=>{const O=new Set(q.map(b)),R=[];let fe=0;for(const s of Array.from(T||[])){if(!s)continue;if(s.size<=0){R.push(`${o(s.name)}: ${e("الملف فارغ (0 بايت).","File is empty (0 bytes).")}`);continue}if(s.size>L){R.push(`${o(s.name)}: ${e(`يتجاوز الحد الأقصى (${$}).`,`Exceeds ${$} limit.`)}`);continue}if(ot(s,s.type)){R.push(`${o(s.name)}: ${e("نوع الملف محظور لأسباب أمنية.","File type blocked for security.")}`);continue}const a=b(s);O.has(a)||(O.add(a),q.push(s),fe++)}A&&(R.length?(A.innerHTML=R.join("<br>"),A.style.display="block",pe(e(`تم استبعاد ${R.length} ملف غير صالح.`,`Rejected ${R.length} invalid file(s).`),!0)):fe>0&&(A.style.display="none",A.innerHTML="")),_()};N&&Y&&(N.addEventListener("click",()=>Y.click()),Y.addEventListener("change",()=>{Y.files?.length&&(be(Y.files),Y.value="")}),N.addEventListener("dragover",T=>{T.preventDefault(),N.style.borderColor="var(--teal)"}),N.addEventListener("dragleave",()=>{N.style.borderColor="var(--line)"}),N.addEventListener("drop",T=>{T.preventDefault(),N.style.borderColor="var(--line)",T.dataTransfer?.files?.length&&be(T.dataTransfer.files)}));const se=document.getElementById("upload-drawing-form");se&&se.addEventListener("submit",async T=>{if(T.preventDefault(),!q.length)return;const O=D.value;if(!O)return;const R=V.value||null,fe=document.getElementById("drawing-upload-discipline")?.value||"architectural",s=document.getElementById("drawing-upload-status")?.value||"draft",a=[...q];oe(),U?.disconnect(),Ke(),typeof window.uploadDirectFiles=="function"&&window.uploadDirectFiles({files:a,projectId:O,taskId:R,discipline:fe,status:s})})}}export{mt as n,yt as t};
