/* ============================================================
   bit-nav-sync.js — Mục lục bên trái tự chạy theo phần đang xem
   Khi bạn lướt tới mục nào, mục lục bên trái sẽ tự cuộn tới đúng
   mục đó (mục đang active được đưa vào giữa khung nhìn).
   ============================================================ */
'use strict';

(function () {
  var toc = document.getElementById('toc');
  var side = document.querySelector('.sidebar');
  if (!toc || !side) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var queued = false;
  var lastTop = -1;

  function sync() {
    var link = toc.querySelector('a.active');
    if (!link) return;

    /* sidebar không cuộn được -> không cần làm gì */
    if (side.scrollHeight <= side.clientHeight + 4) return;

    var sBox = side.getBoundingClientRect();
    var lBox = link.getBoundingClientRect();
    var pad = 28;            /* chừa mép trên/dưới */
    var delta = 0;

    if (lBox.top < sBox.top + pad) {
      delta = lBox.top - (sBox.top + pad);              /* âm: cuộn lên */
    } else if (lBox.bottom > sBox.bottom - pad) {
      delta = lBox.bottom - (sBox.bottom - pad);        /* dương: cuộn xuống */
    }

    if (Math.abs(delta) < 6) return;

    var target = side.scrollTop + delta;
    target = Math.max(0, Math.min(target, side.scrollHeight - side.clientHeight));
    if (Math.abs(target - side.scrollTop) < 2) return;
    if (Math.abs(target - lastTop) < 2) return;
    lastTop = target;

    try {
      side.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
    } catch (e) {
      side.scrollTop = target;
    }
  }

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      sync();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', onScroll);

  /* bấm vào mục lục thì đưa mục đó vào giữa luôn */
  toc.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    setTimeout(function () {
      a.classList.add('active');
      lastTop = -1;
      sync();
    }, 60);
  });

  onScroll();
})();
