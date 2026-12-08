/* ============================================================
   glass-nav.js — viên kính trượt cho MỌI thanh .glass-tabs
   (thanh tab "Lộ trình 12 chặng" và mục lục A0–A11)
   ------------------------------------------------------------
   - Giữ nguyên href / thứ tự mục / logic điều hướng.
   - Desktop #toc: indicator trượt dọc; Mobile/adv-nav: indicator trượt ngang,
     tab đang chọn tự vào giữa.
   - role="tablist"/"tab", aria-selected, roving tabindex,
     phím mũi tên / Home / End.
   Nếu JS không chạy: CSS vẫn tô .is-active bằng nền cam nhạt.
   ============================================================ */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function initGlassTabs(container) {
    if (!container) return;
    var tabs = Array.prototype.slice.call(container.querySelectorAll('a'));
    if (!tabs.length) return;

    container.setAttribute('role', 'tablist');
    if (!container.hasAttribute('aria-label')) container.setAttribute('aria-label', 'Mục lục');
    tabs.forEach(function (a) {
      a.setAttribute('role', 'tab');
      if (!a.hasAttribute('aria-selected')) a.setAttribute('aria-selected', 'false');
    });

    var pill = null;
    var initialized = false;

    function ensurePill() {
      if (pill && pill.isConnected) return pill;
      pill = container.querySelector('.gn-pill');
      if (!pill) {
        pill = document.createElement('i');
        pill.className = 'gn-pill';
        pill.setAttribute('aria-hidden', 'true');
        container.insertBefore(pill, container.firstChild);
      }
      return pill;
    }

    function isHorizontal() {
      return getComputedStyle(container).flexDirection === 'row';
    }

    function activeTab() {
      return container.querySelector('a.active') ||
             container.querySelector('a.is-active') ||
             container.querySelector('a.on') ||
             container.querySelector('a[aria-selected="true"]');
    }

    function syncState(a) {
      tabs.forEach(function (t) {
        var on = t === a;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
      });
    }

    function place() {
      var a = activeTab();
      if (!a) { container.classList.remove('gn-has-pill'); return; }
      var p = ensurePill();
      var tr = container.getBoundingClientRect();
      var ar = a.getBoundingClientRect();
      if (!ar.width || !ar.height) {
        window.setTimeout(function () { place(); }, 120);
        return;
      }
      container.classList.add('gn-has-pill');
      var first = !initialized;
      if (first) container.classList.add('gn-no-anim');
      p.style.left = (ar.left - tr.left + container.scrollLeft).toFixed(2) + 'px';
      p.style.top  = (ar.top  - tr.top  + container.scrollTop).toFixed(2) + 'px';
      p.style.width  = ar.width.toFixed(2) + 'px';
      p.style.height = ar.height.toFixed(2) + 'px';
      if (first) {
        initialized = true;
        void p.offsetWidth;
        window.setTimeout(function () { container.classList.remove('gn-no-anim'); }, 60);
      }
    }

    function behavior() { return reduceMotion.matches ? 'auto' : 'smooth'; }

    function revealInView(a, center) {
      if (!a) return;
      if (isHorizontal()) {
        if (center && typeof a.scrollIntoView === 'function') {
          try { a.scrollIntoView({ inline: 'center', block: 'nearest', behavior: behavior() }); return; }
          catch (err) { /* fallback */ }
        }
        var pad = 12;
        var left = a.offsetLeft, right = left + a.offsetWidth;
        var viewLeft = container.scrollLeft, viewRight = viewLeft + container.clientWidth;
        if (left < viewLeft + pad) container.scrollTo({ left: Math.max(0, left - pad), behavior: behavior() });
        else if (right > viewRight - pad) container.scrollTo({ left: right - container.clientWidth + pad, behavior: behavior() });
        return;
      }
      var side = container.closest('.sidebar') || container.parentElement;
      if (!side) return;
      var sr = side.getBoundingClientRect(), ar = a.getBoundingClientRect(), padV = 18;
      if (center) {
        var target = side.scrollTop + (ar.top - sr.top) - (side.clientHeight - ar.height) / 2;
        side.scrollTo({ top: Math.max(0, target), behavior: behavior() });
      } else if (ar.top < sr.top + padV) {
        side.scrollTo({ top: side.scrollTop + (ar.top - sr.top) - padV, behavior: behavior() });
      } else if (ar.bottom > sr.bottom - padV) {
        side.scrollTo({ top: side.scrollTop + (ar.bottom - sr.bottom) + padV, behavior: behavior() });
      }
    }

    function setActive(a, center) {
      if (!a) return;
      tabs.forEach(function (t) { t.classList.remove('active'); });
      a.classList.add('active');
      syncState(a);
      place();
      updateFades();
      if (center) revealInView(a, true);
    }

    function sync(reveal, center) {
      var a = activeTab();
      syncState(a);
      place();
      updateFades();
      if (reveal) revealInView(a, !!center);
    }

    function updateFades() {
      if (!isHorizontal()) { container.classList.remove('gn-fade-l', 'gn-fade-r'); return; }
      var max = container.scrollWidth - container.clientWidth;
      container.classList.toggle('gn-fade-l', container.scrollLeft > 2);
      container.classList.toggle('gn-fade-r', max > 2 && container.scrollLeft < max - 2);
    }

    if (window.MutationObserver) {
      var mo = new MutationObserver(function (records) {
        var changed = false;
        for (var i = 0; i < records.length; i++) {
          var el = records[i].target;
          if (!el || el.tagName !== 'A') continue;
          var was = records[i].oldValue && /\bactive\b/.test(records[i].oldValue);
          var now = el.classList.contains('active');
          if (was !== now) { changed = true; break; }
        }
        if (changed) sync(true, false);
      });
      tabs.forEach(function (a) {
        mo.observe(a, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
      });
    }

    container.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || !container.contains(a)) return;
      setActive(a, true);
    });

    container.addEventListener('keydown', function (e) {
      var key = e.key;
      var isArrow = key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowUp' || key === 'ArrowDown';
      var isHomeEnd = key === 'Home' || key === 'End';
      var isSpace = key === ' ' || key === 'Spacebar';
      if (!isArrow && !isHomeEnd && !isSpace) return;
      var current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      if (isSpace) { e.preventDefault(); tabs[current].click(); return; }
      var next = current;
      if (key === 'ArrowLeft' || key === 'ArrowUp') next = (current - 1 + tabs.length) % tabs.length;
      else if (key === 'ArrowRight' || key === 'ArrowDown') next = (current + 1) % tabs.length;
      else if (key === 'Home') next = 0;
      else if (key === 'End') next = tabs.length - 1;
      e.preventDefault();
      tabs[next].focus();
      setActive(tabs[next], true);
      tabs[next].click();
    });

    container.addEventListener('scroll', updateFades, { passive: true });

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { sync(false, false); });
      ro.observe(container);
    }
    if (window.IntersectionObserver) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) sync(false, false); });
      }, { threshold: 0.1 });
      io.observe(container);
    }
    window.addEventListener('resize', function () { sync(false, false); });
    window.addEventListener('orientationchange', function () { sync(false, false); });

    if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
      document.fonts.ready.then(function () { sync(false, false); });
    }

    if (!activeTab()) tabs[0].classList.add('active');
    sync(false, false);
    window.setTimeout(function () { sync(false, false); }, 150);
    window.setTimeout(function () { sync(false, false); }, 600);
    document.addEventListener('visibilitychange', function () { sync(false, false); });
    window.addEventListener('load', function () { sync(false, false); });

    if (location.hash && container === document.getElementById('toc')) {
      window.setTimeout(function () { revealInView(activeTab(), true); }, 260);
    }
  }

  document.querySelectorAll('.glass-tabs').forEach(initGlassTabs);
})();
