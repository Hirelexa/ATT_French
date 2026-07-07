const DEFAULT_MSG =
  "TRAVEL AGENCY EXPERT IN ARTCHITECTURAL TRIPS · CURATED BY ARCHITECTS · ARCHITECTURAL, URBANISM AND DESING FOCUS · TRAVEL : LIVE THE ARCHITECTURE";

export function HeaderMarquee({
  variant = "paper",
  message = DEFAULT_MSG,
}: {
  variant?: "paper" | "coral";
  message?: string;
}) {
  const isCoral = variant === "coral";
  return (
    <div
      className={
        "relative overflow-hidden border-b border-[var(--ink)] " +
        (isCoral
          ? "bg-[var(--coral)] text-[var(--paper)]"
          : "bg-[var(--paper)] text-[var(--ink)]")
      }
    >
      <div className="marquee-fast py-3 text-[12px] md:text-[13px] tracking-[0.22em] uppercase font-bold">
        <span>{message} ·&nbsp;</span>
        <span aria-hidden>{message} ·&nbsp;</span>
        <span aria-hidden>{message} ·&nbsp;</span>
      </div>
    </div>
  );
}