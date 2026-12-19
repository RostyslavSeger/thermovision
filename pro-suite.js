(function() {
  'use strict';
  // Тихий alert (в TWA alert блокирует UI)
  window.alert = function(m) { console.log('ALERT:', m); };

  var LANG = {
    de: {
      sub:"Wärmebild-, Luftstrom- & Energie-Audit", start:"SCANNER STARTEN", leak:"LECK", flow:"STROM", seal:"DICHT",
      w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT für geführte Prüfung.", w1:"Schritt 1/3: Kamera ruhig auf Glasmitte halten...", w2:"Schritt 2/3: Langsam an seitlicher Dichtung führen...", w3:"Schritt 3/3: Untere Kante / Fensterbank prüfen...",
      n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung",
      og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)",
      ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht durch Dichtung", ac2:"Kondenswasser / Zugluft an Rahmenkante",
      acl:"Klasse:", add:"+ IN PROTOKOLL SPEICHERN", dh0:"TAUPUNKT & SCHIMMEL", dr1:"Raumtemp (°C)", dr2:"Luftfeuchte (%)", dr3:"Wand/Ecke (°C)",
      dsl:"TAUPUNKT", hh:"WOHNUNGS-PROTOKOLL", rep:"B2B BERICHT (PDF)", yr:"/ Jahr", ok:"SICHER", wrn:"WARNUNG", dng:"SCHIMMEL-GEFAHR!",
      leg:"RECHTLICHER HINWEIS: 100% lokale Verarbeitung (DSGVO).", gBtn:"📖 VOLLSTÄNDIGE ANLEITUNG",
      gTxt:"BEDIENUNGSANLEITUNG THERMOVISION PRO:\n1. SCANNER: Zugluft (LECK % & STROM m/s), MIN COLD & FLIR-Paletten.\n2. AUDIT €: 3-Schritt-Check & Wärmeverlust (kWh, €/Jahr).\n3. SCHIMMEL: Taupunkt (°C) & Schimmelrisiko.\n4. IR LAB: IR-Foto, Hot/Cold, Rohr-Spur & Vorher/Nachher.\n5. TESTS: DIN 4108-2 fRsi (<0.70 = Baumangel), VDE, Blower-Door (5s), Heizung dT, 6-Punkte-Abnahme & ROI.\n6. B2B: Firmenprofil, Unterschrift, GPS-Adresse, Angebot & PDF.",
      pTitle:"THERMOVISION PRO — B2B SUITE", p1:"1. DIN 4108-2 fRsi & VDE-Elektrocheck", p2:"2. IR-Labor & Rohr-Spur", p3:"3. White-Label PDF & Angebot",
      subM:"1 MONAT — 3,99 €", subY:"1 JAHR — 25,99 € (-46%)", keyH:"Oder Lizenzschlüssel eingeben:",
      labH:"IR-LABOR & THERMAL DIFF", loadB:"IR-Foto", spotB:"Hot/Cold", pipeB:"Rohr-Spur", labTip:"IR-Foto laden & 1. Vorher / 2. Nachher speichern.", b1:"1. Vorher", b2:"2. Nachher", dinB:"DIN PDF",
      tstH:"PRO DIAGNOSE-SUITE", t1:"1. DIN 4108-2 fRsi (Baumangel)", t2:"2. Elektro-Check (VDE)", t3:"3. Blower-Door Lite (5s)", t4:"4. Heizung dT-Abgleich", t5:"5. Wohnungsabnahme (6 Punkte)", t6:"6. Sanierungs-ROI",
      b2bH:"B2B FIRMENPROFIL & ANGEBOT", bh1:"1. Firmenprofil & Unterschrift", bh2:"2. Objekt-Pass (DIN 13187)", bh3:"3. Angebots-Kalkulator",
      savP:"Profil & Unterschrift speichern", clrS:"Löschen", addQ:"+ Position hinzufügen", expQ:"Angebot als PDF speichern",
      savPdf:"ALS PDF SPEICHERN / DRUCKEN", rDoc:"Thermografie- & Energieverlust-Protokoll", rQuo:"Kostenvoranschlag / Angebot (Netto)", rSig:"Unterschrift / Stempel"
    },
    en: {
      sub:"Thermal, Airflow & Energy Audit Suite", start:"START SCANNER", leak:"LEAK", flow:"FLOW", seal:"SEAL",
      w0:"3-STEP WINDOW CHECK", wd:"Tap START AUDIT for guided inspection.", w1:"Step 1/3: Hold steady at glass center...", w2:"Step 2/3: Move slowly along side seal...", w3:"Step 3/3: Check bottom sill edge...",
      n1:"SCANNER", n2:"AUDIT €", n3:"MOLD", n4:"REPORT", ah:"WINDOW AUDIT (DIN/GEG)", ar1:"Room / Window", ar2:"Glazing",
      og1:"Single glass (5.0)", og2:"Old double (2.8)", og3:"Insulated glass (1.3)", og4:"Triple passive (0.8)",
      ar3:"Area (m²)", ar4:"Indoor (°C)", ar5:"Outdoor (°C)", ar6:"Price (€/kWh)", ac1:"Paper test: Sheet slips through seal", ac2:"Condensation / draft at frame edge",
      acl:"Class:", add:"+ ADD TO PROTOCOL", dh0:"DEW POINT & MOLD", dr1:"Room temp (°C)", dr2:"Humidity (%)", dr3:"Wall/Corner (°C)",
      dsl:"DEW POINT", hh:"APARTMENT PROTOCOL", rep:"B2B REPORT (PDF)", yr:"/ yr", ok:"SAFE", wrn:"WARNING", dng:"MOLD DANGER!",
      leg:"LEGAL DISCLAIMER: 100% local processing (GDPR).", gBtn:"📖 COMPLETE USER GUIDE",
      gTxt:"USER GUIDE THERMOVISION PRO:\n1. SCANNER: Drafts (LEAK % & FLOW m/s), MIN COLD & FLIR palettes.\n2. AUDIT €: 3-step check & heat loss (kWh, €/year).\n3. MOLD: Dew point (°C) & mold risk.\n4. IR LAB: IR photo, Hot/Cold, Pipe Trace & Before/After.\n5. TESTS: DIN 4108-2 fRsi (<0.70 = defect), VDE, Blower-Door (5s), Heating dT, 6-Point Handover & ROI.\n6. B2B: Company header, signature, GPS address, quote & PDF.",
      pTitle:"THERMOVISION PRO — B2B SUITE", p1:"1. DIN 4108-2 fRsi & VDE Check", p2:"2. IR Lab & Pipe Trace", p3:"3. White-Label PDF & Quote",
      subM:"1 MONTH — 3.99 €", subY:"1 YEAR — 25.99 € (-46%)", keyH:"Or enter license key:",
      labH:"IR LAB & THERMAL DIFF", loadB:"IR Photo", spotB:"Hot/Cold", pipeB:"Pipe Trace", labTip:"Load IR photo & save 1. Before / 2. After.", b1:"1. Before", b2:"2. After", dinB:"DIN PDF",
      tstH:"PRO DIAGNOSTIC SUITE", t1:"1. DIN 4108-2 fRsi Defect Factor", t2:"2. Electrical Check (VDE)", t3:"3. Blower-Door Lite (5s)", t4:"4. Heating dT Balancing", t5:"5. Property Handover (6 Points)", t6:"6. Renovation ROI",
      b2bH:"B2B COMPANY PROFILE & QUOTE", bh1:"1. Company Profile & Signature", bh2:"2. Property Pass (DIN 13187)", bh3:"3. Quote Calculator",
      savP:"Save Profile & Signature", clrS:"Clear", addQ:"+ Add Quote Item", expQ:"Save Quote as PDF",
      savPdf:"SAVE AS PDF / PRINT", rDoc:"Thermography & Energy Loss Protocol", rQuo:"Cost Estimate / Quote (Net)", rSig:"Signature / Stamp"
    },
    ru: {
      sub:"Тепловизионный и энерго-аудит", start:"ЗАПУСТИТЬ СКАНЕР", leak:"УТЕЧКА", flow:"ПОТОК", seal:"НОРМА",
      w0:"3-ШАГОВАЯ ПРОВЕРКА ОКНА", wd:"Нажмите START AUDIT для пошаговой проверки.", w1:"Шаг 1/3: Держите камеру в центре стекла...", w2:"Шаг 2/3: Медленно ведите вдоль боковой резинки...", w3:"Шаг 3/3: Проверьте нижний стык у подоконника...",
      n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛЕСЕНЬ", n4:"ОТЧЁТ", ah:"АУДИТ ОКНА (DIN/GEG)", ar1:"Комната / Окно", ar2:"Стеклопакет",
      og1:"Одинарное стекло (5.0)", og2:"Старый 2-камерный (2.8)", og3:"Энергосберегающий (1.3)", og4:"Пассивный 3-слойный (0.8)",
      ar3:"Площадь (м²)", ar4:"Внутри (°C)", ar5:"Снаружи (°C)", ar6:"Тариф (€/кВт·ч)", ac1:"Тест листом: бумага проходит сквозь уплотнитель", ac2:"Конденсат / сквозняк по краю рамы",
      acl:"Класс:", add:"+ СОХРАНИТЬ В ПРОТОКОЛ", dh0:"ТОЧКА РОСЫ И ПЛЕСЕНЬ", dr1:"Темп. комнаты (°C)", dr2:"Влажность (%)", dr3:"Стена / Угол (°C)",
      dsl:"ТОЧКА РОСЫ", hh:"ПРОТОКОЛ КВАРТИРЫ", rep:"B2B ОТЧЁТ (PDF)", yr:"/ год", ok:"БЕЗОПАСНО", wrn:"ВНИМАНИЕ", dng:"РИСК ПЛЕСЕНИ!",
      leg:"ПРАВОВАЯ ИНФОРМАЦИЯ: 100% локальная обработка (GDPR).", gBtn:"📖 ПОЛНАЯ ИНСТРУКЦИЯ",
      gTxt:"ИНСТРУКЦИЯ THERMOVISION PRO:\n1. СКАНЕР: Сквозняки (УТЕЧКА % и ПОТОК м/с), MIN COLD и палитры FLIR.\n2. АУДИТ €: 3-шаговая проверка и потери тепла (кВт·ч, €/год).\n3. ПЛЕСЕНЬ: Точка росы (°C) и риск плесени.\n4. IR LAB: IR-фото, Hot/Cold, поиск труб и До/После.\n5. ТЕСТЫ: DIN 4108-2 fRsi (<0.70 = дефект), щиток VDE, Blower-Door (5с), батареи dT, приёмка (6 точек) и ROI.\n6. B2B: Шапка фирмы, подпись, GPS-адрес, смета и PDF.",
      pTitle:"THERMOVISION PRO — B2B ПАКЕТ", p1:"1. DIN 4108-2 fRsi и проверка щитка VDE", p2:"2. IR-Лаборатория и поиск труб", p3:"3. PDF-отчёты с подписью и сметой",
      subM:"1 МЕСЯЦ — 3,99 €", subY:"1 ГОД — 25,99 € (-46%)", keyH:"Или введите лицензионный ключ:",
      labH:"IR-ЛАБОРАТОРИЯ И THERMAL DIFF", loadB:"IR-Фото", spotB:"Hot/Cold", pipeB:"Поиск труб", labTip:"Загрузите IR-фото и нажмите 1. До / 2. После.", b1:"1. До", b2:"2. После", dinB:"Отчёт PDF",
      tstH:"ПРОФЕССИОНАЛЬНЫЕ ТЕСТЫ", t1:"1. Фактор промерзания fRsi (DIN 4108-2)", t2:"2. Инспекция электрощитка и PV (VDE)", t3:"3. Blower-Door Lite (тест 5 сек)", t4:"4. Балансировка батарей (dT-тест)", t5:"5. Приёмка квартиры (6 точек)", t6:"6. Калькулятор окупаемости (ROI)",
      b2bH:"B2B ПРОФИЛЬ ФИРМЫ И СМЕТА", bh1:"1. Данные компании и подпись", bh2:"2. Паспорт объекта (GPS / DIN)", bh3:"3. Калькулятор сметы работ",
      savP:"Сохранить профиль и подпись", clrS:"Очистить", addQ:"+ Добавить в смету", expQ:"Сохранить смету в PDF",
      savPdf:"СОХРАНИТЬ В PDF / ПЕЧАТЬ", rDoc:"Протокол термографии и теплопотерь", rQuo:"Смета на ремонтные работы (Нетто)", rSig:"Подпись / Печать"
    },
    ua: {
      sub:"Тепловізійний та енерго-аудит", start:"ЗАПУСТИТИ СКАНЕР", leak:"ВТРАТА", flow:"ПОТІК", seal:"НОРМА",
      w0:"3-КРОКОВА ПЕРЕВІРКА ВІКНА", wd:"Натисніть START AUDIT для перевірки.", w1:"Крок 1/3: Тримайте камеру в центрі скла...", w2:"Крок 2/3: Повільно ведіть уздовж ущільнювача...", w3:"Крок 3/3: Перевірте нижній стик...",
      n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛІСНЯВА", n4:"ЗВІТ", ah:"АУДИТ ВІКНА (DIN/GEG)", ar1:"Кімната / Вікно", ar2:"Склопакет",
      og1:"Одинарне скло (5.0)", og2:"Старий подвійний (2.8)", og3:"Енергозберігаючий (1.3)", og4:"Пасивний 3-шаровий (0.8)",
      ar3:"Площа (м²)", ar4:"Всередині (°C)", ar5:"Ззовні (°C)", ar6:"Тариф (€/кВт·год)", ac1:"Тест аркушем: папір проходить крізь ущільнювач", ac2:"Конденсат / протяг по краю рами",
      acl:"Клас:", add:"+ ЗБЕРЕГТИ В ПРОТОКОЛ", dh0:"ТОЧКА РОСИ ТА ПЛІСНЯВА", dr1:"Темп. кімнати (°C)", dr2:"Вологість (%)", dr3:"Стіна / Кут (°C)",
      dsl:"ТОЧКА РОСИ", hh:"ПРОТОКОЛ КВАРТИРИ", rep:"B2B ЗВІТ (PDF)", yr:"/ рік", ok:"БЕЗПЕЧНО", wrn:"УВАГА", dng:"РИЗИК ПЛІСНЯВИ!",
      leg:"ПРАВОВА ІНФОРМАЦІЯ: 100% локальна обробка (GDPR).", gBtn:"📖 ПОВНА ІНСТРУКЦІЯ",
      gTxt:"ІНСТРУКЦІЯ THERMOVISION PRO:\n1. СКАНЕР: Протяги (ВТРАТА % та ПОТІК м/с), MIN COLD та палітри FLIR.\n2. АУДИТ €: 3-крокова перевірка та втрати тепла (кВт·год, €/рік).\n3. ПЛІСНЯВА: Точка роси (°C) та ризик плісняви.\n4. IR LAB: IR-фото, Hot/Cold, пошук труб та До/Після.\n5. ТЕСТИ: DIN 4108-2 fRsi (<0.70 = дефект), щиток VDE, Blower-Door (5с), батареї dT, приймання (6 точок) та ROI.\n6. B2B: Шапка фірми, підпис, GPS-адреса, кошторис та PDF.",
      pTitle:"THERMOVISION PRO — B2B ПАКЕТ", p1:"1. DIN 4108-2 fRsi та перевірка щитка VDE", p2:"2. IR-Лабораторія та пошук труб", p3:"3. PDF-звіти з підписом та кошторисом",
      subM:"1 МІСЯЦЬ — 3,99 €", subY:"1 РІК — 25,99 € (-46%)", keyH:"Або введіть ліцензійний ключ:",
      labH:"IR-ЛАБОРАТОРІЯ І THERMAL DIFF", loadB:"IR-Фото", spotB:"Hot/Cold", pipeB:"Пошук труб", labTip:"Завантажте IR-фото та натисніть 1. До / 2. Після.", b1:"1. До", b2:"2. Після", dinB:"Звіт PDF",
      tstH:"ПРОФЕСІЙНІ ТЕСТИ", t1:"1. Фактор промерзання fRsi (DIN 4108-2)", t2:"2. Перевірка електрощитка і PV (VDE)", t3:"3. Blower-Door Lite (тест 5 сек)", t4:"4. Балансування батарей (dT)", t5:"5. Приймання квартири (6 точок)", t6:"6. Калькулятор окупності (ROI)",
      b2bH:"B2B ПРОФІЛЬ ФІРМИ ТА КОШТОРИС", bh1:"1. Дані компанії та підпис", bh2:"2. Паспорт об'єкта (GPS / DIN)", bh3:"3. Калькулятор кошторису",
      savP:"Зберегти профіль і підпис", clrS:"Очистити", addQ:"+ Додати до кошторису", expQ:"Зберегти кошторис у PDF",
      savPdf:"ЗБЕРЕГТИ У PDF / ДРУК", rDoc:"Протокол термографії та тепловтрат", rQuo:"Кошторис на роботи (Нетто)", rSig:"Підпис / Печатка"
    }
  };
  LANG.pl = LANG.en; LANG.fr = LANG.en; LANG.es = LANG.en; LANG.nl = LANG.de;

  var L = localStorage.getItem('tv_lang') || 'de';
  var pal = localStorage.getItem('tv_pal') || 'IRON';
  var sm = new Array(40).fill(0), torch = false, logs = [], quoteItems = [];
  var currentAirflowPct = 0, curEur = 0, curKwh = 0, isPro = localStorage.getItem('tv_pro') === '1';
  var $ = function(id) { return document.getElementById(id); };
  var biz = JSON.parse(localStorage.getItem('tv_biz') || '{"company":"","engineer":"","contact":"","orderNo":"","signData":""}');
  var pass = JSON.parse(localStorage.getItem('tv_pass') || '{"address":"","wind":"1.8 m/s","dinValid":"OK"}');
  var wakeLock = null, camStream = null, camDevices = [], camIndex = 0;

  function getT(c) { return LANG[c || L] || LANG.de; }
  function syncLang() {
    var b = document.querySelector('.lb.on');
    if (b && b.dataset && b.dataset.l && LANG[b.dataset.l]) L = b.dataset.l;
  }

  function applyLang(c) {
    if (!LANG[c]) return;
    var oldT = getT(L); L = c; var t = getT(c);
    localStorage.setItem('tv_lang', c);
    var ids = { ts:t.sub, go:t.start, l1:t.leak, l2:t.flow, l3:t.seal, 'w-title':t.w0, 'w-desc':t.wd, n1:t.n1, n2:t.n2, n3:t.n3, n4:t.n4, ah:t.ah, ar1:t.ar1, ar2:t.ar2, og1:t.og1, og2:t.og2, og3:t.og3, og4:t.og4, ar3:t.ar3, ar4:t.ar4, ar5:t.ar5, ar6:t.ar6, ac1:t.ac1, ac2:t.ac2, acl:t.acl, 'add-btn':t.add, dh0:t.dh0, dr1:t.dr1, dr2:t.dr2, dr3:t.dr3, dsl:t.dsl, hh:t.hh };
    Object.keys(ids).forEach(function(k) { if ($(k)) $(k).textContent = ids[k]; });
    var pairs = [];
    Object.keys(LANG.de).forEach(function(k) { if (t[k]) { pairs.push([LANG.de[k], t[k]]); pairs.push([oldT[k], t[k]]); } });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      var s = n.nodeValue.trim(); if (!s) continue;
      for (var i = 0; i < pairs.length; i++) { if (s === pairs[i][0]) { n.nodeValue = n.nodeValue.replace(pairs[i][0], pairs[i][1]); break; } }
    }
    if ($('s0-guide')) $('s0-guide').textContent = t.gBtn;
    updateProUI(); ca(); cd();
    document.querySelectorAll('.lb').forEach(function(b) { b.classList.toggle('on', b.dataset.l === c); });
  }

  function showM(txt, isBuy) {
    syncLang(); var t = getT();
    if (isBuy) {
      $('mtxt').innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><b style="color:#ffcc00;">THERMOVISION PRO</b><button onclick="document.getElementById(\'mod\').style.display=\'none\'" class="bs">X</button></div>' +
        '<div style="text-align:left;font-size:12px;margin-bottom:8px;padding:8px;background:rgba(255,255,255,0.05);border:1px solid #ff9500;border-radius:8px;"><b>' + t.pTitle + '</b><br>' + t.p1 + '<br>' + t.p2 + '<br>' + t.p3 + '</div>' +
        '<button id="sub-m-btn" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ff9500;border-radius:8px;background:#263248;color:#fff;font-weight:bold;">' + t.subM + '</button>' +
        '<button id="sub-y-btn" style="width:100%;padding:11px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;font-weight:bold;">' + t.subY + '</button>' +
        '<div style="font-size:11px;color:#94a3b8;text-align:center;margin-top:6px;">' + t.keyH + '</div>';
      setTimeout(function() {
        if ($('sub-m-btn')) $('sub-m-btn').onclick = function() { if (window.AndroidBilling && window.AndroidBilling.buyProPlan) window.AndroidBilling.buyProPlan('monthly-pro'); };
        if ($('sub-y-btn')) $('sub-y-btn').onclick = function() { if (window.AndroidBilling && window.AndroidBilling.buyProPlan) window.AndroidBilling.buyProPlan('yearly-pro'); };
      }, 20);
    } else {
      $('mtxt').style.cssText = 'text-align:left;white-space:pre-line;max-height:65vh;overflow-y:auto;font-size:12px;line-height:1.45;';
      $('mtxt').textContent = txt;
    }
    if ($('pkey')) { $('pkey').type = 'text'; $('pkey').style.display = isBuy ? 'block' : 'none'; }
    $('act-btn').style.display = isBuy ? 'block' : 'none';
    $('mod').style.display = 'flex';
  }

  function openPro() { showM(isPro ? 'PRO B2B LIZENZ AKTIV' : '', !isPro); }
  function updateProUI() {
    var t = getT();
    if (isPro) { $('pro-btn').textContent = 'PRO OK'; $('gps-btn').textContent = 'GPS AUTO'; $('rep-btn').textContent = t.rep; }
    else { $('pro-btn').textContent = 'PRO'; $('gps-btn').textContent = 'GPS (PRO)'; $('rep-btn').textContent = 'PRO: ' + t.rep; $('v2').textContent = 'PRO'; }
  }

  function ca() {
    var t = getT(), u = +$('uw').value || 2.8;
    if ($('c1').checked) u += 0.4; if ($('c2').checked) u += 0.5;
    var a = +$('ae').value || 1.8, ti = +$('ti').value || 20, to = +$('to').value || 5, pr = +$('pr').value || 0.14;
    curKwh = Math.round(u * a * Math.max(0, ti - to) * 4.32); curEur = Math.round(curKwh * pr);
    var sv = Math.max(0, curEur - (Math.round(0.8 * a * Math.max(0, ti - to) * 4.32) * pr));
    $('eres').textContent = curEur + ' € ' + t.yr; $('kres').textContent = curKwh + ' kWh';
    $('sav-txt').textContent = isPro ? '(3x ROI: ~' + sv.toFixed(0) + ' € ' + t.yr + ')' : 'PRO (€ ROI)';
    var g = $('grd');
    if (u < 0.9) { g.textContent = 'A+'; g.style.background = '#32d74b'; }
    else if (u < 1.4) { g.textContent = 'B'; g.style.background = '#84cc16'; }
    else if (u < 2.0) { g.textContent = 'C'; g.style.background = '#ff9500'; }
    else { g.textContent = 'E'; g.style.background = '#ff3b30'; }
  }

  function cd() {
    var t = getT(), rt = +$('dt').value || 19, h = Math.min(100, Math.max(1, +$('dh').value || 60)), w = +$('dw').value || 12.5;
    var al = (17.27 * rt) / (237.7 + rt) + Math.log(h / 100), dp = (237.7 * al) / (17.27 - al);
    $('dval').textContent = dp.toFixed(1) + ' °C';
    var s = $('dst'), tp = $('tip-box');
    if (w <= dp + 0.5) { s.textContent = t.dng; s.style.color = '#ff3b30'; tp.textContent = isPro ? 'ROI: 3x5 Min. (-15 €).' : 'ROI (PRO)'; }
    else if (w <= dp + 2.5) { s.textContent = t.wrn; s.style.color = '#ffcc00'; tp.textContent = isPro ? 'ROI: <55% RH.' : 'ROI (PRO)'; }
    else { s.textContent = t.ok; s.style.color = '#32d74b'; tp.textContent = ''; }
  }

  function syncBiz() {
    if ($('b2b-comp')) biz.company = $('b2b-comp').value.trim();
    if ($('b2b-eng')) biz.engineer = $('b2b-eng').value.trim();
    if ($('b2b-cont')) biz.contact = $('b2b-cont').value.trim();
    if ($('b2b-ord')) biz.orderNo = $('b2b-ord').value.trim();
    if ($('pass-addr')) pass.address = $('pass-addr').value.trim();
    if ($('sig-cv') && $('sig-cv').dataset.signed === '1') biz.signData = $('sig-cv').toDataURL('image/png');
    localStorage.setItem('tv_biz', JSON.stringify(biz));
    localStorage.setItem('tv_pass', JSON.stringify(pass));
  }

  function makeHeader() {
    syncBiz();
    return '<div style="border-bottom:3px solid #ea580c;padding-bottom:8px;margin-bottom:12px;">' +
      '<b style="font-size:18px;">' + (biz.company || 'ThermoVision PRO Bauthermografie') + '</b><br>' +
      '<span style="font-size:12px;color:#334155;">' + (biz.engineer ? 'Ing: ' + biz.engineer + ' | ' : '') + (biz.contact ? biz.contact + ' | ' : '') + (biz.orderNo ? 'Auftrag: ' + biz.orderNo : '') + '</span><br>' +
      '<span style="font-size:11px;color:#475569;">' + (pass.address ? pass.address + ' | ' : '') + 'DIN EN 13187: ' + $('ti').value + '°C / ' + $('to').value + '°C | ' + new Date().toLocaleString() + '</span></div>';
  }

  function makeFooter() {
    syncBiz(); var t = getT();
    var img = biz.signData ? '<img src="' + biz.signData + '" style="height:64px;border-bottom:1px solid #000;display:block;">' : '<div style="height:45px;border-bottom:1px solid #000;width:200px;"></div>';
    return '<div style="margin-top:20px;padding-top:10px;border-top:1px solid #cbd5e1;font-size:11px;">' + img + '<span>' + t.rSig + ' (' + (biz.engineer || biz.company || 'PRO') + ')</span></div>';
  }

  function buildPdfFile(canvas, filename) {
    var bin = atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var enc = new TextEncoder(), chunks = new Array(), offs = new Array(), pos = 0;
    function wStr(s) { var b = enc.encode(s); chunks.push(b); pos += b.length; }
    wStr('%PDF-1.4\n');
    offs.push(pos); wStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offs.push(pos); wStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    offs.push(pos); wStr('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
    offs.push(pos); wStr('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\n
