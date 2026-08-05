import type { ReactNode } from "react";
import { HeaderMarquee } from "./HeaderMarquee";
import { VerticalNav, MobileNav, DEFAULT_NAV, type NavItem } from "./VerticalNav";
import { Footer } from "./Footer";

export function PageFrame({
  children,
  nav = DEFAULT_NAV,
  marquee = "paper",
  marqueeMessage,
  navCollapsible = true,
  navClassName,
}: {
  children: ReactNode;
  nav?: NavItem[];
  marquee?: "paper" | "coral";
  marqueeMessage?: string;
  navCollapsible?: boolean;
  navClassName?: string;
}) {
  return (
    <div className="min-h-screen bg-[oklch(0.96_0.004_90)] p-2 md:p-4 text-[var(--ink)]">
      <div className="border border-[var(--ink)] bg-[var(--paper)] flex flex-col min-h-[calc(100vh-1rem)] md:min-h-[calc(100vh-2rem)] pb-[96px] md:pb-[112px]">
        <HeaderMarquee variant={marquee} message={marqueeMessage} />
        <MobileNav items={nav} />
        <div className="flex-1 flex">
          <main className="flex-1 min-w-0 flex flex-col">{children}</main>
          <VerticalNav items={nav} collapsible={navCollapsible} className={navClassName ?? ""} />
        </div>
      </div>
      <Footer />
    </div>
  );
}