(function () {
  const T = window.TRIP;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ltr = (s) => `<span class="ltr">${esc(s)}</span>`;

  // Isolate Latin names and number ranges so they read correctly inside Hebrew text
  const L = "A-Za-zÀ-ÖØ-öø-ÿ";
  const RICH = new RegExp(
    `((?:\\d+\\s)?[${L}][${L}0-9'’.,&/ –€-]*[${L}0-9])` +
    `|(\\d+(?:[:.]\\d+)+(?:\\s?[–-]\\s?\\d+(?:[:.]\\d+)*)*|\\d+\\s?[–-]\\s?\\d+(?:[:.]\\d+)*)` +
    `|(\\d\\d(?: \\d\\d){4})`, "g");
  const rich = (s) => {
    s = String(s ?? ""); let out = "", last = 0, m;
    RICH.lastIndex = 0;
    while ((m = RICH.exec(s))) { out += esc(s.slice(last, m.index)) + `<bdi dir="ltr">${esc(m[0])}</bdi>`; last = m.index + m[0].length; }
    return out + esc(s.slice(last));
  };
  const img = (k, alt, cls = "") => `<img src="images/${esc(k)}.jpg" alt="${esc(alt)}" loading="lazy"${cls ? ` class="${cls}"` : ""}>`;
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem("trip26:" + k) || "{}"); } catch { return {}; } },
    set: (k, v) => { try { localStorage.setItem("trip26:" + k, JSON.stringify(v)); } catch {} }
  };
  const C = T.cities;
  const cityColor = (c) => (C[c] ? C[c].color : "var(--muted)");
  const dayById = (id) => T.days.find((d) => d.id === id);
  const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  // Official website link
  const web = (u, label) => (u ? `<a class="web" href="${esc(u)}" target="_blank" rel="noopener">${label || "אתר רשמי"}</a>` : "");
  const pin = (q) => (q ? `<a class="gm" href="${mapUrl(q)}" target="_blank" rel="noopener">Google Maps</a>` : "");
  // Walking route through the places of a part / day, in order
  function routeLink(pts, label) {
    const p = pts.filter((q, i) => q && q !== pts[i - 1]);
    if (p.length < 2) return "";
    const e = encodeURIComponent;
    const url = `https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=${e(p[0])}&destination=${e(p[p.length - 1])}` +
      (p.length > 2 ? `&waypoints=${p.slice(1, -1).map(e).join("%7C")}` : "");
    return `<a class="route-link" href="${url}" target="_blank" rel="noopener">🗺️ ${esc(label)} <small>(${p.length} עצירות)</small></a>`;
  }

  // Paris local time
  function parisNow() {
    const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    const g = (t) => p.find((x) => x.type === t).value;
    return { year: g("year"), dm: `${g("day")}.${g("month")}`, min: (+g("hour") % 24) * 60 + +g("minute") };
  }
  const now = parisNow();
  const isToday = (dm) => now.year === "2026" && now.dm === dm;
  const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

  /* ---------- Header ---------- */
  $("h1").innerHTML = `${esc(T.title)} <em>${esc(T.titleEm)}</em>`;
  // Countdown by calendar days in Israel time (the flight leaves Tel Aviv); refreshes itself
  function countdownText() {
    const il = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem" }).format(d);
    const start = new Date(T.start), end = new Date("2026-12-29T16:30:00+02:00"), t = new Date();
    const days = Math.round((Date.parse(il(start)) - Date.parse(il(t))) / 86400000);
    if (t >= end) return "הטיול הסתיים ✨";
    if (t >= start) return "אנחנו בטיול 🎄";
    if (days === 0) return "טסים היום ✈️";
    if (days === 1) return "מחר טסים ✈️";
    return `עוד ${days} ימים לטיסה`;
  }
  function renderSub() {
    $("sub").innerHTML = `<span>${rich(T.dates)}</span><span>${esc(T.travelers)}</span><span id="countdown">${esc(countdownText())}</span>`;
  }
  renderSub();
  setInterval(() => { const el = document.getElementById("countdown"); if (el && el.textContent !== countdownText()) renderSub(); }, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) renderSub(); });
  $("route").innerHTML = Object.entries(C).map(([k, c]) =>
    `<li><a href="#${k}" style="--c:${c.color}"><b>${esc(c.name)}</b><span>${ltr(c.dates)} · ${esc(c.nights)}</span></a></li>`).join("");

  const todoState = store.get("todos");
  function renderStats() {
    const open = T.todos.filter((t) => !todoState[t.id]).length;
    const all = T.days.flatMap((d) => d.items || d.parts.flatMap((p) => p.rows));
    const booked = all.filter((i) => i.status === "booked").length;
    const tobook = all.filter((i) => i.status === "tobook").length;
    $("stats").innerHTML =
      `<span>7 ימים · 3 ערים</span><span class="g"><strong>${booked}</strong> הוזמנו</span>` +
      `<span class="w"><strong>${tobook}</strong> להזמין</span><span><strong>${open}</strong> משימות פתוחות</span>`;
  }
  renderStats();

  /* ---------- Tabs ---------- */
  const TABS = [
    ["days", "תכנון ימים"], ["strasbourg", "שטרסבורג"], ["colmar", "קולמר"], ["paris", "פריז"],
    ["markets", "שווקים"], ["food", "מסעדות"], ["stay", "לינה"], ["weather", "מזג אוויר"], ["pack", "מה לארוז"]
  ];

  // Notes as numbered points: one sentence per line
  const splitPts = (t) => (Array.isArray(t) ? t : String(t).split(/(?<=[.!?])\s+(?=[^\s\d])|;\s+/)).map((x) => String(x).trim().replace(/\.$/, "")).filter(Boolean);
  function pts(items, cls = "") {
    const a = [].concat(...items.filter(Boolean).map((x) => (typeof x === "string" ? splitPts(x) : Array.isArray(x) ? x : splitPts(x.v).map((y, i) => (i ? y : { k: x.k, v: y })))));
    if (!a.length) return "";
    const li = (x) => (typeof x === "string" ? rich(x) : `<b>${esc(x.k)}:</b> ${rich(x.v)}`);
    return a.length === 1 ? `<div class="pt1 ${cls}">${li(a[0])}</div>` : `<ol class="pts ${cls}">${a.map((x) => `<li>${li(x)}</li>`).join("")}</ol>`;
  }
  const kv = (k, v) => (v ? { k, v } : null);

  /* ---------- Pieces ---------- */
  const priTag = { "חובה": "must", "גבוהה": "high" };
  const statusTag = { booked: ["booked", "הוזמן"], tobook: ["tobook", "להזמין"], plan: ["", "בתכנית"], idea: ["", "רעיון"] };
  const kindName = { transport: "תחבורה", stay: "לינה", sight: "אטרקציה", market: "שוק", food: "אוכל" };

  function row(r, d) {
    let isNow = false;
    if (isToday(d.date) && r.t) {
      const s = toMin(r.t), e = r.end ? toMin(r.end) : s + 30;
      isNow = now.min >= s && now.min < e;
    }
    const st = statusTag[r.status];
    const tags = [
      st ? `<span class="tag ${st[0]}">${st[1]}</span>` : "",
      r.pri ? `<span class="tag ${priTag[r.pri] || ""}">${esc(r.pri)}</span>` : "",
      r.show ? `<span class="tag show">מופע אור</span>` : "",
      r.walk ? `<span class="tag">🚶 ${esc(r.walk)}</span>` : "",
      r.unverified ? `<span class="tag warn">לא אומת: ${rich(r.unverified)}</span>` : ""
    ].join("");
    return `<li class="row${isNow ? " now" : ""}">
      <div class="t">${r.t ? ltr(r.t) : ""}${r.end ? `<span class="t-end">${ltr("עד " + r.end)}</span>` : ""}</div>
      <div class="body">
        <div class="ttl">${r.kind ? `<span class="kind ${r.kind}">${kindName[r.kind]}</span>` : ""}${rich(r.what)}</div>
        ${r.place ? `<div class="plc">${rich(r.place)}</div>` : ""}
        ${r.note ? pts([r.note], "nts") : ""}
        ${r.notes ? `<div class="nlist">${r.notesTitle ? `<b>${esc(r.notesTitle)}:</b>` : ""}<ul>${r.notes.map((n) => `<li>${rich(n)}</li>`).join("")}</ul></div>` : ""}
        ${r.guide ? `<button type="button" class="guide-btn" data-guide aria-expanded="false">🧭 איך מגיעים? הסבר עם תמונות</button>` : ""}
        ${r.hours ? `<div class="fact"><b>שעות:</b> ${rich(r.hours)}</div>` : ""}
        ${r.map || r.tel || r.site ? `<div class="links">${pin(r.map)}${web(r.site)}${r.tel ? `<a class="call" href="tel:${esc(r.tel)}">📞 להתקשר להזמנה</a>` : ""}</div>` : ""}
        ${tags ? `<div class="tags">${tags}</div>` : ""}
      </div>
      ${r.img ? img(r.img, r.what, "thumb") : "<span></span>"}
      ${r.guide ? guidePanel(T.guides[r.guide]) : ""}
    </li>`;
  }

  function guidePanel(g) {
    return `<div class="guide" hidden>
      <h3>${esc(g.title)}</h3>
      <p>${rich(g.intro)} <span class="tag warn">לא אומת: ${rich(g.unverified)}</span></p>
      <ol class="steps">${g.steps.map((st) => `
        <li class="step">${img(st.img, st.title)}
          <div><b>${rich(st.title)}</b><p>${rich(st.text)}</p>${st.warn ? `<p class="swarn">⚠️ ${rich(st.warn)}</p>` : ""}</div>
        </li>`).join("")}</ol>
      ${g.alt ? `<p class="galt">${rich(g.alt)}</p>` : ""}
      <p class="gsrc">מקורות: ${g.sources.map((x) => `<a href="${esc(x.url)}" target="_blank" rel="noopener">${rich(x.name)}</a>`).join(" · ")}</p>
    </div>`;
  }

  function mealBox(kind, m) {
    if (!m) return "";
    const st = statusTag[m.status];
    const label = kind === "lunch" ? "☀️ ארוחת צהריים" : "🌙 ארוחת ערב";
    return `<section class="meal ${kind}${m.img ? " has-img" : ""}">
      ${m.img ? img(m.img, m.where, "meal-img") : ""}
      <div class="meal-h"><span>${label}</span>${m.time ? ltr(m.time) : ""}</div>
      <div class="meal-where">${rich(m.where)}</div>
      ${m.alt ? `<div class="meal-alt">${rich(m.alt)}</div>` : ""}
      <div class="meal-order"><b>${m.orderTitle ? rich(m.orderTitle) : "מה להזמין"}:</b>
        ${m.order ? `<ul>${m.order.map((o) => `<li>${rich(o)}</li>`).join("")}</ul>` : ` <span class="muted">עוד לא נבחר</span>`}
      </div>
      ${m.note ? pts([m.note], "meal-note") : ""}
      <div class="tags">${st ? `<span class="tag ${st[0]}">${st[1]}</span>` : ""}${m.unverified ? `<span class="tag warn">לא אומת: ${rich(m.unverified)}</span>` : ""}${m.tel ? `<a class="call" href="tel:${esc(m.tel)}">📞 להתקשר</a>` : ""}${pin(m.map)}${web(m.site)}</div>
    </section>`;
  }
  // Put lunch and dinner into the timeline by their time slot (m.at)
  // Numbered stops for the day map: one per place (consecutive repeats merged)
  const STOPS = {};
  function addStop(S, d, map, info) {
    if (!S || !map) return "";
    const last = S[S.length - 1];
    if (last && last.map === map) return last.id;
    const id = `${d.id}-st${S.length + 1}`;
    S.push(Object.assign({ id, n: S.length + 1, map, day: d.id }, info));
    return id;
  }
  const tagId = (html, id) => (id ? html.replace("<li", `<li id="${id}"`) : html);

  function withMeals(rows, d, from, to, S) {
    const m = (T.meals || {})[d.id] || {};
    const ms = ["lunch", "dinner"].filter((k) => m[k] && m[k].at >= from && m[k].at < to)
      .map((k) => ({ k, m: m[k] })).sort((a, b) => a.m.at.localeCompare(b.m.at));
    let out = "";
    const pts = [];
    const flush = (t) => { while (ms.length && (t === null || ms[0].m.at < t)) {
      const x = ms.shift();
      const sid = addStop(S, d, x.m.map, { t: x.m.time || x.m.at, kind: x.k, label: (x.k === "lunch" ? "ארוחת צהריים: " : "ארוחת ערב: ") + x.m.where, note: x.m.note, site: x.m.site });
      out += tagId(`<li class="meal-row">${mealBox(x.k, x.m)}</li>`, sid); if (x.m.map) pts.push(x.m.map);
    } };
    rows.forEach((r) => {
      flush(r.t || "99:99");
      const sid = r.map && r.kind !== "transport" ? addStop(S, d, r.map, { t: r.t + (r.end ? "–" + r.end : ""), kind: r.kind, label: r.what, note: r.note, site: r.site }) : "";
      out += tagId(row(r, d), sid);
      if (r.map && r.kind !== "transport") pts.push(r.map);
    });
    flush(null);
    return { html: out, pts };
  }

  function restCard(r) {
    const st = statusTag[r.status];
    return `<article class="pcard" style="--c:${cityColor(r.city)}">${img(r.img, r.name)}
      <div class="in">
        <span class="when">${rich(r.type)}${r.when ? " · " + rich(r.when) : ""}</span>
        <h3>${rich(r.name)}</h3>
        ${r.addr ? `<a class="lnk" href="${mapUrl(r.name + ", " + r.addr)}" target="_blank" rel="noopener">📍 ${ltr(r.addr)}</a>` : r.map ? `<div class="links">${pin(r.map)}</div>` : ""}
        ${r.order ? `<div class="s"><b>מה להזמין:</b><ul>${r.order.map((o) => `<li>${rich(o)}</li>`).join("")}</ul></div>` : ""}
        ${pts([r.note, kv("שעות", r.hours)], "s")}
        ${r.menu ? `<details class="menu"><summary>${rich(r.menuTitle)}</summary><ul>${r.menu.map((m) => `<li>${rich(m)}</li>`).join("")}</ul></details>` : ""}
        <div class="tags">${st ? `<span class="tag ${st[0]}">${st[1]}</span>` : ""}${r.slot ? `<span class="tag">משבצת פתוחה</span>` : ""}${r.unverified ? `<span class="tag warn">לא אומת: ${rich(r.unverified)}</span>` : ""}</div>
        <div class="acts">${r.tel ? `<a class="lnk" href="tel:${esc(r.tel)}">📞 להתקשר</a>` : ""}${web(r.site)}${r.link && r.link !== r.site ? `<a class="lnk" href="${esc(r.link)}" target="_blank" rel="noopener">${esc(r.linkLabel || "לתפריט ←")}</a>` : ""}</div>
      </div></article>`;
  }

  /* ---------- Day map ---------- */
  const notes = store.get("notes");
  const G = window.GEO || {}, ROUTES = window.ROUTES || {};
  const stopsOnMap = (S) => S.filter((x) => G[x.map]);
  function dayMapBox(d, S) {
    const on = stopsOnMap(S);
    if (!on.length) return "";
    const off = S.filter((x) => !G[x.map]);
    return `<section class="daymap" data-day="${d.id}">
      <h3>🗺️ המסלול של היום</h3>
      <p class="hint">${ROUTES[d.id] && ROUTES[d.id].city ? `הנקודות ב${esc(C[ROUTES[d.id].city].name)}. ` : ""}הקו הוא דרך הליכה משוערת בין הנקודות לפי הסדר. לוחצים על מספר כדי לראות פרטים ולהוסיף הערה.</p>
      <div class="dm-map" id="map-${d.id}"></div>
      <div class="dm-detail" hidden></div>
      <ol class="dm-list">${on.map((x) => `<li><button type="button" class="dm-stop${notes[x.id] ? " has-note" : ""}" data-stop="${x.id}"><b>${x.n}</b><span class="dm-t">${ltr(x.t || "")}</span><span class="dm-l">${rich(x.label)}</span></button></li>`).join("")}</ol>
      ${off.length ? `<p class="hint">לא על המפה: ${off.map((x) => rich(x.label)).join(", ")}</p>` : ""}
    </section>`;
  }
  function stopDetail(x) {
    return `<div class="dm-box" style="--c:${cityColor(dayById(x.day).city)}">
      <div class="dm-head"><b class="dm-n">${x.n}</b><div><span class="dm-t">${ltr(x.t || "")}</span><h4>${rich(x.label)}</h4></div>
        <button type="button" class="dm-x" data-close aria-label="סגירה">✕</button></div>
      ${x.note ? pts([x.note], "s") : ""}
      <div class="links">${pin(x.map)}${web(x.site)}</div>
      <label class="dm-note-l" for="note-${x.id}">📝 ההערה שלי</label>
      <textarea id="note-${x.id}" class="dm-note" rows="3" placeholder="לכתוב כאן הערה...">${esc(notes[x.id] || "")}</textarea>
      <div class="dm-acts">
        <button type="button" class="btn dm-save" data-save="${x.id}">שמירה</button>
        <a class="btn dm-jump" href="#${x.id}" data-jump="${x.id}">↑ לשורה בלו"ז</a>
        <span class="dm-saved" hidden>נשמר ✓</span>
      </div>
      <p class="dm-hint">ההערות נשמרות בדפדפן במכשיר הזה בלבד.</p>
    </div>`;
  }
  function decodePoly(str) {
    let i = 0, lat = 0, lng = 0; const out = [];
    while (i < str.length) {
      for (const k of [0, 1]) {
        let b, shift = 0, res = 0;
        do { b = str.charCodeAt(i++) - 63; res |= (b & 31) << shift; shift += 5; } while (b >= 32);
        const v = res & 1 ? ~(res >> 1) : res >> 1;
        if (k === 0) lat += v; else lng += v;
      }
      out.push([lat / 1e5, lng / 1e5]);
    }
    return out;
  }
  const MAPS = {};
  function initMaps() {
    const LF = window.L; if (!LF || !LF.map) return;
    document.querySelectorAll(".daymap").forEach((box) => {
      const id = box.dataset.day, el = box.querySelector(".dm-map");
      if (!el || el._leaflet_id) return;
      const on = stopsOnMap(STOPS[id] || []);
      const map = LF.map(el, { scrollWheelZoom: false, tap: true });
      LF.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
      const col = getComputedStyle(box.closest(".day") || box).getPropertyValue("--c").trim() || "#b3282d";
      const r = ROUTES[id];
      // The saved walking route is used only if it was made for exactly these stops;
      // otherwise (the schedule changed) draw straight lines between the stops in order.
      const inCity = on.filter((x) => !r || !r.city || near(G[x.map], r.city));
      const seq = inCity.map((x) => x.map).filter((m, i, a) => i === 0 || m !== a[i - 1]);
      if (r && r.poly && r.stops && r.stops.join("|") === seq.join("|")) {
        LF.polyline(decodePoly(r.poly), { color: "#1f4e8c", weight: 4, opacity: 0.75 }).addTo(map);
      } else if (seq.length > 1) {
        LF.polyline(seq.map((m) => G[m]), { color: "#1f4e8c", weight: 3, opacity: 0.7, dashArray: "6 8" }).addTo(map);
      }
      const markers = {}, byPlace = {};
      on.forEach((x) => (byPlace[x.map] = byPlace[x.map] || []).push(x));
      Object.values(byPlace).forEach((g) => {
        const lbl = g.map((x) => x.n).join("·"), w = Math.max(28, 10 + lbl.length * 8);
        const m = LF.marker(G[g[0].map], { icon: LF.divIcon({ className: "dm-pin", html: `<span style="width:${w}px">${lbl}</span>`, iconSize: [w, 28], iconAnchor: [w / 2, 14] }), title: g.map((x) => x.label).join(" / ") });
        let k = 0;
        m.on("click", () => { openStop(box, g[k % g.length].id); k++; });
        m.addTo(map); g.forEach((x) => (markers[x.id] = m));
      });
      const pts = on.filter((x) => !r || !r.city || near(G[x.map], r.city)).map((x) => G[x.map]);
      const bounds = LF.latLngBounds(pts.length ? pts : on.map((x) => G[x.map]));
      const fit = () => { map.invalidateSize(); if (pts.length > 1) map.fitBounds(bounds, { padding: [20, 20], maxZoom: 17 }); else map.setView(bounds.getCenter(), 16); };
      fit(); setTimeout(fit, 250);
      MAPS[id] = { map, markers };
    });
  }
  const CITY_C = { strasbourg: [48.5839, 7.7455], colmar: [48.0794, 7.3585], paris: [48.8566, 2.3522] };
  const near = (p, c) => Math.hypot(p[0] - CITY_C[c][0], p[1] - CITY_C[c][1]) < 0.25;
  function openStop(box, sid) {
    const day = box.dataset.day;
    const x = (STOPS[day] || []).find((s) => s.id === sid); if (!x) return;
    const det = box.querySelector(".dm-detail");
    det.innerHTML = stopDetail(x); det.hidden = false;
    box.querySelectorAll(".dm-stop").forEach((b) => b.classList.toggle("on", b.dataset.stop === sid));
    const mm = MAPS[day]; if (mm && mm.markers[sid]) mm.map.panTo(G[x.map]);
    det.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function dayHead(d, link) {
    const cities = [d.city, d.city2].filter(Boolean).map((c) => C[c].name).join(" ← ");
    const inner = `
      <div class="day-date"><span class="n">${esc(d.n)}</span><span class="w">${esc(d.weekday)}</span></div>
      <div class="day-meta">
        <span class="city-tag">${esc(cities)}${isToday(d.date) ? " · היום" : ""}</span>
        <h2>${rich(d.title)}</h2>
        ${d.note ? pts([d.note]) : ""}
      </div>`;
    return link ? `<a class="day-head" href="#days/${d.id}">${inner}<span class="day-more">לתכנון המלא ←</span></a>` : `<div class="day-head">${inner}</div>`;
  }

  function dayCard(d, opts = {}) {
    let body = "";
    if (!opts.compact) {
      if (d.alert) body += `<div class="day-alert">⚠️ ${rich(d.alert)}</div>`;
      if (d.facts) body += `<div class="day-facts">${d.facts.map((f) => `<span>${rich(f)}</span>`).join("")}</div>`;
      let rows = "";
      const S = (STOPS[d.id] = []);
      if (d.parts) {
        rows = d.parts.map((p, i) => {
          const [from, to] = p.range.split("–");
          const w = withMeals(p.rows, d, from, i === d.parts.length - 1 ? "99:99" : to, S);
          return `<li class="part"><div class="part-t">${esc(p.name)}: ${esc(p.title)} ${ltr(p.range)}</div>${routeLink(w.pts, "מסלול הליכה לחלק הזה")}</li>` + w.html;
        }).join("");
      } else {
        const w = withMeals(d.items, d, "00:00", "99:99", S);
        const rl = routeLink(w.pts, "מסלול הליכה של היום");
        rows = (rl ? `<li class="part route-only">${rl}</li>` : "") + w.html;
      }
      body += `<ol class="rows">${rows}</ol>`;
      if (d.open) body += `<div class="day-open">🗺️ שאר היום עוד פתוח לתכנון</div>`;
      body += dayMapBox(d, S);
    }
    return `<article class="day" id="${d.id}" style="--c:${cityColor(d.city)}">${dayHead(d, opts.compact)}${body}</article>`;
  }

  function todosCard() {
    const items = T.todos.map((t) => `
      <div class="todo${todoState[t.id] ? " done" : ""}">
        <input type="checkbox" id="td-${t.id}" data-todo="${t.id}" ${todoState[t.id] ? "checked" : ""}>
        <label for="td-${t.id}">${rich(t.text)}</label>
        ${t.due ? `<span class="due">${ltr("עד " + t.due)}</span>` : ""}
      </div>`).join("");
    return `<section class="card todos"><h3>✅ לסגור לפני הטיול</h3>${items}</section>`;
  }

  function weatherCard(w) {
    const d = T.days.find((x) => x.date === w.date);
    const kind = w.kind === "forecast"
      ? `<span class="tag warn">תחזית${w.updated ? " מ-" + esc(w.updated) : ""}</span>`
      : `<span class="tag">ממוצע רב-שנתי, לא תחזית</span>`;
    let extra = "";
    if (w.caveat || w.wear || w.rainplan) {
      extra = `<div class="wx-extra">
        ${w.caveat ? `<p class="wx-note">${rich(w.caveat)}</p>` : ""}
        ${w.wear ? `<b>מה ללבוש</b><ul>${w.wear.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
        ${w.rainplan ? `<b>אם יורד גשם</b><ul>${w.rainplan.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}
      </div>`;
    }
    return `<article class="day" style="--c:${cityColor(w.city)}">
      <div class="wx-top">
        <div class="day-date"><span class="n">${esc(d ? d.n : "")}</span><span class="w">${esc(d ? d.weekday : "")}</span></div>
        <div class="wx-body">
          <span class="city-tag">${esc(C[w.city].name)}</span>
          <p>${rich(w.cond)}</p>
          <div class="tags">${kind}</div>
        </div>
        <div class="wx-t">${w.hi}°<span> / ${w.lo}°</span></div>
      </div>
      <div class="wx-cells">
        <div class="wx-cell"><small>סיכוי לגשם</small><b>${ltr(w.rain + "%")}</b></div>
        <div class="wx-cell"><small>אור יום</small><b>${ltr(w.light)}</b></div>
        <div class="wx-cell"><small>מעלות</small><b>${ltr(w.lo + "° – " + w.hi + "°")}</b></div>
      </div>${extra}
    </article>`;
  }

  function hotelCard(h) {
    const c = C[h.city];
    return `<article class="pcard" style="--c:${c.color}">${img(h.img, h.name)}
      <div class="in">
        <span class="when">${esc(c.name)} · ${ltr(h.dates)} · ${esc(h.nights)}</span>
        <h3 dir="ltr" style="text-align:right">${esc(h.name)}</h3>
        <a class="lnk" href="${mapUrl(h.name + ", " + h.addr)}" target="_blank" rel="noopener">📍 ${ltr(h.addr)}</a>
        ${h.site ? `<div class="links">${web(h.site, "אתר המלון")}</div>` : ""}
        <div class="tags"><span class="tag booked">הוזמן ואושר</span></div>
        ${h.notes ? `<ul>${h.notes.map((n) => `<li>${rich(n)}</li>`).join("")}</ul>` : ""}
      </div></article>`;
  }

  function pickCard(p) {
    return `<article class="pcard" style="--c:${cityColor(p.city)}">${img(p.img, p.name)}
      <div class="in">
        <h3>${rich(p.name)}</h3>
        <span class="when">${rich(p.when)}</span>
        <span class="s">${rich(p.why)}</span>
        ${p.unverified ? `<div class="tags"><span class="tag warn">לא אומת: ${rich(p.unverified)}</span></div>` : ""}
        <div class="links">${pin(p.map)}</div>
      </div></article>`;
  }

  function foodsBlock() {
    const tasted = store.get("foods");
    const n = T.foods.filter((f) => tasted[f.id]).length;
    return `<h2 class="sect">🥨 מאכלים לטעום <span class="tag" style="background:var(--surface)">טעמנו ${n} מתוך ${T.foods.length}</span></h2>
      <div class="cards sm food">${T.foods.map((f) => `
        <article class="pcard${tasted[f.id] ? " tasted" : ""}" style="--c:var(--colmar)">${img(f.img, f.name)}
          <div class="in">
            <h3 dir="ltr" style="text-align:right;font-size:16px">${esc(f.name)}</h3>
            <span class="s">${esc(f.he)}</span>
            <label class="chk"><input type="checkbox" data-food="${f.id}" ${tasted[f.id] ? "checked" : ""}> טעמנו</label>
          </div></article>`).join("")}</div>`;
  }

  /* ---------- Views ---------- */
  function viewDays(sel) {
    const chips = `<div class="chips">
      <a class="chip txt${!sel ? " on" : ""}" href="#days">כל הימים</a>
      ${T.days.map((d) => `<a class="chip${sel === d.id ? " on" : ""}" style="--c:${cityColor(d.city)}" href="#days/${d.id}"><b>${esc(d.n)}</b>${esc(d.weekday)}</a>`).join("")}
    </div>`;
    if (!sel) {
      return chips + `<p class="hint">לוחצים על יום כדי לראות את התכנון שלו בנפרד.</p>` +
        T.days.map((d) => `<div id="all-${d.id}">${dayCard(d, { compact: true })}</div>`).join("") + todosCard();
    }
    const i = T.days.findIndex((d) => d.id === sel);
    const d = T.days[i];
    const prev = T.days[i - 1], next = T.days[i + 1];
    const pager = `<a class="btn back-all" href="#days" data-from="${d.id}">→ חזרה לכל הימים</a>
    <div class="pager">
      ${prev ? `<a class="btn" href="#days/${prev.id}">→ יום קודם: ${esc(prev.date)}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="#days/${next.id}">יום הבא: ${esc(next.date)} ←</a>` : "<span></span>"}
    </div>`;
    return chips + pager + dayCard(d);
  }

  function viewCity(key) {
    const c = C[key];
    const hotel = T.hotels.find((h) => h.city === key);
    const wx = T.weather.filter((w) => c.days.some((id) => dayById(id).date === w.date));
    let html = `<section class="banner" style="--c:${c.color};background-image:url('images/${c.img}.jpg')">
        <div class="in"><h2>${esc(c.name)}</h2><p>${ltr(c.dates)} · ${esc(c.nights)}</p></div>
      </section>
      <div class="minirow" style="--c:${c.color}">
        <a class="mini" href="#stay"><b>🏨 <span dir="ltr">${esc(hotel.name)}</span></b><span>${ltr(hotel.addr)}</span></a>
        ${wx.map((w) => `<a class="mini" href="#weather"><b>${esc(w.date)} · ${ltr(w.hi + "° / " + w.lo + "°")}</b><span>${rich(w.cond)}</span></a>`).join("")}
        <a class="mini" href="#markets/${key}"><b>🎄 שווקים ב${esc(c.name)}</b><span>שעות פתיחה ותמונות</span></a>
      </div>`;
    html += c.days.map((id) => dayCard(dayById(id))).join("");
    if (key === "strasbourg") {
      html += `<h2 class="sect">✨ רחובות מקושטים</h2><p class="hint">לעבור בהם בדרך, לא עצירות.</p>
        <div class="cards sm">${T.streets.map((s) => `<article class="pcard" style="--c:var(--gold)">${img(s.img, s.name)}<div class="in"><h3 dir="ltr" style="text-align:right;font-size:16px">${esc(s.name)}</h3><div class="links">${pin(s.map)}</div></div></article>`).join("")}</div>`;
      html += foodsBlock();
    }
    return html;
  }

  function viewMarkets(key) {
    key = C[key] ? key : "";
    const cities = key ? [key] : Object.keys(C);
    const chips = `<div class="chips"><a class="chip txt${!key ? " on" : ""}" href="#markets">כל הערים</a>${Object.entries(C).map(([k, x]) =>
      `<a class="chip txt${k === key ? " on" : ""}" style="--c:${x.color}" href="#markets/${k}">${esc(x.name)}</a>`).join("")}</div>`;
    const D = T.days.filter((d) => d.id !== "d29"); // 29.12: flight home, no markets
    const ncol = D.length + 1;
    // Details row (picture + location), shown only after a click on the name
    const details = (id, x, extra, cols) => `<tr class="mk-detail" id="${id}" hidden><td colspan="${cols || ncol}">
      <div class="mk-box" style="--c:${cityColor(x.city)}">
        ${img(x.img, x.name, "mk-img")}
        <div class="mk-info">
          <h3>${rich(x.name)}</h3>
          ${extra || ""}
          <div class="links">${pin(x.map)}${web(x.site || x.link, x.site2 ? "Riquewihr" : "")}${web(x.site2, "Kaysersberg")}</div>
        </div>
        ${x.map ? `<iframe class="mk-map" data-src="https://maps.google.com/maps?q=${encodeURIComponent(x.map)}&z=15&output=embed" title="מפה: ${esc(x.map)}" loading="lazy"></iframe>` : ""}
      </div></td></tr>`;
    const nameCell = (id, x, sub, pre) => `<th class="nm" style="--c:${cityColor(x.city)}">
      ${pre || ""}<button class="mk-name" data-open="${id}" aria-expanded="false">${rich(x.name)}</button>
      ${sub ? `<span class="mk-sub">${rich(sub)}</span>` : ""}
      <button class="mk-open" data-open="${id}" aria-expanded="false">תמונות ומיקום</button></th>`;
    const WORTH = { 3: ["חובה", "⭐⭐⭐"], 2: ["שווה מאוד", "⭐⭐"], 1: ["אם יש זמן", "⭐"], 0: ["לא פתוח כשאנחנו שם", "—"] };
    let n = 0;
    const tables = cities.map((ck) => {
      const list = T.markets.filter((m) => m.city === ck).sort((x, y) => (y.score || 0) - (x.score || 0));
      if (!list.length) return "";
      const days = D.filter((d) => d.city === ck);
      const cols = days.length + 1;
      const head = `<thead><tr><th class="nm">שוק</th>${days.map((d) => `<th><b>${esc(d.n)}.12</b>${esc(d.weekday)}</th>`).join("")}</tr></thead>`;
      const rows = list.map((m, i) => {
        const id = `mk${n++}`;
        const w = WORTH[m.score || 0];
        const pre = `<span class="mk-rank"><b>${i + 1}</b> <span class="mk-stars">${w[1]}</span> <span class="mk-worth w${m.score || 0}">${w[0]}</span></span>`;
        return `<tr class="mk-row">${nameCell(id, m, "", pre)}${days.map((d) => {
          const v = m.hours[d.date] || "לאמת";
          return `<td class="here${v === "סגור" ? " closed" : ""}" style="--c:${cityColor(m.city)}">${rich(v)}</td>`;
        }).join("")}</tr>` + details(id, m, `${pts([m.why, m.note], "s")}${m.unverified ? `<div class="tags"><span class="tag warn">לא אומת: ${rich(m.unverified)}</span></div>` : ""}`, cols);
      }).join("");
      return `<h3 class="mk-city-h" style="--c:${cityColor(ck)}">${esc(C[ck].name)} <span>${list.length} שווקים · ${esc(C[ck].dates)}</span></h3>
        <div class="tbl-wrap"><table class="mk mk-c">${head}<tbody>${rows}</tbody></table></div>`;
    }).join("");
    return chips +
      `<h2 class="sect">🎄 השווקים ושעות הפתיחה</h2><p class="hint">כל שורה היא שוק אחד, מסודר בכל עיר לפי כמה שווה לראות אותו (הדירוג הוא ההמלצה שלנו). העמודות הן הימים שבהם אנחנו באותה עיר. לוחצים על שם של שוק כדי לראות למה כדאי, תמונה ומיקום. "לאמת" ו"לא פורסם" עוד צריכים בדיקה.</p>` +
      tables;
  }

  function recCard(r, i) {
    return `<article class="rec" style="--c:${cityColor(r.city)}">
      <div class="rec-top"><b class="rec-n">${i + 1}</b><div><h3>${rich(r.name)}</h3><span class="when">${rich(r.type)}${r.area ? " · " + rich(r.area) : ""}</span></div></div>
      ${r.rating ? `<div class="rec-rate">${r.rating.split(" · ").map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
      ${pts([r.why, kv("בלי חזיר", r.order), kv("מחיר", r.price), kv("שעות", r.open), kv("הזמנה", r.book)], "s")}
      ${r.addr ? `<a class="lnk" href="${mapUrl(r.name + ", " + r.addr)}" target="_blank" rel="noopener">📍 ${ltr(r.addr)}</a>` : ""}
      ${r.unverified ? `<div class="tags"><span class="tag warn">לא אומת: ${rich(r.unverified)}</span></div>` : ""}
      <div class="acts">${r.addr ? pin(r.name + ", " + r.addr) : ""}${web(r.site)}${r.tel ? `<a class="lnk" href="tel:${esc(r.tel)}">📞 להתקשר</a>` : ""}</div>
    </article>`;
  }

  function viewFood(key) {
    key = C[key] ? key : "strasbourg";
    const c = C[key];
    const chips = `<div class="chips">${Object.entries(C).map(([k, x]) =>
      `<a class="chip txt${k === key ? " on" : ""}" style="--c:${x.color}" href="#food/${k}">${esc(x.name)}</a>`).join("")}</div>`;
    const all = T.restaurants.filter((r) => r.city === key);
    const sched = all.filter((r) => r.when);
    const extra = all.filter((r) => !r.when);
    const recs = (T.recs || []).filter((r) => r.city === key);
    return chips +
      `<h2 class="sect">🗓️ חלק א': מה שכבר בלו"ז</h2>
      <p class="hint">מסעדות ומשבצות ארוחה שכבר משובצות בתכנון הימים, כולל חלופות ומשבצות שעוד צריך לסגור.</p>
      <div class="cards">${sched.map(restCard).join("")}</div>` +
      `<h2 class="sect">⭐ חלק ב': הכי מדורגות ושוות באזור</h2>
      <p class="hint">מחקר לפי האזורים שבהם אנחנו נמצאים ב${esc(c.name)}, מסודר לפי כמה חזק ממליצים עליהן (מישלן, דירוגים ומדריכים). הדירוגים והשעות כפי שהופיעו במקור ב-13.12. מה שלא נמצא במקור מסומן "לא אומת". אפשר להשתמש בהן כדי לסגור משבצות פתוחות בחלק א'.</p>
      <div class="recs">${recs.map(recCard).join("")}</div>` +
      (extra.length ? `<h3 class="sub">עוד רעיונות שכבר היו ברשימה</h3><div class="cards">${extra.map(restCard).join("")}</div>` : "");
  }

  function viewStay() {
    const flights = T.flights.map((f) => `
      <article class="pcard" style="--c:var(--paris)">${img("flight", "מטוס אל על")}
        <div class="in"><span class="when">${esc(f.date)} · אל על ${ltr(f.no)}</span>
        <h3>${esc(f.from)} ← ${esc(f.to)}</h3><span class="big">${ltr(f.dep)} ← ${ltr(f.arr)}</span>
        <div class="tags"><span class="tag booked">הוזמן</span></div></div></article>`).join("");
    const trains = T.trains.map((r) => `
      <article class="pcard" style="--c:var(--paris)">${img(r.img, "רכבת " + r.type)}
        <div class="in"><span class="when">${esc(r.date)} · ${ltr(r.type)}</span>
        <h3>${ltr(r.from)} ← ${ltr(r.to)}</h3><span class="big">${ltr(r.dep)} ← ${ltr(r.arr)}</span>
        <span class="s">${rich(r.seat)}</span>
        <div class="tags"><span class="tag booked">הוזמן</span></div>
        ${r.notes ? `<ul>${r.notes.map((n) => `<li>${rich(n)}</li>`).join("")}</ul>` : ""}</div></article>`).join("");
    return `<h2 class="sect">🏨 לינה</h2><p class="hint">כל המלונות הוזמנו ואושרו.</p>
      <div class="cards">${T.hotels.map(hotelCard).join("")}</div>
      <h2 class="sect">🚄 רכבות</h2><div class="cards">${trains}</div>
      <h2 class="sect">✈️ טיסות</h2><div class="cards">${flights}</div>`;
  }

  /* ---------- Packing ---------- */
  const BAGS = [["back", "🎒 תיק גב", "עולה איתנו למטוס: מסמכים, אלקטרוניקה, תרופות ומה שצריך בדרך"], ["case", "🧳 מזוודה", "נכנסת לבטן המטוס"]];
  function packItems() {
    const own = store.get("packOwn");
    const base = T.packing.flatMap((c) => c.items.map((it) => ({ key: "b:" + it.t, t: it.t, bag: it.bag, cat: c.cat })));
    const mine = Object.entries(own).map(([k, it]) => ({ key: k, t: it.t, bag: it.bag, cat: it.cat, own: true }));
    return base.concat(mine);
  }
  function viewPack() {
    const done = store.get("pack");
    const all = packItems();
    const n = all.filter((x) => done[x.key]).length;
    const cats = T.packing.map((c) => c.cat).concat(all.some((x) => x.cat === "אחר") ? ["אחר"] : []);
    const icon = (c) => (T.packing.find((x) => x.cat === c) || { icon: "📦" }).icon;
    const pct = all.length ? Math.round((n / all.length) * 100) : 0;
    const form = `<form class="pack-add" id="pack-add">
      <h3>➕ להוסיף פריט</h3>
      <input type="text" name="t" required maxlength="80" placeholder="מה להוסיף? למשל: משקפי שמש" aria-label="שם הפריט">
      <div class="pack-sel">
        <select name="bag" aria-label="איפה">${BAGS.map(([k, nm]) => `<option value="${k}">${nm}</option>`).join("")}</select>
        <select name="cat" aria-label="קטגוריה">${T.packing.map((c) => `<option>${esc(c.cat)}</option>`).join("")}<option>אחר</option></select>
        <button type="submit" class="btn">הוספה</button>
      </div>
    </form>`;
    const bagSec = ([k, nm, sub]) => {
      const items = all.filter((x) => x.bag === k);
      const bn = items.filter((x) => done[x.key]).length;
      const groups = cats.map((c) => {
        const list = items.filter((x) => x.cat === c);
        if (!list.length) return "";
        return `<div class="pack-cat"><h4>${icon(c)} ${esc(c)}</h4><ul>${list.map((x) => `
          <li class="${done[x.key] ? "done" : ""}">
            <label><input type="checkbox" data-pack="${esc(x.key)}" ${done[x.key] ? "checked" : ""}> <span>${rich(x.t)}</span></label>
            ${x.own ? `<button type="button" class="pack-del" data-pack-del="${esc(x.key)}" aria-label="מחיקה">✕</button>` : ""}
          </li>`).join("")}</ul></div>`;
      }).join("");
      return `<section class="pack-bag"><div class="pack-bag-h"><h3>${nm}</h3><span>${bn} / ${items.length}</span></div><p class="hint2">${esc(sub)}</p>${groups}</section>`;
    };
    return `<h2 class="sect">🧳 מה לארוז</h2>
      <p class="hint">מסמנים כל פריט כשהוא נכנס לתיק. אפשר להוסיף פריטים משלכם. הסימונים והפריטים שהוספתם נשמרים בדפדפן במכשיר הזה בלבד.</p>
      <div class="pack-prog"><div class="bar"><i style="width:${pct}%"></i></div><b>נארזו ${n} מתוך ${all.length}</b>${n ? `<button type="button" class="pack-reset" data-pack-reset>לאפס סימונים</button>` : ""}</div>
      ${form}
      <div class="pack-grid">${BAGS.map(bagSec).join("")}</div>`;
  }

  function viewWeather() {
    return `<h2 class="sect">🌨️ מזג אוויר</h2>
      <p class="hint">ל-24.12 יש תחזית ראשונית לטווח ארוך. לשאר הימים מוצג ממוצע רב-שנתי לעונה, לא תחזית.</p>` +
      T.weather.map(weatherCard).join("");
  }

  /* ---------- Router ---------- */
  function render() {
    const [tab, sub] = (location.hash.slice(1) || "days").split("/");
    const active = TABS.some(([k]) => k === tab) ? tab : "days";
    $("tabs").innerHTML = TABS.map(([k, n]) => `<a href="#${k}"${k === active ? ' aria-current="page"' : ""}>${n}</a>`).join("");
    const v = $("view");
    if (active === "days") v.innerHTML = viewDays(dayById(sub) ? sub : "");
    else if (C[active]) v.innerHTML = viewCity(active);
    else if (active === "markets") v.innerHTML = viewMarkets(sub);
    else if (active === "food") v.innerHTML = viewFood(sub);
    else if (active === "stay") v.innerHTML = viewStay();
    else if (active === "weather") v.innerHTML = viewWeather();
    else if (active === "pack") v.innerHTML = viewPack();
    const cur = $("tabs").querySelector('[aria-current]');
    if (cur) cur.scrollIntoView({ inline: "center", block: "nearest" });
    initMaps();
    Object.keys(notes).forEach((id) => { const el = document.getElementById(id); if (el) showRowNote(el, notes[id]); });
  }
  window.addEventListener("hashchange", () => {
    render();

    // Start each view at its top, just under the sticky tabs
    const nav = document.querySelector("nav.tabs");
    const top = $("view").getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 8;
    if (window.scrollY > top) window.scrollTo({ top });
  });

  // Packing: check items, add your own, delete your own
  const keepScroll = (fn) => { const y = window.scrollY; fn(); render(); window.scrollTo(0, y); };
  $("view").addEventListener("change", (e) => {
    const c = e.target.closest("[data-pack]"); if (!c) return;
    const d = store.get("pack"); if (c.checked) d[c.dataset.pack] = 1; else delete d[c.dataset.pack];
    keepScroll(() => store.set("pack", d));
  });
  $("view").addEventListener("submit", (e) => {
    if (e.target.id !== "pack-add") return;
    e.preventDefault();
    const f = new FormData(e.target), t = String(f.get("t") || "").trim(); if (!t) return;
    const own = store.get("packOwn"); own["o:" + Date.now()] = { t, bag: f.get("bag"), cat: f.get("cat") };
    keepScroll(() => store.set("packOwn", own));
  });
  $("view").addEventListener("click", (e) => {
    const del = e.target.closest("[data-pack-del]");
    if (del) { const own = store.get("packOwn"), d = store.get("pack"); delete own[del.dataset.packDel]; delete d[del.dataset.packDel]; keepScroll(() => { store.set("packOwn", own); store.set("pack", d); }); return; }
    if (e.target.closest("[data-pack-reset]") && confirm("לאפס את כל הסימונים? הפריטים שהוספתם יישארו.")) keepScroll(() => store.set("pack", {}));
  });

  // Day map: open a stop, save a note, jump to its row in the timeline
  $("view").addEventListener("click", (e) => {
    const st = e.target.closest("[data-stop]");
    if (st) { openStop(st.closest(".daymap"), st.dataset.stop); return; }
    const cl = e.target.closest("[data-close]");
    if (cl) { const det = cl.closest(".dm-detail"); det.hidden = true; det.closest(".daymap").querySelectorAll(".dm-stop.on").forEach((b) => b.classList.remove("on")); return; }
    const sv = e.target.closest("[data-save]");
    if (sv) {
      const id = sv.dataset.save, ta = document.getElementById("note-" + id);
      const txt = ta.value.trim();
      if (txt) notes[id] = txt; else delete notes[id];
      store.set("notes", notes);
      const ok = sv.parentNode.querySelector(".dm-saved"); ok.hidden = false; setTimeout(() => (ok.hidden = true), 1800);
      document.querySelectorAll(`[data-stop="${id}"]`).forEach((b) => b.classList.toggle("has-note", !!txt));
      const rowEl = document.getElementById(id); if (rowEl) showRowNote(rowEl, txt);
      return;
    }
    const jp = e.target.closest("[data-jump]");
    if (jp) {
      e.preventDefault();
      const rowEl = document.getElementById(jp.dataset.jump); if (!rowEl) return;
      const nav = document.querySelector("nav.tabs");
      window.scrollTo({ top: rowEl.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 12, behavior: "smooth" });
      rowEl.classList.remove("flash"); void rowEl.offsetWidth; rowEl.classList.add("flash");
    }
  });
  function showRowNote(rowEl, txt) {
    let n = rowEl.querySelector(":scope > .my-note");
    if (!txt) { if (n) n.remove(); return; }
    if (!n) { n = document.createElement("div"); n.className = "my-note"; rowEl.appendChild(n); }
    n.textContent = "📝 " + txt;
  }

  // Markets: click a name to show its pictures and map
  $("view").addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]"); if (!b) return;
    const row = document.getElementById(b.dataset.open);
    const open = row.hidden;
    row.hidden = !open;
    row.previousElementSibling.classList.toggle("open", open);
    row.previousElementSibling.querySelectorAll("[data-open]").forEach((x) => x.setAttribute("aria-expanded", open));
    const f = row.querySelector("iframe[data-src]");
    if (open && f && !f.src) f.src = f.dataset.src;
  });

  // Expand / collapse the airport guide
  $("view").addEventListener("click", (e) => {
    const b = e.target.closest("[data-guide]"); if (!b) return;
    const panel = b.closest(".row").querySelector(".guide");
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open); panel.hidden = !open;
    b.textContent = open ? "🧭 סגירת ההסבר" : "🧭 איך מגיעים? הסבר עם תמונות";
  });

  // Checkboxes (todos and foods), stored per device
  $("view").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.todo) {
      todoState[t.dataset.todo] = t.checked; store.set("todos", todoState);
      t.closest(".todo").classList.toggle("done", t.checked); renderStats();
    } else if (t.dataset.food) {
      const s = store.get("foods"); s[t.dataset.food] = t.checked; store.set("foods", s);
      const y = window.scrollY; render(); window.scrollTo(0, y);
    }
  });

  render();

  // Credits
  $("credits").innerHTML = (window.CREDITS || []).map((c) =>
    `<li dir="ltr"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file)}" target="_blank" rel="noopener">${esc(c.file.replace(/_/g, " "))}</a> · ${esc(c.author)} · ${esc(c.license)}</li>`).join("");

  // Snow
  (function snow() {
    const c = $("snow"), x = c.getContext("2d"), F = [];
    const still = true; // static snowflakes, no falling animation
    let W, H;
    const size = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
    size(); addEventListener("resize", () => { size(); if (still) draw(0); });
    for (let i = 0; i < 70; i++) F.push({ x: Math.random(), y: Math.random(), r: .8 + Math.random() * 2, v: .00025 + Math.random() * .0006, d: Math.random() * 6 });
    function draw(t) {
      x.clearRect(0, 0, W, H); x.fillStyle = "#fff";
      F.forEach((f) => {
        if (!still) { f.y += f.v * 16; if (f.y > 1.02) f.y = -.02; }
        x.globalAlpha = .3 + f.r / 6; x.beginPath();
        x.arc((f.x + Math.sin((t || 0) / 2600 + f.d) * .012) * W, f.y * H, f.r, 0, 6.3); x.fill();
      });
      if (!still) requestAnimationFrame(draw);
    }
    draw(0);
  })();
})();
