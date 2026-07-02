/* main.js — mobielmenu, dropdown-toggles op mobiel, jaartal in footer */
(function () {
  var body = document.body;
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Sluit menu bij klik op een echte link (niet op de dropdown-knop)
  if (nav) {
    nav.addEventListener('click', function (e) {
      var link = e.target.closest('a');
      if (link) { body.classList.remove('nav-open'); if (toggle) toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Dropdown-accordions op mobiel
  document.querySelectorAll('.nav-drop').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (window.matchMedia('(max-width:960px)').matches) {
        var li = btn.closest('.has-menu');
        var open = li.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
    });
  });

  // Escape sluit het mobiele menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      body.classList.remove('nav-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Jaartal
  var jaar = document.getElementById('jaar');
  if (jaar) jaar.textContent = new Date().getFullYear();
})();
