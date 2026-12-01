export const APP_VERSION = "0.2.0";
export const USER_AGENT = `Egcho/${APP_VERSION} (https://github.com/xiezhihao891-arch/Egcho)`;

export async function fetchWithTimeout(
  url: string,
  init: RequestInit = {},
  timeoutMs = 15000,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export function isAbortError(err: unknown): boolean {
  return (
    (err instanceof DOMException && err.name === "AbortError") ||
    (err instanceof Error && /abort|aborted|timeout/i.test(err.name + err.message))
  );
}
