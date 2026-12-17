# Pornhub-VK-auth-chrome-extension

**PH VK Auth** — Chrome extension (Manifest V3, v2.0.1) that removes login/verification overlays and ad placeholders on **pornhub.com** via a local content script only.

## How it works

A single content script (`content/adBlock.js`) runs at `document_start` on `*://*.pornhub.com/*` and uses a `MutationObserver` to remove matching DOM nodes as they appear (see the pull request description for selectors).

No background service worker, no network blocking, and no remote code.

## Install (development / unpacked)

### English

1. Clone this repository and check out the branch you want (e.g. `master` or the MV3 PR branch).
2. Open **Chrome** → **Extensions** → enable **Developer mode**.
3. Click **Load unpacked** and select the repository root (the folder containing `manifest.json`).
4. Visit [pornhub.com](https://www.pornhub.com/). The extension only runs on `*.pornhub.com`.

To update after pulling new commits: open **Extensions** → click **Reload** on this extension.

### Русский

1. Склонируйте репозиторий.
2. Chrome → **Расширения** → включите **Режим разработчика**.
3. **Загрузить распакованное** → укажите папку с `manifest.json`.
4. Зайдите на pornhub.com. Расширение действует только на `*.pornhub.com`.

После обновления кода нажмите **Обновить** на карточке расширения.

## Chrome Web Store

Listing copy, privacy policy, submission notes, and **neutral** promo screenshots live under [`store/`](store/). Host [`docs/privacy-policy.html`](docs/privacy-policy.html) with GitHub Pages for the policy URL in the dashboard.

### Package ZIP (no npm)

```bash
chmod +x store/build-extension-zip.sh   # once
./store/build-extension-zip.sh
```

Output: `store/build/ph-vk-auth-2.0.1.zip` (contains `manifest.json`, `_locales/`, `content/adBlock.js`, and `img/icon-*.png`).

### Regenerate store graphics (optional)

Requires Python 3 with Pillow (`pip install pillow`):

```bash
python3 scripts/generate-store-assets.py
```

Upload via the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).

## Author

David Lukava — [VK](https://vk.com/ge_tt)

## License

See repository defaults; no separate license file is included.