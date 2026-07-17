import type { Trip } from "@/components/site/TripCard";
import type { Destination } from "@/lib/api";

export type Region = { slug: string; name: string; trips: Trip[] };

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Trips only carry a city name (via Trip.country, which is where the public API's `city`
// field is mapped — see toTrip() in api.ts). Destinations carry that same city name plus
// its real continent, so we join trip -> destination -> continent by city name.
export function groupTripsByRegion(trips: Trip[], destinations: Destination[]): Region[] {
  const continentByCity = new Map<string, string>();
  for (const d of destinations) {
    continentByCity.set(d.name.toLowerCase(), d.continent);
  }

  const regions = new Map<string, Region>();
  for (const trip of trips) {
    const continent = continentByCity.get(trip.country.toLowerCase()) ?? "Other";
    const slug = slugify(continent);
    if (!regions.has(slug)) regions.set(slug, { slug, name: continent, trips: [] });
    regions.get(slug)!.trips.push(trip);
  }
  return Array.from(regions.values()).sort((a, b) => a.name.localeCompare(b.name));
}
