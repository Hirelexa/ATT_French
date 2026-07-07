import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--ink)] h-[96px] md:h-[112px] px-4 md:px-6 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3 md:gap-4">
        <span
          aria-hidden
          className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center border border-[var(--paper)] text-3xl md:text-5xl font-extrabold lowercase leading-none"
        >
          a
        </span>
        <span className="text-xl md:text-[32px] font-extrabold lowercase tracking-[-0.02em] leading-none">
          artchitectours
        </span>
      </Link>
      <div className="text-[13px] md:text-[18px] font-medium tracking-[-0.01em] uppercase text-right">
        © Artchitectours, All rights reserved
      </div>
    </footer>
  );
}