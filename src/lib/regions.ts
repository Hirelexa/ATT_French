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

export function normalizeContinent(rawContinent?: string | null): string {
  if (!rawContinent) return "Other";
  const trimmed = rawContinent.trim();
  const lower = trimmed.toLowerCase();
  if (lower === "europe") return "European Architecture";
  if (
    lower === "north & central america" ||
    lower === "north america" ||
    lower === "south america" ||
    lower === "central america"
  ) {
    return "America";
  }
  if (lower === "asia" || lower === "oceania") {
    return "Asia and Oceania";
  }
  if (lower === "africa" || lower === "middle east") {
    return "Africa and Middle East";
  }
  return trimmed;
}

// Trips carry their region directly via trip.continent from the backend.
// Destinations provide supplementary fallback continent and image mappings.
export function groupTripsByRegion(trips: Trip[], destinations: Destination[] = []): Region[] {
  const continentByCity = new Map<string, string>();
  const imageByContinent = new Map<string, string>();

  for (const d of destinations) {
    const norm = normalizeContinent(d.continent);
    if (d.name) {
      continentByCity.set(d.name.toLowerCase().trim(), norm);
    }
    if (d.country) {
      continentByCity.set(d.country.toLowerCase().trim(), norm);
    }
    if (d.image && !imageByContinent.has(norm)) {
      imageByContinent.set(norm, d.image);
    }
  }

  const regions = new Map<string, Region>();

  for (const trip of trips) {
    let continent = "Other";

    // 1. If trip has a continent directly from the backend, normalize and use it
    if (trip.continent && trip.continent.trim()) {
      continent = normalizeContinent(trip.continent);
    }

    // 2. Fall back to destination / city / country mapping if unresolved
    if (continent === "Other" || !continent) {
      const cityKey = (trip.country || "").toLowerCase().trim();
      const destKey = (trip.destination || "").toLowerCase().trim();
      continent = continentByCity.get(cityKey) ?? continentByCity.get(destKey) ?? "Other";
    }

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
