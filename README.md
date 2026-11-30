<div align="center">

# The Pause

**Press play. The world can wait.**

A calm audio player for space documentaries. Ten voiced series, a hundred chapters, scored for listening in the dark.

[**Download the Android APK**](https://github.com/owaiskhan-ash/ThePause/releases/latest) · [Source](#run-it) · [Docs](docs/ANDROID.md)

</div>

---

### What it is

An ambient documentary player for people who cannot sleep, or do not want to think for a while.

All ten are voiced, ten chapters each. The Sun covers how a star forms, makes light and dies. The Earth covers the ground we stand on: how a molten ball cooled into oceans, how rock became soil, and what the thin film of life has done to the whole planet. **Venus** is the planet next door: a world the same size as ours that took a different path, and what that says about this one. **Mercury** is the nearest world to the Sun: a day longer than its year, ice in craters that never see light, and a planet stripped almost to its iron core, read by the deepest voice in the collection. **Mars** is the red planet: the canals that never existed, the air that was taken, the water that may once have run there, and the machines still working on the surface. **Jupiter** is the giant at the centre: a planet that never lit up, bands that outlive civilisations, four moons found in sixteen ten, the oceans hidden under their ice. **Saturn** is the world with a halo: a planet light enough to float, rings thinner than paper and younger than the dinosaurs, a storm that wraps the whole planet once a generation, and two moons that matter more than the rest, one with rivers and lakes under an orange sky, the other throwing its ocean into space. **Uranus** is the world on its side: a planet found by accident by a musician in Bath, forty two years of daylight at each pole, and the mission that has been recommended and never funded. **Neptune** is the one found on paper before anyone saw it: the fastest winds in the solar system, a great dark spot that came and went, and Triton, the one large moon that goes round backwards. **Pluto** is the far country: found by accident, demoted, and then found to be one of the most interesting places we have ever looked at, with a heart-shaped glacier that moves and an ocean under the ice. Every chapter has a cinematic still, and a script that scrolls itself as the voice reads.

Offline-first PWA. Also ships as an Android APK.

### Run it

```bash
npm install     # first, always: without it tsc is not installed and npx
                # will try to fetch an unrelated package of the same name
npm run dev     # http://localhost:5173
npm run build   # tsc -b then vite, into dist/
```

`npm test` runs the player and accessibility tests. They render the real app in
a simulated browser, so a broken aria tree or a screen that claims to be
playing while the audio has stopped fails the build rather than shipping.

`npm run build` is the check that matters. It runs the type checker and the
bundler together, so a type error fails the build rather than slipping through.

### Features

- A hundred voiced chapters across ten series, each with its own artwork, read by five narrators
- Self-scrolling script that follows the narration
- Floating mini player that keeps playing while you browse
- Resume where you stopped, across refreshes
- Listened tracking per chapter, kept separately for every series
- Translucent glass surfaces: one backdrop blur and one lit edge, drawn in CSS so nothing runs per frame
- Offline downloads for the web build; the APK carries every chapter, so it needs no network at all
- A sleep timer that fades out, so the voice stops without a click

### Deploying

`dist/` is a plain static site. `vercel.json` carries what a static host needs:
every unknown path is handed to `index.html` so a stray link opens the app
rather than a bare 404, sorted assets are cached for a year because Vite
fingerprints them, and `sw.js` is always revalidated so an updated service
worker is picked up. `public/404.html` covers hosts that ignore rewrites.

### Stack

React 18 · TypeScript · Vite · Tailwind CSS v4 · Capacitor (Android)

### Store assets

`public/icons/icon-1024-store.png` (1024, no transparency) and
`public/icons/icon-512-store.png` are flattened copies of the app icon. Google
Play will not accept the launcher icon for a listing: it requires a square PNG
with no alpha channel, and the launcher icon has rounded corners cut out to
transparency. The originals are untouched and still what the app installs.

### Android

Push a `v*` tag and GitHub Actions builds, signs and publishes the APK. To build locally, see [docs/ANDROID.md](docs/ANDROID.md).

<div align="center">
<sub>Calm audio, ambient documentary, sleep player, space podcast, Sun documentary, Mercury documentary, Mars documentary, Jupiter documentary, Saturn documentary, Uranus documentary, Neptune documentary, Pluto documentary, deep space audio, night listening</sub>
</div>
