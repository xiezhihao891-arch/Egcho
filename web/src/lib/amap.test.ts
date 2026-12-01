import { describe, expect, it } from "vitest";
import {
  amapMarkerUrl,
  amapNavigationUrl,
  amapText,
  explainAmapError,
  firstAmapPhoto,
  parseAmapLocation,
  placeFromAmapPoi,
  tagsFromAmapPoi,
} from "./amap";
import { haversineMeters } from "./geo";
import { wgs84ToGcj02 } from "./coord-cn";

describe("amapText", () => {
  it("treats 高德 empty-array strings as empty", () => {
    expect(amapText("")).toBe("");
    expect(amapText("[]")).toBe("");
    expect(amapText(["开门", "打烊"])).toBe("开门");
    expect(amapText("24小时")).toBe("24小时");
  });
});

describe("parseAmapLocation", () => {
  it("parses lng,lat in that order", () => {
    expect(parseAmapLocation("114.057868,22.543099")).toEqual({
      lon: 114.057868,
      lat: 22.543099,
    });
    expect(parseAmapLocation("[]")).toBeNull();
    expect(parseAmapLocation("")).toBeNull();
  });
});

describe("placeFromAmapPoi", () => {
  const originWgs = { lat: 22.543, lon: 114.058 };
  const originGcj = wgs84ToGcj02(originWgs);

  it("converts GCJ-02 to WGS-84 and measures distance in WGS-84", () => {
    const poi = {
      id: "B0001",
      name: "市民中心公共厕所",
      type: "生活服务;公厕;公共厕所",
      typecode: "200300",
      address: "福华路",
      cityname: "深圳市",
      adname: "福田区",
      location: `${originGcj.lon},${originGcj.lat}`,
      tel: "[]",
      biz_ext: { open_time: "24小时" },
      photos: [{ url: "https://store.is.autonavi.com/photo/abc.jpg" }],
    };
    const place = placeFromAmapPoi(poi, "toilet", originWgs);
    expect(place).not.toBeNull();
    if (!place) return;
    expect(place.source).toBe("amap");
    expect(place.id).toBe("amap:B0001");
    expect(place.named).toBe(true);
    expect(place.gcjLat).toBeCloseTo(originGcj.lat, 6);
    expect(place.gcjLon).toBeCloseTo(originGcj.lon, 6);
    // The WGS point should be near the phone GPS, not left on the GCJ point.
    expect(haversineMeters({ lat: place.lat, lon: place.lon }, originWgs)).toBeLessThan(2);
    expect(haversineMeters({ lat: place.lat, lon: place.lon }, originGcj)).toBeGreaterThan(50);
    expect(place.tags.opening_hours).toBe("24小时");
    expect(place.tags.phone).toBeUndefined();
    expect(place.photoHint?.url).toContain("autonavi.com");
    expect(place.photoHint?.attribution).toBe("高德地图");
  });

  it("does not invent a photo from a disallowed host", () => {
    const poi = {
      name: "某酒吧",
      typecode: "080304",
      location: "114.1,22.5",
      photos: [{ url: "https://example.com/random.jpg" }],
    };
    const place = placeFromAmapPoi(poi, "bar", originWgs);
    expect(place?.photoHint).toBeUndefined();
  });

  it("does not copy ratings into tags", () => {
    const tags = tagsFromAmapPoi(
      { name: "x", biz_ext: { rating: "4.8", cost: "88", open_time: "18:00-02:00" } },
      "bar",
    );
    expect(tags.opening_hours).toBe("18:00-02:00");
    expect(JSON.stringify(tags)).not.toMatch(/4\.8|88|rating|cost/);
  });
});

describe("firstAmapPhoto", () => {
  it("accepts official 高德 hosts only", () => {
    expect(
      firstAmapPhoto({
        photos: [{ url: "https://aos-comment.amap.com/foo.jpg" }],
      })?.url,
    ).toBe("https://aos-comment.amap.com/foo.jpg");
    expect(firstAmapPhoto({ photos: [] })).toBeNull();
    expect(firstAmapPhoto({ photos: "[]" })).toBeNull();
  });
});

describe("explainAmapError", () => {
  it("classifies invalid keys and quota distinctly", () => {
    const key = explainAmapError("INVALID_USER_KEY", "10001");
    expect(key.kind).toBe("key");
    expect(key.message).toMatch(/Web 服务/);
    const quota = explainAmapError("DAILY_QUERY_OVER_LIMIT", "10003");
    expect(quota.kind).toBe("quota");
  });
});

describe("高德 URI", () => {
  it("uses GCJ-02 lon,lat and marks the coordinate system", () => {
    const gcj = { lat: 22.543099, lon: 114.057868 };
    const marker = amapMarkerUrl(gcj, "市民中心");
    expect(marker.startsWith("https://uri.amap.com/marker?")).toBe(true);
    expect(marker).toContain("114.057868,22.543099");
    expect(marker).toContain("coordinate=gaode");
    expect(marker).toContain(encodeURIComponent("市民中心"));
    const nav = amapNavigationUrl(gcj, "市民中心");
    expect(nav.startsWith("https://uri.amap.com/navigation?")).toBe(true);
    expect(nav).toContain("coordinate=gaode");
    expect(nav).toContain("114.057868,22.543099");
  });
});
