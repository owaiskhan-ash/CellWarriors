<div align="center">

# The Pause

**Press play. The world can wait.**

A calm audio player, written natively for Android with Kotlin and Jetpack Compose.

</div>

---

### What it is

Ten voiced series about space, a hundred chapters, made for listening in the dark. The Sun, The Earth, Venus, Mercury, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto, each ten chapters long, each read aloud and scored with a low ambient bed.

Everything ships inside the app: 101 narration tracks, every cover and chapter still, and the whole catalogue. There is no network call anywhere, no account, and nothing to download after install.

### What it does

- **Reads along.** Each chapter's script scrolls itself and lights the line being spoken, timed against measured audio rather than typed estimates, and any line can be tapped to seek to it.
- **Remembers where you were.** Position, heard marks and preferences are kept on the device with Jetpack DataStore.
- **Keeps playing.** A real `MediaSession` means lock screen and headphone controls work, and playback continues when the screen goes off.
- **Stops gently.** The sleep timer fades the last half minute to silence instead of cutting the voice mid word.
- **Stays quiet.** One optional ambient bed under the narration, mute that ramps rather than clicks, and narration speeds of 0.85, 1.0 and 1.15.

### Package name

The application id is `com.thepauseplay.app`. Play matches it exactly, and a mismatch is rejected with one line and no detail, so CI reads the id back out of the built bundle and fails on any difference.

### Building it

Standard Android project, Gradle Kotlin DSL.

```bash
./gradlew :app:assembleDebug     # a debug APK
./gradlew :app:assembleRelease   # a release APK
```

Requirements: JDK 17, Android SDK with `compileSdk 36`. `minSdk` is 24 and `targetSdk` is 36, so it installs on Android 7 and up and meets Google Play's 2026 requirement for new apps.

Two things that trip up a fresh checkout, both handled here:

- **The Gradle wrapper is committed**, including `gradle/wrapper/gradle-wrapper.jar`, so `./gradlew` works without a local Gradle. Gradle 9.3.1 matches AGP 9.1.1 in `gradle/libs.versions.toml`; raise them together or not at all.
- **`debug.keystore` is committed.** `app/build.gradle.kts` signs with it, so without it every build fails. It is the standard public debug key (`androiddebugkey`, password `android`) and must never sign a store release.

### Signing

Play rejects a bundle signed with the debug key, with one line and no detail. That is the error most first uploads hit.

This repository ships a dedicated **upload key** at `keystore/thepause-upload.p12` (alias `thepause`), and the release build always uses it. The key is public because this repository is public, and that is a deliberate trade rather than an oversight: Play verifies a key, it does not keep one secret, and the gate it actually applies is "not debug signed". The risk is limited to a counterfeit app signed by this key, which needs your account to publish and which Play App Signing plus its impersonation reporting covers.

If you would rather keep the key private, put it in the repository secrets `ANDROID_KEYSTORE_B64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`; the workflow reads them and they override the committed file. Rotating means generating a new key, replacing `keystore/thepause-upload.p12`, and resetting the upload key in Play Console.

`debug.keystore` at the root is separate and only signs debug builds. Nothing about a release build should ever use it, and CI fails the release if it does.

The store icon is not the launcher icon. Play wants a 512 by 512 PNG with no transparency, and the launcher art has rounded corners cut to transparency. Use a flattened copy for the listing.

`versionCode` in `app/build.gradle.kts` must rise for every upload; Play refuses a bundle it has already seen.

### Repository layout

```
app/src/main/java/com/thepauseplay/app/   the app
app/src/main/assets/                   catalogue, artwork and all 101 tracks
masters/                               raw narration chunks the tracks were stitched from
metadata.json                          AI Studio project descriptor
```

`masters/` holds the per-chapter recordings before they were joined. They are kept because they are the only copies of the source audio; nothing in the build reads them, so they may live outside the repository if size matters.

<div align="center">
<sub>Calm audio, ambient documentary, sleep player, space documentary, Sun documentary, Mercury documentary, Mars documentary, Jupiter documentary, Saturn documentary, Uranus documentary, Neptune documentary, Pluto documentary, deep space audio, night listening</sub>
</div>
