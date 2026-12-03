/* Home Glass: the app's whole device library passing behind the title.
   One picture per file (media/lib/lib-<id>.avif, names in index.json), so every tile stays sharp.
   Rows glide at a steady pace; a tile that leaves one edge comes back on the other with the next device. */
(() => {
  const wall = document.querySelector("[data-library]");
  if (!wall) return;
  const base = wall.dataset.library;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEED = 13;          // px per second, the pace of a slow pan
  const SETTLE = 2.2;        // seconds for the opening glide to slow to that pace
  let list = [], next = 0, rows = [], pitch = 0, last = 0, born = 0, raf = 0, onScreen = true;

  const take = () => { const d = list[next]; next = (next + 1) % list.length; return d; };
  const fill = (tile) => {
    const [id, name] = take(), img = tile.firstChild;
    img.classList.remove("in");
    img.src = `${base}lib-${id}.avif`;
    tile.lastChild.textContent = name;
  };
  const make = () => {
    const tile = document.createElement("div"), img = new Image(), cap = document.createElement("span");
    tile.className = "lib-tile"; img.alt = ""; img.decoding = "async";
    img.addEventListener("load", () => img.classList.add("in"));
    tile.append(img, cap); fill(tile);
    return tile;
  };

  const build = () => {
    // custom properties come back unresolved, so measure a real tile and the real row gap
    const probe = document.createElement("div"); probe.className = "lib-tile"; wall.textContent = ""; wall.append(probe);
    const size = probe.offsetWidth, gap = parseFloat(getComputedStyle(wall).rowGap) || 0;
    const W = wall.clientWidth, H = wall.clientHeight;
    if (!size || !H) return;
    pitch = size + gap;
    const nRows = Math.max(2, Math.ceil((H + gap) / pitch)), nTiles = Math.ceil(W / pitch) + 3;
    wall.textContent = ""; rows = [];
    const els = Array.from({ length: nRows }, () => { const el = document.createElement("div"); el.className = "lib-row"; wall.append(el); return el; });
    els.forEach((el, r) => {
      if (!el.offsetParent) return;   // rows the layout leaves out on narrow screens stay empty
      for (let c = 0; c < nTiles; c++) el.append(make());
      // neighbours go opposite ways, each at its own slightly different pace
      rows.push({ el, dir: r % 2 ? 1 : -1, pace: 0.82 + ((r * 5) % 4) * 0.13, x: -pitch * (1.2 + ((r * 0.37) % 1) * 0.6) });
    });
    place();
  };
  const place = () => { for (const r of rows) r.el.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`; };

  const frame = (now) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const age = (now - born) / 1000, boost = 1 + 5 * Math.pow(Math.max(0, 1 - age / SETTLE), 3);
    for (const r of rows) {
      r.x += r.dir * SPEED * r.pace * boost * dt;
      // keep one spare tile off each edge: recycle the one that has gone furthest out
      if (r.x <= -2 * pitch) { r.x += pitch; const t = r.el.firstChild; fill(t); r.el.append(t); }
      else if (r.x >= -pitch) { r.x -= pitch; const t = r.el.lastChild; fill(t); r.el.prepend(t); }
    }
    place();
    if (onScreen && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const run = () => { if (!still && !raf && rows.length) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  fetch(`${base}index.json`).then((r) => r.json()).then((items) => {
    // a fixed stride through the catalogue mixes lamps, locks, TVs and speakers instead of showing one brand at a time
    const n = items.length, step = 373;
    for (let i = 0, k = 0; i < n; i++, k = (k + step) % n) list.push(items[k]);
    build(); born = performance.now(); wall.classList.add("on"); run();
  });
  let rw = 0;
  addEventListener("resize", () => { clearTimeout(rw); rw = setTimeout(() => { if (list.length) { build(); run(); } }, 180); });
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) run(); }).observe(wall);
  document.addEventListener("visibilitychange", run);
})();
