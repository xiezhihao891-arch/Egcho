import { describe, expect, it } from "vitest";
import { maskKey, normalizeBaseUrl } from "./storage";

describe("normalizeBaseUrl", () => {
  it("adds /v1 to a bare OpenAI host and strips trailing paths", () => {
    expect(normalizeBaseUrl("https://api.openai.com")).toBe("https://api.openai.com/v1");
    expect(normalizeBaseUrl("https://api.openai.com/")).toBe("https://api.openai.com/v1");
    expect(normalizeBaseUrl("https://api.openai.com/v1/")).toBe("https://api.openai.com/v1");
    expect(normalizeBaseUrl("https://api.openai.com/v1/chat/completions")).toBe(
      "https://api.openai.com/v1",
    );
    expect(normalizeBaseUrl("https://example.com/v1")).toBe("https://example.com/v1");
  });
});

describe("maskKey", () => {
  it("never returns the full key", () => {
    const key = "sk-abcdefghijklmnopqrstuvwxyz";
    const masked = maskKey(key);
    expect(masked).not.toContain("sk-abcdefghijklmnop");
    expect(masked.endsWith("wxyz")).toBe(true);
    expect(masked.startsWith("••••")).toBe(true);
  });
});
