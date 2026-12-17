# Privacy policy

**Extension:** Pornhub Login Prompt Remover & Page Cleaner (Manifest V3)  
**Last updated:** 2026-12-17  
**Contact:** Open an issue in the project repository or contact the author via the homepage link in the manifest.

## Summary

This browser extension **does not collect, store, sell, or transmit** any user data. All logic runs **locally** in your browser as a content script on pages you visit on `*.pornhub.com`.

## Data collection

We do **not** collect:

- Browsing history beyond what the browser already provides to any extension with site access
- Personal identifiers, account names, or authentication tokens
- Payment or financial information
- Health or other sensitive categories of data
- Location data (the extension does not call geolocation APIs)

The extension does **not** send page content, URLs, or usage statistics to the developer or to third parties.

## How the extension works

When you open a matching pornhub.com page, the extension injects a small script that observes DOM changes and removes specific overlay and ad-placeholder elements from the page. Processing happens **entirely on your device**. There is **no** backend server operated by this extension.

## Third parties

The extension does **not** embed third-party analytics, advertising networks, crash reporters, or social widgets. It does **not** load or execute code from remote servers (no remote code).

## Permissions

The extension package does not declare broad host permissions or optional permissions. It only declares a content script for `*://*.pornhub.com/*`, which is required for the script to run on that site.

## Children's privacy

The extension is not directed at children. It is intended for adults accessing an age-restricted website in compliance with local law.

## Changes

Material changes to this policy will be reflected in the repository with an updated “Last updated” date.

## Your choices

You can stop all extension activity by disabling or removing the extension in `chrome://extensions`.