// Появления, шапка, год
(function () {
  'use strict';

  // Каскад hero
  requestAnimationFrame(function () {
    document.querySelectorAll('.rise').forEach(function (el) {
      el.classList.add('go');
    });
  });

  // Появления при скролле — деликатный дрейф вверх (контент всегда видим,
  // анимация — только живым браузерам с IO, чтобы страница не была пустой в снимках)
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.style.transform = '';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.drift').forEach(function (el) {
    el.style.transition = 'transform 0.6s cubic-bezier(0.22,0.8,0.3,1)';
    el.style.transform = 'translateY(18px)';
    io.observe(el);
  });

  // Тень шапки при скролле
  var top = document.querySelector('.top');
  if (top) {
    var onScroll = function () {
      top.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Год в футере
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
