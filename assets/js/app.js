/* =============================================================================
 *  AI Projects Hub — rendering & interaction
 *  You normally don't need to edit this file. Edit config.js and projects.js.
 * ===========================================================================*/
(function () {
  "use strict";

  const cfg = window.HUB_CONFIG || {};
  const data = window.HUB_DATA || { CATEGORIES: [], PROJECTS: [] };
  const CATEGORIES = data.CATEGORIES || [];
  const PROJECTS = data.PROJECTS || [];

  const $ = (sel) => document.querySelector(sel);

  // --- small helpers --------------------------------------------------------
  function el(tag, opts = {}, children = []) {
    const node = document.createElement(tag);
    if (opts.class) node.className = opts.class;
    if (opts.text != null) node.textContent = opts.text;
    if (opts.html != null) node.innerHTML = opts.html;
    if (opts.attrs) {
      for (const [k, v] of Object.entries(opts.attrs)) node.setAttribute(k, v);
    }
    for (const c of [].concat(children)) {
      if (c) node.appendChild(c);
    }
    return node;
  }

  function categoryName(id) {
    const c = CATEGORIES.find((c) => c.id === id);
    return c ? c.name : id;
  }

  // --- header / config ------------------------------------------------------
  function renderConfig() {
    document.title = (cfg.name ? cfg.name + " — " : "") + "AI Projects Hub";
    $("#site-name").textContent = cfg.name || "AI Projects Hub";
    const headline = $("#site-headline");
    const intro = $("#site-intro");
    if (cfg.headline) headline.textContent = cfg.headline; else headline.remove();
    if (cfg.intro) intro.textContent = cfg.intro; else intro.remove();

    renderLinks($("#site-links"), cfg.links);
    renderLinks($("#footer-links"), cfg.links);

    const note = $("#footer-note");
    if (cfg.footerNote) note.textContent = cfg.footerNote; else note.remove();
  }

  function renderLinks(container, links) {
    if (!container) return;
    if (!links || !links.length) {
      container.remove();
      return;
    }
    for (const link of links) {
      const a = el("a", {
        text: link.label,
        attrs: { href: link.url },
      });
      if (!/^mailto:/.test(link.url)) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
      }
      container.appendChild(a);
    }
  }

  // --- theme ----------------------------------------------------------------
  function initTheme() {
    const stored = safeGet("hub-theme");
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);

    $("#theme-toggle").addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      safeSet("hub-theme", next);
    });
  }

  function safeGet(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) { /* ignore */ }
  }

  // --- filters --------------------------------------------------------------
  let activeFilter = "all";
  let searchTerm = "";

  function renderFilters() {
    const container = $("#filters");
    container.innerHTML = "";

    const counts = {};
    for (const p of PROJECTS) counts[p.type] = (counts[p.type] || 0) + 1;

    const all = makeFilterBtn("all", "All", PROJECTS.length);
    all.classList.add("active");
    container.appendChild(all);

    for (const cat of CATEGORIES) {
      if (!counts[cat.id]) continue; // hide empty categories
      container.appendChild(makeFilterBtn(cat.id, cat.name, counts[cat.id]));
    }
  }

  function makeFilterBtn(id, label, count) {
    const btn = el("button", {
      class: "filter-btn",
      attrs: { type: "button", "data-filter": id },
    });
    btn.appendChild(document.createTextNode(label));
    btn.appendChild(el("span", { class: "count", text: count }));
    btn.addEventListener("click", function () {
      activeFilter = id;
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
    return btn;
  }

  // --- cards ----------------------------------------------------------------
  function matchesSearch(p) {
    if (!searchTerm) return true;
    const hay = [
      p.title,
      p.summary,
      p.details,
      categoryName(p.type),
      p.status,
      (p.tech || []).join(" "),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(searchTerm);
  }

  function buildCard(p) {
    const card = el("article", { class: "card" });

    const top = el("div", { class: "card-top" }, [
      el("h3", { class: "card-title", text: p.title }),
    ]);
    card.appendChild(top);

    // meta row: year + status
    const meta = el("div", { class: "card-meta" });
    if (p.year) meta.appendChild(el("span", { text: p.year }));
    if (p.status) {
      meta.appendChild(
        el("span", {
          class: "status",
          text: p.status,
          attrs: { "data-status": String(p.status).toLowerCase() },
        })
      );
    }
    if (meta.childNodes.length) card.appendChild(meta);

    if (p.summary) card.appendChild(el("p", { class: "card-summary", text: p.summary }));

    // expandable details
    if (p.details) {
      const details = el("p", {
        class: "card-details",
        text: p.details,
        attrs: { hidden: "" },
      });
      const toggle = el("button", {
        class: "details-toggle",
        text: "Read more",
        attrs: { type: "button", "aria-expanded": "false" },
      });
      toggle.addEventListener("click", function () {
        const isHidden = details.hasAttribute("hidden");
        if (isHidden) {
          details.removeAttribute("hidden");
          toggle.textContent = "Show less";
          toggle.setAttribute("aria-expanded", "true");
        } else {
          details.setAttribute("hidden", "");
          toggle.textContent = "Read more";
          toggle.setAttribute("aria-expanded", "false");
        }
      });
      card.appendChild(toggle);
      card.appendChild(details);
    }

    // tech tags
    if (p.tech && p.tech.length) {
      const tags = el("div", { class: "tags" });
      for (const t of p.tech) tags.appendChild(el("span", { class: "tag", text: t }));
      card.appendChild(tags);
    }

    // links
    if (p.links && p.links.length) {
      const links = el("div", { class: "card-links" });
      for (const link of p.links) {
        const a = el("a", {
          text: link.label,
          attrs: { href: link.url, target: "_blank", rel: "noopener" },
        });
        links.appendChild(a);
      }
      card.appendChild(links);
    }

    return card;
  }

  // --- main render ----------------------------------------------------------
  function render() {
    const hub = $("#hub");
    hub.innerHTML = "";

    const visible = PROJECTS.filter(
      (p) => (activeFilter === "all" || p.type === activeFilter) && matchesSearch(p)
    );

    // meta line
    const metaLine = $("#results-meta");
    const total = PROJECTS.length;
    if (searchTerm || activeFilter !== "all") {
      metaLine.textContent = `Showing ${visible.length} of ${total} projects`;
    } else {
      metaLine.textContent = `${total} projects across ${categoriesInUse().length} categories`;
    }

    $("#empty-state").hidden = visible.length !== 0;

    // group visible projects by category, preserving CATEGORIES order
    for (const cat of CATEGORIES) {
      const items = visible.filter((p) => p.type === cat.id);
      if (!items.length) continue;

      const section = el("section", { class: "category" });
      const header = el("div", { class: "category-header" });
      const title = el("h2", { class: "category-title" }, [
        document.createTextNode(cat.name),
        el("span", { class: "category-count", text: items.length }),
      ]);
      header.appendChild(title);
      if (cat.blurb) header.appendChild(el("p", { class: "category-blurb", text: cat.blurb }));
      section.appendChild(header);

      const grid = el("div", { class: "card-grid" });
      for (const p of items) grid.appendChild(buildCard(p));
      section.appendChild(grid);

      hub.appendChild(section);
    }

    // any projects whose `type` doesn't match a known category
    const known = new Set(CATEGORIES.map((c) => c.id));
    const orphans = visible.filter((p) => !known.has(p.type));
    if (orphans.length) {
      const section = el("section", { class: "category" });
      const header = el("div", { class: "category-header" });
      header.appendChild(
        el("h2", { class: "category-title" }, [
          document.createTextNode("Other"),
          el("span", { class: "category-count", text: orphans.length }),
        ])
      );
      section.appendChild(header);
      const grid = el("div", { class: "card-grid" });
      for (const p of orphans) grid.appendChild(buildCard(p));
      section.appendChild(grid);
      hub.appendChild(section);
    }
  }

  function categoriesInUse() {
    const used = new Set(PROJECTS.map((p) => p.type));
    return CATEGORIES.filter((c) => used.has(c.id));
  }

  // --- search wiring --------------------------------------------------------
  function initSearch() {
    const input = $("#search");
    input.addEventListener("input", function () {
      searchTerm = input.value.trim().toLowerCase();
      render();
    });
  }

  // --- boot -----------------------------------------------------------------
  function boot() {
    renderConfig();
    initTheme();
    renderFilters();
    initSearch();
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
