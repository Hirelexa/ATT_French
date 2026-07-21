import type { Trip } from "@/components/site/TripCard";
import type { Destination } from "@/lib/api";

export type Region = { slug: string; name: string; trips: Trip[]; image?: string };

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
  // First destination image seen per continent (in backend list order) represents that region —
  // sourced straight from the We Travel destination's own cover image, never a trip's photo.
  const imageByContinent = new Map<string, string>();
  for (const d of destinations) {
    continentByCity.set(d.name.toLowerCase(), d.continent);
    if (d.image && !imageByContinent.has(d.continent)) {
      imageByContinent.set(d.continent, d.image);
    }
  }

  const regions = new Map<string, Region>();
  for (const trip of trips) {
    const continent = continentByCity.get(trip.country.toLowerCase()) ?? "Other";
    const slug = slugify(continent);
    if (!regions.has(slug)) {
      regions.set(slug, { slug, name: continent, trips: [], image: imageByContinent.get(continent) });
    }
    regions.get(slug)!.trips.push(trip);
  }
  return Array.from(regions.values()).sort((a, b) => a.name.localeCompare(b.name));
}
