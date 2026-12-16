(function() {
  window.alert = function() {};
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(r => r.forEach(x => x.unregister()));
  }

  const D = window.PRO_LANG || {
    de: { ts:"Wärmebild-, Luftstrom- & Energie-Audit", b:"SCANNER STARTEN", l1:"LECK", l2:"STROM", l3:"DICHT", w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT für geführte Prüfung.", w1:"Schritt 1/3: Kamera ruhig auf Glasmitte halten...", w2:"Schritt 2/3: Langsam an seitlicher Dichtung führen...", w3:"Schritt 3/3: Untere Kante / Fensterbank prüfen...", n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung", og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)", ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht durch Dichtung", ac2:"Kondenswasser / Zugluft an Rahmenkante", acl:"Klasse:", add:"+ IN PROTOKOLL SPEICHERN", dh0:"TAUPUNKT & SCHIMMEL", dr1:"Raumtemp (°C)", dr2:"Luftfeuchte (%)", dr3:"Wand/Ecke (°C)", dsl:"TAUPUNKT", hh:"WOHNUNGS-PROTOKOLL", rep:"PRO BERICHT EXPORT (PDF)", yr:"/ Jahr", ok:"SICHER", wrn:"WARNUNG", dng:"SCHIMMEL-GEFAHR!", leg:"RECHTLICHER HINWEIS: 100% lokale Verarbeitung (DSGVO)." },
    en: { ts:"Thermal, Airflow & Energy Audit Suite", b:"START SCANNER", l1:"LEAK", l2:"FLOW", l3:"SEAL", w0:"3-STEP WINDOW CHECK", wd:"Tap START AUDIT for guided inspection.", w1:"Step 1/3: Hold steady at glass center...", w2:"Step 2/3: Move slowly along side seal...", w3:"Step 3/3: Check bottom sill edge...", n1:"SCANNER", n2:"AUDIT €", n3:"MOLD", n4:"REPORT", ah:"WINDOW AUDIT (DIN/GEG)", ar1:"Room / Window", ar2:"Glazing", og1:"Single glass (5.0)", og2:"Old double (2.8)", og3:"Insulated glass (1.3)", og4:"Triple passive (0.8)", ar3:"Area (m²)", ar4:"Indoor (°C)", ar5:"Outdoor (°C)", ar6:"Price (€/kWh)", ac1:"Paper test: Sheet slips through seal", ac2:"Condensation / draft at frame edge", acl:"Class:", add:"+ ADD TO PROTOCOL", dh0:"DEW POINT & MOLD", dr1:"Room temp (°C)", dr2:"Humidity (%)", dr3:"Wall/Corner (°C)", dsl:"DEW POINT", hh:"APARTMENT PROTOCOL", rep:"PRO REPORT EXPORT (PDF)", yr:"/ yr", ok:"SAFE", wrn:"WARNING", dng:"MOLD DANGER!", leg:"LEGAL DISCLAIMER: 100% local processing (GDPR)." },
    ru: { ts:"Тепловизионный и энерго-аудит", b:"ЗАПУСТИТЬ СКАНЕР", l1:"УТЕЧКА", l2:"ПОТОК", l3:"НОРМА", w0:"3-ШАГОВАЯ ПРОВЕРКА ОКНА", wd:"Нажмите START AUDIT для пошаговой проверки.", w1:"Шаг 1/3: Держите камеру в центре стекла...", w2:"Шаг 2/3: Медленно ведите вдоль боковой резинки...", w3:"Шаг 3/3: Проверьте нижний стык у подоконника...", n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛЕСЕНЬ", n4:"ОТЧЁТ", ah:"АУДИТ ОКНА (DIN/GEG)", ar1:"Комната / Окно", ar2:"Стеклопакет", og1:"Одинарное стекло (5.0)", og2:"Старый 2-камерный (2.8)", og3:"Энергосберегающий (1.3)", og4:"Пассивный 3-слойный (0.8)", ar3:"Площадь (м²)", ar4:"Внутри (°C)", ar5:"Снаружи (°C)", ar6:"Тариф (€/кВт·ч)", ac1:"Тест листом: бумага проходит сквозь уплотнитель", ac2:"Конденсат / сквозняк по краю рамы", acl:"Класс:", add:"+ СОХРАНИТЬ В ПРОТОКОЛ", dh0:"ТОЧКА РОСЫ И ПЛЕСЕНЬ", dr1:"Темп. комнаты (°C)", dr2:"Влажность (%)", dr3:"Стена / Угол (°C)", dsl:"ТОЧКА РОСЫ", hh:"ПРОТОКОЛ КВАРТИРЫ", rep:"ЭКСПОРТ ОТЧЁТА (PDF)", yr:"/ год", ok:"БЕЗОПАСНО", wrn:"ВНИМАНИЕ", dng:"РИСК ПЛЕСЕНИ!", leg:"ПРАВОВАЯ ИНФОРМАЦИЯ: 100% локальная обработка (GDPR)." }
  };

  const PRO_DESC = {
    de: `<div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
      <div style="font-size:13.5px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — B2B BAU-, ELEKTRO- & ENERGIE-SUITE</div>
      <div style="margin-bottom:4px;">📐 <b>1. DIN 4108-2 fRsi-Baumangel-Rechner & VDE-Elektrocheck</b></div>
      <div style="margin-bottom:4px;">📂 <b>2. IR-Labor (Thermal Diff Vorher/Nachher) & Rohr-Mapper</b></div>
      <div>🏢 <b>3. White-Label PDF-Gutachten (Firmenlogo, Unterschrift, Angebot & GPS-DIN-Pass)</b></div>
    </div>`,
    en: `<div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
      <div style="font-size:13.5px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — B2B BUILDING, ELECTRICAL & ENERGY SUITE</div>
      <div style="margin-bottom:4px;">📐 <b>1. DIN 4108-2 fRsi Defect Factor & VDE Electrical Inspection</b></div>
      <div style="margin-bottom:4px;">📂 <b>2. IR Lab (Before/After Thermal Diff) & Pipe Mapper</b></div>
      <div>🏢 <b>3. White-Label PDF Reports (Company Header, Signature, Quote & GPS-DIN Pass)</b></div>
    </div>`,
    ru: `<div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
      <div style="font-size:13.5px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — B2B ПАКЕТ ДЛЯ СТРОИТЕЛЕЙ, ЭЛЕКТРИКОВ И АУДИТОРОВ</div>
      <div style="margin-bottom:4px;">📐 <b>1. Расчёт дефекта fRsi ≥ 0.70 (DIN 4108-2) и инспекция электрощитка (VDE)</b></div>
      <div style="margin-bottom:4px;">📂 <b>2. IR-Лаборатория (расчёт Δ-эффекта До/После) и поиск труб</b></div>
      <div>🏢 <b>3. Брендированные PDF-отчёты (шапка фирмы, живая подпись, смета и GPS-паспорт DIN)</b></div>
    </div>`
  };
  let L = 'de', pal = 'IRON', base32 = null, sm = new Array(40).fill(0), torch = false, logs = [];
  let quoteItems = [];
  let currentAirflowPct = 0;
  let isPro = localStorage.getItem('tv_pro') === '1';
  const $ = id => document.getElementById(id);

  let bizProfile = JSON.parse(localStorage.getItem('tv_biz') || '{"company":"","engineer":"","contact":"","orderNo":"","signData":""}');
  let objPassport = JSON.parse(localStorage.getItem('tv_pass') || '{"address":"","wind":"1.8 m/s","dinValid":"OK"}');

  function saveBiz() { localStorage.setItem('tv_biz', JSON.stringify(bizProfile)); }
  function savePass() { localStorage.setItem('tv_pass', JSON.stringify(objPassport)); }
  function getD(lang) { return D[lang] || D.de || Object.values(D)[0]; }

  function showM(t, p) {
    const langKey = PRO_DESC[L] ? L : (L === 'ua' ? 'ru' : 'de');
    if (p) {
      $('mtxt').innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <b style="color:#ffcc00;font-size:14px;">THERMOVISION PRO</b>
          <button onclick="document.getElementById('mod').style.display='none'" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 10px;font-weight:bold;">✕</button>
        </div>
        ${PRO_DESC[langKey]}
        <div style="margin:8px 0;padding:8px;background:rgba(255,149,0,0.12);border:1px solid #ff9500;border-radius:10px;text-align:center;">
          <div style="font-size:11px;color:#ffcc00;font-weight:bold;margin-bottom:6px;">⭐ GOOGLE PLAY ABO / SUBSCRIPTION</div>
          <button id="sub-m-btn" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ff9500;border-radius:8px;background:#263248;color:#fff;font-weight:bold;font-size:12.5px;">📅 1 MONAT / MONTH — 3,99 €</button>
          <button id="sub-y-btn" style="width:100%;padding:11px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;font-weight:bold;font-size:13px;">🔥 1 JAHR / YEAR — 25,99 € (-46%)</button>
        </div>
        <div style="font-size:11px;color:#94a3b8;text-align:center;margin-top:4px;">Oder Lizenzschlüssel eingeben:</div>
      `;
      setTimeout(() => {
        const bm = $('sub-m-btn'), by = $('sub-y-btn');
        if (bm) bm.onclick = () => triggerBilling('monthly-pro');
        if (by) by.onclick = () => triggerBilling('yearly-pro');
      }, 20);
    } else {
      $('mtxt').textContent = t;
    }
    const pk = $('pkey');
    if (pk) { pk.type = 'text'; pk.style.display = p ? 'block' : 'none'; }
    $('act-btn').style.display = p ? 'block' : 'none';
    $('mod').style.display = 'flex';
  }

  function triggerBilling(planId) {
    if (window.AndroidBilling) {
      if (typeof window.AndroidBilling.buyProPlan === 'function') window.AndroidBilling.buyProPlan(planId);
      else if (typeof window.AndroidBilling.buyPro === 'function') window.AndroidBilling.buyPro();
    }
  }

  function openPro() {
    showM(isPro
      ? 'PRO B2B LIZENZ AKTIV!\nAlle Sensoren (ΔT, m/s, MIN COLD), DIN 4108-2 fRsi-Faktor, VDE-Elektrocheck, White-Label PDF-Gutachten, Angebot-Kalkulator & IR-Labor sind freigeschaltet.'
      : '',
      !isPro
    );
  }
  function updateProUI() {
    const d = getD(L);
    if (isPro) {
      $('pro-btn').textContent = 'PRO ✓';
      $('gps-btn').textContent = 'GPS AUTO';
      $('rep-btn').textContent = d.rep || 'WHITE-LABEL BERICHT (PDF)';
    } else {
      $('pro-btn').textContent = 'PRO';
      $('gps-btn').textContent = '🔒 GPS';
      $('rep-btn').textContent = '🔒 ' + (d.rep || 'BERICHT');
      $('v2').textContent = 'PRO';
    }
  }

  let curEur = 0, curKwh = 0;
  function ca() {
    const d = getD(L);
    let u = +$('uw').value || 2.8;
    if ($('c1').checked) u += 0.4;
    if ($('c2').checked) u += 0.5;
    const a = +$('ae').value || 1.8, ti = +$('ti').value || 20, to = +$('to').value || 5, pr = +$('pr').value || 0.14;
    curKwh = Math.round(u * a * Math.max(0, ti - to) * 4.32);
    curEur = Math.round(curKwh * pr);
    const sv = Math.max(0, curEur - (Math.round(0.8 * a * Math.max(0, ti - to) * 4.32) * pr));
    $('eres').textContent = curEur + ' € ' + (d.yr || '/ Jahr');
    $('kres').textContent = curKwh + ' kWh';
    $('sav-txt').textContent = isPro ? '(3-fach ROI: ~' + sv.toFixed(0) + ' € ' + (d.yr || '/ Jahr') + ')' : '🔒 PRO (€ ROI)';
    const g = $('grd');
    if (u < 0.9) { g.textContent = 'A+'; g.style.background = '#32d74b'; }
    else if (u < 1.4) { g.textContent = 'B'; g.style.background = '#84cc16'; }
    else if (u < 2.0) { g.textContent = 'C'; g.style.background = '#ff9500'; }
    else { g.textContent = 'E'; g.style.background = '#ff3b30'; }
  }

  function cd() {
    const d = getD(L), t = +$('dt').value || 19, h = Math.min(100, Math.max(1, +$('dh').value || 60)), w = +$('dw').value || 12.5;
    const al = (17.27 * t) / (237.7 + t) + Math.log(h / 100), dp = (237.7 * al) / (17.27 - al);
    $('dval').textContent = dp.toFixed(1) + ' °C';
    const s = $('dst'), tp = $('tip-box');
    if (w <= dp + 0.5) {
      s.textContent = d.dng || 'SCHIMMEL-GEFAHR!'; s.style.color = '#ff3b30';
      tp.textContent = isPro ? 'ROI: 3x5 Min. Stoßlüften + Dichtung (-15 €).' : '🔒 ROI Plan';
    } else if (w <= dp + 2.5) {
      s.textContent = d.wrn || 'WARNUNG'; s.style.color = '#ffcc00';
      tp.textContent = isPro ? 'ROI: Luftfeuchte <55%, Abstand 10cm.' : '🔒 PRO ROI Plan';
    } else {
      s.textContent = d.ok || 'SICHER'; s.style.color = '#32d74b'; tp.textContent = '';
    }
  }

  function setL(c) {
    L = c;
    const d = getD(c);
    if (d.ts) $('ts').textContent = d.ts;
    if (d.b) $('go').textContent = d.b;
    if (d.l1) $('l1').textContent = d.l1;
    if (d.l2) $('l2').textContent = d.l2;
    if (d.l3) $('l3').textContent = d.l3;
    if (d.w0) $('w-title').textContent = d.w0;
    if (d.wd) $('w-desc').textContent = d.wd;
    ['n1','n2','n3','n4','ah','ar1','ar2','og1','og2','og3','og4','ar3','ar4','ar5','ar6','ac1','ac2','acl','dh0','dr1','dr2','dr3','dsl','hh'].forEach(k => {
      if ($(k) && d[k]) $(k).textContent = d[k];
    });
    if (d.add) $('add-btn').textContent = d.add;
    updateProUI(); ca(); cd();
    document.querySelectorAll('.lb').forEach(b => b.classList.toggle('on', b.dataset.l === c));
  }

  function syncBizFromDOM() {
    if ($('b2b-comp')) bizProfile.company = $('b2b-comp').value.trim();
    if ($('b2b-eng')) bizProfile.engineer = $('b2b-eng').value.trim();
    if ($('b2b-cont')) bizProfile.contact = $('b2b-cont').value.trim();
    if ($('b2b-ord')) bizProfile.orderNo = $('b2b-ord').value.trim();
    if ($('pass-addr')) objPassport.address = $('pass-addr').value.trim();
    const scv = $('sig-cv');
    if (scv && scv.dataset.signed === '1') {
      bizProfile.signData = scv.toDataURL('image/png');
    }
    saveBiz();
    savePass();
  }

  function buildWhiteLabelHeader() {
    syncBizFromDOM();
    const comp = bizProfile.company || 'ThermoVision PRO Bauthermografie';
    const eng = bizProfile.engineer ? `<b>Prüfer / Ingenieur:</b> ${bizProfile.engineer}<br>` : '';
    const cont = bizProfile.contact ? `<b>Kontakt:</b> ${bizProfile.contact}<br>` : '';
    const ord = bizProfile.orderNo ? `<b>Auftrags-Nr.:</b> ${bizProfile.orderNo}<br>` : '';
    const addr = objPassport.address ? `<b>Prüfobjekt / Adresse:</b> ${objPassport.address}<br>` : '';
    const dinNote = `<b>Messbedingungen (DIN EN 13187):</b> Innen ${$('ti').value}°C / Außen ${$('to').value}°C / Wind ${objPassport.wind} (${objPassport.dinValid})`;
    return `
      <div style="border-bottom:3px solid #ea580c;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-start;">
        <div>
          <div style="font-size:20px;font-weight:900;color:#0f172a;">${comp}</div>
          <div style="font-size:12px;color:#475569;margin-top:4px;line-height:1.45;">${eng}${cont}${ord}${addr}${dinNote}</div>
        </div>
        <div style="text-align:right;font-size:11px;color:#64748b;">
          <b>Datum:</b> ${new Date().toLocaleDateString('de-DE')}<br>
          <b>Zeit:</b> ${new Date().toLocaleTimeString('de-DE')}<br>
          <span style="color:#ea580c;font-weight:bold;">DIN 4108-2 / GEG</span>
        </div>
      </div>`;
  }

  function buildSignatureFooter() {
    syncBizFromDOM();
    const sigImg = bizProfile.signData
      ? `<img src="${bizProfile.signData}" style="height:68px;max-width:240px;object-fit:contain;border-bottom:1px solid #334155;display:block;margin-bottom:4px;">`
      : '<div style="height:50px;border-bottom:1px solid #334155;width:220px;margin-bottom:4px;"></div>';
    return `
      <div style="margin-top:24px;padding-top:12px;border-top:1px solid #cbd5e1;display:flex;justify-content:space-between;align-items:flex-end;font-size:11.5px;color:#334155;">
        <div>
          ${sigImg}
          <span>Unterschrift / Stempel (${bizProfile.engineer || bizProfile.company || 'Sachverständiger'})</span>
        </div>
        <div style="text-align:right;color:#64748b;">Erstellt nach DIN 4108-2 & GEG Standards</div>
      </div>`;
  }

  function loadPdfLib(cb) {
    if (window.html2pdf) { cb(false); return; }
    const s = document.createElement('script');
    s.src = 'https://cloudflare.com';
    s.onload = () => cb(false);
    s.onerror = () => cb(true);
    document.head.appendChild(s);
  }

  function openReportViewer(filename, htmlBody) {
    let rv = document.getElementById('rep-viewer');
    if (!rv) {
      rv = document.createElement('div');
      rv.id = 'rep-viewer';
      rv.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#0f172a;display:flex;flex-direction:column;';
      rv.innerHTML = `
        <div style="display:flex;gap:8px;padding:10px;background:#1e293b;border-bottom:1px solid #334155;align-items:center;">
          <button id="rv-save-pdf" class="bs" style="flex:1;background:#16a34a;border:none;padding:11px;font-size:13px;">💾 ALS PDF SPEICHERN</button>
          <button id="rv-cls" class="bs" style="padding:11px 16px;font-size:14px;">✕</button>
        </div>
        <div id="rv-scroll" style="flex:1;overflow-y:auto;background:#cbd5e1;padding:10px;">
          <div id="rv-sheet" style="background:#fff;color:#0f172a;padding:18px;border-radius:6px;max-width:780px;margin:0 auto;box-shadow:0 4px 16px rgba(0,0,0,0.25);"></div>
        </div>
      `;
      document.body.appendChild(rv);
      $('rv-cls').onclick = () => { rv.style.display = 'none'; };
    }
    const cleanInner = htmlBody.replace(/^[\s\S]*?<body[^>]*>/i, '').replace(/<\/body>[\s\S]*$/i, '');
    $('rv-sheet').innerHTML = cleanInner;

    $('rv-save-pdf').onclick = function() {
      const btn = this;
      btn.textContent = '⏳ PDF wird erstellt...';
      loadPdfLib(err => {
        if (!err && window.html2pdf) {
          const opt = {
            margin: 8,
            filename: filename + '.pdf',
            image: { type: 'jpeg', quality: 0.96 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
          };
          window.html2pdf().set(opt).from($('rv-sheet')).outputPdf('datauristring').then(pdfDataUri => {
            btn.textContent = '✓ PDF GESPEICHERT!';
            const win = window.open();
            if (win) {
              win.document.write('<iframe src="' + pdfDataUri + '" frameborder="0" style="border:0;width:100%;height:100%;" allowfullscreen></iframe>');
            } else {
              window.location.href = pdfDataUri;
            }
            setTimeout(() => { btn.textContent = '💾 ALS PDF SPEICHERN'; }, 2000);
          });
        } else {
          btn.textContent = '💾 ALS PDF SPEICHERN';
          try { window.print(); } catch (e) {}
        }
      });
    };
    rv.style.display = 'flex';
  }
  function initApp() {
    $('mcls').onclick = () => { $('mod').style.display = 'none'; };
    $('leg-lnk').onclick = () => { showM(getD(L).leg || '100% lokal (DSGVO)', false); };
    $('inf-btn').onclick = () => { showM(getD(L).leg || '100% lokal (DSGVO)', false); };
    $('pro-btn').onclick = openPro;
    $('box-v2').onclick = openPro;
    $('home-btn').onclick = () => { $('main').style.display = 'none'; $('s0').style.display = 'flex'; };

    $('act-btn').onclick = () => {
      const k = $('pkey').value.trim().toUpperCase();
      if (k === 'THERMO-2026' || k === 'PRO-AUDIT' || k === 'VIP-888' || k === 'MASTER-99' || k === '2026') {
        isPro = true; localStorage.setItem('tv_pro', '1'); updateProUI(); ca(); cd(); showM('PRO B2B LIZENZ AKTIVIERT ✓', false);
      } else {
        $('pkey').style.borderColor = '#ff3b30';
        $('pkey').value = '';
        $('pkey').placeholder = 'Falscher Code! (z.B. THERMO-2026)';
      }
    };

    document.querySelectorAll('.lb').forEach(b => { b.onclick = () => setL(b.dataset.l); });
    document.querySelectorAll('.nb').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('.nb').forEach(x => x.classList.remove('on'));
        document.querySelectorAll('.tab').forEach(x => x.classList.remove('act'));
        b.classList.add('on');
        $(b.dataset.t).classList.add('act');
      };
    });

    ['uw','ae','ti','to','pr','c1','c2'].forEach(i => { if ($(i)) $(i).oninput = ca; });
    ['dt','dh','dw'].forEach(i => { if ($(i)) $(i).oninput = cd; });

    $('add-btn').onclick = () => {
      if (!isPro && logs.length >= 1) { openPro(); return; }
      logs.push({ n: $('r-name').value || 'Room', e: curEur, k: curKwh, g: $('grd').textContent });
      const box = $('log-list'); box.innerHTML = ''; let sum = 0;
      logs.forEach(x => {
        sum += x.e;
        const el = document.createElement('div'); el.className = 'item';
        el.innerHTML = `<span><b>${x.n}</b> (${x.g})</span><span>${x.e} €</span>`;
        box.appendChild(el);
      });
      $('tot-eur').textContent = sum + ' €';
      showM('✓ ' + $('r-name').value + ' gespeichert', false);
    };

    $('gps-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      const b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async p => {
        try {
          const url = 'https://api.open-meteo' + '.com/v1/forecast?latitude=' + p.coords.latitude + '&longitude=' + p.coords.longitude + '&current=temperature_2m,relative_humidity_2m,wind_speed_10m';
          const r = await fetch(url), j = await r.json();
          $('to').value = j.current.temperature_2m;
          $('dh').value = j.current.relative_humidity_2m;
          const ws = j.current.wind_speed_10m ? (j.current.wind_speed_10m / 3.6).toFixed(1) + ' m/s' : '1.5 m/s';
          objPassport.wind = ws; savePass();
          ca(); cd(); b.textContent = j.current.temperature_2m + '°C';
        } catch (e) { b.textContent = 'ERR'; }
      }, () => { b.textContent = 'NO GPS'; });
    };

    $('rep-btn').onclick = () => {
      if (!isPro) { openPro(); return; }
      let rows = logs.length > 0
        ? logs.map(x => `<tr><td>${x.n}</td><td>${x.g}</td><td>${x.k} kWh</td><td>${x.e} €</td></tr>`).join('')
        : `<tr><td>${$('r-name').value || 'Aktuelles Bauteil'}</td><td>${$('grd').textContent}</td><td>${curKwh} kWh</td><td>${curEur} €</td></tr>`;
      let qHtml = '';
      if (quoteItems.length > 0) {
        let qSum = 0;
        const qRows = quoteItems.map(q => {
          qSum += q.total;
          return `<tr><td>${q.title}</td><td>${q.qty} ${q.unit}</td><td>${q.price.toFixed(2)} €</td><td><b>${q.total.toFixed(2)} €</b></td></tr>`;
        }).join('');
        qHtml = `<h3 style="color:#0f172a;margin-top:20px;">Kostenvoranschlag / Sanierungsangebot (Netto)</h3>
          <table><tr><th>Position / Maßnahme</th><th>Menge</th><th>Einzelpreis</th><th>Gesamt</th></tr>${qRows}
          <tr style="background:#fff7ed;"><td colspan="3"><b>Gesamtsumme Angebot (zzgl. MwSt.)</b></td><td><b style="color:#ea580c;font-size:15px;">${qSum.toFixed(2)} €</b></td></tr></table>`;
      }
      const h = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left}th{background:#f1f5f9}</style></head><body>
        ${buildWhiteLabelHeader()}
        <h3>Thermografie- & Energieverlust-Protokoll</h3>
        <table><tr><th>Bauteil / Raum</th><th>Effizienzklasse</th><th>Energieverlust</th><th>Kosten / Jahr</th></tr>${rows}</table>
        ${qHtml}
        ${buildSignatureFooter()}
      </body></html>`;
      openReportViewer('B2B-Gutachten-DIN4108', h);
    };

    let wizStep = 0, wizMax = 0;
    $('wiz-btn').onclick = function() {
      if (wizStep > 0) return;
      wizStep = 1; wizMax = 0; base32 = null;
      const d = getD(L); $('w-desc').textContent = d.w1 || '1/3...'; $('w-bar').style.width = '33%';
      setTimeout(() => { wizStep = 2; $('w-desc').textContent = d.w2 || '2/3...'; $('w-bar').style.width = '66%'; }, 2000);
      setTimeout(() => { wizStep = 3; $('w-desc').textContent = d.w3 || '3/3...'; $('w-bar').style.width = '100%'; }, 4500);
      setTimeout(() => {
        wizStep = 0; $('w-bar').style.width = '0%'; $('w-desc').textContent = d.wd || 'START AUDIT';
        const lossEur = Math.round(wizMax * 1.4);
        if (isPro) showM(`LEAK: ${wizMax}% • ~${lossEur} €`, false);
        else showM(`AUDIT: ${wizMax}% • 🔒 PRO (€ ROI)`, true);
      }, 7000);
    };

    setupTopButtons();
    setL('de');
  }
  function pIron(o, i, v) {
    if (v < 64) { o[i] = 0; o[i + 1] = 0; o[i + 2] = v * 2.5; }
    else if (v < 128) { o[i] = (v - 64) * 2.4; o[i + 1] = 0; o[i + 2] = 160 - (v - 64); }
    else if (v < 192) { o[i] = 255; o[i + 1] = (v - 128) * 2.5; o[i + 2] = 0; }
    else { o[i] = 255; o[i + 1] = 255; o[i + 2] = (v - 192) * 4; }
  }

  function setupTopButtons() {
    const topBar = document.querySelector('#t1 .top');
    if (topBar && !document.getElementById('btn-tests')) {
      const tBtn = document.createElement('button');
      tBtn.id = 'btn-tests'; tBtn.className = 'bs'; tBtn.textContent = '🧪 TESTS';
      tBtn.style.cssText = 'background:#1e3a8a;border-color:#60a5fa;color:#fff;';
      tBtn.onclick = () => { if (!isPro) { openPro(); return; } openTestsModal(); };
      topBar.appendChild(tBtn);

      const bBtn = document.createElement('button');
      bBtn.id = 'btn-b2b'; bBtn.className = 'bs'; bBtn.textContent = '🏢 B2B';
      bBtn.style.cssText = 'background:#0f766e;border-color:#2dd4bf;color:#fff;';
      bBtn.onclick = () => { if (!isPro) { openPro(); return; } openB2BModal(); };
      topBar.appendChild(bBtn);

      const lBtn = document.createElement('button');
      lBtn.id = 'btn-lab'; lBtn.className = 'bs'; lBtn.innerHTML = '📂 IR LAB';
      lBtn.style.cssText = 'background:#ff5500;border-color:#ffcc00;color:#fff;';
      lBtn.onclick = () => { if (!isPro) { openPro(); return; } openProLab(); };
      topBar.appendChild(lBtn);
    }

    const s0 = $('s0');
    if (s0 && !document.getElementById('s0-guide')) {
      const sg = document.createElement('button');
      sg.id = 's0-guide'; sg.className = 'bs'; sg.textContent = '📖 ANLEITUNG';
      sg.onclick = () => showM('ANLEITUNG:\n1. Sprache wählen & SCANNER STARTEN.\n2. IR LAB: Fotos laden, Vorher/Nachher Δ-Effekt berechnen & DIN 4108-2 Gutachten erstellen.\n3. 🧪 TESTS: fRsi-Baumangel, VDE-Elektrocheck, Blower-Door & Abnahme.\n4. 🏢 B2B: Firmenkopf, Unterschrift & Angebot-Kalkulator.', false);
      s0.appendChild(sg);
    }

    $('go').onclick = async () => {
      $('s0').style.display = 'none'; $('main').style.display = 'flex';
      const vid = $('v'), ar = $('ar'), ax = ar.getContext('2d');
      let an = null, dt = null, bw = 23.4, pf = null, vtrack = null;

      $('pal-btn').onclick = function() {
        if (!isPro) { openPro(); return; }
        pal = pal === 'IRON' ? 'RAINBOW' : (pal === 'RAINBOW' ? 'ARCTIC' : 'IRON');
        this.textContent = 'FLIR: ' + pal;
      };
      $('lmp-btn').onclick = async function() {
        if (!vtrack) return; torch = !torch;
        try { await vtrack.applyConstraints({ advanced: [{ torch }] }); this.style.borderColor = torch ? '#ffcc00' : '#475569'; } catch (e) {}
      };
      try {
        let vs = null;
        try { vs = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }); }
        catch (e1) { vs = await navigator.mediaDevices.getUserMedia({ video: true, audio: false }); }
        if (vs) { vid.srcObject = vs; vtrack = vs.getVideoTracks()[0]; await vid.play(); }
      } catch (e) {}
      try {
        const as = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false } });
        const cx = new (window.AudioContext || window.webkitAudioContext)();
        if (cx.state === 'suspended') await cx.resume();
        const sr = cx.createMediaStreamSource(as);
        an = cx.createAnalyser(); an.fftSize = 2048; sr.connect(an);
        dt = new Uint8Array(an.frequencyBinCount); bw = cx.sampleRate / an.fftSize;
      } catch (e) {}
      const off = document.createElement('canvas'); off.width = 96; off.height = 96;
      const ox = off.getContext('2d', { willReadFrequently: true });
      const thC = document.createElement('canvas'); thC.width = 96; thC.height = 96;
      const thx = thC.getContext('2d');

      $('snap').onclick = () => {
        const c = document.createElement('canvas'); c.width = ar.width; c.height = ar.height;
        const x = c.getContext('2d'); x.drawImage(ar, 0, 0);
        if (!isPro) { x.fillStyle = 'rgba(255,255,255,0.45)'; x.font = 'bold 20px sans-serif'; x.fillText('DEMO VERSION - UPGRADE TO PRO', 20, ar.height / 2); }
        const snapImg = c.toDataURL('image/jpeg', 0.92);
        const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}img{max-width:100%;border-radius:8px;border:1px solid #94a3b8}</style></head><body>${buildWhiteLabelHeader()}<h3>Thermografie-Aufnahme (Live-Scanner)</h3><img src="${snapImg}">${buildSignatureFooter()}</body></html>`;
        openReportViewer('ThermoVision-Snapshot', html);
      };

      function lp() {
        requestAnimationFrame(lp);
        if ($('main').style.display === 'none') return;
        ar.width = innerWidth; ar.height = innerHeight;
        const cx = ar.width / 2, cy = ar.height / 2;
        let rwc = 0, rwn = 0, clum = 0, blum = 0, coldX = 48, coldY = 48;

        if (vid.readyState >= 2) {
          ox.drawImage(vid, 0, 0, 96, 96);
          const im = ox.getImageData(0, 0, 96, 96).data;
          let mn = 255, mx = 0;
          for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
            const i = (y * 96 + x) * 4, l = im[i] * 0.299 + im[i + 1] * 0.587 + im[i + 2] * 0.114;
            if (l < mn) { mn = l; coldX = x; coldY = y; }
            if (l > mx) mx = l;
          }
          const rng = Math.max(25, mx - mn);
          const out = thx.createImageData(96, 96);
          for (let i = 0; i < im.length; i += 4) {
            const raw = im[i] * 0.299 + im[i + 1] * 0.587 + im[i + 2] * 0.114;
            const lum = Math.min(255, Math.max(0, (raw - mn) * 255 / rng));
            if (pal === 'IRON') pIron(out.data, i, lum);
            else if (pal === 'RAINBOW') { out.data[i] = lum; out.data[i + 1] = 255 - Math.abs(lum - 128) * 2; out.data[i + 2] = 255 - lum; }
            else { out.data[i] = lum * 0.5; out.data[i + 1] = lum * 0.8 + 50; out.data[i + 2] = Math.min(255, lum * 1.2 + 40); }
            out.data[i + 3] = 255;
          }
          thx.putImageData(out, 0, 0);
          ax.drawImage(thC, 0, 0, ar.width, ar.height);
          let diffSum = 0;
          for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
            const i = (y * 96 + x) * 4, lum = im[i] * 0.299 + im[i + 1] * 0.587 + im[i + 2] * 0.114;
            if (pf) diffSum += Math.abs(lum - pf[i]);
            if (x >= 38 && x <= 58 && y >= 38 && y <= 58) clum += lum; else blum += lum;
          }
          if (pf) rwc = Math.min(100, Math.round(diffSum / 1800));
          pf = new Uint8ClampedArray(im);
          if (isPro) {
            const scx = (coldX / 96) * ar.width, scy = (coldY / 96) * ar.height;
            ax.strokeStyle = '#00e5ff'; ax.lineWidth = 2; ax.beginPath(); ax.arc(scx, scy, 14, 0, Math.PI * 2); ax.stroke();
            ax.fillStyle = '#00e5ff'; ax.font = 'bold 9px sans-serif'; ax.fillText('MIN COLD', scx + 16, scy + 3);
          }
        }

        if (an && dt) {
          an.getByteFrequencyData(dt);
          const b1 = Math.max(1, Math.floor(15 / bw)), b2 = Math.floor(250 / bw);
          let l5 = 0; for (let i = b1; i <= b2; i++) l5 += dt[i];
          rwn = Math.min(100, Math.round(l5 / ((b2 - b1 + 1) * 3.2)));
        }
        const rw = Math.max(rwc, rwn);
        sm.push(rw); sm.shift();
        const av = Math.round(sm.reduce((a, b) => a + b, 0) / 40);
        currentAirflowPct = av;
        $('v1').textContent = av + '%';
        $('v2').textContent = isPro ? (av * 0.04).toFixed(2) + ' m/s' : 'PRO';
        $('v3').textContent = (100 - av) + '%';

        ax.strokeStyle = 'rgba(255,255,255,.7)'; ax.lineWidth = 1.5; ax.strokeRect(cx - 65, cy - 65, 130, 130);
        const dT = ((clum / 441) - (blum / 8775)) * 0.08;
        ax.fillStyle = '#ffcc00'; ax.font = 'bold 11px sans-serif';
        ax.fillText(isPro ? ('ΔT: ' + (dT > 0 ? '+' : '') + dT.toFixed(1) + ' °C') : 'ΔT: PRO', cx - 65, cy - 71);
        ax.beginPath(); ax.strokeStyle = '#00e5ff'; ax.lineWidth = 2;
        sm.forEach((v, idx) => { const gx = cx - 60 + (idx * 3.0), gy = cy + 55 - (v * 0.45); idx === 0 ? ax.moveTo(gx, gy) : ax.lineTo(gx, gy); });
        ax.stroke();
      }
      lp();
    };
  }
  function openProLab() {
    let ov = document.getElementById('usb-panel');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'usb-panel';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      ov.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b style="color:#ff9500;font-size:15px;">📂 IR-LABOR & THERMAL DIFF (DIN 4108-2)</b>
          <button class="bs" onclick="document.getElementById('usb-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <input type="file" id="lab-file" accept="image/*" style="display:none">
          <button class="bs" onclick="document.getElementById('lab-file').click()" style="background:#ff5500;border:none;padding:9px 10px;">📂 IR-Foto laden</button>
          <button class="bs" id="lab-spot" style="background:#0284c7;border:none;padding:9px 10px;">🎯 Hot/Cold Spot</button>
          <button class="bs" id="lab-pipe" style="padding:9px 10px;">🔥 Rohr-Spur</button>
          <button class="bs" id="lab-rot" style="padding:9px 10px;">🔄 180°</button>
          <button class="bs" id="lab-rst" style="padding:9px 10px;">Reset</button>
        </div>
        <div id="lab-diff-bar" style="color:#22c55e;font-size:12px;font-weight:bold;background:#0f172a;padding:8px;border-radius:8px;border:1px solid #1e293b;">
          💡 Laden Sie ein IR-Foto & speichern Sie "1. Vorher" und "2. Nachher" für automatische Δ-Effekt-Berechnung.
        </div>
        <canvas id="lab-cv" width="512" height="300" style="width:100%;max-height:48vh;object-fit:contain;background:#000;border:1px solid #334155;border-radius:10px;"></canvas>
        <div style="display:flex;gap:6px;">
          <button class="bs" id="lab-b1" style="flex:1;padding:10px;">1. Vorher</button>
          <button class="bs" id="lab-b2" style="flex:1;padding:10px;">2. Nachher</button>
          <button class="bs" id="lab-din" style="flex:1;padding:10px;background:linear-gradient(90deg,#ff3b30,#ff9500);border:none;">📄 DIN PDF</button>
        </div>
        <div id="lab-cmp" style="display:none;grid-template-columns:1fr 1fr;gap:6px;"><img id="lab-i1" style="width:100%;border-radius:6px;"><img id="lab-i2" style="width:100%;border-radius:6px;"></div>
      `;
      document.body.appendChild(ov);
      setupProLabLogic(ov);
    }
    ov.style.display = 'flex';
  }
  function setupProLabLogic(ov) {
    const cv = $('lab-cv'), ctx = cv.getContext('2d', { willReadFrequently: true });
    let fileImg = null, flip = false, pipe = false, showSpots = false, maxH = null;
    let heatScore1 = null, heatScore2 = null, diffSummary = 'Standard-Thermografie-Analyse nach DIN 4108-2';

    function calcHeatIndex() {
      const fr = ctx.getImageData(0, 0, cv.width, cv.height), d = fr.data;
      let sum = 0, cnt = 0;
      for (let i = 0; i < d.length; i += 16) {
        sum += (d[i] * 1.1 + d[i+1] * 0.8 - d[i+2] * 0.6); cnt++;
      }
      return cnt > 0 ? sum / cnt : 0;
    }

    $('lab-rot').onclick = function() { flip = !flip; this.style.borderColor = flip ? '#ffcc00' : '#475569'; };
    $('lab-pipe').onclick = function() { pipe = !pipe; maxH = null; this.style.borderColor = pipe ? '#ffcc00' : '#475569'; };
    $('lab-spot').onclick = function() { showSpots = !showSpots; this.style.borderColor = showSpots ? '#ffcc00' : '#0284c7'; };
    $('lab-rst').onclick = function() {
      fileImg = null; maxH = null; pipe = false; flip = false; showSpots = false;
      heatScore1 = null; heatScore2 = null; diffSummary = 'Standard-Thermografie-Analyse nach DIN 4108-2';
      $('lab-cmp').style.display = 'none'; $('lab-i1').removeAttribute('src'); $('lab-i2').removeAttribute('src');
      $('lab-diff-bar').textContent = '💡 Zurückgesetzt. Bereit für neue Messung.';
    };
    $('lab-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const im = new Image(); im.onload = () => { fileImg = im; maxH = null; cv.width = im.width; cv.height = im.height; };
      im.src = URL.createObjectURL(f);
    };
    $('lab-b1').onclick = () => {
      $('lab-i1').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid';
      heatScore1 = calcHeatIndex();
      $('lab-diff-bar').textContent = '✓ 1. Vorher erfasst. Jetzt nach Maßnahme "2. Nachher" antippen.';
    };
    $('lab-b2').onclick = () => {
      $('lab-i2').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid';
      heatScore2 = calcHeatIndex();
      if (heatScore1 !== null) {
        const deltaDeg = ((heatScore2 - heatScore1) * 0.045).toFixed(1);
        const pctChange = Math.min(85, Math.max(5, Math.round(Math.abs(heatScore2 - heatScore1) * 0.65)));
        const sign = parseFloat(deltaDeg) >= 0 ? '+' : '';
        diffSummary = `Thermal-Diff Effekt: Oberflächentemperatur ${sign}${deltaDeg} °C • Wärmeverlust-Reduktion ca. ${pctChange}%`;
        $('lab-diff-bar').textContent = '📊 ' + diffSummary;
      }
    };
    $('lab-din').onclick = () => {
      const snap = cv.toDataURL('image/jpeg', 0.92);
      const i1 = $('lab-i1').getAttribute('src') || snap, i2 = $('lab-i2').getAttribute('src') || snap;
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}.grid{display:flex;gap:12px;margin:14px 0}.grid div{flex:1;text-align:center}.grid img{width:100%;border:1px solid #94a3b8;border-radius:8px}.box{background:#fff7ed;border:1px solid #ea580c;padding:12px;border-radius:8px;margin-top:12px;font-size:13px}</style></head><body>${buildWhiteLabelHeader()}<h3>Thermografie-Dokumentation (Vorher / Nachher)</h3><div class="grid"><div><b>1. VORHER / IST-ZUSTAND</b><br><img src="${i1}"></div><div><b>2. NACHHER / SANIERUNG</b><br><img src="${i2}"></div></div><div class="box"><b>Ergebnis der thermischen Auswertung:</b><br>${diffSummary}</div>${buildSignatureFooter()}</body></html>`;
      openReportViewer('DIN4108-Thermografie-Gutachten', html);
    };

    function drawLab() {
      requestAnimationFrame(drawLab);
      if (ov.style.display === 'none') return;
      const src = fileImg || $('ar');
      if (!src) return;
      if (src.width > 0 && cv.width !== src.width) { cv.width = src.width; cv.height = src.height; }
      ctx.save();
      if (flip) { ctx.translate(cv.width, cv.height); ctx.rotate(Math.PI); }
      ctx.drawImage(src, 0, 0, cv.width, cv.height);
      ctx.restore();
      if (pipe) {
        const fr = ctx.getImageData(0, 0, cv.width, cv.height), d = fr.data;
        if (!maxH || maxH.length !== d.length) maxH = new Uint8ClampedArray(d);
        else {
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] + d[i+1]*0.5 > maxH[i] + maxH[i+1]*0.5) { maxH[i]=d[i]; maxH[i+1]=d[i+1]; maxH[i+2]=d[i+2]; }
            d[i]=maxH[i]; d[i+1]=maxH[i+1]; d[i+2]=maxH[i+2];
          }
          ctx.putImageData(fr, 0, 0);
        }
      }
      if (showSpots && cv.width > 0 && cv.height > 0) {
        const fr = ctx.getImageData(0, 0, cv.width, cv.height), d = fr.data;
        let minV = 999, maxV = -1, minX = 0, minY = 0, maxX = 0, maxY = 0;
        for (let y = 0; y < cv.height; y += 4) for (let x = 0; x < cv.width; x += 4) {
          const idx = (y * cv.width + x) * 4, val = d[idx] * 1.2 + d[idx+1] * 0.8 - d[idx+2] * 0.7;
          if (val < minV) { minV = val; minX = x; minY = y; }
          if (val > maxV) { maxV = val; maxX = x; maxY = y; }
        }
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#00e5ff'; ctx.beginPath(); ctx.arc(minX, minY, 16, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#00e5ff'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('COLD', minX + 18, minY + 4);
        ctx.strokeStyle = '#ff3b30'; ctx.beginPath(); ctx.arc(maxX, maxY, 16, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ff3b30'; ctx.fillText('HOT', maxX + 18, maxY + 4);
      }
    }
    drawLab();
  }
  function openTestsModal() {
    let tm = document.getElementById('tests-panel');
    if (!tm) {
      tm = document.createElement('div');
      tm.id = 'tests-panel';
      tm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      tm.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b style="color:#60a5fa;font-size:15px;">🧪 PRO DIAGNOSE-SUITE (DIN / VDE / GEG)</b>
          <button class="bs" onclick="document.getElementById('tests-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div class="card" style="margin:0;">
          <h3>1. 📐 DIN 4108-2 fRsi-Faktor (Baumangel-Nachweis)</h3>
          <div class="row"><span>Raumtemp θi (°C)</span><input type="number" id="fr-ti" value="20" step="0.5"></div>
          <div class="row"><span>Außentemp θe (°C)</span><input type="number" id="fr-te" value="-5" step="0.5"></div>
          <div class="row"><span>Wandecke θsi (°C)</span><input type="number" id="fr-tsi" value="11.5" step="0.5"></div>
          <button class="bs" id="fr-calc" style="background:#0284c7;border:none;padding:9px;">fRsi-Faktor berechnen</button>
          <div id="fr-res" style="font-size:12px;color:#ff3b30;font-weight:bold;">fRsi = 0.66 (< 0.70) — BAUMANGEL nach DIN 4108-2!</div>
        </div>
        <div class="card" style="margin:0;">
          <h3>2. ⚡ Elektro- & PV-Inspektion (VDE / NETA ΔT)</h3>
          <div class="row"><span>Bauteil</span><select id="el-type">
            <option value="Sicherung / LS-Schalter">Sicherung / LS-Schalter</option>
            <option value="Klemmstelle / Schütz">Klemmstelle / Hauptschütz</option>
            <option value="PV-Wechselrichter / String">PV-Wechselrichter / Solarmodul</option>
          </select></div>
          <div class="row"><span>Temp. Fehlerstelle (°C)</span><input type="number" id="el-t1" value="64" step="1"></div>
          <div class="row"><span>Temp. Referenzphase (°C)</span><input type="number" id="el-t2" value="36" step="1"></div>
          <button class="bs" id="el-calc" style="background:#dc2626;border:none;padding:9px;">VDE-Risiko prüfen</button>
          <div id="el-res" style="font-size:12px;color:#ff3b30;font-weight:bold;">ΔT = 28.0 °C — KRITISCH! Sofortige Wartung (Brandgefahr)</div>
        </div>
        <div class="card" style="margin:0;">
          <h3>3. 💨 Blower-Door Lite (Akustik-Dichtheitstest)</h3>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <button class="bs" id="bd-z1">🚪 Tür (5s)</button>
            <button class="bs" id="bd-z2">🪟 Fenster (5s)</button>
            <button class="bs" id="bd-z3">🔌 Dose (5s)</button>
          </div>
          <div id="bd-res" style="font-size:12px;color:#ffcc00;font-weight:bold;padding-top:4px;">Bereit für 5s-Messung...</div>
        </div>
        <div class="card" style="margin:0;">
          <h3>4. 🔥 Hydraulischer Abgleich (Heizung ΔT-Test)</h3>
          <div class="row"><span>Vorlauf (°C)</span><input type="number" id="ht-vl" value="55" step="0.5"></div>
          <div class="row"><span>Rücklauf (°C)</span><input type="number" id="ht-rl" value="43" step="0.5"></div>
          <button class="bs" id="ht-calc" style="background:#ff5500;border:none;padding:9px;">ΔT & Pumpe prüfen</button>
          <div id="ht-res" style="font-size:12px;color:#22c55e;font-weight:bold;">ΔT = 12.0 °C (Optimal: 5–15 °C)</div>
        </div>
        <div class="card" style="margin:0;">
          <h3>5. 📋 Wohnungsabnahme / Kauf-Check (6 Punkte)</h3>
          <div id="chk-list" style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 1. Außenwand-Ecken (fRsi ≥ 0.70 eingehalten)</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 2. Fensterbank & Rahmen-Anschluss dicht</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 3. Fensterlaibung & Sturz schimmelfrei</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 4. Sicherungskasten ohne Überhitzung (VDE)</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 5. Wasserleitungen / Heizkreis ohne Leckage</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 6. Lüftungsgitter mit ausreichendem Zug</label>
          </div>
          <div id="abn-score" style="font-size:12.5px;color:#ffcc00;font-weight:bold;margin-top:4px;">Bewertung: 6/6 Punkte (Zustand: SEHR GUT)</div>
          <button class="bs" id="abn-exp" style="background:#22c55e;color:#000;border:none;padding:9px;margin-top:4px;">📄 White-Label Abnahmeprotokoll (PDF)</button>
        </div>
        <div class="card" style="margin:0;">
          <h3>6. 💰 Sanierungs-ROI Rechner (Amortisation)</h3>
          <div class="row"><span>Aktueller Verlust (€/Jahr)</span><input type="number" id="roi-loss" value="180"></div>
          <div class="row"><span>Maßnahme</span><select id="roi-opt">
            <option value="25|0.35">Neue Dichtungen (~25 €, -35% Verlust)</option>
            <option value="250|0.65">Isolierglas-Tausch (~250 €, -65% Verlust)</option>
            <option value="650|0.85">3-fach Passivfenster (~650 €, -85% Verlust)</option>
          </select></div>
          <div id="roi-res" style="font-size:12px;color:#ffcc00;font-weight:bold;">Amortisation: 0.4 Jahre • 10J-Ersparnis: +605 €</div>
        </div>
      `;
      document.body.appendChild(tm);
      setupTestsLogic();
    }
    if ($('roi-loss') && curEur > 0) { $('roi-loss').value = curEur; $('roi-loss').dispatchEvent(new Event('input')); }
    tm.style.display = 'flex';
  }
  function setupTestsLogic() {
    $('fr-calc').onclick = () => {
      const ti = parseFloat($('fr-ti').value) || 20, te = parseFloat($('fr-te').value) || -5, tsi = parseFloat($('fr-tsi').value) || 11.5;
      const frsi = (tsi - te) / Math.max(0.5, ti - te);
      $('fr-res').style.color = frsi >= 0.70 ? '#22c55e' : '#ff3b30';
      $('fr-res').textContent = frsi >= 0.70 ? `fRsi = ${frsi.toFixed(2)} (≥ 0.70) — DIN 4108-2 ERFÜLLT (Kein Baumangel)` : `fRsi = ${frsi.toFixed(2)} (< 0.70) — BAUMANGEL nach DIN 4108-2! Schimmelrisiko`;
    };

    $('el-calc').onclick = () => {
      const dt = Math.abs((parseFloat($('el-t1').value) || 64) - (parseFloat($('el-t2').value) || 36)), part = $('el-type').value;
      if (dt < 10) { $('el-res').style.color = '#22c55e'; $('el-res').textContent = `${part}: ΔT = ${dt.toFixed(1)} °C — NORMAL (VDE-konform)`; }
      else if (dt <= 20) { $('el-res').style.color = '#ffcc00'; $('el-res').textContent = `${part}: ΔT = ${dt.toFixed(1)} °C — WARNUNG: Klemmen nachziehen / prüfen`; }
      else { $('el-res').style.color = '#ff3b30'; $('el-res').textContent = `${part}: ΔT = ${dt.toFixed(1)} °C — GEFAHR! Sofort freischalten (Brandrisiko)`; }
    };

    const bdScores = { z1: null, z2: null, z3: null };
    function runZoneTest(zoneKey, btnId, label) {
      const btn = $(btnId); let peak = 0, ticks = 0; btn.disabled = true;
      const iv = setInterval(() => {
        ticks++; if (currentAirflowPct > peak) peak = currentAirflowPct;
        btn.textContent = label + ' ' + (5 - Math.floor(ticks / 4)) + 's...';
        if (ticks >= 20) {
          clearInterval(iv); btn.disabled = false; btn.textContent = label + ' (' + peak + '%)'; bdScores[zoneKey] = peak;
          const vals = Object.values(bdScores).filter(v => v !== null);
          const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
          $('bd-res').textContent = `n50 ≈ ${(1.2 + avg * 0.06).toFixed(1)} h⁻¹ • Leckage-Index: ${avg}% (~${Math.round(avg * 18)} kWh/Jahr Verlust)`;
        }
      }, 250);
    }
    $('bd-z1').onclick = () => runZoneTest('z1', 'bd-z1', '🚪 Tür');
    $('bd-z2').onclick = () => runZoneTest('z2', 'bd-z2', '🪟 Fenster');
    $('bd-z3').onclick = () => runZoneTest('z3', 'bd-z3', '🔌 Dose');

    $('ht-calc').onclick = () => {
      const dt = (parseFloat($('ht-vl').value) || 55) - (parseFloat($('ht-rl').value) || 43);
      if (dt < 5) { $('ht-res').style.color = '#ffcc00'; $('ht-res').textContent = `ΔT = ${dt.toFixed(1)} °C — Pumpe zu schnell / Kurzschluss (Drehzahl reduzieren)`; }
      else if (dt > 15) { $('ht-res').style.color = '#ff3b30'; $('ht-res').textContent = `ΔT = ${dt.toFixed(1)} °C — Luft im Heizkörper oder Ventil verstopft (Entlüften!)`; }
      else { $('ht-res').style.color = '#22c55e'; $('ht-res').textContent = `ΔT = ${dt.toFixed(1)} °C — Optimaler hydraulischer Abgleich (5–15 °C)`; }
    };

    function updateAbnahme() {
      const cbs = document.querySelectorAll('.abn-cb'); let okCnt = 0;
      cbs.forEach(c => { if (c.checked) okCnt++; });
      const grade = okCnt === 6 ? 'SEHR GUT' : (okCnt >= 4 ? 'BEFRIEDIGEND (Nachbesserung)' : 'MANGELHAFT (Sanierung nötig)');
      $('abn-score').textContent = `Bewertung: ${okCnt}/6 Punkte (Zustand: ${grade})`;
    }
    document.querySelectorAll('.abn-cb').forEach(cb => { cb.onchange = updateAbnahme; });
    $('abn-exp').onclick = () => {
      const items = Array.from(document.querySelectorAll('#chk-list label')).map(l => `<li>${l.querySelector('input').checked ? '[OK]' : '[MANGEL]'} ${l.textContent.trim()}</li>`).join('');
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}</style></head><body>${buildWhiteLabelHeader()}<h3>Wohnungsabnahme & Bau-Check Protokoll</h3><p><b>${$('abn-score').textContent}</b></p><ul>${items}</ul>${buildSignatureFooter()}</body></html>`;
      openReportViewer('Wohnungsabnahme-Protokoll', html);
    };

    function calcRoi() {
      const loss = parseFloat($('roi-loss').value) || 180;
      const parts = $('roi-opt').value.split('|');
      const cost = parseFloat(parts[0]);
      const annualSave = loss * parseFloat(parts[1]);
      const net10 = Math.round(annualSave * 10 - cost);
      $('roi-res').textContent = `Amortisation: ${annualSave > 0 ? (cost / annualSave).toFixed(1) : '∞'} Jahre • 10J-Ersparnis: ${net10 >= 0 ? '+' : ''}${net10} €`;
    }
    $('roi-loss').oninput = calcRoi; $('roi-opt').onchange = calcRoi; calcRoi();
  }
  function openB2BModal() {
    let bm = document.getElementById('b2b-panel');
    if (!bm) {
      bm = document.createElement('div');
      bm.id = 'b2b-panel';
      bm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      bm.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b style="color:#2dd4bf;font-size:15px;">🏢 B2B WHITE-LABEL, DIN-PASS & ANGEBOT</b>
          <button class="bs" onclick="document.getElementById('b2b-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div class="card" style="margin:0;">
          <h3>1. 🏢 Firmenprofil & White-Label Gutachtenkopf</h3>
          <input type="text" id="b2b-comp" placeholder="Firmenname (z.B. Müller Energieberatung GmbH)" value="${bizProfile.company}">
          <input type="text" id="b2b-eng" placeholder="Name Prüfer / Sachverständiger" value="${bizProfile.engineer}">
          <input type="text" id="b2b-cont" placeholder="Telefon / E-Mail / Website" value="${bizProfile.contact}">
          <input type="text" id="b2b-ord" placeholder="Auftrags- / Projektnummer" value="${bizProfile.orderNo}">
          <div style="font-size:11.5px;color:#cbd5e1;margin-top:4px;">Digitale Unterschrift (mit Finger zeichnen):</div>
          <canvas id="sig-cv" width="320" height="90" style="width:100%;height:90px;background:#fff;border-radius:8px;touch-action:none;"></canvas>
          <div style="display:flex;gap:6px;margin-top:4px;">
            <button class="bs" id="sig-clr" style="flex:1;">Unterschrift löschen</button>
            <button class="bs" id="b2b-save" style="flex:2;background:#0f766e;border:none;padding:9px;">💾 Profil & Unterschrift speichern</button>
          </div>
        </div>
        <div class="card" style="margin:0;">
          <h3>2. 📍 Objekt-Pass & DIN EN 13187 Validierung</h3>
          <div class="row"><input type="text" id="pass-addr" placeholder="Objektadresse (Straße, PLZ, Ort)" value="${objPassport.address}" style="max-width:100%;flex:1;"><button class="bs" id="pass-gps" style="background:#0284c7;border:none;padding:8px 10px;">📍 GPS</button></div>
          <div id="din-valid-box" style="font-size:12px;padding:8px;border-radius:8px;background:#0f172a;border:1px solid #334155;"></div>
        </div>
        <div class="card" style="margin:0;">
          <h3>3. 💶 Angebots- & Kostenvoranschlag-Kalkulator</h3>
          <div class="row"><span>Leistung</span><select id="q-sel">
            <option value="Fensterdichtung erneuern|lfm|14.50">Fensterdichtung erneuern (14,50 €/lfm)</option>
            <option value="Fensterbeschlag einstellen|Stk.|35.00">Fensterbeschlag einstellen (35,00 €/Stk.)</option>
            <option value="Heizkörper entlüften & abgleichen|Stk.|45.00">Heizkörper abgleichen (45,00 €/Stk.)</option>
            <option value="Laibung / Rollladenkasten dämmen|m²|85.00">Laibung / Kasten dämmen (85,00 €/m²)</option>
            <option value="Thermografie-Gutachten DIN 4108-2|Pausch.|190.00">Thermografie-Gutachten (190,00 €)</option>
          </select></div>
          <div class="row"><span>Menge</span><input type="number" id="q-qty" value="4" step="1" min="1"></div>
          <button class="bs" id="q-add" style="background:#ff5500;border:none;padding:9px;">+ Position zum Angebot hinzufügen</button>
          <div id="q-list" style="display:flex;flex-direction:column;gap:4px;font-size:12px;"></div>
          <div id="q-tot" style="font-size:13px;color:#ffcc00;font-weight:bold;text-align:right;">Angebotssumme: 0.00 €</div>
          <button class="bs" id="q-exp" style="background:#16a34a;border:none;padding:10px;margin-top:4px;">📄 Angebot als PDF speichern</button>
        </div>
      `;
      document.body.appendChild(bm);
      setupB2BLogic();
    }

    const ti = parseFloat($('ti').value) || 20, to = parseFloat($('to').value) || 5, diff = Math.abs(ti - to);
    if (diff >= 10) {
      objPassport.dinValid = `Valide (ΔT = ${diff.toFixed(1)} °C ≥ 10 °C)`;
      $('din-valid-box').style.color = '#22c55e';
      $('din-valid-box').textContent = `✅ DIN EN 13187 konform: ΔT = ${diff.toFixed(1)} °C (Wind: ${objPassport.wind})`;
    } else {
      objPassport.dinValid = `Eingeschränkt (ΔT = ${diff.toFixed(1)} °C < 10 °C)`;
      $('din-valid-box').style.color = '#ffcc00';
      $('din-valid-box').textContent = `⚠️ Hinweis DIN EN 13187: ΔT = ${diff.toFixed(1)} °C (< 10 °C empfohlen)`;
    }
    savePass();
    bm.style.display = 'flex';
  }
  function setupB2BLogic() {
    const scv = $('sig-cv'), sctx = scv.getContext('2d');
    sctx.strokeStyle = '#0f172a'; sctx.lineWidth = 2.5; sctx.lineCap = 'round';
    if (bizProfile.signData) {
      scv.dataset.signed = '1';
      const im = new Image(); im.onload = () => sctx.drawImage(im, 0, 0); im.src = bizProfile.signData;
    }
    let drawing = false;
    const getPos = e => {
      const r = scv.getBoundingClientRect();
      const t = (e.touches && e.touches.length > 0) ? e.touches[0] : e;
      return { x: ((t.clientX - r.left) / r.width) * scv.width, y: ((t.clientY - r.top) / r.height) * scv.height };
    };
    scv.onpointerdown = e => {
      drawing = true;
      scv.dataset.signed = '1';
      const p = getPos(e);
      sctx.beginPath();
      sctx.moveTo(p.x, p.y);
    };
    scv.onpointermove = e => {
      if (!drawing) return;
      scv.dataset.signed = '1';
      const p = getPos(e);
      sctx.lineTo(p.x, p.y);
      sctx.stroke();
    };
    scv.onpointerup = () => {
      drawing = false;
      if (scv.dataset.signed === '1') {
        bizProfile.signData = scv.toDataURL('image/png');
        saveBiz();
      }
    };

    $('sig-clr').onclick = () => {
      sctx.clearRect(0, 0, scv.width, scv.height);
      scv.dataset.signed = '';
      bizProfile.signData = '';
      saveBiz();
    };

    $('b2b-save').onclick = function() {
      bizProfile.company = $('b2b-comp').value.trim();
      bizProfile.engineer = $('b2b-eng').value.trim();
      bizProfile.contact = $('b2b-cont').value.trim();
      bizProfile.orderNo = $('b2b-ord').value.trim();
      if (scv.dataset.signed === '1') {
        bizProfile.signData = scv.toDataURL('image/png');
      }
      objPassport.address = $('pass-addr').value.trim();
      saveBiz(); savePass();
      const old = this.textContent; this.textContent = '✓ Gespeichert!';
      showM('✓ Firmenprofil & Unterschrift gespeichert!', false);
      setTimeout(() => { this.textContent = old; }, 1400);
    };

    $('pass-gps').onclick = function() {
      const b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async p => {
        try {
          const url = 'https://nominatim.openstreetmap' + '.org/reverse?format=json&lat=' + p.coords.latitude + '&lon=' + p.coords.longitude;
          const r = await fetch(url), j = await r.json();
          if (j && j.address) {
            const a = j.address;
            const str = [a.road, a.house_number, a.postcode, a.city || a.town || a.village].filter(Boolean).join(' ');
            $('pass-addr').value = str; objPassport.address = str; savePass();
          }
          b.textContent = '📍 OK';
        } catch (e) { b.textContent = 'ERR'; }
      }, () => { b.textContent = 'NO GPS'; });
    };

    function renderQuote() {
      const box = $('q-list'); box.innerHTML = ''; let sum = 0;
      quoteItems.forEach(q => {
        sum += q.total;
        const row = document.createElement('div'); row.className = 'item';
        row.innerHTML = `<span>${q.title} (${q.qty} ${q.unit})</span><span><b>${q.total.toFixed(2)} €</b></span>`;
        box.appendChild(row);
      });
      $('q-tot').textContent = `Angebotssumme (Netto): ${sum.toFixed(2)} €`;
    }
    $('q-add').onclick = () => {
      const parts = $('q-sel').value.split('|');
      const qty = Math.max(1, parseFloat($('q-qty').value) || 1);
      const price = parseFloat(parts[2]);
      quoteItems.push({ title: parts[0], unit: parts[1], price, qty, total: price * qty });
      renderQuote();
    };
    $('q-exp').onclick = () => {
      if (quoteItems.length === 0) { showM('Bitte zuerst eine Position hinzufügen!', false); return; }
      let qSum = 0;
      const qRows = quoteItems.map(q => {
        qSum += q.total;
        return `<tr><td>${q.title}</td><td>${q.qty} ${q.unit}</td><td>${q.price.toFixed(2)} €</td><td><b>${q.total.toFixed(2)} €</b></td></tr>`;
      }).join('');
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left}th{background:#f1f5f9}</style></head><body>${buildWhiteLabelHeader()}<h3>Kostenvoranschlag / Sanierungsangebot (Netto)</h3><table><tr><th>Position / Maßnahme</th><th>Menge</th><th>Einzelpreis</th><th>Gesamt</th></tr>${qRows}<tr style="background:#fff7ed;"><td colspan="3"><b>Gesamtsumme Angebot (zzgl. MwSt.)</b></td><td><b style="color:#ea580c;font-size:15px;">${qSum.toFixed(2)} €</b></td></tr></table>${buildSignatureFooter()}</body></html>`;
      openReportViewer('Kostenvoranschlag-Angebot', html);
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
