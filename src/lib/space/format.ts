// Human readable running times.
//
// This lives outside the generated timing modules on purpose. Those files are
// rewritten from scratch by the build tools, so anything written into them by
// hand is deleted the next time a series is rebuilt. A helper kept there once
// survived only until the next run.

/**
 * Only the duration is needed, so the formatters accept anything that has one.
 * The series list carries a bare duration, the player carries the full entry
 * with its cues, and both can use the same helper.
 */
type Timed = { duration: number } | undefined;

/**
 * How long a track actually runs, in words: "3 min 27 sec".
 *
 * Measured from the audio, never typed by hand, so it cannot drift out of step
 * with what the player is playing. Returns empty for a chapter with no track,
 * so callers can fall back to their own copy.
 */
export function spokenLength(audio: Timed): string {
  if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return "";
  // round to the nearest second first, so 59.6 seconds reads as a minute
  // rather than as "60 sec"
  const total = Math.round(audio.duration);
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (m === 0) return `${s} sec`;
  if (s === 0) return `${m} min`;
  return `${m} min ${String(s).padStart(2, "0")} sec`;
}

/** The same length in the compact form a list row has room for: "3:27". */
export function clockLength(audio: Timed): string {
  if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return "";
  const total = Math.round(audio.duration);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
