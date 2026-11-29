import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FastForward,
  Pause,
  Play,
  Rewind,
  Volume2,
  VolumeX,
} from "lucide-react";
import { CHAPTERS } from "@/data/chapters";
import { CHAPTER_AUDIO } from "@/lib/space/timings";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { GlassCircle, GlassPlayButton } from "@/components/still/GlassCircle";
import { Backdrop } from "@/components/space/Home";
import { cn } from "@/lib/utils";

const fmt = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

interface Props {
  chapterNumber: number;
  onBack: () => void;
  onNavigate: (n: number) => void;
}

export function ChapterPlayer({ chapterNumber, onBack, onNavigate }: Props) {
  const chapter = CHAPTERS.find((c) => c.number === chapterNumber) ?? CHAPTERS[0];
  const audioMeta = CHAPTER_AUDIO[`ch${chapter.number}`];
  const hasAudio = Boolean(audioMeta);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bedRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(audioMeta?.duration ?? 0);
  const [muted, setMuted] = useState(false);
  const [bedOn, setBedOn] = useState(true);
  const [activeCue, setActiveCue] = useState(-1);

  /* how each chapter should end */
  const [endAction, setEndAction] = useState<"next" | "repeat" | "stop">(() => {
    const v = localStorage.getItem("still.endAction");
    return v === "repeat" || v === "stop" ? v : "next";
  });
  useEffect(() => localStorage.setItem("still.endAction", endAction), [endAction]);


  /* ---- track lifecycle ---- */
  useEffect(() => {
    if (!hasAudio) return;
    const a = new Audio(`/space/chapters/ch${chapter.number}.mp3`);
    a.preload = "metadata";
    a.volume = muted ? 0 : 1;
    audioRef.current = a;

    const onTime = () => setElapsed(a.currentTime || 0);
    const onMeta = () => setDuration(a.duration || audioMeta?.duration || 0);
    const onEnd = () => {
      setPlaying(false);
      setActiveCue(-1);
      if (endAction === "repeat") {
        a.currentTime = 0;
        a.play().catch(() => {});
        setPlaying(true);
      } else if (endAction === "next") {
        const nextCh = CHAPTERS.find((c) => c.number === chapter.number + 1);
        const voiced = nextCh && CHAPTER_AUDIO[`ch${nextCh.number}`];
        if (nextCh && voiced) onNavigate(nextCh.number);
      }
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);

    const b = new Audio("/space/bed.mp3");
    b.loop = true;
    b.preload = "auto";
    b.volume = 0.14;
    bedRef.current = b;

    return () => {
      a.pause();
      b.pause();
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
      audioRef.current = null;
      bedRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapter.number, hasAudio, endAction, onNavigate]);

  /* which script line is being read right now */
  useEffect(() => {
    if (!playing) return;
    const cues = audioMeta?.cues;
    if (!cues?.length) return;
    let current = -1;
    for (let i = 0; i < cues.length; i++) {
      const [start, end] = cues[i];
      if (elapsed >= start && elapsed < end) {
        current = i;
        break;
      }
    }
    if (current !== -1) setActiveCue(current);
  }, [elapsed, playing, audioMeta]);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      bedRef.current?.pause();
      setPlaying(false);
    } else {
      a.play().catch(() => {});
      if (bedOn) bedRef.current?.play().catch(() => {});
      setPlaying(true);
    }
  }, [playing, bedOn]);

  const skip = (delta: number) => {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = Math.max(0, Math.min(a.duration || duration, a.currentTime + delta));
    setElapsed(a.currentTime);
  };

  useEffect(() => {
    if (bedRef.current) bedRef.current.volume = bedOn ? 0.14 : 0;
    if (audioRef.current) audioRef.current.volume = muted ? 0 : 1;
  }, [bedOn, muted]);

  /* keyboard: space toggles, arrows skip */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      }
      if (e.code === "ArrowLeft") skip(-15);
      if (e.code === "ArrowRight") skip(15);
      if (e.code === "Escape") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toggle]);

  const progress = duration ? Math.min(100, (elapsed / duration) * 100) : 0;
  const prev = useMemo(() => CHAPTERS.find((c) => c.number === chapter.number - 1), [chapter.number]);
  const next = useMemo(() => CHAPTERS.find((c) => c.number === chapter.number + 1), [chapter.number]);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#05080f] text-[#eef4fb]">
      <Backdrop image="/space/sky.jpg" />

      <main className="relative z-10 mx-auto flex min-h-dvh max-w-4xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-9">
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            The Sun
          </button>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
            Chapter {String(chapter.number).padStart(2, "0")} / 10
          </span>
        </header>

        {/* the player */}
        <LiquidGlass
          material="clear"
          appearance="dark"
          refraction={26}
          bezel={28}
          blur={1}
          saturation={0.85}
          brightness={1.02}
          interactive
          className="lg-rim animate-rise flex flex-col gap-5 rounded-[34px] p-5 sm:p-8"
          aria-label="Chapter player"
        >
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#ffcf9a]/75">
                The Sun · Chapter {chapter.number}
              </p>
              <h1 className="text-[26px] font-light leading-tight tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)] sm:text-[34px]">
                {chapter.title}
              </h1>
              <p className="mt-2 text-[12px] text-white/45">
                {hasAudio ? `voiced · ${chapter.minutes}` : "script ready · voicing soon"}
              </p>
            </div>
            <img
              src="/space/sun.jpg"
              alt=""
              className="h-16 w-16 shrink-0 rounded-2xl object-cover shadow-[0_18px_40px_-20px_rgba(0,0,0,0.95)] sm:h-20 sm:w-20"
            />
          </div>

          {/* chapter still, where the rolling script used to sit */}
          <figure className="relative overflow-hidden rounded-[22px] border border-white/[0.08] shadow-[0_30px_60px_-34px_rgba(0,0,0,0.95)]">
            <img
              src={`/space/ch${chapter.number}.jpg`}
              alt={`Chapter ${chapter.number}: ${chapter.title}`}
              className="aspect-[16/9] w-full object-cover"
            />
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,6,12,0)_50%,rgba(3,6,12,0.65)_100%)]" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-3.5 sm:p-4">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                {String(chapter.number).padStart(2, "0")} · {chapter.title}
              </span>
              <span className="text-[9.5px] uppercase tracking-[0.18em] text-white/40">The Sun</span>
            </figcaption>
          </figure>

          {/* progress */}
          <div>
            <div
              role="slider"
              tabIndex={0}
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(elapsed)}
              onClick={(e) => {
                const a = audioRef.current;
                if (!a || !duration) return;
                const r = e.currentTarget.getBoundingClientRect();
                const pct = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
                a.currentTime = pct * duration;
                setElapsed(a.currentTime);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") skip(-15);
                if (e.key === "ArrowRight") skip(15);
              }}
              className="relative h-1.5 w-full cursor-pointer rounded-full bg-white/[0.12] shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)] focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none"
            >
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#ffd9a8]/60 to-white shadow-[0_0_18px_rgba(255,214,150,0.45)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] tabular-nums tracking-[0.12em] text-white/35">
              <span>{fmt(elapsed)}</span>
              <span>{fmt(duration)}</span>
            </div>
          </div>

          {/* transport */}
          <div className="flex items-center justify-center gap-7 sm:gap-9">
            <GlassCircle
              onClick={() => skip(-15)}
              aria-label="Back 15 seconds"
              className="h-[52px] w-[52px]"
            >
              <Rewind className="h-[21px] w-[21px]" strokeWidth={1.7} />
            </GlassCircle>

            <GlassPlayButton
              onClick={toggle}
              disabled={!hasAudio}
              aria-label={playing ? "Pause" : "Play"}
              className={cn("h-[80px] w-[80px]", !hasAudio && "cursor-not-allowed opacity-40")}
            >
              {playing ? (
                <Pause className="h-8 w-8 !fill-[#17293c] !text-[#17293c]" strokeWidth={0} />
              ) : (
                <Play className="ml-1 h-8 w-8 !fill-[#17293c] !text-[#17293c]" strokeWidth={0} />
              )}
            </GlassPlayButton>

            <GlassCircle
              onClick={() => skip(15)}
              aria-label="Forward 15 seconds"
              className="h-[52px] w-[52px]"
            >
              <FastForward className="h-[21px] w-[21px]" strokeWidth={1.7} />
            </GlassCircle>
          </div>

          {/* secondary controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setEndAction((a) => (a === "next" ? "repeat" : a === "repeat" ? "stop" : "next"))
                }
                className="cursor-pointer rounded-full border border-white/[0.10] bg-white/[0.05] px-3 py-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-white"
                title="What happens when the chapter ends"
              >
                end · {endAction}
              </button>
              <GlassCircle
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute voice" : "Mute voice"}
                className="h-10 w-10"
              >
                {muted ? (
                  <VolumeX className="h-4 w-4" strokeWidth={1.8} />
                ) : (
                  <Volume2 className="h-4 w-4" strokeWidth={1.8} />
                )}
              </GlassCircle>
              <button
                type="button"
                onClick={() => setBedOn((b) => !b)}
                aria-pressed={bedOn}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors",
                  bedOn
                    ? "bg-white/[0.13] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    : "text-white/40 hover:text-white/70"
                )}
              >
                Space bed
              </button>
            </div>

            <div className="flex items-center gap-2">
              <GlassCircle
                onClick={() => prev && onNavigate(prev.number)}
                aria-label="Previous chapter"
                className={cn("h-10 w-10", !prev && "cursor-not-allowed opacity-30")}
                disabled={!prev}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
              </GlassCircle>
              <GlassCircle
                onClick={() => next && onNavigate(next.number)}
                aria-label="Next chapter"
                className={cn("h-10 w-10", !next && "cursor-not-allowed opacity-30")}
                disabled={!next}
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
              </GlassCircle>
            </div>
          </div>
        </LiquidGlass>

        {/* script: follows the audio, highlight on the line being read */}
        <LiquidGlass
          material="clear"
          appearance="dark"
          refraction={16}
          bezel={22}
          blur={1}
          saturation={0.85}
          brightness={1.02}
          className="lg-rim animate-rise-late rounded-[26px] p-5 sm:p-6"
          aria-label="Chapter script"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/55">
              Script
            </h2>
            <span className="text-[10px] uppercase tracking-[0.18em] text-white/30">
              {chapter.cues.length} lines
            </span>
          </div>
          <ol className="m-0 flex max-h-[300px] list-none flex-col gap-1.5 overflow-y-auto p-0 pr-1">
            {chapter.cues.map((cue, i) => (
              <li
                key={i}
                data-active={i === activeCue ? "true" : undefined}
                className={cn(
                  "rounded-xl px-2.5 py-1.5 text-[12.5px] leading-relaxed transition-all duration-500",
                  i === activeCue
                    ? "bg-white/[0.09] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
                    : "text-white/30"
                )}
              >
                {cue.text}
              </li>
            ))}
          </ol>
        </LiquidGlass>
      </main>
    </div>
  );
}
