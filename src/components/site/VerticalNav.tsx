import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CLUB_JOIN_ID, isPassportLink } from "@/lib/clubPassport";

const COLLAPSE_KEY = "nav-collapsed";

export type NavSubItem = {
  label: string;
  to: string;
  hash?: string;
  search?: Record<string, string>;
};
export type NavItem = { label: string; to: string; sub?: NavSubItem[] };

export const DEFAULT_NAV: NavItem[] = [
  {
    label: "TRIPS ·",
    to: "/trips",
    sub: [
      { label: "Next Departures", to: "/trips/next-departures" },
      { label: "Destinations", to: "/destinations" },
      { label: "Make Your Own Trip", to: "/make-your-own-trip" },
    ],
  },
  {
    label: "CLUB ·",
    to: "/club",
    sub: [
      { label: "Architecture Trips CLUB", to: "/club" },
      { label: "Member Privileges", to: "/club", hash: "privileges" },
    ],
  },
  {
    label: "TRAVEL SERVICES ·",
    to: "/services",
    sub: [
      { label: "Group Trips", to: "/services", search: { service: "group-trips" } },
      { label: "Custom Itineraries", to: "/services", search: { service: "custom-itineraries" } },
      { label: "Corporate Journeys", to: "/services", search: { service: "corporate" } },
    ],
  },
  {
    label: "ABOUT US ·",
    to: "/about",
    sub: [
      { label: "Company / Agency", to: "/about", hash: "company" },
      { label: "Clients", to: "/about", hash: "clients" },
      { label: "Reviews", to: "/about", hash: "reviews" },
      { label: "Booking Conditions", to: "/about", hash: "conditions" },
      { label: "CSR", to: "/about", hash: "csr" },
    ],
  },
  {
    label: "CONTACT ·",
    to: "/contact",
    sub: [{ label: "Subscribe Newsletter", to: "/contact", hash: "newsletter" }],
  },
];

/**
 * Client 02/12 §1.3: there is no separate passport registration — the Passport
 * comes with the Architecture Trips Club membership. A menu entry (they come
 * from Admin → Content → Global Header) that points at a passport page or the
 * old WordPress passport form always opens the Club membership form instead.
 */
function toClubForm<T extends { to: string; hash?: string }>(entry: T): T {
  const target = entry.hash ? `${entry.to}#${entry.hash}` : entry.to;
  return isPassportLink(target) ? { ...entry, to: "/club", hash: CLUB_JOIN_ID } : entry;
}

export function guardPassportNav(items: NavItem[]): NavItem[] {
  return items.map((it) => ({
    ...toClubForm(it),
    sub: it.sub?.map((s) => toClubForm(s)),
  }));
}

export function VerticalNav({
  items: rawItems = DEFAULT_NAV,
  className = "",
  collapsible = true,
}: {
  items?: NavItem[];
  className?: string;
  collapsible?: boolean;
}) {
  const items = guardPassportNav(rawItems);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Always start expanded so server and first client render match; the
  // persisted preference is applied client-only, after hydration.
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (!collapsible) return;
    setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === "1");
  }, [collapsible]);

  function toggle() {
    setCollapsed((c) => {
      const next = !c;
      window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      return next;
    });
  }

  return (
    <nav
      aria-label="Primary"
      className={
        "hidden md:flex shrink-0 border-l border-[var(--ink)] self-start sticky top-0 h-[133.334vh] z-30 " +
        className
      }
    >
      {collapsible && (
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          aria-expanded={!collapsed}
          className="flex w-[40px] md:w-[48px] shrink-0 items-center justify-center border-r border-[var(--ink)] bg-[var(--paper)] hover:bg-[#FF5A4E]/10 transition-colors z-10 cursor-pointer group"
        >
          <ChevronRight
            className={
              "w-8 h-8 md:w-9 md:h-9 text-[var(--coral-ink)] stroke-[3.5] transition-transform duration-300 " +
              (collapsed ? "rotate-180" : "")
            }
          />
        </button>
      )}

      <div
        className={
          collapsible
            ? "flex shrink-0 transition-[max-width] duration-300 ease-out " +
              (collapsed ? "overflow-hidden" : "overflow-visible")
            : "flex shrink-0 overflow-visible"
        }
        style={collapsible ? { maxWidth: collapsed ? 0 : items.length * 80 + 40 } : undefined}
      >
        {items.map((it) => {
          const active = pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
          return (
            <div
              key={it.to}
              className="nav-item-col group relative flex w-[56px] md:w-[72px] shrink-0 flex-col items-center justify-start border-l border-[var(--ink)] first:border-l-0 bg-[var(--paper)] hover:bg-[oklch(0.97_0.008_235)] transition-colors px-1 pt-10 pb-6"
            >
              <Link
                to={it.to}
                className={
                  "relative flex items-center justify-center px-1 py-3 rounded-[14px] transition-colors outline-none group-hover:bg-[var(--paleblue)] group-focus-within:bg-[var(--paleblue)] " +
                  (active ? "bg-[var(--paleblue)]" : "")
                }
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                <span className="nav-item-label text-[18px] md:text-[22px] leading-none tracking-[-0.02em] uppercase font-extrabold whitespace-nowrap">
                  {it.label}
                </span>
              </Link>

              {it.sub && it.sub.length > 0 && (
                <div className="pointer-events-none absolute right-0 top-[290px] z-40 pr-2 flex flex-col items-end gap-2 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100 group-focus-within:opacity-100 group-hover:pointer-events-auto group-focus-within:pointer-events-auto">
                  {it.sub.map((s) => (
                    <Link
                      key={s.label}
                      to={s.to}
                      hash={s.hash}
                      search={s.search}
                      className="nav-sub-label w-max whitespace-nowrap rounded-xl bg-[var(--coral)] px-5 py-3 text-right text-[13px] md:text-sm font-extrabold uppercase leading-tight text-[var(--ink)] border border-[var(--ink)] shadow-[2px_2px_0_0_var(--ink)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--ink)]"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

export function MobileNav({ items: rawItems = DEFAULT_NAV }: { items?: NavItem[] }) {
  const items = guardPassportNav(rawItems);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    // SEO-15: 2×2 grid so every primary section is visible at 320–390 px
    // (the previous horizontal scroller cut the fourth item off-screen).
    // Every cell draws its own bottom line (the last row's line is the menu's
    // bottom edge), so a 3rd row is separated too. The language switcher
    // (client 25/11 #2.17) is the last cell: beside the last item when the
    // count is odd, a full-width row otherwise.
    <nav aria-label="Primary mobile" className="md:hidden grid grid-cols-2 bg-[var(--paper)]">
      {items.map((it) => {
        const active = pathname === it.to || (it.to !== "/" && pathname.startsWith(it.to));
        return (
          <Link
            key={it.to}
            to={it.to}
            className={
              "flex items-center justify-center px-3 py-3 text-[11px] tracking-[0.16em] uppercase text-center border-[var(--ink)] border-b [&:nth-child(odd)]:border-r " +
              (active ? "bg-[var(--paleblue)] font-semibold" : "")
            }
          >
            {it.label}
          </Link>
        );
      })}
      <LanguageSwitcher
        variant="mobile"
        className={"border-b border-[var(--ink)] " + (items.length % 2 === 0 ? "col-span-2" : "")}
      />
    </nav>
  );
}
