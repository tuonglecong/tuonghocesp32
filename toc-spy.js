(() => {
  /* ============================================================
     toc-spy.js — mục lục theo dõi vị trí đọc.
     Quy tắc chống rối:
       1. Chỉ đổi .active khi mục đang đọc thực sự đổi.
       2. CHỈ cuộn mục lục khi mục đó đã ra khỏi khung nhìn.
       3. Cuộn tức thời (scrollTop/scrollLeft), không animation.
       4. Tạm dừng tự cuộn khi người dùng đang rê/chạm vào mục lục.
     Desktop: rail dọc => cuộn .sidebar.
     Mobile:  rail ngang  => cuộn chính nav#toc.
     ============================================================ */
  const CFG = {
    sidebar: '.sidebar',
    toc: '#toc',
    link: '#toc a[href^="#"]',
    activeClass: 'active',
    offset: 96
  };
  const sidebar = document.querySelector(CFG.sidebar);
  const toc = document.querySelector(CFG.toc);
  if (!sidebar || !toc) return;
  const links = [...sidebar.querySelectorAll(CFG.link)];
  const items = links
    .map(a => ({ a, el: document.getElementById(decodeURIComponent(a.hash.slice(1))) }))
    .filter(x => x.el);
  if (!items.length) return;
  items.forEach(x => { x.el.style.scrollMarginTop = CFG.offset + 'px'; });

  let current = null;
  let locked = false;
  let ticking = false;
  let pauseUntil = 0;

  const ring = document.createElement('i');
  ring.className = 'toc-ring';
  ring.setAttribute('aria-hidden', 'true');
  toc.insertBefore(ring, toc.firstChild);
  toc.classList.add('has-toc-ring');

  function moveRing(a) {
    if (!a) return;
    ring.style.width = a.offsetWidth + 'px';
    ring.style.height = a.offsetHeight + 'px';
    ring.style.transform = 'translate3d(' + a.offsetLeft + 'px,' + a.offsetTop + 'px,0)';
    ring.style.opacity = '1';
  }

  const isHorizontal = () => toc.scrollWidth > toc.clientWidth + 4;

  function isVisible(a) {
    const ar = a.getBoundingClientRect();
    const pad = 14;
    if (isHorizontal()) {
      const tr = toc.getBoundingClientRect();
      return ar.left >= tr.left + pad && ar.right <= tr.right - pad;
    }
    const sr = sidebar.getBoundingClientRect();
    return ar.top >= sr.top + pad && ar.bottom <= sr.bottom - pad;
  }

  function reveal(a) {
    if (Date.now() < pauseUntil) return;
    if (isVisible(a)) return;
    const ar = a.getBoundingClientRect();
    const pad = 18;
    if (isHorizontal()) {
      const tr = toc.getBoundingClientRect();
      let delta = 0;
      if (ar.left < tr.left + pad) delta = ar.left - (tr.left + pad);
      else if (ar.right > tr.right - pad) delta = ar.right - (tr.right - pad);
      if (delta) toc.scrollLeft += delta;
      return;
    }
    const sr = sidebar.getBoundingClientRect();
    let delta = 0;
    if (ar.top < sr.top + pad) delta = ar.top - (sr.top + pad);
    else if (ar.bottom > sr.bottom - pad) delta = ar.bottom - (sr.bottom - pad);
    if (delta) sidebar.scrollTop += delta;
  }

  function setActive(item) {
    if (item === current) return;
    current = item;
    links.forEach(l => {
      l.classList.remove(CFG.activeClass);
      l.removeAttribute('aria-current');
    });
    item.a.classList.add(CFG.activeClass);
    item.a.setAttribute('aria-current', 'true');
    moveRing(item.a);
    reveal(item.a);
  }

  function update() {
    ticking = false;
    if (locked) return;
    let pick = items[0];
    for (const it of items) {
      if (it.el.getBoundingClientRect().top <= CFG.offset + 1) pick = it;
      else break;
    }
    const sc = document.scrollingElement || document.documentElement;
    if (sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 2) pick = items[items.length - 1];
    setActive(pick);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  const ac = new AbortController();
  window.addEventListener('scroll', onScroll, { passive: true, signal: ac.signal });
  window.addEventListener('resize', () => {
    onScroll();
    if (current) moveRing(current.a);
  }, { signal: ac.signal });

  /* Người dùng đang tự cuộn rail -> đừng giành quyền cuộn 1,5 giây */
  const pause = () => { pauseUntil = Date.now() + 1500; };
  sidebar.addEventListener('wheel', pause, { passive: true, signal: ac.signal });
  sidebar.addEventListener('touchstart', pause, { passive: true, signal: ac.signal });
  sidebar.addEventListener('pointerdown', pause, { passive: true, signal: ac.signal });
  toc.addEventListener('wheel', pause, { passive: true, signal: ac.signal });
  toc.addEventListener('touchstart', pause, { passive: true, signal: ac.signal });

  items.forEach(it => it.a.addEventListener('click', () => {
    locked = true;
    setActive(it);
    setTimeout(() => { locked = false; update(); }, 700);
  }, { signal: ac.signal }));

  window.rdTocSpyDestroy = () => ac.abort();
  update();
})();
