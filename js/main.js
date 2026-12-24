/* Prestige - interactions */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- Theme (dark / light) ---------- */
  var toggle = document.getElementById('themeToggle');
  var icon = document.getElementById('themeIcon');
  function setTheme(t) {
    root.setAttribute('data-bs-theme', t);
    if (icon) icon.className = t === 'dark' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    try { localStorage.setItem('prestige-theme', t); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('prestige-theme'); } catch (e) {}
  setTheme(saved || 'dark');
  if (toggle) {
    toggle.addEventListener('click', function () {
      setTheme(root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark');
    });
  }

  /* ---------- Navbar au scroll ---------- */
  var nav = document.querySelector('.navbar');
  if (nav) {
    var keep = nav.classList.contains('scrolled');
    var onScroll = function () {
      if (window.scrollY > 40) nav.classList.add('scrolled');
      else if (!keep) nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Apparition au scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('active'); });
  }
})();
