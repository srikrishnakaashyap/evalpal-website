/* EvalPal — behaviour. No dependencies. Content is fully visible without this file. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- revision cloud path: scalloped rectangle, drawn clockwise ---------- */
  function cloudPath(x, y, w, h, r) {
    var d = 'M' + x + ' ' + y;
    function edge(len, dx, dy) {
      var n = Math.max(2, Math.round(len / (r * 2)));
      var seg = len / n, rad = seg * 0.62, out = '';
      for (var i = 1; i <= n; i++) {
        out += ' A' + rad.toFixed(2) + ' ' + rad.toFixed(2) + ' 0 0 1 ' +
          (cx + dx * seg * i).toFixed(2) + ' ' + (cy + dy * seg * i).toFixed(2);
      }
      return out;
    }
    var cx = x, cy = y;
    d += edge(w, 1, 0); cx = x + w;
    d += edge(h, 0, 1); cy = y + h;
    d += edge(w, -1, 0); cx = x;
    d += edge(h, 0, -1);
    return d + 'Z';
  }

  /* ---------- split-flap style value change ---------- */
  var GLYPHS = '0123456789';
  function flip(el, to, done) {
    if (reduce) { el.textContent = to; if (done) done(); return; }
    var len = to.length, settled = 0, t0 = performance.now();
    el.classList.add('flipping');
    var per = 70, spin = 380;
    (function tick(now) {
      var t = now - t0, out = '';
      settled = 0;
      for (var i = 0; i < len; i++) {
        var lockAt = spin + i * per;
        if (t >= lockAt || !/[0-9]/.test(to[i])) { out += to[i]; settled++; }
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (settled < len) requestAnimationFrame(tick);
      else { el.classList.remove('flipping'); if (done) done(); }
    })(t0);
  }

  /* ---------- hero: the revision run ---------- */
  var plan = document.getElementById('plan');
  var rows = Array.prototype.slice.call(document.querySelectorAll('.rev tbody tr'));
  var clouds = document.getElementById('clouds');
  var deltas = document.getElementById('deltas');
  var replayBtn = document.getElementById('replay');

  if (plan && rows.length && clouds && deltas) {
    var mk = [document.getElementById('mk1'), document.getElementById('mk2')];
    var barsNew = document.getElementById('prompt-bars-new');
    var spec = [
      { rect: [138, 125, 56, 24, 5.5], tag: [204, 158], mk: 0, from: 148, to: 166 },
      { rect: [298, 125, 44, 24, 5.5], tag: [352, 158], mk: 1, from: 328, to: 309 },
      { rect: [438, 321, 132, 44, 6],  tag: [582, 330], mk: -1 }
    ];
    var built = [];

    spec.forEach(function (s, i) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', cloudPath.apply(null, s.rect));
      p.setAttribute('pathLength', '1');
      p.setAttribute('class', 'cloud');
      p.style.strokeDasharray = '1';
      clouds.appendChild(p);

      var g = document.createElementNS(NS, 'g');
      var tri = document.createElementNS(NS, 'path');
      var tx = s.tag[0], ty = s.tag[1];
      tri.setAttribute('d', 'M' + tx + ' ' + (ty - 9) + ' ' + (tx - 9) + ' ' + (ty + 6) + ' ' + (tx + 9) + ' ' + (ty + 6) + 'Z');
      tri.setAttribute('fill', '#F1F4F5');
      tri.setAttribute('stroke', '#E0245E');
      tri.setAttribute('stroke-width', '1.4');
      var txt = document.createElementNS(NS, 'text');
      txt.setAttribute('x', tx); txt.setAttribute('y', ty + 3.5);
      txt.setAttribute('font-family', 'Red Hat Mono, monospace');
      txt.textContent = String(i + 1);
      g.appendChild(tri); g.appendChild(txt);
      deltas.appendChild(g);
      built.push({ path: p, tag: g });
    });

    var timers = [], running = false;
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function setMarker(i, x, animate) {
      var m = mk[i];
      if (!m) return;
      if (!animate) m.style.transition = 'none';
      m.setAttribute('transform', 'translate(' + x + ' 132)');
      m.style.transform = 'translate(' + x + 'px,132px)';
      if (!animate) { void m.getBoundingClientRect(); m.style.transition = ''; }
    }

    function placeChg(el, pending) {
      el.textContent = pending ? el.dataset.to.replace(/[^.]/g, '·') : el.dataset.to;
    }

    function reset(finalState) {
      clearTimers();
      spec.forEach(function (s, i) {
        if (s.mk >= 0) setMarker(s.mk, finalState ? s.to : s.from, false);
        var b = built[i];
        b.path.style.transition = 'none';
        b.path.style.strokeDashoffset = finalState ? '0' : '1';
        b.tag.style.opacity = finalState ? '1' : '0';
        void b.path.getBoundingClientRect();
        b.path.style.transition = '';
      });
      barsNew.setAttribute('opacity', finalState ? '1' : '0');
      rows.forEach(function (r) {
        r.classList.remove('live');
        r.classList.toggle('pending', !finalState);
        Array.prototype.forEach.call(r.querySelectorAll('.chg'), function (c) { placeChg(c, !finalState); });
      });
    }

    function step(i) {
      var s = spec[i], b = built[i], r = rows[i];
      rows.forEach(function (x) { x.classList.remove('live'); });
      r.classList.add('live');
      b.path.style.transition = 'stroke-dashoffset 700ms cubic-bezier(.16,1,.3,1)';
      b.path.style.strokeDashoffset = '0';
      b.tag.style.transition = 'opacity 300ms .5s';
      b.tag.style.opacity = '1';
      later(function () {
        if (s.mk >= 0) setMarker(s.mk, s.to, true);
        else barsNew.setAttribute('opacity', '1');
        Array.prototype.forEach.call(r.querySelectorAll('.chg'), function (c) { flip(c, c.dataset.to); });
      }, 600);
      later(function () { r.classList.remove('pending'); }, 1500);
    }

    function finalStep() {
      var r = rows[3];
      rows.forEach(function (x) { x.classList.remove('live'); });
      r.classList.add('live');
      Array.prototype.forEach.call(r.querySelectorAll('.chg'), function (c) { flip(c, c.dataset.to); });
      later(function () { r.classList.remove('pending'); r.classList.remove('live'); running = false; if (replayBtn) replayBtn.disabled = false; }, 1500);
    }

    function run() {
      if (running) return;
      running = true;
      if (replayBtn) replayBtn.disabled = true;
      reset(false);
      var t = 700;
      for (var i = 0; i < 3; i++) { (function (n) { later(function () { step(n); }, t + n * 2000); })(i); }
      later(finalStep, t + 3 * 2000);
    }

    if (reduce) {
      reset(true);
      if (replayBtn) replayBtn.hidden = true;
    } else {
      reset(false);
      var start = function () { later(run, 400); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
      if (replayBtn) replayBtn.addEventListener('click', function () { running = false; run(); });
    }
  }

  /* ---------- diagram strokes draw in once, when scrolled to ---------- */
  var draws = document.querySelectorAll('.draw-in');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    draws.forEach(function (n) { io.observe(n); });
  } else {
    draws.forEach(function (n) { n.classList.add('in'); });
  }

  /* ---------- waitlist forms (Formspree, AJAX with a plain POST fallback) ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  Array.prototype.forEach.call(document.querySelectorAll('form[data-waitlist]'), function (form) {
    var msg = form.querySelector('.form-msg');
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.querySelector('.btn-label');
    var email = form.querySelector('input[type="email"]');
    var idle = label.textContent;

    function say(text, kind) {
      msg.textContent = text;
      msg.className = 'form-msg' + (kind ? ' ' + kind : '');
    }
    function succeed() {
      form.classList.add('done');
      say("Request received. We'll email you with next steps.", 'ok');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      email.removeAttribute('aria-invalid');
      var value = email.value.trim();
      if (!EMAIL_RE.test(value)) {
        email.setAttribute('aria-invalid', 'true');
        say('Enter a valid work email, like you@company.com.', 'err');
        email.focus();
        return;
      }
      var trap = form.querySelector('[name="_gotcha"]');
      if (trap && trap.value) { succeed(); return; }

      btn.disabled = true;
      label.textContent = 'Sending…';
      say('', '');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (res.ok) { succeed(); return; }
        return res.json().then(function (data) {
          var text = data && data.errors && data.errors.length
            ? data.errors.map(function (x) { return x.message; }).join(' ')
            : 'We could not save that. Please try again in a moment.';
          say(text, 'err');
        }, function () {
          say('We could not save that. Please try again in a moment.', 'err');
        });
      }).catch(function () {
        say('Network problem. Check your connection and try again.', 'err');
      }).then(function () {
        btn.disabled = false;
        label.textContent = idle;
      });
    });

    email.addEventListener('input', function () {
      if (email.getAttribute('aria-invalid')) { email.removeAttribute('aria-invalid'); say('', ''); }
    });
  });
})();

(function(){var d=document.querySelector('.dims');if(!d)return;if(!('IntersectionObserver' in window)){d.classList.add('in');return}
var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){d.classList.add('in');o.disconnect()}},{threshold:.5});o.observe(d)})();
