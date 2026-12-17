(function () {
  'use strict';

  // ---- nav background + reading progress ----
  var nav = document.getElementById('tnav');
  var bar = document.getElementById('progress');
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // ---- reveal on scroll ----
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }
  }

  // ---- table of contents from h2 headings ----
  var toc = document.getElementById('tocList');
  if (toc) {
    var heads = document.querySelectorAll('.prose h2[id]:not(.no-num)');
    Array.prototype.forEach.call(heads, function (h) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent.trim();
      li.appendChild(a);
      toc.appendChild(li);
    });
    if (!toc.children.length) {
      var box = toc.closest ? toc.closest('.toc') : toc.parentNode;
      if (box) box.style.display = 'none';
    }
  }

  // ---- exercise solution toggles ----
  Array.prototype.forEach.call(document.querySelectorAll('.sol-btn'), function (btn) {
    var sol = btn.parentNode.querySelector('.solution');
    if (!sol) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', function () {
      var open = sol.hasAttribute('hidden');
      if (open) {
        sol.removeAttribute('hidden');
        btn.textContent = 'Hide solution';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        sol.setAttribute('hidden', '');
        btn.textContent = 'Show solution';
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ---- twinkling starfield in page heroes ----
  (function () {
    var canvases = Array.prototype.slice.call(document.querySelectorAll('canvas.starfield'));
    if (!canvases.length) return;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    canvases.forEach(function (cv) {
      var ctx = cv.getContext('2d');
      var W = 0, H = 0, DPR = 1, stars = [], raf = null, visible = true;

      function makeStars() {
        stars = [];
        var n = Math.round(Math.min(160, Math.max(55, W * H / 9000)));
        for (var i = 0; i < n; i++) {
          var r = Math.random();
          stars.push({
            x: Math.random(), y: Math.random(),
            s: 0.35 + Math.pow(Math.random(), 2.6) * 1.25,
            a: 0.22 + Math.random() * 0.62,
            ph: Math.random() * Math.PI * 2,
            sp: 0.3 + Math.random() * 1.1,
            col: r < 0.2 ? 'rgb(255,222,190)' : (r > 0.7 ? 'rgb(176,202,255)' : 'rgb(224,232,250)'),
            drift: 0.0007 + Math.random() * 0.0028
          });
        }
      }

      function draw(t) {
        if (!W || !H) return;
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'lighter';
        for (var i = 0; i < stars.length; i++) {
          var s = stars[i];
          var fx = (s.x + (reduce ? 0 : t * s.drift)) % 1;
          if (fx < 0) fx += 1;
          var tw = reduce ? 1 : (0.65 + 0.35 * Math.sin(t * s.sp + s.ph));
          ctx.globalAlpha = Math.min(1, s.a * tw);
          ctx.fillStyle = s.col;
          ctx.beginPath();
          ctx.arc(fx * W, s.y * H, s.s, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      }

      function loop(ts) {
        raf = null;
        if (!visible || document.hidden) return;
        draw(ts / 1000);
        raf = requestAnimationFrame(loop);
      }
      function ensure() {
        if (visible && !document.hidden && !reduce && raf === null) raf = requestAnimationFrame(loop);
      }
      function resize() {
        if (!cv.clientWidth || !cv.clientHeight) return;
        DPR = Math.min(window.devicePixelRatio || 1, 2);
        W = cv.clientWidth; H = cv.clientHeight;
        cv.width = Math.round(W * DPR);
        cv.height = Math.round(H * DPR);
        makeStars();
        draw(0);
      }

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (!visible && raf !== null) { cancelAnimationFrame(raf); raf = null; }
          else ensure();
        }, { threshold: 0.01 }).observe(cv);
      }
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) { if (raf !== null) { cancelAnimationFrame(raf); raf = null; } }
        else ensure();
      });
      if ('ResizeObserver' in window) new ResizeObserver(resize).observe(cv);
      window.addEventListener('resize', resize);
      resize();
      ensure();
    });
  })();
})();
