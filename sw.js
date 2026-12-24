// Keeps the site usable on a weak or missing connection.
// Page: always from the network first (so updates show at once), saved copy if there is no answer in 5 s.
// Files with ?v=, photos, fonts and the map library: saved copy first.
const CORE = "trip-core", IMG = "trip-img";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
const put = async (name, req, res) => { if (res.ok) { try { await (await caches.open(name)).put(req, res); } catch {} } };
async function page(req) {
  const key = new URL("./", self.registration.scope).href;
  const net = fetch(req).then((r) => { put(CORE, key, r.clone()); return r; });
  net.catch(() => {});
  try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 5000))]); }
  catch { return (await caches.match(key)) || net; }
}
async function saved(name, req) {
  const c = await caches.open(name), hit = await c.match(req); if (hit) return hit;
  const r = await fetch(req); put(name, req, r.clone());
  // A new ?v= replaces the older copy of the same file
  const u = new URL(req.url);
  if (r.ok && u.searchParams.has("v")) for (const k of await c.keys()) { const o = new URL(k.url); if (o.pathname === u.pathname && o.search !== u.search) c.delete(k); }
  return r;
}
// Stored without the query, so a retry (?r=) fills the same place
async function photo(req, key) {
  const c = await caches.open(IMG), hit = await c.match(key); if (hit) return hit;
  const r = await fetch(req); put(IMG, key, r.clone()); return r;
}
self.addEventListener("fetch", (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== "GET") return;
  if (u.origin === location.origin) {
    if (q.mode === "navigate") e.respondWith(page(q));
    else if (u.pathname.includes("/images/")) e.respondWith(photo(q, u.origin + u.pathname));
    else if (u.searchParams.has("v")) e.respondWith(saved(CORE, q));
  } else if (/^(unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(u.hostname)) e.respondWith(saved(CORE, q));
});
