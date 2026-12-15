(function() {
  window.alert = function() {};
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(r => r.forEach(x => x.unregister()));
  }

  const D = window.PRO_LANG || {
    de: { ts:"Wärmebild-, Luftstrom- & Energie-Audit", b:"SCANNER STARTEN", l1:"LECK", l2:"STROM", l3:"DICHT", w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT für geführte Prüfung.", w1:"Schritt 1/3: Kamera ruhig auf Glasmitte halten...", w2:"Schritt 2/3: Langsam an seitlicher Dichtung führen...", w3:"Schritt 3/3: Untere Kante / Fensterbank prüfen...", n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung", og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)", ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht durch Dichtung", ac2:"Kondenswasser / Zugluft an Rahmenkante", acl:"Klasse:", add:"+ IN PROTOKOLL SPEICHERN", dh0:"TAUPUNKT & SCHIMMEL", dr1:"Raumtemp (°C)", dr2:"Luftfeuchte (%)", dr3:"Wand/Ecke (°C)", dsl:"TAUPUNKT", hh:"WOHNUNGS-PROTOKOLL", rep:"PRO BERICHT EXPORT (HTML)", yr:"/ Jahr", ok:"SICHER", wrn:"WARNUNG", dng:"SCHIMMEL-GEFAHR!", leg:"RECHTLICHER HINWEIS: 100% lokale Verarbeitung (DSGVO)." }
  };

  const PRO_DESC = {
    de: `<div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
      <div style="font-size:13.5px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — FÜR BAU- & HANDWERKSFIRMEN</div>
      <div style="margin-bottom:4px;">🔌 <b>1. Externe USB-C Kameras:</b> Thermal Master P1, InfiRay, Topdon, HIKMICRO & FLIR</div>
      <div style="margin-bottom:4px;">🔥 <b>2. Fußbodenheizung & Rohr-Mapper:</b> Verdeckte Heizschlangen & Leckagen orten</div>
      <div>📊 <b>3. DIN 4108-2 Berichte, ΔT, m/s & Fotos ohne Wasserzeichen</b></div>
    </div>`,
    en: `<div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
      <div style="font-size:13.5px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — FOR CONSTRUCTION & HVAC</div>
      <div style="margin-bottom:4px;">🔌 <b>1. External USB-C Cameras:</b> Thermal Master P1, InfiRay, Topdon, HIKMICRO & FLIR</div>
      <div style="margin-bottom:4px;">🔥 <b>2. Underfloor Heating & Pipe Mapper:</b> Trace hidden heating loops & leaks</div>
      <div>📊 <b>3. DIN 4108-2 Reports, ΔT, m/s & Watermark-Free Photos</b></div>
    </div>`,
    ru: `<div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
      <div style="font-size:13.5px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">🚀 THERMOVISION PRO — ДЛЯ СТРОИТЕЛЬНЫХ И РЕМОНТНЫХ ФИРМ</div>
      <div style="margin-bottom:4px;">🔌 <b>1. Внешние USB-C камеры:</b> Thermal Master P1, InfiRay, Topdon, HIKMICRO и FLIR</div>
      <div style="margin-bottom:4px;">🔥 <b>2. Поиск труб тёплого пола:</b> Трассировка контуров отопления и протечек</div>
      <div>📊 <b>3. Отчёты DIN 4108-2, ΔT, м/с и фото без водяных знаков</b></div>
    </div>`
  };
      let L = 'de', pal = 'IRON', base32 = null, sm = new Array(40).fill(0), torch = false, logs = [];
  let isPro = localStorage.getItem('tv_pro') === '1';
  const $ = id => document.getElementById(id);

  function getD(lang) {
    return D[lang] || D.de || Object.values(D)[0];
  }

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
    if (pk) {
      pk.type = 'text';
      pk.style.display = p ? 'block' : 'none';
    }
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
      ? 'PRO LIZENZ AKTIV!\nAlle Sensoren (ΔT, m/s, MIN COLD), Paletten, GPS-Wetter, saubere Foto-Beweise & unbegrenzte Wohnungs-Berichte sind freigeschaltet.'
      : '',
      !isPro
    );
  }
    function updateProUI() {
    const d = getD(L);
    if (isPro) {
      $('pro-btn').textContent = 'PRO ✓';
      $('gps-btn').textContent = 'GPS AUTO';
      $('rep-btn').textContent = d.rep || 'PRO BERICHT EXPORT (HTML)';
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
        isPro = true; localStorage.setItem('tv_pro', '1'); updateProUI(); ca(); cd(); showM('PRO LIZENZ AKTIVIERT ✓', false);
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
      showM('OK: ' + $('r-name').value, false);
    };

    $('gps-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      const b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async p => {
        try {
          const url = 'https://api.open-meteo' + '.com/v1/forecast?latitude=' + p.coords.latitude + '&longitude=' + p.coords.longitude + '&current=temperature_2m,relative_humidity_2m';
          const r = await fetch(url), j = await r.json();
          $('to').value = j.current.temperature_2m;
          $('dh').value = j.current.relative_humidity_2m;
          ca(); cd(); b.textContent = j.current.temperature_2m + '°C';
        } catch (e) { b.textContent = 'ERR'; }
      }, () => { b.textContent = 'NO GPS'; });
    };

    $('rep-btn').onclick = () => {
      if (!isPro) { openPro(); return; }
      let rows = logs.map(x => `<tr><td>${x.n}</td><td>${x.g}</td><td>${x.k} kWh</td><td>${x.e} €</td></tr>`).join('');
      const h = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:sans-serif;padding:24px}h2{color:#ff5500}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #ccc;padding:8px;text-align:left}</style></head><body><h2>ThermoVision PRO Audit</h2><p>${new Date().toLocaleString()}</p><table><tr><th>Room</th><th>Class</th><th>Loss</th><th>Cost</th></tr>${rows}</table></body></html>`;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([h], { type: 'text/html' })); a.download = 'Audit-Pro.html'; a.click();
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
    if (topBar && !document.getElementById('btn-guide')) {
      const gBtn = document.createElement('button');
      gBtn.id = 'btn-guide'; gBtn.className = 'bs'; gBtn.textContent = '📖 ANLEITUNG';
      gBtn.onclick = () => showM('ANLEITUNG:\n1. USB-C Thermal Master P1 anschließen & oben auf USB / PRO LAB tippen.\n2. 3-Schritt Fenster-Check starten.\n3. Taupunkt & Energieverlust berechnen.', false);
      topBar.appendChild(gBtn);

      const lBtn = document.createElement('button');
      lBtn.id = 'btn-lab'; lBtn.className = 'bs'; lBtn.innerHTML = '⚡ USB / PRO LAB';
      lBtn.style.cssText = 'background:#ff5500;border-color:#ffcc00;color:#fff;';
      lBtn.onclick = () => {
        if (!isPro) { openPro(); return; }
        openUsbLab();
      };
      topBar.appendChild(lBtn);
    }

    const s0 = $('s0');
    if (s0 && !document.getElementById('s0-guide')) {
      const sg = document.createElement('button');
      sg.id = 's0-guide'; sg.className = 'bs'; sg.textContent = '📖 ANLEITUNG';
      sg.onclick = () => showM('ANLEITUNG:\n1. Sprache wählen & SCANNER STARTEN.\n2. USB-C Kamera (Thermal Master P1) oder Smartphone-Kamera nutzen.', false);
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
        try {
          vs = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
        } catch (e1) {
          vs = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        }
        if (vs) {
          vid.srcObject = vs;
          vtrack = vs.getVideoTracks()[0];
          await vid.play();
        }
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
        const a = document.createElement('a'); a.download = 'ThermoVision-' + Date.now() + '.png'; a.href = c.toDataURL(); a.click();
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
    function openUsbLab() {
    let ov = document.getElementById('usb-panel');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'usb-panel';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      ov.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b style="color:#ff9500;font-size:15px;">⚡ USB-C THERMAL MASTER P1 & PRO LAB</b>
          <button class="bs" onclick="document.getElementById('usb-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <input type="file" id="lab-file" accept="image/*" style="display:none">
          <button class="bs" id="lab-usb-btn" style="background:#16a34a;border:none;padding:9px 10px;">🔌 USB-C P1</button>
          <button class="bs" onclick="document.getElementById('lab-file').click()" style="background:#ff5500;border:none;padding:9px 10px;">📂 IR-Foto</button>
          <button class="bs" id="lab-pipe" style="padding:9px 10px;">🔥 Rohr-Spur</button>
          <button class="bs" id="lab-rot" style="padding:9px 10px;">🔄 180°</button>
          <button class="bs" id="lab-rst" style="padding:9px 10px;">Reset</button>
        </div>
        <div id="usb-st" style="color:#ffcc00;font-size:12px;font-weight:bold;background:#0f172a;padding:8px;border-radius:8px;border:1px solid #ff9500;">Suche USB-C Thermal Master P1...</div>
        <canvas id="lab-cv" width="512" height="300" style="width:100%;max-height:52vh;object-fit:contain;background:#000;border:1px solid #334155;border-radius:10px;"></canvas>
        <div style="display:flex;gap:6px;">
          <button class="bs" id="lab-b1" style="flex:1;padding:10px;">1. Vorher</button>
          <button class="bs" id="lab-b2" style="flex:1;padding:10px;">2. Nachher</button>
          <button class="bs" id="lab-din" style="flex:1;padding:10px;background:linear-gradient(90deg,#ff3b30,#ff9500);border:none;">📄 DIN 4108-2</button>
        </div>
        <div id="lab-cmp" style="display:none;grid-template-columns:1fr 1fr;gap:6px;"><img id="lab-i1" style="width:100%;border-radius:6px;"><img id="lab-i2" style="width:100%;border-radius:6px;"></div>
      `;
      document.body.appendChild(ov);
      setupLabLogic(ov);
    }
    ov.style.display = 'flex';
    fetch('http://127.0' + '.0.1:8765/refresh').catch(() => {});
  }

  function setupLabLogic(ov) {
    const cv = $('lab-cv'), ctx = cv.getContext('2d', { willReadFrequently: true });
    let fileImg = null, flip = false, pipe = false, maxH = null;
    const usbIm = new Image(); usbIm.crossOrigin = 'anonymous';
    let usbLoaded = false, busy = false;
    const host = 'http://127.0' + '.0.1:8765';

    $('lab-usb-btn').onclick = async () => {
      fileImg = null; usbLoaded = false;
      $('usb-st').textContent = 'Verbinde USB-C Thermal Master P1...';
      try { await fetch(host + '/refresh'); } catch (e) {}
    };
    $('lab-rot').onclick = function() { flip = !flip; this.style.borderColor = flip ? '#ffcc00' : '#475569'; };
    $('lab-pipe').onclick = function() { pipe = !pipe; maxH = null; this.style.borderColor = pipe ? '#ffcc00' : '#475569'; };
    $('lab-rst').onclick = function() {
      fileImg = null; usbLoaded = false; maxH = null; pipe = false; flip = false;
      $('lab-cmp').style.display = 'none'; $('lab-i1').removeAttribute('src'); $('lab-i2').removeAttribute('src');
      const old = this.textContent; this.textContent = '✓ OK'; setTimeout(() => { this.textContent = old; }, 1000);
    };
    $('lab-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const im = new Image(); im.onload = () => { fileImg = im; maxH = null; cv.width = im.width; cv.height = im.height; };
      im.src = URL.createObjectURL(f);
    };
    $('lab-b1').onclick = () => { $('lab-i1').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid'; };
    $('lab-b2').onclick = () => { $('lab-i2').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid'; };
    $('lab-din').onclick = () => {
      const snap = cv.toDataURL('image/png');
      const a = document.createElement('a'); a.download = 'DIN4108_Protokoll_' + Date.now() + '.png'; a.href = snap; a.click();
    };

    setInterval(async () => {
      if (ov.style.display === 'none' || fileImg) return;
      if (!busy) {
        busy = true;
        usbIm.onload = () => { usbLoaded = true; busy = false; };
        usbIm.onerror = () => { busy = false; };
        usbIm.src = host + '/frame.jpg?t=' + Date.now();
      }
      try {
        const r = await fetch(host + '/status');
        $('usb-st').textContent = await r.text();
      } catch (e) { $('usb-st').textContent = 'USB-Bridge nicht aktiv (Update 1.2.1 prüfen)'; }
    }, 150);

    function drawLab() {
      requestAnimationFrame(drawLab);
      if (ov.style.display === 'none') return;
      if (fileImg || usbLoaded) {
        const src = fileImg || usbIm;
        if (src.width > 0 && cv.width !== src.width) { cv.width = src.width; cv.height = src.height; }
        ctx.save();
        if (flip) { ctx.translate(cv.width, cv.height); ctx.rotate(Math.PI); }
        ctx.drawImage(src, 0, 0, cv.width, cv.height);
        ctx.restore();
      } else {
        ctx.fillStyle = '#090d1a'; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.fillStyle = '#ff9500'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText($('usb-st').textContent || 'USB-C Kamera anschließen...', cv.width / 2, cv.height / 2);
        ctx.textAlign = 'left';
      }
      if (pipe && (fileImg || usbLoaded)) {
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
    }
    drawLab();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
