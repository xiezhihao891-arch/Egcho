import { describe, expect, it } from "vitest";
import { parseHelpAiDraft } from "./help-ai";

describe("parseHelpAiDraft", () => {
  it("keeps phrases and treats a suggested number as a raw string only", () => {
    const draft = parseHelpAiDraft({
      kind: "police",
      titleZh: "钱包被偷",
      whatToDoZh: "先确认安全再报警。",
      phrases: [{ local: "Help, my wallet was stolen.", zh: "我的钱包被偷了，请帮忙。" }],
      suggestedNumber: "99999",
    });
    expect(draft.kind).toBe("police");
    expect(draft.suggestedNumber).toBe("99999");
    expect(draft.phrases).toHaveLength(1);
  });

  it("rejects a draft that invents no usable phrases", () => {
    expect(() =>
      parseHelpAiDraft({
        kind: "police",
        titleZh: "标题",
        whatToDoZh: "说明",
        phrases: [],
      }),
    ).toThrow();
  });
});
