# rehubi.kr

ReHuBi 연구실(전주대학교 의과학대학 운동처방학과) 홈페이지. GitHub Pages로 배포됩니다.

## 구조

- `index.html`, `about.html`, `research.html`, `people.html`, `publications.html`, `news.html`, `industry.html`, `join.html` — 페이지
- `assets/js/data.js` — 모든 콘텐츠(논문·과제·소식·구성원 등)의 원본. 이 파일만 고치면 사이트 전체에 반영됩니다.
- `assets/js/main.js` — 헤더·푸터와 각 페이지 본문을 `data.js`로 그리는 스크립트
- `assets/css/style.css` — 스타일
- `tools/prerender.py` — 각 페이지 `<main>` 안의 정적 본문(프리렌더) 생성기

## 정적 본문(프리렌더)

검색엔진 크롤러 중에는 JavaScript를 실행하지 않는 곳이 있어, 각 페이지의 `<main>` 안에
JavaScript 없이도 읽히는 본문을 미리 넣어 두었습니다. `main.js`는 페이지를 열 때 이 내용을
같은 구조로 다시 그리므로(main.innerHTML 교체) 방문자에게 중복되어 보이지 않습니다.

`data.js`를 고친 뒤에는 정적 본문도 다시 만들어 주세요.

    python3 tools/prerender.py          # 생성 (7개 페이지 + noscript)
    python3 tools/prerender.py --check  # 파일을 쓰지 않고 누락·불일치 검증
    python3 tools/prerender.py --pages publications join  # 선택한 페이지만 생성
    python3 tools/prerender.py --check --pages publications join  # 선택한 페이지만 검증

생성된 구간은 `<!-- prerender:start ... -->` 와 `<!-- prerender:end -->` 사이이며,
직접 고치지 말고 `tools/prerender.py`를 고쳐 다시 생성하는 것이 안전합니다.
