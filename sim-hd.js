/* ============================================================
   sim-hd.js — BỘ VẼ MÔ PHỎNG "HI-FI" CHO PHÒNG THỰC HÀNH
   ------------------------------------------------------------
   Thay thế phần ĐỒ HOẠ của các hàm vẽ cũ (không đổi logic mô
   phỏng). Trang gọi:  window.SIMHD.board(...) v.v.
   Nếu file này không tải được, trang tự dùng bản vẽ cũ.

   MỌI THỨ CÓ THỂ CHỈNH Ở  SIMHD.cfg  (xem bảng dưới).
   ============================================================ */
(function () {
  'use strict';

  if (window.SIMHD && window.SIMHD.__hd) return;

  /* ============================================================
     0. CẤU HÌNH — sửa trực tiếp các giá trị này
     ============================================================ */
  var cfg = {
    /* --- bảng màu linh kiện --- */
    pcbTop:      '#123f31',   // mặt trên PCB (xanh đậm)
    pcbBottom:   '#08251d',   // đáy PCB (tối hơn)
    pcbEdge:     '#2f7a5c',   // viền đồng quanh PCB
    soldermask:  'rgba(190,255,225,0.055)',
    silk:        'rgba(232,246,238,0.80)',   // chữ in trắng trên PCB
    gold:        '#c9a24c',
    goldLight:   '#f0d79a',
    tin:         '#c3ccd8',

    /* --- kính / nhựa --- */
    plastic:     '#262b33',
    plasticHi:   '#3c444f',

    /* --- hiệu ứng --- */
    glow:        1.0,     // 0 = tắt phát sáng, 1 = chuẩn, 1.6 = rực
    bloom:       0.9,     // độ lan quầng LED
    ledCore:     true,    // lõi trắng trong LED khi sáng

    /* --- electron --- */
    electron:    true,    // bật hạt electron trên dây
    eSpeed:      46,      // px/giây ở 1x
    eDensity:    11,      // khoảng cách hạt (px)
    eGlow:       7,       // bán kính phát sáng hạt
    highColor:   '#ffd479',  // HIGH / có dòng
    lowColor:    '#7f8b99',  // LOW / mass
    measure:     false,      // chế độ "Đo": nhãn áp + oscilloscope

    /* --- bàn làm việc --- */
    deskLight:   ['#fdfcf9', '#f5f0e6', '#e9e1d2'],
    deskDark:    ['#0d1626', '#0a1220', '#060c16'],

    /* --- tương tác --- */
    ui:          true,     // thanh công cụ + tooltip + zoom
    zoomMax:     5,
    tooltip:     true
  };

  /* ============================================================
     1. TIỆN ÍCH
     ============================================================ */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function now() { return (typeof performance !== 'undefined' ? performance.now() : Date.now()) / 1000; }
  function reduced() {
    try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function rr(c, x, y, w, h, r) {
    r = Math.min(r || 0, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function box(c, x, y, w, h, r, fill, st, sw) {
    rr(c, x, y, w, h, r || 0);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (st) { c.strokeStyle = st; c.lineWidth = sw == null ? 1 : sw; c.stroke(); }
  }
  function txt(c, s, x, y, o) {
    o = o || {};
    c.save();
    c.font = (o.w || 600) + ' ' + Math.max(2.2, o.s || 11) + 'px ' +
      (o.mono ? 'ui-monospace,Consolas,monospace' : '"Segoe UI",system-ui,sans-serif');
    c.fillStyle = o.c || '#1a1410';
    c.textAlign = o.a || 'left';
    c.textBaseline = o.b || 'alphabetic';
    c.fillText(s, x, y);
    c.restore();
  }

  function hx(h) {
    if (!h || h.charAt(0) !== '#') return null;
    var n = parseInt(h.slice(1), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }
  function rgba(c, a) {
    if (!c) return 'rgba(120,120,120,' + a + ')';
    if (c.charAt(0) !== '#') return c;
    var p = hx(c);
    return 'rgba(' + p.r + ',' + p.g + ',' + p.b + ',' + a + ')';
  }
  function mix(a, b, t) {
    var A = hx(a), B = hx(b);
    if (!A || !B) return a;
    return 'rgb(' + Math.round(A.r + (B.r - A.r) * t) + ',' +
      Math.round(A.g + (B.g - A.g) * t) + ',' +
      Math.round(A.b + (B.b - A.b) * t) + ')';
  }
  function lum(hex) {
    var p = hx(hex); if (!p) return .5;
    function f(v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
    return .2126 * f(p.r) + .7152 * f(p.g) + .0722 * f(p.b);
  }
  /* màu chữ tương phản với nền */
  function readable(bgHex, light, dark) {
    return lum(bgHex) > .45 ? (dark || '#1a1410') : (light || '#f6f1e6');
  }

  /* --- đường cong mềm qua các điểm (Catmull-Rom → bezier) --- */
  function smooth(c, pts, tension) {
    if (!pts || pts.length < 2) return;
    var t = tension == null ? .17 : tension;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    if (pts.length === 2) { c.lineTo(pts[1][0], pts[1][1]); return; }
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i > 0 ? i - 1 : 0], p1 = pts[i], p2 = pts[i + 1];
      var p3 = pts[i + 2 < pts.length ? i + 2 : pts.length - 1];
      c.bezierCurveTo(
        p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t,
        p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t,
        p2[0], p2[1]
      );
    }
  }
  function polyLen(pts) {
    var n = 0;
    for (var i = 1; i < pts.length; i++) n += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return n;
  }
  function midOf(pts) {
    var n = polyLen(pts) / 2, d = 0;
    for (var i = 1; i < pts.length; i++) {
      var seg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      if (d + seg >= n) {
        var f = seg ? (n - d) / seg : 0;
        return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f];
      }
      d += seg;
    }
    return pts[pts.length - 1];
  }

  /* ============================================================
     2. TOOLTIP — vùng chạm của linh kiện
     ============================================================ */
  function hit(c, x, y, w, h, title, spec, kind) {
    if (!cfg.tooltip) return;
    var cv = c.canvas;
    if (!cv) return;
    var stamp = SIMHD.ctx ? SIMHD.ctx.ts : 0;
    var arr = cv.__hdHits;
    if (!arr || arr.stamp !== stamp) { arr = []; arr.stamp = stamp; cv.__hdHits = arr; }
    arr.push({ x: x, y: y, w: w, h: h, t: title, s: spec, k: kind });
  }

  /* ============================================================
     3. BÀN LÀM VIỆC
     ============================================================ */
  function desk(c, W, H, tone) {
    var dark = tone === 'dark';
    var p = dark ? cfg.deskDark : cfg.deskLight;

    var g = c.createLinearGradient(0, 0, W * .28, H);
    g.addColorStop(0, p[0]); g.addColorStop(.5, p[1]); g.addColorStop(1, p[2]);
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    /* lưới kỹ thuật: 12px mảnh, 60px đậm hơn */
    c.save();
    c.lineWidth = 1;
    c.strokeStyle = dark ? 'rgba(120,180,230,.055)' : 'rgba(120,96,70,.055)';
    c.beginPath();
    for (var x = .5; x < W; x += 12) { c.moveTo(x, 0); c.lineTo(x, H); }
    for (var y = .5; y < H; y += 12) { c.moveTo(0, y); c.lineTo(W, y); }
    c.stroke();
    c.strokeStyle = dark ? 'rgba(120,190,240,.10)' : 'rgba(120,96,70,.10)';
    c.beginPath();
    for (var x2 = .5; x2 < W; x2 += 60) { c.moveTo(x2, 0); c.lineTo(x2, H); }
    for (var y2 = .5; y2 < H; y2 += 60) { c.moveTo(0, y2); c.lineTo(W, y2); }
    c.stroke();
    c.restore();

    /* quầng sáng mềm phía trên trái */
    var glow = c.createRadialGradient(W * .18, H * .06, 2, W * .18, H * .06, W * .8);
    glow.addColorStop(0, dark ? 'rgba(90,190,220,.11)' : 'rgba(255,196,120,.16)');
    glow.addColorStop(.55, dark ? 'rgba(60,130,190,.05)' : 'rgba(255,176,96,.05)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow; c.fillRect(0, 0, W, H);

    /* vignette */
    var v = c.createRadialGradient(W * .5, H * .42, H * .24, W * .5, H * .5, W * .82);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, dark ? 'rgba(0,0,0,.46)' : 'rgba(96,74,50,.13)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);

    /* khung + nhãn góc */
    c.save();
    c.strokeStyle = dark ? 'rgba(140,205,240,.24)' : 'rgba(120,96,70,.22)';
    rr(c, 7, 7, W - 14, H - 14, 11); c.lineWidth = 1; c.stroke();
    /* tick 4 góc */
    c.strokeStyle = dark ? 'rgba(150,215,245,.34)' : 'rgba(120,96,70,.30)';
    c.lineWidth = 1.4;
    [[7, 7, 1, 1], [W - 7, 7, -1, 1], [7, H - 7, 1, -1], [W - 7, H - 7, -1, -1]]
      .forEach(function (q) {
        c.beginPath();
        c.moveTo(q[0] + q[2] * 12, q[1]); c.lineTo(q[0], q[1]); c.lineTo(q[0], q[1] + q[3] * 12);
        c.stroke();
      });
    c.restore();

    var fg = dark ? '#a9d8ea' : '#6b4b2a';
    txt(c, 'ESP32  ·  VIRTUAL LAB', 20, 25, { s: 7.4, w: 800, c: fg });
    txt(c, '3V3 · LIVE SIGNAL', W - 20, 25, {
      s: 6.8, w: 700, c: dark ? '#7fe3cf' : '#8a4509', a: 'right', mono: true
    });
  }

  /* ============================================================
     4. BO ESP32 DEVKIT V1
     ============================================================ */
  var LEFT_PINS = ['EN', '36', '39', '34', '35', '32', '33', '25', '26', '27', '14', '12', '13', 'GND', 'VIN'];
  var RIGHT_PINS = ['3V3', 'GND', '15', '2', '4', '16', '17', '5', '18', '19', '21', 'RX', 'TX', '22', '23'];

  function boardCore(c, x, y, s, opt) {
    s = s || 1; opt = opt || {};
    var w = 100 * s, h = 180 * s;
    var time = now();

    /* --- bóng đổ mềm dưới bo --- */
    c.save();
    c.globalAlpha = .55;
    var sh = c.createRadialGradient(x + w / 2, y + h * .94, 2, x + w / 2, y + h * .96, w * .78);
    sh.addColorStop(0, 'rgba(24,12,4,.42)');
    sh.addColorStop(.6, 'rgba(24,12,4,.16)');
    sh.addColorStop(1, 'rgba(24,12,4,0)');
    c.fillStyle = sh;
    c.save(); c.translate(x + w / 2, y + h * .97); c.scale(1, .12);
    c.beginPath(); c.arc(0, 0, w * .82, 0, Math.PI * 2); c.fill(); c.restore();
    c.restore();

    /* --- PCB --- */
    c.save();
    c.shadowColor = 'rgba(0,0,0,.30)';
    c.shadowBlur = 10 * s; c.shadowOffsetY = 4 * s;
    var pcb = c.createLinearGradient(x, y, x + w * .7, y + h);
    pcb.addColorStop(0, cfg.pcbTop);
    pcb.addColorStop(.45, mix(cfg.pcbTop, cfg.pcbBottom, .55));
    pcb.addColorStop(1, cfg.pcbBottom);
    box(c, x, y, w, h, 6.5 * s, pcb, cfg.pcbEdge, 1.1 * s);
    c.restore();

    /* lớp phủ soldermask + highlight cạnh */
    c.save();
    rr(c, x, y, w, h, 6.5 * s); c.clip();
    var sheen = c.createLinearGradient(x, y, x + w, y + h * .5);
    sheen.addColorStop(0, 'rgba(255,255,255,.13)');
    sheen.addColorStop(.35, 'rgba(255,255,255,.02)');
    sheen.addColorStop(1, 'rgba(0,0,0,.13)');
    c.fillStyle = sheen; c.fillRect(x, y, w, h);
    c.restore();

    /* --- đường mạch copper mờ --- */
    c.save();
    rr(c, x, y, w, h, 6.5 * s); c.clip();
    c.strokeStyle = 'rgba(126,214,178,.20)';
    c.lineWidth = .55 * s; c.lineCap = 'round';
    var tr = [
      [.10, .50, .10, .58, .26, .58], [.86, .48, .86, .56, .70, .56],
      [.06, .74, .20, .74], [.80, .72, .94, .72],
      [.30, .62, .30, .70, .44, .70], [.62, .64, .76, .64, .76, .72],
      [.22, .93, .22, .84, .34, .84], [.70, .92, .70, .86],
      [.50, .49, .50, .53], [.08, .36, .08, .44]
    ];
    tr.forEach(function (p) {
      c.beginPath(); c.moveTo(x + w * p[0], y + h * p[1]);
      for (var i = 2; i < p.length; i += 2) c.lineTo(x + w * p[i], y + h * p[i + 1]);
      c.stroke();
    });
    /* via đồng */
    c.fillStyle = 'rgba(206,168,86,.55)';
    [[.10, .50], [.26, .58], [.86, .48], [.70, .56], [.30, .62], [.44, .70], [.76, .64], [.22, .84]]
      .forEach(function (p) {
        c.beginPath(); c.arc(x + w * p[0], y + h * p[1], .75 * s, 0, 6.2832); c.fill();
      });
    c.restore();

    /* --- lỗ bắt vít 4 góc --- */
    [[.052, .040], [.948, .040], [.052, .958], [.948, .958]].forEach(function (p) {
      var cx = x + w * p[0], cy = y + h * p[1], r = 2.5 * s;
      c.save();
      c.beginPath(); c.arc(cx, cy, r, 0, 6.2832);
      c.fillStyle = '#07130f'; c.fill();
      c.strokeStyle = 'rgba(212,178,96,.85)'; c.lineWidth = .65 * s; c.stroke();
      c.beginPath(); c.arc(cx - r * .25, cy - r * .25, r * .58, 3.4, 5.6);
      c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = .5 * s; c.stroke();
      c.restore();
    });

    /* --- ăng-ten PCB dạng zigzag (đầu bo) --- */
    c.save();
    c.strokeStyle = 'rgba(214,178,104,.88)';
    c.lineWidth = 1.15 * s; c.lineCap = 'round'; c.lineJoin = 'round';
    var ax0 = x + w * .22, ax1 = x + w * .78;
    var topY = y + h * .056, botY = y + h * .098, steps = 7;
    c.beginPath(); c.moveTo(ax0, botY);
    for (var i = 0; i <= steps; i++) {
      var px = ax0 + (ax1 - ax0) * (i / steps);
      c.lineTo(px, i % 2 ? topY : botY);
    }
    c.stroke();
    c.strokeStyle = 'rgba(255,235,190,.35)'; c.lineWidth = .45 * s; c.stroke();
    c.restore();
    txt(c, 'ANT', x + w * .22, y + h * .075, { s: 3.2 * s, w: 700, c: 'rgba(232,246,238,.42)', mono: true });

    /* --- sóng Wi-Fi lan toả (khi cảnh đang nói về Wi-Fi) --- */
    if (opt.wifi) {
      c.save();
      for (var k = 0; k < 3; k++) {
        var t = ((time * .55 + k / 3) % 1);
        c.globalAlpha = .5 * (1 - t);
        c.strokeStyle = '#7fe3cf'; c.lineWidth = 1.1 * s;
        c.beginPath();
        c.arc(x + w * .5, y + h * .09, (8 + t * 46) * s, -Math.PI * .78, -Math.PI * .22);
        c.stroke();
      }
      c.restore();
    }

    /* --- hàng chân: dải nhựa đen NẰM TRÊN PCB + pad mạ vàng --- */
    var pinTop = y + 20 * s, step = (h - 46 * s) / 14;
    var stripW = 3.4 * s;
    var stripIn = 1.5 * s;                       // cách mép PCB
    var pinX_L = x + stripIn + stripW * .5;
    var pinX_R = x + w - stripIn - stripW * .5;
    c.save();
    [x + stripIn, x + w - stripIn - stripW].forEach(function (sx, i) {
      box(c, sx, y + 15 * s, stripW, h - 30 * s, .8 * s, cfg.plastic, 'rgba(255,255,255,.10)', .4 * s);
      c.fillStyle = 'rgba(255,255,255,.10)';
      c.fillRect(sx + (i ? stripW - .55 * s : 0), y + 16 * s, .55 * s, h - 32 * s);
    });
    c.restore();

    var pinsL = [], pinsR = [];
    for (var p = 0; p < 15; p++) {
      var py = pinTop + p * step;
      pinsL.push([pinX_L, py]);
      pinsR.push([pinX_R, py]);
      [pinX_L, pinX_R].forEach(function (cx) {
        var r = 1.55 * s;
        /* đế pad */
        c.beginPath(); c.arc(cx, py + .6 * s, r * 1.18, 0, 6.2832);
        c.fillStyle = 'rgba(0,0,0,.45)'; c.fill();
        /* pad vàng */
        var gg = c.createRadialGradient(cx - r * .3, py - r * .3, 0, cx, py, r);
        gg.addColorStop(0, cfg.goldLight); gg.addColorStop(.7, cfg.gold); gg.addColorStop(1, '#8d6d29');
        c.beginPath(); c.arc(cx, py, r, 0, 6.2832);
        c.fillStyle = gg; c.fill();
        /* lỗ hàn */
        c.beginPath(); c.arc(cx, py, r * .40, 0, 6.2832);
        c.fillStyle = '#0b1410'; c.fill();
      });
    }

    /* --- nhãn chân in trắng --- */
    c.save();
    var labelIn = stripIn + stripW + 1.5 * s;
    for (var q = 0; q < 15; q++) {
      var ly = pinTop + q * step + 1.0 * s;
      txt(c, LEFT_PINS[q], x + labelIn, ly, { s: 2.9 * s, w: 700, c: cfg.silk, mono: true });
      txt(c, RIGHT_PINS[q], x + w - labelIn, ly, { s: 2.9 * s, w: 700, c: cfg.silk, mono: true, a: 'right' });
    }
    c.restore();

    /* --- MODULE ESP32-WROOM-32 (vỏ kim loại) --- */
    var mx = x + w * .145, my = y + h * .135, mw = w * .71, mh = h * .325;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 4 * s; c.shadowOffsetY = 1.6 * s;
    var shield = c.createLinearGradient(mx, my, mx + mw, my + mh);
    shield.addColorStop(0, '#e9eef3');
    shield.addColorStop(.18, '#cfd8e0');
    shield.addColorStop(.42, '#a8b4c0');
    shield.addColorStop(.62, '#d3dce4');
    shield.addColorStop(.85, '#96a3b1');
    shield.addColorStop(1, '#c6d0da');
    box(c, mx, my, mw, mh, 1.8 * s, shield, '#8d9aa8', .6 * s);
    c.restore();

    /* vệt phản chiếu chéo trên vỏ */
    c.save();
    rr(c, mx, my, mw, mh, 1.8 * s); c.clip();
    var spec = c.createLinearGradient(mx, my + mh, mx + mw, my);
    spec.addColorStop(0, 'rgba(255,255,255,0)');
    spec.addColorStop(.42, 'rgba(255,255,255,.55)');
    spec.addColorStop(.5, 'rgba(255,255,255,.72)');
    spec.addColorStop(.58, 'rgba(255,255,255,0)');
    c.fillStyle = spec; c.fillRect(mx, my, mw, mh);
    c.restore();

    /* gờ dập nổi quanh vỏ */
    c.save();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = .55 * s;
    box(c, mx + .9 * s, my + .9 * s, mw - 1.8 * s, mh - 1.8 * s, 1.2 * s, null, 'rgba(255,255,255,.45)', .5 * s);
    c.restore();

    /* chữ in laser */
    var inkL = '#3a4654';
    txt(c, 'ESP32', mx + mw * .5, my + mh * .40, { a: 'center', s: 8.6 * s, w: 800, c: inkL });
    txt(c, 'WROOM-32', mx + mw * .5, my + mh * .56, { a: 'center', s: 4.4 * s, w: 700, c: '#4e5b6a' });
    txt(c, 'ESP32-WROOM-32', mx + mw * .5, my + mh * .70, { a: 'center', s: 3.1 * s, w: 600, c: '#5d6a78' });
    txt(c, 'FCC ID: 2AC7Z-ESPWROOM32', mx + mw * .5, my + mh * .79, { a: 'center', s: 2.4 * s, w: 500, c: '#6b7885', mono: true });
    txt(c, 'CE', mx + mw * .30, my + mh * .88, { a: 'center', s: 2.8 * s, w: 800, c: '#55606d' });
    txt(c, 'IC: 21098-ESPWROOM32', mx + mw * .56, my + mh * .88, { a: 'center', s: 2.2 * s, w: 500, c: '#6b7885', mono: true });
    /* logo Espressif (chữ nghiêng cách điệu) */
    txt(c, 'Espressif', mx + mw * .5, my + mh * .20, { a: 'center', s: 3.4 * s, w: 800, c: '#4b5765' });

    /* --- IC USB-UART CP2102N --- */
    function qfn(cx, cy, bw, bh, label) {
      c.save();
      /* chân QFN 4 cạnh */
      c.fillStyle = '#b9c4cf';
      var n = 6, i;
      for (i = 0; i < n; i++) {
        var fx = cx - bw / 2 + (bw / n) * (i + .5);
        c.fillRect(fx - .35 * s, cy - bh / 2 - 1.05 * s, .7 * s, 1.05 * s);
        c.fillRect(fx - .35 * s, cy + bh / 2, .7 * s, 1.05 * s);
      }
      for (i = 0; i < n; i++) {
        var fy = cy - bh / 2 + (bh / n) * (i + .5);
        c.fillRect(cx - bw / 2 - 1.05 * s, fy - .35 * s, 1.05 * s, .7 * s);
        c.fillRect(cx + bw / 2, fy - .35 * s, 1.05 * s, .7 * s);
      }
      var g = c.createLinearGradient(cx, cy - bh / 2, cx, cy + bh / 2);
      g.addColorStop(0, '#2b3442'); g.addColorStop(1, '#171e28');
      box(c, cx - bw / 2, cy - bh / 2, bw, bh, .5 * s, g, '#4a5665', .5 * s);
      c.fillStyle = 'rgba(255,255,255,.10)';
      c.fillRect(cx - bw / 2 + 1 * s, cy - bh / 2 + .6 * s, bw - 2 * s, .5 * s);
      /* chấm định vị chân 1 */
      c.beginPath(); c.arc(cx - bw / 2 + 1.6 * s, cy - bh / 2 + 1.4 * s, .6 * s, 0, 6.2832);
      c.fillStyle = '#7d8a99'; c.fill();
      if (label) txt(c, label, cx, cy + 1.3 * s, { a: 'center', s: 2.7 * s, w: 700, c: '#93a3b5', mono: true });
      c.restore();
    }

    /* --- linh kiện SMD --- */
    function smd(cx, cy, bw, bh, body, end) {
      c.save();
      c.fillStyle = end || '#c8d1da';
      c.fillRect(cx - bw / 2, cy - bh / 2, bw * .22, bh);
      c.fillRect(cx + bw / 2 - bw * .22, cy - bh / 2, bw * .22, bh);
      c.fillStyle = body || '#8a7b62';
      c.fillRect(cx - bw * .28, cy - bh / 2, bw * .56, bh);
      c.fillStyle = 'rgba(255,255,255,.22)';
      c.fillRect(cx - bw * .28, cy - bh / 2, bw * .56, bh * .28);
      c.restore();
    }

    /* vùng linh kiện phía dưới module */
    qfn(x + w * .30, y + h * .535, w * .26, h * .062, 'CP2102');

    /* ổn áp AMS1117 (SOT-223) */
    (function () {
      var cx = x + w * .70, cy = y + h * .528, bw = w * .165, bh = h * .050;
      c.save();
      c.fillStyle = '#c3ccd6';
      for (var i = 0; i < 3; i++) {
        c.fillRect(cx - bw * .34 + i * bw * .34, cy + bh / 2, bw * .17, 1.6 * s);
      }
      c.fillRect(cx - bw * .46, cy - bh / 2 - 1.5 * s, bw * .92, 1.5 * s);
      var g = c.createLinearGradient(cx, cy - bh / 2, cx, cy + bh / 2);
      g.addColorStop(0, '#3a4552'); g.addColorStop(1, '#1d242d');
      box(c, cx - bw / 2, cy - bh / 2, bw, bh, .4 * s, g, '#4e5b69', .5 * s);
      txt(c, '1117', cx, cy + 1.1 * s, { a: 'center', s: 2.5 * s, w: 700, c: '#a9b6c5', mono: true });
      c.restore();
    })();

    /* thạch anh 26 MHz */
    (function () {
      var cx = x + w * .40, cy = y + h * .625, bw = w * .17, bh = h * .028;
      var g = c.createLinearGradient(0, cy - bh / 2, 0, cy + bh / 2);
      g.addColorStop(0, '#dfe6ee'); g.addColorStop(.5, '#a8b3bf'); g.addColorStop(1, '#7e8b99');
      box(c, cx - bw / 2, cy - bh / 2, bw, bh, bh * .45, g, '#8c99a7', .5 * s);
      c.fillStyle = 'rgba(255,255,255,.3)';
      c.fillRect(cx - bw * .34, cy - bh * .22, bw * .68, bh * .16);
      c.restore && 0;
    })();

    /* tụ hoá 100µF — vỏ nhôm tròn, có rãnh phân cực + khía chữ thập */
    (function () {
      var cx = x + w * .155, cy = y + h * .615, r = 4.2 * s;
      c.save();
      c.beginPath(); c.arc(cx, cy, r, 0, 6.2832);
      var g = c.createRadialGradient(cx - r * .35, cy - r * .35, r * .1, cx, cy, r);
      g.addColorStop(0, '#88929e'); g.addColorStop(.42, '#4d5661');
      g.addColorStop(.82, '#2a313a'); g.addColorStop(1, '#1a1f26');
      c.fillStyle = g; c.fill();
      c.strokeStyle = '#5d6874'; c.lineWidth = .5 * s; c.stroke();
      /* dải phân cực âm */
      c.beginPath(); c.arc(cx, cy, r * .74, -Math.PI * .16, Math.PI * .16);
      c.strokeStyle = 'rgba(232,240,248,.72)'; c.lineWidth = 1.15 * s; c.stroke();
      /* khía chữ thập trên đỉnh */
      c.strokeStyle = 'rgba(10,14,18,.55)'; c.lineWidth = .55 * s;
      c.beginPath();
      c.moveTo(cx - r * .38, cy - r * .05); c.lineTo(cx + r * .38, cy - r * .05);
      c.moveTo(cx - r * .05, cy - r * .38); c.lineTo(cx - r * .05, cy + r * .38);
      c.stroke();
      c.beginPath(); c.arc(cx - r * .32, cy - r * .34, r * .22, 3.4, 5.7);
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = .5 * s; c.stroke();
      c.restore();
    })();

    /* vài con SMD lẻ */
    smd(x + w * .55, y + h * .615, w * .075, h * .015);
    smd(x + w * .66, y + h * .625, w * .075, h * .015);
    smd(x + w * .78, y + h * .700, w * .060, h * .015);
    smd(x + w * .30, y + h * .700, w * .070, h * .015);
    smd(x + w * .43, y + h * .762, w * .060, h * .015);
    smd(x + w * .60, y + h * .772, w * .060, h * .015);

    /* --- LED nguồn (đỏ) + LED trạng thái (xanh) — dạng SMD phẳng --- */
    function flatLed(cx, cy, on, col) {
      var bw = 3.2 * s, bh = 1.8 * s;
      c.save();
      if (on) {
        var gr = c.createRadialGradient(cx, cy, .2, cx, cy, 7 * s);
        gr.addColorStop(0, rgba(col, .50));
        gr.addColorStop(.45, rgba(col, .18));
        gr.addColorStop(1, rgba(col, 0));
        c.fillStyle = gr;
        c.beginPath(); c.arc(cx, cy, 7 * s, 0, 6.2832); c.fill();
      }
      /* pad hai đầu */
      c.fillStyle = '#c6cfd9';
      c.fillRect(cx - bw * .66, cy - bh * .5, bw * .26, bh);
      c.fillRect(cx + bw * .40, cy - bh * .5, bw * .26, bh);
      /* thân */
      var bg = c.createLinearGradient(cx, cy - bh * .5, cx, cy + bh * .5);
      bg.addColorStop(0, mix('#ffffff', col, on ? .55 : .18));
      bg.addColorStop(.55, on ? col : mix('#8e7f6a', col, .25));
      bg.addColorStop(1, mix('#5a4a38', col, on ? .45 : .20));
      box(c, cx - bw * .40, cy - bh * .52, bw * .80, bh * 1.04, .35 * s, bg, 'rgba(20,16,10,.35)', .3 * s);
      if (on) {
        c.globalCompositeOperation = 'lighter';
        c.fillStyle = 'rgba(255,255,255,.85)';
        c.fillRect(cx - bw * .22, cy - bh * .22, bw * .30, bh * .22);
      }
      c.restore();
    }
    flatLed(x + w * .355, y + h * .845, opt.power !== false, '#ff3b30');
    if (opt.led !== false) flatLed(x + w * .455, y + h * .845, true, '#22d3ee');
    flatLed(x + w * .555, y + h * .845, !!opt.blue, '#38bdf8');

    /* --- cổng Micro-USB --- */
    (function () {
      var uw = w * .40, uh = h * .058;
      var ux = x + (w - uw) / 2, uy = y + h * .876;
      c.save();
      c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 3 * s; c.shadowOffsetY = 1.2 * s;
      var mg = c.createLinearGradient(ux, uy, ux, uy + uh);
      mg.addColorStop(0, '#f2f5f9'); mg.addColorStop(.28, '#cdd6e0');
      mg.addColorStop(.55, '#9aa6b4'); mg.addColorStop(.8, '#c2ccd7'); mg.addColorStop(1, '#7f8b9a');
      box(c, ux, uy, uw, uh, 1.2 * s, mg, '#8a97a6', .55 * s);
      c.restore();
      /* khe cắm */
      box(c, ux + uw * .14, uy + uh * .28, uw * .72, uh * .44, .8 * s, '#1b222b', 'rgba(255,255,255,.35)', .35 * s);
      /* lưỡi tiếp xúc */
      c.fillStyle = '#e6c98a';
      c.fillRect(ux + uw * .18, uy + uh * .40, uw * .64, uh * .20);
      c.fillStyle = 'rgba(0,0,0,.35)';
      c.fillRect(ux + uw * .18, uy + uh * .46, uw * .64, uh * .04);
      /* chân hàn 2 bên */
      c.fillStyle = '#b9c4cf';
      c.fillRect(ux - 1.6 * s, uy + uh * .2, 1.6 * s, uh * .55);
      c.fillRect(ux + uw, uy + uh * .2, 1.6 * s, uh * .55);
      txt(c, 'USB', x + w * .5, uy - 1.6 * s, { a: 'center', s: 2.5 * s, w: 700, c: 'rgba(232,246,238,.5)', mono: true });
    })();

    /* --- nút EN / BOOT --- */
    function button(cx, cy, bw, bh, label) {
      c.save();
      /* đế */
      box(c, cx - bw / 2, cy - bh / 2, bw, bh, 1.1 * s, '#1b2129', '#4a5462', .5 * s);
      /* nắp tròn */
      var r = Math.min(bw, bh) * .33;
      var g = c.createRadialGradient(cx - r * .35, cy - r * .4, 0, cx, cy, r * 1.35);
      g.addColorStop(0, '#6a7482'); g.addColorStop(.55, '#3a4351'); g.addColorStop(1, '#22293224');
      c.beginPath(); c.arc(cx, cy, r * 1.35, 0, 6.2832);
      c.fillStyle = '#2a323d'; c.fill();
      c.beginPath(); c.arc(cx, cy, r, 0, 6.2832);
      c.fillStyle = g; c.fill();
      c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = .45 * s; c.stroke();
      /* highlight */
      c.beginPath(); c.arc(cx - r * .3, cy - r * .34, r * .38, 3.5, 5.9);
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = .5 * s; c.stroke();
      if (label) txt(c, label, cx, cy + bh / 2 + 2.6 * s, { a: 'center', s: 2.9 * s, w: 700, c: 'rgba(232,246,238,.72)', mono: true });
      c.restore();
    }
    button(x + w * .20, y + h * .812, w * .17, h * .040, 'EN');
    button(x + w * .72, y + h * .812, w * .17, h * .040, 'BOOT');

    /* --- vùng chạm --- */
    hit(c, x, y, w, h, 'ESP32 DevKit V1 · 30 chân',
      'ESP32-WROOM-32 · 240 MHz · 4 MB flash · Wi-Fi/BT', 'board');
    hit(c, mx, my, mw, mh, 'Module ESP32-WROOM-32', 'Vỏ kim loại che RF · ăng-ten PCB', 'module');
    hit(c, x + w * .5 - w * .2, y + h * .876, w * .4, h * .058, 'Cổng Micro-USB', 'Nguồn 5 V + nạp code qua CP2102', 'usb');

    return {
      x: x, y: y, w: w, h: h, s: s,
      left: pinX_L, right: pinX_R,
      cx: x + w / 2, cy: y + h / 2,
      pinsL: pinsL, pinsR: pinsR
    };
  }

  /* API tương thích hàm cũ sBoard(c,x,y,s) */
  function board(c, x, y, s, opt) {
    var ctxKey = SIMHD.ctx && SIMHD.ctx.key || '';
    opt = opt || {};
    if (opt.wifi == null) opt.wifi = /wifi|wi-fi|blynk|mqtt|http|server|api|cloud|ota|web/i.test(ctxKey);
    return boardCore(c, x, y, s, opt);
  }

  /* API cho bộ DIORAMA KIT (trả mảng điểm chân) */
  function kitBoard(c, x, y, s, opt) {
    s = s || 1; opt = opt || {};
    /* quầng sáng nền tối */
    var w = 94 * s, h = 170 * s;
    var halo = c.createRadialGradient(x + w / 2, y + h / 2, 4, x + w / 2, y + h / 2, h * .8);
    halo.addColorStop(0, 'rgba(64,220,196,.16)');
    halo.addColorStop(.5, 'rgba(42,142,200,.07)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    c.save(); c.fillStyle = halo;
    c.fillRect(x - h * .55, y - h * .45, w + h * 1.1, h * 1.9); c.restore();

    var core = boardCore(c, x, y, s, opt);
    /* quy đổi chỉ số chân sang đúng 15 điểm mỗi bên như bản cũ */
    var left = core.pinsL.map(function (p) { return [p[0], p[1]]; });
    var right = core.pinsR.map(function (p) { return [p[0], p[1]]; });
    return {
      x: x, y: y, w: core.w, h: core.h, s: s, left: left, right: right,
      cx: x + core.w / 2, cy: y + core.h / 2
    };
  }

  /* ============================================================
     5. BREADBOARD
     ============================================================ */
  function bread(c, x, y, w, h) {
    /* ------------------------------------------------------------------
       Bố cục dọc tính từ h: số cột → ray → 5 hàng → rãnh → 5 hàng
       → ray → số cột. Nhờ vậy KHÔNG bao giờ chồng lên nhau.
       ------------------------------------------------------------------ */
    var numH = clamp(h * .062, 7, 10);        // dải in số cột
    var railH = clamp(h * .064, 7, 10.5);     // dải ray nguồn
    var pad = Math.min(9, h * .10);
    var midY = y + h / 2;
    var trenchH = clamp(pad * .92, 6, 10);    // rãnh giữa
    var topRailY = y + numH + 1;
    var botRailY = y + h - numH - railH - 1;
    var rowsTop = topRailY + railH + 3;
    var rowsBot = midY + trenchH / 2 + 3;
    var rowStep = ((midY - trenchH / 2 - 3) - rowsTop) / 4;
    var rowStepB = ((botRailY - 3) - rowsBot) / 4;
    if (rowStepB < rowStep) rowStep = rowStepB;

    /* bóng đổ */
    c.save();
    var sg = c.createRadialGradient(x + w / 2, y + h + 2, 2, x + w / 2, y + h + 2, w * .58);
    sg.addColorStop(0, 'rgba(40,26,12,.26)');
    sg.addColorStop(1, 'rgba(40,26,12,0)');
    c.fillStyle = sg;
    c.save(); c.translate(x + w / 2, y + h + 2); c.scale(1, .10);
    c.beginPath(); c.arc(0, 0, w * .58, 0, 6.2832); c.fill(); c.restore();
    c.restore();

    /* thân nhựa trắng ngà */
    var body = c.createLinearGradient(x, y, x, y + h);
    body.addColorStop(0, '#fffdf7');
    body.addColorStop(.18, '#f9f5ea');
    body.addColorStop(.82, '#efe9db');
    body.addColorStop(1, '#e2dac8');
    box(c, x, y, w, h, 4, body, '#c9bfa9', .9);
    /* cạnh trên sáng */
    c.save();
    rr(c, x, y, w, h, 4); c.clip();
    c.fillStyle = 'rgba(255,255,255,.65)';
    c.fillRect(x, y, w, 1.2);
    c.fillStyle = 'rgba(120,98,70,.10)';
    c.fillRect(x, y + h - 2.2, w, 2.2);
    c.restore();

    /* ray nguồn */
    function rail(ry, col, sign) {
      box(c, x + 2, ry, w - 4, railH, 2, rgba(col, .085), rgba(col, .30), .7);
      c.strokeStyle = rgba(col, .55); c.lineWidth = .9;
      c.beginPath(); c.moveTo(x + 6, ry + .5); c.lineTo(x + w - 6, ry + .5); c.stroke();
      txt(c, sign, x + 5.2, ry + railH * .70, { s: 5.4, w: 800, c: rgba(col, .95), mono: true });
      /* lỗ ray: chừa chỗ cho nhãn ± hai đầu */
      var n = Math.max(8, Math.round((w - 34) / 12));
      var rr2 = Math.min(2.4, railH * .30);
      for (var i = 0; i < n; i++) {
        var hx = x + 17 + i * ((w - 34) / Math.max(1, n - 1));
        var gg = c.createRadialGradient(hx, ry + railH * .68 - rr2 * .2, .2, hx, ry + railH * .68, rr2);
        gg.addColorStop(0, 'rgba(90,74,52,.30)');
        gg.addColorStop(1, 'rgba(255,255,255,.35)');
        c.beginPath(); c.arc(hx, ry + railH * .68, rr2, 0, 6.2832);
        c.fillStyle = gg; c.fill();
        c.beginPath(); c.arc(hx, ry + railH * .68, rr2 * .48, 0, 6.2832);
        c.fillStyle = '#2c2822'; c.fill();
      }
    }
    rail(topRailY, '#c0392b', '+');
    rail(botRailY, '#1d4ed8', '−');

    /* rãnh giữa */
    c.save();
    var tg = c.createLinearGradient(0, midY - trenchH / 2, 0, midY + trenchH / 2);
    tg.addColorStop(0, '#d9d1c0'); tg.addColorStop(.5, '#b9ae98'); tg.addColorStop(1, '#ded6c6');
    c.fillStyle = tg;
    c.fillRect(x + 2, midY - trenchH / 2, w - 4, trenchH);
    c.strokeStyle = 'rgba(90,74,52,.22)'; c.lineWidth = .8;
    c.beginPath(); c.moveTo(x + 2, midY - trenchH / 2); c.lineTo(x + w - 2, midY - trenchH / 2); c.stroke();
    c.beginPath(); c.moveTo(x + 2, midY + trenchH / 2); c.lineTo(x + w - 2, midY + trenchH / 2); c.stroke();
    c.restore();

    /* lưới lỗ 2.54 mm — 30 cột như breadboard 830 lỗ thật */
    var cols = w >= 240 ? 30 : Math.max(10, Math.min(30, Math.round((w - 26) / 12.2)));
    var topY = rowsTop, botY = rowsBot;
    var colStep = (w - 26) / (cols - 1);
    var hr = Math.min(2.45, rowStep * .30, colStep * .34);   // bán kính lỗ theo bước chân

    function hole(hx, hy) {
      /* vành lõm của lỗ */
      var rg = c.createRadialGradient(hx, hy - hr * .2, .2, hx, hy, hr);
      rg.addColorStop(0, 'rgba(96,82,62,.34)');
      rg.addColorStop(.62, 'rgba(120,104,80,.16)');
      rg.addColorStop(1, 'rgba(255,255,255,.55)');
      c.beginPath(); c.arc(hx, hy, hr, 0, 6.2832);
      c.fillStyle = rg; c.fill();
      /* lỗ */
      c.beginPath(); c.arc(hx, hy, hr * .54, 0, 6.2832);
      c.fillStyle = '#28241e'; c.fill();
      /* ánh sáng viền dưới */
      c.beginPath(); c.arc(hx, hy + hr * .14, hr * .43, .35, 2.8);
      c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = .4; c.stroke();
    }
    for (var i2 = 0; i2 < cols; i2++) {
      var hx = x + 13 + i2 * colStep;
      for (var r2 = 0; r2 < 5; r2++) {
        hole(hx, topY + r2 * rowStep);
        hole(hx, botY + r2 * rowStep);
      }
    }

    /* nhãn cột 1..n và hàng a..j */
    c.save();
    var numTop = y + numH * .74;
    var numBot = y + h - numH * .26;
    for (var i3 = 0; i3 < cols; i3++) {
      var hx3 = x + 13 + i3 * colStep;
      if (cols > 20 && i3 % 2) continue;
      txt(c, String(i3 + 1), hx3, numTop, { a: 'center', s: 3.9, w: 700, c: 'rgba(90,74,52,.68)', mono: true });
      txt(c, String(i3 + 1), hx3, numBot, { a: 'center', s: 3.9, w: 700, c: 'rgba(90,74,52,.68)', mono: true });
    }
    'abcde'.split('').forEach(function (ch, k) {
      var fs = Math.min(4.7, rowStep * 1.15);
      txt(c, ch, x + 5.4, topY + k * rowStep + fs * .30, { a: 'center', s: fs, w: 700, c: 'rgba(90,74,52,.60)' });
      txt(c, ch, x + w - 5.4, topY + k * rowStep + fs * .30, { a: 'center', s: fs, w: 700, c: 'rgba(90,74,52,.60)' });
    });
    'fghij'.split('').forEach(function (ch, k) {
      var fs = Math.min(4.7, rowStep * 1.15);
      txt(c, ch, x + 5.4, botY + k * rowStep + fs * .30, { a: 'center', s: fs, w: 700, c: 'rgba(90,74,52,.60)' });
      txt(c, ch, x + w - 5.4, botY + k * rowStep + fs * .30, { a: 'center', s: fs, w: 700, c: 'rgba(90,74,52,.60)' });
    });
    c.restore();

    hit(c, x, y, w, h, 'Breadboard 830 lỗ', 'Bước chân 2,54 mm · 30 cột × 10 hàng', 'bread');

    return { x: x, y: y, w: w, h: h, cw: colStep, ch: rowStep, cols: cols };
  }

  /* ============================================================
     6. DÂY NỐI + ELECTRON
     ============================================================ */
  function netClass(col) {
    var p = hx(col);
    if (!p) return 'signal';
    var mx = Math.max(p.r, p.g, p.b), mn = Math.min(p.r, p.g, p.b);
    if (mx < 95) return 'gnd';
    if (p.r > 110 && p.r > p.b + 55 && p.g < p.r) return 'power';
    return 'signal';
  }

  function wire(c, pts, col, w, live) {
    if (!pts || pts.length < 2) return;
    col = col || '#2b3a52';
    w = w || 2.4;

    var cls = netClass(col);
    var flowing = live === true;
    if (live === undefined || live === null) flowing = cfg.electron && cls !== 'gnd';
    if (cls === 'gnd') flowing = false;

    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';

    /* bóng đổ dưới dây */
    c.save();
    c.translate(1.6, 2.4);
    c.strokeStyle = 'rgba(36,22,8,.20)';
    c.lineWidth = w + 2.6;
    smooth(c, pts, .17); c.stroke();
    c.restore();

    /* vỏ dây */
    c.strokeStyle = col;
    c.lineWidth = w;
    smooth(c, pts, .17); c.stroke();

    /* rãnh tối 2 bên (khối trụ) */
    c.strokeStyle = 'rgba(0,0,0,.22)';
    c.lineWidth = w;
    c.save(); c.translate(0, .6);
    smooth(c, pts, .17); c.stroke();
    c.restore();

    /* vệt sáng dọc thân (mảnh, tránh cảm giác "lõi trắng") */
    c.strokeStyle = 'rgba(255,255,255,.20)';
    c.lineWidth = Math.max(.4, w * .22);
    c.save(); c.translate(-.25, -.4);
    smooth(c, pts, .17); c.stroke();
    c.restore();

    /* đầu dây kim loại */
    function tip(pt, nxt, long) {
      var ang = Math.atan2(nxt[1] - pt[1], nxt[0] - pt[0]);
      c.save();
      c.translate(pt[0], pt[1]); c.rotate(ang);
      var L = long || 4.6;
      var g = c.createLinearGradient(0, -w * .5, 0, w * .5);
      g.addColorStop(0, '#e8eef5'); g.addColorStop(.45, '#a9b6c3'); g.addColorStop(1, '#6d7a88');
      c.fillStyle = g;
      rr(c, -L * .5, -w * .48, L, w * .96, w * .38);
      c.fill();
      c.strokeStyle = 'rgba(60,70,82,.5)'; c.lineWidth = .3; c.stroke();
      c.restore();
    }
    tip(pts[0], pts[1]);
    tip(pts[pts.length - 1], pts[pts.length - 2]);

    /* --- hạt electron --- */
    if (flowing && !reduced()) {
      var t = now();
      var bright = cls === 'power';
      var eCol = bright ? cfg.highColor : '#ffe9b8';
      var speed = cfg.eSpeed * (bright ? 1 : .68);
      var cycle = cfg.eDensity + Math.max(1.2, w * .55);
      var off = -(t * speed) % cycle;

      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      c.setLineDash([0.01, cycle]);
      c.lineDashOffset = off;
      c.strokeStyle = eCol;
      c.shadowColor = eCol;
      c.shadowBlur = cfg.eGlow * cfg.glow;
      c.lineWidth = Math.max(1.5, w * .52);
      smooth(c, pts, .17); c.stroke();
      c.restore();
    }

    /* quầng phát sáng khi đang dẫn */
    if (flowing) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.strokeStyle = rgba(cls === 'power' ? '#ffb347' : '#ffd479', .16 * cfg.glow);
      c.lineWidth = w + 4.2;
      smooth(c, pts, .17); c.stroke();
      c.restore();
    }

    /* nhãn đo */
    if (cfg.measure) {
      var m = midOf(pts);
      var label = cls === 'power' ? '3V3 · 3.3 V' : cls === 'gnd' ? 'GND · 0 V' : 'TÍN HIỆU';
      var lw = label.length * 3.1 + 8;
      box(c, m[0] - lw / 2, m[1] - 13, lw, 9, 4.5,
        'rgba(12,18,30,.90)', rgba(cls === 'power' ? '#ffb347' : cls === 'gnd' ? '#8fa3b8' : '#ffd479', .55), .5);
      txt(c, label, m[0], m[1] - 6.3, {
        a: 'center', s: 4.2, w: 700, mono: true,
        c: cls === 'power' ? '#ffcf8a' : cls === 'gnd' ? '#b9c9d9' : '#ffe1a8'
      });
    }

    c.restore();
  }

  /* Bọc tương thích cho bộ DIORAMA KIT */
  function kitWire(c, pts, col, w, live) { wire(c, pts, col, w, live); }

  /* ============================================================
     7. LED
     ============================================================ */
  function led(c, x, y, r, on, col) {
    col = col || '#ff4d4d';
    var b = on === true ? 1 : (typeof on === 'number' ? clamp(on, 0, 1) : 0);
    var t = now();

    /* --- quầng sáng --- */
    if (b > .01) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      var R = r * (3.9 + 2.5 * cfg.bloom);
      var g = c.createRadialGradient(x, y, r * .2, x, y, R);
      g.addColorStop(0, rgba(col, .66 * b));
      g.addColorStop(.16, rgba(col, .40 * b));
      g.addColorStop(.42, rgba(col, .15 * b));
      g.addColorStop(.72, rgba(col, .045 * b));
      g.addColorStop(1, rgba(col, 0));
      c.fillStyle = g;
      c.beginPath(); c.arc(x, y, R, 0, 6.2832); c.fill();
      c.restore();

      /* loé dài trên mặt bàn */
      c.save();
      c.globalCompositeOperation = 'lighter';
      var eg = c.createRadialGradient(x, y + r * .8, 1, x, y + r * .8, r * 3.4);
      eg.addColorStop(0, rgba(col, .26 * b));
      eg.addColorStop(1, rgba(col, 0));
      c.fillStyle = eg;
      c.save(); c.translate(x, y + r * 1.1); c.scale(1.5, .55);
      c.beginPath(); c.arc(0, 0, r * 3.2, 0, 6.2832); c.fill(); c.restore();
      c.restore();
    }

    /* --- chân (anode dài, cathode ngắn) --- */
    var legTop = y + r * .72, legEnd = y + r + 9;
    c.save();
    c.lineCap = 'round';
    function leg(lx, len, thick) {
      var lg = c.createLinearGradient(lx - thick, 0, lx + thick, 0);
      lg.addColorStop(0, '#7d8a98'); lg.addColorStop(.4, '#d7dee7'); lg.addColorStop(1, '#8d99a6');
      c.strokeStyle = lg; c.lineWidth = thick;
      c.beginPath(); c.moveTo(lx, legTop); c.lineTo(lx, legTop + len); c.stroke();
    }
    leg(x - r * .46, legEnd - legTop - 1, Math.max(1.4, r * .20));       /* anode */
    leg(x + r * .46, legEnd - legTop - 3.6, Math.max(1.3, r * .17));     /* cathode */
    c.restore();

    /* --- thân nhựa --- */
    c.save();
    var glass = c.createLinearGradient(x - r, y - r, x + r, y + r);
    var tint = b > .01 ? mix('#eaf1f8', col, .55 + .35 * b) : mix('#e9eff6', col, .30);
    glass.addColorStop(0, rgba('#ffffff', .70));
    glass.addColorStop(.35, tint);
    glass.addColorStop(.72, mix(tint, '#9fb0c0', .28));
    glass.addColorStop(1, rgba('#dfe8f1', .88));
    c.beginPath(); c.arc(x, y, r, 0, 6.2832);
    c.fillStyle = glass; c.fill();

    /* khi sáng: thân bão hoà */
    if (b > .01) {
      c.globalCompositeOperation = 'lighter';
      c.beginPath(); c.arc(x, y, r * .98, 0, 6.2832);
      c.fillStyle = rgba(col, .45 * b); c.fill();
      c.globalCompositeOperation = 'source-over';
    }

    /* khung kim loại bên trong: trụ anode + chén cathode + die */
    c.strokeStyle = rgba('#8e9cad', .85); c.lineWidth = Math.max(.5, r * .075);
    c.beginPath(); c.moveTo(x - r * .30, y + r * .55); c.lineTo(x - r * .30, y - r * .34); c.stroke();
    c.beginPath(); c.moveTo(x + r * .30, y + r * .55); c.lineTo(x + r * .30, y - r * .10); c.stroke();
    /* chén phản xạ */
    c.beginPath();
    c.moveTo(x + r * .30, y - r * .10);
    c.lineTo(x + r * .12, y + r * .16);
    c.lineTo(x + r * .48, y + r * .16);
    c.closePath();
    c.fillStyle = rgba('#a9b6c4', .55); c.fill();
    /* die phát sáng */
    var dieCol = b > .01 ? mix(col, '#ffffff', .34) : '#6f7c8b';
    c.beginPath(); c.arc(x - r * .06, y - r * .16, r * .17, 0, 6.2832);
    c.fillStyle = dieCol; c.fill();
    if (b > .01) {
      c.save(); c.globalCompositeOperation = 'lighter';
      c.shadowColor = col; c.shadowBlur = 6 * cfg.glow * b;
      c.beginPath(); c.arc(x - r * .06, y - r * .16, r * .17, 0, 6.2832);
      c.fillStyle = rgba(col, .9); c.fill();
      c.restore();
    }

    /* vành nhựa đáy */
    c.beginPath(); c.ellipse(x, y + r * .88, r * 1.02, r * .26, 0, 0, 6.2832);
    c.fillStyle = rgba('#c8d2dc', .75); c.fill();
    c.strokeStyle = 'rgba(140,155,172,.65)'; c.lineWidth = .4; c.stroke();

    /* viền + highlight vòm */
    c.beginPath(); c.arc(x, y, r, 0, 6.2832);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = Math.max(.5, r * .07); c.stroke();
    c.beginPath(); c.arc(x, y, r * .93, Math.PI * 1.08, Math.PI * 1.62);
    c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = Math.max(.8, r * .16); c.stroke();
    /* đốm sáng */
    c.beginPath(); c.ellipse(x - r * .34, y - r * .40, r * .20, r * .13, -.5, 0, 6.2832);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.fill();

    /* lõi trắng khi sáng mạnh */
    if (b > .05 && cfg.ledCore) {
      c.save(); c.globalCompositeOperation = 'lighter';
      var coreR = r * (.14 + .32 * b);
      var cg = c.createRadialGradient(x, y - r * .04, 0, x, y - r * .04, coreR);
      cg.addColorStop(0, 'rgba(255,255,255,' + (.72 * b) + ')');
      cg.addColorStop(.5, rgba(col, .62 * b));
      cg.addColorStop(1, rgba(col, 0));
      c.fillStyle = cg;
      c.beginPath(); c.arc(x, y - r * .04, coreR, 0, 6.2832); c.fill();
      c.restore();
    }
    c.restore();

    hit(c, x - r, y - r, r * 2, r * 2 + 10, 'LED 5 mm',
      (b > .01 ? 'ĐANG SÁNG · ' : 'ĐANG TẮT · ') + col.toUpperCase(), 'led');
  }

  /* ============================================================
     8. ĐIỆN TRỞ
     ============================================================ */
  function res(c, x, y, w, bands) {
    var h = 9.4;
    var cy = y + h / 2;

    /* chân uốn */
    c.save();
    c.lineCap = 'round';
    var lg = c.createLinearGradient(0, y - 1, 0, y + h + 1);
    lg.addColorStop(0, '#e2e9f0'); lg.addColorStop(.5, '#a7b4c1'); lg.addColorStop(1, '#7c8896');
    c.strokeStyle = lg; c.lineWidth = 1.9;
    c.beginPath();
    c.moveTo(x - 11, cy + 1.4);
    c.quadraticCurveTo(x - 5, cy - .6, x + .5, cy);
    c.stroke();
    c.beginPath();
    c.moveTo(x + w + 11, cy + 1.4);
    c.quadraticCurveTo(x + w + 5, cy - .6, x + w - .5, cy);
    c.stroke();
    c.restore();

    /* thân be */
    c.save();
    var bg = c.createLinearGradient(0, y, 0, y + h);
    bg.addColorStop(0, '#f3e6c8');
    bg.addColorStop(.35, '#e6d5b0');
    bg.addColorStop(.75, '#cdb98e');
    bg.addColorStop(1, '#b9a377');
    box(c, x, y, w, h, h * .42, bg, '#a89163', .7);

    /* vạch màu */
    var cols = bands || ['#8a5a2b', '#111111', '#c0392b', '#c9a24c'];
    var pos = [.16, .30, .45, .83];
    c.save();
    rr(c, x, y, w, h, h * .42); c.clip();
    cols.forEach(function (col, i) {
      var bw = i === 3 ? w * .055 : w * .078;
      c.fillStyle = col;
      c.fillRect(x + w * (pos[i] || (.16 + i * .15)) - bw / 2, y - .5, bw, h + 1);
      /* bóng đổ nhẹ cạnh vạch */
      c.fillStyle = 'rgba(0,0,0,.14)';
      c.fillRect(x + w * (pos[i] || (.16 + i * .15)) + bw / 2 - .7, y - .5, .7, h + 1);
      c.fillStyle = 'rgba(255,255,255,.18)';
      c.fillRect(x + w * (pos[i] || (.16 + i * .15)) - bw / 2, y - .5, .7, h + 1);
    });
    /* vệt sáng thân */
    var gl = c.createLinearGradient(0, y, 0, y + h * .55);
    gl.addColorStop(0, 'rgba(255,255,255,.60)');
    gl.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gl;
    c.fillRect(x, y, w, h * .5);
    c.restore();

    /* bo hai đầu */
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = .6;
    c.beginPath(); c.moveTo(x + h * .42, y + .6); c.lineTo(x + w - h * .42, y + .6); c.stroke();
    c.restore();

    hit(c, x - 8, y - 6, w + 16, h + 12, 'Điện trở', '220 Ω ±5 % · 1/4 W · vạch: đỏ-đỏ-nâu-kim', 'res');
    return { x: x, y: y, w: w, h: h };
  }

  /* ============================================================
     9. IC / CHIP
     ============================================================ */
  function chip(c, x, y, w, h, label, bgc, fg) {
    c.save();
    /* chân hai bên */
    c.fillStyle = '#b9c4cf';
    var n = Math.max(3, Math.round(w / 6));
    for (var i = 0; i < n; i++) {
      var fx = x + (w / n) * (i + .5);
      c.fillRect(fx - .5, y - 1.2, 1, 1.2);
      c.fillRect(fx - .5, y + h, 1, 1.2);
    }
    var g = c.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, bgc || '#2b3444');
    g.addColorStop(1, '#141a24');
    box(c, x, y, w, h, 1.6, g, '#4a5670', .7);
    c.fillStyle = 'rgba(255,255,255,.10)';
    c.fillRect(x + 2, y + 1.2, w - 4, .9);
    /* chấm chân 1 */
    c.beginPath(); c.arc(x + 2.4, y + 2.4, .8, 0, 6.2832);
    c.fillStyle = 'rgba(200,215,235,.6)'; c.fill();
    if (label) txt(c, label, x + w / 2, y + h / 2 + h * .20, {
      a: 'center', s: Math.min(7, h * .52), w: 700, c: fg || '#cfe0f5', mono: true
    });
    c.restore();
  }

  /* ============================================================
     10. SÂN KHẤU DIORAMA (nền tối)
     ============================================================ */
  function kitStage(c, W, H, title, tag) {
    var g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#050c18');
    g.addColorStop(.45, '#0a1830');
    g.addColorStop(1, '#040910');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    c.save();
    c.strokeStyle = 'rgba(96,168,232,.06)'; c.lineWidth = 1;
    for (var x = .5; x < W; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (var y = .5; y < H; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = 'rgba(96,176,240,.11)';
    for (var x2 = .5; x2 < W; x2 += 120) { c.beginPath(); c.moveTo(x2, 0); c.lineTo(x2, H); c.stroke(); }
    for (var y2 = .5; y2 < H; y2 += 120) { c.beginPath(); c.moveTo(0, y2); c.lineTo(W, y2); c.stroke(); }
    c.restore();

    var rg = c.createRadialGradient(W * .48, H * .40, 6, W * .5, H * .46, W * .74);
    rg.addColorStop(0, 'rgba(56,148,220,.20)');
    rg.addColorStop(.42, 'rgba(38,104,168,.09)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);

    var fg = c.createRadialGradient(W * .5, H * .88, 4, W * .5, H * .92, W * .48);
    fg.addColorStop(0, 'rgba(64,214,198,.11)');
    fg.addColorStop(.55, 'rgba(45,120,190,.055)');
    fg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = fg;
    c.save(); c.beginPath(); c.ellipse(W * .5, H * .92, W * .48, H * .18, 0, 0, 6.2832); c.fill(); c.restore();

    var v = c.createRadialGradient(W * .5, H * .45, H * .24, W * .5, H * .5, W * .84);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(1,4,9,.72)');
    c.fillStyle = v; c.fillRect(0, 0, W, H);

    c.save();
    c.strokeStyle = 'rgba(122,190,255,.24)'; c.lineWidth = 1;
    rr(c, 6, 6, W - 12, H - 12, 12); c.stroke();
    c.strokeStyle = 'rgba(122,190,255,.34)'; c.lineWidth = 1.6;
    [[12, 12, 1, 1], [W - 12, 12, -1, 1], [12, H - 12, 1, -1], [W - 12, H - 12, -1, -1]]
      .forEach(function (p) {
        c.beginPath();
        c.moveTo(p[0] + p[2] * 14, p[1]); c.lineTo(p[0], p[1]); c.lineTo(p[0], p[1] + p[3] * 14);
        c.stroke();
      });
    c.restore();

    if (title) chipLabel(c, 16, 14, title, 'rgba(5,14,26,.94)', '#9ccdf5');
    if (tag) chipLabel(c, W - 16, 14, tag, 'rgba(5,14,26,.94)', '#f0b26b', 'right');
  }

  function chipLabel(c, x, y, s, bg, fg, align) {
    c.save();
    c.font = '800 7.6px ui-monospace,Consolas,monospace';
    var w = c.measureText(s).width + 16;
    var bx = align === 'right' ? x - w : x;
    rr(c, bx, y, w, 17, 5);
    c.fillStyle = bg || 'rgba(7,19,35,.9)'; c.fill();
    c.strokeStyle = 'rgba(120,185,245,.22)'; c.lineWidth = 1; c.stroke();
    c.fillStyle = fg || '#8fc4f0'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillText(s, bx + 8, y + 9.2);
    c.restore();
  }

  /* ============================================================
     11. OSCILLOSCOPE NHỎ (chế độ "Đo")
     ============================================================ */
  function scope(c, W, H) {
    if (!cfg.measure) return;
    var S = SIMHD.ctx && SIMHD.ctx.S;
    if (!S) return;
    var duty = typeof S.duty === 'number' ? S.duty : null;
    var freq = typeof S.hz === 'number' ? S.hz : 1;
    if (duty === null) return;

    var w = 104, h = 40, x = W - w - 14, y = 34;
    c.save();
    box(c, x, y, w, h, 6, 'rgba(8,14,26,.86)', 'rgba(120,190,245,.30)', .7);
    txt(c, 'PWM  ' + Math.round(duty) + '%  ' + freq.toFixed(1) + ' Hz', x + 6, y + 9.5, {
      s: 5, w: 700, c: '#8fc4f0', mono: true
    });
    /* lưới */
    c.strokeStyle = 'rgba(120,190,245,.12)'; c.lineWidth = .5;
    c.beginPath();
    for (var i = 1; i < 4; i++) { c.moveTo(x + 6, y + 12 + i * 6); c.lineTo(x + w - 6, y + 12 + i * 6); }
    c.stroke();
    /* dạng sóng vuông */
    var t = now();
    var cycles = 2.4, p0 = x + 6, p1 = x + w - 6, top = y + 14, bot = y + 30;
    c.beginPath();
    var N = 160;
    for (var k = 0; k <= N; k++) {
      var u = k / N;
      var ph = (u * cycles + t * freq * .30) % 1;
      var yv = ph < duty / 100 ? top : bot;
      var px = p0 + (p1 - p0) * u;
      if (k === 0) c.moveTo(px, yv); else c.lineTo(px, yv);
    }
    c.strokeStyle = '#7fe3cf'; c.lineWidth = 1.2;
    c.shadowColor = '#7fe3cf'; c.shadowBlur = 4;
    c.stroke();
    c.restore();
  }

  /* ============================================================
     12. XUẤT API
     ============================================================ */
  var SIMHD = window.SIMHD = {
    __hd: true,
    cfg: cfg,
    ctx: null,                 /* { key, S, def, ts } do trang gán mỗi frame */
    desk: desk,
    board: board,
    bread: bread,
    wire: wire,
    led: led,
    res: res,
    chip: chip,
    kitBoard: kitBoard,
    kitWire: kitWire,
    kitStage: kitStage,
    scope: scope,
    chipLabel: chipLabel,
    /* tiện ích cho component mới */
    box: box, rr: rr, txt: txt, rgba: rgba, mix: mix, smooth: smooth, hit: hit
  };

  /* ============================================================
     13. GIAO DIỆN: ZOOM / PAN / TOÀN MÀN HÌNH / TOOLTIP / ĐO
     ============================================================ */
  if (!cfg.ui) return;

  var Z = new WeakMap();       /* canvas -> { z, tx, ty } */

  function stateOf(cv) {
    var st = Z.get(cv);
    if (!st) { st = { z: 1, tx: 0, ty: 0 }; Z.set(cv, st); }
    return st;
  }
  function apply(cv) {
    var st = stateOf(cv);
    cv.style.transformOrigin = '0 0';
    cv.style.transform = st.z === 1
      ? ''
      : 'translate(' + st.tx + 'px,' + st.ty + 'px) scale(' + st.z + ')';
    var stage = cv.closest('.sim-stage');
    if (stage) {
      var out = stage.querySelector('.shd-zoom');
      if (out) out.textContent = Math.round(st.z * 100) + '%';
      stage.classList.toggle('shd-zoomed', st.z > 1.01);
    }
  }
  function zoomAt(cv, factor, cx, cy) {
    var st = stateOf(cv);
    var z2 = clamp(st.z * factor, 1, cfg.zoomMax);
    var r = cv.getBoundingClientRect();
    var px = cx - r.left, py = cy - r.top;
    var k = z2 / st.z;
    st.tx = px - (px - st.tx) * k;
    st.ty = py - (py - st.ty) * k;
    st.z = z2;
    if (st.z <= 1.001) { st.z = 1; st.tx = 0; st.ty = 0; }
    apply(cv);
  }

  function buildTools(stage) {
    if (!stage || stage.querySelector('.shd-tools')) return;
    /* Chỉ gắn thanh zoom canvas cho stage có canvas; stage SVG tự quản lý khung nhìn. */
    if (!stage.querySelector('canvas')) return;
    var bar = document.createElement('div');
    bar.className = 'shd-tools';
    bar.innerHTML =
      '<button type="button" data-a="out" aria-label="Thu nhỏ">−</button>' +
      '<span class="shd-zoom">100%</span>' +
      '<button type="button" data-a="in" aria-label="Phóng to">+</button>' +
      '<button type="button" data-a="pan" aria-label="Kéo để di chuyển" title="Kéo để di chuyển">✥</button>' +
      '<button type="button" data-a="el" aria-label="Hạt electron" title="Dòng electron">⚡</button>' +
      '<button type="button" data-a="ms" aria-label="Chế độ đo" title="Đo điện áp / dạng sóng">⌁</button>' +
      '<button type="button" data-a="fs" aria-label="Toàn màn hình" title="Toàn màn hình">⤢</button>';
    stage.appendChild(bar);

    var tip = document.createElement('div');
    tip.className = 'shd-tip';
    tip.setAttribute('aria-hidden', 'true');
    stage.appendChild(tip);

    bar.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b) return;
      var cv = stage.querySelector('canvas');
      var a = b.dataset.a;
      if (a === 'in' || a === 'out') {
        if (!cv) return;
        var r = cv.getBoundingClientRect();
        zoomAt(cv, a === 'in' ? 1.35 : 1 / 1.35, r.left + r.width / 2, r.top + r.height / 2);
      } else if (a === 'fs') {
        if (document.fullscreenElement === stage) document.exitFullscreen();
        else if (stage.requestFullscreen) stage.requestFullscreen();
      } else if (a === 'pan') {
        b.classList.toggle('on');
        stage.classList.toggle('shd-pan', b.classList.contains('on'));
      } else if (a === 'el') {
        cfg.electron = !cfg.electron;
        b.classList.toggle('on', cfg.electron);
      } else if (a === 'ms') {
        cfg.measure = !cfg.measure;
        b.classList.toggle('on', cfg.measure);
      }
    });
  }

  function stageOf(el) { return el.closest ? el.closest('.sim-stage') : null; }

  /* tạo thanh công cụ khi stage xuất hiện trong DOM */
  function scan() {
    document.querySelectorAll('.sim-stage').forEach(buildTools);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  else scan();
  if (window.MutationObserver) {
    var mo = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        for (var j = 0; j < recs[i].addedNodes.length; j++) {
          var n = recs[i].addedNodes[j];
          if (n.nodeType !== 1) continue;
          if (n.classList && n.classList.contains('sim-stage')) buildTools(n);
          else if (n.querySelectorAll) n.querySelectorAll('.sim-stage').forEach(buildTools);
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* wheel zoom */
  document.addEventListener('wheel', function (ev) {
    var cv = ev.target.closest && ev.target.closest('.sim-stage canvas');
    if (!cv) return;
    ev.preventDefault();
    zoomAt(cv, Math.exp(-ev.deltaY * 0.0015), ev.clientX, ev.clientY);
  }, { passive: false });

  /* pan bằng kéo (giữ Shift, chuột giữa, hoặc bật chế độ ✥) */
  var panning = null;
  document.addEventListener('pointerdown', function (ev) {
    var cv = ev.target.closest && ev.target.closest('.sim-stage canvas');
    if (!cv) return;
    var st = stateOf(cv);
    var stage = stageOf(cv);
    var panMode = stage && stage.classList.contains('shd-pan');
    if (!(ev.button === 1 || ev.shiftKey || panMode) || st.z <= 1.01) return;
    ev.preventDefault();
    ev.stopPropagation();
    panning = { cv: cv, x: ev.clientX, y: ev.clientY, tx: st.tx, ty: st.ty };
    cv.setPointerCapture && cv.setPointerCapture(ev.pointerId);
  }, true);

  document.addEventListener('pointermove', function (ev) {
    if (!panning) return;
    var st = stateOf(panning.cv);
    st.tx = panning.tx + (ev.clientX - panning.x);
    st.ty = panning.ty + (ev.clientY - panning.y);
    apply(panning.cv);
    ev.preventDefault();
  }, true);

  document.addEventListener('pointerup', function (ev) {
    if (!panning) return;
    panning = null;
    ev.preventDefault();
  }, true);

  /* double click reset */
  document.addEventListener('dblclick', function (ev) {
    var cv = ev.target.closest && ev.target.closest('.sim-stage canvas');
    if (!cv) return;
    var st = stateOf(cv);
    st.z = 1; st.tx = 0; st.ty = 0;
    apply(cv);
  });

  /* tooltip */
  var tipTimer = 0;
  document.addEventListener('pointermove', function (ev) {
    if (!cfg.tooltip) return;
    var cv = ev.target.closest && ev.target.closest('.sim-stage canvas');
    var stage = cv && stageOf(cv);
    if (!stage) return;
    var tip = stage.querySelector('.shd-tip');
    if (!tip) return;

    var hits = cv.__hdHits;
    var r = cv.getBoundingClientRect();
    var W = cv.width / (cv.getContext('2d').getTransform().a || 1);
    var H = cv.height / (cv.getContext('2d').getTransform().d || 1);
    var x = (ev.clientX - r.left) / r.width * W;
    var y = (ev.clientY - r.top) / r.height * H;

    var found = null;
    if (hits && hits.length) {
      for (var i = hits.length - 1; i >= 0; i--) {
        var t = hits[i];
        if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) { found = t; break; }
      }
    }
    if (!found) { tip.classList.remove('on'); return; }
    var html = '<b>' + found.t + '</b>' + (found.s ? '<span>' + found.s + '</span>' : '');
    if (tip.__html !== html) { tip.innerHTML = html; tip.__html = html; }
    tip.style.left = Math.min(r.width - 12, Math.max(8, ev.clientX - r.left + 12)) + 'px';
    tip.style.top = Math.max(8, ev.clientY - r.top - 34) + 'px';
    tip.classList.add('on');
  }, { passive: true });

  document.addEventListener('pointerleave', function (ev) {
    var stage = ev.target.closest && stageOf(ev.target);
    if (!stage) return;
    var tip = stage.querySelector('.shd-tip');
    if (tip) tip.classList.remove('on');
  }, true);

  /* fullscreen: đổi class để CSS phóng to canvas */
  document.addEventListener('fullscreenchange', function () {
    document.querySelectorAll('.sim-stage').forEach(function (s) {
      s.classList.toggle('shd-fs', document.fullscreenElement === s);
    });
  });

  /* giữ state khi bị re-render: không cần, canvas mới → zoom 100% */
})();
