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
})();
