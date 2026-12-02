import { describe, expect, it } from "vitest";
import {
  GEOCODE_ENDPOINTS,
  parseNominatimHits,
  parseReverseLabel,
  parseReversePlace,
} from "./geocode";

describe("GEOCODE_ENDPOINTS", () => {
  it("uses official Nominatim and does not call Amap, Tencent, or China-only mirrors", () => {
    expect(GEOCODE_ENDPOINTS[0].id).toBe("nominatim-osm");
    const reverse = GEOCODE_ENDPOINTS[0].reverse({ lat: 51.5074, lon: -0.1278 });
    expect(reverse).toContain("nominatim.openstreetmap.org/reverse");
    expect(GEOCODE_ENDPOINTS[0].search("Covent Garden")).toContain(
      "nominatim.openstreetmap.org/search",
    );
    const joined = GEOCODE_ENDPOINTS.map((e) => e.search("x") + e.reverse({ lat: 0, lon: 0 })).join(
      "\n",
    );
    expect(joined).not.toMatch(/mirror-earth|amap|autonavi|qq\.com|tencent/i);
  });

  it("can bias search with a viewbox around a GPS point", () => {
    const url = GEOCODE_ENDPOINTS[0].search("Covent Garden", { lat: 51.5074, lon: -0.1278 });
    expect(url).toContain("viewbox=");
    expect(url).toContain("-0.72780");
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

describe("parseReversePlace", () => {
  it("reads country code and city from Nominatim address details", () => {
    const place = parseReversePlace({
      name: "Shibuya",
      display_name: "Shibuya, Tokyo, Japan",
      address: { country_code: "jp", country: "Japan", city: "Tokyo" },
    });
    expect(place?.countryIso).toBe("JP");
    expect(place?.city).toBe("Tokyo");
  });
});
