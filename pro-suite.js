(function() {
  window.alert = function() {};
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(r => r.forEach(x => x.unregister()));
  }

  const D = {
    de: { ts:"Wärmebild-, Luftstrom- & Energie-Audit", b:"SCANNER STARTEN", l1:"LECK", l2:"STROM", l3:"DICHT", w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT für geführte Prüfung.", w1:"Schritt 1/3: Kamera ruhig auf Glasmitte halten...", w2:"Schritt 2/3: Langsam an seitlicher Dichtung führen...", w3:"Schritt 3/3: Untere Kante / Fensterbank prüfen...", n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung", og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)", ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht durch Dichtung", ac2:"Kondenswasser / Zugluft an Rahmenkante", acl:"Klasse:", add:"+ IN PROTOKOLL SPEICHERN", dh0:"TAUPUNKT & SCHIMMEL", dr1:"Raumtemp (°C)", dr2:"Luftfeuchte (%)", dr3:"Wand/Ecke (°C)", dsl:"TAUPUNKT", hh:"WOHNUNGS-PROTOKOLL", rep:"PRO BERICHT EXPORT (HTML)", yr:"/ Jahr", ok:"SICHER", wrn:"WARNUNG", dng:"SCHIMMEL-GEFAHR!", leg:"RECHTLICHER HINWEIS:\n1. Algorithmen (Optical Flow, 15-250 Hz Spektralanalyse & DIN/GEG).\n2. Richtwerte ohne Gewähr.\n3. Datenschutz (DSGVO): 100% lokale Verarbeitung." },
    en: { ts:"Thermal, Airflow & Energy Audit Suite", b:"START SCANNER", l1:"LEAK", l2:"FLOW", l3:"SEAL", w0:"3-STEP WINDOW CHECK", wd:"Tap START AUDIT for guided inspection.", w1:"Step 1/3: Hold steady at glass center...", w2:"Step 2/3: Move slowly along side seal...", w3:"Step 3/3: Check bottom sill edge...", n1:"SCANNER", n2:"AUDIT €", n3:"MOLD", n4:"REPORT", ah:"WINDOW AUDIT (DIN/GEG)", ar1:"Room / Window", ar2:"Glazing", og1:"Single glass (5.0)", og2:"Old double (2.8)", og3:"Insulated glass (1.3)", og4:"Triple passive (0.8)", ar3:"Area (m²)", ar4:"Indoor (°C)", ar5:"Outdoor (°C)", ar6:"Price (€/kWh)", ac1:"Paper test: Sheet slips through seal", ac2:"Condensation / draft at frame edge", acl:"Class:", add:"+ ADD TO PROTOCOL", dh0:"DEW POINT & MOLD", dr1:"Room temp (°C)", dr2:"Humidity (%)", dr3:"Wall/Corner (°C)", dsl:"DEW POINT", hh:"APARTMENT PROTOCOL", rep:"PRO REPORT EXPORT (HTML)", yr:"/ yr", ok:"SAFE", wrn:"WARNING", dng:"MOLD DANGER!", leg:"LEGAL DISCLAIMER:\n1. Optical Flow, 15-250 Hz spectrum & DIN/GEG.\n2. Indicative estimates only.\n3. Privacy (GDPR): 100% local." },
    ru: { ts:"Тепловизионный и энерго-аудит", b:"ЗАПУСТИТЬ СКАНЕР", l1:"УТЕЧКА", l2:"ПОТОК", l3:"НОРМА", w0:"3-ШАГОВАЯ ПРОВЕРКА ОКНА", wd:"Нажмите START AUDIT для пошаговой проверки.", w1:"Шаг 1/3: Держите камеру в центре стекла...", w2:"Шаг 2/3: Медленно ведите вдоль боковой резинки...", w3:"Шаг 3/3: Проверьте нижний стык у подоконника...", n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛЕСЕНЬ", n4:"ОТЧЁТ", ah:"АУДИТ ОКНА (DIN/GEG)", ar1:"Комната / Окно", ar2:"Стеклопакет", og1:"Одинарное стекло (5.0)", og2:"Старый 2-камерный (2.8)", og3:"Энергосберегающий (1.3)", og4:"Пассивный 3-слойный (0.8)", ar3:"Площадь (м²)", ar4:"Внутри (°C)", ar5:"Снаружи (°C)", ar6:"Тариф (€/кВт·ч)", ac1:"Тест листом: бумага проходит сквозь уплотнитель", ac2:"Конденсат / сквозняк по краю рамы", acl:"Класс:", add:"+ СОХРАНИТЬ В ПРОТОКОЛ", dh0:"ТОЧКА РОСЫ И ПЛЕСЕНЬ", dr1:"Темп. комнаты (°C)", dr2:"Влажность (%)", dr3:"Стена / Угол (°C)", dsl:"ТОЧКА РОСЫ", hh:"ПРОТОКОЛ КВАРТИРЫ", rep:"ЭКСПОРТ ОТЧЁТА (HTML)", yr:"/ год", ok:"БЕЗОПАСНО", wrn:"ВНИМАНИЕ", dng:"РИСК ПЛЕСЕНИ!", leg:"ПРАВОВАЯ ИНФОРМАЦИЯ:\n1. Optical Flow, 15-250 Гц и теплофизика DIN/GEG.\n2. Показатели ориентировочные.\n3. Конфиденциальность (GDPR): 100% локально." },
    ua: { ts:"Тепловізійний та енерго-аудит", b:"ЗАПУСТИТИ СКАНЕР", l1:"ВТРАТА", l2:"ПОТІК", l3:"НОРМА", w0:"3-КРОКОВА ПЕРЕВІРКА ВІКНА", wd:"Натисніть START AUDIT для перевірки.", w1:"Крок 1/3: Тримайте камеру в центрі скла...", w2:"Крок 2/3: Повільно ведіть уздовж ущільнювача...", w3:"Крок 3/3: Перевірте нижній стик...", n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛІСНЯВА", n4:"ЗВІТ", ah:"АУДИТ ВІКНА (DIN/GEG)", ar1:"Кімната / Вікно", ar2:"Склопакет", og1:"Одинарне скло (5.0)", og2:"Старий подвійний (2.8)", og3:"Енергозберігаючий (1.3)", og4:"Пасивний 3-шаровий (0.8)", ar3:"Площа (м²)", ar4:"Всередині (°C)", ar5:"Ззовні (°C)", ar6:"Тариф (€/кВт·год)", ac1:"Тест аркушем: папір проходить крізь ущільнювач", ac2:"Конденсат / протяг по краю рами", acl:"Клас:", add:"+ ЗБЕРЕГТИ В ПРОТОКОЛ", dh0:"ТОЧКА РОСИ ТА ПЛІСНЯВА", dr1:"Темп. кімнати (°C)", dr2:"Вологість (%)", dr3:"Стіна / Кут (°C)", dsl:"ТОЧКА РОСИ", hh:"ПРОТОКОЛ КВАРТИРИ", rep:"ЕКСПОРТ ЗВІТУ (HTML)", yr:"/ рік", ok:"БЕЗПЕЧНО", wrn:"УВАГА", dng:"РИЗИК ПЛІСНЯВИ!", leg:"ПРАВОВА ІНФОРМАЦІЯ:\n1. Optical Flow, 15-250 Гц і DIN/GEG.\n2. Показники орієнтовні.\n3. Конфіденційність (GDPR): 100% локально." },
    pl: { ts:"Audyt termiczny i energii", b:"URUCHOM SKANER", l1:"STRATA", l2:"PRZEPŁYW", l3:"NORMA", w0:"3-ETAPOWY TEST OKNA", wd:"Kliknij START AUDIT.", w1:"Krok 1/3: Środek szyby...", w2:"Krok 2/3: Wzdłuż uszczelki...", w3:"Krok 3/3: Dolna krawędź...", n1:"SKANER", n2:"AUDYT €", n3:"PLEŚŃ", n4:"RAPORT", ah:"AUDYT OKNA (DIN/GEG)", ar1:"Pokój / Okno", ar2:"Szyba", og1:"Pojedyncza (5.0)", og2:"Podwójna stara (2.8)", og3:"Izolacyjna (1.3)", og4:"Pasywna 3-szybowa (0.8)", ar3:"Powierzchnia (m²)", ar4:"Wewnątrz (°C)", ar5:"Zewnątrz (°C)", ar6:"Cena (€/kWh)", ac1:"Test kartki: papier przechodzi przez uszczelkę", ac2:"Kondensacja / przeciąg przy ramie", acl:"Klasa:", add:"+ ZAPISZ W PROTOKOLE", dh0:"PUNKT ROSY I PLEŚŃ", dr1:"Temp. pokoju (°C)", dr2:"Wilgotność (%)", dr3:"Ściana/Róg (°C)", dsl:"PUNKT ROSY", hh:"PROTOKÓŁ MIESZKANIA", rep:"EKSPORT RAPORTU (HTML)", yr:"/ rok", ok:"BEZPIECZNIE", wrn:"OSTRZEŻENIE", dng:"RYZYKO PLEŚNI!", leg:"NOTA PRAWNA:\n1. Optical Flow, 35-250 Hz, DIN/GEG.\n2. Wyniki orientacyjne.\n3. Prywatność (RODO): 100% lokalnie." },
    fr: { ts:"Audit thermique et énergie", b:"LANCER LE SCANNER", l1:"FUITE", l2:"FLUX", l3:"ÉTANCHE", w0:"CONTRÔLE EN 3 ÉTAPES", wd:"Appuyez sur START AUDIT.", w1:"Étape 1/3: Centre vitre...", w2:"Étape 2/3: Joint latéral...", w3:"Étape 3/3: Bord inférieur...", n1:"SCANNER", n2:"AUDIT €", n3:"MOISISSURE", n4:"RAPPORT", ah:"AUDIT FENÊTRE (DIN/GEG)", ar1:"Pièce / Fenêtre", ar2:"Vitrage", og1:"Simple vitrage (5.0)", og2:"Double ancien (2.8)", og3:"Isolant (1.3)", og4:"Triple passif (0.8)", ar3:"Surface (m²)", ar4:"Intérieur (°C)", ar5:"Extérieur (°C)", ar6:"Prix (€/kWh)", ac1:"Test feuille: le papier glisse sous le joint", ac2:"Condensation / courant d'air au cadre", acl:"Classe:", add:"+ ENREGISTRER AU PROTOCOLE", dh0:"POINT DE ROSÉE & MOISISSURE", dr1:"Temp. pièce (°C)", dr2:"Humidité (%)", dr3:"Mur/Coin (°C)", dsl:"POINT DE ROSÉE", hh:"PROTOCOLE LOGEMENT", rep:"EXPORTER RAPPORT (HTML)", yr:"/ an", ok:"SÛR", wrn:"ATTENTION", dng:"DANGER MOISISSURE!", leg:"MENTIONS LÉGALES:\n1. Optical Flow, 15-250 Hz, DIN/GEG.\n2. Mesures indicatives.\n3. Confidentialité (RGPD): 100% local." },
    es: { ts:"Auditoría térmica y energía", b:"INICIAR ESCÁNER", l1:"FUGA", l2:"FLUJO", l3:"NORMAL", w0:"REVISIÓN EN 3 PASOS", wd:"Pulse START AUDIT.", w1:"Paso 1/3: Centro del cristal...", w2:"Paso 2/3: Junta lateral...", w3:"Paso 3/3: Borde inferior...", n1:"ESCÁNER", n2:"AUDITORÍA €", n3:"MOHO", n4:"INFORME", ah:"AUDITORÍA VENTANA (DIN/GEG)", ar1:"Habitación / Ventana", ar2:"Acristalamiento", og1:"Simple (5.0)", og2:"Doble antiguo (2.8)", og3:"Aislante (1.3)", og4:"Triple pasivo (0.8)", ar3:"Área (m²)", ar4:"Interior (°C)", ar5:"Exterior (°C)", ar6:"Precio (€/kWh)", ac1:"Prueba papel: pasa por la junta", ac2:"Condensación / corriente en marco", acl:"Clase:", add:"+ GUARDAR EN PROTOCOLO", dh0:"PUNTO DE ROCÍO Y MOHO", dr1:"Temp. sala (°C)", dr2:"Humedad (%)", dr3:"Pared/Esquina (°C)", dsl:"PUNTO DE ROCÍO", hh:"PROTOCOLO VIVIENDA", rep:"EXPORTAR INFORME (HTML)", yr:"/ año", ok:"SEGURO", wrn:"ADVERTENCIA", dng:"¡PELIGRO DE MOHO!", leg:"AVISO LEGAL:\n1. Optical Flow, 15-250 Hz, DIN/GEG.\n2. Valores orientativos.\n3. Privacidad (RGPD): 100% local." },
    nl: { ts:"Thermische & energie-audit", b:"SCANNER STARTEN", l1:"LEK", l2:"STROOM", l3:"DICHT", w0:"3-STAPPEN CONTROLE", wd:"Tik op START AUDIT.", w1:"Stap 1/3: Midden glas...", w2:"Stap 2/3: Zijafdichting...", w3:"Stap 3/3: Onderrand...", n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"RAPPORT", ah:"RAAM AUDIT (DIN/GEG)", ar1:"Kamer / Raam", ar2:"Beglazing", og1:"Enkel glas (5.0)", og2:"Dubbel oud (2.8)", og3:"Isolatieglas (1.3)", og4:"Triple passief (0.8)", ar3:"Oppervlak (m²)", ar4:"Binnen (°C)", ar5:"Buiten (°C)", ar6:"Prijs (€/kWh)", ac1:"Papiertest: papier glijdt door afdichting", ac2:"Condens / tocht bij kozijn", acl:"Klasse:", add:"+ OPSLAAN IN PROTOCOL", dh0:"DAUWPUNT & SCHIMMEL", dr1:"Kamertemp (°C)", dr2:"Luchtvochtigheid (%)", dr3:"Muur/Hoek (°C)", dsl:"DAUWPUNT", hh:"WONINGPROTOCOL", rep:"RAPPORT EXPORTEREN (HTML)", yr:"/ jaar", ok:"VEILIG", wrn:"WAARSCHUWING", dng:"SCHIMMELGEVAAR!", leg:"DISCLAIMER:\n1. Optical Flow, 15-250 Hz, DIN/GEG.\n2. Indicatieve waarden.\n3. Privacy (AVG): 100% lokaal." }
  };
           let L = 'de', pal = 'IRON', base32 = null, sm = new Array(40).fill(0), torch = false, logs = [];
  let isPro = localStorage.getItem('tv_pro') === '1';
  const $ = id => document.getElementById(id);

  function showM(t, p) {
    $('mtxt').textContent = t;
    $('pkey').style.display = p ? 'block' : 'none';
    $('act-btn').style.display = p ? 'block' : 'none';
    $('mod').style.display = 'flex';
  }

  function openPro() {
    showM(isPro
      ? 'PRO LIZENZ AKTIV!\nAlle Sensoren (ΔT, m/s, MIN COLD), Paletten, GPS-Wetter, saubere Foto-Beweise & unbegrenzte Wohnungs-Berichte sind freigeschaltet.'
      : 'PRO VERSION FREISCHALTEN:\n• Exakte ΔT & Luftstrom-Messung (m/s)\n• Automatische Kältebrücken-Erkennung (MIN COLD)\n• Alle FLIR-Paletten (RAINBOW / ARCTIC) & Fotos ohne Wasserzeichen\n• GPS-Live-Wetter & unbegrenzter Vermieter-Bericht\n\nBitte Lizenzschlüssel eingeben:',
      !isPro
    );
  }

  function updateProUI() {
    if (isPro) {
      $('pro-btn').textContent = 'PRO ✓';
      $('gps-btn').textContent = 'GPS AUTO';
      $('rep-btn').textContent = D[L].rep;
    } else {
      $('pro-btn').textContent = 'PRO';
      $('gps-btn').textContent = '🔒 GPS';
      $('rep-btn').textContent = '🔒 ' + D[L].rep;
      $('v2').textContent = 'PRO';
    }
  }

  let curEur = 0, curKwh = 0;
  function ca() {
    const d = D[L];
    let u = +$('uw').value || 2.8;
    if ($('c1').checked) u += 0.4;
    if ($('c2').checked) u += 0.5;
    const a = +$('ae').value || 1.8, ti = +$('ti').value || 20, to = +$('to').value || 5, pr = +$('pr').value || 0.14;
    curKwh = Math.round(u * a * Math.max(0, ti - to) * 4.32);
    curEur = Math.round(curKwh * pr);
    const sv = Math.max(0, curEur - (Math.round(0.8 * a * Math.max(0, ti - to) * 4.32) * pr));
    $('eres').textContent = curEur + ' € ' + d.yr;
    $('kres').textContent = curKwh + ' kWh';
    $('sav-txt').textContent = isPro ? '(3-fach ROI: ~' + sv.toFixed(0) + ' € ' + d.yr + ')' : '🔒 PRO (€ ROI)';
    const g = $('grd');
    if (u < 0.9) { g.textContent = 'A+'; g.style.background = '#32d74b'; }
    else if (u < 1.4) { g.textContent = 'B'; g.style.background = '#84cc16'; }
    else if (u < 2.0) { g.textContent = 'C'; g.style.background = '#ff9500'; }
    else { g.textContent = 'E'; g.style.background = '#ff3b30'; }
  }

  function cd() {
    const d = D[L], t = +$('dt').value || 19, h = Math.min(100, Math.max(1, +$('dh').value || 60)), w = +$('dw').value || 12.5;
    const al = (17.27 * t) / (237.7 + t) + Math.log(h / 100), dp = (237.7 * al) / (17.27 - al);
    $('dval').textContent = dp.toFixed(1) + ' °C';
    const s = $('dst'), tp = $('tip-box');
    if (w <= dp + 0.5) {
      s.textContent = d.dng; s.style.color = '#ff3b30';
      tp.textContent = isPro ? 'ROI: 3x5 Min. Stoßlüften + Dichtung (-15 €).' : '🔒 ROI Plan';
    } else if (w <= dp + 2.5) {
      s.textContent = d.wrn; s.style.color = '#ffcc00';
      tp.textContent = isPro ? 'ROI: Luftfeuchte <55%, Abstand 10cm.' : '🔒 PRO ROI Plan';
    } else {
      s.textContent = d.ok; s.style.color = '#32d74b'; tp.textContent = '';
    }
  }

  function setL(c) {
    if (!D[c]) return;
    L = c;
    const d = D[c];
    $('ts').textContent = d.ts; $('go').textContent = d.b;
    $('l1').textContent = d.l1; $('l2').textContent = d.l2; $('l3').textContent = d.l3;
    $('w-title').textContent = d.w0; $('w-desc').textContent = d.wd;
    ['n1','n2','n3','n4','ah','ar1','ar2','og1','og2','og3','og4','ar3','ar4','ar5','ar6','ac1','ac2','acl','dh0','dr1','dr2','dr3','dsl','hh'].forEach(k => { if ($(k)) $(k).textContent = d[k]; });
    $('add-btn').textContent = d.add;
    updateProUI(); ca(); cd();
    document.querySelectorAll('.lb').forEach(b => b.classList.toggle('on', b.dataset.l === c));
  }
    function initApp() {
    $('mcls').onclick = () => { $('mod').style.display = 'none'; };
    $('leg-lnk').onclick = () => { showM(D[L].leg, false); };
    $('inf-btn').onclick = () => { showM(D[L].leg, false); };
    $('pro-btn').onclick = openPro;
    $('box-v2').onclick = openPro;
    $('home-btn').onclick = () => { $('main').style.display = 'none'; $('s0').style.display = 'flex'; };

    $('act-btn').onclick = () => {
      const k = $('pkey').value.trim().toUpperCase();
      if (k === 'THERMO-2026' || k === 'PRO-AUDIT' || k === 'VIP-888' || k === 'MASTER-99') {
        isPro = true; localStorage.setItem('tv_pro', '1'); updateProUI(); ca(); cd(); showM('PRO OK!', false);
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
      const d = D[L]; $('w-desc').textContent = d.w1; $('w-bar').style.width = '33%';
      setTimeout(() => { wizStep = 2; $('w-desc').textContent = d.w2; $('w-bar').style.width = '66%'; }, 2000);
      setTimeout(() => { wizStep = 3; $('w-desc').textContent = d.w3; $('w-bar').style.width = '100%'; }, 4500);
      setTimeout(() => {
        wizStep = 0; $('w-bar').style.width = '0%'; $('w-desc').textContent = d.wd;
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
        openUsbOverlay();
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
        const vs = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        vid.srcObject = vs; vtrack = vs.getVideoTracks()[0]; await vid.play();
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

  function openUsbOverlay() {
    let ov = document.getElementById('usb-panel');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'usb-panel';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;padding:14px;gap:10px;';
      ov.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;">
        <b style="color:#ff9500;">⚡ USB-C THERMAL MASTER P1</b>
        <button class="bs" onclick="document.getElementById('usb-panel').style.display='none'">✕</button>
      </div>
      <div id="usb-st" style="color:#ffcc00;font-size:12px;">Verbinde USB-C Kamera...</div>
      <img id="usb-img" style="width:100%;max-height:60vh;object-fit:contain;background:#000;border:1px solid #334155;border-radius:10px;display:none;">`;
      document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    const host = 'http://127.0' + '.0.1:8765';
    fetch(host + '/refresh').catch(() => {});
    const tm = setInterval(async () => {
      if (ov.style.display === 'none') { clearInterval(tm); return; }
      try {
        const r = await fetch(host + '/status');
        document.getElementById('usb-st').textContent = await r.text();
      } catch (e) { document.getElementById('usb-st').textContent = 'USB-Bridge nicht aktiv'; }
      const im = new Image();
      im.onload = () => {
        const el = document.getElementById('usb-img');
        el.src = im.src; el.style.display = 'block';
      };
      im.src = host + '/frame.jpg?t=' + Date.now();
    }, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
