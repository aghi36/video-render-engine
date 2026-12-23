#!/usr/bin/env python3
"""Copy the SVG bodies of the icons a show uses into the job (ep["icons"]), so the bundle stays small.

Usage: icons.py <episode.json> <video dir>. Icons: Fluent Emoji Flat by Microsoft, MIT licence.
"""
import json, re, sys

ep = json.load(open(sys.argv[1]))
if ep.get("format") == "show":
    lib = json.load(open(f"{sys.argv[2]}/node_modules/@iconify-json/fluent-emoji-flat/icons.json"))["icons"]
    names = set()

    def walk(x):
        if isinstance(x, dict):
            for k, v in x.items():
                if isinstance(v, str) and k.lower().endswith("icon") or k in ("goods", "product") and v:
                    names.add(v)
                walk(v)
        elif isinstance(x, list):
            for v in x:
                walk(v)
    walk(ep["scenes"])
    names.add(ep.get("probe"))
    names.discard(None)
    ep["icons"] = {}
    for i, n in enumerate(sorted(names)):  # gradient ids must stay unique when several icons share a page
        if n in lib:
            ep["icons"][n] = re.sub(r'(id="|url\(#|href="#)', rf"\g<1>i{i}-", lib[n]["body"])
    json.dump(ep, open(sys.argv[1], "w"), indent=1)
    print(f"icons: {len(ep['icons'])} of {len(names)} found")
