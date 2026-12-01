import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AMAP_CONSOLE_KEY_URL,
  AMAP_KEY_GUIDE_URL,
} from "../lib/amap";
import {
  clearAiSettings,
  clearAmapKey,
  DEFAULT_AI_BASE_URL,
  DEFAULT_AI_MODEL,
  hasAmapKey,
  hasApiKey,
  loadAppSettings,
  maskKey,
  normalizeBaseUrl,
  saveSettings,
} from "../lib/storage";

export function SettingsPage() {
  const navigate = useNavigate();
  const existing = useMemo(() => loadAppSettings(), []);
  const aiSaved = hasApiKey();
  const mapSaved = hasAmapKey();
  const [baseUrl, setBaseUrl] = useState(existing.baseUrl || DEFAULT_AI_BASE_URL);
  const [model, setModel] = useState(existing.model || DEFAULT_AI_MODEL);
  const [apiKey, setApiKey] = useState("");
  const [amapKey, setAmapKey] = useState("");
  const [aiMessage, setAiMessage] = useState("");
  const [mapMessage, setMapMessage] = useState("");

  function onSaveMap(e: FormEvent) {
    e.preventDefault();
    const key = amapKey.trim() || existing.amapKey;
    if (!key) {
      setMapMessage("请粘贴高德 Web 服务 Key。");
      return;
    }
    saveSettings({ amapKey: key });
    existing.amapKey = key;
    setAmapKey("");
    setMapMessage("高德 Key 已保存在这台设备上。");
    window.setTimeout(() => navigate("/"), 400);
  }

  function onSaveAi(e: FormEvent) {
    e.preventDefault();
    const key = apiKey.trim() || existing.apiKey;
    if (!key) {
      setAiMessage("请粘贴 API key。");
      return;
    }
    if (!baseUrl.trim()) {
      setAiMessage("请填写 API 地址。");
      return;
    }
    if (!model.trim()) {
      setAiMessage("请填写模型名。");
      return;
    }
    saveSettings({
      baseUrl: normalizeBaseUrl(baseUrl),
      apiKey: key,
      model: model.trim(),
    });
    existing.apiKey = key;
    setApiKey("");
    setAiMessage("已保存在这台设备上。");
    window.setTimeout(() => navigate("/"), 400);
  }

  return (
    <main className="form-page">
      <h1>设置</h1>
      <p className="lede">
        在大陆稳定查找附近，需要你自己的免费高德「Web 服务」Key。写「特别的点」还需要你自己的
        AI 接口。两把密钥都只存在这台设备上，不会上传到 Egcho 的服务器——我们也不运行这样的服务器，也不会内置别人的地图 Key。
      </p>

      <h2 style={{ fontSize: "1.15rem", margin: "28px 0 8px" }}>高德地图</h2>
      <p className="lede">
        官方接口 <code>restapi.amap.com</code> 在国内可直连，无需 VPN。没有这把
        Key，App 无法保证在大陆查到附近的厕所和酒吧。申请是免费的，但需要在高德开放平台做个人实名认证，并创建「Web 服务」类型的 Key（不要选 Android 或 JS 地图）。
      </p>
      <ol className="hint" style={{ paddingLeft: 20, lineHeight: 1.6 }}>
        <li>
          打开{" "}
          <a href={AMAP_KEY_GUIDE_URL} target="_blank" rel="noreferrer">
            高德开放平台申请说明
          </a>
          ，登录后按指引创建应用。
        </li>
        <li>
          到{" "}
          <a href={AMAP_CONSOLE_KEY_URL} target="_blank" rel="noreferrer">
            Key 管理
          </a>
          ，添加 Key，服务平台选择「Web 服务」。
        </li>
        <li>把 Key 粘贴到下面。个人认证后，周边搜索大约每月 5,000 次免费额度。</li>
      </ol>
      <form className="form" onSubmit={onSaveMap}>
        <div className="group">
          <label htmlFor="amapKey">高德 Web 服务 Key</label>
          <input
            id="amapKey"
            type="password"
            value={amapKey}
            onChange={(e) => setAmapKey(e.target.value)}
            placeholder={
              mapSaved
                ? `已保存，${maskKey(existing.amapKey)}。要更换就重新粘贴`
                : "粘贴 Web 服务 Key"
            }
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            autoComplete="off"
          />
          <p className="hint">保存后不会再完整显示密钥。</p>
        </div>
        {mapMessage ? <p className="hint">{mapMessage}</p> : null}
        <div className="btn-row">
          <button className="btn btn-accent" type="submit">
            保存高德 Key
          </button>
          {mapSaved ? (
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                clearAmapKey();
                existing.amapKey = "";
                setAmapKey("");
                setMapMessage("已从这台设备删除高德 Key。");
              }}
            >
              删除高德 Key
            </button>
          ) : null}
        </div>
      </form>

      <h2 style={{ fontSize: "1.15rem", margin: "36px 0 8px" }}>连接你的 AI</h2>
      <p className="lede">
        使用任意 OpenAI 兼容接口，用来根据地图上已有的信息写「特别的点」。国内一般可填 DeepSeek：地址{" "}
        <code>https://api.deepseek.com</code>，模型 <code>deepseek-flash</code>。
      </p>
      <form className="form" onSubmit={onSaveAi}>
        <div className="group">
          <label htmlFor="baseUrl">API 地址</label>
          <input
            id="baseUrl"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://api.deepseek.com"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
          <p className="hint">一般填到 /v1 即可，不必写成 chat/completions。填 https://api.deepseek.com 也可以。</p>
        </div>
        <div className="group">
          <label htmlFor="apiKey">API key</label>
          <input
            id="apiKey"
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={
              aiSaved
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
            placeholder="deepseek-flash"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
        {aiMessage ? <p className="hint">{aiMessage}</p> : null}
        <div className="btn-row">
          <button className="btn btn-accent" type="submit">
            保存 API 并返回
          </button>
          {aiSaved ? (
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                clearAiSettings();
                existing.apiKey = "";
                existing.baseUrl = "";
                existing.model = "";
                setApiKey("");
                setAiMessage("已从这台设备删除 AI 密钥。");
              }}
            >
              删除 AI 密钥
            </button>
          ) : null}
        </div>
      </form>
      <div className="privacy">
        <strong>关于隐私。</strong>
        定位和密钥留在这台设备上。填写高德 Key 后，查找附近、地名和位置示意图会把坐标和这把
        Key 发到高德官方接口 restapi.amap.com；「怎么走」会打开高德地图。没有高德 Key
        时才会尝试备用的国际地图接口，在大陆常常连不上。照片只在该地点自带官方实拍链接时才显示。特别的点由你填写的模型根据这些已核实资料来写。
      </div>
    </main>
  );
}
