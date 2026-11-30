import { memo, useEffect, useState } from "react";
import { Pause, Play, SkipForward, X } from "lucide-react";
import { SERIES_LIST } from "@/data/series";
import { usePlayer, usePlayerTime } from "@/components/space/PlayerProvider";
import { asset, cn } from "@/lib/utils";

/**
 * The progress hairline, on its own so a tick repaints two pixels instead of
 * the whole bar and its blurred backdrop.
 */
const ProgressLine = memo(function ProgressLine() {
  const { elapsed, duration } = usePlayerTime();
  const pct = duration ? Math.min(100, (elapsed / duration) * 100) : 0;
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.08]"
    >
      <span
        className="block h-full rounded-full bg-[linear-gradient(90deg,rgba(255,214,168,0.85),rgba(255,255,255,0.95))] transition-[width] duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </span>
  );
});

/**
 * Floating mini player. Appears whenever something is loaded but the user is
 * not on that chapter's screen, so the audio keeps going while browsing.
 *
 * Deliberately a plain glass capsule rather than a LiquidGlass surface: this
 * sits over a moving backdrop at the edge of the screen, where a second
 * backdrop filter is pure cost for no visible gain. One blur, one thin rim.
 */
export function MiniPlayer({
  visibleChapter,
  onOpen,
}: {
  /** the screen currently showing a chapter, so the bar can hide itself */
  visibleChapter: { seriesId: string; chapter: number } | null;
  onOpen: (seriesId: string, n: number) => void;
}) {
  const [dismissed, setDismissed] = useState(false);

  // reappear when the user starts a different chapter
  useEffect(() => {
    setDismissed(false);
  }, [visibleChapter?.seriesId, visibleChapter?.chapter]);

  const { seriesId, chapterNumber, playing, toggle, selectSeriesChapter } =
    usePlayer();

  const series = SERIES_LIST.find((x) => x.id === seriesId) ?? SERIES_LIST[0];
  const chapter =
    series.chapterList.find((c) => c.number === chapterNumber) ?? series.chapterList[0];
  const onThisChapter =
    visibleChapter?.seriesId === seriesId &&
    visibleChapter?.chapter === chapterNumber;
  if (onThisChapter || dismissed) return null;

  const next = series.chapterList.find((c) => c.number === chapterNumber + 1);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(14px,env(safe-area-inset-bottom))] sm:px-5"
      role="region"
      aria-label="Mini player"
    >
      <div className="animate-rise mx-auto max-w-2xl">
        <div
          className={cn(
            "group relative overflow-hidden rounded-full",
            // transparent glass: a faint white tint, not a dark slab
            "border border-white/[0.16] bg-white/[0.06]",
            "shadow-[0_18px_50px_-22px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)]",
            "backdrop-blur-2xl backdrop-saturate-[1.4]"
          )}
        >
          {/* progress lives inside the capsule, pinned to its bottom edge */}
          <ProgressLine />

          <div className="flex items-center gap-2.5 p-1.5 pl-1.5">
            <button
              type="button"
              onClick={() => onOpen(seriesId, chapterNumber)}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-full text-left focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
              aria-label={`Open chapter ${chapter.number}: ${chapter.title}`}
            >
              <img
                src={asset(series.still(chapter.number))}
                alt=""
                className="h-10 w-10 shrink-0 rounded-full border border-white/[0.18] object-cover"
              />
              <span className="flex min-w-0 flex-col gap-[3px] pr-1">
                <b className="truncate text-[12px] font-medium leading-none text-white/95">
                  {chapter.title}
                </b>
                <small className="truncate text-[9px] font-medium uppercase leading-none tracking-[0.16em] text-white/45">
                  Ch {String(chapter.number).padStart(2, "0")}
                  <span className="px-1.5 text-white/25">·</span>
                  {playing ? "playing" : "paused"}
                </small>
              </span>
            </button>

            <div className="flex shrink-0 items-center gap-0.5 pr-0.5">
              {next && (
                <button
                  type="button"
                  onClick={() => selectSeriesChapter(seriesId, next.number, true)}
                  aria-label="Next chapter"
                  className="hidden h-8 w-8 cursor-pointer place-items-center rounded-full text-white/55 transition-colors hover:bg-white/[0.12] hover:text-white sm:grid"
                >
                  <SkipForward className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              )}

              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? "Pause" : "Play"}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white/[0.92] text-[#17293c] transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                ) : (
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={0} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Hide mini player"
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-white/35 transition-colors hover:bg-white/[0.12] hover:text-white/80"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
