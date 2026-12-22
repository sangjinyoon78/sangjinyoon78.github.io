/* 화면에서 바로 고치는 편집 도구.

   내 컴퓨터에서 열었을 때(file:// 또는 localhost)만 켜집니다.
   GitHub Pages에 올라간 사이트에서는 아래 첫 줄에서 그냥 빠져나가므로
   방문자에게는 편집 막대가 보이지 않습니다. 그대로 두고 배포하면 됩니다.

   쓰는 법
     1. 아래쪽 "편집 켜기"를 누릅니다
     2. 점선이 생긴 곳을 클릭해 글자를 고칩니다
     3. "파일 저장"을 누르면 고친 내용이 담긴 .html이 내려받아집니다
     4. 그 파일을 원래 자리에 덮어씁니다 (막대에 경로가 표시됩니다)

   사진과 링크 주소는 화면에서 고칠 수 없습니다. 파일에서 직접 바꿔야 합니다. */
(function () {
  var isLocal = location.protocol === 'file:' ||
                location.hostname === 'localhost' ||
                location.hostname === '127.0.0.1';
  if (!isLocal) return;

  var editing = false;

  /* ---------- 편집 막대 모양 ---------- */

  var style = document.createElement('style');
  style.id = 'edit-style';
  style.textContent =
    '#edit-bar{position:fixed;left:50%;transform:translateX(-50%);bottom:18px;z-index:99;' +
    'display:flex;align-items:center;gap:10px;padding:9px 13px;border-radius:10px;' +
    'background:#232320;color:#f1efe8;font-size:13px;line-height:1.4;' +
    'font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo",sans-serif;' +
    'box-shadow:0 2px 10px rgba(0,0,0,.18);max-width:calc(100vw - 24px);flex-wrap:wrap;}' +
    '#edit-bar button{font:inherit;border:1px solid #5f5e5a;background:none;color:#f1efe8;' +
    'padding:4px 11px;border-radius:6px;cursor:pointer;}' +
    '#edit-bar button:hover{background:#3a3935;}' +
    '#edit-bar button.on{background:#534AB7;border-color:#534AB7;}' +
    '#edit-bar .where{color:#a8a59c;font-size:12px;' +
    'font-family:ui-monospace,SFMono-Regular,Menlo,monospace;}' +
    'body.editing [contenteditable]{outline:1px dashed #AFA9EC;outline-offset:4px;border-radius:2px;}' +
    'body.editing [contenteditable]:focus{outline:2px solid #534AB7;}';
  document.head.appendChild(style);

  /* ---------- 이 페이지가 어느 파일인지 ---------- */

  function relativePath() {
    var path = decodeURIComponent(location.pathname);
    var mark = '/homepage/';
    var at = path.lastIndexOf(mark);
    var rel = at >= 0 ? path.slice(at + mark.length) : path.replace(/^\//, '');

    if (rel === '' || rel.charAt(rel.length - 1) === '/') rel += 'index.html';
    return rel || 'index.html';
  }

  /* ---------- 고칠 수 있는 영역 ---------- */

  function regions() {
    var found = [document.querySelector('main'), document.querySelector('.nav-brand')];

    document.querySelectorAll('.nav-links a, .foot p').forEach(function (node) {
      found.push(node);
    });

    return found.filter(Boolean);
  }

  function setEditing(on) {
    editing = on;
    document.body.classList.toggle('editing', on);

    regions().forEach(function (node) {
      if (on) {
        node.setAttribute('contenteditable', 'true');
        node.setAttribute('spellcheck', 'false');
      } else {
        node.removeAttribute('contenteditable');
        node.removeAttribute('spellcheck');
      }
    });

    toggle.textContent = on ? '편집 끄기' : '편집 켜기';
    toggle.classList.toggle('on', on);
  }

  /* ---------- 저장 ---------- */

  function cleanCopy() {
    var copy = document.documentElement.cloneNode(true);

    ['#edit-bar', '#edit-style'].forEach(function (selector) {
      var node = copy.querySelector(selector);
      if (node) node.parentNode.removeChild(node);
    });

    copy.querySelectorAll('[contenteditable]').forEach(function (node) {
      node.removeAttribute('contenteditable');
      node.removeAttribute('spellcheck');
    });

    copy.classList.remove('editing');
    var body = copy.querySelector('body');
    if (body) {
      body.classList.remove('editing');
      if (body.className === '') body.removeAttribute('class');
    }

    return '<!DOCTYPE html>\n' + copy.outerHTML + '\n';
  }

  function save() {
    var blob = new Blob([cleanCopy()], { type: 'text/html;charset=utf-8' });
    var link = document.createElement('a');

    link.href = URL.createObjectURL(blob);
    link.download = relativePath().replace(/\//g, '-');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1000);
  }

  function copyToClipboard() {
    var text = cleanCopy();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(flash('복사했습니다'), flash('복사 실패'));
      return;
    }

    var box = document.createElement('textarea');
    box.value = text;
    document.body.appendChild(box);
    box.select();
    try { document.execCommand('copy'); flash('복사했습니다')(); }
    catch (e) { flash('복사 실패')(); }
    document.body.removeChild(box);
  }

  function flash(message) {
    return function () {
      var previous = where.textContent;
      where.textContent = message;
      setTimeout(function () { where.textContent = previous; }, 1600);
    };
  }

  /* ---------- 막대 만들기 ---------- */

  var bar = document.createElement('div');
  bar.id = 'edit-bar';

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.textContent = '편집 켜기';

  var saveButton = document.createElement('button');
  saveButton.type = 'button';
  saveButton.textContent = '파일 저장';

  var copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.textContent = '복사';

  var where = document.createElement('span');
  where.className = 'where';
  where.textContent = 'homepage/' + relativePath();

  bar.appendChild(toggle);
  bar.appendChild(saveButton);
  bar.appendChild(copyButton);
  bar.appendChild(where);
  document.body.appendChild(bar);

  toggle.addEventListener('click', function () { setEditing(!editing); });
  saveButton.addEventListener('click', save);
  copyButton.addEventListener('click', copyToClipboard);

  /* 편집 중에는 링크를 눌러도 페이지가 넘어가지 않게 합니다. */
  document.addEventListener('click', function (event) {
    if (!editing) return;
    var link = event.target.closest && event.target.closest('a');
    if (link && link.closest('#edit-bar') === null) event.preventDefault();
  }, true);

  /* 붙여넣기는 글자만 받습니다. 다른 곳에서 복사한 서식이 섞이지 않게. */
  document.addEventListener('paste', function (event) {
    if (!editing) return;
    var text = (event.clipboardData || window.clipboardData).getData('text/plain');
    event.preventDefault();
    document.execCommand('insertText', false, text);
  });

  try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) {}
})();
