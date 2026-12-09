// The SFX demo of the home page: a raw Japanese SFX lassoed, the SFX tool, the sound typed,
// Replace the original, then its path and a letter adjusted by hand. Filmed headless in TypeR
// Studio's web version with the recorder of its What's New demos (each frame taken once the app
// has settled, a drawn cursor), from a checkout of TypeR Studio.
//
//   node scripts/studio-sfx-demo.cjs
//
// STUDIO: the TypeR-Studio checkout (~/TypeR-Studio by default, with desktop/node_modules),
// PAGES: chapter 104's PSDs (~/Downloads/104). Needs Google Chrome, ffmpeg and cwebp.
// Writes public/videos/studio/sfx.mp4 and its poster, sfx.jpg.
const path = require("path");
const fs = require("fs");
const os = require("os");
const { execFileSync } = require("child_process");

const SITE = path.resolve(__dirname, "..");
const STUDIO = path.resolve(process.env.STUDIO || path.join(os.homedir(), "TypeR-Studio"));
const DEMOS = path.join(STUDIO, "scripts", "whats-new-demos");
const { boot, openFile, sleep } = require(path.join(DEMOS, "harness"));
const { Rec, frameDoc, docToScreen, center } = require(path.join(DEMOS, "rec"));
const PAGES = process.env.PAGES || path.join(os.homedir(), "Downloads", "104");
const OUT = path.join(SITE, "public", "videos", "studio");

// The window: the options bar and the page, 16:10 under the menu bar
const W = 1120, H = 730, CLIP = { x: 0, y: 30, width: 1120, height: 700 };
// バアン, the reveal of the crystal lantern, page 4: the outline the lasso follows, on the page
const AROUND = [[846, 6], [996, 6], [996, 78], [960, 164], [928, 182], [928, 246], [876, 254], [922, 258], [922, 294], [802, 338], [772, 312], [778, 218], [834, 208], [838, 166], [832, 58], [846, 6]];

(async () => {
  const { browser, server, page } = await boot({ w: W, h: H, storage: { "typer.web.sfx.guide": "done" } });
  // What the demo isn't about: the notice of the computer's fonts, Detect Text's bar
  await page.addStyleTag({ content: ".fontbar, .ctxbar { display: none !important; }" });
  try {
    await openFile(page, path.join(PAGES, "04.psd"));
    await page.evaluate(() => {
      const PS = window.TypeRPhotoshop;
      const line = PS.app.doc.state.layers.find((l) => l.kind === "text" && /lanterne de cristal !/.test(l.params.layerText.textKey));
      if (line) PS.ops.setText(line.id, "The crystal\rlantern!");
      PS.ops.clearActiveLayers();
      PS.ops.deselect();
      window.TypeRApp.setTool("lasso");
      document.activeElement && document.activeElement.blur();
      document.getElementById("stage").focus({ preventScroll: true });
    });
    // Beside the page, the SFX panel alone, with its styles: the one the SFX tool opens anyway
    await page.evaluate(() => {
      const workspace = window.TypeRWorkspace;
      ["typer", "layers", "character", "breaks", "history", "actions", "styles", "library", "swatches"].forEach((id) => workspace.setVisible(id, false));
      workspace.setVisible("sfx", true);
    });
    await sleep(600);
    await frameDoc(page, [330, 0, 1010, 410]);
    await page.mouse.move(W / 2, H / 2);
    await sleep(800);

    const r = new Rec(page, "sfx", { clip: CLIP, x: 700, y: 520 });
    await r.cursor(); await r.shot(); r.hold(0.6);

    // Around the original
    const around = [];
    for (const [x, y] of AROUND) around.push(await docToScreen(page, x, y));
    await r.drag(around, 46, { settle: () => sleep(300) });
    r.hold(0.4);

    // The SFX tool, the sound typed
    await page.keyboard.press("k");
    await sleep(500); await r.shot(); r.hold(0.3);
    await r.moveTo(...(await center(page, ".sfx__barword")), 18);
    await r.click(() => sleep(150));
    await page.evaluate(() => document.querySelector(".sfx__barword").select());
    await r.shot();
    for (const ch of "BWAAAN") {
      await page.keyboard.type(ch);
      await sleep(60); await r.shot(); r.hold(2 / 30);
    }
    await page.keyboard.press("Enter");
    await sleep(200); await r.shot(); r.hold(0.3);
    // A look: Impact
    await r.moveTo(...(await center(page, ".sfx__preset")), 16);
    await r.click(() => sleep(100));
    await page.selectOption(".sfx__preset", "b:impact");
    await sleep(300); await r.shot(); r.hold(0.4);

    // Replace the original: cleaned, and the SFX in its place, on its slant
    await r.moveTo(...(await center(page, ".obar button:has-text('Replace the original')")), 20);
    await r.click(() => sleep(100));
    await r.film(() => page.evaluate(() => Boolean(window.TypeRSFX.activeSfx())), { every: 100, keep: 3, max: 30000 });
    await sleep(500); await r.shot(); r.hold(1.1);

    // Another look in one click, from the SFX panel's styles, then back to Impact
    const tile = (name) => center(page, `.sfx__tile-pick:has(.sfx__tile-name:text-is("${name}"))`);
    for (const name of ["Explosion", "Motion", "Impact"]) {
      await r.moveTo(...(await tile(name)), 18);
      await r.click(() => sleep(500));
      r.hold(name === "Impact" ? 0.6 : 0.9);
    }

    // One letter, on its own: the B, bigger and turned
    const letters = await page.locator(".sfx-letter").evaluateAll((all) => all.map((e) => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }));
    if (letters.length) {
      await r.moveTo(...letters[0], 20);
      await r.click(() => sleep(300));
      r.hold(0.3);
      for (const key of ["Equal", "Equal", "Equal", "Equal", "BracketLeft", "BracketLeft"]) {
        await page.keyboard.press(key);
        await sleep(120); await r.shot(); r.hold(4 / 30);
      }
      r.hold(0.4);
      await page.keyboard.press("Escape");
      await sleep(200);
    }

    // Done: the page as it will be read
    await page.evaluate(() => {
      // The tool stays: another one would put the SFX panel away, and the page would move
      window.TypeRPhotoshop.ops.clearActiveLayers();
      const toast = document.getElementById("toast");
      if (toast) toast.hidden = true;
    });
    await r.hide(); await sleep(500); await r.shot(); r.hold(2.4);

    r.encode(OUT, { width: 1120, crf: 30 });
    // The poster: the finished SFX, as a JPEG beside the MP4 (the home page's reel wants one)
    fs.rmSync(path.join(OUT, "sfx.webp"), { force: true });
    execFileSync("ffmpeg", ["-v", "error", "-y", "-i", r.file(r.n - 1), "-vf", "scale=1120:-2:flags=lanczos", "-q:v", "4", path.join(OUT, "sfx.jpg")]);
  } catch (error) {
    console.log("failed", error);
    process.exitCode = 1;
  }
  await browser.close();
  server.close();
})();
