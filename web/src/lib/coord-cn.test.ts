import { describe, expect, it } from "vitest";
import {
  bd09ToGcj02,
  gcj02ToBd09,
  gcj02ToWgs84,
  outOfChina,
  wgs84ToGcj02,
} from "./coord-cn";
import { haversineMeters } from "./geo";

/** Published vector from the widely used eviltransform test (Shanghai). */
const SHANGHAI_WGS = { lat: 31.1774276, lon: 121.5272106 };
const SHANGHAI_GCJ = { lat: 31.17530398364597, lon: 121.531541859215 };

describe("GCJ-02 conversion", () => {
  it("matches a published Shanghai WGS-84 → GCJ-02 vector within 1 metre", () => {
    const gcj = wgs84ToGcj02(SHANGHAI_WGS);
    expect(haversineMeters(gcj, SHANGHAI_GCJ)).toBeLessThan(1);
  });

  it("inverts back to the original WGS-84 point within 0.2 metres", () => {
    const gcj = wgs84ToGcj02(SHANGHAI_WGS);
    const wgs = gcj02ToWgs84(gcj);
    expect(haversineMeters(wgs, SHANGHAI_WGS)).toBeLessThan(0.2);
  });

  it("leaves coordinates outside China unchanged", () => {
    const nyc = { lat: 40.7128, lon: -74.006 };
    expect(outOfChina(nyc)).toBe(true);
    expect(wgs84ToGcj02(nyc)).toEqual(nyc);
    expect(gcj02ToWgs84(nyc)).toEqual(nyc);
  });

  it("shifts a point inside China by more than 100 metres (offset is real)", () => {
    const gcj = wgs84ToGcj02(SHANGHAI_WGS);
    expect(haversineMeters(SHANGHAI_WGS, gcj)).toBeGreaterThan(100);
  });
});

describe("BD-09 conversion", () => {
  it("round-trips GCJ-02 → BD-09 → GCJ-02 within 0.5 metres", () => {
    const bd = gcj02ToBd09(SHANGHAI_GCJ);
    const gcj = bd09ToGcj02(bd);
    expect(haversineMeters(gcj, SHANGHAI_GCJ)).toBeLessThan(0.5);
  });
});
