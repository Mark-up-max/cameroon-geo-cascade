import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import pngjs from "pngjs";
import gifenc from "gifenc";
import { startServer } from "./serve-demo.mjs";

const { PNG } = pngjs;
const { GIFEncoder, quantize, applyPalette } = gifenc;

const repo = process.cwd();
const assetsDir = path.join(repo, "assets");
const GIF_WIDTH = Number(process.env.GIF_WIDTH) || 900;
const FRAME_INTERVAL = Number(process.env.FRAME_INTERVAL) || 200;

fs.mkdirSync(assetsDir, { recursive: true });

const candidates = [
  process.env.CHROME_PATH,
  process.env.PLAYWRIGHT_EXECUTABLE_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

async function launchBrowser() {
  for (const executablePath of candidates) {
    if (!fs.existsSync(executablePath)) continue;
    try {
      const browser = await chromium.launch({ headless: true, executablePath });
      console.log(`Navigateur : ${executablePath}`);
      return browser;
    } catch (error) {
      console.warn(
        `Impossible de lancer ${executablePath} : ${error instanceof Error ? error.message : error}`
      );
    }
  }

  for (const channel of ["chrome", "msedge"]) {
    try {
      const browser = await chromium.launch({ headless: true, channel });
      console.log(`Navigateur : channel ${channel}`);
      return browser;
    } catch {
      // Essaie le canal suivant.
    }
  }

  throw new Error(
    "Aucun navigateur trouvé. Définissez CHROME_PATH ou PLAYWRIGHT_EXECUTABLE_PATH."
  );
}

function resizePng(png, targetWidth) {
  if (png.width <= targetWidth) return png;
  const scale = targetWidth / png.width;
  const width = Math.max(1, Math.round(png.width * scale));
  const height = Math.max(1, Math.round(png.height * scale));
  const out = new PNG({ width, height });

  for (let y = 0; y < height; y++) {
    const y0 = y / scale;
    const y1 = (y + 1) / scale;
    const sy0 = Math.floor(y0);
    const sy1 = Math.min(png.height, Math.ceil(y1));

    for (let x = 0; x < width; x++) {
      const x0 = x / scale;
      const x1 = (x + 1) / scale;
      const sx0 = Math.floor(x0);
      const sx1 = Math.min(png.width, Math.ceil(x1));

      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      let n = 0;

      for (let sy = sy0; sy < sy1; sy++) {
        for (let sx = sx0; sx < sx1; sx++) {
          const i = (sy * png.width + sx) * 4;
          r += png.data[i];
          g += png.data[i + 1];
          b += png.data[i + 2];
          a += png.data[i + 3];
          n++;
        }
      }

      const di = (y * width + x) * 4;
      out.data[di] = Math.round(r / n);
      out.data[di + 1] = Math.round(g / n);
      out.data[di + 2] = Math.round(b / n);
      out.data[di + 3] = Math.round(a / n);
    }
  }

  return out;
}

function buildPalette(frames) {
  const picks = [
    frames[0],
    frames[Math.floor(frames.length / 2)],
    frames[frames.length - 1],
  ];
  const samples = [];

  for (const frame of picks) {
    for (let i = 0; i < frame.data.length; i += 4 * 11) {
      samples.push(
        frame.data[i],
        frame.data[i + 1],
        frame.data[i + 2],
        frame.data[i + 3]
      );
    }
  }

  return quantize(Uint8Array.from(samples), 256);
}

const { server, url } = await startServer();
const browser = await launchBrowser();

try {
  const gifContext = await browser.newContext({
    viewport: { width: 1200, height: 640 },
    deviceScaleFactor: 1,
  });
  const gifPage = await gifContext.newPage();
  await gifPage.goto(`${url}/demo/?capture=1`, { waitUntil: "networkidle" });
  await gifPage.waitForFunction(() => window.__demoReady === true, null, {
    timeout: 10000,
  });
  await gifPage.waitForTimeout(250);

  const frames = [];
  const startedAt = Date.now();
  let doneAt = 0;

  while (Date.now() - startedAt < 12000) {
    const buffer = await gifPage.screenshot({ type: "png" });
    frames.push(resizePng(PNG.sync.read(buffer), GIF_WIDTH));

    const done = await gifPage.evaluate(() => Boolean(window.__demoDone));
    if (done) {
      if (!doneAt) doneAt = Date.now();
      if (Date.now() - doneAt > 1200) break;
    }

    await gifPage.waitForTimeout(FRAME_INTERVAL);
  }

  const elapsed = Date.now() - startedAt;
  const delay = Math.max(
    120,
    Math.min(400, Math.round(elapsed / Math.max(1, frames.length)))
  );
  const palette = buildPalette(frames);
  const gif = GIFEncoder();

  for (const frame of frames) {
    const index = applyPalette(frame.data, palette);
    gif.writeFrame(index, frame.width, frame.height, { palette, delay });
  }

  gif.finish();
  fs.writeFileSync(path.join(assetsDir, "demo.gif"), Buffer.from(gif.bytes()));
  console.log(`assets/demo.gif (${frames.length} images, ${delay} ms/image)`);
  await gifContext.close();

  const posterContext = await browser.newContext({
    viewport: { width: 1200, height: 640 },
    deviceScaleFactor: 2,
  });
  const posterPage = await posterContext.newPage();
  await posterPage.goto(`${url}/demo/?capture=1`, { waitUntil: "networkidle" });
  await posterPage.waitForFunction(() => window.__demoDone === true, null, {
    timeout: 12000,
  });
  await posterPage.waitForTimeout(700);
  await posterPage.screenshot({
    path: path.join(assetsDir, "demo-poster.png"),
  });
  console.log("assets/demo-poster.png");
  await posterContext.close();

  const mapContext = await browser.newContext({
    viewport: { width: 1200, height: 1700 },
    deviceScaleFactor: 2,
  });
  const mapPage = await mapContext.newPage();
  await mapPage.goto(`${url}/demo/map.html`, { waitUntil: "networkidle" });
  await mapPage.waitForFunction(() => {
    const img = document.querySelector("#map img");
    return Boolean(img && img.complete && img.naturalWidth > 0);
  });
  await mapPage.waitForTimeout(300);
  await mapPage.locator("#map").screenshot({
    path: path.join(assetsDir, "cameroon-regions.png"),
  });
  console.log("assets/cameroon-regions.png");
  await mapContext.close();

  const coverContext = await browser.newContext({
    viewport: { width: 1200, height: 1200 },
    deviceScaleFactor: 2,
  });
  const coverPage = await coverContext.newPage();
  await coverPage.goto(`${url}/demo/cover.html`, { waitUntil: "networkidle" });
  await coverPage.waitForFunction(() => {
    const img = document.querySelector(".map-card img");
    return Boolean(img && img.complete && img.naturalWidth > 0);
  });
  await coverPage.waitForTimeout(300);
  await coverPage.locator("#cover").screenshot({
    path: path.join(assetsDir, "cover.png"),
  });
  console.log("assets/cover.png");
  await coverContext.close();
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
}

console.log("Captures terminées.");
