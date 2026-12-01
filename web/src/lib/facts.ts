import type { OsmPlace } from "./overpass";

export type Fact = {
  key: string;
  label: string;
  value: string;
};

const WHEELCHAIR: Record<string, string> = {
  yes: "有无障碍设施",
  no: "无障碍情况：无",
  limited: "无障碍情况：有限",
  designated: "设有无障碍设施",
};

const FEE: Record<string, string> = {
  yes: "收费",
  no: "免费",
  unknown: "是否收费：未知",
};

function yn(map: Record<string, string>, raw?: string): string | null {
  if (!raw) return null;
  return map[raw.trim().toLowerCase()] ?? null;
}

function humanHours(raw?: string): string | null {
  if (!raw) return null;
  const v = raw.trim();
  if (!v) return null;
  if (v === "24/7") return "全天开放";
  return `开放时间：${v}`;
}

function accessText(raw?: string): string | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase();
  const map: Record<string, string> = {
    public: "对公众开放",
    yes: "对公众开放",
    permissive: "通常允许使用",
    customers: "仅顾客使用",
    private: "不向公众开放",
    no: "不向公众开放",
  };
  return map[v] ?? `使用权限：${raw.trim()}`;
}

/** Structured facts taken only from OSM tags. Unknown keys are skipped, never invented. */
export function factsFromTags(place: Pick<OsmPlace, "kind" | "tags">): Fact[] {
  const t = place.tags;
  const facts: Fact[] = [];
  const add = (key: string, label: string, value: string | null | undefined) => {
    if (value && value.trim()) facts.push({ key, label, value: value.trim() });
  };

  add("opening_hours", "开放时间", humanHours(t.opening_hours));
  const fee = yn(FEE, t.fee);
  add("fee", "费用", fee ?? (t.charge ? `收费：${t.charge}` : null));
  add("wheelchair", "无障碍", yn(WHEELCHAIR, t.wheelchair));
  if (t["wheelchair:description"]) {
    add("wheelchair_desc", "无障碍说明", t["wheelchair:description"]);
  }
  const changing = t.changing_table || t["toilets:changing_table"] || t.diaper;
  if (changing) {
    const v = changing.toLowerCase();
    add(
      "changing_table",
      "尿布台",
      v === "yes" ? "有尿布台" : v === "no" ? "无尿布台" : `尿布台：${changing}`,
    );
  }
  if (t.female === "yes" && t.male === "yes") add("gender", "性别", "男女都有");
  else if (t.unisex === "yes") add("gender", "性别", "男女共用");
  else if (t.female === "yes") add("gender", "性别", "女厕");
  else if (t.male === "yes") add("gender", "性别", "男厕");
  add("access", "使用权限", accessText(t.access) ?? accessText(t["toilets:access"]));
  add("operator", "运营方", t.operator);
  add("brand", "品牌", t.brand);
  if (t.outdoor_seating === "yes") add("outdoor", "座位", "有户外座位");
  else if (t.outdoor_seating === "no") add("outdoor", "座位", "无户外座位");
  if (t.drinking_water === "yes") add("water", "饮水", "有饮用水");
  add("cuisine", "菜式", t.cuisine);
  add("brewery", "酿造", t.brewery);
  if (t.smoking === "no") add("smoking", "吸烟", "禁止吸烟");
  else if (t.smoking === "yes" || t.smoking === "outside") {
    add("smoking", "吸烟", t.smoking === "outside" ? "户外可吸烟" : "可吸烟");
  }
  add("website", "网站", t.website || t["contact:website"]);
  add("phone", "电话", t.phone || t["contact:phone"]);
  add("addr", "地址", formatAddress(t));
  add("toilets_disposal", "类型", disposalText(t["toilets:disposal"]));
  if (t.lit === "yes") add("lit", "照明", "有照明");
  if (t.supervised === "yes") add("supervised", "管理", "有人看管");
  return facts;
}

function disposalText(raw?: string): string | null {
  if (!raw) return null;
  const map: Record<string, string> = {
    flush: "冲水",
    pitlatrine: "旱厕",
    chemical: "化学处理",
  };
  return map[raw.toLowerCase()] ?? raw;
}

function formatAddress(t: Record<string, string>): string | null {
  const parts = [
    t["addr:full"],
    [t["addr:city"], t["addr:district"], t["addr:street"], t["addr:housenumber"]]
      .filter(Boolean)
      .join(""),
    t["addr:place"],
  ].filter((p) => p && p.trim());
  return parts[0] || null;
}

/** Compact, factual lines for the model. No guessed values. */
export function groundTextForModel(place: OsmPlace): string {
  const facts = factsFromTags(place);
  const sourceLabel = place.source === "amap" ? "高德地图" : "OpenStreetMap";
  const unnamed =
    place.source === "amap" ? "未知（高德未标注名称）" : "未知（OSM 未标注名称）";
  const lines = [
    `名称：${place.named ? place.name : unnamed}`,
    `类型：${place.kind === "toilet" ? "公共厕所" : place.tags.amenity === "pub" ? "酒馆/pub" : "酒吧"}`,
    `${sourceLabel}：${place.id}`,
    `坐标：${place.lat.toFixed(6)}, ${place.lon.toFixed(6)}`,
    `距离（直线）：${Math.round(place.distanceMeters)} 米`,
  ];
  if (facts.length === 0) {
    lines.push("已核实标签：无更多可用标签。");
  } else {
    lines.push("已核实标签：");
    for (const f of facts) lines.push(`- ${f.label}：${f.value}`);
  }
  const leftover = interestingRawTags(place.tags, facts);
  if (leftover.length) {
    lines.push("其他原始标签：");
    for (const [k, v] of leftover) lines.push(`- ${k}=${v}`);
  }
  return lines.join("\n");
}

const SKIP_RAW = new Set([
  "name",
  "name:zh",
  "name:zh-Hans",
  "name:zh-Hant",
  "name:en",
  "amenity",
  "amap_typecode",
  "amap_type",
  "wikidata",
  "wikipedia",
  "wikimedia_commons",
  "image",
  "image:0",
  "photo",
  "source",
  "source:name",
  "mapillary",
  "check_date",
  "survey:date",
]);

function interestingRawTags(
  tags: Record<string, string>,
  used: Fact[],
): Array<[string, string]> {
  const usedKeys = new Set(used.map((f) => f.key));
  // already captured conceptually
  const captured = new Set([
    "opening_hours",
    "fee",
    "charge",
    "wheelchair",
    "wheelchair:description",
    "changing_table",
    "toilets:changing_table",
    "diaper",
    "female",
    "male",
    "unisex",
    "access",
    "toilets:access",
    "operator",
    "brand",
    "outdoor_seating",
    "drinking_water",
    "cuisine",
    "brewery",
    "smoking",
    "website",
    "contact:website",
    "phone",
    "contact:phone",
    "addr:full",
    "addr:city",
    "addr:district",
    "addr:street",
    "addr:housenumber",
    "addr:place",
    "toilets:disposal",
    "lit",
    "supervised",
  ]);
  const out: Array<[string, string]> = [];
  for (const [k, v] of Object.entries(tags)) {
    if (!v || SKIP_RAW.has(k) || captured.has(k) || usedKeys.has(k)) continue;
    if (k.startsWith("name:")) continue;
    if (out.length >= 12) break;
    out.push([k, v]);
  }
  return out;
}
