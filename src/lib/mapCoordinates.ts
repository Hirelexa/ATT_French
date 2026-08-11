import DottedMap from "dotted-map";

export type LatLng = { lat: number; lng: number };

export const COUNTRY_COORDS: Record<string, LatLng> = {
  spain: { lat: 40.4, lng: -3.7 },
  france: { lat: 46.6, lng: 2.2 },
  italy: { lat: 42.5, lng: 12.5 },
  portugal: { lat: 39.4, lng: -8.2 },
  "united kingdom": { lat: 54.0, lng: -2.0 },
  uk: { lat: 54.0, lng: -2.0 },
  germany: { lat: 51.2, lng: 10.5 },
  netherlands: { lat: 52.1, lng: 5.3 },
  belgium: { lat: 50.5, lng: 4.5 },
  denmark: { lat: 55.67, lng: 12.56 },
  sweden: { lat: 59.33, lng: 18.06 },
  norway: { lat: 59.91, lng: 10.75 },
  finland: { lat: 60.17, lng: 24.94 },
  iceland: { lat: 64.14, lng: -21.94 },
  austria: { lat: 47.5, lng: 14.5 },
  switzerland: { lat: 46.8, lng: 8.2 },
  greece: { lat: 37.98, lng: 23.72 },
  turkey: { lat: 39.0, lng: 35.0 },
  japan: { lat: 36.2, lng: 138.3 },
  china: { lat: 35.9, lng: 104.2 },
  india: { lat: 22.0, lng: 79.0 },
  "united states": { lat: 39.8, lng: -98.6 },
  usa: { lat: 39.8, lng: -98.6 },
  "united states of america": { lat: 39.8, lng: -98.6 },
  mexico: { lat: 23.6, lng: -102.5 },
  brazil: { lat: -15.78, lng: -47.92 },
  argentina: { lat: -34.6, lng: -58.38 },
  colombia: { lat: 4.6, lng: -74.3 },
  peru: { lat: -9.2, lng: -75.0 },
  chile: { lat: -35.7, lng: -71.5 },
  ecuador: { lat: -1.8, lng: -78.2 },
  morocco: { lat: 33.57, lng: -7.58 },
  egypt: { lat: 30.04, lng: 31.23 },
  tunisia: { lat: 33.9, lng: 9.5 },
  jordan: { lat: 30.6, lng: 36.2 },
  israel: { lat: 31.0, lng: 34.9 },
  "south africa": { lat: -33.92, lng: 18.42 },
  kenya: { lat: -0.02, lng: 37.9 },
  australia: { lat: -33.86, lng: 151.21 },
  "new zealand": { lat: -41.0, lng: 174.9 },
  "united arab emirates": { lat: 25.2, lng: 55.27 },
  uae: { lat: 25.2, lng: 55.27 },
  canada: { lat: 56.1, lng: -106.3 },
  poland: { lat: 51.9, lng: 19.1 },
  "czech republic": { lat: 49.8, lng: 15.5 },
  czechia: { lat: 49.8, lng: 15.5 },
  hungary: { lat: 47.2, lng: 19.5 },
  romania: { lat: 45.9, lng: 24.9 },
  croatia: { lat: 45.1, lng: 15.2 },
  slovenia: { lat: 46.1, lng: 14.8 },
  ireland: { lat: 53.4, lng: -8.2 },
  "south korea": { lat: 35.9, lng: 127.8 },
  singapore: { lat: 1.35, lng: 103.8 },
  thailand: { lat: 15.9, lng: 100.9 },
  vietnam: { lat: 14.1, lng: 108.3 },
  indonesia: { lat: -0.8, lng: 113.9 },
  malaysia: { lat: 4.2, lng: 101.9 },
  philippines: { lat: 12.9, lng: 121.8 },
  barcelona: { lat: 41.38, lng: 2.17 },
  milan: { lat: 45.46, lng: 9.19 },
  venice: { lat: 45.44, lng: 12.31 },
  chicago: { lat: 41.88, lng: -87.63 },
  seattle: { lat: 47.6, lng: -122.33 },
  vancouver: { lat: 49.28, lng: -123.12 },
  casablanca: { lat: 33.57, lng: -7.58 },
  rabat: { lat: 34.02, lng: -6.84 },
  oslo: { lat: 59.91, lng: 10.75 },
  copenhagen: { lat: 55.67, lng: 12.56 },
  helsinki: { lat: 60.17, lng: 24.94 },
  tokyo: { lat: 35.68, lng: 139.76 },
  beijing: { lat: 39.9, lng: 116.4 },
  shanghai: { lat: 31.23, lng: 121.47 },
  dubai: { lat: 25.2, lng: 55.27 },
  doha: { lat: 25.28, lng: 51.53 },
  andalusia: { lat: 37.38, lng: -5.98 },
  seville: { lat: 37.38, lng: -5.98 },
  "south of france": { lat: 43.6, lng: 3.9 },
  "middle east": { lat: 25.2, lng: 55.27 },
};

export const CONTINENT_COORDS: Record<string, LatLng> = {
  africa: { lat: 1.0, lng: 21.0 },
  asia: { lat: 34.0, lng: 100.0 },
  europe: { lat: 54.0, lng: 15.0 },
  "north america": { lat: 45.0, lng: -100.0 },
  "south america": { lat: -15.0, lng: -60.0 },
  oceania: { lat: -25.0, lng: 140.0 },
};

// Reusable dotted map instance for calculating percentage positions on the SVG map
let _sharedDottedMap: DottedMap | null = null;
function getSharedDottedMap(): DottedMap {
  if (!_sharedDottedMap) {
    _sharedDottedMap = new DottedMap({ height: 100, grid: "diagonal" });
  }
  return _sharedDottedMap;
}

/**
 * Projects lat/lng to percentage coordinates (0-100%) matching DottedMap SVG.
 */
export function latLngToMapPercent(lat: number, lng: number): { x: number; y: number } {
  try {
    const map = getSharedDottedMap();
    const pin = map.getPin({ lat, lng });
    if (pin) {
      return {
        x: Math.min(98, Math.max(2, (pin.x / 198) * 100)),
        y: Math.min(96, Math.max(4, (pin.y / 100) * 100)),
      };
    }
  } catch {
    // ignore
  }

  // Fallback linear mapping
  const x = ((lng + 180) / 360) * 100;
  const y = ((90 - lat) / 180) * 100;
  return {
    x: Math.min(98, Math.max(2, Math.round(x * 100) / 100)),
    y: Math.min(96, Math.max(4, Math.round(y * 100) / 100)),
  };
}

/**
 * Extracts accurate lat/lng coordinates for any trip object.
 */
export function getTripLatLng(trip: {
  country?: string | null;
  city?: string | null;
  continent?: string | null;
  destination?: string | null;
  slug?: string | null;
  title?: string | null;
}): LatLng | undefined {
  // Check slug
  if (trip.slug) {
    const slugKey = trip.slug.toLowerCase();
    for (const [key, coords] of Object.entries(COUNTRY_COORDS)) {
      if (slugKey.includes(key)) return coords;
    }
  }

  // Check destination / title
  const dest = trip.destination || trip.title;
  if (dest) {
    const destKey = dest.toLowerCase();
    for (const [key, coords] of Object.entries(COUNTRY_COORDS)) {
      if (destKey.includes(key)) return coords;
    }
  }

  // Check city
  if (trip.city) {
    const cityKey = trip.city.trim().toLowerCase();
    if (COUNTRY_COORDS[cityKey]) return COUNTRY_COORDS[cityKey];
    for (const [key, coords] of Object.entries(COUNTRY_COORDS)) {
      if (cityKey.includes(key) || key.includes(cityKey)) return coords;
    }
  }

  // Check country
  if (trip.country) {
    const cKey = trip.country.trim().toLowerCase();
    if (COUNTRY_COORDS[cKey]) return COUNTRY_COORDS[cKey];
    for (const [key, coords] of Object.entries(COUNTRY_COORDS)) {
      if (cKey.includes(key) || key.includes(cKey)) return coords;
    }
  }

  // Check continent
  if (trip.continent) {
    const contKey = trip.continent.trim().toLowerCase();
    if (CONTINENT_COORDS[contKey]) return CONTINENT_COORDS[contKey];
  }

  return undefined;
}

export function countryToMapPosition(
  country?: string | null,
  continent?: string | null,
): { x: number; y: number } | undefined {
  const coords = getTripLatLng({ country, continent });
  if (coords) {
    return latLngToMapPercent(coords.lat, coords.lng);
  }
  return undefined;
}
