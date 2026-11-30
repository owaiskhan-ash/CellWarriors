import { useEffect, useRef, useState } from "react";
import {
  Check,
  Gauge,
  Headphones,
  Moon,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { usePlayer } from "@/components/space/PlayerProvider";
import { clearListened } from "@/lib/space/listened";
import { cn } from "@/lib/utils";

/**
 * Settings, as a sheet over the current screen.
 *
 * Everything here is a real control on the player, not a preference that does
 * nothing: end behaviour, narration speed, the sleep timer, the space bed and
 * the cleared history. Local only, no account, no server.
 */

const RATES = [0.85, 1, 1.15];
const SLEEPS = [
  { label: "Off", minutes: null },
  { label: "15 min", minutes: 15 },
  { label: "30 min", minutes: 30 },
  { label: "60 min", minutes: 60 },
];

function Row({
  icon,
  title,
  note,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-white/[0.07] py-4 last:border-b-0">
      <div className="flex items-center gap-3">
        <span className="text-white/60">{icon}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-medium text-white">{title}</p>
          {note && <p className="mt-0.5 text-[11px] leading-snug text-white/60">{note}</p>}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 pl-8">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200",
        active
          ? "bg-white text-[#0d1a29] shadow-[0_10px_24px_-14px_rgba(0,0,0,0.9)]"
          : "border border-white/[0.10] bg-white/[0.05] text-white/55 hover:bg-white/[0.09] hover:text-white/85"
      )}
    >
      {children}
    </button>
  );
}

/** Everything inside the sheet that a keyboard can land on. */
const FOCUSABLE =
  'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function Settings({ onClose }: { onClose: () => void }) {
  const {
    endAction,
    setEndAction,
    rate,
    setRate,
    sleepLeft,
    sleepMinutes,
    setSleepMinutes,
    bedOn,
    setBedOn,
  } = usePlayer();
  const [cleared, setCleared] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  // A modal that leaves focus on the page behind it is not modal to anyone
  // using a keyboard or a screen reader: Tab would walk into content that is
  // covered by this sheet while aria-modal claims it is out of reach. Move
  // focus in on open, keep it in while it is open, and hand it back on close.
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const returnTo = document.activeElement as HTMLElement | null;
    const first = sheet.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? sheet).focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(sheet.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === firstItem || active === sheet)) {
        e.preventDefault();
        lastItem.focus();
      } else if (!e.shiftKey && active === lastItem) {
        e.preventDefault();
        firstItem.focus();
      }
    };
    sheet.addEventListener("keydown", onKey);
    return () => {
      sheet.removeEventListener("keydown", onKey);
      // Hand focus back. The sheet is already detached by the time this runs,
      // so asking whether it still holds focus answers no every single time;
      // the only thing worth checking is that the opener is still on the page.
      if (returnTo?.isConnected) returnTo.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
    >
      <button
        type="button"
        aria-label="Close settings"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-[#02040a]/70 backdrop-blur-sm"
      />

      <div
        ref={sheetRef}
        tabIndex={-1}
        className="animate-rise relative m-0 w-full max-w-md overflow-hidden rounded-t-[28px] border border-white/[0.12] bg-[#0a0f18]/95 p-5 outline-none shadow-[0_40px_90px_-30px_rgba(0,0,0,1)] backdrop-blur-xl sm:m-4 sm:rounded-[28px] sm:p-6"
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.26em] text-white/55">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-white/50 transition-colors hover:bg-white/[0.07] hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" strokeWidth={1.8} />
          </button>
        </div>

        <Row
          icon={<Headphones className="h-4 w-4" strokeWidth={1.8} />}
          title="When a chapter ends"
          note="Next chapter keeps going. Repeat loops one. Stop is quiet."
        >
          {(["next", "repeat", "stop"] as const).map((v) => (
            <Chip key={v} active={endAction === v} onClick={() => setEndAction(v)}>
              {v}
            </Chip>
          ))}
        </Row>

        <Row
          icon={<Gauge className="h-4 w-4" strokeWidth={1.8} />}
          title="Narration speed"
          note="Slightly slower suits late listening."
        >
          {RATES.map((r) => (
            <Chip key={r} active={rate === r} onClick={() => setRate(r)}>
              {r === 1 ? "normal" : `${r}x`}
            </Chip>
          ))}
        </Row>

        <Row
          icon={<Moon className="h-4 w-4" strokeWidth={1.8} />}
          title="Sleep timer"
          note={
            sleepLeft !== null
              ? `Fading out in ${Math.max(1, Math.ceil(sleepLeft / 60))} min. Tap off to cancel.`
              : "Fades out over the last half minute, then stops."
          }
        >
          {SLEEPS.map((s) => (
            <Chip
              key={s.label}
              // the picked duration stays lit while it runs, and only one chip
              // can ever be lit
              active={sleepMinutes === s.minutes}
              onClick={() => setSleepMinutes(s.minutes)}
            >
              {s.label}
            </Chip>
          ))}
        </Row>

        <Row
          icon={<RefreshCw className="h-4 w-4" strokeWidth={1.8} />}
          title="Space bed"
          note="A low drone under the voice. Off leaves only the narration."
        >
          <Chip active={bedOn} onClick={() => setBedOn(true)}>
            on
          </Chip>
          <Chip active={!bedOn} onClick={() => setBedOn(false)}>
            off
          </Chip>
        </Row>

        <Row
          icon={<Trash2 className="h-4 w-4" strokeWidth={1.8} />}
          title="Reset history"
          note="Clears which chapters are marked heard and where you left off."
        >
          <Chip
            active={false}
            onClick={() => {
              // through the store, so the ticks disappear on the screens that
              // are still mounted behind this sheet
              clearListened();
              try {
                // resume keeps no in-memory copy: it is re-read on focus
                localStorage.removeItem("pause.position");
              } catch {
                /* storage blocked */
              }
              setCleared(true);
            }}
          >
            {cleared ? (
              <span className="inline-flex items-center gap-1">
                <Check className="h-3 w-3" strokeWidth={3} /> cleared
              </span>
            ) : (
              "clear"
            )}
          </Chip>
        </Row>

        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-white/45">
          The Pause · everything stays on this device
        </p>
      </div>
    </div>
  );
}
