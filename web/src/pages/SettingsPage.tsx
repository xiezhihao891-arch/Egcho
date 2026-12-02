import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  DEFAULT_AI_BASE_URL,
  DEFAULT_AI_MODEL,
  hasApiKey,
  loadAppSettings,
  maskKey,
  normalizeBaseUrl,
  saveSettings,
  clearSettings,
} from "../lib/storage";

export function SettingsPage() {
  const navigate = useNavigate();
  const existing = useMemo(() => loadAppSettings(), []);
  const saved = hasApiKey();
  const [baseUrl, setBaseUrl] = useState(existing.baseUrl || DEFAULT_AI_BASE_URL);
  const [model, setModel] = useState(existing.model || DEFAULT_AI_MODEL);
  const [apiKey, setApiKey] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const key = apiKey.trim() || existing.apiKey;
    if (!key) {
      setMessage("请粘贴 API key。");
      return;
    }
    if (!baseUrl.trim()) {
      setMessage("请填写 API 地址。");
      return;
    }
    if (!model.trim()) {
      setMessage("请填写模型名。");
      return;
    }
    saveSettings({
      baseUrl: normalizeBaseUrl(baseUrl),
      apiKey: key,
      model: model.trim(),
    });
    existing.apiKey = key;
    setApiKey("");
    setMessage("已保存在这台设备上。");
    window.setTimeout(() => navigate("/"), 400);
  }

  return (
    <main className="form-page">
      <h1>连接你的 AI</h1>
      <p className="lede">
        查找附近的厕所和酒吧、查看内置求助情况和官方报警号码，都不需要地图 Key。若要给每个地点写「特别的点」，或为列表以外的求助情况起草当地话术，再填写一个
        OpenAI 兼容接口。密钥只存在这台设备上，不会上传到 Egcho 的服务器——我们也不运行这样的服务器。
      </p>
      <form className="form" onSubmit={onSubmit}>
        <div className="group">
          <label htmlFor="baseUrl">API 地址</label>
          <input
            id="baseUrl"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://api.openai.com/v1"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          <p className="hint">一般填到 /v1 即可，不必写成 chat/completions。例如 https://api.openai.com/v1。</p>
        </div>
        <div className="group">
          <label htmlFor="apiKey">API key</label>
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={
              saved
                ? `已保存，${maskKey(existing.apiKey)}。要更换就重新粘贴`
                : "粘贴你的密钥"
            }
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="off"
          />
          <p className="hint">保存后不会再完整显示密钥。不要把密钥发到聊天里。</p>
        </div>
        <div className="group">
          <label htmlFor="model">模型</label>
          <input
            id="model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="gpt-4o-mini"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
        {message ? <p className="hint">{message}</p> : null}
        <div className="btn-row">
          <button className="btn btn-accent" type="submit">
            保存并返回
          </button>
          {saved ? (
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                clearSettings();
                existing.apiKey = "";
                existing.baseUrl = "";
                existing.model = "";
                setApiKey("");
                setMessage("已从这台设备删除 AI 密钥。");
              }}
            >
              删除密钥
            </button>
          ) : null}
        </div>
      </form>
      <div className="privacy">
        <strong>关于隐私。</strong>
        定位和密钥留在这台设备上。查找附近会向 OpenStreetMap 的 Overpass
        接口发送你附近的坐标；手输位置和地名反查会发到官方 Nominatim。照片只在该地点自带公开实拍链接时才显示。「怎么走」会打开
        Google 地图或系统地图。求助页会用定位大致判断国家，号码来自应用内官方对照表；只有你主动描述自定义情况时，才会把国家和大致地区发给你填写的模型以起草话术。特别的点由你填写的模型根据已核实资料来写。
      </div>
    </main>
  );
}
