import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { SERIES_LIST, type SeriesMeta } from "@/data/series";
import { isHeard, markListened } from "@/lib/space/listened";
import { cachedAudioUrl } from "@/lib/space/offline";
import {
  ensureNotificationPermission,
  holdWakeLock,
  setActionHandlers,
  setMetadata,
  setPlaybackState,
  setPositionState,
  type MediaAction,
} from "@/lib/space/mediaSession";
import type { ActionHandler } from "@erafx-tech/capacitor-media-session-capacitor6";
import { asset } from "@/lib/utils";

/**
 * Playback lives above the router so leaving the chapter screen never stops
 * the audio. The chapter card and the mini player are both just views onto
 * this one element.
 */

type EndAction = "next" | "repeat" | "stop";

interface PlayerState {
  /** which series is loaded */
  seriesId: string;
  chapterNumber: number;
  playing: boolean;
  elapsed: number;
  duration: number;
  activeCue: number;
  muted: boolean;
  bedOn: boolean;
  endAction: EndAction;
  play: (chapterNumber?: number) => void;
  pause: () => void;
  toggle: () => void;
  seek: (seconds: number) => void;
  skip: (delta: number) => void;
  selectChapter: (chapterNumber: number, autoplay?: boolean) => void;
  /** open a chapter of another series, replacing what is loaded */
  selectSeriesChapter: (seriesId: string, chapterNumber: number, autoplay?: boolean) => void;
  setMuted: (v: boolean) => void;
  setBedOn: (v: boolean) => void;
  setEndAction: (v: EndAction) => void;
  /** narration speed, 1 is the recorded pace */
  rate: number;
  setRate: (v: number) => void;
  /** minutes left on the sleep timer, null when it is off */
  sleepLeft: number | null;
  /** the duration that was chosen, so the right chip can show as picked */
  sleepMinutes: number | null;
  setSleepMinutes: (m: number | null) => void;
  /** the loaded chapter's audio failed to arrive or could not be decoded */
  failed: boolean;
}

/**
 * Two contexts, deliberately.
 *
 * `elapsed` ticks several times a second. If it lives in the same object as
 * `toggle` and `playing`, every consumer re-renders on every tick, which drags
 * the LiquidGlass SVG-filter surfaces along with it and makes the whole screen
 * stutter. So the fast-changing time values get their own context: only the
 * progress bar and the script subscribe to it.
 */
type TimeState = Pick<PlayerState, "elapsed" | "duration" | "activeCue">;

const Ctx = createContext<PlayerState | null>(null);
const TimeCtx = createContext<TimeState | null>(null);

/** Where the listener was, so a refresh resumes instead of restarting. */
const SAVE_KEY = "pause.position";
const BED_VOLUME = 0.14;
const SAVE_EVERY_MS = 2000;

interface SavedPosition {
  seriesId?: string;
  chapterNumber: number;
  seconds: number;
  bedOn?: boolean;
}

function readSaved(): SavedPosition | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as SavedPosition;
    if (typeof v.chapterNumber !== "number" || typeof v.seconds !== "number") return null;
    return v;
  } catch {
    return null;
  }
}

export function usePlayer(): PlayerState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}

/** Only for views that actually draw time: the progress bar and the script. */
export function usePlayerTime(): TimeState {
  const ctx = useContext(TimeCtx);
  if (!ctx) throw new Error("usePlayerTime must be used inside <PlayerProvider>");
  return ctx;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bedRef = useRef<HTMLAudioElement | null>(null);

  // read storage once on mount, then consume the saved point the first time
  // its chapter loads, otherwise revisiting a chapter would rewind the user
  const resumeRef = useRef<SavedPosition | null>(readSaved());
  const [restored] = useState<SavedPosition | null>(() => resumeRef.current);
  const [seriesId, setSeriesId] = useState<string>(
    () => restored?.seriesId ?? SERIES_LIST[0].id
  );
  const [chapterNumber, setChapterNumber] = useState(
    () => restored?.chapterNumber ?? 1
  );
  const [playing, setPlaying] = useState(false);
  // What the element is actually doing, readable from a listener that must not
  // depend on the render it was created in.
  const playingRef = useRef(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeCue, setActiveCue] = useState(-1);
  // true when this chapter's audio could not be fetched or decoded, so the
  // player can say so instead of leaving a play button that does nothing
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [bedOn, setBedOn] = useState(true);
  // the sleep timer needs to call pause from inside an effect that must not
  // depend on it, so the freshest pause is parked here
  const pauseRef = useRef<() => void>(() => {});
  const mutedRef = useRef(false);
  const [endAction, setEndActionState] = useState<EndAction>(() => {
    const v = localStorage.getItem("pause.endAction");
    return v === "repeat" || v === "stop" ? v : "next";
  });

  /* ---- narration speed, remembered ---- */
  const [rate, setRateState] = useState<number>(() => {
    const v = Number(localStorage.getItem("pause.rate"));
    return v >= 0.6 && v <= 1.5 ? v : 1;
  });
  const setRate = useCallback((v: number) => {
    setRateState(v);
    localStorage.setItem("pause.rate", String(v));
  }, []);

  /* ---- sleep timer: a moment in the future, and a soft landing into it ---- */
  const [sleepAt, setSleepAt] = useState<number | null>(null);
  const [sleepMinutes, setSleepMinutesState] = useState<number | null>(null);

  const setSleepMinutes = useCallback((m: number | null) => {
    setSleepMinutesState(m);
    setSleepAt(m === null ? null : Date.now() + m * 60_000);
  }, []);

  useEffect(() => {
    if (sleepAt === null) return;

    // the last half minute is faded rather than cut, so the voice is never
    // snipped off mid word
    const FADE = 30_000;
    let raf = 0;
    let ended = false;

    const frame = () => {
      const left = sleepAt - Date.now();
      const a = audioRef.current;
      if (left <= 0) {
        if (!ended) {
          ended = true;
          setSleepAt(null);
          setSleepMinutesState(null);
          pauseRef.current();
        }
        return;
      }
      if (a && left < FADE) a.volume = Math.max(0, (left / FADE) * (mutedRef.current ? 0 : 1));
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      // leaving the timer early restores the volume the player expects
      const a = audioRef.current;
      if (a) a.volume = mutedRef.current ? 0 : 1;
    };
  }, [sleepAt]);

  const setEndAction = useCallback((v: EndAction) => {
    setEndActionState(v);
    localStorage.setItem("pause.endAction", v);
  }, []);

  const series: SeriesMeta =
    SERIES_LIST.find((x) => x.id === seriesId) ?? SERIES_LIST[0];
  const audioId = series.audioId(chapterNumber);
  const hasAudio = Boolean(series.audio[audioId]);

  /* ---- the audio element follows the selected chapter ---- */
  useEffect(() => {
    if (!hasAudio) return;
    const src = new URL(asset(series.track(chapterNumber)), window.location.href).href;
    const a = new Audio(src);
    a.dataset.chapter = String(chapterNumber);
    a.dataset.series = series.id;
    a.preload = "metadata";
    a.volume = muted ? 0 : 1;
    audioRef.current = a;
    const own = { a };
    (a as HTMLAudioElement & { __owner?: object }).__owner = own;

    // a chapter kept on the device plays from that copy, never the network
    let objectUrl: string | null = null;
    let disposed = false;
    void cachedAudioUrl(src, () => disposed).then((blobUrl) => {
      if (!blobUrl || disposed) return;
      objectUrl = blobUrl;
      a.src = blobUrl;
      a.load();
    });

    // timeupdate fires 4x a second and each one is a full React commit. Cap it
    // to ~8 fps, which is smoother than the progress bar can show anyway, and
    // skip the update when the element is paused.
    let lastPaint = 0;
    const onTime = () => {
      const now = performance.now();
      if (now - lastPaint < 120) return;
      lastPaint = now;
      setElapsed(a.currentTime || 0);
    };
    const onMeta = () => {
      setFailed(false);
      setDuration(a.duration || series.audio[audioId]?.duration || 0);
      // resume where the listener left off, exactly once, then forget it
      const resume = resumeRef.current;
      const spendable =
        resume?.chapterNumber === chapterNumber &&
        (resume.seriesId ?? SERIES_LIST[0].id) === series.id &&
        resume.seconds > 1;
      resumeRef.current = null;
      if (spendable && resume) {
        a.currentTime = Math.min(resume.seconds, (a.duration || Infinity) - 1);
        setElapsed(a.currentTime);
      }
    };
    // A missing file, a dropped connection or a format the browser cannot
    // decode all land here. Without this listener the play button simply did
    // nothing and said nothing.
    const onError = () => {
      if (disposed) return;
      setFailed(true);
      playingRef.current = false;
      setPlaying(false);
    };
    // A phone that reclaims the WebView's audio, or a finished sleep fade,
    // stops the element without telling React. Without this the tabs and the
    // play button would go on claiming the chapter is running.
    const onNativePause = () => {
      if (disposed) return;
      if (playingRef.current) {
        playingRef.current = false;
        setPlaying(false);
      }
    };
    a.addEventListener("pause", onNativePause);
    setFailed(false);
    a.addEventListener("error", onError);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);

    return () => {
      disposed = true;
      // React runs this before the next effect, but only by a frame or so. If
      // the player has already moved on to another chapter, this element is
      // history: pausing it would stop the chapter that just started.
      const current = audioRef.current as (HTMLAudioElement & { __owner?: object }) | null;
      const stillOurs = !current || current.__owner === own;
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("error", onError);
      a.removeEventListener("pause", onNativePause);
      if (stillOurs) {
        a.pause();
        if (audioRef.current === a) audioRef.current = null;
        setElapsed(0);
        setActiveCue(-1);
      }
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterNumber, hasAudio, seriesId]);

  /** Ramp an element's volume, so a stop or start is not a hard click. */
  const ramp = useCallback(
    (el: HTMLAudioElement | null, to: number, ms = 220) => {
      if (!el) return;
      const from = el.volume;
      const t0 = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / ms);
        // ease out, so most of the move happens immediately
        el.volume = from + (to - from) * (1 - Math.pow(1 - t, 3));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    []
  );

  /* ---- optional ambient bed, one loop for the whole app ---- */
  useEffect(() => {
    const b = new Audio(asset("/space/bed.mp3"));
    b.loop = true;
    b.preload = "auto";
    b.volume = 0;
    bedRef.current = b;
    return () => {
      b.pause();
      bedRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const b = bedRef.current;
    if (!b) return;
    if (bedOn && playing) {
      b.play().catch(() => {});
      ramp(b, BED_VOLUME, 420);
    } else if (!bedOn) {
      ramp(b, 0, 260);
      // let the ramp finish before the loop actually stops
      const id = setTimeout(() => {
        if (!bedOn) b.pause();
      }, 300);
      return () => clearTimeout(id);
    }
  }, [bedOn, playing, ramp]);

  useEffect(() => {
    ramp(audioRef.current, muted ? 0 : 1, 140);
  }, [muted, ramp]);

  /* ---- what happens when a chapter runs out ---- */
  const handleEnded = useCallback(() => {
    if (endAction === "repeat") {
      const a = audioRef.current;
      if (a) {
        a.currentTime = 0;
        a.play().catch(() => {});
      }
      return;
    }
    if (endAction === "next") {
      const next = series.chapterList.find((c) => c.number === chapterNumber + 1);
      if (next && series.audio[series.audioId(next.number)]) {
        setChapterNumber(next.number);
        return;
      }
    }
    playingRef.current = false;
    setPlaying(false);
    setActiveCue(-1);
  }, [endAction, chapterNumber]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.addEventListener("ended", handleEnded);
    return () => a.removeEventListener("ended", handleEnded);
  }, [handleEnded]);

  /* ---- keep the audio playing across chapter changes ---- */
  useEffect(() => {
    if (!playing) return;
    audioRef.current?.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterNumber]);

  /* ---- remember the position so a refresh can resume ---- */
  // a ref keeps the timer stable: rebuilding this interval on every
  // timeupdate (4x a second) meant it could fire late or not at all
  const saveState = useRef({ seriesId, chapterNumber, bedOn });
  useEffect(() => {
    saveState.current = { seriesId, chapterNumber, bedOn };
  }, [seriesId, chapterNumber, bedOn]);

  useEffect(() => {
    const id = setInterval(() => {
      const a = audioRef.current;
      if (!a) return;
      const { bedOn: bed, seriesId: sid } = saveState.current;
      // only ever persist the chapter that is genuinely loaded, so browsing
      // the list can't overwrite the position of the track you were on
      const ch = Number(a.dataset.chapter);
      if (!ch) return;
      try {
        localStorage.setItem(
          SAVE_KEY,
          JSON.stringify({
            seriesId: a.dataset.series ?? sid,
            chapterNumber: ch,
            seconds: a.currentTime || 0,
            bedOn: bed,
          })
        );
      } catch {
        /* storage full or blocked, playback still works */
      }
    }, SAVE_EVERY_MS);
    return () => clearInterval(id);
  }, []);

  /* ---- a chapter that has been heard through counts as listened ---- */
  useEffect(() => {
    if (!playing || !hasAudio) return;
    if (isHeard(elapsed, duration)) markListened(seriesId, chapterNumber);
  }, [elapsed, duration, seriesId, chapterNumber, playing, hasAudio]);

  /* ---- which script line is live ---- */
  useEffect(() => {
    if (!playing) return;
    const cues = series.audio[audioId]?.cues;
    if (!cues?.length) return;
    for (let i = 0; i < cues.length; i++) {
      const [start, end] = cues[i];
      if (elapsed >= start && elapsed < end) {
        setActiveCue(i);
        break;
      }
    }
  }, [elapsed, playing, chapterNumber]);

  /* ---- transport ---- */
  const play = useCallback(
    (target?: number) => {
      const n = target ?? chapterNumber;
      if (n !== chapterNumber) {
        // load the requested chapter and let it start once mounted
        setChapterNumber(n);
        setElapsed(0);
        setActiveCue(-1);
        playingRef.current = true;
        setPlaying(true);
        // Only start the chapter that is loaded when this fires: a second tap
        // inside the delay replaces the element, and the first timer must not
        // start playback for the chapter the listener already left.
        const id = window.setTimeout(() => {
          const loaded = audioRef.current;
          if (!loaded || loaded.dataset.series !== series.id) return;
          if (loaded.dataset.chapter !== String(n)) return;
          loaded.play().catch(() => {});
          if (bedOn) bedRef.current?.play().catch(() => {});
        }, 60);
        return () => window.clearTimeout(id);
      }
      audioRef.current?.play().catch(() => {});
      if (bedOn) bedRef.current?.play().catch(() => {});
      playingRef.current = true;
      setPlaying(true);
    },
    [chapterNumber, bedOn]
  );

  const pause = useCallback(() => {
    playingRef.current = false;
    audioRef.current?.pause();
    bedRef.current?.pause();
    setPlaying(false);
  }, []);

  // the sleep timer fires from an interval that must not re-subscribe on every
  // render, so it reaches pause through this ref
  useEffect(() => {
    pauseRef.current = pause;
  }, [pause]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  // narration speed is a property of the element, so it is applied whenever it
  // changes and again whenever a new chapter is loaded
  useEffect(() => {
    const a = audioRef.current;
    if (a) a.playbackRate = rate;
  }, [rate, chapterNumber]);

  const toggle = useCallback(() => {
    if (playing) pause();
    else play();
  }, [playing, pause, play]);

  const seek = useCallback((seconds: number) => {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = Math.max(0, Math.min(a.duration || 0, seconds));
    setElapsed(a.currentTime);
  }, []);

  const skip = useCallback(
    (delta: number) => {
      const a = audioRef.current;
      if (!a) return;
      seek((a.currentTime || 0) + delta);
    },
    [seek]
  );

  /** Load a chapter. Does not start playback unless asked, so merely opening
   *  a chapter screen never surprises the listener with sound. */
  const selectChapter = useCallback((n: number, autoplay = false) => {
    setChapterNumber(n);
    setElapsed(0);
    setActiveCue(-1);
    if (autoplay) {
      playingRef.current = true;
      setPlaying(true);
      // the element for the new chapter mounts on the next commit; only start
      // it if this chapter is still the one loaded when the delay ends, so a
      // second tap or a pause cannot leave audio running behind the UI
      window.setTimeout(() => {
        const loaded = audioRef.current;
        if (!loaded || loaded.dataset.chapter !== String(n)) return;
        loaded.play().catch(() => {});
      }, 60);
    }
  }, []);

  const selectSeriesChapter = useCallback(
    (nextSeriesId: string, n: number, autoplay = false) => {
      setSeriesId(nextSeriesId);
      selectChapter(n, autoplay);
    },
    [selectChapter]
  );

  /* ---- the system media player: lock screen, notification, headset keys ---- */
  // Every normal media app publishes what it is playing so the OS can show a
  // notification, a lock screen card, and take play/pause from headphones and
  // car controls. This is that contract, through one bridge that knows the
  // difference between a browser and an Android WebView. Doors close on
  // unmount so a stale chapter can never answer a headset button.
  useEffect(() => {
    const chapter =
      series.chapterList.find((c) => c.number === chapterNumber) ??
      series.chapterList[0];

    void setMetadata({
      title: chapter.title,
      artist: series.title,
      album: "The Pause",
      artwork: [
        {
          src: new URL(asset(series.still(chapter.number)), window.location.href).href,
          sizes: "1376x774",
          type: "image/jpeg",
        },
        {
          src: new URL(asset(series.cover), window.location.href).href,
          sizes: "1024x1024",
          type: "image/jpeg",
        },
      ],
    });

    const seekTo = (seconds: number) => {
      const a = audioRef.current;
      if (!a || !isFinite(seconds)) return;
      a.currentTime = Math.max(0, Math.min(a.duration || 0, seconds));
      setElapsed(a.currentTime);
    };

    const next = series.chapterList.find((c) => c.number === chapterNumber + 1);
    const prev = series.chapterList.find((c) => c.number === chapterNumber - 1);

    const handlers: Partial<Record<MediaAction, (d: { seekTime?: number | null }) => void>> = {
      play: () => play(),
      pause: () => pause(),
      stop: () => pause(),
      seekbackward: () => seekTo((audioRef.current?.currentTime || 0) - 15),
      seekforward: () => seekTo((audioRef.current?.currentTime || 0) + 15),
      seekto: (d) => {
        if (typeof d.seekTime === "number") seekTo(d.seekTime);
      },
    };
    if (next) handlers.nexttrack = () => selectSeriesChapter(series.id, next.number, true);
    if (prev) handlers.previoustrack = () => selectSeriesChapter(series.id, prev.number, true);

    void setActionHandlers(
      Object.fromEntries(
        Object.keys(handlers).map((k) => [k, handlers[k as MediaAction] ?? null])
      ) as Partial<Record<MediaAction, ActionHandler | null>>
    );

    return () => {
      void setActionHandlers({
        play: null,
        pause: null,
        stop: null,
        seekbackward: null,
        seekforward: null,
        seekto: null,
        nexttrack: null,
        previoustrack: null,
      });
    };
  }, [series, chapterNumber, play, pause, selectSeriesChapter]);

  // playback state drives whether the OS shows a pause or a play control
  useEffect(() => {
    void setPlaybackState(playing ? "playing" : "paused");
  }, [playing]);

  // the first time playback starts, ask for the notification permission that
  // Android 13 onwards requires. The player is useless without it.
  const askedPermission = useRef(false);
  useEffect(() => {
    if (!playing || askedPermission.current) return;
    askedPermission.current = true;
    void ensureNotificationPermission();
  }, [playing]);

  // keep the screen on while a chapter is running, let it sleep when not
  useEffect(() => {
    void holdWakeLock(playing);
    return () => {
      void holdWakeLock(false);
    };
  }, [playing]);

  // the scrubber in the notification should track the real position
  useEffect(() => {
    if (!duration || !isFinite(duration) || duration <= 0) return;
    void setPositionState({ duration, position: elapsed, playbackRate: 1 });
  }, [elapsed, duration]);

  // seconds left on the sleep timer, as a value that only changes once a
  // second rather than on every frame
  const [sleepLeft, setSleepLeft] = useState<number | null>(null);
  useEffect(() => {
    if (sleepAt === null) {
      setSleepLeft(null);
      return;
    }
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.round((sleepAt - Date.now()) / 1000));
      setSleepLeft(left);
    }, 1000);
    setSleepLeft(Math.max(0, Math.round((sleepAt - Date.now()) / 1000)));
    return () => window.clearInterval(id);
  }, [sleepAt]);

  const timeValue = useMemo<TimeState>(
    () => ({ elapsed, duration, activeCue }),
    [elapsed, duration, activeCue]
  );

  const value = useMemo<PlayerState>(
    () => ({
      seriesId,
      chapterNumber,
      playing,
      // filled in below from refs so the object stays stable between ticks
      elapsed: 0,
      duration: 0,
      activeCue: -1,
      muted,
      bedOn,
      endAction,
      rate,
      setRate,
      sleepLeft,
      sleepMinutes,
      setSleepMinutes,
      failed,
      play,
      pause,
      toggle,
      seek,
      skip,
      selectChapter,
      selectSeriesChapter,
      setMuted,
      setBedOn,
      setEndAction,
    }),
    [seriesId, chapterNumber, playing, muted, bedOn, endAction, failed, play, pause,
     toggle, seek, skip, selectChapter, selectSeriesChapter, setMuted, setBedOn,
     setEndAction]
  );

  return (
    <Ctx.Provider value={value}>
      <TimeCtx.Provider value={timeValue}>{children}</TimeCtx.Provider>
    </Ctx.Provider>
  );
}
