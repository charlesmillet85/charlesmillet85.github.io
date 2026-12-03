// Builds the whole site from data/apps.mjs.  Run:  node build.mjs
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { site, apps as allApps } from "./data/apps.mjs";
import { pages } from "./data/pages.mjs";

// Live apps first, then coming soon, then open-source projects (order kept within each group).
const rank = { live: 0, soon: 1, open: 2 };
const apps = [...allApps].sort((a, b) => rank[a.status] - rank[b.status]);

const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const year = new Date().getFullYear();
const storeApps = apps.filter((a) => a.status !== "open");
const projects = apps.filter((a) => a.status === "open");
const ALL_PLATFORMS = ["iPhone", "iPad", "Mac", "Apple TV", "Apple Vision Pro"];

const icon = {
  apple: '<svg viewBox="0 0 14 17" width="14" height="17" fill="currentColor" aria-hidden="true"><path d="M11.6 9c0-2 1.7-3 1.8-3.1-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.2.8-.6 0-1.6-.7-2.7-.7C3.1 4.3 1.8 5.1 1 6.4-.5 9-.4 13 1.1 15.2c.7 1 1.6 2.2 2.7 2.2 1 0 1.5-.7 2.8-.7s1.6.7 2.7.7c1.1 0 1.9-1.1 2.6-2.1.8-1.2 1.1-2.3 1.1-2.4 0 0-2.4-.9-2.4-3.9ZM9.5 2.9c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2Z"/></svg>',
  sound: '<svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3 7.5h3l4.2-3.6c.5-.4 1.3 0 1.3.6v11c0 .6-.8 1-1.3.6L6 12.5H3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="M14 6.5a5 5 0 0 1 0 7M16.3 4.2a8.2 8.2 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="currentColor"/><path d="M13 10.5v11l9-5.5-9-5.5Z" fill="#fff"/></svg>',
  left: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 3 5 9l6 6"/></svg>',
  right: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m7 3 6 6-6 6"/></svg>',
  github: '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.5 15.6c.4 0 .5-.2.5-.4v-1.5c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8a7.5 7.5 0 0 1 4 0c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.6 3.9.3.3.5.8.5 1.5v2.2c0 .2.1.5.6.4A8 8 0 0 0 8 0Z"/></svg>',
};

/* ---------- image sizes (so the browser can reserve the space) ---------- */
const dimCache = {};
const dim = (p) => {
  if (p in dimCache) return dimCache[p];
  let d = null;
  try {
    const b = readFileSync(`assets/${p}`);
    if (p.endsWith(".png")) d = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (p.endsWith(".webp")) {
      const kind = b.toString("ascii", 12, 16);
      if (kind === "VP8X") d = [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
      else if (kind === "VP8 ") d = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
      else if (kind === "VP8L") { const n = b.readUInt32LE(21); d = [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    } else if (p.endsWith(".avif")) {
      // sips writes large images as a grid of tiles: the picture's own size is the largest "ispe" box
      for (let i = b.indexOf("ispe"); i > 0; i = b.indexOf("ispe", i + 4)) {
        const w = b.readUInt32BE(i + 8), h = b.readUInt32BE(i + 12);
        if (!d || w * h > d[0] * d[1]) d = [w, h];
      }
    } else if (/\.jpe?g$/.test(p)) {
      let i = 2;
      while (i < b.length) {
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) { d = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch { d = null; }
  return (dimCache[p] = d);
};
const wh = (p) => { const d = dim(p); return d ? ` width="${d[0]}" height="${d[1]}"` : ""; };
const img = (root, p, alt = "", extra = ' loading="lazy"') => `<img src="${root}assets/${p}" alt="${esc(alt)}"${wh(p)}${extra}>`;

/* ---------- stills: devices, cut-out objects and magnifying glasses ---------- */
// Everything is placed in % of the stage: x and w against its width, y against its height.
// `m` holds the placement on phones. A loupe sits on the detail it magnifies: `of` is the item's
// index, fx/fy the point inside that item (0 to 1), k the magnification, d the loupe's diameter.
const SH = (n) => `media/shots/${n}.avif`;
const n2 = (v) => +v.toFixed(2);
const stage = (root, s) => {
  const mar = s.mar || s.ar;
  const place = (d, m) => `--x:${d.x};--y:${d.y};--w:${d.w};--mx:${m.x};--my:${m.y};--mw:${m.w}`;
  const items = s.items.map((it) => {
    const [iw, ih] = dim(it.src);
    return { ...it, m: { x: it.x, y: it.y, w: it.w, ...it.m }, ratio: ih / iw };
  });
  const itemHtml = items.map((it) =>
    `<div class="it dv-${it.frame || "cut"}${it.cls ? ` ${it.cls}` : ""}" style="${place(it, it.m)}${it.z ? `;z-index:${it.z}` : ""}${it.bg ? `;background-image:url(${root}assets/${it.bg})` : ""}"><img src="${root}assets/${it.src}" alt="${esc(it.alt || "")}"${wh(it.src)}${s.eager ? "" : ' loading="lazy"'}></div>`).join("\n          ");
  const loupeHtml = (s.loupes || []).map((l) => {
    const it = items[l.of || 0];
    const at = (p, ar) => ({ x: n2(p.x + l.fx * p.w + (l.dx || 0)), y: n2(p.y + l.fy * p.w * it.ratio * ar + (l.dy || 0)) });
    const a = at(it, s.ar), b = at(it.m, mar);
    // moved off its detail, the loupe leaves a small ring where it is looking
    const off = l.dx || l.dy, f0 = { ...l, dx: 0, dy: 0 };
    const spot = (p, ar) => ({ x: n2(p.x + f0.fx * p.w), y: n2(p.y + f0.fy * p.w * it.ratio * ar) });
    const m0 = spot(it, s.ar), m1 = spot(it.m, mar);
    const mark = off ? `<i class="mark${l.cls ? ` ${l.cls}` : ""}" aria-hidden="true" style="--x:${m0.x};--y:${m0.y};--w:${n2(l.d / l.k)};--mx:${m1.x};--my:${m1.y};--mw:${n2((l.d / l.k) * it.m.w / it.w)}"></i>` : "";
    const kk = (l.k * it.w) / l.d, kh = kk * it.ratio;
    const px = n2(((0.5 - l.fx * kk) / (1 - kk)) * 100), py = n2(((0.5 - l.fy * kh) / (1 - kh)) * 100);
    return `<i class="loupe${l.cls ? ` ${l.cls}` : ""}" aria-hidden="true" style="--x:${a.x};--y:${a.y};--w:${l.d};--mx:${b.x};--my:${b.y};--mw:${n2((l.d * it.m.w) / it.w)};background-image:url(${root}assets/${it.src});background-size:${n2(kk * 100)}% auto;background-position:${px}% ${py}%"></i>${mark}`;
  }).join("\n          ");
  const objHtml = (s.objs || []).map((o) =>
    `<img class="obj" src="${root}assets/${SH(o.src)}" alt=""${wh(SH(o.src))} loading="lazy" style="${place(o, { x: o.x, y: o.y, w: o.w, ...o.m })}${o.z ? `;z-index:${o.z}` : ""}">`).join("\n          ");
  return `<div class="stage${s.cls ? ` ${s.cls}` : ""}" style="--ar:${n2(s.ar)};--mar:${n2(mar)}">
          ${itemHtml}
          ${objHtml}
          ${loupeHtml}
        </div>`;
};
// One device and one detail, for a row on an app page. zoom: [fx, fy, k].
const FRAME_W = { phone: 46, cover: 54, duo: 88, mac: 90, tv: 88, plain: 90, cut: 84 };
const shot = (root, sh) => {
  if (sh.stage) return stage(root, sh.stage);
  const src = SH(sh.src), [iw, ih] = dim(src), ratio = ih / iw;
  const w = sh.w || FRAME_W[sh.frame || "cut"], h = (w * ratio + 12) / 100;
  const tall = ratio > 1.2;
  return stage(root, {
    ar: 1 / h, cls: "one",
    items: [{ src, frame: sh.frame, alt: sh.alt, x: (100 - w) / 2, y: 6 / h, w }],
    loupes: sh.zoom ? [{ of: 0, fx: sh.zoom[0], fy: sh.zoom[1], k: sh.zoom[2], d: sh.d || (tall ? 42 : 32), dx: sh.dx ?? (tall ? (sh.side === "l" ? -1 : 1) * (w * (sh.side === "l" ? sh.zoom[0] : 1 - sh.zoom[0]) + 9) : 0), dy: sh.dy || 0 }] : [],
    objs: sh.objs,
  });
};

// App Store link, with campaign parameters once the provider token is known.
const storeLink = (a, ct) => (site.providerToken && a.storeUrl ? `${a.storeUrl}?pt=${site.providerToken}&ct=${ct}&mt=8` : a.storeUrl);

/* ---------- shared pieces ---------- */
const head = ({ title, description, root, accent, image, imageAlt, canonical, jsonLd, robots = "index,follow", themed = false }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(site.name)}">
<meta name="robots" content="${robots}">
${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ""}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ""}
${imageAlt ? `<meta property="og:image:alt" content="${esc(imageAlt)}">` : ""}
${image ? `<meta property="og:image" content="${esc(site.url + image)}">${dim(image.replace(/^assets\//, "")) ? `
<meta property="og:image:width" content="${dim(image.replace(/^assets\//, ""))[0]}">
<meta property="og:image:height" content="${dim(image.replace(/^assets\//, ""))[1]}">` : ""}` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
${image ? `<meta name="twitter:image" content="${esc(site.url + image)}">` : ""}
<meta name="theme-color" content="${esc(themed ? "#f6f5f2" : accent || "#0b0b0e")}">
${themed ? `<meta name="color-scheme" content="light dark">
<script>(function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.scheme=d?"dark":"light";document.querySelector('meta[name="theme-color"]').content=d?"#0b0b0e":"#f6f5f2"})()</script>` : ""}
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="${root}assets/site.css">
${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script>` : ""}
</head>`;

// Navigation: the priority apps stay in the bar; the others join them in the mobile menu and behind "All apps".
const navOrder = [...site.priority, ...apps.map((a) => a.slug).filter((s) => !site.priority.includes(s))];
const navList = (root, current) => `<ul id="gnav-list">
      ${navOrder.map((slug) => { const a = apps.find((o) => o.slug === slug); return `<li${site.priority.includes(slug) ? "" : ' class="more"'}><a href="${root}apps/${a.slug}/"${a.slug === current ? ' aria-current="page"' : ""}>${esc(a.navName || a.name)}</a></li>`; }).join("\n      ")}
      <li class="all"><a href="${root}#apps">All apps</a></li>
    </ul>`;
const gnav = (root, current, dark) => `
<header class="gnav${dark ? " dark" : ""}">
  <nav class="wrap" aria-label="Main">
    <a class="brand" href="${root}"><span class="brand-mark" aria-hidden="true"></span>${esc(site.name)}</a>
    <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="gnav-list"><span></span><span></span></button>
    ${navList(root, current)}
  </nav>
</header>`;

const footer = (root, app) => `
<footer class="footer${app?.theme === "dark" ? " dark" : ""}">
  <div class="wrap">
    ${app?.note ? `<p class="note muted">${esc(app.note)}</p>` : ""}
    <div class="footer-cols">
      <div>
        <h4>Apps</h4>
        <ul>${storeApps.map((a) => `<li><a href="${root}apps/${a.slug}/">${esc(a.name)}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Projects</h4>
        <ul>${projects.map((a) => `<li><a href="${root}apps/${a.slug}/">${esc(a.name)}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Support</h4>
        <ul>
          ${storeApps.filter((a) => a.links?.support).map((a) => `<li><a href="${esc(a.links.support)}">${esc(a.name)} support</a></li>`).join("")}
        </ul>
      </div>
      <div>
        <h4>Privacy</h4>
        <ul>
          ${storeApps.filter((a) => a.links?.privacy).map((a) => `<li><a href="${esc(a.links.privacy)}">${esc(a.name)} privacy</a></li>`).join("")}
        </ul>
      </div>
      <div>
        <h4>Contact</h4>
        <ul><li><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li></ul>
      </div>
    </div>
    <p class="muted">© ${year} ${esc(site.name)}. Apple, iPhone, iPad, Mac, Apple TV and Apple Vision Pro are trademarks of Apple Inc. App Store is a service mark of Apple Inc.</p>
  </div>
</footer>
<script src="${root}assets/site.js" defer></script>
</body>
</html>
`;

const storeButton = (a, cls = "") => {
  if (a.status === "live") return `<a class="btn ${cls}" href="${esc(storeLink(a, `page-${a.slug}`))}">${icon.apple} Download on the App Store</a>`;
  if (a.status === "open") return `<a class="btn ${cls}" href="${esc(a.repoUrl)}">${icon.github} View on GitHub</a>`;
  return `<span class="btn disabled ${cls}">Coming soon to the App Store</span>`;
};
const shortButton = (a) => {
  if (a.status === "live") return `<a class="btn small" href="${esc(storeLink(a, `page-nav-${a.slug}`))}" aria-label="Get ${esc(a.name)} on the App Store">Get</a>`;
  if (a.status === "open") return `<a class="btn small" href="${esc(a.repoUrl)}">GitHub</a>`;
  return `<span class="btn small disabled">Soon</span>`;
};
const accentVars = (a) => `--accent:${a.accent};--accent-2:${a.accent2 || a.accent}`;
const layersMarkup = (root, a, tilt = true) =>
  `<div class="layers"${tilt ? ' data-tilt="18"' : ""}>${a.hero.layers.map((l) => `<img src="${root}assets/${l}" alt="" loading="lazy">`).join("")}</div>`;

/* ---------- home page ---------- */
// Icon positions around the host phone, in stage units from the centre: [x0, y0, x1, y1].
// x0/y0 = phone closed (icons tucked close), x1/y1 = phone unfolded (icons step aside).
const spots = {
  "folio-player-plus": { d: [-282, -160, -455, -200], m: [-160, -195, -144, 135], r: -8 },
  "unfold-rush": { d: [-332, -80, -535, -100], m: [-150, -135, -72, 135], r: 6 },
  "home-glass": { d: [-282, 0, -455, 0], m: [-160, -75, 0, 135], r: -5 },
  "hello-duo": { d: [-332, 80, -535, 100], m: [-150, -15, 72, 135], r: 8 },
  "spatial-posts": { d: [-282, 160, -455, 200], m: [-160, 45, 144, 135], r: -6 },
  "social-spatial-3d": { d: [282, -160, 455, -200], m: [160, -195, -144, 205], r: 8 },
  "pilot": { d: [332, -80, 535, -100], m: [150, -135, -72, 205], r: -6 },
  "machalo": { d: [282, 0, 455, 0], m: [160, -75, 0, 205], r: 5 },
  "phone-remote": { d: [332, 80, 535, 100], m: [150, -15, 72, 205], r: 6 },
};
const FEATURED = site.priority;
const ALSO = [];
const bySlug = Object.fromEntries(apps.map((a) => [a.slug, a]));
const priceLabel = (a) => (a.store ? (a.store.price === "0" ? "Free" : `$${a.store.price}`) : "");

const cardMedia = {
  "spatial-posts": (root) => img(root, SH("posts-timeline"), "Spatial Posts: a photo with depth in a glass window, in a living room, on Apple Vision Pro"),
  "social-spatial-3d": (root) => img(root, "media/ss3d-loop.webp", "Instagram photos in 3D in Social Spatial 3D"),
  "pilot": (root) => img(root, "media/pilot-tile.png", "Pilot for Antigravity on iPhone"),
  "machalo": (root) => img(root, "media/machalo-tile.png", "MacHalo widgets and menu bar cockpit on a Mac"),
};

const home = () => {
  const root = "./";
  const counts = Object.fromEntries(ALL_PLATFORMS.map((p) => [p, apps.filter((a) => a.platforms.includes(p)).length]));
  const folio = bySlug["folio-player-plus"], rush = bySlug["unfold-rush"], glass = bySlug["home-glass"], hello = bySlug["hello-duo"];
  const pilot = bySlug["pilot"], halo = bySlug["machalo"];
  const soon = apps.filter((a) => a.status === "soon" && !FEATURED.includes(a.slug));
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}#website`, name: site.name, url: site.url, description: site.description, author: { "@id": `${site.url}#person` } },
      { "@type": "Person", "@id": `${site.url}#person`, name: site.name, url: site.url, sameAs: [site.developerUrl] },
      {
        "@type": "ItemList",
        name: "Apps by Charles Millet",
        itemListElement: [...FEATURED, ...ALSO, ...soon.map((a) => a.slug), ...projects.map((a) => a.slug)].map((slug, i) => ({
          "@type": "ListItem", position: i + 1, name: bySlug[slug].name, url: `${site.url}apps/${slug}/`,
        })),
      },
    ],
  };
  const showHead = (a, kicker) => `
        <div class="show-head">
          <img class="show-icon" src="assets/${a.icon}" alt=""${wh(a.icon)}>
          <div>
            <p class="kicker">${esc(kicker)}</p>
            <h2 class="h2">${esc(a.name)}</h2>
            <p class="lead">${esc(a.home.lead)}</p>
          </div>
        </div>`;
  const chapterHead = (a, kicker) => `
        <header class="chapter-head">
          <img class="show-icon" src="assets/${a.icon}" alt=""${wh(a.icon)}>
          <p class="kicker">${esc(kicker)}</p>
          <h2 class="h2">${esc(a.name)}</h2>
          <p class="lead">${esc(a.home.lead)}</p>
        </header>`;
  const showActions = (a, ct) => `
          <div class="btns">
            ${a.status === "live"
              ? `<a class="btn" href="${esc(storeLink(a, ct))}">${icon.apple} Download on the App Store</a>
            <a class="link" href="apps/${a.slug}/">Learn more<span class="visually-hidden"> about ${esc(a.name)}</span></a>`
              : `<a class="btn" href="apps/${a.slug}/">Discover ${esc(a.name)}</a>
            <span class="show-soon">Coming soon to the App Store</span>`}
          </div>
          <p class="show-facts">${esc(a.home.facts)}</p>`;
  const platformsLine = (a) => a.platforms.join(", ").replace(/, ([^,]*)$/, a.platforms.length > 1 ? " and $1" : ", $1");

  return `${head({ title: site.title, description: site.description, root, canonical: site.url, image: "assets/og/home.jpg", imageAlt: "The Hello Duo characters, from the apps by Charles Millet", jsonLd: homeSchema, themed: true })}
<body class="theme-light home">
${gnav(root, null, false)}
<main>
  <section class="home-hero pinwrap" data-fold="hero">
    <div class="pin">
      <div class="wrap">
        <label class="theme-pick">Theme
          <select id="theme-select" aria-label="Colour theme">
            <option value="auto">Auto</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
        <h1 class="display">
          <span class="hero-line"><span style="--d:.05s">Apps with</span></span>
          <span class="hero-line"><span class="grad-word" style="--d:.18s">personality.</span></span>
        </h1>
        <p class="lead fade-up">Independent apps for iPhone, iPad, Mac, Apple TV and Apple Vision Pro. Designed and built by ${esc(site.name)}.</p>
      </div>
      <div class="host">
        <nav class="host-icons" aria-label="All apps">
          ${apps.map((a) => {
            const s = spots[a.slug];
            return `<a href="apps/${a.slug}/" style="--dx0:${s.d[0]};--dy0:${s.d[1]};--dx1:${s.d[2]};--dy1:${s.d[3]};--mx0:${s.m[0]};--my0:${s.m[1]};--mx1:${s.m[2]};--my1:${s.m[3]};--r:${s.r}" aria-label="${esc(a.name)}"><img src="assets/${a.icon}" alt=""${wh(a.icon)}></a>`;
          }).join("\n          ")}
        </nav>
        <button class="duo" type="button" aria-pressed="false" aria-label="Unfold the iPhone Duo running Hello Duo">
          <img class="s0" src="assets/media/duo-hello-closed.avif" alt="Hello Duo on a closed iPhone Duo, showing the grumpy iPhone character"${wh("media/duo-hello-closed.avif")} fetchpriority="high">
          <img class="s1 only-light" src="assets/media/duo-hello-open-light.avif" alt="Hello Duo on an unfolded iPhone Duo, showing the bossy iPhone character"${wh("media/duo-hello-open-light.avif")} loading="lazy">
          <img class="s1 only-dark" src="assets/media/duo-hello-open-dark.avif" alt="Hello Duo on an unfolded iPhone Duo, showing the very British iPhone character"${wh("media/duo-hello-open-dark.avif")} loading="lazy">
        </button>
        <p class="host-line" aria-live="polite">
          <span class="s0">Scroll, or tap the phone, to unfold it.</span>
          <span class="s1 only-light">“Two screens. Zero excuses.” <em>The bossy iPhone, in <a href="apps/hello-duo/">Hello Duo</a></em></span>
          <span class="s1 only-dark">“At your service, sir.” <em>The very British iPhone, in <a href="apps/hello-duo/">Hello Duo</a></em></span>
        </p>
      </div>
    </div>
  </section>

  <section class="chapters" aria-label="Home Glass, Unfold Rush and MacHalo">
      <article class="show chapter theme-dark" id="home-glass" style="${accentVars(glass)}">
        ${chapterHead(glass, `On the App Store · ${platformsLine(glass)}`)}
        ${stage(root, {
          ar: 1.9, mar: 0.95,
          items: [{ src: SH("glass-phone-dashboard"), frame: "phone", alt: "The Home Glass dashboard on iPhone: cameras, a Frame TV, a fan, a thermostat, a lock and a smoke detector, each shown as the real product", x: 39, y: 4, w: 22, m: { x: 27, y: 3, w: 46 } }],
          loupes: [{ of: 0, fx: 0.5, fy: 0.47, k: 1.9, d: 19, dx: -17 }],
          objs: [
            { src: "obj-samsung-frame", x: 5, y: 8, w: 17, m: { x: -3, y: 2, w: 26 } },
            { src: "obj-apple-tv-4k-3", x: 3, y: 62, w: 13, m: { w: 0 } },
            { src: "obj-homepod-mini-orange", x: 19, y: 68, w: 12, m: { x: 0, y: 72, w: 24 } },
            { src: "obj-nest-learning-4", x: 68, y: 12, w: 10, m: { x: 77, y: 8, w: 21 } },
            { src: "obj-nuki-4", x: 82, y: 36, w: 9, m: { x: 80, y: 40, w: 18 } },
            { src: "obj-hue-go", x: 67, y: 58, w: 13, m: { x: 76, y: 68, w: 24 } },
            { src: "obj-sonos-era-100", x: 88, y: 66, w: 8, m: { w: 0 } },
          ],
        })}
        <div class="chapter-foot">
          <p class="show-caption">${esc(glass.home.caption)}</p>
          <div class="show-cta">${showActions(glass, "home-home-glass")}
          </div>
        </div>
      </article>

      <article class="show chapter theme-dark" id="unfold-rush" data-steps="3" data-state="0" style="${accentVars(rush)}">
        ${chapterHead(rush, `On the App Store · ${platformsLine(rush)}`)}
        ${stage(root, {
          ar: 1.9, mar: 1.15, cls: "steps",
          items: [
            { src: SH("rush-duo-memorize"), cls: "s0", alt: "Unfold Rush on the closed iPhone Duo: ten objects to memorize before the countdown ends", x: 38, y: 16, w: 24, m: { x: 27, y: 12, w: 46 } },
            { src: SH("rush-duo-unfold"), cls: "s1", alt: "The unfolded iPhone Duo reveals an illustrated room and the timer starts", x: 24, y: 10, w: 52, m: { x: 4, y: 8, w: 92 } },
            { src: SH("rush-duo-find"), cls: "s2", alt: "Unfold Rush on the unfolded iPhone Duo: found objects are ticked in the room and in the tray", x: 22, y: 11, w: 56, m: { x: 2, y: 10, w: 96 } },
          ],
          loupes: [{ of: 2, cls: "s2", fx: 0.62, fy: 0.875, k: 2.1, d: 19, dx: 15, dy: 2 }],
        })}
        <div class="chapter-foot">
          <ol class="beats three">
            ${rush.home.beats.map((b, i) => `<li class="b${i}"><strong>${esc(b.title)}.</strong> ${esc(b.text)}</li>`).join("\n            ")}
          </ol>
          <div class="show-cta">${showActions(rush, "home-unfold-rush")}
          </div>
        </div>
      </article>

      <article class="show chapter theme-dark" id="machalo" style="${accentVars(halo)}">
        ${chapterHead(halo, `Coming soon · ${platformsLine(halo)}`)}
        ${stage(root, {
          ar: 1.78, mar: 1,
          items: [
            { src: "media/machalo-tex-slate.jpg", frame: "desk", alt: "", x: 8, y: 3, w: 84, m: { x: 0, y: 4, w: 100 } },
            { src: SH("halo-widgets"), alt: "Nine MacHalo Liquid Glass widgets: system, thermal, network, battery, storage, processes, audio, quick controls and AI memory", x: 48, y: 13, w: 41, m: { x: 40, y: 9, w: 58 } },
            { src: SH("halo-overview"), alt: "The MacHalo menu bar cockpit: CPU, GPU and memory gauges, thermal state and battery", x: 11, y: 16, w: 19, z: 2, m: { x: 3, y: 32, w: 36 } },
            { src: SH("halo-sensors"), alt: "The MacHalo sensors panel: power history, SSD health and charger wattage", x: 28, y: 30, w: 19, z: 3, m: { x: 36, y: 42, w: 36 } },
          ],
          loupes: [{ of: 2, fx: 0.5, fy: 0.25, k: 1.9, d: 17, dx: -9, dy: -6 }],
        })}
        <div class="chapter-foot">
          <p class="show-caption">${esc(halo.home.caption)}</p>
          <div class="show-cta">${showActions(halo, "home-machalo")}
          </div>
        </div>
      </article>
  </section>

  <section class="show show-folio pinwrap" id="folio-player-plus" data-fold="folio" style="${accentVars(folio)}" aria-labelledby="h-folio">
    <div class="pin">
      <div class="wrap wide">
        <div class="show-head">
          <img class="show-icon" src="assets/${folio.icon}" alt=""${wh(folio.icon)}>
          <div>
            <p class="kicker">On the App Store · iPhone and iPad</p>
            <h2 class="h2" id="h-folio">${esc(folio.name)}</h2>
            <p class="lead">${esc(folio.home.lead)}</p>
          </div>
        </div>
      </div>
      <div class="show-stage">
        <button class="duo" type="button" aria-pressed="false" aria-label="Unfold the iPhone Duo to see the film">
          <img class="s0" src="assets/media/duo-folio-closed.avif" alt="Folio Player Plus library on the cover display of a closed iPhone Duo"${wh("media/duo-folio-closed.avif")} loading="lazy">
          <img class="s1" src="assets/media/duo-folio-open.avif" alt="A film playing on the whole inner display of an unfolded iPhone Duo"${wh("media/duo-folio-open.avif")} loading="lazy">
        </button>
      </div>
      <div class="wrap wide show-foot">
        <ol class="beats">
          ${folio.home.beats.map((b, i) => `<li class="b${i}"><strong>${esc(b.title)}.</strong> ${esc(b.text)}</li>`).join("\n          ")}
        </ol>
        <div class="show-cta">${showActions(folio, "home-folio")}
        </div>
      </div>
    </div>
  </section>

  <section class="chapters" aria-label="Pilot">
      <article class="show chapter theme-dark" id="pilot" style="${accentVars(pilot)}">
        ${chapterHead(pilot, `Coming soon · ${platformsLine(pilot)}`)}
        ${stage(root, {
          ar: 1.9, mar: 0.95,
          items: [
            { src: SH("pilot-chat"), frame: "phone", alt: "A live Antigravity conversation in Pilot, with an inline tool approval", x: 19, y: 14, w: 19, m: { x: -8, y: 14, w: 36 } },
            { src: SH("pilot-chats"), frame: "phone", alt: "Chats inbox in Pilot with a pending Antigravity approval", x: 39.5, y: 4, w: 21, z: 2, m: { x: 27, y: 3, w: 46 } },
            { src: SH("pilot-diff"), frame: "phone", alt: "The Git diff viewer in Pilot", x: 62, y: 14, w: 19, m: { x: 72, y: 14, w: 36 } },
          ],
          loupes: [{ of: 1, fx: 0.5, fy: 0.415, k: 1.75, d: 20, dx: 0, dy: 0, m: 1 }],
        })}
        <div class="chapter-foot">
          <p class="show-caption">${esc(pilot.home.caption)}</p>
          <div class="show-cta">${showActions(pilot, "home-pilot")}
          </div>
        </div>
      </article>
  </section>

  <section class="section tight" id="more">
    <div class="wrap wide">
      <div class="section-head reveal">
        <h2 class="h2">Also on the App Store.</h2>
        <p class="lead muted">A phone with a voice, and two apps for Apple Vision Pro.</p>
      </div>
      <div class="cards">
        <article class="card wide theme-${hello.theme} reveal" id="hello-duo" style="${accentVars(hello)}">
          <div class="card-text">
            <img class="card-icon" src="assets/${hello.icon}" alt=""${wh(hello.icon)}>
            <p class="badge">Free · iPhone</p>
            <h3 class="h2">${esc(hello.name)}</h3>
            <p class="lead">${esc(hello.home.lead)}</p>
            <div class="cast-pick" role="group" aria-label="Hear what each character says when you unfold">
              ${hello.cast.map((c, i) => `<button type="button" aria-pressed="${i === 0}" data-name="${esc(c.name)}" data-line="${esc(c.lines[0])}" style="--c:${c.color}" aria-label="${esc(c.name)}"><img src="assets/${c.img}" alt="" width="44" height="44" loading="lazy"></button>`).join("")}
            </div>
            <p class="cast-say" aria-live="polite"><strong>“${esc(hello.cast[0].lines[0])}”</strong> <span>${esc(hello.cast[0].name)}</span></p>
            <div class="btns">
              <a class="btn" href="${esc(storeLink(hello, "home-hello-duo"))}">${icon.apple} Download on the App Store</a>
              <a class="link" href="apps/${hello.slug}/">Learn more<span class="visually-hidden"> about ${esc(hello.name)}</span></a>
            </div>
          </div>
          <div class="card-still">
            ${stage(root, {
              ar: 1.5, mar: 1.5,
              items: [
                { src: SH("hello-cover-british"), frame: "cover", alt: "The very British iPhone on the cover display: “Shall I take my post, sir?”", x: 5, y: 16, w: 28 },
                { src: SH("hello-cover-grumpy"), frame: "cover", alt: "The grumpy iPhone on the cover display: “Do not disturb. Seriously.”", x: 36, y: 6, w: 28, z: 2 },
                { src: SH("hello-cover-bossy"), frame: "cover", alt: "The bossy iPhone on the cover display: “Ready when you are. Hurry.”", x: 67, y: 16, w: 28 },
              ],
            })}
          </div>
        </article>
${["spatial-posts", "social-spatial-3d"].map((slug, i) => { const a = bySlug[slug]; return `
        <article class="card theme-${a.theme} reveal" id="${a.slug}" style="${accentVars(a)};--d:${i * 0.08}s">
          <div class="card-text">
            <img class="card-icon" src="assets/${a.icon}" alt=""${wh(a.icon)}>
            <p class="badge">${esc(priceLabel(a))} · ${esc(a.platforms.join(" · "))}</p>
            <h3 class="h2">${esc(a.name)}</h3>
            <p class="lead">${esc(a.tagline)}</p>
            <div class="btns">
              <a class="btn" href="${esc(storeLink(a, `home-${a.slug}`))}">${icon.apple} Get it on the App Store</a>
              <a class="link" href="apps/${a.slug}/">Learn more<span class="visually-hidden"> about ${esc(a.name)}</span></a>
            </div>
          </div>
          <div class="card-media">${cardMedia[slug](root)}</div>
        </article>`; }).join("")}
      </div>
    </div>
  </section>

  <section class="section tight" id="projects">
    <div class="wrap wide">
      <div class="section-head reveal">
        <h2 class="h2">Open-source project.</h2>
        <p class="lead muted">Read the code, build your own.</p>
      </div>
      <div class="cards">
${projects.map((a) => `
        <article class="card wide theme-${a.theme} reveal" id="${a.slug}" style="${accentVars(a)}">
          <div class="card-text">
            <img class="card-icon" src="assets/${a.icon}" alt=""${wh(a.icon)}>
            <p class="badge">Free · Open source · ${esc(a.license)}</p>
            <h3 class="h2">${esc(a.name)}</h3>
            <p class="lead">${esc(a.intro)}</p>
            <div class="btns">
              <a class="btn" href="${esc(a.repoUrl)}">${icon.github} View on GitHub</a>
              <a class="link" href="apps/${a.slug}/">Learn more<span class="visually-hidden"> about ${esc(a.name)}</span></a>
            </div>
          </div>
          <div class="card-film">
            <img src="assets/media/remote-loop.webp" alt="An iPhone mirrored in a window with ${esc(a.name)}"${wh("media/remote-loop.webp")} loading="lazy">
          </div>
        </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="section tight" id="apps">
    <div class="wrap wide">
      <div class="section-head reveal">
        <h2 class="h2">Every app, by device.</h2>
        <p class="lead muted">Pick a device to see what runs on it.</p>
      </div>
      <div class="chips reveal" role="group" aria-label="Filter by device">
        <button class="chip" data-platform="all" aria-pressed="true">All<span class="chip-count">${apps.length}</span></button>
        ${ALL_PLATFORMS.map((p) => `<button class="chip" data-platform="${esc(p)}" aria-pressed="false">${esc(p)}<span class="chip-count">${counts[p]}</span></button>`).join("\n        ")}
      </div>
      <ul class="index">
${[...FEATURED, ...ALSO, ...soon.map((a) => a.slug), ...projects.map((a) => a.slug)].map((slug) => { const a = bySlug[slug]; return `
        <li class="index-row" data-platforms="${esc(a.platforms.join("|"))}">
          <a class="index-main" href="apps/${a.slug}/">
            <img src="assets/${a.icon}" alt=""${wh(a.icon)} loading="lazy">
            <span><strong>${esc(a.name)}</strong><span class="muted">${esc(a.tagline)}</span></span>
          </a>
          <span class="index-platforms muted">${esc(a.platforms.join(" · "))}</span>
          ${a.status === "live" ? `<a class="btn small" href="${esc(storeLink(a, `home-index-${a.slug}`))}" aria-label="Get ${esc(a.name)} on the App Store">${a.store.price === "0" ? "Get" : `$${a.store.price}`}</a>` : a.status === "open" ? `<a class="btn small ghost" href="${esc(a.repoUrl)}" aria-label="${esc(a.name)} on GitHub">GitHub</a>` : `<span class="btn small disabled">Soon</span>`}
        </li>`; }).join("")}
      </ul>
    </div>
  </section>
</main>
${footer(root)}`;
};

/* ---------- app page ---------- */
const appPage = (a) => {
  const root = "../../";
  const A = (p) => `${root}assets/${p}`;
  const others = apps.filter((o) => o.slug !== a.slug);
  const sections = [
    ["overview", "Overview"],
    ["features", "Features"],
    a.facts && ["facts", "At a glance"],
    a.story && ["devices", a.storyLabel || "Devices"],
    a.cast && ["cast", "Characters"],
    (a.gallery || a.film) && ["gallery", a.film ? "Film" : "Gallery"],
    a.faq && ["faq", "FAQ"],
  ].filter(Boolean);

  const heroMedia = (() => {
    const h = a.hero;
    if (h.type === "none") return "";
    if (h.type === "stage") return `<div class="wrap hero-stage">${stage(root, { ...h.stage, eager: true })}</div>`;
    if (h.type === "layers")
      return `<div class="expand-inner"><div class="layers-stage" data-tilt-zone>${layersMarkup(root, a)}</div></div>`;
    if (h.type === "video")
      return `<div class="expand-inner${a.theme === "light" ? " contain" : ""}">
          <video data-loop muted playsinline loop preload="metadata" poster="${A(h.poster)}" aria-label="${esc(a.name)} preview"><source src="${A(h.src)}" type="video/mp4"></video>
          <button class="media-toggle" aria-label="Pause video"></button>
        </div>`;
    return `<div class="expand-inner"><img src="${A(h.src)}" alt="${esc(a.name)}: ${esc(a.tagline)}"${wh(h.src)}></div>`;
  })();

  const canonicalUrl = `${site.url}apps/${a.slug}/`;
  const preview = a.hero.poster || a.tileImage || a.gallery?.[0]?.src || a.icon;
  const ogImage = dim(`og/${a.slug}.jpg`) ? `assets/og/${a.slug}.jpg` : `assets/${preview}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: a.name,
    description: a.seo?.description || a.intro,
    url: canonicalUrl,
    image: site.url + ogImage,
    applicationCategory: a.store?.category || a.seo?.applicationCategory,
    operatingSystem: a.platforms.map((p) => ({ iPhone: "iOS", iPad: "iPadOS", Mac: "macOS", "Apple TV": "tvOS", "Apple Vision Pro": "visionOS" })[p]).join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
    ...(a.storeUrl && { downloadUrl: a.storeUrl }),
    ...(a.status === "live" && a.store && { offers: { "@type": "Offer", price: a.store.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: a.storeUrl } }),
    ...(a.repoUrl && { sameAs: a.repoUrl, license: "https://www.apache.org/licenses/LICENSE-2.0" }),
  };

  return `${head({
    title: a.seo?.title || `${a.fullName || a.name} — ${a.tagline}`,
    description: a.seo?.description || a.intro,
    root,
    accent: a.accent,
    canonical: canonicalUrl,
    image: ogImage,
    imageAlt: `${a.name} app preview`,
    jsonLd,
  })}
<body class="theme-${a.theme}${a.compact ? " compact" : ""}" style="${accentVars(a)}">
${gnav(root, a.slug, a.theme === "dark")}
<div class="lnav">
  <div class="wrap">
    <a class="lnav-title" href="#overview"><img src="${A(a.icon)}" alt="">${esc(a.name)}</a>
    <div class="lnav-right">
      <nav class="lnav-links" aria-label="${esc(a.name)}">${sections.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("")}</nav>
      ${shortButton(a)}
    </div>
  </div>
</div>
<main>
  ${a.topFilm ? `
  <section class="top-film" aria-label="${esc(a.topFilm.label)}">
    <div class="top-film-inner">
      <video data-loop data-soundfilm muted playsinline loop autoplay preload="auto" poster="${A(a.topFilm.poster)}"><source src="${A(a.topFilm.src)}" type="video/mp4"></video>
      <button class="sound-btn" aria-pressed="false">${icon.sound} <span>Sound on</span></button>
    </div>
  </section>` : ""}
  <section class="app-hero" id="overview" data-tilt-zone>
    <div class="wrap">
      <img class="app-icon" src="${A(a.icon)}" alt="${esc(a.name)} icon"${wh(a.icon)} data-tilt="16">
      <p class="kicker fade-up" style="--d:.1s">${esc(a.kicker || a.fullName || a.name)}</p>
      <h1 class="display">${a.headline.split("\n").map((l, i) => `<span class="hero-line"><span style="--d:${0.15 + i * 0.12}s">${esc(l)}</span></span>`).join("")}</h1>
      <p class="lead fade-up" style="--d:.45s">${esc(a.intro)}</p>
      <div class="btns fade-up" style="--d:.55s">
        ${storeButton(a)}
        ${a.film ? `<button class="link no-arrow" style="background:none;border:0;cursor:pointer" data-film="${A(a.film.src)}">${esc(a.film.label)} ▸</button>` : ""}
      </div>
      <ul class="platform-list muted fade-up" style="--d:.6s">${a.platforms.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>
    ${heroMedia ? (a.hero.type === "stage" ? heroMedia : `<div class="expand" data-scrub="expand">
      ${heroMedia}
    </div>`) : ""}
  </section>

  ${a.cast ? `
  <section class="section tight" id="cast">
    <div class="wrap">
      <div class="section-head reveal">
        <h2 class="h2">${esc(a.castTitle || "The characters.")}</h2>
        ${a.castLead ? `<p class="lead muted">${esc(a.castLead)}</p>` : ""}
      </div>
      <div class="cast">
        ${a.cast.map((c, i) => `
        <article class="cast-card reveal" style="--c:${c.color};--d:${(i % 7) * 0.05}s">
          <img src="${A(c.img)}" alt="${esc(c.name)}" loading="lazy" width="200" height="200">
          <h3>${esc(c.name)}</h3>
          <ul>${c.lines.map((l, j) => `<li><span>${["Unfold", "Fold", "Unlock"][j] || ""}</span>“${esc(l)}”</li>`).join("")}</ul>
        </article>`).join("")}
      </div>
    </div>
  </section>` : ""}

  ${a.statement ? `
  <section class="section">
    <div class="wrap">
      <p class="statement">${esc(a.statement)}</p>
    </div>
  </section>` : ""}

  ${a.quotes ? `
  <section class="section tight">
    <div class="wrap quotes-wrap">
      <div class="quotes" aria-live="polite">
        ${a.quotes.map((q) => `<figure class="quote"><blockquote>“${esc(q.text)}”</blockquote><figcaption>${esc(q.who)}</figcaption></figure>`).join("")}
      </div>
      <div class="dots" role="group" aria-label="Choose a line">${a.quotes.map((q, i) => `<button aria-label="Line ${i + 1}"></button>`).join("")}</div>
    </div>
  </section>` : ""}

  <section class="section" id="features">
    <div class="wrap">
      <div class="section-head reveal">
        <p class="kicker">Features</p>
        <h2 class="h2">${esc(a.tagline)}</h2>
      </div>
      ${a.features.some((f) => f.shot) ? `<div class="closeups">
        ${a.features.filter((f) => f.shot).map((f) => `
        <article class="closeup reveal">
          <div class="closeup-text">
            <h3 class="h3">${esc(f.title)}</h3>
            <p class="muted">${esc(f.text)}</p>
          </div>
          ${shot(root, f.shot)}
        </article>`).join("")}
      </div>` : ""}
      ${a.features.some((f) => !f.shot) ? `<div class="features">
        ${a.features.filter((f) => !f.shot).map((f) => `
        <article class="feature reveal${f.img ? " has-img" : ""}">
          ${f.img ? `<img src="${A(f.img)}" alt=""${wh(f.img)} loading="lazy">` : ""}
          <h3 class="h3">${esc(f.title)}</h3>
          <p class="muted">${esc(f.text)}</p>
        </article>`).join("")}
      </div>` : ""}
    </div>
  </section>

  ${a.facts ? `
  <section class="section tight" id="facts">
    <div class="wrap">
      <div class="section-head reveal">
        <p class="kicker">At a glance</p>
        <h2 class="h2">${esc(a.factsTitle)}</h2>
      </div>
      <dl class="facts reveal">
        ${a.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}
      </dl>
      <div class="btns" style="justify-content:center;margin-top:32px">${storeButton(a)}</div>
    </div>
  </section>` : ""}

  ${a.story ? `
  <section class="section" id="devices" aria-label="${esc(a.storyLabel || "Devices")}">
${a.storyLabel ? `    <div class="wrap section-head"><h2 class="h2">${esc(a.storyLabel)}</h2></div>
` : ""}    <div class="wrap story">
      <div class="story-steps">
${a.story.map((s, i) => `
        <div class="story-step${i === 0 ? " active" : ""}">
${s.kicker ? `          <p class="kicker">${esc(s.kicker)}</p>
` : ""}          <h3 class="h2">${esc(s.title)}</h3>
          <p class="lead muted">${esc(s.text)}</p>
          <img class="story-inline" src="${A(s.image)}" alt="${esc(s.alt || `${a.name}: ${s.title}`)}"${wh(s.image)} loading="lazy">
        </div>`).join("")}
      </div>
      <div class="story-media" aria-hidden="true">
        ${a.story.map((s, i) => `<img src="${A(s.image)}" alt=""${wh(s.image)} loading="lazy"${i === 0 ? ' class="active"' : ""}>`).join("")}
      </div>
    </div>
  </section>` : ""}

  ${a.gallery || a.film ? `
  <section class="section" id="gallery">
    ${a.film ? `
    <div class="wrap reveal scale">
      <button class="film-card" data-film="${A(a.film.src)}" aria-label="${esc(a.film.label)}">
        <img src="${A(a.film.poster)}" alt="${esc(a.name)} film poster"${wh(a.film.poster)} loading="lazy">
        <span class="film-play">${icon.play}${esc(a.film.label)}</span>
      </button>
    </div>` : ""}
    ${a.gallery ? `
    <div class="gallery reveal" style="margin-top:${a.film ? "clamp(40px,6vw,80px)" : "0"}">
      <div class="gallery-track">
        ${a.gallery.map((g) => `<figure class="gallery-item"><img src="${A(g.src)}" alt="${esc(g.alt)}"${wh(g.src)} loading="lazy"><figcaption class="muted">${esc(g.alt)}</figcaption></figure>`).join("")}
      </div>
      ${a.gallery.length > 1 ? `<div class="wrap gallery-nav"><button class="round-btn prev" aria-label="Previous">${icon.left}</button><button class="round-btn next" aria-label="Next">${icon.right}</button></div>` : ""}
    </div>` : ""}
  </section>` : ""}

  ${a.faq ? `
  <section class="section" id="faq">
    <div class="wrap">
      <div class="section-head reveal"><h2 class="h2">Questions.</h2></div>
      <div class="faq">
        ${a.faq.map((f) => `<details class="reveal"><summary>${esc(f.q)}</summary><div class="answer"><p class="muted">${esc(f.a)}</p></div></details>`).join("")}
      </div>
    </div>
  </section>` : ""}

  <section class="section cta">
    <div class="wrap reveal">
      <img src="${A(a.icon)}" alt="">
      <h2 class="h2">${esc(a.name)}</h2>
      <p class="lead muted" style="margin:0 auto">${esc(a.tagline)}</p>
      <div class="btns">
        ${storeButton(a)}
        ${a.links?.support ? `<a class="link" href="${esc(a.links.support)}">Support</a>` : ""}
        ${a.links?.privacy ? `<a class="link" href="${esc(a.links.privacy)}">Privacy</a>` : ""}
        ${a.links?.terms ? `<a class="link" href="${esc(a.links.terms)}">Terms</a>` : ""}
      </div>
    </div>
  </section>

  <section class="section tight">
    <div class="wrap">
      <h2 class="h3" style="margin-bottom:24px">More from ${esc(site.name)}</h2>
      <div class="more-apps">
        ${others.map((o) => `<a class="more-app" href="${root}apps/${o.slug}/"><img src="${A(o.icon)}" alt="">${esc(o.name)}</a>`).join("")}
      </div>
    </div>
  </section>
</main>
${a.film ? `
<dialog class="film-dialog" aria-label="${esc(a.film.label)}">
  <button class="dialog-close" aria-label="Close">×</button>
  <video controls playsinline preload="none"></video>
</dialog>` : ""}
${footer(root, a)}`;
};

/* ---------- product pages, on the model of the MacHalo page ---------- */
const head0 = (o) => head(o);
const productPage = (a) => {
  const p = pages[a.slug], root = "../../", A = (x) => `${root}assets/${x}`;
  const others = apps.filter((o) => o.slug !== a.slug);
  const [cA, g1, g2, g3] = p.colors;
  const lines = (ls, grad) => ls.map((l, i) => `<span${grad && i === ls.length - 1 ? ' class="pp-grad"' : ""}>${esc(l)}</span>`).join("");
  const faq = a.faq || [];
  const sections = [...p.bands.filter((b) => b.nav).map((b) => [b.id, b.nav]), ["facts", "At a glance"], ...(faq.length ? [["faq", "Questions"]] : [])];

  const cta = (cls = "") => {
    if (a.status === "live") return `<a class="pp-btn ${cls}" href="${esc(storeLink(a, `page-${a.slug}`))}">${icon.apple} Download on the App Store</a>`;
    if (a.status === "open") return `<a class="pp-btn ${cls}" href="${esc(a.repoUrl)}">${icon.github} View on GitHub</a>`;
    return `<span class="pp-btn off ${cls}">Coming soon to the App Store</span>`;
  };

  const tiles = (ts) => `<div class="pp-tiles">
        ${ts.map((t) => `<article class="pp-glass pp-tile">
          <p class="pp-tile-label">${esc(t.label)}</p>
          <p class="pp-tile-value">${esc(t.value)}</p>${t.sub ? `
          <p class="pp-tile-sub">${esc(t.sub)}</p>` : ""}
        </article>`).join("\n        ")}
      </div>`;
  const chips = (cs) => `<ul class="pp-chips">${cs.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
  const steps = (ss) => `<ol class="pp-steps">${ss.map((t) => `<li>${esc(t)}</li>`).join("")}</ol>`;
  const still = (b) => (b.shot ? shot(root, b.shot) : b.stage ? stage(root, b.stage) : "");
  const wall = (w) => {
    const rows = w.from === "cast"
      ? [a.cast.slice(0, 5), a.cast.slice(5, 9), a.cast.slice(9)].map((r) => r.map((c, i) => ({ img: c.img, title: c.name, sub: `“${c.lines[i % 3]}”`, c: c.color })))
      : w.rows;
    return `<div class="pp-wall ${w.kind}" aria-label="${w.kind === "dev" ? "Some of the devices in the library" : w.kind === "world" ? "Some of the worlds" : "The characters"}">
      ${rows.map((r) => `<div class="pp-wall-row">
        ${r.map((t) => `<figure class="pp-glass pp-wtile"${t.c ? ` style="--c:${t.c}"` : ""}><img src="${A(t.img)}" alt=""${wh(t.img)} loading="lazy"><figcaption><b>${esc(t.title)}</b>${t.sub ? `<span>${esc(t.sub)}</span>` : ""}</figcaption></figure>`).join("\n        ")}
      </div>`).join("\n      ")}
    </div>`;
  };
  const quotes = () => `<div class="pp-quotes">
        ${a.cast.map((c) => `<article class="pp-glass pp-quote" style="--c:${c.color}">
          <img src="${A(c.img)}" alt="" loading="lazy" width="200" height="200">
          <h3>${esc(c.name)}</h3>
          <ul>${c.lines.map((l, j) => `<li><span>${["Unfold", "Fold", "Unlock"][j]}</span>“${esc(l)}”</li>`).join("")}</ul>
        </article>`).join("\n        ")}
      </div>`;
  // a still per state, a row of buttons to move between them, a line of text that follows
  const play = (pl) => {
    const items = pl.states.flatMap((st, i) => st.items.map((it) => ({ ...it, cls: `s${i}` })));
    const loupes = pl.states.flatMap((st, i) => (st.loupe ? [{ ...st.loupe, of: items.findIndex((it) => it.cls === `s${i}`), cls: `s${i}` }] : []));
    return `<div class="pp-play${pl.timer ? " timed" : ""}" data-play data-state="0">
        ${stage(root, { ar: pl.ar, mar: pl.mar, cls: "steps", items, loupes })}
        ${pl.timer ? `<div class="pp-timer" aria-hidden="true"><i></i></div>` : ""}
        <div class="pp-seg" role="group" aria-label="Steps">${pl.states.map((st, i) => `<button type="button" aria-pressed="${i === 0}">${pl.timer ? `<b>${i + 1}</b>` : ""}${esc(st.label)}</button>`).join("")}</div>
        <div class="pp-play-text" aria-live="polite">${pl.states.map((st, i) => `<p${i === 0 ? "" : " hidden"}>${esc(st.text)}</p>`).join("")}</div>
      </div>`;
  };
  // Hello Duo: choose a character and a moment, read what it says
  const picker = () => `<div class="pp-picker" data-picker style="--c:${a.cast[0].color}">
        <div class="pp-bubble">
          <img src="${A(a.cast[0].img)}" alt="" width="200" height="200">
          <div>
            <p class="pp-bubble-name">${esc(a.cast[0].name)}</p>
            <p class="pp-bubble-line" aria-live="polite">“${esc(a.cast[0].lines[0])}”</p>
          </div>
        </div>
        <div class="pp-seg" role="group" aria-label="Moment">${["Unfold", "Fold", "Unlock"].map((m, i) => `<button type="button" data-moment="${i}" aria-pressed="${i === 0}">${m}</button>`).join("")}</div>
        <div class="pp-cast" role="group" aria-label="Character">
          ${a.cast.map((c, i) => `<button type="button" aria-pressed="${i === 0}" aria-label="${esc(c.name)}" data-name="${esc(c.name)}" data-color="${c.color}" data-lines="${esc(JSON.stringify(c.lines))}"><img src="${A(c.img)}" alt="" loading="lazy" width="200" height="200"></button>`).join("\n          ")}
        </div>
      </div>`;
  const cols = (cs) => `<div class="pp-cols">
        ${cs.map((c, i) => `<article class="pp-col">
          ${shot(root, c.shot)}
          <p class="pp-col-n">${i + 1}</p>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.text)}</p>
        </article>`).join("\n        ")}
      </div>`;
  const surface = (b) => {
    const cls = b.tone === "light" ? "light" : b.bg ? "photo" : "field";
    const st = b.bg ? `--bg:url(${A(b.bg)})` : b.field ? `--f1:${b.field[0]};--f2:${b.field[1]}` : "";
    return [cls, st];
  };
  const head = (b, center) => `<div class="pp-head${center ? " center" : ""}">
        <p class="pp-kicker">${esc(b.kicker)}</p>
        <h2 class="pp-h2">${lines(b.title)}</h2>
        <p class="pp-lead">${esc(b.lead)}</p>
        ${!center && b.steps ? steps(b.steps) : ""}${!center && b.chips ? chips(b.chips) : ""}${!center && b.tiles ? tiles(b.tiles) : ""}
      </div>`;
  const band = (b) => {
    const [cls, st] = surface(b);
    const split = b.layout === "split";
    return `
  <section class="pp-band ${cls}" id="${b.id}"${st ? ` style="${st}"` : ""}>
    <div class="pp-wrap${split ? ` pp-split${b.flip ? " flip" : ""}` : ""}">
      ${head(b, !split)}
      ${split ? `<div class="pp-visual">${still(b)}</div>` : `${still(b) ? `<div class="pp-visual">${still(b)}</div>` : ""}
      ${b.play ? play(b.play) : ""}${b.picker ? picker() : ""}${b.cols ? cols(b.cols) : ""}${b.chips ? chips(b.chips) : ""}${b.tiles ? tiles(b.tiles) : ""}${b.quotes ? quotes() : ""}`}
    </div>
    ${b.wall ? wall(b.wall) : ""}
  </section>`;
  };

  const hb = p.heroBand, [hbCls, hbSt] = hb ? surface(hb) : [];
  const canonicalUrl = `${site.url}apps/${a.slug}/`;
  const preview = a.hero.poster || a.tileImage || a.gallery?.[0]?.src || a.icon;
  const ogImage = dim(`og/${a.slug}.jpg`) ? `assets/og/${a.slug}.jpg` : `assets/${preview}`;
  const jsonLd = [{
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: a.name,
    description: a.seo?.description || a.intro,
    url: canonicalUrl,
    image: site.url + ogImage,
    applicationCategory: a.store?.category || a.seo?.applicationCategory,
    operatingSystem: a.platforms.map((x) => ({ iPhone: "iOS", iPad: "iPadOS", Mac: "macOS", "Apple TV": "tvOS", "Apple Vision Pro": "visionOS" })[x]).join(", "),
    author: { "@type": "Person", name: site.name, url: site.url },
    ...(a.storeUrl && { downloadUrl: a.storeUrl }),
    ...(a.status === "live" && a.store && { offers: { "@type": "Offer", price: a.store.price, priceCurrency: "USD", availability: "https://schema.org/InStock", url: a.storeUrl } }),
    ...(a.repoUrl && { sameAs: a.repoUrl, license: "https://www.apache.org/licenses/LICENSE-2.0" }),
  }, ...(faq.length ? [{
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }] : [])];

  return `${head0({
    title: a.seo?.title || `${a.fullName || a.name} — ${a.tagline}`,
    description: a.seo?.description || a.intro,
    root,
    accent: "#06060b",
    canonical: canonicalUrl,
    image: ogImage,
    imageAlt: `${a.name} app preview`,
    jsonLd,
  })}
<body class="theme-dark pp" style="--accent:${cA};--accent-2:${g3};--g1:${g1};--g2:${g2};--g3:${g3}">
${gnav(root, a.slug, true)}
<div class="lnav">
  <div class="wrap">
    <a class="lnav-title" href="#overview"><img src="${A(a.icon)}" alt="">${esc(a.name)}</a>
    <div class="lnav-right">
      <nav class="lnav-links" aria-label="${esc(a.name)}">${sections.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join("")}</nav>
      ${shortButton(a)}
    </div>
  </div>
</div>
<main>
  <section class="pp-hero${p.hero === "library" ? " lib-hero" : ""}" id="overview">
    ${p.hero === "library" ? `<div class="lib-wall" data-library="${A("media/lib/")}" aria-hidden="true"></div>` : ""}
    <div class="pp-wrap${p.hero === "library" ? " lib-copy" : ""}">
      <img class="pp-icon" src="${A(a.icon)}" alt="${esc(a.name)} icon"${wh(a.icon)}>
      <p class="pp-badge">${esc(p.badge)}</p>
      <h1 class="pp-display">${lines(p.title, true)}</h1>
      <p class="pp-intro">${esc(p.lead)}</p>
      <div class="pp-ctas">
        ${cta()}
        <a class="pp-btn glass" href="#facts">${esc(p.price)}</a>
        ${p.film ? `<button class="pp-btn glass" data-film="${A(p.film.src)}">${esc(p.film.label)}</button>` : a.links?.support ? `<a class="pp-btn glass" href="${esc(a.links.support)}">Support</a>` : ""}
      </div>
      <ul class="pp-specs">${p.specs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
    </div>
    ${p.libraryNote ? `<p class="lib-note">${esc(p.libraryNote)}</p>` : ""}
  </section>
${hb ? `
  <section class="pp-band pp-heroband ${hbCls}"${hbSt ? ` style="${hbSt}"` : ""} aria-label="${esc(a.name)} at a glance">
    <div class="pp-wrap">
      <ul class="pp-glass pp-stat">${hb.stat.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      ${hb.stage ? stage(root, { ...hb.stage, eager: true }) : ""}
    </div>
    ${hb.wall ? wall(hb.wall) : ""}
  </section>` : ""}
${p.bands.map(band).join("\n")}

  <section class="pp-sec" id="facts">
    <div class="pp-wrap">
      <div class="pp-head center">
        <p class="pp-kicker">At a glance</p>
        <h2 class="pp-h2">${esc(a.factsTitle)}</h2>
      </div>
      <dl class="pp-facts">${a.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join("")}</dl>
      <div class="pp-ctas">${cta()}</div>
    </div>
  </section>

  ${faq.length ? `<section class="pp-sec" id="faq">
    <div class="pp-wrap">
      <div class="pp-head">
        <p class="pp-kicker">Questions</p>
        <h2 class="pp-h2">${lines(["Questions."])}</h2>
      </div>
      <div class="faq">
        ${faq.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><div class="answer"><p class="muted">${esc(f.a)}</p></div></details>`).join("\n        ")}
      </div>
    </div>
  </section>` : ""}

  <section class="section cta">
    <div class="wrap">
      <img src="${A(a.icon)}" alt="">
      <h2 class="h2">${esc(a.name)}</h2>
      <p class="lead muted" style="margin:0 auto">${esc(a.tagline)}</p>
      <div class="btns">
        ${cta()}
        ${a.links?.support ? `<a class="link" href="${esc(a.links.support)}">Support</a>` : ""}
        ${a.links?.privacy ? `<a class="link" href="${esc(a.links.privacy)}">Privacy</a>` : ""}
        ${a.links?.terms ? `<a class="link" href="${esc(a.links.terms)}">Terms</a>` : ""}
      </div>
    </div>
  </section>

  <section class="section tight">
    <div class="wrap">
      <h2 class="h3" style="margin-bottom:24px">More from ${esc(site.name)}</h2>
      <div class="more-apps">
        ${others.map((o) => `<a class="more-app" href="${root}apps/${o.slug}/"><img src="${A(o.icon)}" alt="">${esc(o.name)}</a>`).join("")}
      </div>
    </div>
  </section>
</main>
${p.film ? `
<dialog class="film-dialog" aria-label="${esc(p.film.label)}">
  <button class="dialog-close" aria-label="Close">×</button>
  <video controls playsinline preload="none"></video>
</dialog>` : ""}
${p.hero === "library" ? `<script src="${root}assets/library.js" defer></script>` : ""}${footer(root, { ...a, theme: "dark" })}`;
};

/* ---------- 404 ---------- */
const notFound = () => `${head({ title: `Page not found — ${site.name}`, description: site.description, root: "/", robots: "noindex,follow" })}
<body class="theme-light">
${gnav("/", null, false)}
<main class="section" style="text-align:center;min-height:60vh">
  <div class="wrap">
    <h1 class="display">Lost?</h1>
    <p class="lead muted" style="margin:24px auto">This page doesn't exist. The apps are this way.</p>
    <div class="btns" style="justify-content:center"><a class="btn" href="/">See all apps</a></div>
  </div>
</main>
${footer("/")}`;

/* ---------- write ---------- */
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f7cff"/><stop offset=".5" stop-color="#f5b24a"/><stop offset="1" stop-color="#e8516f"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#g)"/></svg>`;

writeFileSync("index.html", home());
writeFileSync("404.html", notFound());
writeFileSync("assets/favicon.svg", favicon);
writeFileSync(".nojekyll", "");
for (const a of apps) {
  mkdirSync(`apps/${a.slug}`, { recursive: true });
  if (!a.customPage) {
    writeFileSync(`apps/${a.slug}/index.html`, pages[a.slug] ? productPage(a) : appPage(a));
  } else {
    // hand-written page: only its navigation list is kept in step with the rest of the site
    const file = `apps/${a.slug}/index.html`;
    const html = readFileSync(file, "utf8");
    const next = html.replace(/<ul id="gnav-list">[\s\S]*?<\/ul>/, navList("../../", a.slug));
    if (next !== html) writeFileSync(file, next);
  }
}

// Generate SEO sitemap.xml & robots.txt for www.charlesmillet.com
const sitemapUrls = [
  site.url,
  ...apps.map((a) => `${site.url}apps/${a.slug}/`),
  `${site.url}apps/machalo/support.html`,
  `${site.url}apps/machalo/privacy.html`,
  `${site.url}apps/machalo/terms.html`,
  `${site.url}apps/pilot/support.html`,
  `${site.url}apps/pilot/privacy.html`,
  `${site.url}apps/pilot/terms.html`,
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map((url) => `  <url><loc>${esc(url)}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync("sitemap.xml", sitemap);
writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);

console.log(`Built index.html, 404.html, sitemap.xml, robots.txt and ${apps.length} app pages.`);
