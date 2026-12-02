import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { requestGps } from "../lib/location";
import { reverseGeocodePlace } from "../lib/geocode";
import { countryIsoFromCoord } from "../lib/country-from-coords";
import {
  EMERGENCY_NUMBER_SOURCE,
  countryNameZh,
  formatOfficialLabel,
  hasOfficialEntry,
  kindLabelZh,
  listCountryIsos,
  pickOfficialNumber,
  resolveDialNumber,
  type OfficialNumber,
} from "../lib/emergency-numbers";
import {
  isChineseLang,
  languageForCountry,
  languageNameZh,
  type Phrase,
} from "../lib/help-phrases";
import { SITUATIONS, type Situation } from "../lib/help-situations";
import { phrasesFor } from "../lib/help-phrases";
import { startEmergencyCall } from "../lib/dial";
import { draftCustomHelp } from "../lib/help-ai";
import { hasApiKey, loadSettings } from "../lib/storage";

type Region = {
  iso: string;
  source: "gps" | "manual";
  city: string | null;
  label: string | null;
};

type ConfirmState = {
  official: OfficialNumber;
  title: string;
};

type CustomCard = {
  titleZh: string;
  whatToDoZh: string;
  kindLabel: string;
  official: OfficialNumber | null;
  unverifiedSuggestion: string | null;
  phrases: Phrase[];
  lang: string;
  usedFallback: boolean;
};

export function HelpPage() {
  const [locating, setLocating] = useState(true);
  const [locMessage, setLocMessage] = useState<string | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerQ, setPickerQ] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [dialNote, setDialNote] = useState<string | null>(null);
  const [dialError, setDialError] = useState<string | null>(null);
  const [customText, setCustomText] = useState("");
  const [customBusy, setCustomBusy] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);
  const [customCard, setCustomCard] = useState<CustomCard | null>(null);
  const ready = hasApiKey();

  const locate = useCallback(async () => {
    setLocating(true);
    setLocMessage(null);
    const gps = await requestGps();
    if (!gps.ok) {
      setLocating(false);
      setLocMessage(gps.message);
      if (!region) setShowPicker(true);
      return;
    }
    let iso: string | null = null;
    try {
      iso = await countryIsoFromCoord(gps.coord);
    } catch {
      iso = null;
    }
    const place = await reverseGeocodePlace(gps.coord).catch(() => null);
    if (!iso && place?.countryIso) iso = place.countryIso;
    setLocating(false);
    if (!iso || !hasOfficialEntry(iso)) {
      setLocMessage("没法从定位判断国家，请在下面选择你现在所在的国家。");
      setShowPicker(true);
      return;
    }
    setRegion({
      iso,
      source: "gps",
      city: place?.city ?? null,
      label: place?.label ?? place?.city ?? null,
    });
    setShowPicker(false);
  }, [region]);

  useEffect(() => {
    void locate();
    // Only on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function pickCountry(iso: string) {
    setRegion({
      iso,
      source: "manual",
      city: null,
      label: countryNameZh(iso),
    });
    setShowPicker(false);
    setCustomCard(null);
    setDialNote(null);
  }

  const countries = useMemo(() => {
    const q = pickerQ.trim().toLowerCase();
    return listCountryIsos()
      .map((iso) => ({ iso, name: countryNameZh(iso) }))
      .filter((row) => {
        if (!q) return true;
        return (
          row.name.toLowerCase().includes(q) ||
          row.iso.toLowerCase().includes(q)
        );
      });
  }, [pickerQ]);

  const selected = SITUATIONS.find((s) => s.id === selectedId);

  return (
    <main className="form-page help-page">
      <h1>出国求助</h1>
      <p className="lede">
        先确认国家和要求助的情况。官方报警或急救号码来自对照表，不会让模型编造后再拨出。话术用当地语言写在屏幕上，方便你对着电话读。拨号前会再请你确认一次。
      </p>

      <div className="location-row help-location">
        <div>{regionCopy(region, locating, locMessage)}</div>
        <button className="text-btn" type="button" onClick={() => void locate()}>
          {locating ? "定位中" : "重新定位"}
        </button>
      </div>
      <div className="btn-row">
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => setShowPicker((v) => !v)}
        >
          {showPicker ? "收起国家列表" : "改选国家"}
        </button>
      </div>

      {showPicker ? (
        <div className="manual">
          <label htmlFor="country-q">选择你现在所在的国家或地区</label>
          <input
            id="country-q"
            value={pickerQ}
            onChange={(e) => setPickerQ(e.target.value)}
            placeholder="国家名或代码，例如 日本 或 JP"
          />
          <div className="hits country-hits">
            {countries.map((row) => (
              <button
                key={row.iso}
                type="button"
                onClick={() => pickCountry(row.iso)}
              >
                {row.name} · {row.iso}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {region ? (
        <>
          <section className="section help-situations">
            <div className="section-head">
              <h2>常见情况</h2>
              <em>先选一项查看号码和话术</em>
            </div>
            <div className="situation-grid">
              {SITUATIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={
                    selectedId === item.id ? "situation-btn is-on" : "situation-btn"
                  }
                  onClick={() => {
                    setSelectedId(item.id);
                    setDialNote(null);
                    setDialError(null);
                    setConfirm(null);
                  }}
                >
                  {item.titleZh}
                </button>
              ))}
            </div>
          </section>

          {selected ? (
            <SituationCard
              situation={selected}
              region={region}
              onAskConfirm={(official) => {
                setDialError(null);
                setConfirm({ official, title: selected.titleZh });
              }}
              dialNote={dialNote}
              dialError={dialError}
            />
          ) : null}

          <section className="section">
            <div className="section-head">
              <h2>列表里没有</h2>
            </div>
            {ready ? (
              <form
                className="custom-help"
                onSubmit={(e) => void onCustom(e, region, setCustomBusy, setCustomError, setCustomCard)}
              >
                <label htmlFor="custom-help">用自己的话说明遇到的情况</label>
                <textarea
                  id="custom-help"
                  rows={4}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="例如：租车时和对方起了争执，我需要报警，但列表里没有这一项。"
                />
                <p className="hint">
                  模型只帮助判断该打警察还是急救，并起草当地语言话术。电话号码仍以官方对照表为准。不会把精确坐标发给模型。
                </p>
                {customError ? <p className="hint err">{customError}</p> : null}
                <div className="btn-row">
                  <button className="btn" type="submit" disabled={customBusy}>
                    {customBusy ? "正在起草…" : "请 AI 起草话术"}
                  </button>
                </div>
              </form>
            ) : (
              <p className="empty">
                内置情况和官方号码可以直接用。若要针对列表以外的情况用当地语言起草话术，请先到
                <Link to="/settings"> 设置 </Link>
                填写你自己的 AI 接口。
              </p>
            )}
            {customCard ? (
              <CustomHelpCard
                card={customCard}
                onAskConfirm={(official) => {
                  setDialError(null);
                  setConfirm({ official, title: customCard.titleZh });
                }}
                dialNote={dialNote}
                dialError={dialError}
              />
            ) : null}
          </section>
        </>
      ) : (
        <p className="empty">选好国家后，就会显示当地官方号码和话术。</p>
      )}

      {confirm ? (
        <ConfirmSheet
          official={confirm.official}
          title={confirm.title}
          onCancel={() => setConfirm(null)}
          onConfirm={async () => {
            const official = confirm.official;
            setConfirm(null);
            try {
              const result = await startEmergencyCall({
                confirmed: true,
                number: official.number,
              });
              setDialError(null);
              setDialNote(
                result.method === "call"
                  ? `已开始拨打 ${formatOfficialLabel(official)}。请对着屏幕上的话术读。`
                  : `已打开拨号盘，号码是 ${formatOfficialLabel(official)}。请确认后再拨，并对着屏幕上的话术读。`,
              );
            } catch (err) {
              setDialNote(null);
              setDialError(err instanceof Error ? err.message : "没法开始拨号");
            }
          }}
        />
      ) : null}

      <p className="foot">
        号码来自{EMERGENCY_NUMBER_SOURCE.name}（{EMERGENCY_NUMBER_SOURCE.license}，整理日期{" "}
        {EMERGENCY_NUMBER_SOURCE.retrieved}）。各国号码可能变更，若路边或当地官方告示上写了不同号码，请以当地公示为准。定位只在这台设备上用来判断国家，不会上传到
        Egcho 的服务器。本次构建没有在某一国家的真机上试拨过报警电话。
      </p>
    </main>
  );
}

function regionCopy(
  region: Region | null,
  locating: boolean,
  locMessage: string | null,
) {
  if (locating && !region) {
    return (
      <>
        <strong>正在根据定位判断国家</strong>
        <span>会申请位置权限，只用大致位置判断该打哪个国家的号码。</span>
      </>
    );
  }
  if (region) {
    const city = region.city ? ` · ${region.city}` : "";
    return (
      <>
        <strong>
          {countryNameZh(region.iso)}
          {city}
        </strong>
        <span>
          {region.source === "gps" ? "由定位判断" : "由你选择"}
          {locating ? " · 正在重新定位" : ""}
          {locMessage ? ` · ${locMessage}` : ""}
        </span>
      </>
    );
  }
  return (
    <>
      <strong>还没有确定国家</strong>
      <span>{locMessage || "请允许定位，或手动选择国家。"}</span>
    </>
  );
}

function SituationCard({
  situation,
  region,
  onAskConfirm,
  dialNote,
  dialError,
}: {
  situation: Situation;
  region: Region;
  onAskConfirm: (official: OfficialNumber) => void;
  dialNote: string | null;
  dialError: string | null;
}) {
  const lang = languageForCountry(region.iso);
  const packed = phrasesFor(situation.id, lang, region.city || region.label);
  const official = pickOfficialNumber(region.iso, situation.kind);
  const ambulance =
    situation.id === "traffic" || situation.id === "medical"
      ? pickOfficialNumber(region.iso, "ambulance")
      : null;
  const secondary =
    ambulance && official && ambulance.number !== official.number ? ambulance : null;

  return (
    <article className="card help-card">
      <div className="card-body">
        <div className="card-top">
          <h3>{situation.titleZh}</h3>
        </div>
        <p className="help-steps">{situation.whatToDoZh}</p>
        {official ? (
          <OfficialBlock official={official} onAskConfirm={onAskConfirm} />
        ) : (
          <p className="hint err">对照表里没有该地的官方号码，请查看当地告示。不会拨打未经核实的号码。</p>
        )}
        {secondary ? (
          <OfficialBlock official={secondary} onAskConfirm={onAskConfirm} extra="如有人受伤，也可拨打急救" />
        ) : null}
        <PhraseBlock
          lang={packed.lang}
          phrases={packed.phrases}
          usedFallback={packed.usedFallback}
        />
        {dialNote ? <p className="hint ok-note">{dialNote}</p> : null}
        {dialError ? <p className="hint err">{dialError}</p> : null}
      </div>
    </article>
  );
}

function OfficialBlock({
  official,
  onAskConfirm,
  extra,
}: {
  official: OfficialNumber;
  onAskConfirm: (official: OfficialNumber) => void;
  extra?: string;
}) {
  return (
    <div className="official-number">
      <div>
        <strong>{formatOfficialLabel(official)}</strong>
        <span>
          {extra ? `${extra}。` : ""}
          来自{EMERGENCY_NUMBER_SOURCE.name}，不是由模型生成。
        </span>
      </div>
      <button className="btn btn-accent" type="button" onClick={() => onAskConfirm(official)}>
        确认后拨打 {official.number}
      </button>
    </div>
  );
}

function PhraseBlock({
  lang,
  phrases,
  usedFallback,
}: {
  lang: string;
  phrases: Phrase[];
  usedFallback: boolean;
}) {
  const chinese = isChineseLang(lang);
  return (
    <div className="phrase-list">
      <div className="section-head">
        <h2>可以读出的话术</h2>
        <em>{languageNameZh(lang)}</em>
      </div>
      {usedFallback ? (
        <p className="hint">
          没有该国语言的内置话术，下面先给出英语。也可以用页面下方的说明，让 AI 起草当地语言。
        </p>
      ) : null}
      <ol>
        {phrases.map((p, i) => (
          <li key={`${p.local}-${i}`}>
            <div className="phrase-local">{p.local}</div>
            {!chinese && p.zh !== p.local ? <div className="phrase-zh">{p.zh}</div> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

function CustomHelpCard({
  card,
  onAskConfirm,
  dialNote,
  dialError,
}: {
  card: CustomCard;
  onAskConfirm: (official: OfficialNumber) => void;
  dialNote: string | null;
  dialError: string | null;
}) {
  return (
    <article className="card help-card">
      <div className="card-body">
        <div className="card-top">
          <h3>{card.titleZh}</h3>
        </div>
        <p className="hint">建议求助：{card.kindLabel}</p>
        <p className="help-steps">{card.whatToDoZh}</p>
        {card.official ? (
          <OfficialBlock official={card.official} onAskConfirm={onAskConfirm} />
        ) : (
          <p className="hint err">对照表里没有该地的官方号码，不会拨打模型提到的号码。</p>
        )}
        {card.unverifiedSuggestion ? (
          <p className="hint">
            模型还提到了 {card.unverifiedSuggestion}，未核实，不会用来拨打。
            {card.official
              ? `仍使用官方对照表中的 ${formatOfficialLabel(card.official)}。`
              : ""}
          </p>
        ) : null}
        <PhraseBlock lang={card.lang} phrases={card.phrases} usedFallback={card.usedFallback} />
        {dialNote ? <p className="hint ok-note">{dialNote}</p> : null}
        {dialError ? <p className="hint err">{dialError}</p> : null}
      </div>
    </article>
  );
}

function ConfirmSheet({
  official,
  title,
  onCancel,
  onConfirm,
}: {
  official: OfficialNumber;
  title: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="confirm-mask" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="confirm-sheet">
        <h2 id="confirm-title">确认后再拨打</h2>
        <p>
          即将拨打 <strong>{formatOfficialLabel(official)}</strong>
          （{title}）。号码来自{EMERGENCY_NUMBER_SOURCE.name}，不是由模型生成。
        </p>
        <p className="hint">不会在打开页面或第一次点选情况时自动拨出。请再确认国家与号码无误。</p>
        <div className="btn-row">
          <button className="btn btn-accent" type="button" onClick={onConfirm}>
            拨打 {official.number}
          </button>
          <button className="btn btn-ghost" type="button" onClick={onCancel}>
            取消
          </button>
        </div>
      </div>
    </div>
  );
}

async function onCustom(
  e: FormEvent,
  region: Region,
  setBusy: (v: boolean) => void,
  setError: (v: string | null) => void,
  setCard: (v: CustomCard | null) => void,
) {
  e.preventDefault();
  const form = e.target as HTMLFormElement;
  const area = form.querySelector("textarea") as HTMLTextAreaElement | null;
  const text = (area?.value || "").trim();
  if (!text) {
    setError("请先用自己的话说明遇到的情况。");
    return;
  }
  const settings = loadSettings();
  if (!settings) {
    setError("还没有填写 API key。");
    return;
  }
  setBusy(true);
  setError(null);
  try {
    const lang = languageForCountry(region.iso);
    const draft = await draftCustomHelp(settings, {
      situation: text,
      countryIso: region.iso,
      countryName: countryNameZh(region.iso),
      language: lang,
      languageName: languageNameZh(lang),
      place: region.city || region.label,
    });
    const official = pickOfficialNumber(region.iso, draft.kind);
    const resolved = resolveDialNumber(official, draft.suggestedNumber);
    setCard({
      titleZh: draft.titleZh,
      whatToDoZh: draft.whatToDoZh,
      kindLabel: kindLabelZh(draft.kind),
      official: resolved.dial,
      unverifiedSuggestion: resolved.unverifiedSuggestion,
      phrases: draft.phrases,
      lang,
      usedFallback: false,
    });
  } catch (err) {
    setCard(null);
    setError(err instanceof Error ? err.message : "没法起草话术");
  } finally {
    setBusy(false);
  }
}
