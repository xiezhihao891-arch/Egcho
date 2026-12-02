import type { Coord } from "./geo";
import type { GeocodeHit } from "./geocode";
import { reverseGeocode, searchPlace } from "./geocode";
import {
  fetchNearbyPlaces,
  nearestByKind,
  overpassSourceLabel,
  type OsmPlace,
} from "./overpass";

export type NearbySource = "openstreetmap";

export type NearbyResult = {
  places: OsmPlace[];
  radiusM: number;
  source: NearbySource;
  sourceLabel: string;
  notice: string | null;
};

export async function fetchNearby(coord: Coord): Promise<NearbyResult> {
  try {
    const osm = await fetchNearbyPlaces(coord);
    return {
      places: osm.places,
      radiusM: osm.radiusM,
      source: "openstreetmap",
      sourceLabel: overpassSourceLabel(osm.endpoint),
      notice: null,
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : "查找失败";
    throw new Error(
      `${detail} OpenStreetMap 的查询接口有时会比较慢或暂时不可用，请稍后再试。查找附近不需要地图 Key。`,
    );
  }
}

export { nearestByKind };

export async function lookupLabel(coord: Coord): Promise<string | null> {
  try {
    return await reverseGeocode(coord);
  } catch {
    return null;
  }
}

export async function searchLocation(query: string, bias?: Coord): Promise<GeocodeHit[]> {
  try {
    return await searchPlace(query, bias);
  } catch {
    throw new Error("地名搜索失败。请检查网络后换个地名再试。");
  }
}
