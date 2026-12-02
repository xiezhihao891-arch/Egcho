import { describe, expect, it } from "vitest";
import {
  formatOfficialLabel,
  hasOfficialEntry,
  listCountryIsos,
  normalizeIso,
  pickOfficialNumber,
  resolveDialNumber,
  sanitizeEmergencyNumber,
} from "./emergency-numbers";

describe("official emergency number table", () => {
  it("normalizes UK to GB and has official entries for common destinations", () => {
    expect(normalizeIso("uk")).toBe("GB");
    expect(normalizeIso(" jp ")).toBe("JP");
    for (const iso of ["JP", "US", "GB", "FR", "DE", "KR", "AU", "IT", "TH", "VN", "SG"]) {
      expect(hasOfficialEntry(iso)).toBe(true);
    }
    expect(listCountryIsos().length).toBeGreaterThan(200);
  });

  it("looks up well-known official numbers from the curated table", () => {
    expect(pickOfficialNumber("JP", "police")?.number).toBe("110");
    expect(pickOfficialNumber("JP", "ambulance")?.number).toBe("119");
    expect(pickOfficialNumber("US", "police")?.number).toBe("911");
    expect(pickOfficialNumber("US", "ambulance")?.number).toBe("911");
    expect(pickOfficialNumber("GB", "police")?.number).toBe("999");
    expect(pickOfficialNumber("AU", "police")?.number).toBe("000");
    expect(pickOfficialNumber("FR", "police")?.number).toBe("17");
    expect(pickOfficialNumber("FR", "ambulance")?.number).toBe("15");
    expect(pickOfficialNumber("CN", "police")?.number).toBe("110");
    expect(pickOfficialNumber("CN", "ambulance")?.number).toBe("120");
    expect(pickOfficialNumber("TH", "police")?.number).toBe("191");
    expect(pickOfficialNumber("TH", "ambulance")?.number).toBe("1669");
    expect(pickOfficialNumber("KR", "police")?.number).toBe("112");
    // AOSP lists 119 as fire in Korea; used as ambulance fallback.
    expect(pickOfficialNumber("KR", "ambulance")?.number).toBe("119");
    expect(pickOfficialNumber("IN", "ambulance")?.number).toBe("108");
  });

  it("formats a clear country + kind + number label", () => {
    const official = pickOfficialNumber("JP", "police");
    expect(official).not.toBeNull();
    expect(formatOfficialLabel(official!)).toContain("110");
    expect(formatOfficialLabel(official!)).toMatch(/警察/);
  });

  it("never uses a model-suggested number to dial when an official one exists", () => {
    const official = pickOfficialNumber("JP", "police")!;
    const resolved = resolveDialNumber(official, "119000");
    expect(resolved.dial?.number).toBe("110");
    expect(resolved.dial?.source).toBe("official-table");
    expect(resolved.unverifiedSuggestion).toBe("119000");
  });

  it("does not invent a dialable official number when the country is unknown", () => {
    expect(pickOfficialNumber("ZZ", "police")).toBeNull();
    const resolved = resolveDialNumber(null, "911");
    expect(resolved.dial).toBeNull();
    expect(resolved.unverifiedSuggestion).toBe("911");
  });

  it("rejects numbers that are not short digit strings", () => {
    expect(sanitizeEmergencyNumber("110")).toBe("110");
    expect(sanitizeEmergencyNumber("000")).toBe("000");
    expect(sanitizeEmergencyNumber("15")).toBe("15");
    expect(sanitizeEmergencyNumber("tel:110")).toBeNull();
    expect(sanitizeEmergencyNumber("110;123")).toBeNull();
    expect(sanitizeEmergencyNumber("")).toBeNull();
  });
});
