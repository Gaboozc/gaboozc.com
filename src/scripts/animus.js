(function () {
  'use strict';

  var root = document.documentElement;
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqMobile = window.matchMedia('(max-width: 640px)');
  var mqCoarse = window.matchMedia('(pointer: coarse)');
  var userFx = null;
  try { userFx = localStorage.getItem('gz-fx'); } catch (e) {}

  function fxReduced() {
    if (mqReduce.matches) return true;
    if (userFx === 'reduced') return true;
    return false;
  }

  function applyFx() {
    var r = fxReduced();
    root.setAttribute('data-fx', r ? 'reduced' : 'on');
    var btn = document.getElementById('fxToggle');
    if (btn) {
      btn.querySelector('.v').textContent = r ? 'REDUCED' : 'ON';
      btn.setAttribute('aria-pressed', r ? 'true' : 'false');
    }
    if (window.Lattice) window.Lattice.sync();
  }

  var fxToggle = document.getElementById('fxToggle');
  if (fxToggle) {
    fxToggle.addEventListener('click', function () {
      userFx = fxReduced() ? 'on' : 'reduced';
      if (mqReduce.matches && userFx === 'on') userFx = 'reduced';
      try { localStorage.setItem('gz-fx', userFx); } catch (e) {}
      applyFx();
    });
  }
  if (mqReduce.addEventListener) mqReduce.addEventListener('change', applyFx);

  var readout = document.getElementById('readout');
  var idle = document.body.getAttribute('data-readout') || 'SYNC READY';
  var wipe = document.querySelector('.wipe');
  var busy = false;

  function setReadout(txt, live) {
    if (!readout) return;
    readout.innerHTML = '<span class="k">' + (live ? 'TARGET //' : 'STATUS //') + '</span> ' + txt;
    readout.classList.toggle('live', !!live);
  }

  var essayTab = document.querySelector('[data-essay-tab]');
  var essayHref = document.body.getAttribute('data-essay-href');
  if (essayTab && essayHref) essayTab.setAttribute('href', essayHref);

  function samePageHash(url) {
    return url.pathname === location.pathname && url.search === location.search && url.hash;
  }

  function go(href) {
    if (busy) return;
    var url = new URL(href, location.href);
    if (url.origin !== location.origin) {
      location.href = href;
      return;
    }
    if (samePageHash(url)) {
      var el = document.getElementById(url.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: fxReduced() ? 'auto' : 'smooth' });
      history.replaceState(null, '', url.pathname + url.search + url.hash);
      return;
    }
    if (url.pathname === location.pathname && url.search === location.search && !url.hash) {
      window.scrollTo({ top: 0, behavior: fxReduced() ? 'auto' : 'smooth' });
      return;
    }
    if (fxReduced() || !wipe) {
      location.href = url.pathname + url.search + url.hash;
      return;
    }
    busy = true;
    wipe.classList.remove('run');
    void wipe.offsetWidth;
    wipe.classList.add('run');
    setReadout('SYNCHRONIZING…', true);
    try { sessionStorage.setItem('gz-enter', '1'); } catch (e) {}
    setTimeout(function () {
      location.href = url.pathname + url.search + url.hash;
    }, 110);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var href = a.getAttribute('href');
    if (!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var url;
    try { url = new URL(href, location.href); } catch (err) { return; }
    if (url.origin !== location.origin) return;
    if (/\.(txt|xml|json|md|svg)$/i.test(url.pathname)) return;
    e.preventDefault();
    go(url.pathname + url.search + url.hash);
  });

  document.addEventListener('pointerover', function (e) {
    var t = e.target.closest('[data-tele]');
    if (!t || busy) return;
    setReadout(t.getAttribute('data-tele'), true);
  });
  document.addEventListener('pointerout', function (e) {
    var t = e.target.closest('[data-tele]');
    if (!t || busy) return;
    if (e.relatedTarget && t.contains(e.relatedTarget)) return;
    setReadout(idle, false);
  });
  document.addEventListener('focusin', function (e) {
    var t = e.target.closest('[data-tele]');
    if (t) setReadout(t.getAttribute('data-tele'), true);
  });
  document.addEventListener('focusout', function (e) {
    var t = e.target.closest('[data-tele]');
    if (t) setReadout(idle, false);
  });

  document.addEventListener('pointerover', function (e) {
    if (fxReduced() || mqMobile.matches) return;
    var host = e.target.closest('h1, .eyebrow, .tb-views a');
    if (!host) return;
    var s = host.matches('[data-slice]') ? host : host.querySelector('[data-slice]');
    if (!s || s.classList.contains('is-slice')) return;
    if (e.relatedTarget && host.contains(e.relatedTarget)) return;
    s.classList.add('is-slice');
    setTimeout(function () { s.classList.remove('is-slice'); }, 130);
  });

  function enhanceCode() {
    document.querySelectorAll('.prose pre').forEach(function (pre) {
      if (pre.closest('.codeblock')) return;
      var code = pre.querySelector('code');
      var lang = pre.getAttribute('data-language') || '';
      if (!lang && code) {
        var cls = Array.prototype.find.call(code.classList, function (c) { return c.indexOf('language-') === 0; });
        if (cls) lang = cls.replace('language-', '');
      }
      var wrap = document.createElement('div');
      wrap.className = 'codeblock';
      var inner = document.createElement('div');
      inner.className = 'codeblock-in';
      var bar = document.createElement('div');
      bar.className = 'bar';
      var fname = document.createElement('span');
      fname.className = 'fname';
      fname.textContent = lang === 'yaml' ? 'swarm-clean-code · gates.yml' : (lang || 'code');
      var btn = document.createElement('button');
      btn.className = 'copy';
      btn.type = 'button';
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>Copy';
      btn.addEventListener('click', function () {
        var text = (code || pre).textContent || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.lastChild.textContent = 'Copied';
            setTimeout(function () { btn.lastChild.textContent = 'Copy'; }, 1200);
          });
        }
      });
      bar.appendChild(fname);
      bar.appendChild(btn);
      inner.appendChild(bar);
      pre.parentNode.insertBefore(wrap, pre);
      inner.appendChild(pre);
      wrap.appendChild(inner);
    });
  }

  function playEnter() {
    var should = false;
    try { should = sessionStorage.getItem('gz-enter') === '1'; sessionStorage.removeItem('gz-enter'); } catch (e) {}
    if (!should) return;
    var page = document.querySelector('.page');
    if (!page) return;
    var seq = [].slice.call(page.querySelectorAll('.site-header, #content > *, .site-footer'));
    seq.forEach(function (k, i) { k.style.setProperty('--i', String(i)); });
    page.classList.remove('enter');
    void page.offsetWidth;
    page.classList.add('enter');
    setTimeout(function () {
      page.classList.remove('enter');
      seq.forEach(function (k) { k.style.removeProperty('--i'); });
    }, 700);
  }

  window.Lattice = (function () {
    var c = document.getElementById('lattice');
    if (!c) return { sync: function () {} };
    var ctx = c.getContext('2d');
    var W = 0, H = 0, dpr = 1, raf = 0, t0 = performance.now();
    var px = 0, py = 0, tx = 0, ty = 0;
    var nodes = [];
    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw(0);
    }
    function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
    function seed() {
      nodes = [];
      var n = W < 640 ? 14 : 34;
      for (var i = 0; i < n; i++) {
        nodes.push({
          x: rnd(i * 3 + 1) * W, y: rnd(i * 3 + 2) * H, s: 6 + rnd(i * 3 + 3) * 22,
          r: rnd(i * 7) * Math.PI, v: (rnd(i * 5) - 0.5) * 0.00012, d: 0.3 + rnd(i * 11) * 0.7,
          kind: rnd(i * 13) > 0.35 ? 'tri' : 'dot'
        });
      }
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      var ox = px, oy = py;
      var gap = W < 640 ? 72 : 96;
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(212,175,55,0.055)';
      ctx.beginPath();
      for (var x = -H - gap; x < W + H + gap; x += gap) {
        ctx.moveTo(x + ox, H + oy); ctx.lineTo(x + H + ox, 0 + oy);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(212,175,55,0.032)';
      ctx.beginPath();
      for (var x2 = -H - gap * 2; x2 < W + H + gap; x2 += gap * 2) {
        ctx.moveTo(x2 - ox * 0.6, 0 - oy * 0.6); ctx.lineTo(x2 + H - ox * 0.6, H - oy * 0.6);
      }
      ctx.stroke();
      ctx.strokeStyle = 'rgba(212,175,55,0.018)';
      ctx.beginPath();
      for (var y = 0; y < H; y += 4) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
      ctx.stroke();
      for (var i = 0; i < nodes.length; i++) {
        var nd = nodes[i];
        var drift = t * nd.v * 1000;
        var yy = ((nd.y - drift * 18) % (H + 60) + (H + 60)) % (H + 60) - 30;
        var xx = nd.x + Math.sin(t * 0.00015 + i) * 6 + ox * nd.d * 1.4;
        var a = 0.05 + nd.d * 0.06;
        ctx.save();
        ctx.translate(xx, yy + oy * nd.d);
        ctx.rotate(nd.r + t * 0.00004 * (i % 2 ? 1 : -1));
        if (nd.kind === 'tri') {
          ctx.strokeStyle = 'rgba(212,175,55,' + a.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(0, -nd.s * 0.6); ctx.lineTo(nd.s * 0.55, nd.s * 0.4); ctx.lineTo(-nd.s * 0.55, nd.s * 0.4); ctx.closePath();
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(212,175,55,' + (a * 0.9).toFixed(3) + ')';
          ctx.fillRect(-1.2, -1.2, 2.4, 2.4);
          ctx.strokeStyle = 'rgba(212,175,55,' + (a * 0.6).toFixed(3) + ')';
          ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.moveTo(0, -7); ctx.lineTo(0, 7); ctx.stroke();
        }
        ctx.restore();
      }
    }
    function loop(now) {
      raf = 0;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      draw(now - t0);
      raf = requestAnimationFrame(loop);
    }
    function motionOK() { return !fxReduced() && !mqMobile.matches; }
    function sync() {
      if (motionOK()) { if (!raf) raf = requestAnimationFrame(loop); }
      else { if (raf) cancelAnimationFrame(raf); raf = 0; px = py = tx = ty = 0; draw(0); }
    }
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', function (e) {
      if (!motionOK() || mqCoarse.matches) return;
      tx = (e.clientX / W - 0.5) * 14; ty = (e.clientY / H - 0.5) * 10;
    }, { passive: true });
    if (mqMobile.addEventListener) mqMobile.addEventListener('change', sync);
    resize();
    return { sync: sync };
  })();

  enhanceCode();
  playEnter();
  applyFx();

  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
