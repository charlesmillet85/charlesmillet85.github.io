// Builds the translated Unfold Rush pages (home, support, privacy policy).
// Content lives in data/unfold-rush-l10n/<slug>.mjs, one file per language.
// Run: node build-unfold-rush-l10n.mjs
// Output: apps/unfold-rush/<slug>/index.html, support.html, privacy.html
import { writeFileSync, mkdirSync, readdirSync } from "node:fs";

const SITE = "https://www.charlesmillet.com/apps/unfold-rush/";
const ENGLISH = "https://unfold-rush.berrygrove130.chatgpt.site/";
const STORE = "https://apps.apple.com/app/unfold-rush/id6828176694";
const EMAIL = "charlesmillet@me.com";
const DIR = "data/unfold-rush-l10n";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Text may contain {email} and [privacy]…[/privacy] / [english]…[/english] link markers.
const rich = (s, englishHref) =>
  esc(s)
    .replace(/\{email\}/g, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)
    .replace(/\[privacy\]([\s\S]*?)\[\/privacy\]/g, `<a href="privacy.html">$1</a>`)
    .replace(/\[english\]([\s\S]*?)\[\/english\]/g, `<a href="${englishHref}" hreflang="en" lang="en">$1</a>`);

const langs = [];
for (const f of readdirSync(DIR).filter((f) => f.endsWith(".mjs")).sort()) {
  langs.push((await import(`./${DIR}/${f}`)).default);
}

const pageFile = { home: "index.html", support: "support.html", privacy: "privacy.html" };
const englishPath = { home: "", support: "support/", privacy: "privacy/" };

function shell(t, page, title, body) {
  const url = `${SITE}${t.slug}/${page === "home" ? "" : pageFile[page]}`;
  const alternates = [
    `<link rel="alternate" hreflang="en" href="${ENGLISH}${englishPath[page]}">`,
    ...langs.map((l) => `<link rel="alternate" hreflang="${l.lang}" href="${SITE}${l.slug}/${page === "home" ? "" : pageFile[page]}">`),
  ].join("");
  const switcher = [
    `<a href="${ENGLISH}${englishPath[page]}" hreflang="en" lang="en">English</a>`,
    ...langs.map((l) =>
      l.slug === t.slug
        ? `<span aria-current="true">${esc(l.name)}</span>`
        : `<a href="../${l.slug}/${page === "home" ? "" : pageFile[page]}" hreflang="${l.lang}" lang="${l.lang}">${esc(l.name)}</a>`
    ),
  ].join("");
  return `<!doctype html><html lang="${t.lang}" dir="${t.dir || "ltr"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${esc(t.description)}"><title>${esc(title)} · Unfold Rush</title><link rel="canonical" href="${url}">${alternates}<link rel="icon" href="../../../assets/icons/unfold-rush.jpg"><link rel="stylesheet" href="../l10n.css"></head><body><header><a class="brand" href="./"><img src="../../../assets/icons/unfold-rush.jpg" alt="">Unfold Rush</a><nav aria-label="${esc(t.nav.label)}"><a href="support.html">${esc(t.nav.support)}</a><a href="privacy.html">${esc(t.nav.privacy)}</a></nav></header>${body}<footer><span>© 2026 Charles Millet</span><span><a href="mailto:${EMAIL}">${esc(t.nav.contact)}</a> · <a href="privacy.html">${esc(t.nav.privacyPolicy)}</a></span><nav class="langs" aria-label="${esc(t.nav.languages)}">${switcher}</nav></footer></body></html>\n`;
}

function home(t) {
  const h = t.home;
  return shell(t, "home", h.title, `<main><section class="hero"><div><span class="eyebrow">${esc(h.eyebrow)}</span><h1>${h.h1.map(esc).join("<br>")}</h1><p class="lead">${esc(h.lead)}</p><a class="button" href="${STORE}">${esc(h.store)}</a> <a class="button ghost" href="support.html">${esc(h.button)}</a></div><figure><img src="../../../assets/media/unfold-rush-search.jpg" alt="${esc(h.alt)}" width="960" height="720"></figure></section><section class="steps" aria-label="${esc(h.stepsLabel)}">${h.steps.map((s) => `<div><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${esc(s.h2)}</h2><p>${esc(s.p)}</p></div>`).join("")}</section></main>`);
}

function support(t) {
  const s = t.support;
  const subject = encodeURIComponent("Unfold Rush support");
  return shell(t, "support", s.title, `<main class="document"><span class="eyebrow">${esc(s.eyebrow)}</span><h1>${esc(s.h1)}</h1><p>${esc(s.intro)}</p><div class="contact"><h2>${esc(s.contactH)}</h2><a href="mailto:${EMAIL}?subject=${subject}">${EMAIL}</a><p>${esc(s.contactP)}</p></div><h2>${esc(s.playingH)}</h2>${s.faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}<p>${rich(s.dataLine)}</p></main>`);
}

function privacy(t) {
  const p = t.privacy;
  return shell(t, "privacy", p.title, `<main class="document"><span class="eyebrow">${esc(p.updated)}</span><h1>${esc(p.h1)}</h1><p>${rich(p.intro)}</p><p class="notice">${rich(p.notice, ENGLISH + "privacy/")}</p>${p.sections.map((s) => `<h2>${esc(s.h)}</h2>${s.p.map((x) => `<p>${rich(x)}</p>`).join("")}`).join("")}<div class="contact"><h2>${esc(p.contactH)}</h2><p>Charles Millet · Unfold Rush<br><a href="mailto:${EMAIL}">${EMAIL}</a></p></div></main>`);
}

for (const t of langs) {
  const out = `apps/unfold-rush/${t.slug}`;
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/index.html`, home(t));
  writeFileSync(`${out}/support.html`, support(t));
  writeFileSync(`${out}/privacy.html`, privacy(t));
}
console.log(`Built ${langs.length} languages: ${langs.map((l) => l.slug).join(", ")}`);
