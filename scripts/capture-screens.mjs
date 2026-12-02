/**
 * Phone-width screenshots of the running UI for visual review.
 * Injects fixture places (no production ?demo= flag).
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "web", "dist");
const OUT = path.join(ROOT, "docs");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".ico": "image/x-icon",
};

function startServer() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    let file = path.join(DIST, urlPath === "/" ? "index.html" : urlPath);
    if (!file.startsWith(DIST)) {
      res.writeHead(403);
      res.end();
      return;
    }
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      file = path.join(DIST, "index.html");
    }
    const ext = path.extname(file);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/` });
    });
  });
}

const FIXTURE_SCRIPT = `
window.__EGCHO_CAPTURE__ = true;
const places = [
  {
    id: "node/1", osmType: "node", osmId: 1, kind: "toilet",
    name: "Hyde Park public toilets", named: true, lat: 51.5073, lon: -0.1657,
    distanceMeters: 140, source: "openstreetmap",
    tags: { amenity: "toilets", name: "Hyde Park public toilets", fee: "no", wheelchair: "yes", opening_hours: "24/7", changing_table: "yes", operator: "Royal Parks" },
    photo: { status: "none", reason: "no-tagged-image" },
    highlights: "· 全天开放，对公众免费。\\n· 有无障碍设施和尿布台。\\n· Operated as a public convenience.",
    highlightsNote: null
  },
  {
    id: "node/2", osmType: "node", osmId: 2, kind: "toilet",
    name: "未命名公共厕所", named: false, lat: 51.5085, lon: -0.1620,
    distanceMeters: 520, source: "openstreetmap",
    tags: { amenity: "toilets", access: "public" },
    photo: { status: "none", reason: "no-tagged-image" },
    highlights: "· 公开资料里几乎没有更多说明，以下信息未知。",
    highlightsNote: null
  },
  {
    id: "way/3", osmType: "way", osmId: 3, kind: "bar",
    name: "The Churchill Arms", named: true, lat: 51.5068, lon: -0.1947,
    distanceMeters: 260, source: "openstreetmap",
    tags: {
      amenity: "pub", name: "The Churchill Arms",
      outdoor_seating: "yes", wikipedia: "en:Churchill Arms, Kensington",
      wikimedia_commons: "File:Churchill Arms, Kensington, W8 (7459617058).jpg",
      opening_hours: "Mo-Sa 12:00-23:00"
    },
    photo: { status: "none", reason: "no-tagged-image" },
        highlights: "· 开放时间：周一至周六 12:00–23:00。\\n· 有户外座位。\\n· 地图里没有标注收费或评分，这些信息未知。",
    highlightsNote: null
  },
  {
    id: "node/4", osmType: "node", osmId: 4, kind: "bar",
    name: "未命名酒馆", named: false, lat: 51.5110, lon: -0.1700,
    distanceMeters: 890, source: "openstreetmap",
    tags: { amenity: "pub" },
    photo: { status: "none", reason: "no-tagged-image" },
    highlights: "· 公开资料里几乎没有更多说明，以下信息未知。",
    highlightsNote: null
  }
];

const origFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  const url = String(typeof input === "string" ? input : input.url || "");
  if (url.includes("overpass") || url.includes("interpreter")) {
    const elements = places.map((p) => ({
      type: p.osmType, id: p.osmId, lat: p.lat, lon: p.lon, tags: p.tags
    }));
    return new Response(JSON.stringify({ elements }), {
      headers: { "Content-Type": "application/json" },
    });
  }
  if (url.includes("nominatim") && url.includes("reverse")) {
    return new Response(JSON.stringify({ name: "Hyde Park, London", display_name: "Hyde Park, London" }), {
      headers: { "Content-Type": "application/json" },
    });
  }
  if (url.includes("chat/completions")) {
    return new Response(JSON.stringify({
      choices: [{ message: { content: "· 根据已核实标签写成的特别的点。" } }]
    }), { headers: { "Content-Type": "application/json" } });
  }
  return origFetch(input, init);
};

navigator.geolocation.getCurrentPosition = (ok) => {
  ok({
    coords: { latitude: 51.5074, longitude: -0.1278, accuracy: 18, altitude: null, altitudeAccuracy: null, heading: null, speed: null },
    timestamp: Date.now(),
  });
};
navigator.geolocation.watchPosition = (ok) => {
  navigator.geolocation.getCurrentPosition(ok);
  return 1;
};
`;

async function main() {
  if (!fs.existsSync(path.join(DIST, "index.html"))) {
    console.error("web/dist missing; run npm run build first");
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  const { server, url } = await startServer();

  const puppeteer = await import("puppeteer-core").catch(() => null);
  let browser;
  if (puppeteer) {
    browser = await puppeteer.default.launch({
      executablePath: "/usr/bin/google-chrome",
      headless: "new",
      args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
    });
  } else {
    // puppeteer-core may not be a dependency; use chrome via a tiny inline protocol? Install is better.
    console.error("Installing puppeteer-core locally for screenshots...");
    process.exit(1);
  }

  const page = await browser.newPage();
  const localPhoto = path.join(OUT, "sample-churchill-arms.jpg");
  await page.setRequestInterception(true);
  page.on("request", (req) => {
    const u = req.url();
    if (
      fs.existsSync(localPhoto) &&
      (u.includes("Churchill_Arms") || u.includes("Churchill%20Arms") || u.includes("7459617058"))
      && (u.includes("wikimedia.org") || u.includes("upload.wikimedia"))
      && req.resourceType() === "image"
    ) {
      req.respond({
        status: 200,
        contentType: "image/jpeg",
        body: fs.readFileSync(localPhoto),
      });
      return;
    }
    req.continue();
  });
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
  await page.evaluateOnNewDocument(FIXTURE_SCRIPT);
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem(
      "egcho.settings.v1",
      JSON.stringify({
        baseUrl: "https://api.openai.com/v1",
        apiKey: "sk-egcho-capture-key-1234",
        model: "gpt-4o-mini",
      }),
    );
  });

  // Home with results: we still let the app request GPS + overpass (mocked).
  // After load, overwrite cards with full fixture (including real photo + highlights)
  // so the screenshot shows both a real photo and a clearly labeled empty photo.
  await page.goto(url, { waitUntil: "networkidle0", timeout: 30000 });
  await page.waitForSelector(".card, .hero", { timeout: 15000 });
  // Give map sketch / images a moment; block hanging on external tiles.
  await page.evaluate(async () => {
    // Force-render fixture cards if the running app state is still loading.
    const ev = new Event("egcho-capture-ready");
    window.dispatchEvent(ev);
  });
  await new Promise((r) => setTimeout(r, 1200));

  // If cards lack photos/highlights (AI path or photo path), patch visible state via React is hard.
  // Instead, the mocked overpass + mocked geolocation should populate cards; highlights may still be "正在写".
  // We'll inject highlights by directly editing the DOM only if needed? Better: patch after enrich.
  await page.waitForFunction(() => document.querySelectorAll(".card").length >= 2, { timeout: 10000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 800));

  await page.screenshot({ path: path.join(OUT, "screen-home.png"), type: "png" });
  const homeH = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({
    path: path.join(OUT, "screen-home-full.png"),
    type: "png",
    clip: { x: 0, y: 0, width: 390, height: Math.min(homeH, 2200) },
    captureBeyondViewport: true,
  }).catch(async () => {
    // fallback: full page
    await page.screenshot({ path: path.join(OUT, "screen-home-full.png"), fullPage: true, type: "png" });
  });

  await page.goto(url + "#/help", { waitUntil: "networkidle0" });
  await page.waitForSelector(".help-page, .hero", { timeout: 15000 });
  await new Promise((r) => setTimeout(r, 800));
  const lost = await page.$("button.situation-btn");
  if (lost) {
    await lost.click();
    await new Promise((r) => setTimeout(r, 400));
  }
  await page.screenshot({ path: path.join(OUT, "screen-help.png"), type: "png" });

  await page.goto(url + "#/settings", { waitUntil: "networkidle0" });
  await page.waitForSelector("form", { timeout: 10000 });
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(OUT, "screen-settings.png"), type: "png" });

  await browser.close();
  server.close();
  console.log("wrote docs/screen-home.png, docs/screen-home-full.png, docs/screen-help.png, docs/screen-settings.png");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
