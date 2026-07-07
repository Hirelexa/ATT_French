import type { ReactNode } from "react";
import { HeaderMarquee } from "./HeaderMarquee";
import { VerticalNav, MobileNav, DEFAULT_NAV, type NavItem } from "./VerticalNav";
import { Footer } from "./Footer";

export function PageFrame({
  children,
  nav = DEFAULT_NAV,
  marquee = "ink",
}: {
  children: ReactNode;
  nav?: NavItem[];
  marquee?: "ink" | "coral";
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--paper)] text-[var(--ink)]">
      <HeaderMarquee variant={marquee} />
      <MobileNav items={nav} />
      <div className="flex-1 flex">
        <main className="flex-1 min-w-0">{children}</main>
        <VerticalNav items={nav} />
      </div>
      <Footer />
    </div>
  );
}