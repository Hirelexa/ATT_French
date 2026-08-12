import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { fetchCmsPage, getCmsSection } from "@/lib/api";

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
      <Link to="/" className="flex items-center">
        <Logo className="h-10 md:h-12 w-auto" />
      </Link>
      <div className="text-sm md:text-lg font-medium tracking-[-0.01em] uppercase text-right">
        {copyright || DEFAULT_COPYRIGHT}
      </div>
    </footer>
  );
}
