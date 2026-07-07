import { Link } from "@tanstack/react-router";

export type Trip = {
  slug: string;
  destination: string;
  country: string;
  image: string;
  month: string;
  dates: string;
  price: string;
  status?: "Open" | "Sold out" | "Completed";
  duration?: string;
  participants?: string;
  highlightsTag?: string;
  intro?: string;
  program?: { date: string; title: string; body: string }[];
  highlights?: string[];
  hotels?: string[];
  bookingConditions?: string[];
  cancellation?: string[];
  included?: string[];
  notIncluded?: string[];
  addons?: string[];
  map?: { x: number; y: number };
};

export function TripCard({ trip }: { trip: Trip }) {
  return (
    <Link
      to="/trips/$slug"
      params={{ slug: trip.slug }}
      className="group flex flex-col border border-[var(--ink)] bg-[var(--paper)] transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center justify-between bg-[var(--ink)] text-[var(--paper)] px-3 py-2 text-[10px] tracking-[0.22em] uppercase">
        <span>{trip.country}</span>
        <span>{trip.status ?? trip.month}</span>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden border-b border-[var(--ink)]">
        <img
          src={trip.image}
          alt={trip.destination}
          loading="lazy"
          width={800}
          height={1000}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 bg-[var(--coral)] text-[var(--paper)] border border-[var(--ink)] px-2 py-1 text-[10px] tracking-[0.2em] uppercase">
          {trip.price}
        </span>
      </div>
      <div className="p-4 flex flex-col gap-1">
        <h3 className="text-lg uppercase font-bold tracking-[0.05em]">{trip.destination}</h3>
        <span className="text-[11px] tracking-[0.22em] uppercase text-[var(--muted-foreground)]">
          {trip.dates}{trip.duration ? ` · ${trip.duration}` : ""}
        </span>
      </div>
      <div className="flex items-center justify-between bg-[var(--ink)] text-[var(--paper)] px-3 py-2 text-[10px] tracking-[0.22em] uppercase">
        <span>View trip</span>
        <span aria-hidden>→</span>
      </div>
    </Link>
  );
}