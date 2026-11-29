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
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeCue, setActiveCue] = useState(-1);
  const [muted, setMuted] = useState(false);
  const [bedOn, setBedOn] = useState(true);
  const [endAction, setEndActionState] = useState<EndAction>(() => {
    const v = localStorage.getItem("pause.endAction");
    return v === "repeat" || v === "stop" ? v : "next";
  });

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
    const a = new Audio(asset(series.track(chapterNumber)));
    a.dataset.chapter = String(chapterNumber);
    a.dataset.series = series.id;
    a.preload = "metadata";
    a.volume = muted ? 0 : 1;
    audioRef.current = a;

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
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);

    return () => {
      a.pause();
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      audioRef.current = null;
      setElapsed(0);
      setActiveCue(-1);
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
        setPlaying(true);
        setTimeout(() => {
          audioRef.current?.play().catch(() => {});
          if (bedOn) bedRef.current?.play().catch(() => {});
        }, 60);
        return;
      }
      audioRef.current?.play().catch(() => {});
      if (bedOn) bedRef.current?.play().catch(() => {});
      setPlaying(true);
    },
    [chapterNumber, bedOn]
  );

  const pause = useCallback(() => {
    audioRef.current?.pause();
    bedRef.current?.pause();
    setPlaying(false);
  }, []);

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
      setPlaying(true);
      // the element for the new chapter mounts on the next commit
      setTimeout(() => audioRef.current?.play().catch(() => {}), 60);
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
  // car controls. This is that contract. It is a no-op where unsupported.
  useEffect(() => {
    const ms = typeof navigator !== "undefined" ? navigator.mediaSession : null;
    if (!ms) return;

    const chapter =
      series.chapterList.find((c) => c.number === chapterNumber) ??
      series.chapterList[0];

    try {
      ms.metadata = new MediaMetadata({
        title: chapter.title,
        artist: series.title,
        album: "The Pause",
        artwork: [
          { src: asset(series.still(chapter.number)), sizes: "1376x774", type: "image/jpeg" },
          { src: asset(series.cover), sizes: "1024x1024", type: "image/jpeg" },
        ],
      });
    } catch {
      /* MediaMetadata missing on old engines, the rest still works */
    }

    const seekBy = (delta: number) => {
      const a = audioRef.current;
      if (!a) return;
      a.currentTime = Math.max(
        0,
        Math.min(a.duration || 0, (a.currentTime || 0) + delta)
      );
      setElapsed(a.currentTime);
    };

    const next = series.chapterList.find((c) => c.number === chapterNumber + 1);
    const prev = series.chapterList.find((c) => c.number === chapterNumber - 1);

    const handlers: [MediaSessionAction, MediaSessionActionHandler][] = [
      ["play", () => play()],
      ["pause", () => pause()],
      ["seekbackward", () => seekBy(-15)],
      ["seekforward", () => seekBy(15)],
      [
        "seekto",
        (d) => {
          const a = audioRef.current;
          if (a && typeof d.seekTime === "number") {
            a.currentTime = d.seekTime;
            setElapsed(a.currentTime);
          }
        },
      ],
    ];
    if (next)
      handlers.push([
        "nexttrack",
        () => selectSeriesChapter(series.id, next.number, true),
      ]);
    if (prev)
      handlers.push([
        "previoustrack",
        () => selectSeriesChapter(series.id, prev.number, true),
      ]);

    for (const [action, fn] of handlers) {
      try {
        ms.setActionHandler(action, fn);
      } catch {
        /* action not supported here */
      }
    }

    return () => {
      for (const [action] of handlers) {
        try {
          ms.setActionHandler(action, null);
        } catch {
          /* ignore */
        }
      }
    };
  }, [series, chapterNumber, play, pause, selectSeriesChapter]);

  // playback state drives whether the OS shows a pause or a play control
  useEffect(() => {
    const ms = typeof navigator !== "undefined" ? navigator.mediaSession : null;
    if (ms) ms.playbackState = playing ? "playing" : "paused";
  }, [playing]);

  // the scrubber in the notification should track the real position
  useEffect(() => {
    const ms = typeof navigator !== "undefined" ? navigator.mediaSession : null;
    if (!ms || typeof ms.setPositionState !== "function") return;
    if (!duration || !isFinite(duration) || duration <= 0) return;
    try {
      ms.setPositionState({
        duration,
        playbackRate: 1,
        position: Math.min(Math.max(elapsed, 0), duration),
      });
    } catch {
      /* throws if the position is out of range mid-seek */
    }
  }, [elapsed, duration]);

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
    [seriesId, chapterNumber, playing, muted, bedOn, endAction, play, pause, toggle,
     seek, skip, selectChapter, selectSeriesChapter, setMuted, setBedOn, setEndAction]
  );

  return (
    <Ctx.Provider value={value}>
      <TimeCtx.Provider value={timeValue}>{children}</TimeCtx.Provider>
    </Ctx.Provider>
  );
}
