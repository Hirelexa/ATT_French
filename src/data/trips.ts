import barcelona from "@/assets/trip-barcelona.jpg";
import tokyo from "@/assets/trip-tokyo.jpg";
import chicago from "@/assets/trip-chicago.jpg";
import brasilia from "@/assets/trip-brasilia.jpg";
import copenhagen from "@/assets/trip-copenhagen.jpg";
import marrakech from "@/assets/trip-marrakech.jpg";
import mexico from "@/assets/trip-mexico.jpg";
import porto from "@/assets/trip-porto.jpg";
import type { Trip } from "@/components/site/TripCard";

// Real scheduled open travel packages — source: artchitectourstravel.com
export const TRIPS: Trip[] = [
  { slug: "brazil-nye",        destination: "Brazil · NYE",       country: "Brazil",        image: brasilia,   month: "January",  dates: "New Year's Eve Edition",       price: "On request", status: "Completed", duration: "—" },
  { slug: "japan",             destination: "Japan",              country: "Japan",         image: tokyo,      month: "February", dates: "Tradition + Contemporary",     price: "€ 4.580",    status: "Completed", duration: "12 days" },
  { slug: "andalusia",         destination: "Andalusia",          country: "Spain",         image: barcelona,  month: "March",    dates: "Seville · Cordoba · Granada",  price: "On request", status: "Completed", duration: "—" },
  { slug: "milan-salone",      destination: "Milan · Salone",     country: "Italy",         image: porto,      month: "April",    dates: "Salone del Mobile 2026",       price: "€ 850",      status: "Completed", duration: "—" },
  { slug: "venice-2025",       destination: "Venice Biennale",    country: "Italy",         image: porto,      month: "May",      dates: "Biennale 2025",                price: "On request", status: "Completed", duration: "4 days" },
  { slug: "barcelona-uia",     destination: "Barcelona · UIA",    country: "Spain",         image: barcelona,  month: "June",     dates: "UIA Congress 2026",            price: "€ 1.900",    status: "Sold out",  duration: "—" },
  { slug: "chicago",           destination: "Chicago",            country: "USA",           image: chicago,    month: "July",     dates: "Jul 11 — 18, 2026",            price: "On request", status: "Open",      duration: "8 days" },
  { slug: "seattle-vancouver", destination: "Seattle & Vancouver",country: "USA · Canada",  image: chicago,    month: "August",   dates: "Pacific Northwest",            price: "On request", status: "Completed", duration: "9 days" },
  { slug: "finland",           destination: "Finland · Aalto",    country: "Finland",       image: copenhagen, month: "September",dates: "Dates on request",             price: "€ 2.650",    status: "Open",      duration: "8 days" },
  { slug: "china",             destination: "China",              country: "China",         image: tokyo,      month: "October",  dates: "Oct 10 — 23, 2026",            price: "€ 4.750",    status: "Open",      duration: "14 days" },
  { slug: "south-france",      destination: "South of France",    country: "France",        image: mexico,     month: "November", dates: "Oct 27 — 31, 2026",            price: "€ 1.400",    status: "Open",      duration: "5 days" },
  { slug: "morocco",           destination: "Casablanca & Rabat", country: "Morocco",       image: marrakech,  month: "December", dates: "Moroccan Architecture",        price: "On request", status: "Completed", duration: "—" },
];

export function getTrip(slug: string) {
  return TRIPS.find((t) => t.slug === slug);
}