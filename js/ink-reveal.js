(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll('.ink-post-card[data-reveal]'));

  cards.forEach(function (card, index) {
    card.style.setProperty('--reveal-delay', Math.min(index * 110, 900) + 'ms');
  });

  function showAll() {
    cards.forEach(function (card) {
      card.classList.add('is-visible');
    });
  }

  if (!('IntersectionObserver' in window)) {
    showAll();
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -5% 0px'
  });

  cards.forEach(function (card) {
    observer.observe(card);
  });

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.ink-toggle');
    if (!button) return;

    event.preventDefault();
    event.stopPropagation();

    var target = document.getElementById(button.getAttribute('data-target'));
    if (!target) return;

    var expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    button.textContent = expanded ? '展开阅读' : '收起摘要';
    target.classList.toggle('is-expanded', !expanded);
  });
})();
