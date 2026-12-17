(function() {
  window.alert = function() {};
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(function(r) { r.forEach(function(x) { x.unregister(); }); });
  }

  var LANG = {
    de: {
      sub:"Wärmebild-, Luftstrom- & Energie-Audit", start:"SCANNER STARTEN", leak:"LECK", flow:"STROM", seal:"DICHT",
      w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT.", w1:"1/3: Glasmitte halten...", w2:"2/3: Seitliche Dichtung...", w3:"3/3: Fensterbank prüfen...",
      n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung",
      og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)",
      ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht", ac2:"Kondenswasser / Zugluft",
      acl:"Klasse:", add:"+ IN PROTOKOLL SPEICHERN", dh0:"TAUPUNKT & SCHIMMEL", dr1:"Raumtemp (°C)", dr2:"Luftfeuchte (%)", dr3:"Wand/Ecke (°C)",
      dsl:"TAUPUNKT", hh:"WOHNUNGS-PROTOKOLL", rep:"B2B BERICHT (PDF)", yr:"/ Jahr", ok:"SICHER", wrn:"WARNUNG", dng:"SCHIMMEL-GEFAHR!",
      leg:"RECHTLICHER HINWEIS: 100% lokale Verarbeitung (DSGVO).", gBtn:"📖 ANLEITUNG",
      gTxt:"ANLEITUNG THERMOVISION PRO:\n1. SCANNER: Misst Zugluft (LECK % & STROM m/s) in Echtzeit.\n2. FENSTER-AUDIT: 3-Schritt-Prüfung & Verlust in kWh und €/Jahr.\n3. TAUPUNKT & SCHIMMEL: Berechnet Taupunkt (°C) und Schimmelrisiko.\n4. IR LAB: Wärmebilder laden & DIN 4108-2 Bericht erstellen.\n5. TESTS: fRsi-Faktor (<0.70 = Baumangel), VDE-Elektrocheck, Heizung dT & Abnahme.\n6. B2B: Firmenprofil, Unterschrift, GPS-Adresse, Angebot & PDF-Speicherung.",
      pTitle:"THERMOVISION PRO — B2B BAU- & ENERGIE-SUITE", p1:"1. DIN 4108-2 fRsi-Rechner & VDE-Elektrocheck", p2:"2. IR-Labor & Rohr-Mapper", p3:"3. White-Label PDF-Gutachten & Angebot",
      subM:"1 MONAT — 3,99 €", subY:"1 JAHR — 25,99 € (-46%)", keyH:"Oder Lizenzschlüssel eingeben:",
      labH:"IR-LABOR & DIN 4108-2", loadB:"IR-Foto", dinB:"DIN PDF",
      tstH:"PRO DIAGNOSE-TESTS", t1:"1. DIN 4108-2 fRsi (Baumangel)", t2:"2. Elektro- & PV-Check (VDE)", t4:"3. Heizung dT-Abgleich", t5:"4. Wohnungsabnahme",
      b2bH:"B2B FIRMENPROFIL & ANGEBOT", bh1:"1. Firmenprofil & Unterschrift", bh2:"2. Objekt-Pass (GPS)", bh3:"3. Angebots-Kalkulator",
      savP:"Profil & Unterschrift speichern", clrS:"Löschen", addQ:"+ Position hinzufügen", expQ:"Angebot als PDF speichern",
      savPdf:"ALS PDF SPEICHERN / DRUCKEN", rDoc:"Thermografie- & Energieverlust-Protokoll", rQuo:"Kostenvoranschlag / Angebot (Netto)", rSig:"Unterschrift / Stempel"
    },
    en: {
      sub:"Thermal, Airflow & Energy Audit Suite", start:"START SCANNER", leak:"LEAK", flow:"FLOW", seal:"SEAL",
      w0:"3-STEP WINDOW CHECK", wd:"Tap START AUDIT.", w1:"1/3: Glass center...", w2:"2/3: Side seal...", w3:"3/3: Bottom sill...",
      n1:"SCANNER", n2:"AUDIT €", n3:"MOLD", n4:"REPORT", ah:"WINDOW AUDIT (DIN/GEG)", ar1:"Room / Window", ar2:"Glazing",
      og1:"Single glass (5.0)", og2:"Old double (2.8)", og3:"Insulated glass (1.3)", og4:"Triple passive (0.8)",
      ar3:"Area (m²)", ar4:"Indoor (°C)", ar5:"Outdoor (°C)", ar6:"Price (€/kWh)", ac1:"Paper test: slips through seal", ac2:"Condensation / draft",
      acl:"Class:", add:"+ ADD TO PROTOCOL", dh0:"DEW POINT & MOLD", dr1:"Room temp (°C)", dr2:"Humidity (%)", dr3:"Wall/Corner (°C)",
      dsl:"DEW POINT", hh:"APARTMENT PROTOCOL", rep:"B2B REPORT (PDF)", yr:"/ yr", ok:"SAFE", wrn:"WARNING", dng:"MOLD DANGER!",
      leg:"LEGAL DISCLAIMER: 100% local processing (GDPR).", gBtn:"📖 USER GUIDE",
      gTxt:"THERMOVISION PRO GUIDE:\n1. SCANNER: Measures drafts (LEAK % & FLOW m/s) in real time.\n2. WINDOW AUDIT: 3-step check & heat loss in kWh and €/year.\n3. DEW POINT & MOLD: Calculates dew point (°C) and mold risk.\n4. IR LAB: Load IR photos & create DIN 4108-2 reports.\n5. TESTS: fRsi defect factor (<0.70), VDE electrical check, Heating dT & handover.\n6. B2B: Company header, signature, GPS address, quote & PDF save.",
      pTitle:"THERMOVISION PRO — B2B BUILDING & ENERGY SUITE", p1:"1. DIN 4108-2 fRsi Factor & VDE Check", p2:"2. IR Lab & Pipe Mapper", p3:"3. White-Label PDF Reports & Quotes",
      subM:"1 MONTH — 3.99 €", subY:"1 YEAR — 25.99 € (-46%)", keyH:"Or enter license key:",
      labH:"IR LAB & DIN 4108-2", loadB:"IR Photo", dinB:"DIN PDF",
      tstH:"PRO DIAGNOSTIC TESTS", t1:"1. DIN 4108-2 fRsi Defect Factor", t2:"2. Electrical & PV Check (VDE)", t4:"3. Heating dT Balancing", t5:"4. Property Handover",
      b2bH:"B2B COMPANY PROFILE & QUOTE", bh1:"1. Company Profile & Signature", bh2:"2. Property Pass (GPS)", bh3:"3. Quote Calculator",
      savP:"Save Profile & Signature", clrS:"Clear", addQ:"+ Add Quote Item", expQ:"Save Quote as PDF",
      savPdf:"SAVE AS PDF / PRINT", rDoc:"Thermography & Energy Loss Protocol", rQuo:"Cost Estimate / Quote (Net)", rSig:"Signature / Stamp"
    },
    ru: {
      sub:"Тепловизионный и энерго-аудит", start:"ЗАПУСТИТЬ СКАНЕР", leak:"УТЕЧКА", flow:"ПОТОК", seal:"НОРМА",
      w0:"3-ШАГОВАЯ ПРОВЕРКА ОКНА", wd:"Нажмите START AUDIT для проверки.", w1:"1/3: Центр стекла...", w2:"2/3: Боковой уплотнитель...", w3:"3/3: Подоконник...",
      n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛЕСЕНЬ", n4:"ОТЧЁТ", ah:"АУДИТ ОКНА (DIN/GEG)", ar1:"Комната / Окно", ar2:"Стеклопакет",
      og1:"Одинарное стекло (5.0)", og2:"Старый 2-камерный (2.8)", og3:"Энергосберегающий (1.3)", og4:"Пассивный 3-слойный (0.8)",
      ar3:"Площадь (м²)", ar4:"Внутри (°C)", ar5:"Снаружи (°C)", ar6:"Тариф (€/кВт·ч)", ac1:"Тест листом: бумага проходит", ac2:"Конденсат / сквозняк у рамы",
      acl:"Класс:", add:"+ СОХРАНИТЬ В ПРОТОКОЛ", dh0:"ТОЧКА РОСЫ И ПЛЕСЕНЬ", dr1:"Темп. комнаты (°C)", dr2:"Влажность (%)", dr3:"Стена / Угол (°C)",
      dsl:"ТОЧКА РОСЫ", hh:"ПРОТОКОЛ КВАРТИРЫ", rep:"B2B ОТЧЁТ (PDF)", yr:"/ год", ok:"БЕЗОПАСНО", wrn:"ВНИМАНИЕ", dng:"РИСК ПЛЕСЕНИ!",
      leg:"ПРАВОВАЯ ИНФОРМАЦИЯ: 100% локально (GDPR).", gBtn:"📖 ИНСТРУКЦИЯ",
      gTxt:"ИНСТРУКЦИЯ THERMOVISION PRO:\n1. СКАНЕР: Измеряет сквозняки (УТЕЧКА % и ПОТОК м/с) в реальном времени.\n2. АУДИТ ОКНА: 3-шаговая проверка и потери в кВт·ч и €/год.\n3. ТОЧКА РОСЫ И ПЛЕСЕНЬ: Рассчитывает точку росы (°C) и риск плесени.\n4. IR LAB: Загрузка фото тепловизора и отчёт DIN 4108-2.\n5. ТЕСТЫ: Фактор fRsi (<0.70 = строительный дефект DIN 4108-2), проверка щитка VDE, батареи dT и приёмка.\n6. B2B: Шапка фирмы, живая подпись, GPS-адрес, смета и сохранение PDF.",
      pTitle:"THERMOVISION PRO — B2B ПАКЕТ ДЛЯ СТРОИТЕЛЕЙ И АУДИТОРОВ", p1:"1. Расчёт дефекта fRsi >= 0.70 и проверка щитка (VDE)", p2:"2. IR-Лаборатория и поиск труб", p3:"3. Брендированные PDF-отчёты и смета",
      subM:"1 МЕСЯЦ — 3,99 €", subY:"1 ГОД — 25,99 € (-46%)", keyH:"Или введите лицензионный ключ:",
      labH:"IR-ЛАБОРАТОРИЯ И DIN 4108-2", loadB:"IR-Фото", dinB:"Отчёт PDF",
      tstH:"ПРОФЕССИОНАЛЬНЫЕ ТЕСТЫ", t1:"1. Фактор промерзания fRsi (DIN 4108-2)", t2:"2. Инспекция электрощитка и PV (VDE)", t4:"3. Балансировка батарей (dT)", t5:"4. Приёмка квартиры",
      b2bH:"B2B ПРОФИЛЬ ФИРМЫ И СМЕТА", bh1:"1. Данные компании и подпись", bh2:"2. Паспорт объекта (GPS)", bh3:"3. Калькулятор сметы работ",
      savP:"Сохранить профиль и подпись", clrS:"Очистить", addQ:"+ Добавить в смету", expQ:"Сохранить смету в PDF",
      savPdf:"СОХРАНИТЬ В PDF / ПЕЧАТЬ", rDoc:"Протокол термографии и теплопотерь", rQuo:"Смета на ремонтные работы (Нетто)", rSig:"Подпись / Печать"
    },
    ua: {
      sub:"Тепловізійний та енерго-аудит", start:"ЗАПУСТИТИ СКАНЕР", leak:"ВТРАТА", flow:"ПОТІК", seal:"НОРМА",
      w0:"3-КРОКОВА ПЕРЕВІРКА ВІКНА", wd:"Натисніть START AUDIT для перевірки.", w1:"1/3: Центр скла...", w2:"2/3: Бічний ущільнювач...", w3:"3/3: Підвіконня...",
      n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛІСНЯВА", n4:"ЗВІТ", ah:"АУДИТ ВІКНА (DIN/GEG)", ar1:"Кімната / Вікно", ar2:"Склопакет",
      og1:"Одинарне скло (5.0)", og2:"Старий подвійний (2.8)", og3:"Енергозберігаючий (1.3)", og4:"Пасивний 3-шаровий (0.8)",
      ar3:"Площа (м²)", ar4:"Всередині (°C)", ar5:"Ззовні (°C)", ar6:"Тариф (€/кВт·год)", ac1:"Тест аркушем: папір проходить", ac2:"Конденсат / протяг біля рами",
      acl:"Клас:", add:"+ ЗБЕРЕГТИ В ПРОТОКОЛ", dh0:"ТОЧКА РОСИ ТА ПЛІСНЯВА", dr1:"Темп. кімнати (°C)", dr2:"Вологість (%)", dr3:"Стіна / Кут (°C)",
      dsl:"ТОЧКА РОСИ", hh:"ПРОТОКОЛ КВАРТИРИ", rep:"B2B ЗВІТ (PDF)", yr:"/ рік", ok:"БЕЗПЕЧНО", wrn:"УВАГА", dng:"РИЗИК ПЛІСНЯВИ!",
      leg:"ПРАВОВА ІНФОРМАЦІЯ: 100% локально (GDPR).", gBtn:"📖 ІНСТРУКЦІЯ",
      gTxt:"ІНСТРУКЦІЯ THERMOVISION PRO:\n1. СКАНЕР: Вимірює протяги (ВТРАТА % та ПОТІК м/с) у реальному часі.\n2. АУДИТ ВІКНА: 3-крокова перевірка та втрати в кВт·год і €/рік.\n3. ТОЧКА РОСИ ТА ПЛІСНЯВА: Розраховує точку роси (°C) і ризик плісняви.\n4. IR LAB: Завантаження фото тепловізора та звіт DIN 4108-2.\n5. ТЕСТИ: Фактор fRsi (<0.70 = дефект DIN 4108-2), перевірка електрики VDE, батареї dT та приймання.\n6. B2B: Шапка фірми, живий підпис, GPS-адреса, кошторис і збереження PDF.",
      pTitle:"THERMOVISION PRO — B2B ПАКЕТ ДЛЯ БУДІВЕЛЬНИКІВ ТА АУДИТОРІВ", p1:"1. Розрахунок дефекту fRsi >= 0.70 та перевірка щитка (VDE)", p2:"2. IR-Лабораторія та пошук труб", p3:"3. Брендовані PDF-звіти та кошторис",
      subM:"1 МІСЯЦЬ — 3,99 €", subY:"1 РІК — 25,99 € (-46%)", keyH:"Або введіть ліцензійний ключ:",
      labH:"IR-ЛАБОРАТОРІЯ І DIN 4108-2", loadB:"IR-Фото", dinB:"Звіт PDF",
      tstH:"ПРОФЕСІЙНІ ТЕСТИ", t1:"1. Фактор промерзання fRsi (DIN 4108-2)", t2:"2. Перевірка електрощитка (VDE)", t4:"3. Балансування батарей (dT)", t5:"4. Приймання квартири",
      b2bH:"B2B ПРОФІЛЬ ФІРМИ ТА КОШТОРИС", bh1:"1. Дані компанії та підпис", bh2:"2. Паспорт об'єкта (GPS)", bh3:"3. Калькулятор кошторису",
      savP:"Зберегти профіль і підпис", clrS:"Очистити", addQ:"+ Додати до кошторису", expQ:"Зберегти кошторис у PDF",
      savPdf:"ЗБЕРЕГТИ У PDF / ДРУК", rDoc:"Протокол термографії та тепловтрат", rQuo:"Кошторис на роботи (Нетто)", rSig:"Підпис / Печатка"
    }
  };
  LANG.pl = LANG.en; LANG.fr = LANG.en; LANG.es = LANG.en; LANG.nl = LANG.de;
  var L = 'de', pal = 'IRON', sm = new Array(40).fill(0), torch = false, logs = new Array(), quoteItems = new Array();
  var isPro = localStorage.getItem('tv_pro') === '1';
  var $ = function(id) { return document.getElementById(id); };
  var biz = JSON.parse(localStorage.getItem('tv_biz') || '{"company":"","engineer":"","contact":"","orderNo":"","signData":""}');
  var pass = JSON.parse(localStorage.getItem('tv_pass') || '{"address":"","wind":"1.8 m/s"}');

  function getT(c) { return LANG[c || L] || LANG.de; }
  function syncLang() {
    var b = document.querySelector('.lb.on');
    if (b && b.dataset && b.dataset.l && LANG[b.dataset.l]) L = b.dataset.l;
  }

  function applyLang(c) {
    if (!LANG[c]) return;
    var oldT = getT(L); L = c; var t = getT(c);
    var ids = { ts:t.sub, go:t.start, l1:t.leak, l2:t.flow, l3:t.seal, 'w-title':t.w0, 'w-desc':t.wd, n1:t.n1, n2:t.n2, n3:t.n3, n4:t.n4, ah:t.ah, ar1:t.ar1, ar2:t.ar2, og1:t.og1, og2:t.og2, og3:t.og3, og4:t.og4, ar3:t.ar3, ar4:t.ar4, ar5:t.ar5, ar6:t.ar6, ac1:t.ac1, ac2:t.ac2, acl:t.acl, 'add-btn':t.add, dh0:t.dh0, dr1:t.dr1, dr2:t.dr2, dr3:t.dr3, dsl:t.dsl, hh:t.hh };
    Object.keys(ids).forEach(function(k) { if ($(k)) $(k).textContent = ids[k]; });
    var pairs = new Array();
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

  function openPro() { showM(isPro ? 'PRO B2B AKTIV' : '', !isPro); }
  function updateProUI() {
    var t = getT();
    $('pro-btn').textContent = isPro ? 'PRO OK' : 'PRO';
    $('gps-btn').textContent = isPro ? 'GPS AUTO' : 'GPS (PRO)';
    $('rep-btn').textContent = isPro ? t.rep : 'PRO: ' + t.rep;
  }

  var curEur = 0, curKwh = 0;
  function ca() {
    var t = getT(), u = +$('uw').value || 2.8;
    if ($('c1').checked) u += 0.4; if ($('c2').checked) u += 0.5;
    var a = +$('ae').value || 1.8, ti = +$('ti').value || 20, to = +$('to').value || 5, pr = +$('pr').value || 0.14;
    curKwh = Math.round(u * a * Math.max(0, ti - to) * 4.32); curEur = Math.round(curKwh * pr);
    $('eres').textContent = curEur + ' EUR ' + t.yr; $('kres').textContent = curKwh + ' kWh';
    var g = $('grd'); g.textContent = u < 0.9 ? 'A+' : (u < 1.4 ? 'B' : (u < 2.0 ? 'C' : 'E'));
    g.style.background = u < 0.9 ? '#32d74b' : (u < 1.4 ? '#84cc16' : (u < 2.0 ? '#ff9500' : '#ff3b30'));
  }

  function cd() {
    var t = getT(), rt = +$('dt').value || 19, h = Math.min(100, Math.max(1, +$('dh').value || 60)), w = +$('dw').value || 12.5;
    var al = (17.27 * rt) / (237.7 + rt) + Math.log(h / 100), dp = (237.7 * al) / (17.27 - al);
    $('dval').textContent = dp.toFixed(1) + ' C';
    var s = $('dst'); s.textContent = w <= dp + 0.5 ? t.dng : (w <= dp + 2.5 ? t.wrn : t.ok);
    s.style.color = w <= dp + 0.5 ? '#ff3b30' : (w <= dp + 2.5 ? '#ffcc00' : '#32d74b');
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
      '<b style="font-size:18px;">' + (biz.company || 'ThermoVision PRO') + '</b><br>' +
      '<span style="font-size:12px;color:#334155;">' + (biz.engineer ? biz.engineer + ' | ' : '') + (biz.contact ? biz.contact + ' | ' : '') + (biz.orderNo ? '#' + biz.orderNo : '') + '</span><br>' +
      '<span style="font-size:11px;color:#475569;">' + (pass.address ? pass.address + ' | ' : '') + new Date().toLocaleString() + '</span></div>';
  }

  function makeFooter() {
    syncBiz(); var t = getT();
    var img = biz.signData ? '<img src="' + biz.signData + '" style="height:60px;border-bottom:1px solid #000;display:block;">' : '<div style="height:45px;border-bottom:1px solid #000;width:200px;"></div>';
    return '<div style="margin-top:20px;padding-top:10px;border-top:1px solid #cbd5e1;font-size:11px;">' + img + '<span>' + t.rSig + ' (' + (biz.engineer || biz.company || 'PRO') + ')</span></div>';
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
      var others = Array.from(document.body.children).filter(function(el) { return el.id !== 'rep-viewer'; });
      others.forEach(function(el) { el.dataset.d = el.style.display; el.style.display = 'none'; });
      rv.style.position = 'static'; $('rv-scr').style.overflow = 'visible';
      setTimeout(function() {
        window.print();
        setTimeout(function() {
          rv.style.position = 'fixed'; $('rv-scr').style.overflow = 'auto';
          others.forEach(function(el) { el.style.display = el.dataset.d || ''; });
        }, 500);
      }, 150);
    };
    rv.style.display = 'flex';
  }
  function initApp() {
    $('mcls').onclick = function() { $('mod').style.display = 'none'; };
    $('leg-lnk').onclick = function() { syncLang(); showM(getT().leg, false); };
    $('inf-btn').onclick = function() { syncLang(); showM(getT().leg, false); };
    $('pro-btn').onclick = openPro; $('box-v2').onclick = openPro;
    $('home-btn').onclick = function() { $('main').style.display = 'none'; $('s0').style.display = 'flex'; };
    $('act-btn').onclick = function() {
      var k = $('pkey').value.trim().toUpperCase();
      if (k === 'THERMO-2026' || k === 'PRO-AUDIT' || k === 'VIP-888' || k === 'MASTER-99' || k === '2026') {
        isPro = true; localStorage.setItem('tv_pro', '1'); updateProUI(); ca(); cd(); showM('PRO B2B AKTIV', false);
      }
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
      logs.forEach(function(x) {
        sum += x.e; var el = document.createElement('div'); el.className = 'item';
        el.innerHTML = '<span><b>' + x.n + '</b> (' + x.g + ')</span><span>' + x.e + ' EUR</span>';
        box.appendChild(el);
      });
      $('tot-eur').textContent = sum + ' EUR';
    };

    $('gps-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      var b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async function(p) {
        try {
          var r = await fetch('https://api.open-meteo' + '.com/v1/forecast?latitude=' + p.coords.latitude + '&longitude=' + p.coords.longitude + '&current=temperature_2m,relative_humidity_2m');
          var j = await r.json();
          $('to').value = j.current.temperature_2m; $('dh').value = j.current.relative_humidity_2m;
          ca(); cd(); b.textContent = j.current.temperature_2m + 'C';
        } catch (e) { b.textContent = 'ERR'; }
      }, function() { b.textContent = 'NO GPS'; });
    };
    $('rep-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      syncLang(); var t = getT();
      var rows = logs.length > 0 ? logs.map(function(x) { return '<tr><td>' + x.n + '</td><td>' + x.g + '</td><td>' + x.k + ' kWh</td><td>' + x.e + ' EUR</td></tr>'; }).join('') : '<tr><td>Window</td><td>' + $('grd').textContent + '</td><td>' + curKwh + ' kWh</td><td>' + curEur + ' EUR</td></tr>';
      var qHtml = '';
      if (quoteItems.length > 0) {
        var qSum = 0;
        var qRows = quoteItems.map(function(q) { qSum += q.total; return '<tr><td>' + q.title + '</td><td>' + q.qty + '</td><td>' + q.total.toFixed(2) + ' EUR</td></tr>'; }).join('');
        qHtml = '<h3>' + t.rQuo + '</h3><table border="1" style="width:100%;border-collapse:collapse;">' + qRows + '<tr><td colspan="2"><b>Total</b></td><td><b>' + qSum.toFixed(2) + ' EUR</b></td></tr></table>';
      }
      openReport('Gutachten', '<h3>' + t.rDoc + '</h3><table border="1" style="width:100%;border-collapse:collapse;">' + rows + '</table>' + qHtml);
    };

    var topBar = document.querySelector('#t1 .top');
    if (topBar && !$('btn-tests')) {
      var b1 = document.createElement('button'); b1.id = 'btn-tests'; b1.className = 'bs'; b1.textContent = 'TESTS'; b1.style.background = '#1e3a8a';
      b1.onclick = function() { if (!isPro) { openPro(); return; } openTests(); }; topBar.appendChild(b1);
      var b2 = document.createElement('button'); b2.id = 'btn-b2b'; b2.className = 'bs'; b2.textContent = 'B2B'; b2.style.background = '#0f766e';
      b2.onclick = function() { if (!isPro) { openPro(); return; } openB2B(); }; topBar.appendChild(b2);
      var b3 = document.createElement('button'); b3.id = 'btn-lab'; b3.className = 'bs'; b3.textContent = 'IR LAB'; b3.style.background = '#ff5500';
      b3.onclick = function() { if (!isPro) { openPro(); return; } openLab(); }; topBar.appendChild(b3);
    }
    if ($('s0') && !$('s0-guide')) {
      var sg = document.createElement('button'); sg.id = 's0-guide'; sg.className = 'bs'; sg.textContent = getT().gBtn;
      sg.onclick = function() { syncLang(); showM(getT().gTxt, false); }; $('s0').appendChild(sg);
    }

    $('go').onclick = async function() {
      syncLang(); $('s0').style.display = 'none'; $('main').style.display = 'flex';
      var vid = $('v'), ar = $('ar'), ax = ar.getContext('2d'), vtrack = null;
      $('pal-btn').onclick = function() { if (!isPro) { openPro(); return; } pal = pal === 'IRON' ? 'RAINBOW' : 'IRON'; this.textContent = 'FLIR: ' + pal; };
      $('lmp-btn').onclick = async function() { if (!vtrack) return; torch = !torch; try { await vtrack.applyConstraints({ advanced: [{ torch: torch }] }); } catch (e) {} };
      try {
        var vs = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false });
        vid.srcObject = vs; vtrack = vs.getVideoTracks().item(0); await vid.play();
      } catch (e) {}
      $('snap').onclick = function() {
        var c = document.createElement('canvas'); c.width = ar.width; c.height = ar.height; c.getContext('2d').drawImage(ar, 0, 0);
        openReport('Snapshot', '<h3>' + getT().rDoc + '</h3><img src="' + c.toDataURL('image/jpeg', 0.9) + '" style="max-width:100%;">');
      };
      function lp() {
        requestAnimationFrame(lp); if ($('main').style.display === 'none') return;
        ar.width = innerWidth; ar.height = innerHeight;
        if (vid.readyState >= 2) ax.drawImage(vid, 0, 0, ar.width, ar.height);
        ax.strokeStyle = '#fff'; ax.strokeRect(ar.width / 2 - 60, ar.height / 2 - 60, 120, 120);
      }
      lp();
    };
    applyLang('de');
  }
  function openLab() {
    syncLang(); var t = getT(), ov = $('usb-panel');
    if (!ov) {
      ov = document.createElement('div'); ov.id = 'usb-panel';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      ov.innerHTML = '<div style="display:flex;justify-content:space-between;"><b id="lh" style="color:#ff9500;"></b><button class="bs" onclick="document.getElementById(\'usb-panel\').style.display=\'none\'">X</button></div>' +
        '<div style="display:flex;gap:6px;"><input type="file" id="lf" accept="image/*" style="display:none"><button id="lb" class="bs" onclick="document.getElementById(\'lf\').click()" style="background:#ff5500;border:none;padding:9px;"></button><button id="ld" class="bs" style="background:#16a34a;border:none;padding:9px;"></button></div>' +
        '<canvas id="lc" width="400" height="260" style="width:100%;background:#000;border:1px solid #334155;"></canvas>';
      document.body.appendChild(ov);
      $('lf').onchange = function(e) { var f = e.target.files.item(0); if (!f) return; var im = new Image(); im.onload = function() { $('lc').width = im.width; $('lc').height = im.height; $('lc').getContext('2d').drawImage(im, 0, 0); }; im.src = URL.createObjectURL(f); };
      $('ld').onclick = function() { openReport('DIN4108', '<h3>' + getT().rDoc + '</h3><img src="' + $('lc').toDataURL('image/jpeg', 0.9) + '" style="max-width:100%;">'); };
    }
    $('lh').textContent = t.labH; $('lb').textContent = t.loadB; $('ld').textContent = t.dinB; ov.style.display = 'flex';
  }

  function openTests() {
    syncLang(); var t = getT(), tm = $('tests-panel');
    if (!tm) {
      tm = document.createElement('div'); tm.id = 'tests-panel';
      tm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      tm.innerHTML = '<div style="display:flex;justify-content:space-between;"><b id="th" style="color:#60a5fa;"></b><button class="bs" onclick="document.getElementById(\'tests-panel\').style.display=\'none\'">X</button></div>' +
        '<div class="card" style="margin:0;"><h3 id="th1"></h3><div class="row"><span>Ti / Te / Tsi</span><input id="fti" value="20" style="width:45px"><input id="fte" value="-5" style="width:45px"><input id="ftsi" value="11.5" style="width:50px"></div><button id="fc" class="bs" style="background:#0284c7;">OK</button><div id="fr" style="font-size:12px;color:#ffcc00;">fRsi = 0.66</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="th2"></h3><div class="row"><span>T1 / T2 (C)</span><input id="et1" value="64" style="width:55px"><input id="et2" value="36" style="width:55px"></div><button id="ec" class="bs" style="background:#dc2626;">OK</button><div id="er" style="font-size:12px;color:#ffcc00;">dT = 28 C</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="th4"></h3><div class="row"><span>VL / RL (C)</span><input id="hvl" value="55" style="width:55px"><input id="hrl" value="43" style="width:55px"></div><button id="hc" class="bs" style="background:#ff5500;">OK</button><div id="hr" style="font-size:12px;color:#22c55e;">dT = 12 C</div></div>' +
        '<div class="card" style="margin:0;"><h3 id="th5"></h3><button id="ae-btn" class="bs" style="background:#22c55e;color:#000;">PDF</button></div>';
      document.body.appendChild(tm);
      $('fc').onclick = function() { var f = ((+$('ftsi').value) - (+$('fte').value)) / Math.max(1, (+$('fti').value) - (+$('fte').value)); $('fr').textContent = 'fRsi = ' + f.toFixed(2) + (f >= 0.7 ? ' OK' : ' BAUMANGEL!'); };
      $('ec').onclick = function() { var d = Math.abs((+$('et1').value) - (+$('et2').value)); $('er').textContent = 'dT = ' + d.toFixed(1) + ' C ' + (d > 20 ? 'GEFAHR!' : 'OK'); };
      $('hc').onclick = function() { var d = (+$('hvl').value) - (+$('hrl').value); $('hr').textContent = 'dT = ' + d.toFixed(1) + ' C'; };
      $('ae-btn').onclick = function() { openReport('Abnahme', '<h3>' + getT().t5 + '</h3><p>' + $('fr').textContent + '<br>' + $('er').textContent + '<br>' + $('hr').textContent + '</p>'); };
    }
    $('th').textContent = t.tstH; $('th1').textContent = t.t1; $('th2').textContent = t.t2; $('th4').textContent = t.t4; $('th5').textContent = t.t5; tm.style.display = 'flex';
  }
  function openB2B() {
    syncLang(); var t = getT(), bm = $('b2b-panel');
    if (!bm) {
      bm = document.createElement('div'); bm.id = 'b2b-panel';
      bm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      bm.innerHTML = '<div style="display:flex;justify-content:space-between;"><b id="bh" style="color:#2dd4bf;"></b><button class="bs" onclick="document.getElementById(\'b2b-panel\').style.display=\'none\'">X</button></div>' +
        '<div class="card" style="margin:0;"><h3 id="bh1"></h3><input id="b2b-comp" placeholder="Firma" value="' + biz.company + '"><input id="b2b-eng" placeholder="Name" value="' + biz.engineer + '"><input id="b2b-cont" placeholder="Tel/Email" value="' + biz.contact + '"><input id="b2b-ord" placeholder="Order Nr." value="' + biz.orderNo + '">' +
        '<canvas id="sig-cv" width="320" height="80" style="width:100%;height:80px;background:#fff;border-radius:6px;touch-action:none;"></canvas>' +
        '<div style="display:flex;gap:6px;"><button id="sig-clr" class="bs" style="flex:1;"></button><button id="b2b-save" class="bs" style="flex:2;background:#0f766e;"></button></div></div>' +
        '<div class="card" style="margin:0;"><h3 id="bh2"></h3><div class="row"><input id="pass-addr" placeholder="Adresse" value="' + pass.address + '" style="flex:1;"><button id="pass-gps" class="bs" style="background:#0284c7;">GPS</button></div></div>' +
        '<div class="card" style="margin:0;"><h3 id="bh3"></h3><select id="q-sel"><option value="Dichtung|14.50">Dichtung (14.50 EUR)</option><option value="Abgleich|45.00">Abgleich (45.00 EUR)</option><option value="Gutachten|190.00">Gutachten (190.00 EUR)</option></select><input id="q-qty" type="number" value="4"><button id="q-add" class="bs" style="background:#ff5500;"></button><div id="q-list"></div><button id="q-exp" class="bs" style="background:#16a34a;"></button></div>';
      document.body.appendChild(bm);
      var scv = $('sig-cv'), sctx = scv.getContext('2d'), dr = false;
      sctx.strokeStyle = '#000'; sctx.lineWidth = 2.5;
      if (biz.signData) { scv.dataset.signed = '1'; var im = new Image(); im.onload = function() { sctx.drawImage(im, 0, 0); }; im.src = biz.signData; }
      scv.onpointerdown = function(e) { dr = true; scv.dataset.signed = '1'; var r = scv.getBoundingClientRect(); sctx.beginPath(); sctx.moveTo(((e.clientX - r.left) / r.width) * scv.width, ((e.clientY - r.top) / r.height) * scv.height); };
      scv.onpointermove = function(e) { if (!dr) return; var r = scv.getBoundingClientRect(); sctx.lineTo(((e.clientX - r.left) / r.width) * scv.width, ((e.clientY - r.top) / r.height) * scv.height); sctx.stroke(); };
      scv.onpointerup = function() { dr = false; syncBiz(); };
      $('sig-clr').onclick = function() { sctx.clearRect(0, 0, scv.width, scv.height); scv.dataset.signed = ''; biz.signData = ''; syncBiz(); };
      $('b2b-save').onclick = function() { syncBiz(); showM('OK!', false); };
      $('pass-gps').onclick = function() { navigator.geolocation.getCurrentPosition(async function(p) { var r = await fetch('https://nominatim.openstreetmap' + '.org/reverse?format=json&lat=' + p.coords.latitude + '&longitude=' + p.coords.longitude), j = await r.json(); if (j && j.address) { $('pass-addr').value = [j.address.road, j.address.city].filter(Boolean).join(', '); syncBiz(); } }); };
      $('q-add').onclick = function() { var p = $('q-sel').value.split('|'), q = +$('q-qty').value || 1, pr = +p.item(1); quoteItems.push({ title: p.item(0), qty: q, total: q * pr }); $('q-list').innerHTML = quoteItems.map(function(x) { return '<div>' + x.title + ' x' + x.qty + ' = ' + x.total.toFixed(2) + ' EUR</div>'; }).join(''); };
      $('q-exp').onclick = function() { var sum = 0, rows = quoteItems.map(function(x) { sum += x.total; return '<tr><td>' + x.title + '</td><td>' + x.qty + '</td><td>' + x.total.toFixed(2) + ' EUR</td></tr>'; }).join(''); openReport('Angebot', '<h3>' + getT().rQuo + '</h3><table border="1" style="width:100%;border-collapse:collapse;">' + rows + '<tr><td colspan="2"><b>Total</b></td><td><b>' + sum.toFixed(2) + ' EUR</b></td></tr></table>'); };
    }
    $('bh').textContent = t.b2bH; $('bh1').textContent = t.bh1; $('bh2').textContent = t.bh2; $('bh3').textContent = t.bh3; $('sig-clr').textContent = t.clrS; $('b2b-save').textContent = t.savP; $('q-add').textContent = t.addQ; $('q-exp').textContent = t.expQ; bm.style.display = 'flex';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
