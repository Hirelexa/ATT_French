import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--ink)] px-6 md:px-10 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
      <Link to="/" className="flex items-center gap-4">
        <span
          aria-hidden
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border border-[var(--paper)] text-2xl md:text-3xl font-bold lowercase leading-none"
        >
          a
        </span>
        <span className="text-lg md:text-2xl font-bold lowercase tracking-[0.02em]">
          artchitectours
        </span>
      </Link>
      <div className="text-[11px] md:text-[12px] tracking-[0.22em] uppercase text-center md:text-right">
        © Artchitectours, All rights reserved
      </div>
    </footer>
  );
}