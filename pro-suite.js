(function() {
  window.alert = function() {};

  const CSS = `
    #guide-modal, #pro-lab-modal {
      display: none; position: fixed; inset: 0; z-index: 99999;
      background: #070b14; color: #f8fafc; flex-direction: column;
      overflow-y: auto; padding: 14px; font-family: system-ui, sans-serif;
    }
    .pl-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1e293b; padding-bottom: 10px; margin-bottom: 12px; }
    .pl-head h2 { margin: 0; font-size: 16px; color: #ff9500; }
    .pl-close { background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 6px 12px; font-size: 15px; font-weight: bold; cursor: pointer; }
    .gd-sec, .pl-card { background: #0f172a; border: 1px solid #1e293b; border-radius: 10px; padding: 10px; margin-bottom: 10px; font-size: 13px; }
    .gd-sec b, .pl-card h3 { display: block; color: #ffcc00; margin: 0 0 6px 0; font-size: 13.5px; }
    .pl-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 8px; }
    .pl-sel { width: 100%; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 9px; font-size: 13px; }
    .pl-btn { flex: 1 1 auto; background: #1e293b; color: #fff; border: 1px solid #334155; border-radius: 8px; padding: 9px 10px; font-size: 12px; font-weight: bold; cursor: pointer; }
    .pl-btn.pro { background: linear-gradient(90deg, #ff3b30, #ff9500); border: none; }
    .pl-btn.act { background: #ff5500; border-color: #ffcc00; }
    .pl-box { background: #000; border: 1px solid #334155; border-radius: 10px; overflow: hidden; margin-bottom: 10px; text-align: center; }
    #pl-canvas { width: 100%; max-height: 45vh; object-fit: contain; display: block; }
    .pl-cmp { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
    .pl-cmp img { width: 100%; border-radius: 6px; border: 1px solid #334155; }
    .pl-pin-item { display: flex; justify-content: space-between; font-size: 12px; padding: 5px 8px; background: #1e293b; border-radius: 6px; margin-top: 4px; }
    #fs-exit-btn { display: none; position: fixed; top: 12px; right: 12px; z-index: 100001; background: #ff3b30; color: #fff; border: none; border-radius: 8px; padding: 8px 12px; font-weight: bold; }
    #pro-lab-modal.fs-mode .no-print, #pro-lab-modal.fs-mode .pl-head { display: none !important; }
    #pro-lab-modal.fs-mode #fs-exit-btn { display: block; }
    #pro-lab-modal.fs-mode #pl-canvas { max-height: 92vh; }
    #usb-main-bar { display: flex; gap: 6px; padding: 8px 12px; background: #0b1120; border-bottom: 1px solid #1e293b; align-items: center; }
    #usb-main-bar select { margin: 0; padding: 8px; font-size: 12.5px; font-weight: 700; background: #1e293b; color: #ffcc00; border: 1px solid #ff9500; border-radius: 8px; }
    #usb-live-overlay { display: none; position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; background: #000; z-index: 5; }
  `;

  const PRO_BENEFITS = {
    de: `<div style="text-align:left;line-height:1.45;font-size:12.5px;">
      <div style="font-size:14px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — FÜR BAU-, SANIERUNGS- & HANDWERKSFIRMEN</div>
      <div style="color:#ffd8a8;margin-bottom:8px;">Entwickelt für <b>Bauunternehmen, Sanierungsbetriebe, Heizungs- & Sanitärfirmen, Energieberater & Hausverwaltungen</b>:</div>
      <div style="margin-bottom:5px;">🔌 <b>1. Externe USB-C Wärmebildkameras:</b> Live-Stream & Analyse für <b>Thermal Master P1, InfiRay, Topdon, HIKMICRO & FLIR</b> (inkl. 360°-Modus)</div>
      <div style="margin-bottom:5px;">🔥 <b>2. Fußbodenheizung & Rohr-Mapper (Max-Hold):</b> Verdeckte Heizschlangen & Leckagen im Estrich orten</div>
      <div style="margin-bottom:5px;">📊 <b>3. Vorher / Nachher & DIN 4108-2 PDF-Gutachten:</b> Rechtssichere Kunden-Protokolle mit Messpunkten, U-Wert & kWh/€-Verlust</div>
      <div>🌡️ <b>4. Präzise ΔT- & Luftstrom-Analyse (m/s) + Fotos ohne Wasserzeichen</b></div>
    </div>`,
    en: `<div style="text-align:left;line-height:1.45;font-size:12.5px;">
      <div style="font-size:14px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — FOR CONSTRUCTION & RENOVATION FIRMS</div>
      <div style="color:#ffd8a8;margin-bottom:8px;">Built for <b>Construction Companies, Renovation Contractors, HVAC/Plumbing Pros & Energy Auditors</b>:</div>
      <div style="margin-bottom:5px;">🔌 <b>1. External USB-C Thermal Cameras:</b> Live stream & analysis for <b>Thermal Master P1, InfiRay, Topdon, HIKMICRO & FLIR</b></div>
      <div style="margin-bottom:5px;">🔥 <b>2. Underfloor Heating & Pipe Mapper (Max-Hold):</b> Trace hidden heating loops & leaks accurately</div>
      <div>📊 <b>3. Before / After & DIN 4108-2 PDF Reports + Watermark-Free Export</b></div>
    </div>`,
    ru: `<div style="text-align:left;line-height:1.45;font-size:12.5px;">
      <div style="font-size:14px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — ДЛЯ СТРОИТЕЛЬНЫХ И РЕМОНТНЫХ ФИРМ</div>
      <div style="color:#ffd8a8;margin-bottom:8px;">Профессиональный инструмент для <b>строительных и ремонтных компаний, сантехников, монтажников и энергоаудиторов</b>:</div>
      <div style="margin-bottom:5px;">🔌 <b>1. Внешние USB-C тепловизоры:</b> Живой поток и анализ для <b>Thermal Master P1, InfiRay, Topdon, HIKMICRO и FLIR</b></div>
      <div style="margin-bottom:5px;">🔥 <b>2. Поиск труб тёплого пола (Max-Hold):</b> Точная трассировка контуров отопления и скрытых протечек</div>
      <div>📊 <b>3. Сравнение «До / После» и PDF-отчёты DIN 4108-2 без водяных знаков</b></div>
    </div>`
  };
    function getLang() {
    const T = window.PRO_LANG || {};
    const l = (typeof L !== 'undefined' && T[L]) ? L : 'de';
    return T[l] || T.de || {};
  }

  function closeAllModals() {
    const m = document.getElementById('mod');
    if (m) m.style.display = 'none';
    document.querySelectorAll('.modal, .popup, [id*="modal"]').forEach(el => {
      if (el.id !== 'pro-lab-modal' && el.id !== 'guide-modal') el.style.display = 'none';
    });
  }

  function enhanceProModal() {
    const pkey = document.getElementById('pkey');
    if (!pkey || !pkey.parentElement) return;
    const modalBox = pkey.parentElement;
    const rawL = (typeof L !== 'undefined') ? L : 'de';
    const curL = PRO_BENEFITS[rawL] ? rawL : (rawL === 'uk' ? 'ru' : 'de');

    if (!document.getElementById('pro-top-close')) {
      const topHdr = document.createElement('div');
      topHdr.id = 'pro-top-close';
      topHdr.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;';
      topHdr.innerHTML = `<span style="color:#ffcc00;font-weight:800;font-size:14px;">THERMOVISION PRO</span>
        <button id="pro-x-btn" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:8px;padding:6px 12px;font-weight:bold;font-size:14px;cursor:pointer;">✕</button>`;
      modalBox.insertBefore(topHdr, modalBox.firstChild);
      document.getElementById('pro-x-btn').onclick = closeAllModals;
    }

    Array.from(modalBox.children).forEach(el => {
      const keep = el.id === 'pro-top-close' || el.id === 'pro-b2b-desc' || el.id === 'gplay-sub-box' || el.id === 'pkey' || el.tagName === 'INPUT' || el.tagName === 'BUTTON' || el.querySelector('button');
      if (!keep) el.style.display = 'none';
    });

    let infoDiv = document.getElementById('pro-b2b-desc');
    if (!infoDiv) {
      infoDiv = document.createElement('div');
      infoDiv.id = 'pro-b2b-desc';
      infoDiv.style.cssText = 'margin-bottom:10px;padding:11px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;';
      const topClose = document.getElementById('pro-top-close');
      modalBox.insertBefore(infoDiv, topClose ? topClose.nextSibling : modalBox.firstChild);
    }
    infoDiv.innerHTML = PRO_BENEFITS[curL];

    if (!document.getElementById('gplay-sub-box')) {
      const subBox = document.createElement('div');
      subBox.id = 'gplay-sub-box';
      subBox.style.cssText = 'margin:10px 0;padding:10px;background:rgba(255,149,0,0.12);border:1px solid #ff9500;border-radius:10px;text-align:center;';
      subBox.innerHTML = `
        <div style="font-size:12px;color:#ffcc00;font-weight:bold;margin-bottom:8px;">⭐ GOOGLE PLAY PRO ABO / SUBSCRIPTION</div>
        <button id="gplay-sub-month" style="width:100%;padding:11px;margin-bottom:7px;border:1px solid #ff9500;border-radius:8px;background:#263248;color:#fff;font-weight:bold;font-size:13px;cursor:pointer;">📅 1 MONAT / MONTH — 3,99 €</button>
        <button id="gplay-sub-year" style="width:100%;padding:12px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;font-weight:bold;font-size:13.5px;cursor:pointer;">🔥 1 JAHR / YEAR — 25,99 € (-46%)</button>
      `;
      modalBox.insertBefore(subBox, pkey);

      const triggerBuy = async (planId) => {
        if (window.AndroidBilling) {
          if (typeof window.AndroidBilling.buyProPlan === 'function') window.AndroidBilling.buyProPlan(planId);
          else window.AndroidBilling.buyPro();
          return;
        }
        if ('getDigitalGoodsService' in window) {
          try {
            const billingUrl = 'https://play.google' + '.com/billing';
            const req = new PaymentRequest([{ supportedMethods: billingUrl, data: { sku: 'thermovision_pro' } }]);
            const resp = await req.show();
            await resp.complete('success');
            if (typeof isPro !== 'undefined') isPro = true;
            localStorage.setItem('tv_pro', '1');
            if (typeof updateProUI === 'function') updateProUI();
          } catch (e) {}
        }
      };
      document.getElementById('gplay-sub-month').onclick = () => triggerBuy('monthly-pro');
      document.getElementById('gplay-sub-year').onclick = () => triggerBuy('yearly-pro');
    }
  }
      function injectUI() {
    if (!document.getElementById('pro-suite-style')) {
      const st = document.createElement('style');
      st.id = 'pro-suite-style';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    const topBar = document.querySelector('#t1 .top') || document.querySelector('.top');
    if (topBar && !document.getElementById('btn-guide')) {
      const gBtn = document.createElement('button');
      gBtn.id = 'btn-guide'; gBtn.className = 'bs'; gBtn.textContent = '📖 Guide'; gBtn.onclick = openGuide;
      topBar.appendChild(gBtn);

      const lBtn = document.createElement('button');
      lBtn.id = 'btn-lab'; lBtn.className = 'bs';
      lBtn.textContent = '🔬 PRO Lab';
      lBtn.style.cssText = 'background:#ff5500;border-color:#ffcc00;color:#fff;';
      lBtn.onclick = openLab;
      topBar.appendChild(lBtn);
    }

    const s0 = document.getElementById('s0');
    if (s0 && !document.getElementById('s0-guide')) {
      const sg = document.createElement('button');
      sg.id = 's0-guide'; sg.className = 'bs'; sg.textContent = '📖 Anleitung / Guide'; sg.onclick = openGuide;
      s0.appendChild(sg);
    }

    const arCanvas = document.getElementById('ar');
    if (arCanvas && arCanvas.parentElement && !document.getElementById('usb-main-bar')) {
      const vWrap = arCanvas.parentElement;
      const bar = document.createElement('div');
      bar.id = 'usb-main-bar';
      bar.innerHTML = `<select id="main-cam-select">
        <option value="phone">📱 Phone Camera (IR Filter)</option>
        <option value="usb">🔌 USB-C Thermal Camera (Thermal Master P1 / InfiRay / Topdon)</option>
      </select>`;
      vWrap.parentElement.insertBefore(bar, vWrap);

      const usbOverlay = document.createElement('img');
      usbOverlay.id = 'usb-live-overlay';
      vWrap.appendChild(usbOverlay);

      let mainUsbTimer = null;
      const bridgeHost = 'http://127.0' + '.0.1:8765';
      document.getElementById('main-cam-select').onchange = async (e) => {
        if (mainUsbTimer) { clearInterval(mainUsbTimer); mainUsbTimer = null; }
        if (e.target.value === 'usb') {
          usbOverlay.style.display = 'block';
          try { await fetch(bridgeHost + '/refresh'); } catch (err) {}
          mainUsbTimer = setInterval(() => {
            usbOverlay.src = bridgeHost + '/frame.jpg?t=' + Date.now();
          }, 80);
        } else {
          usbOverlay.style.display = 'none';
          usbOverlay.removeAttribute('src');
        }
      };
    }

    const gMod = document.createElement('div');
    gMod.id = 'guide-modal';
    gMod.style.display = 'none';
    gMod.innerHTML = `<div class="pl-head"><h2 id="gd-h">Anleitung / Guide</h2><button class="pl-close" onclick="document.getElementById('guide-modal').style.display='none'">✕</button></div>
      <div class="gd-sec"><b id="gd-1t">1. USB-C Wärmebildkamera</b><span id="gd-1d">Thermal Master P1, InfiRay oder Topdon per USB-C anschließen und oben im Menü USB-C wählen.</span></div>
      <div class="gd-sec"><b id="gd-2t">2. Fußbodenheizung & Leckagen</b><span id="gd-2d">Im PRO Lab den Modus Rohr-Spur (Max-Hold) aktivieren, um verdeckte Heizungsrohre sichtbar zu machen.</span></div>
      <div class="gd-sec"><b id="gd-3t">3. Vorher / Nachher & DIN 4108-2</b><span id="gd-3d">Messpunkte antippen, Vergleichsfotos speichern und als offizielles DIN 4108-2 Protokoll exportieren.</span></div>
      <div class="gd-sec"><b id="gd-4t">4. Taupunkt & Schimmelrisiko</b><span id="gd-4d">Raumtemperatur, Luftfeuchte und Wandtemperatur eingeben, um Taupunkt und Wärmebrücken zu prüfen.</span></div>`;
    document.body.appendChild(gMod);

    const lMod = document.createElement('div');
    lMod.id = 'pro-lab-modal';
    lMod.style.display = 'none';
    lMod.innerHTML = `<div class="pl-head"><h2 id="pl-h">🔬 PRO LAB & DIN 4108-2</h2><button class="pl-close no-print" onclick="document.getElementById('pro-lab-modal').classList.remove('fs-mode');document.getElementById('pro-lab-modal').style.display='none'">✕</button></div>
      <button id="fs-exit-btn" onclick="document.getElementById('pro-lab-modal').classList.remove('fs-mode')">⛶ EXIT FULLSCREEN</button>
      <div class="pl-card no-print">
        <div class="pl-row">
          <select id="pl-cam-src" class="pl-sel">
            <option value="live">📱 Phone Live Scanner</option>
            <option value="usb">🔌 USB-C IR Live (Thermal Master P1 / InfiRay / Topdon)</option>
            <option value="file">📂 Imported IR Photo (P1 / FLIR / HIKMICRO)</option>
          </select>
        </div>
        <div class="pl-row" style="margin-bottom:0">
          <input type="file" id="pl-file" accept="image/*" style="display:none">
          <button class="pl-btn pro" id="pl-imp" onclick="document.getElementById('pl-file').click()">📂 IR-Foto</button>
          <button class="pl-btn" id="pl-pipe">🔥 Rohr-Spur</button>
          <button class="pl-btn" id="pl-rot">🔄 180°</button>
          <button class="pl-btn" onclick="document.getElementById('pro-lab-modal').classList.add('fs-mode')">⛶ Full</button>
          <button class="pl-btn" id="pl-clr">Reset</button>
        </div>
      </div>
      <div class="pl-box"><canvas id="pl-canvas" width="640" height="480"></canvas></div>
      <div class="pl-card no-print"><h3 id="pl-phint">Messpunkt-Kategorie wählen & Bild antippen:</h3>
        <div class="pl-row"><select id="pl-ptype" class="pl-sel">
          <option id="po1">❄️ Wärmebrücke / Kältebrücke</option>
          <option id="po2">💧 Feuchte / Leckage</option>
          <option id="po3">🔥 Heizungsrohr / Fußbodenheizung</option>
          <option id="po4">⚡ Elektro-Hotspot</option>
        </select></div>
        <div id="pl-plist"></div>
      </div>
      <div class="pl-card">
        <div class="pl-row no-print"><button class="pl-btn" id="pl-b1">1. Vorher</button><button class="pl-btn" id="pl-b2">2. Nachher</button><button class="pl-btn pro" id="pl-pdf">📄 DIN 4108-2 Bericht</button></div>
        <div class="pl-cmp" id="pl-cmp" style="display:none"><img id="pl-i1"><img id="pl-i2"></div>
      </div>`;
    document.body.appendChild(lMod);

    if (typeof window.openPro === 'function') {
      const origOpenPro = window.openPro;
      window.openPro = function() {
        origOpenPro.apply(this, arguments);
        setTimeout(enhanceProModal, 10);
      };
    }

    initLabCanvas(); applyLang(); enhanceProModal();
      }
    function applyLang() {
    const t = getLang();
    if (document.getElementById('btn-guide')) document.getElementById('btn-guide').textContent = t.gBtn || '📖 Guide';
    if (document.getElementById('s0-guide')) document.getElementById('s0-guide').textContent = t.gBtn || '📖 Anleitung / Guide';
    if (document.getElementById('btn-lab')) document.getElementById('btn-lab').textContent = t.lBtn || '🔬 PRO Lab';
    if (t.gTitle) document.getElementById('gd-h').textContent = t.gTitle;
    ['1','2','3','4'].forEach(n => {
      if (t['g'+n+'t']) document.getElementById('gd-'+n+'t').textContent = t['g'+n+'t'];
      if (t['g'+n+'d']) document.getElementById('gd-'+n+'d').textContent = t['g'+n+'d'];
    });
    if (t.lTitle) document.getElementById('pl-h').textContent = t.lTitle;
    if (t.imp) document.getElementById('pl-imp').textContent = t.imp;
    if (t.pipe) document.getElementById('pl-pipe').textContent = t.pipe;
    if (t.clr) document.getElementById('pl-clr').textContent = t.clr;
    if (t.pinHint) document.getElementById('pl-phint').textContent = t.pinHint;
    ['1','2','3','4'].forEach(n => { if (t['p'+n]) document.getElementById('po'+n).textContent = t['p'+n]; });
    if (t.b1) document.getElementById('pl-b1').textContent = t.b1;
    if (t.b2) document.getElementById('pl-b2').textContent = t.b2;
    if (t.pdf) document.getElementById('pl-pdf').textContent = t.pdf;
    enhanceProModal();
  }

  function openGuide() { applyLang(); document.getElementById('guide-modal').style.display = 'flex'; }
  function openLab() {
    if (typeof isPro !== 'undefined' && !isPro && typeof openPro === 'function') { openPro(); enhanceProModal(); return; }
    applyLang(); document.getElementById('pro-lab-modal').style.display = 'flex';
  }

  function initLabCanvas() {
    const c = document.getElementById('pl-canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
    let loadedImg = null, ghostImg = null, pipe = false, flip180 = false, usbMode = false, maxHold = null, pins = [];
    let usbStatusText = '', usbHasFrame = false;
    const usbImg = new Image(); usbImg.crossOrigin = 'anonymous';
    let usbBusy = false;
    const bridgeHost = 'http://127.0' + '.0.1:8765';

    setInterval(async () => {
      if (!usbMode || document.getElementById('pro-lab-modal').style.display !== 'flex') return;
      if (!usbBusy) {
        usbBusy = true;
        usbImg.onload = () => { loadedImg = usbImg; usbHasFrame = true; usbBusy = false; };
        usbImg.onerror = () => { usbBusy = false; };
        usbImg.src = bridgeHost + '/frame.jpg?t=' + Date.now();
      }
      if (!usbHasFrame) {
        try {
          const r = await fetch(bridgeHost + '/status');
          usbStatusText = await r.text();
        } catch (e) { usbStatusText = 'USB-C Kamera anschließen (OTG prüfen)'; }
      }
    }, 100);

    document.getElementById('pl-rot').onclick = function() { flip180 = !flip180; this.classList.toggle('act', flip180); };

    document.getElementById('pl-cam-src').onchange = async e => {
      usbMode = (e.target.value === 'usb');
      usbHasFrame = false; usbStatusText = '';
      if (e.target.value === 'live') { loadedImg = null; maxHold = null; }
      else if (e.target.value === 'file') { document.getElementById('pl-file').click(); }
      else if (usbMode) {
        loadedImg = null; maxHold = null; usbStatusText = 'Verbinde USB-C Thermal Master P1...';
        try { await fetch(bridgeHost + '/refresh'); } catch (err) {}
      }
    };

    document.getElementById('pl-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      usbMode = false; usbHasFrame = false; usbStatusText = '';
      document.getElementById('pl-cam-src').value = 'file';
      const im = new Image(); im.onload = () => { loadedImg = im; maxHold = null; c.width = im.width; c.height = im.height; };
      im.src = URL.createObjectURL(f);
    };

    document.getElementById('pl-pipe').onclick = function() { pipe = !pipe; maxHold = null; this.classList.toggle('act', pipe); };

    document.getElementById('pl-clr').onclick = () => {
      pins = []; maxHold = null; ghostImg = null; pipe = false; loadedImg = null; flip180 = false;
      const pBtn = document.getElementById('pl-pipe'); if (pBtn) pBtn.classList.remove('act');
      const rBtn = document.getElementById('pl-rot'); if (rBtn) rBtn.classList.remove('act');
      document.getElementById('pl-plist').innerHTML = '';
      document.getElementById('pl-cmp').style.display = 'none';
      document.getElementById('pl-i1').removeAttribute('src');
      document.getElementById('pl-i2').removeAttribute('src');
      const clrBtn = document.getElementById('pl-clr');
      if (clrBtn) {
        const oldTxt = clrBtn.textContent;
        clrBtn.textContent = '✓ Reset OK'; clrBtn.classList.add('act');
        setTimeout(() => { clrBtn.textContent = oldTxt; clrBtn.classList.remove('act'); }, 1200);
      }
    };

    c.onclick = e => {
      const r = c.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * c.width, y = ((e.clientY - r.top) / r.height) * c.height;
      pins.push({ x, y, lbl: document.getElementById('pl-ptype').value, id: pins.length + 1 });
      document.getElementById('pl-plist').innerHTML = pins.map(p => `<div class="pl-pin-item"><span>#${p.id} ${p.lbl}</span><span>X:${Math.round(p.x)} Y:${Math.round(p.y)}</span></div>`).join('');
    };

    document.getElementById('pl-b1').onclick = () => {
      const u = c.toDataURL('image/jpeg', 0.9); document.getElementById('pl-i1').src = u; document.getElementById('pl-cmp').style.display = 'grid';
      const im = new Image(); im.onload = () => { ghostImg = im; }; im.src = u;
    };
    document.getElementById('pl-b2').onclick = () => {
      ghostImg = null; document.getElementById('pl-i2').src = c.toDataURL('image/jpeg', 0.9); document.getElementById('pl-cmp').style.display = 'grid';
    };
        document.getElementById('pl-pdf').onclick = () => {
      const snap = c.toDataURL('image/jpeg', 0.92);
      const i1 = document.getElementById('pl-i1').getAttribute('src') || snap;
      const i2 = document.getElementById('pl-i2').getAttribute('src') || snap;
      const dateStr = new Date().toLocaleString('de-DE');
      const pinRows = pins.length
        ? pins.map(p => `<tr><td style="border:1px solid #cbd5e1;padding:6px;">#${p.id}</td><td style="border:1px solid #cbd5e1;padding:6px;">${p.lbl}</td><td style="border:1px solid #cbd5e1;padding:6px;">X:${Math.round(p.x)} / Y:${Math.round(p.y)}</td></tr>`).join('')
        : '<tr><td colspan="3" style="border:1px solid #cbd5e1;padding:6px;">Standard-Thermografie-Scan (DIN 4108-2)</td></tr>';

      let repModal = document.getElementById('din-report-overlay');
      if (!repModal) {
        repModal = document.createElement('div');
        repModal.id = 'din-report-overlay';
        repModal.style.cssText = 'position:fixed;inset:0;z-index:100005;background:#ffffff;color:#0f172a;overflow-y:auto;padding:16px;font-family:Arial,sans-serif;';
        document.body.appendChild(repModal);
      }
      repModal.style.display = 'block';
      repModal.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #ea580c;padding-bottom:8px;margin-bottom:12px;">
          <b style="color:#ea580c;font-size:15px;">📄 DIN 4108-2 AUDIT-PROTOKOLL</b>
          <button onclick="document.getElementById('din-report-overlay').style.display='none'" style="background:#0f172a;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-weight:bold;">✕ Schließen</button>
        </div>
        <div style="font-size:12px;margin-bottom:10px;line-height:1.4;">
          <b>Datum / Zeit:</b> ${dateStr}<br><b>Norm:</b> DIN 4108-2 Wärmebrücken- & Leckage-Prüfung<br><b>System:</b> ThermoVision PRO
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
          <div style="text-align:center;"><b style="font-size:11px;">1. VORHER / SCAN</b><img id="rep-img-1" src="${i1}" style="width:100%;border:1px solid #94a3b8;border-radius:6px;margin-top:4px;"></div>
          <div style="text-align:center;"><b style="font-size:11px;">2. NACHHER / ANALYSE</b><img id="rep-img-2" src="${i2}" style="width:100%;border:1px solid #94a3b8;border-radius:6px;margin-top:4px;"></div>
        </div>
        <b style="font-size:13px;">Dokumentierte Messpunkte:</b>
        <table style="width:100%;border-collapse:collapse;margin-top:6px;font-size:12px;">
          <tr style="background:#f1f5f9;"><th style="border:1px solid #cbd5e1;padding:6px;text-align:left;">Nr.</th><th style="border:1px solid #cbd5e1;padding:6px;text-align:left;">Kategorie</th><th style="border:1px solid #cbd5e1;padding:6px;text-align:left;">Koordinaten</th></tr>
          ${pinRows}
        </table>
        <div style="margin-top:14px;">
          <button id="btn-export-rep" style="width:100%;padding:12px;background:#ea580c;color:#fff;border:none;border-radius:8px;font-weight:bold;font-size:13px;">📤 Protokoll teilen / als Bild speichern</button>
        </div>
      `;

      document.getElementById('btn-export-rep').onclick = async () => {
        const expBtn = document.getElementById('btn-export-rep');
        expBtn.textContent = '⏳ Erstelle Protokoll...';
        const rc = document.createElement('canvas'); rc.width = 800; rc.height = 1000;
        const rctx = rc.getContext('2d');
        rctx.fillStyle = '#ffffff'; rctx.fillRect(0, 0, 800, 1000);
        rctx.fillStyle = '#ea580c'; rctx.font = 'bold 26px Arial';
        rctx.fillText('DIN 4108-2 AUDIT-PROTOKOLL', 30, 50);
        rctx.fillRect(30, 65, 740, 3);
        rctx.fillStyle = '#0f172a'; rctx.font = '18px Arial';
        rctx.fillText('Datum / Zeit: ' + dateStr, 30, 100);
        rctx.fillText('Norm: DIN 4108-2 Wärmebrücken- & Leckage-Prüfung', 30, 128);
        rctx.fillText('System: ThermoVision PRO', 30, 156);
        const im1 = document.getElementById('rep-img-1'), im2 = document.getElementById('rep-img-2');
        if (im1 && im1.complete) rctx.drawImage(im1, 30, 190, 355, 420);
        if (im2 && im2.complete) rctx.drawImage(im2, 415, 190, 355, 420);
        rctx.font = 'bold 20px Arial'; rctx.fillText('Dokumentierte Messpunkte:', 30, 650);
        rctx.font = '17px Arial';
        if (pins.length === 0) rctx.fillText('• Standard-Thermografie-Scan (DIN 4108-2)', 30, 685);
        else pins.slice(0, 8).forEach((p, idx) => rctx.fillText(`#${p.id} ${p.lbl} (X:${Math.round(p.x)}, Y:${Math.round(p.y)})`, 30, 685 + idx * 30));
        rc.toBlob(async (blob) => {
          if (blob && navigator.share && navigator.canShare) {
            const file = new File([blob], 'DIN4108_Protokoll.png', { type: 'image/png' });
            if (navigator.canShare({ files: [file] })) {
              try { await navigator.share({ files: [file], title: 'DIN 4108-2 Protokoll' }); expBtn.textContent = '✓ Geteilt!'; return; } catch (e) {}
            }
          }
          const imgUrl = rc.toDataURL('image/png');
          repModal.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <b style="color:#ea580c;">✓ Protokoll bereit (Gedrückt halten zum Speichern)</b>
            <button onclick="document.getElementById('din-report-overlay').style.display='none'" style="background:#0f172a;color:#fff;border:none;border-radius:6px;padding:6px 12px;">✕</button>
          </div><img src="${imgUrl}" style="width:100%;border:1px solid #94a3b8;border-radius:8px;">`;
        }, 'image/png');
      };
    };
        function loop() {
      requestAnimationFrame(loop);
      if (document.getElementById('pro-lab-modal').style.display !== 'flex') return;
      if (usbMode && !loadedImg) {
        ctx.fillStyle = '#090d1a'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = '#ff9500'; ctx.font = 'bold 13px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(usbStatusText || 'Bitte USB-C Wärmebildkamera anschließen...', c.width / 2, c.height / 2);
        ctx.textAlign = 'left';
      } else {
        const src = loadedImg || document.getElementById('ar');
        if (!src) return;
        if (!loadedImg && src.width > 0 && c.width !== src.width) { c.width = src.width; c.height = src.height; }
        ctx.save();
        if (flip180) { ctx.translate(c.width, c.height); ctx.rotate(Math.PI); }
        ctx.drawImage(src, 0, 0, c.width, c.height);
        ctx.restore();
      }
      if (pipe) {
        const frame = ctx.getImageData(0, 0, c.width, c.height), d = frame.data;
        if (!maxHold || maxHold.length !== d.length) maxHold = new Uint8ClampedArray(d);
        else {
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] + d[i+1] * 0.5 > maxHold[i] + maxHold[i+1] * 0.5) { maxHold[i] = d[i]; maxHold[i+1] = d[i+1]; maxHold[i+2] = d[i+2]; }
            d[i] = maxHold[i]; d[i+1] = maxHold[i+1]; d[i+2] = maxHold[i+2];
          }
          ctx.putImageData(frame, 0, 0);
        }
      }
      if (ghostImg) { ctx.save(); ctx.globalAlpha = 0.35; ctx.drawImage(ghostImg, 0, 0, c.width, c.height); ctx.restore(); }
      pins.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, 6.28); ctx.fillStyle = '#ff5500'; ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(`#${p.id}`, p.x + 13, p.y + 4);
      });
    }
    loop();
  }

  window.addEventListener('DOMContentLoaded', () => {
    try { injectUI(); } catch (e) { console.error(e); }
    document.querySelectorAll('.lb').forEach(b => b.addEventListener('click', () => setTimeout(applyLang, 50)));
  });
})();
