import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const args = process.argv.slice(2);
const DRY_RUN = args.includes("--dry-run");
const NO_FAIL = args.includes("--no-fail");
const reportIdx = args.indexOf("--report");
const REPORT_PATH =
  reportIdx >= 0 && args[reportIdx + 1] ? args[reportIdx + 1] : null;

const CONCURRENCY = 6;
const TIMEOUT_MS = 15000;
const USER_AGENT =
  "Mozilla/5.0 (compatible; TibbinHafizasi-LinkMonitor/1.0; +https://hafiza.saglikhakki.net)";

const SOFT_STATUS = new Set([401, 403, 429]);
const HARD_BROKEN_STATUS = new Set([404, 410]);

function collectTargetFiles() {
  const files = [
    path.join(ROOT, "CITATION.cff"),
    path.join(ROOT, "data", "site-config.json"),
    path.join(ROOT, "data", "archive-media.json"),
  ];
  for (const locale of ["tr", "en"]) {
    const dir = path.join(ROOT, "data", locale);
    if (!fs.existsSync(dir)) continue;
    for (const entry of fs.readdirSync(dir)) {
      if (entry.endsWith(".json")) {
        files.push(path.join(dir, entry));
      }
    }
  }
  return files.filter((f) => fs.existsSync(f));
}

function extractUrlsFromText(text) {
  const matches = text.match(/https?:\/\/[^\s"'<>\\`)\]]+/g) || [];
  return matches.map((u) => u.replace(/[.,;]+$/, ""));
}

function gatherUrls() {
  const urlSources = new Map();
  for (const abs of collectTargetFiles()) {
    const rel = path.relative(ROOT, abs);
    const content = fs.readFileSync(abs, "utf8");
    for (const url of extractUrlsFromText(content)) {
      if (url.includes("hafiza.saglikhakki.net")) continue;
      if (!urlSources.has(url)) urlSources.set(url, new Set());
      urlSources.get(url).add(rel);
    }
  }
  return urlSources;
}

async function fetchWithTimeout(url, method) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method,
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      },
    });
    return { ok: true, status: res.status };
  } catch (err) {
    return {
      ok: false,
      error: err?.name === "AbortError" ? `Timeout (${TIMEOUT_MS}ms)` : err?.message || String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

async function checkUrl(url) {
  let result = await fetchWithTimeout(url, "HEAD");
  if (!result.ok || result.status === 403 || result.status === 405 || result.status === 501) {
    result = await fetchWithTimeout(url, "GET");
  }

  if (!result.ok) {
    return { url, category: "broken", status: null, detail: result.error };
  }
  if (HARD_BROKEN_STATUS.has(result.status) || result.status >= 500) {
    return { url, category: "broken", status: result.status, detail: `HTTP ${result.status}` };
  }
  if (SOFT_STATUS.has(result.status)) {
    return { url, category: "soft", status: result.status, detail: `HTTP ${result.status}` };
  }
  if (result.status >= 400) {
    return { url, category: "soft", status: result.status, detail: `HTTP ${result.status}` };
  }
  return { url, category: "ok", status: result.status, detail: `HTTP ${result.status}` };
}

async function runPool(items, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function next() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCY, items.length) }, () => next())
  );
  return results;
}

function buildMarkdownReport(results, urlSources) {
  const broken = results.filter((r) => r.category === "broken");
  const soft = results.filter((r) => r.category === "soft");
  const ok = results.filter((r) => r.category === "ok");

  const lines = [
    "# External Archive Link Health Report",
    "",
    `- **Checked at:** ${new Date().toISOString()}`,
    `- **Total unique external URLs:** ${results.length}`,
    `- **Healthy:** ${ok.length}`,
    `- **Bot-Gated / Soft Warnings (401/403/429/4xx):** ${soft.length}`,
    `- **Hard Broken (404/410/5xx/Network/Timeout):** ${broken.length}`,
    "",
  ];

  if (broken.length > 0) {
    lines.push("## Hard Broken Links (Action Needed)");
    lines.push("");
    for (const item of broken) {
      const files = Array.from(urlSources.get(item.url) || []).join(", ");
      const wayback = `https://web.archive.org/web/*/${item.url}`;
      lines.push(`- **${item.detail}** — ${item.url}`);
      lines.push(`  - Files: \`${files}\``);
      lines.push(`  - Wayback Machine snapshot lookup: ${wayback}`);
    }
    lines.push("");
  }

  if (soft.length > 0) {
    lines.push("## Soft Warnings (Bot-Gated / Requires Manual Browser Check)");
    lines.push("");
    for (const item of soft) {
      const files = Array.from(urlSources.get(item.url) || []).join(", ");
      lines.push(`- **${item.detail}** — ${item.url} (\`${files}\`)`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

async function main() {
  const urlSources = gatherUrls();
  const urls = Array.from(urlSources.keys()).sort();

  if (DRY_RUN) {
    console.log(
      `[dry-run] Discovered ${urls.length} unique external URLs across ${collectTargetFiles().length} data/metadata files.`
    );
    return;
  }

  const results = await runPool(urls, checkUrl);
  const broken = results.filter((r) => r.category === "broken");
  const soft = results.filter((r) => r.category === "soft");
  const ok = results.filter((r) => r.category === "ok");

  console.log(
    `Link check complete: total=${results.length}, ok=${ok.length}, soft=${soft.length}, broken=${broken.length}`
  );

  if (REPORT_PATH) {
    fs.writeFileSync(
      path.resolve(ROOT, REPORT_PATH),
      buildMarkdownReport(results, urlSources),
      "utf8"
    );
  }

  if (broken.length > 0 && !NO_FAIL) {
    process.exitCode = 1;
  }
}

main();
