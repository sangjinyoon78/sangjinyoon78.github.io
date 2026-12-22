# sangjinyoon78.github.io

윤상진(Sangjin Yoon)의 개인 홈페이지입니다. https://sangjinyoon78.github.io

빌드 도구 없이 HTML, CSS, JavaScript 파일만으로 동작합니다.

```
index.html          첫 화면, 연락처
education/          학업
projects/           프로젝트
experience/         경험
assets/style.css    공용 스타일
assets/lang.js      한국어 / 영어 전환
assets/cert.js      증서 보기
assets/edit.js      화면에서 글 고치기 (localhost에서만 동작)
```

문장은 `data-lang="ko"`와 `data-lang="en"` 두 벌로 쓰고, 현재 언어 쪽만 보입니다.

로컬에서 보기: `python3 -m http.server 4173`
