import DottedMap from "dotted-map";

export type LatLng = { lat: number; lng: number };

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
