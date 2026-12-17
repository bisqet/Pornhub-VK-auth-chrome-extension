# Chrome Web Store materials

| File | Purpose |
| --- | --- |
| [`listing.en.md`](listing.en.md) | English listing (name, short & full description) |
| [`listing.ru.md`](listing.ru.md) | Russian listing |
| [`privacy-policy.md`](privacy-policy.md) | Privacy policy source (mirrored in [`../docs/privacy-policy.html`](../docs/privacy-policy.html) for hosting) |
| [`submission.md`](submission.md) | Submission checklist, permission justification, policy risks |
| [`build-extension-zip.sh`](build-extension-zip.sh) | Creates upload ZIP at `build/pornhub-vk-auth-<version>.zip` |
| [`assets/`](assets/) | Store icon, promo tile, screenshots (neutral mockups) |

Generate or refresh graphics: `python3 ../scripts/generate-store-assets.py` (requires Pillow).