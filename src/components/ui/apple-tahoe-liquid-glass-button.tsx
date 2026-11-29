import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Ordinary glass.
 *
 * This started as a full Liquid Glass engine: a canvas pair, a generated SVG
 * displacement filter and a measurement loop behind every surface. On a phone
 * it was the most expensive thing in the app, so it is gone. What is left is
 * plain CSS: a translucent fill, a real backdrop blur, one lit hairline on the
 * top edge and a soft outer shadow. Everything is compositor friendly, nothing
 * runs per frame, and it still reads as glass over the drifting backdrop.
 */

export type LiquidGlassMode = "auto" | "refract" | "frost";
export type GlassMaterial = "clear" | "regular";
export type GlassAppearance = "light" | "dark";
export type GlassMotion = "full" | "reduced" | "none";
export type GlassEngine = "chromium" | "webkit" | "gecko";

export interface LiquidGlassOptions {
  material?: GlassMaterial;
  appearance?: GlassAppearance;
  /** accepted for source compatibility, no longer used */
  refraction?: number;
  bezel?: number;
  blur?: number;
  saturation?: number;
  brightness?: number;
  dispersion?: number;
  fallbackBlur?: number;
  mode?: LiquidGlassMode;
  interactive?: boolean;
  motion?: GlassMotion;
  fluid?: boolean;
  tint?: string;
}

export const detectEngine = (): GlassEngine =>
  typeof navigator !== "undefined" && /Firefox/i.test(navigator.userAgent)
    ? "gecko"
    : "chromium";

const COMPONENT_THEME = {
  "--lg-shadow": "0 2px 8px rgb(0 0 0 / 0.1), 0 8px 24px -6px rgb(0 0 0 / 0.16)",
} as React.CSSProperties;

const glassVariants = cva("relative isolate rounded-3xl", {
  variants: { material: { clear: "", regular: "" } },
  defaultVariants: { material: "clear" },
});

const glassButtonVariants = cva(
  [
    "relative isolate inline-flex cursor-pointer select-none items-center justify-center gap-2",
    "rounded-full border-0 bg-transparent outline-none text-foreground",
    "focus-visible:ring-2 focus-visible:ring-white/70",
  ].join(" "),
  {
    variants: {
      material: { clear: "", regular: "" },
      size: {
        default: "px-12 py-5 text-sm font-semibold tracking-wide",
        sm: "px-6 py-2.5 text-xs font-semibold tracking-wide",
        lg: "px-14 py-6 text-base font-semibold tracking-wide",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { material: "clear", size: "default" },
  }
);

/* The glass itself. Two densities, so a card over a dark backdrop and a small
 * chip over a busy photo stay readable at the same blur radius. */
const FILL: Record<GlassMaterial, string> = {
  clear: "border border-white/[0.12] bg-white/[0.045] backdrop-blur-md",
  regular: "border border-white/[0.10] bg-white/[0.075] backdrop-blur-lg",
};

/** White light catches only the top edge, which is what makes it read as a
 * solid pane of glass rather than a translucent rectangle. */
const EDGE = "shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]";

function GlassLayer({
  material,
  tint,
  interactive,
}: {
  material: GlassMaterial;
  tint?: string;
  interactive?: boolean;
}) {
  return (
    <>
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 rounded-[inherit]",
          FILL[material],
          EDGE,
          interactive && "transition-colors duration-300 hover:bg-white/[0.08]"
        )}
        style={tint ? { backgroundColor: tint, opacity: 0.35 } : undefined}
      />
      {/* a single soft sheen, painted once, not sampled from the backdrop */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] bg-[linear-gradient(160deg,rgba(255,255,255,0.10)_0%,rgba(255,255,255,0.02)_38%,rgba(255,255,255,0)_62%)]"
      />
    </>
  );
}

function renderSurface(
  asChild: boolean | undefined,
  tag: "div" | "button",
  props: Record<string, unknown>,
  layers: React.ReactNode,
  children: React.ReactNode
) {
  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ children?: React.ReactNode; className?: string; style?: React.CSSProperties; ref?: React.Ref<unknown> }>;
    const meta = child.type as { __slotable?: boolean };
    if (meta && meta.__slotable === false) {
      return React.cloneElement(child, { className: props.className as string, style: props.style as React.CSSProperties }, layers, child.props.children);
    }
    return React.cloneElement(
      child,
      {
        className: cn(props.className as string, child.props.className),
        style: { ...(props.style as React.CSSProperties), ...child.props.style },
        ref: mergeRefs(props.ref as React.Ref<unknown>, child.props.ref as React.Ref<unknown>),
      },
      layers,
      child.props.children
    );
  }
  return React.createElement(tag, props, layers, children);
}

function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined | null>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") ref(node);
      else (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

export interface LiquidGlassProps
  extends React.HTMLAttributes<HTMLDivElement>,
    LiquidGlassOptions,
    Omit<VariantProps<typeof glassVariants>, "material"> {
  asChild?: boolean;
}

export interface LiquidGlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    LiquidGlassOptions,
    Omit<VariantProps<typeof glassButtonVariants>, "material"> {
  asChild?: boolean;
}

/** Any surface: cards, panels, sheets, toolbars. */
export const LiquidGlass = React.forwardRef<HTMLDivElement, LiquidGlassProps>(
  (
    { material = "clear", tint, interactive, asChild, className, style, children, ...props },
    ref
  ) => {
    const { "data-liquid-glass": _drop, ...rest } = props as Record<string, unknown>;
    return renderSurface(
      asChild,
      "div",
      {
        ...rest,
        ref,
        "data-liquid-glass": "css",
        className: cn(glassVariants({ material }), "text-foreground", className),
        style: { ...COMPONENT_THEME, ...style } as React.CSSProperties,
      },
      <GlassLayer material={material} tint={tint} interactive={interactive} />,
      children
    );
  }
);
LiquidGlass.displayName = "LiquidGlass";

export const LiquidGlassButton = React.forwardRef<HTMLButtonElement, LiquidGlassButtonProps>(
  (
    { material = "clear", size, tint, interactive, asChild, className, style, children, ...props },
    ref
  ) => {
    return renderSurface(
      asChild,
      "button",
      {
        ...props,
        ref,
        "data-liquid-glass": "css",
        className: cn(glassButtonVariants({ material, size }), className),
        style: { ...COMPONENT_THEME, ...style } as React.CSSProperties,
      },
      <GlassLayer material={material} tint={tint} interactive={interactive} />,
      children
    );
  }
);
LiquidGlassButton.displayName = "LiquidGlassButton";

export interface LiquidGlassViewportProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

export const LiquidGlassViewport = React.forwardRef<HTMLDivElement, LiquidGlassViewportProps>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("relative", className)} {...props}>
      {children}
    </div>
  )
);
LiquidGlassViewport.displayName = "LiquidGlassViewport";

export { glassVariants, glassButtonVariants };
