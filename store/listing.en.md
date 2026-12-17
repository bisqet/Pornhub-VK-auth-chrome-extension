# Chrome Web Store listing (English)

Use these fields in the Developer Dashboard. Wording is intentionally neutral for policy review.

## Extension name (≤ 75 characters)

**Pornhub Login Prompt Remover & Page Cleaner** (45 characters)

Alternate if rejected for trademark: **PH Site Login Remover & Page Cleaner** (41 characters)

## Short description (≤ 132 characters)

**Removes login overlays and ad placeholders on pornhub.com. Local DOM only—no data collection, analytics, or remote code.**

(119 characters)

## Full description

This extension improves readability on **pornhub.com** by removing recurring **login / verification overlays** and **on-page ad placeholder regions** as they appear in the document.

**What it does**

- Runs a lightweight content script at page load on `*.pornhub.com` only.
- Watches the page for specific overlay and ad-related elements and removes them from the DOM when they are inserted.
- Works in normal and incognito windows (incognito must be allowed for the extension in `chrome://extensions`).

**What it does not do**

- Does **not** collect, store, or transmit personal data.
- Does **not** include analytics, advertising SDKs, or remote code.
- Does **not** use a background service worker or declarative network blocking in the current version.
- Does **not** run on sites other than pornhub.com.

**Permissions**

The published package requests **no optional permissions**. Site access is declared through the content script match pattern `*://*.pornhub.com/*` so the script can run on that host only.

**Mature content**

The extension is designed for a site that hosts age-restricted material. Store assets use neutral mockups only.

**Support**

See the project repository for source, privacy policy, and issue reporting.