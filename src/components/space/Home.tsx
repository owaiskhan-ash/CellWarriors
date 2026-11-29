import { CHAPTERS, SERIES } from "@/data/chapters";
import { CHAPTER_AUDIO } from "@/lib/space/timings";
import { LiquidGlass } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { ArrowRight, Play, Sparkles } from "lucide-react";

const TAGLINE = "Press play. The world can wait.";

const chapterMinutes = (slugKey: string) => {
  const a = CHAPTER_AUDIO[slugKey];
  if (!a) return "soon";
  const m = Math.floor(a.duration / 60);
  const s = Math.round(a.duration % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

export function Home({ onOpen }: { onOpen: (number: number) => void }) {
  const hasAudio = Object.keys(CHAPTER_AUDIO).length;
  const progress = Math.round((hasAudio / CHAPTERS.length) * 100);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#05080f] text-[#eef4fb]">
      <Backdrop image="/space/sky.jpg" />

      <main className="relative z-10 mx-auto flex min-h-dvh max-w-5xl flex-col gap-6 px-4 py-7 pb-28 sm:px-8 sm:py-10 sm:pb-32">
        <header className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.26em] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.5)]">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#ffd9a8)] shadow-[0_0_16px_rgba(255,214,150,0.9)]" />
            The Pause
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55 backdrop-blur-md">
            Space · Series {hasAudio}/{CHAPTERS.length} voiced
          </span>
        </header>

        {/* series card */}
        <LiquidGlass
          material="clear"
          appearance="dark"
          refraction={28}
          bezel={30}
          blur={1}
          saturation={0.85}
          brightness={1.03}
          interactive
          className="lg-rim animate-rise rounded-[34px] p-6 sm:p-9"
          aria-label="Series one"
        >
          <div className="grid gap-7 sm:grid-cols-[minmax(0,1fr)_240px] sm:items-center">
            <div>
              <p className="mb-2 flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-[#ffcf9a]/80">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
                {SERIES.subtitle}
              </p>
              <h1 className="text-4xl font-light leading-none tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)] sm:text-6xl">
                {SERIES.title}
              </h1>
              <p className="mt-4 max-w-prose text-[13.5px] leading-relaxed text-white/60">
                Ten chapters on our star: how it was born out of a cloud of gas, how it makes
                its light, what its surface is doing, and what will become of it. Written to be
                listened to slowly, in the dark.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpen(1)}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[13px] font-semibold text-[#0d1a29] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Play className="h-4 w-4 fill-current" strokeWidth={0} />
                  Start chapter one
                </button>
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/35">
                  {CHAPTERS.length} chapters · {progress}% voiced
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[240px]">
              <img
                src={SERIES.cover}
                alt="The Sun"
                className="aspect-square w-full rounded-[26px] object-cover shadow-[0_30px_70px_-30px_rgba(0,0,0,0.95)]"
              />
              <span className="pointer-events-none absolute inset-0 rounded-[26px] bg-[radial-gradient(90%_60%_at_30%_10%,rgba(255,255,255,0.18),transparent_60%)]" />
            </div>
          </div>
        </LiquidGlass>

        {/* chapters */}
        <section className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between px-1">
            <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/55">
              Chapters
            </h2>
            <span className="text-[10.5px] uppercase tracking-[0.18em] text-white/30">
              Five minutes each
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
                          {voiced ? `voiced · ${chapterMinutes(`ch${ch.number}`)}` : "script ready · voicing soon"}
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
