import type { Coord } from "./geo";
import { USER_AGENT, fetchWithTimeout } from "./http";

export type GeocodeHit = {
  name: string;
  coord: Coord;
};

export type GeocodeEndpoint = {
  id: string;
  label: string;
  search: (query: string, bias?: Coord) => string;
  reverse: (coord: Coord) => string;
  timeoutMs: number;
};

function nominatimParams(extra: Record<string, string>): string {
  return new URLSearchParams({
    format: "jsonv2",
    "accept-language": "en,zh",
    ...extra,
  }).toString();
}

function viewbox(bias: Coord, span = 0.6): string {
  // west,south,east,north as Nominatim expects
  return [
    (bias.lon - span).toFixed(5),
    (bias.lat - span).toFixed(5),
    (bias.lon + span).toFixed(5),
    (bias.lat + span).toFixed(5),
  ].join(",");
}

/** Official Nominatim. No map-provider key is required. */
export const GEOCODE_ENDPOINTS: GeocodeEndpoint[] = [
  {
    id: "nominatim-osm",
    label: "Nominatim（openstreetmap.org）",
    timeoutMs: 12000,
    search: (query, bias) =>
      "https://nominatim.openstreetmap.org/search?" +
      nominatimParams({
        q: query,
        addressdetails: "0",
        limit: "5",
        ...(bias ? { viewbox: viewbox(bias), bounded: "0" } : {}),
      }),
    reverse: (coord) =>
      "https://nominatim.openstreetmap.org/reverse?" +
      nominatimParams({
        lat: String(coord.lat),
        lon: String(coord.lon),
        zoom: "16",
        addressdetails: "1",
      }),
  },
];

export type NominatimHit = {
  display_name?: string;
  name?: string;
  lat?: string;
  lon?: string;
};

export function parseNominatimHits(
  data: unknown,
  fallbackName: string,
): GeocodeHit[] {
  if (!Array.isArray(data)) return [];
  return data
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const row = item as NominatimHit;
      const lat = Number(row.lat);
      const lon = Number(row.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      return {
        name: row.display_name || row.name || fallbackName,
        coord: { lat, lon },
      };
    })
    .filter((x): x is GeocodeHit => x !== null);
}

export function parseReverseLabel(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const row = data as NominatimHit & { error?: string };
  if (row.error) return null;
  return row.name || row.display_name || null;
}

async function getJson(url: string, timeoutMs: number): Promise<unknown> {
  const res = await fetchWithTimeout(
    url,
    {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
    },
    timeoutMs,
  );
  if (!res.ok) throw new Error(`geocode ${res.status}`);
  return res.json();
}

export async function searchPlace(
  query: string,
  bias?: Coord,
): Promise<GeocodeHit[]> {
  const q = query.trim();
  if (!q) return [];
  const errors: string[] = [];
  for (const endpoint of GEOCODE_ENDPOINTS) {
    try {
      const data = await getJson(endpoint.search(q, bias), endpoint.timeoutMs);
      const hits = parseNominatimHits(data, q);
      if (hits.length > 0) return hits;
      errors.push(`${endpoint.id}: 没有结果`);
    } catch (err) {
      errors.push(
        `${endpoint.id}: ${err instanceof Error ? err.message : "失败"}`,
      );
    }
  }
  if (errors.some((e) => e.includes("没有结果"))) {
    return [];
  }
  throw new Error("地名搜索失败。可稍后再试，或改用手输位置。");
}

export async function reverseGeocode(coord: Coord): Promise<string | null> {
  for (const endpoint of GEOCODE_ENDPOINTS) {
    try {
      const data = await getJson(endpoint.reverse(coord), endpoint.timeoutMs);
      const label = parseReverseLabel(data);
      if (label) return label;
    } catch {
      // try the next endpoint
    }
  }
  return null;
}

export type ReversePlace = {
  label: string | null;
  countryIso: string | null;
  countryName: string | null;
  city: string | null;
};

type NominatimReverse = NominatimHit & {
  error?: string;
  address?: {
    country_code?: string;
    country?: string;
    city?: string;
    town?: string;
    village?: string;
    municipality?: string;
    suburb?: string;
    neighbourhood?: string;
    county?: string;
    state?: string;
  };
};

export function parseReversePlace(data: unknown): ReversePlace | null {
  if (!data || typeof data !== "object") return null;
  const row = data as NominatimReverse;
  if (row.error) return null;
  const address = row.address;
  const countryIso = address?.country_code
    ? address.country_code.toUpperCase()
    : null;
  const city =
    address?.city ||
    address?.town ||
    address?.village ||
    address?.municipality ||
    address?.suburb ||
    address?.county ||
    null;
  const label = row.name || row.display_name || city || address?.country || null;
  if (!label && !countryIso) return null;
  return {
    label,
    countryIso,
    countryName: address?.country || null,
    city,
  };
}

export async function reverseGeocodePlace(coord: Coord): Promise<ReversePlace | null> {
  for (const endpoint of GEOCODE_ENDPOINTS) {
    try {
      const data = await getJson(endpoint.reverse(coord), endpoint.timeoutMs);
      const place = parseReversePlace(data);
      if (place) return place;
    } catch {
      // try the next endpoint
    }
  }
  return null;
}
