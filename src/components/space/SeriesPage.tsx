import type { SeriesMeta } from "@/data/series";
import { useState } from "react";
import { useListened } from "@/lib/space/listened";
import { useOffline } from "@/lib/space/offline";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { Backdrop } from "@/components/space/Home";
import { ArrowLeft, ArrowRight, Check, Download, Loader2, Lock, Play, Trash2 } from "lucide-react";
import { asset, cn } from "@/lib/utils";
import { clockLength } from "@/lib/space/format";

// one formatter for the whole app, so the list and the player can never
// disagree about how long a chapter is
const runtime = (a?: { duration: number }) => clockLength(a) || "soon";

/**
 * One series. The chapter list lives here rather than on the home screen, so
 * home stays a chooser and each series can grow its own shape later.
 */
/** A chapter's download button: idle, saving, or saved. */
function DownloadToggle({
  seriesId,
  chapter,
  disabled,
}: {
  seriesId: string;
  chapter: number;
  disabled: boolean;
}) {
  const { supported, has, save, remove } = useOffline();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  if (!supported || disabled) return <span className="h-8 w-8 shrink-0" />;

  const saved = has(seriesId, chapter);
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={saved ? "Remove download" : "Download chapter"}
      title={saved ? "Saved on this device" : "Keep on this device"}
      onClick={async (e) => {
        e.stopPropagation();
        if (busy) return;
        setBusy(true);
        setFailed(false);
        // a save can fail: storage full, a dropped network or a private window.
        // Say so rather than leaving the icon looking like an untouched offer.
        if (saved) {
          await remove(seriesId, chapter);
          setFailed(false);
        } else {
          setFailed(!(await save(seriesId, chapter)));
        }
        setBusy(false);
      }}
      onKeyDown={(e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.stopPropagation();
        e.preventDefault();
        (e.currentTarget as HTMLElement).click();
      }}
      className={cn(
        "grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-200",
        failed && "ring-1 ring-[#e08a63]/70",
        saved
          ? "text-[#ffcf9a]/85 hover:bg-white/[0.08] hover:text-white"
          : "text-white/45 hover:bg-white/[0.08] hover:text-white/80"
      )}
    >
      {busy ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={2} />
      ) : saved ? (
        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.9} />
      ) : (
        <Download className="h-3.5 w-3.5" strokeWidth={1.9} />
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {failed ? "That download did not finish" : ""}
      </span>
    </span>
  );
}

export function SeriesPage({
  series,
  onBack,
  onOpenChapter,
}: {
  series: SeriesMeta;
  onBack: () => void;
  onOpenChapter: (n: number) => void;
}) {
  const chapters = series.chapterList;
  const first = chapters[0]?.number ?? 1;
  const { isListened, count: heard } = useListened(series.id);
  const offline = useOffline();
  // a series waiting to be voiced is readable, but nothing starts playback
  const closed = Boolean(series.locked);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#05080f] text-[#eef4fb]">
      <Backdrop image={series.backdrop} mobile={series.backdropMobile} />

      <main id="pause-main" tabIndex={-1} className="outline-none relative z-10 mx-auto flex min-h-dvh max-w-3xl flex-col gap-5 px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-28 sm:px-8 sm:pt-9 sm:pb-32">
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            Series
          </button>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            {offline.count > 0
              ? `${offline.count} saved offline`
              : `${heard} of ${chapters.length} heard`}
          </span>
        </header>

        {/* series head */}
        <section className="flex items-center gap-4 sm:gap-6">
          <img
            src={asset(series.cover)}
            alt=""
            className="h-24 w-24 shrink-0 rounded-[20px] object-cover shadow-[0_24px_50px_-24px_rgba(0,0,0,0.95)] sm:h-32 sm:w-32"
          />
          <div className="min-w-0">
            <p className="mb-1 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#ffcf9a]/80">
              Series {series.ordinal}
            </p>
            <h1 className="text-3xl font-light leading-none tracking-tight text-white sm:text-4xl">
              {series.title}
            </h1>
            <p className="mt-2 max-w-prose text-[12px] leading-relaxed text-white/50 sm:text-[13px]">
              {series.blurb}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          {closed ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.06] px-5 py-2.5 text-[12.5px] font-semibold text-white/70">
              <Lock className="h-3.5 w-3.5" strokeWidth={2} />
              Locked
            </span>
          ) : (
            <button
              type="button"
              onClick={() => onOpenChapter(first)}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#0d1a29] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
              {heard > 0 ? "Keep listening" : "Start chapter one"}
            </button>
          )}
          {closed && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
              <Lock className="h-3 w-3" strokeWidth={2.2} />
              {series.coming}
            </span>
          )}
        </div>

        {/* chapters */}
        <LiquidGlass
          material="clear"
          className="lg-rim animate-rise rounded-[28px] p-2.5 sm:p-3"
          aria-label="Chapter list"
        >
          <ol className="m-0 flex list-none flex-col p-0">
            {chapters.map((ch) => {
              const track = series.audio[series.audioId(ch.number)];
              const voiced = Boolean(track);
              const done = isListened(ch.number);
              return (
                <li key={ch.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      if (!closed) onOpenChapter(ch.number);
                    }}
                    disabled={closed}
                    aria-disabled={closed || undefined}
                    className={cn(
                      "group flex w-full items-center gap-4 rounded-2xl px-3 py-3 text-left transition-colors duration-200",
                      closed
                        ? "cursor-not-allowed opacity-70"
                        : "cursor-pointer hover:bg-white/[0.06]"
                    )}
                  >
                    <span className="relative shrink-0">
                      <img
                        src={asset(series.still(ch.number))}
                        alt=""
                        loading="lazy"
                        className={cn(
                          "h-12 w-[76px] rounded-xl border border-white/[0.10] object-cover shadow-[0_12px_24px_-14px_rgba(0,0,0,0.95)] transition-opacity",
                          done && "opacity-70"
                        )}
                      />
                      {done && (
                        <span
                          aria-hidden
                          className="absolute -right-1 -bottom-1 grid h-4 w-4 place-items-center rounded-full bg-[#ffb070] text-[#20120a] shadow-[0_4px_10px_rgba(0,0,0,0.6)]"
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={3.2} />
                        </span>
                      )}
                    </span>

                    <span className="w-6 shrink-0 text-center text-[12px] font-medium tabular-nums text-white/45">
                      {String(ch.number).padStart(2, "0")}
                    </span>

                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="flex items-center gap-2">
                        <b className="truncate text-[14px] font-medium tracking-[0.01em] text-white">
                          {ch.title}
                        </b>
                        {done && (
                          <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#ffc79a]/80">
                            Listened
                          </span>
                        )}
                      </span>
                      <small className="text-[11px] uppercase tracking-[0.14em] text-white/50">
                        {voiced
                          ? `voiced · ${runtime(track)}`
                          : "script ready · voicing soon"}
                      </small>
                    </span>

                    <DownloadToggle
                      seriesId={series.id}
                      chapter={ch.number}
                      disabled={closed || !voiced}
                    />
                    {closed ? (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-white/20" strokeWidth={2} />
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white/70" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </LiquidGlass>
      </main>
    </div>
  );
}
