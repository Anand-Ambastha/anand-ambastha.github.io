/* New Year theme for the home page and the blog index only.
   Active 26 Dec 2026 03:00 IST to 4 Jan 2027 00:00 IST (through 3 Jan), then does nothing. */
(function () {
  'use strict';
  var START = Date.UTC(2026, 11, 25, 21, 30, 0); // 26 Dec 03:00 IST
  var END = Date.UTC(2027, 0, 3, 18, 30, 0);     // 4 Jan 00:00 IST
  var p = location.pathname.replace(/index\.html$/, '');
  if (!(p === '/' || p === '/blog/' || p === '/blog')) return;
  if (Date.now() >= END) return;
  var d = document;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var IDS = ['ny-css', 'ny-glow', 'ny-fx', 'ny-bunting', 'ny-chip'];
  var COLS = ['#ffd36b', '#ffe9a8', '#ff8d85', '#6ec1ff', '#c8a2ff', '#7be3b0'];

  var css = '' +
    ':root{--accent:#ffd36b}' +
    '#ny-glow{position:fixed;left:0;right:0;bottom:0;height:42vh;pointer-events:none;z-index:0;mix-blend-mode:screen;' +
    'background:radial-gradient(55% 100% at 25% 100%,rgba(255,200,90,.14),transparent 70%),radial-gradient(55% 100% at 75% 100%,rgba(150,120,255,.14),transparent 70%);animation:nyPulse 6s ease-in-out infinite}' +
    '#ny-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}' +
    '#ny-bunting{position:fixed;top:0;left:0;right:0;height:30px;pointer-events:none;z-index:50;overflow:hidden}' +
    '#ny-bunting svg{width:100%;height:100%;display:block}' +
    '#ny-bunting .w{fill:none;stroke:rgba(255,211,107,.5);stroke-width:1.4}' +
    '#ny-bunting .s{animation:nyTw 2.6s ease-in-out infinite}' +
    '#ny-chip{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:11;pointer-events:none;font:500 13px/1 var(--font-sans,system-ui,sans-serif);letter-spacing:.02em;' +
    'color:#fff3cf;background:rgba(30,22,6,.76);border:1px solid rgba(255,211,107,.45);border-radius:999px;padding:9px 16px;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .8s ease}' +
    '#ny-chip.on{opacity:1}' +
    '@keyframes nyTw{0%,100%{opacity:.4}50%{opacity:1}}' +
    '@keyframes nyPulse{0%,100%{opacity:.7}50%{opacity:1}}' +
    '@media (prefers-reduced-motion:reduce){#ny-bunting .s,#ny-glow{animation:none}}';

  function bunting() {
    var W = 1200, n = 24, s = '<svg viewBox="0 0 ' + W + ' 30" preserveAspectRatio="none" aria-hidden="true"><path class="w" d="M0 3 Q' + (W / 4) + ' 22 ' + (W / 2) + ' 6 T' + W + ' 3"/>';
    for (var a = 0; a < 2; a++) {
      var x0 = a * W / 2, x1 = x0 + W / 2, per = n / 2;
      for (var i = 0; i < per; i++) {
        var t = (i + .5) / per, x = x0 + (x1 - x0) * t, y = (1 - t) * (1 - t) * 3 + 2 * t * (1 - t) * 22 + t * t * 3 + 3, k = a * per + i, c = COLS[k % COLS.length];
        s += '<path class="s" d="M' + x.toFixed(1) + ' ' + (y - 4).toFixed(1) + ' l1.6 3.4 l3.6 .5 l-2.7 2.5 l.7 3.6 l-3.2 -1.8 l-3.2 1.8 l.7 -3.6 l-2.7 -2.5 l3.6 -.5z" fill="' + c + '" style="animation-delay:' + (-(k * .37) % 2.6).toFixed(2) + 's;filter:drop-shadow(0 0 4px ' + c + ')"/>';
      }
    }
    return s + '</svg>';
  }

  function fx(cv) {
    var ctx = cv.getContext('2d'); if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), w = 0, h = 0, conf = [], sp = [], next = 0;
    function size() { w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var N = Math.round(Math.min(60, Math.max(24, w / 22)));
    for (var i = 0; i < N; i++) conf.push({ x: Math.random() * w, y: Math.random() * h, s: 2 + Math.random() * 3, v: .3 + Math.random() * .6, ph: Math.random() * 6.28, c: COLS[i % COLS.length], r: Math.random() * 6 });
    function burst() {
      var cx = w * (.15 + Math.random() * .7), cy = h * (.1 + Math.random() * .3), c = COLS[(Math.random() * COLS.length) | 0], n = 34;
      for (var i = 0; i < n; i++) { var a = i / n * 6.283, v = 1.2 + Math.random() * 1.6; sp.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: c }); }
    }
    function draw(t) {
      if (!cv.parentNode) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < conf.length; i++) {
        var f = conf[i]; if (!reduce) { f.y += f.v; f.ph += .02; f.x += Math.sin(f.ph) * .5; f.r += .04; }
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.r); ctx.globalAlpha = .55; ctx.fillStyle = f.c; ctx.fillRect(-f.s, -f.s / 2, f.s * 2, f.s); ctx.restore();
      }
      if (!reduce) {
        if (t > next) { burst(); next = t + 2600 + Math.random() * 3200; }
        for (var j = sp.length - 1; j >= 0; j--) {
          var q = sp[j]; q.x += q.vx; q.y += q.vy; q.vy += .025; q.vx *= .985; q.l -= .012;
          if (q.l <= 0) { sp.splice(j, 1); continue; }
          ctx.globalAlpha = q.l * .9; ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, 1.6, 0, 6.283); ctx.fill();
        }
        requestAnimationFrame(draw);
      }
    }
    requestAnimationFrame(draw);
  }

  function stop() { IDS.forEach(function (id) { var n = d.getElementById(id); if (n && n.parentNode) n.parentNode.removeChild(n); }); }

  function go() {
    if (d.getElementById('ny-css')) return;
    var st = d.createElement('style'); st.id = 'ny-css'; st.textContent = css; d.head.appendChild(st);
    var g = d.createElement('div'); g.id = 'ny-glow'; g.setAttribute('aria-hidden', 'true'); d.body.appendChild(g);
    var cv = d.createElement('canvas'); cv.id = 'ny-fx'; cv.setAttribute('aria-hidden', 'true'); d.body.appendChild(cv); fx(cv);
    var b = d.createElement('div'); b.id = 'ny-bunting'; b.innerHTML = bunting(); d.body.appendChild(b);
    var seen = false; try { seen = sessionStorage.getItem('nyChip') === '1'; } catch (e) {}
    if (!seen) {
      var c = d.createElement('div'); c.id = 'ny-chip'; c.textContent = '✨ Happy New Year 2027'; d.body.appendChild(c);
      setTimeout(function () { c.className = 'on'; }, 600);
      setTimeout(function () { c.className = ''; }, 7000);
      setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 8000);
      try { sessionStorage.setItem('nyChip', '1'); } catch (e) {}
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
