// The bar shows the page's name once the big one has scrolled out of view.
document.addEventListener('DOMContentLoaded', function () {
  var bar = document.querySelector('.stick');
  if (!('IntersectionObserver' in window)) return;
  new IntersectionObserver(function (entries) {
    var entry = entries[entries.length - 1];
    bar.classList.toggle('scrolled', !entry.isIntersecting && entry.boundingClientRect.top < 0);
  }, { rootMargin: '-' + bar.offsetHeight + 'px 0px 0px' }).observe(document.querySelector('h1'));
});
