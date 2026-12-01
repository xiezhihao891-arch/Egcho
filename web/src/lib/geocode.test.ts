import { describe, expect, it } from "vitest";
import {
  GEOCODE_ENDPOINTS,
  parseNominatimHits,
  parseReverseLabel,
} from "./geocode";

describe("GEOCODE_ENDPOINTS", () => {
  it("tries the China-hosted Nominatim-compatible API before openstreetmap.org", () => {
    expect(GEOCODE_ENDPOINTS[0].id).toBe("mirror-earth");
    expect(GEOCODE_ENDPOINTS[0].cnFriendly).toBe(true);
    expect(GEOCODE_ENDPOINTS[0].reverse({ lat: 22.54, lon: 114.05 })).toContain(
      "api.mirror-earth.com/nominatim/reverse",
    );
    expect(GEOCODE_ENDPOINTS[0].search("福田")).toContain(
      "api.mirror-earth.com/nominatim/search",
    );
    expect(GEOCODE_ENDPOINTS.some((e) => e.id === "nominatim-osm")).toBe(true);
    expect(
      GEOCODE_ENDPOINTS.find((e) => e.id === "nominatim-osm")?.cnFriendly,
    ).toBe(false);
  });

  it("can bias search with a viewbox around a GPS point", () => {
    const url = GEOCODE_ENDPOINTS[0].search("南山区", { lat: 22.54, lon: 114.05 });
    expect(url).toContain("viewbox=");
    expect(url).toContain("114");
  });
});

describe("parseNominatimHits", () => {
  it("keeps only hits with real coordinates and does not invent names", () => {
    const hits = parseNominatimHits(
      [
        {
          display_name: "福田区, 深圳市, 广东省, 中国",
          lat: "22.53",
          lon: "114.06",
        },
        { display_name: "没有坐标的脏数据" },
        { lat: "not-a-number", lon: "114" },
      ],
      "福田",
    );
    expect(hits).toEqual([
      { name: "福田区, 深圳市, 广东省, 中国", coord: { lat: 22.53, lon: 114.06 } },
    ]);
  });

  it("returns an empty list for a non-array payload", () => {
    expect(parseNominatimHits({ error: "Unable to geocode" }, "x")).toEqual([]);
  });
});

describe("parseReverseLabel", () => {
  it("prefers the short name and ignores error payloads", () => {
    expect(
      parseReverseLabel({
        name: "福中社区",
        display_name: "福中社区, 莲花街道, 福田区, 深圳市",
      }),
    ).toBe("福中社区");
    expect(parseReverseLabel({ error: "Unable to geocode" })).toBeNull();
    expect(parseReverseLabel(null)).toBeNull();
  });
});
