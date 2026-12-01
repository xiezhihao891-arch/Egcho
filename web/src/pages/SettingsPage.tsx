import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  hasApiKey,
  loadSettings,
  maskKey,
  saveSettings,
  clearSettings,
  normalizeBaseUrl,
} from "../lib/storage";

export function SettingsPage() {
  const navigate = useNavigate();
  const existing = useMemo(() => loadSettings(), []);
  const saved = hasApiKey();
  const [baseUrl, setBaseUrl] = useState(
    existing?.baseUrl || "https://api.openai.com/v1",
  );
  const [model, setModel] = useState(existing?.model || "gpt-4o-mini");
  const [apiKey, setApiKey] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const key = apiKey.trim() || existing?.apiKey || "";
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
    setApiKey("");
    setMessage("已保存在这台设备上。");
    window.setTimeout(() => navigate("/"), 350);
  }

  function onClear() {
    clearSettings();
    setApiKey("");
    setMessage("已从这台设备删除密钥。");
  }

  return (
    <main className="form-page">
      <h1>连接你的 AI</h1>
      <p className="lede">
        使用任意 OpenAI 兼容接口。密钥只写在这台设备里，不会上传到 Egcho
        的服务器——我们也不运行这样的服务器。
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
          <p className="hint">一般填到 /v1 即可，不必写成 chat/completions。</p>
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
                ? `已保存，${maskKey(existing?.apiKey || "")}。要更换就重新粘贴`
                : "粘贴你的密钥"
            }
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="off"
          />
          <p className="hint">保存后不会再完整显示密钥。</p>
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
            保存并查找附近
          </button>
          {saved ? (
            <button className="btn btn-ghost" type="button" onClick={onClear}>
              删除密钥
            </button>
          ) : null}
        </div>
      </form>
      <div className="privacy">
        <strong>关于隐私。</strong>
        定位和密钥留在这台设备上。附近地点查询会发到 OpenStreetMap
        的 Overpass 接口；照片只在地点本身带有维基或 OSM
        公开图片时才会去取。特别的点由你填写的模型根据这些公开标签来写。
      </div>
    </main>
  );
}
