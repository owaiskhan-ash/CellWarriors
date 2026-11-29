import { useCallback, useEffect, useState } from "react";
import { SERIES_LIST } from "@/data/series";

/**
 * Where the listener left off, for the home screen.
 *
 * The player writes this every couple of seconds while audio is running, and
 * reads it on load to resume. Home shows it as a card, so the app has an
 * answer to "what was I listening to" without opening anything.
 */

const SAVE_KEY = "pause.position";

export interface ResumePoint {
  seriesId: string;
  chapterNumber: number;
  seconds: number;
  /** the chapter's full length, from the timing data, when it is known */
  duration: number;
}

type Raw = { seriesId?: string; chapterNumber?: number; seconds?: number };

function read(): ResumePoint | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Raw;
    if (typeof v.chapterNumber !== "number" || typeof v.seconds !== "number") return null;
    if (v.seconds < 3) return null;
    const seriesId = v.seriesId ?? SERIES_LIST[0].id;
    const series = SERIES_LIST.find((s) => s.id === seriesId);
    if (!series) return null;
    const track = series.audio[series.audioId(v.chapterNumber)];
    // nothing left to hear: a finished chapter is not a resume point
    if (track && v.seconds > track.duration - 12) return null;
    return {
      seriesId,
      chapterNumber: v.chapterNumber,
      seconds: v.seconds,
      duration: track?.duration ?? 0,
    };
  } catch {
    return null;
  }
}

/** Re-read on mount, and whenever the tab is shown again. */
export function useResume(): ResumePoint | null {
  const [point, setPoint] = useState<ResumePoint | null>(() =>
    typeof window === "undefined" ? null : read()
  );

  const refresh = useCallback(() => setPoint(read()), []);

  useEffect(() => {
    refresh();
    const onShow = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onShow);
    window.addEventListener("focus", refresh);
    return () => {
      document.removeEventListener("visibilitychange", onShow);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);

  return point;
}

/** "1:12 left" reads better than a percentage when the point is sleep. */
export function timeLeft(point: ResumePoint): string {
  const left = Math.max(0, point.duration - point.seconds);
  const m = Math.floor(left / 60);
  const s = Math.round(left % 60);
  return `${m}:${String(s).padStart(2, "0")} left`;
}

export function heardSoFar(point: ResumePoint): string {
  const m = Math.floor(point.seconds / 60);
  const s = Math.round(point.seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
