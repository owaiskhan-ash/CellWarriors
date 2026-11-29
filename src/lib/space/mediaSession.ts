import { Capacitor, registerPlugin } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import type { ActionHandler, MediaSessionPlugin } from "@erafx-tech/capacitor-media-session-capacitor6";

/**
 * The OS media session, on every platform we ship to.
 *
 * A browser implements the Media Session API, and so does iOS. Android's
 * WebView does not, which is why the notification player never appeared in
 * the APK: `navigator.mediaSession` is simply undefined there. The Capacitor
 * plugin registered below is that same API over a bridge, backed by a native
 * foreground service on Android. It also keeps playback alive when the app is
 * in the background, which a bare WebView cannot do.
 *
 * When neither is present (old browser, dev on a desktop UA), every call is a
 * quiet no-op.
 */

export type MediaAction =
  | "play"
  | "pause"
  | "seekbackward"
  | "seekforward"
  | "seekto"
  | "nexttrack"
  | "previoustrack"
  | "stop";

export interface MediaMetadataFields {
  title: string;
  artist: string;
  album: string;
  artwork: Array<{ src: string; sizes: string; type: string }>;
}

const Native = registerPlugin<MediaSessionPlugin>("MediaSession");

/** Web/iOS use the standard API; Android has to go through the bridge. */
const webApi = (): MediaSession | null => {
  if (typeof navigator === "undefined") return null;
  return "mediaSession" in navigator && navigator.mediaSession ? navigator.mediaSession : null;
};

const useNative = Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";

export const mediaSessionAvailable = (): boolean => useNative || webApi() !== null;

export async function setMetadata(fields: MediaMetadataFields): Promise<void> {
  if (useNative) {
    try {
      await Native.setMetadata(fields);
    } catch {
      /* bridge missing, nothing to show */
    }
    return;
  }
  const ms = webApi();
  if (!ms) return;
  try {
    ms.metadata = new MediaMetadata(fields);
  } catch {
    /* MediaMetadata unsupported */
  }
}

export async function setPlaybackState(state: "playing" | "paused" | "none"): Promise<void> {
  if (useNative) {
    try {
      await Native.setPlaybackState({ playbackState: state });
    } catch {
      /* ignore */
    }
    return;
  }
  const ms = webApi();
  if (ms) ms.playbackState = state;
}

export async function setPositionState(p: {
  duration: number;
  position: number;
  playbackRate?: number;
}): Promise<void> {
  const payload = {
    duration: p.duration,
    position: Math.min(Math.max(p.position, 0), p.duration),
    playbackRate: p.playbackRate ?? 1,
  };
  if (useNative) {
    try {
      await Native.setPositionState(payload);
    } catch {
      /* ignore */
    }
    return;
  }
  const ms = webApi();
  if (!ms || typeof ms.setPositionState !== "function") return;
  try {
    ms.setPositionState(payload);
  } catch {
    /* throws if the position is out of range mid-seek */
  }
}

type Handler = ActionHandler;

export async function setActionHandlers(handlers: Partial<Record<MediaAction, Handler | null>>): Promise<void> {
  const entries = Object.entries(handlers) as Array<[MediaAction, Handler | null | undefined]>;
  if (useNative) {
    for (const [action, handler] of entries) {
      try {
        await Native.setActionHandler({ action }, handler ?? null);
      } catch {
        /* action unsupported on this device */
      }
    }
    return;
  }
  const ms = webApi();
  if (!ms) return;
  for (const [action, handler] of entries) {
    try {
      ms.setActionHandler(
        action as MediaSessionAction,
        (handler as ((d: MediaSessionActionDetails) => void) | null) ?? null
      );
    } catch {
      /* action unsupported on this engine */
    }
  }
}

/**
 * From Android 13 a notification only appears if the user has granted the
 * permission, and the prompt for it has to be asked for explicitly. Anything
 * older, or any browser, has nothing to ask. Denial is fine: the app still
 * works, the shade is just quiet.
 */
export async function ensureNotificationPermission(): Promise<boolean> {
  if (!useNative) return mediaSessionAvailable();
  try {
    const state = await LocalNotifications.checkPermissions();
    if (state.display === "granted") return true;
    const asked = await LocalNotifications.requestPermissions();
    return asked.display === "granted";
  } catch {
    return false;
  }
}

/**
 * Ask the screen not to sleep while a chapter is playing. Not supported
 * everywhere, and dropped again the moment the phone is locked, which is the
 * platform's call, not ours.
 */
let wakeLock: { release: () => Promise<void> } | null = null;

export async function holdWakeLock(on: boolean): Promise<void> {
  if (typeof navigator === "undefined") return;
  const api = (navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } }).wakeLock;
  if (!api) return;
  try {
    if (on && !wakeLock) {
      wakeLock = await api.request("screen");
    } else if (!on && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch {
    /* not allowed, or the document is hidden */
  }
}
