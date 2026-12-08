/* ============================================================
   C7 — HỆ BÁO CHÁY 2 TẦNG  (SVG 1200 x 720, vanilla JS)
   Một file mô phỏng độc lập, không thư viện, không request mạng.
   Bản nâng cấp: 4 phòng lớn, lửa mềm, khói dày, còi thật.
   ============================================================ */
(function () {
  'use strict';
  if (window.SIM_FIRE_HOUSE) return;

  /* Khung nhìn: nhà chiếm ~72% bề ngang, ESP32 ở bên phải. */
  var VIEW = { x: 0, y: 0, w: 1200, h: 720 };
  var VB_W = VIEW.w, VB_H = VIEW.h;
  var VB_CX = VIEW.x + VIEW.w / 2, VB_CY = VIEW.y + VIEW.h / 2;

  var SMOKE_MAX = 250, SMOKE_MAX_MOBILE = 120, SMOKE_MAX_REDUCED = 80;
  var FLAME_MAX = 300, FLAME_MAX_MOBILE = 160, FLAME_MAX_REDUCED = 100;
  var EMBER_MAX = 60, EMBER_MAX_MOBILE = 26, STEAM_MAX = 60;
  var FLAMES_PER_ROOM = 24, FLAMES_PER_ROOM_MOBILE = 14, FLAMES_PER_ROOM_REDUCED = 8;

  var GPIO = {
    sensor1: 34, sensor2: 35,
    buzzer1: 25, buzzer2: 26,
    led1: 32, led2: 33
  };

  /* 4 phòng lớn: tầng 2 ở trên, tầng 1 ở dưới. */
  var ROOMS = [
    { id: 'P2.1', key: 'P2_1', floor: 2, name: 'Phòng ngủ 1', x: 54,  y: 162, w: 366, h: 210, tint: '#f6ecdc', furniture: 'bed',   winSide: 'left' },
    { id: 'P2.2', key: 'P2_2', floor: 2, name: 'Phòng ngủ 2', x: 500, y: 162, w: 366, h: 210, tint: '#f3e8d8', furniture: 'bed2',  winSide: 'right' },
    { id: 'P1.1', key: 'P1_1', floor: 1, name: 'Phòng khách', x: 54,  y: 390, w: 366, h: 220, tint: '#f7eedf', furniture: 'living', winSide: 'left' },
    { id: 'P1.2', key: 'P1_2', floor: 1, name: 'Phòng ăn',    x: 500, y: 390, w: 366, h: 220, tint: '#f6ede0', furniture: 'dining', winSide: 'right' }
  ];
  ROOMS.forEach(function (r, i) {
    r.cx = r.x + r.w / 2;
    r.cy = r.y + r.h / 2;
    r.win = r.winSide === 'left'
      ? { x: r.x + 34, y: r.y + 30, w: 116, h: 64 }
      : { x: r.x + r.w - 150, y: r.y + 30, w: 116, h: 64 };
    r.fire = 0; r.smoke = 0; r.state = 'SAFE';
    r.spawnAcc = 0; r.flameAcc = 0; r.flameCount = 0;
    r.smokeAcc = 0; r.emberAcc = 0; r.steamAcc = 0;
    r.spreadT = 0; r.heatT = 0; r.heatDone = false; r.igniteT = 0;
    r.phase = i * 1.37;
    r.spotX = r.x + r.w * (0.40 + 0.22 * ((i * 0.41 + 0.23) % 1));
    r.spotY = r.y + r.h - 34;
  });

  var FLOOR = {
    1: {
      top: 390, bottom: 610, ceil: 390,
      sensor: { x: 460, y: 432 }, alarm: { x: 690, y: 445 },
      stair: { x: 460, top: 390, bottom: 610 }
    },
    2: {
      top: 162, bottom: 372, ceil: 162,
      sensor: { x: 460, y: 204 }, alarm: { x: 690, y: 217 },
      stair: { x: 460, top: 162, bottom: 372 }
    }
  };

  var STYLE_ID = 'fh-c7-style';
  var STYLE = `
  .fh-sim{--fh-ink:#1f1812;--fh-line:rgba(74,52,32,.2);--fh-panel:#fff8ee;--fh-red:#c62828;--fh-orange:#e07b2f;--fh-dark:#0d1a2b}
  .fh-sim.lb-sim{display:flex!important;flex-direction:column!important;gap:12px!important;
    width:100%!important;max-width:1400px!important;margin:0 auto!important;padding:0!important;align-items:stretch!important}
  .fh-stage{position:relative!important;display:block!important;width:100%!important;
    height:min(90vh,720px)!important;min-height:420px!important;max-height:720px!important;padding:0!important;
    border:1px solid rgba(34,54,72,.45)!important;border-radius:16px!important;overflow:hidden!important;
    background:linear-gradient(180deg,#b9e3f8,#e7f6ff 62%,#f5fbef)!important;
    box-shadow:0 18px 44px rgba(40,28,14,.2),0 1px 0 rgba(255,255,255,.65) inset!important}
  .fh-canvasbox{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;
    min-height:0!important;aspect-ratio:auto!important;display:block!important;overflow:hidden!important;
    background:linear-gradient(180deg,#b9e3f8,#e7f6ff 62%,#f5fbef)!important;touch-action:none;cursor:grab}
  .fh-canvasbox:active{cursor:grabbing}
  .fh-canvasbox.fh-shake{animation:fhShake .3s cubic-bezier(.36,.07,.19,.97) 1}
  .fh-viewport{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;outline:none}
  .fh-viewport svg{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;
    min-width:0!important;max-height:none!important;user-select:none;-webkit-user-select:none}
  .fh-viewport svg[data-fh-svg]{z-index:1;pointer-events:none}
  .fh-viewport svg[data-fh-overlay]{z-index:3;pointer-events:none}
  .fh-viewport svg[data-fh-overlay] [data-room],.fh-viewport svg[data-fh-overlay] [data-device]{pointer-events:all}
  .fh-viewport:focus-visible{outline:3px solid #f0a15a;outline-offset:-3px}
  .fh-fx{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:2!important;
    pointer-events:none!important;display:block!important}
  .fh-toolbar{position:absolute;right:12px;top:12px;display:flex;align-items:center;gap:5px;padding:6px;
    border-radius:11px;background:rgba(9,22,38,.82);border:1px solid rgba(190,215,255,.25);
    box-shadow:0 6px 18px rgba(5,15,30,.28);backdrop-filter:blur(8px);z-index:24}
  .fh-tool{display:grid;place-items:center;min-width:42px;min-height:42px;padding:0 7px;border:0;border-radius:8px;
    background:rgba(255,255,255,.08);color:#f2f7ff;font:800 18px/1 ui-monospace,Consolas,monospace;cursor:pointer}
  .fh-tool:hover{background:rgba(255,255,255,.18)}
  .fh-tool:focus-visible{outline:2px solid #f0a15a;outline-offset:2px}
  .fh-zoom{min-width:54px;text-align:center;color:#cfe6ff;font:700 12px/1 ui-monospace,Consolas,monospace}
  .fh-banner{position:absolute;left:calc(50% - 108px);top:12px;transform:translateX(-50%);z-index:23;
    display:flex;align-items:center;justify-content:center;gap:8px;max-width:calc(100% - 260px);
    padding:12px 26px;border-radius:14px;border:2px solid #fecaca;
    background:linear-gradient(180deg,#dc2626,#8f1111);color:#fff;
    font:900 clamp(28px,2.8vw,40px)/1.12 "Segoe UI",system-ui,sans-serif;letter-spacing:.03em;text-align:center;
    text-shadow:0 2px 0 rgba(80,0,0,.4);white-space:nowrap;
    box-shadow:0 12px 36px rgba(120,10,10,.55),0 1px 0 rgba(255,255,255,.28) inset;
    animation:fhBannerPulse .56s steps(2,end) infinite}
  .fh-banner[hidden]{display:none!important}
  .fh-banner i{font-style:normal;font-size:1.1em;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}
  .fh-scene-chips{position:absolute!important;left:12px!important;bottom:12px!important;z-index:20!important;
    display:flex!important;flex-direction:column!important;gap:7px!important;pointer-events:none!important}
  .fh-fchip{display:inline-flex!important;align-items:center!important;gap:7px!important;padding:8px 12px!important;border-radius:9px!important;
    font:900 13px/1.15 "Segoe UI",system-ui,sans-serif!important;letter-spacing:.02em!important;
    background:#e8f7ee!important;color:#0f5132!important;border:1px solid #4ade80!important;
    box-shadow:0 6px 16px rgba(0,0,0,.22),0 1px 0 rgba(255,255,255,.7) inset!important}
  .fh-fchip b{font-weight:900!important}
  .fh-fchip.warn{background:#fef3c7!important;color:#713f12!important;border-color:#f59e0b!important}
  .fh-fchip.bad{background:#991b1b!important;color:#fff!important;border-color:#fecaca!important;
    animation:fhChip .55s steps(2,end) infinite!important;box-shadow:0 0 0 2px rgba(255,255,255,.3) inset,0 8px 22px rgba(120,10,10,.5)!important}
  .fh-tip{position:absolute;z-index:30;max-width:260px;padding:6px 9px;border-radius:8px;pointer-events:none;
    background:rgba(8,18,32,.94);color:#fff;font:600 11.5px/1.45 "Segoe UI",system-ui,sans-serif;
    box-shadow:0 6px 16px rgba(0,0,0,.3);transform:translate(10px,12px)}
  .fh-tip[hidden]{display:none}
  .fh-tip b{color:#ffd08a}
  .fh-serial-fold{flex:0 0 auto!important;width:100%!important;border:1px solid rgba(120,170,220,.25)!important;border-radius:12px!important;
    background:#0b1724!important;overflow:hidden!important}
  .fh-serial-fold>summary{list-style:none!important;cursor:pointer!important;display:flex!important;align-items:center!important;gap:9px!important;
    min-height:40px!important;padding:8px 13px!important;font:800 11px/1.3 ui-monospace,Consolas,monospace!important;color:#9cc6e8!important;
    background:#0b1724!important;border-bottom:1px solid rgba(120,170,220,.14)!important}
  .fh-serial-fold>summary::-webkit-details-marker{display:none!important}
  .fh-serial-fold>summary::before{content:"▸";color:#7dd3fc!important;font-size:14px}
  .fh-serial-fold[open]>summary::before{content:"▾"}
  .fh-live{display:inline-flex;align-items:center;gap:5px;color:#6ee7b7!important;margin-left:auto}
  .fh-live::before{content:"";width:6px;height:6px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399}
  .fh-serial{height:168px!important;display:flex!important;flex-direction:column!important;background:#08111d!important;border:0!important;overflow:hidden!important}
  .fh-serial-h{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px!important;padding:6px 10px!important;
    border-bottom:1px solid rgba(120,170,220,.14)!important;color:#8eb7dc!important;font:800 9px/1.3 ui-monospace,Consolas,monospace!important;letter-spacing:.08em}
  .fh-serial-body{flex:1;overflow:auto;padding:6px 10px 9px;font:500 11.5px/1.6 ui-monospace,Consolas,monospace;color:#c7d9ea;scrollbar-width:thin}
  .fh-serial-body div{white-space:pre-wrap;word-break:break-word}
  .fh-serial-body .t{color:#6f93b5}
  .fh-serial-body .hot{color:#ff9d8f}
  .fh-serial-body .ok{color:#7ee2b8}
  .fh-serial-body .warn{color:#ffd08a}
  .fh-side{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px 18px!important;
    width:100%!important;max-height:none!important;overflow:visible!important;padding:16px!important;
    border-radius:16px!important;background:linear-gradient(160deg,rgba(255,250,242,.96),rgba(247,236,220,.94))!important;
    border:1px solid rgba(120,80,40,.22)!important;box-shadow:0 10px 26px rgba(70,45,20,.12)!important}
  .fh-side .sim-h{grid-column:1/-1!important;margin:0!important;padding:0 0 10px!important;border-bottom:1px solid rgba(120,80,40,.18)!important;
    font:800 18px/1.4 "Segoe UI",system-ui,sans-serif!important;color:#b45f1d!important;text-transform:none!important;letter-spacing:0!important}
  .fh-ctl{margin:0!important;min-width:0!important}
  .fh-ctl-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 7px;
    font:600 14px/1.4 "Segoe UI",system-ui,sans-serif;color:#3b2512!important}
  .fh-ctl-head output{font:800 16px/1 ui-monospace,Consolas,monospace;color:#c46a22!important}
  .fh-ctl-head small{font:600 10.5px/1.3 "Segoe UI",system-ui,sans-serif;color:#7a6754!important}
  .fh-sim .sim-seg button{min-height:34px}
  .fh-sim .fh-ctl input[type=range]{width:100%;accent-color:#c46a22}
  .fh-btn-grid{grid-column:1/-1!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important;margin:0!important}
  .fh-act{min-height:46px!important;padding:7px 8px;border-radius:11px!important;border:1px solid rgba(120,78,40,.24)!important;
    background:linear-gradient(180deg,#fffaf2,#f6e8d6)!important;color:#5a3a1d!important;font:800 13px/1.2 "Segoe UI",system-ui,sans-serif!important;
    cursor:pointer;box-shadow:0 1px 0 #fff inset,0 2px 5px rgba(80,50,20,.08);transition:.14s}
  .fh-act:hover{border-color:#d09055!important;background:linear-gradient(180deg,#fff,#f3dfc7)!important}
  .fh-act:focus-visible{outline:2px solid #c46a22;outline-offset:2px}
  .fh-act[aria-pressed=true]{background:linear-gradient(180deg,#ffe4cf,#ffd0ae)!important;border-color:#d9772e!important;color:#7c2d05!important;
    box-shadow:0 0 0 2px rgba(217,119,46,.16) inset}
  .fh-act.danger{background:linear-gradient(180deg,#fff1ee,#ffd9d2)!important;border-color:#e3a49a!important;color:#9b1c14!important}
  .fh-audio-wrap{display:flex!important;align-items:center!important;gap:9px!important;grid-column:1/-1!important}
  .fh-audio-hint{font:800 12px/1.3 "Segoe UI",system-ui,sans-serif;color:#9a3412!important;background:#ffedd5!important;border:1px solid #fdba74!important;
    border-radius:999px;padding:6px 11px;animation:fhChip 1.2s steps(2,end) infinite}
  .fh-audio-hint[hidden]{display:none!important}
  .fh-gpio{grid-column:1/-1!important;display:flex!important;flex-wrap:wrap!important;gap:7px 17px!important;
    padding:10px 12px!important;border-radius:10px!important;border:1px solid rgba(120,80,40,.2)!important;
    background:rgba(255,255,255,.6)!important;font:700 11px/1.5 ui-monospace,Consolas,monospace!important;color:#5f4a35!important}
  .fh-gpio span{display:inline-flex;align-items:center;gap:6px}
  .fh-gpio i{width:18px;height:3px;border-radius:2px;background:#f0b429;display:inline-block}
  .fh-gpio i.red{background:#d64545}.fh-gpio i.black{background:#141414}.fh-gpio i.green{background:#2f9e62}
  .fh-fold{grid-column:1/-1!important;border:1px solid rgba(120,80,40,.2)!important;border-radius:12px!important;
    background:rgba(255,255,255,.55)!important;overflow:hidden!important}
  .fh-fold>summary{list-style:none!important;cursor:pointer!important;display:flex!important;align-items:center!important;gap:9px!important;
    min-height:44px!important;padding:9px 13px!important;font:800 12px/1.3 "Segoe UI",system-ui,sans-serif!important;color:#5b3a1d!important;
    background:rgba(255,250,242,.78)!important;border-bottom:1px solid transparent!important}
  .fh-fold[open]>summary{border-bottom-color:rgba(120,80,40,.16)!important}
  .fh-fold>summary::-webkit-details-marker{display:none!important}
  .fh-fold>summary::before{content:"▸";font-size:14px;color:#c46a22}
  .fh-fold[open]>summary::before{content:"▾"}
  .fh-fold-body{padding:11px 13px 13px!important}
  .fh-status-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
  .fh-fl{border:1px solid rgba(120,80,40,.2);border-radius:11px;padding:8px 9px;margin:0;background:rgba(255,255,255,.55)}
  .fh-fl-h{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px}
  .fh-fl-h b{font:800 11px/1 "Segoe UI",system-ui,sans-serif;letter-spacing:.08em;color:#5b3a1d}
  .fh-chip{padding:3px 7px;border-radius:999px;font:800 9.5px/1 "Segoe UI",system-ui,sans-serif;color:#146c43;background:#d9f5e7;border:1px solid #9fdcbe}
  .fh-chip.warn{color:#8a4b05;background:#ffedc8;border-color:#efc77c}
  .fh-chip.bad{color:#8f1111;background:#ffd9d3;border-color:#f3a79d;animation:fhChip .8s steps(2,end) infinite}
  .fh-adc{display:flex;align-items:baseline;justify-content:space-between;gap:6px;font:600 11px/1.3 "Segoe UI",system-ui,sans-serif;color:#6b5540}
  .fh-adc b{font:800 15px/1 ui-monospace,Consolas,monospace;color:#2b1d10}
  .fh-bar{position:relative;height:12px;border-radius:7px;margin:5px 0 6px;overflow:hidden;
    background:linear-gradient(90deg,#dff3e8,#f8e7be 55%,#f3b9ad);border:1px solid rgba(90,60,30,.18)}
  .fh-bar i{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#28a06b,#e0a52c 62%,#d43c2f);
    border-radius:7px;transition:width .12s linear}
  .fh-bar s{position:absolute;top:-2px;bottom:-2px;width:2px;background:#5a220f;box-shadow:0 0 0 1px #fff;transform:translateX(-1px)}
  .fh-io{display:flex;flex-wrap:wrap;gap:5px 9px;font:700 9.5px/1.4 ui-monospace,Consolas,monospace;color:#6e5943}
  .fh-io b{color:#8a2b1b}
  .fh-io b.off{color:#8a7a66}
  .fh-legend{display:flex;flex-wrap:wrap;gap:4px 9px;padding:7px 8px;border-radius:9px;background:rgba(255,255,255,.45);
    border:1px solid rgba(120,80,40,.16);font:700 9.5px/1.45 "Segoe UI",system-ui,sans-serif;color:#5f4a35;margin-top:4px}
  .fh-states{grid-column:1/-1!important;margin-top:0!important;font:700 9px/1.5 ui-monospace,Consolas,monospace;color:#6b5540}
  .fh-hint{margin:0!important;grid-column:1/-1!important;font:500 11.5px/1.5 "Segoe UI",system-ui,sans-serif;color:#7a6754!important}
  .fh-sim.fh-fallback{position:fixed!important;inset:0;z-index:2147483000;width:100vw!important;height:100vh!important;max-height:none!important;
    max-width:none!important;padding:10px!important;background:#f7f2ea!important;border-radius:0;overflow:auto!important}
  body.fh-fs-lock{overflow:hidden}
  .fh-sim:fullscreen{width:100vw!important;height:100vh!important;max-height:none!important;max-width:none!important;
    padding:10px!important;background:#f7f2ea!important;border-radius:0;overflow:auto!important}
  .fh-sim:fullscreen .fh-stage,.fh-sim.fh-fallback .fh-stage{height:calc(100vh - 220px)!important;min-height:320px!important;max-height:none!important}
  .fh-sim:fullscreen .fh-side,.fh-sim.fh-fallback .fh-side{max-height:none!important}
  .fh-scene-label{font-family:"Segoe UI",system-ui,sans-serif;font-weight:800;pointer-events:none}
  .fh-floor-vignette{pointer-events:none;opacity:0}
  .fh-ring{transform-box:fill-box;transform-origin:center;animation:fhRing .55s linear infinite}
  .fh-ring.r2{animation-delay:.1375s}.fh-ring.r3{animation-delay:.275s}.fh-ring.r4{animation-delay:.4125s}
  .fh-beacon-flash{animation:fhBeaconFlash .25s steps(1,end) infinite}
  .fh-sensor-blink{animation:fhBlink 1.1s steps(1,end) infinite}
  @keyframes fhShake{10%,90%{transform:translate(-1px,0)}20%,80%{transform:translate(2px,0)}30%,50%,70%{transform:translate(-2px,0)}40%,60%{transform:translate(2px,0)}}
  @keyframes fhBannerPulse{0%,100%{transform:translateX(-50%) scale(1);filter:brightness(1)}50%{transform:translateX(-50%) scale(1.025);filter:brightness(1.22)}}
  @keyframes fhChip{0%,49%{opacity:1}50%,100%{opacity:.55}}
  @keyframes fhRing{0%{transform:scale(.55);opacity:.95}100%{transform:scale(3.2);opacity:0}}
  @keyframes fhBlink{0%,45%{opacity:1}46%,100%{opacity:.25}}
  @keyframes fhBeaconFlash{0%,49%{opacity:1}50%,100%{opacity:.3}}
  @media (max-width:1100px){
    .fh-side{grid-template-columns:1fr 1fr!important}
    .fh-btn-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
  }
  @media (max-width:900px){
    .fh-stage{height:max(60vh,420px)!important;min-height:max(60vh,420px)!important}
    .fh-side{grid-template-columns:1fr!important;padding:12px!important;gap:12px!important}
    .fh-btn-grid{grid-template-columns:1fr 1fr!important}
    .fh-status-grid{grid-template-columns:1fr!important}
    .fh-tool{min-width:44px!important;min-height:44px!important}
    .fh-toolbar{top:8px!important;right:8px!important;gap:2px!important;padding:4px!important}
    .fh-banner{top:62px!important;left:8px!important;right:8px!important;max-width:none!important;transform:none!important;
      font-size:28px!important;padding:8px 10px!important;animation:fhBannerMobile .8s steps(2,end) infinite!important}
    .fh-scene-chips{left:8px!important;bottom:8px!important;gap:5px!important}
    .fh-fchip{font-size:11px!important;padding:6px 9px!important}
    .fh-serial{height:150px!important}
    .fh-serial-body{font-size:10.5px!important}
  }
  @keyframes fhBannerMobile{0%,100%{filter:brightness(1)}50%,100%{filter:brightness(1.2)}}
  @media (max-width:520px){
    .fh-stage{border-radius:12px!important}
    .fh-fchip{font-size:10px!important;padding:5px 8px!important}
    .fh-serial{height:132px!important}
    .fh-serial-body{font-size:10px!important}
    .fh-toolbar{top:6px!important;right:6px!important}
    .fh-banner{top:58px!important;left:6px!important;right:6px!important;font-size:28px!important}
    .fh-tip{max-width:210px!important}
  }
  @media (prefers-reduced-motion:reduce){
    .fh-canvasbox.fh-shake{animation:none!important}
    .fh-banner,.fh-fchip.bad,.fh-ring,.fh-beacon-flash,.fh-sensor-blink,.fh-audio-hint{animation:none!important}
  }
  html body #labOverlay .fh-sim .fh-tool{color:#f2f7ff!important;background:rgba(255,255,255,.08)!important}
  html body #labOverlay .fh-sim .fh-tool:hover{background:rgba(255,255,255,.2)!important}
  html body #labOverlay .fh-sim .fh-zoom{color:#cfe6ff!important;font-size:12px!important}
  html body #labOverlay .fh-sim .fh-act{color:#5a3a1d!important;background:linear-gradient(180deg,#fffaf2,#f6e8d6)!important;font-size:13px!important}
  html body #labOverlay .fh-sim .fh-act:hover{background:linear-gradient(180deg,#fff,#f3dfc7)!important}
  html body #labOverlay .fh-sim .fh-act[aria-pressed=true]{color:#7c2d05!important;background:linear-gradient(180deg,#ffe4cf,#ffd0ae)!important}
  html body #labOverlay .fh-sim .fh-act.danger{color:#9b1c14!important;background:linear-gradient(180deg,#fff1ee,#ffd9d2)!important}
  html body #labOverlay .fh-sim .fh-chip{color:#146c43!important}
  html body #labOverlay .fh-sim .fh-chip.warn{color:#8a4b05!important}
  html body #labOverlay .fh-sim .fh-chip.bad{color:#8f1111!important}
  html body #labOverlay .fh-sim .fh-fl-h b{color:#5b3a1d!important}
  html body #labOverlay .fh-sim .fh-adc{color:#6b5540!important}
  html body #labOverlay .fh-sim .fh-adc b{color:#2b1d10!important}
  html body #labOverlay .fh-sim .fh-io{color:#6e5943!important}
  html body #labOverlay .fh-sim .fh-io b{color:#8a2b1b!important}
  html body #labOverlay .fh-sim .fh-io b.off{color:#8a7a66!important}
  html body #labOverlay .fh-sim .fh-legend{color:#5f4a35!important}
  html body #labOverlay .fh-sim .fh-states{color:#6b5540!important}
  html body #labOverlay .fh-sim .fh-hint{color:#7a6754!important;font-size:11.5px!important;line-height:1.5!important;font-weight:500!important}
  html body #labOverlay .fh-sim .fh-ctl-head{color:#3b2512!important;font-size:14px!important}
  html body #labOverlay .fh-sim .fh-ctl-head output{color:#c46a22!important;font-size:16px!important}
  html body #labOverlay .fh-sim .fh-ctl-head small{color:#7a6754!important;font-size:10.5px!important}
  html body #labOverlay .fh-sim .fh-serial-h{color:#8eb7dc!important}
  html body #labOverlay .fh-sim .fh-live{color:#6ee7b7!important}
  html body #labOverlay .fh-sim .fh-serial-body,html body #labOverlay .fh-sim .fh-serial-body div,html body #labOverlay .fh-sim .fh-serial-body span{color:#c7d9ea!important}
  html body #labOverlay .fh-sim .fh-serial-body .t{color:#6f93b5!important}
  html body #labOverlay .fh-sim .fh-serial-body .hot{color:#ff9d8f!important}
  html body #labOverlay .fh-sim .fh-serial-body .ok{color:#7ee2b8!important}
  html body #labOverlay .fh-sim .fh-serial-body .warn{color:#ffd08a!important}
  html body #labOverlay .fh-sim .fh-banner{color:#fff!important;background:linear-gradient(180deg,#dc2626,#8f1111)!important;
    font-size:clamp(28px,3.2vw,44px)!important;line-height:1.12!important}
  html body #labOverlay .fh-sim .fh-banner span,html body #labOverlay .fh-sim .fh-banner [data-banner-text]{color:#fff!important;text-shadow:0 2px 0 rgba(80,0,0,.45)!important}
  html body #labOverlay .fh-sim .fh-tip{color:#fff!important}
  html body #labOverlay .fh-sim .fh-tip b{color:#ffd08a!important}
  html body #labOverlay .fh-sim .fh-viewport svg,html body #labOverlay .fh-sim .fh-viewport svg[data-fh-svg],html body #labOverlay .fh-sim .fh-viewport svg[data-fh-overlay]{background:transparent!important;background-color:transparent!important;background-image:none!important}
  html body #labOverlay .fh-sim .fh-canvasbox{background:linear-gradient(180deg,#b9e3f8,#e7f6ff 62%,#f5fbef)!important}
  html body #labOverlay .fh-sim .fh-stage{background:linear-gradient(180deg,#b9e3f8,#e7f6ff 62%,#f5fbef)!important}
  `;

  /* C7 chiếm toàn bộ vùng nội dung: ẩn cột thông tin bên trái khi đang xem C7 */
  var STYLE2 = `
  html body #labOverlay:has(.fh-sim) .lab-app-body:not(#__flat){display:grid!important;grid-template-columns:minmax(0,1fr)!important;width:100%!important}
  html body #labOverlay:has(.fh-sim) .lab-info:not(#__flat){display:none!important}
  html body #labOverlay:has(.fh-sim) .lab-main-area:not(#__flat){width:100%!important;max-width:none!important}
  html body #labOverlay:has(.fh-sim) .adv-shell:not(#__flat){padding-left:clamp(8px,1.8vw,28px)!important;padding-right:clamp(8px,1.8vw,28px)!important;max-width:none!important}
  `;

  function ensureStyle() {
    if (!document.getElementById(STYLE_ID)) {
      var st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = STYLE;
      document.head.appendChild(st);
    }
    if (!document.getElementById(STYLE_ID + '-2')) {
      var st2 = document.createElement('style');
      st2.id = STYLE_ID + '-2';
      st2.textContent = STYLE2;
      document.head.appendChild(st2);
    }
  }

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function pad4(v) { var s = String(Math.round(v)); while (s.length < 4) s = '0' + s; return s; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function makeState() {
    var reduced = false;
    try { reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
    var S = {
      t: 0, paused: false, speed: 1, threshold: 1800, smokeSel: 0,
      muted: false, audioReady: false, reduced: reduced, log: [], roomFire: {},
      floors: {
        1: { sensor: 0, alarm: false, overT: 0, sprinkler: false, manualRoom: null },
        2: { sensor: 0, alarm: false, overT: 0, sprinkler: false, manualRoom: null }
      },
      view: { zoom: 1, tx: 0, ty: 0, box: { x: VIEW.x, y: VIEW.y, w: VIEW.w, h: VIEW.h } },
      shakeT: 0, statusT: 0, lastBanner: '', parts: null, ui: null, fx: null,
      mobile: false, lowFx: false, fps: 60, fpsLowT: 0, wind: 10,
      stairAcc: 0, roofAcc: 0, sound: null
    };
    try {
      S.mobile = (window.matchMedia && window.matchMedia('(max-width: 760px)').matches) ||
        (navigator.maxTouchPoints > 0 && window.innerWidth < 900);
    } catch (e) {}
    ROOMS.forEach(function (r) { S.roomFire[r.id] = r; });
    return S;
  }

  /* Skeleton DOM. The SVG scene is injected by buildScene(). */
  function shellHTML() {
    var vb = VIEW.x + ' ' + VIEW.y + ' ' + VIEW.w + ' ' + VIEW.h;
    return '' +
      '<div class="sim-stage fh-stage" data-no-orbit>' +
        '<div class="fh-canvasbox" data-fh-box>' +
          '<div class="fh-viewport" data-fh-viewport tabindex="0" role="application" aria-label="Cắt dọc nhà hai tầng bốn phòng, bấm phòng để tạo cháy, kéo để di chuyển, lăn chuột để thu phóng">' +
            '<svg data-fh-svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="fhSvgTitle fhSvgDesc">' +
              '<title id="fhSvgTitle">Mô phỏng hệ báo cháy hai tầng với ESP32</title>' +
              '<desc id="fhSvgDesc">Nhà cắt dọc hai tầng, bốn phòng, cảm biến khói MQ-2 và còi đèn báo cháy nối với ESP32. Bấm một phòng để tạo đám cháy.</desc>' +
              '<g data-fh-scene></g>' +
            '</svg>' +
            '<canvas class="fh-fx" data-fh-fx aria-hidden="true"></canvas>' +
            '<svg data-fh-overlay viewBox="' + vb + '" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Thiết bị báo cháy, dây nối và nhãn phòng">' +
              '<g data-fh-overlay-scene></g>' +
            '</svg>' +
          '</div>' +
          '<div class="fh-toolbar" role="toolbar" aria-label="Thu phóng và hiển thị">' +
            '<button class="fh-tool" type="button" data-zoom="out" aria-label="Thu nhỏ">−</button>' +
            '<span class="fh-zoom" data-zoom-label>100%</span>' +
            '<button class="fh-tool" type="button" data-zoom="in" aria-label="Phóng to">+</button>' +
            '<button class="fh-tool" type="button" data-view-reset aria-label="Đặt lại khung nhìn" title="Đặt lại khung nhìn">⟲</button>' +
            '<button class="fh-tool" type="button" data-fs aria-label="Toàn màn hình" aria-pressed="false" title="Toàn màn hình">⛶</button>' +
          '</div>' +
          '<div class="fh-banner" data-banner hidden role="alert" aria-live="assertive"><span data-banner-text></span></div>' +
          '<div class="fh-scene-chips" aria-live="polite">' +
            '<span class="fh-fchip" data-fchip="1">TẦNG 1: <b>AN TOÀN</b></span>' +
            '<span class="fh-fchip" data-fchip="2">TẦNG 2: <b>AN TOÀN</b></span>' +
          '</div>' +
          '<div class="fh-tip" data-tip-box hidden></div>' +
        '</div>' +
      '</div>' +
      '<details class="fh-fold fh-serial-fold" open>' +
        '<summary><span>SERIAL · 115200 · ESP32</span><span class="fh-live">LIVE</span></summary>' +
        '<div class="fh-serial" aria-label="Nhật ký nối tiếp">' +
          '<div class="fh-serial-h"><span>Nhật ký nối tiếp · 50 dòng gần nhất</span><span class="fh-live">LIVE</span></div>' +
          '<div class="fh-serial-body" data-serial role="log" aria-live="polite"></div>' +
        '</div>' +
      '</details>' +
      '<aside class="sim-side fh-side">' +
        '<div class="sim-h">Bảng điều khiển tương tác</div>' +
        '<div class="fh-ctl"><div class="fh-ctl-head"><span>Khói / nguồn cháy</span><small>chọn để thử</small></div>' +
          '<div class="sim-seg" data-smoke-seg role="group" aria-label="Tạo khói theo tầng">' +
            '<button type="button" data-smoke-floor="0" class="on" aria-pressed="true">Không</button>' +
            '<button type="button" data-smoke-floor="1" aria-pressed="false">Tầng 1</button>' +
            '<button type="button" data-smoke-floor="2" aria-pressed="false">Tầng 2</button>' +
          '</div></div>' +
        '<div class="fh-ctl"><div class="fh-ctl-head"><span>Ngưỡng báo cháy</span><output data-threshold-out>1800</output></div>' +
          '<input type="range" min="500" max="3500" step="10" value="1800" data-threshold aria-label="Ngưỡng báo cháy ADC">' +
          '<div class="fh-ctl-head" style="margin:2px 0 0"><small style="font:600 9.5px/1.3 ui-monospace,Consolas,monospace;color:#8a7660">ADC 0–4095 · trễ 200</small></div></div>' +
        '<div class="fh-ctl"><div class="fh-ctl-head"><span>Tốc độ</span><small>mô phỏng</small></div>' +
          '<div class="sim-seg" data-speed-seg role="group" aria-label="Tốc độ mô phỏng">' +
            '<button type="button" data-speed="0.5" aria-pressed="false">0,5×</button>' +
            '<button type="button" data-speed="1" class="on" aria-pressed="true">1×</button>' +
            '<button type="button" data-speed="2" aria-pressed="false">2×</button>' +
          '</div></div>' +
        '<div class="fh-btn-grid">' +
          '<button class="fh-act" type="button" data-act="pause" aria-pressed="false">⏸ Tạm dừng</button>' +
          '<button class="fh-act" type="button" data-act="sprinkler1" aria-pressed="false">💧 Phun nước T1</button>' +
          '<button class="fh-act" type="button" data-act="sprinkler2" aria-pressed="false">💧 Phun nước T2</button>' +
          '<button class="fh-act danger" type="button" data-act="reset">↺ Đặt lại</button>' +
        '</div>' +
        '<div class="fh-audio-wrap">' +
          '<button class="fh-act" type="button" data-act="mute" aria-pressed="true" aria-label="Tắt âm thanh">🔇 Tắt âm thanh</button>' +
          '<span class="fh-audio-hint" data-audio-hint>Chạm vào mô phỏng để bật còi báo cháy</span>' +
        '</div>' +
        '<details class="fh-fold fh-status-fold" open>' +
          '<summary>Trạng thái cảm biến &amp; báo động</summary>' +
          '<div class="fh-fold-body"><div class="fh-status-grid">' +
            '<div class="fh-fl" data-floor="1">' +
              '<div class="fh-fl-h"><b>TẦNG 1</b><span class="fh-chip" data-fl-state>AN TOÀN</span></div>' +
              '<div class="fh-adc"><span>ADC · GPIO34</span><b data-fl-adc>0</b></div>' +
              '<div class="fh-bar"><i data-fl-fill></i><s data-fl-thr></s></div>' +
              '<div class="fh-io"><span>🔔 GPIO25 <b data-fl-buzzer>OFF</b></span><span>🔴 GPIO32 <b data-fl-led>OFF</b></span></div>' +
            '</div>' +
            '<div class="fh-fl" data-floor="2">' +
              '<div class="fh-fl-h"><b>TẦNG 2</b><span class="fh-chip" data-fl-state>AN TOÀN</span></div>' +
              '<div class="fh-adc"><span>ADC · GPIO35</span><b data-fl-adc>0</b></div>' +
              '<div class="fh-bar"><i data-fl-fill></i><s data-fl-thr></s></div>' +
              '<div class="fh-io"><span>🔔 GPIO26 <b data-fl-buzzer>OFF</b></span><span>🔴 GPIO33 <b data-fl-led>OFF</b></span></div>' +
            '</div>' +
          '</div></div>' +
        '</details>' +
        '<div class="fh-gpio" aria-label="Chân GPIO và màu dây">' +
          '<span><i></i>Analog · GPIO34/35</span><span><i class="red"></i>3V3</span>' +
          '<span><i class="black"></i>GND</span><span><i class="green"></i>Digital · GPIO25/26/32/33</span>' +
        '</div>' +
        '<div class="fh-legend fh-states">SAFE → IGNITING → BURNING → EXTINGUISHING</div>' +
        '<p class="fh-hint">Bấm phòng để tạo cháy · giữ 0,4 giây để phun nước · lăn chuột hoặc chụm hai ngón để zoom · kéo nền để di chuyển.</p>' +
      '</aside>';
  }

  /* ============================ SVG TĨNH ============================ */
  function svgDefs() {
    return '<defs>' +
      '<linearGradient id="fhSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9e3f8"/><stop offset=".62" stop-color="#e7f6ff"/><stop offset="1" stop-color="#f5fbef"/></linearGradient>' +
      '<linearGradient id="fhGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccb63"/><stop offset="1" stop-color="#4d913e"/></linearGradient>' +
      '<linearGradient id="fhWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff8ea"/><stop offset=".6" stop-color="#f3e3c9"/><stop offset="1" stop-color="#e8d2b2"/></linearGradient>' +
      '<linearGradient id="fhSlab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c3a1"/><stop offset=".45" stop-color="#c3a67f"/><stop offset="1" stop-color="#a98961"/></linearGradient>' +
      '<linearGradient id="fhRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c15a31"/><stop offset=".55" stop-color="#a34324"/><stop offset="1" stop-color="#7e2f19"/></linearGradient>' +
      '<linearGradient id="fhGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8f2ff"/><stop offset=".55" stop-color="#9fd7ef"/><stop offset="1" stop-color="#6bb6d8"/></linearGradient>' +
      '<radialGradient id="fhSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7c9"/><stop offset=".45" stop-color="#ffe58a"/><stop offset="1" stop-color="#ffd45e" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="fhAlarmGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1ef" stop-opacity=".96"/><stop offset=".16" stop-color="#ff6b5e" stop-opacity=".7"/><stop offset=".5" stop-color="#ef3b2d" stop-opacity=".26"/><stop offset="1" stop-color="#ef3b2d" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="fhBeaconGlass" cx=".35" cy=".28" r=".82"><stop offset="0" stop-color="#fff7f4"/><stop offset=".16" stop-color="#ffb4a8"/><stop offset=".46" stop-color="#ef3b2d"/><stop offset=".82" stop-color="#9b1c14"/><stop offset="1" stop-color="#4a0b08"/></radialGradient>' +
      '<radialGradient id="fhRoomFire" cx=".5" cy=".82" r=".82"><stop offset="0" stop-color="#ffd36b" stop-opacity=".72"/><stop offset=".38" stop-color="#ff8a1e" stop-opacity=".38"/><stop offset=".72" stop-color="#e85d04" stop-opacity=".14"/><stop offset="1" stop-color="#e85d04" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="fhHaze" cx=".5" cy=".12" r=".92"><stop offset="0" stop-color="#3d3731" stop-opacity=".7"/><stop offset=".52" stop-color="#4b443c" stop-opacity=".34"/><stop offset="1" stop-color="#4b443c" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="fhDangerVignette" cx=".5" cy=".5" r=".72"><stop offset=".42" stop-color="#450a0a" stop-opacity="0"/><stop offset=".78" stop-color="#7f1d1d" stop-opacity=".22"/><stop offset="1" stop-color="#450a0a" stop-opacity=".72"/></radialGradient>' +
      '<radialGradient id="fhSmokeTint" cx=".5" cy=".12" r=".92"><stop offset="0" stop-color="#3f3a34" stop-opacity=".46"/><stop offset=".62" stop-color="#575049" stop-opacity=".18"/><stop offset="1" stop-color="#6b6259" stop-opacity="0"/></radialGradient>' +
      '<pattern id="fhSootPattern" width="52" height="44" patternUnits="userSpaceOnUse"><ellipse cx="14" cy="14" rx="11" ry="8" fill="#160d08" opacity=".5"/><ellipse cx="36" cy="28" rx="14" ry="9" fill="#24130b" opacity=".38"/><ellipse cx="9" cy="35" rx="8" ry="6" fill="#0e0805" opacity=".42"/></pattern>' +
      '<pattern id="fhTiles" width="28" height="17" patternUnits="userSpaceOnUse"><path d="M0 16 Q7 5 14 16 Q21 5 28 16" fill="none" stroke="#6e2715" stroke-width="1.5" opacity=".55"/><path d="M0 8 Q7 -3 14 8 Q21 -3 28 8" fill="none" stroke="#d4774a" stroke-width="1.1" opacity=".3"/></pattern>' +
      '<pattern id="fhWallpaper" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16 L16 0" stroke="#8b6a48" stroke-width=".7" opacity=".12"/></pattern>' +
      '<pattern id="fhBrick" width="22" height="13" patternUnits="userSpaceOnUse"><rect width="22" height="13" fill="#9a4a2e"/><path d="M0 12.5 H22 M11 0 V6 M0 6 V13 M22 6 V13" stroke="#6b2d1a" stroke-width="1" opacity=".55"/></pattern>' +
      '<filter id="fhSoft" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2.2" stdDeviation="2.2" flood-color="#3b2a18" flood-opacity=".24"/></filter>' +
      '<filter id="fhRoofShadow" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>' +
      '<filter id="fhWireGlow" filterUnits="userSpaceOnUse" x="0" y="0" width="1200" height="720"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      ROOMS.map(function (r) {
        return '<clipPath id="clip-' + r.key + '"><rect x="' + (r.x + 1) + '" y="' + (r.y + 1) + '" width="' + (r.w - 2) + '" height="' + (r.h - 2) + '"/></clipPath>';
      }).join('') +
      '<clipPath id="fhFloor1Clip"><rect x="54" y="390" width="812" height="220"/></clipPath>' +
      '<clipPath id="fhFloor2Clip"><rect x="54" y="162" width="812" height="210"/></clipPath>' +
      '<clipPath id="fhRoofClip"><polygon points="24,150 460,34 896,150"/></clipPath>' +
      '</defs>';
  }

  function svgBackdrop() {
    return '<g aria-hidden="true">' +
      '<rect x="-400" y="-300" width="2000" height="1400" fill="url(#fhSky)"/>' +
      '<circle cx="138" cy="88" r="52" fill="url(#fhSun)"/>' +
      '<circle cx="138" cy="88" r="23" fill="#fff3ae" opacity=".9"/>' +
      '<g fill="#ffffff" opacity=".5"><ellipse cx="300" cy="76" rx="62" ry="17"/><ellipse cx="344" cy="67" rx="36" ry="13"/><ellipse cx="260" cy="69" rx="30" ry="11"/>' +
      '<ellipse cx="720" cy="58" rx="70" ry="16"/><ellipse cx="770" cy="50" rx="38" ry="12"/><ellipse cx="672" cy="52" rx="30" ry="10"/>' +
      '<ellipse cx="1040" cy="96" rx="58" ry="14"/><ellipse cx="1080" cy="88" rx="30" ry="10"/></g>' +
      '<path d="M-300 588 Q-60 512 180 578 T620 566 T1080 580 T1520 568 L1520 700 L-300 700 Z" fill="#b6dca0" opacity=".55"/>' +
      '<path d="M-300 610 Q-20 560 240 604 T760 592 T1260 602 T1520 592 L1520 760 L-300 760 Z" fill="#8fc677" opacity=".7"/>' +
      '<rect x="-400" y="620" width="2000" height="800" fill="url(#fhGrass)"/>' +
      '<path d="M-400 622 H1600" stroke="#6aab52" stroke-width="7" opacity=".75"/>' +
      '<g stroke="#3f7f35" stroke-width="2" stroke-linecap="round" opacity=".55">' +
      '<path d="M18 634 l4 -13 M27 634 l-3 -10 M48 640 l5 -14 M57 640 l-2 -9 M96 636 l4 -12 M105 636 l-4 -9 M150 642 l5 -13 M159 642 l-2 -9 M214 636 l4 -11 M223 636 l-3 -9 M300 642 l4 -12 M309 642 l-2 -9 M380 636 l5 -13 M389 636 l-3 -9 M470 641 l4 -11 M479 641 l-2 -9 M560 636 l4 -12 M569 636 l-3 -9 M680 642 l5 -13 M689 642 l-2 -9 M770 636 l4 -11 M779 636 l-3 -9 M880 642 l5 -12 M889 642 l-2 -9 M980 636 l4 -11 M989 636 l-3 -9 M1090 642 l5 -13 M1099 642 l-2 -9"/>' +
      '</g>' +
      '<g filter="url(#fhSoft)"><rect x="24" y="600" width="12" height="58" rx="5" fill="#7a4b2b"/>' +
      '<circle cx="30" cy="586" r="31" fill="#4e9b43"/><circle cx="13" cy="595" r="21" fill="#5aab4a"/><circle cx="47" cy="595" r="22" fill="#438c3b"/><circle cx="29" cy="570" r="20" fill="#64b552"/></g>' +
      '<path d="M180 624 C166 652 154 684 142 740 L202 740 C204 692 210 656 218 624 Z" fill="#d9bf98" stroke="#b2946d" stroke-width="2"/>' +
      '<path d="M190 646 C186 674 180 700 176 732 M206 640 C206 670 206 700 206 732" stroke="#c0a37a" stroke-width="2" fill="none" opacity=".7"/>' +
      '</g>';
  }

  function svgWindow(r) {
    var w = r.win;
    return '<g class="fh-window">' +
      '<rect x="' + (w.x - 4) + '" y="' + (w.y - 4) + '" width="' + (w.w + 8) + '" height="' + (w.h + 8) + '" rx="4" fill="#f7ead4" stroke="#b89a72" stroke-width="2.4"/>' +
      '<rect x="' + w.x + '" y="' + w.y + '" width="' + w.w + '" height="' + w.h + '" rx="2" fill="url(#fhGlass)" stroke="#e7d8bf" stroke-width="1.4"/>' +
      '<path d="M' + (w.x + 8) + ' ' + (w.y + w.h - 7) + ' L' + (w.x + w.w - 12) + ' ' + (w.y + 7) + '" stroke="#ffffff" stroke-width="6" opacity=".35"/>' +
      '<path d="M' + (w.x + w.w / 2) + ' ' + w.y + ' V' + (w.y + w.h) + '" stroke="#e9dcc6" stroke-width="4"/>' +
      '<path d="M' + w.x + ' ' + (w.y + w.h / 2) + ' H' + (w.x + w.w) + '" stroke="#e9dcc6" stroke-width="3" opacity=".8"/>' +
      '<rect class="fh-win-glow" data-win="' + r.key + '" x="' + w.x + '" y="' + w.y + '" width="' + w.w + '" height="' + w.h + '" rx="2" fill="#ff8b2e" opacity="0"/>' +
      '</g>';
  }

  function furniture(r) {
    var x = r.x, y = r.y;
    var g = '<g class="fh-furniture" data-furn="' + r.key + '" filter="url(#fhSoft)">';
    if (r.furniture === 'bed') {
      g += '<rect x="' + (x + 62) + '" y="' + (y + 96) + '" width="236" height="96" rx="6" fill="#6f4d33"/>' +
        '<rect x="' + (x + 68) + '" y="' + (y + 98) + '" width="224" height="28" rx="6" fill="#f7ecdd"/>' +
        '<rect x="' + (x + 70) + '" y="' + (y + 124) + '" width="220" height="62" rx="6" fill="#b9564a"/>' +
        '<path d="M' + (x + 74) + ' ' + (y + 150) + ' H' + (x + 286) + '" stroke="#9b4038" stroke-width="3" opacity=".5"/>' +
        '<rect x="' + (x + 76) + '" y="' + (y + 103) + '" width="52" height="20" rx="7" fill="#fffaf2"/>' +
        '<rect x="' + (x + 310) + '" y="' + (y + 104) + '" width="40" height="30" rx="4" fill="#8b6344"/>' +
        '<rect x="' + (x + 318) + '" y="' + (y + 94) + '" width="10" height="11" rx="2" fill="#f6d98f"/>';
    } else if (r.furniture === 'bed2') {
      g += '<rect x="' + (x + 56) + '" y="' + (y + 100) + '" width="222" height="92" rx="6" fill="#6f4d33"/>' +
        '<rect x="' + (x + 62) + '" y="' + (y + 102) + '" width="210" height="26" rx="6" fill="#f5e8d7"/>' +
        '<rect x="' + (x + 64) + '" y="' + (y + 126) + '" width="206" height="60" rx="6" fill="#6b7fa8"/>' +
        '<rect x="' + (x + 70) + '" y="' + (y + 107) + '" width="46" height="18" rx="6" fill="#fffaf2"/>' +
        '<rect x="' + (x + 292) + '" y="' + (y + 72) + '" width="46" height="120" rx="4" fill="#8b6749"/>' +
        '<path d="M' + (x + 302) + ' ' + (y + 84) + ' V' + (y + 184) + ' M' + (x + 328) + ' ' + (y + 84) + ' V' + (y + 184) + '" stroke="#6d4d33" stroke-width="2.4"/>';
    } else if (r.furniture === 'living') {
      g += '<rect x="' + (x + 146) + '" y="' + (y + 118) + '" width="212" height="60" rx="12" fill="#456a7c"/>' +
        '<rect x="' + (x + 146) + '" y="' + (y + 102) + '" width="30" height="74" rx="10" fill="#527f92"/>' +
        '<rect x="' + (x + 328) + '" y="' + (y + 102) + '" width="30" height="74" rx="10" fill="#527f92"/>' +
        '<rect x="' + (x + 180) + '" y="' + (y + 112) + '" width="40" height="26" rx="8" fill="#8fb2bf"/>' +
        '<rect x="' + (x + 226) + '" y="' + (y + 112) + '" width="40" height="26" rx="8" fill="#8fb2bf"/>' +
        '<rect x="' + (x + 198) + '" y="' + (y + 182) + '" width="112" height="12" rx="3" fill="#7a5334"/>' +
        '<rect x="' + (x + 204) + '" y="' + (y + 168) + '" width="100" height="14" rx="3" fill="#a3764c"/>' +
        '<rect x="' + (x + 18) + '" y="' + (y + 60) + '" width="34" height="94" rx="3" fill="#25313e"/>' +
        '<rect x="' + (x + 23) + '" y="' + (y + 65) + '" width="24" height="84" rx="2" fill="#6f9cc0"/>' +
        '<rect x="' + (x + 60) + '" y="' + (y + 104) + '" width="76" height="58" rx="4" fill="#8a5c37" stroke="#5f3b22" stroke-width="2"/>' +
        '<circle cx="' + (x + 126) + '" cy="' + (y + 134) + '" r="3.4" fill="#f3cf70"/>';
    } else if (r.furniture === 'dining') {
      g += '<rect x="' + (x + 86) + '" y="' + (y + 122) + '" width="196" height="14" rx="4" fill="#8a603d"/>' +
        '<rect x="' + (x + 100) + '" y="' + (y + 136) + '" width="7" height="40" fill="#6e4a2d"/>' +
        '<rect x="' + (x + 260) + '" y="' + (y + 136) + '" width="7" height="40" fill="#6e4a2d"/>' +
        '<rect x="' + (x + 76) + '" y="' + (y + 100) + '" width="18" height="42" rx="4" fill="#a87a4f"/>' +
        '<rect x="' + (x + 274) + '" y="' + (y + 100) + '" width="18" height="42" rx="4" fill="#a87a4f"/>' +
        '<rect x="' + (x + 150) + '" y="' + (y + 92) + '" width="20" height="34" rx="4" fill="#a87a4f"/>' +
        '<rect x="' + (x + 210) + '" y="' + (y + 92) + '" width="20" height="34" rx="4" fill="#a87a4f"/>' +
        '<ellipse cx="' + (x + 184) + '" cy="' + (y + 118) + '" rx="17" ry="7" fill="#e8d9c4"/>' +
        '<rect x="' + (x + 306) + '" y="' + (y + 96) + '" width="48" height="84" rx="3" fill="#7f5e40"/>' +
        '<path d="M' + (x + 312) + ' ' + (y + 112) + ' h36 M' + (x + 312) + ' ' + (y + 132) + ' h36 M' + (x + 312) + ' ' + (y + 152) + ' h36" stroke="#a98560" stroke-width="2.4"/>';
    }
    g += '</g>';
    return g;
  }

  function sootShapes(r) {
    var x = r.x, y = r.y, w = r.w, h = r.h;
    return '<ellipse cx="' + (x + w * .26) + '" cy="' + (y + h * .72) + '" rx="' + (w * .26) + '" ry="' + (h * .2) + '" fill="#120a06" opacity=".55"/>' +
      '<ellipse cx="' + (x + w * .6) + '" cy="' + (y + h * .6) + '" rx="' + (w * .2) + '" ry="' + (h * .24) + '" fill="#1b0e08" opacity=".42"/>' +
      '<path d="M' + (x + w * .12) + ' ' + (y + 8) + ' Q' + (x + w * .28) + ' ' + (y + h * .34) + ' ' + (x + w * .2) + ' ' + (y + h * .6) + '" fill="none" stroke="#1a0d07" stroke-width="' + Math.max(6, w * .07) + '" opacity=".3" stroke-linecap="round"/>';
  }

  function svgRoom(r) {
    return '<g class="fh-room-base" data-base-room="' + r.id + '">' +
      '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="' + r.tint + '"/>' +
      '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="url(#fhWallpaper)"/>' +
      svgWindow(r) +
      furniture(r) +
      '<g class="fh-soot" data-soot="' + r.key + '" opacity="0" clip-path="url(#clip-' + r.key + ')" pointer-events="none">' + sootShapes(r) + '</g>' +
      '<rect class="fh-haze" data-haze="' + r.key + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="url(#fhHaze)" opacity="0"/>' +
      '<rect class="fh-smoke-tint" data-smoke-tint="' + r.key + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="url(#fhSmokeTint)" opacity="0"/>' +
      '<rect class="fh-char" data-char="' + r.key + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="#1a0d06" opacity="0"/>' +
      '<rect class="fh-firelight" data-firelight="' + r.key + '" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="url(#fhRoomFire)" opacity="0"/>' +
      '</g>';
  }

  function svgRoomOverlay(r) {
    var labelW = Math.min(r.w - 16, r.name.length * 8 + 38);
    return '<g class="fh-room" data-room="' + r.id + '" tabindex="0" role="button" aria-label="' + esc(r.name + ' ' + r.id + '. Bấm để tạo cháy, giữ để phun nước.') + '">' +
      '<rect x="' + (r.x + 8) + '" y="' + (r.y + r.h - 34) + '" width="' + labelW + '" height="24" rx="12" fill="#fffaf1" opacity=".92" pointer-events="none"/>' +
      '<text class="fh-scene-label" x="' + (r.x + 18) + '" y="' + (r.y + r.h - 17) + '" fill="#4c3521" font-size="13" pointer-events="none">' + esc(r.name) + '</text>' +
      '<text class="fh-scene-label" x="' + (r.x + r.w - 10) + '" y="' + (r.y + 17) + '" fill="#8a6c4d" font-family="ui-monospace,Consolas,monospace" font-size="9.5" text-anchor="end" pointer-events="none">' + r.id + '</text>' +
      '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="transparent" data-hit="' + r.id + '"/>' +
      '</g>';
  }

  function svgHouse() {
    var steps = '';
    for (var i = 0; i < 22; i++) {
      var sy = 606 - i * 20.2;
      var sx = 422 + (i % 2) * 38;
      steps += '<rect x="' + sx + '" y="' + sy.toFixed(1) + '" width="38" height="7" rx="1.5" fill="#b98a58" stroke="#7b5332" stroke-width="1"/>' +
        '<rect x="' + (sx + 35) + '" y="' + sy.toFixed(1) + '" width="4" height="20" fill="#9a6c42" opacity=".7"/>';
    }
    return '<g aria-hidden="true">' +
      '<ellipse cx="460" cy="628" rx="430" ry="16" fill="#2b3a22" opacity=".18"/>' +
      '<g><rect x="740" y="48" width="46" height="112" fill="url(#fhBrick)" stroke="#5f2515" stroke-width="2"/>' +
      '<rect x="732" y="40" width="62" height="12" rx="2" fill="#7f3a24" stroke="#5f2515" stroke-width="1.5"/>' +
      '<rect x="748" y="34" width="30" height="8" rx="2" fill="#3a2118"/>' +
      '<rect x="753" y="78" width="18" height="26" rx="2" fill="#2b1711" opacity=".7"/></g>' +
      '<rect x="40" y="150" width="840" height="474" rx="2" fill="url(#fhWall)" stroke="#7a5a3a" stroke-width="3"/>' +
      ROOMS.map(svgRoom).join('') +
      '<rect x="420" y="162" width="80" height="448" fill="#efe0c8" stroke="#c9ae8a" stroke-width="1.2"/>' +
      '<rect x="40" y="372" width="840" height="18" fill="url(#fhSlab)" stroke="#8f7250" stroke-width="1.5"/>' +
      '<rect x="414" y="162" width="6" height="448" fill="#ead7ba" stroke="#b09470" stroke-width="1.1"/>' +
      '<rect x="500" y="162" width="6" height="448" fill="#ead7ba" stroke="#b09470" stroke-width="1.1"/>' +
      '<rect x="40" y="150" width="14" height="474" fill="#efe0c8" stroke="#7a5a3a" stroke-width="2"/>' +
      '<rect x="866" y="150" width="14" height="474" fill="#efe0c8" stroke="#7a5a3a" stroke-width="2"/>' +
      '<rect x="40" y="610" width="840" height="14" fill="#b99a73" stroke="#8b6d4a" stroke-width="1.5"/>' +
      '<path d="M40 624 H880" stroke="#7d6243" stroke-width="4" opacity=".55"/>' +
      '<g class="fh-stairs">' + steps +
      '<path d="M502 606 V162" stroke="#7b5332" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M508 596 V190 M508 540 V380 M508 480 V420" stroke="#8f6641" stroke-width="2.5"/>' +
      '<path d="M420 606 L502 606 L502 162" fill="none" stroke="#6d4a2e" stroke-width="2" opacity=".4"/></g>' +
      '<g class="fh-door"><rect x="96" y="540" width="78" height="70" rx="2" fill="#8a5c37" stroke="#5f3b22" stroke-width="2.5"/>' +
      '<rect x="102" y="546" width="66" height="58" rx="1.5" fill="#a57348" stroke="#744a2b" stroke-width="1.2"/>' +
      '<circle cx="159" cy="576" r="3.4" fill="#f3cf70" stroke="#8b6421" stroke-width=".8"/>' +
      '<path d="M96 540 H174" stroke="#d7b78e" stroke-width="3"/></g>' +
      '<g fill="none" stroke="#7a5a3a" stroke-width="3"><path d="M24 150 460 34 896 150"/><path d="M18 154 H902"/></g>' +
      '<g clip-path="url(#fhRoofClip)"><rect x="14" y="28" width="892" height="130" fill="url(#fhRoof)"/><rect x="14" y="28" width="892" height="130" fill="url(#fhTiles)"/></g>' +
      '<path d="M18 150 H902" stroke="#5a2412" stroke-width="8" opacity=".38" filter="url(#fhRoofShadow)"/>' +
      '<path d="M24 150 460 34 896 150" fill="none" stroke="#6d2a18" stroke-width="3.5"/>' +
      '<rect x="16" y="150" width="888" height="10" rx="2" fill="#8a3d23" stroke="#5f2413" stroke-width="1.5"/>' +
      '<g font-family="Segoe UI,system-ui,sans-serif" font-weight="900" font-size="13" letter-spacing=".08em" fill="#fff">' +
      '<rect x="8" y="214" width="30" height="112" rx="7" fill="#a45217"/><text transform="translate(29 270) rotate(-90)" text-anchor="middle">TẦNG 2</text>' +
      '<rect x="8" y="438" width="30" height="112" rx="7" fill="#a45217"/><text transform="translate(29 494) rotate(-90)" text-anchor="middle">TẦNG 1</text></g>' +
      '</g>';
  }

  function svgHouseOverlay() {
    var vig = [1, 2].map(function (f) {
      var F = FLOOR[f];
      return '<rect class="fh-floor-vignette" data-vignette="' + f + '" x="52" y="' + (F.top - 2) + '" width="816" height="' + (F.bottom - F.top + 4) + '" fill="url(#fhDangerVignette)" opacity="0" pointer-events="none"/>';
    }).join('');
    var borders = [2, 1].map(function (f) {
      var F = FLOOR[f];
      return '<rect class="fh-floor-alarm" data-border="' + f + '" x="52" y="' + (F.top - 2) + '" width="816" height="' + (F.bottom - F.top + 4) + '" rx="3" fill="none" stroke="#ef3b2d" stroke-width="5" opacity="0" pointer-events="none"/>';
    }).join('');
    return '<g>' + vig + ROOMS.map(svgRoomOverlay).join('') + borders + '</g>';
  }

  function svgDevices() {
    function label(x, y, txt, color, size) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + (color || '#4b2e16') + '" stroke="#fffaf0" stroke-width="3.4" paint-order="stroke" font-family="ui-monospace,Consolas,monospace" font-size="' + (size || 11) + '" font-weight="900" letter-spacing=".03em">' + txt + '</text>';
    }
    function sensor(f) {
      var p = FLOOR[f].sensor;
      return '<g data-device="sensor' + f + '" data-tip="Cảm biến khói / lửa MQ-2 tầng ' + f + ' — ngõ analog GPIO' + GPIO['sensor' + f] + '. Giá trị càng cao khi khói và lửa tăng.">' +
        '<line x1="' + p.x + '" y1="' + (p.y - 30) + '" x2="' + p.x + '" y2="' + (p.y - 20) + '" stroke="#6b5136" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="21" fill="#f5efe2" stroke="#4a3726" stroke-width="2.6"/>' +
        '<circle cx="' + p.x + '" cy="' + p.y + '" r="15" fill="#d9cfbe" stroke="#a3917a" stroke-width="1.2"/>' +
        '<g stroke="#8d7960" stroke-width="1.7"><path d="M' + (p.x - 8) + ' ' + (p.y - 5) + ' h16 M' + (p.x - 8) + ' ' + (p.y) + ' h16 M' + (p.x - 8) + ' ' + (p.y + 5) + ' h16"/></g>' +
        '<circle class="fh-sensor-led fh-sensor-blink" data-sensor-led="' + f + '" cx="' + (p.x + 13) + '" cy="' + (p.y - 13) + '" r="5.5" fill="#36d070" stroke="#0f5132" stroke-width="1.4"/>' +
        '<circle cx="' + (p.x + 13) + '" cy="' + (p.y - 13) + '" r="2.2" fill="#ecfdf5" opacity=".8"/>' +
        label(p.x, p.y + 36, 'MQ-2 · T' + f) + '</g>';
    }
    function alarm(f) {
      var p = FLOOR[f].alarm;
      return '<g data-device="alarm' + f + '" data-tip="Còi + đèn báo động tầng ' + f + ' — GPIO' + GPIO['buzzer' + f] + ' (còi) và GPIO' + GPIO['led' + f] + ' (đèn). Nhấp nháy 4 Hz khi có báo động.">' +
        '<circle data-alarm-glow="' + f + '" cx="' + p.x + '" cy="' + p.y + '" r="182" fill="url(#fhAlarmGlow)" opacity="0" pointer-events="none"/>' +
        '<g transform="translate(' + p.x + ' ' + p.y + ')">' +
        '<g data-alarm-waves="' + f + '" opacity="0" fill="none" stroke="#ef3b2d" stroke-width="3.4" pointer-events="none">' +
        '<circle class="fh-ring" r="42"/><circle class="fh-ring r2" r="42"/><circle class="fh-ring r3" r="42"/><circle class="fh-ring r4" r="42"/>' +
        '</g>' +
        '<rect x="-22" y="-58" width="44" height="15" rx="5" fill="#4a3221" stroke="#2c1c12" stroke-width="1.4"/>' +
        '<circle r="34" fill="url(#fhBeaconGlass)" stroke="#5b0e09" stroke-width="3"/>' +
        '<ellipse cx="0" cy="4" rx="24" ry="17" fill="#ffd7cf" opacity=".24"/>' +
        '<path d="M-23 -10 Q0 -29 23 -10" fill="none" stroke="#fff7f4" stroke-width="3.4" opacity=".65"/>' +
        '<circle data-alarm-lens="' + f + '" r="12" fill="#7a1b13" stroke="#3b0805" stroke-width="1.6"/>' +
        '<circle r="4.6" fill="#fff7f4" opacity=".55"/>' +
        '<g data-alarm-label="' + f + '" opacity="0">' +
        '<rect x="-48" y="40" width="96" height="22" rx="11" fill="#991b1b" stroke="#fecaca" stroke-width="1.4"/>' +
        '<text x="0" y="55" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,system-ui,sans-serif" font-size="11.5" font-weight="900" letter-spacing=".04em">BÁO ĐỘNG</text>' +
        '</g>' +
        '</g></g>';
    }
    return '<g aria-hidden="false">' + sensor(1) + alarm(1) + sensor(2) + alarm(2) + '</g>';
  }

  function svgBoard() {
    var pins = [
      { y: 250, name: '3V3', color: '#e04848' },
      { y: 270, name: 'GND', color: '#111827' },
      { y: 300, name: 'GPIO35', color: '#f0b429' },
      { y: 320, name: 'GPIO34', color: '#f0b429' },
      { y: 360, name: 'GPIO26', color: '#2f9e62' },
      { y: 380, name: 'GPIO33', color: '#2f9e62' },
      { y: 420, name: 'GPIO25', color: '#2f9e62' },
      { y: 440, name: 'GPIO32', color: '#2f9e62' }
    ];
    var pinSvg = pins.map(function (p) {
      return '<rect x="974" y="' + (p.y - 4) + '" width="14" height="8" rx="2" fill="#e3bd63" stroke="#8a6a2a" stroke-width=".9"/>' +
        '<text x="994" y="' + (p.y + 3.4) + '" fill="#eaf7ff" font-family="ui-monospace,Consolas,monospace" font-size="9" font-weight="700">' + p.name + '</text>';
    }).join('');
    var holes = '';
    for (var i = 0; i < 16; i++) {
      var hy = 214 + i * 20;
      holes += '<circle cx="1140" cy="' + hy.toFixed(1) + '" r="2.4" fill="#d4a845" stroke="#7a5b1f" stroke-width=".5"/>' +
        '<circle cx="972" cy="' + hy.toFixed(1) + '" r="2.4" fill="#d4a845" stroke="#7a5b1f" stroke-width=".5"/>';
    }
    return '<g data-device="board" data-tip="ESP32 DevKit V1 — ADC1 đọc MQ-2, GPIO xuất còi và đèn. Các chân dùng: 34, 35, 25, 26, 32, 33, 3V3, GND." filter="url(#fhSoft)">' +
      '<rect x="978" y="190" width="176" height="360" rx="12" fill="#124a4c" stroke="#0a2830" stroke-width="3"/>' +
      '<rect x="983" y="195" width="166" height="350" rx="9" fill="none" stroke="#4f9b92" stroke-width="1.2" opacity=".6"/>' +
      '<rect x="996" y="204" width="140" height="30" rx="4" fill="#173f42" stroke="#67b4aa" stroke-width=".9"/>' +
      '<path d="M1004 230 v-15 h14 v15 h14 v-15 h14 v15 h14 v-15 h14 v15 h14 v-15 h14" fill="none" stroke="#a9d8d5" stroke-width="1.5"/>' +
      '<text x="1066" y="252" text-anchor="middle" fill="#f2fbff" font-family="Segoe UI,system-ui,sans-serif" font-size="15" font-weight="900">ESP32</text>' +
      '<text x="1066" y="268" text-anchor="middle" fill="#a9d8d5" font-family="ui-monospace,Consolas,monospace" font-size="7" font-weight="700">WROOM-32 · 2.4 GHz</text>' +
      '<rect x="1044" y="290" width="100" height="66" rx="4" fill="#1d2c36" stroke="#6f8f9e" stroke-width="1.4"/>' +
      '<text x="1094" y="310" text-anchor="middle" fill="#9fd8e8" font-family="ui-monospace,Consolas,monospace" font-size="8" font-weight="700">SENSOR</text>' +
      '<text data-oled1 x="1050" y="328" fill="#7ef0c0" font-family="ui-monospace,Consolas,monospace" font-size="11" font-weight="700">T1 0000</text>' +
      '<text data-oled2 x="1050" y="346" fill="#7ef0c0" font-family="ui-monospace,Consolas,monospace" font-size="11" font-weight="700">T2 0000</text>' +
      '<rect x="1010" y="472" width="64" height="38" rx="4" fill="#273943" stroke="#8da3af" stroke-width="1"/>' +
      '<text x="1042" y="487" text-anchor="middle" fill="#d8eef2" font-family="ui-monospace,Consolas,monospace" font-size="7" font-weight="700">USB-UART</text>' +
      '<rect x="1024" y="506" width="48" height="26" rx="4" fill="#c3ccda" stroke="#8a98ab" stroke-width="1"/>' +
      '<text x="1048" y="523" text-anchor="middle" fill="#3b4757" font-family="ui-monospace,Consolas,monospace" font-size="6.5" font-weight="700">USB</text>' +
      '<circle cx="1122" cy="452" r="4" fill="#48e2bd" stroke="#0d6a52" stroke-width="1"/>' +
      pinSvg + holes +
      '<text x="1066" y="542" text-anchor="middle" fill="#8eb7c0" font-family="Segoe UI,system-ui,sans-serif" font-size="7.5" font-weight="700">ESP32 DevKit V1 · 3.3V</text>' +
      '</g>';
  }

  function svgWires() {
    function w(id, d, color, label, lx, ly) {
      return '<g data-wire="' + id + '">' +
        '<path d="' + d + '" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".42"/>' +
        '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" data-wire-path/>' +
        '<text x="' + lx + '" y="' + ly + '" text-anchor="end" fill="#1a1a1a" stroke="#fffaf0" stroke-width="2.8" paint-order="stroke" font-family="ui-monospace,Consolas,monospace" font-size="8.5" font-weight="800">' + label + '</text></g>';
    }
    return '<g aria-hidden="true">' +
      '<path d="M880 200 C918 200 936 238 974 250" fill="none" stroke="#e04848" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M880 500 C918 500 936 284 974 270" fill="none" stroke="#111827" stroke-width="3" stroke-linecap="round"/>' +
      '<text x="906" y="196" text-anchor="end" fill="#1a1a1a" stroke="#fffaf0" stroke-width="2.8" paint-order="stroke" font-family="ui-monospace,Consolas,monospace" font-size="8.5" font-weight="800">3V3</text>' +
      '<text x="906" y="514" text-anchor="end" fill="#1a1a1a" stroke="#fffaf0" stroke-width="2.8" paint-order="stroke" font-family="ui-monospace,Consolas,monospace" font-size="8.5" font-weight="800">GND</text>' +
      w('s2', 'M880 240 C918 240 936 292 974 300', '#f0b429', 'GPIO35', 948, 286) +
      w('s1', 'M880 430 C918 430 936 326 974 320', '#f0b429', 'GPIO34', 948, 352) +
      w('b2', 'M880 260 C918 260 936 352 974 360', '#2f9e62', 'GPIO26', 948, 330) +
      w('l2', 'M880 276 C918 276 936 374 974 380', '#2f9e62', 'GPIO33', 948, 398) +
      w('b1', 'M880 450 C918 450 936 412 974 420', '#2f9e62', 'GPIO25', 948, 448) +
      w('l1', 'M880 466 C918 466 936 434 974 440', '#2f9e62', 'GPIO32', 948, 480) +
      '</g>';
  }

  function sceneSVG() {
    return svgDefs() + svgBackdrop() + svgHouse();
  }
  function overlaySVG() {
    return svgHouseOverlay() + svgWires() + svgDevices() + svgBoard();
  }

  /* ============================ DỰNG CẢNH ĐỘNG ============================ */
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    if (attrs) for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function buildScene(root, S) {
    var svg = root.querySelector('[data-fh-svg]');
    var overlay = root.querySelector('[data-fh-overlay]');
    var scene = svg.querySelector('[data-fh-scene]');
    var oscene = overlay.querySelector('[data-fh-overlay-scene]');
    scene.innerHTML = sceneSVG();
    oscene.innerHTML = overlaySVG();

    var ui = S.ui = {
      root: root, svg: svg, overlay: overlay, scene: scene, oscene: oscene,
      box: root.querySelector('[data-fh-box]'),
      viewport: root.querySelector('[data-fh-viewport]'),
      banner: root.querySelector('[data-banner]'),
      bannerText: root.querySelector('[data-banner-text]'),
      tip: root.querySelector('[data-tip-box]'),
      serial: root.querySelector('[data-serial]'),
      zoomLabel: root.querySelector('[data-zoom-label]'),
      fsBtn: root.querySelector('[data-fs]'),
      chips: { 1: root.querySelector('[data-fchip="1"]'), 2: root.querySelector('[data-fchip="2"]') },
      haze: {}, firelight: {}, char: {}, winGlow: {}, soot: {}, smokeTint: {}, furn: {},
      wireEls: {}, drops: {}, sprinkler: {},
      alarmLens: {}, alarmGlow: {}, alarmWaves: {}, alarmLabel: {},
      border: {}, vig: {}, sensorLed: {},
      cards: {}, oled1: root.querySelector('[data-oled1]'), oled2: root.querySelector('[data-oled2]'),
      lastStatus: ''
    };

    S.parts = {
      flames: makeFxPool(FLAME_MAX),
      smoke: makeFxPool(SMOKE_MAX),
      embers: makeFxPool(EMBER_MAX),
      steam: makeFxPool(STEAM_MAX)
    };
    S.parts.flames.cap = S.reduced ? FLAME_MAX_REDUCED : (S.mobile ? FLAME_MAX_MOBILE : FLAME_MAX);
    S.parts.smoke.cap = S.reduced ? SMOKE_MAX_REDUCED : (S.mobile ? SMOKE_MAX_MOBILE : SMOKE_MAX);
    S.parts.embers.cap = S.reduced ? 18 : (S.mobile ? EMBER_MAX_MOBILE : EMBER_MAX);
    S.parts.steam.cap = S.reduced ? 26 : STEAM_MAX;

    /* nước phun nằm trên lớp phủ để không bị khói che mất */
    var waterLayer = svgEl('g', { 'pointer-events': 'none' }, oscene);
    [1, 2].forEach(function (f) {
      var top = FLOOR[f].top, bot = FLOOR[f].bottom;
      var headY = top + 8;
      var group = svgEl('g', { 'pointer-events': 'none' }, waterLayer);
      var arr = [];
      for (var i = 0; i < 36; i++) {
        var ln = svgEl('line', {
          x1: 0, y1: 0, x2: 0, y2: 0, stroke: '#8fd8f5', 'stroke-width': 2.2,
          'stroke-linecap': 'round', opacity: 0
        }, group);
        arr.push({ el: ln, seed: i * 1.73, head: i % 2 ? 230 : 690 });
      }
      ui.drops[f] = { group: group, items: arr, top: top, bottom: bot };
      ui.sprinkler[f] = group;

      [230, 690].forEach(function (hx) {
        var head = svgEl('g', { 'data-device': 'sprinkler' + f + hx, 'data-tip': 'Đầu phun nước tầng ' + f + ' — phun khi bấm “Phun nước T' + f + '” hoặc giữ chuột trên phòng.' }, oscene);
        svgEl('rect', { x: hx - 14, y: headY - 8, width: 28, height: 6, rx: 2, fill: '#8b6a4a', stroke: '#5f4329', 'stroke-width': 1 }, head);
        svgEl('circle', { cx: hx, cy: headY - 1, r: 6, fill: '#d8b27c', stroke: '#7c5834', 'stroke-width': 1.2 }, head);
        svgEl('circle', { cx: hx, cy: headY - 1, r: 2.4, fill: '#7c5834' }, head);
        svgEl('path', { d: 'M' + (hx - 6) + ' ' + (headY + 5) + ' q6 9 12 0', fill: 'none', stroke: '#8ab7cf', 'stroke-width': 1.4, opacity: .75 }, head);
      });
    });

    ROOMS.forEach(function (r) {
      r.smokeAcc = 0; r.emberAcc = 0; r.steamAcc = 0; r.flameAcc = 0; r.flameCount = 0;
      ui.haze[r.key] = scene.querySelector('[data-haze="' + r.key + '"]');
      ui.firelight[r.key] = scene.querySelector('[data-firelight="' + r.key + '"]');
      ui.char[r.key] = scene.querySelector('[data-char="' + r.key + '"]');
      ui.soot[r.key] = scene.querySelector('[data-soot="' + r.key + '"]');
      ui.smokeTint[r.key] = scene.querySelector('[data-smoke-tint="' + r.key + '"]');
      ui.furn[r.key] = scene.querySelector('[data-furn="' + r.key + '"]');
      ui.winGlow[r.key] = scene.querySelector('[data-win="' + r.key + '"]');
    });

    ['s1', 's2', 'b1', 'b2', 'l1', 'l2'].forEach(function (k) {
      var g = oscene.querySelector('[data-wire="' + k + '"]');
      ui.wireEls[k] = g ? g.querySelector('[data-wire-path]') : null;
    });

    [1, 2].forEach(function (f) {
      ui.alarmLens[f] = oscene.querySelector('[data-alarm-lens="' + f + '"]');
      ui.alarmGlow[f] = oscene.querySelector('[data-alarm-glow="' + f + '"]');
      ui.alarmWaves[f] = oscene.querySelector('[data-alarm-waves="' + f + '"]');
      ui.alarmLabel[f] = oscene.querySelector('[data-alarm-label="' + f + '"]');
      ui.border[f] = oscene.querySelector('[data-border="' + f + '"]');
      ui.vig[f] = oscene.querySelector('[data-vignette="' + f + '"]');
      ui.sensorLed[f] = oscene.querySelector('[data-sensor-led="' + f + '"]');
      var card = root.querySelector('[data-floor="' + f + '"]');
      ui.cards[f] = card ? {
        root: card,
        state: card.querySelector('[data-fl-state]'),
        adc: card.querySelector('[data-fl-adc]'),
        fill: card.querySelector('[data-fl-fill]'),
        thr: card.querySelector('[data-fl-thr]'),
        buzzer: card.querySelector('[data-fl-buzzer]'),
        led: card.querySelector('[data-fl-led]')
      } : null;
    });

    setupFx(S);
    applyView(S);
    addLog(S, 'ESP32 khởi động · hệ báo cháy 2 tầng · 4 phòng', 'ok');
    addLog(S, 'MQ-2 T1 → GPIO34 · MQ-2 T2 → GPIO35');
    addLog(S, 'Còi T1/T2 → GPIO25/26 · LED → GPIO32/33');
    addLog(S, 'Ngưỡng ' + S.threshold + ' · hysteresis 200 · sẵn sàng', 'ok');
    renderStatus(S);
    bindTooltip(S);
  }

  function makeFxPool(cap) {
    var items = [];
    for (var i = 0; i < cap; i++) {
      items.push({
        on: false, x: 0, y: 0, r: 0, age: 0, life: 1, vy: 0, vx: 0, drift: 0, seed: 0,
        rot: 0, rotV: 0, floor: 0, roomKey: '', mode: '', escaped: false, targetX: 0, targetY: 0,
        ceilY: 0, rMax: 60, kind: 0, land: false, dark: 0, outDir: 1,
        room: null, phase: 0, sway: 0, size: 1
      });
    }
    return { items: items, i: 0, cap: cap };
  }

  function spawnFx(pool, props) {
    if (!pool) return null;
    if (pool.i >= pool.cap) pool.i = 0;
    var p = pool.items[pool.i];
    pool.i = (pool.i + 1) % pool.cap;
    for (var k in p) if (Object.prototype.hasOwnProperty.call(p, k)) p[k] = false;
    p.on = true;
    p.age = 0;
    for (var key in props) if (Object.prototype.hasOwnProperty.call(props, key)) p[key] = props[key];
    return p;
  }

  function spawnFlame(S, r) {
    var pool = S.parts.flames;
    if (pool.i >= pool.cap) pool.i = 0;
    var p = pool.items[pool.i];
    pool.i = (pool.i + 1) % pool.cap;
    if (p.on && p.room) p.room.flameCount = Math.max(0, p.room.flameCount - 1);
    var spread = .16 + .66 * r.fire;
    p.on = true;
    p.room = r;
    p.roomKey = r.key;
    p.x = r.spotX + (Math.random() - .5) * r.w * spread;
    p.y = r.y + r.h - 16 - Math.random() * 26;
    p.vx = (Math.random() - .5) * 12;
    p.vy = -(34 + Math.random() * 58) * (0.55 + 0.7 * r.fire);
    p.size = (18 + Math.random() * 20) * (0.65 + 0.55 * r.fire);
    p.life = .55 + Math.random() * .55;
    p.age = 0;
    p.phase = Math.random() * 6.283;
    p.sway = 12 + Math.random() * 18;
    p.floor = r.floor;
    p.kind = 0;
    p.rot = 0; p.rotV = 0;
    r.flameCount++;
  }

  function setupFx(S) {
    var canvas = S.ui.root.querySelector('[data-fh-fx]');
    if (!canvas || !canvas.getContext) { S.fx = null; return; }
    var ctx = canvas.getContext('2d');
    S.fx = { canvas: canvas, ctx: ctx, dpr: 1, w: 0, h: 0, sprites: makeSprites() };
    resizeFx(S);
    if ('ResizeObserver' in window) {
      S.ui.ro = new ResizeObserver(function () { resizeFx(S); applyView(S); });
      S.ui.ro.observe(S.ui.box);
    }
    window.addEventListener('resize', S.ui.resizeHandler = function () { resizeFx(S); applyView(S); });
  }

  function makeSmokeSprite(rgb) {
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var x = c.getContext('2d');
    function blob(cx, cy, rr, a) {
      var g = x.createRadialGradient(cx, cy, 1, cx, cy, rr);
      g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')');
      g.addColorStop(.42, 'rgba(' + rgb + ',' + (a * .52) + ')');
      g.addColorStop(.75, 'rgba(' + rgb + ',' + (a * .16) + ')');
      g.addColorStop(1, 'rgba(' + rgb + ',0)');
      x.fillStyle = g;
      x.beginPath();
      x.arc(cx, cy, rr, 0, 6.283);
      x.fill();
    }
    blob(64, 64, 60, .9);
    blob(46, 56, 33, .5);
    blob(82, 74, 30, .45);
    return c;
  }

  function makeGlowSprite(size, rgb) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(' + rgb + ',.95)');
    g.addColorStop(.32, 'rgba(' + rgb + ',.5)');
    g.addColorStop(.66, 'rgba(' + rgb + ',.16)');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    x.fillStyle = g;
    x.fillRect(0, 0, size, size);
    return c;
  }

  function makeFlameSprite(w, h, core) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var x = c.getContext('2d');
    x.beginPath();
    x.moveTo(w * .5, h * .02);
    x.bezierCurveTo(w * .78, h * .22, w * .94, h * .52, w * .5, h * .98);
    x.bezierCurveTo(w * .06, h * .52, w * .22, h * .22, w * .5, h * .02);
    x.closePath();
    var g = x.createRadialGradient(w * .5, h * .72, 2, w * .5, h * .72, w * .64);
    if (core) {
      g.addColorStop(0, 'rgba(255,255,245,.98)');
      g.addColorStop(.34, 'rgba(255,248,180,.92)');
      g.addColorStop(.68, 'rgba(255,214,90,.5)');
      g.addColorStop(1, 'rgba(255,180,40,0)');
    } else {
      g.addColorStop(0, 'rgba(255,242,180,.95)');
      g.addColorStop(.28, 'rgba(255,204,70,.82)');
      g.addColorStop(.56, 'rgba(255,124,22,.58)');
      g.addColorStop(.82, 'rgba(214,32,10,.24)');
      g.addColorStop(1, 'rgba(160,10,0,0)');
    }
    x.fillStyle = g;
    x.fill();
    return c;
  }

  function makeHazeSprite() {
    var c = document.createElement('canvas');
    c.width = 64; c.height = 128;
    var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, 'rgba(26,24,22,.9)');
    g.addColorStop(.34, 'rgba(38,35,32,.62)');
    g.addColorStop(.7, 'rgba(56,52,48,.24)');
    g.addColorStop(1, 'rgba(70,66,60,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 128);
    return c;
  }

  function makeSprites() {
    return {
      flame: makeFlameSprite(96, 150, false),
      flameCore: makeFlameSprite(64, 100, true),
      glow: makeGlowSprite(256, '255,190,80'),
      glowRed: makeGlowSprite(256, '255,64,40'),
      smokeDark: makeSmokeSprite('44,40,36'),
      smokeMid: makeSmokeSprite('86,80,74'),
      smokeLight: makeSmokeSprite('150,146,138'),
      smokePale: makeSmokeSprite('196,192,184'),
      steam: makeSmokeSprite('244,248,250'),
      ember: makeGlowSprite(64, '255,176,64'),
      haze: makeHazeSprite()
    };
  }

  function resizeFx(S) {
    if (!S.fx || !S.ui.box) return;
    var r = S.ui.box.getBoundingClientRect();
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var w = Math.max(1, Math.round(r.width * dpr));
    var h = Math.max(1, Math.round(r.height * dpr));
    if (S.fx.canvas.width !== w || S.fx.canvas.height !== h) {
      S.fx.canvas.width = w;
      S.fx.canvas.height = h;
    }
    S.fx.dpr = dpr; S.fx.w = r.width; S.fx.h = r.height;
  }

  /* ============================ LOGIC ============================ */
  function roomAt(floor, idx) {
    for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].floor === floor && ROOMS[i].id.slice(-1) === String(idx)) return ROOMS[i];
    return null;
  }
  function roomsOnFloor(f) {
    var out = [];
    for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].floor === f) out.push(ROOMS[i]);
    return out;
  }
  function roomById(id) { for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].id === id) return ROOMS[i]; return null; }
  function maxFire(f) {
    var m = 0;
    for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].floor === f && ROOMS[i].fire > m) m = ROOMS[i].fire;
    return m;
  }
  function maxSmoke(f) {
    var m = 0;
    for (var i = 0; i < ROOMS.length; i++) if (ROOMS[i].floor === f && ROOMS[i].smoke > m) m = ROOMS[i].smoke;
    return m;
  }

  function igniteRoom(S, r, why) {
    if (!r || r.state === 'IGNITING' || r.state === 'BURNING') return false;
    r.state = 'IGNITING';
    r.igniteT = 0;
    r.fire = Math.max(r.fire, .018);
    r.smoke = Math.max(r.smoke, .04);
    r.heatDone = r.heatDone || false;
    addLog(S, r.id + ' ' + r.name + ' → IGNITING' + (why ? ' · ' + why : ''), 'warn');
    return true;
  }

  function extinguishRoom(S, r) {
    if (!r || r.fire <= 0) return;
    if (r.state !== 'EXTINGUISHING') {
      r.state = 'EXTINGUISHING';
      addLog(S, r.id + ' → EXTINGUISHING · phun nước', 'ok');
    }
  }

  function updateFire(S, dt) {
    var maxFl = S.reduced ? FLAMES_PER_ROOM_REDUCED : (S.mobile ? FLAMES_PER_ROOM_MOBILE : FLAMES_PER_ROOM);
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      var F = S.floors[r.floor];
      var wet = F.sprinkler || F.manualRoom === r.id;

      if (r.state === 'IGNITING') {
        r.igniteT += dt;
        r.fire = Math.min(1, r.fire + dt * .18);
        if (r.igniteT >= .9 || r.fire >= .12) {
          r.state = 'BURNING';
          addLog(S, r.id + ' → BURNING · lửa lan nhanh', 'hot');
        }
      } else if (r.state === 'BURNING') {
        /* 0 → 1 trong khoảng 10 giây ở tốc độ 1× */
        r.fire = Math.min(1, r.fire + dt * .1);
        if (wet) extinguishRoom(S, r);
      } else if (r.state === 'EXTINGUISHING') {
        if (wet) {
          r.fire = Math.max(0, r.fire - dt * .24);
        } else if (r.fire > .045) {
          r.state = 'BURNING';
          addLog(S, r.id + ' → BURNING · nước đã ngừng', 'warn');
        }
        if (r.fire <= .001) {
          r.fire = 0;
          r.state = 'SAFE';
          addLog(S, r.id + ' → SAFE · đám cháy đã tắt', 'ok');
        }
      }

      /* lan sang phòng kề cùng tầng */
      if (r.state === 'BURNING' && r.fire > .6) {
        r.spreadT += dt;
        if (r.spreadT > 6) {
          r.spreadT = -7;
          var idx = r.id.slice(-1) === '1' ? 1 : 2;
          var other = roomAt(r.floor, idx === 1 ? 2 : 1);
          if (other && other.state === 'SAFE' && Math.random() < .62) {
            igniteRoom(S, other, 'lan từ ' + r.id);
          }
        }
        /* nhiệt xuyên sàn qua cầu thang, trễ ~5 giây */
        if (!r.heatDone && r.floor === 1) {
          r.heatT += dt;
          if (r.heatT >= 5) {
            r.heatDone = true;
            var above = roomAt(2, r.id.slice(-1) === '1' ? 1 : 2);
            if (above && above.state === 'SAFE') {
              igniteRoom(S, above, 'nhiệt qua cầu thang');
              addLog(S, 'Nhiệt xuyên trần qua cầu thang → ' + above.id + ' sau 5,0 s', 'hot');
            }
          }
        }
      }

      /* sinh ngọn lửa mềm, mật độ tăng theo fireLevel */
      if (r.fire > .018) {
        r.flameAcc += dt * (18 + 28 * r.fire) * (S.reduced ? .35 : 1);
        if (r.flameAcc > 2) r.flameAcc = 2;
        while (r.flameAcc >= 1 && r.flameCount < maxFl) {
          r.flameAcc -= 1;
          spawnFlame(S, r);
        }
      } else {
        r.flameAcc = 0;
      }
    }
    updateFlameParticles(S, dt);
  }

  function updateFlameParticles(S, dt) {
    var arr = S.parts.flames.items, cap = S.parts.flames.cap;
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      p.age += dt;
      if (p.age >= p.life) {
        p.on = false;
        if (p.room) p.room.flameCount = Math.max(0, p.room.flameCount - 1);
        continue;
      }
      p.y += p.vy * dt;
      p.x += Math.sin(p.age * 6.5 + p.phase) * p.sway * dt + p.vx * dt;
      p.vy -= 7 * dt;
    }
  }

  function updateSmoke(S, dt) {
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      var F = S.floors[r.floor];
      var wet = F.sprinkler || F.manualRoom === r.id;
      var target = r.fire > .012 ? Math.min(1, r.fire * 1.15 + .05) : 0;
      var rate = target > r.smoke ? .58 : (F.sprinkler ? .5 : .22);
      r.smoke += (target - r.smoke) * Math.min(1, dt * rate);
      if (r.smoke < .001) r.smoke = 0;

      if (r.fire > .015) {
        r.smokeAcc += dt * (1.7 + 7.2 * r.fire) * (S.reduced ? .45 : 1);
        if (r.smokeAcc > 4) r.smokeAcc = 4;
        while (r.smokeAcc >= 1) {
          r.smokeAcc -= 1;
          spawnRoomSmoke(S, r);
        }
      }
      if (!S.reduced && r.fire > .07) {
        r.emberAcc += dt * (8 + 24 * r.fire);
        if (r.emberAcc > 4) r.emberAcc = 4;
        while (r.emberAcc >= 1) {
          r.emberAcc -= 1;
          spawnEmber(S, r);
        }
      }
      if (wet && r.fire > .008) {
        r.steamAcc += dt * (7 + 12 * r.fire);
        if (r.steamAcc > 4) r.steamAcc = 4;
        while (r.steamAcc >= 1) {
          r.steamAcc -= 1;
          spawnSteam(S, r);
        }
      }
    }

    var hot1 = maxFire(1), hot2 = maxFire(2), smoky2 = maxSmoke(2);
    if (hot1 > .1) {
      S.stairAcc += dt * (.6 + 2.6 * hot1) * (S.reduced ? .4 : 1);
      if (S.stairAcc > 3) S.stairAcc = 3;
      while (S.stairAcc >= 1) {
        S.stairAcc -= 1;
        spawnStairSmoke(S);
      }
    }
    if (hot2 > .12 || smoky2 > .35) {
      S.roofAcc += dt * (1 + 4 * hot2 + 1.4 * smoky2) * (S.reduced ? .5 : 1);
      if (S.roofAcc > 3) S.roofAcc = 3;
      while (S.roofAcc >= 1) {
        S.roofAcc -= 1;
        spawnRoofPlume(S);
      }
    }

    updateSmokeParticles(S, dt);
    updateEmbers(S, dt);
    updateSteam(S, dt);
  }

  function spawnRoomSmoke(S, r) {
    var mode = 'room';
    var tx = r.cx, ty = r.y + 12;
    var escaped = false, outDir = 1;
    var pick = Math.random();
    if (pick < .15) {
      mode = 'window';
      tx = r.win.x + r.win.w / 2;
      ty = r.win.y + r.win.h / 2;
      outDir = tx < r.cx ? -1 : 1;
    } else if (pick < .24 && r.floor === 2) {
      mode = 'roof';
      escaped = true;
      tx = 460;
      ty = 30;
    }
    var rand = Math.random();
    spawnFx(S.parts.smoke, {
      x: r.spotX + (Math.random() - .5) * r.w * (.2 + .55 * r.fire),
      y: r.y + r.h - 20 - Math.random() * 30,
      r: 10,
      rMax: 58 + rand * 16,
      life: 2.8 + rand * 1.6,
      vy: 20 + Math.random() * 18,
      drift: (Math.random() - .5) * 18,
      seed: Math.random() * 6.283,
      rot: Math.random() * 6.283,
      rotV: (Math.random() - .5) * .5,
      floor: r.floor,
      roomKey: r.key,
      mode: mode,
      escaped: escaped,
      outDir: outDir,
      targetX: tx,
      targetY: ty,
      ceilY: r.y + 4,
      dark: clamp(r.fire * 1.2, 0, 1),
      kind: 1
    });
  }

  function spawnStairSmoke(S) {
    var rand = Math.random();
    spawnFx(S.parts.smoke, {
      x: 460 + (Math.random() - .5) * 40,
      y: FLOOR[1].top + 24 + Math.random() * 50,
      r: 10,
      rMax: 64 + rand * 14,
      life: 3.4 + rand * 1.2,
      vy: 26 + Math.random() * 16,
      drift: (Math.random() - .5) * 12,
      seed: Math.random() * 6.283,
      rot: Math.random() * 6.283,
      rotV: (Math.random() - .5) * .45,
      floor: 1,
      roomKey: '',
      mode: 'stairUp',
      escaped: true,
      targetX: 460,
      targetY: -60,
      ceilY: -60,
      dark: 1,
      kind: 1
    });
  }

  function spawnRoofPlume(S) {
    var rand = Math.random();
    var fromRidge = Math.random() < .55;
    spawnFx(S.parts.smoke, {
      x: fromRidge ? 460 + (Math.random() - .5) * 80 : 763 + (Math.random() - .5) * 24,
      y: fromRidge ? 36 + Math.random() * 16 : 70 + Math.random() * 14,
      r: 12,
      rMax: 70 + rand * 20,
      life: 3.6 + rand * 1.4,
      vy: 28 + Math.random() * 18,
      drift: (Math.random() - .5) * 18,
      seed: Math.random() * 6.283,
      rot: Math.random() * 6.283,
      rotV: (Math.random() - .5) * .4,
      floor: 2,
      roomKey: '',
      mode: 'roof',
      escaped: true,
      targetX: 520,
      targetY: -100,
      ceilY: -100,
      dark: 1,
      kind: 3
    });
  }

  function spawnEmber(S, r) {
    var rand = Math.random();
    spawnFx(S.parts.embers, {
      x: r.spotX + (Math.random() - .5) * r.w * (.3 + .5 * r.fire),
      y: r.y + r.h - 12 - Math.random() * 20,
      r: 1.4 + Math.random() * 2,
      life: .7 + Math.random() * 1.1,
      vy: -(30 + Math.random() * 50),
      vx: (Math.random() - .5) * 28,
      drift: (Math.random() - .5) * 12,
      seed: Math.random() * 6.283,
      floor: r.floor,
      roomKey: r.key,
      floorY: r.y + r.h - 6,
      land: rand < .28,
      kind: 2
    });
  }

  function spawnSteam(S, r) {
    var rand = Math.random();
    spawnFx(S.parts.steam, {
      x: r.spotX + (Math.random() - .5) * r.w * .5,
      y: r.y + r.h - 24 - Math.random() * 14,
      r: 5,
      rMax: 26 + rand * 22,
      life: 1.5 + rand * 1.5,
      vy: 22 + Math.random() * 20,
      drift: (Math.random() - .5) * 14,
      seed: Math.random() * 6.283,
      rot: Math.random() * 6.283,
      rotV: (Math.random() - .5) * .8,
      floor: r.floor,
      roomKey: r.key,
      mode: 'steam',
      ceilY: r.y + 3,
      kind: 4
    });
  }

  function updateSmokeParticles(S, dt) {
    var arr = S.parts.smoke.items, cap = S.parts.smoke.cap;
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      p.age += dt;
      if (p.age >= p.life) { p.on = false; continue; }
      p.rot += p.rotV * dt;
      var wob = Math.sin(p.age * 2.2 + p.seed) * 8;
      if (p.mode === 'window') {
        if (!p.escaped) {
          p.x += (p.targetX - p.x) * Math.min(1, dt * 1.4);
          p.y += (p.targetY - p.y) * Math.min(1, dt * 1.1);
          if (Math.abs(p.x - p.targetX) < 10 && Math.abs(p.y - p.targetY) < 10) {
            p.escaped = true;
            p.mode = 'windowOut';
          }
        }
      } else if (p.mode === 'windowOut') {
        p.x += p.outDir * (26 + Math.abs(p.drift)) * dt + S.wind * dt;
        p.y -= p.vy * .5 * dt;
      } else if (p.mode === 'stairUp') {
        p.x += wob * dt + p.drift * .4 * dt;
        p.y -= p.vy * dt;
      } else if (p.mode === 'roof') {
        p.x += (S.wind + p.drift) * dt + wob * dt;
        p.y -= p.vy * dt;
      } else {
        p.x += wob * dt + p.drift * dt;
        p.y -= p.vy * dt;
        if (p.y < p.ceilY + 14) {
          p.y = p.ceilY + 14;
          p.x += (p.targetX - p.x) * Math.min(1, dt * .45);
        }
      }
      p.r = 10 + (p.rMax - 10) * (1 - Math.exp(-p.age * .6));
    }
  }

  function updateEmbers(S, dt) {
    var arr = S.parts.embers.items, cap = S.parts.embers.cap;
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      p.age += dt;
      if (p.age >= p.life) { p.on = false; continue; }
      p.vy += 34 * dt;
      p.x += (p.vx + Math.sin(p.age * 7 + p.seed) * 12) * dt;
      p.y += p.vy * dt;
      if (p.land && p.y >= p.floorY) {
        p.y = p.floorY;
        p.vy = -Math.abs(p.vy) * .22;
        p.vx *= .62;
        if (Math.abs(p.vy) < 8) p.land = false;
      }
    }
  }

  function updateSteam(S, dt) {
    var arr = S.parts.steam.items, cap = S.parts.steam.cap;
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      p.age += dt;
      if (p.age >= p.life) { p.on = false; continue; }
      p.rot += p.rotV * dt;
      p.y -= p.vy * dt;
      p.x += Math.sin(p.age * 3.1 + p.seed) * 9 * dt + p.drift * dt;
      p.r = 5 + (p.rMax - 5) * (1 - Math.exp(-p.age * .7));
    }
  }

  /* ============================ NHẬT KÝ ============================ */
  function fmtClock(t) {
    var s = Math.floor(t), m = Math.floor(s / 60);
    s = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function addLog(S, msg, cls) {
    S.log.push({ t: S.t, msg: msg, cls: cls || '' });
    if (S.log.length > 50) S.log.shift();
    if (!S.ui || !S.ui.serial) return;
    var d = document.createElement('div');
    if (cls) d.className = cls;
    var stamp = document.createElement('span');
    stamp.className = 't';
    stamp.textContent = '[' + fmtClock(S.t) + '] ';
    d.appendChild(stamp);
    d.appendChild(document.createTextNode(msg));
    S.ui.serial.appendChild(d);
    while (S.ui.serial.childNodes.length > 50) S.ui.serial.removeChild(S.ui.serial.firstChild);
    S.ui.serial.scrollTop = S.ui.serial.scrollHeight;
  }

  /* ============================ CẢM BIẾN ============================ */
  function updateSensors(S, dt) {
    for (var f = 1; f <= 2; f++) {
      var F = S.floors[f];
      if (F.underT == null) F.underT = 0;
      if (F.adc == null) F.adc = 0;
      var sm = maxSmoke(f), fr = maxFire(f);
      var target = 95 + sm * 2250 + fr * 620;
      F.adc += (target - F.adc) * Math.min(1, dt * 1.9);
      var noise = Math.sin(S.t * 6.1 + f * 2.3) * 9 + Math.sin(S.t * 15.7 + f) * 5;
      F.sensor = clamp(Math.round(F.adc + noise + (fr > .02 ? 28 : 0)), 0, 4095);
      var thr = S.threshold, hys = 200;

      if (!F.alarm) {
        if (F.sensor >= thr) {
          F.overT += dt;
          if (F.overT >= .45) {
            F.alarm = true;
            F.overT = 0; F.underT = 0;
            addLog(S, 'TẦNG ' + f + ' · ADC ' + F.sensor + ' ≥ ' + thr + ' → BÁO ĐỘNG', 'hot');
            S.shakeT = .35;
          }
        } else {
          F.overT = Math.max(0, F.overT - dt * 2);
        }
      } else {
        if (F.sensor <= thr - hys) {
          F.underT += dt;
          if (F.underT >= 1.1) {
            F.alarm = false;
            F.underT = 0; F.overT = 0;
            addLog(S, 'TẦNG ' + f + ' · ADC ' + F.sensor + ' < ' + (thr - hys) + ' → HẾT BÁO ĐỘNG', 'ok');
          }
        } else {
          F.underT = Math.max(0, F.underT - dt * 2);
        }
      }
    }
  }

  /* ============================ BÁO ĐỘNG ============================ */
  var _lastBanner = '', _lastChip = { 1: '', 2: '' };

  function updateAlarm(S, dt) {
    var F1 = S.floors[1], F2 = S.floors[2];
    var on1 = F1.alarm, on2 = F2.alarm;
    var pulse = .5 + .5 * Math.sin(S.t * 25.1327);   /* 4 Hz */
    var ui = S.ui;
    if (!ui) return;

    for (var f = 1; f <= 2; f++) {
      var on = S.floors[f].alarm;
      var glow = ui.alarmGlow[f], lens = ui.alarmLens[f], waves = ui.alarmWaves[f];
      var label = ui.alarmLabel[f], border = ui.border[f], vig = ui.vig[f], led = ui.sensorLed[f];
      if (glow) glow.setAttribute('opacity', on ? (.45 + .55 * pulse).toFixed(3) : '0');
      if (lens) lens.setAttribute('fill', on ? (pulse > .5 ? '#ff6a55' : '#c0281c') : '#7a1b13');
      if (waves) waves.setAttribute('opacity', on ? '1' : '0');
      if (label) label.setAttribute('opacity', on ? '1' : '0');
      if (border) border.setAttribute('opacity', on ? (.2 + .65 * pulse).toFixed(3) : '0');
      if (vig) vig.setAttribute('opacity', on ? (.3 + .5 * pulse).toFixed(3) : '0');
      if (led) led.setAttribute('fill', on ? '#ff4d3d' : '#36d070');

      var chip = ui.chips[f];
      if (chip) {
        var fireF = maxFire(f);
        var st = on ? 'bad' : (fireF > .02 ? 'warn' : 'ok');
        var txt = on ? 'BÁO ĐỘNG' : (fireF > .02 ? 'CÓ CHÁY' : 'AN TOÀN');
        if (_lastChip[f] !== st + txt) {
          _lastChip[f] = st + txt;
          chip.className = 'fh-fchip' + (st === 'ok' ? '' : ' ' + st);
          var b = chip.querySelector('b');
          if (b) b.textContent = txt;
        }
      }
    }

    var banner = '';
    if (on1 && on2) banner = '🔥 CHÁY TẦNG 1 & TẦNG 2';
    else if (on1) banner = '🔥 CHÁY TẦNG 1';
    else if (on2) banner = '🔥 CHÁY TẦNG 2';
    if (banner !== _lastBanner) {
      _lastBanner = banner;
      if (ui.banner) {
        ui.banner.hidden = !banner;
        if (banner) ui.bannerText.textContent = banner;
      }
    }

    if (S.shakeT > 0) {
      S.shakeT -= (dt || .016);
      if (ui.box && !ui.box.classList.contains('fh-shake')) ui.box.classList.add('fh-shake');
      if (S.shakeT <= 0) {
        S.shakeT = 0;
        if (ui.box) ui.box.classList.remove('fh-shake');
      }
    }
  }

  /* ============================ ÂM THANH ============================ */
  function ensureAudio(S) {
    if (S.audioReady) {
      if (S.sound && S.sound.ctx.state === 'suspended') {
        try { S.sound.ctx.resume(); } catch (e) {}
      }
      return true;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      var ctx = new AC();
      var master = ctx.createGain();
      master.gain.value = S.muted ? 0 : 1;
      master.connect(ctx.destination);
      S.sound = { ctx: ctx, master: master, floors: {} };
      S.audioReady = true;
      if (ctx.state === 'suspended') {
        try { ctx.resume(); } catch (e) {}
      }
      syncAudioBtn(S);
      return true;
    } catch (e) {
      return false;
    }
  }

  function startSiren(S, f) {
    var snd = S.sound;
    if (!snd || snd.floors[f]) return;
    var ctx = snd.ctx;
    try {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = f === 2 ? 1000 : 800;
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(snd.master);
      osc.start();
      gain.gain.setTargetAtTime(.3, ctx.currentTime, .02);
      snd.floors[f] = {
        osc: osc, gain: gain,
        next: ctx.currentTime + .4,
        hi: f === 2
      };
    } catch (e) {}
  }

  function stopSiren(S, f) {
    var snd = S.sound;
    if (!snd) return;
    var st = snd.floors[f];
    if (!st) return;
    delete snd.floors[f];
    var now = snd.ctx.currentTime;
    try {
      st.gain.gain.cancelScheduledValues(now);
      st.gain.gain.setTargetAtTime(0, now, .012);
      st.osc.stop(now + .06);
    } catch (e) {}
  }

  function stopAllSirens(S) {
    if (!S.sound) return;
    stopSiren(S, 1);
    stopSiren(S, 2);
  }

  function updateAudio(S) {
    if (!S.audioReady || !S.sound) return;
    if (S.muted || S.paused) { stopAllSirens(S); return; }
    var snd = S.sound, ctx = snd.ctx;
    for (var f = 1; f <= 2; f++) {
      if (!S.floors[f].alarm) { stopSiren(S, f); continue; }
      if (!snd.floors[f]) startSiren(S, f);
      var st = snd.floors[f];
      if (!st) continue;
      var guard = 0;
      while (ctx.currentTime >= st.next && guard++ < 8) {
        st.hi = !st.hi;
        try { st.osc.frequency.setValueAtTime(st.hi ? 1000 : 800, st.next); } catch (e) {}
        st.next += .4;
      }
    }
  }

  function syncAudioBtn(S) {
    if (!S.ui || !S.ui.root) return;
    var btn = S.ui.root.querySelector('[data-act="mute"]');
    var hint = S.ui.root.querySelector('[data-audio-hint]');
    if (btn) {
      btn.textContent = S.muted ? '🔇 Bật âm thanh' : '🔊 Tắt âm thanh';
      btn.setAttribute('aria-pressed', S.muted ? 'false' : 'true');
      btn.setAttribute('aria-label', S.muted ? 'Bật âm thanh' : 'Tắt âm thanh');
    }
    if (hint) hint.hidden = !!S.audioReady;
  }

  function setMuted(S, muted) {
    S.muted = !!muted;
    if (S.sound) {
      var g = S.sound.master.gain, now = S.sound.ctx.currentTime;
      try {
        g.cancelScheduledValues(now);
        g.setTargetAtTime(S.muted ? 0 : 1, now, .02);
      } catch (e) {}
    }
    if (S.muted) stopAllSirens(S);
    syncAudioBtn(S);
  }

  /* ============================ KHUNG NHÌN ============================ */
  function applyView(S) {
    var v = S.view;
    v.zoom = clamp(v.zoom || 1, .7, 3.2);
    var w = VIEW.w / v.zoom, h = VIEW.h / v.zoom;
    var cx = VIEW.x + VIEW.w / 2 + v.tx;
    var cy = VIEW.y + VIEW.h / 2 + v.ty;
    var x = clamp(cx - w / 2, VIEW.x - 40, VIEW.x + VIEW.w - w + 40);
    var y = clamp(cy - h / 2, VIEW.y - 40, VIEW.y + VIEW.h - h + 40);
    v.vb = { x: x, y: y, w: w, h: h };
    var vb = x.toFixed(2) + ' ' + y.toFixed(2) + ' ' + w.toFixed(2) + ' ' + h.toFixed(2);
    if (S.ui) {
      S.ui.svg.setAttribute('viewBox', vb);
      S.ui.overlay.setAttribute('viewBox', vb);
      if (S.ui.zoomLabel) S.ui.zoomLabel.textContent = Math.round(v.zoom * 100) + '%';
    }
  }

  function resetView(S) {
    S.view.zoom = 1; S.view.tx = 0; S.view.ty = 0;
    applyView(S);
  }

  function clientToScene(S, clientX, clientY) {
    var rect = S.ui.box.getBoundingClientRect();
    var vb = S.view.vb || { x: VIEW.x, y: VIEW.y, w: VIEW.w, h: VIEW.h };
    var scale = Math.min(rect.width / vb.w, rect.height / vb.h);
    var ox = (rect.width - vb.w * scale) / 2;
    var oy = (rect.height - vb.h * scale) / 2;
    return {
      x: vb.x + (clientX - rect.left - ox) / scale,
      y: vb.y + (clientY - rect.top - oy) / scale
    };
  }

  function zoomAt(S, factor, clientX, clientY) {
    var before = clientToScene(S, clientX, clientY);
    var vb = S.view.vb;
    var rx = (before.x - vb.x) / vb.w;
    var ry = (before.y - vb.y) / vb.h;
    var nz = clamp(S.view.zoom * factor, .7, 3.2);
    var nw = VIEW.w / nz, nh = VIEW.h / nz;
    var nx = before.x - rx * nw;
    var ny = before.y - ry * nh;
    S.view.zoom = nz;
    S.view.tx = (nx + nw / 2) - (VIEW.x + VIEW.w / 2);
    S.view.ty = (ny + nh / 2) - (VIEW.y + VIEW.h / 2);
    applyView(S);
  }

  /* ============================ VẼ HIỆU ỨNG ============================ */
  function sceneTransform(S) {
    var fx = S.fx, vb = S.view.vb;
    if (!vb) return;
    var scale = Math.min(fx.w / vb.w, fx.h / vb.h);
    var ox = (fx.w - vb.w * scale) / 2 - vb.x * scale;
    var oy = (fx.h - vb.h * scale) / 2 - vb.y * scale;
    var d = scale * fx.dpr;
    fx.ctx.setTransform(d, 0, 0, d, ox * fx.dpr, oy * fx.dpr);
  }

  function drawRoomGlow(S, ctx) {
    var sp = S.fx.sprites;
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      if (r.fire <= .015) continue;
      var flick = .72 + .28 * Math.sin(S.t * 11.3 + r.phase) * Math.sin(S.t * 5.1 + r.phase * 2);
      var a = r.fire * (.5 + .5 * flick);
      var w = r.w * (.55 + .45 * r.fire);
      var h = r.h * (.55 + .35 * r.fire);
      ctx.globalAlpha = clamp(a * .62, 0, .85);
      ctx.drawImage(sp.glow, r.spotX - w / 2, r.y + r.h - h * .74, w, h);
      ctx.globalAlpha = clamp(a * .3, 0, .5);
      ctx.drawImage(sp.glowRed, r.spotX - w * .34, r.y + r.h - h * .6, w * .68, h * .68);
      /* quầng sáng mạnh ngay trên sàn */
      ctx.globalAlpha = clamp(r.fire * .55, 0, .7);
      var fw = r.w * (.32 + .22 * r.fire), fh = r.h * (.13 + .06 * r.fire);
      ctx.drawImage(sp.glow, r.spotX - fw / 2, r.y + r.h - fh * .82, fw, fh);
      /* cột sáng phía trên đám cháy để các ngọn lửa hòa thành một khối */
      ctx.globalAlpha = clamp(r.fire * .5, 0, .65);
      var cw = r.w * (.18 + .12 * r.fire), ch = r.h * (.5 + .28 * r.fire);
      ctx.drawImage(sp.glow, r.spotX - cw / 2, r.y + r.h - ch, cw, ch);
    }
    ctx.globalAlpha = 1;
  }

  function drawHaze(S, ctx) {
    var sp = S.fx.sprites;
    ctx.globalCompositeOperation = 'source-over';
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      if (r.smoke <= .03) continue;
      var k = clamp(r.smoke, 0, 1);
      var h = r.h * (.3 + .52 * k);
      ctx.globalAlpha = .3 * k;
      ctx.drawImage(sp.haze, r.x + 2, r.y + 1, r.w - 4, h);
    }
    ctx.globalAlpha = 1;
  }

  function smokeSpriteFor(S, p) {
    var sp = S.fx.sprites;
    if (p.dark > .68) return sp.smokeDark;
    if (p.dark > .34) return sp.smokeMid;
    if (p.dark > .12) return sp.smokeLight;
    return sp.smokePale;
  }

  function drawSmoke(S, ctx) {
    var arr = S.parts.smoke.items, cap = S.parts.smoke.cap;
    ctx.globalCompositeOperation = 'source-over';
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      var t = p.age / p.life;
      if (t >= 1) continue;
      var a = .7 * Math.pow(1 - t, 1.35) * Math.min(1, p.age * 4.5);
      if (a <= .004) continue;
      var r = p.r;
      ctx.globalAlpha = a;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.drawImage(smokeSpriteFor(S, p), -r, -r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawSteam(S, ctx) {
    var arr = S.parts.steam.items, cap = S.parts.steam.cap;
    var sp = S.fx.sprites;
    ctx.globalCompositeOperation = 'source-over';
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      var t = p.age / p.life;
      if (t >= 1) continue;
      var a = .55 * Math.pow(1 - t, 1.2) * Math.min(1, p.age * 3.2);
      if (a <= .004) continue;
      var r = p.r;
      ctx.globalAlpha = a;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.drawImage(sp.steam, -r, -r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function drawFlames(S, ctx) {
    var arr = S.parts.flames.items, cap = S.parts.flames.cap;
    var sp = S.fx.sprites;
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      var t = p.age / p.life;
      if (t >= 1) continue;
      var k = Math.min(1, t * 6) * (1 - t * t);
      if (k <= .012) continue;
      var s = p.size * (.55 + .8 * k);
      var a = .86 * Math.min(1, t * 8) * Math.pow(1 - t, 1.05);
      var dx = Math.sin(p.age * 5.6 + p.phase) * s * .18;
      var w = s * 1.12, h = s * 1.86;
      var x = p.x + dx - w / 2;
      var y = p.y - h * .92;
      ctx.globalAlpha = a;
      ctx.drawImage(sp.flame, x, y, w, h);
      if ((i & 1) === 0) {
        ctx.globalAlpha = a * .9;
        ctx.drawImage(sp.flameCore, x + w * .22, y + h * .34, w * .56, h * .62);
      }
    }
    ctx.globalAlpha = 1;
  }

  function drawEmbers(S, ctx) {
    var arr = S.parts.embers.items, cap = S.parts.embers.cap;
    var sp = S.fx.sprites;
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < cap; i++) {
      var p = arr[i];
      if (!p.on) continue;
      var t = p.age / p.life;
      if (t >= 1) continue;
      var a = (1 - t) * (.55 + .45 * Math.sin(p.age * 21 + p.seed));
      if (a <= .02) continue;
      var r = p.r * 5.2;
      ctx.globalAlpha = clamp(a, 0, .95);
      ctx.drawImage(sp.ember, p.x - r / 2, p.y - r / 2, r, r);
    }
    ctx.globalAlpha = 1;
  }

  function updateRoomVisuals(S) {
    var ui = S.ui;
    if (!ui) return;
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      var fire = clamp(r.fire, 0, 1), smoke = clamp(r.smoke, 0, 1);
      var flick = .78 + .22 * Math.sin(S.t * 12.7 + r.phase) * Math.sin(S.t * 4.3 + r.phase);
      if (ui.firelight[r.key]) {
        ui.firelight[r.key].setAttribute('opacity', (fire * (.42 + .28 * flick)).toFixed(3));
      }
      if (ui.char[r.key]) {
        ui.char[r.key].setAttribute('opacity', (clamp((fire - .18) / .82, 0, 1) * .42).toFixed(3));
      }
      if (ui.soot[r.key]) {
        ui.soot[r.key].setAttribute('opacity', (clamp((fire - .35) / .65, 0, 1) * .4).toFixed(3));
      }
      if (ui.winGlow[r.key]) {
        ui.winGlow[r.key].setAttribute('opacity', (fire * (.6 + .4 * flick)).toFixed(3));
      }
      if (ui.haze[r.key]) {
        ui.haze[r.key].setAttribute('opacity', (smoke * .3).toFixed(3));
      }
      if (ui.smokeTint[r.key]) {
        ui.smokeTint[r.key].setAttribute('opacity', (smoke * .2).toFixed(3));
      }
      if (ui.furn[r.key]) {
        var br = 1 - .5 * fire;
        if (Math.abs((r._br || 1) - br) > .012) {
          r._br = br;
          ui.furn[r.key].setAttribute('style', 'filter:brightness(' + br.toFixed(2) + ') saturate(' + (1 - .35 * fire).toFixed(2) + ')');
        }
      }
    }
  }

  function render(S) {
    if (!S.fx) return;
    var fx = S.fx, ctx = fx.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, fx.canvas.width, fx.canvas.height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    sceneTransform(S);
    drawRoomGlow(S, ctx);
    drawHaze(S, ctx);
    drawSmoke(S, ctx);
    drawSteam(S, ctx);
    drawFlames(S, ctx);
    drawEmbers(S, ctx);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    updateRoomVisuals(S);
  }

  /* ============================ BẢNG TRẠNG THÁI ============================ */
  function renderStatus(S) {
    var ui = S.ui;
    if (!ui) return;
    if (!ui.thrOut) ui.thrOut = ui.root.querySelector('[data-threshold-out]');
    if (ui.thrOut && ui.thrOut.textContent !== String(S.threshold)) ui.thrOut.textContent = S.threshold;

    for (var f = 1; f <= 2; f++) {
      var F = S.floors[f], card = ui.cards[f];
      if (!card) continue;
      var fireF = maxFire(f);
      var on = F.alarm;
      var txt = on ? 'BÁO ĐỘNG' : (fireF > .02 ? 'CÓ CHÁY' : 'AN TOÀN');
      var cls = 'fh-chip' + (on ? ' bad' : (fireF > .02 ? ' warn' : ''));
      if (card.state.textContent !== txt) card.state.textContent = txt;
      if (card.state.className !== cls) card.state.className = cls;
      if (card.adc.textContent !== String(F.sensor)) card.adc.textContent = F.sensor;
      card.fill.style.width = (F.sensor / 4095 * 100).toFixed(2) + '%';
      card.thr.style.left = (S.threshold / 4095 * 100).toFixed(2) + '%';
      var bz = on ? 'ON' : 'OFF';
      if (card.buzzer.textContent !== bz) card.buzzer.textContent = bz;
      if (card.led.textContent !== bz) card.led.textContent = bz;
      card.buzzer.className = on ? '' : 'off';
      card.led.className = on ? '' : 'off';
    }
    if (ui.oled1) {
      var o1 = 'T1 ' + pad4(S.floors[1].sensor);
      if (ui.oled1.textContent !== o1) ui.oled1.textContent = o1;
    }
    if (ui.oled2) {
      var o2 = 'T2 ' + pad4(S.floors[2].sensor);
      if (ui.oled2.textContent !== o2) ui.oled2.textContent = o2;
    }
  }

  /* ============================ TƯƠNG TÁC ============================ */
  function setSmokeSeg(S, v) {
    var btns = S.ui.root.querySelectorAll('[data-smoke-floor]');
    for (var i = 0; i < btns.length; i++) {
      var on = +btns[i].getAttribute('data-smoke-floor') === v;
      btns[i].classList.toggle('on', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function setSpeedSeg(S, v) {
    var btns = S.ui.root.querySelectorAll('[data-speed]');
    for (var i = 0; i < btns.length; i++) {
      var on = +btns[i].getAttribute('data-speed') === v;
      btns[i].classList.toggle('on', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function clearFires(S) {
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      r.fire = 0; r.smoke = 0; r.state = 'SAFE';
      r.spreadT = 0; r.heatT = 0; r.heatDone = false;
      r.flameCount = 0; r.flameAcc = 0; r.smokeAcc = 0; r.emberAcc = 0; r.steamAcc = 0;
    }
    for (var f = 1; f <= 2; f++) {
      S.floors[f].alarm = false;
      S.floors[f].overT = 0;
      S.floors[f].underT = 0;
    }
    stopAllSirens(S);
    updateAlarm(S, 0);
    renderStatus(S);
  }

  function toggleSprinkler(S, f) {
    var F = S.floors[f];
    F.sprinkler = !F.sprinkler;
    var btn = S.ui.root.querySelector('[data-act="sprinkler' + f + '"]');
    if (btn) btn.setAttribute('aria-pressed', F.sprinkler ? 'true' : 'false');
    addLog(S, 'TẦNG ' + f + ' · phun nước ' + (F.sprinkler ? 'BẬT' : 'TẮT'), F.sprinkler ? 'ok' : '');
    if (F.sprinkler) {
      var rs = roomsOnFloor(f);
      for (var i = 0; i < rs.length; i++) if (rs[i].fire > .01) extinguishRoom(S, rs[i]);
    }
  }

  function updateWater(S) {
    var ui = S.ui;
    if (!ui) return;
    for (var f = 1; f <= 2; f++) {
      var d = ui.drops[f];
      if (!d) continue;
      var show = S.floors[f].sprinkler || !!S.floors[f].manualRoom;
      d.group.setAttribute('opacity', show ? '1' : '0');
      if (!show) continue;
      for (var i = 0; i < d.items.length; i++) {
        var it = d.items[i];
        var ph = (S.t * 1.55 + it.seed * .41) % 1;
        var y = d.top + 12 + ph * (d.bottom - d.top - 18);
        var x = it.head + Math.sin(it.seed + ph * 7) * 16;
        it.el.setAttribute('x1', x.toFixed(1));
        it.el.setAttribute('y1', y.toFixed(1));
        it.el.setAttribute('x2', (x + 1.5).toFixed(1));
        it.el.setAttribute('y2', (y + 13).toFixed(1));
        it.el.setAttribute('opacity', (.62 * (1 - ph * .78)).toFixed(2));
      }
    }
  }

  function bindUI(S) {
    var root = S.ui.root, box = S.ui.box, viewport = S.ui.viewport;
    if (!root || !box) return;

    /* Mở khóa âm thanh ở lần chạm đầu tiên (quy định của trình duyệt) */
    function unlock() {
      if (S.audioReady) return;
      if (ensureAudio(S)) syncAudioBtn(S);
    }
    root.addEventListener('pointerdown', unlock, true);
    root.addEventListener('keydown', unlock, true);

    /* Nguồn khói / cháy */
    var smokeBtns = root.querySelectorAll('[data-smoke-floor]');
    for (var i = 0; i < smokeBtns.length; i++) {
      smokeBtns[i].addEventListener('click', function (e) {
        var v = +e.currentTarget.getAttribute('data-smoke-floor');
        S.smokeSel = v;
        setSmokeSeg(S, v);
        if (v === 0) {
          clearFires(S);
          addLog(S, 'Đã tắt nguồn cháy · tất cả phòng trở về SAFE', 'ok');
        } else {
          var r = roomAt(v, 1);
          if (r && r.state === 'SAFE') {
            igniteRoom(S, r, 'nguồn thử tầng ' + v);
            addLog(S, 'Nguồn cháy tầng ' + v + ' → ' + r.id, 'warn');
          }
        }
      });
    }

    /* Ngưỡng */
    var thr = root.querySelector('[data-threshold]');
    if (thr) {
      thr.addEventListener('input', function () {
        S.threshold = +thr.value;
        renderStatus(S);
      });
      thr.addEventListener('change', function () {
        addLog(S, 'Ngưỡng báo cháy → ' + S.threshold + ' · trễ 200', 'warn');
      });
    }

    /* Tốc độ */
    var spBtns = root.querySelectorAll('[data-speed]');
    for (var j = 0; j < spBtns.length; j++) {
      spBtns[j].addEventListener('click', function (e) {
        var v = +e.currentTarget.getAttribute('data-speed');
        S.speed = v;
        setSpeedSeg(S, v);
        addLog(S, 'Tốc độ mô phỏng ×' + String(v).replace('.', ','));
      });
    }

    /* Nút hành động */
    var pauseBtn = root.querySelector('[data-act="pause"]');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        S.paused = !S.paused;
        pauseBtn.textContent = S.paused ? '▶ Tiếp tục' : '⏸ Tạm dừng';
        pauseBtn.setAttribute('aria-pressed', S.paused ? 'true' : 'false');
        if (S.paused) stopAllSirens(S);
        addLog(S, S.paused ? 'Tạm dừng mô phỏng' : 'Tiếp tục mô phỏng');
      });
    }
    var sp1 = root.querySelector('[data-act="sprinkler1"]');
    if (sp1) sp1.addEventListener('click', function () { toggleSprinkler(S, 1); });
    var sp2 = root.querySelector('[data-act="sprinkler2"]');
    if (sp2) sp2.addEventListener('click', function () { toggleSprinkler(S, 2); });
    var resetBtn = root.querySelector('[data-act="reset"]');
    if (resetBtn) resetBtn.addEventListener('click', function () { resetAll(S); });
    var muteBtn = root.querySelector('[data-act="mute"]');
    if (muteBtn) muteBtn.addEventListener('click', function () {
      setMuted(S, !S.muted);
      if (!S.muted) addLog(S, 'Còi báo cháy: BẬT âm thanh', 'ok');
      else addLog(S, 'Còi báo cháy: TẮT âm thanh');
    });

    /* Thu phóng */
    function centerZoom(factor) {
      var r = box.getBoundingClientRect();
      zoomAt(S, factor, r.left + r.width / 2, r.top + r.height / 2);
    }
    var zin = root.querySelector('[data-zoom="in"]');
    if (zin) zin.addEventListener('click', function () { centerZoom(1.25); });
    var zout = root.querySelector('[data-zoom="out"]');
    if (zout) zout.addEventListener('click', function () { centerZoom(.8); });
    var zreset = root.querySelector('[data-view-reset]');
    if (zreset) zreset.addEventListener('click', function () { resetView(S); });

    /* Toàn màn hình */
    var fsBtn = root.querySelector('[data-fs]');
    if (fsBtn) fsBtn.addEventListener('click', function () { toggleFullscreen(S); });
    if (document.addEventListener) {
      S.ui.fsHandler = function () {
        var on = document.fullscreenElement === root || document.webkitFullscreenElement === root;
        if (fsBtn) fsBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        setTimeout(function () { resizeFx(S); applyView(S); }, 60);
      };
      document.addEventListener('fullscreenchange', S.ui.fsHandler);
      document.addEventListener('webkitfullscreenchange', S.ui.fsHandler);
    }
    if (document.addEventListener) {
      S.ui.visHandler = function () {
        if (document.hidden) stopAllSirens(S);
      };
      document.addEventListener('visibilitychange', S.ui.visHandler);
    }

    /* Chuột / cảm ứng: kéo nền, chụm để zoom, bấm phòng, giữ để phun nước */
    var ptrs = {}, press = null, pinch = null;

    function ptrCount() {
      var n = 0;
      for (var k in ptrs) if (Object.prototype.hasOwnProperty.call(ptrs, k)) n++;
      return n;
    }
    function clearPressTimer() {
      if (S._pressTimer) {
        clearTimeout(S._pressTimer);
        S._pressTimer = 0;
      }
    }
    function releaseManual(p) {
      if (!p || !p.room) return;
      var F = S.floors[p.room.floor];
      if (F.manualRoom === p.room.id) F.manualRoom = null;
    }
    function onDown(e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (ptrCount() === 2) {
        clearPressTimer();
        if (press) { releaseManual(press); press = null; }
        var ids = Object.keys(ptrs);
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        pinch = {
          dist: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
          x: (a.x + b.x) / 2, y: (a.y + b.y) / 2
        };
        return;
      }
      if (ptrCount() > 2) return;
      var roomEl = e.target && e.target.closest ? e.target.closest('[data-room]') : null;
      var room = roomEl ? roomById(roomEl.getAttribute('data-room')) : null;
      press = {
        id: e.pointerId, x: e.clientX, y: e.clientY,
        moved: false, long: false, room: room
      };
      clearPressTimer();
      if (room) {
        S._pressTimer = setTimeout(function () {
          S._pressTimer = 0;
          if (!press || press.moved || press.long) return;
          press.long = true;
          var F = S.floors[press.room.floor];
          F.manualRoom = press.room.id;
          addLog(S, 'TẦNG ' + press.room.floor + ' · phun nước thủ công tại ' + press.room.id, 'ok');
        }, 450);
      }
      try { box.setPointerCapture(e.pointerId); } catch (err) {}
    }

    function onMove(e) {
      if (ptrs[e.pointerId]) { ptrs[e.pointerId].x = e.clientX; ptrs[e.pointerId].y = e.clientY; }
      if (pinch && ptrCount() >= 2) {
        var ids = Object.keys(ptrs);
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        var dist = Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
        var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        if (Math.abs(dist - pinch.dist) > 1.5) {
          zoomAt(S, dist / pinch.dist, mx, my);
          pinch.dist = dist;
        }
        pinch.x = mx; pinch.y = my;
        return;
      }
      if (!press || press.id !== e.pointerId) return;
      var dx = e.clientX - press.x, dy = e.clientY - press.y;
      if (!press.moved && dx * dx + dy * dy > 36) {
        press.moved = true;
        clearPressTimer();
      }
      if (!press.moved) return;
      var rect = box.getBoundingClientRect();
      var vb = S.view.vb;
      var sc = Math.min(rect.width / vb.w, rect.height / vb.h);
      if (!sc) return;
      S.view.tx -= dx / sc;
      S.view.ty -= dy / sc;
      press.x = e.clientX; press.y = e.clientY;
      applyView(S);
    }

    function onUp(e) {
      delete ptrs[e.pointerId];
      if (pinch && ptrCount() < 2) pinch = null;
      if (!press || press.id !== e.pointerId) return;
      clearPressTimer();
      if (press.long) {
        releaseManual(press);
      } else if (!press.moved && press.room) {
        igniteRoom(S, press.room, 'bấm phòng');
      }
      press = null;
      try { box.releasePointerCapture(e.pointerId); } catch (err) {}
    }

    box.addEventListener('pointerdown', onDown);
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerup', onUp);
    box.addEventListener('pointercancel', onUp);
    box.addEventListener('lostpointercapture', onUp);

    box.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaY) < .5 && Math.abs(e.deltaX) < .5) return;
      e.preventDefault();
      var factor = Math.exp(-e.deltaY * .0016);
      zoomAt(S, factor, e.clientX, e.clientY);
    }, { passive: false });

    if (viewport) {
      viewport.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k === '+' || k === '=') { e.preventDefault(); centerZoom(1.2); }
        else if (k === '-' || k === '_') { e.preventDefault(); centerZoom(.84); }
        else if (k === '0') { e.preventDefault(); resetView(S); }
        else if (k === 'ArrowLeft') { e.preventDefault(); S.view.tx -= 40; applyView(S); }
        else if (k === 'ArrowRight') { e.preventDefault(); S.view.tx += 40; applyView(S); }
        else if (k === 'ArrowUp') { e.preventDefault(); S.view.ty -= 30; applyView(S); }
        else if (k === 'ArrowDown') { e.preventDefault(); S.view.ty += 30; applyView(S); }
      });
    }
  }

  function toggleFullscreen(S) {
    var root = S.ui.root;
    var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (fsEl) {
        if (document.exitFullscreen) document.exitFullscreen();
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      if (root.requestFullscreen) {
        root.requestFullscreen().catch(function () { fallbackFs(S); });
      } else if (root.webkitRequestFullscreen) {
        root.webkitRequestFullscreen();
      } else {
        fallbackFs(S);
      }
    } catch (e) {
      fallbackFs(S);
    }
  }

  function fallbackFs(S) {
    var on = S.ui.root.classList.toggle('fh-fallback');
    document.body.classList.toggle('fh-fs-lock', on);
    var btn = S.ui.root.querySelector('[data-fs]');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    setTimeout(function () { resizeFx(S); applyView(S); }, 60);
  }

  function resetAll(S) {
    for (var i = 0; i < ROOMS.length; i++) {
      var r = ROOMS[i];
      r.fire = 0; r.smoke = 0; r.state = 'SAFE';
      r.spreadT = 0; r.heatT = 0; r.heatDone = false; r.igniteT = 0;
      r.flameCount = 0; r.flameAcc = 0; r.smokeAcc = 0; r.emberAcc = 0; r.steamAcc = 0;
      r._br = 1;
    }
    for (var f = 1; f <= 2; f++) {
      var F = S.floors[f];
      F.alarm = false; F.overT = 0; F.underT = 0;
      F.adc = 0; F.sensor = 0; F.sprinkler = false; F.manualRoom = null;
      var b = S.ui.root.querySelector('[data-act="sprinkler' + f + '"]');
      if (b) b.setAttribute('aria-pressed', 'false');
    }
    var pools = [S.parts.flames, S.parts.smoke, S.parts.embers, S.parts.steam];
    for (var p = 0; p < pools.length; p++) {
      for (var q = 0; q < pools[p].items.length; q++) pools[p].items[q].on = false;
      pools[p].i = 0;
    }
    S.paused = false;
    S.smokeSel = 0;
    S.speed = 1;
    S.shakeT = 0;
    S.stairAcc = 0; S.roofAcc = 0;
    if (S._pressTimer) { clearTimeout(S._pressTimer); S._pressTimer = 0; }
    var pauseBtn = S.ui.root.querySelector('[data-act="pause"]');
    if (pauseBtn) {
      pauseBtn.textContent = '⏸ Tạm dừng';
      pauseBtn.setAttribute('aria-pressed', 'false');
    }
    setSpeedSeg(S, 1);
    setSmokeSeg(S, 0);
    stopAllSirens(S);
    S.ui.box.classList.remove('fh-shake');
    resetView(S);
    updateAlarm(S, 0);
    renderStatus(S);
    addLog(S, 'Đặt lại toàn bộ mô phỏng · 4 phòng AN TOÀN', 'ok');
  }

  /* ============================ VÒNG LẶP ============================ */
  function update(S, dt) {
    S.t += dt;
    S.wind = 9 + 5 * Math.sin(S.t * .23);
    updateFire(S, dt);
    updateSmoke(S, dt);
    updateSensors(S, dt);
    updateAlarm(S, dt);
    updateAudio(S);
    updateWater(S);
    S.statusT += dt;
    if (S.statusT >= .12) {
      S.statusT = 0;
      renderStatus(S);
    }
  }

  function startLoop(S) {
    var last = 0;
    function frame(now) {
      if (!last) last = now;
      var dt = (now - last) / 1000;
      last = now;
      if (dt > .05) dt = .05;
      if (!S.paused) {
        var step = dt * S.speed;
        if (step > .1) step = .1;
        update(S, step);
      }
      render(S);
      S.raf = requestAnimationFrame(frame);
    }
    S.raf = requestAnimationFrame(frame);
  }

  /* ============================ CHÚ THÍCH ============================ */
  function bindTooltip(S) {
    var box = S.ui.tip;
    if (!box) return;
    var root = S.ui.root;
    root.addEventListener('pointermove', function (e) {
      var t = e.target;
      var g = t && t.closest ? t.closest('[data-tip]') : null;
      if (!g) { box.hidden = true; return; }
      var txt = g.getAttribute('data-tip');
      if (!txt) { box.hidden = true; return; }
      if (box.textContent !== txt) box.textContent = txt;
      box.hidden = false;
      var r = S.ui.box.getBoundingClientRect();
      var x = clamp(e.clientX - r.left + 12, 6, Math.max(6, r.width - 280));
      var y = clamp(e.clientY - r.top + 14, 6, Math.max(6, r.height - 96));
      box.style.left = x + 'px';
      box.style.top = y + 'px';
    });
    root.addEventListener('pointerleave', function () { box.hidden = true; });
  }

  /* ============================ MOUNT ============================ */
  function mount(root) {
    if (!root || root.__fhMounted) return;
    root.__fhMounted = true;
    ensureStyle();
    root.classList.add('fh-sim');
    var S = makeState();
    _lastBanner = '';
    _lastChip[1] = '';
    _lastChip[2] = '';
    root.innerHTML = shellHTML();
    buildScene(root, S);
    bindUI(S);
    syncAudioBtn(S);
    startLoop(S);
    if (/[?&]debug=1(?:&|$)/.test(location.search)) {
      window.SIM_FIRE_HOUSE.state = S;
      window.SIM_FIRE_HOUSE.tick = function (dt) {
        update(S, dt || .016);
        render(S);
      };
    }

    return function cleanup() {
      if (S.raf) cancelAnimationFrame(S.raf);
      if (S.ui && S.ui.ro) S.ui.ro.disconnect();
      if (S.ui && S.ui.resizeHandler) window.removeEventListener('resize', S.ui.resizeHandler);
      if (S.ui && S.ui.fsHandler) {
        document.removeEventListener('fullscreenchange', S.ui.fsHandler);
        document.removeEventListener('webkitfullscreenchange', S.ui.fsHandler);
      }
      if (S.ui && S.ui.visHandler) document.removeEventListener('visibilitychange', S.ui.visHandler);
      if (S._pressTimer) clearTimeout(S._pressTimer);
      stopAllSirens(S);
      if (S.sound && S.sound.ctx) {
        try { S.sound.ctx.close(); } catch (e) {}
      }
      if (root.classList.contains('fh-fallback')) root.classList.remove('fh-fallback');
      document.body.classList.remove('fh-fs-lock');
      root.__fhMounted = false;
    };
  }

  window.SIM_FIRE_HOUSE = {
    mount: mount,
    version: 'c7-2026-11',
    view: VIEW,
    rooms: ROOMS
  };
})();
