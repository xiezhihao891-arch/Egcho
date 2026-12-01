import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { formatDistance, type Coord } from "../lib/geo";
import { type GeocodeHit } from "../lib/geocode";
import { requestGps } from "../lib/location";
import { nearestByKind, type OsmPlace } from "../lib/overpass";
import { fetchNearby, lookupLabel, searchLocation } from "../lib/nearby";
import { amapNavigationUrl, amapMarkerUrl, fetchAmapStaticMap } from "../lib/amap";
import { gcjOf } from "../lib/coord-cn";
import {
  osmTileSketch,
  resolvePhoto,
  type Photo,
} from "../lib/photos";
import { writeHighlights } from "../lib/ai";
import { factsFromTags } from "../lib/facts";
import { hasAmapKey, hasApiKey, loadAmapKey, loadSettings } from "../lib/storage";

type PlaceCard = OsmPlace & {
  photo: Photo | null;
  highlights: string | null;
  highlightsNote: string | null;
};

type LocState =
  | { status: "locating" }
  | { status: "gps"; coord: Coord; label: string | null; accuracyM: number | null }
  | { status: "manual"; coord: Coord; label: string }
  | { status: "denied"; message: string }
  | { status: "failed"; message: string };

export function HomePage() {
  const [loc, setLoc] = useState<LocState>({ status: "locating" });
  const [loadingPlaces, setLoadingPlaces] = useState(false);
  const [placesError, setPlacesError] = useState<string | null>(null);
  const [radiusM, setRadiusM] = useState<number | null>(null);
  const [sourceLabel, setSourceLabel] = useState<string | null>(null);
  const [toilets, setToilets] = useState<PlaceCard[]>([]);
  const [bars, setBars] = useState<PlaceCard[]>([]);
  const [showManual, setShowManual] = useState(false);
  const [manualQ, setManualQ] = useState("");
  const [hits, setHits] = useState<GeocodeHit[]>([]);
  const [manualError, setManualError] = useState<string | null>(null);
  const searchSeq = useRef(0);
  const ready = hasApiKey();
  const mapReady = hasAmapKey();
  const [notice, setNotice] = useState<string | null>(
    mapReady ? null : "要在大陆稳定查找附近，请到设置里填写你自己的免费高德 Web 服务 Key。官方接口在国内可直连，无需 VPN。没有 Key 时会尝试备用国际接口，但不能保证能查到。",
  );

  const runSearch = useCallback(async (coord: Coord) => {
    const seq = ++searchSeq.current;
    setLoadingPlaces(true);
    setPlacesError(null);
    try {
      const result = await fetchNearby(coord);
      if (seq !== searchSeq.current) return;
      setRadiusM(result.radiusM);
      setSourceLabel(result.sourceLabel);
      setNotice(result.notice);
      const split = nearestByKind(result.places);
      const toCards = (list: OsmPlace[]): PlaceCard[] =>
        list.map((p) => ({
          ...p,
          photo: null,
          highlights: null,
          highlightsNote: ready ? "正在根据公开标签写特别的点…" : "填好 API 后，会根据公开标签写特别的点。",
        }));
      const toiletCards = toCards(split.toilets);
      const barCards = toCards(split.bars);
      setToilets(toiletCards);
      setBars(barCards);
      setLoadingPlaces(false);
      void enrich(toiletCards, barCards, () => seq === searchSeq.current, setToilets, setBars);
    } catch (err) {
      if (seq !== searchSeq.current) return;
      setLoadingPlaces(false);
      setPlacesError(err instanceof Error ? err.message : "查找附近地点失败");
    }
  }, [ready]);

  const locate = useCallback(async () => {
    setLoc({ status: "locating" });
    setShowManual(false);
    const result = await requestGps();
    if (result.ok) {
      setLoc({
        status: "gps",
        coord: result.coord,
        label: null,
        accuracyM: result.accuracyM,
      });
      void lookupLabel(result.coord).then((label) => {
        setLoc((prev) =>
          prev.status === "gps" &&
          prev.coord.lat === result.coord.lat &&
          prev.coord.lon === result.coord.lon
            ? { ...prev, label }
            : prev,
        );
      });
      await runSearch(result.coord);
      return;
    }
    setLoc({
      status: result.reason === "denied" ? "denied" : "failed",
      message: result.message,
    });
    setShowManual(true);
  }, [runSearch]);

  useEffect(() => {
    void locate();
  }, [locate]);

  const coord =
    loc.status === "gps" || loc.status === "manual" ? loc.coord : null;

  async function onManualSearch() {
    setManualError(null);
    try {
      const found = await searchLocation(manualQ, coord ?? undefined);
      if (found.length === 0) {
        setHits([]);
        setManualError("没有找到这个位置。换个地名再试试。");
        return;
      }
      setHits(found);
    } catch (err) {
      setManualError(err instanceof Error ? err.message : "地名搜索失败");
    }
  }

  async function pickManual(hit: GeocodeHit) {
    setHits([]);
    setShowManual(false);
    setLoc({ status: "manual", coord: hit.coord, label: hit.name });
    await runSearch(hit.coord);
  }

  return (
    <main>
      <section className="hero">
        <h1>附近的厕所和酒吧</h1>
        <p>先用定位找真实地点，再用你的 AI 写出每一处已经能核实的特别的点。</p>
        <div className="location-row">
          <div>{locationCopy(loc)}</div>
          <button className="text-btn" type="button" onClick={() => void locate()}>
            {loc.status === "locating" ? "定位中" : "重新定位"}
          </button>
        </div>
        {!mapReady || !ready ? (
          <div className="btn-row">
            {!mapReady ? (
              <Link to="/settings" className="btn btn-accent" style={{ textDecoration: "none" }}>
                填写高德 Key
              </Link>
            ) : (
              <Link to="/settings" className="btn btn-ghost" style={{ textDecoration: "none" }}>
                再填写 AI 接口
              </Link>
            )}
          </div>
        ) : null}
      </section>

      {showManual ? (
        <div className="manual">
          <label htmlFor="manual">用手输位置查找（备用）</label>
          <input
            id="manual"
            value={manualQ}
            onChange={(e) => setManualQ(e.target.value)}
            placeholder="街道、地标或城市"
            onKeyDown={(e) => {
              if (e.key === "Enter") void onManualSearch();
            }}
          />
          <div className="btn-row">
            <button className="btn btn-ghost" type="button" onClick={() => void onManualSearch()}>
              搜索位置
            </button>
          </div>
          {manualError ? <p className="hint err">{manualError}</p> : null}
          {hits.length ? (
            <div className="hits">
              {hits.map((hit) => (
                <button key={`${hit.coord.lat},${hit.coord.lon}`} type="button" onClick={() => void pickManual(hit)}>
                  {hit.name}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : loc.status === "gps" || loc.status === "manual" ? (
        <div className="section">
          <button className="text-btn" type="button" onClick={() => setShowManual((v) => !v)}>
            改用手输位置
          </button>
        </div>
      ) : null}

      {notice && !placesError ? (
        <div className="banner">
          <h2>{mapReady ? "查找说明" : "还需要高德 Key"}</h2>
          <p>{notice}</p>
          {!mapReady ? (
            <div className="btn-row">
              <Link to="/settings" className="btn btn-accent" style={{ textDecoration: "none" }}>
                去设置填写
              </Link>
            </div>
          ) : null}
        </div>
      ) : null}

      {placesError ? (
        <div className="banner">
          <h2>附近地点没查到</h2>
          <p>{placesError}</p>
          <div className="btn-row">
            {coord ? (
              <button className="btn" type="button" onClick={() => void runSearch(coord)}>
                重新查找
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {loadingPlaces || loc.status === "locating" ? (
        <div className="section">
          <div className="skel" />
          <div className="skel" />
        </div>
      ) : null}

      {!loadingPlaces && coord && !placesError ? (
        <>
          <PlaceSection
            title="公共厕所"
            count={toilets.length}
            radiusM={radiusM}
            empty="这附近的公开地图里，还没有标注公共厕所。"
            places={toilets}
          />
          <PlaceSection
            title="酒吧"
            count={bars.length}
            radiusM={radiusM}
            empty="这附近的公开地图里，还没有标注酒吧或酒馆。"
            places={bars}
          />
          <p className="foot">
            地点按直线距离由近到远排列。
            {sourceLabel ? `本次经 ${sourceLabel} 查询。` : ""}
            {sourceLabel?.includes("高德")
              ? " 坐标已在手机 GPS（WGS-84）与高德（GCJ-02）之间换算，距离和「怎么走」不会用错坐标系。"
              : " 地图数据 © OpenStreetMap contributors。备用国际接口在大陆可能不稳定。"}
            {" "}只有该地点自带官方实拍链接时才显示照片；没有就标明「没有实拍照片」，不会用生成图或图库冒充。
            {radiusM ? ` 本次检索范围约 ${radiusM >= 1000 ? `${radiusM / 1000} km` : `${radiusM} m`}。` : ""}
          </p>
        </>
      ) : null}
    </main>
  );
}

function locationCopy(loc: LocState) {
  if (loc.status === "locating") {
    return (
      <>
        <strong>正在读取定位</strong>
        <span>会向系统申请位置权限，只用一次查找附近。</span>
      </>
    );
  }
  if (loc.status === "gps") {
    return (
      <>
        <strong>{loc.label || "已用系统定位"}</strong>
        <span>
          {loc.coord.lat.toFixed(5)}, {loc.coord.lon.toFixed(5)}
          {loc.accuracyM != null ? ` · 精度约 ${Math.round(loc.accuracyM)} m` : ""}
        </span>
      </>
    );
  }
  if (loc.status === "manual") {
    return (
      <>
        <strong>手输位置（备用）</strong>
        <span>{loc.label}</span>
      </>
    );
  }
  return (
    <>
      <strong>还没有当前位置</strong>
      <span>{loc.message}</span>
    </>
  );
}

function PlaceSection({
  title,
  count,
  radiusM,
  empty,
  places,
}: {
  title: string;
  count: number;
  radiusM: number | null;
  empty: string;
  places: PlaceCard[];
}) {
  return (
    <section className="section">
      <div className="section-head">
        <h2>{title}</h2>
        <em>
          {count ? `${count} 处，最近在前` : radiusM ? "附近没有结果" : ""}
        </em>
      </div>
      {places.length === 0 ? <p className="empty">{empty}</p> : places.map((p) => <Card key={p.id} place={p} />)}
    </section>
  );
}

function Card({ place }: { place: PlaceCard }) {
  const facts = factsFromTags(place);
  const gcj = gcjOf(place);
  const walk = amapNavigationUrl(gcj, place.name);
  const mapLink = amapMarkerUrl(gcj, place.name);
  const photo = place.photo;
  const [photoBroken, setPhotoBroken] = useState(false);
  const showPhoto = photo?.status === "real" && !photoBroken;
  return (
    <article className="card">
      <div className="media">
        {showPhoto && photo?.status === "real" ? (
          <>
            <img
              src={photo.url}
              alt={`${place.name} 的公开照片`}
              onError={() => setPhotoBroken(true)}
            />
            <div className="photo-credit">
              实拍来源：{photo.attribution}
              {photo.license ? ` · ${photo.license}` : ""}
            </div>
          </>
        ) : (
          <Placeholder place={place} />
        )}
      </div>
      <div className="card-body">
        <div className="card-top">
          <h3>{place.name}</h3>
          <div className="dist">{formatDistance(place.distanceMeters)}</div>
        </div>
        {facts.length ? (
          <div className="chips">
            {facts.slice(0, 6).map((f) => (
              <span className="chip" key={f.key}>
                {f.value}
              </span>
            ))}
          </div>
        ) : null}
        {place.highlights ? (
          <div className="highlights">{place.highlights}</div>
        ) : (
          <div className="highlights muted">{place.highlightsNote}</div>
        )}
        <div className="card-actions">
          <a href={walk}>怎么走</a>
          <a href={mapLink} target="_blank" rel="noreferrer">
            在地图打开
          </a>
        </div>
      </div>
    </article>
  );
}

function Placeholder({ place }: { place: OsmPlace }) {
  const gcj = gcjOf(place);
  const amapKey = loadAmapKey();
  const [amapUrl, setAmapUrl] = useState<string | null>(null);
  const [amapTried, setAmapTried] = useState(!amapKey);
  const sketch = osmTileSketch(place.lat, place.lon);
  const [index, setIndex] = useState(0);
  const osmUrl = !amapUrl && amapTried ? sketch.urls[index] : undefined;
  const showSketch = Boolean(amapUrl || osmUrl);

  useEffect(() => {
    if (!amapKey) return;
    let active = true;
    let created: string | null = null;
    void fetchAmapStaticMap(gcj, amapKey).then((url) => {
      if (!active) {
        if (url) URL.revokeObjectURL(url);
        return;
      }
      created = url;
      setAmapUrl(url);
      setAmapTried(true);
    });
    return () => {
      active = false;
      if (created) URL.revokeObjectURL(created);
    };
  }, [amapKey, gcj.lat, gcj.lon]);

  const credit = amapUrl
    ? "位置示意来自高德地图，不是实拍照片"
    : `${sketch.attribution} ${place.lat.toFixed(5)}, ${place.lon.toFixed(5)}`;

  return (
    <div className="media-ph" style={showSketch ? { padding: 0, position: "relative", overflow: "hidden" } : undefined}>
      {amapUrl ? (
        <img
          className="map-tile"
          src={amapUrl}
          alt={`${place.name} 附近的高德地图位置示意，不是该地点的实拍照片`}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : osmUrl ? (
        <>
          <img
            className="map-tile"
            src={osmUrl}
            alt={`${place.name} 附近的 OpenStreetMap 位置示意，不是该地点的实拍照片`}
            style={{
              position: "absolute",
              left: `${50 - sketch.fx * 100}%`,
              top: `${50 - sketch.fy * 100}%`,
              width: "140%",
              height: "140%",
              maxWidth: "none",
              objectFit: "cover",
              transform: "translate(-50%, -50%)",
            }}
            onError={() => setIndex((i) => i + 1)}
          />
          <div className="map-pin" aria-hidden="true" />
        </>
      ) : null}
      <div
        className="ph-label"
        style={
          showSketch
            ? {
                position: "absolute",
                left: 12,
                bottom: 12,
                right: 12,
                background: "rgba(243,240,234,0.94)",
                borderRadius: 8,
                padding: "8px 10px",
                zIndex: 1,
              }
            : undefined
        }
      >
        <div>没有实拍照片</div>
        <div className="ph-sub">{credit}</div>
      </div>
    </div>
  );
}

async function enrich(
  toilets: PlaceCard[],
  bars: PlaceCard[],
  isCurrent: () => boolean,
  setToilets: (p: PlaceCard[]) => void,
  setBars: (p: PlaceCard[]) => void,
) {
  const settings = loadSettings();
  const all = [...toilets, ...bars];

  const withPhotos = await mapPool(all, 4, async (place) => {
    if (place.photoHint?.url) {
      const photo: Photo = {
        status: "real",
        url: place.photoHint.url,
        attribution: place.photoHint.attribution,
        license: place.photoHint.license || "",
        source: "amap",
      };
      return { ...place, photo };
    }
    const photo = await resolvePhoto(place.tags);
    return { ...place, photo };
  });
  if (!isCurrent()) return;
  apply(withPhotos);

  if (!settings) return;
  const withText = await mapPool(withPhotos, 2, async (place) => {
    try {
      const highlights = await writeHighlights(settings, place);
      return { ...place, highlights, highlightsNote: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : "模型没有写出来";
      return {
        ...place,
        highlights: null,
        highlightsNote: `${message}。下面只保留地图里已有的信息，不会编造。`,
      };
    }
  });
  if (!isCurrent()) return;
  apply(withText);

  function apply(list: PlaceCard[]) {
    const t = list.filter((p) => p.kind === "toilet");
    const b = list.filter((p) => p.kind === "bar");
    setToilets(t);
    setBars(b);
  }
}

async function mapPool<T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>,
): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      out[i] = await fn(items[i]);
    }
  }
  const n = Math.min(limit, items.length);
  await Promise.all(Array.from({ length: n }, () => worker()));
  return out;
}
