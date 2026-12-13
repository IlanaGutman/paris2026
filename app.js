(function () {
  const T = window.TRIP;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const img = (k, alt) => `<img src="images/${esc(k)}.jpg" alt="${esc(alt)}" loading="lazy">`;
  const ltr = (s) => `<span class="ltr">${esc(s)}</span>`;
  // Isolate Latin names and number ranges so they read correctly inside Hebrew text
  const L = "A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF";
  const RICH = new RegExp(
    `((?:\\d+\\s)?[${L}][${L}0-9'\u2019.,&/ -]*[${L}0-9])` +
    `|(\\d+(?:[:.]\\d+)*(?:\\s?[\u2013-]\\s?\\d+(?:[:.]\\d+)*)+)` +
    `|(\\d\\d(?: \\d\\d){4})`, "g");
  const rich = (s) => {
    s = String(s ?? ""); let out = "", last = 0, m;
    RICH.lastIndex = 0;
    while ((m = RICH.exec(s))) { out += esc(s.slice(last, m.index)) + `<bdi dir="ltr">${esc(m[0])}</bdi>`; last = m.index + m[0].length; }
    return out + esc(s.slice(last));
  };
  const store = {
    get: (k) => { try { return JSON.parse(localStorage.getItem("trip26:" + k) || "{}"); } catch { return {}; } },
    set: (k, v) => { try { localStorage.setItem("trip26:" + k, JSON.stringify(v)); } catch {} }
  };

  // Hero
  $("trip-title").textContent = T.title;
  $("trip-dates").innerHTML = ltr(T.dates);
  $("trip-travelers").textContent = "נוסעים: " + T.travelers;

  // Paris local time
  function parisNow() {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hour12: false
    }).formatToParts(new Date());
    const g = (t) => parts.find((p) => p.type === t).value;
    return { ymd: `${g("year")}-${g("month")}-${g("day")}`, dm: `${g("day")}.${g("month")}`, min: (+g("hour") % 24) * 60 + +g("minute") };
  }
  const now = parisNow();
  const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

  // Countdown
  const diff = new Date(T.start) - new Date();
  const days = Math.ceil(diff / 86400000);
  $("countdown").textContent =
    diff > 0 ? (days === 1 ? "עוד יום אחד לטיסה ✈️" : `עוד ${days} ימים לטיסה ✈️`)
    : now.ymd <= "2026-12-29" ? "אנחנו בטיול! 🎄" : "הטיול הסתיים. היה מדהים ✨";

  // Day nav
  $("daynav").innerHTML =
    T.days.map((d) => `<a href="#${d.id}" class="${d.date === now.dm && now.ymd.startsWith("2026") ? "today" : ""}">${esc(d.date)} · ${esc(d.city)}</a>`).join("") +
    `<a href="#logistics">טיסות ומלונות</a><a href="#foods-sec">מאכלים</a>`;

  // Todos
  const todoState = store.get("todos");
  $("todos").innerHTML = T.todos.map((t) =>
    `<li class="${todoState[t.id] ? "done" : ""}"><input type="checkbox" id="todo-${t.id}" data-id="${t.id}" ${todoState[t.id] ? "checked" : ""}><label for="todo-${t.id}"><span>${rich(t.text)}</span></label></li>`
  ).join("");
  $("todos").addEventListener("change", (e) => {
    const id = e.target.dataset.id; if (!id) return;
    todoState[id] = e.target.checked; store.set("todos", todoState);
    e.target.closest("li").classList.toggle("done", e.target.checked);
  });

  // Logistics
  $("flights").innerHTML = T.flights.map((f) => `
    <article class="card">${img("flight", "מטוס אל על")}
      <div class="body">
        <h3>${esc(f.date)} · אל על ${ltr(f.no)}</h3>
        <p class="big">${ltr(f.dep)} ← ${ltr(f.arr)}</p>
        <p class="sub">${esc(f.from)} ← ${esc(f.to)}</p>
        <p class="sub">המראה ${ltr(f.dep)} · נחיתה ${ltr(f.arr)}</p>
      </div></article>`).join("");

  $("trains").innerHTML = T.trains.map((r) => `
    <article class="card">${img(r.img, "רכבת " + r.type)}
      <div class="body">
        <h3>${esc(r.date)} · ${ltr(r.type)} <span class="tag ok">הוזמן</span></h3>
        <p class="big">${ltr(r.dep)} ← ${ltr(r.arr)}</p>
        <p class="sub">${ltr(r.from)} ← ${ltr(r.to)}</p>
        <p>${rich(r.seat)}</p>
        ${r.notes ? `<ul>${r.notes.map((n) => `<li>${rich(n)}</li>`).join("")}</ul>` : ""}
      </div></article>`).join("");

  $("hotels").innerHTML = T.hotels.map((h) => `
    <article class="card">${img(h.img, h.city)}
      <div class="body">
        <h3>${esc(h.city)} · ${ltr(h.dates)} <span class="tag">${esc(h.nights)}</span></h3>
        <p class="big" dir="ltr" style="text-align:right">${esc(h.name)}</p>
        <p class="sub"><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + ", " + h.addr)}" target="_blank" rel="noopener">${ltr(h.addr)} 📍</a></p>
        <p><span class="tag ok">הוזמן ואושר</span></p>
      </div></article>`).join("");

  // Stops
  const priClass = { "חובה": "p-must", "גבוהה": "p-high", "אפשר לקצר": "p-short" };
  function stop(r, dayDate) {
    let isNow = false;
    if (dayDate === now.dm && now.ymd.startsWith("2026") && r.t) {
      const [a, b] = r.t.split("–");
      const s = toMin(a), e = b ? toMin(b) : s + 30;
      isNow = now.min >= s && now.min < e;
    }
    const tags = [
      r.pri ? `<span class="tag ${priClass[r.pri] || ""}">עדיפות: ${esc(r.pri)}</span>` : "",
      r.walk ? `<span class="tag walk">🚶 ${esc(r.walk)}</span>` : "",
      r.status ? `<span class="tag todo">${esc(r.status)}</span>` : "",
      r.unverified ? `<span class="tag warn">לא אומת: ${rich(r.unverified)}</span>` : ""
    ].join("");
    return `<li class="stop${isNow ? " now" : ""}">
      ${img(r.img, r.what)}
      <div class="info">
        ${r.t ? `<div class="time">${ltr(r.t)}</div>` : ""}
        <div class="what">${rich(r.what)}</div>
        ${r.note ? `<div class="note">${rich(r.note)}</div>` : ""}
        ${r.tel ? `<div class="note"><a class="call" href="tel:${esc(r.tel)}">📞 להתקשר להזמנה</a></div>` : ""}
        ${tags ? `<div class="tags">${tags}</div>` : ""}
      </div></li>`;
  }

  // Days
  $("days").innerHTML = T.days.map((d) => {
    let body = "";
    if (d.facts) body += `<ul class="facts">${d.facts.map((f) => `<li>${rich(f)}</li>`).join("")}</ul>`;
    if (d.warning) body += `<div class="alert">⚠️ חשוב: ${rich(d.warning)}</div>`;
    if (d.parts) {
      body += d.parts.map((p) => `
        <div class="part">
          <div class="part-head"><h3>${esc(p.name)}: ${esc(p.title)}</h3><span class="range">${ltr(p.range)}</span></div>
          <ol class="timeline">${p.rows.map((r) => stop(r, d.date)).join("")}</ol>
        </div>`).join("");
    }
    if (d.items && d.items.length) body += `<ol class="timeline" style="margin-top:14px">${d.items.map((r) => stop(r, d.date)).join("")}</ol>`;
    if (d.todo) body += `<div class="pending">🗺️ היום הזה עוד לא תוכנן בפירוט</div>`;
    return `<section class="day" id="${d.id}">
      <div class="day-head" style="background-image:url('images/${esc(d.img)}.jpg')">
        <div class="in"><div class="date">${esc(d.weekday)} · ${esc(d.date)}</div><h2>${rich(d.title)}</h2><div class="city">${esc(d.city)}</div></div>
      </div>${body}</section>`;
  }).join("");

  // Streets
  $("streets").innerHTML = T.streets.map((s) => `
    <article class="card">${img(s.img, s.name)}<div class="body"><h3 dir="ltr" style="text-align:right">${esc(s.name)}</h3></div></article>`).join("");

  // Foods
  const tasted = store.get("foods");
  const renderCount = () => {
    const n = T.foods.filter((f) => tasted[f.id]).length;
    $("food-count").textContent = `טעמנו ${n} מתוך ${T.foods.length}`;
  };
  $("foods").innerHTML = T.foods.map((f) => `
    <article class="card${tasted[f.id] ? " tasted" : ""}">${img(f.img, f.name)}
      <div class="body">
        <h3 dir="ltr" style="text-align:right">${esc(f.name)}</h3>
        <p class="sub">${esc(f.he)}</p>
        <label><input type="checkbox" data-id="${f.id}" ${tasted[f.id] ? "checked" : ""}> טעמנו</label>
      </div></article>`).join("");
  $("foods").addEventListener("change", (e) => {
    const id = e.target.dataset.id; if (!id) return;
    tasted[id] = e.target.checked; store.set("foods", tasted);
    e.target.closest(".card").classList.toggle("tasted", e.target.checked);
    renderCount();
  });
  renderCount();

  // Credits
  $("credits").innerHTML = (window.CREDITS || []).map((c) =>
    `<li dir="ltr"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.file)}" target="_blank" rel="noopener">${esc(c.file.replace(/_/g, " "))}</a> · ${esc(c.author)} · ${esc(c.license)}</li>`
  ).join("");
})();
