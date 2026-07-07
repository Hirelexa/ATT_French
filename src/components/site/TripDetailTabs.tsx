import { useEffect, useState } from "react";

const TABS = [
  { id: "program",    label: "PROGRAM" },
  { id: "highlights", label: "HIGHLIGHTS" },
  { id: "hotels",     label: "HOTELS" },
  { id: "price",      label: "PRICE / TERMS" },
  { id: "addons",     label: "ADD ONS" },
];

export function TripDetailTabs() {
  const [active, setActive] = useState("program");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    TABS.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="hidden md:flex flex-col border-l border-[var(--ink)] w-[64px] shrink-0 sticky top-0 self-start h-screen">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => scrollTo(t.id)}
          className={
            "vtab hover:bg-[var(--paleblue)] " +
            (active === t.id ? "bg-[var(--paleblue)] font-semibold" : "bg-[var(--paper)]")
          }
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}

export const TRIP_TABS = TABS;