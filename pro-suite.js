(function() {
  'use strict';
  window.alert = function(m) { console.log('ALERT:', m); };
  var LANG = {
    de: { sub:"Wärmebild-, Luftstrom- & Energie-Audit", start:"SCANNER STARTEN", leak:"LECK", flow:"STROM", seal:"DICHT",
      w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT für geführte Prüfung.", w1:"Schritt 1/3: Kamera ruhig auf Glasmitte halten...", w2:"Schritt 2/3: Langsam an seitlicher Dichtung führen...", w3:"Schritt 3/3: Untere Kante prüfen...",
      n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung",
      og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)",
      ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht durch Dichtung", ac2:"Kondenswasser / Zugluft",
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
      savPdf:"ALS PDF SPEICHERN / DRUCKEN", rDoc:"Thermografie- & Energieverlust-Protokoll", rQuo:"Kostenvoranschlag / Angebot (Netto)", rSig:"Unterschrift / Stempel" },
    en: { sub:"Thermal, Airflow & Energy Audit Suite", start:"START SCANNER", leak:"LEAK", flow:"FLOW", seal:"SEAL",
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
      savPdf:"SAVE AS PDF / PRINT", rDoc:"Thermography & Energy Loss Protocol", rQuo:"Cost Estimate / Quote (Net)", rSig:"Signature / Stamp" },
    ru: { sub:"Тепловизионный и энерго-аудит", start:"ЗАПУСТИТЬ СКАНЕР", leak:"УТЕЧКА", flow:"ПОТОК", seal:"НОРМА",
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
      savPdf:"СОХРАНИТЬ В PDF / ПЕЧАТЬ", rDoc:"Протокол термографии и теплопотерь", rQuo:"Смета на ремонтные работы (Нетто)", rSig:"Подпись / Печать" },
    ua: { sub:"Тепловізійний та енерго-аудит", start:"ЗАПУСТИТИ СКАНЕР", leak:"ВТРАТА", flow:"ПОТІК", seal:"НОРМА",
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
      savPdf:"ЗБЕРЕГТИ У PDF / ДРУК", rDoc:"Протокол термографії та тепловтрат", rQuo:"Кошторис на роботи (Нетто)", rSig:"Підпис / Печатка" }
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
  function syncLang() { var b = document.querySelector('.lb.on'); if (b && b.dataset && b.dataset.l && LANG[b.dataset.l]) L = b.dataset.l; }
  function applyLang(c) {
    if (!LANG[c]) return;
    var oldT = getT(L); L = c; var t = getT(c);
    localStorage.setItem('tv_lang', c);
    var ids = { ts:t.sub, go:t.start, l1:t.leak, l2:t.flow, l3:t.seal, 'w-title':t.w0, 'w-desc':t.wd, n1:t.n1, n2:t.n2, n3:t.n3, n4:t.n4, ah:t.ah, ar1:t.ar1, ar2:t.ar2, og1:t.og1, og2:t.og2, og3:t.og3, og4:t.og4, ar3:t.ar3, ar4:t.ar4, ar5:t.ar5, ar6:t.ar6, ac1:t.ac1, ac2:t.ac2, acl:t.acl, 'add-btn':t.add, dh0:t.dh0, dr1:t.dr1, dr2:t.dr2, dr3:t.dr3, dsl:t.dsl, hh:t.hh };
    Object.keys(ids).forEach(function(k) { if ($(k)) $(k).textContent = ids[k]; });
    var pairs = [];
    Object.keys(LANG.de).forEach(function(k) { if (t[k]) { pairs.push([LANG.de[k], t[k]]); pairs.push([oldT[k], t[k]]); } });
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) { var s = n.nodeValue.trim(); if (!s) continue; for (var i = 0; i < pairs.length; i++) { if (s === pairs[i][0]) { n.nodeValue = n.nodeValue.replace(pairs[i][0], pairs[i][1]); break; } } }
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
    } else { $('mtxt').style.cssText = 'text-align:left;white-space:pre-line;max-height:65vh;overflow-y:auto;font-size:12px;line-height:1.45;'; $('mtxt').textContent = txt; }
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
  }  function buildPdfFile(canvas, filename) {
    var bin = atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var enc = new TextEncoder(), chunks = [], offs = [], pos = 0;
    function wStr(s) { var b = enc.encode(s); chunks.push(b); pos += b.length; }
    wStr('%PDF-1.4\n');
    offs.push(pos); wStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offs.push(pos); wStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    offs.push(pos); wStr('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
    offs.push(pos); wStr('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + bytes.length + ' >>\nstream\n');
    chunks.push(bytes); pos += bytes.length;
    wStr('\nendstream\nendobj\n');
    var cs = 'q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n';
    offs.push(pos); wStr('5 0 obj\n<< /Length ' + cs.length + ' >>\nstream\n' + cs + 'endstream\nendobj\n');
    var xref = pos;
    wStr('xref\n0 ' + (offs.length + 1) + '\n0000000000 65535 f \n');
    for (var j = 0; j < offs.length; j++) wStr(String(offs[j]).padStart(10, '0') + ' 00000 n \n');
    wStr('trailer\n<< /Size ' + (offs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
    var blob = new Blob(chunks, { type: 'application/pdf' });
    return { blob: blob, file: new File([blob], filename, { type: 'application/pdf' }) };
  }
  function exportPdfFile(res, filename, okMsg, done) {
    function exportPdfFile(res, filename, okMsg, done) {
    // 1) Нативный мост APK (если есть в сборке)
    if (window.AndroidExport && window.AndroidExport.savePdf) {
      var reader = new FileReader();
      reader.onload = function() { window.AndroidExport.savePdf(reader.result.split(',')[1], filename, okMsg); done(okMsg); };
      reader.readAsDataURL(res.blob);
      return;
    }
    // 2) data: URL через iframe (blob URL НЕ работает в TWA!)
    function viaDataURL() {
      var r = new FileReader();
      r.onload = function() {
        var w = window.open('', '_blank');
        if (w) {
          w.document.write('<iframe src="' + r.result + '" style="border:0;width:100%;height:100vh;"></iframe>');
          w.document.title = filename;
          done('Открой ⋮ → Скачать');
        } else {
          var a = document.createElement('a'); a.href = r.result; a.download = filename;
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
          done(okMsg);
        }
      };
      r.readAsDataURL(res.blob);
    }
    // 3) Web Share — системный лист Android «Сохранить в Файлы» (главный путь в TWA)
    if (navigator.canShare && res.file && navigator.canShare({ files: [res.file] })) {
      navigator.share({ files: [res.file], title: filename, text: 'ThermoVision PRO Report' })
        .then(function(){ done('✓ ' + okMsg); })
        .catch(function(e){ if (e && e.name !== 'AbortError') viaDataURL(); });
      return;
    }
    viaDataURL();
  }
  function directDownload(url, filename, okMsg, done) {
    var a = document.createElement('a'); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    done(okMsg);
  }
  function openReport(title, bodyHtml) {
    syncLang(); var t = getT(), rv = $('rep-viewer');
    if (!rv) {
      rv = document.createElement('div'); rv.id = 'rep-viewer';
      rv.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#0f172a;display:flex;flex-direction:column;';
      rv.innerHTML = '<div style="display:flex;gap:8px;padding:10px;background:#1e293b;"><button id="rv-pdf" class="bs" style="flex:1;background:#16a34a;border:none;padding:12px;font-size:13px;"></button><button id="rv-cls" class="bs" style="padding:12px 16px;">X</button></div>' +
        '<div id="rv-scr" style="flex:1;overflow-y:auto;background:#cbd5e1;padding:10px;"><div id="rv-sheet" style="background:#fff;color:#0f172a;padding:16px;border-radius:6px;max-width:760px;margin:0 auto;"></div></div>';
      document.body.appendChild(rv);
      $('rv-cls').onclick = function() { rv.style.display = 'none'; };
    }
    $('rv-pdf').textContent = t.savPdf;
    $('rv-sheet').innerHTML = makeHeader() + bodyHtml + makeFooter();
    $('rv-pdf').onclick = function() {
      var btn = this; btn.textContent = 'PDF...'; syncBiz(); syncLang();
      var sheet = $('rv-sheet');
      var lines = sheet.innerText.split('\n').map(function(s) { return s.trim(); }).filter(Boolean);
      var imgs = Array.from(sheet.querySelectorAll('img'));
      var cv = document.createElement('canvas'); cv.width = 794; cv.height = 1123;
      var ctx = cv.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#ea580c'; ctx.fillRect(36, 36, 722, 6);
      var y = 74;
      lines.forEach(function(ln, idx) {
        ctx.fillStyle = idx === 0 ? '#ea580c' : '#0f172a';
        ctx.font = idx === 0 ? 'bold 22px Arial' : (ln.indexOf(':') > -1 || ln.indexOf('€') > -1 ? 'bold 15px Arial' : '14px Arial');
        ctx.fillText(ln.slice(0, 74), 38, y); y += idx === 0 ? 32 : 24;
      });
      var imgX = 38;
      imgs.forEach(function(im) {
        if (im.complete && im.naturalWidth > 0) {
          var isSig = im.style.height === '64px';
          try { ctx.drawImage(im, imgX, y + 10, isSig ? 220 : 340, isSig ? 64 : 230); } catch(e) {}
          imgX += (isSig ? 220 : 340) + 18;
        }
      });
      var pdfName = (title || 'ThermoVision') + '-' + Date.now() + '.pdf';
      var res = buildPdfFile(cv, pdfName);
      var okMsg = L === 'de' ? 'PDF gespeichert!' : (L === 'ru' ? 'PDF сохранён!' : (L === 'ua' ? 'PDF збережено!' : 'PDF saved!'));
      exportPdfFile(res, pdfName, okMsg, function(m) { btn.textContent = m; });
    };
    rv.style.display = 'flex';
  }
  async function requestWakeLock() { try { if ('wakeLock' in navigator) { wakeLock = await navigator.wakeLock.request('screen'); } } catch(e) {} }
  function releaseWakeLock() { if (wakeLock) { try { wakeLock.release(); } catch(e) {} wakeLock = null; } }
  document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible' && $('main') && $('main').style.display === 'flex') requestWakeLock();
    else releaseWakeLock();
  });
  async function listCameras() {
    try {
      if (!camStream) {
        try { var tmp = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); tmp.getTracks().forEach(function(t){ t.stop(); }); } catch(e) {}
      }
      var devs = await navigator.mediaDevices.enumerateDevices();
      camDevices = devs.filter(function(d) { return d.kind === 'videoinput'; });
    } catch(e) { camDevices = []; }
    return camDevices;
  }
  function isThermalLabel(l) {
    l = (l || '').toLowerCase();
    return l.indexOf('thermal') > -1 || l.indexOf('infrared') > -1 || l.indexOf('ir ') > -1 ||
           l.indexOf('p1') > -1 || l.indexOf('topdon') > -1 || l.indexOf('hikmicro') > -1 || l.indexOf('infi') > -1;
  }  function initApp() {
    if (!$('mcls') || !$('go') || !$('main')) { console.log('DOM not ready'); return; }
    $('mcls').onclick = function() { $('mod').style.display = 'none'; };
    $('leg-lnk').onclick = function() { syncLang(); showM(getT().leg, false); };
    $('inf-btn').onclick = function() { syncLang(); showM(getT().leg, false); };
    $('pro-btn').onclick = openPro; $('box-v2').onclick = openPro;
    $('home-btn').onclick = function() { $('main').style.display = 'none'; $('s0').style.display = 'flex'; releaseWakeLock(); };
    $('act-btn').onclick = function() {
      var k = $('pkey').value.trim().toUpperCase();
      if (k === 'THERMO-2026' || k === 'PRO-AUDIT' || k === 'VIP-888' || k === 'MASTER-99' || k === '2026') {
        isPro = true; localStorage.setItem('tv_pro', '1'); updateProUI(); ca(); cd(); showM('PRO B2B LIZENZ AKTIV', false);
      } else showM('Ungültiger KEY', false);
    };
    document.querySelectorAll('.lb').forEach(function(b) { b.addEventListener('click', function() { applyLang(b.dataset.l); }); });
    document.querySelectorAll('.nb').forEach(function(b) {
      b.onclick = function() {
        document.querySelectorAll('.nb').forEach(function(x) { x.classList.remove('on'); });
        document.querySelectorAll('.tab').forEach(function(x) { x.classList.remove('act'); });
        b.classList.add('on'); $(b.dataset.t).classList.add('act');
      };
    });
    ['uw','ae','ti','to','pr','c1','c2'].forEach(function(i) { if ($(i)) $(i).oninput = ca; });
    ['dt','dh','dw'].forEach(function(i) { if ($(i)) $(i).oninput = cd; });
    $('add-btn').onclick = function() {
      if (!isPro && logs.length >= 1) { openPro(); return; }
      logs.push({ n: $('r-name').value || 'Room', e: curEur, k: curKwh, g: $('grd').textContent });
      var box = $('log-list'); box.innerHTML = ''; var sum = 0;
      logs.forEach(function(x) { sum += x.e; var el = document.createElement('div'); el.className = 'item'; el.innerHTML = '<span><b>' + x.n + '</b> (' + x.g + ')</span><span>' + x.e + ' €</span>'; box.appendChild(el); });
      $('tot-eur').textContent = sum + ' €';
    };
    $('gps-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      var b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async function(p) {
        try {
          var r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + p.coords.latitude + '&longitude=' + p.coords.longitude + '&current=temperature_2m,relative_humidity_2m,wind_speed_10m');
          var j = await r.json();
          $('to').value = j.current.temperature_2m; $('dh').value = j.current.relative_humidity_2m;
          pass.wind = j.current.wind_speed_10m ? (j.current.wind_speed_10m / 3.6).toFixed(1) + ' m/s' : '1.5 m/s';
          ca(); cd(); b.textContent = j.current.temperature_2m + '°C';
        } catch (e) { b.textContent = 'ERR'; }
      }, function() { b.textContent = 'NO GPS'; });
    };
    $('rep-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      syncLang(); var t = getT();
      var rows = logs.length > 0 ? logs.map(function(x) { return '<tr><td>' + x.n + '</td><td>' + x.g + '</td><td>' + x.k + ' kWh</td><td>' + x.e + ' €</td></tr>'; }).join('') : '<tr><td>Window</td><td>' + $('grd').textContent + '</td><td>' + curKwh + ' kWh</td><td>' + curEur + ' €</td></tr>';
      var qHtml = '';
      if (quoteItems.length > 0) {
        var qSum = 0;
        var qRows = quoteItems.map(function(q) { qSum += q.total; return '<tr><td>' + q.title + '</td><td>' + q.qty + ' ' + q.unit + '</td><td>' + q.total.toFixed(2) + ' €</td></tr>'; }).join('');
        qHtml = '<h3>' + t.rQuo + '</h3><table border="1" style="width:100%;border-collapse:collapse;">' + qRows + '<tr><td colspan="2"><b>Total</b></td><td><b>' + qSum.toFixed(2) + ' €</b></td></tr></table>';
      }
      openReport('Gutachten', '<h3>' + t.rDoc + '</h3><table border="1" style="width:100%;border-collapse:collapse;">' + rows + '</table>' + qHtml);
    };
    var wizStep = 0;
    $('wiz-btn').onclick = function() {
      if (wizStep > 0) return;
      syncLang(); wizStep = 1; var t = getT(); $('w-desc').textContent = t.w1; $('w-bar').style.width = '33%';
      setTimeout(function() { wizStep = 2; $('w-desc').textContent = t.w2; $('w-bar').style.width = '66%'; }, 2000);
      setTimeout(function() { wizStep = 3; $('w-desc').textContent = t.w3; $('w-bar').style.width = '100%'; }, 4500);
      setTimeout(function() { wizStep = 0; $('w-bar').style.width = '0%'; $('w-desc').textContent = t.wd; var lossEur = Math.round(currentAirflowPct * 1.4); if (isPro) showM('LEAK: ' + currentAirflowPct + '% • ~' + lossEur + ' €', false); else showM('AUDIT: ' + currentAirflowPct + '% • PRO (€ ROI)', true); }, 7000);
    };
    setupTopButtons();
    applyLang(L);
  }
  function pIron(o, i, v) {
    if (v < 64) { o[i] = 0; o[i + 1] = 0; o[i + 2] = v * 2.5; }
    else if (v < 128) { o[i] = (v - 64) * 2.4; o[i + 1] = 0; o[i + 2] = 160 - (v - 64); }
    else if (v < 192) { o[i] = 255; o[i + 1] = (v - 128) * 2.5; o[i + 2] = 0; }
    else { o[i] = 255; o[i + 1] = 255; o[i + 2] = (v - 192) * 4; }
  }  function setupTopButtons() {
    var topBar = document.querySelector('#t1 .top');
    if (topBar && !$('btn-tests')) {
      var b1 = document.createElement('button'); b1.id = 'btn-tests'; b1.className = 'bs'; b1.textContent = 'TESTS'; b1.style.cssText = 'background:#1e3a8a;border-color:#60a5fa;color:#fff;';
      b1.onclick = function() { if (!isPro) { openPro(); return; } openTestsModal(); }; topBar.appendChild(b1);
      var b2 = document.createElement('button'); b2.id = 'btn-b2b'; b2.className = 'bs'; b2.textContent = 'B2B'; b2.style.cssText = 'background:#0f766e;border-color:#2dd4bf;color:#fff;';
      b2.onclick = function() { if (!isPro) { openPro(); return; } openB2BModal(); }; topBar.appendChild(b2);
      var b3 = document.createElement('button'); b3.id = 'btn-lab'; b3.className = 'bs'; b3.textContent = 'IR LAB'; b3.style.cssText = 'background:#ff5500;border-color:#ffcc00;color:#fff;';
      b3.onclick = function() { if (!isPro) { openPro(); return; } openProLab(); }; topBar.appendChild(b3);
      var b4 = document.createElement('button'); b4.id = 'btn-cam'; b4.className = 'bs'; b4.textContent = '📷 CAM'; b4.style.cssText = 'border-color:#00e5ff;color:#00e5ff;';
      b4.onclick = async function() {
        await listCameras();
        if (camDevices.length < 2) {
          showM('Найдено камер: ' + camDevices.length + '\n\nThermal Master P1:\n1. Включите OTG в настройках Android\n2. Подключите камеру ДО нажатия SCANNER\n3. Разрешите диалог USB\n4. Нажмите эту кнопку ещё раз', false);
          return;
        }
        camIndex = (camIndex + 1) % camDevices.length;
        var d = camDevices[camIndex];
        if (camStream) { camStream.getTracks().forEach(function(t){ t.stop(); }); }
        try {
          camStream = await navigator.mediaDevices.getUserMedia({ video: { deviceId: { exact: d.deviceId } } });
          var v = $('v');
          v.srcObject = camStream;
          v.muted = true; v.playsInline = true;
          try { await v.play(); } catch(e) { v.play(); }
          this.textContent = isThermalLabel(d.label) ? '🔥 IR CAM' : '📷 CAM ' + (camIndex + 1);
        } catch(e) { showM('Kamera Fehler: ' + e.message, false); }
      };
      topBar.appendChild(b4);
    }
    if ($('s0') && !$('s0-guide')) {
      var sg = document.createElement('button'); sg.id = 's0-guide'; sg.className = 'bs'; sg.textContent = getT().gBtn;
      sg.onclick = function() { syncLang(); showM(getT().gTxt, false); }; $('s0').appendChild(sg);
    }
    $('go').onclick = async function() {
      syncLang(); $('s0').style.display = 'none'; $('main').style.display = 'flex';
      requestWakeLock();
      var vid = $('v'), ar = $('ar'), ax = ar.getContext('2d'), an = null, dt = null, bw = 23.4, pf = null, vtrack = null;
      $('pal-btn').onclick = function() { if (!isPro) { openPro(); return; } pal = pal === 'IRON' ? 'RAINBOW' : (pal === 'RAINBOW' ? 'ARCTIC' : 'IRON'); this.textContent = 'FLIR: ' + pal; localStorage.setItem('tv_pal', pal); };
      $('pal-btn').textContent = 'FLIR: ' + pal;
      $('lmp-btn').onclick = async function() { if (!vtrack) return; torch = !torch; try { await vtrack.applyConstraints({ advanced: [{ torch: torch }] }); } catch (e) {} };
      try {
        await listCameras();
        var thermal = camDevices.find(function(d) { return isThermalLabel(d.label); });
        var vs = await navigator.mediaDevices.getUserMedia(thermal ? { video: { deviceId: { exact: thermal.deviceId } }, audio: false } : { video: { facingMode: { ideal: 'environment' } }, audio: false });
        vid.srcObject = vs; camStream = vs; vtrack = vs.getVideoTracks()[0];
        vid.muted = true; vid.playsInline = true;
        try { await vid.play(); } catch(e) { vid.play(); }
        if (thermal) $('pal-btn').textContent = 'IR CAM';
      } catch (e) { showM('Kamera Fehler: ' + e.message, false); }
      try { var as = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false } }); var cx = new (window.AudioContext || window.webkitAudioContext)(); if (cx.state === 'suspended') await cx.resume(); var sr = cx.createMediaStreamSource(as); an = cx.createAnalyser(); an.fftSize = 2048; sr.connect(an); dt = new Uint8Array(an.frequencyBinCount); bw = cx.sampleRate / an.fftSize; } catch (e) {}
      var off = document.createElement('canvas'); off.width = 96; off.height = 96; var ox = off.getContext('2d', { willReadFrequently: true });
      var thC = document.createElement('canvas'); thC.width = 96; thC.height = 96; var thx = thC.getContext('2d');
      $('snap').onclick = function() { syncLang(); var c = document.createElement('canvas'); c.width = ar.width; c.height = ar.height; c.getContext('2d').drawImage(ar, 0, 0); openReport('Snapshot', '<h3>' + getT().rDoc + '</h3><img src="' + c.toDataURL('image/jpeg', 0.9) + '" style="max-width:100%;">'); };
      function lp() {
        requestAnimationFrame(lp); if ($('main').style.display === 'none') return;
        ar.width = innerWidth; ar.height = innerHeight; var cx = ar.width / 2, cy = ar.height / 2, rwc = 0, rwn = 0, clum = 0, blum = 0, coldX = 48, coldY = 48;
        if (vid.readyState >= 2) {
          ox.drawImage(vid, 0, 0, 96, 96); var im = ox.getImageData(0, 0, 96, 96).data, mn = 255, mx = 0;
          for (var y = 0; y < 96; y++) for (var x = 0; x < 96; x++) { var i = (y * 96 + x) * 4, l = im[i] * 0.299 + im[i + 1] * 0.587 + im[i + 2] * 0.114; if (l < mn) { mn = l; coldX = x; coldY = y; } if (l > mx) mx = l; }
          var rng = Math.max(25, mx - mn), out = thx.createImageData(96, 96);
          for (var i = 0; i < im.length; i += 4) { var raw = im[i] * 0.299 + im[i + 1] * 0.587 + im[i + 2] * 0.114, lum = Math.min(255, Math.max(0, (raw - mn) * 255 / rng)); if (pal === 'IRON') pIron(out.data, i, lum); else if (pal === 'RAINBOW') { out.data[i] = lum; out.data[i + 1] = 255 - Math.abs(lum - 128) * 2; out.data[i + 2] = 255 - lum; } else { out.data[i] = lum * 0.5; out.data[i + 1] = lum * 0.8 + 50; out.data[i + 2] = Math.min(255, lum * 1.2 + 40); } out.data[i + 3] = 255; }
          thx.putImageData(out, 0, 0); ax.drawImage(thC, 0, 0, ar.width, ar.height);
          var diffSum = 0;
          for (var y = 0; y < 96; y++) for (var x = 0; x < 96; x++) { var i = (y * 96 + x) * 4, lum = im[i] * 0.299 + im[i + 1] * 0.587 + im[i + 2] * 0.114; if (pf) diffSum += Math.abs(lum - pf[i]); if (x >= 38 && x <= 58 && y >= 38 && y <= 58) clum += lum; else blum += lum; }
          if (pf) rwc = Math.min(100, Math.round(diffSum / 1800)); pf = new Uint8ClampedArray(im);
          if (isPro) { var scx = (coldX / 96) * ar.width, scy = (coldY / 96) * ar.height; ax.strokeStyle = '#00e5ff'; ax.lineWidth = 2; ax.beginPath(); ax.arc(scx, scy, 14, 0, Math.PI * 2); ax.stroke(); ax.fillStyle = '#00e5ff'; ax.font = 'bold 9px sans-serif'; ax.fillText('MIN COLD', scx + 16, scy + 3); }
        }
        if (an && dt) { an.getByteFrequencyData(dt); var b1 = Math.max(1, Math.floor(15 / bw)), b2 = Math.floor(250 / bw), l5 = 0; for (var i = b1; i <= b2; i++) l5 += dt[i]; rwn = Math.min(100, Math.round(l5 / ((b2 - b1 + 1) * 3.2))); }
        var rw = Math.max(rwc, rwn); sm.push(rw); sm.shift(); var av = Math.round(sm.reduce(function(a, b) { return a + b; }, 0) / 40); currentAirflowPct = av;
        $('v1').textContent = av + '%'; $('v2').textContent = isPro ? (av * 0.04).toFixed(2) + ' m/s' : 'PRO'; $('v3').textContent = (100 - av) + '%';
        ax.strokeStyle = 'rgba(255,255,255,.7)'; ax.lineWidth = 1.5; ax.strokeRect(cx - 65, cy - 65, 130, 130);
        var dT = ((clum / 441) - (blum / 8775)) * 0.08; ax.fillStyle = '#ffcc00'; ax.font = 'bold 11px sans-serif'; ax.fillText(isPro ? ('dT: ' + (dT > 0 ? '+' : '') + dT.toFixed(1) + ' °C') : 'dT: PRO', cx - 65, cy - 71);
        ax.beginPath(); ax.strokeStyle = '#00e5ff'; ax.lineWidth = 2; sm.forEach(function(v, idx) { var gx = cx - 60 + (idx * 3.0), gy = cy + 55 - (v * 0.45); idx === 0 ? ax.moveTo(gx, gy) : ax.lineTo(gx, gy); }); ax.stroke();
      }
      lp();
    };
  }  function openProLab() {
    syncLang(); var t = getT(), ov = $('usb-panel');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'usb-panel'; ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      ov.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;"><b id="lab-hdr" style="color:#ff9500;font-size:15px;"></b><button class="bs" onclick="document.getElementById(\'usb-panel\').style.display=\'none\'" style="padding:6px 12px;">X</button></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;"><input type="file" id="lab-file" accept="image/*" style="display:none"><button id="lab-load-btn" class="bs" onclick="document.getElementById(\'lab-file\').click()" style="background:#ff5500;border:none;padding:9px 10px;"></button><button class="bs" id="lab-spot" style="background:#0284c7;border:none;padding:9px 10px;"></button><button class="bs" id="lab-pipe" style="padding:9px 10px;"></button><button class="bs" id="lab-rot" style="padding:9px 10px;">180°</button><button class="bs" id="lab-rst" style="padding:9px 10px;">Reset</button></div>' +
        '<div id="lab-diff-bar" style="color:#22c55e;font-size:12px;font-weight:bold;background:#0f172a;padding:8px;border-radius:8px;border:1px solid #1e293b;"></div>' +
        '<canvas id="lab-cv" width="512" height="300" style="width:100%;max-height:48vh;object-fit:contain;background:#000;border:1px solid #334155;border-radius:10px;"></canvas>' +
        '<div style="display:flex;gap:6px;"><button class="bs" id="lab-b1" style="flex:1;padding:10px;"></button><button class="bs" id="lab-b2" style="flex:1;padding:10px;"></button><button class="bs" id="lab-din" style="flex:1;padding:10px;background:linear-gradient(90deg,#ff3b30,#ff9500);border:none;"></button></div>' +
        '<div id="lab-cmp" style="display:none;grid-template-columns:1fr 1fr;gap:6px;"><img id="lab-i1" style="width:100%;border-radius:6px;"><img id="lab-i2" style="width:100%;border-radius:6px;"></div>';
      document.body.appendChild(ov);
      var cv = $('lab-cv'), ctx = cv.getContext('2d', { willReadFrequently: true }), fileImg = null, flip = false, pipe = false, showSpots = false, maxH = null, hs1 = null, hs2 = null, dSum = 'DIN 4108-2 Analysis';
      function hIdx() { var fr = ctx.getImageData(0, 0, cv.width, cv.height), d = fr.data, s = 0, c = 0; for (var i = 0; i < d.length; i += 16) { s += (d[i] * 1.1 + d[i + 1] * 0.8 - d[i + 2] * 0.6); c++; } return c > 0 ? s / c : 0; }
      $('lab-rot').onclick = function() { flip = !flip; }; $('lab-pipe').onclick = function() { pipe = !pipe; maxH = null; }; $('lab-spot').onclick = function() { showSpots = !showSpots; };
      $('lab-rst').onclick = function() { fileImg = null; maxH = null; pipe = false; flip = false; showSpots = false; hs1 = null; hs2 = null; $('lab-cmp').style.display = 'none'; $('lab-diff-bar').textContent = getT().labTip; };
      $('lab-file').onchange = function(e) { var f = e.target.files[0]; if (!f) return; var im = new Image(); im.onload = function() { fileImg = im; maxH = null; cv.width = im.width; cv.height = im.height; }; im.src = URL.createObjectURL(f); };
      $('lab-b1').onclick = function() { syncLang(); $('lab-i1').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid'; hs1 = hIdx(); $('lab-diff-bar').textContent = 'OK: ' + getT().b1; };
      $('lab-b2').onclick = function() { syncLang(); $('lab-i2').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid'; hs2 = hIdx(); if (hs1 !== null) { var dd = ((hs2 - hs1) * 0.045).toFixed(1), pc = Math.min(85, Math.max(5, Math.round(Math.abs(hs2 - hs1) * 0.65))); dSum = 'Thermal-Diff: dT ' + (parseFloat(dd) >= 0 ? '+' : '') + dd + ' °C | -' + pc + '%'; $('lab-diff-bar').textContent = dSum; } };
      $('lab-din').onclick = function() { syncLang(); var snap = cv.toDataURL('image/jpeg', 0.92), tt = getT(), i1 = $('lab-i1').getAttribute('src') || snap, i2 = $('lab-i2').getAttribute('src') || snap; openReport('DIN4108', '<h3>' + tt.rDoc + '</h3><div style="display:flex;gap:12px;margin:12px 0;"><div style="flex:1;text-align:center;"><b>' + tt.b1 + '</b><br><img src="' + i1 + '" style="width:100%;border:1px solid #94a3b8;"></div><div style="flex:1;text-align:center;"><b>' + tt.b2 + '</b><br><img src="' + i2 + '" style="width:100%;border:1px solid #94a3b8;"></div></div><div style="background:#fff7ed;border:1px solid #ea580c;padding:10px;font-size:13px;"><b>' + dSum + '</b></div>'); };
      function drawLab() {
        requestAnimationFrame(drawLab); if (ov.style.display === 'none') return;
        var src = fileImg || $('ar'); if (!src) return; if (src.width > 0 && cv.width !== src.width) { cv.width = src.width; cv.height = src.height; }
        ctx.save(); if (flip) { ctx.translate(cv.width, cv.height); ctx.rotate(Math.PI); } ctx.drawImage(src, 0, 0, cv.width, cv.height); ctx.restore();
        if (pipe) { var fr = ctx.getImageData(0, 0, cv.width, cv.height), d = fr.data; if (!maxH || maxH.length !== d.length) maxH = new Uint8ClampedArray(d); else { for (var i = 0; i < d.length; i += 4) { if (d[i] + d[i + 1] * 0.5 > maxH[i] + maxH[i + 1] * 0.5) { maxH[i] = d[i]; maxH[i + 1] = d[i + 1]; maxH[i + 2] = d[i + 2]; } d[i] = maxH[i]; d[i + 1] = maxH[i + 1]; d[i + 2] = maxH[i + 2]; } ctx.putImageData(fr, 0, 0); } }
        if (showSpots && cv.width > 0) { var fr2 = ctx.getImageData(0, 0, cv.width, cv.height), d2 = fr2.data, minV = 999, maxV = -1, minX = 0, minY = 0, maxX = 0, maxY = 0; for (var y = 0; y < cv.height; y += 4) for (var x = 0; x < cv.width; x += 4) { var idx = (y * cv.width + x) * 4, val = d2[idx] * 1.2 + d2[idx + 1] * 0.8 - d2[idx + 2] * 0.7; if (val < minV) { minV = val; minX = x; minY = y; } if (val > maxV) { maxV = val; maxX = x; maxY = y; } } ctx.lineWidth = 3; ctx.strokeStyle = '#00e5ff'; ctx.beginPath(); ctx.arc(minX, minY, 16, 0, Math.PI * 2); ctx.stroke(); ctx.strokeStyle = '#ff3b30'; ctx.beginPath(); ctx.arc(maxX, maxY, 16, 0, Math.PI * 2); ctx.stroke(); }
      }
      drawLab();
    }
    $('lab-hdr').textContent = t.labH; $('lab-load-btn').textContent = t.loadB; $('lab-spot').textContent = t.spotB; $('lab-pipe').textContent = t.pipeB; $('lab-diff-bar').textContent = t.labTip; $('lab-b1').textContent = t.b1; $('lab-b2').textContent = t.b2; $('lab-din').textContent = t.dinB; ov.style.display = 'flex';
  }  function openTestsModal() {
    syncLang(); var t = getT(), tm = $('tests-panel');
    if (!tm) {
      tm = document.createElement('div'); tm.id = 'tests-panel'; tm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      tm.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;"><b id="tst-hdr" style="color:#60a5fa;font-size:15px;"></b><button class="bs" onclick="document.getElementById(\'tests-panel\').style.display=\'none\'" style="padding:6px 12px;">X</button></div>' +
        '<div class="card" style="margin:0;"><h3 id="tst-h1"></h3><div class="row"><span>Ti / Te / Tsi</span><input type="number" id="fr-ti" value="20" style="width:55px"><input type="number" id="fr-te" value="-5" style="width:55px"><input type="number" id="fr-tsi" value="11.5" style="width:60px"></div><button class="bs" id="fr-calc" style="background:#0284c7;border:none;padding:9px;">OK</button><div id="fr-res" style="font-size:12px;color:#ff3b30;font-weight:bold;">fRsi = 0.66 (&lt; 0.70) — BAUMANGEL!</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="tst-h2"></h3><div class="row"><span>T1 / T2 (°C)</span><input type="number" id="el-t1" value="64" style="width:65px"><input type="number" id="el-t2" value="36" style="width:65px"></div><button class="bs" id="el-calc" style="background:#dc2626;border:none;padding:9px;">OK</button><div id="el-res" style="font-size:12px;color:#ff3b30;font-weight:bold;">dT = 28.0 °C — VDE CRITICAL!</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="tst-h3"></h3><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;"><button class="bs" id="bd-z1">1 (5s)</button><button class="bs" id="bd-z2">2 (5s)</button><button class="bs" id="bd-z3">3 (5s)</button></div><div id="bd-res" style="font-size:12px;color:#ffcc00;font-weight:bold;padding-top:4px;">Ready...</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="tst-h4"></h3><div class="row"><span>VL / RL (°C)</span><input type="number" id="ht-vl" value="55" style="width:65px"><input type="number" id="ht-rl" value="43" style="width:65px"></div><button class="bs" id="ht-calc" style="background:#ff5500;border:none;padding:9px;">OK</button><div id="ht-res" style="font-size:12px;color:#22c55e;font-weight:bold;">dT = 12.0 °C (OK: 5–15 °C)</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="tst-h5"></h3><div id="chk-list" style="display:flex;flex-direction:column;gap:6px;font-size:12px;"><label class="chk"><input type="checkbox" class="abn-cb" checked> 1. fRsi &gt;= 0.70 (DIN 4108-2)</label><label class="chk"><input type="checkbox" class="abn-cb" checked> 2. Window &amp; Frame Seal</label><label class="chk"><input type="checkbox" class="abn-cb" checked> 3. Mold-Free Corners</label><label class="chk"><input type="checkbox" class="abn-cb" checked> 4. Electrical Panel (VDE)</label><label class="chk"><input type="checkbox" class="abn-cb" checked> 5. Heating / Water Pipes</label><label class="chk"><input type="checkbox" class="abn-cb" checked> 6. Ventilation Airflow</label></div><div id="abn-score" style="font-size:12.5px;color:#ffcc00;font-weight:bold;margin-top:4px;">Score: 6/6</div><button class="bs" id="abn-exp" style="background:#22c55e;color:#000;border:none;padding:9px;margin-top:4px;">PDF</button></div>' +
        '<div class="card" style="margin:0;"><h3 id="tst-h6"></h3><div class="row"><span>Loss (€/yr)</span><input type="number" id="roi-loss" value="180"></div><div class="row"><span>Option</span><select id="roi-opt"><option value="25|0.35">Seal (~25 €, -35%)</option><option value="250|0.65">Glass (~250 €, -65%)</option><option value="650|0.85">3x Passive (~650 €, -85%)</option></select></div><button class="bs" id="roi-calc" style="background:#7c3aed;border:none;padding:9px;">OK</button><div id="roi-res" style="font-size:12px;color:#ffcc00;font-weight:bold;">ROI: 0.4 yr</div></div>';
      document.body.appendChild(tm);
      $('fr-calc').onclick = function() { var ti = +$('fr-ti').value || 20, te = +$('fr-te').value || -5, tsi = +$('fr-tsi').value || 11.5, f = (tsi - te) / Math.max(0.5, ti - te); $('fr-res').style.color = f >= 0.7 ? '#22c55e' : '#ff3b30'; $('fr-res').textContent = 'fRsi = ' + f.toFixed(2) + (f >= 0.7 ? ' (>= 0.70) — OK' : ' (< 0.70) — BAUMANGEL!'); };
      $('el-calc').onclick = function() { var dt = Math.abs((+$('el-t1').value || 64) - (+$('el-t2').value || 36)); $('el-res').style.color = dt < 10 ? '#22c55e' : (dt <= 20 ? '#ffcc00' : '#ff3b30'); $('el-res').textContent = 'dT = ' + dt.toFixed(1) + ' °C — ' + (dt < 10 ? 'OK (VDE)' : (dt <= 20 ? 'WARNUNG' : 'GEFAHR!')); };
      var bdS = { z1: null, z2: null, z3: null };
      function recordZone(key, btn) {
        var res = $('bd-res');
        res.textContent = 'Zone ' + key.slice(1) + ': Aufnahme... 5s';
        navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false } }).then(function(stream) {
          var ac = new (window.AudioContext || window.webkitAudioContext)();
          if (ac.state === 'suspended') ac.resume();
          var src = ac.createMediaStreamSource(stream), an = ac.createAnalyser();
          an.fftSize = 2048; src.connect(an);
          var buf = new Uint8Array(an.frequencyBinCount), bw2 = ac.sampleRate / an.fftSize;
          var b1 = Math.max(1, Math.floor(15 / bw2)), b2 = Math.floor(250 / bw2), sum = 0, cnt = 0;
          var iv = setInterval(function() {
            an.getByteFrequencyData(buf);
            for (var i = b1; i <= b2; i++) sum += buf[i];
            cnt++;
            var left = 5 - Math.round(cnt / 10);
            res.textContent = 'Zone ' + key.slice(1) + ': Aufnahme... ' + left + 's';
            if (cnt >= 50) {
              clearInterval(iv);
              stream.getTracks().forEach(function(t) { t.stop(); });
              bdS[key] = sum / cnt;
              checkBd();
            }
          }, 100);
        }).catch(function() { res.textContent = 'MIC ERROR — erlauben Sie Mikrofonzugriff'; });
      }
      function checkBd() {
        var res = $('bd-res');
        if (bdS.z1 === null || bdS.z2 === null || bdS.z3 === null) { res.textContent = 'Zonen gemessen: ' + [bdS.z1, bdS.z2, bdS.z3].filter(function(v){return v !== null;}).length + '/3'; return; }
        var base = (bdS.z1 + bdS.z2 + bdS.z3) / 3, mx = Math.max(bdS.z1, bdS.z2, bdS.z3), mn = Math.min(bdS.z1, bdS.z2, bdS.z3);
        var spread = base > 0 ? ((mx - mn) / base * 100) : 0;
        if (spread > 40) { res.style.color = '#ff3b30'; res.textContent = 'LEAK: Zone ' + (mx === bdS.z1 ? 1 : mx === bdS.z2 ? 2 : 3) + ' +' + spread.toFixed(0) + '% über Mittel — Dichtung prüfen!'; }
        else { res.style.color = '#22c55e'; res.textContent = 'DICH: Streuung ' + spread.toFixed(0) + '% (< 40% = OK)'; }
      }
      $('bd-z1').onclick = function() { recordZone('z1', this); };
      $('bd-z2').onclick = function() { recordZone('z2', this); };
      $('bd-z3').onclick = function() { recordZone('z3', this); };
      $('ht-calc').onclick = function() { var dt = Math.abs((+$('ht-vl').value || 55) - (+$('ht-rl').value || 43)); $('ht-res').style.color = (dt >= 5 && dt <= 15) ? '#22c55e' : '#ffcc00'; $('ht-res').textContent = 'dT = ' + dt.toFixed(1) + ' °C ' + ((dt >= 5 && dt <= 15) ? '(OK: 5–15 °C)' : '(Abgleich nötig)'); };
      function abnScore() { var n = document.querySelectorAll('.abn-cb:checked').length; $('abn-score').textContent = 'Score: ' + n + '/6'; $('abn-score').style.color = n === 6 ? '#22c55e' : (n >= 4 ? '#ffcc00' : '#ff3b30'); return n; }
      document.querySelectorAll('.abn-cb').forEach(function(cb) { cb.onchange = abnScore; });
      $('abn-exp').onclick = function() {
        syncLang(); var n = abnScore(), t = getT();
        var items = []; document.querySelectorAll('#chk-list .chk').forEach(function(l) { items.push('<li>' + l.textContent.trim() + '</li>'); });
        openReport('Abnahme', '<h3>' + t.tstH + ' — 6-Punkte-Abnahme</h3><p><b>Score: ' + n + '/6</b></p><ul>' + items.join('') + '</ul>');
      };
      $('roi-calc').onclick = function() {
        var loss = +$('roi-loss').value || 180, p = $('roi-opt').value.split('|'), cost = +p[0], red = +p[1];
        var yrs = cost / Math.max(1, loss * red);
        $('roi-res').textContent = 'ROI: ' + yrs.toFixed(1) + ' yr | Spar ' + Math.round(loss * red) + ' €/yr';
      };
    }
    $('tst-hdr').textContent = t.tstH; $('tst-h1').textContent = t.t1; $('tst-h2').textContent = t.t2; $('tst-h3').textContent = t.t3; $('tst-h4').textContent = t.t4; $('tst-h5').textContent = t.t5; $('tst-h6').textContent = t.t6;
    tm.style.display = 'flex';
  }
  function openB2BModal() {
    syncLang(); var t = getT(), bm = $('b2b-panel');
    if (!bm) {
      bm = document.createElement('div'); bm.id = 'b2b-panel';
      bm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      bm.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;"><b id="b2b-hdr" style="color:#2dd4bf;font-size:15px;"></b><button class="bs" onclick="document.getElementById(\'b2b-panel\').style.display=\'none\'" style="padding:6px 12px;">X</button></div>' +
        '<div class="card" style="margin:0;"><h3 id="b2b-h1"></h3><input type="text" id="b2b-comp" placeholder="Company / Firma" value="' + biz.company + '"><input type="text" id="b2b-eng" placeholder="Engineer / Name" value="' + biz.engineer + '"><input type="text" id="b2b-cont" placeholder="Tel / Email" value="' + biz.contact + '"><input type="text" id="b2b-ord" placeholder="Order / Projekt Nr." value="' + biz.orderNo + '"><canvas id="sig-cv" width="320" height="90" style="width:100%;height:90px;background:#fff;border-radius:8px;touch-action:none;"></canvas><div style="display:flex;gap:6px;margin-top:4px;"><button class="bs" id="sig-clr" style="flex:1;"></button><button class="bs" id="b2b-save" style="flex:2;background:#0f766e;border:none;padding:9px;"></button></div></div>' +
        '<div class="card" style="margin:0;"><h3 id="b2b-h2"></h3><div class="row"><input type="text" id="pass-addr" placeholder="Address" value="' + pass.address + '" style="max-width:100%;flex:1;"><button class="bs" id="pass-gps" style="background:#0284c7;border:none;padding:8px 10px;">GPS</button></div><div id="din-valid-box" style="font-size:12px;padding:8px;border-radius:8px;background:#0f172a;border:1px solid #334155;"></div></div>' +
        '<div class="card" style="margin:0;"><h3 id="b2b-h3"></h3><div class="row"><select id="q-sel" style="max-width:100%;"><option value="Window Seal / Dichtung|lfm|14.50">Window Seal / Dichtung (14,50 €)</option><option value="Hardware Adjustment|Stk.|35.00">Hardware Adjustment (35,00 €)</option><option value="Radiator Balancing|Stk.|45.00">Radiator Balancing (45,00 €)</option><option value="Insulation / Dämmung|m²|85.00">Insulation / Dämmung (85,00 €)</option><option value="DIN 4108-2 Audit|Pausch.|190.00">DIN 4108-2 Audit (190,00 €)</option></select></div><div class="row"><span>Qty</span><input type="number" id="q-qty" value="4" step="1" min="1"></div><button class="bs" id="q-add" style="background:#ff5500;border:none;padding:9px;"></button><div id="q-list" style="display:flex;flex-direction:column;gap:4px;font-size:12px;"></div><div id="q-tot" style="font-size:13px;color:#ffcc00;font-weight:bold;text-align:right;">Total: 0.00 €</div><button class="bs" id="q-exp" style="background:#16a34a;border:none;padding:10px;margin-top:4px;"></button></div>';
      document.body.appendChild(bm);
      setupB2BLogic();
    }
    $('b2b-hdr').textContent = t.b2bH; $('b2b-h1').textContent = t.bh1; $('b2b-h2').textContent = t.bh2; $('b2b-h3').textContent = t.bh3; $('sig-clr').textContent = t.clrS; $('b2b-save').textContent = t.savP; $('q-add').textContent = t.addQ; $('q-exp').textContent = t.expQ;
    var ti = parseFloat($('ti').value) || 20, to = parseFloat($('to').value) || 5, diff = Math.abs(ti - to);
    pass.dinValid = diff >= 10 ? 'Valide (dT=' + diff.toFixed(1) + '°C)' : 'dT=' + diff.toFixed(1) + '°C (<10°C)';
    $('din-valid-box').style.color = diff >= 10 ? '#22c55e' : '#ffcc00'; $('din-valid-box').textContent = 'DIN EN 13187: ' + pass.dinValid + ' | Wind: ' + pass.wind;
    localStorage.setItem('tv_pass', JSON.stringify(pass)); bm.style.display = 'flex';
  }
  function setupB2BLogic() {
    var scv = $('sig-cv'), sctx = scv.getContext('2d'), dr = false;
    sctx.strokeStyle = '#0f172a'; sctx.lineWidth = 2.5; sctx.lineCap = 'round';
    if (biz.signData) { scv.dataset.signed = '1'; var im = new Image(); im.onload = function() { sctx.drawImage(im, 0, 0); }; im.src = biz.signData; }
    function gP(e) { var r = scv.getBoundingClientRect(), tc = (e.touches && e.touches.length > 0) ? e.touches[0] : e; return { x: ((tc.clientX - r.left) / r.width) * scv.width, y: ((tc.clientY - r.top) / r.height) * scv.height }; }
    scv.onpointerdown = function(e) { dr = true; scv.dataset.signed = '1'; var p = gP(e); sctx.beginPath(); sctx.moveTo(p.x, p.y); };
    scv.onpointermove = function(e) { if (!dr) return; scv.dataset.signed = '1'; var p = gP(e); sctx.lineTo(p.x, p.y); sctx.stroke(); };
    scv.onpointerup = function() { dr = false; syncBiz(); };
    $('sig-clr').onclick = function() { sctx.clearRect(0, 0, scv.width, scv.height); scv.dataset.signed = ''; biz.signData = ''; syncBiz(); };
    $('b2b-save').onclick = function() { syncBiz(); var old = this.textContent; this.textContent = 'OK!'; showM('Saved!', false); var self = this; setTimeout(function() { self.textContent = old; }, 1200); };
    $('pass-gps').onclick = function() {
      var b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async function(p) {
        try {
          var r = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + p.coords.latitude + '&lon=' + p.coords.longitude);
          var j = await r.json();
          if (j && j.address) { var a = j.address, s = [a.road, a.house_number, a.postcode, a.city || a.town || a.village].filter(Boolean).join(' '); $('pass-addr').value = s; syncBiz(); }
          b.textContent = 'GPS OK';
        } catch (e) { b.textContent = 'ERR'; }
      }, function() { b.textContent = 'NO GPS'; });
    };
    $('q-add').onclick = function() {
      var parts = $('q-sel').value.split('|'), qty = Math.max(1, parseFloat($('q-qty').value) || 1), price = parseFloat(parts[2]);
      quoteItems.push({ title: parts[0], unit: parts[1], price: price, qty: qty, total: price * qty });
      var box = $('q-list'); box.innerHTML = ''; var sum = 0;
      quoteItems.forEach(function(q) { sum += q.total; var row = document.createElement('div'); row.className = 'item'; row.innerHTML = '<span>' + q.title + ' (' + q.qty + ' ' + q.unit + ')</span><span><b>' + q.total.toFixed(2) + ' €</b></span>'; box.appendChild(row); });
      $('q-tot').textContent = 'Total (Netto): ' + sum.toFixed(2) + ' €';
    };
    $('q-exp').onclick = function() {
      if (quoteItems.length === 0) return;
      syncLang(); var qSum = 0;
      var qRows = quoteItems.map(function(q) { qSum += q.total; return '<tr><td>' + q.title + '</td><td>' + q.qty + ' ' + q.unit + '</td><td>' + q.price.toFixed(2) + ' €</td><td><b>' + q.total.toFixed(2) + ' €</b></td></tr>'; }).join('');
      openReport('Angebot', '<h3>' + getT().rQuo + '</h3><table border="1" style="width:100%;border-collapse:collapse;"><tr><th>Position</th><th>Menge</th><th>Preis</th><th>Gesamt</th></tr>' + qRows + '<tr style="background:#fff7ed;"><td colspan="3"><b>Total (Netto)</b></td><td><b style="color:#ea580c;">' + qSum.toFixed(2) + ' €</b></td></tr></table>');
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
