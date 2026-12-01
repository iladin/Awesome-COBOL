(() => {
  "use strict";
  const DATA = window.AWESOME_COBOL || { categories: [] };
  const $ = (s, el = document) => el.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const all = [];
  DATA.categories.forEach((c, ci) => c.items.forEach((it, ii) => all.push({ ...it, c, order: ci * 1000 + ii })));
  const total = all.length;

  /* ---------- Theme ---------- */
  $("#theme").addEventListener("click", () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------- Hero typewriter ---------- */
  const pad = (n, w) => String(n).padStart(w, "0");
  const program = [
    ["p", "$ cat awesome.cbl\n"],
    ["k", "       IDENTIFICATION DIVISION.\n"],
    ["", "       PROGRAM-ID. AWESOME.\n"],
    ["k", "       DATA DIVISION.\n"],
    ["", "       WORKING-STORAGE SECTION.\n"],
    ["", `       01 WS-LINKS  PIC 9(3) VALUE ${pad(total, 3)}.\n`],
    ["", `       01 WS-TOPICS PIC 9(2) VALUE ${pad(DATA.categories.length, 2)}.\n`],
    ["k", "       PROCEDURE DIVISION.\n"],
    ["", "           DISPLAY "], ["s", '"LINKS:  "'], ["", " WS-LINKS\n"],
    ["", "           DISPLAY "], ["s", '"TOPICS: "'], ["", " WS-TOPICS\n"],
    ["", "           STOP RUN.\n"],
    ["p", "$ cobc -x awesome.cbl && ./awesome\n"],
    ["o", `LINKS:  ${pad(total, 3)}\nTOPICS: ${pad(DATA.categories.length, 2)}\n`],
    ["p", "$ "]
  ];
  const typer = $("#typer");
  const esc = (s) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const render = (upto) => {
    let html = "", left = upto;
    for (const [cls, text] of program) {
      if (left <= 0) break;
      const part = text.slice(0, left);
      left -= part.length;
      html += cls ? `<span class="${cls}">${esc(part)}</span>` : esc(part);
    }
    typer.innerHTML = html;
  };
  const fullLen = program.reduce((n, [, t]) => n + t.length, 0);
  if (reduce) render(fullLen);
  else {
    let i = 0;
    const flat = program.map((p) => p[1]).join("");
    const tick = () => {
      // Type fast through leading spaces, pause at line ends, "compile" before output.
      let step = 1;
      while (flat[i + step - 1] === " " && flat[i + step] === " ") step++;
      i = Math.min(fullLen, i + step);
      render(i);
      if (i < fullLen) {
        const ch = flat[i - 1];
        const before = flat.slice(0, i);
        const delay = before.endsWith("./awesome\n") ? 700 : ch === "\n" ? 90 : 8 + Math.random() * 18;
        setTimeout(tick, delay);
      }
    };
    setTimeout(tick, 500);
  }

  /* ---------- Stats counters ---------- */
  $("#stat-res").dataset.count = total;
  $("#stat-cat").dataset.count = DATA.categories.length;
  const countUp = (el) => {
    const end = +el.dataset.count;
    const start = end > 1000 ? end - 60 : 0;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const f = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(start + (end - start) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  };

  /* ---------- Catalog ---------- */
  const state = { q: "", cat: "all", sort: "curated" };
  const chips = $("#chips");
  const results = $("#results");
  const countEl = $("#count");

  const chip = (id, label, n) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip"; b.dataset.id = id;
    b.setAttribute("aria-pressed", String(state.cat === id));
    b.innerHTML = `${esc(label)}<small>${n}</small>`;
    b.addEventListener("click", () => { state.cat = id; update(); });
    return b;
  };
  chips.append(chip("all", "All", total));
  DATA.categories.forEach((c) => chips.append(chip(c.id, `${c.i} ${c.t}`, c.items.length)));

  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return u; } };
  const repo = (u) => { const m = u.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/); return m ? m[1] : null; };
  const fmt = (n) => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(/\.0$/, "") + "k" : String(n);
  const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

  const highlight = (text, terms) => {
    let out = esc(text);
    if (!terms.length) return out;
    const re = new RegExp("(" + terms.map((t) => esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi");
    return out.replace(re, "<mark>$1</mark>");
  };

  const holes = (seed) => {
    let h = 0;
    for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    let s = "";
    for (let k = 0; k < 6; k++) s += `<i style="opacity:${(h >> k) & 1 ? 0.6 : 0.12}"></i>`;
    return `<span class="holes" aria-hidden="true">${s}</span>`;
  };

  const card = (it, terms) => {
    const a = document.createElement("a");
    a.className = "card";
    a.href = it.u;
    a.target = "_blank";
    a.rel = "noopener";
    const r = repo(it.u);
    const star = it.st != null ? `<span class="star" title="GitHub stars">★ ${fmt(it.st)}</span>` : "";
    const ar = it.ar ? `<span class="tag" title="This repository is archived">ARCHIVED</span>` : "";
    a.innerHTML = `${holes(it.n)}
      ${it.s ? `<span class="sub">${esc(it.s)}</span>` : ""}
      <h4>${highlight(it.n, terms)}</h4>
      <p>${highlight(it.d, terms)}</p>
      <div class="meta"><span class="host">${esc(r || host(it.u))}</span>${ar}${star}</div>`;
    a.addEventListener("pointermove", (e) => {
      const b = a.getBoundingClientRect();
      a.style.setProperty("--mx", `${e.clientX - b.left}px`);
      a.style.setProperty("--my", `${e.clientY - b.top}px`);
    });
    return a;
  };

  function update() {
    const terms = norm(state.q).split(/\s+/).filter(Boolean);
    chips.querySelectorAll(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.id === state.cat)));

    let list = all.filter((it) => state.cat === "all" || it.c.id === state.cat);
    if (terms.length) {
      list = list.filter((it) => {
        const hay = norm(`${it.n} ${it.d} ${it.s || ""} ${it.c.t} ${it.u}`);
        return terms.every((t) => hay.includes(t));
      });
    }
    if (state.sort === "stars") list.sort((a, b) => (b.st ?? -1) - (a.st ?? -1) || a.order - b.order);
    else if (state.sort === "name") list.sort((a, b) => a.n.localeCompare(b.n));
    else list.sort((a, b) => a.order - b.order);

    results.innerHTML = "";
    countEl.textContent = `${list.length} OF ${total} RECORDS`;
    if (!list.length) {
      results.innerHTML = `<div class="empty">NO RECORDS FOUND. SQLCODE +100.<small>Try a shorter search, or pick another category.</small></div>`;
      return;
    }

    const grouped = state.sort === "curated";
    if (grouped) {
      const byCat = new Map();
      list.forEach((it) => { if (!byCat.has(it.c)) byCat.set(it.c, []); byCat.get(it.c).push(it); });
      byCat.forEach((items, c) => {
        const g = document.createElement("section");
        g.className = "group";
        g.setAttribute("aria-label", c.t);
        g.innerHTML = `<div class="group-head"><span class="ico" aria-hidden="true">${c.i}</span><h3>${esc(c.t)}</h3><p>${esc(c.b)}</p></div>`;
        const grid = document.createElement("div");
        grid.className = "grid";
        items.forEach((it) => grid.append(card(it, terms)));
        g.append(grid);
        results.append(g);
      });
    } else {
      const grid = document.createElement("div");
      grid.className = "grid";
      grid.style.marginTop = "24px";
      list.forEach((it) => grid.append(card({ ...it, s: it.s ? `${it.c.t} · ${it.s}` : it.c.t }, terms)));
      results.append(grid);
    }
  }

  const q = $("#q");
  let deb;
  q.addEventListener("input", () => { clearTimeout(deb); deb = setTimeout(() => { state.q = q.value; update(); }, 80); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; update(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== q && !/input|select|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      q.focus();
      q.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    }
    if (e.key === "Escape" && document.activeElement === q) { q.value = ""; state.q = ""; update(); }
  });
  update();

  /* ---------- Reveal + counters on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      en.target.querySelectorAll("[data-count]").forEach(countUp);
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".stats, .sec-head, .anatomy-grid, .tl li").forEach((el) => { el.classList.add("reveal"); io.observe(el); });

  /* ---------- Punch card background ---------- */
  const cv = $("#cards");
  const ctx = cv.getContext("2d");
  let W, H, cols, rows, cell, grid, dpr;
  const resize = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
    cell = 22 * dpr; cols = Math.ceil(W / cell); rows = Math.ceil(H / (cell * 1.6));
    grid = new Float32Array(cols * rows);
  };
  resize();
  addEventListener("resize", resize);
  const color = () => getComputedStyle(document.documentElement).getPropertyValue("--hole").trim() || "rgba(57,255,143,.5)";
  let holeColor = color();
  new MutationObserver(() => { holeColor = color(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Columns of "punches" that light up like a card reader scanning a deck.
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = holeColor;
    const hw = cell * 0.28, hh = cell * 0.62;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const v = grid[y * cols + x];
        if (v < 0.02) continue;
        ctx.globalAlpha = v * 0.5;
        ctx.fillRect(x * cell + (cell - hw) / 2, y * cell * 1.6 + (cell * 1.6 - hh) / 2, hw, hh);
      }
    }
    ctx.globalAlpha = 1;
  };
  let scan = 0;
  const step = () => {
    for (let k = 0; k < grid.length; k++) grid[k] *= 0.965;
    // punch a few random holes in the column under the reader head
    const x = Math.floor(scan) % cols;
    for (let y = 0; y < rows; y++) if (Math.random() < 0.18) grid[y * cols + x] = 0.6 + Math.random() * 0.4;
    for (let n = 0; n < 3; n++) grid[(Math.random() * grid.length) | 0] = Math.random() * 0.7;
    scan += 0.35;
    draw();
    if (!document.hidden) requestAnimationFrame(step);
  };
  if (reduce) {
    for (let k = 0; k < grid.length; k++) if (Math.random() < 0.08) grid[k] = Math.random() * 0.6;
    draw();
  } else {
    requestAnimationFrame(step);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) requestAnimationFrame(step); });
  }
})();
