import { useRouter, useRouterState } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export interface BackButtonProps {
  className?: string;
  label?: string;
  fallbackTo?: string;
  variant?: "default" | "minimal" | "floating";
}

export function BackButton({
  className = "",
  label = "Back",
  fallbackTo = "/",
  variant = "default",
}: BackButtonProps) {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const handleBack = () => {
    // If there is history state in browser, go back; otherwise navigate to fallback route
    if (typeof window !== "undefined" && window.history.state?.idx > 0) {
      router.history.back();
    } else {
      // Smart fallback: if on detail page, default fallback to parent path if not specified
      let targetFallback = fallbackTo;
      if (fallbackTo === "/" && pathname.startsWith("/trips/")) {
        targetFallback = "/trips";
      } else if (fallbackTo === "/" && pathname.startsWith("/book/")) {
        targetFallback = "/trips";
      }
      router.navigate({ to: targetFallback });
    }
  };

  if (variant === "floating") {
    return (
      <button
        type="button"
        onClick={handleBack}
        aria-label="Go back to previous page"
        title="Go back"
        className={
          "absolute top-[4px] left-2 md:top-[6px] md:left-3 z-50 inline-flex items-center gap-2 md:gap-2.5 px-4 py-2 md:px-5 md:py-2.5 rounded-md bg-[var(--paper)] text-[var(--ink)] border border-[var(--ink)] shadow-[2px_2px_0_0_var(--ink)] hover:bg-[var(--coral)] hover:text-white hover:shadow-[3px_3px_0_0_var(--ink)] active:translate-x-[1px] active:translate-y-[1px] transition-all duration-150 cursor-pointer font-extrabold uppercase text-sm md:text-base tracking-wider group " +
          className
        }
      >
        <ArrowLeft className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[3] transition-transform duration-150 group-hover:-translate-x-0.5" />
        <span>{label}</span>
      </button>
    );
  }

  if (variant === "minimal") {
    return (
      <button
        type="button"
        onClick={handleBack}
        aria-label="Go back"
        className={
          "inline-flex items-center gap-2 text-sm md:text-base font-bold uppercase tracking-wider text-[var(--ink)] hover:text-[var(--coral)] transition-colors cursor-pointer group " +
          className
        }
      >
        <ArrowLeft className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[3] transition-transform duration-150 group-hover:-translate-x-1" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back to previous page"
      className={
        "inline-flex items-center gap-2 md:gap-2.5 px-4 py-2 md:px-5 md:py-2.5 text-sm md:text-base font-extrabold uppercase tracking-wider bg-[var(--paper)] text-[var(--ink)] border border-[var(--ink)] shadow-[2px_2px_0_0_var(--ink)] hover:bg-[var(--coral)] hover:text-white hover:shadow-[3px_3px_0_0_var(--ink)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0_0_var(--ink)] transition-all duration-150 cursor-pointer group rounded-md " +
        className
      }
    >
      <ArrowLeft className="w-[18px] h-[18px] md:w-5 md:h-5 stroke-[3] transition-transform duration-150 group-hover:-translate-x-1" />
      <span>{label}</span>
    </button>
  );
}
