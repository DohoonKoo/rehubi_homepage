#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""rehubi.kr 하위 페이지 정적 본문(프리렌더) 생성기.

data.js의 내용을 읽어 각 HTML의 <main id="main"> 안에 JavaScript가 없어도
읽히는 정적 본문을 넣습니다. main.js는 페이지를 열 때 이 내용을 같은 구조로
다시 그리므로(main.innerHTML 교체) 중복 렌더링은 생기지 않습니다.

사용법 (저장소 루트에서):
    python3 tools/prerender.py            # 7개 하위 페이지 생성
    python3 tools/prerender.py --check    # 파일을 쓰지 않고 검증만

주의:
- 내용의 원본은 assets/js/data.js 입니다. data.js를 고친 뒤 이 스크립트를 다시
  실행하면 정적 본문이 갱신됩니다. (data.js와 정적 본문이 어긋나면 JavaScript가
  꺼진 브라우저/크롤러에서만 옛 내용이 보입니다.)
- 데이터에 없는 문구(섹션 제목, 안내 문장)는 main.js와 같은 문구를 사용합니다.
"""

import argparse
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
DATA_JS = ROOT / "assets/js/data.js"
PAGES = ["about", "research", "people", "publications", "news", "industry", "join"]
NOSCRIPT_PAGES = PAGES + ["index"]

START = "<!-- prerender:start (tools/prerender.py 로 생성) -->"
END = "<!-- prerender:end -->"


# ---------------------------------------------------------------- JS object parser
class JsParseError(Exception):
    pass


class JsParser:
    """data.js 의 `window.SITE = { ... };` 객체 리터럴만 읽는 최소 파서."""

    def __init__(self, src):
        self.s = src
        self.i = 0
        self.n = len(src)

    def error(self, msg):
        raise JsParseError("%s (offset %d): %r" % (msg, self.i, self.s[max(0, self.i - 40):self.i + 40]))

    def skip(self):
        while self.i < self.n:
            c = self.s[self.i]
            if c in " \t\r\n\ufeff":
                self.i += 1
            elif self.s.startswith("//", self.i):
                j = self.s.find("\n", self.i)
                self.i = self.n if j < 0 else j + 1
            elif self.s.startswith("/*", self.i):
                j = self.s.find("*/", self.i)
                if j < 0:
                    self.error("unterminated block comment")
                self.i = j + 2
            else:
                return

    def parse(self):
        j = self.s.find("{")
        if j < 0:
            self.error("no object literal found")
        self.i = j
        value = self.value()
        self.skip()
        return value

    def value(self):
        self.skip()
        if self.i >= self.n:
            self.error("unexpected end of input")
        c = self.s[self.i]
        if c == "{":
            return self.obj()
        if c == "[":
            return self.arr()
        if c in "\"'":
            return self.string()
        if c == "-" or c.isdigit():
            return self.number()
        word = self.word()
        if word == "true":
            return True
        if word == "false":
            return False
        if word == "null":
            return None
        self.error("unexpected token %r" % word)

    def obj(self):
        self.i += 1
        out = {}
        while True:
            self.skip()
            if self.i >= self.n:
                self.error("unterminated object")
            if self.s[self.i] == "}":
                self.i += 1
                return out
            key = self.string() if self.s[self.i] in "\"'" else self.word()
            self.skip()
            if self.i >= self.n or self.s[self.i] != ":":
                self.error("expected ':' after key %r" % key)
            self.i += 1
            out[key] = self.value()
            self.skip()
            if self.i < self.n and self.s[self.i] == ",":
                self.i += 1
                continue
            if self.i < self.n and self.s[self.i] == "}":
                self.i += 1
                return out
            self.error("expected ',' or '}'")

    def arr(self):
        self.i += 1
        out = []
        while True:
            self.skip()
            if self.i >= self.n:
                self.error("unterminated array")
            if self.s[self.i] == "]":
                self.i += 1
                return out
            out.append(self.value())
            self.skip()
            if self.i < self.n and self.s[self.i] == ",":
                self.i += 1
                continue
            if self.i < self.n and self.s[self.i] == "]":
                self.i += 1
                return out
            self.error("expected ',' or ']'")

    def string(self):
        q = self.s[self.i]
        self.i += 1
        buf = []
        while self.i < self.n:
            c = self.s[self.i]
            if c == q:
                self.i += 1
                return "".join(buf)
            if c == "\\":
                self.i += 1
                if self.i >= self.n:
                    break
                e = self.s[self.i]
                if e == "u":
                    buf.append(chr(int(self.s[self.i + 1:self.i + 5], 16)))
                    self.i += 5
                    continue
                buf.append({"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f"}.get(e, e))
                self.i += 1
                continue
            buf.append(c)
            self.i += 1
        self.error("unterminated string")

    def number(self):
        m = re.match(r"-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?", self.s[self.i:])
        if not m:
            self.error("bad number")
        self.i += m.end()
        txt = m.group(0)
        return float(txt) if ("." in txt or "e" in txt.lower()) else int(txt)

    def word(self):
        m = re.match(r"[A-Za-z_$][\w$]*", self.s[self.i:])
        if not m:
            self.error("bad identifier")
        self.i += m.end()
        return m.group(0)


def load_site():
    src = DATA_JS.read_text(encoding="utf-8")
    return JsParser(src).parse()


# ---------------------------------------------------------------- helpers
def esc(value):
    s = "" if value is None else str(value)
    for a, b in (("&", "&amp;"), ("<", "&lt;"), (">", "&gt;"), ('"', "&quot;"), ("'", "&#39;")):
        s = s.replace(a, b)
    return s


ROLE = {"first": "제1저자", "corr": "교신저자"}


def me(authors):
    """구도훈 / Koo, D. 를 굵게 (main.js 의 me() 와 같은 동작)."""
    return re.sub(r"(Koo, D\.|구도훈)", r"<b>\1</b>", esc(authors))


def fmt_date(d):
    return str(d).replace("-", ". ", 1)


def page_hero(eyebrow, title, desc=""):
    html = ('<section class="page-hero"><div class="container"><span class="eyebrow">%s</span><h1>%s</h1>'
            % (eyebrow, title))
    if desc:
        html += "<p>%s</p>" % desc
    return html + "</div></section>"


def sec_head(eyebrow, title, desc="", more=None):
    html = '<div class="sec-head"><div><span class="eyebrow">%s</span><h2>%s</h2>' % (eyebrow, title)
    if desc:
        html += "<p>%s</p>" % desc
    html += "</div>"
    if more:
        html += '<a class="more" href="%s">%s</a>' % (more[0], more[1])
    return html + "</div>"


def doi_link(doi):
    if not doi:
        return ""
    return ('<a class="badge" href="https://doi.org/%s" target="_blank" rel="noopener">DOI %s</a>'
            % (esc(doi), esc(doi)))


def news_item(n):
    inner = ('<span class="date">%s</span><div><span class="badge" style="margin-bottom:6px">%s</span>'
             '<h3>%s</h3>%s</div>'
             % (esc(fmt_date(n["date"])), esc(n["tag"]), esc(n["title"]),
                ("<p>%s</p>" % esc(n["body"])) if n.get("body") else ""))
    if n.get("url"):
        return ('<a class="list-item" href="%s" target="_blank" rel="noopener">%s<span class="arrow">→</span></a>'
                % (esc(n["url"]), inner))
    return '<div class="list-item">%s<span></span></div>' % inner


# ---------------------------------------------------------------- pages
def build_about(S):
    P, L = S["pi"], S["lab"]
    tags = "".join('<span class="badge">%s</span>' % esc(k) for k in P["keywords"])
    positions = "".join("<dt>%s</dt><dd>%s</dd>" % (esc(d), esc(t)) for d, t in P["positions"])
    education = "".join(
        "<dt>%s · %s</dt><dd>%s%s</dd>" % (esc(y), esc(deg), esc(school), ("<small>%s</small>" % esc(th)) if th else "")
        for y, deg, school, th in P["education"])
    vision = [
        ("Evidence", "근거로 말합니다", "동작분석, 근전도, 지면반력으로 움직임을 정량화하고, 측정 가능한 결과로 가설을 검증합니다."),
        ("Human-centered", "사람에서 출발합니다", "뇌졸중·척수손상 장애인, 노인, 선수 등 실제 사용자의 움직임과 필요에서 연구 질문을 찾습니다."),
        ("Translation", "현장으로 연결합니다", "연구 결과를 재활기기, 재활체육 프로그램, 웨어러블 제품으로 옮겨 사회에 돌려줍니다."),
    ]
    maps = "".join('<a class="btn btn--weak" style="padding:8px 14px;font-size:14px" href="%s" target="_blank" rel="noopener">%s</a>'
                   % (esc(m["url"]), esc(m["label"])) for m in L["maps"])

    return "".join([
        page_hero("About", "연구실 소개", esc(L["intro"])),
        '<section class="section"><div class="container"><div class="pi-card">',
        '<div class="pi-photo"><img src="%s" alt="%s 교수 사진"></div>' % (esc(P["photo"]), esc(P["name"])),
        '<div><span class="eyebrow">Principal Investigator</span>',
        '<h2>%s <span class="muted" style="font-size:20px;font-weight:600">%s</span></h2>' % (esc(P["name"]), esc(P["nameEn"])),
        '<p class="role">%s · ㈜바디노드 대표</p>' % esc(P["title"]),
        "<p>%s</p>" % esc(P["bio"]),
        '<div class="tags" style="margin:20px 0 28px">%s</div>' % tags,
        '<div class="btns"><a class="btn btn--primary" href="mailto:%s">%s</a>'
        '<a class="btn btn--weak" href="publications.html">논문·특허 보기</a></div>' % (esc(L["email"]), esc(L["email"])),
        "</div></div></div></section>",

        '<section class="section section--grey"><div class="container"><div class="grid grid-2" style="gap:32px">',
        '<div class="card"><h3 style="margin-bottom:24px">경력 · 보직</h3><dl class="kv">%s</dl></div>' % positions,
        '<div class="card"><h3 style="margin-bottom:24px">학력</h3><dl class="kv">%s</dl></div>' % education,
        "</div></div></section>",

        '<section class="section"><div class="container">',
        sec_head("Vision", "연구실이 일하는 방식"),
        '<div class="grid grid-3">',
        "".join('<div class="card card--grey"><span class="eyebrow">%s</span><h3 style="margin-bottom:8px">%s</h3><p>%s</p></div>'
                % (e, t, d) for e, t, d in vision),
        "</div></div></section>",

        '<section class="section section--grey" id="contact"><div class="container">',
        sec_head("Contact", "오시는 길"),
        '<div class="grid grid-3">',
        '<div class="card"><h3 style="margin:0 0 6px">주소</h3><p>%s</p><div class="btns" style="margin-top:16px">%s</div></div>'
        % (esc(L["address"]), maps),
        '<div class="card"><h3 style="margin:0 0 6px">이메일</h3><p><a href="mailto:%s">%s</a></p></div>'
        % (esc(L["email"]), esc(L["email"])),
        '<div class="card"><h3 style="margin:0 0 6px">전화</h3><p><a href="tel:%s">%s</a></p></div>'
        % (esc(L["phone"]), esc(L["phone"])),
        "</div></div></section>",
    ])


def build_research(S):
    areas = []
    for i, r in enumerate(S["research"]):
        outer_style = ' style="margin-top:96px"' if i else ""
        inner_style = ' style="order:2"' if i % 2 else ""
        areas.append(
            '<div class="split" id="%s"%s><div%s><div class="card card--grey" style="padding:16px;background:#fff;border:1px solid var(--g200)">'
            '<img src="%s" alt="%s 연구 이미지" loading="lazy" style="border-radius:12px"></div></div>'
            '<div><span class="area-no">%s</span><h2 style="font-size:clamp(26px,3vw,34px);margin:8px 0 4px">%s</h2>'
            '<p class="area-en" style="margin-bottom:16px">%s</p><p style="font-size:17px">%s</p>'
            '<div class="tags">%s</div></div></div>'
            % (esc(r["id"]), outer_style, inner_style, esc(r["img"]), esc(r["title"]), esc(r["no"]), esc(r["title"]),
               esc(r["en"]), esc(r["summary"]), "".join('<span class="badge">%s</span>' % esc(k) for k in r["keywords"])))

    highlights = []
    for h in S["highlights"]:
        light = " light" if re.search(r"stroke|down|sledge", h["img"]) else ""
        cite = esc(h["cite"]) + (' · <a href="https://doi.org/%s" target="_blank" rel="noopener">DOI</a>' % esc(h["doi"]) if h.get("doi") else "")
        highlights.append(
            '<figure class="figure"><div class="fig-img%s"><img src="%s" alt="%s" loading="lazy"></div>'
            '<figcaption><h4>%s</h4><p class="cite">%s</p></figcaption></figure>'
            % (light, esc(h["img"]), esc(h["title"]), esc(h["title"]), cite))

    def project_rows(items):
        return "".join('<div class="project"><span class="period">%s</span><div><h3>%s</h3><p class="muted">%s</p></div></div>'
                       % (esc(p["period"]), esc(p["title"]), esc(p["funder"])) for p in items)

    current = [p for p in S["projects"] if p.get("status") == "current"]
    done = [p for p in S["projects"] if p.get("status") != "current"]
    group_style = 'style="margin:0 0 8px;font-size:22px"'
    count_style = 'class="muted" style="font-size:16px;font-weight:600"'

    tools = S["tools"]
    return "".join([
        page_hero("Research", "연구 분야", "사람의 움직임을 측정하고 이해해, 재활과 기능 회복에 필요한 기기와 평가 기술을 만듭니다."),
        '<section class="section"><div class="container">', "".join(areas), "</div></section>",

        '<section class="section section--grey"><div class="container">',
        sec_head("Highlights", "연구 하이라이트", "연구실 논문과 학위논문에 실린 그림입니다. 그림 아래에 출처를 표기했습니다."),
        '<div class="grid grid-3">', "".join(highlights), "</div></div></section>",

        '<section class="section" id="projects"><div class="container">',
        sec_head("Projects", "연구과제"),
        '<h3 %s>진행 중 <span %s>%d건</span></h3>' % (group_style, count_style, len(current)),
        '<div class="list">%s</div>' % project_rows(current),
        '<h3 %s style="margin:40px 0 8px;font-size:22px">완료 <span %s>%d건</span></h3>' % (group_style, count_style, len(done)),
        '<div class="list">%s</div>' % project_rows(done),
        '<p class="note">2020년 8월 이전 과제는 구도훈 교수가 보건복지부 국립재활원 재직 중 참여한 과제입니다.</p>',
        "</div></section>",

        '<section class="section section--grey"><div class="container">',
        sec_head("Methods &amp; Tools", "연구 방법과 활용 장비", "연구에 활용하는 측정 장비와 분석 소프트웨어입니다."),
        '<div class="grid grid-2">',
        '<div class="card"><h3 style="margin-bottom:16px">측정 장비</h3><div class="tags">%s</div></div>'
        % "".join('<span class="badge badge--grey">%s</span>' % esc(t) for t in tools["hardware"]),
        '<div class="card"><h3 style="margin-bottom:16px">분석 소프트웨어</h3><div class="tags">%s</div></div>'
        % "".join('<span class="badge badge--grey">%s</span>' % esc(t) for t in tools["software"]),
        "</div></div></section>",
    ])


def build_people(S):
    P = S["pi"]
    groups = []
    for g in S["members"]:
        cards = []
        for m in g["people"]:
            avatar = '<img src="%s" alt="">' % esc(m["photo"]) if m.get("photo") else esc(m["name"][0])
            cards.append(
                '<div class="card card--grey member"><div class="avatar">%s</div>'
                '<div><h4>%s</h4><p class="muted" style="font-size:14px">%s</p>%s</div></div>'
                % (avatar, esc(m["name"]), esc(m.get("topic") or g["group"]),
                   ('<a class="muted" style="font-size:14px" href="mailto:%s">%s</a>' % (esc(m["email"]), esc(m["email"]))) if m.get("email") else ""))
        groups.append(
            '<div class="group-title"><h3>%s</h3><span class="muted">%s · %d명</span></div><div class="grid grid-4">%s</div>'
            % (esc(g["group"]), esc(g["en"]), len(g["people"]), "".join(cards)))

    return "".join([
        page_hero("People", "구성원", "ReHuBi에서 함께 연구하는 사람들입니다."),
        '<section class="section"><div class="container">',
        '<a class="card card--grey is-hover pi-mini" href="about.html">',
        '<div class="pi-photo" style="aspect-ratio:1;border-radius:50%%"><img src="%s" alt="%s 교수 사진"></div>' % (esc(P["photo"]), esc(P["name"])),
        '<div><span class="eyebrow">Principal Investigator</span><h2 style="font-size:28px">%s '
        '<span class="muted" style="font-size:17px;font-weight:600">%s</span></h2><p>%s</p>'
        '<div class="tags">%s</div></div></a>'
        % (esc(P["name"]), esc(P["nameEn"]), esc(P["title"]),
           "".join('<span class="badge">%s</span>' % esc(k) for k in P["keywords"])),
        "".join(groups),
        '<div class="banner" style="margin-top:96px"><div><h2>다음 구성원을 찾고 있습니다</h2>'
        '<p>석사·박사과정과 학부연구생을 모집합니다.</p></div>'
        '<div class="btns"><a class="btn btn--primary" href="join.html">모집 안내 →</a></div></div>',
        "</div></section>",
    ])


def _pub_item(p, kind):
    if kind == "patents":
        return ('<div class="pub"><div class="pub-title">%s</div><div class="pub-meta">'
                '<span class="badge badge--dark">%s</span><span class="badge badge--grey">%s</span>'
                '<span class="badge">%s</span></div></div>'
                % (esc(p["title"]), "미국" if p.get("country") == "US" else "대한민국",
                   esc(p.get("kind") or "특허"), esc(p["number"])))
    if kind == "conf":
        venue = esc(p["venue"])
    else:
        venue = "<i>%s</i>%s" % (esc(p["venue"]), (", %s" % esc(p["detail"])) if p.get("detail") else "")
    meta = ""
    if kind == "conf":
        meta += '<span class="badge badge--grey">%s</span>' % ("국제" if p.get("scope") == "intl" else "국내")
    if p.get("role"):
        meta += '<span class="badge badge--dark">%s</span>' % ROLE[p["role"]]
    meta += doi_link(p.get("doi"))
    return ('<div class="pub"><div class="pub-title">%s</div><div class="pub-authors">%s</div>'
            '<div class="pub-venue">%s</div><div class="pub-meta">%s</div></div>'
            % (esc(p["title"]), me(p["authors"]), venue, meta))


def build_publications(S):
    P = S["pubs"]
    groups = [("intl", "국제학술지", P["intl"], "편"), ("domestic", "국내학술지", P["domestic"], "편"),
              ("conf", "학술대회", P["conf"], "건"), ("patents", "특허", P["patents"], "건")]
    out = [page_hero("Publications", "논문 · 특허",
                     "학술지 논문, 학술대회 발표, 특허 목록입니다. 굵은 이름이 구도훈 교수입니다.")]
    for idx, (key, label, arr, unit) in enumerate(groups):
        cls = "section section--grey" if idx % 2 else "section"
        years = sorted({p["year"] for p in arr}, reverse=True)
        body = []
        for y in years:
            body.append('<div class="year-group"><h3>%d</h3>%s</div>' % (
                y, "".join(_pub_item(p, key) for p in arr if p["year"] == y)))
        out.append('<section class="%s" id="%s"><div class="container">'
                   '<h2 style="font-size:clamp(24px,2.6vw,32px);font-weight:800;margin-bottom:24px">%s '
                   '<span class="muted" style="font-size:18px;font-weight:600">%d%s</span></h2>%s</div></section>'
                   % (cls, key, label, len(arr), unit, "".join(body)))
    return "".join(out)


def build_news(S):
    return "".join([
        page_hero("News", "소식", "연구실의 과제, 논문, 특허, 행사 소식입니다."),
        '<section class="section"><div class="container"><div class="list">',
        "".join(news_item(n) for n in S["news"]),
        "</div></div></section>",
    ])


def build_industry(S):
    D, L = S["industry"], S["lab"]
    store = D["links"][0]
    links = "".join('<a class="btn %s" href="%s" target="_blank" rel="noopener">%s</a>'
                    % ("btn--primary" if i == 0 else "btn--weak", esc(l["href"]), esc(l["label"]))
                    for i, l in enumerate(D["links"]))
    flow = "".join('<div class="card"><div class="step">%s</div><h3 style="margin:16px 0 2px">%s</h3>'
                   '<p class="area-en">%s</p><ul style="margin-top:12px">%s</ul></div>'
                   % (esc(f["step"]), esc(f["title"]), esc(f["en"]),
                      "".join("<li>%s</li>" % esc(x) for x in f["items"])) for f in D["flow"])
    patents = "".join('<div class="card"><span class="badge">특허 %s</span>'
                      '<h3 style="margin:14px 0 4px">%s</h3><p class="muted">%s</p></div>'
                      % (esc(p["number"]), esc(p["title"]), esc(p["date"])) for p in D["patents"])
    brand_tags = "".join('<span class="badge">%s</span>' % esc(u) for u in D["brand"]["uses"])
    press = [n for n in S["news"] if n["tag"] == "언론"]

    return "".join([
        page_hero("Industry · Translation", "산학협력 · 기술사업화",
                  "연구실의 생체역학 연구를 바탕으로 창업한 ㈜바디노드와 기능성 양말 브랜드 MOTIVIA를 소개합니다."),
        '<section class="section"><div class="container"><div class="split">',
        '<div><span class="eyebrow">%s</span><h2 style="font-size:clamp(28px,3.4vw,40px)">%s</h2>'
        '<p style="font-size:20px;font-weight:700;color:var(--brand);margin:4px 0 16px">%s</p>'
        '<p style="font-size:17px">%s</p><div class="btns" style="margin-top:28px">%s</div></div>'
        % (esc(D["nameEn"]), esc(D["name"]), esc(D["tagline"]), esc(D["summary"]), links),
        '<img src="assets/img/motivia-run.jpg" alt="MOTIVIA 양말을 신고 달리는 러너들" loading="lazy" style="aspect-ratio:4/3">',
        "</div></div></section>",

        '<section class="section section--grey"><div class="container">',
        sec_head("Technology", "핵심 기술", "측정에서 설계, 제품까지 이어지는 데이터 기반 구조입니다."),
        '<div class="flow">%s</div>' % flow,
        '<div class="split" style="margin-top:48px"><div class="card"><h3>3D 발 스캔과 족부 분석</h3>'
        '<p style="margin-top:8px">발 형상을 3차원으로 측정하고 족부 영역을 분석해 감각 자극 구조 설계에 활용합니다.</p></div>'
        '<div class="card" style="padding:16px"><img src="assets/img/foot-scan.jpg" alt="발 스캔 분석 화면 예시" loading="lazy" style="margin:auto"></div></div>',
        "</div></section>",

        '<section class="section"><div class="container"><div class="split">',
        '<div class="grid grid-2"><img src="assets/img/motivia-sock.jpg" alt="MOTIVIA 양말 착용 모습" loading="lazy" style="aspect-ratio:3/4">'
        '<img src="assets/img/motivia-shoes.jpg" alt="MOTIVIA 양말과 러닝화" loading="lazy" style="aspect-ratio:3/4"></div>',
        '<div><img src="assets/img/motivia-logo.jpg" alt="MOTIVIA 로고" style="width:180px;border-radius:0;margin-bottom:12px">'
        '<span class="eyebrow">%s</span><p style="font-size:17px">%s</p>'
        '<div class="tags" style="margin-top:12px">%s</div></div>'
        % (esc(D["brand"]["slogan"]), esc(D["brand"]["summary"]), brand_tags),
        "</div></div></section>",

        '<section class="section section--grey"><div class="container">',
        sec_head("Patents &amp; Evidence", "특허와 연구 근거"),
        '<div class="grid grid-3">', patents,
        '<a class="card is-hover" href="https://doi.org/%s" target="_blank" rel="noopener">'
        '<span class="badge badge--dark">논문</span><h3 style="margin:14px 0 4px">발바닥 감각 자극 양말 착용이 균형 능력에 미치는 영향</h3>'
        '<p class="muted">구도훈 외 (2025). 중재학회지, 2(1), 1–7.</p></a>' % esc(D["evidenceDoi"]),
        "</div>",
        '<p class="note">이 밖에 관련 기술의 특허 출원이 진행 중입니다. 지원 사업: %s</p>'
        % " · ".join(esc(p) for p in D["programs"]),
        "</div></section>",

        '<section class="section"><div class="container">',
        sec_head("Press", "언론 보도"),
        '<div class="list">%s</div>' % "".join(news_item(n) for n in press),
        "</div></section>",
    ])


def build_join(S):
    L = S["lab"]
    subject = quote("[ReHuBi 지원 문의] 이름 / 지원 과정", safe="")
    programs = [("석사과정", "M.S.", "생체역학 측정과 분석 방법을 익히고 첫 연구를 설계합니다."),
                ("박사과정", "Ph.D.", "독립 연구자로서 과제를 이끌고 SCI(E) 논문을 주저자로 발표합니다."),
                ("학부연구생", "Undergraduate", "실험 보조와 데이터 처리로 연구를 경험하고 대학원 진학을 준비합니다.")]
    steps = [("01", "이메일 문의", "이력서와 관심 연구 주제(1쪽 이내)를 보내 주세요."),
             ("02", "면담", "연구실 방문 또는 온라인으로 관심 분야와 계획을 이야기합니다."),
             ("03", "입학 전형", "전주대학교 대학원 입학 일정에 맞춰 지원합니다."),
             ("04", "연구 시작", "선배와 함께 장비 교육을 받고 연구에 참여합니다.")]
    return "".join([
        page_hero("Join Us", "학생 모집", "움직임을 측정해 재활에 쓰는 연구를 함께할 대학원생과 학부연구생을 찾습니다."),
        '<section class="section"><div class="container prose" style="max-width:880px">',
        "<h2>이런 분을 찾습니다</h2><ul>",
        "<li>사람의 움직임과 재활, 스포츠 손상 예방에 관심이 있는 분</li>",
        "<li>운동처방, 체육, 물리치료, 재활, 생체공학, 컴퓨터공학 등 관련 전공자 (전공보다 관심과 성실함을 봅니다)</li>",
        "<li>데이터를 직접 측정하고 분석하는 일을 즐기는 분</li>",
        "<li>연구 결과를 병원, 재활 현장, 제품으로 연결하는 데 관심 있는 분</li></ul>",
        "<h2>모집 과정</h2>",
        '<div class="grid grid-3" style="margin-top:16px">',
        "".join('<div class="card card--grey"><span class="area-en">%s</span><h3 style="margin:4px 0 8px">%s</h3>'
                '<p style="font-size:15px">%s</p></div>' % (e, t, d) for t, e, d in programs),
        "</div>",
        "<h2>연구실에서 경험하는 것</h2><ul>",
        "<li>3차원 동작분석(Vicon, Qualisys), 근전도(EMG), 지면반력 측정과 분석</li>",
        "<li>MATLAB·Python 기반 생체역학 데이터 처리와 통계 분석</li>",
        "<li>재활기기·웨어러블 개발 과제 참여와 사용성 평가</li>",
        "<li>국내외 학술대회 발표와 SCI(E) 학술지 논문 작성</li>",
        "<li>병원, 연구기관, 기업과의 공동연구와 기술사업화 경험</li></ul>",
        "<h2>지원 방법</h2>",
        '<div class="steps">',
        "".join('<div class="card card--grey"><b>%s</b><h3 style="font-size:17px;margin:4px 0 6px">%s</h3>'
                '<p style="font-size:15px">%s</p></div>' % (n, t, d) for n, t, d in steps),
        "</div>",
        "<p style=\"margin-top:24px\">과제에 참여하는 연구원에게는 과제 여건에 따라 인건비를 지원합니다. "
        "모집 여부와 세부 조건은 시기마다 다르므로 먼저 이메일로 문의해 주세요.</p>",
        '<div class="btns" style="margin-top:32px"><a class="btn btn--primary" href="mailto:%s?subject=%s">지원 문의하기</a>'
        '<a class="btn btn--weak" href="research.html">연구 분야 보기</a></div>' % (esc(L["email"]), subject),
        "</div></section>",
    ])


BUILDERS = {
    "about": build_about,
    "research": build_research,
    "people": build_people,
    "publications": build_publications,
    "news": build_news,
    "industry": build_industry,
    "join": build_join,
}


# ---------------------------------------------------------------- noscript
NOSCRIPT = (
    '<noscript><p style="padding:16px 24px;background:#F2F4F6;color:#4E5968;font-size:14px;text-align:center">'
    "이 페이지는 JavaScript 없이도 본문을 읽을 수 있습니다. 탭·연도 필터 등 일부 기능은 JavaScript가 필요합니다.<br>"
    'ReHuBi 연구실 · 전주대학교 의과학대학 운동처방학과 · <a href="mailto:dohoonkoo@jj.ac.kr">dohoonkoo@jj.ac.kr</a> · 063-220-2221'
    ' · <a href="about.html">소개</a> · <a href="research.html">연구</a> · <a href="people.html">구성원</a>'
    ' · <a href="publications.html">논문</a> · <a href="news.html">소식</a> · <a href="industry.html">산학협력</a>'
    ' · <a href="join.html">모집</a></p></noscript>'
)


# ---------------------------------------------------------------- validation
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


class Balance(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack = []
        self.errors = []

    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        if not self.stack:
            self.errors.append("</%s> without open tag" % tag)
        elif self.stack[-1] != tag:
            self.errors.append("</%s> closes <%s>" % (tag, self.stack[-1]))
            if tag in self.stack:
                while self.stack and self.stack.pop() != tag:
                    pass
        else:
            self.stack.pop()


def check_fragment(html, page):
    problems = []
    parser = Balance()
    parser.feed(html)
    parser.close()
    problems += parser.errors
    if parser.stack:
        problems.append("unclosed tags: %s" % parser.stack)
    if "<script" in html:
        problems.append("script tag in static block")
    if 'id="main"' in html:
        problems.append("nested id=main")
    text = re.sub(r"<[^>]+>", "", html)
    if len(text.strip()) < 200:
        problems.append("too little text: %d chars" % len(text.strip()))
    return problems


MAIN_RE = re.compile(r"(<main id=\"main\">)(.*?)(</main>)", re.S)
NOSCRIPT_RE = re.compile(r"<noscript>.*?</noscript>", re.S)


def main(argv):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="기존 파일과 생성 결과가 같은지 검증")
    parser.add_argument("--pages", nargs="+", choices=PAGES, default=None, help="선택한 페이지만 생성 또는 검증")
    args = parser.parse_args(argv)
    pages = args.pages or PAGES
    noscript_pages = pages if args.pages else NOSCRIPT_PAGES
    S = load_site()
    failures = 0

    for page in dict.fromkeys([*pages, *noscript_pages]):
        path = ROOT / ("%s.html" % page)
        src = path.read_text(encoding="utf-8")
        out = src
        if page in pages:
            static = BUILDERS[page](S)
            problems = check_fragment(static, page)
            if problems:
                failures += 1
                print("FAIL %-14s %s" % (page, "; ".join(problems)))
                continue
            if not MAIN_RE.search(src):
                failures += 1
                print('FAIL %-14s <main id="main"> not found' % page)
                continue
            out = MAIN_RE.sub(lambda m: m.group(1) + "\n" + START + "\n" + static + "\n" + END + "\n" + m.group(3), out, count=1)
        if page in noscript_pages:
            if not NOSCRIPT_RE.search(src):
                failures += 1
                print("FAIL %-14s noscript not found" % page)
                continue
            out = NOSCRIPT_RE.sub(lambda m: NOSCRIPT, out, count=1)
        if args.check:
            if out != src:
                failures += 1
                print("FAIL %-14s 정적 본문이 누락되었거나 최신 생성 결과와 다릅니다." % page)
                continue
            print("check  %-14s OK" % page)
        else:
            path.write_text(out, encoding="utf-8")
            print("write  %-14s %5d chars html" % (page, len(out)))

    print("pages: %d, failures: %d" % (len(pages), failures))
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
