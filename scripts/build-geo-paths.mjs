import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const SCRATCH = "/tmp/hafiza-geo";
fs.mkdirSync(SCRATCH, { recursive: true });

const LAND_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson";
const COUNTRIES_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson";

function fetchIfMissing(url, dest) {
  if (!fs.existsSync(dest)) {
    execFileSync("/usr/bin/curl", ["-sSL", url, "-o", dest]);
  }
  return JSON.parse(fs.readFileSync(dest, "utf8"));
}

const land = fetchIfMissing(LAND_URL, path.join(SCRATCH, "ne_110m_land.geojson"));
const countries = fetchIfMissing(
  COUNTRIES_URL,
  path.join(SCRATCH, "ne_50m_admin_0_countries.geojson")
);

function ringsToSvgPath(rings, projectFn, minPoints = 4, minDelta = 1.1) {
  const parts = [];
  for (const ring of rings) {
    if (!Array.isArray(ring) || ring.length < minPoints) continue;
    let d = "";
    let prevX = null;
    let prevY = null;
    for (let i = 0; i < ring.length; i++) {
      const [lng, lat] = ring[i];
      const [x, y] = projectFn(lng, lat);
      const rx = Math.round(x);
      const ry = Math.round(y);
      if (i === 0) {
        d += `M${rx} ${ry}`;
        prevX = rx;
        prevY = ry;
      } else if (Math.abs(rx - prevX) >= minDelta || Math.abs(ry - prevY) >= minDelta) {
        d += `L${rx} ${ry}`;
        prevX = rx;
        prevY = ry;
      }
    }
    if (d.includes("L")) {
      parts.push(d + "Z");
    }
  }
  return parts.join("");
}

function geometryToPaths(geometry, projectFn, minDelta = 1.1) {
  if (!geometry) return [];
  if (geometry.type === "Polygon") {
    const p = ringsToSvgPath(geometry.coordinates, projectFn, 4, minDelta);
    return p ? [p] : [];
  }
  if (geometry.type === "MultiPolygon") {
    const out = [];
    for (const poly of geometry.coordinates) {
      const p = ringsToSvgPath(poly, projectFn, 4, minDelta);
      if (p) out.push(p);
    }
    return out;
  }
  return [];
}

// World Equirectangular projection: 1000 x 500
const projectWorld = (lng, lat) => [
  ((lng + 180) / 360) * 1000,
  ((90 - lat) / 180) * 500,
];

const worldPaths = [];
for (const feat of land.features) {
  worldPaths.push(...geometryToPaths(feat.geometry, projectWorld));
}

// Regional Anatolia & Eastern Med Focus: lng 23..47, lat 29..44 -> 1000 x 540
const REG_MIN_LNG = 23;
const REG_MAX_LNG = 47;
const REG_MIN_LAT = 29;
const REG_MAX_LAT = 44;

const projectRegion = (lng, lat) => [
  ((lng - REG_MIN_LNG) / (REG_MAX_LNG - REG_MIN_LNG)) * 1000,
  ((REG_MAX_LAT - lat) / (REG_MAX_LAT - REG_MIN_LAT)) * 540,
];

function bboxIntersects(geometry) {
  const stack = [geometry.coordinates];
  while (stack.length > 0) {
    const cur = stack.pop();
    if (!Array.isArray(cur)) continue;
    if (typeof cur[0] === "number" && typeof cur[1] === "number") {
      const [lng, lat] = cur;
      if (
        lng >= REG_MIN_LNG - 2 &&
        lng <= REG_MAX_LNG + 2 &&
        lat >= REG_MIN_LAT - 2 &&
        lat <= REG_MAX_LAT + 2
      ) {
        return true;
      }
    } else {
      for (const item of cur) stack.push(item);
    }
  }
  return false;
}

const regionCountries = [];
for (const feat of countries.features) {
  if (!bboxIntersects(feat.geometry)) continue;
  const iso = feat.properties?.ADM0_A3 || feat.properties?.ISO_A3 || "";
  const paths = geometryToPaths(feat.geometry, projectRegion, 1.5);
  if (paths.length > 0) {
    regionCountries.push({
      iso,
      name: feat.properties?.NAME || iso,
      d: paths.join(" "),
    });
  }
}

const output = {
  world: {
    width: 1000,
    height: 500,
    paths: worldPaths,
  },
  region: {
    width: 1000,
    height: 540,
    bounds: {
      minLng: REG_MIN_LNG,
      maxLng: REG_MAX_LNG,
      minLat: REG_MIN_LAT,
      maxLat: REG_MAX_LAT,
    },
    countries: regionCountries,
  },
};

const outPath = path.join(ROOT, "data/geo-paths.json");
const jsonStr = JSON.stringify(output);
fs.writeFileSync(outPath, jsonStr, "utf8");
console.log(
  `Generated ${outPath}: ${(jsonStr.length / 1024).toFixed(1)} KB (${worldPaths.length} world paths, ${regionCountries.length} regional country groups)`
);
