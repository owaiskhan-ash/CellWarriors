# The Pause

A calm space documentary audio player built natively for Android with Kotlin and Jetpack Compose.

*Press play. The world can wait.*

## Overview

- **10 Complete Series, 100 Voiced Chapters**: The Sun, The Earth, Venus, Mercury, Mars, Jupiter, Saturn, Uranus, Neptune, and Pluto — bundled locally with all artwork, narration tracks, and ambient space bed audio for immediate offline listening.
- **Synchronized Script Reader**: Real-time cue highlighting and smooth auto-scrolling matched to measured chapter timings, with tap-to-seek on any paragraph.
- **Ambient Space Bed & Smooth Audio**: Optional looping ambient drone under narration with eased volume fades, mute ramping, playback speed control (`0.85x`, `1x`, `1.15x`), sleep timer with 30-second fade-out, and Android `MediaSession` controls.
- **On-Device Persistence**: Listening progress, resume position, and preferences are stored locally via Jetpack DataStore.

## Build

Standard Android Gradle project (`Kotlin + Jetpack Compose`, Gradle Kotlin DSL, `compileSdk 36`, `minSdk 24`):

```bash
gradle :app:assembleDebug
```
