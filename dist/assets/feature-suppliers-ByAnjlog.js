import{At as ue,Ct as H,F as A,J as s,Kt as S,V as e,Vt as D,Wt as h,dt as v,p as I,pt as q,zt as j}from"./core-boot-D7aNPHgO.js";var z=[{value:"manufacturer",ar:"مصنع",en:"Manufacturer"},{value:"distributor",ar:"موزع معتمد",en:"Distributor"},{value:"wholesaler",ar:"تاجر جملة",en:"Wholesaler"},{value:"retail",ar:"تجزئة / معرض",en:"Retail / Showroom"},{value:"supply_install",ar:"توريد وتركيب",en:"Supply & Install"}],_=[{value:"preferred",ar:"مفضّل",en:"Preferred",badge:"badge-teal"},{value:"approved",ar:"معتمد",en:"Approved",badge:"badge-blue"},{value:"probation",ar:"تحت التجربة",en:"Probation",badge:"badge-amber"},{value:"blacklisted",ar:"محظور",en:"Blacklisted",badge:"badge-red"}],ie=[{value:"cod",ar:"عند التسليم (COD)",en:"Cash on Delivery"},{value:"transfer",ar:"تحويل بنكي",en:"Bank Transfer"},{value:"net_30",ar:"آجل 30 يوم",en:"Net 30 Days"},{value:"net_60",ar:"آجل 60 يوم",en:"Net 60 Days"},{value:"cheque",ar:"شيك",en:"Cheque"}],M=[{value:"03",ar:"03 — خرسانة جاهزة ومسبقة الصب",en:"03 — Concrete"},{value:"04",ar:"04 — بلوك ومباني",en:"04 — Masonry & Blocks"},{value:"05",ar:"05 — حديد تسليح ومعادن",en:"05 — Metals & Rebar"},{value:"07",ar:"07 — عزل مائي وحراري",en:"07 — Thermal & Moisture Protection"},{value:"08",ar:"08 — ألمنيوم وزجاج وأبواب",en:"08 — Openings, Aluminum & Glass"},{value:"09",ar:"09 — تشطيبات ورخام وبورسلان",en:"09 — Finishes, Marble & Tiles"},{value:"21",ar:"21 — أنظمة مكافحة الحريق",en:"21 — Fire Suppression"},{value:"22",ar:"22 — سباكة ومواسير وصحيات",en:"22 — Plumbing & Sanitary"},{value:"23",ar:"23 — تكييف وتبريد (HVAC)",en:"23 — HVAC"},{value:"26",ar:"26 — كهرباء وإنارة وكابلات",en:"26 — Electrical & Lighting"},{value:"31",ar:"31 — أعمال ترابية ودفان وبحص",en:"31 — Earthwork & Aggregates"},{value:"32",ar:"32 — زراعة ومشاتل ولاندسكيب",en:"32 — Exterior & Landscaping"}],L=["حبة","م²","م³","طن","ردّ سقس","ردّ تريلا","ردّ دينا","طبلية","ربطة","لفة","م.ط","شوال","كرتونة"],Q=[{value:"ex_works",ar:"استلام من المستودع",en:"Ex-Works (Pickup)"},{value:"delivered_site",ar:"واصل للموقع",en:"Delivered to Site"},{value:"delivered_offloaded",ar:"واصل مع التنزيل",en:"Delivered & Offloaded"}],O=[{value:"in_stock",ar:"متوفر",en:"In Stock",badge:"badge-teal"},{value:"made_to_order",ar:"حسب الطلب",en:"Made to Order",badge:"badge-blue"},{value:"import",ar:"استيراد",en:"Import",badge:"badge-amber"},{value:"out_of_stock",ar:"غير متوفر",en:"Out of Stock",badge:"badge-red"}],ne=["الرياض","جدة","الدمام","الخبر","مكة المكرمة","المدينة المنورة","القصيم","أبها","خميس مشيط","الأحساء","الجبيل","ينبع","الطائف","تبوك","حائل"],Z=[{value:"shortlisted",ar:"مرشح",en:"Shortlisted",badge:"badge-neutral"},{value:"rfq_sent",ar:"أُرسل RFQ",en:"RFQ Sent",badge:"badge-blue"},{value:"quoted",ar:"تم التسعير",en:"Quoted",badge:"badge-amber"},{value:"awarded",ar:"مُرسى عليه",en:"Awarded",badge:"badge-teal"},{value:"delivered",ar:"تم التوريد",en:"Delivered",badge:"badge-teal"}];function x(t){return t==null||t===""?"—":`<span dir="ltr" class="sup-ltr-num">${s(String(t))}</span>`}function E(t){if(!t||typeof t!="string")return"";const a=t.trim();return/^https?:\/\//i.test(a)?a:""}function ye(t){if(!t)return"";const a=String(t).replace(/[٠-٩]/g,o=>String("٠١٢٣٤٥٦٧٨٩".indexOf(o))).replace(/[^\d]/g,"");return a?a.startsWith("00966")?a.slice(2):a.startsWith("966")?a:a.startsWith("05")&&a.length===10?`966${a.slice(1)}`:/^01[1-7]\d{7}$/.test(a)?`966${a.slice(1)}`:/^5\d{8}$/.test(a)?`966${a}`:a:""}function K(t,a=""){const o=ye(t);if(!o)return"";const r=`https://wa.me/${encodeURIComponent(o)}`;return a?`${r}?text=${encodeURIComponent(a)}`:r}function W(t,a,o=15,r=!0){const d=Number(t);if(!Number.isFinite(d))return 0;const p=1+(Number.isFinite(Number(o))?Number(o):15)/100;return r?a?d:Math.round(d*p*100)/100:a?Math.round(d/p*100)/100:d}function P(t,a="SAR"){const o=Number(t);if(!Number.isFinite(o))return"—";const r=o.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});return`<span dir="ltr" class="sup-ltr-num">${s(r)} ${s(a||"SAR")}</span>`}function N(t,a){const o=t.find(r=>r.value===a);return o?e(o.ar,o.en):a||"—"}function J(t,a){return t.find(o=>o.value===a)?.badge||"badge-neutral"}function $e(t){if(!t)return!1;const a=Date.parse(t);if(Number.isNaN(a))return!1;const o=new Date;return o.setHours(0,0,0,0),a<o.getTime()}function ge(t,a){const o=Array.isArray(t?.items)?t.items:[],r=Array.isArray(t?.suppliers)?t.suppliers:[],d=new Map(r.map(b=>[b.id,b])),p=S.suppliersVatIncl!==!1,n=A("manage_suppliers")||q(),i=H(a.catalogSearch||""),l=a.catalogSupplier||"all",c=a.catalogCsi||"all",f=a.catalogAvailability||"all",m=o.filter(b=>{if(l!=="all"&&b.supplierId!==l||c!=="all"&&b.csiDivision!==c||f!=="all"&&b.availability!==f)return!1;if(i){const g=d.get(b.supplierId);if(!H([b.nameAr,b.nameEn,b.sku,b.brand,b.originCountry,b.unit,g?.nameAr,g?.nameEn].filter(Boolean).join(" ")).includes(i))return!1}return!0}),y=m.map(b=>{const g=d.get(b.supplierId),w=g?e(g.nameAr,g.nameEn||g.nameAr):e("مورد غير محدد","Unknown supplier"),C=W(b.unitPrice,!!b.vatIncluded,b.vatRate??15,p),u=$e(b.validUntil),R=J(O,b.availability),F=Number(b.deliveryFee||0);return`
      <tr>
        <td>
          <div style="font-weight:700;color:var(--ink);">${s(e(b.nameAr,b.nameEn||b.nameAr))}</div>
          <div style="font-size:11px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;margin-top:2px;">
            ${b.sku?`<span>SKU: ${x(b.sku)}</span>`:""}
            ${b.brand?`<span>${s(b.brand)}</span>`:""}
            ${b.originCountry?`<span>${s(b.originCountry)}</span>`:""}
          </div>
        </td>
        <td>
          <button type="button" class="sup-card-title" style="font-size:12px;" data-action="sup-open-drawer" data-id="${s(b.supplierId)}">
            ${s(w)}
          </button>
          ${g?.city?`<div style="font-size:11px;color:var(--muted);">${s(g.city)}</div>`:""}
        </td>
        <td><span class="sup-tag">${s(b.unit||"حبة")}</span></td>
        <td>
          <div style="font-weight:800;color:var(--ink);">${P(C,b.currency||"SAR")}</div>
          <div style="font-size:10px;color:var(--muted);">
            ${p?e("شامل ضريبة 15%","Incl. 15% VAT"):e("قبل الضريبة","Excl. VAT")}
          </div>
        </td>
        <td>
          <div style="font-size:12px;">${s(N(Q,b.deliveryScope||"ex_works"))}</div>
          ${F>0?`<div style="font-size:11px;color:var(--muted);">+ ${P(F,b.currency||"SAR")}</div>`:""}
          ${b.moq?`<div style="font-size:11px;color:var(--muted);">${e("أقل كمية:","MOQ:")} ${s(b.moq)}</div>`:""}
        </td>
        <td>
          <span class="badge ${s(R)}">${s(N(O,b.availability||"in_stock"))}</span>
          ${b.leadTimeDays?`<div style="font-size:11px;color:var(--muted);margin-top:3px;">${x(b.leadTimeDays)} ${e("يوم","days")}</div>`:""}
          ${b.validUntil?`
            <div style="margin-top:3px;">
              <span class="badge ${u?"badge-red":"badge-neutral"}" style="font-size:10px;">
                ${u?e("منتهي الصلاحية","Expired"):e("صالح حتى","Valid")} ${x(b.validUntil)}
              </span>
            </div>
          `:""}
        </td>
        ${n?`
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-ghost btn-xs" data-action="sup-open-item-modal" data-item-id="${s(b.id)}" aria-label="${e("تعديل الصنف","Edit item")}">
              ${v("edit",14)}
            </button>
            <button type="button" class="btn btn-ghost btn-xs" style="color:var(--red);" data-action="sup-delete-item" data-item-id="${s(b.id)}" aria-label="${e("حذف الصنف","Delete item")}">
              ${v("trash",14)}
            </button>
          </td>
        `:""}
      </tr>
    `}).join("");return`
    <div class="sup-toolbar">
      <div class="sup-toolbar-filters">
        <div class="search-box">
          ${v("search",15)}
          <input type="search" data-sup-search="catalog" value="${s(a.catalogSearch||"")}" placeholder="${e("ابحث بالصنف، الكود SKU، العلامة، المورد...","Search item, SKU, brand, supplier...")}" />
        </div>
        <select class="filter-select" data-sup-filter="catalogSupplier" aria-label="${e("تصفية بالمورد","Filter by supplier")}">
          <option value="all">${e("كل الموردين","All Suppliers")}</option>
          ${r.map(b=>`<option value="${s(b.id)}" ${l===b.id?"selected":""}>${s(e(b.nameAr,b.nameEn||b.nameAr))}</option>`).join("")}
        </select>
        <select class="filter-select" data-sup-filter="catalogCsi" aria-label="${e("تصفية بالتخصص","Filter by division")}">
          <option value="all">${e("كل التخصصات","All Divisions")}</option>
          ${M.map(b=>`<option value="${s(b.value)}" ${c===b.value?"selected":""}>${s(e(b.ar,b.en))}</option>`).join("")}
        </select>
        <select class="filter-select" data-sup-filter="catalogAvailability" aria-label="${e("تصفية بالتوفر","Filter by availability")}">
          <option value="all">${e("كل حالات التوفر","All Availability")}</option>
          ${O.map(b=>`<option value="${s(b.value)}" ${f===b.value?"selected":""}>${s(e(b.ar,b.en))}</option>`).join("")}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <button type="button" class="sup-vat-toggle ${p?"is-incl":""}" data-action="sup-toggle-vat">
          ${v("check",14)}
          <span>${p?e("الأسعار: شامل الضريبة 15%","Prices: Incl. 15% VAT"):e("الأسعار: قبل الضريبة","Prices: Excl. VAT")}</span>
        </button>
        ${n?`
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-quote-parser" data-mode="catalog">
            ${v("fileText",14)}
            <span>${e("استيراد من نص عرض السعر","Parse Quote Text")}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-item-modal">
            ${v("plus",14)}
            <span>${e("إضافة صنف للكتالوج","Add Catalog Item")}</span>
          </button>
        `:""}
      </div>
    </div>

    ${m.length?`
      <div class="sup-table-wrap">
        <table class="sup-table">
          <thead>
            <tr>
              <th>${e("الصنف / المواصفات","Item / Specs")}</th>
              <th>${e("المورد","Supplier")}</th>
              <th>${e("الوحدة","Unit")}</th>
              <th>${e("سعر الوحدة","Unit Price")}</th>
              <th>${e("التسليم والحد الأدنى","Delivery & MOQ")}</th>
              <th>${e("التوفر والصلاحية","Availability & Validity")}</th>
              ${n?`<th>${e("إجراءات","Actions")}</th>`:""}
            </tr>
          </thead>
          <tbody>${y}</tbody>
        </table>
      </div>
    `:`
      <div class="sup-empty">
        ${v("package",28)}
        <h3>${e("لا توجد أصناف مطابقة في الكتالوج","No matching catalog items")}</h3>
        <p>${e("أضف أصناف وأسعار الموردين بوحدات السوق السعودي لتسهيل المقارنة وإعداد طلبات التسعير.","Add supplier items and Saudi market units to compare prices and speed up RFQs.")}</p>
        ${n?`
          <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-item-modal">
            ${v("plus",14)} <span>${e("إضافة أول صنف","Add First Item")}</span>
          </button>
        `:""}
      </div>
    `}
  `}function he(t=null){const a=!!(t&&t.id),o=new Set(Array.isArray(t?.csiDivisions)?t.csiDivisions:[]),r=Array.isArray(t?.tags)?t.tags.join(", "):"",d=`
    <form data-form="sup-save-supplier" data-id="${s(t?.id||"")}">
      <div class="sup-form-grid">
        <div class="sup-field">
          <label>${e("اسم المورد بالعربية *","Supplier Name (Arabic) *")}</label>
          <input type="text" name="nameAr" required value="${s(t?.nameAr||"")}" placeholder="${e("مثال: شركة الرياض لمواد البناء","e.g. Riyadh Building Materials")}" />
        </div>
        <div class="sup-field">
          <label>${e("الاسم بالإنجليزية","Supplier Name (English)")}</label>
          <input type="text" name="nameEn" value="${s(t?.nameEn||"")}" placeholder="Riyadh Building Materials" />
        </div>
        <div class="sup-field">
          <label>${e("تصنيف المورد","Supplier Role")}</label>
          <select name="roleType">
            ${z.map(n=>`<option value="${s(n.value)}" ${(t?.roleType||"wholesaler")===n.value?"selected":""}>${s(e(n.ar,n.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("حالة الاعتماد","Approval Status")}</label>
          <select name="approvalStatus">
            ${_.map(n=>`<option value="${s(n.value)}" ${(t?.approvalStatus||"approved")===n.value?"selected":""}>${s(e(n.ar,n.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("المدينة","City")}</label>
          <input type="text" name="city" list="sup-saudi-cities-list" value="${s(t?.city||"الرياض")}" />
          <datalist id="sup-saudi-cities-list">
            ${ne.map(n=>`<option value="${s(n)}"></option>`).join("")}
          </datalist>
        </div>
        <div class="sup-field">
          <label>${e("الحي / المنطقة الصناعية","District / Industrial Area")}</label>
          <input type="text" name="district" value="${s(t?.district||"")}" placeholder="${e("السلي، الصناعية الثانية...","Al-Sulay, 2nd Industrial...")}" />
        </div>
        <div class="sup-field">
          <label>${e("رقم الهاتف / الجوال","Phone / Mobile")}</label>
          <input type="tel" name="phone" dir="ltr" value="${s(t?.phone||"")}" placeholder="+966 5X XXX XXXX" />
        </div>
        <div class="sup-field">
          <label>${e("رقم الواتساب (إن اختلف)","WhatsApp (if different)")}</label>
          <input type="tel" name="whatsapp" dir="ltr" value="${s(t?.whatsapp||"")}" placeholder="+966 5X XXX XXXX" />
        </div>
        <div class="sup-field">
          <label>${e("البريد الإلكتروني","Email")}</label>
          <input type="email" name="email" dir="ltr" value="${s(t?.email||"")}" placeholder="sales@supplier.sa" />
        </div>
        <div class="sup-field">
          <label>${e("الموقع الإلكتروني","Website URL")}</label>
          <input type="url" name="website" dir="ltr" value="${s(t?.website||"")}" placeholder="https://supplier.sa" />
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("العنوان / رابط خرائط قوقل","Address & Google Maps URL")}</label>
          <div class="sup-form-grid">
            <input type="text" name="address" value="${s(t?.address||"")}" placeholder="${e("العنوان التفصيلي","Street / Warehouse address")}" />
            <input type="url" name="mapsUrl" dir="ltr" value="${s(t?.mapsUrl||"")}" placeholder="https://maps.google.com/..." />
          </div>
        </div>
        <div class="sup-field">
          <label>${e("شروط الدفع","Payment Terms")}</label>
          <select name="paymentTermType">
            ${ie.map(n=>`<option value="${s(n.value)}" ${(t?.paymentTermType||"transfer")===n.value?"selected":""}>${s(e(n.ar,n.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("الرقم الضريبي (VAT 15 خانة)","VAT Number (15 digits)")}</label>
          <input type="text" name="vatNumber" dir="ltr" value="${s(t?.vatNumber||"")}" placeholder="300000000000003" />
        </div>
        <div class="sup-field">
          <label>${e("رقم السجل التجاري (CR)","Commercial Reg. (CR)")}</label>
          <input type="text" name="crNumber" dir="ltr" value="${s(t?.crNumber||"")}" placeholder="1010XXXXXX" />
        </div>
        <div class="sup-field">
          <label>${e("الآيبان (IBAN) واسم البنك","IBAN & Bank Name")}</label>
          <div class="sup-form-grid">
            <input type="text" name="iban" dir="ltr" value="${s(t?.iban||"")}" placeholder="SA..." />
            <input type="text" name="bankName" value="${s(t?.bankName||"")}" placeholder="${e("الراجحي / الأهلي...","Al Rajhi / SNB...")}" />
          </div>
        </div>
        <div class="sup-field sup-form-full">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="zatcaCompliant" value="1" ${t?.zatcaCompliant?"checked":""} />
            <span>${e("ملتزم بالفوترة الإلكترونية (ZATCA)","ZATCA E-Invoicing Compliant")}</span>
          </label>
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("التخصصات (CSI Divisions)","Trade Divisions (CSI)")}</label>
          <div class="sup-check-grid">
            ${M.map(n=>`
              <label class="sup-check-chip">
                <input type="checkbox" name="csiDivisions" value="${s(n.value)}" ${o.has(n.value)?"checked":""} />
                <span>${s(e(n.ar,n.en))}</span>
              </label>
            `).join("")}
          </div>
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("وسوم بحث إضافية (مفصولة بفاصلة)","Search Tags (comma-separated)")}</label>
          <input type="text" name="tags" value="${s(r)}" placeholder="${e("حصى، بحص، رمل أحمر، سابك...","aggregates, sand, rebar...")}" />
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("ملاحظات داخلية","Internal Notes")}</label>
          <textarea name="notes" rows="3">${s(t?.notes||"")}</textarea>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary">${a?e("حفظ التعديلات","Save Changes"):e("إضافة المورد","Add Supplier")}</button>
      </div>
    </form>
  `,p=document.getElementById("modal-root");p&&(p.innerHTML=D(a?e("تعديل بيانات المورد","Edit Supplier"):e("إضافة مورد جديد","Add New Supplier"),e("تُحفظ بيانات الموردين في دليل المشتريات الموحد للمشاريع.","Supplier profiles are shared across project procurement workflows."),d,"sup-supplier-modal","modal-lg"))}function Se(t=null,a=[],o=""){const r=!!(t&&t.id),d=t?.supplierId||o||a[0]?.id||"",p=`
    <form data-form="sup-save-item" data-item-id="${s(t?.id||"")}">
      <div class="sup-form-grid">
        <div class="sup-field sup-form-full">
          <label>${e("المورد *","Supplier *")}</label>
          <select name="supplierId" required ${r?"disabled":""}>
            ${a.map(i=>`<option value="${s(i.id)}" ${i.id===d?"selected":""}>${s(e(i.nameAr,i.nameEn||i.nameAr))}${i.city?` — ${s(i.city)}`:""}</option>`).join("")}
          </select>
          ${r?`<input type="hidden" name="supplierId" value="${s(d)}" />`:""}
        </div>
        <div class="sup-field">
          <label>${e("اسم الصنف بالعربية *","Item Name (Arabic) *")}</label>
          <input type="text" name="nameAr" required value="${s(t?.nameAr||"")}" placeholder="${e("مثال: بلوك بركاني معزول 20 سم","e.g. Insulated Block 20cm")}" />
        </div>
        <div class="sup-field">
          <label>${e("الاسم بالإنجليزية","Item Name (English)")}</label>
          <input type="text" name="nameEn" value="${s(t?.nameEn||"")}" />
        </div>
        <div class="sup-field">
          <label>${e("رمز الصنف (SKU)","SKU")}</label>
          <input type="text" name="sku" dir="ltr" value="${s(t?.sku||"")}" />
        </div>
        <div class="sup-field">
          <label>${e("التخصص (CSI)","Division")}</label>
          <select name="csiDivision">
            <option value="">${e("— اختياري —","— Optional —")}</option>
            ${M.map(i=>`<option value="${s(i.value)}" ${t?.csiDivision===i.value?"selected":""}>${s(e(i.ar,i.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("العلامة التجارية","Brand")}</label>
          <input type="text" name="brand" value="${s(t?.brand||"")}" />
        </div>
        <div class="sup-field">
          <label>${e("بلد المنشأ","Origin Country")}</label>
          <input type="text" name="originCountry" value="${s(t?.originCountry||"")}" placeholder="${e("السعودية / إيطاليا...","Saudi Arabia / Italy...")}" />
        </div>
        <div class="sup-field">
          <label>${e("وحدة القياس *","Unit *")}</label>
          <select name="unit" required>
            ${L.map(i=>`<option value="${s(i)}" ${(t?.unit||"حبة")===i?"selected":""}>${s(i)}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("سعر الوحدة (SAR) *","Unit Price (SAR) *")}</label>
          <input type="number" name="unitPrice" dir="ltr" step="0.01" min="0" required value="${s(t?.unitPrice??"")}" />
        </div>
        <div class="sup-field">
          <label>${e("نطاق التسليم","Delivery Scope")}</label>
          <select name="deliveryScope">
            ${Q.map(i=>`<option value="${s(i.value)}" ${(t?.deliveryScope||"ex_works")===i.value?"selected":""}>${s(e(i.ar,i.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("رسوم التوصيل (SAR)","Delivery Fee (SAR)")}</label>
          <input type="number" name="deliveryFee" dir="ltr" step="0.01" min="0" value="${s(t?.deliveryFee??0)}" />
        </div>
        <div class="sup-field">
          <label>${e("التوفر","Availability")}</label>
          <select name="availability">
            ${O.map(i=>`<option value="${s(i.value)}" ${(t?.availability||"in_stock")===i.value?"selected":""}>${s(e(i.ar,i.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("مدة التوريد (أيام)","Lead Time (days)")}</label>
          <input type="number" name="leadTimeDays" dir="ltr" min="0" value="${s(t?.leadTimeDays??"")}" />
        </div>
        <div class="sup-field">
          <label>${e("الحد الأدنى للطلب (MOQ)","Minimum Order Qty (MOQ)")}</label>
          <input type="text" name="moq" value="${s(t?.moq||"")}" placeholder="${e("مثال: 10 طبليات","e.g. 10 pallets")}" />
        </div>
        <div class="sup-field">
          <label>${e("صلاحية السعر حتى","Price Valid Until")}</label>
          <input type="date" name="validUntil" dir="ltr" value="${s(t?.validUntil?String(t.validUntil).slice(0,10):"")}" />
        </div>
        <div class="sup-field sup-form-full">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="vatIncluded" value="1" ${t?.vatIncluded?"checked":""} />
            <span>${e("السعر المُدخل شامل ضريبة القيمة المضافة 15%","Entered price includes 15% VAT")}</span>
          </label>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary">${r?e("حفظ الصنف","Save Item"):e("إضافة للكتالوج","Add to Catalog")}</button>
      </div>
    </form>
  `,n=document.getElementById("modal-root");n&&(n.innerHTML=D(r?e("تعديل صنف الكتالوج","Edit Catalog Item"):e("إضافة صنف جديد","Add Catalog Item"),e("يتم حفظ تغييرات الأسعار تلقائياً في سجل تاريخ الأسعار.","Price updates are recorded automatically in price history."),p,"sup-item-modal"))}function Ae(t,a=""){const o=`
    <form data-form="sup-rate-supplier" data-supplier-id="${s(t)}">
      <div class="sup-field" style="margin-bottom:14px;">
        <label>${e("اختر التقييم من 1 إلى 5","Select rating from 1 to 5")}</label>
        <div class="sup-rating-stars">
          ${[1,2,3,4,5].map(d=>`
            <label class="sup-star-radio">
              <input type="radio" name="rating" value="${d}" ${d===5?"checked":""} />
              <span dir="ltr" class="sup-ltr-num">${d} / 5</span>
            </label>
          `).join("")}
        </div>
      </div>
      <div class="sup-field">
        <label>${e("ملاحظة التقييم (اختياري)","Evaluation Note (optional)")}</label>
        <textarea name="note" rows="3" placeholder="${e("الالتزام بالمواعيد، جودة التوريد، سرعة التجاوب...","On-time delivery, material quality, responsiveness...")}"></textarea>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary">${e("حفظ التقييم","Save Rating")}</button>
      </div>
    </form>
  `,r=document.getElementById("modal-root");r&&(r.innerHTML=D(e("تقييم أداء المورد","Rate Supplier Performance"),a||"",o,"sup-rate-modal"))}function we(t,a,o=[]){const r=o.filter(n=>n.approvalStatus!=="blacklisted"),d=`
    <form data-form="sup-link-task" data-task-id="${s(t)}" data-project-id="${s(a||"")}">
      <div class="sup-form-grid">
        <div class="sup-field sup-form-full">
          <label>${e("اختر المورد *","Select Supplier *")}</label>
          <select name="supplierId" required>
            <option value="">${e("— اختر مورداً —","— Select Supplier —")}</option>
            ${r.map(n=>`<option value="${s(n.id)}">${s(e(n.nameAr,n.nameEn||n.nameAr))}${n.city?` — ${s(n.city)}`:""}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("الحالة","Status")}</label>
          <select name="status">
            ${Z.map(n=>`<option value="${s(n.value)}">${s(e(n.ar,n.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("المبلغ المقتبس (SAR)","Quoted Amount (SAR)")}</label>
          <input type="number" name="quotedAmount" dir="ltr" step="0.01" min="0" placeholder="0.00" />
        </div>
        <div class="sup-field sup-form-full">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="vatIncluded" value="1" />
            <span>${e("المبلغ شامل ضريبة 15%","Amount includes 15% VAT")}</span>
          </label>
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("ملاحظة الدور / التوريد","Supply / Role Note")}</label>
          <input type="text" name="roleNote" placeholder="${e("مثال: توريد البورسلان للدور الأرضي","e.g. Ground floor porcelain supply")}" />
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary">${e("ربط المورد بالمهمة","Link Supplier")}</button>
      </div>
    </form>
  `,p=document.getElementById("modal-root");p&&(p.innerHTML=D(e("ربط مورد بالمهمة","Link Supplier to Task"),e("اختر مورداً من الدليل لمتابعة التسعير والتوريد ضمن هذه المهمة.","Link a directory supplier to track quoting and delivery for this task."),d,"sup-link-task-modal"))}function me(t={}){const a=t.unit||"حبة",o=a&&!L.includes(a),r=t.unitPrice??t.price??"",d=!!t.vatIncluded;return`
    <tr data-qp-row="true">
      <td>
        <input type="text" data-qp-field="nameAr" value="${s(t.nameAr||t.name||"")}" placeholder="${e("اسم الصنف","Item name")}" />
      </td>
      <td>
        <select data-qp-field="unit">
          ${o?`<option value="${s(a)}" selected>${s(a)}</option>`:""}
          ${L.map(p=>`<option value="${s(p)}" ${a===p?"selected":""}>${s(p)}</option>`).join("")}
        </select>
      </td>
      <td>
        <input type="number" data-qp-field="unitPrice" dir="ltr" step="0.01" min="0" value="${s(r)}" placeholder="0.00" />
      </td>
      <td style="text-align:center;">
        <input type="checkbox" data-qp-field="vatIncluded" ${d?"checked":""} aria-label="${e("شامل الضريبة","VAT included")}" />
      </td>
      <td style="text-align:center;">
        <button type="button" class="btn btn-ghost btn-xs" style="color:var(--red);" data-action="sup-qp-remove-row" aria-label="${e("حذف الصف","Remove row")}">
          ${v("close",13)}
        </button>
      </td>
    </tr>
  `}function xe(t=[],a={},o="catalog"){const r=Array.isArray(t)&&t.length?t:[{nameAr:"",unit:"حبة",unitPrice:"",vatIncluded:!!a.defaultVatIncluded}];let d="";if(typeof a.summary=="string"&&a.summary.trim())d=`<div class="sup-helper-note" style="margin-bottom:8px;">${s(a.summary.trim())}</div>`;else if(a.summary&&typeof a.summary=="object"){const i=a.summary,l=[];typeof i.vatIncluded=="boolean"&&l.push(`<span class="sup-tag">${i.vatIncluded?e("شامل الضريبة 15%","Incl. 15% VAT"):e("قبل الضريبة","Excl. VAT")}</span>`),Number.isFinite(Number(i.deliveryFee))&&Number(i.deliveryFee)>0&&l.push(`<span class="sup-tag">${e("التوصيل:","Delivery:")} ${P(Number(i.deliveryFee),i.currency||"SAR")}</span>`),Number.isFinite(Number(i.leadTimeDays))&&Number(i.leadTimeDays)>0&&l.push(`<span class="sup-tag">${e("مدة التوريد:","Lead time:")} ${x(i.leadTimeDays)} ${e("يوم","days")}</span>`),i.validUntil&&l.push(`<span class="sup-tag">${e("صالح حتى:","Valid until:")} ${x(String(i.validUntil).slice(0,10))}</span>`),l.length&&(d=`<div class="sup-tags-row" style="margin-bottom:8px;">${l.join("")}</div>`)}const p=typeof a.source=="string"?a.source.trim():"",n=o==="rfq"?e("اعتماد وحفظ الأصناف في الرد","Apply Parsed Items to Reply"):e("اعتماد وحفظ الأصناف","Approve & Save Items");return`
    <div class="sup-qp-preview-head">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:13px;color:var(--ink);">${e("معاينة الأصناف المستخرجة (قابلة للتعديل)","Extracted Items Preview (Editable)")}</strong>
        <span class="badge badge-teal">${x(r.length)}</span>
        ${p?`<span class="badge badge-neutral">${s(p)}</span>`:""}
      </div>
      <button type="button" class="btn btn-soft btn-xs" data-action="sup-qp-add-row">
        ${v("plus",12)} <span>${e("إضافة صف","Add Row")}</span>
      </button>
    </div>
    ${d}
    <div class="sup-table-wrap">
      <table class="sup-table sup-qp-table">
        <thead>
          <tr>
            <th>${e("اسم الصنف","Item Name")}</th>
            <th>${e("الوحدة","Unit")}</th>
            <th>${e("سعر الوحدة (SAR)","Unit Price (SAR)")}</th>
            <th style="text-align:center;">${e("شامل الضريبة","VAT Incl.")}</th>
            <th style="width:44px;"></th>
          </tr>
        </thead>
        <tbody id="sup-qp-tbody">
          ${r.map(i=>me(i)).join("")}
        </tbody>
      </table>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
      <button type="button" class="btn btn-primary" data-action="sup-save-parsed-items" id="sup-qp-save-btn">
        ${v("check",14)} <span>${n}</span>
      </button>
    </div>
  `}function Ie(t={},a=[]){const o=t.mode==="rfq"?"rfq":"catalog",r=a.filter(l=>l.approvalStatus!=="blacklisted"),d=t.supplierId||r[0]?.id||"",p=S.suppliersVatIncl!==!1,n=`
    <div class="sup-qp-wrap" data-qp-mode="${s(o)}">
      <form data-form="sup-parse-quote" id="sup-quote-parser-form">
        <div class="sup-form-grid">
          ${o==="catalog"?`
            <div class="sup-field sup-form-full">
              <label for="sup-qp-supplier">${e("المورد المستهدف *","Target Supplier *")}</label>
              <select id="sup-qp-supplier" name="supplierId" required>
                <option value="">${e("— اختر مورداً —","— Select Supplier —")}</option>
                ${r.map(l=>`<option value="${s(l.id)}" ${l.id===d?"selected":""}>${s(e(l.nameAr,l.nameEn||l.nameAr))}${l.city?` — ${s(l.city)}`:""}</option>`).join("")}
              </select>
            </div>
          `:`
            <div class="sup-field sup-form-full">
              <div class="sup-helper-note">
                ${e("سيتم استخراج الأصناف وحساب الإجمالي لتعبئة نموذج رد عرض السعر تلقائياً.","Extracted items and total will prefill the RFQ quote reply form automatically.")}
                ${t.supplierName?` — <strong>${s(t.supplierName)}</strong>`:""}
              </div>
            </div>
          `}
          <div class="sup-field sup-form-full">
            <label for="sup-qp-text">${e("نص عرض السعر (واتساب / بريد / CSV) *","Quote Text (WhatsApp / Email / CSV) *")}</label>
            <textarea id="sup-qp-text" name="text" rows="6" dir="auto" required placeholder="${e(`مثال:
بلوك بركاني 20 سم - 4.50 ريال للحبة
اسمنت بورتلاندي - 18 ريال للكيس
رمل أحمر - 950 ريال للرد سقس`,`Example:
Insulated Block 20cm - 4.50 SAR/piece
Portland Cement - 18 SAR/bag
Red Sand - 950 SAR/truckload`)}"></textarea>
          </div>
          <div class="sup-field sup-form-full" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <label class="sup-check-chip" style="width:fit-content;">
              <input type="checkbox" id="sup-qp-vat" name="defaultVatIncluded" value="1" ${p?"checked":""} />
              <span>${e("الأسعار في النص شاملة ضريبة 15% افتراضياً","Prices in text include 15% VAT by default")}</span>
            </label>
            <button type="submit" class="btn btn-primary btn-sm" id="sup-qp-parse-btn">
              ${v("list",14)}
              <span>${e("استخراج الأصناف والأسعار","Extract Items & Prices")}</span>
            </button>
          </div>
        </div>
      </form>

      <div id="sup-qp-preview" class="sup-qp-preview" hidden></div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إغلاق","Close")}</button>
      </div>
    </div>
  `,i=document.getElementById("modal-root");i&&(i.innerHTML=D(e("استيراد من نص عرض السعر","Parse Quote Text"),e("الصق نص عرض السعر من واتساب أو البريد الإلكتروني أو CSV لاستخراج الأصناف ومراجعتها قبل الحفظ.","Paste supplier quote text from WhatsApp, email, or CSV to extract and review line items before saving."),n,"sup-quote-parser-modal","modal-lg"))}var ke=[{nameAr:"منصة مقاول (الهيئة السعودية للمقاولين)",nameEn:"Muqawil (Saudi Contractors Authority)",url:"https://muqawil.org/ar/contractors"},{nameAr:"مدن — المصانع السعودية",nameEn:"MODON Industrial Directory",url:"https://modon.gov.sa/ar/Pages/default.aspx"},{nameAr:"الدليل الصناعي السعودي",nameEn:"Saudi Industrial Directory",url:"https://industry.com.sa"},{nameAr:"الصفحات الزرقاء السعودية",nameEn:"Blue Pages Saudi Arabia",url:"https://www.bluepages.com.sa"}];function qe(t){return t?[`${e("المورد","Supplier")}: ${t.nameAr||t.nameEn||""}`,t.phone?`${e("الهاتف","Phone")}: ${t.phone}`:"",t.whatsapp&&t.whatsapp!==t.phone?`${e("واتساب","WhatsApp")}: ${t.whatsapp}`:"",t.city||t.district||t.address?`${e("الموقع","Location")}: ${[t.city,t.district,t.address].filter(Boolean).join(" - ")}`:"",t.mapsUrl?`${e("رابط الخريطة","Maps")}: ${t.mapsUrl}`:"",t.vatNumber?`${e("الرقم الضريبي (VAT)","VAT")}: ${t.vatNumber}`:"",t.iban?`${e("الآيبان (IBAN)","IBAN")}: ${t.iban}${t.bankName?` (${t.bankName})`:""}`:""].filter(Boolean).join(`
`):""}function Ce(t,a){const o=!!t?.placesConfigured,r=t?.discoverConfig||{},d=Array.isArray(r.cities)?r.cities:[],p=r.cityHubs||{},n=Array.isArray(r.officialDirectories)&&r.officialDirectories.length?r.officialDirectories:ke,i=a.discoverMode||"hub",l=a.discoverCity||"الرياض",c=d.find(g=>g.nameAr===l||g.nameEn===l||g.id===l),f=Array.isArray(c?.hubs)?c.hubs:Array.isArray(p[l]?.hubs)?p[l].hubs:[],m=(S.data?.projects||[]).filter(g=>!g.deletedAt&&!g.deleted_at),y=Array.isArray(a.discoverResults)?a.discoverResults:[],b=a.selectedPlaceIds||new Set;return`
    <section class="sup-discovery-panel" aria-label="${e("اكتشاف الموردين","Supplier Discovery")}">
      <div class="sup-header">
        <div class="sup-header-copy">
          <h3 class="panel-title">${e("اكتشاف واستيراد الموردين","Discover & Import Suppliers")}</h3>
          <p class="panel-subtitle">${e("ابحث في أسواق ومناطق المملكة الصناعية أو حول مواقع المشاريع واستورد الموردين بدون تكرار.","Search Saudi industrial hubs or around project sites and import deduplicated suppliers.")}</p>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-toggle-discovery" aria-label="${e("إغلاق اللوحة","Close panel")}">
          ${v("close",14)}
        </button>
      </div>

      ${o?`
        <div class="sup-discovery-modes">
          <button type="button" class="btn btn-xs ${i==="hub"?"btn-primary":"btn-soft"}" data-action="sup-discover-mode" data-mode="hub">
            ${v("pin",13)} <span>${e("حسب السوق / المنطقة الصناعية","By Industrial Hub")}</span>
          </button>
          <button type="button" class="btn btn-xs ${i==="project_radius"?"btn-primary":"btn-soft"}" data-action="sup-discover-mode" data-mode="project_radius">
            ${v("compass",13)} <span>${e("حول موقع مشروع","Around Project Site")}</span>
          </button>
          <button type="button" class="btn btn-xs ${i==="city_quadtree"?"btn-primary":"btn-soft"}" data-action="sup-discover-mode" data-mode="city_quadtree">
            ${v("globe",13)} <span>${e("مسح شامل للمدينة (تدريجي)","City Grid Scan (Step-by-Step)")}</span>
          </button>
        </div>

        <form data-form="sup-places-search" class="sup-discovery-form-grid">
          <div class="sup-field">
            <label>${e("نشاط / مادة البحث *","Trade / Material Keyword *")}</label>
            <input type="text" name="query" required value="${s(a.discoverQuery||"")}" placeholder="${e("مثال: مصنع بلوك، رخام، مستلزمات كهرباء، مشاتل...","e.g. block factory, marble, electrical, nursery...")}" />
          </div>
          ${i!=="project_radius"?`
            <div class="sup-field">
              <label>${e("المدينة","City")}</label>
              <select name="city" data-sup-filter="discoverCity">
                ${ne.map(g=>`<option value="${s(g)}" ${l===g?"selected":""}>${s(g)}</option>`).join("")}
              </select>
            </div>
          `:`
            <div class="sup-field">
              <label>${e("المشروع","Project")}</label>
              <select name="projectId">
                <option value="">${e("— اختر مشروعاً —","— Select Project —")}</option>
                ${m.map(g=>`<option value="${s(g.id)}" ${a.discoverProjectId===g.id?"selected":""}>${s(e(g.nameAr||g.name,g.nameEn||g.name))}</option>`).join("")}
              </select>
            </div>
            <div class="sup-field">
              <label>${e("نطاق البحث (كم)","Radius (km)")}</label>
              <select name="radiusKm">
                <option value="5" ${String(a.discoverRadiusKm||"15")==="5"?"selected":""}>5 km</option>
                <option value="15" ${String(a.discoverRadiusKm||"15")==="15"?"selected":""}>15 km</option>
                <option value="30" ${String(a.discoverRadiusKm||"15")==="30"?"selected":""}>30 km</option>
              </select>
            </div>
          `}
          ${i==="hub"?`
            <div class="sup-field">
              <label>${e("السوق / الحي الصناعي","Industrial Hub / District")}</label>
              ${f.length?`
                <select name="hub">
                  <option value="">${e("كل أسواق المدينة","All City Hubs")}</option>
                  ${f.map(g=>`<option value="${s(g.id||g.nameAr||g.name)}">${s(e(g.nameAr||g.name,g.nameEn||g.name))}</option>`).join("")}
                </select>
              `:`
                <input type="text" name="hub" value="${s(a.discoverHub||"")}" placeholder="${e("السلي، الصناعية الثانية، الخمرة...","Industrial area or district...")}" />
              `}
            </div>
          `:""}
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="submit" class="btn btn-primary btn-sm" ${a.discoverLoading?"disabled":""}>
              ${v("search",14)}
              <span>${a.discoverLoading?e("جاري البحث...","Searching..."):e("بحث عن موردين","Search Places")}</span>
            </button>
          </div>
        </form>

        ${y.length?`
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span style="font-size:12px;color:var(--muted);">
              ${e("النتائج المرشحة:","Candidate Results:")} ${x(y.length)}
            </span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${a.discoverHasMore?`
                <button type="button" class="btn btn-soft btn-xs" data-action="sup-places-next" ${a.discoverLoading?"disabled":""}>
                  ${v("refresh",13)} <span>${e("مسح المنطقة التالية / عرض المزيد","Scan Next Area / Load More")}</span>
                </button>
              `:""}
              <button type="button" class="btn btn-primary btn-xs" data-action="sup-places-import" ${b.size===0||a.discoverImporting?"disabled":""}>
                ${v("download",13)}
                <span>${a.discoverImporting?e("جاري الاستيراد...","Importing..."):`${e("استيراد المحدد","Import Selected")} (${b.size})`}</span>
              </button>
            </div>
          </div>
          <div class="sup-places-results">
            ${y.map(g=>{const w=g.googlePlaceId||g.placeId||g.id,C=!!(g.isDuplicate||g.existingSupplierId),u=!C&&b.has(w),R=E(g.mapsUrl||g.googleMapsUri);return`
                <div class="sup-place-row ${C?"is-duplicate":""}">
                  <label style="display:flex;align-items:flex-start;gap:10px;cursor:${C?"default":"pointer"};flex:1;min-width:0;">
                    <input type="checkbox" data-action="sup-place-toggle" data-place-id="${s(w)}" ${u?"checked":""} ${C?"disabled":""} style="margin-top:3px;" />
                    <div style="min-width:0;">
                      <div style="font-weight:700;color:var(--ink);font-size:13px;">${s(g.nameAr||g.displayName||g.name||"")}</div>
                      <div style="font-size:11px;color:var(--muted);margin-top:2px;">${s(g.address||g.formattedAddress||"")}</div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                        ${typeof g.b2bScore=="number"?`<span class="badge ${g.b2bScore>=60?"badge-teal":"badge-neutral"}">B2B ${x(g.b2bScore)}</span>`:""}
                        ${C?`<span class="badge badge-amber">${e("موجود مسبقاً في الدليل","Already in Directory")}</span>`:""}
                        ${g.businessStatus&&g.businessStatus!=="OPERATIONAL"?`<span class="badge badge-red">${s(g.businessStatus)}</span>`:""}
                      </div>
                    </div>
                  </label>
                  ${R?`
                    <a href="${s(R)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs" aria-label="${e("عرض على الخريطة","View on Maps")}">
                      ${v("external",13)}
                    </a>
                  `:""}
                </div>
              `}).join("")}
          </div>
          <div style="font-size:11px;color:var(--muted);text-align:end;">Powered by Google</div>
        `:""}
      `:`
        <div class="sup-notice-banner" role="status">
          ${v("info",18)}
          <div>
            <div style="font-weight:700;margin-bottom:4px;">${e("البحث عبر خرائط قوقل (Google Places) غير مفعّل حالياً","Google Places Discovery is not configured yet")}</div>
            <div>${e("يمكنك الاستمرار في إضافة الموردين يدوياً، واستخدام أداة إثراء بيانات التواصل من المواقع الإلكترونية، أو البحث عبر الأدلة السعودية الرسمية أدناه.","You can continue adding suppliers manually, enriching contacts from supplier websites, or browsing the official Saudi directories below.")}</div>
            <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-xs" data-action="sup-open-supplier-modal">
                ${v("plus",13)} <span>${e("إضافة مورد يدوياً","Add Supplier Manually")}</span>
              </button>
            </div>
          </div>
        </div>
      `}

      <div class="sup-official-dirs">
        <span class="sup-official-dirs-label">${e("الأدلة السعودية الرسمية:","Official Saudi Directories:")}</span>
        ${n.map(g=>{const w=E(g.url);return w?`
            <a href="${s(w)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-xs">
              ${v("external",12)}
              <span>${s(e(g.nameAr||g.name,g.nameEn||g.name))}</span>
            </a>
          `:""}).join("")}
      </div>
    </section>
  `}function Te(t,a){const o=Array.isArray(t?.suppliers)?t.suppliers:[],r=Array.isArray(t?.items)?t.items:[],d=Array.isArray(t?.rfqs)?t.rfqs:[],p=A("manage_suppliers")||q(),n=A("send_rfq")||q(),i=H(a.dirSearch||""),l=a.dirCity||"all",c=a.dirCsi||"all",f=a.dirStatus||"all",m=a.dirRole||"all",y=Array.from(new Set(o.map(u=>u.city).filter(Boolean))),b=o.filter(u=>!(l!=="all"&&u.city!==l||f!=="all"&&u.approvalStatus!==f||m!=="all"&&u.roleType!==m||c!=="all"&&!(Array.isArray(u.csiDivisions)?u.csiDivisions:[]).includes(c)||i&&!H([u.nameAr,u.nameEn,u.city,u.district,u.phone,u.email,u.vatNumber,...Array.isArray(u.tags)?u.tags:[],...Array.isArray(u.csiDivisions)?u.csiDivisions:[]].filter(Boolean).join(" ")).includes(i))),g=o.filter(u=>u.approvalStatus==="preferred").length,w=d.filter(u=>u.status==="open").length,C=b.map(u=>{const R=K(u.whatsapp||u.phone),F=u.phone?`tel:${String(u.phone).replace(/[^\d+]/g,"")}`:"",U=E(u.mapsUrl),fe=J(_,u.approvalStatus||"approved"),re=Array.isArray(u.csiDivisions)?u.csiDivisions:[],le=Array.isArray(u.tags)?u.tags:[],oe=Number(u.internalRating||0);return`
      <article class="sup-card ${u.approvalStatus==="blacklisted"?"is-blacklisted":""}">
        <div class="sup-card-head">
          <div class="sup-card-title-wrap">
            <button type="button" class="sup-card-title" data-action="sup-open-drawer" data-id="${s(u.id)}">
              ${s(e(u.nameAr,u.nameEn||u.nameAr))}
            </button>
            <div class="sup-card-sub">
              <span>${s(N(z,u.roleType||"wholesaler"))}</span>
              ${u.city?`<span>• ${s(u.city)}${u.district?` — ${s(u.district)}`:""}</span>`:""}
            </div>
          </div>
          <div class="sup-card-badges">
            <span class="badge ${s(fe)}">${s(N(_,u.approvalStatus||"approved"))}</span>
            ${oe>0?`<span class="sup-rating-chip">${v("award",12)} ${x(oe.toFixed(1))}</span>`:""}
          </div>
        </div>

        <div class="sup-card-meta">
          ${u.phone?`<div class="sup-meta-row">${v("phone",13)} ${x(u.phone)}</div>`:""}
          ${u.email?`<div class="sup-meta-row">${v("mail",13)} <span dir="ltr" class="sup-ltr-num">${s(u.email)}</span></div>`:""}
          <div class="sup-meta-row">
            ${v("shield",13)}
            <span>${s(N(ie,u.paymentTermType||"transfer"))}</span>
            ${u.zatcaCompliant?'<span class="badge badge-teal" style="font-size:10px;">ZATCA</span>':""}
          </div>
        </div>

        ${re.length||le.length?`
          <div class="sup-tags-row">
            ${re.slice(0,2).map(Y=>`<span class="sup-tag">${s(N(M,Y))}</span>`).join("")}
            ${le.slice(0,3).map(Y=>`<span class="sup-tag">${s(Y)}</span>`).join("")}
          </div>
        `:""}

        <div class="sup-card-actions">
          ${F?`
            <a href="${s(F)}" class="btn btn-soft btn-xs">
              ${v("phone",13)} <span>${e("اتصال","Call")}</span>
            </a>
          `:""}
          ${R?`
            <a href="${s(R)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-xs">
              ${v("message",13)} <span>${e("واتساب","WhatsApp")}</span>
            </a>
          `:""}
          ${U?`
            <a href="${s(U)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-xs" aria-label="${e("الموقع على الخريطة","Map")}">
              ${v("pin",13)} <span>${e("خريطة","Map")}</span>
            </a>
          `:""}
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-open-drawer" data-id="${s(u.id)}">
            ${v("eye",13)} <span>${e("الملف","Profile")}</span>
          </button>
        </div>
      </article>
    `}).join("");return`
    <div class="sup-kpi-grid">
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${e("إجمالي الموردين","Total Suppliers")}</div>
          <div class="sup-kpi-value">${x(o.length)}</div>
        </div>
        <span class="sup-kpi-icon">${v("building",18)}</span>
      </div>
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${e("الموردون المفضّلون","Preferred Vendors")}</div>
          <div class="sup-kpi-value">${x(g)}</div>
        </div>
        <span class="sup-kpi-icon">${v("award",18)}</span>
      </div>
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${e("طلبات تسعير مفتوحة","Open RFQs")}</div>
          <div class="sup-kpi-value">${x(w)}</div>
        </div>
        <span class="sup-kpi-icon">${v("send",18)}</span>
      </div>
      <div class="sup-kpi-card">
        <div>
          <div class="sup-kpi-label">${e("أصناف الكتالوج","Catalog Items")}</div>
          <div class="sup-kpi-value">${x(r.length)}</div>
        </div>
        <span class="sup-kpi-icon">${v("package",18)}</span>
      </div>
    </div>

    ${a.discoveryOpen?Ce(t,a):""}

    <div class="sup-toolbar">
      <div class="sup-toolbar-filters">
        <div class="search-box">
          ${v("search",15)}
          <input type="search" data-sup-search="directory" value="${s(a.dirSearch||"")}" placeholder="${e("ابحث باسم المورد، المدينة، الجوال، الوسوم...","Search supplier, city, phone, tags...")}" />
        </div>
        <select class="filter-select" data-sup-filter="dirCity" aria-label="${e("تصفية بالمدينة","Filter by city")}">
          <option value="all">${e("كل المدن","All Cities")}</option>
          ${y.map(u=>`<option value="${s(u)}" ${l===u?"selected":""}>${s(u)}</option>`).join("")}
        </select>
        <select class="filter-select" data-sup-filter="dirCsi" aria-label="${e("تصفية بالتخصص","Filter by division")}">
          <option value="all">${e("كل التخصصات","All Divisions")}</option>
          ${M.map(u=>`<option value="${s(u.value)}" ${c===u.value?"selected":""}>${s(e(u.ar,u.en))}</option>`).join("")}
        </select>
        <select class="filter-select" data-sup-filter="dirStatus" aria-label="${e("تصفية بالاعتماد","Filter by status")}">
          <option value="all">${e("كل حالات الاعتماد","All Statuses")}</option>
          ${_.map(u=>`<option value="${s(u.value)}" ${f===u.value?"selected":""}>${s(e(u.ar,u.en))}</option>`).join("")}
        </select>
        <select class="filter-select" data-sup-filter="dirRole" aria-label="${e("تصفية بالتصنيف","Filter by role")}">
          <option value="all">${e("كل التصنيفات","All Roles")}</option>
          ${z.map(u=>`<option value="${s(u.value)}" ${m===u.value?"selected":""}>${s(e(u.ar,u.en))}</option>`).join("")}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        ${p?`
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-csv-import">
            ${v("upload",14)}
            <span>${e("استيراد CSV","Import CSV")}</span>
          </button>
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-toggle-discovery">
            ${v("compass",14)}
            <span>${e("اكتشاف موردين","Discover Suppliers")}</span>
          </button>
        `:""}
        ${n?`
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-rfq-modal">
            ${v("send",14)}
            <span>${e("طلب تسعير جديد","New RFQ")}</span>
          </button>
        `:""}
      </div>
    </div>

    ${b.length?`
      <div class="sup-cards-grid">${C}</div>
    `:`
      <div class="sup-empty">
        ${v("building",28)}
        <h3>${e("لا يوجد موردون مطابقون للبحث","No matching suppliers found")}</h3>
        <p>${e("أضف مورديك المعتمدين أو استخدم لوحة الاكتشاف لبناء قاعدة بيانات الموردين.","Add your approved vendors or open the Discovery panel to build your supplier directory.")}</p>
        ${p?`
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-supplier-modal">
              ${v("plus",14)} <span>${e("إضافة مورد جديد","Add Supplier")}</span>
            </button>
            <button type="button" class="btn btn-soft btn-sm" data-action="sup-toggle-discovery">
              ${v("compass",14)} <span>${e("فتح لوحة الاكتشاف","Open Discovery")}</span>
            </button>
          </div>
        `:""}
      </div>
    `}
  `}function Re(t,a=[],o={}){if(!t)return"";const r=A("manage_suppliers")||q(),d=A("send_rfq")||q(),p=S.suppliersVatIncl!==!1,n=a.filter(w=>w.supplierId===t.id),i=K(t.whatsapp||t.phone),l=t.phone?`tel:${String(t.phone).replace(/[^\d+]/g,"")}`:"",c=t.email?`mailto:${encodeURIComponent(t.email)}`:"",f=E(t.mapsUrl),m=E(t.website),y=J(_,t.approvalStatus||"approved"),b=Array.isArray(t.contacts)?t.contacts:[],g=Number(t.internalRating||0);return`
    <div class="sup-drawer-backdrop" data-action="sup-close-drawer">
      <aside class="sup-drawer" role="dialog" aria-modal="true" aria-label="${s(e(t.nameAr,t.nameEn||t.nameAr))}" data-sup-drawer-panel="true">
        <div class="sup-drawer-head">
          <div style="min-width:0;">
            <h2 style="margin:0;font-size:17px;font-weight:800;color:var(--ink);">
              ${s(e(t.nameAr,t.nameEn||t.nameAr))}
            </h2>
            ${t.nameEn&&S.lang==="ar"?`<div style="font-size:12px;color:var(--muted);margin-top:2px;">${s(t.nameEn)}</div>`:""}
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              <span class="badge ${s(y)}">${s(N(_,t.approvalStatus||"approved"))}</span>
              <span class="badge badge-neutral">${s(N(z,t.roleType||"wholesaler"))}</span>
              ${g>0?`<span class="sup-rating-chip">${v("award",12)} ${x(g.toFixed(1))} (${x(t.ratingCount||1)})</span>`:""}
            </div>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-close-drawer" aria-label="${e("إغلاق","Close")}">
            ${v("close",16)}
          </button>
        </div>

        <div class="sup-drawer-body">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-xs" data-action="sup-copy-card" data-id="${s(t.id)}">
              ${v("copy",13)} <span>${e("نسخ بطاقة المورد","Copy Supplier Card")}</span>
            </button>
            ${d?`
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-rfq-modal" data-supplier-id="${s(t.id)}">
                ${v("send",13)} <span>${e("طلب تسعير","Send RFQ")}</span>
              </button>
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-rate-modal" data-id="${s(t.id)}">
                ${v("award",13)} <span>${e("تقييم","Rate")}</span>
              </button>
            `:""}
            ${r&&m?`
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-enrich-website" data-id="${s(t.id)}" ${o.enrichingId===t.id?"disabled":""}>
                ${v("globe",13)} <span>${o.enrichingId===t.id?e("جاري الفحص...","Enriching..."):e("إثراء بيانات التواصل من الموقع","Enrich from Website")}</span>
              </button>
            `:""}
            ${r?`
              <button type="button" class="btn btn-ghost btn-xs" data-action="sup-open-supplier-modal" data-id="${s(t.id)}">
                ${v("edit",13)} <span>${e("تعديل","Edit")}</span>
              </button>
              <button type="button" class="btn btn-danger btn-xs" data-action="sup-delete-supplier" data-id="${s(t.id)}">
                ${v("trash",13)} <span>${e("حذف","Delete")}</span>
              </button>
            `:""}
          </div>

          <div class="sup-drawer-section">
            <h3 class="sup-drawer-section-title">${e("بيانات التواصل والموقع","Contact & Location")}</h3>
            <div class="sup-kv-grid">
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("الهاتف / الجوال","Phone")}</span>
                <span class="sup-kv-val">${l?`<a href="${s(l)}">${x(t.phone)}</a>`:"—"}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("واتساب","WhatsApp")}</span>
                <span class="sup-kv-val">${i?`<a href="${s(i)}" target="_blank" rel="noopener noreferrer">${x(t.whatsapp||t.phone)}</a>`:"—"}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("البريد الإلكتروني","Email")}</span>
                <span class="sup-kv-val">${c?`<a href="${s(c)}">${x(t.email)}</a>`:"—"}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("الموقع الإلكتروني","Website")}</span>
                <span class="sup-kv-val">${m?`<a href="${s(m)}" target="_blank" rel="noopener noreferrer">${s(t.website)}</a>`:"—"}</span>
              </div>
              <div class="sup-kv-item" style="grid-column:1 / -1;">
                <span class="sup-kv-label">${e("العنوان والمدينة","City & Address")}</span>
                <span class="sup-kv-val">
                  ${s([t.city,t.district,t.address].filter(Boolean).join(" — ")||"—")}
                  ${f?` <a href="${s(f)}" target="_blank" rel="noopener noreferrer" style="margin-inline-start:6px;color:var(--teal);">${e("فتح الخريطة","Open Maps")}</a>`:""}
                </span>
              </div>
            </div>
          </div>

          <div class="sup-drawer-section">
            <h3 class="sup-drawer-section-title">${e("البيانات المالية والضريبية","Financial & Compliance")}</h3>
            <div class="sup-kv-grid">
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("شروط الدفع","Payment Terms")}</span>
                <span class="sup-kv-val">${s(N(ie,t.paymentTermType||"transfer"))}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("الفوترة الإلكترونية","ZATCA")}</span>
                <span class="sup-kv-val">${t.zatcaCompliant?e("ملتزم (ZATCA)","Compliant"):e("غير محدد","Not Specified")}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("الرقم الضريبي (VAT)","VAT Number")}</span>
                <span class="sup-kv-val">${x(t.vatNumber)}</span>
              </div>
              <div class="sup-kv-item">
                <span class="sup-kv-label">${e("السجل التجاري (CR)","CR Number")}</span>
                <span class="sup-kv-val">${x(t.crNumber)}</span>
              </div>
              <div class="sup-kv-item" style="grid-column:1 / -1;">
                <span class="sup-kv-label">${e("الآيبان (IBAN) والبنك","IBAN & Bank")}</span>
                <span class="sup-kv-val">${t.iban?`${x(t.iban)}${t.bankName?` — ${s(t.bankName)}`:""}`:"—"}</span>
              </div>
            </div>
          </div>

          ${b.length?`
            <div class="sup-drawer-section">
              <h3 class="sup-drawer-section-title">${e("جهات الاتصال المباشرة","Direct Contacts")}</h3>
              ${b.map(w=>`
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;padding:6px 0;border-bottom:1px solid var(--border-subtle);">
                  <div>
                    <strong>${s(w.name||"—")}</strong>
                    ${w.role?`<span style="color:var(--muted);margin-inline-start:6px;">(${s(w.role)})</span>`:""}
                  </div>
                  <div>${w.phone?x(w.phone):""}</div>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="sup-drawer-section">
            <h3 class="sup-drawer-section-title">
              <span>${e("أصناف المورد في الكتالوج","Supplier Catalog Items")} (${x(n.length)})</span>
              ${r?`
                <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-item-modal" data-supplier-id="${s(t.id)}">
                  ${v("plus",12)} <span>${e("إضافة صنف","Add Item")}</span>
                </button>
              `:""}
            </h3>
            ${n.length?n.map(w=>{const C=W(w.unitPrice,!!w.vatIncluded,w.vatRate??15,p);return`
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;padding:7px 0;border-bottom:1px solid var(--border-subtle);">
                  <div>
                    <div style="font-weight:700;color:var(--ink);">${s(e(w.nameAr,w.nameEn||w.nameAr))}</div>
                    <div style="font-size:11px;color:var(--muted);">${s(w.unit||"حبة")}${w.sku?` • ${x(w.sku)}`:""}</div>
                  </div>
                  <div style="font-weight:800;">${P(C,w.currency||"SAR")}</div>
                </div>
              `}).join(""):`<div style="font-size:12px;color:var(--muted);">${e("لا توجد أصناف مسجلة لهذا المورد بعد.","No catalog items recorded for this supplier yet.")}</div>`}
          </div>

          ${t.notes?`
            <div class="sup-drawer-section">
              <h3 class="sup-drawer-section-title">${e("ملاحظات داخلية","Internal Notes")}</h3>
              <div style="font-size:12px;color:var(--ink-soft);white-space:pre-wrap;line-height:1.6;">${s(t.notes)}</div>
            </div>
          `:""}
        </div>
      </aside>
    </div>
  `}function Ne(){const t=["nameAr","nameEn","city","district","phone","whatsapp","email","roleType","vatNumber","crNumber","website","csiDivisions","notes"],a=["شركة الرياض لمواد البناء","Riyadh Building Materials","الرياض","السلي","+966500000001","+966500000001","sales@example.sa","wholesaler","300000000000003","1010123456","https://example.sa","04;09","مورد معتمد"],o=i=>`"${ue(i==null?"":String(i)).replace(/"/g,'""')}"`,r=`\uFEFF${t.map(o).join(",")}
${a.map(o).join(",")}`,d=new Blob([r],{type:"text/csv;charset=utf-8;"}),p=URL.createObjectURL(d),n=document.createElement("a");n.href=p,n.download="suppliers-import-template.csv",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(p),1e3)}function Ee(){const t=`
    <form data-form="sup-import-csv" id="sup-csv-import-form">
      <div class="sup-csv-toolbar">
        <div class="sup-csv-file-picker">
          <input type="file" id="sup-csv-file-input" accept=".csv,text/csv" data-sup-filter="csvFile" style="display:none;" />
          <button type="button" class="btn btn-soft btn-sm" data-action="sup-pick-csv-file">
            ${v("upload",14)}
            <span>${e("اختيار ملف CSV","Choose .csv File")}</span>
          </button>
          <span id="sup-csv-file-name" class="sup-csv-file-name">${e("لم يتم اختيار ملف بعد","No file selected yet")}</span>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-download-csv-template">
          ${v("download",13)}
          <span>${e("تحميل نموذج CSV","Download Sample Template")}</span>
        </button>
      </div>

      <div class="sup-field" style="margin-top:12px;">
        <label for="sup-csv-textarea">${e("محتوى CSV (الصق البيانات أو اختر ملفاً) *","CSV Content (paste text or pick a file) *")}</label>
        <textarea id="sup-csv-textarea" name="csvText" rows="8" dir="auto" required placeholder="nameAr,nameEn,city,district,phone,whatsapp,email,roleType,vatNumber,crNumber,website,csiDivisions,notes"></textarea>
        <div class="sup-helper-note">
          ${e("الأعمدة المدعومة: nameAr, nameEn, city, district, phone, whatsapp, email, roleType, vatNumber, crNumber, website, csiDivisions, notes","Supported columns: nameAr, nameEn, city, district, phone, whatsapp, email, roleType, vatNumber, crNumber, website, csiDivisions, notes")}
        </div>
      </div>

      <div id="sup-csv-import-result" class="sup-import-result" hidden></div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إغلاق","Close")}</button>
        <button type="submit" class="btn btn-primary" id="sup-csv-submit-btn">
          ${v("upload",14)}
          <span>${e("بدء الاستيراد","Import Suppliers")}</span>
        </button>
      </div>
    </form>
  `,a=document.getElementById("modal-root");a&&(a.innerHTML=D(e("استيراد موردين CSV","Import Suppliers CSV"),e("استورد قائمة الموردين دفعة واحدة مع كشف تلقائي للتكرار والتحقق من الصفوف.","Bulk import suppliers from CSV with automatic duplicate detection and row validation."),t,"sup-csv-import-modal","modal-lg"))}var V=[{value:"open",ar:"مفتوح",en:"Open",badge:"badge-blue"},{value:"awarded",ar:"تمت الترسية",en:"Awarded",badge:"badge-teal"},{value:"closed",ar:"مغلق",en:"Closed",badge:"badge-neutral"},{value:"cancelled",ar:"ملغي",en:"Cancelled",badge:"badge-red"}],ee=[{value:"pending",ar:"بانتظار الإرسال",en:"Pending",badge:"badge-neutral"},{value:"queued",ar:"في الطابور",en:"Queued",badge:"badge-neutral"},{value:"sent",ar:"تم الإرسال",en:"Sent",badge:"badge-blue"},{value:"replied",ar:"تم الرد",en:"Replied",badge:"badge-amber"},{value:"awarded",ar:"مُرسى عليه",en:"Awarded",badge:"badge-teal"},{value:"not_awarded",ar:"لم يُرسَ عليه",en:"Not Awarded",badge:"badge-neutral"},{value:"skipped",ar:"تم التخطي",en:"Skipped",badge:"badge-neutral"},{value:"failed",ar:"فشل",en:"Failed",badge:"badge-red"}];function X(t,a){const o=t.find(r=>r.value===a);return o?e(o.ar,o.en):a||"—"}function te(t,a){return t.find(o=>o.value===a)?.badge||"badge-neutral"}function de(t){if(!t)return"";const a=Date.parse(t);if(Number.isNaN(a))return String(t);try{return new Date(a).toLocaleString("en-GB",{timeZone:"Asia/Riyadh",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1})+" AST"}catch{return String(t).slice(0,16).replace("T"," ")}}function ae(t){const a=Number(t?.repliedPrice);if(!Number.isFinite(a)||a<=0)return null;const o=W(a,!!t.repliedVatIncluded,15,!1),r=W(a,!!t.repliedVatIncluded,15,!0),d=Number(t.deliveryFee||0);return{net:o,gross:r,deliveryFee:d,landed:Math.round((r+(Number.isFinite(d)?d:0))*100)/100}}function Pe(t){if(!t)return"";const a=(S.data?.projects||[]).find(r=>r.id===t);if(!a)return`${e("مشروع","Project")} (${e("في سلة المحذوفات","In Trash")})`;const o=e(a.nameAr||a.name,a.nameEn||a.name);return a.deletedAt||a.deleted_at?`${o} (${e("في سلة المحذوفات","In Trash")})`:o}function Fe(t){if(!t)return"";const a=(S.data?.tasks||[]).find(r=>r.id===t);if(!a)return`${e("مهمة","Task")} (${e("في سلة المحذوفات","In Trash")})`;const o=e(a.titleAr||a.title,a.titleEn||a.title);return a.deletedAt||a.deleted_at?`${o} (${e("في سلة المحذوفات","In Trash")})`:o}function De(t,a){if(!t)return;const o=Array.isArray(t.recipients)?t.recipients:[],r=[e("المورد","Supplier"),e("الحالة","Status"),e("السعر المقتبس (SAR)","Quoted Price (SAR)"),e("شامل الضريبة؟","VAT Included"),e("الصافي قبل الضريبة","Net Excl. VAT"),e("الإجمالي مع الضريبة 15%","Gross Incl. 15% VAT"),e("رسوم التوصيل","Delivery Fee"),e("التكلفة الواصلة الإجمالية","Total Landed Cost"),e("مدة التوريد (أيام)","Lead Time (Days)"),e("صلاحية العرض","Valid Until"),e("ملاحظات","Notes")],d=f=>`"${ue(f==null?"":String(f)).replace(/"/g,'""')}"`,p=o.map(f=>{const m=a.get(f.supplierId)||f.supplier,y=f.supplierNameAr||e("مورد محذوف","Deleted Supplier"),b=f.supplierNameEn||y,g=m?e(m.nameAr,m.nameEn||m.nameAr):e(y,b),w=ae(f);return[g,X(ee,f.status),f.repliedPrice??"",f.repliedVatIncluded?e("نعم","Yes"):e("لا","No"),w?w.net.toFixed(2):"",w?w.gross.toFixed(2):"",f.deliveryFee??0,w?w.landed.toFixed(2):"",f.leadTimeDays??"",f.validUntil?String(f.validUntil).slice(0,10):"",f.notes||""].map(d).join(",")}),n=`\uFEFF${r.map(d).join(",")}
${p.join(`
`)}`,i=new Blob([n],{type:"text/csv;charset=utf-8;"}),l=URL.createObjectURL(i),c=document.createElement("a");c.href=l,c.download=`bid-tabulation-${t.id||"rfq"}.csv`,document.body.appendChild(c),c.click(),c.remove(),setTimeout(()=>URL.revokeObjectURL(l),1e3)}function je(t,a,o,r){const d=a.filter(C=>C.status==="pending"||C.status==="queued");if(!d.length)return`
      <div class="sup-queue-card sup-no-print">
        <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--green);">
          ${v("check",16)}
          <span>${e("تم استكمال طابور الإرسال لجميع الموردين في هذا الطلب.","All suppliers in this RFQ dispatch queue have been processed.")}</span>
        </div>
      </div>
    `;const p=Math.min(r.rfqQueueIndex||0,d.length-1),n=d[p],i=o.get(n.supplierId)||n.supplier||{},l=i.nameAr||n.supplierNameAr||i.nameEn||n.supplierNameEn||e("مورد","Supplier"),c=i.nameEn||n.supplierNameEn||l,f=i.whatsapp||i.phone||n.supplierPhone||"",m=i.email||n.supplierEmail||"",y=n.personalizedMessage||t.messageBody||"",b=E(n.waLink||n.waUrl)||K(f,y),g=typeof n.mailtoLink=="string"&&n.mailtoLink.startsWith("mailto:")?n.mailtoLink:m?`mailto:${encodeURIComponent(m)}?subject=${encodeURIComponent(t.title||"RFQ")}&body=${encodeURIComponent(y)}`:"",w=A("send_rfq");return`
    <div class="sup-queue-card sup-no-print">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div>
          <div style="font-size:12px;font-weight:800;color:var(--teal);">
            ${e("طابور الإرسال المتتابع","Guided Dispatch Queue")} (${x(`${p+1} / ${d.length}`)})
          </div>
          <div style="font-size:14px;font-weight:800;color:var(--ink);margin-top:2px;">
            ${s(e(l,c))}
            ${f?` — ${x(f)}`:""}
          </div>
        </div>
        ${d.length>1?`
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-queue-next">
            <span>${e("المورد التالي","Next Supplier")}</span> ${v("arrow",13)}
          </button>
        `:""}
      </div>

      <div class="sup-rfq-message-box">${s(y)}</div>

      <div class="sup-queue-actions">
        ${b?`
          <a href="${s(b)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-xs">
            ${v("message",13)} <span>${e("فتح واتساب","Open WhatsApp")}</span>
          </a>
        `:""}
        ${g?`
          <a href="${s(g)}" class="btn btn-soft btn-xs">
            ${v("mail",13)} <span>${e("فتح البريد","Open Email")}</span>
          </a>
        `:""}
        <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-copy-msg" data-rfq-id="${s(t.id)}" data-recipient-id="${s(n.id)}">
          ${v("copy",13)} <span>${e("نسخ الرسالة","Copy Message")}</span>
        </button>
        ${w?`
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-mark-sent" data-rfq-id="${s(t.id)}" data-recipient-id="${s(n.id)}">
            ${v("check",13)} <span>${e("تأكيد الإرسال","Mark Sent")}</span>
          </button>
          <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-skip" data-rfq-id="${s(t.id)}" data-recipient-id="${s(n.id)}">
            <span>${e("تخطي","Skip")}</span>
          </button>
        `:""}
      </div>
    </div>
  `}function _e(t,a,o){if(!t)return`
      <div class="sup-empty">
        ${v("fileText",28)}
        <h3>${e("اختر طلب تسعير لعرض التفاصيل","Select an RFQ to view details")}</h3>
        <p>${e("يمكنك متابعة طابور الإرسال ومقارنة عروض الأسعار وترسية الطلب على المورد الأنسب.","Track the dispatch queue, compare quotes side-by-side, and award the winning vendor.")}</p>
      </div>
    `;const r=Array.isArray(t.recipients)?t.recipients:[],d=Array.isArray(t.requestedItems)?t.requestedItems:[],p=A("send_rfq")||q(),n=A("manage_suppliers")||q(),i=e(S.data?.company?.nameAr||"DARC Design Team",S.data?.company?.nameEn||"DARC Design Team"),l=r.filter(y=>y.status==="queued"),c=r.filter(y=>y.status==="pending"),f=l.map(y=>y.scheduledSendAt||y.nextSendAt||y.sendAt||"").filter(Boolean).sort()[0]||"";let m=1/0;for(const y of r){const b=ae(y);b&&b.landed<m&&(m=b.landed)}return`
    <div class="sup-rfq-detail">
      <div class="sup-print-header">
        <div>
          <strong style="font-size:16px;">${s(i)}</strong>
          <div style="font-size:12px;color:#475e62;">${e("جدول تفريغ ومقارنة عروض الأسعار (Bid Tabulation)","Bid Tabulation & Price Comparison")}</div>
        </div>
        <div style="text-align:end;font-size:11px;">
          <div>${s(t.title||"")}</div>
          <div>${x(new Date().toISOString().slice(0,10))}</div>
        </div>
      </div>

      <div class="sup-header">
        <div class="sup-header-copy">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h3 class="panel-title">${s(t.title||"")}</h3>
            <span class="badge ${s(te(V,t.status))}">${s(X(V,t.status))}</span>
          </div>
          <div class="sup-card-sub">
            ${t.deliveryCity?`<span>${s(t.deliveryCity)}</span>`:""}
            ${t.deliveryScope?`<span>• ${s(N(Q,t.deliveryScope))}</span>`:""}
            ${t.requiredBy?`<span>• ${e("مطلوب بحلول:","Required by:")} ${x(String(t.requiredBy).slice(0,10))}</span>`:""}
          </div>
          ${t.projectId||t.taskId?`
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
              ${t.projectId?`<span class="badge badge-neutral">${v("building",11)} ${s(Pe(t.projectId))}</span>`:""}
              ${t.taskId?`<span class="badge badge-neutral">${v("checklist",11)} ${s(Fe(t.taskId))}</span>`:""}
            </div>
          `:""}
        </div>

        <div class="sup-header-actions sup-no-print">
          ${t.status==="open"&&p?`
            <button type="button" class="btn btn-soft btn-xs" data-action="sup-dispatch-direct" data-rfq-id="${s(t.id)}" data-channel="${s(t.channel||"whatsapp")}" ${c.length===0?"disabled":""}>
              ${v("clock",13)} <span>${e("جدولة إرسال مباشر (Cron)","Scheduled Direct Dispatch")}</span>
            </button>
          `:""}
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-print">
            ${v("printer",13)} <span>${e("طباعة التفريغ","Print")}</span>
          </button>
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-csv" data-rfq-id="${s(t.id)}">
            ${v("download",13)} <span>${e("تصدير CSV","Export CSV")}</span>
          </button>
        </div>
      </div>

      ${t.status==="open"&&p?`
        <div class="sup-cron-dispatch-bar sup-no-print">
          <div class="sup-cron-dispatch-info">
            <div class="sup-helper-note">
              ${v("clock",13)}
              <span>${e("الإرسال المباشر المجدول: تباعد 3–5 دقائق بين الرسائل، بحد أقصى 5 رسائل/ساعة و 15 رسالة/يوم خلال ساعات العمل السعودية (8 ص – 8 م AST).","Scheduled Direct Dispatch: 3–5 min spacing, max 5/hr & 15/day during Saudi working hours (8am–8pm AST).")}</span>
            </div>
            ${l.length?`
              <div class="sup-queued-summary">
                <span class="badge badge-blue">
                  ${v("clock",12)}
                  <span>${e("في طابور الإرسال المجدول:","Queued for dispatch:")} ${x(l.length)}</span>
                </span>
                ${f?`
                  <span class="sup-queued-time">
                    ${e("الإرسال القادم:","Next send:")} <span dir="ltr" class="sup-ltr-num">${s(de(f))}</span>
                  </span>
                `:""}
              </div>
            `:""}
          </div>
          ${l.length?`
            <button type="button" class="btn btn-danger btn-xs" data-action="sup-pause-rfq-queue" data-rfq-id="${s(t.id)}">
              ${v("alert",13)} <span>${e("إيقاف الإرسال المتبقي","Pause Remaining Queue")}</span>
            </button>
          `:""}
        </div>
      `:""}

      ${d.length?`
        <div class="sup-drawer-section">
          <h4 class="sup-drawer-section-title"><span>${e("البنود المطلوبة","Requested Items")} (${x(d.length)})</span></h4>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${d.map((y,b)=>`
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;">
                <span><strong>${x(b+1)}.</strong> ${s(y.name||"")}${y.notes?` — <span style="color:var(--muted);">${s(y.notes)}</span>`:""}</span>
                <span class="sup-tag">${x(y.qty||1)} ${s(y.unit||"حبة")}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `:""}

      ${t.status==="open"?je(t,r,a,o):""}

      <div>
        <h4 class="panel-title" style="font-size:14px;margin-bottom:10px;">${e("جدول تفريغ ومقارنة الأسعار (Bid Tabulation)","Bid Tabulation")}</h4>
        <div class="sup-table-wrap">
          <table class="sup-table">
            <thead>
              <tr>
                <th>${e("المورد","Supplier")}</th>
                <th>${e("الحالة","Status")}</th>
                <th>${e("الصافي (قبل الضريبة)","Net (Excl. VAT)")}</th>
                <th>${e("مع الضريبة 15%","Incl. 15% VAT")}</th>
                <th>${e("التوصيل","Delivery")}</th>
                <th>${e("التكلفة الواصلة","Total Landed")}</th>
                <th>${e("مدة التوريد","Lead Time")}</th>
                <th class="sup-no-print">${e("إجراءات","Actions")}</th>
              </tr>
            </thead>
            <tbody>
              ${r.map(y=>{const b=a.get(y.supplierId)||y.supplier,g=y.supplierNameAr||e("مورد محذوف","Deleted Supplier"),w=y.supplierNameEn||g,C=b?e(b.nameAr,b.nameEn||b.nameAr):e(g,w),u=ae(y),R=!!(u&&u.landed===m&&Number.isFinite(m)),F=E(y.quoteAttachmentUrl||y.attachmentUrl),U=y.scheduledSendAt||y.nextSendAt||y.sendAt||"";return`
                  <tr class="${R?"sup-bid-lowest":""}">
                    <td>
                      <div style="font-weight:700;color:var(--ink);">${s(C)}</div>
                      ${y.notes?`<div style="font-size:11px;color:var(--muted);">${s(y.notes)}</div>`:""}
                      ${F?`
                        <div style="margin-top:4px;">
                          <a href="${s(F)}" target="_blank" rel="noopener noreferrer" class="sup-attachment-badge">
                            ${v("external",11)} <span>${e("عرض المرفق","View Attachment")}</span>
                          </a>
                        </div>
                      `:""}
                    </td>
                    <td>
                      <span class="badge ${s(te(ee,y.status))}">${s(X(ee,y.status))}</span>
                      ${y.status==="queued"&&U?`
                        <div class="sup-queued-time" style="margin-top:3px;">
                          <span dir="ltr" class="sup-ltr-num">${s(de(U))}</span>
                        </div>
                      `:""}
                    </td>
                    <td>${u?P(u.net):"—"}</td>
                    <td>${u?P(u.gross):"—"}</td>
                    <td>${u&&u.deliveryFee>0?P(u.deliveryFee):"—"}</td>
                    <td>
                      ${u?`<strong>${P(u.landed)}</strong>`:"—"}
                      ${R?` <span class="badge badge-teal" style="font-size:10px;">${e("الأقل","Lowest")}</span>`:""}
                    </td>
                    <td>${y.leadTimeDays?`${x(y.leadTimeDays)} ${e("يوم","d")}`:"—"}</td>
                    <td class="sup-no-print" style="white-space:nowrap;">
                      ${p&&t.status==="open"?`
                        <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-reply-modal" data-rfq-id="${s(t.id)}" data-recipient-id="${s(y.id)}">
                          ${e("تسجيل رد","Record Reply")}
                        </button>
                        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-upload-quote-attachment" data-rfq-id="${s(t.id)}" data-recipient-id="${s(y.id)}" data-source="table" aria-label="${e("رفع مرفق عرض السعر","Upload Quote Attachment")}">
                          ${v("upload",12)} <span>${e("مرفق","Attach")}</span>
                        </button>
                      `:""}
                      ${n&&t.status==="open"&&(y.status==="replied"||y.repliedPrice)?`
                        <button type="button" class="btn btn-primary btn-xs" data-action="sup-rfq-award" data-rfq-id="${s(t.id)}" data-recipient-id="${s(y.id)}">
                          ${v("award",12)} <span>${e("ترسية","Award")}</span>
                        </button>
                      `:""}
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
        <input type="file" id="sup-rfq-attachment-input" accept=".pdf,image/jpeg,image/png,image/webp" data-sup-filter="quoteAttachment" style="display:none;" />
      </div>
    </div>
  `}function Ue(t,a){const o=Array.isArray(t?.rfqs)?t.rfqs:[],r=Array.isArray(t?.suppliers)?t.suppliers:[],d=new Map(r.map(c=>[c.id,c])),p=A("send_rfq"),n=a.rfqStatus||"all",i=o.filter(c=>n==="all"||c.status===n),l=i.find(c=>c.id===a.selectedRfqId)||i[0]||null;return`
    <div class="sup-toolbar sup-no-print">
      <div class="sup-toolbar-filters">
        <select class="filter-select" data-sup-filter="rfqStatus" aria-label="${e("حالة طلب التسعير","RFQ status")}">
          <option value="all">${e("كل طلبات التسعير","All RFQs")}</option>
          ${V.map(c=>`<option value="${s(c.value)}" ${n===c.value?"selected":""}>${s(e(c.ar,c.en))}</option>`).join("")}
        </select>
      </div>
      ${p?`
        <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-rfq-modal">
          ${v("plus",14)} <span>${e("إنشاء طلب تسعير (RFQ)","Create RFQ")}</span>
        </button>
      `:""}
    </div>

    ${i.length?`
      <div class="sup-rfq-layout">
        <div class="sup-rfq-list sup-no-print">
          ${i.map(c=>{const f=Array.isArray(c.recipients)?c.recipients:[],m=f.filter(y=>y.status==="replied"||y.status==="awarded").length;return`
              <div class="sup-rfq-item ${l&&l.id===c.id?"is-selected":""}" data-action="sup-select-rfq" data-id="${s(c.id)}">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                  <strong style="font-size:13px;color:var(--ink);">${s(c.title||"")}</strong>
                  <span class="badge ${s(te(V,c.status))}">${s(X(V,c.status))}</span>
                </div>
                <div style="font-size:11px;color:var(--muted);display:flex;gap:8px;flex-wrap:wrap;">
                  <span>${e("الردود:","Replies:")} ${x(`${m} / ${f.length}`)}</span>
                  ${c.deliveryCity?`<span>• ${s(c.deliveryCity)}</span>`:""}
                  ${c.requiredBy?`<span>• ${x(String(c.requiredBy).slice(0,10))}</span>`:""}
                </div>
              </div>
            `}).join("")}
        </div>
        ${_e(l,d,a)}
      </div>
    `:`
      <div class="sup-empty">
        ${v("send",28)}
        <h3>${e("لا توجد طلبات تسعير بعد","No RFQs yet")}</h3>
        <p>${e("أنشئ طلب تسعير متعدد البنود، أرسله للموردين عبر طابور الواتساب/البريد، ثم قارن العروض ورسّ الطلب بضغطة واحدة.","Create a multi-item RFQ, dispatch via WhatsApp or Email queue, compare bids, and award in one click.")}</p>
        ${p?`
          <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-rfq-modal">
            ${v("plus",14)} <span>${e("إنشاء أول طلب تسعير","Create First RFQ")}</span>
          </button>
        `:""}
      </div>
    `}
  `}function ve(t={},a=[]){const o=a.filter(m=>m.approvalStatus!=="blacklisted"),r=(S.data?.projects||[]).filter(m=>!m.deletedAt&&!m.deleted_at),d=(S.data?.tasks||[]).filter(m=>!m.deletedAt&&!m.deleted_at),p=new Set(Array.isArray(t.supplierIds)?t.supplierIds:[]),n=t.projectId||"",i=t.taskId||"",l=t.title||"",c=`
    <form data-form="sup-create-rfq">
      <div class="sup-form-grid">
        <div class="sup-field sup-form-full">
          <label>${e("عنوان طلب التسعير *","RFQ Title *")}</label>
          <input type="text" name="title" required value="${s(l)}" placeholder="${e("مثال: توريد بلوك معزول وحصى لفيلا النرجس","e.g. Insulated blocks & aggregates for Narjis Villa")}" />
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("وصف الاحتياج لترشيح الموردين المطابقين","Need Description for Supplier Matching")}</label>
          <div style="display:flex;gap:8px;">
            <input type="text" name="searchQuery" id="sup-rfq-match-query" value="${s(l)}" placeholder="${e("مثال: حصى للزرع، حديد تسليح، رخام إيطالي...","e.g. landscape gravel, rebar, marble...")}" style="flex:1;" />
            <button type="button" class="btn btn-soft btn-sm" data-action="sup-rfq-match">
              ${v("search",14)} <span>${e("ترشيح الموردين المطابقين","Match Suppliers")}</span>
            </button>
          </div>
          <div id="sup-rfq-match-status" style="font-size:11px;color:var(--muted);margin-top:4px;"></div>
        </div>
        <div class="sup-field">
          <label>${e("المشروع المرتبط","Linked Project")}</label>
          <select name="projectId">
            <option value="">${e("— عام (بدون مشروع) —","— General —")}</option>
            ${r.map(m=>`<option value="${s(m.id)}" ${n===m.id?"selected":""}>${s(e(m.nameAr||m.name,m.nameEn||m.name))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("المهمة المرتبطة","Linked Task")}</label>
          <select name="taskId">
            <option value="">${e("— بدون مهمة —","— None —")}</option>
            ${d.map(m=>`<option value="${s(m.id)}" ${i===m.id?"selected":""}>${s(e(m.titleAr||m.title,m.titleEn||m.title))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("مدينة التسليم","Delivery City")}</label>
          <select name="deliveryCity">
            ${ne.map(m=>`<option value="${s(m)}">${s(m)}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("نطاق التسليم","Delivery Scope")}</label>
          <select name="deliveryScope">
            ${Q.map(m=>`<option value="${s(m.value)}" ${m.value==="delivered_site"?"selected":""}>${s(e(m.ar,m.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("رابط موقع المشروع (اللوكيشن)","Site Location URL (Maps)")}</label>
          <input type="url" name="siteLocationUrl" dir="ltr" placeholder="https://maps.google.com/..." />
        </div>
        <div class="sup-field">
          <label>${e("تاريخ التوريد المطلوب","Required By Date")}</label>
          <input type="date" name="requiredBy" dir="ltr" />
        </div>
        <div class="sup-field">
          <label>${e("قناة الإرسال","Dispatch Channel")}</label>
          <select name="channel">
            <option value="whatsapp">${e("واتساب (WhatsApp)","WhatsApp")}</option>
            <option value="email">${e("بريد إلكتروني (Email)","Email")}</option>
            <option value="both">${e("واتساب + بريد","WhatsApp & Email")}</option>
          </select>
        </div>

        <div class="sup-field sup-form-full">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <label>${e("البنود المطلوبة للتسعير","Requested Line Items")}</label>
            <button type="button" class="btn btn-soft btn-xs" data-action="sup-rfq-add-row">
              ${v("plus",12)} <span>${e("إضافة بند","Add Row")}</span>
            </button>
          </div>
          <div id="sup-rfq-items-list" class="sup-rfq-items-builder">
            <div class="sup-rfq-item-row" data-rfq-item-row="true">
              <input type="text" name="itemName" placeholder="${e("اسم المادة / البند","Material / Item")}" />
              <input type="number" name="itemQty" dir="ltr" min="1" step="any" value="1" placeholder="${e("الكمية","Qty")}" />
              <select name="itemUnit">
                ${L.map(m=>`<option value="${s(m)}">${s(m)}</option>`).join("")}
              </select>
              <input type="text" name="itemNotes" placeholder="${e("مواصفات / ملاحظة","Specs / Note")}" />
              <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-remove-row" aria-label="${e("حذف البند","Remove row")}">${v("close",13)}</button>
            </div>
          </div>
        </div>

        <div class="sup-field sup-form-full">
          <label>${e("اختر الموردين المستلمين *","Select Recipient Suppliers *")}</label>
          <div id="sup-rfq-suppliers-checklist" class="sup-check-grid" style="max-height:180px;overflow-y:auto;padding:4px 0;">
            ${o.map(m=>`
              <label class="sup-check-chip" data-sup-option="${s(m.id)}">
                <input type="checkbox" name="supplierIds" value="${s(m.id)}" ${p.has(m.id)?"checked":""} />
                <span>${s(e(m.nameAr,m.nameEn||m.nameAr))}${m.city?` (${s(m.city)})`:""}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="sup-field sup-form-full">
          <label>${e("ملاحظات إضافية في رسالة التسعير","Additional Notes for RFQ Message")}</label>
          <textarea name="notes" rows="2" placeholder="${e("يرجى توضيح شمولية ضريبة القيمة المضافة ومدة التوريد...","Please specify VAT inclusion and delivery lead time...")}"></textarea>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary">${v("send",14)} <span>${e("إنشاء وتجهيز طابور الإرسال","Create & Open Dispatch Queue")}</span></button>
      </div>
    </form>
  `,f=document.getElementById("modal-root");f&&(f.innerHTML=D(e("إنشاء طلب تسعير جديد (RFQ)","Create New Request for Quotation"),e("اختر البنود والموردين ليقوم النظام بتجهيز رسائل الواتساب والبريد وجدول المقارنة تلقائياً.","Select items and vendors to generate dispatch messages and bid comparison automatically."),c,"sup-rfq-modal","modal-lg"))}function pe(t,a,o=""){const r=A("send_rfq")||A("manage_suppliers")||q(),d=A("send_rfq")||q(),p=E(a?.quoteAttachmentUrl||a?.attachmentUrl),n=`
    <form data-form="sup-record-reply" data-rfq-id="${s(t)}" data-recipient-id="${s(a?.id||"")}">
      ${r?`
        <div class="sup-reply-tools-bar">
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-quote-parser" data-mode="rfq" data-rfq-id="${s(t)}" data-recipient-id="${s(a?.id||"")}" data-supplier-name="${s(o||"")}">
            ${v("fileText",13)}
            <span>${e("استيراد من نص عرض السعر","Parse Quote Text")}</span>
          </button>
        </div>
      `:""}
      <div class="sup-form-grid">
        <div class="sup-field">
          <label>${e("السعر المقتبس (SAR) *","Quoted Price (SAR) *")}</label>
          <input type="number" name="repliedPrice" dir="ltr" step="0.01" min="0.01" required value="${s(a?.repliedPrice??"")}" />
        </div>
        <div class="sup-field">
          <label>${e("رسوم التوصيل (SAR)","Delivery Fee (SAR)")}</label>
          <input type="number" name="deliveryFee" dir="ltr" step="0.01" min="0" value="${s(a?.deliveryFee??0)}" />
        </div>
        <div class="sup-field">
          <label>${e("نطاق التسليم","Delivery Scope")}</label>
          <select name="deliveryScope">
            ${Q.map(l=>`<option value="${s(l.value)}" ${(a?.deliveryScope||"delivered_site")===l.value?"selected":""}>${s(e(l.ar,l.en))}</option>`).join("")}
          </select>
        </div>
        <div class="sup-field">
          <label>${e("مدة التوريد (أيام)","Lead Time (days)")}</label>
          <input type="number" name="leadTimeDays" dir="ltr" min="0" value="${s(a?.leadTimeDays??"")}" />
        </div>
        <div class="sup-field">
          <label>${e("صلاحية العرض حتى","Quote Valid Until")}</label>
          <input type="date" name="validUntil" dir="ltr" value="${s(a?.validUntil?String(a.validUntil).slice(0,10):"")}" />
        </div>
        <div class="sup-field" style="justify-content:flex-end;">
          <label class="sup-check-chip" style="width:fit-content;">
            <input type="checkbox" name="repliedVatIncluded" value="1" ${a?.repliedVatIncluded?"checked":""} />
            <span>${e("السعر شامل ضريبة 15%","Price includes 15% VAT")}</span>
          </label>
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("مرفق عرض السعر (PDF / صورة)","Quote Attachment (PDF / Image)")}</label>
          <div class="sup-attachment-row">
            ${d?`
              <input type="file" id="sup-modal-attachment-input" accept=".pdf,image/jpeg,image/png,image/webp" data-sup-filter="quoteAttachment" style="display:none;" />
              <button type="button" class="btn btn-soft btn-xs" data-action="sup-upload-quote-attachment" data-rfq-id="${s(t)}" data-recipient-id="${s(a?.id||"")}" data-source="modal">
                ${v("upload",13)} <span>${e("رفع مرفق عرض السعر","Upload Quote Attachment")}</span>
              </button>
            `:""}
            <span id="sup-modal-attachment-status">
              ${p?`
                <a href="${s(p)}" target="_blank" rel="noopener noreferrer" class="sup-attachment-badge">
                  ${v("external",12)} <span>${e("عرض المرفق","View Attachment")}</span>
                </a>
              `:`<span style="font-size:11px;color:var(--muted);">${e("لا يوجد مرفق مرفوع بعد","No attachment uploaded yet")}</span>`}
            </span>
          </div>
        </div>
        <div class="sup-field sup-form-full">
          <label>${e("ملاحظات العرض","Quote Notes")}</label>
          <textarea name="notes" rows="3">${s(a?.notes||"")}</textarea>
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;">
        <button type="button" class="btn btn-ghost" data-action="close-modal">${e("إلغاء","Cancel")}</button>
        <button type="submit" class="btn btn-primary">${e("حفظ عرض السعر","Save Quote Reply")}</button>
      </div>
    </form>
  `,i=document.getElementById("modal-root");i&&(i.innerHTML=D(e("تسجيل رد وعرض سعر المورد","Record Supplier Quote Reply"),o||"",n,"sup-reply-modal"))}var $={dirSearch:"",dirCity:"all",dirCsi:"all",dirStatus:"all",dirRole:"all",catalogSearch:"",catalogSupplier:"all",catalogCsi:"all",catalogAvailability:"all",rfqStatus:"all",selectedRfqId:null,rfqQueueIndex:0,drawerSupplierId:null,discoveryOpen:!1,discoverMode:"hub",discoverCity:"الرياض",discoverHub:"",discoverProjectId:"",discoverRadiusKm:"15",discoverQuery:"",discoverResults:[],discoverNextPageToken:null,discoverQuadIndex:0,discoverHasMore:!1,discoverLoading:!1,discoverImporting:!1,selectedPlaceIds:new Set,enrichingId:null,quoteParserContext:null,pendingAttachment:null},B=null;function G(){return A("view_suppliers")||A("send_rfq")||A("manage_suppliers")||q()}function Be(){return S.suppliersCache?S.suppliersCache:null}function T(){if(typeof document>"u"||S.view!=="suppliers")return;const t=document.querySelector('[data-sup-root="true"]');if(!t)return;const a=document.activeElement,o=a?.dataset?.supSearch||null,r=o&&typeof a.selectionStart=="number"?a.selectionStart:null;if(t.outerHTML=Ve(),o){const d=document.querySelector(`[data-sup-search="${o}"]`);if(d&&(d.focus(),r!==null&&typeof d.setSelectionRange=="function"))try{d.setSelectionRange(r,r)}catch{}}}async function k(t=!1){return G()?!t&&S.suppliersCache&&!S.suppliersCache.stale?S.suppliersCache:(B&&!t||(B=(async()=>{try{const[a,o,r]=await Promise.all([I("/api/suppliers",{silent:!0}),I("/api/suppliers/items",{silent:!0}),I("/api/suppliers/rfqs",{silent:!0})]),d=Array.isArray(a?.suppliers)?a.suppliers:Array.isArray(a?.data)?a.data:Array.isArray(a)?a:[],p=Array.isArray(o?.items)?o.items:Array.isArray(o?.data)?o.data:Array.isArray(o)?o:[],n=Array.isArray(r?.rfqs)?r.rfqs:Array.isArray(r?.data)?r.data:Array.isArray(r)?r:[],i=!!a?.placesConfigured,l=S.suppliersCache?.discoverConfig||null;return S.suppliersCache={suppliers:d,items:p,rfqs:n,placesConfigured:i,discoverConfig:l,loadedAt:Date.now(),stale:!1},T(),S.suppliersCache}catch(a){return h(a?.message||e("تعذر تحميل بيانات الموردين.","Failed to load suppliers data."),"error"),S.suppliersCache}finally{B=null}})()),B):null}function He(){S.suppliersCache&&(S.suppliersCache.stale=!0),S.view==="suppliers"&&k(!0)}function Ve(){if(!G())return`
      <div class="sup-hub" data-sup-root="true">
        <div class="sup-empty">
          ${v("lock",28)}
          <h3>${e("صلاحية الوصول مقيدة","Access Restricted")}</h3>
          <p>${e("ليس لديك صلاحية لعرض قسم الموردين والمشتريات.","You do not have permission to view the Suppliers Hub.")}</p>
        </div>
      </div>
    `;const t=Be();if(!t)return k(!1),`
      <div class="sup-hub" data-sup-root="true">
        <div class="sup-empty">
          ${v("store",28)}
          <h3>${e("جاري تحميل بيانات الموردين والمشتريات...","Loading Suppliers & Procurement Hub...")}</h3>
          <p>${e("يتم تحميل الدليل، طلبات التسعير، وكتالوج الأسعار عند الطلب.","Directory, RFQs, and price catalog load on demand.")}</p>
        </div>
      </div>
    `;const a=S.suppliersTab||"directory",o=A("manage_suppliers"),r=A("send_rfq"),d=Array.isArray(t.suppliers)?t.suppliers:[],p=Array.isArray(t.items)?t.items:[],n=Array.isArray(t.rfqs)?t.rfqs:[],i=$.drawerSupplierId&&d.find(c=>c.id===$.drawerSupplierId)||null;let l="";return a==="rfqs"?l=Ue(t,$):a==="catalog"?l=ge(t,$):l=Te(t,$),`
    <div class="sup-hub" data-sup-root="true">
      <div class="sup-header sup-no-print">
        <div class="sup-header-copy">
          <h1 class="sup-header-title">${v("store",20)} <span>${e("الموردون والمشتريات","Suppliers & Procurement")}</span></h1>
          <p class="sup-header-sub">${e("دليل الموردين المعتمدين، طلبات التسعير (RFQ)، ومقارنة أسعار السوق السعودي.","Approved vendor directory, multi-item RFQs, and Saudi market price catalog.")}</p>
        </div>
        <div class="sup-header-actions">
          ${r?`
            <button type="button" class="btn btn-soft btn-sm" data-action="sup-open-rfq-modal">
              ${v("send",14)} <span>${e("طلب تسعير جديد","New RFQ")}</span>
            </button>
          `:""}
          ${o?`
            <button type="button" class="btn btn-primary btn-sm" data-action="sup-open-supplier-modal">
              ${v("plus",14)} <span>${e("إضافة مورد","Add Supplier")}</span>
            </button>
          `:""}
        </div>
      </div>

      <div class="sup-tabs-bar sup-no-print">
        <div class="sup-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${a==="directory"}" class="sup-tab-btn ${a==="directory"?"is-active":""}" data-action="sup-tab" data-tab="directory">
            ${v("building",15)}
            <span>${e("دليل الموردين","Directory")}</span>
            <span class="sup-tab-count">${d.length}</span>
          </button>
          <button type="button" role="tab" aria-selected="${a==="rfqs"}" class="sup-tab-btn ${a==="rfqs"?"is-active":""}" data-action="sup-tab" data-tab="rfqs">
            ${v("send",15)}
            <span>${e("طلبات التسعير (RFQ)","RFQs")}</span>
            <span class="sup-tab-count">${n.length}</span>
          </button>
          <button type="button" role="tab" aria-selected="${a==="catalog"}" class="sup-tab-btn ${a==="catalog"?"is-active":""}" data-action="sup-tab" data-tab="catalog">
            ${v("package",15)}
            <span>${e("كتالوج الأسعار","Price Catalog")}</span>
            <span class="sup-tab-count">${p.length}</span>
          </button>
        </div>
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-refresh" aria-label="${e("تحديث البيانات","Refresh data")}">
          ${v("refresh",14)} <span>${e("تحديث","Refresh")}</span>
        </button>
      </div>

      ${l}
      ${i?Re(i,p,$):""}
    </div>
  `}async function Me(){if(S.suppliersCache||await k(!1),S.suppliersCache?.discoverConfig)return S.suppliersCache.discoverConfig;try{const t=await I("/api/suppliers/discover/config",{silent:!0});return S.suppliersCache&&(S.suppliersCache.discoverConfig=t,typeof t?.placesConfigured=="boolean"&&(S.suppliersCache.placesConfigured=t.placesConfigured)),t}catch{return null}}async function be({loadMore:t=!1}={}){if(!$.discoverQuery.trim()){h(e("يرجى إدخال نشاط أو مادة البحث أولاً.","Please enter a trade or material keyword first."),"warning");return}$.discoverLoading=!0,T();try{const a=new URLSearchParams;if(a.set("query",$.discoverQuery.trim()),a.set("mode",$.discoverMode||"hub"),$.discoverMode==="project_radius"){if($.discoverProjectId){a.set("projectId",$.discoverProjectId);const d=(S.data?.projects||[]).find(i=>i.id===$.discoverProjectId),p=d?.lat??d?.locationLat??d?.customFields?.lat,n=d?.lng??d?.locationLng??d?.customFields?.lng;Number.isFinite(Number(p))&&Number.isFinite(Number(n))&&(a.set("lat",String(p)),a.set("lng",String(n)))}a.set("radiusKm",String($.discoverRadiusKm||"15"))}else a.set("city",$.discoverCity||"الرياض"),$.discoverMode==="hub"&&$.discoverHub&&a.set("hubId",$.discoverHub);t?($.discoverNextPageToken&&a.set("pageToken",$.discoverNextPageToken),$.discoverMode==="city_quadtree"&&a.set("step",String(($.discoverQuadIndex||0)+1))):($.discoverQuadIndex=0,$.discoverResults=[],$.selectedPlaceIds=new Set);const o=await I(`/api/suppliers/discover/places?${a.toString()}`);S.suppliersCache&&typeof o?.placesConfigured=="boolean"&&(S.suppliersCache.placesConfigured=o.placesConfigured);const r=Array.isArray(o?.places)?o.places:Array.isArray(o?.candidates)?o.candidates:Array.isArray(o?.results)?o.results:[];if(t){const d=new Set($.discoverResults.map(p=>p.googlePlaceId||p.placeId||p.id));for(const p of r){const n=p.googlePlaceId||p.placeId||p.id;d.has(n)||($.discoverResults.push(p),d.add(n))}$.discoverMode==="city_quadtree"&&($.discoverQuadIndex=($.discoverQuadIndex||0)+1)}else $.discoverResults=r;$.discoverNextPageToken=o?.nextPageToken||null,$.discoverHasMore=!!(o?.hasMore||o?.nextPageToken),o?.error?h(o.error,"error"):r.length||h(e("لم يتم العثور على نتائج جديدة لهذا البحث.","No new places found for this query."),"info")}catch(a){h(a?.message||e("تعذر تنفيذ بحث خرائط قوقل.","Google Places search failed."),"error")}finally{$.discoverLoading=!1,T()}}async function ce(t,a){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")await navigator.clipboard.writeText(t);else{const o=document.createElement("textarea");o.value=t,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),o.remove()}h(a,"success")}catch{h(e("تعذر النسخ إلى الحافظة.","Failed to copy to clipboard."),"error")}}function Le(t,a=""){if(!G())return"";const o=A("send_rfq"),r=S.taskSuppliersCache?.[t],d=Array.isArray(r),p=d?r.length:0,n=`
    <div class="task-side-card-head">
      <h3 style="display:inline-flex;align-items:center;gap:6px;">
        ${v("store",14)}
        <span>${e("الموردون","Suppliers")}</span>
        <span class="task-side-count">(${p})</span>
      </h3>
      ${o?`
        <div style="display:flex;gap:4px;align-items:center;">
          <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-link-task-modal" data-task-id="${s(t)}" data-project-id="${s(a)}">
            ${v("link",12)} <span>${e("ربط مورد","Link")}</span>
          </button>
          <button type="button" class="btn btn-primary btn-xs" data-action="sup-open-rfq-for-task" data-task-id="${s(t)}" data-project-id="${s(a)}">
            ${v("send",12)} <span>${e("طلب تسعير","RFQ")}</span>
          </button>
        </div>
      `:""}
    </div>
  `;return d?r.length?`${n}<div class="sup-task-list">${r.map(i=>{const l=i.supplier||{},c=e(l.nameAr||i.supplierNameAr||"—",l.nameEn||l.nameAr||i.supplierNameEn||i.supplierNameAr||"—"),f=E(i.waLink)||K(l.whatsapp||l.phone||i.supplierPhone),m=J(Z,i.status||"shortlisted"),y=Number(i.quotedAmount);return`
      <div class="sup-task-row">
        <div class="sup-task-row-info">
          <div class="sup-task-row-name">${s(c)}</div>
          <div class="sup-task-row-meta">
            <span class="badge ${s(m)}" style="font-size:10px;">${s(N(Z,i.status||"shortlisted"))}</span>
            ${Number.isFinite(y)&&y>0?`<span>${P(y,i.currency||"SAR")}</span>`:""}
            ${i.roleNote?`<span>• ${s(i.roleNote)}</span>`:""}
          </div>
        </div>
        <div class="sup-task-row-actions">
          ${f?`
            <a href="${s(f)}" target="_blank" rel="noopener noreferrer" class="btn btn-soft btn-xs" aria-label="${e("واتساب","WhatsApp")}">
              ${v("message",12)}
            </a>
          `:""}
          ${o&&i.status==="delivered"?`
            <button type="button" class="btn btn-soft btn-xs" data-action="sup-open-rate-modal" data-id="${s(i.supplierId)}" data-name="${s(c)}" aria-label="${e("تقييم المورد","Rate supplier")}">
              ${v("award",12)}
            </button>
          `:""}
          ${o?`
            <button type="button" class="btn btn-ghost btn-xs" style="color:var(--red);" data-action="sup-unlink-task" data-task-id="${s(t)}" data-link-id="${s(i.id)}" aria-label="${e("إلغاء الربط","Unlink")}">
              ${v("close",12)}
            </button>
          `:""}
        </div>
      </div>
    `}).join("")}</div>`:`
      ${n}
      <div class="sup-task-card-empty">
        <span>${e("لا يوجد موردون مرتبطون بهذه المهمة بعد.","No suppliers linked to this task yet.")}</span>
      </div>
    `:`${n}<div class="sup-task-card-empty"><span>${e("جاري تحميل الموردين المرتبطين...","Loading linked suppliers...")}</span></div>`}async function se(t){if(!t||!G())return[];try{const a=await I(`/api/suppliers/tasks/${encodeURIComponent(t)}`,{silent:!0}),o=Array.isArray(a?.links)?a.links:Array.isArray(a?.suppliers)?a.suppliers:Array.isArray(a?.data)?a.data:Array.isArray(a)?a:[];S.taskSuppliersCache||(S.taskSuppliersCache={}),S.taskSuppliersCache[t]=o;const r=document.querySelector(`[data-task-panel="suppliers"][data-task-id="${t}"]`)||document.querySelector('[data-task-panel="suppliers"]');r&&(r.innerHTML=Le(t,r.dataset.projectId||""));const d=document.getElementById("task-tab-suppliers-count");return d&&(d.textContent=`(${o.length})`),o}catch{return S.taskSuppliersCache?.[t]||[]}}async function Qe(t,a=""){if(!A("send_rfq")){h(e("ليس لديك صلاحية إنشاء طلبات التسعير.","You do not have permission to create RFQs."),"error");return}await k(!1);const o=(S.data?.tasks||[]).find(p=>p.id===t),r=o?e(o.titleAr||o.title||"",o.titleEn||o.title||""):"",d=(Array.isArray(S.taskSuppliersCache?.[t])?S.taskSuppliersCache[t]:[]).map(p=>p.supplierId).filter(Boolean);ve({taskId:t,projectId:a||o?.projectId||"",title:r,supplierIds:d},S.suppliersCache?.suppliers||[])}async function ze(t,a,o){if(!t||!t.startsWith("sup-"))return;const r=S.suppliersCache,d=r?.suppliers||[],p=r?.rfqs||[];switch(t){case"sup-tab":{const n=a?.dataset?.tab;["directory","rfqs","catalog"].includes(n)&&(S.suppliersTab=n,T());break}case"sup-refresh":await k(!0),h(e("تم تحديث بيانات الموردين.","Suppliers data refreshed."),"info");break;case"sup-toggle-vat":S.suppliersVatIncl=S.suppliersVatIncl===!1,T();break;case"sup-open-drawer":{const n=a?.dataset?.id;n&&($.drawerSupplierId=n,T());break}case"sup-close-drawer":if(o&&a?.classList?.contains("sup-drawer-backdrop")&&o.target!==a)return;$.drawerSupplierId=null,T();break;case"sup-copy-card":{const n=a?.dataset?.id,i=d.find(l=>l.id===n);i&&await ce(qe(i),e("تم نسخ بطاقة المورد بنجاح.","Supplier card copied to clipboard."));break}case"sup-open-supplier-modal":{if(!A("manage_suppliers"))return;const n=a?.dataset?.id||"",i=n&&d.find(l=>l.id===n)||null;he(i);break}case"sup-delete-supplier":{if(!A("manage_suppliers"))return;const n=a?.dataset?.id;if(!n||typeof window<"u"&&!window.confirm(e("هل تريد نقل هذا المورد وأصنافه إلى سلة المحذوفات؟","Move this supplier and its catalog items to Trash?")))return;try{await I(`/api/suppliers/${encodeURIComponent(n)}`,{method:"DELETE"}),$.drawerSupplierId=null,h(e("تم نقل المورد إلى سلة المحذوفات.","Supplier moved to Trash."),"success"),await k(!0)}catch(i){h(i?.message||e("تعذر حذف المورد.","Failed to delete supplier."),"error")}break}case"sup-enrich-website":{if(!A("manage_suppliers"))return;const n=a?.dataset?.id;if(!n)return;$.enrichingId=n,T();try{const i=await I(`/api/suppliers/${encodeURIComponent(n)}/enrich-website`,{method:"POST",body:JSON.stringify({apply:!0})}),l=Array.isArray(i?.emails)?i.emails.length:i?.extracted?.emails?.length||0,c=Array.isArray(i?.whatsappLinks)?i.whatsappLinks.length:i?.extracted?.whatsappLinks?.length||0,f=Array.isArray(i?.vatNumbers)?i.vatNumbers.length:i?.extracted?.vatNumber?1:0,m=l+c+f;h(m>0?e("تم إثراء بيانات التواصل من الموقع بنجاح.","Contact details enriched from website."):e("تم فحص الموقع ولم يتم العثور على بيانات إضافية جديدة.","Website scanned; no new contact details found."),m>0?"success":"info"),await k(!0)}catch(i){h(i?.message||e("تعذر إثراء بيانات الموقع.","Website enrichment failed."),"error")}finally{$.enrichingId=null,T()}break}case"sup-toggle-discovery":if(!A("manage_suppliers"))return;$.discoveryOpen=!$.discoveryOpen,$.discoveryOpen&&await Me(),T();break;case"sup-discover-mode":{const n=a?.dataset?.mode;["hub","project_radius","city_quadtree"].includes(n)&&($.discoverMode=n,$.discoverResults=[],$.discoverNextPageToken=null,$.discoverHasMore=!1,$.selectedPlaceIds=new Set,T());break}case"sup-places-next":await be({loadMore:!0});break;case"sup-place-toggle":{const n=a?.dataset?.placeId;if(!n)return;a.checked?$.selectedPlaceIds.add(n):$.selectedPlaceIds.delete(n),T();break}case"sup-places-import":if(!A("manage_suppliers")||$.selectedPlaceIds.size===0)return;$.discoverImporting=!0,T();try{const n=$.discoverResults.filter(c=>$.selectedPlaceIds.has(c.googlePlaceId||c.placeId||c.id)),i=await I("/api/suppliers/discover/import",{method:"POST",body:JSON.stringify({places:n,city:$.discoverCity||"الرياض"})}),l=Array.isArray(i?.imported)?i.imported.length:i?.importedCount||n.length;$.selectedPlaceIds=new Set,h(e(`تم استيراد ${l} مورد بنجاح.`,`Imported ${l} suppliers successfully.`),"success"),await k(!0)}catch(n){h(n?.message||e("تعذر استيراد الموردين المحددين.","Failed to import selected places."),"error")}finally{$.discoverImporting=!1,T()}break;case"sup-open-item-modal":{if(!A("manage_suppliers"))return;await k(!1);const n=a?.dataset?.itemId||"",i=a?.dataset?.supplierId||"",l=n&&(S.suppliersCache?.items||[]).find(c=>c.id===n)||null;Se(l,S.suppliersCache?.suppliers||[],i);break}case"sup-delete-item":{if(!A("manage_suppliers"))return;const n=a?.dataset?.itemId;if(!n||typeof window<"u"&&!window.confirm(e("هل تريد حذف هذا الصنف من الكتالوج؟","Delete this catalog item?")))return;try{await I(`/api/suppliers/items/${encodeURIComponent(n)}`,{method:"DELETE"}),h(e("تم حذف الصنف من الكتالوج.","Catalog item deleted."),"success"),await k(!0)}catch(i){h(i?.message||e("تعذر حذف الصنف.","Failed to delete item."),"error")}break}case"sup-open-rate-modal":{if(!A("send_rfq"))return;const n=a?.dataset?.id;if(!n)return;const i=d.find(c=>c.id===n),l=a?.dataset?.name||(i?e(i.nameAr,i.nameEn||i.nameAr):"");Ae(n,l);break}case"sup-open-rfq-modal":{if(!A("send_rfq"))return;await k(!1);const n=a?.dataset?.supplierId;ve({supplierIds:n?[n]:[]},S.suppliersCache?.suppliers||[]);break}case"sup-open-rfq-for-task":await Qe(a?.dataset?.taskId,a?.dataset?.projectId||"");break;case"sup-open-link-task-modal":{if(!A("send_rfq"))return;const n=a?.dataset?.taskId,i=a?.dataset?.projectId||"";await k(!1),we(n,i,S.suppliersCache?.suppliers||[]);break}case"sup-unlink-task":{if(!A("send_rfq"))return;const n=a?.dataset?.taskId,i=a?.dataset?.linkId;if(!n||!i)return;try{await I(`/api/suppliers/tasks/${encodeURIComponent(n)}/${encodeURIComponent(i)}`,{method:"DELETE"}),h(e("تم إلغاء ربط المورد بالمهمة.","Supplier unlinked from task."),"success"),await se(n)}catch(l){h(l?.message||e("تعذر إلغاء ربط المورد.","Failed to unlink supplier."),"error")}break}case"sup-select-rfq":{const n=a?.dataset?.id;n&&($.selectedRfqId=n,$.rfqQueueIndex=0,T());break}case"sup-rfq-add-row":{const n=document.getElementById("sup-rfq-items-list");if(!n)return;const i=document.createElement("div");i.className="sup-rfq-item-row",i.setAttribute("data-rfq-item-row","true"),i.innerHTML=`
        <input type="text" name="itemName" placeholder="${e("اسم المادة / البند","Material / Item")}" />
        <input type="number" name="itemQty" dir="ltr" min="1" step="any" value="1" placeholder="${e("الكمية","Qty")}" />
        <select name="itemUnit">
          ${L.map(l=>`<option value="${s(l)}">${s(l)}</option>`).join("")}
        </select>
        <input type="text" name="itemNotes" placeholder="${e("مواصفات / ملاحظة","Specs / Note")}" />
        <button type="button" class="btn btn-ghost btn-xs" data-action="sup-rfq-remove-row" aria-label="${e("حذف البند","Remove row")}">${v("close",13)}</button>
      `,n.appendChild(i);break}case"sup-rfq-remove-row":{const n=a?.closest?.('[data-rfq-item-row="true"]'),i=document.getElementById("sup-rfq-items-list");n&&i&&i.querySelectorAll('[data-rfq-item-row="true"]').length>1&&n.remove();break}case"sup-rfq-match":{const n=document.getElementById("sup-rfq-match-query"),i=document.getElementById("sup-rfq-match-status"),l=n?.value?.trim()||"";if(!l){h(e("أدخل وصف المادة أو الاحتياج أولاً.","Enter a material or need description first."),"warning");return}i&&(i.textContent=e("جاري ترشيح الموردين المطابقين...","Matching relevant suppliers..."));try{const c=await I(`/api/suppliers/rfqs/match?query=${encodeURIComponent(l)}`),f=Array.isArray(c?.matches)?c.matches:Array.isArray(c?.suppliers)?c.suppliers:[],m=new Set(f.map(b=>b.id||b.supplierId)),y=document.getElementById("sup-rfq-suppliers-checklist");y&&y.querySelectorAll('input[name="supplierIds"]').forEach(b=>{b.checked=m.has(b.value)}),i&&(i.textContent=f.length?e(`تم ترشيح ${f.length} مورد مطابق وتحديدهم تلقائياً.`,`Matched and selected ${f.length} relevant suppliers.`):e("لم يتم العثور على مطابقات مباشرة؛ يمكنك التحديد يدوياً أو استخدام لوحة الاكتشاف.","No direct matches found; select manually or use Discovery."))}catch(c){i&&(i.textContent=""),h(c?.message||e("تعذر ترشيح الموردين.","Supplier matching failed."),"error")}break}case"sup-rfq-queue-next":$.rfqQueueIndex=($.rfqQueueIndex||0)+1,T();break;case"sup-rfq-copy-msg":{const n=a?.dataset?.rfqId,i=a?.dataset?.recipientId,l=p.find(f=>f.id===n),c=l?.recipients?.find(f=>f.id===i)?.personalizedMessage||l?.messageBody||"";c&&await ce(c,e("تم نسخ رسالة طلب التسعير.","RFQ message copied."));break}case"sup-rfq-mark-sent":case"sup-rfq-skip":{if(!A("send_rfq"))return;const n=a?.dataset?.rfqId,i=a?.dataset?.recipientId;if(!n||!i)return;const l=t==="sup-rfq-mark-sent"?"sent":"skipped";try{await I(`/api/suppliers/rfqs/${encodeURIComponent(n)}/recipients/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({status:l})}),$.rfqQueueIndex=0,h(l==="sent"?e("تم تأكيد إرسال الطلب للمورد.","Marked as sent."):e("تم تخطي المورد في الطابور.","Supplier skipped."),"success"),await k(!0)}catch(c){h(c?.message||e("تعذر تحديث حالة المستلم.","Failed to update recipient status."),"error")}break}case"sup-open-reply-modal":{if(!A("send_rfq"))return;const n=a?.dataset?.rfqId,i=a?.dataset?.recipientId,l=p.find(y=>y.id===n),c=l?.recipients?.find(y=>y.id===i);if(!l||!c)return;const f=d.find(y=>y.id===c.supplierId)||c.supplier,m=f?e(f.nameAr,f.nameEn||f.nameAr):e(c.supplierNameAr||"",c.supplierNameEn||c.supplierNameAr||"");pe(n,c,m);break}case"sup-rfq-award":{if(!A("manage_suppliers"))return;const n=a?.dataset?.rfqId,i=a?.dataset?.recipientId;if(!n||!i||typeof window<"u"&&!window.confirm(e("هل تريد ترسية طلب التسعير على هذا المورد وتحديث الكتالوج والمهمة تلقائياً؟","Award this RFQ to this supplier and update catalog & task automatically?")))return;try{await I(`/api/suppliers/rfqs/${encodeURIComponent(n)}/recipients/${encodeURIComponent(i)}`,{method:"PATCH",body:JSON.stringify({action:"award"})}),h(e("تمت الترسية وتحديث سجل الأسعار بنجاح.","RFQ awarded and price history updated."),"success"),await k(!0)}catch(l){h(l?.message||e("تعذر تنفيذ الترسية.","Failed to award RFQ."),"error")}break}case"sup-rfq-print":typeof window<"u"&&typeof window.print=="function"&&window.print();break;case"sup-rfq-csv":{const n=a?.dataset?.rfqId,i=p.find(l=>l.id===n);if(i){const l=new Map(d.map(c=>[c.id,c]));De(i,l),h(e("تم تصدير جدول تفريغ الأسعار بصيغة CSV.","Bid Tabulation exported to CSV."),"success")}break}case"sup-open-csv-import":if(!(A("manage_suppliers")||q()))return;Ee();break;case"sup-pick-csv-file":{const n=document.getElementById("sup-csv-file-input");n&&n.click();break}case"sup-download-csv-template":Ne(),h(e("تم تحميل نموذج CSV للموردين.","Suppliers CSV template downloaded."),"info");break;case"sup-open-quote-parser":{const n=a?.dataset?.mode==="rfq"?"rfq":"catalog";if(n==="catalog"&&!(A("manage_suppliers")||q())||n==="rfq"&&!(A("send_rfq")||A("manage_suppliers")||q()))return;await k(!1);const i=a?.dataset?.rfqId||"",l=a?.dataset?.recipientId||"",c=a?.dataset?.supplierName||"";let f=null;if(n==="rfq"){const m=document.querySelector('form[data-form="sup-record-reply"]');if(m){const y=new FormData(m);f={deliveryFee:y.get("deliveryFee"),deliveryScope:y.get("deliveryScope"),leadTimeDays:y.get("leadTimeDays"),validUntil:y.get("validUntil"),notes:y.get("notes")}}}$.quoteParserContext={mode:n,rfqId:i,recipientId:l,supplierName:c,existingReplyValues:f},Ie({mode:n,rfqId:i,recipientId:l,supplierName:c},S.suppliersCache?.suppliers||[]);break}case"sup-qp-add-row":{const n=document.getElementById("sup-qp-tbody");if(!n)return;const i=!!document.getElementById("sup-qp-vat")?.checked;n.insertAdjacentHTML("beforeend",me({vatIncluded:i}));break}case"sup-qp-remove-row":{const n=a?.closest?.('tr[data-qp-row="true"]'),i=document.getElementById("sup-qp-tbody");n&&i&&i.querySelectorAll('tr[data-qp-row="true"]').length>1&&n.remove();break}case"sup-save-parsed-items":{if(!(A("send_rfq")||A("manage_suppliers")||q()))return;const n=document.getElementById("sup-qp-tbody");if(!n)return;const i=Array.from(n.querySelectorAll('tr[data-qp-row="true"]')).map(m=>({nameAr:m.querySelector('[data-qp-field="nameAr"]')?.value?.trim()||"",unit:m.querySelector('[data-qp-field="unit"]')?.value||"حبة",unitPrice:Number(m.querySelector('[data-qp-field="unitPrice"]')?.value),vatIncluded:!!m.querySelector('[data-qp-field="vatIncluded"]')?.checked})).filter(m=>m.nameAr&&Number.isFinite(m.unitPrice)&&m.unitPrice>=0);if(!i.length){h(e("يرجى التحقق من وجود صنف واحد على الأقل باسم وسعر صحيح.","Please ensure at least one item has a valid name and price."),"warning");return}const l=$.quoteParserContext||{mode:"catalog"};if(l.mode==="rfq"&&l.rfqId&&l.recipientId){const m=Math.round(i.reduce((u,R)=>u+R.unitPrice,0)*100)/100,y=i.every(u=>u.vatIncluded),b=i.map(u=>`- ${u.nameAr} (${u.unit}): ${u.unitPrice.toFixed(2)} SAR${u.vatIncluded?" [VAT incl.]":""}`),g=[String(l.existingReplyValues?.notes||"").trim(),b.join(`
`)].filter(Boolean).join(`

`),w=p.find(u=>u.id===l.rfqId)?.recipients?.find(u=>u.id===l.recipientId)||{id:l.recipientId},C={...w,...l.existingReplyValues||{},repliedPrice:m>0?m:w.repliedPrice,repliedVatIncluded:y,notes:g};pe(l.rfqId,C,l.supplierName||""),h(e(`تم استيراد ${i.length} صنف وتعبئة نموذج الرد.`,`Imported ${i.length} items into the reply form.`),"success");return}if(!(A("manage_suppliers")||q()))return;const c=document.getElementById("sup-qp-supplier")?.value||"";if(!c){h(e("يرجى اختيار المورد المستهدف أولاً.","Please select a target supplier first."),"warning");return}const f=document.getElementById("sup-qp-save-btn");f&&(f.disabled=!0);try{let m=0;for(const y of i)await I(`/api/suppliers/${encodeURIComponent(c)}/items`,{method:"POST",body:JSON.stringify(y)}),m+=1;j(),h(e(`تم اعتماد وحفظ ${m} صنف في الكتالوج.`,`Approved and saved ${m} catalog items.`),"success"),await k(!0)}catch(m){h(m?.message||e("تعذر حفظ الأصناف المستخرجة.","Failed to save parsed items."),"error")}finally{f&&(f.disabled=!1)}break}case"sup-dispatch-direct":{if(!(A("send_rfq")||q()))return;const n=a?.dataset?.rfqId,i=a?.dataset?.channel||"whatsapp";if(!n)return;a&&(a.disabled=!0);try{const l=await I(`/api/suppliers/rfqs/${encodeURIComponent(n)}/dispatch-direct`,{method:"POST",body:JSON.stringify({channel:i})}),c=Number(l?.queuedCount||0),f=l?.isWorkingHoursNow===!1?e(" (سيبدأ الإرسال تلقائياً خلال ساعات العمل 8 ص – 8 م AST)"," (will send during Saudi working hours 8am–8pm AST)"):"";h(e(`تمت جدولة ${c} رسالة للإرسال المباشر المتباعد.${f}`,`Scheduled ${c} direct messages.${f}`),"success"),await k(!0)}catch(l){h(l?.message||e("تعذر جدولة الإرسال المباشر.","Failed to schedule direct dispatch."),"error")}finally{a&&(a.disabled=!1)}break}case"sup-pause-rfq-queue":{if(!(A("send_rfq")||q()))return;const n=a?.dataset?.rfqId;if(!n)return;a&&(a.disabled=!0);try{const i=await I(`/api/suppliers/rfqs/${encodeURIComponent(n)}/pause-queue`,{method:"POST",body:JSON.stringify({})}),l=Number(i?.pausedCount||0);h(e(`تم إيقاف الإرسال المتبقي (${l} مستلم).`,`Paused remaining queue (${l} recipients).`),"success"),await k(!0)}catch(i){h(i?.message||e("تعذر إيقاف طابور الإرسال.","Failed to pause dispatch queue."),"error")}finally{a&&(a.disabled=!1)}break}case"sup-upload-quote-attachment":{if(!(A("send_rfq")||q()))return;const n=a?.dataset?.rfqId,i=a?.dataset?.recipientId,l=a?.dataset?.source||"table";if(!n||!i)return;$.pendingAttachment={rfqId:n,recipientId:i,source:l};const c=l==="modal"?"sup-modal-attachment-input":"sup-rfq-attachment-input",f=document.getElementById(c);f&&(f.value="",f.click());break}}}async function We(t,a){a&&typeof a.preventDefault=="function"&&a.preventDefault();const o=t?.dataset?.form;if(!o||!o.startsWith("sup-"))return;const r=new FormData(t);switch(o){case"sup-save-supplier":{const d=t.dataset.id||"",p=r.getAll("csiDivisions").map(String).filter(Boolean),n=String(r.get("tags")||"").split(/[,،]/).map(l=>l.trim()).filter(Boolean),i={nameAr:String(r.get("nameAr")||"").trim(),nameEn:String(r.get("nameEn")||"").trim()||void 0,roleType:String(r.get("roleType")||"wholesaler"),approvalStatus:String(r.get("approvalStatus")||"approved"),city:String(r.get("city")||"").trim()||"الرياض",district:String(r.get("district")||"").trim()||void 0,phone:String(r.get("phone")||"").trim()||void 0,whatsapp:String(r.get("whatsapp")||"").trim()||void 0,email:String(r.get("email")||"").trim()||void 0,website:String(r.get("website")||"").trim()||void 0,address:String(r.get("address")||"").trim()||void 0,mapsUrl:String(r.get("mapsUrl")||"").trim()||void 0,paymentTermType:String(r.get("paymentTermType")||"transfer"),vatNumber:String(r.get("vatNumber")||"").trim()||void 0,crNumber:String(r.get("crNumber")||"").trim()||void 0,iban:String(r.get("iban")||"").trim()||void 0,bankName:String(r.get("bankName")||"").trim()||void 0,zatcaCompliant:r.get("zatcaCompliant")==="1",csiDivisions:p,tags:n,notes:String(r.get("notes")||"").trim()||void 0};try{d?(await I(`/api/suppliers/${encodeURIComponent(d)}`,{method:"PATCH",body:JSON.stringify(i)}),h(e("تم تحديث بيانات المورد.","Supplier updated."),"success")):(await I("/api/suppliers",{method:"POST",body:JSON.stringify(i)}),h(e("تمت إضافة المورد بنجاح.","Supplier added successfully."),"success")),j(),await k(!0)}catch(l){h(l?.message||e("تعذر حفظ بيانات المورد.","Failed to save supplier."),"error")}break}case"sup-save-item":{const d=t.dataset.itemId||"",p=String(r.get("supplierId")||""),n={nameAr:String(r.get("nameAr")||"").trim(),nameEn:String(r.get("nameEn")||"").trim()||void 0,sku:String(r.get("sku")||"").trim()||void 0,csiDivision:String(r.get("csiDivision")||"").trim()||void 0,brand:String(r.get("brand")||"").trim()||void 0,originCountry:String(r.get("originCountry")||"").trim()||void 0,unit:String(r.get("unit")||"حبة"),unitPrice:Number(r.get("unitPrice")),vatIncluded:r.get("vatIncluded")==="1",deliveryScope:String(r.get("deliveryScope")||"ex_works"),deliveryFee:Number(r.get("deliveryFee")||0),availability:String(r.get("availability")||"in_stock"),leadTimeDays:r.get("leadTimeDays")?Number(r.get("leadTimeDays")):void 0,moq:String(r.get("moq")||"").trim()||void 0,validUntil:String(r.get("validUntil")||"").trim()||void 0};try{d?(await I(`/api/suppliers/items/${encodeURIComponent(d)}`,{method:"PATCH",body:JSON.stringify(n)}),h(e("تم تحديث الصنف في الكتالوج.","Catalog item updated."),"success")):(await I(`/api/suppliers/${encodeURIComponent(p)}/items`,{method:"POST",body:JSON.stringify(n)}),h(e("تمت إضافة الصنف للكتالوج.","Catalog item added."),"success")),j(),await k(!0)}catch(i){h(i?.message||e("تعذر حفظ الصنف.","Failed to save catalog item."),"error")}break}case"sup-rate-supplier":{const d=t.dataset.supplierId,p=Number(r.get("rating")),n=String(r.get("note")||"").trim()||void 0;try{await I(`/api/suppliers/${encodeURIComponent(d)}/rate`,{method:"POST",body:JSON.stringify({rating:p,note:n})}),j(),h(e("تم حفظ تقييم المورد.","Supplier rating saved."),"success"),await k(!0)}catch(i){h(i?.message||e("تعذر حفظ التقييم.","Failed to save rating."),"error")}break}case"sup-places-search":$.discoverQuery=String(r.get("query")||"").trim(),r.has("city")&&($.discoverCity=String(r.get("city")||"الرياض")),r.has("hub")&&($.discoverHub=String(r.get("hub")||"")),r.has("projectId")&&($.discoverProjectId=String(r.get("projectId")||"")),r.has("radiusKm")&&($.discoverRadiusKm=String(r.get("radiusKm")||"15")),await be({loadMore:!1});break;case"sup-create-rfq":{const d=r.getAll("supplierIds").map(String).filter(Boolean);if(!d.length){h(e("يرجى اختيار مورد واحد على الأقل.","Please select at least one supplier."),"warning");return}const p=Array.from(t.querySelectorAll('[data-rfq-item-row="true"]')).map(i=>({name:i.querySelector('input[name="itemName"]')?.value?.trim()||"",qty:Number(i.querySelector('input[name="itemQty"]')?.value||1)||1,unit:i.querySelector('select[name="itemUnit"]')?.value||"حبة",notes:i.querySelector('input[name="itemNotes"]')?.value?.trim()||""})).filter(i=>i.name),n={title:String(r.get("title")||"").trim(),searchQuery:String(r.get("searchQuery")||"").trim()||void 0,projectId:String(r.get("projectId")||"").trim()||void 0,taskId:String(r.get("taskId")||"").trim()||void 0,deliveryCity:String(r.get("deliveryCity")||"الرياض"),deliveryScope:String(r.get("deliveryScope")||"delivered_site"),siteLocationUrl:String(r.get("siteLocationUrl")||"").trim()||void 0,requiredBy:String(r.get("requiredBy")||"").trim()||void 0,channel:String(r.get("channel")||"whatsapp"),notes:String(r.get("notes")||"").trim()||void 0,requestedItems:p,supplierIds:d};try{const i=await I("/api/suppliers/rfqs",{method:"POST",body:JSON.stringify(n)}),l=i?.rfq?.id||i?.id||null;j(),h(e("تم إنشاء طلب التسعير وتجهيز طابور الإرسال.","RFQ created and dispatch queue ready."),"success"),n.taskId&&await se(n.taskId),S.suppliersTab="rfqs",l&&($.selectedRfqId=l),$.rfqQueueIndex=0,await k(!0)}catch(i){h(i?.message||e("تعذر إنشاء طلب التسعير.","Failed to create RFQ."),"error")}break}case"sup-record-reply":{const d=t.dataset.rfqId,p=t.dataset.recipientId,n={status:"replied",repliedPrice:Number(r.get("repliedPrice")),repliedVatIncluded:r.get("repliedVatIncluded")==="1",deliveryFee:Number(r.get("deliveryFee")||0),deliveryScope:String(r.get("deliveryScope")||"delivered_site"),leadTimeDays:r.get("leadTimeDays")?Number(r.get("leadTimeDays")):void 0,validUntil:String(r.get("validUntil")||"").trim()||void 0,notes:String(r.get("notes")||"").trim()||void 0};try{await I(`/api/suppliers/rfqs/${encodeURIComponent(d)}/recipients/${encodeURIComponent(p)}`,{method:"PATCH",body:JSON.stringify(n)}),j(),h(e("تم تسجيل عرض السعر في جدول التفريغ.","Quote reply recorded in Bid Tabulation."),"success"),await k(!0)}catch(i){h(i?.message||e("تعذر تسجيل عرض السعر.","Failed to record quote reply."),"error")}break}case"sup-link-task":{const d=t.dataset.taskId,p={supplierId:String(r.get("supplierId")||""),status:String(r.get("status")||"shortlisted"),quotedAmount:r.get("quotedAmount")?Number(r.get("quotedAmount")):void 0,vatIncluded:r.get("vatIncluded")==="1",roleNote:String(r.get("roleNote")||"").trim()||void 0};try{await I(`/api/suppliers/tasks/${encodeURIComponent(d)}`,{method:"POST",body:JSON.stringify(p)}),j(),h(e("تم ربط المورد بالمهمة بنجاح.","Supplier linked to task."),"success"),await se(d)}catch(n){h(n?.message||e("تعذر ربط المورد بالمهمة.","Failed to link supplier."),"error")}break}case"sup-import-csv":{if(!(A("manage_suppliers")||q()))return;const d=String(r.get("csvText")||"").trim();if(!d){h(e("يرجى لصق محتوى CSV أو اختيار ملف أولاً.","Please paste CSV content or choose a file first."),"warning");return}const p=document.getElementById("sup-csv-submit-btn"),n=document.getElementById("sup-csv-import-result");p&&(p.disabled=!0);try{const i=await I("/api/suppliers/import-csv",{method:"POST",body:JSON.stringify({csvText:d})}),l=Array.isArray(i?.imported)?i.imported.length:Number(i?.imported||0),c=Array.isArray(i?.skippedDuplicates)?i.skippedDuplicates.length:Number(i?.skippedDuplicates||0),f=Array.isArray(i?.invalidRows)?i.invalidRows.length:Number(i?.invalidRows||0);n&&(n.hidden=!1,n.innerHTML=`
            <div class="sup-import-result-grid">
              <div class="sup-import-stat is-success">
                <span class="sup-import-stat-label">${e("تم الاستيراد","Imported")}</span>
                <strong class="sup-import-stat-val"><span dir="ltr" class="sup-ltr-num">${s(String(l))}</span></strong>
              </div>
              <div class="sup-import-stat is-warn">
                <span class="sup-import-stat-label">${e("مكرر (تم التخطي)","Skipped Duplicates")}</span>
                <strong class="sup-import-stat-val"><span dir="ltr" class="sup-ltr-num">${s(String(c))}</span></strong>
              </div>
              <div class="sup-import-stat is-error">
                <span class="sup-import-stat-label">${e("صفوف غير صالحة","Invalid Rows")}</span>
                <strong class="sup-import-stat-val"><span dir="ltr" class="sup-ltr-num">${s(String(f))}</span></strong>
              </div>
            </div>
          `),h(e(`اكتمل استيراد CSV: ${l} مورد جديد.`,`CSV import complete: ${l} suppliers imported.`),"success"),await k(!0)}catch(i){h(i?.message||e("تعذر استيراد ملف CSV.","CSV import failed."),"error")}finally{p&&(p.disabled=!1)}break}case"sup-parse-quote":{if(!(A("send_rfq")||A("manage_suppliers")||q()))return;const d=String(r.get("text")||"").trim(),p=r.get("defaultVatIncluded")==="1";if(!d){h(e("يرجى لصق نص عرض السعر أولاً.","Please paste quote text first."),"warning");return}const n=document.getElementById("sup-qp-parse-btn"),i=document.getElementById("sup-qp-preview");n&&(n.disabled=!0);try{const l=await I("/api/suppliers/parse-quote",{method:"POST",body:JSON.stringify({text:d,defaultVatIncluded:p})}),c=Array.isArray(l?.items)?l.items:[],f=$.quoteParserContext?.mode||"catalog";i&&(i.hidden=!1,i.innerHTML=xe(c,{summary:l?.summary,source:l?.source,defaultVatIncluded:p},f)),c.length||h(e("لم يتم استخراج أصناف تلقائياً؛ يمكنك إضافتها يدوياً في الجدول أدناه.","No items detected automatically; you can enter them in the table below."),"info")}catch(l){h(l?.message||e("تعذر تحليل نص عرض السعر.","Failed to parse quote text."),"error")}finally{n&&(n.disabled=!1)}break}}}function Xe(t,a){if(!t)return;const o=t.dataset?.supSearch;if(o){o==="directory"?($.dirSearch=t.value||"",S.searches&&(S.searches.suppliers=$.dirSearch)):o==="catalog"&&($.catalogSearch=t.value||""),T();return}const r=t.dataset?.supFilter;if(r==="csvFile"){if(a?.type==="input")return;const d=t.files?.[0];if(!d)return;const p=document.getElementById("sup-csv-file-name");p&&(p.textContent=d.name),d.text().then(n=>{const i=document.getElementById("sup-csv-textarea");i&&(i.value=n)}).catch(()=>{h(e("تعذر قراءة ملف CSV.","Failed to read CSV file."),"error")});return}if(r==="quoteAttachment"){if(a?.type==="input")return;const d=t.files?.[0],p=$.pendingAttachment;if(!d||!p?.rfqId||!p?.recipientId)return;$.pendingAttachment=null;const n=new FormData;n.append("file",d);const i=p.source==="modal"?document.getElementById("sup-modal-attachment-status"):null;i&&(i.innerHTML=`<span style="font-size:11px;color:var(--muted);">${e("جاري رفع المرفق...","Uploading attachment...")}</span>`),I(`/api/suppliers/rfqs/${encodeURIComponent(p.rfqId)}/recipients/${encodeURIComponent(p.recipientId)}/attachment`,{method:"POST",body:n}).then(async l=>{const c=l?.attachmentUrl||l?.recipient?.quoteAttachmentUrl||"",f=E(c);i&&f&&(i.innerHTML=`
            <a href="${s(f)}" target="_blank" rel="noopener noreferrer" class="sup-attachment-badge">
              ${v("external",12)} <span>${e("عرض المرفق","View Attachment")}</span>
            </a>
          `),h(e("تم رفع مرفق عرض السعر بنجاح.","Quote attachment uploaded successfully."),"success"),await k(!0)}).catch(l=>{i&&(i.innerHTML=`<span style="font-size:11px;color:var(--red);">${e("فشل رفع المرفق","Upload failed")}</span>`),h(l?.message||e("تعذر رفع مرفق عرض السعر.","Failed to upload quote attachment."),"error")}).finally(()=>{t.value=""});return}r&&Object.prototype.hasOwnProperty.call($,r)&&($[r]=t.value,T())}export{ze as handleSuppliersAction,Xe as handleSuppliersInput,We as handleSuppliersSubmit,He as invalidateSuppliersCache,k as loadSuppliersData,se as loadTaskSuppliers,Qe as openRfqModalForTask,Ve as renderSuppliers,Le as renderTaskSuppliersCard};
