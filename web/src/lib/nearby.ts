import type { Coord } from "./geo";
import type { GeocodeHit } from "./geocode";
import { reverseGeocode as reverseGeocodeOsm, searchPlace as searchPlaceOsm } from "./geocode";
import {
  AmapError,
  fetchNearbyAmap,
  reverseGeocodeAmap,
  searchPlaceAmap,
} from "./amap";
import {
  fetchNearbyPlaces,
  nearestByKind,
  overpassSourceLabel,
  type OsmPlace,
} from "./overpass";
import { loadAmapKey } from "./storage";

export type NearbySource = "amap" | "openstreetmap";

export type NearbyResult = {
  places: OsmPlace[];
  radiusM: number;
  source: NearbySource;
  sourceLabel: string;
  notice: string | null;
};

const NO_KEY_FAIL =
  "还没有填写高德 Web 服务 Key，备用的国际地图接口也连不上。要在大陆稳定使用，请到「设置」免费申请并填写你自己的高德「Web 服务」Key。官方接口 restapi.amap.com 在国内可直连，无需 VPN。我们不会内置别人的密钥。";

const NO_KEY_USED_OSM =
  "还没有填写高德 Web 服务 Key。当前用的是备用国际地图接口，在大陆常常连不上，也不能当作国内地图。要稳定使用，请到「设置」申请并填写你自己的免费高德 Web 服务 Key。";

export async function fetchNearby(coord: Coord): Promise<NearbyResult> {
  const key = loadAmapKey();
  if (key) {
    try {
      const result = await fetchNearbyAmap(coord, key);
      return {
        places: result.places,
        radiusM: result.radiusM,
        source: "amap",
        sourceLabel: "高德地图 Web 服务",
        notice: null,
      };
    } catch (err) {
      const amapMessage = err instanceof Error ? err.message : "高德查询失败";
      try {
        const osm = await fetchNearbyPlaces(coord);
        return {
          places: osm.places,
          radiusM: osm.radiusM,
          source: "openstreetmap",
          sourceLabel: overpassSourceLabel(osm.endpoint),
          notice: `高德查询没有成功（${amapMessage}）。已改用备用国际地图接口，在大陆可能不稳定。`,
        };
      } catch {
        throw new Error(`${amapMessage} 备用国际地图接口也连不上。`);
      }
    }
  }

  try {
    const osm = await fetchNearbyPlaces(coord);
    return {
      places: osm.places,
      radiusM: osm.radiusM,
      source: "openstreetmap",
      sourceLabel: overpassSourceLabel(osm.endpoint),
      notice: NO_KEY_USED_OSM,
    };
  } catch {
    throw new Error(NO_KEY_FAIL);
  }
}

export { nearestByKind };

export async function lookupLabel(coord: Coord): Promise<string | null> {
  const key = loadAmapKey();
  if (key) {
    try {
      const label = await reverseGeocodeAmap(coord, key);
      if (label) return label;
    } catch {
      // fall through
    }
  }
  try {
    return await reverseGeocodeOsm(coord);
  } catch {
    return null;
  }
}

export async function searchLocation(query: string, bias?: Coord): Promise<GeocodeHit[]> {
  const key = loadAmapKey();
  if (key) {
    try {
      const hits = await searchPlaceAmap(query, key, bias);
      if (hits.length) {
        return hits.map((h) => ({ name: h.name, coord: h.coord }));
      }
    } catch (err) {
      if (err instanceof AmapError && err.kind === "key") throw err;
      // try OSM
    }
  }
  try {
    return await searchPlaceOsm(query, bias);
  } catch (err) {
    if (key) throw err;
    throw new Error(
      "地名搜索失败。还没有填写高德 Key 时，备用接口在大陆常常连不上。请到设置里填写高德 Web 服务 Key 后再试。",
    );
  }
}
