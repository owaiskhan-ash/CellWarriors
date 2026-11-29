import { useEffect, useState } from "react";
import { Pause, Play, X, SkipForward } from "lucide-react";
import { CHAPTERS } from "@/data/chapters";
import { usePlayer } from "@/components/space/PlayerProvider";
import { cn } from "@/lib/utils";

/**
 * Sticky mini player. Appears whenever something is loaded or playing but the
 * user is not on that chapter's screen, so audio keeps going while browsing.
 */
export function MiniPlayer({
  visibleChapter,
  onOpen,
}: {
  /** chapter currently on screen, so the bar can hide itself */
  visibleChapter: number | null;
  onOpen: (n: number) => void;
}) {
  const [dismissed, setDismissed] = useState(false);

  // reappear when the user starts a different chapter
  useEffect(() => {
    setDismissed(false);
  }, [visibleChapter]);
  const {
    chapterNumber,
    playing,
    elapsed,
    duration,
    toggle,
    selectChapter,
  } = usePlayer();

  const chapter = CHAPTERS.find((c) => c.number === chapterNumber) ?? CHAPTERS[0];
  const hidden = visibleChapter === chapterNumber || dismissed;
  if (hidden) return null;

  const progress = duration ? Math.min(100, (elapsed / duration) * 100) : 0;
  const next = CHAPTERS.find((c) => c.number === chapterNumber + 1);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:px-5"
      role="region"
      aria-label="Mini player"
    >
      <div className="mx-auto max-w-3xl">
        <div
          className={cn(
            "flex items-center gap-3 rounded-[22px] border border-white/[0.12]",
            "bg-[#0b1420]/85 px-3 py-2.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)]",
            "backdrop-blur-xl"
          )}
        >
          <button
            type="button"
            onClick={() => onOpen(chapterNumber)}
            className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left"
            aria-label={`Open chapter ${chapter.number}: ${chapter.title}`}
          >
            <img
              src={`/space/ch${chapter.number}.jpg`}
              alt=""
              className="h-11 w-11 shrink-0 rounded-xl border border-white/[0.12] object-cover"
            />
            <span className="flex min-w-0 flex-col gap-0.5">
              <b className="truncate text-[12.5px] font-medium text-white">
                {chapter.title}
              </b>
              <small className="truncate text-[10px] uppercase tracking-[0.14em] text-white/40">
                Ch {String(chapter.number).padStart(2, "0")} · {playing ? "playing" : "paused"}
              </small>
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-1">
            {next && (
              <button
                type="button"
                onClick={() => selectChapter(next.number, true)}
                aria-label="Next chapter"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
              >
                <SkipForward className="h-4 w-4" strokeWidth={1.9} />
              </button>
            )}
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white text-[#17293c] transition-transform hover:scale-105 active:scale-95"
            >
              {playing ? (
                <Pause className="h-4 w-4 fill-current" strokeWidth={0} />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" strokeWidth={0} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Hide mini player"
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-white/35 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* hairline progress under the bar */}
        <div className="mx-3 mt-1 h-[2px] overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-white/70 transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
