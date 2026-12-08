/**
 * server.js — máy chủ tĩnh + thu dữ liệu cho khoá ESP32
 * ------------------------------------------------------------------
 * Chạy:            node server.js
 * Đổi cổng:        set PORT=8080 && node server.js        (Windows CMD)
 *                  $env:PORT=8080; node server.js         (PowerShell)
 * Đổi khoá admin:  set ADMIN_KEY=mat-khau-rieng && node server.js
 *
 * Yêu cầu: Node.js 18 trở lên. Không cần `npm install`.
 *
 * Chức năng:
 *   GET  /                     -> index.html
 *   POST /api/do-am            -> ghi data/do-am.csv     (dữ liệu cảm biến)
 *   POST /api/survey           -> ghi data/khao-sat.csv  (câu trả lời khảo sát)
 *   GET  /admin?key=...        -> xem bảng tổng hợp (chỉ chủ trang)
 *   GET  /data/...?key=...     -> tải CSV (chỉ chủ trang)
 *
 * Nguyên tắc bảo mật:
 *   - Chỉ phục vụ index.html; không phục vụ src/, include/, server.js, .git...
 *     để tránh lộ WiFi trong include/secrets.h.
 *   - Dữ liệu CSV và trang /admin chỉ mở khi có đúng khoá.
 *   - Giới hạn kích thước body và số request mỗi phút để chống spam.
 */

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

// ------------------------------------------------------------------
// Cấu hình
// ------------------------------------------------------------------
const PORT = Number(process.env.PORT) || 3000;

// Khoá admin: ưu tiên biến môi trường. Nếu không đặt, sinh khoá ngẫu nhiên
// và in ra Terminal — an toàn hơn một khoá mặc định ai cũng biết.
const ADMIN_KEY = process.env.ADMIN_KEY || crypto.randomBytes(9).toString('base64url');
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, 'data');
const SENSOR_CSV = path.join(DATA_DIR, 'do-am.csv');
const SURVEY_CSV = path.join(DATA_DIR, 'khao-sat.csv');

const SENSOR_HEADER = 'thoi_gian,thiet_bi,do_am,raw,uptime_s,ip';
const SURVEY_HEADER = 'thoi_gian,ten,tuoi,la_qnu,nganh,khoa,quen_tuong,gop_y,nguon,ip';

const MAX_BODY = 16 * 1024;        // 16 KB cho mỗi request
const RATE_LIMIT = 40;             // tối đa 40 request ghi / phút / IP
const RATE_WINDOW = 60 * 1000;

// Chỉ những file này được phục vụ công khai.
const PUBLIC_FILES = new Set([
  '/index.html',
  '/robots.txt',
  '/sitemap.xml',
  '/avatar.jpg',
  '/og.jpg',
  '/esp32-pinout.jpg',
  '/esp32-pinout.svg',
  '/lexend-latin.woff2',
  '/bit-theme.css',
  '/bit-intro-live.css',
  '/bit-intro-live.js',
  '/bit-nav-sync.js',
  '/liquid-glass.css',
  '/liquid-glass.js',
  '/readability.css',
  '/toc-spy.js',
  '/workshop-visual.css',
  '/workshop-visual.js',
  '/glass-nav.css',
  '/glass-nav.js',
  '/liquid-ui.css',
  '/liquid-ui.js',
  '/text-contrast.css',
  '/sim-hd.css',
  '/sim-hd.js',
  '/sim-fire-house.js',
  '/sim-xe-can-bang.html',
  '/sim-tram-moi-truong.html',
  '/sim-xe-ne-vat-can.html',
  '/sim-iot-30-ngay.html',
  '/theme-unified.css',
  '/minimal-hc.css',
  '/lab-curriculum.js',
  '/manifest.webmanifest',
  '/sw.js',
  '/icon-192.png',
  '/icon-512.png',
  '/esp32-3d-viewer.js',
  '/esp32-devkit.glb'
]);

// Bản build của app SylvaHero (ThreeUI): /sylva/ + /landing-pages/.
// Xem sylva-hero/README.md — build lại bằng `npm run build` trong thư mục đó.
const SYLVA_DIR = path.join(ROOT, 'sylva-hero', 'dist');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.glb': 'model/gltf-binary'
};

fs.mkdirSync(DATA_DIR, { recursive: true });

// ------------------------------------------------------------------
// Ứng dụng SylvaHero: chỉ phục vụ đúng cây thư mục đã build
// ------------------------------------------------------------------
// /sylva/*           -> sylva-hero/dist/*        (bundle React + CSS)
// /landing-pages/*   -> sylva-hero/dist/landing-pages/*  (trang canonical)
// Trả về null nếu đường dẫn không thuộc hai nhánh trên.
function resolveSylvaFile(target) {
  if (target === '/sylva' || target === '/sylva/') {
    return path.join(SYLVA_DIR, 'index.html');
  }
  const routes = [
    ['/sylva/', SYLVA_DIR],
    ['/landing-pages/', path.join(SYLVA_DIR, 'landing-pages')]
  ];
  for (let i = 0; i < routes.length; i++) {
    const prefix = routes[i][0];
    const dir = routes[i][1];
    if (target.indexOf(prefix) !== 0) continue;
    let rel;
    try {
      rel = decodeURIComponent(target.slice(prefix.length));
    } catch (e) {
      return null;
    }
    if (!rel || rel.indexOf('..') !== -1 || rel.indexOf('\\') !== -1 || rel.indexOf('\0') !== -1) {
      return null;
    }
    return path.join(dir, rel);
  }
  return null;
}

// ------------------------------------------------------------------
// Tiện ích
// ------------------------------------------------------------------
function csvCell(value) {
  return '"' + String(value == null ? '' : value)
    .replace(/"/g, '""')
    .replace(/[\r\n]+/g, ' ')
    .slice(0, 600) + '"';
}

function appendCsv(file, header, cells) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, '\uFEFF' + header + '\r\n', 'utf8');
  }
  fs.appendFileSync(file, cells.map(csvCell).join(',') + '\r\n', 'utf8');
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function keyMatches(given) {
  if (!given) return false;
  const a = Buffer.from(String(given));
  const b = Buffer.from(ADMIN_KEY);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function clientIp(req) {
  // Khi chạy sau cloudflared/nginx, lấy IP thật từ header.
  const fwd = req.headers['cf-connecting-ip'] || req.headers['x-forwarded-for'];
  if (fwd) return String(fwd).split(',')[0].trim();
  return (req.socket && req.socket.remoteAddress) || '?';
}

// Giới hạn đơn giản: mỗi IP tối đa RATE_LIMIT request ghi mỗi phút.
const rateMap = new Map();
function rateOk(ip) {
  const now = Date.now();
  const item = rateMap.get(ip);
  if (!item || now > item.reset) {
    rateMap.set(ip, { count: 1, reset: now + RATE_WINDOW });
    return true;
  }
  item.count++;
  return item.count <= RATE_LIMIT;
}
setInterval(function () {
  const now = Date.now();
  for (const [ip, item] of rateMap) if (now > item.reset) rateMap.delete(ip);
}, 60 * 1000).unref();

function readBody(req) {
  return new Promise(function (resolve, reject) {
    let body = '';
    let done = false;
    req.setEncoding('utf8');
    req.on('data', function (chunk) {
      if (done) return;
      body += chunk;
      if (body.length > MAX_BODY) {
        done = true;
        req.pause();                 // ngừng nhận thêm, để vẫn gửi được 413
        reject(new Error('BODY_TOO_LARGE'));
      }
    });
    req.on('end', function () {
      if (!done) { done = true; resolve(body); }
    });
    req.on('error', function (err) {
      if (!done) { done = true; reject(err); }
    });
  });
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function sendText(res, status, text, type) {
  res.writeHead(status, {
    'Content-Type': type || 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(text),
    'Cache-Control': 'no-store'
  });
  res.end(text);
}

function asNumber(value, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return null;
  return Math.min(max, Math.max(min, n));
}

function asText(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

// ------------------------------------------------------------------
// Trang quản trị
// ------------------------------------------------------------------
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell); cell = '';
    } else if (ch === '\n') {
      row.push(cell); cell = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else if (ch !== '\r') {
      cell += ch;
    }
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    if (row.length > 1 || row[0] !== '') rows.push(row);
  }
  return rows;
}

function csvTable(file) {
  if (!fs.existsSync(file)) {
    return '<p class="empty">Chưa có dữ liệu.</p>';
  }
  const rows = parseCsv(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
  if (!rows.length) return '<p class="empty">File rỗng.</p>';

  const head = rows[0];
  const body = rows.slice(1);
  let html = '<div class="scroll"><table><thead><tr>';
  head.forEach(function (h) { html += '<th>' + escapeHtml(h) + '</th>'; });
  html += '</tr></thead><tbody>';
  body.slice().reverse().forEach(function (r) {
    html += '<tr>';
    head.forEach(function (_, i) { html += '<td>' + escapeHtml(r[i] || '') + '</td>'; });
    html += '</tr>';
  });
  html += '</tbody></table></div>';
  html += '<p class="muted">' + body.length + ' bản ghi · mới nhất ở trên</p>';
  return html;
}

function adminPage(key) {
  const q = 'key=' + encodeURIComponent(key);
  const surveyRows = fs.existsSync(SURVEY_CSV)
    ? parseCsv(fs.readFileSync(SURVEY_CSV, 'utf8').replace(/^\uFEFF/, '')).slice(1)
    : [];
  const qnu = surveyRows.filter(function (r) { return r[3] === 'yes'; }).length;
  const know = surveyRows.filter(function (r) { return r[6] === 'yes'; }).length;

  return '<!doctype html><html lang="vi"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex,nofollow">' +
    '<title>Quản trị · dữ liệu ESP32</title><style>' +
    ':root{--bg:#101d3a;--card:#182a52;--line:rgba(150,180,240,.25);--ink:#eef4ff;--ink3:#93a5c9;--mint:#5eead4}' +
    '*{box-sizing:border-box}body{margin:0;padding:26px 18px 60px;background:var(--bg);color:var(--ink);' +
    'font:15px/1.6 "Segoe UI",system-ui,sans-serif}' +
    'h1{font-size:1.3rem;margin:0 0 4px}h2{font-size:1rem;margin:28px 0 10px;color:var(--mint)}' +
    '.muted{color:var(--ink3);font-size:.82rem;margin:4px 0}' +
    '.cards{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}' +
    '.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 16px;min-width:130px}' +
    '.card b{display:block;font-size:1.4rem}.card span{font-size:.74rem;color:var(--ink3)}' +
    '.scroll{overflow:auto;max-height:60vh;border:1px solid var(--line);border-radius:12px;background:var(--card)}' +
    'table{border-collapse:collapse;width:100%;font-size:.8rem;min-width:640px}' +
    'th,td{padding:7px 10px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap}' +
    'th{position:sticky;top:0;background:#1d3160;font-size:.7rem;text-transform:uppercase;letter-spacing:.06em}' +
    'td:last-child{white-space:normal;min-width:180px}' +
    'a{color:#7dd3fc}.empty{color:var(--ink3);font-style:italic}' +
    '.bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0 0}' +
    '.btn{display:inline-block;padding:7px 13px;border-radius:8px;background:#243c70;color:#fff;text-decoration:none;' +
    'border:1px solid var(--line);font-size:.8rem}.btn:hover{background:#2f4d8c}' +
    '</style>' +
    '<h1>Dữ liệu khoá ESP32</h1>' +
    '<p class="muted">Trang riêng của chủ khoá học. Không chia sẻ đường dẫn này.</p>' +
    '<div class="cards">' +
    '<div class="card"><b>' + surveyRows.length + '</b><span>câu trả lời khảo sát</span></div>' +
    '<div class="card"><b>' + qnu + '</b><span>sinh viên QNU</span></div>' +
    '<div class="card"><b>' + know + '</b><span>người biết Tường</span></div>' +
    '</div>' +
    '<div class="bar"><a class="btn" href="/admin?' + q + '">↻ Tải lại</a>' +
    '<a class="btn" href="/data/khao-sat.csv?' + q + '">⬇ khao-sat.csv</a>' +
    '<a class="btn" href="/data/do-am.csv?' + q + '">⬇ do-am.csv</a></div>' +
    '<h2>Khảo sát</h2>' + csvTable(SURVEY_CSV) +
    '<h2>Dữ liệu cảm biến</h2>' + csvTable(SENSOR_CSV) +
    '</html>';
}

// ------------------------------------------------------------------
// Xử lý request
// ------------------------------------------------------------------
const ACCESS_LOG = path.join(os.tmpdir(), 'esp32-access.log');

const server = http.createServer(async function (req, res) {
  // Ghi nhật ký truy cập (giúp chẩn đoán khi điện thoại không vào được).
  try {
    const ip = (req.socket.remoteAddress || '-').replace(/^::ffff:/, '');
    fs.appendFileSync(ACCESS_LOG, new Date().toISOString() + '\t' + ip + '\t' + req.method + '\t' + req.url + '\n');
  } catch (e) { /* bỏ qua */ }

  let url;
  try {
    url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  } catch (e) {
    return sendJson(res, 400, { ok: false, error: 'URL không hợp lệ' });
  }

  const pathname = (function () {
    try { return decodeURIComponent(url.pathname); }
    catch (e) { return url.pathname; }
  })();

  // ---------- CORS chỉ cho API (trang tĩnh ở domain khác có thể gửi dữ liệu) ----------
  if (pathname.startsWith('/api/')) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Max-Age', '600');
  }

  // ---------- Header bảo mật cho mọi phản hồi ----------
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), payment=(), usb=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // ---------- nhận dữ liệu cảm biến ----------
  if (pathname === '/api/do-am') {
    if (req.method !== 'POST') {
      return sendJson(res, 405, { ok: false, error: 'Dùng POST' });
    }
    const ip = clientIp(req);
    if (!rateOk(ip)) {
      return sendJson(res, 429, { ok: false, error: 'Quá nhiều request, thử lại sau' });
    }
    try {
      const body = await readBody(req);
      const d = JSON.parse(body);
      const doAm = asNumber(d.do_am, 0, 100);
      const raw = asNumber(d.raw, 0, 4095);
      if (doAm === null) {
        return sendJson(res, 400, { ok: false, error: 'Thiếu hoặc sai trường do_am (0..100)' });
      }
      appendCsv(SENSOR_CSV, SENSOR_HEADER, [
        new Date().toISOString(),
        asText(d.thiet_bi, 40) || 'esp32',
        Math.round(doAm),
        raw === null ? '' : Math.round(raw),
        d.uptime == null ? '' : Math.round(Number(d.uptime) || 0),
        ip
      ]);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      const tooBig = err && err.message === 'BODY_TOO_LARGE';
      return sendJson(res, tooBig ? 413 : 400, {
        ok: false,
        error: tooBig ? 'Body quá lớn' : 'JSON không hợp lệ'
      });
    }
  }

  // ---------- nhận khảo sát ----------
  if (pathname === '/api/survey') {
    if (req.method !== 'POST') {
      return sendJson(res, 405, { ok: false, error: 'Dùng POST' });
    }
    const ip = clientIp(req);
    if (!rateOk(ip)) {
      return sendJson(res, 429, { ok: false, error: 'Quá nhiều request, thử lại sau' });
    }
    try {
      const body = await readBody(req);
      const d = JSON.parse(body);

      // Nhận cả hai kiểu tên trường để không phụ thuộc phiên bản trang.
      const ten = asText(d.ten, 60);
      const tuoi = asNumber(d.tuoi, 0, 120);
      const laQnu = asText(d.qnu || d.la_qnu, 12);
      const nganh = asText(d.nganh, 60);
      const khoa = asText(d.khoa, 20);
      const quen = asText(d.biet_tuong || d.quen_tuong, 12);
      const gopY = asText(d.gop_y, 300);
      const nguon = asText(d.nguon || d.thiet_bi, 40) || 'web-esp32';

      if (!ten && !gopY && !laQnu && !quen && tuoi === null && !nganh && !khoa) {
        return sendJson(res, 400, { ok: false, error: 'Không có nội dung để lưu' });
      }

      appendCsv(SURVEY_CSV, SURVEY_HEADER, [
        new Date().toISOString(),
        ten,
        tuoi === null ? '' : Math.round(tuoi),
        laQnu,
        nganh,
        khoa,
        quen,
        gopY,
        nguon,
        ip
      ]);
      return sendJson(res, 200, { ok: true });
    } catch (err) {
      const tooBig = err && err.message === 'BODY_TOO_LARGE';
      return sendJson(res, tooBig ? 413 : 400, {
        ok: false,
        error: tooBig ? 'Body quá lớn' : 'JSON không hợp lệ'
      });
    }
  }

  // ---------- trang quản trị ----------
  if (pathname === '/admin') {
    if (!rateOk(clientIp(req))) {
      return sendText(res, 429, '429 — Quá nhiều lần thử, chờ một phút.');
    }
    if (!keyMatches(url.searchParams.get('key'))) {
      return sendText(res, 403,
        '403 — Cần ?key=...\nMở: http://localhost:' + PORT + '/admin?key=YOUR_KEY');
    }
    return sendText(res, 200, adminPage(url.searchParams.get('key')), 'text/html; charset=utf-8');
  }

  // ---------- tải CSV (chỉ chủ trang) ----------
  if (pathname === '/data/do-am.csv' || pathname === '/data/khao-sat.csv') {
    if (!rateOk(clientIp(req))) {
      return sendText(res, 429, '429 — Quá nhiều lần thử, chờ một phút.');
    }
    if (!keyMatches(url.searchParams.get('key'))) {
      return sendText(res, 403, '403 — Cần ?key=...');
    }
    const file = pathname.endsWith('khao-sat.csv') ? SURVEY_CSV : SENSOR_CSV;
    if (!fs.existsSync(file)) return sendText(res, 404, 'Chưa có dữ liệu');
    const buf = fs.readFileSync(file);
    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Length': buf.length,
      'Content-Disposition': 'attachment; filename="' + path.basename(file) + '"',
      'Cache-Control': 'no-store'
    });
    return res.end(buf);
  }

  // ---------- API lạ ----------
  if (pathname.startsWith('/api/')) {
    return sendJson(res, 404, { ok: false, error: 'Không có API này' });
  }

  // ---------- file tĩnh: chỉ index.html ----------
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return sendText(res, 405, '405 — Method Not Allowed');
  }
  if (pathname === '/favicon.ico') {
    res.writeHead(204);
    return res.end();
  }
  const target = pathname === '/' ? '/index.html' : pathname;
  const sylvaFile = null;
  if (!sylvaFile && !PUBLIC_FILES.has(target)) {
    return sendText(res, 404, '404 — Không tìm thấy');
  }

  const file = path.join(ROOT, target);
  if (!file.startsWith(ROOT + path.sep)) {
    return sendText(res, 403, '403');
  }

  fs.readFile(file, function (err, buf) {
    if (err) return sendText(res, 404, '404 — Không tìm thấy index.html');
    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const headers = {
      'Content-Type': type,
      'Content-Length': buf.length,
      'Cache-Control': (ext === '.html' || ext === '.txt' || ext === '.xml')
        ? 'no-cache'
        : 'public, max-age=86400'
    };
    if (ext === '.html') {
      headers['Content-Security-Policy'] =
        "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'self'; " +
        "form-action 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; " +
        "script-src 'self' 'unsafe-inline'; connect-src 'self'; font-src 'self' data:; media-src 'self'";
    }
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : buf);
  });
});

// ------------------------------------------------------------------
// Khởi động
// ------------------------------------------------------------------
function lanAddresses() {
  const out = [];
  const nets = os.networkInterfaces();
  Object.keys(nets).forEach(function (name) {
    (nets[name] || []).forEach(function (net) {
      if (net.family === 'IPv4' && !net.internal) out.push(net.address);
    });
  });
  return out;
}

server.on('error', function (err) {
  if (err.code === 'EADDRINUSE') {
    console.error('\n  Cổng ' + PORT + ' đang được dùng. Đổi cổng:');
    console.error('    Windows PowerShell:  $env:PORT=3001; node server.js');
    console.error('    Windows CMD:         set PORT=3001 && node server.js\n');
  } else {
    console.error('  Lỗi server:', err.message);
  }
  process.exit(1);
});

server.listen(PORT, '0.0.0.0', function () {
  const lan = lanAddresses();
  console.log('\n  Khoá học ESP32 đang chạy');
  console.log('  --------------------------------------------------');
  console.log('  Máy này:      http://localhost:' + PORT);
  lan.forEach(function (ip) {
    console.log('  Điện thoại:   http://' + ip + ':' + PORT + '   (cùng WiFi)');
  });
  console.log('  Quản trị:     http://localhost:' + PORT + '/admin?key=' + ADMIN_KEY);
  console.log('  ESP32 gửi:    http://' + (lan[0] || 'IP_MAY_TINH') + ':' + PORT + '/api/do-am');
  console.log('  Dữ liệu:      ' + DATA_DIR);
  console.log('  --------------------------------------------------');
  console.log('  Ctrl + C để dừng.\n');
});

// ------------------------------------------------------------------
// Cổng 80 (tuỳ chọn)
// ------------------------------------------------------------------
// Mục đích: điện thoại chỉ cần gõ "http://192.168.1.166" là vào được,
// không phải nhớ ":3000". Cổng 80 là cổng mặc định của web nên trình
// duyệt tự hiểu. Nếu cổng 80 đang bận hoặc không có quyền mở, server
// vẫn chạy bình thường ở cổng PORT ở trên.
const requestHandler = server.listeners('request')[0];
const server80 = http.createServer(requestHandler);
server80.on('error', function (err) {
  if (err.code === 'EADDRINUSE') {
    console.log('  (Cổng 80 đang bận — bỏ qua, vẫn dùng cổng ' + PORT + ')');
  } else if (err.code === 'EACCES') {
    console.log('  (Không có quyền mở cổng 80 — bỏ qua, vẫn dùng cổng ' + PORT + ')');
  } else {
    console.log('  (Cổng 80 lỗi: ' + err.message + ' — bỏ qua)');
  }
});
server80.listen(80, '0.0.0.0', function () {
  lanAddresses().forEach(function (ip) {
    console.log('  Ngắn hơn:     http://' + ip + '        (cổng 80, không cần :3000)');
  });
});
