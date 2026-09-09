import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { HeaderMarquee } from "./HeaderMarquee";
import { VerticalNav, MobileNav, DEFAULT_NAV, type NavItem } from "./VerticalNav";
import { Footer } from "./Footer";
import { BackButton } from "./BackButton";
import { ScrollToTopButton } from "./ScrollToTopButton";

export function PageFrame({
  children,
  nav = DEFAULT_NAV,
  marquee = "paper",
  marqueeMessage,
  navCollapsible = true,
  navClassName,
  showBackButton,
  backButtonFallback = "/",
}: {
  children: ReactNode;
  nav?: NavItem[];
  marquee?: "paper" | "coral";
  marqueeMessage?: string;
  navCollapsible?: boolean;
  navClassName?: string;
  showBackButton?: boolean;
  backButtonFallback?: string;
}) {
  const [lang, setLang] = useState("ENG");
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const shouldShowBack = showBackButton !== undefined ? showBackButton : !isHome;

  useEffect(() => {
    // Content language still follows the `trips_lang` cookie if another surface
    // sets it; there is no in-page selector any more.
    const match = document.cookie.match(/trips_lang=([^;]+)/);
    if (match) setLang(match[1]);
  }, []);

  return (
    <div className="min-h-screen bg-[oklch(0.96_0.004_90)] p-2 md:p-4 text-[var(--ink)]">
      <div className="border border-[var(--ink)] bg-[var(--paper)] flex flex-col min-h-[calc(100vh-1rem)] md:min-h-[calc(100vh-2rem)] pb-[80px] md:pb-[92px] relative">
        <HeaderMarquee variant={marquee} message={marqueeMessage} lang={lang} />
        {/* Back button lives in the global header band, top-left, on every page */}
        {shouldShowBack && <BackButton variant="floating" fallbackTo={backButtonFallback} />}
        <MobileNav items={nav} />
        <div className="flex-1 flex">
          <main className="flex-1 min-w-0 flex flex-col">{children}</main>
          <VerticalNav items={nav} collapsible={navCollapsible} className={navClassName ?? ""} />
        </div>
      </div>
      <Footer lang={lang} />
      <ScrollToTopButton />
    </div>
  );
}
