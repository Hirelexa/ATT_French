import DottedMap from "dotted-map";

export type LatLng = { lat: number; lng: number };

export const COUNTRY_COORDS: Record<string, LatLng> = {
  // Cities & Regions
  "new york": { lat: 40.71, lng: -74.0 },
  chicago: { lat: 41.88, lng: -87.63 },
  seattle: { lat: 47.6, lng: -122.33 },
  vancouver: { lat: 49.28, lng: -123.12 },
  london: { lat: 51.5, lng: -0.12 },
  battersea: { lat: 51.48, lng: -0.15 },
  paris: { lat: 48.85, lng: 2.35 },
  marseille: { lat: 43.29, lng: 5.37 },
  "south of france": { lat: 43.6, lng: 3.9 },
  amsterdam: { lat: 52.36, lng: 4.9 },
  rotterdam: { lat: 51.92, lng: 4.47 },
  netherlands: { lat: 52.1, lng: 5.3 },
  dutch: { lat: 52.1, lng: 5.3 },
  helsinki: { lat: 60.17, lng: 24.94 },
  finland: { lat: 60.17, lng: 24.94 },
  morocco: { lat: 31.62, lng: -7.98 },
  marrocco: { lat: 31.62, lng: -7.98 },
  casablanca: { lat: 33.57, lng: -7.58 },
  rabat: { lat: 34.02, lng: -6.84 },
  marrakech: { lat: 31.62, lng: -7.98 },
  barcelona: { lat: 41.38, lng: 2.17 },
  girona: { lat: 41.98, lng: 2.82 },
  palamos: { lat: 41.85, lng: 3.13 },
  madrid: { lat: 40.41, lng: -3.7 },
  bilbao: { lat: 43.26, lng: -2.93 },
  guggenheim: { lat: 43.26, lng: -2.93 },
  seville: { lat: 37.38, lng: -5.98 },
  andalusia: { lat: 37.38, lng: -5.98 },
  cadiz: { lat: 36.53, lng: -6.28 },
  spain: { lat: 40.4, lng: -3.7 },
  spanish: { lat: 40.4, lng: -3.7 },
  tbilisi: { lat: 41.71, lng: 44.78 },
  baku: { lat: 40.4, lng: 49.86 },
  milan: { lat: 45.46, lng: 9.19 },
  venice: { lat: 45.44, lng: 12.31 },
  florence: { lat: 43.76, lng: 11.25 },
  rome: { lat: 41.9, lng: 12.49 },
  italy: { lat: 42.5, lng: 12.5 },
  italian: { lat: 42.5, lng: 12.5 },
  tokyo: { lat: 35.68, lng: 139.76 },
  kyoto: { lat: 35.01, lng: 135.76 },
  osaka: { lat: 34.69, lng: 135.5 },
  japan: { lat: 36.2, lng: 138.3 },
  japanese: { lat: 36.2, lng: 138.3 },
  beijing: { lat: 39.9, lng: 116.4 },
  shanghai: { lat: 31.23, lng: 121.47 },
  "hong kong": { lat: 22.31, lng: 114.16 },
  china: { lat: 35.9, lng: 104.2 },
  chinese: { lat: 35.9, lng: 104.2 },
  brasilia: { lat: -15.78, lng: -47.92 },
  "sao paulo": { lat: -23.55, lng: -46.63 },
  rio: { lat: -22.9, lng: -43.17 },
  inhotim: { lat: -20.12, lng: -44.21 },
  brasil: { lat: -15.78, lng: -47.92 },
  brazil: { lat: -15.78, lng: -47.92 },
  brazilian: { lat: -15.78, lng: -47.92 },
  berlin: { lat: 52.52, lng: 13.4 },
  dessau: { lat: 51.83, lng: 12.24 },
  weimar: { lat: 50.98, lng: 11.32 },
  germany: { lat: 51.2, lng: 10.5 },
  german: { lat: 51.2, lng: 10.5 },
  bauhaus: { lat: 51.83, lng: 12.24 },
  "buenos aires": { lat: -34.6, lng: -58.38 },
  argentina: { lat: -34.6, lng: -58.38 },
  uruguay: { lat: -34.9, lng: -56.16 },
  montevideo: { lat: -34.9, lng: -56.16 },
  oslo: { lat: 59.91, lng: 10.75 },
  norway: { lat: 59.91, lng: 10.75 },
  norwegian: { lat: 59.91, lng: 10.75 },
  copenhagen: { lat: 55.67, lng: 12.56 },
  copenhague: { lat: 55.67, lng: 12.56 },
  denmark: { lat: 55.67, lng: 12.56 },
  danish: { lat: 55.67, lng: 12.56 },
  stockholm: { lat: 59.33, lng: 18.06 },
  sweden: { lat: 59.33, lng: 18.06 },
  swedish: { lat: 59.33, lng: 18.06 },
  astana: { lat: 51.16, lng: 71.47 },
  almaty: { lat: 43.23, lng: 76.88 },
  kazakhstan: { lat: 51.16, lng: 71.47 },
  seoul: { lat: 37.56, lng: 126.97 },
  "south korea": { lat: 35.9, lng: 127.8 },
  korea: { lat: 35.9, lng: 127.8 },
  dubai: { lat: 25.2, lng: 55.27 },
  "abu dhabi": { lat: 24.45, lng: 54.37 },
  uae: { lat: 25.2, lng: 55.27 },
  emirates: { lat: 25.2, lng: 55.27 },
  "united arab emirates": { lat: 25.2, lng: 55.27 },
  qatar: { lat: 25.28, lng: 51.53 },
  doha: { lat: 25.28, lng: 51.53 },
  budapest: { lat: 47.49, lng: 19.04 },
  hungary: { lat: 47.2, lng: 19.5 },
  lima: { lat: -12.04, lng: -77.04 },
  peru: { lat: -9.2, lng: -75.0 },
  delhi: { lat: 28.61, lng: 77.2 },
  mumbai: { lat: 19.07, lng: 72.87 },
  india: { lat: 22.0, lng: 79.0 },
  indian: { lat: 22.0, lng: 79.0 },
  basel: { lat: 47.55, lng: 7.58 },
  zurich: { lat: 47.37, lng: 8.54 },
  ronchamp: { lat: 47.7, lng: 6.62 },
  switzerland: { lat: 46.8, lng: 8.2 },
  swiss: { lat: 46.8, lng: 8.2 },
  glasgow: { lat: 55.86, lng: -4.25 },
  edinburgh: { lat: 55.95, lng: -3.18 },
  scotland: { lat: 56.49, lng: -4.2 },
  "cape town": { lat: -33.92, lng: 18.42 },
  "south africa": { lat: -33.92, lng: 18.42 },
  portugal: { lat: 39.4, lng: -8.2 },
  portuguese: { lat: 39.4, lng: -8.2 },
  lisbon: { lat: 38.72, lng: -9.13 },
  porto: { lat: 41.15, lng: -8.62 },
  athens: { lat: 37.98, lng: 23.72 },
  greece: { lat: 37.98, lng: 23.72 },
  greek: { lat: 37.98, lng: 23.72 },
  santiago: { lat: -33.44, lng: -70.66 },
  chile: { lat: -35.7, lng: -71.5 },
  mexico: { lat: 23.6, lng: -102.5 },
  mexican: { lat: 23.6, lng: -102.5 },
  "mexico city": { lat: 19.43, lng: -99.13 },
  usa: { lat: 39.8, lng: -98.6 },
  "united states": { lat: 39.8, lng: -98.6 },
  america: { lat: 39.8, lng: -98.6 },
  france: { lat: 46.6, lng: 2.2 },
  french: { lat: 46.6, lng: 2.2 },
  uk: { lat: 54.0, lng: -2.0 },
  "united kingdom": { lat: 54.0, lng: -2.0 },
  belgium: { lat: 50.5, lng: 4.5 },
  austria: { lat: 47.5, lng: 14.5 },
  turkey: { lat: 39.0, lng: 35.0 },
  singapore: { lat: 1.35, lng: 103.8 },
  thailand: { lat: 15.9, lng: 100.9 },
  vietnam: { lat: 14.1, lng: 108.3 },
  indonesia: { lat: -0.8, lng: 113.9 },
  malaysia: { lat: 4.2, lng: 101.9 },
  philippines: { lat: 12.9, lng: 121.8 },
  australia: { lat: -33.86, lng: 151.21 },
  "new zealand": { lat: -41.0, lng: 174.9 },
  egypt: { lat: 30.04, lng: 31.23 },
  jordan: { lat: 30.6, lng: 36.2 },
  israel: { lat: 31.0, lng: 34.9 },
  colombia: { lat: 4.6, lng: -74.3 },
  ecuador: { lat: -1.8, lng: -78.2 },
  croatia: { lat: 45.1, lng: 15.2 },
  czechia: { lat: 49.8, lng: 15.5 },
  poland: { lat: 51.9, lng: 19.1 },
  ireland: { lat: 53.4, lng: -8.2 },
};

export const CONTINENT_COORDS: Record<string, LatLng> = {
  africa: { lat: 1.0, lng: 21.0 },
  asia: { lat: 34.0, lng: 100.0 },
  europe: { lat: 48.0, lng: 12.0 },
  "north america": { lat: 42.0, lng: -95.0 },
  "south america": { lat: -18.0, lng: -55.0 },
  oceania: { lat: -25.0, lng: 140.0 },
  "middle east": { lat: 25.2, lng: 55.27 },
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
}): LatLng {
  const combined = `${trip.country || ""} ${trip.city || ""} ${trip.destination || ""} ${trip.slug || ""} ${trip.title || ""}`.toLowerCase();

  // 1. Direct dictionary match for specific cities and countries
  for (const [key, coords] of Object.entries(COUNTRY_COORDS)) {
    if (combined.includes(key)) {
      return coords;
    }
  }

  // 2. Continent matching
  for (const [key, coords] of Object.entries(CONTINENT_COORDS)) {
    if (combined.includes(key)) {
      return coords;
    }
  }

  if (trip.continent) {
    const contKey = trip.continent.trim().toLowerCase();
    if (CONTINENT_COORDS[contKey]) return CONTINENT_COORDS[contKey];
  }

  // 3. Sensible default (European center) so no dynamic database trip is ever dropped from the map
  return { lat: 48.5, lng: 9.5 };
}

export function countryToMapPosition(
  country?: string | null,
  continent?: string | null,
): { x: number; y: number } {
  const coords = getTripLatLng({ country, continent });
  return latLngToMapPercent(coords.lat, coords.lng);
}
