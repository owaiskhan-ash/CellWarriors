import { useCallback, useEffect, useState } from "react";

/**
 * Which chapters have been listened to. A chapter counts as listened once the
 * playhead has been carried past most of it (or it ran to the end), so opening
 * a chapter and closing it straight away does not mark it.
 */

const KEY = "pause.listened";
/** how far through counts as heard, as a fraction of the duration */
const HEARD_AT = 0.9;
/** …or this many seconds from the end, whichever comes first */
const HEARD_TAIL = 45;

function read(): number[] {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(v) ? v.filter((n) => typeof n === "number") : [];
  } catch {
    return [];
  }
}

function write(numbers: number[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(numbers));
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
let cache: number[] = typeof window === "undefined" ? [] : read();
const listeners = new Set<(v: number[]) => void>();

function publish(next: number[]): void {
  cache = next;
  write(next);
  listeners.forEach((fn) => fn(next));
}

export function markListened(chapterNumber: number): void {
  if (cache.includes(chapterNumber)) return;
  publish([...cache, chapterNumber].sort((a, b) => a - b));
}

export function useListened(): {
  listened: number[];
  isListened: (n: number) => boolean;
  mark: (n: number) => void;
} {
  const [listened, setListened] = useState<number[]>(cache);

  useEffect(() => {
    // pick up changes made before this view mounted
    setListened(cache);
    listeners.add(setListened);
    return () => {
      listeners.delete(setListened);
    };
  }, []);

  const isListened = useCallback(
    (n: number) => listened.includes(n),
    [listened]
  );

  return { listened, isListened, mark: markListened };
}
