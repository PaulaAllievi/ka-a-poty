// Menú mobile (reemplaza el comportamiento del Navbar de Webflow)
(function () {
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav_toggle');
  if (!nav || !toggle) return;

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });

  nav.querySelectorAll('.nav_link').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
})();
