import { SERIES_LIST, type SeriesMeta } from "@/data/series";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { useListened } from "@/lib/space/listened";
import { Lock, Play, Sparkles } from "lucide-react";
import { asset } from "@/lib/utils";

const TAGLINE = "Press play. The world can wait.";

// --------------------------------------------------------------------------
// series card, the pickable unit on the home screen
// --------------------------------------------------------------------------

function SeriesCard({
  series,
  progress,
  onOpen,
  delay,
}: {
  series: SeriesMeta;
  /** how many of its chapters have been heard */
  progress: number;
  onOpen: (id: string) => void;
  delay: string;
}) {
  // a locked series is still worth opening: its page lists what is coming
  const open = !series.locked;

  return (
    <LiquidGlass
      asChild
      material="clear"
      appearance="dark"
      refraction={22}
      bezel={26}
      blur={1}
      saturation={0.85}
      brightness={1.02}
      interactive={open}
      className={[
        "lg-rim group relative w-full overflow-hidden rounded-[26px] p-0 text-left",
        "transition-transform duration-300",
        open ? "hover:scale-[1.012] active:scale-[0.995]" : "",
        delay,
      ].join(" ")}
    >
      <button
        type="button"
        onClick={() => onOpen(series.id)}
        aria-label={
          open
            ? `Open ${series.title}`
            : `${series.title}, locked, ${series.coming}`
        }
        className="cursor-pointer"
      >
        <span className="relative block aspect-[4/5] w-full">
          <img
            src={asset(series.cover)}
            alt=""
            loading="lazy"
            className={[
              "absolute inset-0 h-full w-full object-cover",
              open ? "opacity-100" : "opacity-60 saturate-[0.5]",
              "transition-all duration-500",
            ].join(" ")}
          />

          {/* legibility wash, heavier on a locked card so it reads as behind glass */}
          <span
            className={[
              "absolute inset-0",
              open
                ? "bg-[linear-gradient(180deg,rgba(3,6,12,0.10)_0%,rgba(3,6,12,0.30)_45%,rgba(3,6,12,0.88)_100%)]"
                : "bg-[linear-gradient(180deg,rgba(3,6,12,0.50)_0%,rgba(3,6,12,0.60)_50%,rgba(3,6,12,0.93)_100%)]",
            ].join(" ")}
          />
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(85%_55%_at_25%_8%,rgba(255,255,255,0.14),transparent_62%)]" />

          {/* top line: series number, and the lock when it is closed */}
          <span className="absolute inset-x-0 top-0 flex items-start justify-between p-3.5 sm:p-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md">
              <Sparkles className="h-2.5 w-2.5" strokeWidth={2} />
              Series {series.ordinal}
            </span>
            {series.locked ? (
              <span
                title={series.coming}
                aria-label={series.coming}
                className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white/75 backdrop-blur-md"
              >
                <Lock className="h-3 w-3" strokeWidth={2.2} />
              </span>
            ) : (
              <span className="h-2 w-2" />
            )}
          </span>

          {/* bottom: title, subtitle, count */}
          <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-3.5 sm:p-4">
            <span className="text-[21px] font-light leading-none tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.7)] sm:text-2xl">
              {series.title}
            </span>
            <span className="text-[11px] leading-snug text-white/55">
              {series.subtitle}
            </span>
            <span className="mt-1.5 flex items-center gap-1.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/40">
              {open ? (
                <>
                  <Play className="h-2.5 w-2.5 fill-current" strokeWidth={0} />
                  {progress > 0
                    ? `${progress} of ${series.chapterList.length} heard`
                    : `${series.chapterList.length} chapters`}
                </>
              ) : (
                <>
                  <Lock className="h-2.5 w-2.5" strokeWidth={2.2} />
                  {series.coming}
                </>
              )}
            </span>
          </span>
        </span>
      </button>
    </LiquidGlass>
  );
}

// --------------------------------------------------------------------------
// home
// --------------------------------------------------------------------------

function SeriesCardWithCount(props: {
  series: SeriesMeta;
  onOpen: (id: string) => void;
  delay: string;
}) {
  const { count } = useListened(props.series.id);
  return <SeriesCard {...props} progress={count} />;
}

export function Home({ onOpenSeries }: { onOpenSeries: (id: string) => void }) {

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#05080f] text-[#eef4fb]">
      <Backdrop image="/space/sky.jpg" mobile="/space/sky-mobile.jpg" />

      <main className="relative z-10 mx-auto flex min-h-dvh max-w-5xl flex-col gap-7 px-4 py-7 pb-28 sm:px-8 sm:py-10 sm:pb-32">
        <header className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.26em] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.5)]">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#ffd9a8)] shadow-[0_0_16px_rgba(255,214,150,0.9)]" />
            The Pause
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55 backdrop-blur-md">
            {SERIES_LIST.length} series
          </span>
        </header>

        <section className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/55">
              Series
            </h2>
            <span className="text-[10.5px] uppercase tracking-[0.18em] text-white/30">
              Choose what to listen to
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {SERIES_LIST.map((series, i) => (
              <SeriesCardWithCount
                key={series.id}
                series={series}
                onOpen={onOpenSeries}
                delay={i === 0 ? "animate-rise" : "animate-rise-late"}
              />
            ))}
          </div>
        </section>

        <p className="mt-auto text-center text-[11px] uppercase tracking-[0.2em] text-white/30">
          {TAGLINE}
        </p>
      </main>
    </div>
  );
}

export function Backdrop({ image, mobile }: { image: string; mobile?: string }) {
  return (
    <div className="pointer-events-none fixed inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_70%_12%,rgba(120,150,220,0.18),transparent_70%),linear-gradient(180deg,#04060c_0%,#081120_55%,#120c14_100%)]" />
      <picture>
        {/* a phone is tall: the wide still is cropped hard, so it gets a
            portrait cut rendered for that shape instead */}
        {mobile && (
          <source
            media="(orientation: portrait) and (max-width: 820px)"
            srcSet={asset(mobile)}
          />
        )}
        <img
          src={asset(image)}
          alt=""
          className="animate-drift absolute inset-0 h-full w-full object-cover opacity-[0.55]"
        />
      </picture>
      {/* the backdrop is scenery, not the subject: keep it under the text */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,6,12,0.55)_0%,rgba(3,6,12,0.18)_22%,rgba(3,6,12,0.10)_60%,rgba(1,3,8,0.70)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_45%,transparent_30%,rgba(1,3,8,0.55)_100%)]" />
    </div>
  );
}
