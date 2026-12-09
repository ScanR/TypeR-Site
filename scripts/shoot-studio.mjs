// Takes the TypeR Studio screenshots of the home page, on the web version: the whole window with a page
// typeset, the TypeR panel beside it.
// Serve the site with TypeR Studio first: npm run build && npm run assemble && npx vite preview --port 4175 --strictPort
// Usage: node scripts/shoot-studio.mjs. Needs cwebp (brew install webp) and ffmpeg.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const BASE = process.env.BASE || "http://localhost:4175";
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images", "studio");
const SIZE = { width: 1440, height: 860 };

const textStyle = (ps, family, style, size) => ({
  fontPostScriptName: ps, fontName: family, fontStyleName: style, fontScript: 0, fontTechnology: 1, fontAvailable: true,
  size, impliedFontSize: size, horizontalScale: 100, verticalScale: 100, autoLeading: true, tracking: 0, baselineShift: 0, impliedBaselineShift: 0,
  autoKern: "metricsKern", fontCaps: "normal", digitSet: "defaultDigits", diacXOffset: 0, markYDistFromBaseline: 100, otbaseline: "normal",
  ligature: true, altligature: false, connectionForms: false, contextualLigatures: true, baselineDirection: "withStream", color: { red: 0, green: 0, blue: 0 },
});
const makeStyle = (id, name, [ps, family, face], size, extra) => ({
  id, name, folder: "series", prefixes: [], prefixColor: "#FFF3B0", edited: 1761800000000,
  textProps: { layerText: {
    textGridding: "none", orientation: "horizontal", antiAlias: "antiAliasSmooth",
    textStyleRange: [{ from: 0, to: 100, textStyle: textStyle(ps, family, face, size) }],
    paragraphStyleRange: [{ from: 0, to: 100, paragraphStyle: { burasagari: "burasagariNone", singleWordJustification: "justifyAll", justificationMethodType: "justifMethodAutomatic", textEveryLineComposer: false, alignment: "center", hangingRoman: true, hyphenate: true, autoLeadingPercentage: 1.16 } }],
  }, typeUnit: "pixelsUnit" },
  stroke: { enabled: false, size: 0, opacity: 100, position: "outer", color: { r: 255, g: 255, b: 255 } },
  ...extra,
});
const NORMAL = ["WildjessNormal", "Wildjess", "Normal"];
const BOLD = ["WildjessBoldItalic", "Wildjess", "BoldItalic"];
const BANGERS = ["Bangers-Regular", "Bangers", "Regular"];

const SCRIPT = [
  "Page 1",
  "Once upon a time, seven princesses fell asleep...",
  "Page 2",
  "Where... am I?",
  "Everything's floating!",
  "You're finally awake, princess.",
  "A talking cat?!",
  "Not just any cat.",
  "This way!",
]

const storage = (overrides = {}) => ({
  folders: [{ id: "series", name: "My series", parentId: null }],
  styles: [
    makeStyle("dialogue", "Dialogue", NORMAL, 44),
    makeStyle("shout", "Shout", BANGERS, 92, { bubbleType: "shout" }),
    makeStyle("narration", "Narration", BOLD, 40, { bubbleType: "narration" }),
  ],
  openFolders: ["series"], currentStyleId: "dialogue",
  tabs: [{ id: "tab", name: "Chapter 12", text: SCRIPT.join("\n"), images: [], currentLineIndex: 3, lastOpenedImagePath: null, usedLineStyles: {} }],
  currentTabId: "tab", ignoreLinePrefixes: ["##"], ignoreTags: [], notFirstTime: true, whatsNewSeen: "3.0", checkUpdates: false, autoUpdate: false,
  pasteOnClick: true, smartPaste: true, smartPasteAutoClean: false, inlineTextShapeR: false, textShapeRPerformanceTipShown: true, multiBubbleMode: false,
  showTips: false, autoScrollStyle: true, language: "auto", bottomHeight: 210,
  ...overrides,
});

// The pages: PSDs of a chapter (PAGES, a folder; ../../105 by default), served to the page under /__pages/
const PAGES = path.resolve(process.env.PAGES || path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "105"));

async function open(browser, names, { workspace = "solo" } = {}) {
  const context = await browser.newContext({ viewport: SIZE, deviceScaleFactor: 2, locale: "en-US" });
  const page = await context.newPage();
  await page.route("**/__pages/*", (route) => route.fulfill({ path: path.join(PAGES, decodeURIComponent(route.request().url().split("/").pop())) }));
  await page.addInitScript((data) => {
    localStorage.setItem("typer.web.betaNotice", "1");
    localStorage.setItem("typer.web.fontbarClosed", "1");
    for (const guide of ["breaks", "flow", "sfx", "perspective"]) localStorage.setItem(`typer.web.${guide}.guide`, "done");
    window.TypeRSeed = { storage: () => data };
  }, storage());
  await page.goto(`${BASE}/web/`);
  await page.waitForFunction(() => window.TypeRApp);
  await page.evaluate(async ([names, workspace]) => {
    window.TypeRApp.setup.setPreferences({ workspace, flowDirection: "rtl" });
    window.TypeRApp.setTool("wand");
    const files = await Promise.all(names.map(async (name) => new File([await (await fetch(`/__pages/${name}`)).blob()], name)));
    await window.TypeRApp.openFiles(files);
    window.TypeRApp.startPanel({ seeded: true });
  }, [names, workspace]);
  // The panel's script and styles, kept as a user's would be: opening the pages may start the
  // panel again, and it then reads them from there
  await page.evaluate(async (data) => {
    await window.TypeRKit.keep(window.TypeRKit.activeStoragePath(), JSON.stringify(data));
    window.TypeRApp.startPanel();
  }, storage());
  await page.waitForTimeout(3000);
  await page.frameLocator("#panel-frame").locator(".preview-top_big-btn").first().waitFor();
  await page.waitForTimeout(1200);
  // Whatever the opening has to say (missing fonts, Flow), out of the picture
  for (let i = 0; i < 3; i++) {
    if (!(await page.evaluate(() => Boolean(document.querySelector("dialog[open], .modal[open], .modal:not([hidden])"))))) break;
    await page.keyboard.press("Escape");
    await page.waitForTimeout(400);
  }
  return { context, page };
}

const onPage = (page, x, y) => page.evaluate(([dx, dy]) => {
  const [sx, sy] = window.TypeRApp.toScreen(dx, dy);
  const box = document.getElementById("stage").getBoundingClientRect();
  return { x: box.left + sx, y: box.top + sy };
}, [x, y]);

const frame = (page, zoom, cx, cy) => page.evaluate(([z, x, y]) => {
  const box = document.getElementById("stage").getBoundingClientRect();
  const view = window.TypeRApp.view();
  view.zoom = z;
  view.x = box.width / 2 - x * z;
  view.y = box.height / 2 - y * z;
  window.TypeRApp.viewChanged();
}, [zoom, cx, cy]);

const save = (png, name, width) => {
  fs.mkdirSync(OUT, { recursive: true });
  const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "shot-")), "shot.png");
  fs.writeFileSync(tmp, png);
  execFileSync("cwebp", ["-quiet", "-q", "86", "-resize", String(width), "0", tmp, "-o", path.join(OUT, `${name}.webp`)]);
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-vf", `scale=${width}:-2:flags=lanczos`, "-q:v", "4", path.join(OUT, `${name}.jpg`)]);
  console.log(`${name}: ${(fs.statSync(path.join(OUT, `${name}.webp`)).size / 1024).toFixed(0)} kB`);
};

const browser = await chromium.launch({ channel: "chrome" });

// The window, one page of the chapter open
{
  const { context, page } = await open(browser, ["02.psd"]);
  await page.evaluate(() => window.TypeRApp.fitView());
  await page.waitForTimeout(400);
  // Typeset the page, right to left, as a typesetter would
  for (const [x, y] of [[941, 206], [356, 206], [908, 674], [891, 1025], [473, 992], [339, 992]]) {
    const p = await onPage(page, x, y);
    await page.mouse.click(p.x, p.y);
    await page.waitForTimeout(1400);
  }
  await page.evaluate(() => { const bar = document.getElementById("ctxbar"); if (bar) bar.style.visibility = "hidden"; });
  await page.mouse.move(SIZE.width - 20, SIZE.height - 20);
  await page.waitForTimeout(800);
  save(await page.screenshot({ type: "png" }), "window", 2400);
  await context.close();
}

// Flow: the chapter on one surface
{
  const { context, page } = await open(browser, ["01.psd", "02.psd", "03.psd", "04.psd"], { workspace: "flow" });
  await page.evaluate(() => { window.TypeRApp.flow()?.fitAll(); const bar = document.getElementById("ctxbar"); if (bar) bar.style.visibility = "hidden"; });
  await page.waitForTimeout(2500);
  await page.mouse.move(SIZE.width - 20, SIZE.height - 20);
  save(await page.screenshot({ type: "png" }), "flow", 2400);
  await context.close();
}
await browser.close();
