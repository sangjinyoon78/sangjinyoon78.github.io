/* 증서 보기: 누르면 페이지 위에 이미지를 크게 띄웁니다.
   스크립트가 없어도 링크가 이미지를 바로 엽니다. */
(function () {
  var links = document.querySelectorAll('a.cert');
  if (!links.length || !window.HTMLDialogElement) return;

  var box = document.createElement('dialog');
  box.className = 'cert-box';
  box.innerHTML = '<button type="button" aria-label="닫기 / Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var img = box.querySelector('img');

  box.addEventListener('click', function (e) { if (e.target !== img) box.close(); });

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      img.src = this.href;
      img.alt = this.getAttribute('data-alt') || '';
      box.showModal();
    });
  }
})();
