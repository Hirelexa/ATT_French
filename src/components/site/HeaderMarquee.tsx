import { Link } from "@tanstack/react-router";

const MSG =
  "TRAVEL AGENCY EXPERT IN ARTCHITECTURAL TRIPS · CURATED BY ARCHITECTS · ARCHITECTURAL, URBANISM AND DESIGN FOCUS · TRAVEL : LIVE THE ARCHITECTURE";

export function HeaderMarquee({ variant = "ink" }: { variant?: "ink" | "coral" }) {
  const isCoral = variant === "coral";
  return (
    <div
      className={
        "relative overflow-hidden border-b border-[var(--ink)] " +
        (isCoral ? "bg-[var(--coral)] text-[var(--paper)]" : "bg-[var(--ink)] text-[var(--paper)]")
      }
    >
      <div className="flex items-center gap-6 py-2 text-[11px] tracking-[0.22em] uppercase">
        <Link to="/" className="shrink-0 px-4 font-bold">
          ARTCHITECTOURS
        </Link>
        <div className="flex-1 overflow-hidden">
          <div className="marquee-fast">
            <span>{MSG}</span>
            <span aria-hidden>{MSG}</span>
            <span aria-hidden>{MSG}</span>
          </div>
        </div>
      </div>
    </div>
  );
}