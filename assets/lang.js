/* 한국어 / 영어 전환.
   <head>에서 동기적으로 불러야 첫 화면에서 두 언어가 겹쳐 보이지 않습니다.

   본문에 새 문장을 넣을 때는 두 벌을 나란히 씁니다.
     <p data-lang="ko">한국어</p>
     <p data-lang="en">English</p>
   그러면 style.css가 현재 언어 쪽만 보여줍니다. */
(function () {
  var KEY = 'lang';
  var root = document.documentElement;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function initial() {
    var saved = stored();
    if (saved === 'ko' || saved === 'en') return saved;

    var browser = (navigator.language || 'ko').toLowerCase();
    return browser.indexOf('ko') === 0 ? 'ko' : 'en';
  }

  function apply(lang) {
    root.lang = lang;

    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;

    var description = root.getAttribute('data-desc-' + lang);
    var meta = document.querySelector('meta[name="description"]');
    if (description && meta) meta.setAttribute('content', description);

    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute('data-set-lang') === lang;
      buttons[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      buttons[i].classList.toggle('on', on);
    }
  }

  apply(initial());

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.lang);

    var buttons = document.querySelectorAll('[data-set-lang]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var lang = this.getAttribute('data-set-lang');
        try { localStorage.setItem(KEY, lang); } catch (e) {}
        apply(lang);
      });
    }
  });
})();
