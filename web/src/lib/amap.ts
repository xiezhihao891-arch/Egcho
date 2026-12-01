/**
 * Official 高德 Web 服务 client (restapi.amap.com).
 * Requires the user's own Web 服务 Key. Never embed someone else's key.
 * POI coordinates from 高德 are GCJ-02; phone GPS is WGS-84.
 */

import { haversineMeters, isValidCoord, type Coord } from "./geo";
import { USER_AGENT, fetchWithTimeout, isAbortError } from "./http";
import { gcj02ToWgs84, wgs84ToGcj02 } from "./coord-cn";
import type { PlaceKind } from "./overpass";
import type { OsmPlace } from "./overpass";
import { isAllowedAmapPhotoUrl } from "./photos";

export const AMAP_WEB_BASE = "https://restapi.amap.com";
export const AMAP_CONSOLE_KEY_URL = "https://console.amap.com/dev/key/app";
export const AMAP_KEY_GUIDE_URL =
  "https://lbs.amap.com/api/webservice/create-project-and-key";

/** Official POI typecodes: 生活服务 / 公共厕所, 娱乐场所 / 酒吧. */
export const AMAP_TOILET_TYPES = "200300";
export const AMAP_BAR_TYPES = "080304";

export const AMAP_SEARCH_RADII_M = [5000, 15000];
export const AMAP_MAX_PER_KIND = 10;

export type AmapFatalKind = "key" | "quota" | "network" | "other";

export class AmapError extends Error {
  kind: AmapFatalKind;
  infocode: string;
  constructor(message: string, kind: AmapFatalKind, infocode = "") {
    super(message);
    this.name = "AmapError";
    this.kind = kind;
    this.infocode = infocode;
  }
}

export function isFatalAmapKeyError(err: unknown): boolean {
  return err instanceof AmapError && err.kind === "key";
}

type AmapPoi = {
  id?: string;
  name?: unknown;
  type?: unknown;
  typecode?: unknown;
  address?: unknown;
  location?: unknown;
  tel?: unknown;
  distance?: unknown;
  pname?: unknown;
  cityname?: unknown;
  adname?: unknown;
  business_area?: unknown;
  biz_ext?: {
    open_time?: unknown;
    rating?: unknown;
    cost?: unknown;
  };
  photos?: unknown;
};

type AmapJson = {
  status?: string;
  info?: string;
  infocode?: string;
  count?: string;
  pois?: AmapPoi[] | string;
  geocodes?: Array<{ location?: unknown; formatted_address?: unknown; name?: unknown }> | string;
  regeocode?: {
    formatted_address?: unknown;
  };
};

/** 高德 often returns [] as an empty string. */
export function amapText(value: unknown): string {
  if (typeof value === "string") {
    const v = value.trim();
    if (!v || v === "[]" || v === "[]") return "";
    return v;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const t = amapText(item);
      if (t) return t;
    }
  }
  return "";
}

export function parseAmapLocation(raw: unknown): Coord | null {
  const text = amapText(raw);
  if (!text) return null;
  const parts = text.split(",");
  if (parts.length < 2) return null;
  const lon = Number(parts[0]);
  const lat = Number(parts[1]);
  const coord = { lat, lon };
  return isValidCoord(coord) ? coord : null;
}

export function explainAmapError(info: string, infocode: string): AmapError {
  const code = (infocode || "").trim();
  const keyCodes = new Set(["10001", "10005", "10006", "10007", "10009", "10013", "10014", "20000", "20001"]);
  const quotaCodes = new Set(["10003", "10004", "10010", "10016", "10019", "10020", "10021", "10026", "10029"]);
  let message: string;
  let kind: AmapFatalKind;
  if (keyCodes.has(code)) {
    kind = "key";
    message =
      "高德 Key 无效、类型不对或已被停用。请到高德开放平台申请「Web 服务」类型的 Key（不要用 Android 或 JS 地图 Key），再粘贴到设置里。";
  } else if (quotaCodes.has(code)) {
    kind = "quota";
    message = "这把高德 Key 的查询次数已用完，或访问过于频繁。个人认证的搜索配额大约每月 5,000 次，请稍后再试。";
  } else {
    kind = "other";
    message = `高德接口返回错误：${info || "未知错误"}${code ? `（${code}）` : ""}。`;
  }
  return new AmapError(message, kind, code);
}

function assertAmapOk(json: AmapJson): void {
  if (json.status === "1") return;
  throw explainAmapError(amapText(json.info), amapText(json.infocode));
}

async function amapGet(path: string, params: Record<string, string>, key: string, timeoutMs = 15000): Promise<AmapJson> {
  const query = new URLSearchParams({ ...params, key });
  const url = `${AMAP_WEB_BASE}${path}?${query.toString()}`;
  let res: Response;
  try {
    res = await fetchWithTimeout(
      url,
      {
        headers: {
          Accept: "application/json",
          "User-Agent": USER_AGENT,
        },
      },
      timeoutMs,
    );
  } catch (err) {
    if (isAbortError(err)) {
      throw new AmapError("连接高德地图超时。请检查网络后重试。", "network");
    }
    throw new AmapError("连不上高德地图接口 restapi.amap.com。", "network");
  }
  if (!res.ok) {
    throw new AmapError(`高德接口 HTTP ${res.status}。`, res.status >= 500 ? "network" : "other");
  }
  const json = (await res.json()) as AmapJson;
  assertAmapOk(json);
  return json;
}

function poiList(json: AmapJson): AmapPoi[] {
  return Array.isArray(json.pois) ? json.pois : [];
}

export function tagsFromAmapPoi(poi: AmapPoi, kind: PlaceKind): Record<string, string> {
  const tags: Record<string, string> = {};
  const name = amapText(poi.name);
  if (name) tags.name = name;
  tags.amenity = kind === "toilet" ? "toilets" : "bar";
  const typeName = amapText(poi.type);
  if (typeName) tags.amap_type = typeName;
  const typecode = amapText(poi.typecode);
  if (typecode) tags.amap_typecode = typecode;
  const address = [amapText(poi.pname), amapText(poi.cityname), amapText(poi.adname), amapText(poi.address)]
    .filter(Boolean)
    .join("");
  if (amapText(poi.address) || amapText(poi.adname)) {
    tags["addr:full"] = [amapText(poi.cityname), amapText(poi.adname), amapText(poi.address)]
      .filter(Boolean)
      .join("");
  } else if (address) {
    tags["addr:full"] = address;
  }
  const tel = amapText(poi.tel);
  if (tel && tel !== "[]") tags.phone = tel;
  const hours = amapText(poi.biz_ext?.open_time);
  if (hours) tags.opening_hours = hours;
  const area = amapText(poi.business_area);
  if (area) tags.business_area = area;
  // Ratings and prices are omitted: they may be stale or missing, and we never invent them.
  return tags;
}

export function firstAmapPhoto(poi: AmapPoi): { url: string; attribution: string } | null {
  const photos = poi.photos;
  if (!Array.isArray(photos)) return null;
  for (const item of photos) {
    if (!item || typeof item !== "object") continue;
    const url = amapText((item as { url?: unknown }).url);
    if (url && isAllowedAmapPhotoUrl(url)) {
      return { url, attribution: "高德地图" };
    }
  }
  return null;
}

export function placeFromAmapPoi(
  poi: AmapPoi,
  kind: PlaceKind,
  originWgs: Coord,
): OsmPlace | null {
  const gcj = parseAmapLocation(poi.location);
  if (!gcj) return null;
  const wgs = gcj02ToWgs84(gcj);
  const name = amapText(poi.name);
  const id = amapText(poi.id) || `${gcj.lon.toFixed(6)},${gcj.lat.toFixed(6)}`;
  const photo = firstAmapPhoto(poi);
  return {
    id: `amap:${id}`,
    kind,
    name: name || (kind === "toilet" ? "未命名公共厕所" : "未命名酒吧"),
    named: Boolean(name),
    lat: wgs.lat,
    lon: wgs.lon,
    gcjLat: gcj.lat,
    gcjLon: gcj.lon,
    distanceMeters: haversineMeters(originWgs, wgs),
    tags: tagsFromAmapPoi(poi, kind),
    source: "amap",
    photoHint: photo ?? undefined,
  };
}

async function aroundOnce(
  originGcj: Coord,
  originWgs: Coord,
  kind: PlaceKind,
  types: string,
  keywords: string,
  radius: number,
  key: string,
): Promise<OsmPlace[]> {
  const params: Record<string, string> = {
    location: `${originGcj.lon},${originGcj.lat}`,
    types,
    radius: String(radius),
    sortrule: "distance",
    offset: "25",
    page: "1",
    extensions: "all",
  };
  if (keywords) params.keywords = keywords;
  const json = await amapGet("/v3/place/around", params, key);
  const places: OsmPlace[] = [];
  for (const poi of poiList(json)) {
    const place = placeFromAmapPoi(poi, kind, originWgs);
    if (place) places.push(place);
  }
  return places;
}

export async function searchAmapAroundKind(
  originWgs: Coord,
  kind: PlaceKind,
  key: string,
): Promise<{ places: OsmPlace[]; radiusM: number }> {
  const originGcj = wgs84ToGcj02(originWgs);
  const types = kind === "toilet" ? AMAP_TOILET_TYPES : AMAP_BAR_TYPES;
  const keywords = kind === "toilet" ? "公共厕所" : "酒吧";
  let last: OsmPlace[] = [];
  let usedRadius = AMAP_SEARCH_RADII_M[0];
  for (const radius of AMAP_SEARCH_RADII_M) {
    usedRadius = radius;
    last = await aroundOnce(originGcj, originWgs, kind, types, "", radius, key);
    if (last.length === 0) {
      last = await aroundOnce(originGcj, originWgs, kind, types, keywords, radius, key);
    }
    if (last.length >= 3) break;
  }
  last.sort((a, b) => a.distanceMeters - b.distanceMeters);
  return { places: last.slice(0, AMAP_MAX_PER_KIND), radiusM: usedRadius };
}

export async function fetchNearbyAmap(
  originWgs: Coord,
  key: string,
): Promise<{ places: OsmPlace[]; radiusM: number }> {
  const [toilets, bars] = await Promise.all([
    searchAmapAroundKind(originWgs, "toilet", key),
    searchAmapAroundKind(originWgs, "bar", key),
  ]);
  const radiusM = Math.max(toilets.radiusM, bars.radiusM);
  const seen = new Set<string>();
  const places: OsmPlace[] = [];
  for (const p of [...toilets.places, ...bars.places]) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    places.push(p);
  }
  places.sort((a, b) => a.distanceMeters - b.distanceMeters);
  return { places, radiusM };
}

export async function reverseGeocodeAmap(coordWgs: Coord, key: string): Promise<string | null> {
  const gcj = wgs84ToGcj02(coordWgs);
  const json = await amapGet("/v3/geocode/regeo", {
    location: `${gcj.lon},${gcj.lat}`,
    extensions: "base",
  }, key);
  const label = amapText(json.regeocode?.formatted_address);
  return label || null;
}

export type AmapSearchHit = {
  name: string;
  coord: Coord; // WGS-84
  gcj: Coord;
};

export async function searchPlaceAmap(
  query: string,
  key: string,
  bias?: Coord,
): Promise<AmapSearchHit[]> {
  const q = query.trim();
  if (!q) return [];
  const params: Record<string, string> = {
    keywords: q,
    offset: "8",
    page: "1",
    extensions: "base",
  };
  if (bias && isValidCoord(bias)) {
    const gcj = wgs84ToGcj02(bias);
    params.location = `${gcj.lon},${gcj.lat}`;
    params.sortrule = "distance";
  }
  const json = await amapGet("/v3/place/text", params, key);
  const hits: AmapSearchHit[] = [];
  for (const poi of poiList(json)) {
    const gcj = parseAmapLocation(poi.location);
    if (!gcj) continue;
    const name =
      amapText(poi.name) ||
      [amapText(poi.cityname), amapText(poi.adname), amapText(poi.address)].filter(Boolean).join("");
    if (!name) continue;
    hits.push({ name, gcj, coord: gcj02ToWgs84(gcj) });
  }
  if (hits.length) return hits;

  const geo = await amapGet("/v3/geocode/geo", { address: q }, key);
  const geocodes = Array.isArray(geo.geocodes) ? geo.geocodes : [];
  for (const item of geocodes) {
    const gcj = parseAmapLocation(item.location);
    if (!gcj) continue;
    const name = amapText(item.formatted_address) || amapText(item.name) || q;
    hits.push({ name, gcj, coord: gcj02ToWgs84(gcj) });
  }
  return hits;
}

export function amapMarkerUrl(gcj: Coord, name: string): string {
  const params = new URLSearchParams({
    name,
    src: "Egcho",
    coordinate: "gaode",
    callnative: "1",
  });
  // Keep the comma in position unescaped, matching 高德 URI examples.
  return `https://uri.amap.com/marker?position=${gcj.lon},${gcj.lat}&${params.toString()}`;
}

export function amapNavigationUrl(gcj: Coord, name: string): string {
  const params = new URLSearchParams({
    mode: "walking",
    src: "Egcho",
    coordinate: "gaode",
    callnative: "1",
  });
  return `https://uri.amap.com/navigation?to=${gcj.lon},${gcj.lat},${encodeURIComponent(name)}&${params.toString()}`;
}

export async function fetchAmapStaticMap(gcj: Coord, key: string): Promise<string | null> {
  const loc = `${gcj.lon},${gcj.lat}`;
  const params = new URLSearchParams({
    location: loc,
    zoom: "16",
    size: "640*400",
    scale: "2",
    markers: `mid,0xFF4E1A,A:${loc}`,
    key,
  });
  const url = `${AMAP_WEB_BASE}/v3/staticmap?${params.toString()}`;
  try {
    const res = await fetchWithTimeout(
      url,
      { headers: { "User-Agent": USER_AGENT, Accept: "image/*" } },
      12000,
    );
    if (!res.ok) return null;
    const type = res.headers.get("content-type") || "";
    if (!type.startsWith("image/")) return null;
    const blob = await res.blob();
    if (!blob.size) return null;
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}
