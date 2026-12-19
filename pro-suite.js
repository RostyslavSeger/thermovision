// pdf-fix.js v2 — надёжный экспорт PDF в TWA через Web Share API
(function() {
  'use strict';

  function buildPdfFromCanvas(canvas, filename) {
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
    return new Blob(chunks, { type: 'application/pdf' });
  }

  function renderSheetToCanvas(sheet) {
    var lines = sheet.innerText.split('\n').map(function(s){return s.trim();}).filter(Boolean);
    var imgs = Array.prototype.slice.call(sheet.querySelectorAll('img'));
    var cv = document.createElement('canvas'); cv.width = 794; cv.height = 1123;
    var ctx = cv.getContext('2d');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cv.width, cv.height);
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
        try { ctx.drawImage(im, imgX, y + 10, isSig ? 220 : 340, isSig ? 64 : 230); } catch(e){}
        imgX += (isSig ? 220 : 340) + 18;
      }
    });
    return cv;
  }

  function exportPdf(sheet, filename, btn) {
    try {
      var cv = renderSheetToCanvas(sheet);
      var blob = buildPdfFromCanvas(cv, filename);
      var file = new File([blob], filename, { type: 'application/pdf' });
      function fallback() {
        var url = URL.createObjectURL(blob);
        var w = window.open(url, '_blank');
        if (!w) {
          var a = document.createElement('a'); a.href = url; a.download = filename;
          document.body.appendChild(a); a.click(); document.body.removeChild(a);
        }
        if (btn) btn.textContent = 'OK ✓';
      }
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: filename, text: 'ThermoVision PRO Report' })
          .then(function(){ if (btn) btn.textContent = 'OK ✓'; })
          .catch(function(err){ if (err && err.name !== 'AbortError') fallback(); });
      } else {
        fallback();
      }
    } catch (e) {
      if (btn) btn.textContent = 'ERR: ' + e.message;
    }
  }

  // Перехват клика по кнопке PDF (capture, чтобы опередить оригинальный обработчик)
  document.addEventListener('click', function(e) {
    var btn = e.target && e.target.closest ? e.target.closest('#rv-pdf') : null;
    if (!btn) return;
    var sheet = document.getElementById('rv-sheet');
    if (!sheet) return;
    e.stopPropagation();
    e.preventDefault();
    btn.textContent = 'PDF...';
    exportPdf(sheet, 'ThermoVision-' + Date.now() + '.pdf', btn);
  }, true);

  console.log('pdf-fix v2 loaded (Web Share)');
})();
