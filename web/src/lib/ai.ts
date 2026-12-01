import type { ApiSettings } from "./storage";
import { normalizeBaseUrl } from "./storage";
import type { OsmPlace } from "./overpass";
import { groundTextForModel } from "./facts";

export function chatCompletionsUrl(baseUrl: string): string {
  const base = normalizeBaseUrl(baseUrl);
  return `${base}/chat/completions`;
}

const SYSTEM = `你是 Egcho 的地点说明助手。用户会提供已从高德地图或 OpenStreetMap 核实的资料。
请用中文写出该地点的「特别的点」，2 至 4 条，每条一行，以「· 」开头，句子短、语气现代、不堆砌形容词。
硬性规则：
- 只许使用给定信息，不得编造或补充店名、评分、照片、营业时间、设施、价格或其他事实。
- 没有提到的信息就不要写，也不要猜测附近环境、 Crowds、评价。
- 若几乎没有标签，就如实写「公开资料里几乎没有更多说明，以下信息未知。」不要编一个简介。
- 不要使用 Markdown，不要标题，不要重复名称和距离（界面上已展示）。`;

export async function writeHighlights(
  settings: ApiSettings,
  place: OsmPlace,
): Promise<string> {
  if (!settings.apiKey) throw new Error("还没有填写 API key");
  if (!settings.baseUrl) throw new Error("还没有填写 API 地址");
  if (!settings.model) throw new Error("还没有填写模型名");
  const url = chatCompletionsUrl(settings.baseUrl);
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
          content: `请根据下列已核实资料，写出特别的点：\n\n${groundTextForModel(place)}`,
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
  return text;
}
