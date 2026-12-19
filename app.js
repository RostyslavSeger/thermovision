<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="theme-color" content="#05070e">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<title>ThermoVision PRO</title>
<link rel="manifest" href="manifest.json">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<style>
*{box-sizing:border-box;margin:0;padding:0;user-select:none;font-family:sans-serif}
body{background:#05070e;color:#fff;overflow:hidden}
#s0{position:fixed;inset:0;z-index:90;background:radial-gradient(circle at top,#230d3d,#05070e);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;gap:12px}
.tag{font-size:10px;font-weight:bold;color:#ff9500;background:rgba(255,149,0,.15);padding:5px 12px;border-radius:12px;border:1px solid #ff9500}
.logo{font-size:28px;font-weight:900}.logo span{color:#ff3b30}
.sub{font-size:13px;color:#cbd5e1;max-width:290px}
.langs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%;max-width:300px}
.lb{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff;padding:8px;border-radius:8px;font-weight:bold}
.lb.on{background:linear-gradient(90deg,#ff3b30,#ff9500);border-color:#ffcc00}
#go{background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;border:none;padding:15px 28px;border-radius:14px;font-size:15px;font-weight:bold}
#main{position:fixed;inset:0;display:none;flex-direction:column}
.tab{flex:1;position:relative;overflow-y:auto;display:none;padding-bottom:60px}.tab.act{display:block}
#v{position:fixed;width:2px;height:2px;opacity:.01;pointer-events:none}
#ar{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1}
.hud{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;padding-bottom:56px}
.top{pointer-events:auto;display:flex;justify-content:space-between;align-items:center;padding:8px;background:rgba(0,0,0,.72);gap:4px;flex-wrap:wrap}
.bs{background:#1e293b;color:#fff;border:1px solid #475569;padding:6px 7px;border-radius:8px;font-size:10px;font-weight:bold}
.leg{position:absolute;right:8px;top:45%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:3px;font-size:8px;background:rgba(0,0,0,.65);padding:5px 3px;border-radius:6px}
.lbar{width:6px;height:90px;border-radius:3px;background:linear-gradient(to top,#0011ff,#00e5ff,#22d74b,#ffcc00,#ff3b30,#fff)}
.wiz{pointer-events:auto;background:rgba(10,14,26,.92);border:1px solid #ff9500;margin:0 12px;padding:10px;border-radius:12px;display:flex;flex-direction:column;gap:6px}
.pbar{width:100%;height:5px;background:#1e293b;border-radius:3px;overflow:hidden}
.pfill{height:100%;width:0%;background:linear-gradient(90deg,#ff3b30,#ffcc00);transition:width .2s}
.bot{pointer-events:auto;background:rgba(5,7,14,.95);padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px}
#snap{width:46px;height:46px;border-radius:50%;background:#fff;border:3px solid #ff9500;color:#000;font-weight:900;font-size:10px;flex-shrink:0}
.gd{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;text-align:center;flex:1}
.gd div{background:rgba(255,255,255,.06);padding:6px;border-radius:10px}
.gd small{display:block;font-size:8px;color:#94a3b8}.gd b{font-size:13px;color:#ffcc00}
.card{background:#111827;border:1px solid #1e293b;border-radius:14px;padding:12px;margin:10px;display:flex;flex-direction:column;gap:8px}
.card h3{font-size:14px;color:#ff9500;display:flex;justify-content:space-between;align-items:center}
.row{display:flex;justify-content:space-between;align-items:center;font-size:13px;gap:8px}
.row select,.row input{background:#1e293b;color:#fff;border:1px solid #334155;padding:6px;border-radius:8px;font-size:12px;max-width:165px}
.chk{display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1}.chk input{width:16px;height:16px}
.rbox{background:rgba(255,149,0,.12);border:1px solid #ff9500;border-radius:10px;padding:10px;text-align:center}
.rbox b{font-size:19px;color:#ffcc00;display:block}
.grd{display:inline-block;padding:2px 8px;border-radius:6px;font-weight:900;font-size:13px;background:#ff3b30;color:#fff}
.nav{position:fixed;bottom:0;left:0;right:0;height:54px;background:#0b0e17;border-top:1px solid #1e293b;display:grid;grid-template-columns:repeat(4,1fr);z-index:40}
.nb{background:none;border:none;color:#64748b;font-size:10px;font-weight:bold}
.nb.on{color:#ff9500;background:rgba(255,149,0,.1)}
#mod{position:fixed;inset:0;z-index:99;background:rgba(0,0,0,.9);display:none;align-items:center;justify-content:center;padding:20px}
.mbox{background:#111827;border:1px solid #ff9500;border-radius:14px;padding:16px;max-width:340px;font-size:12px;line-height:1.5;display:flex;flex-direction:column;gap:10px;max-height:80vh;overflow-y:auto}
.item{background:#1e293b;padding:8px;border-radius:8px;font-size:11px;display:flex;justify-content:space-between;align-items:center}
#err-bar{display:none;position:fixed;top:0;left:0;right:0;z-index:999999;background:#dc2626;color:#fff;padding:10px;font-size:12px;font-weight:bold;}
</style>
</head>
<body>

<div id="s0">
  <div class="tag">COMMERCIAL BUILDING AUDIT SUITE</div>
  <div class="logo">THERMOVISION <span>PRO</span></div>
  <div class="sub" id="ts">Wärmebild-, Luftstrom- & Energie-Audit</div>
  <div class="langs">
    <button class="lb on" data-l="de">DE</button>
    <button class="lb" data-l="en">EN</button>
    <button class="lb" data-l="ru">RU</button>
    <button class="lb" data-l="ua">UA</button>
    <button class="lb" data-l="pl">PL</button>
    <button class="lb" data-l="fr">FR</button>
    <button class="lb" data-l="es">ES</button>
    <button class="lb" data-l="nl">NL</button>
  </div>
  <button id="go">SCANNER STARTEN</button>
  <button class="bs" id="leg-lnk" style="margin-top:8px">Legal & DSGVO / GDPR</button>
</div>

<div id="main">
  <div id="t1" class="tab act">
    <video id="v" autoplay playsinline muted></video>
    <canvas id="ar"></canvas>
    <div class="hud">
      <div class="top">
        <button class="bs" id="home-btn">MENU</button>
        <button class="bs" id="pal-btn">FLIR: IRON</button>
        <button class="bs" id="lmp-btn">LAMP</button>
        <button class="bs" id="pro-btn" style="border-color:#ffcc00;color:#ffcc00">PRO</button>
        <button class="bs" id="inf-btn">INFO</button>
      </div>
      <div class="leg"><span>MAX</span><div class="lbar"></div><span>MIN</span></div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <div class="wiz">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <b id="w-title" style="font-size:12px;color:#ffcc00">3-SCHRITT FENSTER-CHECK</b>
            <button class="bs" id="wiz-btn" style="background:#ff5500;color:#000;border:none">START AUDIT</button>
          </div>
          <div id="w-desc" style="font-size:11px;color:#cbd5e1">Tippen Sie auf START AUDIT für geführte Prüfung.</div>
          <div class="pbar"><div class="pfill" id="w-bar"></div></div>
        </div>
        <div class="bot">
          <button id="snap">FOTO</button>
          <div class="gd">
            <div><small id="l1">LECK</small><b id="v1">0%</b></div>
            <div id="box-v2"><small id="l2">STROM</small><b id="v2">0.00 m/s</b></div>
            <div><small id="l3">DICHT</small><b id="v3">100%</b></div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div id="t2" class="tab">
    <div class="card">
      <h3><span id="ah">FENSTER AUDIT (DIN/GEG)</span><button class="bs" id="gps-btn">GPS AUTO</button></h3>
      <div class="row"><span id="ar1">Raum / Fenster</span><input type="text" id="r-name" value="Wohnzimmer 1"></div>
      <div class="row"><span id="ar2">Verglasung</span><select id="uw">
        <option value="5.0">Einfachglas (5.0)</option>
        <option value="2.8" selected>Doppelglas alt (2.8)</option>
        <option value="1.3">Isolierglas (1.3)</option>
        <option value="0.8">Passivhaus 3-fach (0.8)</option>
      </select></div>
      <div class="row"><span id="ar3">Fläche (m²)</span><input type="number" id="ae" value="1.8" step="0.1"></div>
      <div class="row"><span id="ar4">Innen (°C)</span><input type="number" id="ti" value="20"></div>
      <div class="row"><span id="ar5">Außen (°C)</span><input type="number" id="to" value="5"></div>
      <div class="row"><span id="ar6">Preis (€/kWh)</span><input type="number" id="pr" value="0.14" step="0.01"></div>
      <label class="chk"><input type="checkbox" id="c1"><span id="ac1">Blatt-Test: Papier rutscht durch Dichtung</span></label>
      <label class="chk"><input type="checkbox" id="c2"><span id="ac2">Kondenswasser / Zugluft an Rahmenkante</span></label>
      <div class="rbox">
        <div style="margin-bottom:4px"><span id="acl">Klasse:</span> <span class="grd" id="grd">E</span></div>
        <b id="eres">0 € / Jahr</b>
        <span id="kres" style="font-size:11px;color:#cbd5e1">0 kWh</span>
        <span id="sav-txt" style="display:block;font-size:11px;color:#22c55e;margin-top:4px"></span>
      </div>
      <button class="bs" id="add-btn" style="background:#22d74b;color:#000;border:none;padding:11px;border-radius:10px;font-weight:bold">+ IN PROTOKOLL SPEICHERN</button>
    </div>
  </div>

  <div id="t3" class="tab">
    <div class="card">
      <h3 id="dh0">TAUPUNKT & SCHIMMEL</h3>
      <div class="row"><span id="dr1">Raumtemp (°C)</span><input type="number" id="dt" value="19"></div>
      <div class="row"><span id="dr2">Luftfeuchte (%)</span><input type="number" id="dh" value="62"></div>
      <div class="row"><span id="dr3">Wand/Ecke (°C)</span><input type="number" id="dw" value="12.5" step="0.5"></div>
      <div class="rbox">
        <small id="dsl">TAUPUNKT</small>
        <b id="dval">11.6 °C</b>
        <span id="dst" style="font-size:12px;font-weight:bold">OK</span>
      </div>
      <div id="tip-box" style="font-size:11px;color:#cbd5e1;background:#1e293b;padding:9px;border-radius:8px"></div>
    </div>
  </div>

  <div id="t4" class="tab">
    <div class="card">
      <h3><span id="hh">WOHNUNGS-PROTOKOLL</span><span id="tot-eur" style="color:#ffcc00">0 €</span></h3>
      <div id="log-list" style="display:flex;flex-direction:column;gap:6px"></div>
      <button class="bs" id="rep-btn" style="background:#ff9500;color:#000;border:none;padding:12px;border-radius:10px;font-weight:bold">PRO BERICHT EXPORT (HTML)</button>
    </div>
  </div>

  <div class="nav">
    <button class="nb on" data-t="t1" id="n1">SCANNER</button>
    <button class="nb" data-t="t2" id="n2">AUDIT €</button>
    <button class="nb" data-t="t3" id="n3">SCHIMMEL</button>
    <button class="nb" data-t="t4" id="n4">BERICHT</button>
  </div>
</div>

<div id="mod"><div class="mbox">
  <div id="mtxt" style="white-space:pre-line"></div>
  <input type="tel" id="pkey" placeholder="PRO-KEY" style="display:none;background:#1e293b;color:#fff;border:1px solid #ff9500;padding:8px;border-radius:8px;text-align:center;font-weight:bold">
  <button class="bs" id="act-btn" style="display:none;background:#22d74b;color:#000;border:none;padding:9px;border-radius:8px;font-weight:bold">ACTIVATE</button>
  <button class="bs" id="mcls" style="background:#ff9500;color:#000;border:none;padding:10px;border-radius:8px;font-weight:bold">OK</button>
</div></div>

<div id="err-bar"></div>

<script src="pro-lang.js?v=25"></script>
<script src="pro-lang-ext.js?v=25"></script>
<script src="pro-suite.js?v=33"></script>

<script>
window.onerror = function(msg, url, line) {
  var b = document.getElementById('err-bar');
  if(b) {
    b.style.display = 'block';
    b.textContent = 'ERR: ' + msg + ' (line ' + line + ')';
    setTimeout(function(){ b.style.display = 'none'; }, 6000);
  }
  return false;
};
</script>

</body>
</html>
