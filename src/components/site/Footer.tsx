import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--ink)] h-[96px] md:h-[112px] px-4 md:px-6 flex items-center justify-between">
      <Link to="/" className="flex items-center">
        <Logo className="h-10 md:h-14 w-auto" />
      </Link>
      <div className="text-[13px] md:text-[18px] font-medium tracking-[-0.01em] uppercase text-right">
        © Artchitectours, All rights reserved
      </div>
    </footer>
  );
}
