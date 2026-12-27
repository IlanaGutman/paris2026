(function () {
  const T = window.TRIP;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Town names in English, shown next to the Hebrew ones
  const EN = { "שטרסבורג": "Strasbourg", "קולמר": "Colmar", "פריז": "Paris", "טורקהיים": "Turckheim", "מונסטר": "Munster" };
  const en = (he) => EN[he] ? ` <span class="en" dir="ltr" lang="en">${EN[he]}</span>` : "";
  const enLeg = (l) => `<span class="en leg" dir="ltr" lang="en">${EN[l.a]} → ${EN[l.b]}</span>`;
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
  const img = (k, alt, cls = "") => `<img src="images/s/${esc(k)}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ""}>`;
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem("trip26:" + k) || "{}"); } catch { return {}; } },
    set: (k, v) => { try { localStorage.setItem("trip26:" + k, JSON.stringify(v)); } catch {} }
  };
  const C = T.cities;
  const cityColor = (c) => (C[c] ? C[c].color : "var(--muted)");
  const dayById = (id) => T.days.find((d) => d.id === id);
  const PL = window.PLACES || {};
  const pid = (q) => (PL[q] ? PL[q][1] : "");
  // Exact address: from the table, or from the query itself when it already has a street number
  const addrOf = (q) => { if (PL[q]) return PL[q][0]; const x = String(q || "").split(", "); return x.length > 2 && /\d/.test(x[1]) ? x.slice(1).join(", ") : ""; };
  const mapUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}${pid(q) ? "&query_place_id=" + pid(q) : ""}`;
  const copyBtn = (a) => (a ? `<button type="button" class="copy-btn" data-copy="${esc(a)}" aria-label="העתקת הכתובת ${esc(a)}">📋 העתקה</button>` : "");
  // Official website link
  const web = (u, label) => (u ? `<a class="web" href="${esc(u)}" target="_blank" rel="noopener">${label || "אתר רשמי"}</a>` : "");
  // Google Maps link, then the address with a copy button (bare: the card already shows the address)
  const pin = (q, bare) => { if (!q) return ""; const a = addrOf(q);
    return `<a class="gm" href="${mapUrl(q)}" target="_blank" rel="noopener">Google Maps</a>` + (a ? (bare ? copyBtn(a) : `<span class="addr"><bdi dir="ltr">${esc(a)}</bdi>${copyBtn(a)}</span>`) : ""); };
  // Walking route through the places of a part / day, in order
  function routeLink(pts, label, mode) {
    const p = pts.filter((q, i) => q && q !== pts[i - 1]);
    if (p.length < 2) return "";
    const e = encodeURIComponent, tr = mode === "transit";
    // Google Maps in a phone browser keeps only 3 waypoints (5 stops), so split longer walks into legs that share a stop
    if (!tr && p.length > 5) {
      const legs = Math.ceil((p.length - 1) / 4), per = Math.ceil((p.length - 1) / legs);
      return Array.from({ length: legs }, (_, i) => routeLink(p.slice(i * per, (i + 1) * per + 1), `${label}: קטע ${i + 1} מתוך ${legs}`, mode)).join(" ");
    }
    // Google Maps does not take waypoints for public transport: only origin and destination
    const last = p[p.length - 1], mid = p.slice(1, -1);
    const url = `https://www.google.com/maps/dir/?api=1&travelmode=${tr ? "transit" : "walking"}&origin=${e(p[0])}&destination=${e(last)}` +
      (pid(p[0]) ? "&origin_place_id=" + pid(p[0]) : "") + (pid(last) ? "&destination_place_id=" + pid(last) : "") +
      (!tr && mid.length ? `&waypoints=${mid.map(e).join("%7C")}` + (mid.every(pid) ? `&waypoint_place_ids=${mid.map(pid).join("%7C")}` : "") : "");
    return `<a class="route-link${tr ? " tr" : ""}" href="${url}" target="_blank" rel="noopener">${tr ? "🚇" : "🗺️"} ${esc(label)}${tr ? "" : ` <small>(${p.length} עצירות)</small>`}</a>`;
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
    `<li><a href="#${k}" style="--c:${c.color}"><b>${esc(c.name)}${en(c.name)}</b><span>${ltr(c.dates)} · ${esc(c.nights)}</span></a></li>`).join("");

  const todoState = store.get("todos");
  // Per-device task edits: order, edited text/due date, deleted ids
  const todoEdit = Object.assign({ order: [], text: {}, due: {}, del: {} }, store.get("todoEdit"));
  const saveTodoEdit = () => store.set("todoEdit", todoEdit);
  let todoEditing = "";
  // Tasks after edits: deleted ones removed, open ones first (in the user's order), done ones at the bottom
  function todoList() {
    const pos = (id) => { const i = todoEdit.order.indexOf(id); return i < 0 ? 1e6 + T.todos.findIndex((x) => x.id === id) : i; };
    return T.todos.filter((t) => !todoEdit.del[t.id])
      .map((t) => ({ ...t, text: todoEdit.text[t.id] ?? t.text, due: todoEdit.due[t.id] ?? t.due }))
      .sort((a, b) => (!!todoState[a.id] - !!todoState[b.id]) || pos(a.id) - pos(b.id));
  }
  function renderStats() {
    const open = todoList().filter((t) => !todoState[t.id]).length;
    // Everything in the plan: day rows, rows of the default dinner option, and meals (each meal option counts once:
    // only the first, the main choice). One place on one day counts once (e.g. hotel bag drop + check-in).
    const all = T.days.flatMap((d) => {
      const rows = [...(d.items || []), ...(d.parts || []).flatMap((p) => p.rows || []), ...(d.dinner ? (d.dinner.options.find((o) => o.id === d.dinner.def) || d.dinner.options[0]).rows || [] : [])];
      const m = (T.meals || {})[d.id] || {};
      const meals = ["lunch", "dinner"].map((k) => m[k] && (m[k].options ? m[k].options[0] : m[k])).filter(Boolean);
      return [...rows, ...meals].map((x) => ({ s: x.status, key: d.id + "|" + (x.map || x.where || x.what) }));
    });
    const count = (st) => new Set(all.filter((x) => x.s === st).map((x) => x.key)).size;
    const booked = count("booked"), tobook = count("tobook");
    $("stats").innerHTML =
      `<span>7 ימים · 3 ערים</span><span class="g"><strong>${booked}</strong> הוזמנו</span>` +
      `<span class="w"><strong>${tobook}</strong> להזמין</span><span><strong>${open}</strong> משימות פתוחות</span>`;
  }
  renderStats();

  /* ---------- Tabs ---------- */
  const TABS = [
    ["days", "תכנון ימים"], ["strasbourg", "שטרסבורג"], ["colmar", "קולמר"], ["paris", "פריז"],
    ["markets", "שווקים"], ["food", "מסעדות"], ["stay", "לינה ונסיעות"], ["weather", "מזג אוויר"]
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
  const statusTag = { booked: ["booked", "הוזמן"], tobook: ["tobook", "להזמין"], plan: ["", "בתכנית"], idea: ["", "רעיון"], opt: ["opt", "רשות"] };
  const kindName = { transport: "תחבורה", stay: "לינה", sight: "אטרקציה", market: "שוק", food: "אוכל", breakfast: "ארוחת בוקר", lunch: "ארוחת צהריים", dinner: "ארוחת ערב", walk: "הליכה", photo: "צילום" };

  /* Flights and rides that have ended (Paris time) are faded and tagged as done, without a reload */
  const DONE_TAG = `<span class="tag trip-tag">✓ בוצע</span>`;
  const hm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const tripAttr = (date, end) => ` data-trip="${esc(date)}T${esc(end)}"`;
  function markTrips() {
    const q = new URLSearchParams(location.search).get("now"), p = parisNow(); // ?now=25.12T14:10 for testing
    const key = (dm, min) => { const [a, b] = dm.split(".").map(Number); return (b * 100 + a) * 10000 + min; };
    const cur = q ? key(q.split("T")[0], toMin(q.split("T")[1])) : p.year > "2026" ? Infinity : key(p.dm, p.min);
    const closed = (dm) => T.days.some((d) => d.date === dm && d.done); // day marked done by hand in data.js
    document.querySelectorAll("[data-trip]").forEach((el) => {
      const [dm, t] = el.dataset.trip.split("T");
      el.classList.toggle("trip-done", closed(dm) || cur >= key(dm, toMin(t)));
    });
    // Days that are over (after midnight in Paris) get "✓ הושלם" even if nothing was marked by hand
    document.querySelectorAll("[data-dayof]").forEach((el) => {
      const k = key(el.dataset.dayof, 0);
      const over = closed(el.dataset.dayof) || cur >= k + 10000;
      el.classList.toggle("day-past", over);
      el.classList.toggle("day-today", !over && Math.floor(cur / 10000) === k / 10000);
    });
  }
  setInterval(markTrips, 60000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) markTrips(); });

  /* "Done" button on every timeline item. Saved on this device, shared with the "what now" box.
     The key has no time in it, so a mark survives schedule changes. */
  const liveState = store.get("live");
  const KEYS = {};
  const itemKey = (d, k) => { const c = (KEYS[d.id] = KEYS[d.id] || {}); c[k] = (c[k] || 0) + 1; return c[k] > 1 ? `${k}#${c[k]}` : k; };
  const doneBtn = (d, key) => `<button type="button" class="done-btn" data-done="${esc(d.id + "|" + key)}"></button>`;
  function markDone() {
    document.querySelectorAll("[data-done]").forEach((b) => {
      const on = liveState[b.dataset.done] === "done";
      b.textContent = on ? "✓ בוצע · ביטול" : "סימון כבוצע";
      b.setAttribute("aria-pressed", on);
      b.closest("li").classList.toggle("is-done", on);
    });
    // Same mark in the list under the day map (a stop can hold several timeline items: all must be done)
    document.querySelectorAll(".dm-stop").forEach((b) => {
      const li = [...document.querySelectorAll(`li[id="${b.dataset.stop}"]`)];
      b.classList.toggle("stop-done", li.length > 0 && li.every((x) => x.matches(".is-done, .trip-done")));
    });
  }
  function setLive(key, act) {
    if (act) liveState[key] = act; else delete liveState[key];
    store.set("live", liveState);
    markDone();
    document.querySelectorAll("section.live[data-live]").forEach((el) => { const d = dayById(el.dataset.live); if (d) el.innerHTML = liveHtml(d); });
  }

  function row(r, d, key) {
    let isNow = false;
    if (isToday(d.date) && r.t) {
      const s = toMin(r.t), e = r.end ? toMin(r.end) : s + 30;
      isNow = now.min >= s && now.min < e;
    }
    const st = statusTag[r.status];
    const tags = [
      st ? `<span class="tag st ${st[0]}">${st[1]}</span>` : "",
      r.kind === "transport" ? DONE_TAG : "",
      r.pri ? `<span class="tag ${priTag[r.pri] || ""}">${esc(r.pri)}</span>` : "",
      r.mk ? `<span class="tag mk">🎄 שוק ${r.mk} מתוך ${d.city === "paris" ? 5 : 6}</span>` : "",
      r.extra ? `<span class="tag">🎠 אטרקציה, לא אחד מששת השווקים</span>` : "",
      r.night ? `<span class="tag night">🌙 ביקור בחושך</span>` : "",
      r.dur ? `<span class="tag">⏱️ ${esc(r.dur)}</span>` : "",
      r.show ? `<span class="tag show">מופע אור</span>` : "",
      r.walk ? `<span class="tag">🚶 ${esc(r.walk)}</span>` : "",
      r.unverified ? `<span class="tag warn">לא אומת: ${rich(r.unverified)}</span>` : ""
    ].join("");
    const trip = r.kind === "transport" && r.t ? tripAttr(d.date, r.doneAt || r.end || hm(toMin(r.t) + 30)) : "";
    return `<li class="row${isNow ? " now" : ""}${FOODK.includes(r.kind) ? " fbox k-" + r.kind : ""}"${trip}>
      <div class="t">${r.t ? ltr(r.t) : ""}${r.end ? `<span class="t-end">${ltr("עד " + r.end)}</span>` : ""}</div>
      <div class="body">
        <div class="ttl">${r.kind ? `<span class="kind ${r.kind}">${kindName[r.kind]}</span>` : ""}${rich(r.what)}</div>
        ${r.place ? `<div class="plc">${rich(r.place)}</div>` : ""}
        ${r.note ? pts([r.note], "nts") : ""}
        ${r.notes ? `<div class="nlist">${r.notesTitle ? `<b>${esc(r.notesTitle)}:</b>` : ""}<ul>${r.notes.map((n) => `<li>${rich(n)}</li>`).join("")}</ul></div>` : ""}
        ${r.leg && d.transport ? transBtn(d, r.leg) : ""}
        ${r.photo ? `<div class="photo-tip">📷 ${rich(r.photo)}</div>` : ""}
        ${r.guide ? `<button type="button" class="guide-btn" data-guide aria-expanded="false">🧭 איך מגיעים? הסבר עם תמונות</button>` : ""}
        ${r.hours ? `<div class="fact"><b>שעות:</b> ${rich(r.hours)}</div>` : ""}
        ${r.map || r.tel || r.site ? `<div class="links">${pin(r.map)}${web(r.site)}${r.tel ? `<a class="call" href="tel:${esc(r.tel)}">📞 להתקשר להזמנה</a>` : ""}</div>` : ""}
        ${tags ? `<div class="tags">${tags}</div>` : ""}
        ${key ? doneBtn(d, key) : ""}
      </div>
      ${r.img ? img(r.img, r.what, "thumb") : "<span></span>"}
      ${r._chooser || ""}
      ${r.guide ? guidePanel(T.guides[r.guide]) : ""}
    </li>`;
  }

  // All trains and buses of the day, in one panel
  function transBtn(d, leg) {
    const l = leg && d.transport.legs.find((x) => x.id === leg);
    return `<button type="button" class="guide-btn trans-btn" data-trans="${d.id}|${leg || ""}">🕒 ${l ? `כל השעות: ${esc(l.a)} ← ${esc(l.b)}` : "כל אפשרויות התחבורה"}</button>`;
  }
  // Train times of the planned legs, side by side at the top of the day
  function trainTable(d) {
    const L = d.transport.legs.filter((l) => l.plan), R = L.map((l) => l.rows.filter((r) => r[2] === "TER"));
    const n = Math.max(...R.map((r) => r.length));
    return `<section class="day-trans"><h3>🚆 כל הרכבות ${ltr(d.date)}</h3>
      <table><thead><tr>${L.map((l) => `<th scope="col">${esc(l.a)} ← ${esc(l.b)}${enLeg(l)}</th>`).join("")}</tr></thead>
      <tbody>${Array.from({ length: n }, (_, i) => `<tr>${R.map((r, k) => { const x = r[i]; if (!x) return "<td></td>";
        const on = x[0] === L[k].plan;
        return `<td${on ? ' class="on"' : ""}><bdi dir="rtl">${ltr(x[0])} ← ${ltr(x[1])}</bdi>${on ? ' <span role="img" aria-label="בתכנון">⭐</span>' : ""}</td>`; }).join("")}</tr>`).join("")}</tbody></table>
      <p>יציאה ← הגעה · ⭐ בתכנון שלנו · <span class="tag warn">לא אומת מול SNCF</span></p>${transBtn(d)}</section>`;
  }
  function openTransport(d, leg) {
    const X = d.transport, q = new URLSearchParams(location.search).get("now"); // ?now=26.12T10:00 for testing
    const t = q ? { dm: q.split("T")[0], min: toMin(q.split("T")[1]) } : parisNow(), today = t.dm === d.date;
    let dlg = $("trans");
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.id = "trans"; dlg.setAttribute("aria-labelledby", "trans-h"); document.body.append(dlg);
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg || e.target.closest("[data-trans-x]")) { dlg.close(); return; }
        const g = e.target.closest("[data-leg]"); if (g) showLeg(dlg, g.dataset.leg);
      });
      dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
    }
    dlg.style.setProperty("--c", cityColor(d.city));
    dlg.innerHTML = `<div class="tr-top"><h2 id="trans-h">כל אפשרויות התחבורה ${ltr(d.date)}</h2><button type="button" data-trans-x aria-label="סגירה">✕</button></div>
      <div class="tr-chips">${X.legs.map((l) => `<button type="button" data-leg="${l.id}">${esc(l.a)} ← ${esc(l.b)}${enLeg(l)}</button>`).join("")}</div>
      <div class="tr-body">${X.legs.map((l) => {
        const next = today ? l.rows.findIndex((r) => toMin(r[0]) >= t.min) : -1;
        return `<section id="tr-${l.id}" hidden><h3>${esc(l.a)} ← ${esc(l.b)}${enLeg(l)}</h3>${l.note ? `<p>${rich(l.note)}</p>` : ""}<ul>${l.rows.map(([x, y, k], i) => {
          const on = k === "TER" && x === l.plan, late = l.b === C[d.city].name && toMin(y) > toMin(X.lateFor), gone = today && toMin(x) < t.min;
          return `<li class="${on ? "on" : ""}${late || gone ? " off" : ""}"><bdi class="tr-h" dir="rtl">${ltr(x)} ← ${ltr(y)}</bdi><span>${k === "TER" ? "🚆 רכבת" : "🚌 אוטובוס " + ltr(k)} · ${toMin(y) - toMin(x)} דק'</span>${on ? "<b>⭐ בתכנון</b>" : ""}${i === next ? "<b>הבא</b>" : ""}${gone ? "<em>יצא</em>" : late ? "<em>מאוחר מדי ל-TGV</em>" : ""}</li>`;
        }).join("")}</ul></section>`; }).join("")}
      <p class="tr-note">${rich(X.note)}</p><span class="tag warn">לא אומת: ${rich(X.unverified)}</span>
      <a class="btn" href="https://www.sncf-connect.com/" target="_blank" rel="noopener">לבדוק ב-SNCF Connect</a></div>`;
    dlg.showModal(); document.documentElement.style.overflow = "hidden";
    showLeg(dlg, leg || X.legs[0].id);
  }
  function showLeg(dlg, id) {
    dlg.querySelectorAll("section").forEach((x) => { x.hidden = x.id !== "tr-" + id; });
    dlg.querySelectorAll("[data-leg]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.leg === id));
    dlg.querySelector(".tr-body").scrollTop = 0;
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
  const FOODK = ["breakfast", "lunch", "dinner", "food"];
  const PIN_KINDS = [["breakfast", "ארוחת בוקר"], ["lunch", "ארוחת צהריים"], ["dinner", "ארוחת ערב"], ["food", "קפה ונשנושים"], ["market", "שוק"], ["sight", "אטרקציה"], ["show", "מופע אור"], ["photo", "נקודת צילום"], ["stay", "מלון"], ["transport", "תחבורה"]];
  function addStop(S, d, map, info) {
    if (!S || !map) return "";
    const main = S.filter((x) => !x.alt), last = main[main.length - 1];
    if (last && last.map === map) return last.id;
    const id = `${d.id}-st${S.length + 1}`;
    S.push(Object.assign({ id, n: main.length + 1, map, day: d.id }, info));
    return id;
  }
  const tagId = (html, id) => (id ? html.replace("<li", `<li id="${id}"`) : html);

  const LIVE = {}, RID = {};
  function withMeals(rows, d, from, to, S) {
    const LV = (LIVE[d.id] = LIVE[d.id] || []);
    const rid = () => `${d.id}-r${(RID[d.id] = (RID[d.id] || 0) + 1)}`;
    const m = (T.meals || {})[d.id] || {};
    const ms = ["lunch", "dinner"].filter((k) => m[k] && m[k].at >= from && m[k].at < to)
      .map((k) => ({ k, m: m[k] })).sort((a, b) => a.m.at.localeCompare(b.m.at));
    let out = "";
    const pts = [];
    const flush = (t) => { while (ms.length && (t === null || ms[0].m.at < t)) {
      const x = ms.shift();
      const sid = addStop(S, d, x.m.map, { t: x.m.time || x.m.at, kind: x.k, label: (x.k === "lunch" ? "ארוחת צהריים: " : "ארוחת ערב: ") + x.m.where, note: x.m.note, site: x.m.site });
      const aid = sid || rid();
      // Other meal options (e.g. "אפשרות 2"): own pin "9ב", not part of the walking route
      (x.m.options || []).slice(1).forEach((o, i) => {
        const base = S && S.find((y) => y.id === sid);
        if (!S || !o.map || !base) return;
        S.push({ id: `${d.id}-alt${S.length + 1}`, n: base.n + "אבגד"[i + 1], alt: true, map: o.map, day: d.id, t: o.time || x.m.time || x.m.at, kind: x.k, label: `אפשרות ${i + 2}: ` + o.where, note: o.note, site: o.site });
      });
      const key = itemKey(d, x.k);
      LV.push({ key, t: x.m.at, end: (x.m.time || "").split("–")[1] || "", what: (x.k === "lunch" ? "ארוחת צהריים: " : "ארוחת ערב: ") + x.m.where, map: x.m.map, anchor: aid });
      const box = x.m.options
        ? `<div class="meal-opts">${x.m.options.map((o, i) => `<div class="meal-opt"><span class="opt-n">אפשרות ${i + 1}</span>${mealBox(x.k, o)}</div>`).join("")}</div>`
        : mealBox(x.k, x.m);
      out += tagId(`<li class="meal-row">${box}${doneBtn(d, key)}</li>`, aid); if (x.m.map) pts.push(x.m.map);
    } };
    rows.forEach((r) => {
      flush(r.t || "99:99");
      // A metro/RER ride (or a ride back to the hotel) breaks the walk: null marks the gap
      if ((r.kind === "transport" && !r.stopKind) || (r.kind === "stay" && /מטרו|RER|מונית|קו \d/.test(r.note || ""))) pts.push(null);
      const sk = r.stopKind || (r.show && r.kind === "sight" ? "show" : r.kind);
      const sid = r.map && sk !== "transport" || r.stopKind ? addStop(S, d, r.map, { t: r.t + (r.end ? "–" + r.end : ""), kind: sk, label: r.what, note: r.note, site: r.site }) : "";
      const aid = sid || rid();
      const key = itemKey(d, r.what);
      if (d.live && r.t) LV.push({ key, t: r.t, end: r.end || "", what: r.what, map: r.map, opt: r.status === "opt", anchor: aid });
      out += tagId(row(r, d, key), aid);
      if (r.map && (sk !== "transport" || r.stopKind)) pts.push(r.map);
    });
    flush(null);
    // Walking link: only the longest stretch that is really done on foot
    const walks = pts.reduce((w, p) => { if (p) w[w.length - 1].push(p); else w.push([]); return w; }, [[]]);
    return { html: out, pts: walks.reduce((b, w) => (w.length > b.length ? w : b), []) };
  }

  function restCard(r) {
    const st = statusTag[r.status];
    return `<article class="pcard" style="--c:${cityColor(r.city)}">${r.img ? img(r.img, r.name) : ""}
      <div class="in">
        <span class="when">${rich(r.type)}${r.when ? " · " + rich(r.when) : ""}</span>
        <h3>${rich(r.name)}</h3>
        ${r.addr ? `<a class="lnk" href="${mapUrl(r.map || r.name + ", " + r.addr)}" target="_blank" rel="noopener">📍 ${ltr(r.addr)}</a>${copyBtn(addrOf(r.map) || r.addr)}` : r.map ? `<div class="links">${pin(r.map)}</div>` : ""}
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
      <p class="hint">${ROUTES[d.id] && ROUTES[d.id].city ? `הנקודות ${d.area ? esc(d.area) : "ב" + esc(C[ROUTES[d.id].city].name)}. ` : ""}הקו הוא דרך הליכה משוערת בין הנקודות לפי הסדר${Object.keys(ROUTES).some((k) => (k === d.id || k.startsWith(d.id + "-")) && ROUTES[k].segs && ROUTES[k].segs.some((g) => g.m === "transit")) ? "; קו כחול מקווקו = נסיעה ברכבת, במטרו או ב-RER" : ""}. לוחצים על מספר כדי לראות פרטים ולהוסיף הערה.</p>
      <p class="hint touch-hint">מזיזים ומגדילים את המפה בשתי אצבעות.</p>
      ${d.zooms ? `<div class="dm-zooms" role="group" aria-label="תצוגת המפה">${d.zooms.map((z, i) => `<button type="button" data-zoom="${i}" aria-pressed="false">${esc(z.name)}${en(z.name)}</button>`).join("")}<button type="button" data-zoom="all" aria-pressed="true">כל המסלול</button></div>` : ""}
      <div class="dm-map" id="map-${d.id}"></div>
      ${(() => {
        const ks = new Set(on.map((x) => x.kind || "sight"));
        const segs = Object.keys(ROUTES).filter((k) => k === d.id || k.startsWith(d.id + "-")).flatMap((k) => ROUTES[k].segs || []);
        return `<div class="dm-legend"><b>מקרא הצבעים</b>${PIN_KINDS.filter(([k]) => ks.has(k)).map(([k, n]) => `<span data-k="${k}"><i class="k-${k}"></i>${n}</span>`).join("")}<span><i class="ln"></i>דרך הליכה</span>${segs.some((g) => g.m === "transit") ? '<span><i class="ln tr"></i>נסיעה</span>' : ""}</div>`;
      })()}
      <div class="dm-detail" hidden></div>
      <ol class="dm-list">${on.map((x) => `<li><button type="button" class="dm-stop k-${esc(x.kind || "")}${notes[x.id] ? " has-note" : ""}" data-stop="${x.id}"><b>${x.n}</b><span class="dm-t">${ltr(x.t || "")}</span><span class="dm-l">${rich(x.label)}</span></button></li>`).join("")}</ol>
      ${off.length ? `<p class="hint">לא על המפה: ${off.map((x) => rich(x.label)).join(", ")}</p>` : ""}
    </section>`;
  }
  function stopDetail(x) {
    return `<div class="dm-box" style="--c:${cityColor(dayById(x.day).city)}">
      <div class="dm-head"><b class="dm-n k-${esc(x.kind || "sight")}">${x.n}</b><div><span class="dm-t">${ltr(x.t || "")}</span><h4>${rich(x.label)}</h4></div>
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
  // On a touch screen one finger scrolls the page and two fingers move the map
  const TOUCH = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  function initMaps() {
    const LF = window.L; if (!LF || !LF.map) return;
    document.querySelectorAll(".daymap").forEach((box) => {
      const id = box.dataset.day, el = box.querySelector(".dm-map");
      if (!el || el._leaflet_id) return;
      const on = stopsOnMap(STOPS[id] || []);
      const map = LF.map(el, { scrollWheelZoom: false, dragging: !TOUCH });
      LF.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OpenStreetMap" }).addTo(map);
      const col = getComputedStyle(box.closest(".day") || box).getPropertyValue("--c").trim() || "#b3282d";
      // Saved walking routes: "d25" and variants like "d25-B" (dinner choice); use the one made for exactly these stops
      const onR = on.filter((x) => !x.alt);
      const inC0 = onR.filter((x) => !ROUTES[id] || !ROUTES[id].city || near(G[x.map], ROUTES[id].city));
      const seq0 = inC0.map((x) => x.map).filter((m, i, a) => i === 0 || m !== a[i - 1]).join("|");
      const r = Object.keys(ROUTES).filter((k) => k === id || k.startsWith(id + "-")).map((k) => ROUTES[k]).find((x) => x.stops && x.stops.join("|") === seq0) || ROUTES[id];
      // The saved walking route is used only if it was made for exactly these stops;
      // otherwise (the schedule changed) draw straight lines between the stops in order.
      const inCity = onR.filter((x) => !r || !r.city || near(G[x.map], r.city));
      const seq = inCity.map((x) => x.map).filter((m, i, a) => i === 0 || m !== a[i - 1]);
      if (r && r.segs && r.stops && r.stops.join("|") === seq.join("|")) {
        // Walking parts on the street path; metro/RER legs as a dashed blue line between the two stations
        r.segs.forEach((g) => g.m === "transit"
          ? LF.polyline([G[g.from], G[g.to]], { color: "#1f5fbf", weight: 3, opacity: 0.8, dashArray: "2 8" }).addTo(map)
          : LF.polyline(decodePoly(g.poly), { color: "#3a3f47", weight: 4, opacity: 0.6 }).addTo(map));
      } else if (r && r.poly && r.stops && r.stops.join("|") === seq.join("|")) {
        LF.polyline(decodePoly(r.poly), { color: "#3a3f47", weight: 4, opacity: 0.6 }).addTo(map);
      } else if (seq.length > 1) {
        LF.polyline(seq.map((m) => G[m]), { color: "#3a3f47", weight: 3, opacity: 0.6, dashArray: "6 8" }).addTo(map);
      }
      const markers = {}, byPlace = {};
      on.forEach((x) => (byPlace[x.map] = byPlace[x.map] || []).push(x));
      Object.values(byPlace).forEach((g) => {
        const lbl = g.map((x) => x.n).join("·"), kd = (x) => x.kind || "sight";
        // Several stops at one place: when their colours differ, each number keeps its own colour inside the pin
        const mixed = g.some((x) => kd(x) !== kd(g[0])), w = mixed ? 4 + g.length * 24 : Math.max(28, 10 + lbl.length * 8);
        const inner = mixed ? g.map((x) => `<i class="k-${kd(x)}">${x.n}</i>`).join("") : lbl;
        const m = LF.marker(G[g[0].map], { icon: LF.divIcon({ className: "dm-pin k-" + (g[0].kind || "sight"), html: `<span${mixed ? ' class="mixed"' : ""} style="width:${w}px">${inner}</span>`, iconSize: [w, 28], iconAnchor: [w / 2, 14] }), title: g.map((x) => x.label).join(" / ") });
        let k = 0;
        m.on("click", () => { openStop(box, g[k % g.length].id); k++; });
        m.addTo(map); g.forEach((x) => (markers[x.id] = m));
      });
      const pts = on.filter((x) => !r || !r.city || near(G[x.map], r.city)).map((x) => G[x.map]);
      const bounds = LF.latLngBounds(pts.length ? pts : on.map((x) => G[x.map]));
      const fit = () => { map.invalidateSize(); if (pts.length > 1) map.fitBounds(bounds, { padding: [20, 20], maxZoom: 17 }); else map.setView(bounds.getCenter(), 16); };
      fit(); setTimeout(fit, 250);
      MAPS[id] = { map, markers, fit };
    });
  }
  // Days with several towns: buttons that bring the map close to one town
  function zoomMap(box, k) {
    const mm = MAPS[box.dataset.day], z = (dayById(box.dataset.day).zooms || [])[k];
    if (!mm) return;
    box.querySelectorAll("[data-zoom]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.zoom === String(k)));
    // The list and the colour key below show only this town's stops
    const all = stopsOnMap(STOPS[box.dataset.day] || []), mine = z ? all.filter((x) => x.map.includes(z.has)) : all;
    const ids = new Set(mine.map((x) => x.id)), kinds = new Set(mine.map((x) => x.kind || "sight"));
    box.querySelectorAll(".dm-list [data-stop]").forEach((b) => { b.closest("li").hidden = !ids.has(b.dataset.stop); b.classList.remove("on"); });
    box.querySelectorAll(".dm-legend [data-k]").forEach((s) => { s.hidden = !kinds.has(s.dataset.k); });
    box.querySelector(".dm-detail").hidden = true;
    if (!z) return mm.fit();
    const p = mine.map((x) => G[x.map]);
    if (p.length) mm.map.fitBounds(window.L.latLngBounds(p), { padding: [34, 34], maxZoom: 17, animate: false });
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

  /* ---------- Dinner choice (saved per device) ---------- */
  const dinnerSel = store.get("dinner");
  function dinnerOpt(d) {
    const id = dinnerSel[d.id] || d.dinner.def;
    return d.dinner.options.find((o) => o.id === id) || d.dinner.options[0];
  }
  const ul = (a) => (a && a.length ? `<ul>${a.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>` : "");
  function dinnerPicker(d) {
    const cur = dinnerOpt(d).id;
    const card = (o) => {
      const st = statusTag[o.status];
      return `<article class="dn${o.id === cur ? " on" : ""}">
        ${img(o.img, o.title, "dn-img")}
        <div class="in">
          <span class="when">אפשרות ${esc(o.label)} · ${ltr(o.time)}</span>
          <h3>${rich(o.title)}</h3>
          <div class="s">📍 ${rich(o.where)}</div>
          ${o.swap ? `<div class="dn-swap">⚠️ ${rich(o.swap)}</div>` : ""}
          ${ul(o.desc)}
          ${o.dishes ? `<details class="menu"><summary>מנות ומחירים (תפריט החג)</summary>${ul(o.dishes)}</details>` : ""}
          <div class="dn-pc"><div><b>✅ יתרונות</b>${ul(o.pros)}</div><div><b>⚠️ חסרונות</b>${ul(o.cons)}</div></div>
          <div class="s"><b>תקציב:</b> ${rich(o.budget)}</div>
          ${o.book ? `<div class="s"><b>הזמנה:</b> ${rich(o.book)}</div>` : ""}
          ${o.alt ? `<div class="meal-alt">${rich(o.alt)}</div>` : ""}
          <div class="tags">${st ? `<span class="tag ${st[0]}">${st[1]}</span>` : ""}${o.unverified ? `<span class="tag warn">לא אומת: ${rich(o.unverified)}</span>` : ""}</div>
          <div class="acts">${o.tel ? `<a class="lnk" href="tel:${esc(o.tel)}">📞 להתקשר</a>` : ""}${web(o.site)}${o.link ? `<a class="lnk" href="${esc(o.link)}" target="_blank" rel="noopener">${esc(o.linkLabel)}</a>` : ""}</div>
          <button type="button" class="btn dn-pick" data-dinner="${d.id}:${o.id}" ${o.id === cur ? "disabled" : ""}>${o.id === cur ? "✓ האפשרות שנבחרה" : "לבחור באפשרות הזו"}</button>
        </div></article>`;
    };
    // Shown inside the dinner row of the schedule: a switch between the options, and the full comparison folded away
    const n = d.dinner.options.length;
    return `<div class="dn-choose">
      <div class="dn-sw" role="group" aria-label="בחירת ארוחת ערב">${d.dinner.options.map((o) =>
        `<button type="button" data-dinner="${d.id}:${o.id}" aria-pressed="${o.id === cur}"${o.id === cur ? ' class="on"' : ""}>אפשרות ${esc(o.label)}: ${rich(o.title)}</button>`).join("")}</div>
      <details class="dn-cmp"><summary>השוואה בין ${n === 2 ? "שתי" : n === 3 ? "שלוש" : n} האפשרויות: יתרונות, חסרונות ותקציב</summary>
        <p class="hint">רק האפשרות שנבחרה מופיעה בלו"ז, במפה ובמסלול. הבחירה נשמרת במכשיר הזה. שום דבר לא מוזמן אוטומטית.</p>
        <div class="dn-grid">${d.dinner.options.map(card).join("")}</div></details></div>`;
  }

  /* ---------- Extra sections of a detailed day ---------- */
  function dayExtras(d) {
    let h = "";
    const sel = d.dinner ? dinnerOpt(d).id : null;
    if (d.routes) {
      const rs = d.routes.filter((r) => !r.opt || r.opt === sel);
      const anyTr = rs.some((r) => r.mode === "transit");
      h += `<section class="xsec"><h3>${anyTr ? "🚶🚇 מסלולים ב-Google Maps: הליכה ותחבורה ציבורית" : "🚶 מסלולי הליכה ב-Google Maps"}</h3>
        <p class="hint">מרחק וזמן הליכה לפי מסלול הולכי רגל של OpenStreetMap, בלי העצירות עצמן.${anyTr ? " בקטעי מטרו/RER הזמן הוא הערכה: Google Maps מראה את הרכבת הבאה בזמן אמת." : ""}</p>
        <ol class="rts">${rs.map((r) => `<li>${routeLink(r.stops, r.name, r.mode)}${r.how ? `<span class="rt-m">${rich(r.how)}</span>` : r.km ? `<span class="rt-m">${ltr(r.km + " ק\"מ")} · כ-${ltr(r.min + " דק'")} הליכה</span>` : ""}
          <div class="rt-s">${r.stops.map((q) => esc(q.replace(/, Colmar$/, "").replace(/^(.*?), \d.*$/, "$1"))).join(" ← ")}</div></li>`).join("")}</ol></section>`;
    }
    if (d.streets) {
      const st = d.streets;
      h += `<section class="xsec"><h3>📸 ${esc(st.title)}</h3>
        <div class="ph-times">${st.times.map(([a, b]) => `<span><b>${esc(a)}</b> ${ltr(b)}</span>`).join("")}</div>
        <div class="streets">${st.list.map((x) => `<article class="street">${img(x.img, x.name)}
          <div class="in"><h4>${ltr(x.name)}</h4><p>${rich(x.what)}</p><div class="s">🕒 ${rich(x.when)}</div>${pin(x.map)}</div></article>`).join("")}</div></section>`;
    }
    if (d.taste) {
      const tz = d.taste, done = store.get("taste");
      const n = tz.list.filter((f) => done[d.id + ":" + f.id]).length;
      h += `<section class="xsec"><h3>🥨 ${esc(tz.title)} <span class="tag" style="background:var(--surface)">טעמנו ${n} מתוך ${tz.list.length}</span></h3>
        <div class="phrase"><b>להזמנה בלי חזיר:</b><p dir="ltr" lang="fr">${esc(tz.phrase.fr)}</p><p>${esc(tz.phrase.he)}</p></div>
        <div class="taste">${tz.list.map((f) => { const k = d.id + ":" + f.id; return `<label class="tst${done[k] ? " done" : ""}">
          ${f.img ? img(f.img, f.fr) : `<span class="tst-e">${f.emoji || "🍽️"}</span>`}
          <span class="tst-t"><b dir="ltr">${esc(f.fr)}</b><span>${rich(f.he)}</span></span>
          <input type="checkbox" data-taste="${esc(k)}" ${done[k] ? "checked" : ""} aria-label="טעמנו"></label>`; }).join("")}</div>
        <h4 class="sub4">איפה לטעום</h4><ul class="where">${tz.where.map(([a, b]) => `<li><b dir="ltr">${esc(a)}</b>: ${rich(b)}</li>`).join("")}</ul></section>`;
    }
    if (d.mkSum) {
      h += `<section class="xsec"><h3>🎄 סיכום השווקים של היום</h3>
        <p class="hint">${rich(d.mkHint || "ששת השווקים הרשמיים, ובנפרד Noël Féérique, שהוא אזור אטרקציות ולא שוק.")}</p>
        <div class="tbl-wrap"><table class="mksum"><thead><tr><th>#</th><th>שוק</th><th>שעות ${esc(d.date)}</th><th>מתי אנחנו שם</th><th>סה"כ</th><th>מה יש</th></tr></thead>
        <tbody>${d.mkSum.map((m) => `<tr class="${m.extra ? "extra" : ""}"><td>${m.extra ? "🎠" : `<b class="mk-n">${m.mk}</b>`}</td>
          <td><b>${ltr(m.name)}</b>${m.place ? `<div class="s">${ltr(m.place)}</div>` : ""}${m.extra ? `<div class="s">אטרקציה, לא שוק רשמי</div>` : ""}</td>
          <td>${ltr(m.hours)}</td><td>${m.visits.map((v) => `<div>${rich(v)}</div>`).join("")}</td><td>${rich(m.total)}</td><td>${rich(m.what)}</td></tr>`).join("")}</tbody></table></div></section>`;
    }
    const todos = todoList().filter((t) => t.day === d.id);
    if (todos.length) {
      h += `<section class="xsec todos"><h3>✅ להכין לפני ${esc(d.date)}</h3>${todos.map((t) => `
        <div class="todo${todoState[t.id] ? " done" : ""}"><input type="checkbox" id="tdd-${t.id}" data-todo="${t.id}" ${todoState[t.id] ? "checked" : ""}>
        <label for="tdd-${t.id}">${rich(t.text)}</label>${t.due ? `<span class="due">${ltr("עד " + t.due)}</span>` : ""}</div>`).join("")}
        <p class="hint">אותן משימות מופיעות גם ברשימה הכללית בעמוד "כל הימים". הסימון נשמר במכשיר הזה.</p></section>`;
    }
    return h;
  }

  /* ---------- "What now?" live view (France time) ---------- */
  function liveClock() {
    const q = new URLSearchParams(location.search).get("now"); // for testing: ?now=25.12T14:10
    if (q && /^\d\d\.\d\dT\d\d:\d\d$/.test(q)) { const [dm, hm] = q.split("T"); return { dm, min: toMin(hm) }; }
    const n = parisNow(); return { dm: n.year === "2026" ? n.dm : "", min: n.min };
  }
  // In Paris the days mix walking and metro, so let Google Maps offer public transport too
  const navUrl = (q, mode = "walking") => `https://www.google.com/maps/dir/?api=1&travelmode=${mode}&destination=${encodeURIComponent(q)}${pid(q) ? "&destination_place_id=" + pid(q) : ""}`;
  const dur = (m) => (m >= 60 ? `${Math.floor(m / 60)} שע' ${m % 60 ? (m % 60) + " דק'" : ""}` : `${m} דק'`);
  function liveHtml(d) {
    const L0 = (LIVE[d.id] || []).filter((x) => x.t).slice().sort((a, b) => a.t.localeCompare(b.t));
    const st = (x) => liveState[d.id + "|" + x.key];
    const open = L0.filter((x) => !st(x));
    const c = liveClock(), today = c.dm === d.date;
    const [dd, mm] = d.date.split(".").map(Number), [cd, cm] = (c.dm || "00.00").split(".").map(Number);
    const after = c.dm && (cm > mm || (cm === mm && cd > dd));
    let cur = null, next = null;
    if (today) {
      cur = open.find((x) => toMin(x.t) <= c.min && c.min < toMin(x.end || x.t) + (x.end ? 0 : 30)) || null;
      next = open.find((x) => toMin(x.t) > c.min && x !== cur) || null;
      if (!cur && !next) next = null;
    } else if (!after) next = open[0] || null;
    const target = [next, ...open.slice(next ? open.indexOf(next) + 1 : 0)].find((x) => x && x.map) || (cur && cur.map ? cur : null);
    const dn = d.dinner ? dinnerOpt(d) : null;
    const item = (x, lbl) => x ? `<div class="lv-item"><span class="lv-lbl">${lbl}</span>
        <a href="#${x.anchor}" data-jump="${x.anchor}"><b>${ltr(x.t + (x.end ? "–" + x.end : ""))}</b> ${rich(x.what)}</a>
        <div class="lv-acts"><button type="button" data-live="${d.id}|${esc(x.key)}|done">✓ בוצע</button>${x.opt ? `<button type="button" data-live="${d.id}|${esc(x.key)}|skip">⏭ דילוג</button>` : ""}</div></div>` : "";
    const head = today ? `עכשיו ${ltr(String(Math.floor(c.min / 60)).padStart(2, "0") + ":" + String(c.min % 60).padStart(2, "0"))} בצרפת`
      : after ? "היום הזה כבר עבר" : `המצב החי יפעל ב-${esc(d.date)} לפי שעון צרפת. בינתיים: תחילת היום`;
    const left = today && next ? `<div class="lv-left">⏳ עוד ${ltr(dur(toMin(next.t) - c.min))} לפעילות הבאה</div>` : "";
    const rest = open.filter((x) => x !== cur && x !== next && (!today || toMin(x.end || x.t) > c.min));
    const doneL = L0.filter((x) => st(x));
    return `<div class="lv-h"><h3>📍 מה עכשיו?</h3><span>${head}</span></div>
      ${target ? `<a class="btn lv-nav" href="${navUrl(target.map, d.city === "paris" ? "transit" : "walking")}" target="_blank" rel="noopener">🧭 נווט ליעד הבא: ${rich(target.what)}</a>
        <p class="lv-hint">נפתח ב-Google Maps, שמחשב את הדרך מהמיקום הנוכחי שלך. האתר עצמו לא מבקש גישה למיקום.</p>` : ""}
      ${item(cur, "עכשיו")}${item(next, "הבא")}${left}
      ${!cur && !next && today ? `<p>אין עוד פעילויות פתוחות להיום ✨</p>` : ""}
      ${dn ? `<div class="lv-dn">🍽️ ארוחת הערב שנבחרה: <b>${rich(dn.title)}</b> (${ltr(dn.time)})</div>` : ""}
      ${rest.length ? `<details class="lv-rest"><summary>עוד ${rest.length} פעילויות להיום</summary><ol>${rest.map((x) => `<li><a href="#${x.anchor}" data-jump="${x.anchor}">${ltr(x.t)} ${rich(x.what)}</a>${x.opt ? ` <span class="tag opt">רשות</span>` : ""}</li>`).join("")}</ol></details>` : ""}
      ${doneL.length ? `<details class="lv-rest"><summary>בוצע או דולג: ${doneL.length}</summary><ol>${doneL.map((x) => `<li>${st(x) === "skip" ? "⏭" : "✓"} ${ltr(x.t)} ${rich(x.what)} <button type="button" class="lv-undo" data-live="${d.id}|${esc(x.key)}|undo">ביטול</button></li>`).join("")}</ol></details>` : ""}`;
  }

  function dayHead(d, link) {
    const cities = [d.city, d.city2].filter(Boolean).map((c) => esc(C[c].name) + en(C[c].name)).join(" ← ");
    const inner = `
      <div class="day-date"><span class="n">${esc(d.n)}</span><span class="w">${esc(d.weekday)}</span></div>
      <div class="day-meta">
        <span class="city-tag">${cities}<span class="today-tag"> · היום</span></span> <span class="past-tag">✓ הושלם</span>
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
      LIVE[d.id] = []; RID[d.id] = 0; KEYS[d.id] = {};
      if (d.parts) {
        rows = d.parts.map((p, i) => {
          const [from, to] = p.range.split("–");
          let prow = p.rows;
          if (p.dinner) {
            // Attach the dinner choice to the dinner row itself (or the first row) instead of a separate box
            prow = dinnerOpt(d).rows.slice();
            const k = Math.max(0, prow.findIndex((r) => r.kind === "dinner"));
            prow[k] = Object.assign({}, prow[k], { _chooser: dinnerPicker(d) });
          }
          const w = withMeals(prow, d, from, i === d.parts.length - 1 ? "99:99" : to, S);
          return `<li class="part"><div class="part-t">${esc(p.name)}: ${esc(p.title)} ${ltr(p.range)}</div>${p.zoom != null ? `<button type="button" class="part-map" data-partmap="${p.zoom}">🗺️ מפה של ${esc(d.zooms[p.zoom].name)}</button>` : ""}${routeLink(w.pts, "מסלול הליכה לחלק הזה")}</li>` +
            w.html;
        }).join("");
      } else {
        const w = withMeals(d.items, d, "00:00", "99:99", S);
        const rl = routeLink(w.pts, "מסלול הליכה של היום");
        rows = (rl ? `<li class="part route-only">${rl}</li>` : "") + w.html;
      }
      body += `<ol class="rows">${rows}</ol>`;
      if (d.ifTime) body += `<section class="if-time"><h3>⏳ ${d.ifTimeTitle ? esc(d.ifTimeTitle) + ": " : ""}רק אם נספיק</h3><p class="hint">לא בלו״ז. אופציות להוסיף אם נשאר זמן.</p><ol class="rows">${d.ifTime.map((r) => row(r, d, itemKey(d, r.what))).join("")}</ol></section>`;
      if (d.open) body += `<div class="day-open">🗺️ שאר היום עוד פתוח לתכנון</div>`;
      body += dayMapBox(d, S);
      body += dayExtras(d);
    }
    const live = !opts.compact && d.live && !d.done ? `<section class="live" data-live="${d.id}">${liveHtml(d)}</section>` : "";
    return `<article class="day" id="${d.id}" data-dayof="${esc(d.date)}" style="--c:${cityColor(d.city)}">${dayHead(d, opts.compact)}${!opts.compact && d.transport ? trainTable(d) : ""}${live}${body}</article>`;
  }

  function todosCard() {
    const list = todoList(), open = list.filter((t) => !todoState[t.id]), done = list.filter((t) => todoState[t.id]);
    const item = (t, i) => todoEditing === t.id ? `
      <div class="todo editing" data-tdid="${t.id}">
        <div class="td-form">
          <textarea class="td-text" rows="3" aria-label="טקסט המשימה">${esc(t.text)}</textarea>
          <label class="td-due">עד תאריך <input class="td-date" value="${esc(t.due || "")}" placeholder="22.12" dir="ltr"></label>
          <div class="td-btns"><button type="button" class="btn" data-tdsave="${t.id}">שמירה</button><button type="button" class="btn ghost" data-tdcancel>ביטול</button></div>
        </div>
      </div>` : `
      <div class="todo${todoState[t.id] ? " done" : ""}" data-tdid="${t.id}"${todoState[t.id] ? "" : " data-open"}>
        ${todoState[t.id] ? "" : `<button type="button" class="td-drag" data-tddrag aria-label="גרירה לשינוי הסדר (או חצים במקלדת)" title="גוררים כדי לשנות את הסדר">⠿</button>`}
        <input type="checkbox" id="td-${t.id}" data-todo="${t.id}" ${todoState[t.id] ? "checked" : ""}>
        <label for="td-${t.id}">${rich(t.text)}</label>
        ${t.due ? `<span class="due">${ltr("עד " + t.due)}</span>` : ""}
        <span class="td-act">
          <button type="button" data-tded aria-label="עריכה">✏️</button><button type="button" data-tddel aria-label="מחיקה">🗑️</button>
        </span>
      </div>`;
    const nDel = Object.keys(todoEdit.del).length;
    return `<section class="card todos"><h3>✅ לסגור לפני הטיול <small>${open.length} פתוחות</small></h3>${open.map(item).join("")}
      ${done.length ? `<h4 class="td-sub">הושלמו (${done.length})</h4>${done.map(item).join("")}` : ""}
      <p class="hint td-hint">גוררים את ⠿ כדי לשנות את הסדר. אפשר גם לערוך ולמחוק. השינויים נשמרים במכשיר הזה בלבד.${nDel ? ` <button type="button" class="linkbtn" data-tdrestore>שחזור ${nDel} משימות שנמחקו</button>` : ""}</p></section>`;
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
          <span class="city-tag">${esc(w.place || C[w.city].name)}${en(w.place || C[w.city].name)}</span>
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
        <a class="lnk" href="${mapUrl(h.name + ", " + h.addr)}" target="_blank" rel="noopener">📍 ${ltr(h.addr)}</a>${copyBtn(h.addr)}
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

  /* ---------- Moving the marks to another device ----------
     Everything is saved per browser, so the marks travel inside a link (after the #, which is never sent to a server).
     The receiving side only adds: nothing that is already marked there is removed. */
  const XF = ["live", "todos", "taste", "foods", "dishes"]; // plain "name: marked" lists
  const XF_BAD = ["__proto__", "constructor", "prototype"];
  const b64 = (u8) => { let s = ""; u8.forEach((x) => (s += String.fromCharCode(x))); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (x) => x.charCodeAt(0));
  const pipe = async (u8, T2) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(T2)).arrayBuffer());
  async function xferLink(withNotes) {
    const o = {};
    XF.forEach((k) => { const v = store.get(k), y = {}; Object.keys(v).forEach((i) => { if (v[i]) y[i] = v[i]; }); if (Object.keys(y).length) o[k] = y; });
    const dn = store.get("dinner"); if (Object.keys(dn).length) o.dinner = dn;
    const te = store.get("todoEdit"); if (Object.keys(te).length) o.todoEdit = te;
    if (withNotes) { const n = store.get("notes"); if (Object.keys(n).length) o.notes = n; }
    const raw = new TextEncoder().encode(JSON.stringify(o));
    let code;
    try { code = "z" + b64(await pipe(raw, new CompressionStream("deflate-raw"))); } catch { code = "j" + b64(raw); }
    return { url: location.origin + location.pathname + "#import=" + code, empty: !Object.keys(o).length, sum: xferSum(o) };
  }
  // Only known lists with short text values are accepted from a link
  function xferClean(o) {
    const map = (v, max) => { const y = {}; if (v && typeof v === "object" && !Array.isArray(v)) Object.keys(v).slice(0, 500).forEach((k) => { const x = v[k]; if (!XF_BAD.includes(k) && k.length < 300 && (x === true || x === 1 || (typeof x === "string" && x && x.length <= max))) y[k] = x; }); return y; };
    const r = {}; if (!o || typeof o !== "object") return r;
    XF.concat("dinner").forEach((k) => { const y = map(o[k], 20); if (Object.keys(y).length) r[k] = y; });
    const n = map(o.notes, 4000); if (Object.keys(n).length) r.notes = n;
    const e = o.todoEdit;
    if (e && typeof e === "object") {
      const t = { text: map(e.text, 1000), due: map(e.due, 20), del: map(e.del, 20), order: Array.isArray(e.order) ? e.order.filter((x) => typeof x === "string" && x.length < 60).slice(0, 200) : [] };
      if (t.order.length || ["text", "due", "del"].some((k) => Object.keys(t[k]).length)) r.todoEdit = t;
    }
    return r;
  }
  async function xferRead(text) {
    const m = /#import=([zj])([\w-]+)/.exec(text || ""); if (!m || m[2].length > 60000) return null;
    try {
      let u = unb64(m[2]); if (m[1] === "z") u = await pipe(u, new DecompressionStream("deflate-raw"));
      const r = xferClean(JSON.parse(new TextDecoder().decode(u)));
      return Object.keys(r).length ? r : null;
    } catch { return null; }
  }
  function xferSum(o) {
    const n = (k) => Object.keys(o[k] || {}).length, s = [];
    if (n("live")) s.push(n("live") === 1 ? "פעילות אחת שסומנה" : `${n("live")} פעילויות שסומנו`);
    if (n("todos")) s.push(n("todos") === 1 ? "משימה אחת שהושלמה" : `${n("todos")} משימות שהושלמו`);
    const f = n("taste") + n("foods") + n("dishes"); if (f) s.push(f === 1 ? "מאכל אחד שטעמתם" : `${f} מאכלים שטעמתם`);
    if (n("dinner")) s.push("בחירת ארוחות הערב");
    if (o.todoEdit) s.push("שינויים ברשימת המשימות");
    if (n("notes")) s.push(n("notes") === 1 ? "הערה אחת" : `${n("notes")} הערות`);
    return s;
  }
  function xferApply(o) {
    XF.concat("dinner").forEach((k) => { if (o[k]) store.set(k, Object.assign(store.get(k), o[k])); });
    if (o.notes) store.set("notes", Object.assign({}, o.notes, store.get("notes"))); // a note already here wins
    if (o.todoEdit) {
      const me = Object.assign({ order: [], text: {}, due: {}, del: {} }, store.get("todoEdit"));
      ["text", "due", "del"].forEach((k) => Object.assign(me[k], o.todoEdit[k]));
      if (o.todoEdit.order.length) me.order = o.todoEdit.order;
      store.set("todoEdit", me);
    }
    // Check that this browser really keeps it (private browsing may not)
    return Object.keys(o).every((k) => Object.keys(store.get(k)).length);
  }
  const xferCard = () => `<section class="card xfer"><h3>🔄 העברת הסימונים</h3>
    <p class="hint">הסימונים נשמרים רק במכשיר הזה. אפשר לשלוח אותם בקישור לטלפון או למחשב אחר.</p>
    <button type="button" class="btn" data-xfer>להעביר או לקבל סימונים</button></section>`;
  function xferDlg(html) {
    let dlg = $("xfer");
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.id = "xfer"; dlg.setAttribute("aria-labelledby", "xfer-h"); document.body.append(dlg);
      dlg.addEventListener("click", xferClick);
      dlg.addEventListener("change", (e) => { if (e.target.matches("[data-xf-notes]")) xferFill(dlg); });
      dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
    }
    dlg.innerHTML = `<div class="tr-top"><h2 id="xfer-h">🔄 העברת הסימונים</h2><button type="button" data-xf-x aria-label="סגירה">✕</button></div><div class="tr-body">${html}</div>`;
    if (!dlg.open) dlg.showModal();
    document.documentElement.style.overflow = "hidden";
    return dlg;
  }
  function openXfer() {
    const dlg = xferDlg(`<h3>1. לשלוח מהמכשיר הזה</h3><p class="xf-sum"></p>
      ${Object.keys(store.get("notes")).length ? '<label class="chk"><input type="checkbox" data-xf-notes> לצרף גם את ההערות שכתבתי</label>' : ""}
      <div class="xf-btns"><button type="button" class="btn" data-xf-share hidden>📤 שליחה</button><button type="button" class="btn" data-xf-copy hidden>📋 העתקת הקישור</button></div>
      <h3>2. לקבל במכשיר הזה</h3>
      <p>קיבלתם קישור? לוחצים עליו, או מדביקים אותו כאן. אם פותחים את האתר מהאייקון במסך הבית, צריך להדביק כאן.</p>
      <label for="xf-in">הקישור שקיבלתי</label><textarea id="xf-in" rows="3" dir="ltr" autocomplete="off"></textarea>
      <button type="button" class="btn" data-xf-paste>הוספת הסימונים</button>
      <p class="xf-msg" role="status"></p>`);
    xferFill(dlg);
  }
  let xfUrl = "";
  async function xferFill(dlg) {
    const nb = dlg.querySelector("[data-xf-notes]"), r = await xferLink(!!(nb && nb.checked));
    xfUrl = r.url;
    dlg.querySelector(".xf-sum").textContent = r.empty ? "עוד אין כאן סימונים לשלוח." : "בקישור: " + r.sum.join(", ") + ".";
    dlg.querySelector("[data-xf-share]").hidden = r.empty || !navigator.share;
    dlg.querySelector("[data-xf-copy]").hidden = r.empty;
  }
  function xferAsk(o) {
    const dlg = xferDlg(`<h3>להוסיף את הסימונים למכשיר הזה?</h3><p>${esc(xferSum(o).join(", "))}.</p>
      <p>מה שכבר סימנתם כאן יישאר.</p>
      <div class="xf-btns"><button type="button" class="btn" data-xf-yes>כן, להוסיף</button><button type="button" class="btn" data-xf-x>לא עכשיו</button></div><p class="xf-msg" role="status"></p>`);
    dlg._data = o;
  }
  async function xferClick(e) {
    const dlg = e.currentTarget, on = (s) => e.target.closest(s), msg = (t) => { const m = dlg.querySelector(".xf-msg"); if (m) m.textContent = t; };
    if (e.target === dlg || on("[data-xf-x]")) return dlg.close();
    if (on("[data-xf-share]")) { try { await navigator.share({ title: "הסימונים שלנו מהטיול", url: xfUrl }); } catch {} return; }
    if (on("[data-xf-copy]")) {
      const b = on("[data-xf-copy]"); let ok = false;
      try { await navigator.clipboard.writeText(xfUrl); ok = true; } catch {
        const t = document.createElement("textarea"); t.value = xfUrl; t.readOnly = true; dlg.append(t); t.select(); // inside the dialog: the rest of the page is inert
        try { ok = document.execCommand("copy"); } catch {} t.remove();
      }
      b.textContent = ok ? "✓ הקישור הועתק" : "ההעתקה לא הצליחה"; return;
    }
    if (on("[data-xf-paste]")) { const o = await xferRead(dlg.querySelector("#xf-in").value); return o ? xferAsk(o) : msg("הקישור לא תקין. צריך להעתיק את כולו, כמו שנשלח."); }
    if (on("[data-xf-yes]")) {
      if (!xferApply(dlg._data)) return msg("הדפדפן הזה לא שומר נתונים. אולי זו גלישה פרטית.");
      location.reload(); // all lists are read again from what was saved
    }
  }
  async function xferFromHash() {
    if (!location.hash.startsWith("#import=")) return;
    const h = location.hash; history.replaceState(null, "", location.pathname + location.search + "#days");
    const o = await xferRead(h);
    if (o) xferAsk(o); else xferDlg("<h3>הקישור לא תקין</h3><p>אולי הוא נחתך בדרך. כדאי לבקש שישלחו אותו שוב.</p>");
  }

  /* ---------- Views ---------- */
  function viewDays(sel) {
    const chips = `<div class="chips">
      <a class="chip txt${!sel ? " on" : ""}" href="#days">כל הימים</a>
      ${T.days.map((d) => `<a class="chip${sel === d.id ? " on" : ""}" data-dayof="${esc(d.date)}" style="--c:${cityColor(d.city)}" href="#days/${d.id}"><b>${esc(d.n)}</b>${esc(d.weekday)}</a>`).join("")}
    </div>`;
    if (!sel) {
      return chips + `<p class="hint">לוחצים על יום כדי לראות את התכנון שלו בנפרד.</p>` +
        T.days.map((d) => `<div id="all-${d.id}">${dayCard(d, { compact: true })}</div>`).join("") + todosCard() + xferCard();
    }
    const i = T.days.findIndex((d) => d.id === sel);
    const d = T.days[i];
    const prev = T.days[i - 1], next = T.days[i + 1];
    const pager = `<a class="btn back-all" href="#days" data-from="${d.id}">→ חזרה לכל הימים</a>
    <div class="pager">
      ${prev ? `<a class="btn" href="#days/${prev.id}">→ יום קודם: ${esc(prev.date)}</a>` : "<span></span>"}
      ${next ? `<a class="btn" href="#days/${next.id}">יום הבא: ${esc(next.date)} ←</a>` : "<span></span>"}
    </div>`;
    return chips + pager + dayCard(d) + xferCard();
  }

  function viewCity(key) {
    const c = C[key];
    const hotel = T.hotels.find((h) => h.city === key);
    const wx = T.weather.filter((w) => c.days.some((id) => dayById(id).date === w.date));
    let html = `<section class="banner" style="--c:${c.color};background-image:url('images/s/${c.img}.jpg')">
        <div class="in"><h2>${esc(c.name)}${en(c.name)}</h2><p>${ltr(c.dates)} · ${esc(c.nights)}</p></div>
      </section>
      <div class="minirow" style="--c:${c.color}">
        <a class="mini" href="#stay"><b>🏨 <span dir="ltr">${esc(hotel.name)}</span></b><span>${ltr(hotel.addr)}</span></a>
        ${wx.map((w) => `<a class="mini" href="#weather"><b>${w.place ? esc(w.place) + " · " : ""}${esc(w.date)} · ${ltr(w.hi + "° / " + w.lo + "°")}</b><span>${rich(w.cond)}</span></a>`).join("")}
        <a class="mini" href="#markets/${key}"><b>🎄 שווקים ב${esc(c.name)}</b><span>שעות פתיחה ותמונות</span></a>
      </div>`;
    html += c.days.map((id) => dayCard(dayById(id))).join("");
    html += splitCard(key);
    if (key === "strasbourg") {
      html += `<h2 class="sect">✨ רחובות מקושטים</h2><p class="hint">לעבור בהם בדרך, לא עצירות.</p>
        <div class="cards sm">${T.streets.map((s) => `<article class="pcard" style="--c:var(--gold)">${img(s.img, s.name)}<div class="in"><h3 dir="ltr" style="text-align:right;font-size:16px">${esc(s.name)}</h3><div class="links">${pin(s.map)}</div></div></article>`).join("")}</div>`;
      html += foodsBlock();
    }
    return html;
  }

  // "Which market on which day" card for a city (T.mkSplit[city])
  function splitCard(ck) {
    const x = (T.mkSplit || {})[ck]; if (!x) return "";
    const total = x.days.reduce((a, d) => a + d.markets.length, 0);
    return `<section class="mksplit" style="--c:${cityColor(ck)}"><h3>${esc(x.title)}</h3><div class="mks-box">
      ${x.days.map((d) => `<div class="mks-day"><div class="mks-h"><a href="#days/${d.day}"><b>${esc(d.label)}</b></a><span class="mks-n">${d.markets.length === 1 ? "שוק אחד" : d.markets.length + " שווקים"}</span></div>
        <ol>${d.markets.map((m) => `<li value="${m.n}"><span dir="ltr">${esc(m.name)}</span>${m.note ? ` <span class="mks-note">${rich(m.note)}</span>` : ""}</li>`).join("")}</ol></div>`).join("")}
      <div class="mks-total"><b>${total} שווקים בסך הכול</b>${x.note ? `<p>${rich(x.note)}</p>` : ""}</div></div></section>`;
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
    // Days where this market is a stop in the schedule (market rows with the same map query, or m.planMap when the row uses another one)
    const inPlan = (m) => T.days.filter((d) => {
      const rows = [...(d.items || []), ...(d.parts || []).flatMap((p) => p.rows || []), ...(d.dinner ? d.dinner.options.flatMap((o) => o.rows || []) : [])];
      return rows.some((r) => r.map && (r.map === m.map || r.map === m.planMap) && (r.kind === "market" || r.mk || r.extra));
    });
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
        const pd = inPlan(m);
        const plan = pd.length ? `<span class="mk-plan"><span class="mk-star" title="השוק כבר בלו&quot;ז">⭐ בלו"ז</span>${pd.map((d) =>
          `<a class="mk-go" data-dayof="${esc(d.date)}" href="#days/${d.id}" data-goto="${d.id}|${esc(m.planMap || m.map)}">${esc(d.date)} ←</a>`).join("")}</span>` : "";
        const pre = `<span class="mk-rank"><b>${i + 1}</b> <span class="mk-stars">${w[1]}</span> <span class="mk-worth w${m.score || 0}">${w[0]}</span></span>${plan}`;
        return `<tr class="mk-row${pd.length ? " in-plan" : ""}">${nameCell(id, m, "", pre)}${days.map((d) => {
          const v = m.hours[d.date] || "לאמת";
          return `<td class="here${v === "סגור" ? " closed" : ""}" style="--c:${cityColor(m.city)}">${rich(v)}</td>`;
        }).join("")}</tr>` + details(id, m, `${pts([m.why, m.note], "s")}${m.unverified ? `<div class="tags"><span class="tag warn">לא אומת: ${rich(m.unverified)}</span></div>` : ""}`, cols);
      }).join("");
      return `<h3 class="mk-city-h" style="--c:${cityColor(ck)}">${esc(C[ck].name)} <span>${list.length} שווקים · ${esc(C[ck].dates)}</span></h3>
        <div class="tbl-wrap"><table class="mk mk-c">${head}<tbody>${rows}</tbody></table></div>${splitCard(ck)}`;
    }).join("");
    return chips +
      `<h2 class="sect">🎄 השווקים ושעות הפתיחה</h2><p class="hint">כל שורה היא שוק אחד, מסודר בכל עיר לפי כמה שווה לראות אותו (הדירוג הוא ההמלצה שלנו). העמודות הן הימים שבהם אנחנו באותה עיר. לוחצים על שם של שוק כדי לראות למה כדאי, תמונה ומיקום. "לאמת" ו"לא פורסם" עוד צריכים בדיקה.</p>` +
      tables;
  }

  function recCard(r, i) {
    return `<article class="rec" style="--c:${cityColor(r.city)}">
      <div class="rec-top"><b class="rec-n">${i + 1}</b><div><h3>${rich(r.name)}</h3><span class="when">${rich(r.type)}${r.area ? " · " + rich(r.area) : ""}</span></div></div>
      ${r.pick ? `<div class="rec-pick">${esc(r.pick)}</div>` : ""}
      ${r.rating ? `<div class="rec-rate">${r.rating.split(" · ").map((x) => `<span>${esc(x)}</span>`).join("")}</div>` : ""}
      ${pts([r.why, kv("בלי חזיר", r.order), kv("מחיר", r.price), kv("שעות", r.open), kv("הזמנה", r.book)], "s")}
      ${r.addr ? `<a class="lnk" href="${mapUrl(r.map || r.name + ", " + r.addr)}" target="_blank" rel="noopener">📍 ${ltr(r.addr)}</a>${copyBtn(addrOf(r.map) || r.addr)}` : ""}
      ${r.unverified ? `<div class="tags"><span class="tag warn">לא אומת: ${rich(r.unverified)}</span></div>` : ""}
      <div class="acts">${r.addr ? pin(r.map || r.name + ", " + r.addr, true) : ""}${web(r.site)}${r.src ? `<a class="lnk" href="${esc(r.src)}" target="_blank" rel="noopener">⭐ מישלן</a>` : ""}${r.tel ? `<a class="lnk" href="tel:${esc(r.tel)}">📞 להתקשר</a>` : ""}</div>
    </article>`;
  }

  /* ---------- Must-taste dishes ---------- */
  const PORK = { no: ["ok", "בלי חזיר"], yes: ["warn", "יש חזיר"], usually: ["warn", "בדרך כלל עם חזיר"], varies: ["maybe", "תלוי בגרסה"] };
  function dishCard(f, i) {
    const tasted = store.get("dishes");
    const pk = PORK[f.pork] || null;
    const best = (f.best || []).map((b) => `<li><b>${rich(b.name)}</b>${b.addr ? ` <span class="s">· ${rich(b.addr)}</span>` : ""}${b.why ? `<div class="s">${rich(b.why)}</div>` : ""}
        <div class="dish-act">${pin(b.mapq || b.name + (b.addr ? ", " + b.addr : ""))}${b.src ? `<a href="${esc(b.src)}" target="_blank" rel="noopener">מקור</a>` : ""}</div></li>`).join("");
    return `<article class="dish${tasted[f.id] ? " tasted" : ""}" style="--c:${C[f.city].color}">
      ${f.img ? img(f.img, f.name, "dish-img") : ""}
      <div class="in">
        <div class="dish-h"><span class="dish-n">${i + 1}</span><div><h3>${esc(f.he)}</h3><span class="when">${ltr(f.name)}</span></div></div>
        ${pts([f.what, kv("עונה", f.season)], "s")}
        ${pk ? `<div class="dish-pork ${pk[0]}">🐖 ${esc(pk[1])}${f.porkNote ? `: ${rich(f.porkNote)}` : ""}</div>` : ""}
        ${best ? `<div class="dish-best"><h4>📍 איפה הכי טוב לטעום</h4><ul>${best}</ul></div>` : ""}
        <label class="chk"><input type="checkbox" data-dish="${esc(f.id)}" ${tasted[f.id] ? "checked" : ""}> טעמנו</label>
      </div></article>`;
  }
  function viewDishes(key) {
    const list = (T.dishes || []).filter((f) => f.city === key);
    const tasted = store.get("dishes");
    const n = list.filter((f) => tasted[f.id]).length;
    return `<h2 class="sect">🥨 מאכלים שחייב לטעום ב${esc(C[key].name)} <span class="tag" style="background:var(--surface)">טעמנו ${n} מתוך ${list.length}</span></h2>
      <p class="hint">מסודר מהחשוב ביותר לפחות, לפי מה שמדריכי אוכל ולשכות התיירות ממליצים. לכל מאכל: מה זה, אם יש בו חזיר, ואיפה הכי ממליצים לטעום אותו (כשיש מקור שממליץ על מקום). את "טעמנו" אפשר לסמן, והסימון נשמר במכשיר הזה.</p>
      <div class="dishes">${list.map(dishCard).join("")}</div>`;
  }

  function viewFood(key, mode) {
    key = C[key] ? key : "strasbourg";
    const c = C[key];
    const dishes = mode === "dishes";
    const chips = `<div class="chips">${Object.entries(C).map(([k, x]) =>
      `<a class="chip txt${k === key ? " on" : ""}" style="--c:${x.color}" href="#food/${k}${dishes ? "/dishes" : ""}">${esc(x.name)}</a>`).join("")}</div>
      <div class="seg"><a class="${dishes ? "" : "on"}" href="#food/${key}">🍽️ מסעדות</a><a class="${dishes ? "on" : ""}" href="#food/${key}/dishes">🥨 מאכלים שחייב לטעום</a></div>`;
    if (dishes) return chips + viewDishes(key);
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
      <article class="pcard" style="--c:var(--paris)"${tripAttr(f.date, f.doneAt || f.arr)}>${img("flight", "מטוס אל על")}
        <div class="in"><span class="when">${esc(f.date)} · אל על ${ltr(f.no)}</span>
        <h3>${esc(f.from)} ← ${esc(f.to)}</h3><span class="big">${ltr(f.dep)} ← ${ltr(f.arr)}</span>
        <div class="tags"><span class="tag booked">הוזמן</span>${DONE_TAG}</div></div></article>`).join("");
    const trains = T.trains.map((r) => `
      <article class="pcard" style="--c:var(--paris)"${tripAttr(r.date, r.arr)}>${img(r.img, "רכבת " + r.type)}
        <div class="in"><span class="when">${esc(r.date)} · ${ltr(r.type)}</span>
        <h3>${ltr(r.from)} ← ${ltr(r.to)}</h3><span class="big">${ltr(r.dep)} ← ${ltr(r.arr)}</span>
        <span class="s">${rich(r.seat)}</span>
        <div class="tags"><span class="tag booked">הוזמן</span>${DONE_TAG}</div>
        ${r.notes ? `<ul>${r.notes.map((n) => `<li>${rich(n)}</li>`).join("")}</ul>` : ""}</div></article>`).join("");
    return `<h2 class="sect">🏨 לינה ונסיעות</h2><p class="hint">כל המלונות הוזמנו ואושרו.</p>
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
      <p class="hint">תחזית מ-Open-Meteo, בהשוואה בין כמה מודלים: נבדקה ב-23.12 אחר הצהריים. הסיכוי לגשם הוא לשעות 07:00–23:00. אף מודל לא צופה שלג. התחזית לפריז עוד יכולה להשתנות.</p>` +
      T.weather.map(weatherCard).join("");
  }

  /* ---------- Router ---------- */
  function render() {
    const [tab, sub, sub2] = (location.hash.slice(1) || "days").split("/");
    const active = TABS.some(([k]) => k === tab) ? tab : "days";
    $("tabs").innerHTML = TABS.map(([k, n]) => `<a href="#${k}"${k === active ? ' aria-current="page"' : ""}>${n}</a>`).join("");
    const v = $("view");
    if (active === "days") v.innerHTML = viewDays(dayById(sub) ? sub : "");
    else if (C[active]) v.innerHTML = viewCity(active);
    else if (active === "markets") v.innerHTML = viewMarkets(sub);
    else if (active === "food") v.innerHTML = viewFood(sub, sub2);
    else if (active === "stay") v.innerHTML = viewStay();
    else if (active === "weather") v.innerHTML = viewWeather();
    const cur = $("tabs").querySelector('[aria-current]');
    if (cur) cur.scrollIntoView({ inline: "center", block: "nearest" });
    markTrips();
    markDone();
    initMaps();
    Object.keys(notes).forEach((id) => { const el = document.getElementById(id); if (el) showRowNote(el, notes[id]); });
  }
  window.addEventListener("hashchange", () => {
    xferFromHash();
    render();

    // Start each view at its top, just under the sticky tabs
    const nav = document.querySelector("nav.tabs");
    const top = $("view").getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 8;
    if (window.scrollY > top) window.scrollTo({ top });
    // Came from "★ בלו\"ז" in the markets table: jump to that market's row in the day
    if (goTo) {
      const [day, map] = goTo; goTo = null;
      const st = (STOPS[day] || []).find((x) => !x.alt && x.map === map), rowEl = st && document.getElementById(st.id);
      if (rowEl) setTimeout(() => {
        window.scrollTo({ top: rowEl.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 12, behavior: "smooth" });
        rowEl.classList.remove("flash"); void rowEl.offsetWidth; rowEl.classList.add("flash");
      }, 50);
    }
  });
  let goTo = null;

  $("view").addEventListener("click", (e) => { if (e.target.closest("[data-xfer]")) openXfer(); });
  $("view").addEventListener("click", (e) => {
    const b = e.target.closest("[data-trans]"); if (!b) return;
    const [id, leg] = b.dataset.trans.split("|"); openTransport(dayById(id), leg);
  });

  // 25.12: dinner choice, live view, tasting checklist
  $("view").addEventListener("click", (e) => {
    const b = e.target.closest("[data-dinner]");
    if (b) { const [day, id] = b.dataset.dinner.split(":"); dinnerSel[day] = id; keepScroll(() => store.set("dinner", dinnerSel)); return; }
    const lv = e.target.closest("[data-live]");
    if (lv && lv.tagName === "BUTTON") {
      const parts = lv.dataset.live.split("|"), act = parts.pop(), key = parts.join("|");
      setLive(key, act === "undo" ? "" : act);
      return;
    }
    const db = e.target.closest("[data-done]");
    if (db) setLive(db.dataset.done, liveState[db.dataset.done] === "done" ? "" : "done");
  });
  $("view").addEventListener("change", (e) => {
    const c = e.target.closest("[data-taste]"); if (!c) return;
    const d = store.get("taste"); if (c.checked) d[c.dataset.taste] = 1; else delete d[c.dataset.taste];
    keepScroll(() => store.set("taste", d));
  });
  // Refresh the live box every minute
  setInterval(() => { document.querySelectorAll("section.live[data-live]").forEach((el) => { const d = dayById(el.dataset.live); if (d) el.innerHTML = liveHtml(d); }); }, 60000);

  // Must-taste dishes: "tasted" checkbox
  $("view").addEventListener("change", (e) => {
    const c = e.target.closest("[data-dish]"); if (!c) return;
    const d = store.get("dishes"); if (c.checked) d[c.dataset.dish] = 1; else delete d[c.dataset.dish];
    keepScroll(() => store.set("dishes", d));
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
    const gt = e.target.closest("[data-goto]");
    if (gt) { const i = gt.dataset.goto.indexOf("|"); goTo = [gt.dataset.goto.slice(0, i), gt.dataset.goto.slice(i + 1)]; }
    const zb = e.target.closest("[data-zoom]"); if (zb) { zoomMap(zb.closest(".daymap"), zb.dataset.zoom); return; }
    const pm = e.target.closest("[data-partmap]");
    if (pm) { const bx = pm.closest(".day").querySelector(".daymap"); zoomMap(bx, pm.dataset.partmap); bx.querySelector(".dm-zooms").scrollIntoView({ block: "start" }); return; }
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

  // Copy an address
  $("view").addEventListener("click", async (e) => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    let ok = false;
    try { await navigator.clipboard.writeText(b.dataset.copy); ok = true; } catch {
      const t = document.createElement("textarea"); t.value = b.dataset.copy; t.style.cssText = "position:fixed;top:0;opacity:0"; t.readOnly = true;
      document.body.appendChild(t); t.select(); t.setSelectionRange(0, 999);
      try { ok = document.execCommand("copy"); } catch {} t.remove();
    }
    b.textContent = ok ? "✓ הועתק" : "לא הועתק, לחיצה ארוכה על הכתובת";
    b.classList.toggle("ok", ok); clearTimeout(b._t);
    b._t = setTimeout(() => { b.textContent = "📋 העתקה"; b.classList.remove("ok"); }, 2000);
  });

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

  // Task actions: move, edit, delete, restore (stored per device)
  $("view").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tded],[data-tddel],[data-tdsave],[data-tdcancel],[data-tdrestore]");
    if (!b) return;
    const row = b.closest("[data-tdid]"), id = row && row.dataset.tdid;
    if (b.hasAttribute("data-tded")) {
      todoEditing = id;
    } else if (b.hasAttribute("data-tdcancel")) {
      todoEditing = "";
    } else if (b.dataset.tdsave) {
      const text = row.querySelector(".td-text").value.trim(), due = row.querySelector(".td-date").value.trim();
      if (!text) return;
      todoEdit.text[id] = text; todoEdit.due[id] = due; saveTodoEdit(); todoEditing = "";
    } else if (b.hasAttribute("data-tddel")) {
      const t = todoList().find((x) => x.id === id);
      if (!confirm("למחוק את המשימה?\n\n" + (t ? t.text : ""))) return;
      todoEdit.del[id] = true; saveTodoEdit();
    } else if (b.hasAttribute("data-tdrestore")) {
      todoEdit.del = {}; saveTodoEdit();
    }
    const y = window.scrollY; render(); renderStats(); window.scrollTo(0, y);
    if (todoEditing) { const ta = document.querySelector(".todo.editing .td-text"); ta && ta.focus(); }
    else if (id) { const el = document.querySelector(`.todos [data-tdid="${id}"]`); el && el.classList.add("td-flash"); }
  });

  // Drag to reorder open tasks (mouse and touch), arrow keys on the handle as a fallback
  const saveTodoOrder = (list) => {
    todoEdit.order = [...list.querySelectorAll(".todo[data-open]")].map((r) => r.dataset.tdid); saveTodoEdit();
  };
  $("view").addEventListener("pointerdown", (e) => {
    const h = e.target.closest("[data-tddrag]"); if (!h || e.button > 0) return;
    e.preventDefault();
    const row = h.closest(".todo"), list = row.parentElement;
    // Listen on the document: moving the row in the DOM drops pointer capture on the handle
    row.classList.add("dragging");
    let lastY = e.clientY, timer = 0;
    const place = () => {
      const rows = [...list.querySelectorAll(".todo[data-open]")].filter((r) => r !== row);
      const before = rows.find((r) => { const b = r.getBoundingClientRect(); return lastY < b.top + b.height / 2; });
      if (before) { if (row.nextElementSibling !== before) list.insertBefore(row, before); }
      else if (rows.length && rows[rows.length - 1].nextElementSibling !== row) rows[rows.length - 1].after(row);
    };
    // Scroll the page while dragging near the top or bottom edge
    const edge = () => {
      const d = lastY < 70 ? -14 : lastY > innerHeight - 70 ? 14 : 0;
      if (d) { window.scrollBy(0, d); place(); }
      timer = requestAnimationFrame(edge);
    };
    timer = requestAnimationFrame(edge);
    const move = (ev) => { lastY = ev.clientY; place(); };
    const end = () => {
      cancelAnimationFrame(timer);
      document.removeEventListener("pointermove", move); document.removeEventListener("pointerup", end); document.removeEventListener("pointercancel", end);
      row.classList.remove("dragging"); row.classList.add("td-flash");
      saveTodoOrder(list); renderStats();
    };
    document.addEventListener("pointermove", move); document.addEventListener("pointerup", end); document.addEventListener("pointercancel", end);
  });
  $("view").addEventListener("keydown", (e) => {
    const h = e.target.closest("[data-tddrag]"); if (!h || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
    e.preventDefault();
    const row = h.closest(".todo"), list = row.parentElement;
    const sib = e.key === "ArrowUp" ? row.previousElementSibling : row.nextElementSibling;
    if (!sib || !sib.matches(".todo[data-open]")) return;
    e.key === "ArrowUp" ? sib.before(row) : sib.after(row);
    h.focus(); saveTodoOrder(list);
  });

  // Checkboxes (todos and foods), stored per device
  $("view").addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.todo) {
      todoState[t.dataset.todo] = t.checked; store.set("todos", todoState);
      t.closest(".todo").classList.toggle("done", t.checked); renderStats();
      // Re-sort so done tasks drop to the bottom
      setTimeout(() => { const y = window.scrollY; render(); window.scrollTo(0, y); }, 250);
    } else if (t.dataset.food) {
      const s = store.get("foods"); s[t.dataset.food] = t.checked; store.set("foods", s);
      const y = window.scrollY; render(); window.scrollTo(0, y);
    }
  });

  // A photo that failed on a weak connection: try again shortly, and when the connection is back
  const retry = (i) => { const u = i.src.split("?")[0]; i.src = u + "?r=" + Date.now(); };
  document.addEventListener("error", (e) => {
    const i = e.target; if (!i || i.tagName !== "IMG" || !i.src.includes("/images/")) return;
    const n = +(i.dataset.tries || 0) + 1; i.dataset.tries = n; i.dataset.bad = "1";
    if (n <= 3) setTimeout(() => retry(i), n * 2000);
  }, true);
  document.addEventListener("load", (e) => { if (e.target.tagName === "IMG") delete e.target.dataset.bad; }, true);
  window.addEventListener("online", () => document.querySelectorAll("img[data-bad]").forEach(retry));

  xferFromHash();
  render();

  // The map library loads on its own, so a slow connection does not hold back the page
  const lf = $("leaflet"); if (lf && !window.L) lf.addEventListener("load", initMaps);

  // Save the page and its photos on the device, a few at a time, for a weak or missing connection
  if ("serviceWorker" in navigator && window.caches) {
    navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(async () => {
      if (navigator.connection && navigator.connection.saveData) return;
      await new Promise((r) => setTimeout(r, 4000));
      const files = [...document.querySelectorAll('link[rel="stylesheet"][href*="?v="],script[src*="?v="]')].map((x) => x.href || x.src);
      const core = await caches.open("trip-core"), pics = await caches.open("trip-img");
      const save = async (c, u) => { try { if (!(await c.match(u))) await c.add(u); } catch {} };
      if (!(await core.match(new URL("./", location.href).href))) await save(core, new URL("./", location.href).href);
      for (const u of files) await save(core, u);
      const keys = new Set(["flight"]);
      (function walk(o) { if (o && typeof o === "object") for (const k in o) { if (k === "img" && typeof o[k] === "string") keys.add(o[k]); else walk(o[k]); } })(T);
      for (const k of keys) await save(pics, new URL(`images/s/${k}.jpg`, location.href).href);
    }).catch(() => {});
  }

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
