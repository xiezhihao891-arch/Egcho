import { describe, expect, it } from "vitest";
import { factsFromTags, groundTextForModel } from "./facts";
import type { OsmPlace } from "./overpass";

const base: OsmPlace = {
  id: "node/1",
  osmType: "node",
  osmId: 1,
  kind: "toilet",
  name: "未命名公共厕所",
  named: false,
  lat: 31.23,
  lon: 121.47,
  distanceMeters: 80,
  tags: {},
  source: "openstreetmap",
};

describe("factsFromTags", () => {
  it("only reports facts present in tags", () => {
    expect(factsFromTags(base)).toEqual([]);
    const facts = factsFromTags({
      ...base,
      tags: {
        fee: "no",
        wheelchair: "yes",
        opening_hours: "24/7",
        changing_table: "yes",
      },
    });
    expect(facts.map((f) => f.value)).toEqual([
      "全天开放",
      "免费",
      "有无障碍设施",
      "有尿布台",
    ]);
  });
});

describe("groundTextForModel", () => {
  it("states when a name is unknown instead of inventing one", () => {
    const text = groundTextForModel(base);
    expect(text).toContain("未知（OSM 未标注名称）");
    expect(text).not.toContain("人民公园公厕");
  });
});
