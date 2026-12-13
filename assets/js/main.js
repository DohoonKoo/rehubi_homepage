/* ReHuBi — renders shared layout and each page from window.SITE (data.js). */
(() => {
  const S = window.SITE;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const main = document.getElementById("main");
  const page = document.body.dataset.page;

  const ico = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const I = {
    menu: ico('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    close: ico('<path d="M6 6l12 12M18 6L6 18"/>'),
    arrow: ico('<path d="M5 12h14M13 6l6 6-6 6"/>', 'width="18" height="18"'),
    ext: ico('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', 'width="16" height="16"'),
    calendar: ico('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    folder: ico('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    sheet: ico('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 3v18"/>'),
    device: ico('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
    doc: ico('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
    shield: ico('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>'),
    pen: ico('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'),
    school: ico('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
    mail: ico('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', 'width="18" height="18"'),
    phone: ico('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>', 'width="18" height="18"'),
    pin: ico('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>', 'width="18" height="18"'),
  };
  const JOINTS = [[64.7, 18], [44.9, 28.1], [57.4, 38.3], [75.3, 36.8], [88.5, 28.1], [62.4, 53.6], [95, 65.2], [73, 84.7], [41, 75.4], [10.3, 95]];
  const MARK = `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="66.4" cy="8.5" r="6.5" fill="currentColor" stroke="none"/>
    <g stroke-width="6.5"><path d="M64.7 18L62.4 53.6M64.7 18L44.9 28.1L57.4 38.3M64.7 18L75.3 36.8L88.5 28.1M62.4 53.6L95 65.2L73 84.7M62.4 53.6L41 75.4L10.3 95"/></g>
    <g fill="var(--joint)" stroke-width="2.6">${JOINTS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join("")}</g></svg>`;
  const BRAND = `${MARK}<span><b>Re<i>Hu</i>Bi</b><small>Rehabilitation &amp; Human Biomechanics</small></span>`;

  const NAV = [["about", "About"], ["research", "Research"], ["people", "People"], ["publications", "Publications"], ["news", "News"], ["industry", "Industry"], ["join", "Join Us"]];

  // Links whose real URL has not been supplied yet: data has href '#' and todo text.
  const link = (href, todo) => (todo ? `href="#" data-todo="${esc(todo)}"` : `href="${esc(href)}" target="_blank" rel="noopener"`);
  const doiLink = (doi) => (doi ? `<a class="badge" href="https://doi.org/${esc(doi)}" target="_blank" rel="noopener">DOI ${esc(doi)}</a>` : "");
  const me = (s) => esc(s).replace(/(Koo, D\.|구도훈)/g, "<b>$1</b>");
  const fmtDate = (d) => d.replace("-", ". ");
  const ROLE = { first: "제1저자", corr: "교신저자" };

  const pageHero = (eyebrow, title, desc) => `<section class="page-hero"><div class="container">
    <span class="eyebrow">${eyebrow}</span><h1>${title}</h1>${desc ? `<p>${desc}</p>` : ""}</div></section>`;
  const secHead = (eyebrow, title, desc, more) => `<div class="sec-head reveal"><div><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>${more ? `<a class="more" href="${more[0]}">${more[1]} ${I.arrow}</a>` : ""}</div>`;

  function renderHeader() {
    const links = NAV.map(([p, label]) => `<a href="${p}.html"${p === page ? ' class="is-active" aria-current="page"' : ""}>${label}</a>`).join("");
    document.body.insertAdjacentHTML("afterbegin", `<a href="#main" class="sr-skip">본문 바로가기</a>
      <header class="site-header is-over-hero"><div class="container">
        <a class="brand" href="index.html" aria-label="ReHuBi 홈">${BRAND}</a>
        <button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false" aria-controls="nav">${I.menu}</button>
        <nav class="nav" id="nav" aria-label="주 메뉴">${links}<a class="nav-portal${page === "portal" ? " is-active" : ""}" href="portal.html">Lab Portal</a></nav>
      </div></header>`);
    const header = document.querySelector(".site-header");
    const nav = document.getElementById("nav");
    const btn = document.querySelector(".menu-btn");
    const sync = () => header.classList.toggle("is-over-hero", window.scrollY < 40 && !nav.classList.contains("is-open"));
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      btn.innerHTML = open ? I.close : I.menu;
      sync();
    };
    btn.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        btn.focus();
      }
    });
    matchMedia("(max-width: 1100px)").addEventListener("change", () => setOpen(false));
    document.addEventListener("focusin", (e) => {
      if (nav.classList.contains("is-open") && !header.contains(e.target)) setOpen(false);
    });
    window.addEventListener("scroll", () => { header.classList.toggle("is-scrolled", window.scrollY > 40); sync(); }, { passive: true });
    sync();
  }

  function renderFooter() {
    const L = S.lab;
    document.body.insertAdjacentHTML("beforeend", `<footer class="site-footer"><div class="container">
      <div class="cols">
        <div><a class="brand" href="index.html">${BRAND}</a>
          <p>${esc(L.dept)}<br>${esc(L.address)}</p>
          <p style="margin-top:8px"><a href="mailto:${esc(L.email)}">${esc(L.email)}</a> · ${esc(L.phone)}</p></div>
        <div><h4>Explore</h4><ul>${NAV.slice(0, 5).map(([p, l]) => `<li><a href="${p}.html">${l}</a></li>`).join("")}</ul></div>
        <div><h4>Connect</h4><ul>
          <li><a href="join.html">Join Us</a></li><li><a href="portal.html">Lab Portal</a></li><li><a href="industry.html">BODYNODE · MOTIVIA</a></li>
          <li><a href="about.html#contact">Contact</a></li></ul></div>
      </div>
      <div class="bottom"><span>© ${new Date().getFullYear()} ReHuBi Lab, Jeonju University. All rights reserved.</span><span>${esc(L.deptEn)}</span></div>
    </div></footer><div class="toast" role="status" aria-live="polite"></div>`);
  }

  // ---------- pages ----------
  const pages = {
    home() {
      const L = S.lab, P = S.pubs;
      const papers = P.intl.length + P.domestic.length;
      const current = S.projects.filter((p) => p.status === "current");
      main.innerHTML = `
      <section class="hero"><img class="hero-visual" src="assets/img/hero-motion.jpg" alt="">
        <div class="container">
          <span class="eyebrow">${esc(L.name)}</span>
          <h1>움직임을 이해하고,<br><em>회복을 설계합니다.</em></h1>
          <p class="lead">${esc(L.intro)}</p>
          <div class="btns"><a class="btn btn--primary" href="research.html">연구 분야 보기 ${I.arrow}</a><a class="btn btn--ghost" href="join.html">연구실 합류하기</a></div>
          <div class="hero-meta"><span>${esc(L.dept)}</span><span>${esc(L.taglineEn)}</span></div>
        </div></section>

      <section class="section"><div class="container">
        ${secHead("Research", "연구 분야", "생체역학과 운동제어를 바탕으로 재활기기, 근육 조절, 장애인의 운동제어, AI 기반 기능 평가를 연구합니다.", ["research.html", "자세히 보기"])}
        <div class="grid grid-4">${S.research.map((r) => `
          <a class="card card--grey area-card reveal" href="research.html#${r.id}">
            <div class="area-img"><img src="${r.img}" alt="${esc(r.title)} 연구 이미지" loading="lazy"></div>
            <div class="area-body"><span class="area-no">${r.no}</span><h3>${esc(r.title)}</h3><span class="area-en">${esc(r.en)}</span></div>
          </a>`).join("")}</div>
      </div></section>

      <section class="section section--grey"><div class="container">
        ${secHead("Achievements", "연구 성과", "국립재활원 재직 시절부터 이어 온 연구 실적입니다.", ["publications.html", "논문·특허 전체 보기"])}
        <div class="stats">
          <a class="stat reveal" href="publications.html#intl"><b data-count="${papers}">${papers}</b><span>학술지 논문</span><small>국제 ${P.intl.length} · 국내 ${P.domestic.length}</small></a>
          <a class="stat reveal" href="publications.html#conf"><b data-count="${P.conf.length}">${P.conf.length}</b><span>학술대회 발표</span><small>국내외 학술대회</small></a>
          <a class="stat reveal" href="publications.html#patents"><b data-count="${P.patents.length}">${P.patents.length}</b><span>특허·디자인 등록</span><small>국내 · 미국</small></a>
          <a class="stat reveal" href="research.html#projects"><b data-count="${S.projects.length}">${S.projects.length}</b><span>연구과제</span><small>한국연구재단 · 보건복지부 외</small></a>
        </div>
      </div></section>

      <section class="section"><div class="container">
        <div class="grid grid-2" style="gap:64px">
          <div>${secHead("News", "최근 소식", "", ["news.html", "전체"])}
            <div class="list">${S.news.slice(0, 5).map(newsItem).join("")}</div></div>
          <div>${secHead("Projects", "진행 중인 과제", "", ["research.html#projects", "전체"])}
            <div class="grid">${current.map((p) => `<div class="card card--grey reveal"><span class="badge">${esc(p.period)}</span><h3 style="margin:12px 0 8px;font-size:18px">${esc(p.title)}</h3><p class="muted">${esc(p.funder)}</p></div>`).join("")}</div></div>
        </div>
      </div></section>

      <section class="section section--grey section--tight"><div class="container">
        <div class="banner reveal"><div><span class="eyebrow">Industry · Translation</span>
          <h2>연구를 제품으로, ㈜바디노드</h2><p>${esc(S.industry.summary)}</p></div>
          <div class="btns"><a class="btn btn--primary" href="industry.html">산학협력 보기 ${I.arrow}</a></div></div>
      </div></section>

      <section class="section"><div class="container">
        <div class="card card--grey reveal" style="padding:56px;text-align:center">
          <span class="eyebrow">Join Us</span><h2 style="font-size:clamp(26px,3vw,36px)">사람의 움직임을 함께 연구할 대학원생과 학부연구생을 찾습니다</h2>
          <p style="margin:12px auto 28px;max-width:620px">동작분석, 근전도, 재활기기 개발에 관심이 있다면 언제든 문의해 주세요.</p>
          <div class="btns" style="justify-content:center"><a class="btn btn--primary" href="join.html">모집 안내 보기</a><a class="btn btn--weak" href="mailto:${esc(L.email)}">${I.mail} 이메일 문의</a></div>
        </div>
      </div></section>`;
    },

    about() {
      const P = S.pi, L = S.lab;
      main.innerHTML = pageHero("About", "연구실 소개", esc(L.intro)) + `
      <section class="section"><div class="container">
        <div class="pi-card reveal">
          <div class="pi-photo"><img src="${P.photo}" alt="${esc(P.name)} 교수 사진"></div>
          <div><span class="eyebrow">Principal Investigator</span>
            <h2>${esc(P.name)} <span class="muted" style="font-size:20px;font-weight:600">${esc(P.nameEn)}</span></h2>
            <p class="role">${esc(P.title)} · ㈜바디노드 대표</p>
            <p>${esc(P.bio)}</p>
            <div class="tags" style="margin:20px 0 28px">${P.keywords.map((k) => `<span class="badge">${esc(k)}</span>`).join("")}</div>
            <div class="btns"><a class="btn btn--primary" href="mailto:${esc(L.email)}">${I.mail} ${esc(L.email)}</a><a class="btn btn--weak" href="publications.html">논문·특허 보기</a></div>
          </div>
        </div>
      </div></section>

      <section class="section section--grey"><div class="container"><div class="grid grid-2" style="gap:32px">
        <div class="card reveal"><h3 style="margin-bottom:24px">경력 · 보직</h3>
          <dl class="kv">${P.positions.map(([d, t]) => `<dt>${esc(d)}</dt><dd>${esc(t)}</dd>`).join("")}</dl></div>
        <div class="card reveal"><h3 style="margin-bottom:24px">학력</h3>
          <dl class="kv">${P.education.map(([y, deg, s, th]) => `<dt>${esc(y)} · ${esc(deg)}</dt><dd>${esc(s)}${th ? `<small>${esc(th)}</small>` : ""}</dd>`).join("")}</dl></div>
      </div></div></section>

      <section class="section"><div class="container">
        ${secHead("Vision", "연구실이 일하는 방식", "")}
        <div class="grid grid-3">${[
          ["Evidence", "근거로 말합니다", "동작분석, 근전도, 지면반력으로 움직임을 정량화하고, 측정 가능한 결과로 가설을 검증합니다."],
          ["Human-centered", "사람에서 출발합니다", "뇌졸중·척수손상 장애인, 노인, 선수 등 실제 사용자의 움직임과 필요에서 연구 질문을 찾습니다."],
          ["Translation", "현장으로 연결합니다", "연구 결과를 재활기기, 재활체육 프로그램, 웨어러블 제품으로 옮겨 사회에 돌려줍니다."],
        ].map(([e, t, d]) => `<div class="card card--grey reveal"><span class="eyebrow">${e}</span><h3 style="margin-bottom:8px">${t}</h3><p>${d}</p></div>`).join("")}</div>
      </div></section>

      <section class="section section--grey" id="contact"><div class="container">
        ${secHead("Contact", "오시는 길", "")}
        <div class="grid grid-3">
          <div class="card reveal"><span class="badge">${I.pin}</span><h3 style="margin:14px 0 6px">주소</h3><p>${esc(L.address)}</p>
            <div class="btns" style="margin-top:16px">${L.maps.map((m) => `<a class="btn btn--weak" style="padding:8px 14px;font-size:14px" href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.label)}</a>`).join("")}</div></div>
          <div class="card reveal"><span class="badge">${I.mail}</span><h3 style="margin:14px 0 6px">이메일</h3><p><a href="mailto:${esc(L.email)}">${esc(L.email)}</a></p></div>
          <div class="card reveal"><span class="badge">${I.phone}</span><h3 style="margin:14px 0 6px">전화</h3><p><a href="tel:${esc(L.phone)}">${esc(L.phone)}</a></p></div>
        </div>
      </div></section>`;
    },

    research() {
      const tab = (s) => S.projects.filter((p) => p.status === s);
      main.innerHTML = pageHero("Research", "연구 분야", "사람의 움직임을 측정하고 이해해, 재활과 기능 회복에 필요한 기기와 평가 기술을 만듭니다.") + `
      <section class="section"><div class="container">${S.research.map((r, i) => `
        <div class="split reveal" id="${r.id}" style="${i ? "margin-top:96px" : ""}">
          <div style="${i % 2 ? "order:2" : ""}"><div class="card card--grey" style="padding:16px;background:#fff;border:1px solid var(--g200)"><img src="${r.img}" alt="${esc(r.title)} 연구 이미지" loading="lazy" style="border-radius:12px"></div></div>
          <div><span class="area-no">${r.no}</span><h2 style="font-size:clamp(26px,3vw,34px);margin:8px 0 4px">${esc(r.title)}</h2>
            <p class="area-en" style="margin-bottom:16px">${esc(r.en)}</p><p style="font-size:17px">${esc(r.summary)}</p>
            <div class="tags">${r.keywords.map((k) => `<span class="badge">${esc(k)}</span>`).join("")}</div></div>
        </div>`).join("")}
      </div></section>

      <section class="section section--grey"><div class="container">
        ${secHead("Highlights", "연구 하이라이트", "연구실 논문과 학위논문에 실린 그림입니다. 그림 아래에 출처를 표기했습니다.")}
        <div class="grid grid-3">${S.highlights.map((h) => `
          <figure class="figure reveal"><div class="fig-img${/stroke|down|sledge/.test(h.img) ? " light" : ""}"><img src="${h.img}" alt="${esc(h.title)}" loading="lazy"></div>
            <figcaption><h4>${esc(h.title)}</h4><p class="cite">${esc(h.cite)}${h.doi ? ` · <a href="https://doi.org/${esc(h.doi)}" target="_blank" rel="noopener">DOI</a>` : ""}</p></figcaption></figure>`).join("")}</div>
      </div></section>

      <section class="section" id="projects"><div class="container">
        ${secHead("Projects", "연구과제", "")}
        <div class="tabs" role="tablist">
          <button class="tab is-active" role="tab" aria-selected="true" data-status="current">진행 중<span class="count">${tab("current").length}</span></button>
          <button class="tab" role="tab" aria-selected="false" data-status="done">완료<span class="count">${tab("done").length}</span></button></div>
        <div id="project-list" class="list"></div>
        <p class="note">2020년 8월 이전 과제는 구도훈 교수가 보건복지부 국립재활원 재직 중 참여한 과제입니다.</p>
      </div></section>

      <section class="section section--grey"><div class="container">
        ${secHead("Methods & Tools", "연구 방법과 활용 장비", "연구에 활용하는 측정 장비와 분석 소프트웨어입니다.")}
        <div class="grid grid-2">
          <div class="card reveal"><h3 style="margin-bottom:16px">측정 장비</h3><div class="tags">${S.tools.hardware.map((t) => `<span class="badge badge--grey">${esc(t)}</span>`).join("")}</div></div>
          <div class="card reveal"><h3 style="margin-bottom:16px">분석 소프트웨어</h3><div class="tags">${S.tools.software.map((t) => `<span class="badge badge--grey">${esc(t)}</span>`).join("")}</div></div>
        </div>
      </div></section>`;
      const list = document.getElementById("project-list");
      const show = (status) => {
        list.innerHTML = tab(status).map((p) => `<div class="project"><span class="period">${esc(p.period)}</span><div><h3>${esc(p.title)}</h3><p class="muted">${esc(p.funder)}</p></div></div>`).join("") || `<p class="empty">해당 과제가 없습니다.</p>`;
      };
      tabs(main.querySelector("#projects .tabs"), (btn) => show(btn.dataset.status));
      show("current");
    },

    people() {
      const P = S.pi;
      main.innerHTML = pageHero("People", "구성원", "ReHuBi에서 함께 연구하는 사람들입니다.") + `
      <section class="section"><div class="container">
        <a class="card card--grey is-hover reveal pi-mini" href="about.html">
          <div class="pi-photo" style="aspect-ratio:1;border-radius:50%"><img src="${P.photo}" alt="${esc(P.name)} 교수 사진"></div>
          <div><span class="eyebrow">Principal Investigator</span><h2 style="font-size:28px">${esc(P.name)} <span class="muted" style="font-size:17px;font-weight:600">${esc(P.nameEn)}</span></h2>
            <p>${esc(P.title)}</p><div class="tags">${P.keywords.map((k) => `<span class="badge">${esc(k)}</span>`).join("")}</div></div>
        </a>
        ${S.members.map((g) => `
          <div class="group-title reveal"><h3>${esc(g.group)}</h3><span class="muted">${esc(g.en)} · ${g.people.length}명</span></div>
          <div class="grid grid-4">${g.people.map((m) => `
            <div class="card card--grey member reveal"><div class="avatar">${m.photo ? `<img src="${esc(m.photo)}" alt="">` : esc(m.name.slice(0, 1))}</div>
              <div><h4>${esc(m.name)}</h4><p class="muted" style="font-size:14px">${esc(m.topic || g.group)}</p>${m.email ? `<a class="muted" style="font-size:14px" href="mailto:${esc(m.email)}">${esc(m.email)}</a>` : ""}</div></div>`).join("")}</div>`).join("")}
        <div class="banner reveal" style="margin-top:96px"><div><h2>다음 구성원을 찾고 있습니다</h2><p>석사·박사과정과 학부연구생을 모집합니다.</p></div>
          <div class="btns"><a class="btn btn--primary" href="join.html">모집 안내 ${I.arrow}</a></div></div>
      </div></section>`;
    },

    publications() {
      const P = S.pubs;
      const TABS = [["intl", "국제학술지", P.intl], ["domestic", "국내학술지", P.domestic], ["conf", "학술대회", P.conf], ["patents", "특허", P.patents]];
      const readTab = () => TABS.find(([key]) => key === location.hash.slice(1))?.[0] || "intl";
      let cur = readTab();
      let year = "all";
      main.innerHTML = pageHero("Publications", "논문 · 특허", "학술지 논문, 학술대회 발표, 특허 목록입니다. 굵은 이름이 구도훈 교수입니다.") + `
      <section class="section"><div class="container">
        <div class="tabs" role="tablist">${TABS.map(([k, label, arr]) => `<button class="tab${k === cur ? " is-active" : ""}" role="tab" aria-selected="${k === cur}" data-k="${k}">${label}<span class="count">${arr.length}</span></button>`).join("")}</div>
        <div class="chips" id="years"></div><div id="pub-list"></div>
      </div></section>`;
      const items = () => TABS.find((t) => t[0] === cur)[2];
      const item = (p) => {
        if (cur === "patents") return `<div class="pub"><div class="pub-title">${esc(p.title)}</div>
          <div class="pub-meta"><span class="badge badge--dark">${p.country === "US" ? "미국" : "대한민국"}</span><span class="badge badge--grey">${esc(p.kind)}</span><span class="badge">${esc(p.number)}</span></div></div>`;
        const venue = cur === "conf" ? esc(p.venue) : `<i>${esc(p.venue)}</i>${p.detail ? `, ${esc(p.detail)}` : ""}`;
        return `<div class="pub"><div class="pub-title">${esc(p.title)}</div><div class="pub-authors">${me(p.authors)}</div><div class="pub-venue">${venue}</div>
          <div class="pub-meta">${cur === "conf" ? `<span class="badge badge--grey">${p.scope === "intl" ? "국제" : "국내"}</span>` : ""}${p.role ? `<span class="badge badge--dark">${ROLE[p.role]}</span>` : ""}${doiLink(p.doi)}</div></div>`;
      };
      const draw = () => {
        const all = items();
        const years = [...new Set(all.map((p) => p.year))].sort((a, b) => b - a);
        document.getElementById("years").innerHTML = ["all", ...years].map((y) => `<button class="chip${String(y) === String(year) ? " is-active" : ""}" data-y="${y}">${y === "all" ? "전체" : y}</button>`).join("");
        const shown = year === "all" ? all : all.filter((p) => p.year === Number(year));
        document.getElementById("pub-list").innerHTML = shown.length
          ? [...new Set(shown.map((p) => p.year))].map((y) => `<div class="year-group"><h3>${y}</h3>${shown.filter((p) => p.year === y).map(item).join("")}</div>`).join("")
          : `<p class="empty">해당 연도 자료가 없습니다.</p>`;
      };
      document.getElementById("years").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) { year = b.dataset.y; draw(); document.querySelector("#years .is-active").focus({ preventScroll: true }); } });
      const group = main.querySelector(".tabs");
      const select = (key) => {
        cur = key;
        year = "all";
        draw();
      };
      tabs(group, (btn) => {
        const key = btn.dataset.k;
        if (key !== cur) history.pushState(null, "", "#" + key);
        select(key);
      });
      window.addEventListener("hashchange", () => {
        if (location.hash === "#main") return;
        const key = readTab();
        if (key === cur) return;
        markTab(group, group.querySelector('[data-k="' + key + '"]'));
        select(key);
      });
      draw();
    },

    news() {
      const years = [...new Set(S.news.map((n) => n.date.slice(0, 4)))];
      main.innerHTML = pageHero("News", "소식", "연구실의 과제, 논문, 특허, 행사 소식입니다.") + `
      <section class="section"><div class="container">
        <div class="chips" id="years">${["전체", ...years].map((y, i) => `<button class="chip${i ? "" : " is-active"}" data-y="${y}">${y}</button>`).join("")}</div>
        <div class="list" id="news-list"></div></div></section>`;
      const draw = (y) => {
        const shown = y === "전체" ? S.news : S.news.filter((n) => n.date.startsWith(y));
        document.getElementById("news-list").innerHTML = shown.map(newsItem).join("") || `<p class="empty">해당 연도 자료가 없습니다.</p>`;
      };
      document.getElementById("years").addEventListener("click", (e) => {
        const b = e.target.closest(".chip"); if (!b) return;
        document.querySelectorAll("#years .chip").forEach((c) => c.classList.toggle("is-active", c === b));
        draw(b.dataset.y);
      });
      draw("전체");
    },

    industry() {
      const D = S.industry;
      main.innerHTML = pageHero("Industry · Translation", "산학협력 · 기술사업화", "연구실의 생체역학 연구를 바탕으로 창업한 ㈜바디노드와 기능성 양말 브랜드 MOTIVIA를 소개합니다.") + `
      <section class="section"><div class="container"><div class="split">
        <div class="reveal"><span class="eyebrow">${esc(D.nameEn)}</span><h2 style="font-size:clamp(28px,3.4vw,40px)">${esc(D.name)}</h2>
          <p style="font-size:20px;font-weight:700;color:var(--brand);margin:4px 0 16px">${esc(D.tagline)}</p><p style="font-size:17px">${esc(D.summary)}</p>
          <div class="btns" style="margin-top:28px">${D.links.map((l, i) => `<a class="btn ${i ? "btn--weak" : "btn--primary"}" ${link(l.href, l.todo)}>${esc(l.label)} ${I.ext}</a>`).join("")}</div></div>
        <img class="reveal" src="assets/img/motivia-run.jpg" alt="MOTIVIA 양말을 신고 달리는 러너들" loading="lazy" style="aspect-ratio:4/3">
      </div></div></section>

      <section class="section section--grey"><div class="container">
        ${secHead("Technology", "핵심 기술", "측정에서 설계, 제품까지 이어지는 데이터 기반 구조입니다.")}
        <div class="flow">${D.flow.map((f) => `<div class="card reveal"><div class="step">${f.step}</div><h3 style="margin:16px 0 2px">${esc(f.title)}</h3><p class="area-en">${esc(f.en)}</p><ul style="margin-top:12px">${f.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
        <div class="split" style="margin-top:48px"><div class="card reveal"><h3>3D 발 스캔과 족부 분석</h3><p style="margin-top:8px">발 형상을 3차원으로 측정하고 족부 영역을 분석해 감각 자극 구조 설계에 활용합니다.</p></div>
          <div class="card reveal" style="padding:16px"><img src="assets/img/foot-scan.jpg" alt="발 스캔 분석 화면 예시" loading="lazy" style="margin:auto"></div></div>
      </div></section>

      <section class="section"><div class="container"><div class="split">
        <div class="grid grid-2 reveal"><img src="assets/img/motivia-sock.jpg" alt="MOTIVIA 양말 착용 모습" loading="lazy" style="aspect-ratio:3/4"><img src="assets/img/motivia-shoes.jpg" alt="MOTIVIA 양말과 러닝화" loading="lazy" style="aspect-ratio:3/4"></div>
        <div class="reveal"><img src="assets/img/motivia-logo.jpg" alt="MOTIVIA 로고" style="width:180px;border-radius:0;margin-bottom:12px">
          <span class="eyebrow">${esc(D.brand.slogan)}</span><p style="font-size:17px">${esc(D.brand.summary)}</p>
          <div class="tags" style="margin-top:12px">${D.brand.uses.map((u) => `<span class="badge">${esc(u)}</span>`).join("")}</div></div>
      </div></div></section>

      <section class="section section--grey"><div class="container">
        ${secHead("Patents & Evidence", "특허와 연구 근거", "")}
        <div class="grid grid-3">
          ${D.patents.map((p) => `<div class="card reveal"><span class="badge">특허 ${esc(p.number)}</span><h3 style="margin:14px 0 4px">${esc(p.title)}</h3><p class="muted">${esc(p.date)}</p></div>`).join("")}
          <a class="card is-hover reveal" href="https://doi.org/${esc(D.evidenceDoi)}" target="_blank" rel="noopener"><span class="badge badge--dark">논문</span><h3 style="margin:14px 0 4px">발바닥 감각 자극 양말 착용이 균형 능력에 미치는 영향</h3><p class="muted">구도훈 외 (2025). 중재학회지, 2(1), 1–7.</p></a>
        </div>
        <p class="note">이 밖에 관련 기술의 특허 출원이 진행 중입니다. 지원 사업: ${D.programs.map(esc).join(" · ")}</p>
      </div></section>

      <section class="section"><div class="container">
        ${secHead("Press", "언론 보도", "")}
        <div class="list">${S.news.filter((n) => n.tag === "언론").map(newsItem).join("")}</div>
      </div></section>`;
    },

    join() {
      const L = S.lab;
      const subject = encodeURIComponent("[ReHuBi 지원 문의] 이름 / 지원 과정");
      main.innerHTML = pageHero("Join Us", "학생 모집", "사람의 움직임을 측정하고, 이해하고, 회복을 돕는 연구를 함께할 사람을 찾습니다.") + `
      <section class="section"><div class="container prose" style="max-width:880px">
        <h2>이런 분을 찾습니다</h2><ul>
          <li>사람의 움직임과 재활, 스포츠 손상 예방에 관심이 있는 분</li>
          <li>운동처방, 체육, 물리치료, 재활, 생체공학, 컴퓨터공학 등 관련 전공자 (전공보다 관심과 성실함을 봅니다)</li>
          <li>데이터를 직접 측정하고 분석하는 일을 즐기는 분</li>
          <li>연구 결과를 병원, 재활 현장, 제품으로 연결하는 데 관심 있는 분</li></ul>
        <h2>모집 과정</h2>
        <div class="grid grid-3" style="margin-top:16px">${[["석사과정", "M.S.", "생체역학 측정과 분석 방법을 익히고 첫 연구를 설계합니다."], ["박사과정", "Ph.D.", "독립 연구자로서 과제를 이끌고 SCI(E) 논문을 주저자로 발표합니다."], ["학부연구생", "Undergraduate", "실험 보조와 데이터 처리로 연구를 경험하고 대학원 진학을 준비합니다."]]
          .map(([t, e, d]) => `<div class="card card--grey"><span class="area-en">${e}</span><h3 style="margin:4px 0 8px">${t}</h3><p style="font-size:15px">${d}</p></div>`).join("")}</div>
        <h2>연구실에서 경험하는 것</h2><ul>
          <li>3차원 동작분석(Vicon, Qualisys), 근전도(EMG), 지면반력 측정과 분석</li>
          <li>MATLAB·Python 기반 생체역학 데이터 처리와 통계 분석</li>
          <li>재활기기·웨어러블 개발 과제 참여와 사용성 평가</li>
          <li>국내외 학술대회 발표와 SCI(E) 학술지 논문 작성</li>
          <li>병원, 연구기관, 기업과의 공동연구와 기술사업화 경험</li></ul>
        <h2>지원 방법</h2>
        <div class="steps">${[["01", "이메일 문의", "이력서와 관심 연구 주제(1쪽 이내)를 보내 주세요."], ["02", "면담", "연구실 방문 또는 온라인으로 관심 분야와 계획을 이야기합니다."], ["03", "입학 전형", "전주대학교 대학원 입학 일정에 맞춰 지원합니다."], ["04", "연구 시작", "선배와 함께 장비 교육을 받고 연구에 참여합니다."]]
          .map(([n, t, d]) => `<div class="card card--grey"><b>${n}</b><h3 style="font-size:17px;margin:4px 0 6px">${t}</h3><p style="font-size:15px">${d}</p></div>`).join("")}</div>
        <p style="margin-top:24px">과제에 참여하는 연구원에게는 과제 여건에 따라 인건비를 지원합니다. 모집 여부와 세부 조건은 시기마다 다르므로 먼저 이메일로 문의해 주세요.</p>
        <div class="btns" style="margin-top:32px"><a class="btn btn--primary" href="mailto:${esc(L.email)}?subject=${subject}">${I.mail} 지원 문의하기</a><a class="btn btn--weak" href="research.html">연구 분야 보기</a></div>
      </div></section>`;
    },

    portal() {
      main.innerHTML = pageHero("Lab Portal", "학생용 포털", "연구실 구성원을 위한 일정, 자료, 양식 바로가기입니다. 각 문서의 접근 권한은 Google 계정으로 관리됩니다.") + `
      <section class="section"><div class="container">
        <div class="grid grid-3">${S.portal.map((p) => `
          <a class="card card--grey portal-card reveal${p.todo ? "" : " is-hover"}" ${p.todo ? 'aria-disabled="true"' : link(p.href)}><span class="ico">${I[p.icon] || I.doc}</span>
            <div><h3 style="font-size:18px">${esc(p.title)} ${p.todo ? '<span class="badge badge--grey">준비 중</span>' : ""}</h3><p style="font-size:15px;margin-top:4px">${esc(p.desc)}</p></div></a>`).join("")}</div>
        <div class="card reveal" style="margin-top:48px;border:1px solid var(--g200)"><h3>새로 합류한 구성원 체크리스트</h3>
          <ul class="prose" style="margin-top:12px">${["연구실 규정·안전 수칙 읽기", "연구윤리 교육 이수", "공유 드라이브와 캘린더 접근 권한 요청", "주간 연구 진행 현황 시트에 본인 행 추가", "동작분석·근전도 장비 사용 교육 일정 잡기"].map((t) => `<li>${t}</li>`).join("")}</ul></div>
      </div></section>`;
    },
  };

  function newsItem(n) {
    const inner = `<span class="date">${esc(fmtDate(n.date))}</span><div><span class="badge" style="margin-bottom:6px">${esc(n.tag)}</span><h3>${esc(n.title)}</h3>${n.body ? `<p>${esc(n.body)}</p>` : ""}</div>`;
    return n.url ? `<a class="list-item reveal" ${link(n.url, n.todo)}>${inner}<span class="arrow">${I.arrow}</span></a>` : `<div class="list-item reveal">${inner}<span></span></div>`;
  }

  function markTab(root, btn) {
    root.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("is-active", t === btn);
      t.setAttribute("aria-selected", String(t === btn));
    });
  }

  function tabs(root, onSelect) {
    root.addEventListener("keydown", (e) => {
      const buttons = [...root.querySelectorAll(".tab")];
      const i = buttons.indexOf(e.target);
      if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const target = buttons[(next + buttons.length) % buttons.length];
      target.focus();
      target.click();
    });
    root.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab"); if (!btn) return;
      markTab(root, btn);
      onSelect(btn);
    });
  }

  function enhance() {
    // Placeholder links: tell the visitor instead of jumping to the top.
    const toast = document.querySelector(".toast");
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-todo]"); if (!a) return;
      e.preventDefault();
      toast.textContent = "링크를 준비 중입니다.";
      toast.classList.add("is-on"); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove("is-on"), 1800);
    });
    const io = "IntersectionObserver" in window && new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
    // New .reveal nodes from tab/filter redraws appear immediately.
    new MutationObserver(() => document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io ? io.observe(el) : el.classList.add("is-in"))).observe(main, { childList: true, subtree: true });
  }

  renderHeader();
  (pages[page] || pages.home)();
  renderFooter();
  enhance();
})();
