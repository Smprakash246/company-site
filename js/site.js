/* Header, footer and site.json bindings. Every name lives in data/site.json. */
window.N = window.N || {};
(function (N) {
  var root = document.body.dataset.root || '';
  N.root = root;
  N.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  N.load = (function () {
    var p;
    return function () {
      return p || (p = fetch(root + 'data/site.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (s) { N.site = s; return s; }));
    };
  })();
  N.wa = function (text, phone) { return 'https://wa.me/' + String(phone || N.site.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(text); };

  var NAV = [['services.html', 'Services'], ['drocore-ai', 'Drocore AI'], ['clients.html', 'Clients'], ['industries/healthcare.html', 'For clinics'], ['work', 'Work'], ['about.html', 'About'], ['contact.html', 'Contact']];

  function header(s) {
    var here = location.pathname.replace(/^.*?\/(industries\/)?([^/]*)$/, '$1$2') || 'index.html';
    here = here.replace(/^(work|drocore-ai)\.html$/, '$1');
    return '<div class="wrap">' +
      '<a class="logo" href="' + root + 'index.html" aria-label="' + N.esc(s.company) + ' home"><img src="' + root + 'assets/brand/drocore-logo-animated.svg" alt="' + N.esc(s.company) + '" width="142" height="36"></a>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button>' +
      '<nav class="nav" id="nav" aria-label="Main">' + NAV.map(function (n) {
        return '<a href="' + root + n[0] + '"' + (here === n[0] ? ' aria-current="page"' : '') + '>' + N.esc(n[1]) + '</a>';
      }).join('') + '<a class="btn signal small nav-audit" href="' + N.wa('Hi, I would like a free audit of my business.') + '">Get a free audit</a></nav>' +
      '<a class="btn signal small header-cta" href="' + N.wa('Hi, I would like a free audit of my business.') + '">Get a free audit</a></div>';
  }

  function footer(s) {
    return '<div class="wrap"><div class="cols">' +
      '<div><div class="big">' + N.esc(s.company) + '</div><p>A small remote team for websites, apps, marketing and automation.</p></div>' +
      '<div><ul><li><a href="' + root + 'services.html">Services</a></li><li><a href="' + root + 'clients.html">Clients</a></li><li><a href="' + root + 'industries/healthcare.html">For clinics</a></li><li><a href="' + root + 'work">Work</a></li><li><a href="' + root + 'about.html">About</a></li></ul></div>' +
      '<div data-contact></div>' +
      '</div><p class="fine"><span>© ' + new Date().getFullYear() + ' ' + N.esc(s.company) + '</span></p></div>';
  }

  N.load().then(function (s) {
    var h = document.getElementById('site-header'), f = document.getElementById('site-footer');
    if (h) h.innerHTML = header(s);
    if (f) f.innerHTML = footer(s);
    document.querySelectorAll('[data-contact]').forEach(function (el) {
      var message = el.dataset.contact || 'Hi ' + s.company + ', I would like to discuss a project.';
      el.innerHTML = [s.phone, s.second_phone].map(function (phone) {
        return '<div class="contact-line"><a href="tel:' + phone.replace(/[^+0-9]/g, '') + '">' + N.esc(phone) + '</a>' +
          '<a class="contact-wa" href="' + N.wa(message, phone) + '">WhatsApp<span class="visually-hidden"> ' + N.esc(phone) + '</span> ↗</a></div>';
      }).join('') + '<a href="mailto:' + N.esc(s.email) + '">' + N.esc(s.email) + '</a>';
    });
    document.querySelectorAll('[data-services]').forEach(function (el) {
      el.innerHTML = s.services.map(function (service, i) {
        return '<div class="spec-row"><span class="mono">' + String(i + 1).padStart(2, '0') +
          '</span><h3>' + N.esc(service[0]) + '</h3><p>' + N.esc(service[1]) + '</p></div>';
      }).join('');
    });
    document.querySelectorAll('[data-site]').forEach(function (el) { el.textContent = s[el.dataset.site] || ''; });
    document.querySelectorAll('[data-wa]').forEach(function (el) { el.href = N.wa(el.dataset.wa || ('Hi ' + s.company + '!')); });
    document.querySelectorAll('[data-tel]').forEach(function (el) { el.href = 'tel:' + s.phone.replace(/\s/g, ''); });
    document.querySelectorAll('[data-href]').forEach(function (el) { el.href = s[el.dataset.href] || el.href; });
    if (document.title.indexOf('{company}') > -1) document.title = document.title.replace('{company}', s.company);
    document.querySelectorAll('[data-company]').forEach(function (el) {
      var company = s.companies.find(function (c) { return c.id === el.dataset.company; });
      if (company) el.textContent = company.name;
    });
    document.querySelectorAll('[data-company-link]').forEach(function (el) {
      var company = s.companies.find(function (c) { return c.id === el.dataset.companyLink; });
      if (company) el.href = s[company.url] || company.url;
    });
    document.querySelectorAll('[data-companies]').forEach(function (el) {
      el.innerHTML = s.companies.map(function (c) {
        var url = s[c.url] || c.url;
        return '<article class="company-card"><span class="mono">' + N.esc(c.sector || '') + '</span><h3>' + N.esc(c.name) + '</h3>' +
          '<ul class="svc">' + (c.services || []).map(function (x) { return '<li>' + N.esc(x) + '</li>'; }).join('') + '</ul>' +
          (c.note ? '<p class="note">' + N.esc(c.note) + '</p>' : '') +
          (url ? '<a class="btn line small" href="' + N.esc(url) + '" target="_blank" rel="noopener noreferrer">Visit site<span class="visually-hidden">: ' + N.esc(c.name) + ' (opens in a new tab)</span></a>' : '') + '</article>';
      }).join('');
    });
    var btn = document.querySelector('.menu-btn');
    if (btn) btn.addEventListener('click', function () {
      var open = document.getElementById('nav').classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    document.dispatchEvent(new CustomEvent('site:ready'));
  });
})(window.N);
