/* ============================================================
   bit-intro-live.js — Intro "Đánh thức Bít" (bản rút gọn)
   Luồng: robot tỉnh dậy → in "Chào bạn! Mình là Bít" →
          click chuột / Esc → vào thẳng trang chính.
   ============================================================ */
'use strict';

(function () {
  var KEY = 'bit_intro_done';

  /* Toàn bộ chữ hiển thị nằm ở đây — sửa lời chào ở đâu? */
  var NOI_DUNG = {
    ten: 'Bít',
    chao: 'Chào bạn! Mình là Bít.',
    nut: 'Vào trang chính',
    goiY: 'Nhấn chuột, Enter hoặc Esc để vào trang chính'
  };

  var overlay = null, btn = null, textEl = null, caretEl = null,
      replay = null, typing = null, alive = false;

  function $(sel) { return document.querySelector(sel); }

  /* Gõ chữ từng ký tự (không dùng thư viện ngoài) */
  function typeText(el, txt, done) {
    var i = 0;
    el.textContent = '';
    caretEl.classList.add('is-on');
    clearInterval(typing);
    typing = setInterval(function () {
      if (!alive) { clearInterval(typing); return; }
      i++;
      el.textContent = txt.slice(0, i);
      if (i >= txt.length) {
        clearInterval(typing);
        caretEl.classList.remove('is-on');
        if (done) done();
      }
    }, 26);
  }

  function lockScroll(on) {
    if (on) {
      document.documentElement.classList.add('bi-lock');
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.classList.remove('bi-lock');
      document.body.style.overflow = '';
    }
  }

  function seen() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }
  function markSeen() {
    try { localStorage.setItem(KEY, '1'); } catch (e) {}
  }

  /* ---- mở intro ---- */
  function open() {
    if (!overlay) return;
    alive = true;
    overlay.classList.remove('is-out');
    overlay.classList.add('is-show');
    overlay.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    if (replay) replay.hidden = true;

    /* robot tỉnh dậy sau một nhịp ngắn */
    setTimeout(function () {
      if (!alive) return;
      overlay.classList.add('is-awake');
    }, 320);

    /* rồi mới in lời chào */
    setTimeout(function () {
      if (!alive) return;
      typeText(textEl, NOI_DUNG.chao);
    }, 900);

    if (btn) btn.focus({ preventScroll: true });
  }

  /* ---- đóng intro → vào trang chính ---- */
  function close() {
    if (!overlay || !alive) return;
    alive = false;
    clearInterval(typing);
    overlay.classList.remove('is-awake');
    overlay.classList.add('is-out');
    overlay.setAttribute('aria-hidden', 'true');
    lockScroll(false);
    markSeen();
    if (replay) replay.hidden = false;

    /* về đầu trang chính (làm 2 lần để chặn trình duyệt khôi phục vị trí cuộn) */
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
    catch (e) { window.scrollTo(0, 0); }
    setTimeout(function () {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
      catch (e) { window.scrollTo(0, 0); }
    }, 80);
  }

  function buildDust() {
    var host = $('#bi-dust');
    if (!host) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 16; i++) {
      var dot = document.createElement('i');
      var s = 2 + Math.random() * 4;
      dot.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
      dot.style.setProperty('--y', (35 + Math.random() * 60).toFixed(1) + '%');
      dot.style.setProperty('--s', s.toFixed(1) + 'px');
      dot.style.setProperty('--d', (9 + Math.random() * 9).toFixed(1) + 's');
      dot.style.setProperty('--delay', (-Math.random() * 14).toFixed(1) + 's');
      frag.appendChild(dot);
    }
    host.appendChild(frag);
  }

  function boot() {
    overlay = $('#bitIntro');
    if (!overlay) return;

    btn = $('#biBtn');
    textEl = $('#biText');
    caretEl = $('#biCaret');
    replay = $('#biReplay');

    /* chữ lấy từ NOI_DUNG */
    var nameEl = $('#biName');
    if (nameEl) nameEl.textContent = NOI_DUNG.ten;
    if (btn) btn.textContent = NOI_DUNG.nut;
    var hint = $('#biHint');
    if (hint) hint.textContent = NOI_DUNG.goiY;

    buildDust();

    /* click bất kỳ đâu trong overlay → vào trang chính */
    overlay.addEventListener('click', function (e) {
      if (e.target.closest('a,button[data-no-go]')) return;
      close();
    });
    if (btn) {
      btn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    }

    document.addEventListener('keydown', function (e) {
      if (!alive) return;
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        close();
      }
    });

    if (replay) {
      replay.addEventListener('click', function () {
        replay.hidden = true;
        open();
      });
    }

    if (seen()) {
      /* đã xem rồi: chỉ hiện nút xem lại */
      if (replay) replay.hidden = false;
    } else {
      open();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
