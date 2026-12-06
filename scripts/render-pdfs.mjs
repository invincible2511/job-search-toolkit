#!/usr/bin/env node
// Renders every resume-template/*.html to resume-template/pdf/*.pdf with a
// headless Chromium browser (Chrome, Edge, Chromium or Brave).
// No npm dependencies. Node 18 or newer.
//
// Usage:
//   node scripts/render-pdfs.mjs              render all variants
//   node scripts/render-pdfs.mjs fresher      render one variant
//   CHROME_PATH="/path/to/chrome" node scripts/render-pdfs.mjs

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const templateDir = path.join(root, "resume-template");
const outDir = path.join(templateDir, "pdf");

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;

  const pf = process.env["PROGRAMFILES"] || "C:\\Program Files";
  const pf86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
  const local = process.env.LOCALAPPDATA || "";
  const candidates = {
    win32: [
      path.join(pf, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf86, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(local, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf86, "Microsoft", "Edge", "Application", "msedge.exe"),
      path.join(pf, "Microsoft", "Edge", "Application", "msedge.exe"),
      path.join(pf, "BraveSoftware", "Brave-Browser", "Application", "brave.exe"),
    ],
    darwin: [
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    ],
    linux: [
      "/usr/bin/google-chrome",
      "/usr/bin/google-chrome-stable",
      "/usr/bin/chromium",
      "/usr/bin/chromium-browser",
      "/usr/bin/microsoft-edge",
      "/snap/bin/chromium",
    ],
  }[process.platform] || [];

  return candidates.find((p) => existsSync(p));
}

const browser = findBrowser();
if (!browser) {
  console.error("No Chromium-based browser found. Set CHROME_PATH to the path of chrome, msedge or chromium.");
  process.exit(1);
}

const wanted = process.argv.slice(2).map((n) => n.replace(/\.html$/, ""));
const pages = readdirSync(templateDir)
  .filter((f) => f.endsWith(".html"))
  .filter((f) => wanted.length === 0 || wanted.includes(f.replace(/\.html$/, "")));

if (pages.length === 0) {
  console.error(`No matching HTML files in ${templateDir}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
// A throwaway profile stops the command from attaching to a browser window
// that is already open, which would otherwise ignore the headless flags.
const profile = mkdtempSync(path.join(tmpdir(), "resume-pdf-"));
let failed = 0;

try {
  for (const page of pages) {
    const input = pathToFileURL(path.join(templateDir, page)).href;
    const output = path.join(outDir, page.replace(/\.html$/, ".pdf"));
    rmSync(output, { force: true });

    const result = spawnSync(browser, [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--user-data-dir=${profile}`,
      "--no-pdf-header-footer",
      "--print-to-pdf-no-header",
      `--print-to-pdf=${output}`,
      input,
    ], { encoding: "utf8", timeout: 60_000 });

    if (existsSync(output) && statSync(output).size > 0) {
      console.log(`ok    ${path.relative(root, output)} (${Math.round(statSync(output).size / 1024)} KB)`);
    } else {
      failed++;
      console.error(`fail  ${page}`);
      if (result.error) console.error(`      ${result.error.message}`);
      if (result.stderr) console.error(result.stderr.trim().split("\n").slice(-5).join("\n"));
    }
  }
} finally {
  rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
}

process.exit(failed ? 1 : 0);
