/* ============================================================
   workshop-visual.js — XƯỞNG CHẾ TẠO (phần 1b/1c)
   Canvas đã được vẽ sẵn ở chế độ W=600,H=360 nhân devicePixelRatio
   bởi mountSim() trong index.html. Ở đây chỉ đảm bảo nó co theo bề
   rộng khung và chỉ khoá overflow:hidden SAU KHI đo thấy nó vừa khung.
   Không đụng logic mô phỏng, chữ, id, class, link, intro robot, lg-.
   ============================================================ */
(function () {
  'use strict';
  var labs = document.querySelectorAll('#labOverlay');
  if (!labs.length) return;

  labs.forEach(function (lab) {
    var stage = lab.querySelector('.sim-stage');
    if (!stage) return;
    var media = stage.querySelector('canvas, svg');
    if (!media) return;

    function fit() {
      var sr = stage.getBoundingClientRect();
      var mr = media.getBoundingClientRect();
      if (!sr.width || !mr.width) return;
      /* Đã co vừa (CSS width:100%) thì mới cho phép ẩn phần tràn. */
      if (mr.width <= sr.width + 2 && mr.right <= sr.right + 2) {
        stage.classList.add('rd-fitted');
        media.removeAttribute('data-rd-unfitted');
      } else {
        stage.classList.remove('rd-fitted');
        media.setAttribute('data-rd-unfitted', '');
        /* Bảo đảm co vừa ngay cả khi rule CSS cũ không áp dụng. */
        media.style.width = '100%';
        media.style.height = 'auto';
      }
    }

    fit();
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(fit);
      ro.observe(stage);
      ro.observe(media);
    }
    window.addEventListener('resize', fit, { passive: true });
  });

  /* ============================================================
     RD SCENE — nền bản vẽ kỹ thuật SÁNG cho đồ án đầu (balance).
     Chỉ thay phần vẽ (màu/nền); KHÔNG đụng tick/init/ctrls/ro.
     Các helper cũ dùng chung cho 10 đồ án khác nên không sửa.
     ============================================================ */
  var FONT = '"Segoe UI",system-ui,-apple-system,Arial,sans-serif';
  var MONO = 'ui-monospace,Consolas,monospace';

  function cssv(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    } catch (e) { return fallback; }
  }
  function palette() {
    return {
      bg1: cssv('--rd-scene-bg-1', '#F6F9FE'),
      bg2: cssv('--rd-scene-bg-2', '#DFEAF8'),
      minor: cssv('--rd-grid-minor', 'rgba(40,90,150,.10)'),
      major: cssv('--rd-grid-major', 'rgba(40,90,150,.20)'),
      zone: cssv('--rd-zone-stroke', '#4F78B0'),
      zoneTitle: cssv('--rd-zone-title', '#1B365D'),
      ink: cssv('--rd-ink', '#12233B'),
      soft: cssv('--rd-ink-soft', '#3A506E'),
      shadow: cssv('--rd-shadow', 'drop-shadow(0 6px 10px rgba(15,35,70,.28))')
    };
  }

  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function txt(c, s, x, y, o) {
    o = o || {};
    c.save();
    c.font = (o.weight || 600) + ' ' + (o.size || 14) + 'px ' + (o.mono ? MONO : FONT);
    c.fillStyle = o.color || '#12233B';
    c.textAlign = o.align || 'left';
    c.textBaseline = o.baseline || 'alphabetic';
    c.fillText(s, x, y);
    c.restore();
  }
  function chip(c, x, y, s, o) {
    o = o || {};
    c.save();
    c.font = (o.weight || 800) + ' ' + (o.size || 16) + 'px ' + FONT;
    var w = c.measureText(s).width + 20, h = o.h || 24;
    var bx = o.align === 'right' ? x - w : x;
    rr(c, bx, y, w, h, 6);
    c.fillStyle = o.bg || '#1B365D'; c.fill();
    c.fillStyle = o.color || '#FFFFFF';
    c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText(s, bx + 10, y + h / 2 + .5);
    c.restore();
    return w;
  }
  function strokeZone(c, x, y, w, h, p) {
    c.save();
    c.setLineDash([9, 7]); c.lineWidth = 2.5; c.strokeStyle = p.zone;
    rr(c, x, y, w, h, 24);
    c.fillStyle = 'rgba(255,255,255,.55)'; c.fill(); c.stroke();
    c.setLineDash([]);
    c.restore();
  }
  function zone(c, x, y, w, h, name, p) {
    strokeZone(c, x, y, w, h, p);
    if (name) chip(c, x + 12, y + 10, name, { bg: p.zoneTitle, color: '#FFFFFF', size: 15, weight: 700, h: 22 });
  }
  function wire(c, pts, color, width, hot) {
    c.save();
    c.strokeStyle = color; c.lineWidth = width || 2.4;
    c.lineJoin = 'round'; c.lineCap = 'round';
    if (hot) { c.shadowColor = color; c.shadowBlur = 8; }
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.stroke(); c.restore();
  }
  function withShadow(c, p, fn) {
    c.save();
    try { c.filter = p.shadow; } catch (e) { c.shadowColor = 'rgba(15,35,70,.28)'; c.shadowBlur = 10; c.shadowOffsetY = 6; }
    fn();
    c.restore();
  }
  function pcb(c, x, y, w, h, color, label, p) {
    withShadow(c, p, function () {
      rr(c, x, y, w, h, 6);
      c.fillStyle = color; c.fill();
      c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 1.4; c.stroke();
    });
    /* chip đen + chân vàng (theo yêu cầu) */
    rr(c, x + w * .18, y + h * .22, w * .64, h * .56, 3);
    c.fillStyle = '#14181D'; c.fill();
    c.fillStyle = '#E2B84A';
    for (var i = 0; i < 4; i++) {
      var px = x + w * .18 + 3 + i * (w * .64 - 6) / 4;
      c.fillRect(px, y + h * .22 - 3, 4, 3);
      c.fillRect(px, y + h * .78, 4, 3);
    }
    if (label) txt(c, label, x + w / 2, y + h / 2 + 4, { size: 14, weight: 800, color: '#FFFFFF', align: 'center' });
  }
  function battery(c, x, y, p) {
    withShadow(c, p, function () {
      rr(c, x, y, 34, 58, 5);
      c.fillStyle = '#263238'; c.fill();
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.2; c.stroke();
    });
    c.fillStyle = '#E2B84A'; c.fillRect(x + 10, y - 5, 14, 5);
    txt(c, 'Li-Ion', x + 17, y + 34, { size: 13, weight: 700, color: '#FFFFFF', align: 'center' });
  }
  function wheel(c, x, y, r, angle, active, p) {
    c.save();
    c.translate(x, y); c.rotate(angle || 0);
    withShadow(c, p, function () {
      c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2);
      c.fillStyle = '#263238'; c.fill();
      c.strokeStyle = active ? '#E2B84A' : p.soft; c.lineWidth = 2.5; c.stroke();
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3;
        c.beginPath(); c.moveTo(0, 0);
        c.lineTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
        c.strokeStyle = 'rgba(226,184,74,.55)'; c.lineWidth = 1.4; c.stroke();
      }
    });
    c.restore();
  }
  function gauge(c, x, y, r, value, color, label, valueText, p) {
    c.save();
    c.beginPath(); c.arc(x, y, r, Math.PI * .75, Math.PI * 2.25);
    c.strokeStyle = p.major; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(x, y, r, Math.PI * .75, Math.PI * .75 + Math.PI * 1.5 * value);
    c.strokeStyle = color; c.lineWidth = 7; c.stroke();
    c.restore();
    txt(c, label, x, y - 4, { size: 13, weight: 700, color: p.soft, align: 'center' });
    txt(c, valueText, x, y + 15, { size: 15, weight: 800, color: p.ink, align: 'center', mono: true });
  }
  function platform(c, x, y, w, h, p) {
    withShadow(c, p, function () {
      rr(c, x - w / 2, y - h / 2, w, h, 5);
      c.fillStyle = '#C62828'; c.fill();
    });
  }

  window.rdScene = {
    palette: palette,
    /* Vẽ lại TOÀN BỘ khung balance với nền sáng, giữ nguyên tọa độ và dữ liệu S. */
    paintBalance: function (c, S, W, H) {
      var p = palette();
      /* nền gradient sáng + lưới nhỏ 24 / lớn 120 */
      var g = c.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, p.bg1); g.addColorStop(1, p.bg2);
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.save();
      c.lineWidth = 1;
      c.strokeStyle = p.minor;
      for (var x = .5; x < W; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
      for (var y = .5; y < H; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
      c.strokeStyle = p.major;
      for (var x2 = .5; x2 < W; x2 += 120) { c.beginPath(); c.moveTo(x2, 0); c.lineTo(x2, H); c.stroke(); }
      for (var y2 = .5; y2 < H; y2 += 120) { c.beginPath(); c.moveTo(0, y2); c.lineTo(W, y2); c.stroke(); }
      c.restore();
      /* viền khung */
      c.save(); c.strokeStyle = p.zone; c.lineWidth = 1.5;
      rr(c, 6, 6, W - 12, H - 12, 12); c.stroke(); c.restore();
      /* tiêu đề + tag */
      chip(c, 16, 14, 'XE TỰ CÂN BẰNG · PID 200 Hz', { bg: '#1B365D', color: '#FFFFFF', size: 16, weight: 800 });
      var tagW = chip(c, W - 16, 14, 'MPU6050 · TB6612', { bg: '#1B365D', color: '#FFFFFF', size: 16, weight: 800, align: 'right' });

      /* hai vùng nét đứt + tên vùng */
      zone(c, 44, 66, 122, 94, 'MPU6050', p);
      zone(c, 374, 64, 156, 108, 'TB6612', p);

      /* cảm biến (PCB xanh dương) */
      pcb(c, 62, 88, 62, 42, '#2A5BC4', 'MPU6050', p);
      txt(c, 'I²C · 0x68', 62, 150, { size: 14, weight: 700, color: p.soft });

      /* driver động cơ (PCB đỏ) */
      pcb(c, 402, 86, 96, 56, '#C62828', 'TB6612FNG', p);
      chip(c, 450, 114, 'TB6612', { bg: '#1B365D', color: '#FFFFFF', size: 15, weight: 700, h: 22 });

      /* nguồn / pin thân tối kèm nhãn */
      battery(c, 486, 198, p);

      /* dây nối */
      wire(c, [[124, 110], [224, 110], [224, 120], [230, 120]], '#2A5BC4', 2.6);
      wire(c, [[498, 110], [498, 142]], '#C62828', 2.6);
      wire(c, [[503, 196], [503, 162], [460, 162], [460, 142]], '#263238', 2.4);
      wire(c, [[450, 142], [420, 142], [420, 196]], '#C62828', 2.4, Math.abs(S.out) > .5);

      /* xe nhìn ngang (thân ESP32 — giữ nguyên cho Prompt kế tiếp) */
      platform(c, 390, 334, 92, 16, p);
      c.save(); c.translate(390, 318); c.rotate(Math.max(-.7, Math.min(.7, S.a)) * .5);
      try { c.filter = p.shadow; } catch (e) {}
      rr(c, -76, -30, 152, 30, 7); c.fillStyle = '#243447'; c.fill();
      c.filter = 'none';
      rr(c, -62, -46, 36, 18, 4); c.fillStyle = '#12406e'; c.fill();
      rr(c, -10, -42, 44, 14, 3); c.fillStyle = '#1f2937'; c.fill();
      txt(c, 'ESP32', 12, -32, { size: 14, weight: 800, color: '#9fd6f6', align: 'center' });
      c.restore();
      wheel(c, 338, 326, 21, S.wheel, Math.abs(S.out) > .2, p);
      wheel(c, 442, 326, 21, S.wheel, Math.abs(S.out) > .2, p);
      wire(c, [[450, 142], [382, 142], [382, 196], [350, 196], [350, 300], [336, 300]], '#E2B84A', 2.4, Math.abs(S.out) > .5);

      /* số liệu */
      gauge(c, 72, 282, 34, Math.max(0, Math.min(1, (S.a + .7) / 1.4)),
        S.cut ? '#C62828' : '#2A5BC4', 'GÓC', (S.a * 180 / Math.PI).toFixed(1) + '°', p);
      chip(c, 22, 334, S.cut ? 'CẮT AN TOÀN > 35°' : (S.power ? 'MOTOR ON · 200 Hz' : 'MOTOR OFF'),
        { bg: S.cut ? '#C62828' : '#1B365D', color: '#FFFFFF', size: 15, weight: 700 });
      rr(c, 470, 286, 106, 54, 8); c.fillStyle = 'rgba(255,255,255,.8)'; c.fill();
      c.strokeStyle = p.zone; c.lineWidth = 1.4; c.stroke();
      txt(c, 'PID OUT', 523, 304, { size: 15, weight: 800, color: p.zoneTitle, align: 'center' });
      rr(c, 480, 312, 86, 7, 3); c.fillStyle = p.major; c.fill();
      rr(c, 480, 312, 86 * Math.max(0, Math.min(1, (S.out + 12) / 24)), 7, 3);
      c.fillStyle = '#C62828'; c.fill();
      txt(c, (S.out >= 0 ? '+' : '') + S.out.toFixed(1), 480, 337,
        { size: 14, weight: 800, color: p.ink, mono: true });
    }
  };

  /* ============================================================
     RD ESP32 — bo mạch DevKit V1 chi tiết, SVG, dùng lại cho 11 đồ án.
     drawEsp32(parentGroup, ox, oy, scale) -> { pins }
     pins: bảng tọa độ TÂM từng chân trong hệ tọa độ sơ đồ (đã scale+offset).
     ============================================================ */
  var SVGNS = 'http://www.w3.org/2000/svg';

  function rdEl(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rdTxt(parent, s, x, y, o) {
    o = o || {};
    var t = rdEl('text', {
      x: x, y: y, fill: o.fill || '#EAF0F7',
      'font-size': o.size || 7.5, 'font-weight': o.weight || 600,
      'font-family': o.mono ? 'ui-monospace,Consolas,monospace' : '"Segoe UI",system-ui,sans-serif',
      'text-anchor': o.anchor || 'start', 'dominant-baseline': o.baseline || 'middle'
    }, parent);
    t.textContent = s;
    return t;
  }
  function rdPart(parent, tip, label) {
    parent.setAttribute('tabindex', '0');
    parent.setAttribute('role', 'button');
    parent.setAttribute('aria-label', tip);
    parent.setAttribute('data-rd-tip', tip);
    parent.setAttribute('data-rd-label', label);
    parent.classList.add('rd-esp-part');
  }

  var RD_ESP_TIPS = {
    module: 'Bộ não: CPU 2 nhân 240 MHz, có sẵn WiFi và Bluetooth',
    antenna: 'Ăng-ten in trên mạch: thu phát WiFi và Bluetooth',
    cp2102: 'Chuyển tín hiệu USB sang cổng nối tiếp để nạp code',
    ams1117: 'Hạ 5 V từ USB xuống 3.3 V cho chip',
    en: 'Nút reset: chạy lại chương trình',
    boot: 'Giữ nút này khi nạp code nếu bị kẹt',
    ledRed: 'Báo board đang có điện',
    ledBlue: 'Đèn nối GPIO2, nháy theo lệnh của bạn',
    usb: 'Cấp nguồn 5 V và nạp code từ máy tính'
  };

  function drawEsp32(parentGroup, ox, oy, scale) {
    scale = scale || 1;
    ox = ox || 0; oy = oy || 0;
    var pins = {};
    var uid = 'rd' + Math.random().toString(36).slice(2, 9);

    function X(v) { return ox + v * scale; }
    function Y(v) { return oy + v * scale; }

    /* ---- defs ---- */
    var defs = rdEl('defs', {}, parentGroup);
    var grad = rdEl('linearGradient', { id: uid + '-pcb', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#FFFFFF', 'stop-opacity': '.07' }, grad);
    rdEl('stop', { offset: '100%', 'stop-color': '#FFFFFF', 'stop-opacity': '0' }, grad);
    var metal = rdEl('linearGradient', { id: uid + '-metal', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#D5D9DE' }, metal);
    rdEl('stop', { offset: '100%', 'stop-color': '#9AA1AA' }, metal);
    var shell = rdEl('linearGradient', { id: uid + '-shell', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#C9CDD2' }, shell);
    rdEl('stop', { offset: '100%', 'stop-color': '#8F969E' }, shell);
    var pat = rdEl('pattern', { id: uid + '-scratch', width: 2, height: 2, patternUnits: 'userSpaceOnUse' }, defs);
    rdEl('path', { d: 'M0 0 L2 2', stroke: '#FFFFFF', 'stroke-width': 1, opacity: .08 }, pat);

    /* ---- PCB đen ---- */
    var board = rdEl('rect', {
      x: X(0), y: Y(0), width: 196 * scale, height: 360 * scale, rx: 10 * scale,
      fill: '#12151A', stroke: '#2B313B', 'stroke-width': 1.5
    }, parentGroup);
    rdEl('rect', {
      x: X(0), y: Y(0), width: 196 * scale, height: 360 * scale, rx: 10 * scale,
      fill: 'url(#' + uid + '-pcb)', 'pointer-events': 'none'
    }, parentGroup);

    /* ---- 30 chân vàng ---- */
    var LEFT = ['EN','VP','VN','34','35','32','33','25','26','27','14','12','13','GND_L','VIN'];
    var RIGHT = ['23','22','TX0','RX0','21','19','18','5','17','16','4','2','15','GND_R','3V3'];
    var used = window.rdEspUsed || {
      '21': 'SDA · GPIO21', '22': 'SCL · GPIO22',
      '25': 'PWMA · GPIO25', '26': 'AIN1 · GPIO26', '27': 'AIN2 · GPIO27',
      '14': 'PWMB · GPIO14', '12': 'BIN1 · GPIO12', '13': 'BIN2 · GPIO13'
    };
    function pin(cx, cy, name) {
      var g = rdEl('g', {}, parentGroup);
      var isUsed = Object.prototype.hasOwnProperty.call(used, name);
      rdEl('circle', {
        cx: X(cx), cy: Y(cy), r: 6 * scale,
        fill: isUsed ? '#00B8D4' : '#E2B84A',
        stroke: isUsed ? '#007C8F' : '#7A5E16', 'stroke-width': 1.2
      }, g);
      rdEl('circle', { cx: X(cx), cy: Y(cy), r: 2.8 * scale, fill: '#05070A' }, g);
      if (isUsed) {
        var lx = cx < 100 ? X(-14) : X(210);
        var tg = rdEl('g', {}, parentGroup);
        rdEl('rect', {
          x: cx < 100 ? lx - 100 * scale : lx,
          y: Y(cy) - 41 * scale,
          width: 100 * scale, height: 22 * scale, rx: 4 * scale,
          fill: '#1B365D'
        }, tg);
        rdTxt(tg, used[name], cx < 100 ? lx - 94 * scale : lx + 6 * scale, Y(cy) - 30 * scale,
          { size: 14 * scale, fill: '#FFFFFF', weight: 700, anchor: 'start' });
      }
      g.setAttribute('data-rd-pin', name);
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', isUsed ? used[name] : 'Chân ' + name);
      g.setAttribute('data-rd-tip', isUsed ? used[name] : 'Chân ' + name);
      g.classList.add('rd-esp-part');
      pins[name] = { x: X(cx), y: Y(cy) };
    }
    LEFT.forEach(function (n, i) { pin(12, 46 + i * 17.5, n); });
    RIGHT.forEach(function (n, i) { pin(184, 46 + i * 17.5, n); });

    /* ---- nhãn in lụa phía trong ---- */
    LEFT.forEach(function (n, i) {
      rdTxt(parentGroup, n.replace('_L', ''), X(27), Y(46 + i * 17.5),
        { size: 7.5 * scale, fill: '#EAF0F7', anchor: 'start' });
    });
    RIGHT.forEach(function (n, i) {
      rdTxt(parentGroup, n.replace('_R', ''), X(169), Y(46 + i * 17.5),
        { size: 7.5 * scale, fill: '#EAF0F7', anchor: 'end' });
    });

    /* ---- ăng-ten meander ---- */
    var ant = rdEl('g', {}, parentGroup);
    rdEl('rect', { x: X(36), y: Y(6), width: 125 * scale, height: 46 * scale, rx: 2 * scale, fill: '#0B0D10' }, ant);
    var d = 'M' + X(40) + ' ' + Y(45);
    for (var i = 0; i < 9; i++) {
      d += ' L' + X(40 + i * 13) + ' ' + Y(46 - (i % 2 ? 30 : 8));
    }
    rdEl('path', { d: d, fill: 'none', stroke: '#D8B04A', 'stroke-width': 2.5 * scale }, ant);
    rdPart(ant, RD_ESP_TIPS.antenna, 'Ăng-ten');

    /* ---- module ESP32-WROOM-32 ---- */
    var mod = rdEl('g', {}, parentGroup);
    rdEl('rect', { x: X(36), y: Y(52), width: 125 * scale, height: 130 * scale, rx: 3 * scale, fill: 'url(#' + uid + '-metal)' }, mod);
    rdEl('rect', { x: X(36), y: Y(52), width: 125 * scale, height: 130 * scale, rx: 3 * scale, fill: 'url(#' + uid + '-scratch)', 'pointer-events': 'none' }, mod);
    rdEl('rect', { x: X(41), y: Y(57), width: 115 * scale, height: 120 * scale, rx: 2 * scale, fill: 'none', stroke: '#6B727B', 'stroke-width': 1, 'pointer-events': 'none' }, mod);
    rdTxt(mod, 'ESP32-WROOM-32', X(98.5), Y(117), { size: 12 * scale, fill: '#1E2329', weight: 800, anchor: 'middle' });
    rdPart(mod, RD_ESP_TIPS.module, 'ESP32-WROOM-32');

    /* ---- CP2102 ---- */
    var cp = rdEl('g', {}, parentGroup);
    rdEl('rect', { x: X(80), y: Y(205), width: 36 * scale, height: 36 * scale, rx: 2 * scale, fill: '#0A0C0F', stroke: '#3A3F47', 'stroke-width': 1 }, cp);
    rdEl('circle', { cx: X(84), cy: Y(209), r: 2 * scale, fill: '#CBB06A' }, cp);
    rdTxt(cp, 'CP2102', X(98), Y(225), { size: 6.5 * scale, anchor: 'middle' });
    rdPart(cp, RD_ESP_TIPS.cp2102, 'CP2102');

    /* ---- AMS1117 ---- */
    var ams = rdEl('g', {}, parentGroup);
    rdEl('rect', { x: X(26), y: Y(255), width: 46 * scale, height: 40 * scale, rx: 2 * scale, fill: '#14181D', stroke: '#3A3F47', 'stroke-width': 1 }, ams);
    rdEl('rect', { x: X(66), y: Y(259), width: 9 * scale, height: 32 * scale, fill: '#8A9099' }, ams);
    rdTxt(ams, '1117', X(49), Y(275), { size: 8 * scale, anchor: 'middle' });
    rdPart(ams, RD_ESP_TIPS.ams1117, 'AMS1117');

    /* ---- LED ---- */
    function led(cx, cy, color, key, blink) {
      var g = rdEl('g', {}, parentGroup);
      rdEl('circle', { cx: X(cx), cy: Y(cy), r: 10 * scale, fill: color, opacity: .5, class: blink ? 'rd-esp-glow' : '' }, g);
      rdEl('circle', { cx: X(cx), cy: Y(cy), r: 5 * scale, fill: color }, g);
      rdPart(g, RD_ESP_TIPS[key], key === 'ledRed' ? 'LED nguồn' : 'LED GPIO2');
      return g;
    }
    led(150, 266, '#FF3B30', 'ledRed', false);
    led(150, 248, '#2F8BFF', 'ledBlue', true);

    /* ---- nút EN / BOOT ---- */
    function button(bx, by, label, key) {
      var g = rdEl('g', {}, parentGroup);
      rdEl('rect', { x: X(bx), y: Y(by), width: 34 * scale, height: 30 * scale, rx: 3 * scale, fill: '#1A1D22', stroke: '#3A3F47', 'stroke-width': 1 }, g);
      rdEl('circle', { cx: X(bx + 17), cy: Y(by + 13), r: 9 * scale, fill: '#BFC5CC' }, g);
      rdTxt(g, label, X(bx + 17), Y(by + 30), { size: 9 * scale, anchor: 'middle' });
      rdPart(g, RD_ESP_TIPS[key], label);
    }
    button(22, 314, 'EN', 'en');
    button(140, 314, 'BOOT', 'boot');

    /* ---- Micro-USB ---- */
    var usb = rdEl('g', {}, parentGroup);
    rdEl('rect', { x: X(70), y: Y(338), width: 56 * scale, height: 30 * scale, rx: 3 * scale, fill: 'url(#' + uid + '-shell)', stroke: '#6E767F', 'stroke-width': 1 }, usb);
    rdEl('rect', { x: X(78), y: Y(344), width: 40 * scale, height: 12 * scale, rx: 2 * scale, fill: '#0A0A0A' }, usb);
    rdPart(usb, RD_ESP_TIPS.usb, 'Micro-USB');

    /* ---- 12 SMD nhỏ ---- */
    var spots = [[60,196],[78,196],[96,196],[114,196],[132,196],[150,196],
                 [60,240],[78,240],[96,240],[150,225],[120,240],[138,240]];
    spots.forEach(function (pt) {
      var g = rdEl('g', {}, parentGroup);
      rdEl('rect', { x: X(pt[0]), y: Y(pt[1]), width: 10 * scale, height: 6 * scale, rx: 1 * scale, fill: '#3A3F47' }, g);
      rdEl('rect', { x: X(pt[0] - 1), y: Y(pt[1] + 1), width: 2 * scale, height: 4 * scale, fill: '#CBB06A' }, g);
      rdEl('rect', { x: X(pt[0] + 9), y: Y(pt[1] + 1), width: 2 * scale, height: 4 * scale, fill: '#CBB06A' }, g);
    });

    return { pins: pins };
  }
  window.drawEsp32 = drawEsp32;

  /* ============================================================
     RD CHIP MODEL — vẽ lại hình trong thẻ "MÔ HÌNH CON CHIP · 0 / 1".
     Giữ nguyên tiêu đề/bộ đếm (nằm ngoài SVG) và mọi tương tác cũ.
     ============================================================ */
  function paintChipModel() {
    var svg = document.querySelector('#labOverlay .li-model svg');
    if (!svg || svg.getAttribute('data-rd-chip') === '1') return;
    svg.setAttribute('data-rd-chip', '1');
    svg.setAttribute('viewBox', '0 0 340 340');
    svg.setAttribute('tabindex', '0');
    svg.setAttribute('aria-label', 'Mô hình vi mạch ESP32 WROOM-32 với chân bạc và đường mạch phát sáng');
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var uid = 'rdchip' + Math.random().toString(36).slice(2, 8);
    var defs = rdEl('defs', {}, svg);
    var bg = rdEl('linearGradient', { id: uid + '-bg', x1: '0%', y1: '0%', x2: '100%', y2: '100%', gradientTransform: 'rotate(160 .5 .5)' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#F6F9FE' }, bg);
    rdEl('stop', { offset: '100%', 'stop-color': '#DFEAF8' }, bg);
    var body = rdEl('linearGradient', { id: uid + '-body', x1: '0%', y1: '0%', x2: '100%', y2: '100%', gradientTransform: 'rotate(145 .5 .5)' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#2A2F38' }, body);
    rdEl('stop', { offset: '100%', 'stop-color': '#0E1116' }, body);
    var silver = rdEl('linearGradient', { id: uid + '-silver', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#E3E7EC' }, silver);
    rdEl('stop', { offset: '100%', 'stop-color': '#9AA1AA' }, silver);
    var glow = rdEl('filter', { id: uid + '-glow', x: '-40%', y: '-40%', width: '180%', height: '180%' }, defs);
    rdEl('feGaussianBlur', { stdDeviation: 5, result: 'b' }, glow);
    var mg = rdEl('feMerge', {}, glow);
    rdEl('feMergeNode', { in: 'b' }, mg);
    rdEl('feMergeNode', { in: 'SourceGraphic' }, mg);
    var pattern = rdEl('pattern', { id: uid + '-pcb', width: 28, height: 28, patternUnits: 'userSpaceOnUse' }, defs);
    rdEl('path', { d: 'M0 14 H28 M14 0 V28', stroke: '#00A9C9', 'stroke-width': 1.5, opacity: .25, fill: 'none' }, pattern);

    /* nền + hoa văn đường mạch */
    rdEl('rect', { x: 0, y: 0, width: 340, height: 340, rx: 14, fill: 'url(#' + uid + '-bg)' }, svg);
    rdEl('rect', { x: 0, y: 0, width: 340, height: 340, rx: 14, fill: 'url(#' + uid + '-pcb)' }, svg);

    var traces = rdEl('g', { class: 'rd-chip-traces' }, svg);
    var flow = rdEl('g', { class: 'rd-chip-flow' }, svg);
    var pins = rdEl('g', { class: 'rd-chip-pins' }, svg);
    var step = 12, start = 70 + (200 - 13 * step) / 2;
    function trace(px, py, dx, dy) {
      var d = 'M' + px + ' ' + py + ' L' + (px + dx) + ' ' + py + ' L' + (px + dx) + ' ' + (py + dy);
      rdEl('path', { d: d, fill: 'none', stroke: '#00A9C9', 'stroke-width': 2, 'stroke-linejoin': 'round' }, traces);
      rdEl('path', { d: d, fill: 'none', stroke: '#00E5FF', 'stroke-width': 2, class: 'rd-chip-flow-line', 'stroke-linecap': 'round' }, flow);
      rdEl('circle', { cx: px + dx, cy: py + dy, r: 3, fill: '#00A9C9' }, traces);
    }
    for (var i = 0; i < 14; i++) {
      var t = start + i * step;
      /* trên */
      rdEl('rect', { x: t, y: 54, width: 7, height: 16, rx: 1.5, fill: 'url(#' + uid + '-silver)', stroke: '#8A9099', 'stroke-width': .6 }, pins);
      trace(t + 3.5, 54, (i % 2 ? 8 : -8), -22);
      /* dưới */
      rdEl('rect', { x: t, y: 270, width: 7, height: 16, rx: 1.5, fill: 'url(#' + uid + '-silver)', stroke: '#8A9099', 'stroke-width': .6 }, pins);
      trace(t + 3.5, 286, (i % 2 ? 8 : -8), 22);
      /* trái */
      rdEl('rect', { x: 54, y: t, width: 16, height: 7, rx: 1.5, fill: 'url(#' + uid + '-silver)', stroke: '#8A9099', 'stroke-width': .6 }, pins);
      trace(54, t + 3.5, -22, (i % 2 ? 8 : -8));
      /* phải */
      rdEl('rect', { x: 270, y: t, width: 16, height: 7, rx: 1.5, fill: 'url(#' + uid + '-silver)', stroke: '#8A9099', 'stroke-width': .6 }, pins);
      trace(286, t + 3.5, 22, (i % 2 ? 8 : -8));
    }

    /* thân chip */
    var bodyG = rdEl('g', { class: 'rd-chip-body' }, svg);
    rdEl('rect', { x: 70, y: 70, width: 200, height: 200, rx: 12, fill: 'url(#' + uid + '-body)', stroke: 'rgba(255,255,255,.12)', 'stroke-width': 1.5 }, bodyG);
    rdEl('path', { d: 'M70 96 Q70 70 96 70 H170 Q100 100 70 170 Z', fill: '#FFFFFF', opacity: .06 }, bodyG);
    rdEl('rect', { x: 82, y: 82, width: 176, height: 176, rx: 8, fill: 'none', stroke: 'rgba(255,255,255,.10)', 'stroke-width': 1 }, bodyG);
    rdEl('circle', { cx: 94, cy: 94, r: 5, fill: '#E0E6EE' }, bodyG);
    rdTxt(bodyG, 'ESP32', 170, 162, { size: 26, fill: '#FFFFFF', weight: 800, anchor: 'middle' });
    bodyG.lastChild.setAttribute('letter-spacing', '.12em');
    bodyG.lastChild.setAttribute('opacity', '.9');
    rdTxt(bodyG, 'WROOM-32', 170, 188, { size: 12, fill: '#FFFFFF', weight: 600, anchor: 'middle', opacity: .65 });

    /* viền phát sáng khi active (hover/focus/click) */
    var ring = rdEl('rect', { x: 70, y: 70, width: 200, height: 200, rx: 12, fill: 'none', stroke: '#00E5FF', 'stroke-width': 2, class: 'rd-chip-ring' }, svg);
    var on = false;
    function setOn(v) { on = v; svg.classList.toggle('is-active', v); }
    svg.addEventListener('mouseenter', function () { setOn(true); });
    svg.addEventListener('mouseleave', function () { if (!on) return; setOn(false); });
    svg.addEventListener('focus', function () { setOn(true); });
    svg.addEventListener('blur', function () { setOn(false); });
    svg.addEventListener('click', function () { setOn(!on); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(paintChipModel, 60); });
  else setTimeout(paintChipModel, 60);

  /* ============================================================
     RD BOARD — vẽ lại sơ đồ board 100% theo phong cách chip ở trên:
     nền gradient sáng + lưới cyan, thân đen, chân bạc 4 cạnh có
     đường mạch + hạt sáng chạy, chữ khắc laser, nhãn quan trọng
     đưa RA NGOÀI có đường chỉ tới, hover sáng + chạy hiệu ứng.
     ============================================================ */
  function paintBoard() {
    var svg = document.querySelector('svg[aria-label*="giải phẫu board"]');
    if (!svg || svg.getAttribute('data-rd-board') === '1') return;
    svg.setAttribute('data-rd-board', '1');
    svg.setAttribute('tabindex', '0');
    svg.setAttribute('viewBox', '0 0 800 380');
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var uid = 'rdbrd' + Math.random().toString(36).slice(2, 8);
    var defs = rdEl('defs', {}, svg);
    var bg = rdEl('linearGradient', { id: uid + '-bg', x1: '0%', y1: '0%', x2: '100%', y2: '100%', gradientTransform: 'rotate(160 .5 .5)' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#F6F9FE' }, bg);
    rdEl('stop', { offset: '100%', 'stop-color': '#DFEAF8' }, bg);
    var body = rdEl('linearGradient', { id: uid + '-body', x1: '0%', y1: '0%', x2: '100%', y2: '100%', gradientTransform: 'rotate(145 .5 .5)' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#2A2F38' }, body);
    rdEl('stop', { offset: '100%', 'stop-color': '#0E1116' }, body);
    var silver = rdEl('linearGradient', { id: uid + '-silver', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#E3E7EC' }, silver);
    rdEl('stop', { offset: '100%', 'stop-color': '#9AA1AA' }, silver);
    var gold = rdEl('linearGradient', { id: uid + '-gold', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
    rdEl('stop', { offset: '0%', 'stop-color': '#F7C45A' }, gold);
    rdEl('stop', { offset: '100%', 'stop-color': '#B8741A' }, gold);
    var pat = rdEl('pattern', { id: uid + '-pcb', width: 28, height: 28, patternUnits: 'userSpaceOnUse' }, defs);
    rdEl('path', { d: 'M0 14 H28 M14 0 V28', stroke: '#00A9C9', 'stroke-width': 1.5, opacity: .25, fill: 'none' }, pat);

    /* nền sáng + lưới (đúng chip) */
    rdEl('rect', { x: 0, y: 0, width: 800, height: 380, rx: 14, fill: 'url(#' + uid + '-bg)' }, svg);
    rdEl('rect', { x: 0, y: 0, width: 800, height: 380, rx: 14, fill: 'url(#' + uid + '-pcb)' }, svg);

    var flow = rdEl('g', { class: 'rd-chip-flow' }, svg);
    var pins = rdEl('g', {}, svg);
    function trace(x1, y1, x2, y2) {
      rdEl('path', { d: 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, fill: 'none', stroke: '#00A9C9', 'stroke-width': 2 }, svg);
      rdEl('path', { d: 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2, fill: 'none', stroke: '#00E5FF', 'stroke-width': 2, class: 'rd-chip-flow-line', 'stroke-linecap': 'round' }, flow);
    }
    var BX = 270, BY = 70, BW = 280, BH = 240;   /* thân board giữa */
    for (var i = 0; i < 15; i++) {
      var y = BY + 20 + i * 14;
      rdEl('rect', { x: BX - 16, y: y, width: 16, height: 7, rx: 1.5, fill: 'url(#' + uid + '-silver)', stroke: '#8A9099', 'stroke-width': .6 }, pins);
      rdEl('rect', { x: BX + BW, y: y, width: 16, height: 7, rx: 1.5, fill: 'url(#' + uid + '-silver)', stroke: '#8A9099', 'stroke-width': .6 }, pins);
      trace(BX - 16, y + 3.5, BX - 44, y + 3.5);
      trace(BX + BW + 16, y + 3.5, BX + BW + 44, y + 3.5);
    }
    var bodyG = rdEl('g', { class: 'rd-board-body' }, svg);
    rdEl('rect', { x: BX, y: BY, width: BW, height: BH, rx: 12, fill: 'url(#' + uid + '-body)', stroke: 'rgba(255,255,255,.12)', 'stroke-width': 1.5 }, bodyG);
    rdEl('path', { d: 'M' + BX + ' ' + (BY + 26) + ' Q' + BX + ' ' + BY + ' ' + (BX + 26) + ' ' + BY + ' H' + (BX + 100) + ' Q' + (BX + 30) + ' ' + (BY + 30) + ' ' + BX + ' ' + (BY + 100) + ' Z', fill: '#FFFFFF', opacity: .06 }, bodyG);
    rdEl('rect', { x: BX + 12, y: BY + 12, width: BW - 24, height: BH - 24, rx: 8, fill: 'none', stroke: 'rgba(255,255,255,.10)', 'stroke-width': 1 }, bodyG);
    rdEl('circle', { cx: BX + 24, cy: BY + 24, r: 5, fill: '#E0E6EE' }, bodyG);
    rdTxt(bodyG, 'ESP32', BX + BW / 2, BY + 108, { size: 28, fill: '#FFFFFF', weight: 800, anchor: 'middle' });
    bodyG.lastChild.setAttribute('class', 'rd-board-title');
    bodyG.lastChild.setAttribute('letter-spacing', '.12em');
    rdTxt(bodyG, 'WROOM-32', BX + BW / 2, BY + 134, { size: 13, fill: '#FFFFFF', weight: 600, anchor: 'middle' });
    bodyG.lastChild.setAttribute('class', 'rd-board-sub');
    /* khối module nhỏ trên thân */
    [[BX+26,BY+52,58,40,'CP2102'],[BX+26,BY+160,58,40,'AMS1117'],[BX+196,BY+52,58,40,'USB'],[BX+196,BY+160,58,40,'EN/BOOT']].forEach(function(s){
      rdEl('rect',{x:s[0],y:s[1],width:s[2],height:s[3],rx:4,fill:'#14181d',stroke:'url(#'+uid+'-gold)','stroke-width':1.4},bodyG);
      rdTxt(bodyG,s[4],s[0]+s[2]/2,s[1]+s[3]/2+4,{size:11,fill:'#E8EEF5',weight:700,anchor:'middle',mono:true});
      bodyG.lastChild.setAttribute('class','rd-board-mod');
    });
    rdEl('rect', { x: BX, y: BY, width: BW, height: BH, rx: 12, fill: 'none', stroke: '#00E5FF', 'stroke-width': 2, class: 'rd-board-ring' }, svg);

    /* NHÃN NGOÀI + đường chỉ dẫn */
    function label(text, x, y, mx, my, ex, color) {
      rdEl('path', { d: 'M' + x + ' ' + y + ' L' + mx + ' ' + my + ' L' + ex + ' ' + my, fill: 'none', stroke: '#00A9C9', 'stroke-width': 1.5 }, svg);
      rdEl('circle', { cx: x, cy: y, r: 3, fill: '#00A9C9' }, svg);
      var lt = rdTxt(svg, text, ex + (ex > x ? 6 : -6), my + 4, { size: 13, fill: color || '#1B365D', weight: 700, anchor: ex > x ? 'start' : 'end', mono: true });
      lt.setAttribute('class', 'rd-board-label');
    }
    label('ăng-ten PCB', BX + BW / 2, BY, 400, 30, 440, '#1B365D');
    label('Micro-USB', BX + 225, BY + 72, 600, 60, 620, '#1B365D');
    label('CP2102 · USB-UART', BX + 55, BY + 72, 190, 40, 170, '#1B365D');
    label('AMS1117 · 3.3 V', BX + 55, BY + 180, 190, 330, 170, '#1B365D');
    label('LED GPIO2', BX + 225, BY + 180, 600, 330, 620, '#1B365D');

    var on = false;
    function setOn(v) { on = v; svg.classList.toggle('is-active', v); }
    svg.addEventListener('mouseenter', function () { setOn(true); });
    svg.addEventListener('mouseleave', function () { if (!on) return; setOn(false); });
    svg.addEventListener('focus', function () { setOn(true); });
    svg.addEventListener('blur', function () { setOn(false); });
    svg.addEventListener('click', function () { setOn(!on); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(paintBoard, 80); });
  else setTimeout(paintBoard, 80);

  /* RD PINOUT: hiệu ứng electron trong SVG chồng (.rd-pin-flow) chạy bằng CSS,
     không cần JS — xem workshop-visual.css */
})();
