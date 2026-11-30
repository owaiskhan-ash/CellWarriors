import { useEffect, useMemo, useRef } from "react";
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
import { SERIES_LIST } from "@/data/series";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { GlassCircle, GlassPlayButton } from "@/components/pause/GlassCircle";
import { Backdrop } from "@/components/space/Home";
import { usePlayer, usePlayerTime } from "@/components/space/PlayerProvider";
import { asset, cn } from "@/lib/utils";
import { spokenLength } from "@/lib/space/timings";
import type { Chapter } from "@/data/chapters";

const fmt = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

/* --------------------------------------------------------------------------
 * time leaves
 *
 * Everything that changes with the playhead lives in these two small
 * components, so a tick repaints a bar and a line, not the glass cards, the
 * still, and the drifting backdrop behind them.
 * ------------------------------------------------------------------------ */

function ProgressBar({
  seek,
  skip,
  accent,
}: {
  seek: (s: number) => void;
  skip: (d: number) => void;
  accent: string;
}) {
  const { elapsed, duration } = usePlayerTime();
  const progress = duration ? Math.min(100, (elapsed / duration) * 100) : 0;

  return (
    <div>
      <div
        role="slider"
        tabIndex={0}
        aria-label="Seek"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(elapsed)}
        onClick={(e) => {
          if (!duration) return;
          const r = e.currentTarget.getBoundingClientRect();
          const pct = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          seek(pct * duration);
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
  );
}

/** How long before a cue starts the scroll should begin. The scroll takes this
 * long too, so the incoming line is centred just as it is spoken, and the
 * movement is already underway, never a jump. */
const LEAD = 0.9;

function ScriptLines({
  cues,
  timings,
}: {
  cues: Chapter["cues"];
  timings?: Array<[number, number]>;
}) {
  const { elapsed, activeCue } = usePlayerTime();
  const listRef = useRef<HTMLOListElement | null>(null);
  const cueRefs = useRef<Array<HTMLLIElement | null>>([]);

  const leadCue = useMemo(() => {
    if (!timings?.length) return activeCue;
    for (let i = 0; i < timings.length; i++) {
      // switch to the next line LEAD seconds before it starts
      if (elapsed < timings[i][0] - LEAD) return Math.max(0, i - 1);
    }
    return timings.length - 1;
  }, [elapsed, timings, activeCue]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const el = cueRefs.current[Math.max(0, leadCue)];
    if (!el) return;

    const target = el.offsetTop - list.clientHeight / 2 + el.clientHeight / 2;
    // ease in-out: the browser animates scroll-behavior, this just chooses when
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      top: Math.max(0, target),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [leadCue]);

  return (
    <ol
      ref={listRef}
      className="script-scroll m-0 flex max-h-[320px] list-none flex-col gap-1.5 overflow-y-auto p-0 pr-1"
    >
      {cues.map((cue, i) => (
        <li
          key={i}
          ref={(el) => {
            cueRefs.current[i] = el;
          }}
          data-active={i === activeCue ? "true" : undefined}
          className={cn(
            "rounded-xl px-2.5 py-1.5 text-[12.5px] leading-relaxed transition-[background-color,color,opacity] duration-700 ease-out",
            i === activeCue
              ? "bg-white/[0.09] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
              : "text-white/30"
          )}
        >
          {cue.text}
        </li>
      ))}
    </ol>
  );
}

/**
 * A hairline progress arc around the play disc, so position is legible at a
 * glance without reading a bar. Drawn with an SVG stroke, which the compositor
 * can update without touching layout. It sits on the slow context, so it steps
 * with the playhead rather than at tick rate.
 */
function PlayRing({ children, accent }: { children: React.ReactNode; accent: string }) {
  const { elapsed, duration } = usePlayerTime();
  const r = 46;
  const c = 2 * Math.PI * r;
  const pct = duration > 0 ? Math.min(1, elapsed / duration) : 0;

  return (
    <span className="relative grid place-items-center">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="pointer-events-none absolute h-[100px] w-[100px] -rotate-90"
      >
        <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="2" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={accent}
          strokeOpacity="0.9"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      {children}
    </span>
  );
}

interface Props {
  seriesId: string;
  chapterNumber: number;
  onBack: () => void;
  onNavigate: (n: number) => void;
}

export function ChapterPlayer({ seriesId, chapterNumber, onBack, onNavigate }: Props) {
  const series = SERIES_LIST.find((s) => s.id === seriesId) ?? SERIES_LIST[0];
  const chapter =
    series.chapterList.find((c) => c.number === chapterNumber) ?? series.chapterList[0];
  const trackAudio = series.audio[series.audioId(chapter.number)];
  const hasAudio = Boolean(trackAudio);
  // the real running time of the audio, not a hand typed guess
  const length = spokenLength(trackAudio) || chapter.minutes;
  // each series carries its own light: amber for the star, sea for the ground,
  // sand for the cloud. Everything tinted here reads from that one colour.
  const accent = series.accent;

  // playback state is shared with the mini player and survives navigation
  const {
    playing,
    muted,
    bedOn,
    endAction,
    toggle,
    selectSeriesChapter,
    seek,
    skip,
    selectChapter,
    setMuted,
    setBedOn,
    setEndAction,
    play,
  } = usePlayer();

  // arriving on a chapter selects it, and moves the player to this series if
  // it was playing something else, without starting playback
  useEffect(() => {
    selectSeriesChapter(seriesId, chapterNumber);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seriesId, chapterNumber]);

  /* keyboard: space toggles, arrows skip */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const tag = el?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      // don't steal Space from a focused control, it would double-fire
      if (el?.closest("button, [role='slider'], a, [tabindex='0']")) return;
      if (e.code === "Space") {
        e.preventDefault();
        toggleRef.current();
      }
      if (e.code === "ArrowLeft") skipRef.current(-15);
      if (e.code === "ArrowRight") skipRef.current(15);
      if (e.code === "Escape") onBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  const toggleRef = useRef(toggle);
  const skipRef = useRef(skip);
  useEffect(() => {
    toggleRef.current = toggle;
    skipRef.current = skip;
  }, [toggle, skip]);

  const timings = series.audio[series.audioId(chapter.number)]?.cues;
  const prev = useMemo(
    () => series.chapterList.find((c) => c.number === chapter.number - 1),
    [series, chapter.number]
  );
  const next = useMemo(
    () => series.chapterList.find((c) => c.number === chapter.number + 1),
    [series, chapter.number]
  );

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#05080f] text-[#eef4fb]">
      <Backdrop image={series.backdrop} mobile={series.backdropMobile} />

      <main className="relative z-10 mx-auto flex min-h-dvh max-w-4xl flex-col gap-5 px-4 py-6 pb-28 sm:px-8 sm:py-9 sm:pb-32">
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            {series.title}
          </button>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
            Chapter {String(chapter.number).padStart(2, "0")} /{" "}
            {series.chapterList.length}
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
              <p
                className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.26em]"
                style={{ color: accent, opacity: 0.85 }}
              >
                {series.title} · Chapter {chapter.number}
              </p>
              <h1 className="text-[26px] font-light leading-tight tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)] sm:text-[34px]">
                {chapter.title}
              </h1>
              <p className="mt-2 text-[12px] text-white/45">
                {hasAudio ? `voiced · ${length}` : "script ready · voicing soon"}
              </p>
            </div>
            <img
              src={asset(series.cover)}
              alt=""
              className="h-14 w-14 shrink-0 rounded-2xl object-cover shadow-[0_18px_40px_-20px_rgba(0,0,0,0.95)] sm:h-16 sm:w-16"
            />
          </div>

          {/* the chapter, as the hero: the still carries the title now, so the
              page reads like an episode rather than a track */}
          <figure className="relative -mx-1 overflow-hidden rounded-[24px] border border-white/[0.08] shadow-[0_34px_70px_-38px_rgba(0,0,0,0.98)]">
            <img
              src={asset(series.still(chapter.number))}
              alt={`Chapter ${chapter.number}: ${chapter.title}`}
              className="aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
            />
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(3,6,12,0.10)_0%,rgba(3,6,12,0)_38%,rgba(3,6,12,0.72)_100%)]" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
              <span className="flex flex-col gap-1">
                <span
                  className="text-[9.5px] font-semibold uppercase tracking-[0.24em]"
                  style={{ color: accent, opacity: 0.85 }}
                >
                  {series.title} · {String(chapter.number).padStart(2, "0")}
                </span>
                <span className="text-[19px] font-light leading-tight tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)] sm:text-[23px]">
                  {chapter.title}
                </span>
              </span>
              <span className="pb-0.5 text-[9.5px] uppercase tracking-[0.18em] text-white/45">
                {length}
              </span>
            </figcaption>
          </figure>

          {/* progress */}
          <ProgressBar seek={seek} skip={skip} accent={accent} />

          {/* transport */}
          <div className="flex items-center justify-center gap-7 sm:gap-9">
            <GlassCircle
              onClick={() => skip(-15)}
              aria-label="Back 15 seconds"
              className="h-[52px] w-[52px]"
            >
              <Rewind className="h-[21px] w-[21px]" strokeWidth={1.7} />
            </GlassCircle>

            <PlayRing accent={accent}>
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
            </PlayRing>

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
                  setEndAction(endAction === "next" ? "repeat" : endAction === "repeat" ? "stop" : "next")
                }
                className="cursor-pointer rounded-full border border-white/[0.10] bg-white/[0.05] px-3 py-2 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/55 transition-colors hover:text-white"
                title="What happens when the chapter ends"
              >
                end · {endAction}
              </button>
              <GlassCircle
                onClick={() => setMuted(!muted)}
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
                onClick={() => setBedOn(!bedOn)}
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
                onClick={() => {
                  if (!prev) return;
                  onNavigate(prev.number);
                  selectChapter(prev.number, playing);
                }}
                aria-label="Previous chapter"
                className={cn("h-10 w-10", !prev && "cursor-not-allowed opacity-30")}
                disabled={!prev}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
              </GlassCircle>
              <GlassCircle
                onClick={() => {
                  if (!next) return;
                  onNavigate(next.number);
                  selectChapter(next.number, playing);
                }}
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
          <ScriptLines cues={chapter.cues} timings={timings} />
        </LiquidGlass>
      </main>
    </div>
  );
}
