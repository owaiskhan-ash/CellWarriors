import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Moon, Timer, Rewind, FastForward, Play, Pause, CloudRain, Waves, Wind } from "lucide-react";
import {
  LiquidGlass,
  LiquidGlassButton,
} from "@/components/ui/apple-tahoe-liquid-glass-button";
import { cn } from "@/lib/utils";

/* ---------------------------------------------------------------- audio -- */

type AmbienceKey = "rain" | "waves" | "wind";

const TRACKS = [
  { id: "meadow", title: "Nature, Softly", sub: "voice-01 · midnight meadow", src: "/audio/meadow-sleep.wav" },
  { id: "ocean", title: "Ocean Breath", sub: "waves · loop", src: "/audio/amb-waves.wav" },
  { id: "rain", title: "Rain on Glass", sub: "rain · loop", src: "/audio/amb-rain.wav" },
  { id: "meadow2", title: "Slow Meadow", sub: "wind · loop", src: "/audio/amb-wind.wav" },
] as const;

const TIMER_STEPS = [0, 15, 30, 45, 60];

const fmt = (s: number) => {
  if (!isFinite(s) || s < 0) s = 0;
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export function StillPlayer() {
  const voiceRef = useRef<HTMLAudioElement | null>(null);
  const ambRef = useRef<Record<AmbienceKey, HTMLAudioElement | null>>({
    rain: null,
    waves: null,
    wind: null,
  });

  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [voiceVol, setVoiceVol] = useState(80);
  const [mix, setMix] = useState<Record<AmbienceKey, number>>({ rain: 0, waves: 0, wind: 0 });
  const [timerStep, setTimerStep] = useState(0);
  const [remaining, setRemaining] = useState(0);

  const trackMeta = TRACKS[track];
  const ambienceOn = Object.values(mix).filter((v) => v > 0).length;

  /* ---- main element ---- */
  useEffect(() => {
    const a = new Audio(trackMeta.src);
    a.preload = "metadata";
    a.volume = voiceVol / 100;
    voiceRef.current = a;

    const onMeta = () => setDuration(a.duration || 0);
    const onTime = () => setElapsed(a.currentTime || 0);
    const onEnd = () => {
      if (!a.loop) setPlaying(false);
    };
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("ended", onEnd);
    if (a.readyState >= 1) onMeta();

    return () => {
      a.pause();
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("ended", onEnd);
      voiceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track]);

  /* ---- ambience beds (loops) ---- */
  useEffect(() => {
    (Object.keys(mix) as AmbienceKey[]).forEach((key) => {
      const a = new Audio(`/audio/amb-${key}.wav`);
      a.loop = true;
      a.preload = "auto";
      a.volume = mix[key] * 0.0055;
      ambRef.current[key] = a;
    });
    return () => {
      (Object.keys(ambRef.current) as AmbienceKey[]).forEach((key) => {
        ambRef.current[key]?.pause();
        ambRef.current[key] = null;
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    (Object.keys(mix) as AmbienceKey[]).forEach((key) => {
      const a = ambRef.current[key];
      if (!a) return;
      a.volume = mix[key] * 0.0055;
      if (mix[key] > 0 && playing) a.play().catch(() => {});
      if (mix[key] === 0) a.pause();
    });
  }, [mix, playing]);

  useEffect(() => {
    if (voiceRef.current) voiceRef.current.volume = voiceVol / 100;
  }, [voiceVol]);

  const toggle = useCallback(() => {
    const a = voiceRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      (Object.keys(ambRef.current) as AmbienceKey[]).forEach((k) => ambRef.current[k]?.pause());
      setPlaying(false);
    } else {
      a.play().catch(() => {});
      (Object.keys(mix) as AmbienceKey[]).forEach((k) => {
        if (mix[k] > 0) ambRef.current[k]?.play().catch(() => {});
      });
      setPlaying(true);
    }
  }, [playing, mix]);

  const skip = (delta: number) => {
    const a = voiceRef.current;
    if (!a) return;
    a.currentTime = Math.max(0, Math.min(a.duration || 0, a.currentTime + delta));
  };

  /* ---- sleep timer ---- */
  const timerLabel = useMemo(() => {
    if (timerStep === 0) return "Sleep timer";
    if (remaining > 0) return `fading ${Math.ceil(remaining / 60)} min`;
    return `${TIMER_STEPS[timerStep]} min`;
  }, [timerStep, remaining]);

  const cycleTimer = () => {
    const next = (timerStep + 1) % TIMER_STEPS.length;
    setTimerStep(next);
    setRemaining(TIMER_STEPS[next] * 60);
  };

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [remaining > 0]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (remaining !== 0 || timerStep === 0) return;
    // gentle fade to silence
    const a = voiceRef.current;
    if (!a) return;
    const start = a.volume;
    let k = 0;
    const id = setInterval(() => {
      k += 1;
      a.volume = Math.max(0, start * (1 - k / 20));
      (Object.keys(ambRef.current) as AmbienceKey[]).forEach((key) => {
        const el = ambRef.current[key];
        if (el) el.volume = Math.max(0, mix[key] * 0.0055 * (1 - k / 20));
      });
      if (k >= 20) {
        clearInterval(id);
        a.pause();
        a.volume = 0.8; // leave the control ready to play again, not silent
        (Object.keys(ambRef.current) as AmbienceKey[]).forEach((key) => ambRef.current[key]?.pause());
        setPlaying(false);
        setTimerStep(0);
        setRemaining(0);
      }
    }, 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  const progress = duration ? Math.min(100, (elapsed / duration) * 100) : 0;

  /* ------------------------------------------------------------- render -- */
  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-[#08111c] text-[#eef4fb]">
      {/* backdrop: plain photography, glass refracts it */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(70%_45%_at_22%_16%,rgba(150,190,235,0.20),transparent_70%),linear-gradient(180deg,#08111c_0%,#0d1b2b_52%,#122436_100%)]" />
        <img
          src="/night.jpg"
          alt=""
          className="animate-drift absolute inset-0 h-full w-full object-cover object-[center_55%] opacity-95 saturate-[0.88]"
        />
        <div className="absolute inset-0 opacity-[0.10] mix-blend-soft-light [background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22/><rect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22/></filter></svg>')]" />
      </div>

      <main className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col gap-5 px-4 py-6 sm:px-8 sm:py-9">
        {/* top bar */}
        <header className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.26em] text-white drop-shadow-[0_1px_14px_rgba(0,0,0,0.5)]">
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff,#c9dcf0)] shadow-[0_0_16px_rgba(200,225,255,0.9)]" />
            still
          </span>

          <LiquidGlassButton
            size="sm"
            appearance="dark"
            refraction={7}
            bezel={10}
            blur={1}
            interactive
            onClick={cycleTimer}
            className="lg-rim gap-2 rounded-full px-4 py-2.5 text-[12px] font-medium tracking-wide text-white"
            aria-label="Sleep timer"
          >
            <Timer className="h-4 w-4 opacity-80" strokeWidth={1.7} />
            {timerLabel}
          </LiquidGlassButton>
        </header>

        {/* main player card */}
        <LiquidGlass
          material="clear"
          appearance="dark"
          refraction={26}
          bezel={28}
          blur={1}
          saturation={1.35}
          brightness={1.05}
          interactive
          className="lg-rim animate-rise rounded-[36px] p-6 sm:p-9"
          aria-label="Now playing"
        >
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/60">
                Now drifting
              </p>
              <h1 className="text-3xl font-light leading-tight tracking-tight text-white drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)] sm:text-4xl">
                {trackMeta.title}
              </h1>
              <p className="mt-2 text-[13px] text-white/60">{trackMeta.sub}</p>
            </div>
            <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] backdrop-blur-md">
              <Moon className="h-6 w-6 fill-[#f6f2e2] text-[#f6f2e2] opacity-95 drop-shadow-[0_0_12px_rgba(255,248,214,0.55)]" strokeWidth={0} />
            </div>
          </div>

          {/* hero time */}
          <div className="mt-4 flex items-baseline gap-2.5">
            <span className="text-[68px] font-extralight leading-none tracking-[-0.045em] text-white tabular-nums drop-shadow-[0_10px_46px_rgba(0,0,0,0.5)] sm:text-[94px]">
              {fmt(elapsed)}
            </span>
            <span className="text-base font-normal text-white/55 tabular-nums sm:text-xl">
              / {fmt(duration)}
            </span>
          </div>

          {/* seek */}
          <div className="mt-5">
            <div
              role="slider"
              tabIndex={0}
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(elapsed)}
              onClick={(e) => {
                const a = voiceRef.current;
                if (!a || !duration) return;
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                a.currentTime = pct * duration;
                setElapsed(a.currentTime);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") skip(-15);
                if (e.key === "ArrowRight") skip(15);
              }}
              className="relative h-1.5 w-full cursor-pointer overflow-visible rounded-full bg-white/[0.12] shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)] focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-white/45 to-white/90 shadow-[0_0_18px_rgba(210,230,255,0.55)]"
                style={{ width: `${progress}%` }}
              />
              <span
                className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/80 bg-[radial-gradient(circle_at_35%_30%,#fff,#dbe8f2_72%)] shadow-[0_4px_16px_rgba(0,0,0,0.5),0_0_0_6px_rgba(255,255,255,0.06)]"
                style={{ left: `${progress}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between text-[11px] tracking-[0.12em] text-white/35 tabular-nums">
              <span>{fmt(elapsed)}</span>
              <span>{fmt(duration)}</span>
            </div>
          </div>

          {/* controls */}
          <div className="mt-6 flex items-center justify-center gap-7 sm:gap-10">
            <LiquidGlassButton
              size="icon"
              appearance="dark"
              refraction={10}
              bezel={14}
              interactive
              onClick={() => skip(-15)}
              aria-label="Back 15 seconds"
              className="lg-rim h-[54px] w-[54px] rounded-full text-white"
            >
              <Rewind className="h-[22px] w-[22px]" strokeWidth={1.7} />
            </LiquidGlassButton>

            <LiquidGlassButton
              size="icon"
              appearance="light"
              material="regular"
              refraction={20}
              bezel={26}
              interactive
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="lg-rim h-[82px] w-[82px] rounded-full border border-white/55 bg-white/90 text-[#17293c] shadow-[0_26px_60px_-22px_rgba(0,0,0,0.9),0_0_40px_-8px_rgba(190,220,255,0.35)] hover:bg-white"
            >
              {playing ? (
                <Pause className="h-8 w-8 fill-current" strokeWidth={0} />
              ) : (
                <Play className="ml-1 h-8 w-8 fill-current" strokeWidth={0} />
              )}
            </LiquidGlassButton>

            <LiquidGlassButton
              size="icon"
              appearance="dark"
              refraction={10}
              bezel={14}
              interactive
              onClick={() => skip(15)}
              aria-label="Forward 15 seconds"
              className="lg-rim h-[54px] w-[54px] rounded-full text-white"
            >
              <FastForward className="h-[22px] w-[22px]" strokeWidth={1.7} />
            </LiquidGlassButton>
          </div>

          {/* ambient toggles */}
          <div className="mt-7 flex items-center justify-between gap-1 rounded-[20px] border border-white/[0.07] bg-white/[0.035] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.10)]">
            {(
              [
                { key: "rain", label: "Rain", Icon: CloudRain },
                { key: "waves", label: "Waves", Icon: Waves },
                { key: "wind", label: "Wind", Icon: Wind },
              ] as const
            ).map(({ key, label, Icon }) => {
              const on = mix[key] > 0;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    setMix((m) => ({ ...m, [key]: m[key] > 0 ? 0 : 45 }))
                  }
                  aria-pressed={on}
                  className={cn(
                    "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[15px] px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300",
                    on
                      ? "bg-white/[0.13] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                      : "text-white/55 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.7} />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
            <span
              className={cn(
                "flex flex-1 items-center justify-center rounded-[15px] px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300",
                playing ? "bg-white/90 text-[#1b2c3e] shadow-[0_10px_26px_-12px_rgba(0,0,0,0.8)]" : "text-white/55"
              )}
            >
              {playing ? "Voice" : "Idle"}
            </span>
          </div>
        </LiquidGlass>

        {/* secondary cards */}
        <div className="grid gap-4 md:grid-cols-2">
          <LiquidGlass
            material="clear"
            appearance="dark"
            refraction={18}
            bezel={22}
            blur={1}
            className="lg-rim animate-rise-late rounded-[26px] p-5 sm:p-6"
            aria-label="Ambient mix"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="m-0 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/60">
                Ambience
              </p>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.20)]">
                {ambienceOn === 0 ? "off" : ambienceOn === 1 ? "1 layer" : `${ambienceOn} layers`}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {(["rain", "waves", "wind"] as const).map((key) => (
                <label key={key} className="grid grid-cols-[56px_1fr] items-center gap-3 text-[12.5px] text-white/60">
                  <span className="capitalize">{key}</span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={mix[key]}
                    onChange={(e) => setMix((m) => ({ ...m, [key]: Number(e.target.value) }))}
                    className="lg-range"
                  />
                </label>
              ))}
              <label className="grid grid-cols-[56px_1fr] items-center gap-3 text-[12.5px] text-white/60">
                <span>Voice</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={voiceVol}
                  onChange={(e) => setVoiceVol(Number(e.target.value))}
                  className="lg-range"
                />
              </label>
            </div>
          </LiquidGlass>

          <LiquidGlass
            material="clear"
            appearance="dark"
            refraction={18}
            bezel={22}
            blur={1}
            className="lg-rim animate-rise-late rounded-[26px] p-5 sm:p-6"
            aria-label="Library"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="m-0 text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/60">
                Tonight
              </p>
              <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.20)]">
                {track + 1} of {TRACKS.length}
              </span>
            </div>

            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              {TRACKS.map((t, i) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setTrack(i);
                      setPlaying(false);
                      setElapsed(0);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition-all duration-200",
                      i === track
                        ? "bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                        : "hover:bg-white/[0.06]"
                    )}
                  >
                    <span
                      className="h-9 w-9 shrink-0 rounded-xl border border-white/[0.22] bg-cover bg-center shadow-[inset_0_1px_0_rgba(255,255,255,0.40),0_10px_20px_-12px_rgba(0,0,0,0.9)]"
                      style={{ backgroundImage: `url(/night.jpg)`, backgroundPosition: `${20 + i * 22}% 60%` }}
                    />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <b className="truncate text-[13px] font-medium tracking-[0.01em]">{t.title}</b>
                      <small className="text-[10.5px] tracking-[0.07em] text-white/35">{t.sub}</small>
                    </span>
                    {i === track && playing ? (
                      <span className="ml-auto flex h-3.5 items-end gap-[2.5px]">
                        <i className="eq-bar block h-[40%] w-[2.5px] rounded-sm bg-white/85" />
                        <i className="eq-bar block h-full w-[2.5px] rounded-sm bg-white/85 [animation-delay:0.2s]" />
                        <i className="eq-bar block h-[62%] w-[2.5px] rounded-sm bg-white/85 [animation-delay:0.4s]" />
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          </LiquidGlass>
        </div>

        <p className="mt-1 text-center text-[11px] uppercase tracking-[0.2em] text-white/40 drop-shadow-[0_1px_10px_rgba(0,0,0,0.6)]">
          Tap play. Breathe out. Let it fade.
        </p>
      </main>
    </div>
  );
}
