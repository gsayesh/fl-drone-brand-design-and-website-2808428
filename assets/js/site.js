/* Nutmeg Aerial Media: small helpers (sticky header, mobile menu, demo form). */
(function () {
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('nav');
  var btn = document.getElementById('menuBtn');

  function onScroll() { header.classList.toggle('solid', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    header.classList.toggle('solid', open || window.scrollY > 24);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  });

  /* Demo forms: in WordPress these are Elementor Form widgets that email the request to the owner. */
  document.querySelectorAll('form[data-demo]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelector('.form-done').hidden = false;
      form.querySelector('button[type=submit]').disabled = true;
    });
  });

  document.getElementById('yr').textContent = new Date().getFullYear();
  document.documentElement.setAttribute('data-page-h', document.documentElement.scrollHeight);
})();
