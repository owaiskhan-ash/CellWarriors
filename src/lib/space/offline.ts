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
/**
 * The cache name, in order of trust: what the worker told us, what an earlier
 * page learned and stored, then this build's default. The worker owns the real
 * name; keeping a copy here means an edit to sw.js alone can never make the
 * page look in a cache the worker is about to delete.
 */
const DEFAULT_CACHE = "pause-audio-v1";
const CACHE_KEY = "pause.cacheName";
let workerCache = "";

const knownCache = (): string => {
  if (workerCache) return workerCache;
  try {
    return localStorage.getItem(CACHE_KEY) || DEFAULT_CACHE;
  } catch {
    return DEFAULT_CACHE;
  }
};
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
    const c = await caches.open(knownCache());
    return Boolean(await c.match(audioKey(seriesId, chapter)));
  } catch {
    return false;
  }
}

/** Warm the service worker's cache with one chapter. */
export async function saveOffline(seriesId: string, chapter: number): Promise<boolean> {
  if (!offlineSupported()) return false;
  try {
    const c = await caches.open(knownCache());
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
    const c = await caches.open(knownCache());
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
export async function cachedAudioUrl(
  url: string,
  /** returns true when the caller no longer wants the URL */
  abandoned: () => boolean = () => false
): Promise<string | null> {
  if (!offlineSupported()) return null;
  try {
    const c = await caches.open(knownCache());
    const hit = await c.match(url);
    if (!hit) return null;
    const objectUrl = URL.createObjectURL(await hit.blob());
    // The caller can lose interest while this is in flight (a tap on another
    // chapter). Its cleanup has already run by then, so nobody else would
    // ever revoke this handle and the whole track would stay in memory.
    if (abandoned()) {
      URL.revokeObjectURL(objectUrl);
      return null;
    }
    return objectUrl;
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
  navigator.serviceWorker
    .register(asset("/sw.js"))
    .then(() => {
      // Ask the worker for the cache name it owns. If it does not answer, the
      // stored name or the built-in default is used instead, so downloads keep
      // working either way.
      const ask = () => {
        const worker = navigator.serviceWorker.controller;
        if (worker) worker.postMessage({ type: "pause:cache-name" });
      };
      navigator.serviceWorker.addEventListener("message", (event) => {
        const data = event.data as { type?: string; name?: string } | null;
        if (data?.type !== "pause:cache-name" || !data.name) return;
        workerCache = data.name;
        try {
          localStorage.setItem(CACHE_KEY, data.name);
        } catch {
          /* storage blocked, the in-memory name still works this session */
        }
      });
      ask();
      // A worker replaced mid-session takes the cache name with it
      navigator.serviceWorker.addEventListener("controllerchange", ask);
    })
    .catch(() => {
      /* private mode, or served without a scope, downloads just won't persist */
    });
}
