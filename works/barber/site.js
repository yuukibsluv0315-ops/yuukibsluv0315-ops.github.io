// site-kit v1 — メニューの開閉、スクロール時の動き
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');

  // スマホのメニュー
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ヘッダーの下線
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // スクロールで現れる動き（?shot=1 を付けると最初から全部表示。画像の書き出し用）
  var items = document.querySelectorAll('.reveal');
  var showAll = /[?&]shot=1/.test(location.search) || !('IntersectionObserver' in window);
  if (showAll) {
    items.forEach(function (el) { el.style.transition = 'none'; el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // フッターの年
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
