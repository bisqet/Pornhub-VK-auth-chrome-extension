# Chrome Web Store submission checklist

Package version: **2.0.1** (Manifest V3)  
Build ZIP: `store/build/ph-vk-auth-2.0.1.zip` (runtime files only)

**Store listing languages:** English (default, `default_locale`: `en`) and Russian (`_locales/ru`). The Chrome Web Store dashboard can offer per-language name, summary, and description when the package includes `_locales`.

**Extension name (manifest & store):** PH VK Auth

## Single purpose

**Single purpose:** Improve the viewing experience on **pornhub.com** by locally removing recurring **login / verification overlay UI** and **common on-page ad placeholder regions** from the DOM as they appear.

The extension does not provide a general-purpose ad blocker across the web, VPN/proxy features, or account management. It does not modify other sites.

## Permissions justification (final manifest)

Current `manifest.json`:

| Manifest field | Value | Justification |
| --- | --- | --- |
| `manifest_version` | `3` | Required for new Chrome Web Store listings. |
| `content_scripts[].matches` | `*://*.pornhub.com/*` | **Required** so the content script can run only on pornhub.com and perform DOM cleanup. This is the sole mechanism of site access. |
| `permissions` | *(omitted)* | No API permissions needed (no `storage`, `tabs`, `declarativeNetRequest`, etc.). |
| `host_permissions` | *(omitted)* | No cross-origin `fetch`/XHR from an extension context; no network blocking rules. |
| `background` / service worker | *(omitted)* | No persistent background logic. |

**Chrome Web Store “site access” disclosure:** Explain that access is limited to **pornhub.com** via the content script match pattern; the extension cannot run on other origins.

## Data usage (Privacy practices tab)

Answer consistently with `store/privacy-policy.md`:

| Question | Answer |
| --- | --- |
| Collects or transmits user data? | **No** |
| Personally identifiable information | **Not collected** |
| Health, financial, auth, location, history, etc. | **Not collected** |
| Used for purposes unrelated to core functionality | **N/A — no collection** |
| Sold or used for creditworthiness | **No** |
| Certified use complies with policies | **Yes** (developer attestation) |

**Privacy policy URL:** Host `docs/privacy-policy.html` via GitHub Pages (or equivalent) and paste the public HTTPS URL in the dashboard.

## Remote code

**Remote code:** **No**

- All JavaScript is bundled in `content/adBlock.js` inside the ZIP.
- No `eval` of remote strings, no WASM fetched at runtime, no externally hosted scripts in the manifest.

## Mature content

**Mature content / age-restricted:** **Yes**

- The extension targets an adult video site.
- Store **screenshots and promo images** in `store/assets/` are **neutral mockups** (no photographic or explicit imagery).
- Listing copy avoids explicit language; describe overlays and clutter removal.

## Suggested category

Primary: **Productivity** or **Accessibility** (site-specific UI cleanup).  
Secondary (if required): **Privacy & Security** — only if accurate; this is **not** a general privacy VPN.

Avoid category labels that imply circumventing legal age checks in jurisdictions where that is regulated.

## Policy risk register (honest)

| Risk | Why reviewers may care | Mitigation in this submission |
| --- | --- | --- |
| **Sexually explicit content policy (listing assets)** | Screenshots/promo cannot contain pornographic imagery. | All assets are locally generated mockups under `store/assets/`; no live site captures. |
| **Mature / adult rating** | Extension relates to an adult site. | Mark mature; neutral listing text; privacy policy states adult audience. |
| **Circumventing access / age verification** | Removing `#age-verification-*` overlays may be read as bypassing age or regional gates (including VK-related flows in RU). | Listings describe “login / verification **UI overlays**” removed locally; do **not** claim legal age verification is satisfied. Consider noting users must comply with local law. Avoid “bypass age check” in English store copy. |
| **Trademark / site reference** | Listing uses **PH VK Auth**; description names `pornhub.com` for clarity. | Icon is project artwork; avoid full trademark in the store **name** field. |
| **Site-specific ad blocking** | Competes with site monetization; sometimes flagged as policy edge case. | Scope is narrow (specific DOM nodes on one host); no `declarativeNetRequest` / network filtering. |
| **Minimum permissions** | Broad `*://*/*` patterns draw scrutiny. | Host access is **only** via content script matches for `*.pornhub.com`. |
| **Deceptive behavior** | Hidden functionality. | Open-source repo; single visible content script; no obfuscation. |
| **VK / third-party login** | Historical versions performed VK OAuth in a background page (removed years ago). | Current package has **no** background script and **no** VK network calls; mention in review notes if asked. |

### Recommended reviewer / justification snippet (paste in “Notes to reviewer”)

> This MV3 extension runs one content script on pornhub.com only. It removes specific DOM nodes (login/verification overlays and ad placeholder containers) via MutationObserver. It does not collect data, call external APIs, or load remote code. Store images are neutral mockups. Users remain responsible for complying with local age and access laws.

## Assets checklist

- [ ] `store/assets/store-icon-128.png` (128×128, ~96×96 artwork)
- [ ] `store/assets/promo-tile-440x280.png`
- [ ] `store/assets/screenshot-01-extensions-1280x800.png`
- [ ] `store/assets/screenshot-02-listing-1280x800.png`
- [ ] `store/assets/screenshot-03-page-mock-1280x800.png`
- [ ] Upload `store/build/ph-vk-auth-2.0.1.zip`

## Pre-upload smoke test

1. Load unpacked extension from repo root in Chromium.
2. Open `https://www.pornhub.com/` — confirm **no errors** in the extension service worker / content script console (there is no service worker; check page console only).
3. Reload extension after ZIP build and repeat once on the ZIP contents if desired.