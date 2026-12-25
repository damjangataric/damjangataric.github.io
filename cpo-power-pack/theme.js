// Light or dark: the visitor's own choice if they made one, otherwise their system setting, otherwise light.
// Loaded in the head without defer, so the page never flashes in the wrong theme.
(function () {
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  function save(theme) { try { localStorage.setItem('theme', theme); } catch (e) {} }
  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#131313' : '#F6EFDD';
    var button = document.querySelector('.switch');
    if (button) button.setAttribute('aria-checked', String(theme === 'dark'));
  }
  function current() { return saved() || (system.matches ? 'dark' : 'light'); }

  apply(current());
  if (system.addEventListener) system.addEventListener('change', function () { apply(current()); });
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.switch');
    button.hidden = false;
    apply(current());
    button.addEventListener('click', function () {
      var theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      save(theme);
      apply(theme);
    });
  });
})();
