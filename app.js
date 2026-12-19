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

let L='de', mode='OPTICAL', pal='IRON', baseN=35, sens=4, waveHist=new Array(40).fill(0), started=false;
let wakeLock = null;

function showModal(txt){
  document.getElementById('mtxt').textContent=txt;
  document.getElementById('mod').style.display='flex';
}

document.getElementById('mcls').onclick=()=>document.getElementById('mod').style.display='none';
document.getElementById('leg-lnk').onclick=()=>showModal(D[L].leg);
document.getElementById('inf-btn').onclick=()=>showModal(D[L].leg);

document.getElementById('home-btn').onclick=()=>{
  document.getElementById('main').style.display='none';
  document.getElementById('s0').style.display='flex';
  releaseWakeLock();
};

function setL(c){
  if(!D[c])return;
  L=c;
  const d=D[c];
  document.getElementById('ts').textContent=d.s;
  document.getElementById('go').textContent=d.b;
  document.getElementById('pill').textContent=d.sc;
  document.getElementById('l1').textContent=d.l1;
  document.getElementById('l2').textContent=d.l2;
  document.getElementById('l3').textContent=d.l3;
  document.querySelectorAll('.lb').forEach(b=>b.classList.toggle('on',b.dataset.l===c));
  localStorage.setItem('tv_lang', L);
}

// Восстановление языка из localStorage
const savedLang = localStorage.getItem('tv_lang');
if(savedLang && D[savedLang]) setL(savedLang);

document.querySelectorAll('.lb').forEach(b=>b.onclick=()=>setL(b.dataset.l));

document.getElementById('sr').oninput=function(){
  sens=Number(this.value);
  document.getElementById('sv').textContent=sens;
  localStorage.setItem('tv_sens', sens);
};

// Восстановление sens
const savedSens = localStorage.getItem('tv_sens');
if(savedSens) {
  sens = Number(savedSens);
  if(document.getElementById('sr')) document.getElementById('sr').value = sens;
  if(document.getElementById('sv')) document.getElementById('sv').textContent = sens;
}

document.querySelectorAll('.nb').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.nb').forEach(x=>x.classList.remove('on'));
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('act'));
  b.classList.add('on');
  document.getElementById(b.dataset.t).classList.add('act');
});

function cA(){
  let u=+document.getElementById('uw').value||2.8;
  if(document.getElementById('c1').checked)u+=0.4;
  if(document.getElementById('c2').checked)u+=0.5;
  const a=+document.getElementById('am').value||1.8,
        ti=+document.getElementById('ti').value||20,
        to=+document.getElementById('to').value||5,
        pr=+document.getElementById('pr').value||.14,
        k=Math.round(u*a*Math.max(0,ti-to)*4.32),
        eur=k*pr,
        save=Math.max(0,eur-(Math.round(0.8*a*Math.max(0,ti-to)*4.32)*pr));
  document.getElementById('eres').textContent=eur.toFixed(1)+' € / Jahr';
  document.getElementById('kres').textContent=k+' kWh / Season';
  document.getElementById('sav-txt').textContent='Ersparnis 3-fach Glas: +'+save.toFixed(0)+' € / Jahr';
  const g=document.getElementById('grd');
  if(u<=0.9){g.textContent='A+';g.style.background='#32d74b'}
  else if(u<=1.4){g.textContent='B';g.style.background='#84cc16'}
  else if(u<=2.8){g.textContent='E';g.style.background='#ff9500'}
  else{g.textContent='G';g.style.background='#ff3b30'}
}

['uw','am','ti','to','pr','c1','c2'].forEach(i=>document.getElementById(i).oninput=cA);
cA();

// ИСПРАВЛЕНО: завершена строка gps-btn
document.getElementById('gps-btn').onclick = function() {
  if(!navigator.geolocation) {
    showModal('GPS nicht verfügbar');
    return;
  }
  this.textContent = '...';
  navigator.geolocation.getCurrentPosition(
    (p) => {
      this.textContent = 'GPS: ' + p.coords.latitude.toFixed(4) + ', ' + p.coords.longitude.toFixed(4);
    },
    (e) => {
      this.textContent = 'GPS FEHLER';
      showModal('GPS Fehler: ' + e.message);
    }
  );
};

function cD(){
  const t=+document.getElementById('dt').value||19,
        h=Math.min(100,Math.max(1,+document.getElementById('dh').value||60)),
        w=+document.getElementById('dw').value||12,
        al=((17.27*t)/(237.7+t))+Math.log(h/100),
        dp=(237.7*al)/(17.27-al);
  document.getElementById('dval').textContent=dp.toFixed(1)+' °C';
  const s=document.getElementById('dst');
  if(w<=dp+.5){s.textContent='SCHIMMEL-GEFAHR!';s.style.color='#ff3b30'}
  else if(w<=dp+2.5){s.textContent='WARNUNG';s.style.color='#ffcc00'}
  else{s.textContent='SICHER';s.style.color='#32d74b'}
}

['dt','dh','dw'].forEach(i=>document.getElementById(i).oninput=cD);
cD();

document.getElementById('rep-btn').onclick=()=>{
  const html='<h2>ThermoVision PRO Bericht</h2><p>Datum: '+new Date().toLocaleString()+'</p><hr><p><strong>Fenster Verlust:</strong> '+document.getElementById('eres').textContent+'</p><p><strong>Klasse:</strong> '+document.getElementById('grd').textContent+'</p><p><strong>Taupunkt:</strong> '+document.getElementById('dval').textContent+' - '+document.getElementById('dst').textContent+'</p>';
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));
  a.download='ThermoVision-Bericht.html';
  a.click();
};

function paintIron(o,i,v){
  if(v<64){o.data[i]=v*1.5;o.data[i+1]=0;o.data[i+2]=v*2.5}
  else if(v<128){o.data[i]=96+(v-64)*2.4;o.data[i+1]=0;o.data[i+2]=160-(v-64)*2}
  else if(v<192){o.data[i]=255;o.data[i+1]=(v-128)*3.2;o.data[i+2]=0}
  else{o.data[i]=255;o.data[i+1]=205+(v-192)*.8;o.data[i+2]=(v-192)*4}
  o.data[i+3]=255;
}

// Wake Lock функции
async function requestWakeLock() {
  try {
    if('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => {
        console.log('Wake Lock released');
      });
    }
  } catch(e) {
    console.log('Wake Lock error:', e);
  }
}

function releaseWakeLock() {
  if(wakeLock) {
    wakeLock.release();
    wakeLock = null;
  }
}

// Обработка visibilitychange для Wake Lock
document.addEventListener('visibilitychange', async () => {
  if(document.visibilityState === 'visible' && started) {
    await requestWakeLock();
  } else {
    releaseWakeLock();
  }
});

document.getElementById('go').onclick = async () => {
  document.getElementById('s0').style.display='none';
  document.getElementById('main').style.display='flex';
  
  if(started) return;
  started=true;
  
  // Запрос Wake Lock при старте сканера
  await requestWakeLock();
  
  const vid=document.getElementById('v'),
        ar=document.getElementById('ar'),
        ax=ar.getContext('2d');
  let an=null, dt=null, bW=23.4, pF=null, cL=0, sm=0;
  
  document.getElementById('pal-btn').onclick=function(){
    pal=pal==='IRON'?'RAINBOW':(pal==='RAINBOW'?'OFF':'IRON');
    this.textContent='FLIR: '+pal;
    localStorage.setItem('tv_pal', pal);
  };
  
  document.getElementById('md-btn').onclick=function(){
    mode=mode==='OPTICAL'?'AIRFLOW':'OPTICAL';
    this.textContent=mode;
    localStorage.setItem('tv_mode', mode);
  };
  
  document.getElementById('cal-btn').onclick=function(){
    baseN=cL+4;
    this.textContent='CAL ('+Math.round(baseN)+')';
    localStorage.setItem('tv_baseN', baseN);
  };
  
  // Восстановление настроек из localStorage
  const savedPal = localStorage.getItem('tv_pal');
  if(savedPal && ['IRON','RAINBOW','OFF'].includes(savedPal)) {
    pal = savedPal;
    document.getElementById('pal-btn').textContent = 'FLIR: '+pal;
  }
  
  const savedMode = localStorage.getItem('tv_mode');
  if(savedMode && ['OPTICAL','AIRFLOW'].includes(savedMode)) {
    mode = savedMode;
    document.getElementById('md-btn').textContent = mode;
  }
  
  const savedBaseN = localStorage.getItem('tv_baseN');
  if(savedBaseN) {
    baseN = Number(savedBaseN);
    document.getElementById('cal-btn').textContent = 'CAL ('+Math.round(baseN)+')';
  }
  
  // ИСПРАВЛЕНО: нормальная обработка ошибок getUserMedia
  try {
    vid.srcObject = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' }
    });
  } catch(e) {
    showModal('Kamera Fehler: ' + e.message + '\n\nBitte erlauben Sie den Kamerazugriff in den Einstellungen.');
    started = false;
    return;
  }
  
  try {
    const aS = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation:false, noiseSuppression:false, autoGainControl:false }
    });
    const cx = new(window.AudioContext||window.webkitAudioContext)();
    if(cx.state==='suspended') await cx.resume();
    const sr = cx.createMediaStreamSource(aS);
    an = cx.createAnalyser();
    an.fftSize = 2048;
    sr.connect(an);
    dt = new Uint8Array(an.frequencyBinCount);
    bW = cx.sampleRate/an.fftSize;
  } catch(e) {
    console.log('Audio error:', e);
    // Продолжаем без аудио
  }
  
  const off=document.createElement('canvas');
  off.width=96; off.height=96;
  const ox=off.getContext('2d',{willReadFrequently:true});
  
  const thC=document.createElement('canvas');
  thC.width=96; thC.height=96;
  const thX=thC.getContext('2d');
  
  document.getElementById('snap').onclick=()=>{
    const a=document.createElement('a');
    a.download='ThermoVision-'+Date.now()+'.png';
    a.href=ar.toDataURL();
    a.click();
  };
  
  function lp(){
    requestAnimationFrame(lp);
    if(document.getElementById('main').style.display==='none') return;
    
    ar.width=innerWidth;
    ar.height=innerHeight;
    const cx=ar.width/2, cy=ar.height/2;
    let rw=0, cLum=0, bLum=0;
    
    if(vid.readyState>=2){
      ox.drawImage(vid,0,0,96,96);
      const im=ox.getImageData(0,0,96,96).data;
      
      if(pal!=='OFF'){
        const out=thX.createImageData(96,96);
        for(let i=0;i<im.length;i+=4){
          const v=(im[i]+im[i+1]+im[i+2])/3;
          paintIron(out,i,v);
        }
        thX.putImageData(out,0,0);
        ax.drawImage(thC,0,0,ar.width,ar.height);
      } else {
        ax.drawImage(vid,0,0,ar.width,ar.height);
      }
      
      let cD=0, bD=0;
      for(let y=0;y<96;y+=3){
        for(let x=0;x<96;x+=3){
          const i=(y*96+x)*4;
          const lum=(im[i]+im[i+1]+im[i+2])/3;
          if(x>=34&&x<=62&&y>=34&&y<=62){
            cLum+=lum;
            if(pF) cD+=Math.abs(im[i]-pF[i])+Math.abs(im[i+1]-pF[i+1]);
          } else {
            bLum+=lum;
            if(pF) bD+=Math.abs(im[i]-pF[i])+Math.abs(im[i+1]-pF[i+1]);
          }
        }
      }
      
      if(mode==='OPTICAL'&&pF) {
        rw=Math.min(100,Math.round(Math.max(0,(cD/841)-((bD/8375)*1.5)-sens)*4.5));
      }
      pF=new Uint8ClampedArray(im);
    }
    
    if(mode==='AIRFLOW'&&an){
      an.getByteFrequencyData(dt);
      const b1=Math.max(1,Math.floor(20/bW)),
            b2=Math.floor(220/bW),
            b3=Math.floor(3000/bW);
      let lS=0, mS=0;
      for(let i=b1;i<=b2;i++) lS+=dt[i];
      for(let i=b2+1;i<=b3;i++) mS+=dt[i];
      cL=lS/(b2-b1+1);
      if(cL>baseN&&(cL/((mS/(b3-b2))||1))>1.35) {
        rw=Math.min(100,Math.round((cL-baseN)*3));
      }
    }
    
    sm=Math.round(sm*.75+rw*.25);
    waveHist.push(sm);
    waveHist.shift();
    
    const d=D[L], pl=document.getElementById('pill');
    document.getElementById('v1').textContent=sm+'%';
    document.getElementById('v2').textContent=(sm*.035).toFixed(2)+' m/s';
    document.getElementById('v3').textContent=(100-sm)+'%';
    
    ax.strokeStyle='rgba(255,255,255,.7)';
    ax.lineWidth=1.5;
    ax.strokeRect(cx-60,cy-60,120,120);
    
    const dT=((cLum/841)-(bLum/8375))*0.08;
    ax.fillStyle='#ffcc00';
    ax.font='bold 11px sans-serif';
    ax.fillText('ΔT: '+(dT>=0?'+':'')+dT.toFixed(1)+'°C',cx-55,cy-66);
    
    ax.beginPath();
    ax.strokeStyle='#00e5ff';
    waveHist.forEach((v,idx)=>{
      const px=cx-55+(idx*2.8), py=cy+50-(v*.4);
      idx===0?ax.moveTo(px,py):ax.lineTo(px,py);
    });
    ax.stroke();
    
    if(sm>12){
      pl.textContent=d.lk;
      pl.style.color='#ffcc00';
      const r=65+sm*1.2, g=ax.createRadialGradient(cx,cy,5,cx,cy,r);
      g.addColorStop(0,'rgba(255,255,255,.85)');
      g.addColorStop(.4,'rgba(255,204,0,.6)');
      g.addColorStop(1,'rgba(255,0,0,0)');
      ax.fillStyle=g;
      ax.beginPath();
      ax.arc(cx,cy,r,0,Math.PI*2);
      ax.fill();
    } else {
      pl.textContent=d.ok;
      pl.style.color='#00e5ff';
    }
  }
  
  lp();
};
