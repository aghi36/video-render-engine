#!/usr/bin/env python3
"""Narrate an episode with Kokoro (Apache-2.0) and write the timeline Remotion reads.

usage: make_voice.py episodes/<slug>/script.json video/public/voice.wav video/src/episode.json
Model files are read from $KOKORO_DIR (kokoro-v1.0.int8.onnx, voices-v1.0.bin).
"""
import json, os, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro

script_path, wav_path, out_json = sys.argv[1:4]
md = os.environ.get("KOKORO_DIR", "models")
ep = json.load(open(script_path))
k = Kokoro(os.path.join(md, "kokoro-v1.0.int8.onnx"), os.path.join(md, "voices-v1.0.bin"))
SR, LEAD, GAP = 24000, 0.3, 0.35
chunks, t = [np.zeros(int(LEAD * SR), np.float32)], LEAD
cap = 60 if ep.get("format") in ("short", "show") else None  # a Short never runs past 60 s; it ends after a whole scene
for n, sc in enumerate(ep["scenes"]):
    a, sr = k.create(sc["text"], voice=ep.get("voice", "am_michael"), speed=ep.get("speed", 1.0), lang="en-us")
    d = len(a) / sr
    if cap and n > 1 and t + d + 0.6 > cap:
        ep["scenes"] = ep["scenes"][:n]
        print(f"short: stopped before scene {n} to stay under {cap}s")
        break
    words = sc["text"].split()
    tot = sum(len(w) + 1 for w in words)
    c, wt = t, []
    for w in words:  # word timing spread by length inside the scene's narration
        wd = d * (len(w) + 1) / tot
        wt.append({"w": w, "s": round(c, 3), "e": round(c + wd, 3)})
        c += wd
    sc["start"], sc["end"], sc["words"] = round(t, 3), round(t + d, 3), wt
    chunks += [a.astype(np.float32), np.zeros(int(GAP * SR), np.float32)]
    t += d + GAP
audio = np.concatenate(chunks)
os.makedirs(os.path.dirname(wav_path), exist_ok=True)
sf.write(wav_path, audio, SR)
ep["duration"] = round(len(audio) / SR + 0.6, 2)
json.dump(ep, open(out_json, "w"), indent=1)
print(f"voice {ep['duration']}s, {len(ep['scenes'])} scenes")
