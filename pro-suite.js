(function() {
  function getLang() {
    const T = window.PRO_LANG || {};
    const l = (typeof L !== 'undefined' && T[L]) ? L : 'de';
    return T[l] || T.de;
  }

  async function initGooglePlayBilling() {
    if (window.AndroidBilling) {
      const pkey = document.getElementById('pkey');
      if (pkey && pkey.parentElement && !document.getElementById('gplay-sub-btn')) {
        const subBox = document.createElement('div');
        subBox.style.cssText = 'margin:10px 0;padding:10px;background:rgba(255,149,0,0.12);border:1px solid #ff9500;border-radius:10px;text-align:center;';
        subBox.innerHTML = `<div style="font-size:12px;color:#ffcc00;font-weight:bold;margin-bottom:6px;">Google Play PRO (3.99 € / 25.99 €)</div>
          <button id="gplay-sub-btn" style="width:100%;padding:11px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;font-weight:bold;font-size:13px;">⭐ SUBSCRIBE / ABO (GOOGLE PLAY)</button>`;
        pkey.parentElement.insertBefore(subBox, pkey);
        document.getElementById('gplay-sub-btn').onclick = () => window.AndroidBilling.buyPro();
      }
      return;
    }

    if (!('getDigitalGoodsService' in window)) return;
    try {
      const billingUrl = 'https://play.google' + '.com/billing';
      const svc = await window.getDigitalGoodsService(billingUrl);
      if (!svc) return;

      const existing = await svc.listPurchases();
      if (existing && existing.some(p => p.itemId === 'thermovision_pro')) {
        if (typeof isPro !== 'undefined') isPro = true;
        localStorage.setItem('tv_pro', '1');
        if (typeof updateProUI === 'function') updateProUI();
      }

      const details = await svc.getDetails(['thermovision_pro']);
      const priceTxt = (details && details[0] && details[0].price)
        ? `${details[0].price.value} ${details[0].price.currency}`
        : '3.99 € / 25.99 €';

      const pkey = document.getElementById('pkey');
      if (pkey && pkey.parentElement && !document.getElementById('gplay-sub-btn')) {
        const subBox = document.createElement('div');
        subBox.style.cssText = 'margin:10px 0;padding:10px;background:rgba(255,149,0,0.12);border:1px solid #ff9500;border-radius:10px;text-align:center;';
        subBox.innerHTML = `<div style="font-size:12px;color:#ffcc00;font-weight:bold;margin-bottom:6px;">Google Play PRO (${priceTxt})</div>
          <button id="gplay-sub-btn" style="width:100%;padding:11px;border:none;border-radius:8px;background:linear-gradient(90deg,#ff3b30,#ff9500);color:#fff;font-weight:bold;font-size:13px;">⭐ SUBSCRIBE / ABO (GOOGLE PLAY)</button>`;
        pkey.parentElement.insertBefore(subBox, pkey);

        document.getElementById('gplay-sub-btn').onclick = async () => {
          try {
            const req = new PaymentRequest([{
              supportedMethods: billingUrl,
              data: { sku: 'thermovision_pro' }
            }]);
            const resp = await req.show();
            await resp.complete('success');
            if (typeof isPro !== 'undefined') isPro = true;
            localStorage.setItem('tv_pro', '1');
            if (typeof updateProUI === 'function') updateProUI();
            if (typeof cA === 'function') cA();
            if (typeof cD === 'function') cD();
            alert('ThermoVision PRO Activated!');
          } catch (err) {
            console.log('Billing:', err);
          }
        };
      }
    } catch (e) {
      console.log('Digital Goods API:', e);
    }
  }
    function injectUI() {
    const topBar = document.querySelector('#t1 .top');
    if (topBar && !document.getElementById('btn-guide')) {
      const gBtn = document.createElement('button');
      gBtn.id = 'btn-guide'; gBtn.className = 'bs'; gBtn.onclick = openGuide;
      topBar.appendChild(gBtn);

      const lBtn = document.createElement('button');
      lBtn.id = 'btn-lab'; lBtn.className = 'bs';
      lBtn.style.cssText = 'background:#ff5500;border-color:#ffcc00;color:#fff;';
      lBtn.onclick = openLab;
      topBar.appendChild(lBtn);
    }

    const s0 = document.getElementById('s0');
    if (s0 && !document.getElementById('s0-guide')) {
      const sg = document.createElement('button');
      sg.id = 's0-guide'; sg.className = 'bs'; sg.onclick = openGuide;
      s0.appendChild(sg);
    }

    const gMod = document.createElement('div');
    gMod.id = 'guide-modal';
    gMod.innerHTML = `<div class="pl-head"><h2 id="gd-h"></h2><button class="pl-close" onclick="document.getElementById('guide-modal').style.display='none'">✕</button></div>
      <div class="gd-sec"><b id="gd-1t"></b><span id="gd-1d"></span></div>
      <div class="gd-sec"><b id="gd-2t"></b><span id="gd-2d"></span></div>
      <div class="gd-sec"><b id="gd-3t"></b><span id="gd-3d"></span></div>
      <div class="gd-sec"><b id="gd-4t"></b><span id="gd-4d"></span></div>`;
    document.body.appendChild(gMod);

    const lMod = document.createElement('div');
    lMod.id = 'pro-lab-modal';
    lMod.innerHTML = `<div class="pl-head"><h2 id="pl-h"></h2><button class="pl-close no-print" onclick="document.getElementById('pro-lab-modal').classList.remove('fs-mode');document.getElementById('pro-lab-modal').style.display='none'">✕</button></div>
      <button id="fs-exit-btn" onclick="document.getElementById('pro-lab-modal').classList.remove('fs-mode')">⛶ EXIT FULLSCREEN</button>
      <div class="pl-card no-print">
        <div class="pl-row">
          <select id="pl-cam-src" class="pl-sel">
            <option value="live">📱 Phone Live Scanner</option>
            <option value="usb">🔌 USB-C IR Live (Thermal Master P1)</option>
            <option value="file">📂 Imported IR Photo (P1 / FLIR / HIKMICRO)</option>
          </select>
        </div>
        <div class="pl-row" style="margin-bottom:0">
          <input type="file" id="pl-file" accept="image/*" style="display:none">
          <button class="pl-btn pro" id="pl-imp" onclick="document.getElementById('pl-file').click()"></button>
          <button class="pl-btn" id="pl-pipe"></button>
          <button class="pl-btn" id="pl-rot">🔄 180°</button>
          <button class="pl-btn" onclick="document.getElementById('pro-lab-modal').classList.add('fs-mode')">⛶ Full</button>
          <button class="pl-btn" id="pl-clr"></button>
        </div>
      </div>
      <div class="pl-box"><canvas id="pl-canvas" width="640" height="480"></canvas></div>
      <div class="pl-card no-print"><h3 id="pl-phint"></h3>
        <div class="pl-row"><select id="pl-ptype" class="pl-sel"><option id="po1"></option><option id="po2"></option><option id="po3"></option><option id="po4"></option></select></div>
        <div id="pl-plist"></div>
      </div>
      <div class="pl-card">
        <div class="pl-row no-print"><button class="pl-btn" id="pl-b1"></button><button class="pl-btn" id="pl-b2"></button><button class="pl-btn pro" id="pl-pdf" onclick="window.print()"></button></div>
        <div class="pl-cmp" id="pl-cmp" style="display:none"><img id="pl-i1"><img id="pl-i2"></div>
      </div>`;
    document.body.appendChild(lMod);
    initLabCanvas(); applyLang(); initGooglePlayBilling();
  }

  function applyLang() {
    const t = getLang(); if (!t) return;
    if (document.getElementById('btn-guide')) document.getElementById('btn-guide').textContent = t.gBtn;
    if (document.getElementById('s0-guide')) document.getElementById('s0-guide').textContent = t.gBtn;
    if (document.getElementById('btn-lab')) document.getElementById('btn-lab').textContent = t.lBtn;
    document.getElementById('gd-h').textContent = t.gTitle;
    ['1','2','3','4'].forEach(n => {
      document.getElementById('gd-'+n+'t').textContent = t['g'+n+'t'];
      document.getElementById('gd-'+n+'d').textContent = t['g'+n+'d'];
    });
    document.getElementById('pl-h').textContent = t.lTitle;
    document.getElementById('pl-imp').textContent = t.imp;
    document.getElementById('pl-pipe').textContent = t.pipe;
    document.getElementById('pl-clr').textContent = t.clr;
    document.getElementById('pl-phint').textContent = t.pinHint;
    ['1','2','3','4'].forEach(n => document.getElementById('po'+n).textContent = t['p'+n]);
    document.getElementById('pl-b1').textContent = t.b1;
    document.getElementById('pl-b2').textContent = t.b2;
    document.getElementById('pl-pdf').textContent = t.pdf;
  }

  function openGuide() { applyLang(); document.getElementById('guide-modal').style.display = 'flex'; }
  function openLab() {
    if (typeof isPro !== 'undefined' && !isPro && typeof openPro === 'function') { openPro(); return; }
    applyLang(); document.getElementById('pro-lab-modal').style.display = 'flex';
  }
    function initLabCanvas() {
    const c = document.getElementById('pl-canvas'), ctx = c.getContext('2d', { willReadFrequently: true });
    let loadedImg = null, ghostImg = null, pipe = false, flip180 = false, usbMode = false, maxHold = null, pins = [];
    const usbImg = new Image();
    usbImg.crossOrigin = 'anonymous';
    let usbBusy = false;
    const bridgeHost = 'http://127.0' + '.0.1:8765';

    setInterval(() => {
      if (!usbMode || usbBusy || document.getElementById('pro-lab-modal').style.display !== 'flex') return;
      usbBusy = true;
      usbImg.onload = () => { loadedImg = usbImg; usbBusy = false; };
      usbImg.onerror = () => { usbBusy = false; };
      usbImg.src = bridgeHost + '/frame.jpg?t=' + Date.now();
    }, 90);

    document.getElementById('pl-rot').onclick = function() {
      flip180 = !flip180; this.classList.toggle('act', flip180);
    };

    document.getElementById('pl-cam-src').onchange = async e => {
      usbMode = (e.target.value === 'usb');
      if (e.target.value === 'live') { loadedImg = null; maxHold = null; }
      else if (e.target.value === 'file') { document.getElementById('pl-file').click(); }
      else if (usbMode) {
        maxHold = null;
        try {
          const r = await fetch(bridgeHost + '/status');
          const st = await r.text();
          if (!st.startsWith('CONNECTED')) document.getElementById('pl-file').click();
        } catch (err) {
          document.getElementById('pl-file').click();
        }
      }
    };

    document.getElementById('pl-file').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      usbMode = false; document.getElementById('pl-cam-src').value = 'file';
      const im = new Image(); im.onload = () => { loadedImg = im; maxHold = null; c.width = im.width; c.height = im.height; };
      im.src = URL.createObjectURL(f);
    };
    document.getElementById('pl-pipe').onclick = function() { pipe = !pipe; maxHold = null; this.classList.toggle('act', pipe); };
    document.getElementById('pl-clr').onclick = () => { pins = []; maxHold = null; ghostImg = null; document.getElementById('pl-plist').innerHTML = ''; };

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

    function loop() {
      requestAnimationFrame(loop);
      if (document.getElementById('pro-lab-modal').style.display !== 'flex') return;
      const src = loadedImg || document.getElementById('ar'); if (!src) return;
      if (!loadedImg && src.width > 0 && c.width !== src.width) { c.width = src.width; c.height = src.height; }
      ctx.save();
      if (flip180) { ctx.translate(c.width, c.height); ctx.rotate(Math.PI); }
      ctx.drawImage(src, 0, 0, c.width, c.height);
      ctx.restore();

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
    injectUI();
    document.querySelectorAll('.lb').forEach(b => b.addEventListener('click', () => setTimeout(applyLang, 50)));
  });
})();
      
