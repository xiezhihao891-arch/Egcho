export type ApiSettings = {
  baseUrl: string;
  apiKey: string;
  model: string;
};

export type AppSettings = ApiSettings;

const SETTINGS_KEY = "egcho.settings.v1";

export const DEFAULT_AI_BASE_URL = "https://api.openai.com/v1";
export const DEFAULT_AI_MODEL = "gpt-4o-mini";

export function normalizeBaseUrl(raw: string): string {
  let url = raw.trim();
  if (!url) return "";
  url = url.replace(/\/+$/, "");
  url = url.replace(/\/chat\/completions$/i, "");
  url = url.replace(/\/+$/, "");
  try {
    const parsed = new URL(url);
    if (!parsed.pathname || parsed.pathname === "/") {
      return `${parsed.origin}/v1`;
    }
    return `${parsed.origin}${parsed.pathname}`.replace(/\/+$/, "");
  } catch {
    return url;
  }
}

export function maskKey(key: string): string {
  const trimmed = key.trim();
  if (!trimmed) return "";
  if (trimmed.length <= 4) return "••••";
  return `•••• ${trimmed.slice(-4)}`;
}

function emptySettings(): AppSettings {
  return { baseUrl: "", apiKey: "", model: "" };
}

export function loadAppSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return emptySettings();
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    if (!parsed || typeof parsed !== "object") return emptySettings();
    return {
      baseUrl: typeof parsed.baseUrl === "string" ? parsed.baseUrl : "",
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey : "",
      model: typeof parsed.model === "string" ? parsed.model : "",
    };
  } catch {
    return emptySettings();
  }
}

export function loadSettings(): ApiSettings | null {
  const s = loadAppSettings();
  if (!s.apiKey) return null;
  return { baseUrl: s.baseUrl, apiKey: s.apiKey, model: s.model };
}

export function saveSettings(patch: Partial<AppSettings>): void {
  const cur = loadAppSettings();
  const next: AppSettings = {
    baseUrl: patch.baseUrl !== undefined ? normalizeBaseUrl(patch.baseUrl) : cur.baseUrl,
    apiKey: patch.apiKey !== undefined ? patch.apiKey.trim() : cur.apiKey,
    model: patch.model !== undefined ? patch.model.trim() : cur.model,
  };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
}

export function clearSettings(): void {
  localStorage.removeItem(SETTINGS_KEY);
}

export function hasApiKey(): boolean {
  return Boolean(loadAppSettings().apiKey);
}
