/* HomeHunt — Atlanta Property Search & Mortgage Estimator
   Pure vanilla JS. No framework, no build step, no network calls.
   All state lives in memory + localStorage (favorites, compare). */

"use strict";

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = n => "$" + Math.round(n).toLocaleString("en-US");
const moneyShort = n => n >= 1e6 ? "$" + (n / 1e6).toFixed(2).replace(/\.?0+$/, "") + "M"
  : "$" + Math.round(n / 1000) + "k";
const fmtInt = n => n.toLocaleString("en-US");
const esc = s => String(s).replace(/[&<>"']/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- persistent state ---------- */
const store = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem("homehunt:" + key)); return v ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem("homehunt:" + key, JSON.stringify(value)); } catch {} }
};
let favorites = new Set(store.get("favorites", []));
let compareIds = [];

/* ---------- filter state ---------- */
const state = {
  q: "", minPrice: 0, maxPrice: 0, beds: 0, baths: 0,
  types: new Set(), neighborhoods: new Set(),
  status: "", savedOnly: false, sort: "featured"
};

/* ---------- Listing photos: real Unsplash stock; SVG art kept as fallback ---------- */
const PALETTES = [
  { sky: ["#7dd3fc", "#e0f2fe"], wall: "#f8fafc", roof: "#334155", door: "#0ea5e9", accent: "#38bdf8" },
  { sky: ["#fda4af", "#fef3c7"], wall: "#fff7ed", roof: "#7c2d12", door: "#ea580c", accent: "#f59e0b" },
  { sky: ["#a5b4fc", "#e0e7ff"], wall: "#f1f5f9", roof: "#1e3a5f", door: "#2563eb", accent: "#6366f1" },
  { sky: ["#86efac", "#ecfccb"], wall: "#fafaf9", roof: "#14532d", door: "#16a34a", accent: "#22c55e" },
  { sky: ["#f0abfc", "#fdf4ff"], wall: "#fdf2f8", roof: "#701a75", door: "#c026d3", accent: "#d946ef" },
  { sky: ["#fcd34d", "#fef9c3"], wall: "#fffbeb", roof: "#44403c", door: "#b45309", accent: "#eab308" }
];
const pick = (arr, n) => arr[n % arr.length];

/* Real stock photo (Unsplash) with SVG illustration as offline fallback */
function houseArt(l) {
  if (l.photo) return `<img class="listing-photo" src="${l.photo}" alt="Photo of ${esc(l.title)} in ${esc(l.neighborhood)}, Atlanta" loading="lazy" onerror="this.outerHTML=houseArtSVG(window.__hhFallback[${l.id}])">`;
  return houseArtSVG(l);
}
window.__hhFallback = Object.fromEntries(LISTINGS.map(l => [l.id, l]));

function houseArtSVG(l, w = 640, h = 400) {
  const p = pick(PALETTES, l.id * 2 + (l.type === "Condo" ? 1 : 0));
  const uid = "g" + l.id;
  const sky = `<defs><linearGradient id="${uid}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient></defs>`;
  const sun = `<circle cx="540" cy="70" r="34" fill="#fde68a" opacity="0.9"/>`;
  const ground = `<rect x="0" y="300" width="${w}" height="100" fill="#86a860"/>`;
  const tree = (x, s = 1) => `<g transform="translate(${x} 300) scale(${s})">
    <rect x="-6" y="-46" width="12" height="46" fill="#78350f"/>
    <circle cx="0" cy="-66" r="34" fill="#166534"/><circle cx="-22" cy="-46" r="24" fill="#15803d"/>
    <circle cx="22" cy="-46" r="24" fill="#15803d"/></g>`;

  if (l.type === "Condo") {
    const floors = 7, cols = 4, bw = 150, bh = 250, bx = (w - bw) / 2, by = 300 - bh;
    let windows = "";
    for (let f = 0; f < floors; f++) for (let c = 0; c < cols; c++) {
      const on = (f * cols + c + l.id) % 3 !== 0;
      windows += `<rect x="${bx + 18 + c * 34}" y="${by + 16 + f * 32}" width="20" height="20" rx="2"
        fill="${on ? "#fde68a" : "#1e293b"}" opacity="${on ? 1 : 0.85}"/>`;
    }
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a condominium building">${sky}
      <rect width="${w}" height="${h}" fill="url(#${uid})"/>${sun}${ground}${tree(90)}${tree(560, 0.8)}
      <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${p.wall}" stroke="${p.roof}" stroke-width="3"/>
      <rect x="${bx - 8}" y="${by - 14}" width="${bw + 16}" height="14" fill="${p.roof}"/>${windows}
      <rect x="${bx + 58}" y="268" width="34" height="32" fill="${p.door}"/></svg>`;
  }

  if (l.type === "Townhouse") {
    const units = [0, 1, 2].map(i => {
      const x = 110 + i * 150, wall = i === 1 ? "#eef2ff" : p.wall;
      return `<g><rect x="${x}" y="130" width="140" height="170" fill="${wall}" stroke="${p.roof}" stroke-width="3"/>
        <polygon points="${x - 8},132 ${x + 70},70 ${x + 148},132" fill="${p.roof}"/>
        <rect x="${x + 54}" y="252" width="32" height="48" fill="${p.door}"/>
        <rect x="${x + 22}" y="160" width="30" height="30" fill="#bae6fd" stroke="${p.roof}" stroke-width="2"/>
        <rect x="${x + 88}" y="160" width="30" height="30" fill="#bae6fd" stroke="${p.roof}" stroke-width="2"/>
        <rect x="${x + 22}" y="212" width="30" height="30" fill="#bae6fd" stroke="${p.roof}" stroke-width="2"/>
        <rect x="${x + 88}" y="212" width="30" height="30" fill="#bae6fd" stroke="${p.roof}" stroke-width="2"/></g>`;
    }).join("");
    return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of townhouses">${sky}
      <rect width="${w}" height="${h}" fill="url(#${uid})"/>${sun}${ground}${tree(60, 0.9)}${tree(590, 0.9)}${units}</svg>`;
  }

  // House
  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration of a house">${sky}
    <rect width="${w}" height="${h}" fill="url(#${uid})"/>${sun}${ground}${tree(90)}${tree(560, 0.85)}
    <rect x="200" y="150" width="240" height="150" fill="${p.wall}" stroke="${p.roof}" stroke-width="3"/>
    <polygon points="180,152 320,70 460,152" fill="${p.roof}"/>
    <rect x="430" y="96" width="26" height="52" fill="#94a3b8" stroke="${p.roof}" stroke-width="2"/>
    <rect x="298" y="232" width="44" height="68" fill="${p.door}"/>
    <circle cx="334" cy="268" r="3" fill="#fde68a"/>
    <rect x="222" y="180" width="44" height="44" fill="#bae6fd" stroke="${p.roof}" stroke-width="2"/>
    <line x1="244" y1="180" x2="244" y2="224" stroke="${p.roof}" stroke-width="2"/>
    <line x1="222" y1="202" x2="266" y2="202" stroke="${p.roof}" stroke-width="2"/>
    <rect x="374" y="180" width="44" height="44" fill="#bae6fd" stroke="${p.roof}" stroke-width="2"/>
    <line x1="396" y1="180" x2="396" y2="224" stroke="${p.roof}" stroke-width="2"/>
    <line x1="374" y1="202" x2="418" y2="202" stroke="${p.roof}" stroke-width="2"/>
    <rect x="180" y="300" width="280" height="10" fill="${p.accent}" opacity="0.55"/></svg>`;
}

/* ---------- filtering / sorting ---------- */
function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = LISTINGS.filter(l => {
    if (state.savedOnly && !favorites.has(l.id)) return false;
    if (state.minPrice && l.price < state.minPrice) return false;
    if (state.maxPrice && l.price > state.maxPrice) return false;
    if (state.beds && l.beds < state.beds) return false;
    if (state.baths && l.baths < state.baths) return false;
    if (state.types.size && !state.types.has(l.type)) return false;
    if (state.neighborhoods.size && !state.neighborhoods.has(l.neighborhood)) return false;
    if (state.status && l.status !== state.status) return false;
    if (q) {
      const hay = [l.title, l.address, l.neighborhood, l.type, ...l.features].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    "featured": (a, b) => a.daysOnMarket - b.daysOnMarket,
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    "newest": (a, b) => a.daysOnMarket - b.daysOnMarket,
    "beds": (a, b) => b.beds - a.beds || b.sqft - a.sqft,
    "sqft": (a, b) => b.sqft - a.sqft,
    "ppsf": (a, b) => (a.price / a.sqft) - (b.price / b.sqft)
  };
  return list.sort(by[state.sort] || by.featured);
}

function stats(list) {
  if (!list.length) return null;
  const prices = list.map(l => l.price).sort((a, b) => a - b);
  const avg = prices.reduce((s, p) => s + p, 0) / prices.length;
  const median = prices.length % 2
    ? prices[(prices.length - 1) / 2]
    : (prices[prices.length / 2 - 1] + prices[prices.length / 2]) / 2;
  return { count: list.length, avg, median, min: prices[0], max: prices[prices.length - 1] };
}

/* ---------- mortgage math ---------- */
function mortgage(price, downPct, ratePct, years, hoa = 0) {
  const principal = price * (1 - downPct / 100);
  const r = ratePct / 100 / 12, n = years * 12;
  const pi = r === 0 ? principal / n : principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  const tax = price * 0.011 / 12;          // ~1.1% / yr property tax (Atlanta area)
  const insurance = 120 + price * 0.00008; // rough homeowner's estimate
  return { pi, tax, insurance, hoa, total: pi + tax + insurance + hoa, principal };
}

/* ---------- rendering ---------- */
function badge(l) {
  if (l.status === "New" && l.daysOnMarket <= 7) return `<span class="badge badge-new">New</span>`;
  if (l.status === "Open House") return `<span class="badge badge-open">Open House</span>`;
  if (l.status === "Price Drop") return `<span class="badge badge-drop">Price Drop</span>`;
  return "";
}

function cardHTML(l) {
  const fav = favorites.has(l.id);
  const inCompare = compareIds.includes(l.id);
  const ppsf = Math.round(l.price / l.sqft);
  return `<article class="card" data-id="${l.id}">
    <div class="card-media">${houseArt(l)}${badge(l)}
      <button class="fav ${fav ? "on" : ""}" data-fav="${l.id}" aria-label="${fav ? "Remove from saved" : "Save this home"}" title="${fav ? "Saved" : "Save"}">${fav ? "♥" : "♡"}</button>
      <span class="card-type">${esc(l.type)}</span>
    </div>
    <div class="card-body">
      <div class="card-price-row">
        <span class="card-price">${money(l.price)}</span>
        ${l.oldPrice ? `<span class="card-old">${money(l.oldPrice)}</span>` : ""}
        <span class="card-ppsf">${money(ppsf)}/sqft</span>
      </div>
      <h3 class="card-title">${esc(l.title)}</h3>
      <p class="card-addr">${esc(l.address)} · ${esc(l.neighborhood)}</p>
      <div class="card-specs">
        <span><b>${l.beds}</b> bd</span><span><b>${l.baths}</b> ba</span>
        <span><b>${fmtInt(l.sqft)}</b> sqft</span><span><b>${l.yearBuilt}</b> built</span>
      </div>
      <p class="card-meta">${l.daysOnMarket} day${l.daysOnMarket === 1 ? "" : "s"} on market${l.hoa ? ` · HOA ${money(l.hoa)}/mo` : ""}</p>
      <div class="card-actions">
        <button class="btn btn-primary" data-view="${l.id}">View details</button>
        <button class="btn ${inCompare ? "btn-compare-on" : "btn-ghost"}" data-compare="${l.id}">${inCompare ? "✓ Comparing" : "+ Compare"}</button>
      </div>
    </div>
  </article>`;
}

function render() {
  const list = filtered();
  const grid = $("#results");
  const st = stats(list);

  $("#resultCount").textContent = list.length + (list.length === 1 ? " home" : " homes");
  $("#statsLine").innerHTML = st
    ? `Average <b>${money(st.avg)}</b> · Median <b>${money(st.median)}</b> · Range <b>${moneyShort(st.min)} – ${moneyShort(st.max)}</b>`
    : `No homes match — try widening the price or clearing a filter.`;
  $("#activeFilters").textContent = activeFilterCount()
    ? activeFilterCount() + " filter" + (activeFilterCount() > 1 ? "s" : "") + " on"
    : "";

  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<div class="empty"><div class="empty-art">⌂</div><h3>No homes match those filters</h3>
       <p>Try a wider price range, fewer bedrooms, or clear all filters.</p>
       <button class="btn btn-primary" id="emptyClear">Clear all filters</button></div>`;

  const ec = $("#emptyClear");
  if (ec) ec.addEventListener("click", clearFilters);
  renderCompareBar();
}

function activeFilterCount() {
  let n = 0;
  if (state.q) n++;
  if (state.minPrice) n++;
  if (state.maxPrice) n++;
  if (state.beds) n++;
  if (state.baths) n++;
  if (state.types.size) n++;
  if (state.neighborhoods.size) n++;
  if (state.status) n++;
  if (state.savedOnly) n++;
  return n;
}

/* ---------- compare ---------- */
function renderCompareBar() {
  const bar = $("#compareBar");
  if (!compareIds.length) { bar.hidden = true; bar.innerHTML = ""; return; }
  const names = compareIds.map(id => LISTINGS.find(l => l.id === id)).filter(Boolean);
  bar.hidden = false;
  bar.innerHTML = `<span class="compare-label">Compare (${compareIds.length}/3):</span>
    ${names.map(l => `<span class="compare-chip">${esc(l.neighborhood)} · ${moneyShort(l.price)}
      <button data-uncompare="${l.id}" aria-label="Remove ${esc(l.title)} from compare">×</button></span>`).join("")}
    <button class="btn btn-primary btn-sm" id="openCompare" ${compareIds.length < 2 ? "disabled" : ""}>Compare now</button>
    <button class="btn btn-ghost btn-sm" id="clearCompare">Clear</button>`;
  $("#clearCompare").addEventListener("click", () => { compareIds = []; render(); });
  const oc = $("#openCompare");
  if (oc) oc.addEventListener("click", openCompare);
}

function openCompare() {
  const homes = compareIds.map(id => LISTINGS.find(l => l.id === id)).filter(Boolean);
  if (homes.length < 2) return;
  const row = (label, fn) => `<tr><th>${label}</th>${homes.map(h => `<td>${fn(h)}</td>`).join("")}</tr>`;
  const best = (vals, lower = true) => {
    const v = lower ? Math.min(...vals) : Math.max(...vals);
    return vals.map(x => x === v);
  };
  const prices = homes.map(h => h.price), ppsf = homes.map(h => Math.round(h.price / h.sqft));
  const priceBest = best(prices), ppsfBest = best(ppsf);
  $("#compareBody").innerHTML = `
    <tr><th></th>${homes.map(h => `<td><div class="cmp-art">${houseArt(h)}</div>
      <b>${esc(h.title)}</b><br><span class="muted">${esc(h.neighborhood)}</span></td>`).join("")}</tr>
    ${row("Price", h => money(h.price))}
    ${row("Price / sqft", (h, i) => (ppsfBest[homes.indexOf(h)] ? "★ " : "") + money(ppsf[homes.indexOf(h)]))}
    ${row("Bed / Bath", h => `${h.beds} bd / ${h.baths} ba`)}
    ${row("Living area", h => fmtInt(h.sqft) + " sqft")}
    ${row("Lot", h => h.lotSqft ? fmtInt(h.lotSqft) + " sqft" : "—")}
    ${row("Type", h => esc(h.type))}
    ${row("Year built", h => h.yearBuilt)}
    ${row("Parking", h => h.parking + " space" + (h.parking === 1 ? "" : "s"))}
    ${row("HOA", h => h.hoa ? money(h.hoa) + "/mo" : "None")}
    ${row("Days on market", h => h.daysOnMarket)}
    ${row("Est. monthly*", h => money(mortgage(h.price, 20, 6.5, 30, h.hoa).total) + "/mo")}`;
  $("#compareNote").textContent = "* Monthly estimate at 20% down, 6.5% rate, 30 years, incl. tax + insurance + HOA. ★ = lowest price per sqft.";
  openModal("#compareModal");
}

/* ---------- detail modal + in-modal mortgage ---------- */
let modalHome = null;
function openDetail(id) {
  const l = LISTINGS.find(x => x.id === id);
  if (!l) return;
  modalHome = l;
  const fav = favorites.has(l.id);
  $("#detailArt").innerHTML = houseArt(l);
  $("#detailTitle").textContent = l.title;
  $("#detailAddr").textContent = `${l.address} · ${l.neighborhood}, Atlanta, GA`;
  $("#detailPrice").innerHTML = `${money(l.price)} ${l.oldPrice ? `<span class="card-old">${money(l.oldPrice)}</span>` : ""}`;
  $("#detailMeta").innerHTML = `<span><b>${l.beds}</b> bd</span><span><b>${l.baths}</b> ba</span>
    <span><b>${fmtInt(l.sqft)}</b> sqft</span><span><b>${fmtInt(l.lotSqft || 0)}</b> lot sqft</span>
    <span>Built <b>${l.yearBuilt}</b></span><span><b>${l.parking}</b> parking</span>
    <span>HOA <b>${l.hoa ? money(l.hoa) + "/mo" : "None"}</b></span>
    <span><b>${l.daysOnMarket}</b> days on market</span>`;
  $("#detailDesc").textContent = l.desc;
  $("#detailFeatures").innerHTML = l.features.map(f => `<li>${esc(f)}</li>`).join("");
  const favBtn = $("#detailFav");
  favBtn.textContent = fav ? "♥ Saved" : "♡ Save this home";
  favBtn.classList.toggle("on", fav);
  favBtn.dataset.fav = l.id;
  const cmpBtn = $("#detailCompare");
  cmpBtn.textContent = compareIds.includes(l.id) ? "✓ In compare" : "+ Add to compare";
  cmpBtn.dataset.compare = l.id;
  updateModalMortgage();
  openModal("#detailModal");
}

function updateModalMortgage() {
  if (!modalHome) return;
  const down = +$("#mDown").value || 20, rate = +$("#mRate").value || 6.5, years = +$("#mYears").value || 30;
  const m = mortgage(modalHome.price, down, rate, years, modalHome.hoa);
  $("#mPrincipal").textContent = money(m.principal);
  $("#mPI").textContent = money(m.pi);
  $("#mTax").textContent = money(m.tax);
  $("#mIns").textContent = money(m.insurance);
  $("#mHoa").textContent = money(m.hoa);
  $("#mTotal").textContent = money(m.total) + "/mo";
}

/* ---------- standalone calculator ---------- */
function updateCalculator() {
  const price = +$("#cPrice").value || 0;
  const down = +$("#cDown").value || 20, rate = +$("#cRate").value || 6.5, years = +$("#cYears").value || 30;
  const hoa = +$("#cHoa").value || 0;
  if (!price) { $("#cTotal").textContent = "—"; return; }
  const m = mortgage(price, down, rate, years, hoa);
  $("#cPI").textContent = money(m.pi);
  $("#cTax").textContent = money(m.tax);
  $("#cIns").textContent = money(m.insurance);
  $("#cHoaOut").textContent = money(m.hoa);
  $("#cTotal").textContent = money(m.total) + "/mo";
  $("#cDownAmt").textContent = "Down payment: " + money(price * down / 100);
  const loan = $("#cLoanAmt");
  if (loan) loan.textContent = "Loan amount: " + money(m.principal);
}

/* ---------- modals ---------- */
function openModal(sel) { $(sel).classList.add("open"); document.body.style.overflow = "hidden"; }
function closeModal(el) { el.classList.remove("open"); document.body.style.overflow = ""; }

/* ---------- filters ---------- */
function clearFilters() {
  state.q = ""; state.minPrice = 0; state.maxPrice = 0; state.beds = 0; state.baths = 0;
  state.types.clear(); state.neighborhoods.clear(); state.status = ""; state.savedOnly = false;
  $("#searchInput").value = ""; $("#minPrice").value = ""; $("#maxPrice").value = "";
  $("#bedsSel").value = ""; $("#bathsSel").value = ""; $("#statusSel").value = "";
  $$("#typeChecks input").forEach(c => c.checked = false);
  $$("#hoodChecks input").forEach(c => c.checked = false);
  $("#savedOnly").checked = false;
  render();
}

function buildFilterOptions() {
  const prices = [0, 200000, 300000, 400000, 500000, 600000, 700000, 800000, 1000000, 1250000];
  const mk = (sel, label) => {
    sel.innerHTML = `<option value="">${label}</option>` + prices.filter(p => p > 0)
      .map(p => `<option value="${p}">${moneyShort(p)}</option>`).join("");
  };
  mk($("#minPrice"), "No min"); mk($("#maxPrice"), "No max");
  $("#typeChecks").innerHTML = TYPES.map(t =>
    `<label><input type="checkbox" value="${t}"> ${t} <span class="count">(${LISTINGS.filter(l => l.type === t).length})</span></label>`).join("");
  $("#hoodChecks").innerHTML = NEIGHBORHOODS.map(n =>
    `<label><input type="checkbox" value="${esc(n)}"> ${esc(n)} <span class="count">(${LISTINGS.filter(l => l.neighborhood === n).length})</span></label>`).join("");
}

/* ---------- events ---------- */
function bind() {
  let deb;
  $("#searchInput").addEventListener("input", e => {
    clearTimeout(deb);
    deb = setTimeout(() => { state.q = e.target.value; render(); }, 180);
  });
  $("#minPrice").addEventListener("change", e => { state.minPrice = +e.target.value || 0; render(); });
  $("#maxPrice").addEventListener("change", e => { state.maxPrice = +e.target.value || 0; render(); });
  $("#bedsSel").addEventListener("change", e => { state.beds = +e.target.value || 0; render(); });
  $("#bathsSel").addEventListener("change", e => { state.baths = +e.target.value || 0; render(); });
  $("#statusSel").addEventListener("change", e => { state.status = e.target.value; render(); });
  $("#sortSel").addEventListener("change", e => { state.sort = e.target.value; render(); });
  $("#savedOnly").addEventListener("change", e => { state.savedOnly = e.target.checked; render(); });
  $("#typeChecks").addEventListener("change", e => {
    e.target.checked ? state.types.add(e.target.value) : state.types.delete(e.target.value);
    render();
  });
  $("#hoodChecks").addEventListener("change", e => {
    e.target.checked ? state.neighborhoods.add(e.target.value) : state.neighborhoods.delete(e.target.value);
    render();
  });
  $("#clearFilters").addEventListener("click", clearFilters);

  // Delegated card actions
  $("#results").addEventListener("click", e => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      const id = +favBtn.dataset.fav;
      favorites.has(id) ? favorites.delete(id) : favorites.add(id);
      store.set("favorites", [...favorites]);
      render();
      return;
    }
    const cmpBtn = e.target.closest("[data-compare]");
    if (cmpBtn) { toggleCompare(+cmpBtn.dataset.compare); return; }
    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) { openDetail(+viewBtn.dataset.view); return; }
    const card = e.target.closest(".card");
    if (card && !e.target.closest("button")) openDetail(+card.dataset.id);
  });
  $("#compareBar").addEventListener("click", e => {
    const un = e.target.closest("[data-uncompare]");
    if (un) { compareIds = compareIds.filter(id => id !== +un.dataset.uncompare); render(); }
  });

  // Detail modal actions
  $("#detailFav").addEventListener("click", e => {
    const id = +e.currentTarget.dataset.fav;
    favorites.has(id) ? favorites.delete(id) : favorites.add(id);
    store.set("favorites", [...favorites]);
    openDetail(id); render();
  });
  $("#detailCompare").addEventListener("click", e => toggleCompare(+e.currentTarget.dataset.compare));
  ["mDown", "mRate", "mYears"].forEach(id => $("#" + id).addEventListener("input", updateModalMortgage));

  // Calculator
  ["cPrice", "cDown", "cRate", "cYears", "cHoa"].forEach(id =>
    $("#" + id).addEventListener("input", updateCalculator));
  $("#cPreset").addEventListener("click", () => {
    $("#cPrice").value = 550000; $("#cDown").value = 20; $("#cRate").value = 6.5;
    $("#cYears").value = 30; $("#cHoa").value = 0; updateCalculator();
  });

  // Modals: close buttons, backdrop, Escape
  $$("[data-close]").forEach(b => b.addEventListener("click", () => closeModal(b.closest(".modal"))));
  $$(".modal").forEach(m => m.addEventListener("click", e => { if (e.target === m) closeModal(m); }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") $$(".modal.open").forEach(closeModal);
  });

  // Mobile filter toggle
  $("#filterToggle").addEventListener("click", () => {
    $("#filters").classList.toggle("open");
    $("#filterToggle").textContent = $("#filters").classList.contains("open") ? "✕ Hide filters" : "☰ Filters";
  });
}

function toggleCompare(id) {
  if (compareIds.includes(id)) compareIds = compareIds.filter(x => x !== id);
  else if (compareIds.length < 3) compareIds.push(id);
  else { alert("You can compare up to 3 homes at a time. Remove one first."); return; }
  if (modalHome && modalHome.id === id) {
    const b = $("#detailCompare");
    b.textContent = compareIds.includes(id) ? "✓ In compare" : "+ Add to compare";
  }
  render();
}

/* ---------- init ---------- */
buildFilterOptions();
bind();
render();
updateCalculator();
