import { useCallback, useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { asset } from "@/lib/utils";

/**
 * Offline chapters, for the web build.
 *
 * The Android app already ships every MP3 inside the APK, so it is offline by
 * definition and none of this runs there. The browser build streams from the
 * network, and this keeps a chosen chapter on the device instead: the file is
 * pulled down once, stored by the service worker, and the player prefers that
 * copy over the network.
 *
 * One chapter is about 900 kB, so the whole catalogue is under 20 MB and the
 * cap here is generous on purpose.
 */

const KEY = "pause.offline";
const CACHE = "pause-audio-v1";
/** well under any sane quota, and more than the catalogue will ever be */
const MAX_BYTES = 120 * 1024 * 1024;

export const offlineSupported = (): boolean =>
  typeof caches !== "undefined" &&
  typeof navigator !== "undefined" &&
  "serviceWorker" in navigator &&
  !Capacitor.isNativePlatform();

const audioKey = (seriesId: string, chapter: number) =>
  new URL(asset(`/space/chapters/${seriesId === "sun" ? `ch${chapter}` : `${seriesId}-${chapter}`}.mp3`), window.location.href).href;

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const v = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(keys: string[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(keys));
  } catch {
    /* storage blocked, downloads still work for this session */
  }
}

/** Shared, so every mounted view shows the same ticks. */
let cache: string[] = typeof window === "undefined" ? [] : read();
const listeners = new Set<(v: string[]) => void>();
const publish = (next: string[]) => {
  cache = next;
  write(next);
  listeners.forEach((fn) => fn(next));
};

export const offlineId = (seriesId: string, chapter: number) => `${seriesId}:${chapter}`;

export async function isOffline(seriesId: string, chapter: number): Promise<boolean> {
  if (!offlineSupported()) return false;
  try {
    const c = await caches.open(CACHE);
    return Boolean(await c.match(audioKey(seriesId, chapter)));
  } catch {
    return false;
  }
}

/** Warm the service worker's cache with one chapter. */
export async function saveOffline(seriesId: string, chapter: number): Promise<boolean> {
  if (!offlineSupported()) return false;
  try {
    const c = await caches.open(CACHE);
    const url = audioKey(seriesId, chapter);
    const existing = await c.match(url);
    if (!existing) {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return false;
      const bytes = Number(res.headers.get("content-length") || 0);
      const size = await estimateSize();
      if (bytes && size + bytes > MAX_BYTES) return false;
      // a cloned response: the cache keeps one copy, the caller is told done
      await c.put(url, res.clone());
    }
    publish([...new Set([...cache, offlineId(seriesId, chapter)])].sort());
    return true;
  } catch {
    return false;
  }
}

export async function removeOffline(seriesId: string, chapter: number): Promise<void> {
  if (!offlineSupported()) return;
  try {
    const c = await caches.open(CACHE);
    await c.delete(audioKey(seriesId, chapter));
  } catch {
    /* nothing to do */
  }
  publish(cache.filter((k) => k !== offlineId(seriesId, chapter)));
}

export async function estimateSize(): Promise<number> {
  if (typeof navigator === "undefined" || !navigator.storage?.estimate) return 0;
  const { usage = 0 } = await navigator.storage.estimate();
  return usage;
}

/**
 * A blob URL for a saved chapter, or null when it was not saved.
 *
 * Handing the player a blob means playback never touches the network, which
 * is the whole point, and it gives the audio element a duration straight
 * away instead of a range request on every seek.
 */
export async function cachedAudioUrl(url: string): Promise<string | null> {
  if (!offlineSupported()) return null;
  try {
    const c = await caches.open(CACHE);
    const hit = await c.match(url);
    if (!hit) return null;
    return URL.createObjectURL(await hit.blob());
  } catch {
    return null;
  }
}

export function useOffline() {
  const [saved, setSaved] = useState<string[]>(cache);
  useEffect(() => {
    setSaved(cache);
    listeners.add(setSaved);
    return () => {
      listeners.delete(setSaved);
    };
  }, []);

  const has = useCallback(
    (seriesId: string, chapter: number) => saved.includes(offlineId(seriesId, chapter)),
    [saved]
  );

  return {
    supported: offlineSupported(),
    has,
    save: saveOffline,
    remove: removeOffline,
    count: saved.length,
  };
}

/** Wire the service worker once, at startup, if the browser has one. */
export function registerOfflineWorker(): void {
  if (!offlineSupported()) return;
  navigator.serviceWorker.register(asset("/sw.js")).catch(() => {
    /* private mode, or served without a scope, downloads just won't persist */
  });
}
