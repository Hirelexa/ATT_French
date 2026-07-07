import { Link, useRouterState } from "@tanstack/react-router";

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

  return (
    <nav
      aria-label="Primary"
      className={"hidden md:flex shrink-0 " + className}
    >
      {items.map((it) => {
        const active =
          pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
        return (
          <Link
            key={it.to}
            to={it.to}
            className="group relative flex items-center justify-center border-l border-[var(--ink)] w-[52px] bg-[var(--paper)] hover:bg-[oklch(0.97_0.008_235)] transition-colors"
          >
            <span
              className={
                "relative flex items-center justify-center px-3 py-6 rounded-full transition-colors " +
                (active ? "bg-[var(--paleblue)]" : "")
              }
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              <span className="text-[11px] tracking-[0.28em] uppercase font-bold whitespace-nowrap">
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