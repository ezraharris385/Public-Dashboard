/* =============================================================================
 *  AI Projects Portfolio — rendering & interaction (vanilla JS, no deps).
 *  You normally only edit config.js and projects.js, not this file.
 * ===========================================================================*/
(function () {
  "use strict";

  const cfg = window.HUB_CONFIG || {};
  const data = window.HUB_DATA || { CATEGORIES: [], PROJECTS: [] };
  const CATEGORIES = data.CATEGORIES || [];
  const PROJECTS = data.PROJECTS || [];

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function el(tag, opts, kids) {
    const n = document.createElement(tag);
    opts = opts || {};
    if (opts.class) n.className = opts.class;
    if (opts.text != null) n.textContent = opts.text;
    if (opts.html != null) n.innerHTML = opts.html;
    if (opts.attrs) for (const k in opts.attrs) n.setAttribute(k, opts.attrs[k]);
    for (const c of [].concat(kids || [])) if (c) n.appendChild(c);
    return n;
  }

  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;

  // Deterministic, muted, premium gradient per category (used when a project
  // has no screenshot yet). Cohesive dark tones, not a rainbow.
  const CAT_GRAD = {
    "generative-ai": ["#28356b", "#161d3f"],
    "nlp": ["#1f5150", "#12302f"],
    "computer-vision": ["#4a2b57", "#291630"],
    "ml": ["#2b4a3a", "#16281f"],
    "agents": ["#2f3a52", "#191f2c"],
    "data": ["#5a4326", "#2f2313"],
  };
  const FALLBACK_GRAD = ["#2b3350", "#171b2c"];

  function gradFor(type) {
    const g = CAT_GRAD[type] || FALLBACK_GRAD;
    return `linear-gradient(150deg, ${g[0]}, ${g[1]})`;
  }
  function initialsOf(title) {
    const w = String(title || "").trim().split(/\s+/);
    return ((w[0] || "")[0] || "" ) + ((w[1] || "")[0] || "");
  }

  // ---- config / header ---------------------------------------------------
  function renderConfig() {
    document.title = (cfg.name ? cfg.name + " — " : "") + "AI Projects Portfolio";
    setText("#site-name", cfg.name || "AI Projects");
    setText("#site-meta", cfg.meta);
    setText("#site-headline", cfg.headline);
    setText("#site-intro", cfg.intro);
    setText("#footer-note", cfg.footerNote);
    renderLinks($("#site-links"), cfg.links);
    renderLinks($("#footer-links"), cfg.links);
  }
  function setText(sel, val) {
    const node = $(sel);
    if (!node) return;
    if (val) node.textContent = val; else node.remove();
  }
  function renderLinks(container, links) {
    if (!container) return;
    if (!links || !links.length) { container.remove(); return; }
    for (const link of links) {
      const a = el("a", { text: link.label, attrs: { href: link.url } });
      if (!/^mailto:/.test(link.url)) { a.target = "_blank"; a.rel = "noopener"; }
      container.appendChild(a);
    }
  }

  // ---- filters -----------------------------------------------------------
  let activeFilter = "all";
  let searchTerm = "";

  function renderFilters() {
    const box = $("#filters");
    box.innerHTML = "";
    const counts = {};
    for (const p of PROJECTS) counts[p.type] = (counts[p.type] || 0) + 1;

    const all = filterBtn("all", "All", PROJECTS.length);
    all.classList.add("active");
    box.appendChild(all);
    for (const c of CATEGORIES) {
      if (counts[c.id]) box.appendChild(filterBtn(c.id, c.name, counts[c.id]));
    }
  }
  function filterBtn(id, label, count) {
    const b = el("button", { class: "filter-btn", attrs: { type: "button", "data-filter": id } });
    b.appendChild(document.createTextNode(label));
    b.appendChild(el("span", { class: "count", text: count }));
    b.addEventListener("click", function () {
      activeFilter = id;
      $$(".filter-btn").forEach((x) => x.classList.toggle("active", x === b));
      render();
      const g = $("#gallery");
      if (g) window.scrollTo({ top: g.offsetTop - 60, behavior: "smooth" });
    });
    return b;
  }

  // ---- search ------------------------------------------------------------
  function matches(p) {
    if (!searchTerm) return true;
    const hay = [p.title, p.summary, p.description, catName(p.type), p.status,
      (p.tech || []).join(" "), (p.highlights || []).join(" ")]
      .filter(Boolean).join(" ").toLowerCase();
    return hay.includes(searchTerm);
  }

  // ---- placeholders ------------------------------------------------------
  function thumbNode(p, big) {
    if (p.image) {
      return el("img", {
        class: big ? "detail-hero" : "thumb",
        attrs: { src: p.image, alt: p.title + " screenshot", loading: "lazy" },
      });
    }
    const ph = el("div", { class: big ? "detail-hero-ph" : "thumb-ph" },
      [el("span", { class: "mark", text: initialsOf(p.title).toUpperCase() })]);
    ph.style.background = gradFor(p.type);
    return ph;
  }

  // ---- gallery -----------------------------------------------------------
  let visibleList = []; // flat, in display order — drives detail prev/next

  function render() {
    const hub = $("#hub");
    hub.innerHTML = "";
    visibleList = [];

    const visible = PROJECTS.filter(
      (p) => (activeFilter === "all" || p.type === activeFilter) && matches(p)
    );

    const total = PROJECTS.length;
    const meta = $("#results-meta");
    if (searchTerm || activeFilter !== "all") {
      meta.textContent = `Showing ${visible.length} of ${total} projects`;
    } else {
      meta.textContent = `${total} projects · ${usedCategories().length} categories`;
    }
    $("#empty-state").hidden = visible.length !== 0;

    const cats = CATEGORIES.slice();
    // include an "Other" bucket for unknown types
    const known = new Set(CATEGORIES.map((c) => c.id));
    if (visible.some((p) => !known.has(p.type))) {
      cats.push({ id: "__other", name: "Other", blurb: "" });
    }

    for (const cat of cats) {
      const items = visible.filter((p) =>
        cat.id === "__other" ? !known.has(p.type) : p.type === cat.id);
      if (!items.length) continue;

      const section = el("section", { class: "category", attrs: { id: "cat-" + cat.id } });
      const head = el("div", { class: "category-head" });
      head.appendChild(el("h2", { class: "category-name" }, [
        document.createTextNode(cat.name),
        el("span", { class: "category-count", text: items.length + (items.length === 1 ? " project" : " projects") }),
      ]));
      if (cat.blurb) head.appendChild(el("p", { class: "category-blurb", text: cat.blurb }));
      section.appendChild(head);

      const grid = el("div", { class: "card-grid" });
      for (const p of items) {
        const idx = visibleList.length;
        visibleList.push(p);
        grid.appendChild(buildCard(p, idx));
      }
      section.appendChild(grid);
      hub.appendChild(section);
    }
  }

  function usedCategories() {
    const used = new Set(PROJECTS.map((p) => p.type));
    return CATEGORIES.filter((c) => used.has(c.id));
  }

  function buildCard(p, idx) {
    const card = el("button", { class: "card", attrs: { type: "button", "aria-label": "View " + p.title } });
    card.appendChild(thumbNode(p, false));

    const body = el("div", { class: "card-body" });
    body.appendChild(el("p", { class: "card-eyebrow", text: catName(p.type) }));
    body.appendChild(el("h3", { class: "card-title", text: p.title }));
    if (p.summary) body.appendChild(el("p", { class: "card-summary", text: p.summary }));

    const foot = el("div", { class: "card-foot" });
    const left = p.tech && p.tech.length
      ? el("span", { class: "card-tech", text: p.tech.slice(0, 3).join(" · ") })
      : (p.status ? statusPill(p.status) : el("span"));
    foot.appendChild(left);
    foot.appendChild(el("span", { class: "card-open", text: "View →" }));
    body.appendChild(foot);

    card.appendChild(body);
    card.addEventListener("click", () => openDetail(idx));
    return card;
  }

  function statusPill(status) {
    return el("span", { class: "status", text: status, attrs: { "data-s": String(status).toLowerCase() } });
  }

  // ---- detail overlay ----------------------------------------------------
  const detail = $("#detail");
  let currentIndex = -1;
  let lastFocused = null;

  function openDetail(idx) {
    if (idx < 0 || idx >= visibleList.length) return;
    currentIndex = idx;
    lastFocused = document.activeElement;
    renderDetail();
    detail.hidden = false;
    detail.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const back = $(".detail-bar .btn-ghost", detail);
    if (back) back.focus();
  }
  function closeDetail() {
    detail.hidden = true;
    detail.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  function step(delta) {
    const next = currentIndex + delta;
    if (next < 0 || next >= visibleList.length) return;
    currentIndex = next;
    renderDetail();
    $(".detail-panel", detail).scrollTop = 0;
  }

  function renderDetail() {
    const p = visibleList[currentIndex];
    if (!p) return;
    const body = $("#detail-body");
    body.innerHTML = "";
    body.appendChild(thumbNode(p, true));

    const content = el("div", { class: "detail-content" });
    content.appendChild(el("p", { class: "detail-eyebrow", text: catName(p.type) }));
    content.appendChild(el("h2", { text: p.title, attrs: { id: "detail-title" } }));

    const metaRow = el("div", { class: "detail-meta" });
    const bits = [];
    if (p.year) bits.push(el("span", { text: p.year }));
    if (p.status) bits.push(statusPill(p.status));
    bits.forEach((b, i) => {
      if (i) metaRow.appendChild(el("span", { class: "dot" }));
      metaRow.appendChild(b);
    });
    if (bits.length) content.appendChild(metaRow);

    if (p.description || p.summary) {
      content.appendChild(el("p", { class: "detail-desc", text: p.description || p.summary }));
    }

    if (p.highlights && p.highlights.length) {
      content.appendChild(el("p", { class: "detail-section-label", text: "Highlights" }));
      const ul = el("ul", { class: "highlights" });
      for (const h of p.highlights) ul.appendChild(el("li", { text: h }));
      content.appendChild(ul);
    }

    if (p.tech && p.tech.length) {
      content.appendChild(el("p", { class: "detail-section-label", text: "Built with" }));
      const tags = el("div", { class: "detail-tags" });
      for (const t of p.tech) tags.appendChild(el("span", { class: "tag", text: t }));
      content.appendChild(tags);
    }

    if (p.links && p.links.length) {
      const links = el("div", { class: "detail-links" });
      for (const l of p.links) {
        links.appendChild(el("a", { text: l.label, attrs: { href: l.url, target: "_blank", rel: "noopener" } }));
      }
      content.appendChild(links);
    }

    body.appendChild(content);

    $("#detail-progress").textContent = (currentIndex + 1) + " / " + visibleList.length;
    $("#detail-prev").disabled = currentIndex === 0;
    $("#detail-next").disabled = currentIndex === visibleList.length - 1;
  }

  function initDetail() {
    $$("[data-close]", detail).forEach((b) => b.addEventListener("click", closeDetail));
    $("#detail-prev").addEventListener("click", () => step(-1));
    $("#detail-next").addEventListener("click", () => step(1));
    document.addEventListener("keydown", (e) => {
      if (detail.hidden) return;
      if (e.key === "Escape") closeDetail();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    });
  }

  // ---- guided tour -------------------------------------------------------
  const TOUR_STEPS = [
    { sel: "#filters", title: "Browse by category", text: "Projects are grouped by type. Tap a category to focus on just those, or “All” to see everything." },
    { sel: ".card", title: "Open any project", text: "Each card is a project. Click one to see screenshots, what it does, and the highlights." },
    { sel: "#search", title: "Search everything", text: "Looking for something specific? Search across titles, descriptions, and the tools used." },
    { sel: "#site-links", title: "Get in touch", text: "Reach me through the links up here anytime. That’s the tour — enjoy looking around." },
  ];
  let tourIdx = 0;
  const tour = $("#tour");

  function startTour() {
    tourIdx = 0;
    tour.hidden = false;
    tour.setAttribute("aria-hidden", "false");
    showTourStep();
    window.addEventListener("resize", positionTour);
  }
  function endTour() {
    tour.hidden = true;
    tour.setAttribute("aria-hidden", "true");
    window.removeEventListener("resize", positionTour);
    try { localStorage.setItem("hub-tour-seen", "1"); } catch (e) {}
  }
  function nextTourStep() {
    tourIdx++;
    if (tourIdx >= TOUR_STEPS.length) { endTour(); return; }
    if (!$(TOUR_STEPS[tourIdx].sel)) { nextTourStep(); return; }
    showTourStep();
  }
  function showTourStep() {
    const s = TOUR_STEPS[tourIdx];
    const target = $(s.sel);
    if (!target) { nextTourStep(); return; }
    $("#tour-step").textContent = "Step " + (tourIdx + 1) + " of " + TOUR_STEPS.length;
    $("#tour-title").textContent = s.title;
    $("#tour-text").textContent = s.text;
    $("#tour-next").textContent = tourIdx === TOUR_STEPS.length - 1 ? "Done" : "Next";
    target.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(positionTour, 320);
  }
  function positionTour() {
    if (tour.hidden) return;
    const s = TOUR_STEPS[tourIdx];
    const target = $(s.sel);
    if (!target) return;
    const r = target.getBoundingClientRect();
    const pad = 8;
    const spot = $("#tour-spot");
    spot.style.left = (r.left - pad) + "px";
    spot.style.top = (r.top - pad) + "px";
    spot.style.width = (r.width + pad * 2) + "px";
    spot.style.height = (r.height + pad * 2) + "px";

    const pop = $("#tour-pop");
    const pw = pop.offsetWidth, ph = pop.offsetHeight;
    let top = r.bottom + 14;
    if (top + ph > window.innerHeight - 12) top = Math.max(12, r.top - ph - 14);
    let left = r.left;
    if (left + pw > window.innerWidth - 12) left = window.innerWidth - pw - 12;
    left = Math.max(12, left);
    pop.style.top = top + "px";
    pop.style.left = left + "px";
  }
  function initTour() {
    const btn = $("#tour-btn");
    if (!cfg.tour) { if (btn) btn.remove(); return; }
    if (btn) { btn.hidden = false; btn.addEventListener("click", startTour); }
    $("#tour-next").addEventListener("click", nextTourStep);
    $("#tour-skip").addEventListener("click", endTour);
    $(".tour-scrim", tour).addEventListener("click", endTour);
    document.addEventListener("keydown", (e) => { if (!tour.hidden && e.key === "Escape") endTour(); });

    let seen = false;
    try { seen = localStorage.getItem("hub-tour-seen") === "1"; } catch (e) {}
    if (!seen && PROJECTS.length) setTimeout(startTour, 900);
  }

  // ---- search wiring -----------------------------------------------------
  function initSearch() {
    const input = $("#search");
    input.addEventListener("input", () => { searchTerm = input.value.trim().toLowerCase(); render(); });
  }

  // ---- boot --------------------------------------------------------------
  function boot() {
    renderConfig();
    renderFilters();
    initSearch();
    render();
    initDetail();
    initTour();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
