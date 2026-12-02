import { describe, expect, it } from "vitest";
import {
  appleMapsDirectionsUrl,
  formatDistance,
  googleMapsDirectionsUrl,
  googleMapsPlaceUrl,
  haversineMeters,
  isValidCoord,
  mapsGeoUri,
  osmMapUrl,
  sortByDistance,
} from "./geo";

describe("haversineMeters", () => {
  it("is ~0 for the same point", () => {
    const p = { lat: 31.2304, lon: 121.4737 };
    expect(haversineMeters(p, p)).toBeLessThan(1e-6);
  });

  it("knows the distance from Shanghai Bund to People's Square is about 1.6 km", () => {
    const bund = { lat: 31.2404, lon: 121.4905 };
    const square = { lat: 31.2335, lon: 121.4752 };
    const d = haversineMeters(bund, square);
    expect(d).toBeGreaterThan(1400);
    expect(d).toBeLessThan(2000);
  });
});

describe("sortByDistance", () => {
  it("orders nearest first", () => {
    const items = [
      { id: "c", distanceMeters: 800 },
      { id: "a", distanceMeters: 50 },
      { id: "b", distanceMeters: 120 },
    ];
    expect(sortByDistance(items).map((x) => x.id)).toEqual(["a", "b", "c"]);
  });
});

describe("formatDistance", () => {
  it("uses meters under 1 km and km otherwise", () => {
    expect(formatDistance(0)).toBe("0 m");
    expect(formatDistance(119.4)).toBe("119 m");
    expect(formatDistance(1540)).toBe("1.5 km");
    expect(formatDistance(12500)).toBe("13 km");
  });
});

describe("isValidCoord", () => {
  it("rejects incomplete or out-of-range points", () => {
    expect(isValidCoord({ lat: 31, lon: 121 })).toBe(true);
    expect(isValidCoord({ lat: 91, lon: 0 })).toBe(false);
    expect(isValidCoord({ lat: 0, lon: 200 })).toBe(false);
    expect(isValidCoord(null)).toBe(false);
  });
});

describe("mapsGeoUri", () => {
  it("builds a geo intent with coordinates and name", () => {
    const uri = mapsGeoUri({ lat: 31.23, lon: 121.47 }, "测试酒吧");
    expect(uri.startsWith("geo:31.23,121.47?q=")).toBe(true);
    expect(uri).toContain(encodeURIComponent("31.23,121.47(测试酒吧)"));
  });
});

describe("international map links", () => {
  const coord = { lat: 51.5074, lon: -0.1278 };
  it("builds Google, Apple and OSM links in WGS-84, never Amap or Tencent", () => {
    const dir = googleMapsDirectionsUrl(coord, "Public Toilet");
    expect(dir.startsWith("https://www.google.com/maps/dir/?")).toBe(true);
    expect(dir).toContain("51.5074,-0.1278");
    expect(dir).toContain("travelmode=walking");
    expect(googleMapsPlaceUrl(coord, "Public Toilet")).toContain("google.com/maps/search");
    expect(appleMapsDirectionsUrl(coord, "Public Toilet")).toContain("maps.apple.com");
    expect(appleMapsDirectionsUrl(coord, "Public Toilet")).toContain("51.5074%2C-0.1278");
    expect(osmMapUrl(coord)).toContain("openstreetmap.org");
    const all = [dir, googleMapsPlaceUrl(coord, "x"), appleMapsDirectionsUrl(coord, "x"), osmMapUrl(coord), mapsGeoUri(coord, "x")].join("\n");
    expect(all).not.toMatch(/amap|autonavi|qq\.com|tencent|uri\.amap/i);
  });
});
