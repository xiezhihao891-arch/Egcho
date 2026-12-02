import type { ApiSettings } from "./storage";
import { chatCompletionsUrl } from "./ai";
import type { NumberKind } from "./emergency-numbers";
import type { Phrase } from "./help-phrases";

export type HelpAiDraft = {
  kind: NumberKind;
  titleZh: string;
  whatToDoZh: string;
  phrases: Phrase[];
  suggestedNumber: string | null;
};

const SYSTEM = `你是 Egcho 的出国求助助手。用户会描述遇到的情况，以及已经从官方对照表确定的国家。
请只用 JSON 回答，不要 Markdown，不要代码围栏。字段必须是：
- kind: 只能是 "police" 或 "ambulance"（医疗急救、严重受伤选 ambulance；报警、诈骗、走失、偷窃、威胁等选 police）
- titleZh: 简短中文标题
- whatToDoZh: 2 至 4 句中文，告诉用户此刻该怎么做，不要编造当地法律细节
- phrases: 3 至 5 条，每条 { "local": 当地语言、可大声读出的短句, "zh": 中文对照 }
- suggestedNumber: 可选字符串。如果你知道一个号码可以写出来，但禁止把它当作已核实号码，也不要声称已经确认

硬性规则：
- 不要编造官方电话并声称已核实。拨打的号码由应用内官方对照表决定，不由你决定。
- 话术要短、具体，在紧张时也能读出。
- local 必须是用户消息里指定的当地语言。
- 不要发明地址、门牌或证件号码。若不知道具体街区，不要写具体街道。`;

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  const raw = fenced ? fenced[1].trim() : trimmed;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("模型没有返回可用的 JSON");
  return JSON.parse(raw.slice(start, end + 1));
}

export function parseHelpAiDraft(raw: unknown): HelpAiDraft {
  if (!raw || typeof raw !== "object") throw new Error("模型返回无法解析");
  const row = raw as Record<string, unknown>;
  const kind = row.kind === "ambulance" ? "ambulance" : row.kind === "police" ? "police" : null;
  if (!kind) throw new Error("模型没有说明该打警察还是急救");
  const titleZh = typeof row.titleZh === "string" ? row.titleZh.trim() : "";
  const whatToDoZh = typeof row.whatToDoZh === "string" ? row.whatToDoZh.trim() : "";
  if (!titleZh || !whatToDoZh) throw new Error("模型没有写清情况和建议");
  const phrasesIn = Array.isArray(row.phrases) ? row.phrases : [];
  const phrases: Phrase[] = [];
  for (const item of phrasesIn) {
    if (!item || typeof item !== "object") continue;
    const p = item as Record<string, unknown>;
    const local = typeof p.local === "string" ? p.local.trim() : "";
    const zh = typeof p.zh === "string" ? p.zh.trim() : "";
    if (local && zh) phrases.push({ local, zh });
  }
  if (phrases.length === 0) throw new Error("模型没有写可用的话术");
  const suggested =
    typeof row.suggestedNumber === "string" ? row.suggestedNumber.trim() : null;
  return {
    kind,
    titleZh,
    whatToDoZh,
    phrases,
    suggestedNumber: suggested || null,
  };
}

export async function draftCustomHelp(
  settings: ApiSettings,
  input: {
    situation: string;
    countryIso: string;
    countryName: string;
    language: string;
    languageName: string;
    place: string | null;
  },
): Promise<HelpAiDraft> {
  if (!settings.apiKey) throw new Error("还没有填写 API key");
  if (!settings.baseUrl) throw new Error("还没有填写 API 地址");
  if (!settings.model) throw new Error("还没有填写模型名");
  const url = chatCompletionsUrl(settings.baseUrl);
  const placeLine = input.place
    ? `用户现在大概在：${input.place}（只是大致地区，不是精确坐标）。`
    : "不知道更精确的地区，不要编造街道。";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${settings.apiKey}`,
    },
    body: JSON.stringify({
      model: settings.model,
      temperature: 0.2,
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: [
            `国家：${input.countryName}（ISO ${input.countryIso}）。`,
            `请用「${input.languageName}」（语言代码 ${input.language}）写可大声读出的话术。`,
            placeLine,
            `用户描述的情况：${input.situation.trim()}`,
          ].join("\n"),
        },
      ],
    }),
  });
  if (!res.ok) {
    let detail = "";
    try {
      const body = (await res.json()) as { error?: { message?: string } };
      detail = body.error?.message || "";
    } catch {
      detail = await res.text().catch(() => "");
    }
    throw new Error(detail ? `模型请求失败：${detail}` : `模型请求失败（${res.status}）`);
  }
  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const text = data.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error("模型没有返回说明");
  return parseHelpAiDraft(extractJson(text));
}
