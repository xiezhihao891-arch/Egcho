import { haversineMeters, isValidCoord, type Coord } from "./geo";
import { USER_AGENT, fetchWithTimeout, isAbortError } from "./http";

export type PlaceKind = "toilet" | "bar";

export type PlaceSource = "amap" | "openstreetmap";

export type PlacePhotoHint = {
  url: string;
  attribution: string;
  license?: string;
};

export type OsmPlace = {
  id: string;
  osmType?: "node" | "way" | "relation";
  osmId?: number;
  kind: PlaceKind;
  name: string;
  named: boolean;
  lat: number;
  lon: number;
  gcjLat?: number;
  gcjLon?: number;
  distanceMeters: number;
  tags: Record<string, string>;
  source: PlaceSource;
  photoHint?: PlacePhotoHint;
};

export type OverpassElement = {
  type?: string;
  id?: number;
  lat?: number;
  lon?: number;
  center?: { lat?: number; lon?: number };
  tags?: Record<string, string>;
};

const TOILET_AMENITIES = new Set(["toilets"]);
const BAR_AMENITIES = new Set(["bar", "pub"]);

/** Prefer instances reported reachable from mainland China, then official/EU fallbacks. */
export const OVERPASS_ENDPOINTS = [
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];

export const CN_FRIENDLY_OVERPASS = OVERPASS_ENDPOINTS[0];

export function overpassSourceLabel(endpoint: string): string {
  if (endpoint.includes("maps.mail.ru")) return "VK Maps Overpass（国内通常可访问）";
  if (endpoint.includes("overpass-api.de")) return "Overpass（overpass-api.de）";
  if (endpoint.includes("kumi.systems")) return "Overpass（kumi.systems）";
  if (endpoint.includes("private.coffee")) return "Overpass（private.coffee）";
  return "OpenStreetMap Overpass";
}

function timeoutForEndpoint(endpoint: string): number {
  return endpoint.includes("maps.mail.ru") ? 20000 : 12000;
}

export const SEARCH_RADII_M = [1500, 3000, 5000];
export const MAX_PER_KIND = 10;

export function classifyAmenity(
  amenity: string | undefined,
): PlaceKind | null {
  if (!amenity) return null;
  const value = amenity.trim().toLowerCase();
  if (TOILET_AMENITIES.has(value)) return "toilet";
  if (BAR_AMENITIES.has(value)) return "bar";
  return null;
}

export function displayName(
  kind: PlaceKind,
  tags: Record<string, string>,
): { name: string; named: boolean } {
  const raw =
    tags.name?.trim() ||
    tags["name:zh"]?.trim() ||
    tags["name:zh-Hans"]?.trim() ||
    tags["name:en"]?.trim() ||
    tags["name:zh-Hant"]?.trim() ||
    "";
  if (raw) return { name: raw, named: true };
  if (tags.operator?.trim()) {
    const op = tags.operator.trim();
    return {
      name: kind === "toilet" ? `${op} 公共厕所` : `${op} 酒吧`,
      named: true,
    };
  }
  return {
    name: kind === "toilet" ? "未命名公共厕所" : tags.amenity === "pub" ? "未命名酒馆" : "未命名酒吧",
    named: false,
  };
}

export function elementCoord(el: OverpassElement): Coord | null {
  if (Number.isFinite(el.lat) && Number.isFinite(el.lon)) {
    return { lat: el.lat as number, lon: el.lon as number };
  }
  const c = el.center;
  if (c && Number.isFinite(c.lat) && Number.isFinite(c.lon)) {
    return { lat: c.lat as number, lon: c.lon as number };
  }
  return null;
}

export function parseOverpassElements(
  elements: OverpassElement[] | undefined,
  origin: Coord,
): OsmPlace[] {
  if (!Array.isArray(elements) || !isValidCoord(origin)) return [];
  const seen = new Set<string>();
  const places: OsmPlace[] = [];
  for (const el of elements) {
    if (!el || typeof el !== "object") continue;
    const tags = el.tags && typeof el.tags === "object" ? { ...el.tags } : {};
    const kind = classifyAmenity(tags.amenity);
    if (!kind) continue;
    const coord = elementCoord(el);
    if (!coord) continue;
    const osmType = (
      el.type === "way" || el.type === "relation" || el.type === "node"
        ? el.type
        : "node"
    ) as OsmPlace["osmType"];
    const osmId = typeof el.id === "number" ? el.id : 0;
    const id = `${osmType}/${osmId}`;
    if (seen.has(id)) continue;
    seen.add(id);
    const { name, named } = displayName(kind, tags);
    places.push({
      id,
      osmType,
      osmId,
      kind,
      name,
      named,
      lat: coord.lat,
      lon: coord.lon,
      distanceMeters: haversineMeters(origin, coord),
      tags,
      source: "openstreetmap",
    });
  }
  places.sort((a, b) => a.distanceMeters - b.distanceMeters);
  return places;
}

export function nearestByKind(
  places: OsmPlace[],
  limit = MAX_PER_KIND,
): { toilets: OsmPlace[]; bars: OsmPlace[] } {
  const toilets = places.filter((p) => p.kind === "toilet").slice(0, limit);
  const bars = places.filter((p) => p.kind === "bar").slice(0, limit);
  return { toilets, bars };
}

export function buildOverpassQuery(origin: Coord, radiusM: number): string {
  const { lat, lon } = origin;
  const r = Math.round(radiusM);
  return [
    "[out:json][timeout:25];",
    "(",
    `  node["amenity"="toilets"](around:${r},${lat},${lon});`,
    `  way["amenity"="toilets"](around:${r},${lat},${lon});`,
    `  node["amenity"="bar"](around:${r},${lat},${lon});`,
    `  way["amenity"="bar"](around:${r},${lat},${lon});`,
    `  node["amenity"="pub"](around:${r},${lat},${lon});`,
    `  way["amenity"="pub"](around:${r},${lat},${lon});`,
    ");",
    "out center tags;",
  ].join("\n");
}

export async function postOverpass(
  endpoint: string,
  query: string,
): Promise<{ elements?: OverpassElement[] }> {
  let res: Response;
  try {
    res = await fetchWithTimeout(
      endpoint,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          Accept: "application/json",
          "User-Agent": USER_AGENT,
        },
        body: new URLSearchParams({ data: query }).toString(),
      },
      timeoutForEndpoint(endpoint),
    );
  } catch (err) {
    if (isAbortError(err)) throw new Error("地图接口超时");
    throw err;
  }
  if (!res.ok) {
    throw new Error(`Overpass ${res.status}`);
  }
  const text = await res.text();
  if (text.trim().startsWith("<") || text.includes("502 Gateway")) {
    throw new Error("地图接口暂时繁忙");
  }
  try {
    return JSON.parse(text) as { elements?: OverpassElement[] };
  } catch {
    throw new Error("地图接口返回了无法解析的内容");
  }
}

export async function fetchNearbyPlaces(
  origin: Coord,
  options?: { radii?: number[]; endpoints?: string[] },
): Promise<{
  places: OsmPlace[];
  radiusM: number;
  endpoint: string;
}> {
  const radii = options?.radii ?? SEARCH_RADII_M;
  const endpoints = options?.endpoints ?? OVERPASS_ENDPOINTS;
  let lastError: unknown;
  for (const radiusM of radii) {
    const query = buildOverpassQuery(origin, radiusM);
    for (const endpoint of endpoints) {
      try {
        const data = await postOverpass(endpoint, query);
        const places = parseOverpassElements(data.elements, origin);
        const { toilets, bars } = nearestByKind(places, MAX_PER_KIND);
        if (toilets.length + bars.length > 0 || radiusM === radii[radii.length - 1]) {
          return { places, radiusM, endpoint };
        }
        // empty at this radius — try a larger one, no need to hit other mirrors
        lastError = null;
        break;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError == null) {
      // empty but request succeeded; expand radius
      continue;
    }
  }
  const detail =
    lastError instanceof Error ? lastError.message : "无法连接到地图接口";
  throw new Error(
    `附近的地点暂时查不到（${detail}）。已经优先尝试国内通常可访问的 OpenStreetMap 接口，也试了国际备用。请稍后重试。`,
  );
}
