import fs from "node:fs";
import path from "node:path";

const repo = process.cwd();
const assetsDir = path.join(repo, "assets");
const geojsonPath = path.join(assetsDir, "cameroon-adm1.geojson");
const geojsonUrl =
  "https://www.geoboundaries.org/data/snapshots/1c423398df24ddf6e730b116567d2181c9782778d0459c3f3b76ca2f9f12b6bc/gbOpen/CMR/ADM1/geoBoundaries-CMR-ADM1.geojson";

const fold = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");

async function loadGeoJson() {
  fs.mkdirSync(assetsDir, { recursive: true });
  if (fs.existsSync(geojsonPath)) {
    return JSON.parse(fs.readFileSync(geojsonPath, "utf8"));
  }
  console.log("Téléchargement du GeoJSON geoBoundaries…");
  const response = await fetch(geojsonUrl);
  if (!response.ok) throw new Error(`GeoJSON HTTP ${response.status}`);
  const text = await response.text();
  fs.writeFileSync(geojsonPath, text, "utf8");
  return JSON.parse(text);
}

const { getRegions, getArrondissementsByRegion } = await import("../dist/index.mjs");

const regions = getRegions();
const counts = new Map(
  regions.map((r) => [r.id, getArrondissementsByRegion(r.id).length])
);
const countValues = [...counts.values()];
const minCount = Math.min(...countValues);
const maxCount = Math.max(...countValues);

const nameToRegion = new Map();
for (const r of regions) {
  nameToRegion.set(fold(r.nameEn), r);
  nameToRegion.set(fold(r.nameFr), r);
  nameToRegion.set(r.code.toLowerCase(), r);
}
const adamaoua = regions.find((r) => r.code === "AD");
if (adamaoua) nameToRegion.set("adamaoua", adamaoua);

const geojson = await loadGeoJson();

const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 180 / 2));
const polygonsOf = (geometry) => {
  if (geometry.type === "Polygon") return [geometry.coordinates];
  if (geometry.type === "MultiPolygon") return geometry.coordinates;
  return [];
};

const allPoints = [];
for (const feature of geojson.features) {
  for (const polygon of polygonsOf(feature.geometry)) {
    for (const ring of polygon) {
      for (const [lon, lat] of ring) allPoints.push([lon, lat]);
    }
  }
}
const lons = allPoints.map((p) => p[0]);
const mercs = allPoints.map((p) => merc(p[1]));
const minLon = Math.min(...lons);
const maxLon = Math.max(...lons);
const minMerc = Math.min(...mercs);
const maxMerc = Math.max(...mercs);
const lonSpan = maxLon - minLon;
const mercSpan = maxMerc - minMerc;
const aspect = mercSpan / ((lonSpan * Math.PI) / 180);

const STOPS = [
  [0, [209, 250, 229]],
  [0.45, [52, 211, 153]],
  [1, [4, 120, 87]],
];
function colorFor(count) {
  const t = maxCount === minCount ? 0.5 : (count - minCount) / (maxCount - minCount);
  let a = STOPS[0];
  let b = STOPS[STOPS.length - 1];
  for (let i = 0; i < STOPS.length - 1; i++) {
    if (t >= STOPS[i][0] && t <= STOPS[i + 1][0]) {
      a = STOPS[i];
      b = STOPS[i + 1];
      break;
    }
  }
  const local = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
  const rgb = a[1].map((v, i) => Math.round(v + (b[1][i] - v) * local));
  return `#${rgb.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
function textColorFor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#064e3b" : "#ffffff";
}

const LABEL_OFFSETS = {
  EN: [0, 8],
  LT: [6, -8],
  NW: [-30, -10],
  SW: [22, 24],
  OU: [4, -12],
  CE: [-6, 0],
  SU: [10, 6],
};

function ringCentroid(ring) {
  let area = 0;
  let cx = 0;
  let cy = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[(i + 1) % ring.length];
    const cross = x1 * y2 - x2 * y1;
    area += cross;
    cx += (x1 + x2) * cross;
    cy += (y1 + y2) * cross;
  }
  area /= 2;
  if (Math.abs(area) < 1e-9) {
    return { area: 0, x: ring[0][0], y: ring[0][1] };
  }
  return { area: Math.abs(area), x: cx / (6 * area), y: cy / (6 * area) };
}

function renderSvg({ plain }) {
  const width = plain ? 900 : 800;
  const marginX = plain ? 30 : 100;
  const top = plain ? 30 : 190;
  const bottom = plain ? 30 : 150;
  const height = width * aspect;
  const viewW = width + marginX * 2;
  const viewH = height + top + bottom;

  const project = (lon, lat) => [
    marginX + ((lon - minLon) / lonSpan) * width,
    top + ((maxMerc - merc(lat)) / mercSpan) * height,
  ];
  const fmt = (n) => Math.round(n * 100) / 100;

  const paths = [];
  const labels = [];

  for (const feature of geojson.features) {
    const region = nameToRegion.get(fold(feature.properties.shapeName));
    if (!region) {
      console.warn("Région non reconnue :", feature.properties.shapeName);
      continue;
    }
    const count = counts.get(region.id) ?? 0;
    const fill = colorFor(count);
    const textColor = textColorFor(fill);
    const parts = [];
    let largest = { area: -1, x: 0, y: 0 };

    for (const polygon of polygonsOf(feature.geometry)) {
      const ringPaths = [];
      for (const ring of polygon) {
        const projected = ring.map(([lon, lat]) => project(lon, lat));
        const centroid = ringCentroid(projected);
        if (centroid.area > largest.area) largest = centroid;
        const d =
          projected
            .map(([x, y], i) => `${i === 0 ? "M" : "L"}${fmt(x)} ${fmt(y)}`)
            .join(" ") + " Z";
        ringPaths.push(d);
      }
      parts.push(ringPaths.join(" "));
    }

    paths.push(
      `<path d="${parts.join(" ")}" fill="${fill}" stroke="#065f46" stroke-opacity="0.35" stroke-width="1.4" fill-rule="evenodd"/>`
    );

    const [ox, oy] = LABEL_OFFSETS[region.code] ?? [0, 0];
    const lx = largest.x + ox;
    const ly = largest.y + oy;
    const halo = textColor === "#ffffff" ? "#064e3b" : "#ffffff";
    labels.push(
      `<g text-anchor="middle" fill="${textColor}" stroke="${halo}" stroke-width="3.5" paint-order="stroke" stroke-linejoin="round" font-family="Inter, Segoe UI, system-ui, sans-serif">` +
        `<text x="${fmt(lx)}" y="${fmt(ly)}" font-size="22" font-weight="700">${region.nameFr}</text>` +
        `<text x="${fmt(lx)}" y="${fmt(ly + 24)}" font-size="19" font-weight="600" opacity="0.9">${count}</text>` +
        `</g>`
    );
  }

  const bg = plain
    ? ""
    : `<rect width="${viewW}" height="${viewH}" rx="28" fill="#ffffff"/>`;
  const title = plain
    ? ""
    : `<text x="${marginX}" y="78" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="40" font-weight="800" fill="#064e3b">Cameroun</text>` +
      `<text x="${marginX}" y="118" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="22" font-weight="500" fill="#047857">Arrondissements par région</text>` +
      `<text x="${viewW - marginX}" y="78" text-anchor="end" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="22" font-weight="700" fill="#059669">360</text>` +
      `<text x="${viewW - marginX}" y="104" text-anchor="end" font-family="Inter, Segoe UI, system-ui, sans-serif" font-size="14" fill="#64748b">arrondissements</text>`;

  let legend = "";
  if (!plain) {
    const lx = marginX;
    const ly = viewH - 78;
    const steps = 12;
    const barW = 240;
    const barH = 12;
    const gradient = Array.from({ length: steps }, (_, i) => {
      const t = i / (steps - 1);
      const c = colorFor(minCount + t * (maxCount - minCount));
      return `<rect x="${lx + (barW / steps) * i}" y="${ly}" width="${barW / steps + 1}" height="${barH}" fill="${c}"/>`;
    }).join("");
    legend =
      `<g font-family="Inter, Segoe UI, system-ui, sans-serif">` +
      gradient +
      `<text x="${lx}" y="${ly + 34}" font-size="14" fill="#475569">${minCount}</text>` +
      `<text x="${lx + barW}" y="${ly + 34}" text-anchor="end" font-size="14" fill="#475569">${maxCount}</text>` +
      `<text x="${lx + barW + 24}" y="${ly + 12}" font-size="13" fill="#64748b">Source : Open Admin Data / MINAT</text>` +
      `</g>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(viewW)} ${fmt(viewH)}" width="${fmt(viewW)}" height="${fmt(viewH)}" role="img" aria-label="Carte des régions du Cameroun et nombre d'arrondissements">` +
    `<metadata>Frontières : geoBoundaries (CC-BY 3.0). Données : cameroon-geo-cascade / Open Admin Data (CC-BY-4.0), MINAT.</metadata>` +
    bg +
    title +
    `<g>${paths.join("")}</g>` +
    `<g>${labels.join("")}</g>` +
    legend +
    `</svg>`
  );
}

const fullSvg = renderSvg({ plain: false });
const plainSvg = renderSvg({ plain: true });
fs.mkdirSync(assetsDir, { recursive: true });
fs.writeFileSync(path.join(assetsDir, "cameroon-regions.svg"), fullSvg, "utf8");
fs.writeFileSync(path.join(assetsDir, "cameroon-regions-plain.svg"), plainSvg, "utf8");
console.log("Carte générée : assets/cameroon-regions.svg");
console.log("Carte (sans titre) : assets/cameroon-regions-plain.svg");
console.log(`Comptes : min=${minCount}, max=${maxCount}`);
