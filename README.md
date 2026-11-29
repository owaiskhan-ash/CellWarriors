# Still

A calm, liquid-glass audio player for sleep. One voice track, three ambient
beds (rain, waves, wind), independent mix sliders, and a fading sleep timer.

```
npm run dev   # http://localhost:5173
```

No dependencies. Everything is static HTML/CSS/JS served by `dev-server.mjs`.

## Structure

```
index.html          the single screen
styles.css          liquid-glass design system + layout
src/app.js          transport, ambient mixer, sleep timer
audio/              meadow-sleep.wav + generated ambience beds
assets/hills.jpg    background photography
tools/              offline asset generators (ambience, ASMR mastering)
```

## Notes

- Voice: `voice-01` (masculine narration) at natural pace.
  Current track: the midnight-meadow passage (`audio/meadow-sleep.wav`).
  The full 188-word Nature essay remains in `audio/nature-essay.txt`.
- Ambience beds are synthesised by `tools/make_ambience.py` — loopable
  22.5 s mono, no third-party samples.
- Regenerate ambience with `python3 tools/make_ambience.py` (needs numpy/scipy).
