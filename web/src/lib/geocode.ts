import type { Coord } from "./geo";

export type GeocodeHit = {
  name: string;
  coord: Coord;
};

const USER_AGENT = "Egcho/0.1.0 (https://github.com/xiezhihao891-arch/Egcho)";

export async function searchPlace(query: string): Promise<GeocodeHit[]> {
  const q = query.trim();
  if (!q) return [];
  const url =
    "https://nominatim.openstreetmap.org/search?" +
    new URLSearchParams({
      q,
      format: "jsonv2",
      addressdetails: "0",
      limit: "5",
    }).toString();
  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
  });
  if (!res.ok) throw new Error("地名搜索失败");
  const data = (await res.json()) as Array<{
    display_name?: string;
    lat?: string;
    lon?: string;
  }>;
  if (!Array.isArray(data)) return [];
  return data
    .map((item) => {
      const lat = Number(item.lat);
      const lon = Number(item.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      return {
        name: item.display_name || q,
        coord: { lat, lon },
      };
    })
    .filter((x): x is GeocodeHit => x !== null);
}

export async function reverseGeocode(coord: Coord): Promise<string | null> {
  const url =
    "https://nominatim.openstreetmap.org/reverse?" +
    new URLSearchParams({
      lat: String(coord.lat),
      lon: String(coord.lon),
      format: "jsonv2",
      zoom: "16",
    }).toString();
  try {
    const res = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { display_name?: string; name?: string };
    return data.name || data.display_name || null;
  } catch {
    return null;
  }
}
