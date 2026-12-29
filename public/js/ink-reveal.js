(function () {
  'use strict';

  var cards = Array.prototype.slice.call(document.querySelectorAll('.ink-home-card[data-reveal]'));

  if (cards.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var card = entry.target;
        if (entry.isIntersecting) {
          card.classList.remove('is-leaving');
          card.classList.add('is-visible');
        } else {
          card.classList.remove('is-visible');
          card.classList.add('is-leaving');
        }
      });
    }, {
      root: null,
      rootMargin: '-12% 0px -18% 0px',
      threshold: 0.08
    });

    cards.forEach(function (card) {
      observer.observe(card);
    });
  } else {
    cards.forEach(function (card) {
      card.classList.add('is-visible');
    });
  }

  // 从文章页返回时，确保直接定位到卡片列表，而不是停在开场图
  document.addEventListener('click', function (event) {
    var link = event.target.closest('[data-ink-back="posts"]');
    if (!link) return;

    event.preventDefault();

    var target = document.querySelector('#posts');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = '/#posts';
    }
  });

  if (location.hash === '#posts') {
    window.setTimeout(function () {
      var target = document.querySelector('#posts');
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    }, 120);
  }
})();
