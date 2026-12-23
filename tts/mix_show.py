#!/usr/bin/env python3
"""Show format only: put a quiet self-made music bed and cue sounds under the voice, and store the mouth movement (env).

usage: mix_show.py <voice.wav> <episode.json>   (rewrites both; does nothing for other formats)
Everything is synthesised here, so there is no music licence. Tempo and key change with the title.
"""
import json, re, sys, zlib
import numpy as np, soundfile as sf

wav, js = sys.argv[1:3]
ep = json.load(open(js))
if ep.get("format") != "show":
    sys.exit()
v, SR = sf.read(wav)
v = np.concatenate([v, np.zeros(max(0, int(ep["duration"] * SR) - len(v)))])
hop = SR // 30
env = np.array([np.sqrt(np.mean(v[i:i + hop] ** 2)) for i in range(0, len(v), hop)])
ep["env"] = [round(float(x), 2) for x in np.clip(env / max(1e-6, np.percentile(env, 92)), 0, 1)]
json.dump(ep, open(js, "w"), indent=1)

seed = zlib.crc32(ep.get("title", "").encode())
rng, key = np.random.default_rng(seed), seed % 7 - 3
b, t = np.zeros_like(v), np.arange(len(v)) / SR
hz = lambda m: 440 * 2 ** ((m + key - 69) / 12)
norm = lambda s: re.sub(r"[^a-z0-9]", "", str(s).lower())


def tone(f, d, dec=5, a=.01):
    x = np.arange(int(d * SR)) / SR
    return sum(g * np.sin(2 * np.pi * f * (i + 1) * x) for i, g in enumerate((1, .4, .15))) * np.minimum(x / a, 1) * np.exp(-dec * x)


def whoosh(d):
    n = int(d * SR)
    x, y, p, e = rng.normal(size=n), np.zeros(n), 0., np.sin(np.pi * np.arange(n) / n) ** 2
    for i in range(n):
        p += (.03 + .12 * e[i]) * (x[i] - p)
        y[i] = p
    return y * e * 1.6


def put(x, at, g):
    i = max(0, int(at * SR))
    x = x[:max(0, len(b) - i)]
    b[i:i + len(x)] += x * g


def cues(x):
    if isinstance(x, dict):
        for k, w in x.items():
            if isinstance(w, str) and (k == "at" or k.endswith("At")):
                yield w
            elif not isinstance(w, str):
                yield from cues(w)
    elif isinstance(x, list):
        for w in x:
            yield from cues(w)


host = ep.get("world", "host") == "host"
if host:  # walking bass and brushes
    beat = 60 / (96 + seed % 17)
    bass = [[36, 36, 39, 41, 36, 36, 43, 41], [36, 43, 41, 39, 36, 43, 46, 43], [36, 39, 43, 39, 41, 44, 43, 39]][seed % 3]
    for i in range(int(ep["duration"] / beat)):
        put(tone(hz(bass[i // 2 % 8] + 12 * (i % 2)), .5, 7), i * beat, .075)
        if i % 2:
            put(rng.normal(size=1200) * np.exp(-np.arange(1200) / 180), i * beat, .012)
        if i % 4 == 3:
            for m in (60, 63, 67):
                put(tone(hz(m), .35, 11), (i + .5) * beat, .018)
else:  # slow pad
    chords = [(45, 52, 57, 60), (41, 48, 57, 60), (38, 50, 57, 65), (45, 52, 59, 64)]
    for n in range(int(ep["duration"] // 11) + 1):
        a, e = n * 11, n * 11 + 13
        g = np.clip((t - a) / 2, 0, 1) * np.clip((e - t) / 2, 0, 1)
        for m in chords[(n + seed) % 4]:
            f = hz(m)
            b += g * .011 * (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 1.003 * t) + .2 * np.sin(4 * np.pi * f * t))
for n, sc in enumerate(ep["scenes"]):
    if n or not host:
        put(whoosh(.4 if host else 1.7), sc["start"] - (.35 if host else .1), .12 if host else .15)
    for w in dict.fromkeys(cues(sc.get("props") or {})):
        hit = next((x["s"] for x in sc["words"] if w and norm(x["w"]).startswith(norm(w))), None)
        if hit:
            put(tone(1318 if host else 660, .6, 7), hit + .12, .045)
            put(tone(1760 if host else 990, .6, 7), hit + .2, .04)
loud = env[env > env.max() * .1]
mix = (v + b) * (10 ** (-15 / 20) / np.sqrt(np.mean(loud ** 2)))  # speech at about -14 LUFS
mix = np.where(np.abs(mix) > .6, np.sign(mix) * (.6 + .28 * np.tanh((np.abs(mix) - .6) / .28)), mix)
end = int(.4 * SR)
mix[-end:] *= np.linspace(1, 0, end)
sf.write(wav, np.stack([mix, mix], 1), SR, subtype="PCM_16")
print("show sound ok")
