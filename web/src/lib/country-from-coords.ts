import type { Coord } from "./geo";
import { normalizeIso } from "./emergency-numbers";

/** ISO 3166-1 alpha-2 from WGS-84 coordinates, computed on device. */
export async function countryIsoFromCoord(coord: Coord): Promise<string | null> {
  const { iso1A2Code } = await import("@rapideditor/country-coder");
  const raw = iso1A2Code([coord.lon, coord.lat]);
  if (typeof raw !== "string" || raw.length !== 2) return null;
  return normalizeIso(raw);
}
