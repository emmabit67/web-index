// Hackathon Winners Index: loads winners.json and renders a searchable, filterable list.
// Stars and the "Software only" setting are saved in the visitor's own browser (localStorage).

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k, fallback) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked: stars just won't persist */ } },
  };
  const keyOf = (d) => d.year + "|" + d.hackathon + "|" + d.project;

  let DATA = [];
  let CATS = [];
  let stars = new Set(store.get("hwi-stars", []));
  const state = { q: "", year: "", group: "", cat: "", sort: "new", starOnly: false, swOnly: store.get("hwi-sw", false) };

  function highlight(text) {
    const t = esc(text);
    if (!state.q) return t;
    const words = state.q.trim().split(/\s+/).filter((w) => w.length > 1)
      .map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) return t;
    return t.replace(new RegExp("(" + words.join("|") + ")", "gi"), "<mark>$1</mark>");
  }

  function renderStats() {
    const years = DATA.map((d) => d.year);
    const items = [
      [DATA.length, "winning projects"],
      [DATA.filter((d) => d.build === "Software").length, "software builds"],
      [new Set(DATA.map((d) => d.hackathon)).size, "hackathons"],
      [Math.min(...years) + "–" + Math.max(...years), "years"],
      [CATS.length, "problem areas"],
    ];
    $("stats").innerHTML = items.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");
  }

  function renderFilters() {
    const years = [...new Set(DATA.map((d) => d.year))].sort((a, b) => b - a);
    const groups = [...new Set(DATA.map((d) => d.group))];
    $("year").innerHTML = `<option value="">All years</option>` + years.map((y) => `<option value="${y}">${y}</option>`).join("");
    $("group").innerHTML = `<option value="">All hackathon groups</option>` + groups.map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join("");
    $("swOnly").setAttribute("aria-pressed", String(state.swOnly));
  }

  function renderCats() {
    const all = [["", "All", DATA.length], ...CATS.map((c) => [c, c, DATA.filter((d) => d.category === c).length])];
    $("cats").innerHTML = all.map(([v, l, n]) =>
      `<button type="button" class="chip" data-cat="${esc(v)}" aria-pressed="${state.cat === v}">${esc(l)}<i>${n}</i></button>`).join("");
  }

  function filtered() {
    const words = state.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let rows = DATA.filter((d) =>
      (!state.year || String(d.year) === state.year) &&
      (!state.group || d.group === state.group) &&
      (!state.cat || d.category === state.cat) &&
      (!state.starOnly || stars.has(keyOf(d))) &&
      (!state.swOnly || d.build === "Software") &&
      words.every((w) => [d.project, d.problem, d.solution, d.tech, d.hackathon, d.category, d.placement].join(" ").toLowerCase().includes(w))
    );
    if (state.sort === "old") rows = rows.slice().sort((a, b) => a.year - b.year || a.hackathon.localeCompare(b.hackathon));
    else if (state.sort === "event") rows = rows.slice().sort((a, b) => a.hackathon.localeCompare(b.hackathon) || b.year - a.year);
    else rows = rows.slice().sort((a, b) => b.year - a.year || a.hackathon.localeCompare(b.hackathon));
    return rows;
  }

  function render() {
    const rows = filtered();
    $("count").textContent = `Showing ${rows.length} of ${DATA.length}` + (stars.size ? ` · ${stars.size} starred` : "");
    if (!rows.length) {
      $("list").innerHTML = `<li class="empty">${state.starOnly && !stars.size
        ? "No starred projects yet. Press ☆ Star on any entry to save it here."
        : "No winners match these filters. Try a broader search or clear the filters."}</li>`;
      return;
    }
    $("list").innerHTML = rows.map((d) => {
      const k = keyOf(d);
      const on = stars.has(k);
      return `<li class="row">
        <div class="when"><span class="yr">${d.year}</span><span class="ev">${esc(d.hackathon)}</span><span class="place">${esc(d.placement)}</span></div>
        <div class="body">
          <h2>${highlight(d.project)}</h2>
          <dl class="ps"><dt>Problem</dt><dd class="prob">${highlight(d.problem)}</dd><dt>Solution</dt><dd class="sol">${highlight(d.solution)}</dd></dl>
        </div>
        <div class="side">
          <span class="cat">${esc(d.category)}</span>${d.build === "Hardware" ? `<span class="hw">Hardware</span>` : ""}
          <span class="tech">${highlight(d.tech)}</span>
          <span class="acts"><a href="${esc(d.source_url)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
          <button type="button" class="star" data-k="${esc(k)}" aria-pressed="${on}">${on ? "★ Starred" : "☆ Star"}</button></span>
        </div>
      </li>`;
    }).join("");
  }

  function bindEvents() {
    $("q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
    $("year").addEventListener("change", (e) => { state.year = e.target.value; render(); });
    $("group").addEventListener("change", (e) => { state.group = e.target.value; render(); });
    $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
    $("starOnly").addEventListener("click", (e) => {
      state.starOnly = !state.starOnly; e.currentTarget.setAttribute("aria-pressed", String(state.starOnly)); render();
    });
    $("swOnly").addEventListener("click", (e) => {
      state.swOnly = !state.swOnly; e.currentTarget.setAttribute("aria-pressed", String(state.swOnly)); store.set("hwi-sw", state.swOnly); render();
    });
    $("cats").addEventListener("click", (e) => {
      const b = e.target.closest(".chip"); if (!b) return;
      state.cat = b.dataset.cat; renderCats(); render();
    });
    $("list").addEventListener("click", (e) => {
      const b = e.target.closest(".star"); if (!b) return;
      const k = b.dataset.k;
      stars.has(k) ? stars.delete(k) : stars.add(k);
      store.set("hwi-stars", [...stars]);
      render();
    });
    $("reset").addEventListener("click", () => {
      Object.assign(state, { q: "", year: "", group: "", cat: "", starOnly: false, swOnly: false });
      store.set("hwi-sw", false);
      $("q").value = ""; $("year").value = ""; $("group").value = "";
      $("starOnly").setAttribute("aria-pressed", "false"); $("swOnly").setAttribute("aria-pressed", "false");
      renderCats(); render();
    });
  }

  async function boot() {
    bindEvents();
    try {
      const res = await fetch("winners.json", { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      DATA = await res.json();
    } catch (err) {
      $("count").textContent = "Couldn't load the winners.";
      $("list").innerHTML = `<li class="empty">Couldn't load <code>winners.json</code>. If you opened this file directly from your computer, run a local server in this folder instead: <code>python3 -m http.server</code>, then open <code>http://localhost:8000</code>.</li>`;
      return;
    }
    const counts = {};
    DATA.forEach((d) => { counts[d.category] = (counts[d.category] || 0) + 1; });
    CATS = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    renderStats(); renderFilters(); renderCats(); render();
  }

  boot();
})();
