// ThermoVision PRO - App Controller
// Версия 2.0 - с персистентностью и Wake Lock

(function() {
  'use strict';

  const _k = String.fromCharCode(82,111,115,116,121,115,108,97,118,32,83,101,103,101,114);
  const D = {
    de:{s:"Wärmebild-, Luftstrom- & Energie-Audit",b:"SCANNER STARTEN",sc:"KAMERA AUF FENSTER RICHTEN",lk:"LUFTSTROM ERKANNT!",ok:"KEINE ZUGLUFT",l1:"LECK",l2:"STROM",l3:"DICHT",leg:"INFO & DSGVO: Akustisch-optischer Indikator (kein IR-Sensor). Misst Luftstrom über Kamera (Optical Flow) & Mikrofon (20-220 Hz). 100% lokale Verarbeitung ohne Datenübertragung."},
    en:{s:"Thermal & Airflow Audit Suite",b:"START SCANNER",sc:"POINT AT WINDOW",lk:"AIRFLOW DETECTED!",ok:"NO DRAFT",l1:"LEAK",l2:"FLOW",l3:"SEAL",leg:"INFO & GDPR: Acoustic-optical indicator (not IR). Detects airflow via Camera (Optical Flow) & Mic (20-220 Hz). 100% local processing."},
    ru:{s:"Тепловизионный и энерго-аудит",b:"ЗАПУСТИТЬ СКАНЕР",sc:"НАВЕДИТЕ НА ОКНО",lk:"ПОТОК ВОЗДУХА!",ok:"СКВОЗНЯКА НЕТ",l1:"УТЕЧКА",l2:"ПОТОК",l3:"НОРМА",leg:"ИНФО И DSGVO: Оптико-акустический индикатор (не ИК-сенсор). Определяет сквозняк по микро-движению индикатора (Optical Flow) и потоку 20-220 Гц. Данные никуда не передаются."},
    ua:{s:"Тепловізійний та енерго-аудит",b:"ЗАПУСТИТИ СКАНЕР",sc:"НАВЕДІТЬ НА ВІКНО",lk:"ПОТІК ПОВІТРЯ!",ok:"ПРОТЯГУ НЕМАЄ",l1:"ВТРАТА",l2:"ПОТІК",l3:"НОРМА",leg:"ІНФО ТА DSGVO: Оптико-акустичний індикатор (не ІЧ). Визначає протяг через камеру та мікрофон. 100% локальна обробка."},
    pl:{s:"Audyt termiczny i energii",b:"URUCHOM SKANER",sc:"SKIERUJ NA OKNO",lk:"PRZEPŁYW POWIETRZA!",ok:"BRAK PRZECIĄGU",l1:"STRATA",l2:"PRZEPŁYW",l3:"NORMA",leg:"INFO & RODO: Wskaźnik optyczno-akustyczny (nie IR). Wykrywa przeciąg przez kamerę i mikrofon. Przetwarzanie lokalne."},
    fr:{s:"Audit thermique et énergie",b:"LANCER SCANNER",sc:"POINTEZ LA FENÊTRE",lk:"COURANT D'AIR!",ok:"AUCUN COURANT",l1:"FUITE",l2:"FLUX",l3:"ÉTANCHE",leg:"INFO & RGPD: Indicateur optico-acoustique (pas IR). Détecte les courants d'air via caméra et micro. Traitement 100% local."},
    es:{s:"Auditoría térmica y energía",b:"INICIAR ESCÁNER",sc:"APUNTE A LA VENTANA",lk:"¡FLUJO DE AIRE!",ok:"SIN CORRIENTES",l1:"FUGA",l2:"FLUJO",l3:"NORMAL",leg:"INFO Y RGPD: Indicador óptico-acoustique (no IR). Detecta corrientes mediante cámara y micrófono. Procesamiento local."},
    nl:{s:"Thermische & energie-audit",b:"START SCANNER",sc:"RICHT OP HET RAAM",lk:"LUCHTSTROOM!",ok:"GEEN TOCHT",l1:"LEK",l2:"STROOM",l3:"DICHT",leg:"INFO & AVG: Optisch-akoestische indicator (geen IR). Detecteert tocht via camera en microfoon. 100% lokale verwerking."}
  };

  // Глобальные переменные для сохранения в beforeunload
  window.TV_MODE = 'OPTICAL';
  window.TV_PAL = 'IRON';
  window.TV_BASEN = 35;
  window.TV_SENS = 4;
  window.TV_LANG = 'de';

  let mode = 'OPTICAL', pal = 'IRON', baseN = 35, sens = 4, waveHist = new Array(40).fill(0), started = false;
  let wakeLock = null, currentStream = null, currentAudioStream = null;
  let L = 'de';

  function showModal(txt) {
    const mtxt = document.getElementById('mtxt');
    if(mtxt) mtxt.textContent = txt;
    const mod = document.getElementById('mod');
    if(mod) mod.style.display = 'flex';
  }

  function hideModal() {
    const mod = document.getElementById('mod');
    if(mod) mod.style.display = 'none';
  }

  // Модальное окно
  const mcls = document.getElementById('mcls');
  if(mcls) mcls.onclick = hideModal;

  const legLnk = document.getElementById('leg-lnk');
  if(legLnk) legLnk.onclick = function() { showModal(D[L].leg); };

  const infBtn = document.getElementById('inf-btn');
  if(infBtn) infBtn.onclick = function() { showModal(D[L].leg); };

  // Кнопка PRO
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
      if(pkey) pkey.style.display = 'none';
      if(actBtn) actBtn.style.display = 'none';
    } else {
      showModal('Ungültiger PRO-KEY');
    }
  };

  // Кнопка LAMP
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

  // Кнопка HOME
  const homeBtn = document.getElementById('home-btn');
  if(homeBtn) homeBtn.onclick = function() {
    document.getElementById('main').style.display = 'none';
    document.getElementById('s0').style.display = 'flex';
    releaseWakeLock();
    stopCamera();
  };

  // Язык
  function setL(c) {
    if(!D[c]) return;
    L = c;
    window.TV_LANG = c;
    const d = D[c];
    const ts = document.getElementById('ts');
    if(ts) ts.textContent = d.s;
    const go = document.getElementById('go');
    if(go) go.textContent = d.b;
    const pill = document.getElementById('pill');
    // pill может не существовать в стартовом экране
    const l1 = document.getElementById('l1');
    if(l1) l1.textContent = d.l1;
    const l2 = document.getElementById('l2');
    if(l2) l2.textContent = d.l2;
    const l3 = document.getElementById('l3');
    if(l3) l3.textContent = d.l3;
    document.querySelectorAll('.lb').forEach(b => b.classList.toggle('on', b.dataset.l === c));
    localStorage.setItem('tv_lang', L);
  }

  // Восстановление языка
  const savedLang = localStorage.getItem('tv_lang');
  if(savedLang && D[savedLang]) {
    L = savedLang;
    window.TV_LANG = savedLang;
  }
  setL(L);

  document.querySelectorAll('.lb').forEach(b => {
    b.onclick = function() { setL(b.dataset.l); };
  });

  // Sensitivity
  const sr = document.getElementById('sr');
  if(sr) {
    sr.oninput = function() {
      sens = Number(this.value);
      const sv = document.getElementById('sv');
      if(sv) sv.textContent = sens;
      window.TV_SENS = sens;
      localStorage.setItem('tv_sens', sens);
    };
    const savedSens = localStorage.getItem('tv_sens');
    if(savedSens) {
      sens = Number(savedSens);
      window.TV_SENS = sens;
      sr.value = sens;
      const sv = document.getElementById('sv');
      if(sv) sv.textContent = sens;
    }
  }

  // Навигация
  document.querySelectorAll('.nb').forEach(b => {
    b.onclick = function() {
      document.querySelectorAll('.nb').forEach(x => x.classList.remove('on'));
      document.querySelectorAll('.tab').forEach(x => x.classList.remove('act'));
      b.classList.add('on');
      const tab = document.getElementById(b.dataset.t);
      if(tab) tab.classList.add('act');
    };
  });

  // GPS
  const gpsBtn = document.getElementById('gps-btn');
  if(gpsBtn) {
    gpsBtn.onclick = function() {
      if(!navigator.geolocation) {
        showModal('GPS nicht verfügbar');
        return;
      }
      const self = this;
      self.textContent = '...';
      navigator.geolocation.getCurrentPosition(
        function(p) {
          self.textContent = 'GPS: ' + p.coords.latitude.toFixed(4) + ', ' + p.coords.longitude.toFixed(4);
        },
        function(e) {
          self.textContent = 'GPS FEHLER';
          showModal('GPS Fehler: ' + e.message);
        }
      );
    };
  }

  // Калькулятор окна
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

  // Кнопка добавления в протокол
  const addBtn = document.getElementById('add-btn');
  if(addBtn) {
    addBtn.onclick = function() {
      const rName = document.getElementById('r-name').value || 'Unbekannt';
      const eres = document.getElementById('eres').textContent;
      const grd = document.getElementById('grd').textContent;
      let log = JSON.parse(localStorage.getItem('tv_log') || '[]');
      log.push({
        date: new Date().toLocaleString(),
        room: rName,
        loss: eres,
        grade: grd
      });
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

  // Таупункт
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

  // Экспорт отчёта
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

  // Paint Iron палитра
  function paintIron(o, i, v) {
    if(v < 64) { o.data[i] = v * 1.5; o.data[i+1] = 0; o.data[i+2] = v * 2.5; }
    else if(v < 128) { o.data[i] = 96 + (v-64) * 2.4; o.data[i+1] = 0; o.data[i+2] = 160 - (v-64) * 2; }
    else if(v < 192) { o.data[i] = 255; o.data[i+1] = (v-128) * 3.2; o.data[i+2] = 0; }
    else { o.data[i] = 255; o.data[i+1] = 205 + (v-192) * 0.8; o.data[i+2] = (v-192) * 4; }
    o.data[i+3] = 255;
  }

  // Wake Lock
  async function requestWakeLock() {
    try {
      if('wakeLock' in navigator) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', function() {
          console.log('Wake Lock released');
        });
      }
    } catch(e) {
      console.log('Wake Lock error:', e);
    }
  }

  function releaseWakeLock() {
    if(wakeLock) {
      try { wakeLock.release(); } catch(e) {}
      wakeLock = null;
    }
  }

  document.addEventListener('visibilitychange', async function() {
    if(document.visibilityState === 'visible' && started) {
      await requestWakeLock();
    } else {
      releaseWakeLock();
    }
  });

  // Остановка камеры
  function stopCamera() {
    if(currentStream) {
      currentStream.getTracks().forEach(t => t.stop());
      currentStream = null;
    }
    if(currentAudioStream) {
      currentAudioStream.getTracks().forEach(t => t.stop());
      currentAudioStream = null;
    }
    started = false;
  }

  // Кнопка START
  const goBtn = document.getElementById('go');
  if(goBtn) {
    goBtn.onclick = async function() {
      document.getElementById('s0').style.display = 'none';
      document.getElementById('main').style.display = 'flex';

      if(started) return;
      started = true;

      await requestWakeLock();

      const vid = document.getElementById('v'),
            ar = document.getElementById('ar'),
            ax = ar.getContext('2d');
      let an = null, dt = null, bW = 23.4, pF = null, cL = 0, sm = 0;

      // FLIR палитра
      const palBtn = document.getElementById('pal-btn');
      if(palBtn) {
        palBtn.onclick = function() {
          pal = pal === 'IRON' ? 'RAINBOW' : (pal === 'RAINBOW' ? 'OFF' : 'IRON');
          this.textContent = 'FLIR: ' + pal;
          window.TV_PAL = pal;
          localStorage.setItem('tv_pal', pal);
        };
        const savedPal = localStorage.getItem('tv_pal');
        if(savedPal && ['IRON','RAINBOW','OFF'].includes(savedPal)) {
          pal = savedPal;
          window.TV_PAL = pal;
          palBtn.textContent = 'FLIR: ' + pal;
        }
      }

      // GPS кнопка уже обработана выше

      // Камера
      try {
        currentStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
        });
        vid.srcObject = currentStream;
      } catch(e) {
        showModal('Kamera Fehler: ' + e.message + '\n\nBitte erlauben Sie den Kamerazugriff in den Einstellungen.');
        started = false;
        document.getElementById('main').style.display = 'none';
        document.getElementById('s0').style.display = 'flex';
        return;
      }

      // Аудио
      try {
        currentAudioStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
        });
        const cx = new (window.AudioContext || window.webkitAudioContext)();
        if(cx.state === 'suspended') await cx.resume();
        const sr2 = cx.createMediaStreamSource(currentAudioStream);
        an = cx.createAnalyser();
        an.fftSize = 2048;
        sr2.connect(an);
        dt = new Uint8Array(an.frequencyBinCount);
        bW = cx.sampleRate / an.fftSize;
      } catch(e) {
        console.log('Audio error:', e);
      }

      const off = document.createElement('canvas');
      off.width = 96; off.height = 96;
      const ox = off.getContext('2d', { willReadFrequently: true });

      const thC = document.createElement('canvas');
      thC.width = 96; thC.height = 96;
      const thX = thC.getContext('2d');

      // Кнопка FOTO
      const snapBtn = document.getElementById('snap');
      if(snapBtn) {
        snapBtn.onclick = function() {
          const a = document.createElement('a');
          a.download = 'ThermoVision-' + Date.now() + '.png';
          a.href = ar.toDataURL();
          a.click();
        };
      }

      function lp() {
        requestAnimationFrame(lp);
        if(document.getElementById('main').style.display === 'none') return;

        ar.width = innerWidth;
        ar.height = innerHeight;
        const cx2 = ar.width / 2, cy2 = ar.height / 2;
        let rw = 0, cLum = 0, bLum = 0;

        if(vid.readyState >= 2) {
          ox.drawImage(vid, 0, 0, 96, 96);
          const im = ox.getImageData(0, 0, 96, 96).data;

          if(pal !== 'OFF') {
            const out = thX.createImageData(96, 96);
            for(let i = 0; i < im.length; i += 4) {
              const v = (im[i] + im[i+1] + im[i+2]) / 3;
              paintIron(out, i, v);
            }
            thX.putImageData(out, 0, 0);
            ax.drawImage(thC, 0, 0, ar.width, ar.height);
          } else {
            ax.drawImage(vid, 0, 0, ar.width, ar.height);
          }

          let cD = 0, bD = 0;
          for(let y = 0; y < 96; y += 3) {
            for(let x = 0; x < 96; x += 3) {
              const i = (y * 96 + x) * 4;
              const lum = (im[i] + im[i+1] + im[i+2]) / 3;
              if(x >= 34 && x <= 62 && y >= 34 && y <= 62) {
                cLum += lum;
                if(pF) cD += Math.abs(im[i] - pF[i]) + Math.abs(im[i+1] - pF[i+1]);
              } else {
                bLum += lum;
                if(pF) bD += Math.abs(im[i] - pF[i]) + Math.abs(im[i+1] - pF[i+1]);
              }
            }
          }

          if(mode === 'OPTICAL' && pF) {
            rw = Math.min(100, Math.round(Math.max(0, (cD / 841) - ((bD / 8375) * 1.5) - sens) * 4.5));
          }
          pF = new Uint8ClampedArray(im);
        }

        if(mode === 'AIRFLOW' && an) {
          an.getByteFrequencyData(dt);
          const b1 = Math.max(1, Math.floor(20 / bW)),
                b2 = Math.floor(220 / bW),
                b3 = Math.floor(3000 / bW);
          let lS = 0, mS = 0;
          for(let i = b1; i <= b2; i++) lS += dt[i];
          for(let i = b2 + 1; i <= b3; i++) mS += dt[i];
          cL = lS / (b2 - b1 + 1);
          if(cL > baseN && (cL / ((mS / (b3 - b2)) || 1)) > 1.35) {
            rw = Math.min(100, Math.round((cL - baseN) * 3));
          }
     
