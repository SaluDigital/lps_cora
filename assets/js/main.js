(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Reveal on scroll */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* Texto que "acende" palavra por palavra conforme a rolagem */
  var fill = document.querySelector('[data-fill]');
  if (fill) {
    var words = fill.textContent.trim().split(/\s+/);
    fill.innerHTML = words.map(function (w) { return '<span>' + w + '</span>'; }).join(' ');
    var spans = fill.querySelectorAll('span');
    var update = function () {
      var r = fill.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      p = Math.min(1, Math.max(0, p));
      var n = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('on', i < n || reduce); });
    };
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* Inclinação sutil do arco do hero (desktop) */
  var tilt = document.querySelector('[data-tilt]');
  if (tilt && !reduce && window.matchMedia('(hover: hover)').matches) {
    var hero = tilt.closest('.hero');
    hero.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 2;
      var y = (e.clientY / window.innerHeight - 0.5) * 2;
      tilt.style.transform = 'perspective(1000px) rotateY(' + (x * 5) + 'deg) rotateX(' + (-y * 4) + 'deg)';
    });
    hero.addEventListener('mouseleave', function () { tilt.style.transform = ''; });
  }

  /* WhatsApp flutuante */
  var fab = document.getElementById('fab');
  var btn = document.getElementById('fabBtn');
  var menu = document.getElementById('fabMenu');
  function setFab(open) {
    fab.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-hidden', !open);
  }
  if (fab && btn && menu) {
    btn.addEventListener('click', function (e) { e.stopPropagation(); setFab(!fab.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!fab.contains(e.target)) setFab(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setFab(false); });
  }

})();
