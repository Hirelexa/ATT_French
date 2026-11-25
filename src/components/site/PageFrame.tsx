import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { HeaderMarquee } from "./HeaderMarquee";
import { VerticalNav, MobileNav, DEFAULT_NAV, type NavItem, type NavSubItem } from "./VerticalNav";
import { Footer } from "./Footer";
import { BackButton } from "./BackButton";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { fetchCmsPage, getCmsSection } from "@/lib/api";
import { cmsLang, t } from "@/lib/i18n";

export function PageFrame({
  children,
  nav = DEFAULT_NAV,
  marquee = "paper",
  marqueeMessage,
  marqueeAnimation,
  marqueeLink,
  navCollapsible = true,
  navClassName,
  showBackButton,
  backButtonFallback = "/",
}: {
  children: ReactNode;
  nav?: NavItem[];
  marquee?: "paper" | "coral";
  marqueeMessage?: string;
  marqueeAnimation?: string;
  marqueeLink?: string;
  navCollapsible?: boolean;
  navClassName?: string;
  showBackButton?: boolean;
  backButtonFallback?: string;
}) {
  // Header marquee, menu and footer always follow the site's own language (a
  // stale `trips_lang` cookie used to show a Spanish marquee on the English
  // site — client comments 27/10 #2.6).
  const lang = cmsLang();
  const [dynamicNav, setDynamicNav] = useState<NavItem[] | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const shouldShowBack = showBackButton !== undefined ? showBackButton : !isHome;

  useEffect(() => {
    fetchCmsPage("global-header", lang)
      .then((page) => {
        const menuSec = getCmsSection(page, "main_menu");
        if (menuSec && menuSec.items && menuSec.items.length > 0) {
          const items: NavItem[] = menuSec.items.map((it) => {
            let sub: NavSubItem[] | undefined = undefined;
            try {
              if (it.body) {
                const parsed = JSON.parse(it.body);
                if (Array.isArray(parsed) && parsed.length > 0) {
                  sub = parsed.map((s: any) => ({
                    label: s.label || "",
                    to: s.to || "",
                    hash: s.hash || undefined,
                    search: s.search || undefined,
                  }));
                }
              }
            } catch {}
            return {
              label: it.title || "",
              to: it.linkUrl || "#",
              sub,
            };
          });
          if (items.length > 0) {
            setDynamicNav(items);
          }
        }
      })
      .catch(() => {});
  }, [lang]);

  const effectiveNav = nav && nav !== DEFAULT_NAV ? nav : dynamicNav || DEFAULT_NAV;

  return (
    <div className="min-h-screen bg-[oklch(0.96_0.004_90)] p-2 md:p-4 text-[var(--ink)]">
      <div className="border border-[var(--ink)] bg-[var(--paper)] flex flex-col min-h-[calc(100vh-1rem)] md:min-h-[calc(100vh-2rem)] pb-[80px] md:pb-[92px] relative">
        <HeaderMarquee
          variant={marquee}
          message={marqueeMessage}
          animation={marqueeAnimation}
          linkUrl={marqueeLink}
          lang={lang}
          // EN / ES / FR (client 25/11 #2.17): right end of the header bar on desktop;
          // on mobile it is a cell of the menu grid (MobileNav).
          trailing={<LanguageSwitcher variant="desktop" />}
        />
        <MobileNav items={effectiveNav} />
        <div className="flex-1 flex">
          <main className="flex-1 min-w-0 flex flex-col">
            {/* Back button in its own slim row above the page content. It used
                to float (position: fixed) over the top-left corner and covered
                headings such as "Tell us about your trip" (client 02/11 #18). */}
            {shouldShowBack && (
              <div className="px-4 md:px-6 py-2 border-b border-[var(--ink)]/20 bg-[var(--paper)]">
                <BackButton variant="minimal" fallbackTo={backButtonFallback} label={t("back")} />
              </div>
            )}
            {children}
          </main>
          <VerticalNav
            items={effectiveNav}
            collapsible={navCollapsible}
            className={navClassName ?? ""}
          />
        </div>
      </div>
      <Footer lang={lang} />
    </div>
  );
}
