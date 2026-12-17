#!/usr/bin/env node
/** Generate Chrome Web Store graphics (neutral mockups, no live site imagery). */
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const STORE = path.join(ROOT, "store", "assets");
const ICON_SRC = path.join(ROOT, "img", "icon-128.png");

const FONT_FAMILY = "StoreAssetSans";

function registerFonts() {
  const candidates = [
    {
      regular: "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
      bold: "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    },
    {
      regular: "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
      bold: "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    },
  ];
  for (const { regular, bold } of candidates) {
    if (existsSync(regular) && existsSync(bold)) {
      GlobalFonts.registerFromPath(regular, FONT_FAMILY);
      GlobalFonts.registerFromPath(bold, `${FONT_FAMILY}-Bold`);
      return;
    }
  }
}

function fontCss(size, bold = false) {
  const family = bold ? `${FONT_FAMILY}-Bold` : FONT_FAMILY;
  const weight = bold ? "bold " : "";
  return `${weight}${size}px ${family}, sans-serif`;
}

function scaledIcon(icon, boxSize) {
  const scratch = createCanvas(boxSize, boxSize);
  const sctx = scratch.getContext("2d");
  sctx.imageSmoothingEnabled = true;
  sctx.imageSmoothingQuality = "high";
  sctx.drawImage(icon, 0, 0, boxSize, boxSize);
  return scratch;
}

function pasteIconCentered(ctx, canvas, icon, boxSize) {
  const x = Math.floor((canvas.width - boxSize) / 2);
  const y = Math.floor((canvas.height - boxSize) / 2);
  ctx.drawImage(scaledIcon(icon, boxSize), x, y);
}

function fillRoundedRect(ctx, x, y, w, h, radius, fill, stroke, lineWidth = 1) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

async function storeIcon(icon) {
  const canvas = createCanvas(128, 128);
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 128, 128);
  pasteIconCentered(ctx, canvas, icon, 96);
  await writeFile(
    path.join(STORE, "store-icon-128.png"),
    canvas.toBuffer("image/png"),
  );
}

async function promoTile(icon) {
  const w = 440;
  const h = 280;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgb(32, 36, 48)";
  ctx.fillRect(0, 0, w, h);
  pasteIconCentered(ctx, canvas, icon, 96);
  ctx.fillStyle = "rgb(24, 28, 38)";
  ctx.fillRect(0, h - 72, w, 72);
  ctx.fillStyle = "rgb(240, 242, 245)";
  ctx.font = fontCss(22, true);
  ctx.textBaseline = "alphabetic";
  ctx.fillText("PH VK Auth", 20, h - 62);
  ctx.fillStyle = "rgb(180, 188, 200)";
  ctx.font = fontCss(14);
  ctx.fillText(
    "pornhub.com • login overlays & clutter • MV3",
    20,
    h - 34,
  );
  await writeFile(
    path.join(STORE, "promo-tile-440x280.png"),
    canvas.toBuffer("image/png"),
  );
}

async function screenshotExtensionsCard(icon) {
  const w = 1280;
  const h = 800;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgb(235, 236, 240)";
  ctx.fillRect(0, 0, w, h);
  fillRoundedRect(
    ctx,
    80,
    80,
    w - 160,
    h - 160,
    16,
    "#ffffff",
    "rgb(210, 214, 220)",
    2,
  );
  ctx.fillStyle = "rgb(95, 99, 104)";
  ctx.font = fontCss(18);
  ctx.textBaseline = "alphabetic";
  ctx.fillText("chrome://extensions", 120, 120);
  fillRoundedRect(
    ctx,
    120,
    180,
    1040,
    160,
    12,
    "rgb(248, 249, 250)",
    "rgb(218, 220, 224)",
  );
  ctx.drawImage(scaledIcon(icon, 64), 140, 210);
  ctx.fillStyle = "rgb(32, 33, 36)";
  ctx.font = fontCss(26, true);
  ctx.fillText("PH VK Auth", 220, 215);
  ctx.fillStyle = "rgb(95, 99, 104)";
  ctx.font = fontCss(18);
  ctx.fillText("Manifest V3 • Runs only on pornhub.com", 220, 255);
  ctx.font = fontCss(16);
  ctx.fillText(
    "Removes recurring login overlays and ad placeholders locally in the page.",
    220,
    290,
  );
  ctx.font = fontCss(14);
  ctx.fillText("Screenshot mockup (no live site content)", 120, 400);
  await writeFile(
    path.join(STORE, "screenshot-01-extensions-1280x800.png"),
    canvas.toBuffer("image/png"),
  );
}

async function screenshotListingMock(icon) {
  const w = 1280;
  const h = 800;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgb(28, 32, 44)";
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(scaledIcon(icon, 128), w / 2 - 64, 120);
  ctx.fillStyle = "rgb(240, 242, 245)";
  ctx.font = fontCss(36, true);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("PH VK Auth", w / 2, 280);
  const lines = [
    "• Removes login / verification overlays as DOM nodes appear",
    "• Hides common ad placeholder regions on supported pages",
    "• No background network access, analytics, or remote code",
  ];
  ctx.fillStyle = "rgb(200, 206, 216)";
  ctx.font = fontCss(22);
  let y = 360;
  for (const line of lines) {
    ctx.fillText(line, w / 2, y);
    y += 44;
  }
  ctx.fillStyle = "rgb(140, 148, 160)";
  ctx.font = fontCss(16);
  ctx.fillText(
    "Marketing mockup — listing-safe wording only",
    w / 2,
    h - 60,
  );
  ctx.textAlign = "start";
  await writeFile(
    path.join(STORE, "screenshot-02-listing-1280x800.png"),
    canvas.toBuffer("image/png"),
  );
}

async function screenshotPageMock() {
  const w = 1280;
  const h = 800;
  const canvas = createCanvas(w, h);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "rgb(18, 18, 22)";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "rgb(30, 30, 36)";
  ctx.fillRect(0, 0, w, 56);
  ctx.fillStyle = "rgb(200, 200, 210)";
  ctx.font = fontCss(18);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "start";
  ctx.textBaseline = "top";
  ctx.fillText("example-video-site.test — mock page", 24, 16);
  const blocks = [
    { y: 100, height: 80, color: "rgb(45, 45, 52)" },
    { y: 220, height: 80, color: "rgb(53, 53, 60)" },
    { y: 520, height: 200, color: "rgb(61, 61, 68)" },
  ];
  for (const { y, height, color } of blocks) {
    fillRoundedRect(ctx, 80, y, w - 160, height, 8, color, null);
  }
  fillRoundedRect(
    ctx,
    340,
    300,
    600,
    120,
    10,
    "rgb(24, 40, 32)",
    "rgb(76, 175, 120)",
    3,
  );
  ctx.fillStyle = "rgb(180, 230, 200)";
  ctx.font = fontCss(22, true);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("Login overlay removed (illustration)", 640, 340);
  ctx.fillStyle = "rgb(150, 190, 170)";
  ctx.font = fontCss(16);
  ctx.fillText(
    "Extension hides matching overlay nodes — mock only",
    640,
    380,
  );
  await writeFile(
    path.join(STORE, "screenshot-03-page-mock-1280x800.png"),
    canvas.toBuffer("image/png"),
  );
}

async function main() {
  registerFonts();
  await mkdir(STORE, { recursive: true });
  const icon = await loadImage(ICON_SRC);
  await storeIcon(icon);
  await promoTile(icon);
  await screenshotExtensionsCard(icon);
  await screenshotListingMock(icon);
  await screenshotPageMock();
  console.log("Wrote assets to", STORE);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});