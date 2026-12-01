import { USER_AGENT, fetchWithTimeout } from "./http";

/**
 * Resolve a *real* public photo for a place.
 * Never invent, generate, or use stock photos as if they were the venue.
 */

export type RealPhoto = {
  status: "real";
  url: string;
  attribution: string;
  license: string;
  source: "wikimedia" | "wikipedia" | "osm-image" | "amap";
};

export type NoPhoto = {
  status: "none";
  reason: "no-tagged-image" | "unresolved" | "disallowed-host";
};

export type Photo = RealPhoto | NoPhoto;

const ALLOWED_HOST_SUFFIXES = [
  "upload.wikimedia.org",
  "commons.wikimedia.org",
  "wikipedia.org",
  "wikimedia.org",
];

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|tif|tiff)$/i;

export function isAllowedPhotoUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_HOST_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`),
    );
  } catch {
    return false;
  }
}

const AMAP_PHOTO_HOST_SUFFIXES = [
  "amap.com",
  "autonavi.com",
  "alicdn.com",
];

/** Official 高德 POI photo hosts only. Call only with a URL returned on that POI. */
export function isAllowedAmapPhotoUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    return AMAP_PHOTO_HOST_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`),
    );
  } catch {
    return false;
  }
}

/** Direct OSM image=* URLs may be on any host; we only accept clearly public, allowed hosts. */
export function imageTagUrl(tags: Record<string, string>): string | null {
  const candidates = [
    tags.image,
    tags["image:0"],
    tags["image:1"],
    tags.photo,
  ];
  for (const raw of candidates) {
    const value = raw?.trim();
    if (!value) continue;
    if (value.startsWith("File:") || value.startsWith("file:")) continue;
    if (/^https:\/\//i.test(value) && isAllowedPhotoUrl(value)) {
      return value;
    }
  }
  return null;
}

export function wikimediaTitleFromTags(
  tags: Record<string, string>,
): string | null {
  const commons = tags.wikimedia_commons?.trim();
  if (commons) {
    const title = commons.includes(":") ? commons : `File:${commons}`;
    return title;
  }
  for (const key of ["image", "image:0", "photo"]) {
    const value = tags[key]?.trim();
    if (!value) continue;
    if (/^(File:|file:)/.test(value)) return value;
    if (!/^https?:/i.test(value) && IMAGE_EXT.test(value)) {
      return value.startsWith("File:") ? value : `File:${value}`;
    }
  }
  return null;
}

export function wikipediaRefFromTags(
  tags: Record<string, string>,
): { lang: string; title: string } | null {
  const raw = tags.wikipedia?.trim();
  if (!raw) return null;
  const match = raw.match(/^([a-z]{2,3}(?:-[a-z]+)?):(.+)$/i);
  if (match) {
    return { lang: match[1].toLowerCase(), title: match[2].trim() };
  }
  if (tags["wikipedia:en"]) {
    return { lang: "en", title: tags["wikipedia:en"].trim() };
  }
  return null;
}

export function wikidataIdFromTags(tags: Record<string, string>): string | null {
  const id = tags.wikidata?.trim();
  if (id && /^Q\d+$/i.test(id)) return id.toUpperCase();
  return null;
}

async function wikiFetch(url: string): Promise<unknown> {
  const res = await fetchWithTimeout(
    url,
    {
      headers: {
        Accept: "application/json",
        "User-Agent": USER_AGENT,
      },
    },
    8000,
  );
  if (!res.ok) throw new Error(`wiki ${res.status}`);
  return res.json();
}

function readExtMetadata(
  meta: Record<string, { value?: string } | undefined> | undefined,
): { attribution: string; license: string } {
  const artist = meta?.Artist?.value
    ? stripHtml(meta.Artist.value)
    : "Wikimedia Commons";
  const license =
    meta?.LicenseShortName?.value ||
    meta?.License?.value ||
    "未知许可";
  const credit = meta?.Credit?.value ? stripHtml(meta.Credit.value) : "";
  const attribution = credit ? `${artist} · ${credit}` : artist;
  return { attribution, license };
}

function stripHtml(s: string): string {
  return s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}

export async function resolveCommonsFile(title: string): Promise<RealPhoto | null> {
  const fileTitle = title.startsWith("File:") || title.startsWith("file:")
    ? title.replace(/^file:/i, "File:")
    : `File:${title}`;
  const url =
    "https://commons.wikimedia.org/w/api.php?" +
    new URLSearchParams({
      action: "query",
      titles: fileTitle,
      prop: "imageinfo",
      iiprop: "url|extmetadata|mime",
      iiurlwidth: "800",
      iilimit: "1",
      format: "json",
      origin: "*",
    }).toString();
  const data = (await wikiFetch(url)) as {
    query?: {
      pages?: Record<
        string,
        {
          imageinfo?: Array<{
            url?: string;
            thumburl?: string;
            mime?: string;
            extmetadata?: Record<string, { value?: string }>;
          }>;
        }
      >;
    };
  };
  const pages = data.query?.pages ? Object.values(data.query.pages) : [];
  const info = pages[0]?.imageinfo?.[0];
  if (!info) return null;
  const candidates = [info.thumburl, info.url].filter((u): u is string => Boolean(u));
  const imageUrl = candidates.find((u) => isAllowedPhotoUrl(u));
  if (!imageUrl) return null;
  if (info.mime && !info.mime.startsWith("image/")) return null;
  const { attribution, license } = readExtMetadata(info.extmetadata);
  return {
    status: "real",
    url: imageUrl,
    attribution: `${attribution} / Wikimedia Commons`,
    license,
    source: "wikimedia",
  };
}

export async function resolveWikipediaPageImage(
  lang: string,
  title: string,
): Promise<RealPhoto | null> {
  const url =
    `https://${lang}.wikipedia.org/w/api.php?` +
    new URLSearchParams({
      action: "query",
      titles: title,
      prop: "pageimages|info",
      inprop: "url",
      pithumbsize: "800",
      piprop: "thumbnail|name|original",
      format: "json",
      origin: "*",
    }).toString();
  const data = (await wikiFetch(url)) as {
    query?: {
      pages?: Record<
        string,
        {
          fullurl?: string;
          original?: { source?: string };
          thumbnail?: { source?: string };
          pageimage?: string;
        }
      >;
    };
  };
  const page = data.query?.pages ? Object.values(data.query.pages)[0] : undefined;
  const imageUrl = page?.original?.source || page?.thumbnail?.source;
  if (!imageUrl || !isAllowedPhotoUrl(imageUrl)) return null;
  return {
    status: "real",
    url: imageUrl,
    attribution: `Wikipedia (${lang})`,
    license: "见原页面许可",
    source: "wikipedia",
  };
}

export async function resolveWikidataP18(qid: string): Promise<RealPhoto | null> {
  const url =
    "https://www.wikidata.org/wiki/Special:EntityData/" +
    encodeURIComponent(qid) +
    ".json";
  const data = (await wikiFetch(url)) as {
    entities?: Record<
      string,
      {
        claims?: {
          P18?: Array<{
            mainsnak?: { datavalue?: { value?: string } };
          }>;
        };
      }
    >;
  };
  const filename = data.entities?.[qid]?.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
  if (!filename || typeof filename !== "string") return null;
  return resolveCommonsFile(filename.startsWith("File:") ? filename : `File:${filename}`);
}

export async function resolvePhoto(
  tags: Record<string, string>,
): Promise<Photo> {
  try {
    const direct = imageTagUrl(tags);
    if (direct) {
      return {
        status: "real",
        url: direct,
        attribution: "OpenStreetMap 标注的图片",
        license: tags["image:license"] || "见原图许可",
        source: "osm-image",
      };
    }
    const commons = wikimediaTitleFromTags(tags);
    if (commons) {
      const photo = await resolveCommonsFile(commons);
      if (photo) return photo;
    }
    const qid = wikidataIdFromTags(tags);
    if (qid) {
      const photo = await resolveWikidataP18(qid);
      if (photo) return photo;
    }
    const wiki = wikipediaRefFromTags(tags);
    if (wiki) {
      const photo = await resolveWikipediaPageImage(wiki.lang, wiki.title);
      if (photo) return photo;
    }
    return { status: "none", reason: "no-tagged-image" };
  } catch {
    return { status: "none", reason: "unresolved" };
  }
}

/** Web Mercator tile index plus fractional position inside the tile (0–1). */
export function lonLatToTile(
  lat: number,
  lon: number,
  z: number,
): { x: number; y: number; fx: number; fy: number } {
  const n = 2 ** z;
  const wrapped = ((lon + 180) % 360 + 360) % 360; // 0–360
  const x = (wrapped / 360) * n;
  const latRad = (lat * Math.PI) / 180;
  const y =
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
  return { x: Math.floor(x), y: Math.floor(y), fx: x - Math.floor(x), fy: y - Math.floor(y) };
}

export type TileSketch = {
  urls: string[];
  fx: number;
  fy: number;
  z: number;
  attribution: string;
};

/**
 * Location sketch tiles. Prefer tile.openstreetmap.de (GreatFire last reported
 * it reachable from mainland China in May 2026; that measurement is stale).
 * Official tile.openstreetmap.org is reported blocked in CN. Never treat these
 * as a photo of the venue.
 */
export function osmTileSketch(lat: number, lon: number, z = 16): TileSketch {
  const tile = lonLatToTile(lat, lon, z);
  const path = `${z}/${tile.x}/${tile.y}.png`;
  return {
    urls: [
      `https://tile.openstreetmap.de/${path}`,
      `https://tile.openstreetmap.org/${path}`,
    ],
    fx: tile.fx,
    fy: tile.fy,
    z,
    attribution: "位置示意来自 OpenStreetMap 瓦片，不是该地点的照片。",
  };
}

/** @deprecated Use osmTileSketch so the client can fall through several hosts. */
export function osmStaticMapUrl(lat: number, lon: number): string {
  return osmTileSketch(lat, lon).urls[0];
}
