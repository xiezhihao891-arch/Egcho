import { Geolocation } from "@capacitor/geolocation";
import { Capacitor } from "@capacitor/core";
import type { Coord } from "./geo";

export type LocationResult =
  | { ok: true; coord: Coord; accuracyM: number | null; source: "gps" }
  | {
      ok: false;
      reason: "denied" | "timeout" | "unavailable" | "error";
      message: string;
    };

export async function requestGps(): Promise<LocationResult> {
  try {
    if (Capacitor.isNativePlatform()) {
      try {
        const perm = await Geolocation.requestPermissions();
        if (perm.location === "denied") {
          return {
            ok: false,
            reason: "denied",
            message: "定位权限被拒绝。可在系统设置里打开，或改用手输位置。",
          };
        }
      } catch (err) {
        const raw = err instanceof Error ? err.message : String(err);
        if (/denied/i.test(raw)) {
          return {
            ok: false,
            reason: "denied",
            message: "定位权限被拒绝。可在系统设置里打开，或改用手输位置。",
          };
        }
        // Continue to getCurrentPosition; some devices surface the real error there.
      }
    }
    const position = await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 20000,
      maximumAge: 15000,
    });
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      return {
        ok: false,
        reason: "unavailable",
        message: "没有拿到有效的定位结果。",
      };
    }
    return {
      ok: true,
      coord: { lat, lon },
      accuracyM: Number.isFinite(position.coords.accuracy)
        ? position.coords.accuracy
        : null,
      source: "gps",
    };
  } catch (err) {
    const raw = err instanceof Error ? err.message : String(err);
    const lower = raw.toLowerCase();
    if (lower.includes("denied") || lower.includes("permission")) {
      return {
        ok: false,
        reason: "denied",
        message: "定位权限被拒绝。可在系统设置里打开，或改用手输位置。",
      };
    }
    if (lower.includes("timeout")) {
      return {
        ok: false,
        reason: "timeout",
        message: "定位超时，没拿到当前位置。可再试一次，或改用手输位置。",
      };
    }
    return {
      ok: false,
      reason: "error",
      message: Capacitor.isNativePlatform()
        ? `定位失败：${raw}`
        : "当前环境拿不到系统定位。在手机 App 里会申请定位权限；现在可先手输位置。",
    };
  }
}
