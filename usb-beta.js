const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });
let currentStream = null;
let mode = 'hardware';
let pipeMapper = false;
let maxHoldData = null;
let ghostImage = null;
let staticImg = null;
let pins = [];

async function connectDirectUSB() {
  if (!navigator.usb) {
    alert('WebUSB не поддерживается этим браузером. Используйте Chrome.');
    return;
  }
  try {
    const device = await navigator.usb.requestDevice({ filters: [] });
    const info = `USB: ${device.productName || 'IR Camera'} (VID:0x${device.vendorId.toString(16)}, PID:0x${device.productId.toString(16)})`;
    document.getElementById('camStatus').textContent = info;
    document.getElementById('resHud').textContent = info;
    alert(`Устройство найдено!\n${info}\nОткройте интерфейс 0 для захвата потока.`);
  } catch (e) {
    document.getElementById('camStatus').textContent = 'USB не выбран';
  }
}

async function refreshCameras() {
  try {
    if (!currentStream) {
      currentStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    }
    const devices = await navigator.mediaDevices.enumerateDevices();
    const videoDevices = devices.filter(d => d.kind === 'videoinput');
    const sel = document.getElementById('cameraSelect');
    sel.innerHTML = '';

    const usbOpt = document.createElement('option');
    usbOpt.value = 'webusb';
    usbOpt.text = '🔌 Прямой USB-Тепловизор (WebUSB OTG)';
    sel.appendChild(usbOpt);

    videoDevices.forEach((dev, idx) => {
      const opt = document.createElement('option');
      opt.value = dev.deviceId;
      opt.text = dev.label || `Камера телефона #${idx + 1}`;
      sel.appendChild(opt);
    });

    if (videoDevices.length > 0) {
      sel.selectedIndex = 1;
      await startCamera(sel.value);
    }
  } catch (e) {
    document.getElementById('camStatus').textContent = 'Нет доступа к камере';
  }
}

document.getElementById('cameraSelect').addEventListener('change', e => {
  if (e.target.value === 'webusb') {
    connectDirectUSB();
  } else {
    staticImg = null;
    startCamera(e.target.value);
  }
});

async function startCamera(deviceId) {
  if (currentStream) currentStream.getTracks().forEach(t => t.stop());
  currentStream = await navigator.mediaDevices.getUserMedia({
    video: { deviceId: { exact: deviceId }, width: { ideal: 640 }, height: { ideal: 480 } }
  });
  video.srcObject = currentStream;
  const track = currentStream.getVideoTracks()[0];
  document.getElementById('camStatus').textContent = track.label || 'Камера активна';
  maxHoldData = null;
}

function loadThermalPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    staticImg = img;
    canvas.width = img.width;
    canvas.height = img.height;
    document.getElementById('resHud').textContent = `${img.width}×${img.height} | ИМПОРТ ИК`;
    document.getElementById('camStatus').textContent = 'Снимок с тепловизора';
  };
  img.src = URL.createObjectURL(file);
}

function setMode(m) {
  mode = m;
  document.getElementById('btnHardware').classList.toggle('active', m === 'hardware');
  document.getElementById('btnSim').classList.toggle('active', m === 'sim');
  document.getElementById('modeHud').textContent = m === 'hardware' ? 'IR / RAW' : 'OPTICAL SIM';
  maxHoldData = null;
}

function togglePipeMapper() {
  pipeMapper = !pipeMapper;
  maxHoldData = null;
  document.getElementById('btnPipe').classList.toggle('active', pipeMapper);
}

canvas.addEventListener('click', e => {
  const rect = canvas.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
  const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
  const label = document.getElementById('pinType').value;
  pins.push({ x, y, label, id: pins.length + 1 });
  renderPins();
});

function clearPins() {
  pins = [];
  maxHoldData = null;
  renderPins();
}

function renderPins() {
  const box = document.getElementById('pinList');
  if (!pins.length) {
    box.textContent = 'Меток пока нет — нажмите на проблемную зону кадра.';
    return;
  }
  box.innerHTML = pins.map(p =>
    `<div class="pin-item"><span>#${p.id} ${p.label}</span><span>X:${Math.round(p.x)} Y:${Math.round(p.y)}</span></div>`
  ).join('');
}

function drawLoop() {
  if (staticImg) {
    ctx.drawImage(staticImg, 0, 0, canvas.width, canvas.height);
    drawOverlay();
  } else if (video.readyState >= 2) {
    if (canvas.width !== video.videoWidth && video.videoWidth > 0) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      document.getElementById('resHud').textContent = `${video.videoWidth}×${video.videoHeight} | LIVE`;
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    let frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let d = frame.data;

    if (mode === 'sim') {
      for (let i = 0; i < d.length; i += 4) {
        const lum = 0.299 * d[i] + 0.587 * d[i+1] + 0.114 * d[i+2];
        d[i] = Math.min(255, Math.max(0, (lum - 80) * 2.2));
        d[i+1] = Math.min(255, Math.max(0, 255 - Math.abs(lum - 140) * 2.5));
        d[i+2] = Math.min(255, Math.max(0, (150 - lum) * 2.2));
      }
    }

    if (pipeMapper) {
      if (!maxHoldData || maxHoldData.length !== d.length) {
        maxHoldData = new Uint8ClampedArray(d);
      } else {
        for (let i = 0; i < d.length; i += 4) {
          const curBri = d[i] + d[i+1] * 0.5;
          const oldBri = maxHoldData[i] + maxHoldData[i+1] * 0.5;
          if (curBri > oldBri) {
            maxHoldData[i] = d[i]; maxHoldData[i+1] = d[i+1]; maxHoldData[i+2] = d[i+2];
          }
          d[i] = maxHoldData[i]; d[i+1] = maxHoldData[i+1]; d[i+2] = maxHoldData[i+2];
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
    drawOverlay();
  }
  requestAnimationFrame(drawLoop);
}

function drawOverlay() {
  if (ghostImage) {
    ctx.save();
    ctx.globalAlpha = 0.35;
    ctx.drawImage(ghostImage, 0, 0, canvas.width, canvas.height);
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.12)';
  ctx.lineWidth = 1;
  for (let x = canvas.width / 4; x < canvas.width; x += canvas.width / 4) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
  }
  for (let y = canvas.height / 4; y < canvas.height; y += canvas.height / 4) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
  }
  pins.forEach(p => {
    ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,85,0,0.88)'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif';
    ctx.fillText(`#${p.id}`, p.x + 12, p.y + 4);
  });
}

function captureBefore() {
  const url = canvas.toDataURL('image/jpeg', 0.9);
  document.getElementById('imgBefore').src = url;
  document.getElementById('compareBox').style.display = 'grid';
  const img = new Image();
  img.onload = () => { ghostImage = img; };
  img.src = url;
}

function captureAfter() {
  ghostImage = null;
  document.getElementById('imgAfter').src = canvas.toDataURL('image/jpeg', 0.9);
  document.getElementById('compareBox').style.display = 'grid';
}

function calcPhysics() {
  const tIn = parseFloat(document.getElementById('tIn').value) || 20;
  const rh = parseFloat(document.getElementById('rhIn').value) || 60;
  const tOut = parseFloat(document.getElementById('tOut').value) || 2;
  const area = parseFloat(document.getElementById('areaM2').value) || 2.5;
  const a = 17.27, b = 237.7;
  const alpha = ((a * tIn) / (b + tIn)) + Math.log(rh / 100);
  const dew = (b * alpha) / (a - alpha);
  const critSurf = tOut + 0.70 * (tIn - tOut);
  const deltaT = Math.max(0, tIn - tOut);
  const euroLoss = Math.round(area * 2.4 * deltaT * 24 * 180 / 1000 * 0.14);

  document.getElementById('dewVal').textContent = dew.toFixed(1) + ' °C';
  document.getElementById('moldVal').textContent = critSurf.toFixed(1) + ' °C';
  document.getElementById('lossVal').textContent = `~${euroLoss} € / год`;
  const st = document.getElementById('dinStatus');
  if (critSurf <= dew + 2.0) {
    st.textContent = 'Критично (DIN 4108-2)'; st.className = 'warn';
  } else {
    st.textContent = 'В пределах нормы'; st.className = 'ok';
  }
}

calcPhysics();
refreshCameras();
drawLoop();
