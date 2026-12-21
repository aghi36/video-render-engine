#!/usr/bin/env python3
"""Download every remote photo-scene image before rendering, so one dead link can't fail a render.

Usage: prefetch_images.py <episode.json> <public_dir>
Rewrites props.src to a local file under <public_dir>/img/. If an image can't be fetched, the scene
keeps its caption and credit on a dark background. Logs scene numbers only (this log is public).
"""
import json, os, sys, urllib.request

ep_path, pub = sys.argv[1], sys.argv[2]
ep = json.load(open(ep_path))
os.makedirs(f"{pub}/img", exist_ok=True)
ok = bad = 0
for i, sc in enumerate(ep["scenes"]):
    p = sc.get("props") or {}
    src = p.get("src") or ""
    if sc.get("type") != "photo" or not src.startswith("http"):
        continue
    try:
        req = urllib.request.Request(src, headers={"User-Agent": "Mozilla/5.0 (render-engine image prefetch)"})
        with urllib.request.urlopen(req, timeout=30) as r:
            ctype, data = r.headers.get("Content-Type", ""), r.read()
        if not ctype.startswith("image/") or len(data) < 1000:
            raise ValueError("not an image")
        ext = {"image/png": "png", "image/webp": "webp"}.get(ctype.split(";")[0], "jpg")
        name = f"img/{i}.{ext}"
        open(f"{pub}/{name}", "wb").write(data)
        p["src"] = name
        ok += 1
    except Exception:
        p.pop("src", None)
        bad += 1
        print(f"photo scene {i}: image unavailable, using plain background")
json.dump(ep, open(ep_path, "w"), indent=1)
print(f"images: {ok} fetched, {bad} unavailable")
