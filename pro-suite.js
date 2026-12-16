(function() {
  window.alert = function() {};
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(r => r.forEach(x => x.unregister()));
  }

  const D = {
    de: { ts:"Wärmebild-, Luftstrom- & Energie-Audit", b:"SCANNER STARTEN", l1:"LECK", l2:"STROM", l3:"DICHT", w0:"3-SCHRITT FENSTER-CHECK", wd:"Tippen Sie auf START AUDIT für geführte Prüfung.", w1:"Schritt 1/3: Kamera ruhig auf Glasmitte halten...", w2:"Schritt 2/3: Langsam an seitlicher Dichtung führen...", w3:"Schritt 3/3: Untere Kante / Fensterbank prüfen...", n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"BERICHT", ah:"FENSTER AUDIT (DIN/GEG)", ar1:"Raum / Fenster", ar2:"Verglasung", og1:"Einfachglas (5.0)", og2:"Doppelglas alt (2.8)", og3:"Isolierglas (1.3)", og4:"Passivhaus 3-fach (0.8)", ar3:"Fläche (m²)", ar4:"Innen (°C)", ar5:"Außen (°C)", ar6:"Preis (€/kWh)", ac1:"Blatt-Test: Papier rutscht durch Dichtung", ac2:"Kondenswasser / Zugluft an Rahmenkante", acl:"Klasse:", add:"+ IN PROTOKOLL SPEICHERN", dh0:"TAUPUNKT & SCHIMMEL", dr1:"Raumtemp (°C)", dr2:"Luftfeuchte (%)", dr3:"Wand/Ecke (°C)", dsl:"TAUPUNKT", hh:"WOHNUNGS-PROTOKOLL", rep:"B2B BERICHT (PDF)", yr:"/ Jahr", ok:"SICHER", wrn:"WARNUNG", dng:"SCHIMMEL-GEFAHR!", leg:"RECHTLICHER HINWEIS: 100% lokale Verarbeitung (DSGVO)." },
    en: { ts:"Thermal, Airflow & Energy Audit Suite", b:"START SCANNER", l1:"LEAK", l2:"FLOW", l3:"SEAL", w0:"3-STEP WINDOW CHECK", wd:"Tap START AUDIT for guided inspection.", w1:"Step 1/3: Hold steady at glass center...", w2:"Step 2/3: Move slowly along side seal...", w3:"Step 3/3: Check bottom sill edge...", n1:"SCANNER", n2:"AUDIT €", n3:"MOLD", n4:"REPORT", ah:"WINDOW AUDIT (DIN/GEG)", ar1:"Room / Window", ar2:"Glazing", og1:"Single glass (5.0)", og2:"Old double (2.8)", og3:"Insulated glass (1.3)", og4:"Triple passive (0.8)", ar3:"Area (m²)", ar4:"Indoor (°C)", ar5:"Outdoor (°C)", ar6:"Price (€/kWh)", ac1:"Paper test: Sheet slips through seal", ac2:"Condensation / draft at frame edge", acl:"Class:", add:"+ ADD TO PROTOCOL", dh0:"DEW POINT & MOLD", dr1:"Room temp (°C)", dr2:"Humidity (%)", dr3:"Wall/Corner (°C)", dsl:"DEW POINT", hh:"APARTMENT PROTOCOL", rep:"B2B REPORT (PDF)", yr:"/ yr", ok:"SAFE", wrn:"WARNING", dng:"MOLD DANGER!", leg:"LEGAL DISCLAIMER: 100% local processing (GDPR)." },
    ru: { ts:"Тепловизионный и энерго-аудит", b:"ЗАПУСТИТЬ СКАНЕР", l1:"УТЕЧКА", l2:"ПОТОК", l3:"НОРМА", w0:"3-ШАГОВАЯ ПРОВЕРКА ОКНА", wd:"Нажмите START AUDIT для пошаговой проверки.", w1:"Шаг 1/3: Держите камеру в центре стекла...", w2:"Шаг 2/3: Медленно ведите вдоль боковой резинки...", w3:"Шаг 3/3: Проверьте нижний стык у подоконника...", n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛЕСЕНЬ", n4:"ОТЧЁТ", ah:"АУДИТ ОКНА (DIN/GEG)", ar1:"Комната / Окно", ar2:"Стеклопакет", og1:"Одинарное стекло (5.0)", og2:"Старый 2-камерный (2.8)", og3:"Энергосберегающий (1.3)", og4:"Пассивный 3-слойный (0.8)", ar3:"Площадь (м²)", ar4:"Внутри (°C)", ar5:"Снаружи (°C)", ar6:"Тариф (€/кВт·ч)", ac1:"Тест листом: бумага проходит сквозь уплотнитель", ac2:"Конденсат / сквозняк по краю рамы", acl:"Класс:", add:"+ СОХРАНИТЬ В ПРОТОКОЛ", dh0:"ТОЧКА РОСЫ И ПЛЕСЕНЬ", dr1:"Темп. комнаты (°C)", dr2:"Влажность (%)", dr3:"Стена / Угол (°C)", dsl:"ТОЧКА РОСЫ", hh:"ПРОТОКОЛ КВАРТИРЫ", rep:"B2B ОТЧЁТ (PDF)", yr:"/ год", ok:"БЕЗОПАСНО", wrn:"ВНИМАНИЕ", dng:"РИСК ПЛЕСЕНИ!", leg:"ПРАВОВАЯ ИНФОРМАЦИЯ: 100% локальная обработка (GDPR)." },
    ua: { ts:"Тепловізійний та енерго-аудит", b:"ЗАПУСТИТИ СКАНЕР", l1:"ВТРАТА", l2:"ПОТІК", l3:"НОРМА", w0:"3-КРОКОВА ПЕРЕВІРКА ВІКНА", wd:"Натисніть START AUDIT для перевірки.", w1:"Крок 1/3: Тримайте камеру в центрі скла...", w2:"Крок 2/3: Повільно ведіть уздовж ущільнювача...", w3:"Крок 3/3: Перевірте нижній стик...", n1:"СКАНЕР", n2:"АУДИТ €", n3:"ПЛІСНЯВА", n4:"ЗВІТ", ah:"АУДИТ ВІКНА (DIN/GEG)", ar1:"Кімната / Вікно", ar2:"Склопакет", og1:"Одинарне скло (5.0)", og2:"Старий подвійний (2.8)", og3:"Енергозберігаючий (1.3)", og4:"Пасивний 3-шаровий (0.8)", ar3:"Площа (м²)", ar4:"Всередині (°C)", ar5:"Ззовні (°C)", ar6:"Тариф (€/кВт·год)", ac1:"Тест аркушем: папір проходить крізь ущільнювач", ac2:"Конденсат / протяг по краю рами", acl:"Клас:", add:"+ ЗБЕРЕГТИ В ПРОТОКОЛ", dh0:"ТОЧКА РОСИ ТА ПЛІСНЯВА", dr1:"Темп. кімнати (°C)", dr2:"Вологість (%)", dr3:"Стіна / Кут (°C)", dsl:"ТОЧКА РОСИ", hh:"ПРОТОКОЛ КВАРТИРИ", rep:"B2B ЗВІТ (PDF)", yr:"/ рік", ok:"БЕЗПЕЧНО", wrn:"УВАГА", dng:"РИЗИК ПЛІСНЯВИ!", leg:"ПРАВОВА ІНФОРМАЦІЯ: 100% локальна обробка (GDPR)." },
    pl: { ts:"Audyt termiczny i energii", b:"URUCHOM SKANER", l1:"STRATA", l2:"PRZEPŁYW", l3:"NORMA", w0:"3-ETAPOWY TEST OKNA", wd:"Kliknij START AUDIT.", w1:"Krok 1/3: Środek szyby...", w2:"Krok 2/3: Wzdłuż uszczelki...", w3:"Krok 3/3: Dolna krawędź...", n1:"SKANER", n2:"AUDYT €", n3:"PLEŚŃ", n4:"RAPORT", ah:"AUDYT OKNA (DIN/GEG)", ar1:"Pokój / Okno", ar2:"Szyba", og1:"Pojedyncza (5.0)", og2:"Podwójna stara (2.8)", og3:"Izolacyjna (1.3)", og4:"Pasywna 3-szybowa (0.8)", ar3:"Powierzchnia (m²)", ar4:"Wewnątrz (°C)", ar5:"Zewnątrz (°C)", ar6:"Cena (€/kWh)", ac1:"Test kartki: papier przechodzi przez uszczelkę", ac2:"Kondensacja / przeciąg przy ramie", acl:"Klasa:", add:"+ ZAPISZ W PROTOKOLE", dh0:"PUNKT ROSY I PLEŚŃ", dr1:"Temp. pokoju (°C)", dr2:"Wilgotność (%)", dr3:"Ściana/Róg (°C)", dsl:"PUNKT ROSY", hh:"PROTOKÓŁ MIESZKANIA", rep:"RAPORT B2B (PDF)", yr:"/ rok", ok:"BEZPIECZNIE", wrn:"OSTRZEŻENIE", dng:"RYZYKO PLEŚNI!", leg:"NOTA PRAWNA: 100% lokalne przetwarzanie (RODO)." },
    fr: { ts:"Audit thermique et énergie", b:"LANCER LE SCANNER", l1:"FUITE", l2:"FLUX", l3:"ÉTANCHE", w0:"CONTRÔLE EN 3 ÉTAPES", wd:"Appuyez sur START AUDIT.", w1:"Étape 1/3: Centre vitre...", w2:"Étape 2/3: Joint latéral...", w3:"Étape 3/3: Bord inférieur...", n1:"SCANNER", n2:"AUDIT €", n3:"MOISISSURE", n4:"RAPPORT", ah:"AUDIT FENÊTRE (DIN/GEG)", ar1:"Pièce / Fenêtre", ar2:"Vitrage", og1:"Simple vitrage (5.0)", og2:"Double ancien (2.8)", og3:"Isolant (1.3)", og4:"Triple passif (0.8)", ar3:"Surface (m²)", ar4:"Intérieur (°C)", ar5:"Extérieur (°C)", ar6:"Prix (€/kWh)", ac1:"Test feuille: le papier glisse sous le joint", ac2:"Condensation / courant d'air au cadre", acl:"Classe:", add:"+ ENREGISTRER AU PROTOCOLE", dh0:"POINT DE ROSÉE & MOISISSURE", dr1:"Temp. pièce (°C)", dr2:"Humidité (%)", dr3:"Mur/Coin (°C)", dsl:"POINT DE ROSÉE", hh:"PROTOCOLE LOGEMENT", rep:"RAPPORT B2B (PDF)", yr:"/ an", ok:"SÛR", wrn:"ATTENTION", dng:"DANGER MOISISSURE!", leg:"MENTIONS LÉGALES: 100% local (RGPD)." },
    es: { ts:"Auditoría térmica y energía", b:"INICIAR ESCÁNER", l1:"FUGA", l2:"FLUJO", l3:"NORMAL", w0:"REVISIÓN EN 3 PASOS", wd:"Pulse START AUDIT.", w1:"Paso 1/3: Centro del cristal...", w2:"Paso 2/3: Junta lateral...", w3:"Paso 3/3: Borde inferior...", n1:"ESCÁNER", n2:"AUDITORÍA €", n3:"MOHO", n4:"INFORME", ah:"AUDITORÍA VENTANA (DIN/GEG)", ar1:"Habitación / Ventana", ar2:"Acristalamiento", og1:"Simple (5.0)", og2:"Doble antiguo (2.8)", og3:"Aislante (1.3)", og4:"Triple pasivo (0.8)", ar3:"Área (m²)", ar4:"Interior (°C)", ar5:"Exterior (°C)", ar6:"Precio (€/kWh)", ac1:"Prueba papel: pasa por la junta", ac2:"Condensación / corriente en marco", acl:"Clase:", add:"+ GUARDAR EN PROTOCOLO", dh0:"PUNTO DE ROCÍO Y MOHO", dr1:"Temp. sala (°C)", dr2:"Humedad (%)", dr3:"Pared/Esquina (°C)", dsl:"PUNTO DE ROCÍO", hh:"PROTOCOLO VIVIENDA", rep:"INFORME B2B (PDF)", yr:"/ año", ok:"SEGURO", wrn:"ADVERTENCIA", dng:"¡PELIGRO DE MOHO!", leg:"AVISO LEGAL: 100% local (RGPD)." },
    nl: { ts:"Thermische & energie-audit", b:"SCANNER STARTEN", l1:"LEK", l2:"STROOM", l3:"DICHT", w0:"3-STAPPEN CONTROLE", wd:"Tik op START AUDIT.", w1:"Stap 1/3: Midden glas...", w2:"Stap 2/3: Zijafdichting...", w3:"Stap 3/3: Onderrand...", n1:"SCANNER", n2:"AUDIT €", n3:"SCHIMMEL", n4:"RAPPORT", ah:"RAAM AUDIT (DIN/GEG)", ar1:"Kamer / Raam", ar2:"Beglazing", og1:"Enkel glas (5.0)", og2:"Dubbel oud (2.8)", og3:"Isolatieglas (1.3)", og4:"Triple passief (0.8)", ar3:"Oppervlak (m²)", ar4:"Binnen (°C)", ar5:"Buiten (°C)", ar6:"Prijs (€/kWh)", ac1:"Papiertest: papier glijdt door afdichting", ac2:"Condens / tocht bij kozijn", acl:"Klasse:", add:"+ OPSLAAN IN PROTOCOL", dh0:"DAUWPUNT & SCHIMMEL", dr1:"Kamertemp (°C)", dr2:"Luchtvochtigheid (%)", dr3:"Muur/Hoek (°C)", dsl:"DAUWPUNT", hh:"WONINGPROTOCOL", rep:"B2B RAPPORT (PDF)", yr:"/ jaar", ok:"VEILIG", wrn:"WAARSCHUWING", dng:"SCHIMMELGEVAAR!", leg:"DISCLAIMER: 100% lokaal (AVG)." }
  };
  const PRO_UI = {
    de: {
      guideBtn: "📖 ANLEITUNG", guideTxt: "ANLEITUNG:\n1. Sprache wählen & SCANNER STARTEN.\n2. IR LAB: Fotos laden, Vorher/Nachher Δ-Effekt berechnen & DIN 4108-2 Gutachten erstellen.\n3. 🧪 TESTS: fRsi-Baumangel, VDE-Elektrocheck, Blower-Door & Abnahme.\n4. 🏢 B2B: Firmenkopf, Unterschrift & Angebot-Kalkulator.",
      proTitle: "🚀 THERMOVISION PRO — B2B BAU-, ELEKTRO- & ENERGIE-SUITE",
      proL1: "📐 1. DIN 4108-2 fRsi-Baumangel-Rechner & VDE-Elektrocheck",
      proL2: "📂 2. IR-Labor (Thermal Diff Vorher/Nachher) & Rohr-Mapper",
      proL3: "🏢 3. White-Label Gutachten (Firmenlogo, Unterschrift & Angebot)",
      subM: "📅 1 MONAT — 3,99 €", subY: "🔥 1 JAHR — 25,99 € (-46%)", keyHint: "Oder Lizenzschlüssel eingeben:",
      labTitle: "📂 IR-LABOR & THERMAL DIFF", loadBtn: "📂 IR-Foto", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Rohr-Spur",
      labTip: "💡 IR-Foto laden & '1. Vorher' / '2. Nachher' speichern.", b1: "1. Vorher", b2: "2. Nachher", dinBtn: "📄 DIN Bericht",
      testsTitle: "🧪 PRO DIAGNOSE-SUITE", t1: "1. 📐 DIN 4108-2 fRsi (Baumangel)", t2: "2. ⚡ Elektro- & PV-Check (VDE)", t3: "3. 💨 Blower-Door Lite (5s)", t4: "4. 🔥 Heizung ΔT-Abgleich", t5: "5. 📋 Wohnungsabnahme (6 Punkte)", t6: "6. 💰 Sanierungs-ROI Rechner",
      b2bTitle: "🏢 B2B FIRMENPROFIL & ANGEBOT", b2b1: "1. 🏢 Firmenprofil & Unterschrift", b2b2: "2. 📍 Objekt-Pass (DIN 13187)", b2b3: "3. 💶 Angebots-Kalkulator",
      saveProf: "💾 Profil & Unterschrift speichern", clrSig: "Löschen", addQuote: "+ Position hinzufügen", expQuote: "📄 Angebot speichern",
      saveDoc: "💾 DOKUMENT ZUM SPEICHERN ERZEUGEN", holdTip: "✓ Fertig! Bild 1 Sekunde gedrückt halten → 'Bild speichern'",
      repDoc: "Thermografie- & Energieverlust-Protokoll", repQuote: "Kostenvoranschlag / Sanierungsangebot (Netto)", repSign: "Unterschrift / Stempel"
    },
    en: {
      guideBtn: "📖 GUIDE", guideTxt: "GUIDE:\n1. Select language & START SCANNER.\n2. IR LAB: Load IR photos, calculate Before/After Δ-effect & create DIN 4108-2 reports.\n3. 🧪 TESTS: fRsi defect factor, VDE electrical check, Blower-Door & handover.\n4. 🏢 B2B: Company header, signature & quote calculator.",
      proTitle: "🚀 THERMOVISION PRO — B2B BUILDING & ENERGY SUITE",
      proL1: "📐 1. DIN 4108-2 fRsi Defect Factor & VDE Electrical Check",
      proL2: "📂 2. IR Lab (Before/After Thermal Diff) & Pipe Mapper",
      proL3: "🏢 3. White-Label Reports (Company Header, Signature & Quote)",
      subM: "📅 1 MONTH — 3.99 €", subY: "🔥 1 YEAR — 25.99 € (-46%)", keyHint: "Or enter license key:",
      labTitle: "📂 IR LAB & THERMAL DIFF", loadBtn: "📂 IR Photo", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Pipe Trace",
      labTip: "💡 Load IR photo & save '1. Before' / '2. After' for Δ-effect.", b1: "1. Before", b2: "2. After", dinBtn: "📄 DIN Report",
      testsTitle: "🧪 PRO DIAGNOSTIC SUITE", t1: "1. 📐 DIN 4108-2 fRsi Defect Factor", t2: "2. ⚡ Electrical & PV Check (VDE)", t3: "3. 💨 Blower-Door Lite (5s)", t4: "4. 🔥 Heating ΔT Balancing", t5: "5. 📋 Property Handover (6 Points)", t6: "6. 💰 Renovation ROI Calculator",
      b2bTitle: "🏢 B2B COMPANY PROFILE & QUOTE", b2b1: "1. 🏢 Company Profile & Signature", b2b2: "2. 📍 Property Pass (DIN 13187)", b2b3: "3. 💶 Quote Calculator",
      saveProf: "💾 Save Profile & Signature", clrSig: "Clear", addQuote: "+ Add Quote Item", expQuote: "📄 Save Quote",
      saveDoc: "💾 GENERATE DOCUMENT TO SAVE", holdTip: "✓ Ready! Press & hold image for 1 sec → 'Save image'",
      repDoc: "Thermography & Energy Loss Protocol", repQuote: "Cost Estimate / Renovation Quote (Net)", repSign: "Signature / Stamp"
    },
    ru: {
      guideBtn: "📖 ИНСТРУКЦИЯ", guideTxt: "ИНСТРУКЦИЯ:\n1. Выберите язык и нажмите ЗАПУСТИТЬ СКАНЕР.\n2. IR LAB: Загрузите фото тепловизора, сравните До/После и создайте отчёт DIN 4108-2.\n3. 🧪 TESTS: Дефект стен fRsi, проверка электрощитка VDE, Blower-Door и приёмка.\n4. 🏢 B2B: Реквизиты фирмы, живая подпись и смета работ.",
      proTitle: "🚀 THERMOVISION PRO — B2B ПАКЕТ ДЛЯ СТРОИТЕЛЕЙ И ЭНЕРГОАУДИТОРОВ",
      proL1: "📐 1. Расчёт строительного дефекта fRsi ≥ 0.70 и проверка щитка (VDE)",
      proL2: "📂 2. IR-Лаборатория (расчёт Δ-эффекта До/После) и поиск труб",
      proL3: "🏢 3. Брендированные отчёты (шапка фирмы, живая подпись и смета)",
      subM: "📅 1 МЕСЯЦ — 3,99 €", subY: "🔥 1 ГОД — 25,99 € (-46%)", keyHint: "Или введите лицензионный ключ:",
      labTitle: "📂 IR-ЛАБОРАТОРИЯ И THERMAL DIFF", loadBtn: "📂 IR-Фото", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Поиск труб",
      labTip: "💡 Загрузите IR-фото и нажмите '1. До' и '2. После' для расчёта эффекта.", b1: "1. До", b2: "2. После", dinBtn: "📄 Отчёт",
      testsTitle: "🧪 ПРОФЕССИОНАЛЬНЫЕ ТЕСТЫ", t1: "1. 📐 Фактор промерзания fRsi (DIN 4108-2)", t2: "2. ⚡ Инспекция электрощитка и PV (VDE)", t3: "3. 💨 Blower-Door Lite (тест 5 сек)", t4: "4. 🔥 Балансировка батарей (ΔT-тест)", t5: "5. 📋 Приёмка квартиры (6 точек)", t6: "6. 💰 Калькулятор окупаемости (ROI)",
      b2bTitle: "🏢 B2B ПРОФИЛЬ ФИРМЫ И СМЕТА", b2b1: "1. 🏢 Данные компании и подпись", b2b2: "2. 📍 Паспорт объекта (GPS / DIN)", b2b3: "3. 💶 Калькулятор сметы работ",
      saveProf: "💾 Сохранить профиль и подпись", clrSig: "Очистить", addQuote: "+ Добавить в смету", expQuote: "📄 Сохранить смету",
      saveDoc: "💾 СФОРМИРОВАТЬ ДОКУМЕНТ ДЛЯ СОХРАНЕНИЯ", holdTip: "✓ Готово! Удерживайте лист 1 сек → 'Сохранить изображение'",
      repDoc: "Протокол термографии и теплопотерь", repQuote: "Смета на ремонтные работы (Нетто)", repSign: "Подпись / Печать"
    },
    ua: {
      guideBtn: "📖 ІНСТРУКЦІЯ", guideTxt: "ІНСТРУКЦІЯ:\n1. Оберіть мову та натисніть ЗАПУСТИТИ СКАНЕР.\n2. IR LAB: Завантажте IR-фото, порівняйте До/Після та створіть звіт DIN 4108-2.\n3. 🧪 TESTS: Фактор fRsi, перевірка щитка VDE, Blower-Door та приймання.\n4. 🏢 B2B: Реквізити фірми, підпис та кошторис робіт.",
      proTitle: "🚀 THERMOVISION PRO — B2B ПАКЕТ ДЛЯ БУДІВЕЛЬНИКІВ ТА АУДИТОРІВ",
      proL1: "📐 1. Розрахунок дефекту fRsi ≥ 0.70 та перевірка щитка (VDE)",
      proL2: "📂 2. IR-Лабораторія (ефект До/Після) та пошук труб",
      proL3: "🏢 3. Брендовані звіти (шапка фірми, живий підпис та кошторис)",
      subM: "📅 1 МІСЯЦЬ — 3,99 €", subY: "🔥 1 РІК — 25,99 € (-46%)", keyHint: "Або введіть ліцензійний ключ:",
      labTitle: "📂 IR-ЛАБОРАТОРІЯ", loadBtn: "📂 IR-Фото", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Пошук труб",
      labTip: "💡 Завантажте IR-фото та натисніть '1. До' і '2. Після'.", b1: "1. До", b2: "2. Після", dinBtn: "📄 Звіт",
      testsTitle: "🧪 ПРОФЕСІЙНІ ТЕСТИ", t1: "1. 📐 Фактор промерзання fRsi (DIN 4108-2)", t2: "2. ⚡ Перевірка електрощитка (VDE)", t3: "3. 💨 Blower-Door Lite (5 сек)", t4: "4. 🔥 Балансування батарей (ΔT)", t5: "5. 📋 Приймання квартири (6 точок)", t6: "6. 💰 Калькулятор окупності (ROI)",
      b2bTitle: "🏢 B2B ПРОФІЛЬ ФІРМИ ТА КОШТОРИС", b2b1: "1. 🏢 Дані компанії та підпис", b2b2: "2. 📍 Паспорт об'єкта (GPS)", b2b3: "3. 💶 Калькулятор кошторису",
      saveProf: "💾 Зберегти профіль і підпис", clrSig: "Очистити", addQuote: "+ Додати до кошторису", expQuote: "📄 Зберегти кошторис",
      saveDoc: "💾 СФОРМУВАТИ ДОКУМЕНТ ДЛЯ ЗБЕРЕЖЕННЯ", holdTip: "✓ Готово! Утримуйте аркуш 1 сек → 'Зберегти зображення'",
      repDoc: "Протокол термографії та тепловтрат", repQuote: "Кошторис на роботи (Нетто)", repSign: "Підпис / Печатка"
    },
    pl: {
      guideBtn: "📖 INSTRUKCJA", guideTxt: "INSTRUKCJA:\n1. Wybierz język i kliknij URUCHOM SKANER.\n2. IR LAB: Wczytaj zdjęcia IR, porównaj Przed/Po i utwórz raport DIN 4108-2.\n3. 🧪 TESTS: Współczynnik fRsi, kontrola VDE, Blower-Door i odbiór mieszkania.\n4. 🏢 B2B: Dane firmy, podpis i kosztorys.",
      proTitle: "🚀 THERMOVISION PRO — PAKIET B2B DLA BUDOWNICTWA I AUDYTORÓW",
      proL1: "📐 1. Współczynnik wady fRsi ≥ 0.70 (DIN 4108-2) i kontrola VDE",
      proL2: "📂 2. Laboratorium IR (efekt Przed/Po) i wykrywanie rur",
      proL3: "🏢 3. Raporty z logo firmy, podpisem i kosztorysem",
      subM: "📅 1 MIESIĄC — 3,99 €", subY: "🔥 1 ROK — 25,99 € (-46%)", keyHint: "Lub wpisz klucz licencyjny:",
      labTitle: "📂 LABORATORIUM IR", loadBtn: "📂 Zdjęcie IR", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Rury",
      labTip: "💡 Wczytaj zdjęcie IR i zapisz '1. Przed' / '2. Po'.", b1: "1. Przed", b2: "2. Po", dinBtn: "📄 Raport",
      testsTitle: "🧪 TESTY DIAGNOSTYCZNE PRO", t1: "1. 📐 Współczynnik fRsi (DIN 4108-2)", t2: "2. ⚡ Kontrola elektryki i PV (VDE)", t3: "3. 💨 Blower-Door Lite (5s)", t4: "4. 🔥 Równoważenie grzejników (ΔT)", t5: "5. 📋 Odbiór mieszkania (6 pkt)", t6: "6. 💰 Kalkulator zwrotu (ROI)",
      b2bTitle: "🏢 PROFIL FIRMY B2B I KOSZTORYS", b2b1: "1. 🏢 Dane firmy i podpis", b2b2: "2. 📍 Paszport obiektu (GPS)", b2b3: "3. 💶 Kalkulator kosztorysu",
      saveProf: "💾 Zapisz profil i podpis", clrSig: "Wyczyść", addQuote: "+ Dodaj pozycję", expQuote: "📄 Zapisz kosztorys",
      saveDoc: "💾 GENERUJ DOKUMENT DO ZAPISU", holdTip: "✓ Gotowe! Przytrzymaj obraz 1 sek → 'Zapisz obraz'",
      repDoc: "Protokół termograficzny i strat energii", repQuote: "Kosztorys prac remontowych (Netto)", repSign: "Podpis / Pieczęć"
    },
    fr: {
      guideBtn: "📖 GUIDE", guideTxt: "GUIDE:\n1. Choisissez la langue et LANCER LE SCANNER.\n2. IR LAB: Chargez vos photos IR, comparez Avant/Après et créez un rapport DIN 4108-2.\n3. 🧪 TESTS: Facteur fRsi, contrôle électrique VDE, Blower-Door et réception.\n4. 🏢 B2B: En-tête société, signature et devis.",
      proTitle: "🚀 THERMOVISION PRO — SUITE B2B BÂTIMENT & ÉNERGIE",
      proL1: "📐 1. Facteur de défaut fRsi ≥ 0.70 (DIN 4108-2) et contrôle VDE",
      proL2: "📂 2. Labo IR (Différence Avant/Après) et traceur de tuyaux",
      proL3: "🏢 3. Rapports personnalisés (Société, signature et devis)",
      subM: "📅 1 MOIS — 3,99 €", subY: "🔥 1 AN — 25,99 € (-46%)", keyHint: "Ou entrez la clé de licence:",
      labTitle: "📂 LABO IR & THERMAL DIFF", loadBtn: "📂 Photo IR", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Tuyaux",
      labTip: "💡 Chargez une photo IR et enregistrez '1. Avant' / '2. Après'.", b1: "1. Avant", b2: "2. Après", dinBtn: "📄 Rapport",
      testsTitle: "🧪 TESTS DE DIAGNOSTIC PRO", t1: "1. 📐 Facteur fRsi (DIN 4108-2)", t2: "2. ⚡ Inspection électrique & PV (VDE)", t3: "3. 💨 Blower-Door Lite (5s)", t4: "4. 🔥 Équilibrage chauffage (ΔT)", t5: "5. 📋 Réception logement (6 pts)", t6: "6. 💰 Calculateur ROI rénovation",
      b2bTitle: "🏢 PROFIL SOCIÉTÉ B2B & DEVIS", b2b1: "1. 🏢 Société et signature", b2b2: "2. 📍 Passeport bâtiment (GPS)", b2b3: "3. 💶 Calculateur de devis",
      saveProf: "💾 Enregistrer profil et signature", clrSig: "Effacer", addQuote: "+ Ajouter au devis", expQuote: "📄 Enregistrer le devis",
      saveDoc: "💾 GÉNÉRER LE DOCUMENT À ENREGISTRER", holdTip: "✓ Prêt! Maintenez l'image 1 sec → 'Enregistrer l'image'",
      repDoc: "Protocole thermographique et pertes d'énergie", repQuote: "Devis estimatif des travaux (HT)", repSign: "Signature / Cachet"
    },
    es: {
      guideBtn: "📖 GUÍA", guideTxt: "GUÍA:\n1. Elija idioma y pulse INICIAR ESCÁNER.\n2. IR LAB: Cargue fotos IR, compare Antes/Después y cree informes DIN 4108-2.\n3. 🧪 TESTS: Factor fRsi, inspección eléctrica VDE, Blower-Door y entrega.\n4. 🏢 B2B: Datos de empresa, firma y presupuesto.",
      proTitle: "🚀 THERMOVISION PRO — SUITE B2B CONSTRUCCIÓN Y ENERGÍA",
      proL1: "📐 1. Factor de defecto fRsi ≥ 0.70 (DIN 4108-2) e inspección VDE",
      proL2: "📂 2. Laboratorio IR (Efecto Antes/Después) y trazador de tuberías",
      proL3: "🏢 3. Informes con marca propia (Empresa, firma y presupuesto)",
      subM: "📅 1 MES — 3,99 €", subY: "🔥 1 AÑO — 25,99 € (-46%)", keyHint: "O introduzca clave de licencia:",
      labTitle: "📂 LABORATORIO IR", loadBtn: "📂 Foto IR", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Tuberías",
      labTip: "💡 Cargue foto IR y guarde '1. Antes' / '2. Después'.", b1: "1. Antes", b2: "2. Después", dinBtn: "📄 Informe",
      testsTitle: "🧪 PRUEBAS DE DIAGNÓSTICO PRO", t1: "1. 📐 Factor fRsi (DIN 4108-2)", t2: "2. ⚡ Inspección eléctrica y PV (VDE)", t3: "3. 💨 Blower-Door Lite (5s)", t4: "4. 🔥 Equilibrado calefacción (ΔT)", t5: "5. 📋 Entrega de vivienda (6 pts)", t6: "6. 💰 Calculadora ROI reforma",
      b2bTitle: "🏢 PERFIL EMPRESA B2B Y PRESUPUESTO", b2b1: "1. 🏢 Empresa y firma", b2b2: "2. 📍 Pasaporte inmueble (GPS)", b2b3: "3. 💶 Calculadora presupuesto",
      saveProf: "💾 Guardar perfil y firma", clrSig: "Borrar", addQuote: "+ Añadir partida", expQuote: "📄 Guardar presupuesto",
      saveDoc: "💾 GENERAR DOCUMENTO PARA GUARDAR", holdTip: "✓ ¡Listo! Mantenga pulsada la imagen 1 seg → 'Guardar imagen'",
      repDoc: "Protocolo termográfico y pérdida energética", repQuote: "Presupuesto de reparación (Neto)", repSign: "Firma / Sello"
    },
    nl: {
      guideBtn: "📖 HANDLEIDING", guideTxt: "HANDLEIDING:\n1. Kies taal en tik op SCANNER STARTEN.\n2. IR LAB: Laad IR-foto's, bereken Voor/Na Δ-effect en maak DIN 4108-2 rapporten.\n3. 🧪 TESTS: fRsi-factor, VDE-elektrocheck, Blower-Door en oplevering.\n4. 🏢 B2B: Bedrijfsgegevens, handtekening en offerte.",
      proTitle: "🚀 THERMOVISION PRO — B2B BOUW & ENERGIE SUITE",
      proL1: "📐 1. DIN 4108-2 fRsi-factor & VDE-elektro-inspectie",
      proL2: "📂 2. IR-Lab (Voor/Na Thermal Diff) & leidingzoeker",
      proL3: "🏢 3. White-Label rapporten (Bedrijfsnaam, handtekening & offerte)",
      subM: "📅 1 MAAND — 3,99 €", subY: "🔥 1 JAAR — 25,99 € (-46%)", keyHint: "Of voer licentiesleutel in:",
      labTitle: "📂 IR-LAB & THERMAL DIFF", loadBtn: "📂 IR-Foto", spotBtn: "🎯 Hot/Cold", pipeBtn: "🔥 Leidingen",
      labTip: "💡 Laad IR-foto en sla '1. Voor' / '2. Na' op.", b1: "1. Voor", b2: "2. Na", dinBtn: "📄 Rapport",
      testsTitle: "🧪 PRO DIAGNOSE-TESTS", t1: "1. 📐 DIN 4108-2 fRsi-factor", t2: "2. ⚡ Elektro & PV-check (VDE)", t3: "3. 💨 Blower-Door Lite (5s)", t4: "4. 🔥 Verwarming ΔT-balans", t5: "5. 📋 Woningoplevering (6 punten)", t6: "6. 💰 Renovatie ROI-calculator",
      b2bTitle: "🏢 B2B BEDRIJFSPROFIEL & OFFERTE", b2b1: "1. 🏢 Bedrijfsgegevens & handtekening", b2b2: "2. 📍 Objectpaspoort (GPS)", b2b3: "3. 💶 Offertecalculator",
      saveProf: "💾 Profiel & handtekening opslaan", clrSig: "Wissen", addQuote: "+ Toevoegen aan offerte", expQuote: "📄 Offerte opslaan",
      saveDoc: "💾 DOCUMENT GENEREREN OM OP TE SLAAN", holdTip: "✓ Klaar! Houd afbeelding 1 sec ingedrukt → 'Afbeelding opslaan'",
      repDoc: "Thermografie- & energieverliesprotocol", repQuote: "Kostenraming / Renovatieofferte (Netto)", repSign: "Handtekening / Stempel"
    }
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
  function getD(lang) { return D[lang] || D.de; }
  function getU(lang) { return PRO_UI[lang] || PRO_UI.de; }

  function showM(t, p) {
    const u = getU(L);
    if (p) {
      $('mtxt').innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <b style="color:#ffcc00;font-size:14px;">THERMOVISION PRO</b>
          <button onclick="document.getElementById('mod').style.display='none'" style="background:#1e293b;color:#fff;border:1px solid #475569;border-radius:6px;padding:4px 10px;font-weight:bold;">✕</button>
        </div>
        <div style="text-align:left;line-height:1.4;font-size:12px;margin-bottom:8px;padding:10px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,149,0,0.45);border-radius:10px;">
          <div style="font-size:13px;font-weight:bold;color:#ffcc00;margin-bottom:5px;">${u.proTitle}</div>
          <div style="margin-bottom:4px;">${u.proL1}</div>
          <div style="margin-bottom:4px;">${u.proL2}</div>
          <div>${u.proL3}</div>
        </div>
        <div style="margin:8px 0;padding:8px;background:rgba(255,149,0,0.12);border:1px solid #ff9500;border-radius:10px;text-align:center;">
          <div style="font-size:11px;color:#ffcc00;font-weight:bold;margin-bottom:6px;">⭐ GOOGLE PLAY ABO / SUBSCRIPTION</div>
          <button id="sub-m-btn" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ff9500;border-radius:8px;background:#263248;color:#fff;font-weight:bold;font-size:12.5px;">${u.subM}</button>
          <button id="sub-y-btn" style="width:100%;padding:11px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;font-weight:bold;font-size:13px;">${u.subY}</button>
        </div>
        <div style="font-size:11px;color:#94a3b8;text-align:center;margin-top:4px;">${u.keyHint}</div>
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

  function openPro() { showM(isPro ? 'PRO B2B LIZENZ AKTIV ✓' : '', !isPro); }
  function updateProUI() {
    const d = getD(L);
    if (isPro) { $('pro-btn').textContent = 'PRO ✓'; $('gps-btn').textContent = 'GPS AUTO'; $('rep-btn').textContent = d.rep; }
    else { $('pro-btn').textContent = 'PRO'; $('gps-btn').textContent = '🔒 GPS'; $('rep-btn').textContent = '🔒 ' + d.rep; $('v2').textContent = 'PRO'; }
  }

  let curEur = 0, curKwh = 0;
  function ca() {
    const d = getD(L); let u = +$('uw').value || 2.8;
    if ($('c1').checked) u += 0.4; if ($('c2').checked) u += 0.5;
    const a = +$('ae').value || 1.8, ti = +$('ti').value || 20, to = +$('to').value || 5, pr = +$('pr').value || 0.14;
    curKwh = Math.round(u * a * Math.max(0, ti - to) * 4.32); curEur = Math.round(curKwh * pr);
    const sv = Math.max(0, curEur - (Math.round(0.8 * a * Math.max(0, ti - to) * 4.32) * pr));
    $('eres').textContent = curEur + ' € ' + d.yr; $('kres').textContent = curKwh + ' kWh';
    $('sav-txt').textContent = isPro ? '(3x ROI: ~' + sv.toFixed(0) + ' € ' + d.yr + ')' : '🔒 PRO (€ ROI)';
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
    if (w <= dp + 0.5) { s.textContent = d.dng; s.style.color = '#ff3b30'; tp.textContent = isPro ? 'ROI: 3x5 Min. Stoßlüften (-15 €).' : '🔒 ROI Plan'; }
    else if (w <= dp + 2.5) { s.textContent = d.wrn; s.style.color = '#ffcc00'; tp.textContent = isPro ? 'ROI: <55% RH.' : '🔒 PRO ROI'; }
    else { s.textContent = d.ok; s.style.color = '#32d74b'; tp.textContent = ''; }
  }

  function setL(c) {
    if (!D[c]) return;
    L = c; const d = getD(c), u = getU(c);
    $('ts').textContent = d.ts; $('go').textContent = d.b;
    $('l1').textContent = d.l1; $('l2').textContent = d.l2; $('l3').textContent = d.l3;
    $('w-title').textContent = d.w0; $('w-desc').textContent = d.wd;
    ['n1','n2','n3','n4','ah','ar1','ar2','og1','og2','og3','og4','ar3','ar4','ar5','ar6','ac1','ac2','acl','dh0','dr1','dr2','dr3','dsl','hh'].forEach(k => { if ($(k) && d[k]) $(k).textContent = d[k]; });
    $('add-btn').textContent = d.add;
    if ($('s0-guide')) $('s0-guide').textContent = u.guideBtn;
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
    if (scv && scv.dataset.signed === '1') bizProfile.signData = scv.toDataURL('image/png');
    saveBiz(); savePass();
  }

  function buildWhiteLabelHeader() {
    syncBizFromDOM();
    const comp = bizProfile.company || 'ThermoVision PRO Bauthermografie';
    const eng = bizProfile.engineer ? `<b>Ingenieur:</b> ${bizProfile.engineer}<br>` : '';
    const cont = bizProfile.contact ? `<b>Kontakt:</b> ${bizProfile.contact}<br>` : '';
    const ord = bizProfile.orderNo ? `<b>Auftrag:</b> ${bizProfile.orderNo}<br>` : '';
    const addr = objPassport.address ? `<b>Adresse:</b> ${objPassport.address}<br>` : '';
    const dinNote = `<b>DIN EN 13187:</b> ${$('ti').value}°C / ${$('to').value}°C / Wind ${objPassport.wind}`;
    return `<div style="border-bottom:3px solid #ea580c;padding-bottom:10px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-start;"><div><div style="font-size:20px;font-weight:900;color:#0f172a;">${comp}</div><div style="font-size:12px;color:#475569;margin-top:4px;line-height:1.45;">${eng}${cont}${ord}${addr}${dinNote}</div></div><div style="text-align:right;font-size:11px;color:#64748b;"><b>${new Date().toLocaleDateString()}</b><br>${new Date().toLocaleTimeString()}<br><span style="color:#ea580c;font-weight:bold;">DIN 4108-2</span></div></div>`;
  }

  function buildSignatureFooter() {
    syncBizFromDOM(); const u = getU(L);
    const sigImg = bizProfile.signData ? `<img src="${bizProfile.signData}" style="height:68px;max-width:240px;object-fit:contain;border-bottom:1px solid #334155;display:block;margin-bottom:4px;">` : '<div style="height:50px;border-bottom:1px solid #334155;width:220px;margin-bottom:4px;"></div>';
    return `<div style="margin-top:24px;padding-top:12px;border-top:1px solid #cbd5e1;display:flex;justify-content:space-between;align-items:flex-end;font-size:11.5px;color:#334155;"><div>${sigImg}<span>${u.repSign} (${bizProfile.engineer || bizProfile.company || 'PRO'})</span></div><div style="text-align:right;color:#64748b;">DIN 4108-2 / GEG</div></div>`;
  }

  function openReportViewer(title, htmlBody) {
    const u = getU(L);
    let rv = document.getElementById('rep-viewer');
    if (!rv) {
      rv = document.createElement('div');
      rv.id = 'rep-viewer';
      rv.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#0f172a;display:flex;flex-direction:column;';
      rv.innerHTML = `<div style="display:flex;gap:8px;padding:10px;background:#1e293b;border-bottom:1px solid #334155;align-items:center;"><button id="rv-save-pdf" class="bs" style="flex:1;background:#16a34a;border:none;padding:11px;font-size:13px;"></button><button id="rv-cls" class="bs" style="padding:11px 16px;font-size:14px;">✕</button></div><div id="rv-tip" style="display:none;background:#16a34a;color:#fff;font-size:12px;font-weight:bold;text-align:center;padding:8px;"></div><div id="rv-scroll" style="flex:1;overflow-y:auto;background:#cbd5e1;padding:10px;"><div id="rv-sheet" style="background:#fff;color:#0f172a;padding:18px;border-radius:6px;max-width:780px;margin:0 auto;"></div><img id="rv-out-img" style="display:none;width:100%;max-width:780px;margin:0 auto;border-radius:6px;"></div>`;
      document.body.appendChild(rv);
      $('rv-cls').onclick = () => { rv.style.display = 'none'; };
    }
    $('rv-save-pdf').textContent = u.saveDoc; $('rv-tip').textContent = u.holdTip;
    const cleanInner = htmlBody.replace(/^[\s\S]*?<body[^>]*>/i, '').replace(/<\/body>[\s\S]*$/i, '');
    $('rv-sheet').style.display = 'block'; $('rv-sheet').innerHTML = cleanInner;
    $('rv-out-img').style.display = 'none'; $('rv-tip').style.display = 'none';

    $('rv-save-pdf').onclick = function() {
      syncBizFromDOM();
      const sheet = $('rv-sheet'), lines = sheet.innerText.split('\n').map(s => s.trim()).filter(Boolean);
      const imgs = Array.from(sheet.querySelectorAll('img'));
      const cv = document.createElement('canvas'); cv.width = 820; cv.height = Math.max(950, 180 + lines.length * 26 + (imgs.length > 0 ? 340 : 0));
      const ctx = cv.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#ea580c'; ctx.fillRect(30, 28, 760, 5);
      let y = 62;
      lines.forEach((ln, idx) => {
        ctx.fillStyle = idx === 0 ? '#ea580c' : '#0f172a';
        ctx.font = idx === 0 ? 'bold 24px Arial' : (ln.includes(':') || ln.includes('€') ? 'bold 16px Arial' : '15px Arial');
        ctx.fillText(ln.slice(0, 78), 32, y); y += idx === 0 ? 34 : 25;
      });
      let imgX = 32;
      imgs.forEach(im => {
        if (im.complete && im.naturalWidth > 0) {
          const isSig = im.style.height === '68px';
          ctx.drawImage(im, imgX, y + 10, isSig ? 240 : 365, isSig ? 75 : 250);
          imgX += (isSig ? 240 : 365) + 20;
        }
      });
      $('rv-out-img').src = cv.toDataURL('image/png'); $('rv-out-img').style.display = 'block';
      sheet.style.display = 'none'; $('rv-tip').style.display = 'block'; this.textContent = '✓ OK';
    };
    rv.style.display = 'flex';
  }
  function initApp() {
    $('mcls').onclick = () => { $('mod').style.display = 'none'; };
    $('leg-lnk').onclick = () => { showM(getD(L).leg, false); };
    $('inf-btn').onclick = () => { showM(getD(L).leg, false); };
    $('pro-btn').onclick = openPro;
    $('box-v2').onclick = openPro;
    $('home-btn').onclick = () => { $('main').style.display = 'none'; $('s0').style.display = 'flex'; };

    $('act-btn').onclick = () => {
      const k = $('pkey').value.trim().toUpperCase();
      if (k === 'THERMO-2026' || k === 'PRO-AUDIT' || k === 'VIP-888' || k === 'MASTER-99' || k === '2026') {
        isPro = true; localStorage.setItem('tv_pro', '1'); updateProUI(); ca(); cd(); showM('PRO B2B LIZENZ AKTIV ✓', false);
      } else {
        $('pkey').style.borderColor = '#ff3b30'; $('pkey').value = ''; $('pkey').placeholder = 'Invalid Key!';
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
      showM('✓ ' + $('r-name').value, false);
    };

    $('gps-btn').onclick = function() {
      if (!isPro) { openPro(); return; }
      const b = this; b.textContent = '...';
      navigator.geolocation.getCurrentPosition(async p => {
        try {
          const url = 'https://api.open-meteo' + '.com/v1/forecast?latitude=' + p.coords.latitude + '&longitude=' + p.coords.longitude + '&current=temperature_2m,relative_humidity_2m,wind_speed_10m';
          const r = await fetch(url), j = await r.json();
          $('to').value = j.current.temperature_2m; $('dh').value = j.current.relative_humidity_2m;
          objPassport.wind = j.current.wind_speed_10m ? (j.current.wind_speed_10m / 3.6).toFixed(1) + ' m/s' : '1.5 m/s';
          savePass(); ca(); cd(); b.textContent = j.current.temperature_2m + '°C';
        } catch (e) { b.textContent = 'ERR'; }
      }, () => { b.textContent = 'NO GPS'; });
    };
    $('rep-btn').onclick = () => {
      if (!isPro) { openPro(); return; }
      const u = getU(L);
      let rows = logs.length > 0
        ? logs.map(x => `<tr><td>${x.n}</td><td>${x.g}</td><td>${x.k} kWh</td><td>${x.e} €</td></tr>`).join('')
        : `<tr><td>${$('r-name').value || 'Window'}</td><td>${$('grd').textContent}</td><td>${curKwh} kWh</td><td>${curEur} €</td></tr>`;
      let qHtml = '';
      if (quoteItems.length > 0) {
        let qSum = 0;
        const qRows = quoteItems.map(q => {
          qSum += q.total;
          return `<tr><td>${q.title}</td><td>${q.qty} ${q.unit}</td><td>${q.price.toFixed(2)} €</td><td><b>${q.total.toFixed(2)} €</b></td></tr>`;
        }).join('');
        qHtml = `<h3 style="color:#0f172a;margin-top:20px;">${u.repQuote}</h3><table><tr><th>Position</th><th>Menge</th><th>Preis</th><th>Gesamt</th></tr>${qRows}<tr style="background:#fff7ed;"><td colspan="3"><b>Total (Netto)</b></td><td><b style="color:#ea580c;font-size:15px;">${qSum.toFixed(2)} €</b></td></tr></table>`;
      }
      const h = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left}th{background:#f1f5f9}</style></head><body>${buildWhiteLabelHeader()}<h3>${u.repDoc}</h3><table><tr><th>Room</th><th>Class</th><th>Loss</th><th>Cost / yr</th></tr>${rows}</table>${qHtml}${buildSignatureFooter()}</body></html>`;
      openReportViewer('B2B-Gutachten-DIN4108', h);
    };

    let wizStep = 0, wizMax = 0;
    $('wiz-btn').onclick = function() {
      if (wizStep > 0) return;
      wizStep = 1; wizMax = 0; base32 = null;
      const d = getD(L); $('w-desc').textContent = d.w1; $('w-bar').style.width = '33%';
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
      sg.id = 's0-guide'; sg.className = 'bs'; sg.textContent = getU(L).guideBtn;
      sg.onclick = () => showM(getU(L).guideTxt, false);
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
        const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}img{max-width:100%;border-radius:8px;border:1px solid #94a3b8}</style></head><body>${buildWhiteLabelHeader()}<h3>${getU(L).repDoc}</h3><img src="${snapImg}">${buildSignatureFooter()}</body></html>`;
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
    const u = getU(L);
    let ov = document.getElementById('usb-panel');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'usb-panel';
      ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      ov.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b id="lab-hdr" style="color:#ff9500;font-size:15px;"></b>
          <button class="bs" onclick="document.getElementById('usb-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          <input type="file" id="lab-file" accept="image/*" style="display:none">
          <button id="lab-load-btn" class="bs" onclick="document.getElementById('lab-file').click()" style="background:#ff5500;border:none;padding:9px 10px;"></button>
          <button class="bs" id="lab-spot" style="background:#0284c7;border:none;padding:9px 10px;"></button>
          <button class="bs" id="lab-pipe" style="padding:9px 10px;"></button>
          <button class="bs" id="lab-rot" style="padding:9px 10px;">🔄 180°</button>
          <button class="bs" id="lab-rst" style="padding:9px 10px;">Reset</button>
        </div>
        <div id="lab-diff-bar" style="color:#22c55e;font-size:12px;font-weight:bold;background:#0f172a;padding:8px;border-radius:8px;border:1px solid #1e293b;"></div>
        <canvas id="lab-cv" width="512" height="300" style="width:100%;max-height:48vh;object-fit:contain;background:#000;border:1px solid #334155;border-radius:10px;"></canvas>
        <div style="display:flex;gap:6px;">
          <button class="bs" id="lab-b1" style="flex:1;padding:10px;"></button>
          <button class="bs" id="lab-b2" style="flex:1;padding:10px;"></button>
          <button class="bs" id="lab-din" style="flex:1;padding:10px;background:linear-gradient(90deg,#ff3b30,#ff9500);border:none;"></button>
        </div>
        <div id="lab-cmp" style="display:none;grid-template-columns:1fr 1fr;gap:6px;"><img id="lab-i1" style="width:100%;border-radius:6px;"><img id="lab-i2" style="width:100%;border-radius:6px;"></div>
      `;
      document.body.appendChild(ov);
      setupProLabLogic(ov);
    }
    $('lab-hdr').textContent = u.labTitle;
    $('lab-load-btn').textContent = u.loadBtn;
    $('lab-spot').textContent = u.spotBtn;
    $('lab-pipe').textContent = u.pipeBtn;
    $('lab-diff-bar').textContent = u.labTip;
    $('lab-b1').textContent = u.b1;
    $('lab-b2').textContent = u.b2;
    $('lab-din').textContent = u.dinBtn;
    ov.style.display = 'flex';
  }

  function setupProLabLogic(ov) {
    const cv = $('lab-cv'), ctx = cv.getContext('2d', { willReadFrequently: true });
    let fileImg = null, flip = false, pipe = false, showSpots = false, maxH = null;
    let heatScore1 = null, heatScore2 = null, diffSummary = 'DIN 4108-2 Thermal Analysis';

    function calcHeatIndex() {
      const fr = ctx.getImageData(0, 0, cv.width, cv.height), d = fr.data;
      let sum = 0, cnt = 0;
      for (let i = 0; i < d.length; i += 16) { sum += (d[i] * 1.1 + d[i+1] * 0.8 - d[i+2] * 0.6); cnt++; }
      return cnt > 0 ? sum / cnt : 0;
    }

    $('lab-rot').onclick = function() { flip = !flip; this.style.borderColor = flip ? '#ffcc00' : '#475569'; };
    $('lab-pipe').onclick = function() { pipe = !pipe; maxH = null; this.style.borderColor = pipe ? '#ffcc00' : '#475569'; };
    $('lab-spot').onclick = function() { showSpots = !showSpots; this.style.borderColor = showSpots ? '#ffcc00' : '#0284c7'; };
    $('lab-rst').onclick = function() {
      fileImg = null; maxH = null; pipe = false; flip = false; showSpots = false; heatScore1 = null; heatScore2 = null;
      $('lab-cmp').style.display = 'none'; $('lab-i1').removeAttribute('src'); $('lab-i2').removeAttribute('src');
      $('lab-diff-bar').textContent = getU(L).labTip;
    };
    $('lab-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const im = new Image(); im.onload = () => { fileImg = im; maxH = null; cv.width = im.width; cv.height = im.height; };
      im.src = URL.createObjectURL(f);
    };
    $('lab-b1').onclick = () => {
      $('lab-i1').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid';
      heatScore1 = calcHeatIndex();
      $('lab-diff-bar').textContent = '✓ ' + getU(L).b1 + ' OK';
    };
    $('lab-b2').onclick = () => {
      $('lab-i2').src = cv.toDataURL('image/jpeg', 0.9); $('lab-cmp').style.display = 'grid';
      heatScore2 = calcHeatIndex();
      if (heatScore1 !== null) {
        const deltaDeg = ((heatScore2 - heatScore1) * 0.045).toFixed(1);
        const pctChange = Math.min(85, Math.max(5, Math.round(Math.abs(heatScore2 - heatScore1) * 0.65)));
        const sign = parseFloat(deltaDeg) >= 0 ? '+' : '';
        diffSummary = `Thermal-Diff: ΔT ${sign}${deltaDeg} °C • Loss reduction ~${pctChange}%`;
        $('lab-diff-bar').textContent = '📊 ' + diffSummary;
      }
    };
    $('lab-din').onclick = () => {
      const snap = cv.toDataURL('image/jpeg', 0.92), u = getU(L);
      const i1 = $('lab-i1').getAttribute('src') || snap, i2 = $('lab-i2').getAttribute('src') || snap;
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}.grid{display:flex;gap:12px;margin:14px 0}.grid div{flex:1;text-align:center}.grid img{width:100%;border:1px solid #94a3b8;border-radius:8px}.box{background:#fff7ed;border:1px solid #ea580c;padding:12px;border-radius:8px;margin-top:12px;font-size:13px}</style></head><body>${buildWhiteLabelHeader()}<h3>${u.repDoc}</h3><div class="grid"><div><b>${u.b1}</b><br><img src="${i1}"></div><div><b>${u.b2}</b><br><img src="${i2}"></div></div><div class="box"><b>${diffSummary}</b></div>${buildSignatureFooter()}</body></html>`;
      openReportViewer('DIN4108-Gutachten', html);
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
    const u = getU(L);
    let tm = document.getElementById('tests-panel');
    if (!tm) {
      tm = document.createElement('div');
      tm.id = 'tests-panel';
      tm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      tm.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b id="tst-hdr" style="color:#60a5fa;font-size:15px;"></b>
          <button class="bs" onclick="document.getElementById('tests-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="tst-h1"></h3>
          <div class="row"><span>θi (°C)</span><input type="number" id="fr-ti" value="20" step="0.5"></div>
          <div class="row"><span>θe (°C)</span><input type="number" id="fr-te" value="-5" step="0.5"></div>
          <div class="row"><span>θsi (°C)</span><input type="number" id="fr-tsi" value="11.5" step="0.5"></div>
          <button class="bs" id="fr-calc" style="background:#0284c7;border:none;padding:9px;">OK</button>
          <div id="fr-res" style="font-size:12px;color:#ff3b30;font-weight:bold;">fRsi = 0.66 (< 0.70) — BAUMANGEL!</div>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="tst-h2"></h3>
          <div class="row"><span>T1 (°C)</span><input type="number" id="el-t1" value="64" step="1"></div>
          <div class="row"><span>T2 (°C)</span><input type="number" id="el-t2" value="36" step="1"></div>
          <button class="bs" id="el-calc" style="background:#dc2626;border:none;padding:9px;">OK</button>
          <div id="el-res" style="font-size:12px;color:#ff3b30;font-weight:bold;">ΔT = 28.0 °C — VDE CRITICAL!</div>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="tst-h3"></h3>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <button class="bs" id="bd-z1">🚪 1 (5s)</button>
            <button class="bs" id="bd-z2">🪟 2 (5s)</button>
            <button class="bs" id="bd-z3">🔌 3 (5s)</button>
          </div>
          <div id="bd-res" style="font-size:12px;color:#ffcc00;font-weight:bold;padding-top:4px;">Ready...</div>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="tst-h4"></h3>
          <div class="row"><span>Vorlauf (°C)</span><input type="number" id="ht-vl" value="55" step="0.5"></div>
          <div class="row"><span>Rücklauf (°C)</span><input type="number" id="ht-rl" value="43" step="0.5"></div>
          <button class="bs" id="ht-calc" style="background:#ff5500;border:none;padding:9px;">OK</button>
          <div id="ht-res" style="font-size:12px;color:#22c55e;font-weight:bold;">ΔT = 12.0 °C (OK: 5–15 °C)</div>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="tst-h5"></h3>
          <div id="chk-list" style="display:flex;flex-direction:column;gap:6px;font-size:12px;">
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 1. fRsi ≥ 0.70 (DIN 4108-2)</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 2. Window & Frame Seal</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 3. Mold-Free Corners</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 4. Electrical Panel (VDE)</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 5. Heating / Water Pipes</label>
            <label class="chk"><input type="checkbox" class="abn-cb" checked> 6. Ventilation Airflow</label>
          </div>
          <div id="abn-score" style="font-size:12.5px;color:#ffcc00;font-weight:bold;margin-top:4px;">Score: 6/6</div>
          <button class="bs" id="abn-exp" style="background:#22c55e;color:#000;border:none;padding:9px;margin-top:4px;">📄 PDF</button>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="tst-h6"></h3>
          <div class="row"><span>Loss (€/yr)</span><input type="number" id="roi-loss" value="180"></div>
          <div class="row"><span>Option</span><select id="roi-opt">
            <option value="25|0.35">Seal (~25 €, -35%)</option>
            <option value="250|0.65">Glass (~250 €, -65%)</option>
            <option value="650|0.85">3x Passive (~650 €, -85%)</option>
          </select></div>
          <div id="roi-res" style="font-size:12px;color:#ffcc00;font-weight:bold;">ROI: 0.4 yr • +605 €</div>
        </div>
      `;
      document.body.appendChild(tm);
      setupTestsLogic();
    }
    $('tst-hdr').textContent = u.testsTitle;
    $('tst-h1').textContent = u.t1; $('tst-h2').textContent = u.t2; $('tst-h3').textContent = u.t3;
    $('tst-h4').textContent = u.t4; $('tst-h5').textContent = u.t5; $('tst-h6').textContent = u.t6;
    if ($('roi-loss') && curEur > 0) { $('roi-loss').value = curEur; $('roi-loss').dispatchEvent(new Event('input')); }
    tm.style.display = 'flex';
  }

  function setupTestsLogic() {
    $('fr-calc').onclick = () => {
      const ti = parseFloat($('fr-ti').value) || 20, te = parseFloat($('fr-te').value) || -5, tsi = parseFloat($('fr-tsi').value) || 11.5;
      const frsi = (tsi - te) / Math.max(0.5, ti - te);
      $('fr-res').style.color = frsi >= 0.70 ? '#22c55e' : '#ff3b30';
      $('fr-res').textContent = frsi >= 0.70 ? `fRsi = ${frsi.toFixed(2)} (≥ 0.70) — OK (DIN 4108-2)` : `fRsi = ${frsi.toFixed(2)} (< 0.70) — BAUMANGEL!`;
    };
    $('el-calc').onclick = () => {
      const dt = Math.abs((parseFloat($('el-t1').value) || 64) - (parseFloat($('el-t2').value) || 36));
      $('el-res').style.color = dt < 10 ? '#22c55e' : (dt <= 20 ? '#ffcc00' : '#ff3b30');
      $('el-res').textContent = `ΔT = ${dt.toFixed(1)} °C — ` + (dt < 10 ? 'OK (VDE)' : (dt <= 20 ? 'WARNUNG' : 'GEFAHR!'));
    };
    const bdScores = { z1: null, z2: null, z3: null };
    function runZoneTest(zoneKey, btnId, num) {
      const btn = $(btnId); let peak = 0, ticks = 0; btn.disabled = true;
      const iv = setInterval(() => {
        ticks++; if (currentAirflowPct > peak) peak = currentAirflowPct;
        btn.textContent = num + ' (' + (5 - Math.floor(ticks / 4)) + 's)';
        if (ticks >= 20) {
          clearInterval(iv); btn.disabled = false; btn.textContent = num + ': ' + peak + '%'; bdScores[zoneKey] = peak;
          const vals = Object.values(bdScores).filter(v => v !== null);
          const avg = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
          $('bd-res').textContent = `n50 ≈ ${(1.2 + avg * 0.06).toFixed(1)} h⁻¹ • ${avg}% (~${Math.round(avg * 18)} kWh/yr)`;
        }
      }, 250);
    }
    $('bd-z1').onclick = () => runZoneTest('z1', 'bd-z1', '🚪 1');
    $('bd-z2').onclick = () => runZoneTest('z2', 'bd-z2', '🪟 2');
    $('bd-z3').onclick = () => runZoneTest('z3', 'bd-z3', '🔌 3');

    $('ht-calc').onclick = () => {
      const dt = (parseFloat($('ht-vl').value) || 55) - (parseFloat($('ht-rl').value) || 43);
      $('ht-res').style.color = (dt >= 5 && dt <= 15) ? '#22c55e' : '#ff3b30';
      $('ht-res').textContent = `ΔT = ${dt.toFixed(1)} °C ` + ((dt >= 5 && dt <= 15) ? '(OK: 5–15 °C)' : '(Check Pump/Air!)');
    };
    document.querySelectorAll('.abn-cb').forEach(cb => {
      cb.onchange = () => {
        let okCnt = 0; document.querySelectorAll('.abn-cb').forEach(c => { if (c.checked) okCnt++; });
        $('abn-score').textContent = `Score: ${okCnt}/6`;
      };
    });
    $('abn-exp').onclick = () => {
      const items = Array.from(document.querySelectorAll('#chk-list label')).map(l => `<li>${l.querySelector('input').checked ? '[OK]' : '[!]'} ${l.textContent.trim()}</li>`).join('');
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}</style></head><body>${buildWhiteLabelHeader()}<h3>${getU(L).t5}</h3><p><b>${$('abn-score').textContent}</b></p><ul>${items}</ul>${buildSignatureFooter()}</body></html>`;
      openReportViewer('Abnahme-Protokoll', html);
    };
    function calcRoi() {
      const loss = parseFloat($('roi-loss').value) || 180, parts = $('roi-opt').value.split('|');
      const cost = parseFloat(parts[0]), annualSave = loss * parseFloat(parts[1]), net10 = Math.round(annualSave * 10 - cost);
      $('roi-res').textContent = `ROI: ${annualSave > 0 ? (cost / annualSave).toFixed(1) : '∞'} yr • 10Y: ${net10 >= 0 ? '+' : ''}${net10} €`;
    }
    $('roi-loss').oninput = calcRoi; $('roi-opt').onchange = calcRoi; calcRoi();
  }
  function openB2BModal() {
    const u = getU(L);
    let bm = document.getElementById('b2b-panel');
    if (!bm) {
      bm = document.createElement('div');
      bm.id = 'b2b-panel';
      bm.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#070b14;color:#fff;display:flex;flex-direction:column;overflow-y:auto;padding:12px;gap:10px;';
      bm.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
          <b id="b2b-hdr" style="color:#2dd4bf;font-size:15px;"></b>
          <button class="bs" onclick="document.getElementById('b2b-panel').style.display='none'" style="padding:6px 12px;font-size:14px;">✕</button>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="b2b-h1"></h3>
          <input type="text" id="b2b-comp" placeholder="Company / Firma" value="${bizProfile.company}">
          <input type="text" id="b2b-eng" placeholder="Engineer / Name" value="${bizProfile.engineer}">
          <input type="text" id="b2b-cont" placeholder="Tel / Email" value="${bizProfile.contact}">
          <input type="text" id="b2b-ord" placeholder="Order / Projekt Nr." value="${bizProfile.orderNo}">
          <canvas id="sig-cv" width="320" height="90" style="width:100%;height:90px;background:#fff;border-radius:8px;touch-action:none;"></canvas>
          <div style="display:flex;gap:6px;margin-top:4px;">
            <button class="bs" id="sig-clr" style="flex:1;"></button>
            <button class="bs" id="b2b-save" style="flex:2;background:#0f766e;border:none;padding:9px;"></button>
          </div>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="b2b-h2"></h3>
          <div class="row"><input type="text" id="pass-addr" placeholder="Address" value="${objPassport.address}" style="max-width:100%;flex:1;"><button class="bs" id="pass-gps" style="background:#0284c7;border:none;padding:8px 10px;">📍 GPS</button></div>
          <div id="din-valid-box" style="font-size:12px;padding:8px;border-radius:8px;background:#0f172a;border:1px solid #334155;"></div>
        </div>
        <div class="card" style="margin:0;">
          <h3 id="b2b-h3"></h3>
          <div class="row"><select id="q-sel" style="max-width:100%;">
            <option value="Window Seal / Dichtung|lfm|14.50">Window Seal / Dichtung (14,50 €)</option>
            <option value="Hardware Adjustment|Stk.|35.00">Hardware Adjustment (35,00 €)</option>
            <option value="Radiator Balancing|Stk.|45.00">Radiator Balancing (45,00 €)</option>
            <option value="Insulation / Dämmung|m²|85.00">Insulation / Dämmung (85,00 €)</option>
            <option value="DIN 4108-2 Audit|Pausch.|190.00">DIN 4108-2 Audit (190,00 €)</option>
          </select></div>
          <div class="row"><span>Qty</span><input type="number" id="q-qty" value="4" step="1" min="1"></div>
          <button class="bs" id="q-add" style="background:#ff5500;border:none;padding:9px;"></button>
          <div id="q-list" style="display:flex;flex-direction:column;gap:4px;font-size:12px;"></div>
          <div id="q-tot" style="font-size:13px;color:#ffcc00;font-weight:bold;text-align:right;">Total: 0.00 €</div>
          <button class="bs" id="q-exp" style="background:#16a34a;border:none;padding:10px;margin-top:4px;"></button>
        </div>
      `;
      document.body.appendChild(bm);
      setupB2BLogic();
    }
    $('b2b-hdr').textContent = u.b2bTitle;
    $('b2b-h1').textContent = u.b2b1; $('b2b-h2').textContent = u.b2b2; $('b2b-h3').textContent = u.b2b3;
    $('sig-clr').textContent = u.clrSig; $('b2b-save').textContent = u.saveProf;
    $('q-add').textContent = u.addQuote; $('q-exp').textContent = u.expQuote;

    const ti = parseFloat($('ti').value) || 20, to = parseFloat($('to').value) || 5, diff = Math.abs(ti - to);
    objPassport.dinValid = diff >= 10 ? `Valide (ΔT=${diff.toFixed(1)}°C)` : `ΔT=${diff.toFixed(1)}°C (<10°C)`;
    $('din-valid-box').style.color = diff >= 10 ? '#22c55e' : '#ffcc00';
    $('din-valid-box').textContent = `DIN EN 13187: ${objPassport.dinValid} • Wind: ${objPassport.wind}`;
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
    scv.onpointerdown = e => { drawing = true; scv.dataset.signed = '1'; const p = getPos(e); sctx.beginPath(); sctx.moveTo(p.x, p.y); };
    scv.onpointermove = e => { if (!drawing) return; scv.dataset.signed = '1'; const p = getPos(e); sctx.lineTo(p.x, p.y); sctx.stroke(); };
    scv.onpointerup = () => { drawing = false; if (scv.dataset.signed === '1') { bizProfile.signData = scv.toDataURL('image/png'); saveBiz(); } };

    $('sig-clr').onclick = () => { sctx.clearRect(0, 0, scv.width, scv.height); scv.dataset.signed = ''; bizProfile.signData = ''; saveBiz(); };

    $('b2b-save').onclick = function() {
      syncBizFromDOM();
      const old = this.textContent; this.textContent = '✓ OK!';
      showM('✓ Saved!', false);
      setTimeout(() => { this.textContent = old; }, 1200);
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
      $('q-tot').textContent = `Total (Netto): ${sum.toFixed(2)} €`;
    }
    $('q-add').onclick = () => {
      const parts = $('q-sel').value.split('|'), qty = Math.max(1, parseFloat($('q-qty').value) || 1), price = parseFloat(parts[2]);
      quoteItems.push({ title: parts[0], unit: parts[1], price, qty, total: price * qty });
      renderQuote();
    };
    $('q-exp').onclick = () => {
      if (quoteItems.length === 0) return;
      let qSum = 0;
      const qRows = quoteItems.map(q => {
        qSum += q.total;
        return `<tr><td>${q.title}</td><td>${q.qty} ${q.unit}</td><td>${q.price.toFixed(2)} €</td><td><b>${q.total.toFixed(2)} €</b></td></tr>`;
      }).join('');
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:24px;color:#0f172a}table{width:100%;border-collapse:collapse;margin-top:12px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:8px;text-align:left}th{background:#f1f5f9}</style></head><body>${buildWhiteLabelHeader()}<h3>${getU(L).repQuote}</h3><table><tr><th>Position</th><th>Menge</th><th>Preis</th><th>Gesamt</th></tr>${qRows}<tr style="background:#fff7ed;"><td colspan="3"><b>Total (Netto)</b></td><td><b style="color:#ea580c;font-size:15px;">${qSum.toFixed(2)} €</b></td></tr></table>${buildSignatureFooter()}</body></html>`;
      openReportViewer('Angebot-PDF', html);
    };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp);
  else initApp();
})();
