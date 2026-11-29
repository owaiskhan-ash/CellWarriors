<div align="center">

# The Pause

**Press play. The world can wait.**

A calm audio player for space documentaries. Two voiced series and a third on the way, scored for listening in the dark.

[**Download the Android APK**](https://github.com/owaiskhan-ash/ThePause/releases/latest) · [Source](#run-it) · [Docs](docs/ANDROID.md)

</div>

---

### What it is

An ambient documentary player for people who cannot sleep, or do not want to think for a while.

**The Sun** and **The Earth** are voiced, ten chapters each. The Sun covers how a star forms, makes light and dies. The Earth covers the ground we stand on: how a molten ball cooled into oceans, how rock became soil, and what the thin film of life has done to the whole planet. **Venus** is written but locked, its ten chapters waiting for a narrator. Every chapter has a cinematic still, and a script that scrolls itself as the voice reads.

Offline-first PWA. Also ships as an Android APK.

### Run it

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # static bundle in dist/
```

### Features

- Twenty voiced chapters across two series, each with its own artwork, plus a locked third series
- Self-scrolling script that follows the narration
- Floating mini player that keeps playing while you browse
- Resume where you stopped, across refreshes
- Listened tracking per chapter, kept separately for every series
- Liquid-glass UI with real SVG refraction

### Stack

React 18 · TypeScript · Vite · Tailwind CSS v4 · Capacitor (Android)

### Android

Push a `v*` tag and GitHub Actions builds, signs and publishes the APK. To build locally, see [docs/ANDROID.md](docs/ANDROID.md).

<div align="center">
<sub>Calm audio, ambient documentary, sleep player, space podcast, Sun documentary, deep space audio, night listening</sub>
</div>
