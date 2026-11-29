import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface SubtitlesProps {
  /** the full chapter, one string per cue */
  cues: string[];
  /** index of the line currently being read, -1 when idle */
  active: number;
}

/**
 * Three-line roll-up subtitles.
 *
 * The previous cue sits at the top, the current one centres (brightest), the
 * next one hangs beneath — an upward roll as each line is spoken. Old lines
 * fade duller the further back they are; the live line is full white.
 */
export function Subtitles({ cues, active }: SubtitlesProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  // keep the active line centred as the script rolls
  useEffect(() => {
    const el = scrollerRef.current?.querySelector<HTMLElement>("[data-active='true']");
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [active]);

  if (active < 0) {
    return (
      <div className="flex min-h-[7.5rem] items-center justify-center px-2 text-center text-[13px] leading-relaxed text-white/35">
        Press play — the script will follow the voice.
      </div>
    );
  }

  const prev = active > 0 ? cues[active - 1] : "";
  const current = cues[active] ?? "";
  const next = cues[active + 1] ?? "";

  return (
    <div
      ref={scrollerRef}
      className="relative flex min-h-[7.5rem] flex-col justify-center gap-2 overflow-hidden px-2 sm:px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <Line text={prev} tone="past" />
      <Line text={current} tone="live" />
      <Line text={next} tone="next" />
    </div>
  );
}

function Line({ text, tone }: { text: string; tone: "past" | "live" | "next" }) {
  if (!text) return <p className="h-[1.4em]" aria-hidden="true" />;
  return (
    <p
      data-active={tone === "live" ? "true" : undefined}
      className={cn(
        "origin-center text-center text-[13px] leading-relaxed transition-all duration-500 ease-out sm:text-[14.5px]",
        tone === "past" && "scale-[0.96] text-white/25 blur-[0.3px]",
        tone === "live" && "scale-100 font-medium text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]",
        tone === "next" && "scale-[0.97] text-white/30"
      )}
    >
      {text}
    </p>
  );
}
