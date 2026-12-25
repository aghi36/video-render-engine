#!/usr/bin/env python3
"""Copy the SVG bodies of the icons a show uses into the job (ep["icons"]), so the bundle stays small.

Usage: icons.py <episode.json> <video dir>. Icons: Fluent Emoji Flat by Microsoft, MIT licence.
"""
import json, re, sys

ep = json.load(open(sys.argv[1]))
if ep.get("format") in ("show", "tale"):
    lib = json.load(open(f"{sys.argv[2]}/node_modules/@iconify-json/fluent-emoji-flat/icons.json"))["icons"]
    names = set()

    def walk(x):
        if isinstance(x, dict):
            for k, v in x.items():
                if isinstance(v, str) and (k.lower().endswith("icon")) or k in ("goods", "product", "probe") and isinstance(v, str) and v:
                    names.add(v)
                if k in ("icons", "reels") and isinstance(v, list):  # plain lists of icon names
                    names.update(w for w in v if isinstance(w, str))
                walk(v)
        elif isinstance(x, list):
            for v in x:
                walk(v)
    walk([ep["scenes"], ep.get("meter")])
    names.add(ep.get("probe"))
    names.discard(None)
    # Our own drawings, for things the icon set does not have (32 x 32, like the set).
    own = {
        "marble": '<circle cx="16" cy="16" r="14" fill="#2C6FBF"/><path d="M4 20Q12 8 27 9Q20 14 18 22Q14 30 8 27Z" fill="#7FD0FF"/><path d="M10 28Q14 18 29 17Q28 27 17 30Z" fill="#F5B83D"/><ellipse cx="11" cy="9" rx="4" ry="2.6" fill="#fff" opacity=".85" transform="rotate(-35 11 9)"/>',
        "black-hole": '<ellipse cx="16" cy="16" rx="15" ry="5" fill="#F2952F"/><circle cx="16" cy="16" r="10.5" fill="#FFC95A"/><circle cx="16" cy="16" r="8" fill="#0A0710"/><path d="M1 16Q16 25 31 16Q16 20.500 1 16Z" fill="#FFE3A0"/>',
        "galaxy": '<ellipse cx="16" cy="16" rx="15" ry="13" fill="#1B2A66"/><path d="M16 16C22 9 29 13 27 19C25 27 13 29 7 24" fill="none" stroke="#8FB8FF" stroke-width="3" stroke-linecap="round"/><path d="M16 16C10 23 3 19 5 13C7 5 19 3 25 8" fill="none" stroke="#B7A0FF" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="16" r="4.200" fill="#FFE9B8"/>',
        "sand-grain": '<path d="M8 6L19 3L28 11L27 22L18 29L7 26L3 15Z" fill="#E8C27A"/><path d="M8 6L19 3L16 13L3 15Z" fill="#FBE3AE"/><path d="M16 13L28 11L27 22L18 29Z" fill="#C99A4E"/>',
        "roulette": '<circle cx="16" cy="16" r="15" fill="#7A4A28"/><circle cx="16" cy="16" r="12.500" fill="#1B1420"/>' + "".join(f'<path d="M16 16L16 3.500A12.500 12.500 0 0 1 20.780 4.450Z" fill="{"#1F9E57" if a == 0 else "#D5382A"}" transform="rotate({a} 16 16)"/>' for a in range(0, 360, 45)) + '<circle cx="16" cy="16" r="6.500" fill="#A86E3E"/><circle cx="16" cy="16" r="2.500" fill="#F5B83D"/>',
        "poker-chip": '<circle cx="16" cy="16" r="15" fill="#D5382A"/>' + "".join(f'<rect x="13" y="1" width="6" height="5" fill="#fff" transform="rotate({a} 16 16)"/>' for a in range(0, 360, 60)) + '<circle cx="16" cy="16" r="9" fill="#fff"/><circle cx="16" cy="16" r="7.500" fill="#D5382A"/><path d="M16 11.500L20 16L16 20.500L12 16Z" fill="#fff"/>',
    }
    lib = {**lib, **{k: {"body": v} for k, v in own.items()}}
    ep["icons"] = {}
    for i, n in enumerate(sorted(names)):  # gradient ids must stay unique when several icons share a page
        if n in lib:
            ep["icons"][n] = re.sub(r'(id="|url\(#|href="#)', rf"\g<1>i{i}-", lib[n]["body"])
    json.dump(ep, open(sys.argv[1], "w"), indent=1)
    print(f"icons: {len(ep['icons'])} of {len(names)} found")
