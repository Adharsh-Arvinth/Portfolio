const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
const link = (label, url, cls = "") =>
  url
    ? `<a class="${cls}" href="${escape(url)}">${escape(label)} <span aria-hidden="true">↗</span></a>`
    : "";
const asset = (value) => "%BASE_URL%" + escape(value);
const title = (text) => `<h2>${escape(text)}<span>.</span></h2>`;
export function metadata(c) {
  return `<title>${escape(c.title)}</title><meta name="description" content="${escape(c.description)}"><link rel="canonical" href="${escape(c.siteUrl)}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(c.title)}"><meta property="og:description" content="${escape(c.description)}"><meta property="og:url" content="${escape(c.siteUrl)}"><meta property="og:image" content="${escape(new URL(c.ogImage, c.siteUrl))}"><meta name="twitter:card" content="summary_large_image">`;
}
function artwork(p) {
  if (p.image)
    return `<img src="${asset(p.image)}" alt="${escape(p.alt)}" width="1280" height="800" loading="lazy">`;
  return `<div class="data-art data-art--${escape(p.art || "retrieval")}" role="img" aria-label="${escape(p.alt)}">${Array.from({ length: 32 }, (_, i) => `<i style="--i:${i};--height:${10 + ((i * 47) % 85)}%"></i>`).join("")}<b>↗</b></div>`;
}
export function render(c) {
  const { labels: l } = c;
  return `<a href="#main" class="skip">${escape(l.skip)}</a><div class="start" aria-hidden="true">${"<i></i>".repeat(5)}</div><div class="cursor" aria-hidden="true"></div>
<header><a class="mark" href="#main"><i></i>${escape(c.brand)}</a><nav aria-label="${escape(c.brand)}">${c.navigation.map(([id, label]) => `<a href="#${id}">${escape(label)}</a>`).join("")}</nav>${link(l.github, c.contact.socials[0]?.url, "header-link")}</header>
<main id="main" tabindex="-1">
<div class="hero-runway"><section class="hero">
<div class="hero-media" aria-hidden="true"><img class="hero-distance" src="${asset("circuit.jpg")}" fetchpriority="high" width="1536" height="1024" alt=""><img class="hero-foreground" src="${asset("circuit.jpg")}" width="1536" height="1024" alt=""></div>
<div class="hero-copy"><p class="eyebrow"><i></i>${escape(c.hero.role)}</p><h1 aria-label="${escape(c.name.join(" "))}">${c.name.map((word) => `<span aria-hidden="true"><b>${escape(word)}</b></span>`).join(" ")}</h1></div>
<div class="hero-foot"><a href="#work" class="scroll"><span aria-hidden="true">↓</span>${escape(l.scroll)}</a><p>${escape(c.hero.aside)}</p><p>${escape(c.hero.location)}</p></div></section></div><section id="about" class="section about"><div class="eyebrow">${escape(c.about.title)}</div><div><p class="statement">${c.about.lines.map((line) => `<span class="line"><span>${escape(line)}</span></span>`).join(" ")}</p><p class="muted">${escape(c.about.detail)}</p><dl class="stats">${c.about.stats.map((s) => `<div><dd data-number="${s.value}" data-suffix="${escape(s.suffix)}">${s.value}${escape(s.suffix)}</dd><dt>${escape(s.label)}</dt></div>`).join("")}</dl></div></section>
<section id="work"><div class="section work-heading">${title(c.work.title)}${renderProjectShelf(c.work)}</div><div class="work-window"><div class="work-track">${c.work.projects.map((p, i) => `<article class="project" id="project-${i + 1}"><div class="project-text"><div class="eyebrow"><i></i>${escape(p.type)}</div><h3>${escape(p.title)}</h3><p>${escape(p.description)}</p><ul class="tags">${p.tags.map((t) => `<li>${escape(t)}</li>`).join("")}</ul><div class="links">${link(l.source, p.source)}${link(l.live, p.demo)}</div></div><figure>${artwork(p)}<figcaption>${p.metric ? `<strong${/^\d+(\.\d+)?%?$/.test(p.metric) ? ` data-number="${Number.parseFloat(p.metric)}" data-suffix="${p.metric.endsWith("%") ? "%" : ""}"` : ""}>${escape(p.metric)}</strong>` : ""}<span>${escape(p.metricLabel)}</span></figcaption></figure></article>`).join("")}</div><div class="work-nav" role="group" aria-label="${escape(c.work.title)}">${c.work.projects.map((p, i) => `<button type="button" data-project="${i}" aria-label="${escape(p.title)}" aria-pressed="${i === 0}">${String(i + 1).padStart(2, "0")}</button>`).join("")}</div></div></section>
<section class="section signal-lab" aria-labelledby="signal-title"><div class="signal-copy"><h2 id="signal-title">${escape(c.hero.sculptureTitle)}<span>.</span></h2><p>${escape(c.hero.sculptureCopy)}</p><div class="sculpture-tools" hidden><button type="button" class="sculpture-rotate"><span aria-hidden="true">↻</span> ${escape(c.hero.rotate)}</button><span class="drag-hint">${escape(c.hero.drag)}</span><span class="pointer-hint">${escape(c.hero.pointer)}</span></div></div><div class="sculpture-stage"><div class="sculpture" aria-hidden="true"><div class="fallback"></div><canvas></canvas></div></div></section><section class="section skills">${title(c.skills.title)}<p class="muted">${escape(c.skills.note)}</p><div class="skill-grid">${c.skills.groups.map((g, i) => `<article><h3>${escape(g.name)}</h3><div class="signal" aria-hidden="true">${Array.from({ length: 27 }, (_, j) => `<i style="--height:${15 + ((j * 37 + i * 31) % 80)}%;--delay:${j * 13}ms"></i>`).join("")}</div><ul class="tags">${g.items.map((v) => `<li>${escape(v)}</li>`).join("")}</ul></article>`).join("")}</div></section>
<section class="section research">${title(c.research.title)}<div class="podium">${c.research.entries.map((r) => `<article><div class="eyebrow"><i></i>${escape(r.type)}</div><h3>${escape(r.title)}</h3><p>${escape(r.description)}</p>${r.links.map((a) => link(a.label, a.url)).join("")}</article>`).join("")}</div></section>
<section id="offscreen" class="section movies">${title(c.movies.title)}<p class="muted">${escape(c.movies.subtitle)}</p><div class="film-strip" tabindex="0" aria-label="${escape(c.movies.title)}" data-lenis-prevent><p class="film-status" role="status">${escape(c.LETTERBOXD_USERNAME ? c.movies.loading : c.movies.offline)}</p></div><div class="film-nav" hidden><button data-film="-1" aria-label="${escape(l.previous)}">←</button><button data-film="1" aria-label="${escape(l.next)}">→</button></div>${link(l.filmProfile, c.LETTERBOXD_USERNAME ? `https://letterboxd.com/${encodeURIComponent(c.LETTERBOXD_USERNAME)}/` : "", "film-profile")}<small class="tmdb muted" hidden>${escape(l.tmdb)}</small></section>
<section class="section photo" id="photography">${title(c.photography.title)}<p class="muted">${escape(c.photography.subtitle)}</p>${renderPhotography(c.photography)}${link(l.photoLink, c.PHOTOGRAPHY_URL)}</section>
<section id="contact" class="section contact">${title(c.contact.title)}<p>${escape(c.contact.detail)}</p>${link(c.contact.cta, c.contact.email ? `mailto:${c.contact.email}` : c.contact.socials[0]?.url, "magnet")}<div class="links">${c.contact.email ? `<span class="contact-email">${escape(c.contact.email)}</span>` : ""}${c.contact.socials.map((a) => link(a.label, a.url)).join("")}${c.contact.resume ? `<a href="${asset(c.contact.resume)}" download>${escape(l.resume)} ↓</a>` : ""}</div></section></main><footer><a class="mark" href="#main"><i></i>${escape(c.brand)}</a><a href="#main">${escape(l.top)} ↑</a></footer>`;
}

function renderProjectShelf(work) {
  return `<div class="project-shelf">
    <nav class="work-index" aria-label="${escape(work.indexLabel)}">${work.projects.map((project, index) => `<a id="shelf-item-${index}" href="#project-${index + 1}"><span aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>${escape(project.title)}<span aria-hidden="true">↘</span></a>`).join("")}</nav>
    <div class="shelf-preview" hidden><div class="shelf-stage">${work.projects.map((project, index) => `<div class="shelf-panel" id="shelf-panel-${index}" hidden><figure class="shelf-cover">${artwork(project)}<figcaption>${escape(project.type)}</figcaption></figure><a class="shelf-open" data-work-jump="${index}" href="#project-${index + 1}">${escape(work.openProject)} <span aria-hidden="true">↗</span></a></div>`).join("")}</div>
    <div class="shelf-controls"><button type="button" data-shelf-step="-1" aria-label="${escape(work.previousProject)}">←</button><output aria-live="polite"></output><button type="button" data-shelf-step="1" aria-label="${escape(work.nextProject)}">→</button></div></div>
  </div>`;
}

function renderPhotography(photo) {
  if (!photo.frames.length) return "";
  return `<div class="photo-gallery"><div class="photo-rail" tabindex="0" role="region" aria-label="${escape(photo.title)}" data-lenis-prevent-horizontal>
    ${photo.frames.map((frame) => `<figure class="photo-frame"><img src="${asset(frame.image)}" width="1100" height="733" loading="lazy" decoding="async" alt="${escape(frame.alt)}"><figcaption>${escape(frame.title)}${frame.sample ? ` <small>${escape(photo.sampleNote)}</small>` : ""}</figcaption></figure>`).join("")}
  </div><div class="photo-controls" hidden><button type="button" data-photo-step="-1" aria-label="${escape(photo.previous)}">←</button><output aria-live="polite"></output><button type="button" data-photo-step="1" aria-label="${escape(photo.next)}">→</button></div></div>`;
}
