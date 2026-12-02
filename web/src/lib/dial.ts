import { Capacitor, registerPlugin } from "@capacitor/core";
import { sanitizeEmergencyNumber } from "./emergency-numbers";

export type DialResult = {
  method: "call" | "dial";
  number: string;
};

type EmergencyDialPlugin = {
  startCall(options: { number: string; confirmed: boolean }): Promise<DialResult>;
  requestPermissions?: () => Promise<{ phone?: string }>;
};

const EmergencyDial = registerPlugin<EmergencyDialPlugin>("EmergencyDial");

export type DialAdapter = (options: {
  number: string;
  confirmed: boolean;
}) => Promise<DialResult>;

let testAdapter: DialAdapter | null = null;

/** Used only by unit tests to observe dial attempts without opening a phone. */
export function setDialAdapterForTests(adapter: DialAdapter | null): void {
  testAdapter = adapter;
}

export type EmergencyCallRequest = {
  /** Must be true. The UI confirm step sets this after the user agrees. */
  confirmed: boolean;
  number: string;
};

/**
 * Start a call only after an explicit confirm.
 * Never call this on page open or on the first tap of a situation.
 */
export async function startEmergencyCall(
  request: EmergencyCallRequest,
): Promise<DialResult> {
  if (!request.confirmed) {
    throw new Error("未确认，不会拨出");
  }
  const number = sanitizeEmergencyNumber(request.number);
  if (!number) {
    throw new Error("号码无效，不会拨出");
  }
  if (testAdapter) {
    return testAdapter({ number, confirmed: true });
  }
  if (Capacitor.isNativePlatform()) {
    try {
      await EmergencyDial.requestPermissions?.();
    } catch {
      // Permission is optional: without CALL_PHONE we open the dialer instead.
    }
    return EmergencyDial.startCall({ number, confirmed: true });
  }
  const link = document.createElement("a");
  link.href = `tel:${number}`;
  link.rel = "noopener";
  link.click();
  return { method: "dial", number };
}
