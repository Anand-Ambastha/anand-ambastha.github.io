/* Christmas theme for every page.
   Active 8 Dec 2026 00:00 IST to 26 Dec 2026 03:00 IST, then does nothing. */
(function () {
  'use strict';
  var START = Date.UTC(2026, 11, 7, 18, 30, 0);  // 8 Dec 00:00 IST
  var END = Date.UTC(2026, 11, 25, 21, 30, 0);   // 26 Dec 03:00 IST
  if (Date.now() >= END) return;
  var d = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SANTA = '<svg viewBox="0 0 230 70" width="230" height="70" aria-hidden="true"><g fill="none" stroke="#caa56b" stroke-width="1"><path d="M62 38 L120 44"/><path d="M32 36 L62 38"/></g><g fill="#8a5a34"><ellipse cx="28" cy="36" rx="13" ry="6"/><circle cx="43" cy="29" r="4.5"/><path d="M15 40 l-3 12 M21 41 l-2 12 M33 41 l2 12 M38 40 l4 11" stroke="#8a5a34" stroke-width="2" stroke-linecap="round"/><path d="M43 25 l-2 -9 m2 3 l-5 -3 m7 6 l1 -10 m-1 4 l5 -3" fill="none" stroke="#caa56b" stroke-width="1.3" stroke-linecap="round"/></g><circle cx="47.5" cy="29.5" r="1.8" fill="#ff3b3b" style="filter:drop-shadow(0 0 3px #ff3b3b)"/><path d="M104 30 h50 q8 0 8 8 q0 10 -14 12 h-44 q-6 0 -6 -6 z" fill="#d63a3a"/><path d="M98 56 q40 6 78 -2 q10 -2 14 -12" fill="none" stroke="#e8c36a" stroke-width="2.4" stroke-linecap="round"/><path d="M112 56 v-6 M150 55 v-5" stroke="#e8c36a" stroke-width="1.6"/><ellipse cx="112" cy="26" rx="12" ry="10" fill="#b8884a"/><circle cx="136" cy="24" r="6" fill="#f1c9a5"/><path d="M130 26 q6 12 12 0 z" fill="#fff"/><path d="M129.5 21 q6 -14 14 -4 l4 4 z" fill="#e0342f"/><circle cx="148" cy="21" r="2.2" fill="#fff"/><rect x="128.5" y="20" width="15" height="2.5" rx="1" fill="#fff"/><rect x="130" y="29" width="13" height="9" rx="3" fill="#e0342f"/></svg>';
  var IDS = ['xm-tree', 'xm-socks', 'xm-santa', 'xm-css', 'xm-glow', 'xm-snow', 'xm-garland', 'xm-chip'];

  var css = '' +
    ':root{--accent:#ff8d85}' +
    '#xm-glow{position:fixed;left:0;right:0;bottom:0;height:42vh;pointer-events:none;z-index:0;mix-blend-mode:screen;' +
    'background:radial-gradient(55% 100% at 25% 100%,rgba(40,200,110,.14),transparent 70%),radial-gradient(55% 100% at 75% 100%,rgba(255,70,70,.16),transparent 70%);animation:xmPulse 6s ease-in-out infinite}' +
    '#xm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}' +
    '#xm-garland{position:fixed;top:0;left:0;right:0;height:30px;pointer-events:none;z-index:50;overflow:hidden}' +
    '#xm-garland svg{width:100%;height:100%;display:block}' +
    '#xm-garland .w{fill:none;stroke:rgba(120,200,140,.55);stroke-width:1.6}' +
    '#xm-garland circle{animation:xmTw 2.4s ease-in-out infinite}' +
    '#xm-chip{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:11;pointer-events:none;font:500 13px/1 var(--font-sans,system-ui,sans-serif);letter-spacing:.02em;' +
    'color:#ffe3e0;background:rgba(40,8,10,.74);border:1px solid rgba(255,120,120,.4);border-radius:999px;padding:9px 16px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .8s ease}' +
    '#xm-chip.on{opacity:1}' +
    '#xm-santa{position:fixed;top:14vh;left:0;z-index:8;pointer-events:none;transform:translateX(-260px);animation:xmFly 22s linear 1 forwards}' +
    '#xm-santa svg{display:block;animation:xmBob 1.6s ease-in-out infinite;filter:drop-shadow(0 0 8px rgba(255,220,150,.25))}' +
    '#xm-tree{position:absolute;right:22px;top:0;z-index:5;pointer-events:none;opacity:.95}' +
    '#xm-tree svg{display:block;width:84px;height:auto;filter:drop-shadow(0 0 10px rgba(60,200,120,.22))}' +
    '#xm-tree .l{animation:xmTw 2.2s ease-in-out infinite}' +
    '#xm-socks{position:fixed;left:0;right:0;top:70px;height:70px;z-index:49;pointer-events:none}' +
    '#xm-socks .k{position:absolute;top:0;width:34px;transform-origin:50% 0;animation:xmSway 4.5s ease-in-out infinite}' +
    '#xm-socks .k svg{display:block;width:100%;height:auto}' +
    '@keyframes xmSway{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}' +
    '@media (max-width:760px){#xm-socks{display:none}#xm-tree svg{width:58px}}' +
    '@keyframes xmFly{from{transform:translateX(-260px)}to{transform:translateX(calc(100vw + 260px))}}' +
    '@keyframes xmBob{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-8px) rotate(1deg)}}' +
    '@keyframes xmTw{0%,100%{opacity:.45}50%{opacity:1}}' +
    '@keyframes xmPulse{0%,100%{opacity:.7}50%{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#xm-garland circle,#xm-glow,#xm-tree .l,#xm-socks .k{animation:none}}';

  function garland() {
    var W = 1200, H = 30, n = 26, COLS = ['#ff5a5a', '#3ddc84', '#ffd36b', '#6ec1ff'];
    var path = 'M0 3 Q' + (W / 4) + ' 24 ' + (W / 2) + ' 6 T' + W + ' 3';
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true"><path class="w" d="' + path + '"/>';
    // two sagging arcs; bulbs placed along the quadratic curves
    function pt(t, x0, x1, cy) { var x = x0 + (x1 - x0) * t, y = (1 - t) * (1 - t) * 3 + 2 * t * (1 - t) * cy + t * t * 3; return [x, y]; }
    var per = n / 2;
    for (var a = 0; a < 2; a++) {
      var x0 = a * W / 2, x1 = x0 + W / 2;
      for (var i = 0; i < per; i++) {
        var t = (i + .5) / per, q = pt(t, x0, x1, 24);
        var k = a * per + i;
        s += '<circle cx="' + q[0].toFixed(1) + '" cy="' + (q[1] + 2).toFixed(1) + '" r="3.2" fill="' + COLS[k % 4] + '" style="animation-delay:' + (-(k * .31) % 2.4).toFixed(2) + 's;filter:drop-shadow(0 0 5px ' + COLS[k % 4] + ')"/>';
      }
    }
    return s + '</svg>';
  }

  function snow(cv) {
    var ctx = cv.getContext('2d'); if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = 0, h = 0, fl = [];
    function size() { w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var N = Math.round(Math.min(90, Math.max(35, w / 16)));
    for (var i = 0; i < N; i++) fl.push({ x: Math.random() * w, y: Math.random() * h, r: .8 + Math.random() * 2.2, v: .25 + Math.random() * .7, ph: Math.random() * 6.28 });
    function draw() {
      if (!cv.parentNode) return;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(255,255,255,.8)';
      for (var i = 0; i < fl.length; i++) {
        var f = fl[i]; if (!reduce) { f.y += f.v; f.ph += .01; f.x += Math.sin(f.ph) * .35; }
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        ctx.globalAlpha = .35 + f.r / 4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    draw();
  }


  var TREE = '<svg viewBox="0 0 84 118" aria-hidden="true"><path d="M42 4 l5 10 l-5 -2 l-5 2z" fill="#ffd36b"/><path d="M42 10 L16 46 H68z" fill="#1f8f55"/><path d="M42 30 L10 74 H74z" fill="#17784a"/><path d="M42 52 L4 100 H80z" fill="#126a41"/><rect x="36" y="100" width="12" height="12" rx="1" fill="#7a4b28"/>' +
    '<g><circle class="l" cx="38" cy="30" r="2.6" fill="#ff5a5a" style="animation-delay:-.2s"/><circle class="l" cx="47" cy="40" r="2.6" fill="#ffd36b" style="animation-delay:-.9s"/><circle class="l" cx="30" cy="52" r="2.6" fill="#6ec1ff" style="animation-delay:-1.4s"/><circle class="l" cx="52" cy="62" r="2.6" fill="#ff5a5a" style="animation-delay:-.5s"/><circle class="l" cx="22" cy="78" r="2.6" fill="#ffd36b" style="animation-delay:-1.1s"/><circle class="l" cx="42" cy="76" r="2.6" fill="#6ec1ff" style="animation-delay:-1.8s"/><circle class="l" cx="62" cy="88" r="2.6" fill="#ff5a5a" style="animation-delay:-.7s"/><circle class="l" cx="28" cy="94" r="2.6" fill="#ffd36b" style="animation-delay:-1.6s"/></g>' +
    '<g><rect x="2" y="104" width="22" height="13" rx="1" fill="#d63a3a"/><path d="M13 104 v13 M2 110 h22" stroke="#ffd36b" stroke-width="2"/><rect x="58" y="106" width="24" height="11" rx="1" fill="#3a7bd6"/><path d="M70 106 v11 M58 111 h24" stroke="#fff" stroke-width="2"/></g></svg>';
  function sock(c1, c2) {
    return '<svg viewBox="0 0 34 54" aria-hidden="true"><path d="M17 0 v8" stroke="#caa56b" stroke-width="1.2"/><path d="M7 8 h18 v20 q0 6 6 9 q4 3 -1 9 q-3 4 -9 4 q-8 0 -12 -7 q-3 -5 -2 -12z" fill="' + c1 + '"/><rect x="6" y="8" width="20" height="7" rx="3" fill="#fff"/><path d="M26 30 q6 4 3 12 q-3 6 -9 6" fill="none" stroke="' + c2 + '" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="24" r="2" fill="' + c2 + '"/><circle cx="19" cy="31" r="2" fill="' + c2 + '"/></svg>';
  }
  function decor() {
    var t = d.createElement('div'); t.id = 'xm-tree'; t.setAttribute('aria-hidden', 'true'); t.innerHTML = TREE; d.body.appendChild(t);
    var s = d.createElement('div'); s.id = 'xm-socks'; s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<div class="k" style="left:calc(50% - 360px);animation-delay:-1s">' + sock('#d63a3a', '#1f8f55') + '</div><div class="k" style="left:calc(50% - 318px);animation-delay:-2.6s">' + sock('#1f8f55', '#d63a3a') + '</div><div class="k" style="left:calc(50% + 300px);animation-delay:-.4s">' + sock('#d63a3a', '#ffd36b') + '</div><div class="k" style="left:calc(50% + 342px);animation-delay:-3.2s">' + sock('#1f8f55', '#fff') + '</div>';
    d.body.appendChild(s);
    function place() { var h = d.querySelector('header,.site-header,nav'); var r = h ? h.getBoundingClientRect() : null; s.style.top = ((r && r.bottom > 20 && r.bottom < 140 ? r.bottom : 76) - 2) + 'px'; }
    place(); addEventListener('resize', place);
    function tp() { t.style.top = (Math.max(d.documentElement.scrollHeight, d.body.scrollHeight) - t.offsetHeight - 70) + 'px'; }
    tp(); setTimeout(tp, 800); addEventListener('load', tp); addEventListener('resize', tp);
  }

  function stop() { IDS.forEach(function (id) { var n = d.getElementById(id); if (n && n.parentNode) n.parentNode.removeChild(n); }); }

  function go() {
    if (d.getElementById('xm-css')) return;
    var st = d.createElement('style'); st.id = 'xm-css'; st.textContent = css; d.head.appendChild(st);
    var g = d.createElement('div'); g.id = 'xm-glow'; g.setAttribute('aria-hidden', 'true'); d.body.appendChild(g);
    var cv = d.createElement('canvas'); cv.id = 'xm-snow'; cv.setAttribute('aria-hidden', 'true'); d.body.appendChild(cv); snow(cv);
    decor();
    var gl = d.createElement('div'); gl.id = 'xm-garland'; gl.innerHTML = garland(); d.body.appendChild(gl);
    var seen = false; try { seen = sessionStorage.getItem('xmChip') === '1'; } catch (e) {}
    if (!seen) {
      var c = d.createElement('div'); c.id = 'xm-chip'; c.textContent = '🎄 Merry Christmas'; d.body.appendChild(c);
      setTimeout(function () { c.className = 'on'; }, 600);
      setTimeout(function () { c.className = ''; }, 7000);
      setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 8000);
      try { sessionStorage.setItem('xmChip', '1'); } catch (e) {}
    }
    if (!reduce) {
      var fly = function () {
        var o = d.getElementById('xm-santa'); if (o) o.parentNode.removeChild(o);
        var sa = d.createElement('div'); sa.id = 'xm-santa'; sa.setAttribute('aria-hidden', 'true'); sa.innerHTML = SANTA;
        sa.style.top = (10 + Math.random() * 14).toFixed(0) + 'vh'; d.body.appendChild(sa);
      };
      setTimeout(fly, 3000); setInterval(fly, 60000);
    }
    var left = END - Date.now();
    if (left < 2147000000) setTimeout(stop, left);
  }

  function begin() {
    var wait = START - Date.now();
    if (wait <= 0) go(); else if (wait < 2147000000) setTimeout(go, wait);
  }
  if (d.body) begin(); else d.addEventListener('DOMContentLoaded', begin);
})();
