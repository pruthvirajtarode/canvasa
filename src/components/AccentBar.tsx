import type { AccentTone } from "@/data/site";

const ACCENT_BG: Record<AccentTone, string> = {
  blue: "bg-brand-blue",
  magenta: "bg-brand-magenta",
  yellow: "bg-brand-yellow",
  ink: "bg-ink",
};

export function AccentBar({ accent }: { accent: AccentTone }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-1 ${ACCENT_BG[accent]}`}
    />
  );
}
