import type { Trip } from "@/components/site/TripCard";
import { CATALOG_SLUG_TO_REGION, type Destination } from "@/lib/api";

export type Region = { slug: string; name: string; trips: Trip[]; image?: string };

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// The client's live site (artchitectourstravel.com) has a dedicated header image for each of
// these 5 top-level categories, independent of any single destination's photo.
const CATEGORY_IMAGES: Record<string, string> = {
  // English keys
  "European Architecture": "https://artchitectourstravel.com/wp-content/uploads/2017/05/european-architecture-001.jpg",
  "Mediterranean-European Architecture": "https://artchitectourstravel.com/wp-content/uploads/2017/11/mediterranean-architecture-001.jpg",
  America: "https://artchitectourstravel.com/wp-content/uploads/2017/05/american-architecture-001.jpg",
  "Asia and Oceania": "https://artchitectourstravel.com/wp-content/uploads/2017/06/asian-architecture-001.jpg",
  "Africa and Middle East": "https://artchitectourstravel.com/wp-content/uploads/2017/08/african-architecture-001.jpg",
  // French keys
  "Architecture européenne": "https://artchitectourstravel.com/wp-content/uploads/2017/05/european-architecture-001.jpg",
  "Architecture méditerranéenne-européenne": "https://artchitectourstravel.com/wp-content/uploads/2017/11/mediterranean-architecture-001.jpg",
  "Amérique": "https://artchitectourstravel.com/wp-content/uploads/2017/05/american-architecture-001.jpg",
  "Asie et Océanie": "https://artchitectourstravel.com/wp-content/uploads/2017/06/asian-architecture-001.jpg",
  "Afrique et Moyen-Orient": "https://artchitectourstravel.com/wp-content/uploads/2017/08/african-architecture-001.jpg",
};

export function normalizeContinent(rawContinent?: string | null): string {
  if (!rawContinent) return "Autre";
  const trimmed = rawContinent.trim();
  const clean = trimmed
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  // Mediterranean-European Architecture (must be evaluated before general Europe)
  if (
    clean.includes("mediterran") ||
    clean === "pays basque" ||
    clean === "pais vasco"
  ) {
    return "Architecture méditerranéenne-européenne";
  }

  // European Architecture
  if (clean.includes("europ")) {
    return "Architecture européenne";
  }

  // America
  if (clean.includes("amer")) {
    return "Amérique";
  }

  // Asia and Oceania
  if (clean.includes("asi") || clean.includes("ocean") || clean.includes("indon")) {
    return "Asie et Océanie";
  }

  // Africa and Middle East
  if (
    clean.includes("afri") ||
    clean.includes("moyen orient") ||
    clean.includes("middle east") ||
    clean.includes("medio oriente") ||
    clean.includes("oriente medio")
  ) {
    return "Afrique et Moyen-Orient";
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
    if (d.slug) {
      continentByCity.set(d.slug.toLowerCase().trim(), norm);
    }
    if (d.image && !imageByContinent.has(norm)) {
      imageByContinent.set(norm, d.image);
    }
  }

  // Common fallbacks for destinations
  continentByCity.set("indonésie", "Asie et Océanie");
  continentByCity.set("indonesia", "Asie et Océanie");

  const regions = new Map<string, Region>();

  for (const trip of trips) {
    let continent = "Autre";

    // 1. Explicit catalog region mapping takes top precedence for Catalog Trips
    if (trip.slug && CATALOG_SLUG_TO_REGION.has(trip.slug)) {
      continent = normalizeContinent(CATALOG_SLUG_TO_REGION.get(trip.slug)!);
    }
    // 2. If trip has a continent directly from the backend, normalize and use it
    else if (trip.continent && trip.continent.trim()) {
      continent = normalizeContinent(trip.continent);
    }
    // 3. Fall back to destination / city / country mapping if unresolved
    else {
      const cityKey = (trip.country || "").toLowerCase().trim();
      const destKey = (trip.destination || "").toLowerCase().trim();
      continent = continentByCity.get(cityKey) ?? continentByCity.get(destKey) ?? "Autre";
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

  return Array.from(regions.values()).sort((a, b) => a.name.localeCompare(b.name, "fr"));
}
