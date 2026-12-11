/* Suporte3D – alternância de tema e menu mobile. Sem rastreadores. */
(function () {
  var root = document.documentElement;
  var KEY = 'suporte3d-tema';

  function currentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var next = theme === 'light' ? 'escuro' : 'claro';
      btn.setAttribute('aria-label', 'Mudar para o tema ' + next);
      btn.setAttribute('title', 'Mudar para o tema ' + next);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#0b1120');
  }

  applyTheme(currentTheme());

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var theme = currentTheme() === 'light' ? 'dark' : 'light';
        try { localStorage.setItem(KEY, theme); } catch (e) {}
        applyTheme(theme);
      });
    }

    var menuBtn = document.getElementById('menu-toggle');
    var nav = document.getElementById('nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.addEventListener('click', function (ev) {
        if (ev.target.tagName === 'A') {
          nav.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    var ano = document.getElementById('ano');
    if (ano) ano.textContent = String(new Date().getFullYear());
  });
})();
