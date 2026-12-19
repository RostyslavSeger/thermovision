// pdf-fix.js — исправление генерации PDF для TWA
(function() {
  'use strict';

  // Переопределяем функцию скачивания PDF
  window.ThermoVisionPDF = {
    download: function(canvas, filename) {
      try {
        // Проверяем, что canvas не пустой
        if (canvas.width === 0 || canvas.height === 0) {
          alert('Ошибка: пустой canvas');
          return false;
        }

        var dataURL = canvas.toDataURL('image/jpeg', 0.92);
        var bin = atob(dataURL.split(',')[1]);
        var bytes = new Uint8Array(bin.length);
        for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);

        var enc = new TextEncoder();
        var chunks = [];
        var offs = [];
        var pos = 0;

        function wStr(s) {
          var b = enc.encode(s);
          chunks.push(b);
          pos += b.length;
        }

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

        // Пробуем нативный экспорт (если есть AndroidExport)
        if (window.AndroidExport && window.AndroidExport.savePdf) {
          var reader = new FileReader();
          reader.onload = function() {
            window.AndroidExport.savePdf(reader.result.split(',')[1], filename, 'PDF сохранён!');
          };
          reader.readAsDataURL(blob);
          return true;
        }

        // Fallback: обычное скачивание
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        setTimeout(function() {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }, 100);

        return true;
      } catch (e) {
        alert('Ошибка PDF: ' + e.message);
        return false;
      }
    }
  };

  console.log('PDF fix loaded');
})();
