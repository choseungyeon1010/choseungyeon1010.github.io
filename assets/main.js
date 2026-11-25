// 모바일 메뉴 + 카테고리 필터
(function () {
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var grid = document.getElementById('grid');
  if (grid) {
    var btns = document.querySelectorAll('.chip-btn');
    var cards = grid.querySelectorAll('.card');
    function apply(cat) {
      cards.forEach(function (c) {
        c.style.display = (cat === 'all' || c.getAttribute('data-cat') === cat) ? '' : 'none';
      });
      btns.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-filter') === cat); });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
    });
    var hash = decodeURIComponent((location.hash || '').replace('#', ''));
    if (hash) {
      var target = document.querySelector('.chip-btn[data-filter="' + hash + '"]');
      if (target) apply(hash);
    }
  }
})();
