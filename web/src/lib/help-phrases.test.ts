import { describe, expect, it } from "vitest";
import { languageForCountry, phrasesFor } from "./help-phrases";

describe("help phrases", () => {
  it("uses the local language for well-known countries and fills in a place when known", () => {
    expect(languageForCountry("JP")).toBe("ja");
    const ja = phrasesFor("lost-property", "ja", "新宿");
    expect(ja.usedFallback).toBe(false);
    expect(ja.phrases.some((p) => p.local.includes("パスポート"))).toBe(true);
    expect(ja.phrases.some((p) => p.local.includes("新宿"))).toBe(true);
    expect(ja.phrases.every((p) => p.zh.length > 0)).toBe(true);
  });

  it("omits the place line when the area is unknown, and falls back to English if needed", () => {
    const ja = phrasesFor("lost-property", "ja", null);
    expect(ja.phrases.some((p) => p.local.includes("{place}"))).toBe(false);
    const fallback = phrasesFor("theft", "xx-unknown", null);
    expect(fallback.usedFallback).toBe(true);
    expect(fallback.lang).toBe("en");
  });
});
