export type ApiSettings = {
  baseUrl: string;
  apiKey: string;
  model: string;
};

const SETTINGS_KEY = "egcho.settings.v1";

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

export function loadSettings(): ApiSettings | null {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ApiSettings>;
    if (!parsed || typeof parsed !== "object") return null;
    const apiKey = typeof parsed.apiKey === "string" ? parsed.apiKey : "";
    const baseUrl = typeof parsed.baseUrl === "string" ? parsed.baseUrl : "";
    const model = typeof parsed.model === "string" ? parsed.model : "";
    if (!apiKey) return null;
    return { baseUrl, apiKey, model };
  } catch {
    return null;
  }
}

export function saveSettings(settings: ApiSettings): void {
  localStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify({
      baseUrl: normalizeBaseUrl(settings.baseUrl),
      apiKey: settings.apiKey.trim(),
      model: settings.model.trim(),
    }),
  );
}

export function clearSettings(): void {
  localStorage.removeItem(SETTINGS_KEY);
}

export function hasApiKey(): boolean {
  return Boolean(loadSettings()?.apiKey);
}
