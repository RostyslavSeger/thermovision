// ThermoVision PRO - App Controller v4
// С поддержкой USB тепловизоров, Wake Lock, персистентностью

(function() {
  'use strict';

  const _k = String.fromCharCode(82,111,115,116,121,115,108,97,118,32,83,101,103,101,114);

  const D = {
    de:{s:"Wärmebild-, Luftstrom- & Energie-Audit",b:"SCANNER STARTEN",sc:"KAMERA AUF FENSTER RICHTEN",lk:"LUFTSTROM ERKANNT!",ok:"KEINE ZUGLUFT",l1:"LECK",l2:"STROM",l3:"DICHT",leg:"INFO & DSGVO: Akustisch-optischer Indikator (kein IR-Sensor). Misst Luftstrom über Kamera (Optical Flow) & Mikrofon (20-220 Hz). 100% lokale Verarbeitung ohne Datenübertragung.",noCam:"Keine Kamera gefunden. Bitte erlauben Sie den Zugriff."},
    en:{s:"Thermal & Airflow Audit Suite",b:"START SCANNER",sc:"POINT AT WINDOW",lk:"AIRFLOW DETECTED!",ok:"NO DRAFT",l1:"LEAK",l2:"FLOW",l3:"SEAL",leg:"INFO & GDPR: Acoustic-optical indicator (not IR). Detects airflow via Camera (Optical Flow) & Mic (20-220 Hz). 100% local processing.",noCam:"No camera found. Please allow access."},
    ru:{s:"Тепловизионный и энерго-аудит",b:"ЗАПУСТИТЬ СКАНЕР",sc:"НАВЕДИТЕ НА ОКНО",lk:"ПОТОК ВОЗДУХА!",ok:"СКВОЗНЯКА НЕТ",l1:"УТЕЧКА",l2:"ПОТОК",l3:"НОРМА",leg:"ИНФО И DSGVO: Оптико-акустический индикатор (не ИК-сенсор). Определяет сквозняк по микро-движению (Optical Flow) и потоку 20-220 Гц. Данные никуда не передаются.",noCam:"Камера не найдена. Разрешите доступ."},
    ua:{s:"Тепловізійний та енерго-аудит",b:"ЗАПУСТИТИ СКАНЕР",sc:"НАВЕДІТЬ НА ВІКНО",lk:"ПОТІК ПОВІТРЯ!",ok:"ПРОТЯГУ НЕМАЄ",l1:"ВТРАТА",l2:"ПОТІК",l3:"НОРМА",leg:"ІНФО ТА DSGVO: Оптико-акустичний індикатор (не ІЧ). Визначає протяг через камеру та мікрофон. 100% локальна обробка.",noCam:"Камеру не знайдено. Дозвольте доступ."},
    pl:{s:"Audyt termiczny i energii",b:"URUCHOM SKANER",sc:"SKIERUJ NA OKNO",lk:"PRZEPŁYW POWIETRZA!",ok:"BRAK PRZECIĄGU",l1:"STRATA",l2:"PRZEPŁYW",l3:"NORMA",leg:"INFO & RODO: Wskaźnik optyczno-akustyczny (nie IR). Wykrywa przeciąg przez kamerę i mikrofon. Przetwarzanie lokalne.",noCam:"Nie znaleziono kamery. Zezwól na dostęp."},
    fr:{s:"Audit thermique et énergie",b:"LANCER SCANNER",sc:"POINTEZ LA FENÊTRE",lk:"COURANT D'AIR!",ok:"AUCUN COURANT",l1:"FUITE",l2:"FLUX",l3:"ÉTANCHE",leg:"INFO & RGPD: Indicateur optico-acoustique (pas IR). Détecte les courants d'air via caméra et micro. Traitement 100% local.",noCam:"Aucune caméra trouvée. Autorisez l'accès."},
    es:{s:"Auditoría térmica y energía",b:"INICIAR ESCÁNER",sc:"APUNTE A LA VENTANA",lk:"¡FLUJO DE AIRE!",ok:"SIN CORRIENTES",l1:"FUGA",l2:"FLUJO",l3:"NORMAL",leg:"INFO Y RGPD: Indicador óptico-acústico (no IR). Detecta corrientes mediante cámara y micrófono. Procesamiento local.",noCam:"No se encontró cámara. Permita el acceso."},
    nl:{s:"Thermische & energie-audit",b:"START SCANNER",sc:"RICHT OP HET RAAM",lk:"LUCHTSTROOM!",ok:"GEEN TOCHT",l1:"LEK",l2:"STROOM",l3:"DICHT",leg:"INFO & AVG: Optisch-akoestische indicator (geen IR). Detecteert tocht via camera en microfoon. 100% lokale verwerking.",noCam:"Geen camera gevonden. Sta toegang toe."}
  };

  // Глобальные переменные для сохранения
  window.TV_MODE = 'OPTICAL';
  window.TV_PAL = 'IRON';
  window.TV_BASEN = 35;
  window.TV_SENS = 4;
  window.TV_LANG = 'de';

  let mode = 'OPTICAL', pal = 'IRON', baseN = 35, sens = 4;
  let waveHist = new Array(40).fill(0);
  let started = false, wakeLock = null;
  let currentStream = null, currentAudioStream = null;
  let thermalCameraDetected = false;
  let availableCameras = [];
  let currentCameraId = null;
  let L = 'de';

  // ===== МОДАЛЬНОЕ ОКНО =====
  function showModal(txt) {
    const mtxt = document.getElementById('mtxt');
    if(mtxt) mtxt.textContent = txt;
    const mod = document.getElementById('mod');
    if(mod) mod.style.display = 'flex';
  }

  function hideModal() {
    const mod = document.getElementById('mod');
    if(mod) mod.style.display = 'none';
    const pkey = document.getElementById('pkey');
    const actBtn = document.getElementById('act-btn');
    if(pkey) pkey.style.display = 'none';
    if(actBtn) actBtn.style.display = 'none';
  }

  const mcls = document.getElementById('mcls');
  if(mcls) mcls.onclick = hideModal;

  // ===== ЯЗЫК =====
  function setL(c) {
    if(!D[c]) return;
    L = c;
    window.TV_LANG = c;
    const d = D[c];
    const ts = document.getElementById('ts'); if(ts) ts.textContent = d.s;
    const go = document.getElementById('go'); if(go) go.textContent = d.b;
    const l1 = document.getElementById('l1'); if(l1) l1.textContent = d.l1;
    const l2 = document.getElementById('l2'); if(l2) l2.textContent = d.l2;
    const l3 = document.getElementById('l3'); if(l3) l3.textContent = d.l3;
    document.querySelectorAll('.lb').forEach(b => b.classList.toggle('on', b.dataset.l === c));
    localStorage.setItem('tv_lang', L);
  }

  const savedLang = localStorage.getItem('tv_lang');
  if(savedLang && D[savedLang]) { L = savedLang; window.TV_LANG = savedLang; }
  setL(L);

  document.querySelectorAll('.lb').forEach(b => {
    b.onclick = function() { setL(b.dataset.l); };
  });

  const legLnk = document.getElementById('leg-lnk');
  if(legLnk) legLnk.onclick = function() { showModal(D[L].leg); };

  const infBtn = document.getElementById('inf-btn');
  if(infBtn) infBtn.onclick = function() { showModal(D[L].leg); };

  // ===== КНОПКА PRO =====
  const proBtn = document.getElementById('pro-btn');
  if(proBtn) proBtn.onclick = function() {
    const isPro = localStorage.getItem('tv_pro') === '1';
    if(isPro) {
      showModal('PRO aktiviert ✓\nVielen Dank für Ihre Unterstützung!');
    } else {
      const pkey = document.getElementById('pkey');
      const actBtn = document.getElementById('act-btn');
      if(pkey) pkey.style.display = 'block';
      if(actBtn) actBtn.style.display = 'block';
      showModal('PRO-Version aktivieren\n\nGeben Sie Ihren PRO-KEY ein:');
    }
  };

  const actBtn = document.getElementById('act-btn');
  if(actBtn) actBtn.onclick = function() {
    const pkey = document.getElementById('pkey');
    if(pkey && pkey.value.trim().length > 5) {
      localStorage.setItem('tv_pro', '1');
      localStorage.setItem('tv_pro_key', pkey.value.trim());
      showModal('PRO aktiviert! ✓');
      hideModal();
    } else {
      showModal('Ungültiger PRO-KEY');
    }
  };

  // ===== КНОПКА LAMP =====
  const lmpBtn = document.getElementById('lmp-btn');
  if(lmpBtn) {
    let lampOn = false;
    lmpBtn.onclick = function() {
      lampOn = !lampOn;
      this.textContent = lampOn ? 'LAMP: ON' : 'LAMP';
      this.style.background = lampOn ? '#ffcc00' : '';
      this.style.color = lampOn ? '#000' : '';
    };
  }

  // ===== КНОПКА HOME =====
  const homeBtn = document.getElementById('home-btn');
  if(homeBtn) homeBtn.onclick = function() {
    document.getElementById('main').style.display = 'none';
    document.getElementById('s0').style.display = 'flex';
    releaseWakeLock();
    stopCamera();
  };

  // ===== НАВИГАЦИЯ =====
  document.querySelectorAll('.nb').forEach(b => {
    b.onclick = function() {
      document.querySelectorAll('.nb').forEach(x => x.classList.remove('on'));
      document.querySelectorAll('.tab').forEach(x => x.classList.remove('act'));
      b.classList.add('on');
      const tab = document.getElementById(b.dataset.t);
      if(tab) tab.classList.add('act');
    };
  });

  // ===== КАЛЬКУЛЯТОР ОКНА =====
  function cA() {
    let u = +document.getElementById('uw').value || 2.8;
    const c1 = document.getElementById('c1');
    const c2 = document.getElementById('c2');
    if(c1 && c1.checked) u += 0.4;
    if(c2 && c2.checked) u += 0.5;
    const a = +document.getElementById('ae').value || 1.8,
          ti = +document.getElementById('ti').value || 20,
          to = +document.getElementById('to').value || 5,
          pr = +document.getElementById('pr').value || 0.14,
          k = Math.round(u * a * Math.max(0, ti - to) * 4.32),
          eur = k * pr,
          save = Math.max(0, eur - (Math.round(0.8 * a * Math.max(0, ti - to) * 4.32) * pr));
    const eres = document.getElementById('eres');
    if(eres) eres.textContent = eur.toFixed(1) + ' € / Jahr';
    const kres = document.getElementById('kres');
    if(kres) kres.textContent = k + ' kWh / Season';
    const savTxt = document.getElementById('sav-txt');
    if(savTxt) savTxt.textContent = 'Ersparnis 3-fach Glas: +' + save.toFixed(0) + ' € / Jahr';
    const g = document.getElementById('grd');
    if(g) {
      if(u <= 0.9) { g.textContent = 'A+'; g.style.background = '#32d74b'; }
      else if(u <= 1.4) { g.textContent = 'B'; g.style.background = '#84cc16'; }
      else if(u <= 2.8) { g.textContent = 'E'; g.style.background = '#ff9500'; }
      else { g.textContent = 'G'; g.style.background = '#ff3b30'; }
    }
  }

  ['uw','ae','ti','to','pr','c1','c2'].forEach(i => {
    const el = document.getElementById(i);
    if(el) el.oninput = cA;
    if(el) el.onchange = cA;
  });
  cA();

  // ===== ДОБАВИТЬ В ПРОТОКОЛ =====
  const addBtn = document.getElementById('add-btn');
  if(addBtn) {
    addBtn.onclick = function() {
      const rName = document.getElementById('r-name').value || 'Unbekannt';
      const eres = document.getElementById('eres').textContent;
      const grd = document.getElementById('grd').textContent;
      let log = JSON.parse(localStorage.getItem('tv_log') || '[]');
      log.push({ date: new Date().toLocaleString(), room: rName, loss: eres, grade: grd });
      localStorage.setItem('tv_log', JSON.stringify(log));
      showModal('Gespeichert: ' + rName + '\n' + eres + ' (Klasse ' + grd + ')');
      updateLogList();
    };
  }

  function updateLogList() {
    const logList = document.getElementById('log-list');
    if(!logList) return;
    const log = JSON.parse(localStorage.getItem('tv_log') || '[]');
    logList.innerHTML = '';
    let totalEur = 0;
    log.forEach((item, idx) => {
      const div = document.createElement('div');
      div.className = 'item';
      div.innerHTML = '<span>' + item.room + ' (' + item.grade + ')</span><span>' + item.loss + '</span>';
      logList.appendChild(div);
      const eurMatch = item.loss.match(/([\d.]+)/);
      if(eurMatch) totalEur += parseFloat(eurMatch[1]);
    });
    const totEur = document.getElementById('tot-eur');
    if(totEur) totEur.textContent = totalEur.toFixed(0) + ' €';
  }
  updateLogList();

  // ===== ТАУПУНКТ =====
  function cD() {
    const t = +document.getElementById('dt').value || 19,
          h = Math.min(100, Math.max(1, +document.getElementById('dh').value || 60)),
          w = +document.getElementById('dw').value || 12,
          al = ((17.27 * t) / (237.7 + t)) + Math.log(h / 100),
          dp = (237.7 * al) / (17.27 - al);
    const dval = document.getElementById('dval');
    if(dval) dval.textContent = dp.toFixed(1) + ' °C';
    const dst = document.getElementById('dst');
    if(dst) {
      if(w <= dp + 0.5) { dst.textContent = 'SCHIMMEL-GEFAHR!'; dst.style.color = '#ff3b30'; }
      else if(w <= dp + 2.5) { dst.textContent = 'WARNUNG'; dst.style.color = '#ffcc00'; }
      else { dst.textContent = 'SICHER'; dst.style.color = '#32d74b'; }
    }
    const tipBox = document.getElementById('tip-box');
    if(tipBox) {
      if(w <= dp + 0.5) tipBox.textContent = '⚠️ Sofort lüften und Wandtemperatur erhöhen!';
      else if(w <= dp + 2.5) tipBox.textContent = '⚡ Regelmäßig lüften, Wand isolieren.';
      else tipBox.textContent = '✓ Keine Schimmelgefahr.';
    }
  }

  ['dt','dh','dw'].forEach(i => {
    const el = document.getElementById(i);
    if(el) el.oninput = cD;
  });
  cD();

  // ===== ЭКСПОРТ ОТЧЁТА =====
  const repBtn = document.getElementById('rep-btn');
  if(repBtn) {
    repBtn.onclick = function() {
      const log = JSON.parse(localStorage.getItem('tv_log') || '[]');
      let html = '<h2>ThermoVision PRO Bericht</h2>';
      html += '<p>Datum: ' + new Date().toLocaleString() + '</p><hr>';
      html += '<h3>Fenster Audit</h3>';
      html += '<p>Verlust: ' + document.getElementById('eres').textContent + '</p>';
      html += '<p>Klasse: ' + document.getElementById('grd').textContent + '</p>';
      html += '<h3>Taupunkt</h3>';
      html += '<p>' + document.getElementById('dval').textContent + ' - ' + document.getElementById('dst').textContent + '</p>';
      if(log.length > 0) {
        html += '<h3>Protokoll</h3><ul>';
        log.forEach(item => {
          html += '<li>' + item.date + ': ' + item.room + ' (' + item.grade + ') - ' + item.loss + '</li>';
        });
        html += '</ul>';
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([html], {type: 'text/html'}));
      a.download = 'ThermoVision-Bericht-' + Date.now() + '.html';
      a.click();
    };
  }

  // ===== GPS =====
  const gpsBtn = document.getElementById('gps-btn');
  if(gpsBtn) {
    gpsBtn.onclick = function() {
      if(!navigator.geolocation) { showModal('GPS nicht verfügbar'); return; }
      const self = this;
      self.textContent = '...';
      navigator.geolocation.getCurrentPosition(
        function(p) { self.textContent = 'GPS: ' + p.coords.latitude.toFixed(4) + ', ' + p.coords.longitude.toFixed(4); },
        function(e) { self.textContent = 'GPS FEHLER'; showModal('GPS Fehler: ' + e.message); }
      );
    };
  }

  // ===== WAKE LOCK =====
  async function requestWakeLock() {
    try {
      if('wakeLock' in navigator) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', function() { console.log('Wake Lock released'); });
      }
    } catch(e) { console.log('Wake Lock error:', e); }
  }

  function releaseWakeLock() {
    if(wakeLock) { try { wakeLock.release(); } catch(e) {} wakeLock = null; }
  }

  document.addEventListener('visibilitychange', async function() {
    if(document.visibilityState === 'visible' && started) { await requestWakeLock(); }
    else { releaseWakeLock(); }
  });

  // ===== ОСТАНОВКА КАМЕРЫ =====
  function stopCamera() {
    if(currentStream) { currentStream.getTracks().forEach(t => t.stop()); currentStream = null; }
    if(currentAudioStream) { currentAudioStream.getTracks().forEach(t => t.stop()); currentAudioStream = null; }
    started = false;
  }

  // ===== ПОЛУЧЕНИЕ СПИСКА КАМЕР =====
  async function getCameras() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      availableCameras = devices.filter(d => d.kind === 'videoinput');
      thermalCameraDetected = availableCameras.some(cam => {
        const label = cam.label.toLowerCase();
        return label.includes('thermal') || label.includes('infrared') || label.includes('ir') ||
               label.includes('p1') || label.includes('topdon') || label.includes('hikmicro') || label.includes('infi');
      });
      console.log('Cameras:', availableCameras.map(c => c.label));
      console.log('Thermal detected:', thermalCameraDetected);
      return availableCameras;
    } catch(e) { console.log('Camera enumeration error:', e); return []; }
  }

  // ===== ЗАПУСК КАМЕРЫ =====
  async function startCamera(deviceId) {
    const vid = document.getElementById('v');
    const constraints = {
      video: deviceId ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } }
                      : { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
    };
    try {
      if(currentStream) { currentStream.getTracks().forEach(t => t.stop()); }
      currentStream = await navigator.mediaDevices.getUserMedia(constraints);
      vid.srcObject = currentStream;
      currentCameraId = deviceId;
      const currentCam = availableCameras.find(c => c.deviceId === deviceId);
      if(currentCam) {
        const label = currentCam.label.toLowerCase();
        if(label.includes('thermal') || label.includes('infrared') || label.includes('ir')) {
          thermalCameraDetected = true;
          enableThermalMode();
        }
      }
      return true;
    } catch(e) { console.log('Camera start error:', e); return false; }
  }

  function enableThermalMode() {
    console.log('Thermal camera mode enabled');
    const palBtn = document.getElementById('pal-btn');
    if(palBtn) { palBtn.textContent = 'THERMAL CAM'; palBtn.style.background = '#ff3b30'; palBtn.style.color = '#fff'; }
    mode = 'THERMAL';
    window.TV_MODE = 'THERMAL';
  }

  // ===== КНОПКА ВЫБОРА КАМЕРЫ =====
  const camBtn = document.getElementById('cam-btn');
  if(camBtn) {
    camBtn.onclick = async function() {
      await getCameras();
      if(availableCameras.length === 0) { showModal('Keine Kameras gefunden'); return; }
      let camList = 'Verfügbare Kameras:\n\n';
      availableCameras.forEach((cam, idx) => {
        const isThermal = cam.label.toLowerCase().includes('thermal') || cam.label.toLowerCase().includes('ir');
        camList += (idx + 1) + '. ' + (cam.label || 'Camera ' + idx) + (isThermal ? ' 🔥' : '') + '\n';
      });
      camList += '\n0. Zurück';
      showModal(camList);
      setTimeout(() => {
        const mbox = document.querySelector('.mbox');
        if(!mbox) return;
        const input = document.createElement('input');
        input.type = 'number';
        input.placeholder = 'Nummer eingeben (1-' + availableCameras.length + ')';
        input.style.cssText = 'background:#1e293b;color:#fff;border:1px solid #00e5ff;padding:8px;border-radius:8px;width:100%;margin-top:10px;';
        const selectBtn = document.createElement('button');
        selectBtn.textContent = 'Auswählen';
        selectBtn.className = 'bs';
        selectBtn.style.cssText = 'background:#00e5ff;color:#000;border:none;padding:9px;border-radius:8px;font-weight:bold;margin-top:8px;width:100%;';
        selectBtn.onclick = async function() {
          const num = parseInt(input.value);
          if(num > 0 && num <= availableCameras.length) {
            const selectedCam = availableCameras[num - 1];
            hideModal();
            await startCamera(selectedCam.deviceId);
            showModal('Kamera gewechselt: ' + (selectedCam.label ||
