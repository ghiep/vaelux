/* VAELUX motion layer. Adds animation to the built React app without changing it.
   Only adds data-* attributes and its own nodes, so React keeps full control of its DOM. */
(function () {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var el = function (tag, cls, parent) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  };
  var phone = matchMedia('(max-width: 767px)');
  var mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  var page = null;          // current page root
  var frames = [];          // per-frame callbacks of the current page
  var cleanups = [];

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.setAttribute('data-vx-on', '');
      io.unobserve(e.target);
      // Hand the element back to its own hover transitions once the entrance is over.
      if (e.target.hasAttribute('data-vx-r')) setTimeout(function () {
        e.target.removeAttribute('data-vx-r'); e.target.removeAttribute('data-vx-on');
      }, 2600);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  function reveal(node, kind, delay) {
    if (!node || node.hasAttribute('data-vx-seen')) return;
    node.setAttribute('data-vx-seen', '');
    node.setAttribute('data-vx-r', kind || 'up');
    if (delay) node.style.setProperty('--d', delay + 's');
    io.observe(node);
  }

  function letters(node) {
    var text = node.textContent;
    node.setAttribute('aria-label', text);
    node.textContent = '';
    text.split('').forEach(function (c, i) {
      var s = el('span', 'vx-l', node);
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = c;
    });
    node.setAttribute('data-vx-big', '');
    io.observe(node);
  }

  /* ---------- Drifting wood splinters ---------- */
  function embers(host, count) {
    var cv = el('canvas', 'vx-embers', host), ctx = cv.getContext('2d');
    var w = 0, h = 0, seen = false, last = 0;
    if (phone.matches) count = Math.round(count * 0.5);
    var bits = [];
    for (var i = 0; i < count; i++) {
      var z = Math.pow(Math.random(), 1.8);        // 0 far … 1 near
      bits.push({
        x: Math.random(), y: Math.random(), z: z,
        len: 4 + z * 17, thick: 1.4 + z * 4,
        vx: (Math.random() - 0.35) * 0.012 * (0.5 + z), vy: -(0.006 + Math.random() * 0.016) * (0.5 + z),
        a: Math.random() * 6.28, va: (Math.random() - 0.5) * 1.1,
        t: Math.random() * 6.28, vt: 0.5 + Math.random() * 1.3,
        hue: 12 + Math.random() * 12
      });
    }
    function size() {
      var d = Math.min(devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    }
    var ro = new ResizeObserver(size); ro.observe(host); size();
    var vis = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }); vis.observe(host);
    cleanups.push(function () { ro.disconnect(); vis.disconnect(); });
    frames.push(function (now) {
      var dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (!seen) return;
      ctx.clearRect(0, 0, w, h);
      bits.forEach(function (b) {
        b.x += (b.vx + Math.sin(now / 2600 + b.t) * 0.004) * dt * 1.6;
        b.y += b.vy * dt * 1.6;
        b.a += b.va * dt; b.t += b.vt * dt;
        if (b.y < -0.05) { b.y = 1.05; b.x = Math.random(); }
        if (b.x < -0.05) b.x = 1.05; else if (b.x > 1.05) b.x = -0.05;
        var flip = Math.cos(b.t);                   // tumbling catches the light
        ctx.save();
        ctx.translate(b.x * w - mouse.x * 34 * b.z, b.y * h - mouse.y * 22 * b.z);
        ctx.rotate(b.a);
        ctx.scale(1, 0.25 + Math.abs(flip) * 0.75);
        ctx.globalAlpha = 0.28 + b.z * 0.72;
        ctx.fillStyle = 'hsl(' + b.hue + ',' + (68 + b.z * 20) + '%,' + (34 + b.z * 18 + flip * 9) + '%)';
        ctx.fillRect(-b.len / 2, -b.thick / 2, b.len, b.thick);
        ctx.restore();
      });
    });
  }

  /* ---------- Hero ---------- */
  function hero(sec) {
    var photo = $(':scope > img', sec);
    var copy = sec.lastElementChild;
    $$(':scope > *', copy).forEach(function (c, i) {
      c.setAttribute('data-vx-in', ''); c.style.setProperty('--i', i);
    });
    var line = $('.fixed > span:last-child', sec);
    if (line) line.setAttribute('data-vx-line', '');

    // A hero photo uploaded in the admin panel stays as it is and only gets the splinters.
    if (!photo || photo.getAttribute('src').indexOf('/images/vaelux-hero-original.jpg') !== 0) {
      var over = el('div', '', sec);
      over.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none';
      embers(over, 46);
      return;
    }

    var box = el('div', 'vx-hero');
    box.setAttribute('aria-hidden', 'true');
    sec.appendChild(box);
    var img = function (name, parent) { var i = el('img', '', parent); i.alt = ''; i.src = '/motion/hero-' + name + '.webp'; return i; };
    var back = el('div', 'vx-plane', box), scene = el('div', 'vx-scene', back);
    scene.style.cssText = 'position:absolute;inset:0';
    var a = img('scene', scene);
    el('div', 'vx-glow', back);
    var title = el('div', 'vx-title', box);
    'VAELUX'.split('').forEach(function (c, i) {
      var l = el('i', '', el('span', '', title)); l.textContent = c; l.style.setProperty('--i', i);
    });
    var front = el('div', 'vx-plane', box), wood = el('div', 'vx-scene', front);
    wood.style.cssText = 'position:absolute;inset:0';
    var b = img('front', wood), c = img('bottle-hd', front); c.className = 'vx-bottle';
    el('div', 'vx-hero-shade', box);
    embers(box, 64);

    var go = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('vx-go'); }); }); };
    setTimeout(go, 1200);                           // slow network: never leave the hero dark
    var ready = [a, b, c].map(function (i) { return i.decode ? i.decode() : Promise.resolve(); });
    Promise.all(ready.concat(document.fonts ? document.fonts.load('100px "Instrument Serif"').catch(function () {}) : []))
      .then(go, function () { box.remove(); });     // images missing: fall back to the original photo

    frames.push(function () {
      var y = scrollY, h = sec.offsetHeight;
      if (y > h) return;
      var t = 'translate3d(' + (mouse.x * -9) + 'px,' + (mouse.y * -6 + y * 0.16) + 'px,0) scale(' + (1 + y / h * 0.07) + ')';
      back.style.transform = t; front.style.transform = t;
      title.style.transform = 'translate3d(' + (mouse.x * (phone.matches ? 0 : 20)) + 'px,' + (mouse.y * 10 + y * 0.42) + 'px,0)';
    });
  }

  /* ---------- "A scent is not worn…" ---------- */
  function sentence(p) {
    var parts = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          if (!n.nodeValue.trim()) return;
          var f = document.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
            var s = el('span', 'vx-w', f); s.textContent = w; parts.push(s);
          });
          node.replaceChild(f, n);
        } else if ($('img', n)) {
          n.style.setProperty('--full', n.offsetWidth + 'px');
          n.setAttribute('data-vx-pill', ''); parts.push(n);
        } else walk(n);
      });
    })(p);
    // Keep the block height fixed so the widening photos never push the page around.
    var fit = function () {
      parts.forEach(function (s) { s.style.setProperty('--p', 1); });
      p.style.minHeight = ''; p.style.minHeight = p.offsetHeight + 'px';
      shown = -1;
    };
    var shown = -1, cur = 0;
    fit(); addEventListener('resize', fit);
    cleanups.push(function () { removeEventListener('resize', fit); });
    frames.push(function () {
      var r = p.getBoundingClientRect(), H = innerHeight;
      if (r.bottom < -200 || r.top > H + 200) return;
      var goal = clamp((H * 0.86 - r.top) / (H * 0.56));
      cur += (goal - cur) * 0.09;
      if (Math.abs(cur - shown) < 0.0005) return;
      shown = cur;
      parts.forEach(function (s, i) {
        s.style.setProperty('--p', clamp((cur * (parts.length + 3) - i) / 3).toFixed(3));
      });
    });
  }

  /* ---------- Gentle parallax inside a cropped photo ---------- */
  function parallax(img, amount, scale) {
    if (!img) return;
    img.setAttribute('data-vx-par', '');
    var host = img.parentElement;
    frames.push(function () {
      var r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = 'translate3d(0,' + (-k * amount).toFixed(1) + 'px,0) scale(' + scale + ')';
    });
  }

  /* ---------- Engraving: bottles and words change until the visitor takes over ---------- */
  function engraving(sec) {
    var img = $('img', sec), box = img && img.parentElement;
    var inputs = $$('input', sec);
    var thumbs = $$('button', sec).filter(function (b) { return $('img', b); });
    if (!box || !inputs.length || thumbs.length < 2) return;

    var prev = img.getAttribute('src');
    var mo = new MutationObserver(function () {
      var now = img.getAttribute('src');
      if (now === prev) return;
      var g = el('img', 'vx-ghost'); g.alt = ''; g.src = prev; prev = now;
      img.after(g);
      g.addEventListener('animationend', function () { g.remove(); });
    });
    mo.observe(img, { attributes: true, attributeFilter: ['src'] });

    // The first bottle already carries a printed label, so the demo words go on the plain ones.
    var words = [null, 'Untuk Ibu,<br>selamanya', 'Dewi &amp; Arga<br>2026'];
    var tilt = [null, 'translate(-3%,3%) rotate(14deg) skewX(-4deg)', 'translate(0,6%)'];
    var i = 0, seen = false, taken = false, carve = null, timer;
    var vis = new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }, { threshold: 0.35 });
    vis.observe(box);
    function stop() { taken = true; clearInterval(timer); if (carve) { carve.remove(); carve = null; } }
    ['pointerdown', 'focusin', 'keydown'].forEach(function (t) { sec.addEventListener(t, stop); });
    timer = setInterval(function () {
      if (!seen || taken || document.hidden) return;
      i = (i + 1) % thumbs.length;
      thumbs[i].click();
      if (carve) { carve.remove(); carve = null; }
      if (words[i]) {
        carve = el('div', 'vx-carve', box); carve.setAttribute('aria-hidden', 'true');
        carve.style.transform = tilt[i];
        el('p', 'engraved-text', carve).innerHTML = words[i];
      }
    }, 4200);
    cleanups.push(function () { clearInterval(timer); mo.disconnect(); vis.disconnect(); });
  }

  /* ---------- Bois Rouge ---------- */
  function bois(sec) {
    var bg = $(':scope > img', sec), wrap = sec.lastElementChild;
    var top = wrap.children[0], info = wrap.children[1];
    $$('.select-none > div', sec).forEach(letters);
    $$('.grid > div', sec).forEach(function (n, i) { reveal(n, 'up', i * 0.14); });

    // A spotlight photo uploaded in the admin panel keeps the photo layout.
    if (!bg || bg.getAttribute('src').indexOf('/images/vaelux-hero-original.jpg') !== 0) {
      parallax(bg, 90, 1.12);
      var layer = el('div', '', sec);
      layer.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:5';
      embers(layer, 44);
      return;
    }

    sec.setAttribute('data-vx-bois', '');
    top.classList.add('vx-bois-top');
    info.classList.add('vx-bois-info');
    var notes = info.children[1];
    notes.classList.add('vx-notes');
    ['First 10 minutes', '1 to 4 hours', 'Until the morning after'].forEach(function (t, i) {
      if (notes.children[i]) notes.children[i].lastElementChild.setAttribute('data-when', t);
    });

    var flacon = el('div', 'vx-flacon', top);
    var float = el('div', 'vx-flacon-float', el('div', 'vx-flacon-in', flacon));
    var img = el('img', '', float); img.alt = 'VAELUX Eau de Parfum 30 ml'; img.src = '/motion/bois-bottle.webp';
    el('div', 'vx-flacon-tint', float);
    io.observe(flacon);
    embers(el('div', 'vx-bois-air', top), 58);
    frames.push(function () {
      var r = top.getBoundingClientRect();
      if (r.bottom < -300 || r.top > innerHeight + 300) return;
      var k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      flacon.style.transform = 'translate3d(' + (mouse.x * 14).toFixed(1) + 'px,' + (-k * 70 + mouse.y * 9).toFixed(1) + 'px,0)';
    });
  }

  /* ---------- Home ---------- */
  function home(root) {
    var s = $$(':scope > section', root);
    hero(s[0]);
    if (s[1]) {
      sentence($('p', s[1]));
      $$(':scope > *', s[1]).slice(1).forEach(function (n, i) { reveal(n, 'up', i * 0.12); });
    }
    if (s[2]) {
      reveal(s[2].firstElementChild);
      var cards = $$('button', s[2]);
      [0.22, 0, 0.36, 0.5].forEach(function (d, i) { reveal(cards[i], 'up', d); });
    }
    if (s[3]) {
      $$('h2, h2 ~ p, .max-w-sm', s[3]).forEach(function (n, i) { reveal(n, 'up', i * 0.12); });
      var wide = $('img[src*="collection-lineup"]', s[3]);
      if (wide) { reveal(wide.parentElement, 'clip'); parallax(wide, 60, 1.14); }
      var empty = $('.rounded-xl.text-center', s[3]);
      reveal(empty);
    }
    if (s[4]) bois(s[4]);
    if (s[5]) {
      var cols = $$(':scope > div > div', s[5]);
      reveal(cols[0], 'clip'); reveal(cols[1], 'up', 0.15);
      engraving(s[5]);
    }
    if (s[6]) {
      $$('.overflow-hidden', s[6]).forEach(function (n) { n.setAttribute('data-vx-swap', ''); });
      $$('.grid > div', s[6]).forEach(function (n, i) { reveal(n, i === 1 ? 'up' : 'clip', i * 0.12); });
    }
    if (s[7]) {
      parallax($(':scope > img', s[7]), 110, 1.16);
      $$('h2, h2 + p', s[7]).forEach(function (n, i) { reveal(n, 'up', i * 0.15); });
    }
  }

  /* ---------- Other pages: headings and cards only ---------- */
  function cardsIn(root) {
    $$('.product-card', root).forEach(function (c, i) { reveal(c, 'up', (i % 3) * 0.1); });
  }
  function inner(root) {
    root.setAttribute('data-vx-page', '');
    if ($('table, input[type="password"]', root)) return;   // portals stay plain
    $$('h1, h2', root).forEach(function (n) { reveal(n); });
  }

  function mount() {
    var main = $('#root main');
    var next = main && main.firstElementChild;
    if (!next) return;
    if (next !== page) {
      cleanups.forEach(function (f) { f(); });
      cleanups = []; frames = []; page = next;
      if ($(':scope > section > img[alt^="VAELUX Eau de Parfum"]', next) && $('.animate-marquee', next)) home(next);
      else inner(next);
      var foot = $('footer .text-\\[22vw\\]');
      if (foot && !foot.hasAttribute('data-vx-big')) letters(foot);
    }
    cardsIn(next);
  }

  addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });

  requestAnimationFrame(function loop(now) {
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
    for (var i = 0; i < frames.length; i++) frames[i](now);
    requestAnimationFrame(loop);
  });

  var start = function () {
    new MutationObserver(mount).observe($('#root'), { childList: true, subtree: true });
    mount();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
