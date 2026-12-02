import { describe, expect, it } from "vitest";
import { countryIsoFromCoord } from "./country-from-coords";

describe("countryIsoFromCoord", () => {
  it("maps well-known WGS-84 points to ISO country codes offline", async () => {
    expect(await countryIsoFromCoord({ lat: 35.681, lon: 139.767 })).toBe("JP");
    expect(await countryIsoFromCoord({ lat: 51.5074, lon: -0.1278 })).toBe("GB");
    expect(await countryIsoFromCoord({ lat: 40.7128, lon: -74.006 })).toBe("US");
    expect(await countryIsoFromCoord({ lat: 48.8566, lon: 2.3522 })).toBe("FR");
  });

  it("does not invent a country in the open ocean", async () => {
    expect(await countryIsoFromCoord({ lat: 0, lon: 0 })).toBeNull();
  });
});
