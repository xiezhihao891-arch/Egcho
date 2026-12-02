export type Coord = {
  lat: number;
  lon: number;
};

const EARTH_RADIUS_M = 6371000;

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/** Haversine distance in meters. */
export function haversineMeters(a: Coord, b: Coord): number {
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(h)));
}

export function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters < 0) return "未知距离";
  if (meters < 1000) return `${Math.round(meters)} m`;
  const km = meters / 1000;
  return km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`;
}

export function sortByDistance<T extends { distanceMeters: number }>(
  items: T[],
): T[] {
  return [...items].sort((a, b) => a.distanceMeters - b.distanceMeters);
}

export function isValidCoord(c: Coord | null | undefined): c is Coord {
  if (!c) return false;
  return (
    Number.isFinite(c.lat) &&
    Number.isFinite(c.lon) &&
    c.lat >= -90 &&
    c.lat <= 90 &&
    c.lon >= -180 &&
    c.lon <= 180
  );
}

export function mapsGeoUri(coord: Coord, name: string): string {
  const q = `${coord.lat},${coord.lon}(${name})`;
  return `geo:${coord.lat},${coord.lon}?q=${encodeURIComponent(q)}`;
}

export function osmMapUrl(coord: Coord): string {
  return `https://www.openstreetmap.org/?mlat=${coord.lat}&mlon=${coord.lon}#map=18/${coord.lat}/${coord.lon}`;
}

/** Walking directions in Google Maps using WGS-84 coordinates. */
export function googleMapsDirectionsUrl(coord: Coord, name: string): string {
  const destination = name.trim()
    ? `${encodeURIComponent(name)}@${coord.lat},${coord.lon}`
    : `${coord.lat},${coord.lon}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=walking`;
}

export function googleMapsPlaceUrl(coord: Coord, name: string): string {
  const query = name.trim()
    ? `${name} ${coord.lat},${coord.lon}`
    : `${coord.lat},${coord.lon}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function appleMapsDirectionsUrl(coord: Coord, name: string): string {
  const params = new URLSearchParams({
    daddr: `${coord.lat},${coord.lon}`,
    dirflg: "w",
  });
  if (name.trim()) params.set("q", name);
  return `https://maps.apple.com/?${params.toString()}`;
}
