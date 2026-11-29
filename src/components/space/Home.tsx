import { CHAPTERS } from "@/data/chapters";
import { SERIES_LIST, SUN_SERIES, type SeriesMeta } from "@/data/series";
import { CHAPTER_AUDIO } from "@/lib/space/timings";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { ArrowRight, Lock, Play, Sparkles } from "lucide-react";

const TAGLINE = "Press play. The world can wait.";

const chapterMinutes = (slugKey: string) => {
  const a = CHAPTER_AUDIO[slugKey];
  if (!a) return "soon";
  const m = Math.floor(a.duration / 60);
  const s = Math.round(a.duration % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

// --------------------------------------------------------------------------
// series card — the pickable unit on the home screen
// --------------------------------------------------------------------------

function SeriesCard({
  series,
  onOpen,
  delay,
}: {
  series: SeriesMeta;
  onOpen: (id: string) => void;
  delay: string;
}) {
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
        disabled={series.locked}
        onClick={() => open && onOpen(series.id)}
        aria-label={
          open ? `Open ${series.title}` : `${series.title} — ${series.coming}`
        }
        className={open ? "cursor-pointer" : "cursor-not-allowed"}
      >
        <span className="relative block aspect-[4/5] w-full">
          <img
            src={series.cover}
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
                  {series.chapters} chapters ready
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

export function Home({ onOpen }: { onOpen: (number: number) => void }) {
  const hasAudio = Object.keys(CHAPTER_AUDIO).length;
  const progress = Math.round((hasAudio / CHAPTERS.length) * 100);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#05080f] text-[#eef4fb]">
      <Backdrop image={SUN_SERIES.backdrop} />

      <main className="relative z-10 mx-auto flex min-h-dvh max-w-5xl flex-col gap-7 px-4 py-7 pb-28 sm:px-8 sm:py-10 sm:pb-32">
        <header className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.26em] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.5)]">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#ffd9a8)] shadow-[0_0_16px_rgba(255,214,150,0.9)]" />
            The Pause
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55 backdrop-blur-md">
            {SERIES_LIST.length} series · 1 open
          </span>
        </header>

        {/* ---- series selection ---- */}
        <section className="flex flex-col gap-3">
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
              <SeriesCard
                key={series.id}
                series={series}
                onOpen={() => {
                  if (!series.locked) onOpen(1);
                }}
                delay={i === 0 ? "animate-rise" : "animate-rise-late"}
              />
            ))}
          </div>
        </section>

        {/* ---- the open series ---- */}
        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap items-end justify-between gap-3 px-1">
            <div className="min-w-0">
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/55">
                {SUN_SERIES.title}
              </h2>
              <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-white/45">
                {SUN_SERIES.blurb}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpen(1)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-[12.5px] font-semibold text-[#0d1a29] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
              Start chapter one
            </button>
          </div>
        </section>

        {/* ---- chapters ---- */}
        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/55">
              Chapters
            </h2>
            <span className="text-[10.5px] uppercase tracking-[0.18em] text-white/30">
              {CHAPTERS.length} · {progress}% voiced
            </span>
          </div>

          <LiquidGlass
            material="clear"
            appearance="dark"
            refraction={18}
            bezel={24}
            blur={1}
            saturation={0.85}
            brightness={1.02}
            className="lg-rim animate-rise-late rounded-[28px] p-2.5 sm:p-3"
            aria-label="Chapter list"
          >
            <ol className="m-0 flex list-none flex-col p-0">
              {CHAPTERS.map((ch) => {
                const voiced = Boolean(CHAPTER_AUDIO[`ch${ch.number}`]);
                return (
                  <li key={ch.slug}>
                    <button
                      type="button"
                      onClick={() => onOpen(ch.number)}
                      className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl px-3 py-3 text-left transition-colors duration-200 hover:bg-white/[0.06]"
                    >
                      <img
                        src={`/space/ch${ch.number}.jpg`}
                        alt=""
                        loading="lazy"
                        className="h-12 w-[76px] shrink-0 rounded-xl border border-white/[0.10] object-cover shadow-[0_12px_24px_-14px_rgba(0,0,0,0.95)]"
                      />
                      <span className="w-6 shrink-0 text-center text-[12px] font-medium tabular-nums text-white/30">
                        {String(ch.number).padStart(2, "0")}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <b className="truncate text-[14px] font-medium tracking-[0.01em] text-white">
                          {ch.title}
                        </b>
                        <small className="text-[11px] uppercase tracking-[0.14em] text-white/35">
                          {voiced
                            ? `voiced · ${chapterMinutes(`ch${ch.number}`)}`
                            : "script ready · voicing soon"}
                        </small>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-white/25 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white/60" />
                    </button>
                  </li>
                );
              })}
            </ol>
          </LiquidGlass>
        </section>

        <p className="mt-auto text-center text-[11px] uppercase tracking-[0.2em] text-white/30">
          {TAGLINE}
        </p>
      </main>
    </div>
  );
}

export function Backdrop({ image }: { image: string }) {
  return (
    <div className="pointer-events-none fixed inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_70%_12%,rgba(120,150,220,0.18),transparent_70%),linear-gradient(180deg,#04060c_0%,#081120_55%,#120c14_100%)]" />
      <img
        src={image}
        alt=""
        className="animate-drift absolute inset-0 h-full w-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_45%,transparent_40%,rgba(1,3,8,0.55)_100%)]" />
    </div>
  );
}
