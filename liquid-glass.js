/* ============================================================
   liquid-glass.js — lớp kính lỏng cho điều hướng (KHÔNG đụng logic cũ)
   - Tự gắn class lg-glass cho các phần tử điều hướng (kể cả do JS tạo)
   - Tạo bản đồ dịch chuyển bằng CANVAS theo kích thước THẬT từng phần tử
   - FeDisplacementMap + tách kênh R/G/B ở mép
   - Fallback blur nếu trình duyệt không hỗ trợ backdrop-filter: url()
   ============================================================ */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var root = document.documentElement;
  var svg = document.getElementById('lg-glass-svg');
  var supportsUrlFilter = !!(window.CSS && CSS.supports && CSS.supports('backdrop-filter', 'url(#lg-distortion)'));
  var reduceTransparency = !!(window.matchMedia && matchMedia('(prefers-reduced-transparency: reduce)').matches);
  var filters = [];
  var counter = 0;
  var queued = false;

  /* Chỉ các phần tử điều hướng — KHÔNG đụng intro, nội dung bài, chip, thẻ bài */
  var TARGETS = [
    { sel: '.topbar',      pill: false, sticky: true  },
    { sel: '.sidebar',     pill: false, sticky: false },
    { sel: '.lab-top-tabs', pill: true,  sticky: false },
    { sel: '.adv-top',     pill: false, sticky: true  },
    { sel: '.adv-nav',     pill: true,  sticky: true  },
    { sel: '.lb-crumb-bar', pill: false, sticky: false },
    { sel: '.lb-pager',    pill: false, sticky: false }
  ];

  function cssVar(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue(name);
    return parseInt(v, 10) || fallback;
  }

  /* Bản đồ dịch chuyển: giữa = 128,128,128 (trong veo), chỉ mép cong */
  function makeDisplacementMap(el, isMobile) {
    var box = el.getBoundingClientRect();
    var w = Math.max(32, Math.min(600, Math.round(box.width)));
    var h = Math.max(24, Math.min(240, Math.round(box.height)));
    var canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    var ctx = canvas.getContext('2d');
    var img = ctx.createImageData(w, h);
    var data = img.data;
    var edge = Math.min(cssVar('--lg-edge-width', 14), Math.min(w, h) / 2);
    var strength = isMobile ? 80 : 110;

    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var dl = x, dr = w - 1 - x, dt = y, db = h - 1 - y;
        var near = Math.min(dl, dr, dt, db);
        var dx = 0, dy = 0;
        if (near < edge) {
          var f = 1 - near / edge;
          if (dl <= dr && dl <= dt && dl <= db) dx = -f;
          else if (dr <= dt && dr <= db) dx = f;
          else if (dt <= db) dy = -f;
          else dy = f;
        }
        var i = (y * w + x) * 4;
        data[i]     = 128 + Math.round(dx * strength);
        data[i + 1] = 128 + Math.round(dy * strength);
        data[i + 2] = 128;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL('image/png');
  }

  function node(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function buildFilter(el, isMobile) {
    if (!svg || !supportsUrlFilter || reduceTransparency) return null;

    var id = 'lg-distortion-' + (++counter);
    var f = node('filter', {
      id: id, x: '0', y: '0', width: '100%', height: '100%',
      filterUnits: 'objectBoundingBox', colorInterpolationFilters: 'sRGB'
    });

    f.appendChild(node('feImage', {
      href: makeDisplacementMap(el, isMobile),
      x: '0', y: '0', width: '100%', height: '100%',
      preserveAspectRatio: 'none', result: 'lgMap'
    }));

    var scale = cssVar('--lg-displace-scale', isMobile ? 30 : 60);
    var ab = isMobile ? 0 : cssVar('--lg-aberration', 4);

    if (ab) {
      ['R', 'G', 'B'].forEach(function (ch, idx) {
        var s = scale + (1 - idx) * ab;
        f.appendChild(node('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'lgMap', scale: String(s),
          xChannelSelector: 'R', yChannelSelector: 'G',
          result: 'lgChan' + ch
        }));
      });
      f.appendChild(node('feBlend', { in: 'lgChanR', in2: 'lgChanG', mode: 'screen', result: 'lgRG' }));
      f.appendChild(node('feBlend', { in: 'lgRG', in2: 'lgChanB', mode: 'screen', result: 'lgFinal' }));
    } else {
      f.appendChild(node('feDisplacementMap', {
        in: 'SourceGraphic', in2: 'lgMap', scale: String(scale),
        xChannelSelector: 'R', yChannelSelector: 'G', result: 'lgFinal'
      }));
    }

    svg.appendChild(f);
    return { el: el, filter: f, id: id };
  }

  function attach(el, cfg, isMobile) {
    if (!el || el.classList.contains('lg-glass')) return;
    el.classList.add('lg-glass');
    if (cfg.pill) el.classList.add('lg-pill');
    if (cfg.sticky) el.classList.add('lg-sticky');

    var made = buildFilter(el, isMobile);
    if (made) {
      filters.push(made);
      el.style.setProperty('--lg-filter', 'url(#' + made.id + ')');
    }
  }

  function scan() {
    var isMobile = window.innerWidth < 768;
    TARGETS.forEach(function (cfg) {
      var list = document.querySelectorAll(cfg.sel);
      for (var i = 0; i < list.length; i++) {
        /* Bỏ qua phần tử nằm trong intro (luật 2) */
        if (list[i].closest && list[i].closest('#bitIntro')) continue;
        attach(list[i], cfg, isMobile);
      }
    });
    /* Mục đang chọn */
    document.querySelectorAll('.ltab-btn.active, .adv-nav a.on, .adv-nav a.active').forEach(function (a) {
      a.classList.add('lg-selected');
    });
  }

  function rebuildFilters() {
    filters.forEach(function (x) { if (x.filter.parentNode) x.filter.parentNode.removeChild(x.filter); });
    filters.length = 0;
    document.querySelectorAll('.lg-glass').forEach(function (el) {
      el.style.removeProperty('--lg-filter');
      var made = buildFilter(el, window.innerWidth < 768);
      if (made) {
        filters.push(made);
        el.style.setProperty('--lg-filter', 'url(#' + made.id + ')');
      }
    });
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      var scrolled = window.scrollY > 40;
      document.querySelectorAll('.lg-sticky').forEach(function (el) {
        el.classList.toggle('lg-scrolled', scrolled);
      });
    });
  }

  function onResize() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      root.classList.toggle('lg-mobile', window.innerWidth < 768);
      rebuildFilters();
    });
  }

  if (!supportsUrlFilter || reduceTransparency) root.classList.add('lg-no-filter');
  root.classList.toggle('lg-mobile', window.innerWidth < 768);

  scan();
  onScroll();

  var observer = new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; scan(); });
  });
  observer.observe(document.body, { childList: true, subtree: true });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  /* Cho phép gỡ sạch listener nếu cần */
  window.lgDestroy = function () {
    observer.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    filters.forEach(function (x) { if (x.filter.parentNode) x.filter.parentNode.removeChild(x.filter); });
    filters.length = 0;
    document.querySelectorAll('.lg-glass').forEach(function (el) {
      el.classList.remove('lg-glass', 'lg-pill', 'lg-sticky', 'lg-selected', 'lg-scrolled');
      el.style.removeProperty('--lg-filter');
    });
    root.classList.remove('lg-mobile', 'lg-no-filter');
    delete window.lgDestroy;
  };
})();
