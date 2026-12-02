import { describe, expect, it } from "vitest";
import {
  OVERPASS_ENDPOINTS,
  buildOverpassQuery,
  classifyAmenity,
  displayName,
  nearestByKind,
  overpassSourceLabel,
  parseOverpassElements,
  type OverpassElement,
} from "./overpass";

const origin = { lat: 31.23, lon: 121.47 };

describe("classifyAmenity", () => {
  it("maps toilets, bars and pubs only", () => {
    expect(classifyAmenity("toilets")).toBe("toilet");
    expect(classifyAmenity("bar")).toBe("bar");
    expect(classifyAmenity("pub")).toBe("bar");
    expect(classifyAmenity("biergarten")).toBe("bar");
    expect(classifyAmenity("restaurant")).toBeNull();
    expect(classifyAmenity("cafe")).toBeNull();
    expect(classifyAmenity(undefined)).toBeNull();
  });
});

describe("parseOverpassElements", () => {
  const elements: OverpassElement[] = [
    {
      type: "node",
      id: 1,
      lat: 31.2305,
      lon: 121.4704,
      tags: { amenity: "toilets", name: "近处公厕", fee: "no" },
    },
    {
      type: "way",
      id: 2,
      center: { lat: 31.24, lon: 121.48 },
      tags: { amenity: "bar", name: "远处酒吧" },
    },
    {
      type: "node",
      id: 3,
      lat: 31.231,
      lon: 121.471,
      tags: { amenity: "pub", name: "中间酒馆" },
    },
    {
      type: "node",
      id: 4,
      lat: 31.23,
      lon: 121.47,
      tags: { amenity: "restaurant", name: "不应出现" },
    },
    {
      type: "node",
      id: 5,
      tags: { amenity: "toilets", name: "没有坐标" },
    },
    {
      type: "node",
      id: 1,
      lat: 31.2305,
      lon: 121.4704,
      tags: { amenity: "toilets", name: "重复" },
    },
  ];

  it("keeps only toilets/bars/pubs, uses way centers, drops invalid, de-dupes, sorts by distance", () => {
    const places = parseOverpassElements(elements, origin);
    expect(places.map((p) => p.id)).toEqual(["node/1", "node/3", "way/2"]);
    expect(places[0].name).toBe("近处公厕");
    expect(places[0].kind).toBe("toilet");
    expect(places[0].distanceMeters).toBeLessThan(places[1].distanceMeters);
    expect(places[1].kind).toBe("bar");
    expect(places[2].name).toBe("远处酒吧");
    expect(places.some((p) => p.name === "不应出现" || p.name === "没有坐标" || p.name === "重复")).toBe(false);
  });
});

describe("displayName", () => {
  it("does not invent a proper name when OSM has none", () => {
    expect(displayName("toilet", {}).name).toBe("未命名公共厕所");
    expect(displayName("toilet", {}).named).toBe(false);
    expect(displayName("bar", { operator: "市容所" }).name).toBe("市容所 酒吧");
    expect(displayName("bar", { name: "Night Owl" }).named).toBe(true);
  });
});

describe("nearestByKind", () => {
  it("splits and caps each section by nearest", () => {
    const places = parseOverpassElements(
      Array.from({ length: 12 }, (_, i) => ({
        type: "node",
        id: i + 1,
        lat: 31.23 + i * 0.001,
        lon: 121.47,
        tags: { amenity: i < 6 ? "toilets" : "bar", name: `P${i}` },
      })),
      origin,
    );
    const { toilets, bars } = nearestByKind(places, 3);
    expect(toilets).toHaveLength(3);
    expect(bars).toHaveLength(3);
    expect(toilets[0].distanceMeters).toBeLessThan(toilets[2].distanceMeters);
    expect(bars[0].name).toBe("P6");
  });
});

describe("buildOverpassQuery", () => {
  it("requests toilets, bars and pubs around the GPS point", () => {
    const q = buildOverpassQuery(origin, 1500);
    expect(q).toContain('node["amenity"="toilets"](around:1500,31.23,121.47)');
    expect(q).toContain('node["amenity"="bar"]');
    expect(q).toContain('node["amenity"="pub"]');
    expect(q).toContain('node["amenity"="biergarten"]');
    expect(q).toContain("out center tags;");
  });
});

describe("OVERPASS_ENDPOINTS", () => {
  it("uses official public Overpass first, with no China-only or commercial map hosts", () => {
    expect(OVERPASS_ENDPOINTS[0]).toBe("https://overpass-api.de/api/interpreter");
    expect(OVERPASS_ENDPOINTS.join(" ")).not.toMatch(/mail\.ru|amap|qq\.com|autonavi/);
    expect(overpassSourceLabel(OVERPASS_ENDPOINTS[0])).toContain("overpass-api.de");
  });
});
