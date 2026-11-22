(function () {
  // Mobile navigation
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('nav-open', open);
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      }
    });
  }

  // FAQ accordion
  var faqs = document.querySelectorAll('.faq-btn');
  faqs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      faqs.forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        b.querySelector('.faq-sign').textContent = '+';
        document.getElementById(b.getAttribute('aria-controls')).classList.remove('open');
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        btn.querySelector('.faq-sign').textContent = '−';
        document.getElementById(btn.getAttribute('aria-controls')).classList.add('open');
      }
    });
  });

  // Testimonial carousel (Feedspace widget, same as the live site)
  var slot = document.querySelector('.feedspace-embed');
  if (slot) {
    var loadFs = function () {
      var t = document.createElement('script');
      t.src = 'https://js.feedspace.io/v1/embed/embed.min.js';
      t.async = true;
      document.head.appendChild(t);
    };
    if ('IntersectionObserver' in window) {
      var fio = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { fio.disconnect(); loadFs(); }
      }, { rootMargin: '400px' });
      fio.observe(slot);
    } else { loadFs(); }
  }

  // Before / After tabs on the homepage case studies
  document.querySelectorAll('.ba-tabs').forEach(function (tabs) {
    var card = tabs.parentElement;
    tabs.querySelectorAll('[role="tab"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var which = btn.getAttribute('data-panel');
        tabs.querySelectorAll('[role="tab"]').forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        card.querySelectorAll('.ba-panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== which; });
      });
    });
  });

  // Scroll reveal
  var els = document.querySelectorAll('section h2, section h3, section p, section figure, .offer, .stat, .pw-card, .pw-case, .ex, .ba, .cs-item-head, .res-grid > div, .photo-strip, .taste, .testi, .faq, .first-win');
  var list = [];
  els.forEach(function (el) {
    if (el.closest('.hero') || el.closest('.cs-hero') || el.closest('.reveal')) return;
    el.classList.add('reveal');
    list.push(el);
  });
  if (!('IntersectionObserver' in window)) {
    list.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  list.forEach(function (el) { io.observe(el); });
})();

// Scale Ready OS waitlist forms (Kit form 9611831) and mobile CTA
(function () {
  document.querySelectorAll('.sr-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!false) { fetch(f.action, { method: 'POST', body: new FormData(f), mode: 'no-cors' }).catch(function () {}); }
      f.hidden = true; f.nextElementSibling.hidden = false;
    });
  });
  var bar = document.getElementById('srSticky'), hero = document.getElementById('waitlist'), close = document.getElementById('waitlist-form');
  if (bar && hero && close && 'IntersectionObserver' in window) {
    var seen = { hero: true, close: false };
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { seen[en.target === hero ? 'hero' : 'close'] = en.isIntersecting; });
      bar.hidden = seen.hero || seen.close;
    }).observe(hero);
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { seen.close = en.isIntersecting; });
      bar.hidden = seen.hero || seen.close;
    }).observe(close);
  }
})();
