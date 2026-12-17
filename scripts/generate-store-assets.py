#!/usr/bin/env python3
"""Generate Chrome Web Store graphics (neutral mockups, no live site imagery)."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
STORE = ROOT / "store" / "assets"
ICON_SRC = ROOT / "img" / "icon-128.png"


def font(size: int, bold: bool = False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for path in candidates:
        if Path(path).exists():
            return ImageFont.truetype(path, size=size)
    return ImageFont.load_default()


def paste_icon_centered(canvas: Image.Image, icon: Image.Image, box_size: int):
    icon = icon.resize((box_size, box_size), Image.Resampling.LANCZOS)
    x = (canvas.width - box_size) // 2
    y = (canvas.height - box_size) // 2
    canvas.paste(icon, (x, y), icon)


def store_icon():
    icon = Image.open(ICON_SRC).convert("RGBA")
    out = Image.new("RGBA", (128, 128), (0, 0, 0, 0))
    paste_icon_centered(out, icon, 96)
    out.save(STORE / "store-icon-128.png")


def promo_tile():
    w, h = 440, 280
    img = Image.new("RGB", (w, h), (32, 36, 48))
    draw = ImageDraw.Draw(img)
    icon = Image.open(ICON_SRC).convert("RGBA")
    paste_icon_centered(img, icon, 96)
    # overlay text at bottom
    draw.rectangle([0, h - 72, w, h], fill=(24, 28, 38))
    title = font(22, bold=True)
    sub = font(14)
    draw.text((20, h - 62), "Page cleaner extension", fill=(240, 242, 245), font=title)
    draw.text((20, h - 34), "Login prompts & clutter • MV3", fill=(180, 188, 200), font=sub)
    img.save(STORE / "promo-tile-440x280.png")


def screenshot_extensions_card():
    w, h = 1280, 800
    img = Image.new("RGB", (w, h), (235, 236, 240))
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([80, 80, w - 80, h - 80], radius=16, fill=(255, 255, 255), outline=(210, 214, 220), width=2)
    draw.text((120, 120), "chrome://extensions", fill=(95, 99, 104), font=font(18))
    card = [120, 180, 1160, 340]
    draw.rounded_rectangle(card, radius=12, fill=(248, 249, 250), outline=(218, 220, 224))
    icon = Image.open(ICON_SRC).convert("RGBA").resize((64, 64), Image.Resampling.LANCZOS)
    img.paste(icon, (140, 210), icon)
    draw.text((220, 215), "Pornhub VK Login Remover & Cleaner", fill=(32, 33, 36), font=font(26, bold=True))
    draw.text((220, 255), "Manifest V3 • Runs only on pornhub.com", fill=(95, 99, 104), font=font(18))
    draw.text((220, 290), "Removes recurring login overlays and ad placeholders locally in the page.", fill=(95, 99, 104), font=font(16))
    draw.text((120, 400), "Screenshot mockup (no live site content)", fill=(128, 134, 139), font=font(14))
    img.save(STORE / "screenshot-01-extensions-1280x800.png")


def screenshot_listing_mock():
    w, h = 1280, 800
    img = Image.new("RGB", (w, h), (28, 32, 44))
    draw = ImageDraw.Draw(img)
    icon = Image.open(ICON_SRC).convert("RGBA").resize((128, 128), Image.Resampling.LANCZOS)
    img.paste(icon, (w // 2 - 64, 120), icon)
    draw.text((w // 2, 280), "Site-specific page cleaner", fill=(240, 242, 245), font=font(36, bold=True), anchor="ma")
    lines = [
        "• Removes login / verification overlays as DOM nodes appear",
        "• Hides common ad placeholder regions on supported pages",
        "• No background network access, analytics, or remote code",
    ]
    y = 360
    for line in lines:
        draw.text((w // 2, y), line, fill=(200, 206, 216), font=font(22), anchor="ma")
        y += 44
    draw.text((w // 2, h - 60), "Marketing mockup — listing-safe wording only", fill=(140, 148, 160), font=font(16), anchor="ma")
    img.save(STORE / "screenshot-02-listing-1280x800.png")


def screenshot_page_mock():
    w, h = 1280, 800
    img = Image.new("RGB", (w, h), (18, 18, 22))
    draw = ImageDraw.Draw(img)
    draw.rectangle([0, 0, w, 56], fill=(30, 30, 36))
    draw.text((24, 16), "example-video-site.test — mock page", fill=(200, 200, 210), font=font(18))
    # blurred content blocks
    for i, y in enumerate([100, 220, 520]):
        color = (45 + i * 8, 45 + i * 8, 52 + i * 8)
        draw.rounded_rectangle([80, y, w - 80, y + (80 if i < 2 else 200)], radius=8, fill=color)
    # removed overlay callout
    draw.rounded_rectangle([340, 300, 940, 420], radius=10, outline=(76, 175, 120), width=3, fill=(24, 40, 32))
    draw.text((640, 340), "Login overlay removed (illustration)", fill=(180, 230, 200), font=font(22, bold=True), anchor="ma")
    draw.text((640, 380), "Extension hides matching overlay nodes — mock only", fill=(150, 190, 170), font=font(16), anchor="ma")
    img.save(STORE / "screenshot-03-page-mock-1280x800.png")


def main():
    STORE.mkdir(parents=True, exist_ok=True)
    store_icon()
    promo_tile()
    screenshot_extensions_card()
    screenshot_listing_mock()
    screenshot_page_mock()
    print("Wrote assets to", STORE)


if __name__ == "__main__":
    main()