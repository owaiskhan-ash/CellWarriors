import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * Lightweight glass button for small controls.
 *
 * The LiquidGlass engine renders a canvas pair + an SVG displacement filter per
 * surface, which is the right cost for a few big cards but wasteful for a
 * 54px circle. This keeps the same visual language (translucent fill, lit rim,
 * inner highlight, spring-ish press) at plain-CSS cost, so the app stays fast.
 */
export const GlassCircle = ({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    type="button"
    {...props}
    className={cn(
      "relative isolate inline-flex cursor-pointer items-center justify-center rounded-full",
      "border border-white/[0.14] bg-white/[0.055] text-white backdrop-blur-md",
      "shadow-[inset_0_1px_0_rgba(255,255,255,0.26),inset_0_-1px_0_rgba(255,255,255,0.06),0_14px_30px_-18px_rgba(0,0,0,0.85)]",
      "transition-[transform,background-color] duration-200 ease-out",
      "hover:bg-white/[0.11] active:scale-[0.96]",
      "focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none",
      className
    )}
  >
    {children}
  </button>
);

/** The one solid disc: moonlit fill, dark icon. */
export const GlassPlayButton = ({
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    type="button"
    {...props}
    className={cn(
      "relative inline-flex cursor-pointer items-center justify-center rounded-full",
      "border border-white/55 bg-[#f4f8fc] text-[#17293c]",
      "shadow-[0_26px_60px_-22px_rgba(0,0,0,0.9),0_0_40px_-8px_rgba(190,220,255,0.4),inset_0_2px_3px_rgba(255,255,255,1),inset_0_-8px_18px_rgba(160,190,215,0.28)]",
      "transition-transform duration-250 ease-out hover:scale-[1.02] active:scale-[0.97]",
      "focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none",
      className
    )}
  >
    {children}
  </button>
);
