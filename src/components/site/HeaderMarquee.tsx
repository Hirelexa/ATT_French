const DEFAULT_MSG =
  "ARTCHITECTURAL TRIPS · CURATED BY ARCHITECTS · ARCHITECTURAL, URBANISM AND DESING FOCUS · TRAVEL : LIVE THE ARCHITECTURE · TRAVEL AGENCY EXPERT IN ARTCHITECTURAL TRIPS";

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
        "marquee-viewport relative overflow-hidden border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center " +
        (isCoral
          ? "bg-[var(--coral)] text-[var(--paper)]"
          : "bg-[var(--paper)] text-[var(--ink)]")
      }
    >
      <div className="marquee-track pl-3 md:pl-4 uppercase font-extrabold text-[15px] md:text-[21px] leading-none tracking-[-0.02em]">
        <span>{message} ·&nbsp;</span>
        <span aria-hidden>{message} ·&nbsp;</span>
      </div>
    </div>
  );
}