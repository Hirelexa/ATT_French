import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { fetchCmsPage, getCmsSection } from "@/lib/api";
import { LEGAL_NOTE_URL } from "@/lib/site";

const DEFAULT_COPYRIGHT = "© Artchitectours, All rights reserved";

export function Footer({ lang }: { lang?: string }) {
  // Shared across every page — fetched once from the CMS "global-footer" page
  // so one admin edit updates the footer everywhere.
  const [copyright, setCopyright] = useState<string | null>(null);
  useEffect(() => {
    fetchCmsPage("global-footer", lang)
      .then((page) => setCopyright(getCmsSection(page, "copyright")?.title || null))
      .catch(() => {});
  }, [lang]);

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--ink)] h-[80px] md:h-[92px] px-4 md:px-8 flex items-center justify-between">
      <Link to="/" aria-label="Artchitectours home" className="flex items-center">
        <Logo className="h-10 md:h-12 w-auto" />
      </Link>
      {/* NAP (name/address/phone) kept small and hidden below md so it doesn't
          crowd the fixed-height mobile footer, but stays real, crawlable text —
          not display:none — for Local SEO and AI-crawler contact attribution. */}
      <address className="hidden md:block not-italic text-xs md:text-sm font-semibold tracking-[0.05em] uppercase text-[var(--paper)]/85 text-right leading-snug">
        Artchitectours · Barcelona, Spain · +34 935 196 690
      </address>
      <div className="text-right">
        <div className="text-sm md:text-lg font-medium tracking-[-0.01em] uppercase">
          {copyright || DEFAULT_COPYRIGHT}
        </div>
        <a
          href={LEGAL_NOTE_URL}
          className="text-[11px] md:text-xs font-semibold tracking-[0.12em] uppercase underline underline-offset-2"
        >
          Legal note &amp; privacy
        </a>
      </div>
    </footer>
  );
}
