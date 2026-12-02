import { describe, expect, it, vi, afterEach } from "vitest";
import { setDialAdapterForTests, startEmergencyCall } from "./dial";

afterEach(() => {
  setDialAdapterForTests(null);
});

describe("startEmergencyCall", () => {
  it("does not dial when confirmation is missing", async () => {
    const adapter = vi.fn(async () => ({ method: "dial" as const, number: "110" }));
    setDialAdapterForTests(adapter);
    await expect(
      startEmergencyCall({ confirmed: false, number: "110" }),
    ).rejects.toThrow(/未确认/);
    expect(adapter).not.toHaveBeenCalled();
  });

  it("does not dial an invalid number even if confirmed", async () => {
    const adapter = vi.fn(async () => ({ method: "dial" as const, number: "110" }));
    setDialAdapterForTests(adapter);
    await expect(
      startEmergencyCall({ confirmed: true, number: "tel:110-hack" }),
    ).rejects.toThrow(/无效/);
    expect(adapter).not.toHaveBeenCalled();
  });

  it("dials only after confirm, with the sanitized official number", async () => {
    const adapter = vi.fn(async (opts: { number: string; confirmed: boolean }) => {
      expect(opts.confirmed).toBe(true);
      return { method: "dial" as const, number: opts.number };
    });
    setDialAdapterForTests(adapter);
    const result = await startEmergencyCall({ confirmed: true, number: "110" });
    expect(result).toEqual({ method: "dial", number: "110" });
    expect(adapter).toHaveBeenCalledTimes(1);
  });
});
