import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAiSettings,
  hasAmapKey,
  hasApiKey,
  loadAmapKey,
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


describe("saveSettings merge", () => {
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

  it("keeps the 高德 key when saving the AI key, and vice versa", () => {
    saveSettings({ amapKey: "amap-secret-aaaa" });
    expect(hasAmapKey()).toBe(true);
    expect(hasApiKey()).toBe(false);
    expect(loadSettings()).toBeNull();

    saveSettings({
      baseUrl: "https://api.deepseek.com",
      apiKey: "sk-test-bbbb",
      model: "deepseek-flash",
    });
    expect(loadAmapKey()).toBe("amap-secret-aaaa");
    expect(loadSettings()?.model).toBe("deepseek-flash");
    expect(loadSettings()?.baseUrl).toBe("https://api.deepseek.com/v1");

    saveSettings({ amapKey: "amap-secret-cccc" });
    expect(loadSettings()?.apiKey).toBe("sk-test-bbbb");
    expect(loadAmapKey()).toBe("amap-secret-cccc");

    clearAiSettings();
    expect(hasApiKey()).toBe(false);
    expect(loadAmapKey()).toBe("amap-secret-cccc");
  });
});
