import { useCallback, useEffect, useState } from "react";

/**
 * Which chapters have been listened to. A chapter counts as listened once the
 * playhead has been carried past most of it (or it ran to the end), so opening
 * a chapter and closing it straight away does not mark it.
 */

const KEY = "pause.listened";
/**
 * Listened marks are kept per series, as "series:chapter". Older builds stored
 * a bare list of chapter numbers before there was more than one series; those
 * entries are read as The Sun, which is what they were.
 */
const LEGACY_SERIES = "sun";
/** how far through counts as heard, as a fraction of the duration */
const HEARD_AT = 0.9;
/** …or this many seconds from the end, whichever comes first */
const HEARD_TAIL = 45;

export const mark = (seriesId: string, n: number) => `${seriesId}:${n}`;

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(v)) return [];
    return v.flatMap((x) => {
      if (typeof x === "string") return [x];
      if (typeof x === "number") return [mark(LEGACY_SERIES, x)];
      return [];
    });
  } catch {
    return [];
  }
}

function write(keys: string[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(keys));
  } catch {
    /* storage blocked, still fine in memory */
  }
}

export const isHeard = (elapsed: number, duration: number): boolean => {
  if (!duration || duration < 5) return false;
  const threshold = Math.min(duration * HEARD_AT, duration - HEARD_TAIL);
  return elapsed >= threshold;
};

/** Shared list, so every mounted view sees the same marks. */
let cache: string[] = typeof window === "undefined" ? [] : read();
const listeners = new Set<(v: string[]) => void>();

function publish(next: string[]): void {
  cache = next;
  write(next);
  listeners.forEach((fn) => fn(next));
}

export function markListened(seriesId: string, chapterNumber: number): void {
  const key = mark(seriesId, chapterNumber);
  if (cache.includes(key)) return;
  publish([...cache, key].sort());
}

/**
 * Forget every heard mark.
 *
 * This must go through publish rather than deleting the localStorage key
 * directly: the in-memory list is the source every mounted view reads, so a
 * raw delete would leave the ticks on screen until a reload.
 */
export function clearListened(): void {
  // Always write, even when the in-memory list looks empty: it is only read
  // once at module load, so a fresh page whose marks are still on disk would
  // otherwise be cleared in memory and left untouched in storage.
  publish([]);
}

/** How many chapters of a series are marked heard, without a subscription. */
export function heardCount(seriesId: string): number {
  return cache.filter((k) => k.startsWith(`${seriesId}:`)).length;
}

export function useListened(seriesId: string): {
  /** how many chapters of this series have been heard through */
  count: number;
  isListened: (n: number) => boolean;
  mark: (n: number) => void;
} {
  const [listened, setListened] = useState<string[]>(cache);

  useEffect(() => {
    // pick up changes made before this view mounted
    setListened(cache);
    listeners.add(setListened);
    return () => {
      listeners.delete(setListened);
    };
  }, []);

  const isListened = useCallback(
    (n: number) => listened.includes(mark(seriesId, n)),
    [listened, seriesId]
  );

  const count = listened.filter((k) => k.startsWith(`${seriesId}:`)).length;

  return {
    count,
    isListened,
    mark: useCallback((n: number) => markListened(seriesId, n), [seriesId]),
  };
}
