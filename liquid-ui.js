/* ============================================================
   liquid-ui.js — phản hồi chuột "kính lỏng"
   ------------------------------------------------------------
   - Gợn sáng tại đúng điểm bấm (ripple) cho mục lục, tab, thẻ.
   - Lún nhẹ khi giữ chuột, nhấc nhẹ khi hover (CSS đảm nhiệm).
   - Vệt sáng chạy theo con trỏ trên thẻ chủ đề / đồ án.
   Không đổi href, không chặn click, không đụng logic mô phỏng.
   ============================================================ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  var RIPPLE_SELECTOR = [
    '#toc > a',
    '#labOverlay .ltab-btn',
    '#labOverlay .lab-nav-toggle',
    '.side-lab',
    '.side-adv',
    '#labOverlay .ls-item',
    '#labOverlay .li-toc-item',
    '#labOverlay .practice-row',
    '#labOverlay .project-card',
    '#labOverlay .practice-adv-cta',
    '#labOverlay .ls-group-head',
    '#labOverlay .ls-qbtn',
    '#labOverlay .lb-topic',
    '#labOverlay .adv-proj',
    '#labOverlay .sim-btn',
    '#labOverlay .sim-audio-toggle',
    '#labOverlay .sim-seg button'
  ].join(',');

  var GLOW_SELECTOR = [
    '#labOverlay .lb-topic',
    '#labOverlay .adv-proj',
    '#labOverlay .practice-row',
    '#labOverlay .project-card',
    '#labOverlay .practice-adv-cta'
  ].join(',');

  var pressed = null;

  function rippleAt(el, ev) {
    if (!el || reduce.matches) return;
    var r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;

    if (getComputedStyle(el).position === 'static') {
      el.style.position = 'relative';
    }

    var size = Math.max(r.width, r.height) * 1.9;
    var s = document.createElement('span');
    s.className = 'lg-ripple';
    s.setAttribute('aria-hidden', 'true');
    s.style.setProperty('--lg-x', (ev.clientX - r.left).toFixed(1) + 'px');
    s.style.setProperty('--lg-y', (ev.clientY - r.top).toFixed(1) + 'px');
    s.style.setProperty('--lg-size', Math.round(size) + 'px');
    /* bit-theme.css tắt animation toàn trang bằng !important;
       inline !important thắng mọi rule author-important. */
    s.style.setProperty('animation',
      'lgRipple .62s cubic-bezier(.16,1,.3,1) forwards', 'important');

    el.appendChild(s);

    var done = function () { if (s.parentNode) s.parentNode.removeChild(s); };
    s.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 900); /* lưới an toàn nếu animation bị tắt */
  }

  document.addEventListener('pointerdown', function (ev) {
    if (ev.button !== 0 || !ev.target.closest) return;
    var el = ev.target.closest(RIPPLE_SELECTOR);
    if (!el) return;

    if (pressed && pressed !== el) pressed.classList.remove('lg-pressed');
    pressed = el;
    el.classList.add('lg-pressed');
    rippleAt(el, ev);
  }, { passive: true });

  function release() {
    if (!pressed) return;
    pressed.classList.remove('lg-pressed');
    pressed = null;
  }
  document.addEventListener('pointerup', release, { passive: true });
  document.addEventListener('pointercancel', release, { passive: true });
  window.addEventListener('blur', release);

  /* Vệt sáng theo con trỏ — chỉ trên chuột thật, không chạy trên cảm ứng */
  var glowEl = null;
  var glowPending = false;
  var lastEv = null;

  function applyGlow() {
    glowPending = false;
    if (!glowEl || !lastEv) return;
    var r = glowEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var mx = Math.max(0, Math.min(1, (lastEv.clientX - r.left) / r.width)) * 100;
    var my = Math.max(0, Math.min(1, (lastEv.clientY - r.top) / r.height)) * 100;
    glowEl.style.setProperty('--lg-mx', mx.toFixed(2) + '%');
    glowEl.style.setProperty('--lg-my', my.toFixed(2) + '%');
  }

  document.addEventListener('pointermove', function (ev) {
    if (reduce.matches || !fine.matches || !ev.target.closest) return;
    var el = ev.target.closest(GLOW_SELECTOR);
    if (!el) {
      if (glowEl) {
        glowEl.style.removeProperty('--lg-mx');
        glowEl.style.removeProperty('--lg-my');
        glowEl = null;
      }
      return;
    }
    glowEl = el;
    lastEv = ev;
    if (!glowPending) {
      glowPending = true;
      if (window.requestAnimationFrame) window.requestAnimationFrame(applyGlow);
      else applyGlow();
    }
  }, { passive: true });

  document.addEventListener('pointerleave', function () {
    if (!glowEl) return;
    glowEl.style.removeProperty('--lg-mx');
    glowEl.style.removeProperty('--lg-my');
    glowEl = null;
  }, { passive: true });
})();
