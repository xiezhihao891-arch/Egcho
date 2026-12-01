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
  cnFriendly: boolean;
};

function nominatimParams(extra: Record<string, string>): string {
  return new URLSearchParams({
    format: "jsonv2",
    "accept-language": "zh-CN",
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

/** China-hosted Nominatim-compatible API first; official Nominatim as fallback. */
export const GEOCODE_ENDPOINTS: GeocodeEndpoint[] = [
  {
    id: "mirror-earth",
    label: "镜像地球（Nominatim 兼容）",
    cnFriendly: true,
    timeoutMs: 12000,
    search: (query, bias) =>
      "https://api.mirror-earth.com/nominatim/search?" +
      nominatimParams({
        q: query,
        addressdetails: "0",
        limit: "5",
        ...(bias ? { viewbox: viewbox(bias), bounded: "0" } : {}),
      }),
    reverse: (coord) =>
      "https://api.mirror-earth.com/nominatim/reverse?" +
      nominatimParams({
        lat: String(coord.lat),
        lon: String(coord.lon),
        zoom: "16",
        addressdetails: "1",
      }),
  },
  {
    id: "nominatim-osm",
    label: "Nominatim（openstreetmap.org，大陆可能被拦）",
    cnFriendly: false,
    timeoutMs: 10000,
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
  throw new Error("地名搜索失败。已优先尝试国内可访问的接口，也试了国际备用。");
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
