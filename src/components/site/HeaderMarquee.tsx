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
        "relative overflow-hidden border-b border-[var(--ink)] h-[48px] md:h-[56px] flex items-center " +
        (isCoral
          ? "bg-[var(--coral)] text-[var(--paper)]"
          : "bg-[var(--paper)] text-[var(--ink)]")
      }
    >
      <div className="pl-3 md:pl-4 whitespace-nowrap uppercase font-extrabold text-[15px] md:text-[21px] leading-none tracking-[-0.02em]">
        {message} ·&nbsp;{message}
      </div>
    </div>
  );
}