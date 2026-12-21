/* Builds every page from content.js, then runs the scroll and photo effects. */
(function () {
  const S = window.SITE, page = document.body.dataset.page;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = (s) => esc(s).replace(/'/g, "&rsquo;").replace(/\[[^\]]+\]/g, (m) => `<mark>${m}</mark>`);
  const clamp = (n) => Math.min(1, Math.max(0, n));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!calm) document.documentElement.classList.add("motion");

  /* ---------- pieces of the page ---------- */
  const small = (f) => f.replace(".jpg", "-small.jpg");
  const pic = (i, sizes, alt = "", eager) => {
    const sw = Math.min(i.w, Math.round(i.w * 900 / Math.max(i.w, i.h)));
    const set = sw < i.w ? `srcset="images/${small(i.file)} ${sw}w, images/${i.file} ${i.w}w" sizes="${sizes}"` : "";
    return `<img src="images/${i.file}" ${set} width="${i.w}" height="${i.h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const who = (base, under) => `<div class="who" data-under="images/hero/${under}.webp"><img src="images/hero/${base}.webp" width="1400" height="1750" alt="Portrait of ${esc(S.name)}"><canvas aria-hidden="true"></canvas></div>`;
  // A video that loads only when someone presses play.
  const clip = (v) => `<figure class="clip"><div class="screen" style="aspect-ratio:${v.w}/${v.h}"><video preload="none" playsinline poster="videos/${v.name}.jpg" width="${v.w}" height="${v.h}"><source src="videos/${v.name}.mp4" type="video/mp4"></video>
    <button type="button" class="play" aria-label="Play ${esc(v.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg></button></div>
    <figcaption><strong>${t(v.title)}</strong> ${t(v.text)}</figcaption></figure>`;
  const px = (color) => `<canvas class="px" data-color="${color}" aria-hidden="true"></canvas>`;

  // Splits images into full-width rows without cropping them.
  function rows(images, target) {
    const n = images.length, best = [0], cut = [];
    for (let j = 1; j <= n; j++) {
      best[j] = Infinity;
      for (let i = j - 1, sum = 0; i >= 0; i--) {
        sum += images[i].w / images[i].h;
        const c = best[i] + Math.log(sum / target) ** 2;
        if (c < best[j]) { best[j] = c; cut[j] = i; }
      }
    }
    const out = [];
    for (let j = n; j > 0; j = cut[j]) out.unshift(images.slice(cut[j], j));
    return out.map((r) => {
      const total = r.reduce((a, i) => a + i.w / i.h, 0);
      return `<div class="row" style="grid-template-columns:${r.map((i) => `minmax(0,${(i.w / i.h).toFixed(3)}fr)`).join(" ")}">${r.map((i) =>
        `<figure>${pic(i, `${Math.ceil(i.w / i.h / total * 100)}vw`, i.text)}<figcaption>${t(i.text)}</figcaption></figure>`).join("")}</div>`;
    }).join("");
  }
  const galleries = [];
  const gallery = (images) => `<div data-gallery="${galleries.push(images) - 1}"></div>`;
  const wide = matchMedia("(min-width: 1000px)"), mid = matchMedia("(min-width: 600px)");
  const fillGalleries = () => $$("[data-gallery]").forEach((el) => {
    const im = galleries[el.dataset.gallery], ratios = im.map((i) => i.w / i.h), tall = ratios.filter((r) => r < 1.1).length > im.length / 2;
    el.innerHTML = rows(im, wide.matches ? (tall ? 3.9 : 3.2) : mid.matches ? 2.5 : 1.6);
  });

  /* ---------- header and contact ---------- */
  const cur = (p) => (page === p ? ' aria-current="page"' : "");
  const menu = `<a href="index.html#work">Work</a>|<a href="about.html"${cur("about")}>About</a>${S.resume ? `|<a href="${esc(S.resume)}">Resume</a>` : ""}`.split("|");
  $("#header").innerHTML = `<a class="name" href="index.html"${cur("home")}>${t(page === "home" ? S.role : S.name)}</a><nav aria-label="Main">${menu.join("")}<a href="#contact">Contact</a></nav>`;
  $("#contact").innerHTML = `
    <h2 class="rise">${t(S.contact.title)}</h2>
    <div class="ask"><p>${t(S.contact.text)}</p><p class="mail"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></p>${S.phone ? `<p class="mail"><a href="tel:${esc(S.phone.replace(/[^+\d]/g, ""))}">${esc(S.phone)}</a></p>` : ""}</div>
    <ul class="foot-links">${[...menu, ...S.links.filter((l) => l.url).map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`)].map((l) => `<li>${l}</li>`).join("")}</ul>
    ${who("ankur-print", "ankur")}`;

  const main = $("#main");
  const NIGHT = "#1b0817", PEACH = "#ffe9dc", GOLD = "#ffc02e", ORANGE = "#ff6a3d";

  /* ---------- home ---------- */
  if (page === "home") {
    const H = S.home, first = S.projects.filter((p) => p.featured), rest = S.projects.filter((p) => !p.featured);
    const ph = (kind, label, color, note) => `<div class="ph" style="background:${color}">${{
      "Mobile app": '<svg viewBox="0 0 240 200"><rect x="78" y="4" width="84" height="192" rx="13"/><path d="M90 30h60v54H90zM90 100h60M90 116h42M90 150h60v24H90z"/></svg>',
      "Website": '<svg viewBox="0 0 240 200"><rect x="6" y="20" width="228" height="160" rx="6"/><path d="M6 44h228M18 32h3m8 0h3m8 0h3M24 66h92v56H24zM136 70h76M136 88h76M136 106h44M24 142h52v22H24zm68 0h52v22H92zm68 0h52v22h-52z"/></svg>',
      "Dashboard": '<svg viewBox="0 0 240 200"><rect x="6" y="20" width="228" height="160" rx="6"/><path d="M56 20v160M20 42h22M20 62h22M20 82h22M72 40h64v42H72zm80 0h64v42h-64zM72 164l34-34 26 18 34-40 50 30"/></svg>'
    }[kind] || '<svg viewBox="0 0 240 200"><circle cx="120" cy="100" r="42"/><path d="M108 80l34 20-34 20z"/></svg>'}<p>${t(label)}<small>${note}</small></p></div>`;
    const side = (p) => p.images.slice(1).find((i) => i.w / i.h > .6 && i.w / i.h < 1.05) || p.images[1];
    const [a, ...b] = S.name.split(" ");
    main.innerHTML = `
      <section class="hero" data-intro>
        <h1><span>${t(a)} </span><span>${t(b.join(" "))}</span></h1>
        <p class="say">${t(H.statement)}</p>
        <p class="info">${t(H.intro)}</p>
        <a class="btn go" href="#work">See my work</a>
        ${who("ankur", "ankur-print")}
        <p class="hint">${t(H.hint)}</p>
        ${px(NIGHT)}
      </section>
      <section class="scale dark">
        <div class="pin">
          <div class="top"><h2 class="rise">${t(H.scaleTitle)}</h2><p>${t(H.scaleText)}</p></div>
          <div class="stage">${H.scale.map((s) => `
            <div class="thing${s.phone ? " phone" : ""}"><img src="images/${s.file}" alt="${esc(`${s.label}, ${s.size}`)}" decoding="async" fetchpriority="low"></div>
            <div class="dim"><i></i><span>${t(s.label)}, ${t(s.size)}</span></div>`).join("")}</div>
        </div>
      </section>
      <section class="work dark" id="work">
        <h2 class="rise">${t(H.workTitle)}</h2>
        <div class="line-wrap"><div class="line"><i></i><b></b></div>
        ${first.map((p) => `<a class="job" href="project.html?p=${p.slug}">
          <span class="main">${pic(p.images[0], "(min-width:1000px) 50vw, 100vw")}</span>
          <span class="txt"><h3 class="rise">${t(p.title)}</h3><span>${t(p.summary)}</span><span class="by">${t(p.role)}${p.year ? `, ${p.year}` : ""}</span></span>
          <span class="side">${pic(side(p), "(min-width:1000px) 17vw, 42vw")}</span></a>`).join("")}</div>
        ${px(PEACH)}
      </section>
      <section class="slots">
        <div><div class="slot-head"><h2 class="rise">${t(H.uiTitle)}</h2><p>${t(H.uiText)}</p></div>
          <div class="ui-works">${H.uiWork.map((w, i) => `<figure class="ui-work">${pic(w, "(min-width:1000px) 46vw, 94vw", w.alt)}<figcaption><strong>${t(w.title)}</strong> ${t(w.text)}${w.view ? `<button type="button" class="see" data-work="${i}">${t(w.view.label)} <span aria-hidden="true">&rarr;</span></button>` : ""}</figcaption></figure>`).join("")}</div><div class="ui">${H.ui.map((u, i) => ph(u, u, ["#c9b8f3", "#ffc6dd", "#a9e3cf"][i % 3], "Coming soon")).join("")}</div></div>
        <div><div class="slot-head"><h2 class="rise">${t(H.videoTitle)}</h2><p>${t(H.videoText)}</p></div>
          <div class="films">${H.films.map((v) => clip(v, "(min-width:900px) 46vw, 100vw")).join("")}</div>
          ${H.rows.map((r) => `<div class="vrow"><div class="reels-head"><h3>${t(r.title)}</h3><span><button type="button" class="nudge" data-dir="-1" aria-label="Earlier ${esc(r.title)}">&larr;</button><button type="button" class="nudge" data-dir="1" aria-label="More ${esc(r.title)}">&rarr;</button></span></div>
          <div class="reels" tabindex="0" role="region" aria-label="${esc(r.title)}">${r.items.map((v) => clip(v)).join("")}</div></div>`).join("")}</div>
      </section>
      <section class="more"><h2 class="rise">${t(H.moreTitle)}</h2>
        <div class="more-list">${rest.map((p) => `<a class="more-item" href="project.html?p=${p.slug}">
          <span class="pic">${pic(p.images[0], "(min-width:1100px) 33vw, (min-width:700px) 50vw, 100vw").replace("<img ", `<img style="object-position:${p.focus || "50% 50%"}" `)}</span>
          <h3>${t(p.title)}</h3><span>${t(p.summary)}</span></a>`).join("")}</div>
      </section>
      <section class="singles"><h2 class="rise">${t(H.singlesTitle)}</h2>${gallery(H.singles)}${px(ORANGE)}</section>
      <section class="lead">
        <div><h2 class="rise">${t(H.leadTitle)}</h2><div class="habits">${H.lead.map((l) => `<div><h3>${t(l.title)}</h3><p>${t(l.text)}</p></div>`).join("")}</div></div>
        <div class="offer"><h2 class="rise">${t(H.servicesTitle)}</h2><ul class="takes">${H.services.map((s) => `<li>${t(s)}</li>`).join("")}</ul></div>
        ${px(GOLD)}
      </section>`;
  }

  /* ---------- project ---------- */
  if (page === "project") {
    const i = S.projects.findIndex((p) => p.slug === new URLSearchParams(location.search).get("p"));
    if (i < 0) {
      main.innerHTML = `<section class="p-hero"><h1>This project isn't here</h1><p>The link may be out of date. <a href="index.html#work">See all the work</a></p></section>`;
    } else {
      const p = S.projects[i], n = S.projects[(i + 1) % S.projects.length], c = p.images[0], split = c.w / c.h < 1.3;
      document.title = `${p.title}, ${S.name}`;
      $('meta[name="description"]').content = p.summary;
      $('meta[name="theme-color"]').content = p.colors.bg;
      document.body.style.cssText = `--bg:${p.colors.bg};--ink:${p.colors.ink}`;
      const part = (h, x) => !x ? "" : `<section><h2 class="rise">${h}</h2><p>${t(x)}</p></section>`;
      const fact = (k, v) => !v ? "" : `<div><dt>${k}</dt><dd>${t(v)}</dd></div>`;
      const cover = `<figure class="cover">${pic(c, split ? "(min-width:900px) 45vw, 100vw" : "100vw", c.text, true)}</figure>`;
      const half = Math.ceil((p.images.length - 1) / 2) + 1;
      main.innerHTML = `
        <section class="p-hero${split ? " split" : ""}"><div><h1>${t(p.title)}</h1><p>${t(p.summary)}</p></div>${split ? cover : ""}</section>
        ${split ? "" : cover}
        <dl class="facts">${fact("Client", p.client)}${fact("Year", p.year)}${fact("My role", p.role)}</dl>
        <div class="story">${part("The brief", p.brief)}${part("What I did", p.did)}</div>
        <div class="pics">${gallery(p.images.slice(1, half))}</div>
        <div class="story">${part("The design", p.design)}${part("The result", p.result)}</div>
        <div class="pics">${gallery(p.images.slice(half))}</div>
        ${p.link ? `<p class="behance"><a href="${esc(p.link)}">See this project on Behance</a></p>` : ""}
        <div class="pre-next">${px(n.colors.bg)}</div>
        <a class="next" href="project.html?p=${n.slug}" style="background:${n.colors.bg};color:${n.colors.ink}"><span>Next project</span><strong>${t(n.title)}</strong></a>`;
    }
  }

  /* ---------- about ---------- */
  if (page === "about") {
    const A = S.about;
    main.innerHTML = `
      <section class="a-hero" data-intro><h1>${t(A.title)}</h1>${who("ankur", "ankur-print")}${px(PEACH)}</section>
      <section class="bio">${A.bio.map((b) => `<p>${t(b)}</p>`).join("")}</section>
      <section class="path dark"><h2 class="rise">${t(A.experienceTitle)}</h2>
        <div class="line-wrap"><div class="line"><i></i><b></b></div>
        ${A.experience.map((e) => `<div class="stop"><p class="yrs">${t(e.years)}</p><h3>${t(e.role)}, ${t(e.place)}</h3><p>${t(e.text)}</p></div>`).join("")}</div>
        ${px(PEACH)}</section>
      <section class="extras">
        <div><h2>${t(A.educationTitle)}</h2>${A.education.map((x) => `<p>${t(x)}</p>`).join("")}</div>
        <div><h2>${t(A.toolsTitle)}</h2>${A.tools.map((x) => `<p>${t(x)}</p>`).join("")}</div>${px(GOLD)}
      </section>`;
  }
  fillGalleries();
  [wide, mid].forEach((m) => m.addEventListener("change", fillGalleries));

  /* ---------- screens viewer: the full page, scrolled like a prototype ---------- */
  if ($(".see")) {
    const box = document.createElement("dialog");
    box.className = "viewer";
    box.innerHTML = `<div class="v-bar"><strong></strong><span>${calm ? "" : '<button type="button" class="v-play">Play</button>'}<button type="button" class="v-close">Close</button></span></div><div class="v-scroll" tabindex="0"></div>`;
    document.body.append(box);
    const scroller = $(".v-scroll", box), play = $(".v-play", box);
    let run = 0, last = 0;
    const stop = () => { cancelAnimationFrame(run); run = 0; if (play) play.textContent = "Play"; };
    const step = (now) => {
      if (last) scroller.scrollTop += (now - last) * .18;
      last = now;
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1) return stop();
      run = requestAnimationFrame(step);
    };
    if (play) play.addEventListener("click", () => {
      if (run) return stop();
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1) scroller.scrollTop = 0;
      play.textContent = "Pause"; last = 0; run = requestAnimationFrame(step);
    });
    ["wheel", "touchstart", "keydown"].forEach((e) => scroller.addEventListener(e, stop, { passive: true }));
    $(".v-close", box).addEventListener("click", () => box.close());
    box.addEventListener("close", stop);
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
    $$(".see").forEach((b) => b.addEventListener("click", () => {
      const w = S.home.uiWork[b.dataset.work];
      $("strong", box).textContent = w.title;
      const img = (i) => `<img src="images/${i.file}" width="${i.w}" height="${i.h}" alt="${esc(i.alt)}" class="${i.w < i.h && i.h / i.w < 3 ? "tall" : ""}">`;
      scroller.innerHTML = w.view.images.map((i) => i.hover
        ? `<figure class="v-proto"><button type="button" class="v-swap" aria-pressed="false" aria-label="${esc(i.alt)}: show the hover state">${img(i)}<img src="images/${i.hover}" width="${i.w}" height="${i.h}" alt=""></button>${i.note ? `<figcaption>${esc(i.note)}</figcaption>` : ""}</figure>`
        : img(i)).join("");
      $$(".v-swap", scroller).forEach((s) => s.addEventListener("click", () => s.setAttribute("aria-pressed", s.getAttribute("aria-pressed") === "true" ? "false" : "true")));
      scroller.scrollTop = 0;
      box.showModal();
      scroller.focus();
    }));
  }

  /* ---------- videos ---------- */
  $$(".clip").forEach((f) => {
    const v = $("video", f), b = $(".play", f);
    b.addEventListener("click", () => { v.controls = true; f.classList.add("on"); v.play(); v.focus(); });
    v.addEventListener("play", () => $$("video").forEach((o) => o !== v && o.pause()));
  });
  $$(".vrow").forEach((row) => {
    const r = $(".reels", row), fit = () => { $(".reels-head span", row).hidden = r.scrollWidth <= r.clientWidth + 2; };
    fit(); addEventListener("resize", fit);
  });
  $$(".nudge").forEach((b) => b.addEventListener("click", () => {
    const r = $(".reels", b.closest(".vrow")); r.scrollBy({ left: b.dataset.dir * r.clientWidth * .8, behavior: calm ? "auto" : "smooth" });
  }));

  /* ---------- photo: moving over it opens the print underneath ---------- */
  function photo(el) {
    const cv = $("canvas", el), g = cv.getContext("2d"), area = el.closest("section, footer");
    const print = new Image(); let W = 0, H = 0, dots = [], intro = 0, seeds = [], running = false, last = null, hold = null, ready = false;
    const size = () => { const r = el.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5); W = cv.width = Math.round(r.width * d); H = cv.height = Math.round(r.height * d); };
    const add = (x, y, r = 1, off = 0) => dots.push({ x, y, r: W * .105 * r * (.75 + Math.random() * .5), t: performance.now() + off });
    const start = () => { if (!running && ready) { running = true; requestAnimationFrame(frame); } };
    const disc = (x, y, r) => { if (r > 0) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
    function frame(now) {
      g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H);
      const q = intro ? (now - intro) / 1500 : 2;
      if (q < 1) {
        g.fillRect(0, 0, W, H); g.globalCompositeOperation = "destination-out"; g.beginPath();
        seeds.forEach((s) => disc(s.x * W, s.y * H, W * s.r * clamp((q - s.d) / (1 - s.d)) ** 1.7)); g.fill();
        g.globalCompositeOperation = "source-over";
      } else intro = 0;
      if (hold && now - hold.t > 70) { hold.t = now; add(hold.x + (Math.random() - .5) * W * .03, hold.y + (Math.random() - .5) * W * .03, 1.15); }
      dots = dots.filter((d) => now - d.t < 1150);
      g.beginPath();
      dots.forEach((d) => { const k = (now - d.t) / 1150; if (k > 0) disc(d.x, d.y, d.r * Math.min(1, (k / .12) ** .6) * (1 - clamp((k - .3) / .7) ** 2.4)); });
      g.fill();
      g.globalCompositeOperation = "source-in"; g.drawImage(print, 0, 0, W, H);
      if (dots.length || intro || hold) requestAnimationFrame(frame);
      else { running = false; g.clearRect(0, 0, W, H); }
    }
    const spot = (e) => { const r = el.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H }; };
    const move = (e) => {
      const p = spot(e);
      if (last) {
        const dist = Math.hypot(p.x - last.x, p.y - last.y), n = Math.min(24, Math.ceil(dist / (W * .025)));
        for (let i = 1; i <= n; i++) {
          const x = last.x + (p.x - last.x) * i / n, y = last.y + (p.y - last.y) * i / n; add(x, y);
          if (Math.random() < .35) add(x + (Math.random() - .5) * W * .24, y + (Math.random() - .5) * W * .24, .32);
        }
      } else add(p.x, p.y);
      last = p; hold = { ...p, t: hold ? hold.t : performance.now() }; start();
    };
    const stop = () => { last = hold = null; };
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerdown", move);
    ["pointerleave", "pointercancel"].forEach((n) => area.addEventListener(n, stop));
    area.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && stop());
    addEventListener("blur", stop);
    // One slow pass across the face, so touch users see that something is there.
    const pass = () => { for (let i = 0; i < 70; i++) { const k = i / 69; add(W * (.3 + .42 * k), H * (.23 + .13 * Math.sin(k * 8)), 1.1, i * 22); } start(); };
    new ResizeObserver(() => { size(); if (ready && running) return; }).observe(el);
    print.onload = () => {
      ready = true; size();
      if (calm || !("intro" in area.dataset)) return;
      seeds = Array.from({ length: 13 }, (_, i) => ({ x: .08 + .84 * ((i * .618) % 1), y: .08 + .84 * ((i * .37 + .2) % 1), r: .42 + (i % 4) * .08, d: (i % 5) * .09 }));
      intro = performance.now() + 450; start();
      if (matchMedia("(hover: none)").matches) setTimeout(() => scrollY < 200 && pass(), 2900);
    };
    const load = () => { print.src = el.dataset.under; };
    if ("intro" in area.dataset) load();
    else new IntersectionObserver((e, o) => e[0].isIntersecting && (o.disconnect(), load()), { rootMargin: "800px" }).observe(el);
  }
  $$(".who").forEach(photo);

  /* ---------- blocks between sections ---------- */
  const blocks = $$(".px").map((cv) => ({ cv, g: cv.getContext("2d"), color: cv.dataset.color, drawn: -1 }));
  function sizeBlocks() {
    blocks.forEach((b) => {
      const w = b.cv.parentElement.clientWidth, cols = w < 700 ? 14 : 34, rows = w < 700 ? 4 : 5, cell = Math.ceil(w / cols);
      Object.assign(b, { cols, rows, cell, drawn: -1 });
      b.cv.width = w; b.cv.height = cell * rows; b.cv.style.height = `${cell * rows}px`;
      b.rand = Array.from({ length: cols * rows }, (_, i) => { const s = Math.sin(i * 127.1 + cols) * 43758.5453; return s - Math.floor(s); });
    });
  }
  function drawBlocks(vh) {
    blocks.forEach((b) => {
      const p = calm ? .55 : clamp((vh - b.cv.getBoundingClientRect().bottom) / (vh * .55));
      if (p === b.drawn) return;
      b.drawn = p; b.g.clearRect(0, 0, b.cv.width, b.cv.height);
      for (let r = 0; r < b.rows; r++) for (let c = 0; c < b.cols; c++) {
        const up = (b.rows - 1 - r) / b.rows, v = b.rand[r * b.cols + c], on = p * 1.9 - up * .95;
        if (on <= v * .9) continue;
        b.g.fillStyle = v > .93 && on < .95 ? (b.color === "#ff6a3d" ? "#ffc02e" : "#ff6a3d") : b.color;
        b.g.fillRect(c * b.cell, r * b.cell, b.cell + 1, b.cell + 1);
      }
    });
  }

  /* ---------- phone to wall: the camera pulls back as you scroll ---------- */
  let drawScale = () => {};
  const sc = $(".scale");
  if (sc) {
    const stage = $(".stage", sc), things = $$(".thing", sc), dims = $$(".dim", sc);
    const BODY = [3.1, 6.6];
    let x = 0;
    const list = S.home.scale.map((s, i) => {
      const [w, h] = s.phone ? BODY : s.inches, gap = [0, 14, 26, 30][i] || 30;
      const o = { w, h, left: i ? x + gap : 0, base: s.phone ? 640 : w < 60 ? 900 : 1800 }; x = o.left + w;
      things[i].style.width = `${o.base}px`; if (s.phone) things[i].style.height = `${o.base * h / w}px`;
      return o;
    });
    if (calm) sc.classList.add("still");
    let was = "";
    drawScale = (vh) => {
      const r = sc.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
      const W = stage.clientWidth, H = stage.clientHeight, p = calm ? 1 : clamp(-r.top / (r.height - vh));
      const key = `${W} ${H} ${p}`; if (key === was) return; was = key;
      const side = W * .045, tall = Math.max(120, H - 120);
      const cams = list.map((o, i) => {
        const right = o.left + o.w, s = Math.min((W - side * 2) / right, tall / Math.max(...list.slice(0, i + 1).map((q) => q.h)));
        return { s, x: right / 2 };
      });
      const f = Math.min(p * list.length * .96, list.length - 1), i = Math.min(Math.floor(f), list.length - 2), u = clamp((f - i - .2) / .75), k = u * u * (3 - 2 * u);
      const A = cams[i], B = cams[i + 1], s = Math.exp(Math.log(A.s) + (Math.log(B.s) - Math.log(A.s)) * k);
      const q = (1 / s - 1 / A.s) / ((1 / B.s - 1 / A.s) || 1), cx = A.x + (B.x - A.x) * q, now = i + (k > .5 ? 1 : 0);
      const midY = (H - 56) / 2;
      list.forEach((o, n) => {
        const left = W / 2 + (o.left - cx) * s, top = midY - o.h * s / 2, w = o.w * s;
        things[n].style.transform = `translate(${left}px,${top}px) scale(${w / o.base})`;
        things[n].style.opacity = n <= i ? 1 : n === i + 1 ? clamp((k - .2) / .45) : 0;
        dims[n].style.width = `${w}px`; dims[n].style.transform = `translate(${left}px,${top + o.h * s + 12}px)`;
        dims[n].style.opacity = n === now || (n < now && w > 230) ? 1 : 0;
      });
    };
  }

  /* ---------- the line and the images along it ---------- */
  const lines = $$(".line").map((el) => ({ el, fill: $("i", el), dot: $("b", el) })), jobs = $$(".job");
  function drawLines(vh) {
    lines.forEach(({ el, fill, dot }) => {
      const r = el.getBoundingClientRect(), p = clamp((vh * .62 - r.top) / r.height);
      fill.style.transform = `scaleY(${p})`; dot.style.top = `${p * 100}%`;
    });
    if (!calm) jobs.forEach((j) => {
      const r = j.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return;
      const near = r.top > vh * .3 ? 1 - (r.top - vh * .3) / (vh * .7) : r.bottom < vh * .45 ? r.bottom / (vh * .45) : 1;
      j.style.setProperty("--v", clamp(near).toFixed(3));
    });
  }

  let waiting = false;
  const draw = () => { waiting = false; const vh = innerHeight; drawBlocks(vh); drawScale(vh); drawLines(vh); };
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(draw); } };
  const resize = () => { sizeBlocks(); ask(); };
  sizeBlocks(); draw();
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", resize); addEventListener("load", resize);

  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".rise").forEach((el) => seen.observe(el));

  // Content is added by script, so jump to #work or #contact once it exists.
  if (location.hash.length > 1) { const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView(); }
})();
