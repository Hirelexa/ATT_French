import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--paper)] border-t border-[var(--ink)]">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center px-6 md:px-10 py-10 gap-6">
        <div className="text-[11px] tracking-[0.22em] uppercase opacity-80">
          Travel : Live the architecture
        </div>
        <Link
          to="/"
          className="text-2xl md:text-3xl tracking-[0.18em] font-bold uppercase text-center"
        >
          Artchitectours
        </Link>
        <div className="flex md:justify-end gap-6 text-[11px] tracking-[0.22em] uppercase">
          <a href="#" className="hover:text-[var(--coral)]">Instagram</a>
          <a href="#" className="hover:text-[var(--coral)]">Linkedin</a>
          <a href="#" className="hover:text-[var(--coral)]">Newsletter</a>
        </div>
      </div>
      <div className="border-t border-white/15 px-6 md:px-10 py-4 flex flex-col md:flex-row md:justify-between gap-2 text-[10px] tracking-[0.22em] uppercase opacity-70">
        <span>© {new Date().getFullYear()} Artchitectours. All rights reserved.</span>
        <span>Curated by Architects</span>
      </div>
    </footer>
  );
}