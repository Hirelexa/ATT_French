import barcelona from "@/assets/trip-barcelona.jpg";
import tokyo from "@/assets/trip-tokyo.jpg";
import chicago from "@/assets/trip-chicago.jpg";
import brasilia from "@/assets/trip-brasilia.jpg";
import copenhagen from "@/assets/trip-copenhagen.jpg";
import marrakech from "@/assets/trip-marrakech.jpg";
import mexico from "@/assets/trip-mexico.jpg";
import porto from "@/assets/trip-porto.jpg";
import type { Trip } from "@/components/site/TripCard";

export const TRIPS: Trip[] = [
  { slug: "barcelona", destination: "Barcelona", country: "Spain",       image: barcelona,  month: "May",       dates: "May 12 — 18, 2026",  price: "€ 3.200" },
  { slug: "tokyo",     destination: "Tokyo",     country: "Japan",       image: tokyo,      month: "June",      dates: "Jun 04 — 14, 2026",  price: "€ 6.400" },
  { slug: "chicago",   destination: "Chicago",   country: "USA",         image: chicago,    month: "July",      dates: "Jul 03 — 10, 2026",  price: "€ 4.900" },
  { slug: "brasilia",  destination: "Brasília",  country: "Brazil",      image: brasilia,   month: "August",    dates: "Aug 15 — 22, 2026",  price: "€ 4.500" },
  { slug: "copenhagen",destination: "Copenhagen",country: "Denmark",     image: copenhagen, month: "September", dates: "Sep 08 — 14, 2026",  price: "€ 3.800" },
  { slug: "marrakech", destination: "Marrakech", country: "Morocco",     image: marrakech,  month: "October",   dates: "Oct 06 — 12, 2026",  price: "€ 2.900" },
  { slug: "mexico",    destination: "Mexico City",country: "Mexico",     image: mexico,     month: "November",  dates: "Nov 03 — 10, 2026",  price: "€ 3.600" },
  { slug: "porto",     destination: "Porto",     country: "Portugal",    image: porto,      month: "December",  dates: "Dec 02 — 07, 2026",  price: "€ 2.700" },
];

export function getTrip(slug: string) {
  return TRIPS.find((t) => t.slug === slug);
}