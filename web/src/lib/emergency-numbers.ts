import table from "../data/emergency-numbers.json";

export type NumberKind = "police" | "ambulance" | "fire";

export type OfficialNumber = {
  countryIso: string;
  number: string;
  /** Why we are showing this number (user need). */
  kind: NumberKind;
  /** Service types this official number is listed for, if known. */
  types: NumberKind[];
  source: "official-table";
};

export const EMERGENCY_NUMBER_SOURCE = {
  name: "Android 开源项目紧急号码数据库",
  nameEn: "Android Open Source Project emergency number database",
  url: table.sourceUrl,
  license: table.license,
  retrieved: table.retrieved,
};

type TableEntry = {
  numbers: Array<{ number: string; types: NumberKind[] }>;
  fallback: string | null;
};

const COUNTRIES = table.countries as Record<string, TableEntry>;

export function normalizeIso(iso: string): string {
  const u = iso.trim().toUpperCase();
  if (u === "UK") return "GB";
  return u;
}

export function hasOfficialEntry(iso: string): boolean {
  return Boolean(COUNTRIES[normalizeIso(iso)]);
}

export function listCountryIsos(): string[] {
  return Object.keys(COUNTRIES).sort();
}

export function countryNameZh(iso: string): string {
  const code = normalizeIso(iso);
  try {
    const name = new Intl.DisplayNames(["zh"], { type: "region" }).of(code);
    if (name) return name;
  } catch {
    // Intl may not know a code in older runtimes
  }
  return code;
}

export function countryNameEn(iso: string): string {
  const code = normalizeIso(iso);
  try {
    const name = new Intl.DisplayNames(["en"], { type: "region" }).of(code);
    if (name) return name;
  } catch {
    // ignore
  }
  return code;
}

export function kindLabelZh(kind: NumberKind | "general"): string {
  if (kind === "police") return "警察";
  if (kind === "ambulance") return "急救";
  if (kind === "fire") return "消防";
  return "紧急求救";
}

export function formatOfficialLabel(official: OfficialNumber): string {
  return `${countryNameZh(official.countryIso)} ${kindLabelZh(official.kind)} ${official.number}`;
}

function wrap(
  iso: string,
  row: { number: string; types: NumberKind[] },
  kind: NumberKind,
): OfficialNumber {
  return {
    countryIso: iso,
    number: row.number,
    kind,
    types: row.types,
    source: "official-table",
  };
}

function rank(rows: Array<{ number: string; types: NumberKind[] }>): Array<{
  number: string;
  types: NumberKind[];
}> {
  return [...rows].sort(
    (a, b) => a.types.length - b.types.length || a.number.length - b.number.length,
  );
}

/** Look up an official number. Never invent a number or take one from a model. */
export function pickOfficialNumber(iso: string, kind: NumberKind): OfficialNumber | null {
  const code = normalizeIso(iso);
  const entry = COUNTRIES[code];
  if (!entry) return null;

  const exact = rank(entry.numbers.filter((n) => n.types.includes(kind)));
  if (exact[0]) return wrap(code, exact[0], kind);

  if (kind === "ambulance") {
    const fire = rank(entry.numbers.filter((n) => n.types.includes("fire")));
    if (fire[0]) return wrap(code, fire[0], kind);
  }

  const general = entry.numbers.find(
    (n) => n.types.includes("police") && n.types.includes("ambulance"),
  );
  if (general) return wrap(code, general, kind);

  if (entry.fallback && /^\d{2,12}$/.test(entry.fallback)) {
    return {
      countryIso: code,
      number: entry.fallback,
      kind,
      types: [],
      source: "official-table",
    };
  }
  return null;
}

export function officialNumbersForCountry(iso: string): {
  police: OfficialNumber | null;
  ambulance: OfficialNumber | null;
} {
  return {
    police: pickOfficialNumber(iso, "police"),
    ambulance: pickOfficialNumber(iso, "ambulance"),
  };
}

/** Official table wins. A model-suggested number is only returned as unverified. */
export function resolveDialNumber(
  official: OfficialNumber | null,
  suggested?: string | null,
): {
  dial: OfficialNumber | null;
  unverifiedSuggestion: string | null;
} {
  const cleaned = sanitizeEmergencyNumber(suggested ?? "");
  if (!official) {
    return { dial: null, unverifiedSuggestion: cleaned };
  }
  if (cleaned && cleaned !== official.number) {
    return { dial: official, unverifiedSuggestion: cleaned };
  }
  return { dial: official, unverifiedSuggestion: null };
}

export function sanitizeEmergencyNumber(raw: string): string | null {
  const n = String(raw ?? "").trim().replace(/[\s-]/g, "");
  if (!/^\d{2,12}$/.test(n)) return null;
  return n;
}
