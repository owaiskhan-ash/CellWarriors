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
import { CHAPTERS } from "@/data/chapters";
import { CHAPTER_AUDIO } from "@/lib/space/timings";

/**
 * Playback lives above the router so leaving the chapter screen never stops
 * the audio. The chapter card and the mini player are both just views onto
 * this one element.
 */

type EndAction = "next" | "repeat" | "stop";

interface PlayerState {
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
  setMuted: (v: boolean) => void;
  setBedOn: (v: boolean) => void;
  setEndAction: (v: EndAction) => void;
}

const Ctx = createContext<PlayerState | null>(null);

/** Where the listener was, so a refresh resumes instead of restarting. */
const SAVE_KEY = "pause.position";
const SAVE_EVERY_MS = 2000;

interface SavedPosition {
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

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bedRef = useRef<HTMLAudioElement | null>(null);

  // read storage once on mount, then consume the saved point the first time
  // its chapter loads — otherwise revisiting a chapter would rewind the user
  const resumeRef = useRef<SavedPosition | null>(readSaved());
  const [restored] = useState<SavedPosition | null>(() => resumeRef.current);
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

  const hasAudio = Boolean(CHAPTER_AUDIO[`ch${chapterNumber}`]);

  /* ---- the audio element follows the selected chapter ---- */
  useEffect(() => {
    if (!hasAudio) return;
    const a = new Audio(`/space/chapters/ch${chapterNumber}.mp3`);
    a.dataset.chapter = String(chapterNumber);
    a.preload = "metadata";
    a.volume = muted ? 0 : 1;
    audioRef.current = a;

    const onTime = () => setElapsed(a.currentTime || 0);
    const onMeta = () => {
      setDuration(a.duration || CHAPTER_AUDIO[`ch${chapterNumber}`]?.duration || 0);
      // resume where the listener left off — exactly once, then forget it
      const resume = resumeRef.current;
      const spendable = resume?.chapterNumber === chapterNumber && resume.seconds > 1;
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
  }, [chapterNumber, hasAudio]);

  /* ---- optional ambient bed, one loop for the whole app ---- */
  useEffect(() => {
    const b = new Audio("/space/bed.mp3");
    b.loop = true;
    b.preload = "auto";
    b.volume = bedOn ? 0.14 : 0;
    bedRef.current = b;
    return () => {
      b.pause();
      bedRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (bedRef.current) {
      bedRef.current.volume = bedOn ? 0.14 : 0;
      if (bedOn && playing) bedRef.current.play().catch(() => {});
      if (!bedOn) bedRef.current.pause();
    }
  }, [bedOn, playing]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : 1;
  }, [muted]);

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
      const next = CHAPTERS.find((c) => c.number === chapterNumber + 1);
      if (next && CHAPTER_AUDIO[`ch${next.number}`]) {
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
  const saveState = useRef({ chapterNumber, bedOn });
  useEffect(() => {
    saveState.current = { chapterNumber, bedOn };
  }, [chapterNumber, bedOn]);

  useEffect(() => {
    const id = setInterval(() => {
      const a = audioRef.current;
      if (!a) return;
      const { bedOn: bed } = saveState.current;
      // only ever persist the chapter that is genuinely loaded, so browsing
      // the list can't overwrite the position of the track you were on
      const ch = Number(a.dataset.chapter);
      if (!ch) return;
      try {
        localStorage.setItem(
          SAVE_KEY,
          JSON.stringify({ chapterNumber: ch, seconds: a.currentTime || 0, bedOn: bed })
        );
      } catch {
        /* storage full or blocked — playback still works */
      }
    }, SAVE_EVERY_MS);
    return () => clearInterval(id);
  }, []);

  /* ---- which script line is live ---- */
  useEffect(() => {
    if (!playing) return;
    const cues = CHAPTER_AUDIO[`ch${chapterNumber}`]?.cues;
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

  const value = useMemo<PlayerState>(
    () => ({
      chapterNumber,
      playing,
      elapsed,
      duration,
      activeCue,
      muted,
      bedOn,
      endAction,
      play,
      pause,
      toggle,
      seek,
      skip,
      selectChapter,
      setMuted,
      setBedOn,
      setEndAction,
    }),
    [chapterNumber, playing, elapsed, duration, activeCue, muted, bedOn, endAction,
     play, pause, toggle, seek, skip, selectChapter, setEndAction]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
