import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export type NavItem = { label: string; to: string };

export const DEFAULT_NAV: NavItem[] = [
  { label: "TRIPS", to: "/trips" },
  { label: "TRAVEL SERVICES", to: "/services" },
  { label: "ABOUT US", to: "/about" },
  { label: "CONTACT", to: "/contact" },
];

export function VerticalNav({
  items = DEFAULT_NAV,
  className = "",
}: {
  items?: NavItem[];
  className?: string;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [visibleTarget, setVisibleTarget] = useState<string | null>(null);

  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-nav-target]")
    );
    if (nodes.length === 0) {
      setVisibleTarget(null);
      return;
    }
    const ratios = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const t = (e.target as HTMLElement).dataset.navTarget!;
          ratios.set(t, e.intersectionRatio);
        }
        let best: string | null = null;
        let max = 0;
        for (const [t, r] of ratios) {
          if (r > max) {
            max = r;
            best = t;
          }
        }
        setVisibleTarget(max > 0 ? best : null);
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [pathname]);

  return (
    <nav
      aria-label="Primary"
      className={"hidden md:grid grid-cols-4 shrink-0 w-[17vw] min-w-[220px] max-w-[320px] border-l border-[var(--ink)] self-start sticky top-0 h-screen " + className}
    >
      {items.map((it) => {
        const routeActive =
          pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
        const active = visibleTarget ? visibleTarget === it.to : routeActive;
        return (
          <Link
            key={it.to}
            to={it.to}
            className="group relative flex items-start justify-center border-l border-[var(--ink)] first:border-l-0 bg-[var(--paper)] hover:bg-[oklch(0.97_0.008_235)] transition-colors pt-6 pb-6"
          >
            <span
              className={
                "relative flex items-center justify-center px-2 py-4 rounded-[14px] transition-colors " +
                (active ? "bg-[var(--paleblue)]" : "")
              }
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              <span className="text-[22px] md:text-[28px] leading-none tracking-[-0.02em] uppercase font-extrabold whitespace-nowrap">
                · {it.label} ·
              </span>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNav({ items = DEFAULT_NAV }: { items?: NavItem[] }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav
      aria-label="Primary mobile"
      className="md:hidden flex overflow-x-auto border-b border-[var(--ink)] bg-[var(--paper)]"
    >
      {items.map((it) => {
        const active = pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
        return (
          <Link
            key={it.to}
            to={it.to}
            className={
              "shrink-0 px-4 py-3 text-[11px] tracking-[0.2em] uppercase border-r border-[var(--ink)] " +
              (active ? "bg-[var(--paleblue)] font-semibold" : "")
            }
          >
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}