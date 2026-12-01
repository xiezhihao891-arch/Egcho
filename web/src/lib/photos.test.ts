import { describe, expect, it } from "vitest";
import {
  imageTagUrl,
  isAllowedPhotoUrl,
  isAllowedAmapPhotoUrl,
  lonLatToTile,
  osmStaticMapUrl,
  osmTileSketch,
  wikidataIdFromTags,
  wikimediaTitleFromTags,
  wikipediaRefFromTags,
} from "./photos";

describe("isAllowedPhotoUrl", () => {
  it("accepts only https Wikimedia / Wikipedia hosts", () => {
    expect(
      isAllowedPhotoUrl(
        "https://upload.wikimedia.org/wikipedia/commons/8/8a/Test.jpg",
      ),
    ).toBe(true);
    expect(isAllowedPhotoUrl("https://commons.wikimedia.org/wiki/File:Test.jpg")).toBe(
      true,
    );
    expect(isAllowedPhotoUrl("https://en.wikipedia.org/static/images/test.jpg")).toBe(
      true,
    );
    expect(isAllowedPhotoUrl("https://zh.wikipedia.org/wiki/File:x.jpg")).toBe(true);
  });

  it("rejects invented, insecure, or unrelated photo URLs", () => {
    expect(isAllowedPhotoUrl("http://upload.wikimedia.org/test.jpg")).toBe(false);
    expect(isAllowedPhotoUrl("https://picsum.photos/400")).toBe(false);
    expect(isAllowedPhotoUrl("https://source.unsplash.com/random/toilet")).toBe(false);
    expect(isAllowedPhotoUrl("https://example.com/venue.jpg")).toBe(false);
    expect(isAllowedPhotoUrl("https://maps.googleapis.com/photo.jpg")).toBe(false);
    expect(isAllowedPhotoUrl("not a url")).toBe(false);
  });
});

describe("imageTagUrl", () => {
  it("uses an OSM image tag only when the host is an allowed public photo host", () => {
    expect(
      imageTagUrl({
        image: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Pub.jpg",
      }),
    ).toBe("https://upload.wikimedia.org/wikipedia/commons/1/1a/Pub.jpg");
    expect(imageTagUrl({ image: "https://instagram.com/p/abc" })).toBeNull();
    expect(imageTagUrl({ image: "https://i.imgur.com/abc.jpg" })).toBeNull();
    expect(imageTagUrl({ image: "File:Some_pub.jpg" })).toBeNull();
    expect(imageTagUrl({})).toBeNull();
  });
});

describe("wikimedia and wikipedia refs", () => {
  it("reads file titles and wiki references without inventing them", () => {
    expect(wikimediaTitleFromTags({ wikimedia_commons: "File:Foo.jpg" })).toBe(
      "File:Foo.jpg",
    );
    expect(wikimediaTitleFromTags({ image: "File:Bar.jpg" })).toBe("File:Bar.jpg");
    expect(wikipediaRefFromTags({ wikipedia: "en:Some Pub" })).toEqual({
      lang: "en",
      title: "Some Pub",
    });
    expect(wikipediaRefFromTags({ wikipedia: "zh:人民公园" })).toEqual({
      lang: "zh",
      title: "人民公园",
    });
    expect(wikipediaRefFromTags({})).toBeNull();
    expect(wikidataIdFromTags({ wikidata: "Q42" })).toBe("Q42");
    expect(wikidataIdFromTags({ wikidata: "not-an-id" })).toBeNull();
  });
});

describe("osmTileSketch", () => {
  it("prefers tile.openstreetmap.de over the often-blocked .org and never uses a fake venue photo host", () => {
    const sketch = osmTileSketch(22.5431, 114.0579, 16);
    expect(sketch.urls[0].startsWith("https://tile.openstreetmap.de/16/")).toBe(true);
    expect(sketch.urls[0].endsWith(".png")).toBe(true);
    expect(sketch.urls.some((u) => u.includes("tile.openstreetmap.org"))).toBe(true);
    expect(osmStaticMapUrl(22.5431, 114.0579)).toBe(sketch.urls[0]);
    expect(sketch.urls.some((u) => u.includes("picsum") || u.includes("unsplash"))).toBe(false);
  });
});

describe("lonLatToTile", () => {
  it("matches a known Shenzhen tile at z=16", () => {
    const t = lonLatToTile(22.5431, 114.0579, 16);
    expect(t.x).toBe(53531);
    expect(t.y).toBe(28553);
    expect(t.fx).toBeGreaterThan(0);
    expect(t.fx).toBeLessThan(1);
  });
});


describe("isAllowedAmapPhotoUrl", () => {
  it("accepts official 高德 / Autonavi / AliCDN https hosts", () => {
    expect(isAllowedAmapPhotoUrl("https://store.is.autonavi.com/photo/a.jpg")).toBe(true);
    expect(isAllowedAmapPhotoUrl("https://aos-comment.amap.com/foo.jpg")).toBe(true);
    expect(isAllowedAmapPhotoUrl("https://img.alicdn.com/imgextra/foo.jpg")).toBe(true);
  });

  it("rejects other hosts and http", () => {
    expect(isAllowedAmapPhotoUrl("http://aos-comment.amap.com/foo.jpg")).toBe(false);
    expect(isAllowedAmapPhotoUrl("https://upload.wikimedia.org/x.jpg")).toBe(false);
    expect(isAllowedAmapPhotoUrl("https://example.com/x.jpg")).toBe(false);
  });
});
