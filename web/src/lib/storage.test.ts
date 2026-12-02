import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearSettings,
  hasApiKey,
  loadSettings,
  maskKey,
  normalizeBaseUrl,
  saveSettings,
} from "./storage";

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

describe("saveSettings", () => {
  beforeEach(() => {
    const mem: Record<string, string> = {};
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => (k in mem ? mem[k] : null),
      setItem: (k: string, v: string) => {
        mem[k] = v;
      },
      removeItem: (k: string) => {
        delete mem[k];
      },
    });
  });

  it("saves and clears only the AI key, ignoring leftover map-key fields in old storage", () => {
    // Simulate a 0.3.0 settings blob that still had an Amap key.
    (globalThis.localStorage as Storage).setItem(
      "egcho.settings.v1",
      JSON.stringify({
        baseUrl: "https://api.openai.com/v1",
        apiKey: "sk-old",
        model: "gpt-4o-mini",
        amapKey: "should-be-ignored",
        tencentKey: "should-be-ignored",
      }),
    );
    expect(loadSettings()?.apiKey).toBe("sk-old");
    expect(JSON.stringify(loadSettings())).not.toMatch(/amap|tencent|should-be-ignored/);

    saveSettings({ apiKey: "sk-new", model: "gpt-4o-mini", baseUrl: "https://api.openai.com" });
    expect(hasApiKey()).toBe(true);
    expect(loadSettings()?.apiKey).toBe("sk-new");
    const raw = (globalThis.localStorage as Storage).getItem("egcho.settings.v1") || "";
    expect(raw).not.toContain("amap");
    expect(raw).not.toContain("tencent");
    expect(raw).not.toContain("should-be-ignored");

    clearSettings();
    expect(hasApiKey()).toBe(false);
    expect(loadSettings()).toBeNull();
  });
});
