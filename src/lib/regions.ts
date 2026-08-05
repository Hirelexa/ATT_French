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

// The client's live site (artchitectourstravel.com) has a dedicated header image for each of
// these 5 top-level categories, independent of any single destination's photo. Pulled straight
// from each category page's og:image so the tile always shows the client's real chosen image
// instead of whichever destination happened to load first.
const CATEGORY_IMAGES: Record<string, string> = {
  "European Architecture": "https://artchitectourstravel.com/wp-content/uploads/2017/05/european-architecture-001.jpg",
  "Mediterranean-European Architecture": "https://artchitectourstravel.com/wp-content/uploads/2017/11/mediterranean-architecture-001.jpg",
  America: "https://artchitectourstravel.com/wp-content/uploads/2017/05/american-architecture-001.jpg",
  "Asia and Oceania": "https://artchitectourstravel.com/wp-content/uploads/2017/06/asian-architecture-001.jpg",
  "Africa and Middle East": "https://artchitectourstravel.com/wp-content/uploads/2017/08/african-architecture-001.jpg",
};

// Trips only carry a city name (via Trip.country, which is where the public API's `city`
// field is mapped — see toTrip() in api.ts). Destinations carry that same city name plus
// its real continent, so we join trip -> destination -> continent by city name.
export function groupTripsByRegion(trips: Trip[], destinations: Destination[]): Region[] {
  const continentByCity = new Map<string, string>();
  // Fallback for any continent without a dedicated category image above: first destination
  // image seen per continent (in backend list order), sourced from its own cover image.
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
      regions.set(slug, {
        slug,
        name: continent,
        trips: [],
        image: CATEGORY_IMAGES[continent] ?? imageByContinent.get(continent),
      });
    }
    regions.get(slug)!.trips.push(trip);
  }
  return Array.from(regions.values()).sort((a, b) => a.name.localeCompare(b.name));
}
