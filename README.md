# video-render-engine

Turns a scene script (JSON) into a 1080p motion-graphics video with an AI voice (Kokoro, Apache-2.0)
and word-by-word captions, rendered with Remotion.

- `tts/make_voice.py`: narration per scene plus word timings.
- `video/`: Remotion scene library (`chat`, `stamp`, `flow`, `bars`, `stat`, `list`, `title`, `photo`, `quote`, `compare`, `timeline`).
- `"format": "short"` in the script renders 1080x1920 with the layouts in `video/src/scenes/vertical.jsx` (extra scene `hook` {text}), 60 seconds at most.
- `examples/sample.json`: script format.
- `.github/workflows/render.yml`: jobs arrive encrypted and results leave encrypted (key in the `RENDER_KEY` secret).

Remotion is free for individuals and companies of up to 3 people (remotion.dev/license).
Kokoro model files: github.com/thewh1teagle/kokoro-onnx.

## Shows (format "show")

Stand-alone Shorts. `world: "host"` uses `video/src/show/host.jsx` (one component per scene, characters in `cast.jsx`);
`zoom`, `lineup` and `descent` are continuous worlds in `worlds.jsx`. `tts/mix_show.py` adds self-made music, `tools/icons.py`
copies the icons a job uses (Fluent Emoji Flat, Microsoft, MIT licence).
