"""Rebuild geo.js (coordinates + walking routes for the day maps).

Usage: python3 -I tools/build_geo.py stops.json   (only the days in stops.json are rebuilt)
stops.json: {"d24": ["<map query>", ...], ...} in timeline order, as the site computes them
(read from the page: rows with id "dXX-stN" and their Google Maps link).
Existing coordinates in geo.js are kept; new places are looked up on OpenStreetMap (Nominatim).
Routes come from routing.openstreetmap.de (foot profile).
"""
import json, re, subprocess, sys, time, urllib.parse, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GEO = os.path.join(ROOT, "geo.js")
CC = {"strasbourg": (48.5839, 7.7455), "colmar": (48.0794, 7.3585), "paris": (48.8566, 2.3522)}
UA = "trip-map-builder/1.0"

def curl_json(url):
    out = subprocess.run(["curl", "-s", "-A", UA, url], capture_output=True, text=True, timeout=60).stdout
    return json.loads(out)

src = open(GEO, encoding="utf-8").read()
G = json.loads(re.search(r"window\.GEO = (\{.*?\});", src, re.S).group(1))
OLD = json.loads(re.search(r"window\.ROUTES = (\{.*?\});", src, re.S).group(1))
stops = json.load(open(sys.argv[1], encoding="utf-8"))
# Optional "_transit": {"d27": [["from", "to"], ...]}: legs taken by metro/RER, drawn as a straight dashed line
TRANSIT = {d: {tuple(x) for x in v} for d, v in stops.pop("_transit", {}).items()}

for q in sorted({q for qs in stops.values() for q in qs if q}):
    if q in G: continue
    r = curl_json("https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode({"q": q, "format": "json", "limit": 1, "countrycodes": "fr"}))
    if r: G[q] = [round(float(r[0]["lat"]), 5), round(float(r[0]["lon"]), 5)]; print("geocoded", q, G[q], r[0]["display_name"][:60])
    else: print("NOT FOUND", q)
    time.sleep(1.1)

def city(p): return min(CC, key=lambda c: (p[0]-CC[c][0])**2 + (p[1]-CC[c][1])**2)
routes = dict(OLD)  # days not in stops.json keep their saved route
for d, qs in stops.items():
    qs = [q for q in qs if q in G]
    if not qs: continue
    cs = [city(G[q]) for q in qs]; main = max(set(cs), key=cs.count)
    seq = [q for q, c in zip(qs, cs) if c == main]
    seq = [q for i, q in enumerate(seq) if i == 0 or q != seq[i-1]]
    r = {"city": main, "stops": seq}
    tr = TRANSIT.get(d.split("-")[0], set()) | TRANSIT.get(d, set())
    if len(seq) >= 2 and tr:
        # Split at metro/RER legs: walking pieces get a street path, transit legs only their two ends
        segs, cur, km = [], [seq[0]], 0.0
        def walk(pts):
            coords = ";".join(f"{G[q][1]},{G[q][0]}" for q in pts)
            j = curl_json(f"https://routing.openstreetmap.de/routed-foot/route/v1/driving/{coords}?overview=full&geometries=polyline")
            time.sleep(1)
            return {"m": "walk", "poly": j["routes"][0]["geometry"], "km": round(j["routes"][0]["distance"] / 1000, 1)}
        for a, b in zip(seq, seq[1:]):
            if (a, b) in tr:
                if len(cur) >= 2: segs.append(walk(cur))
                segs.append({"m": "transit", "from": a, "to": b}); cur = [b]
            else: cur.append(b)
        if len(cur) >= 2: segs.append(walk(cur))
        r["segs"] = segs; r["km"] = round(sum(g.get("km", 0) for g in segs), 1)
    elif len(seq) >= 2:
        coords = ";".join(f"{G[q][1]},{G[q][0]}" for q in seq)
        j = curl_json(f"https://routing.openstreetmap.de/routed-foot/route/v1/driving/{coords}?overview=full&geometries=polyline")
        r["poly"] = j["routes"][0]["geometry"]; r["km"] = round(j["routes"][0]["distance"] / 1000, 1)
        time.sleep(1)
    routes[d] = r
    print(d, main, len(seq), r.get("km"))

open(GEO, "w", encoding="utf-8").write(
    "// Coordinates (OpenStreetMap/Nominatim) and walking routes (routing.openstreetmap.de) for the day maps.\n"
    "// Rebuild with tools/build_geo.py after changing the schedule.\n"
    "window.GEO = " + json.dumps(G, ensure_ascii=False) + ";\nwindow.ROUTES = " + json.dumps(routes, ensure_ascii=False) + ";\n")
