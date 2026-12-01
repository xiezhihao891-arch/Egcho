import { describe, expect, it } from "vitest";
import {
  imageTagUrl,
  isAllowedPhotoUrl,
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
