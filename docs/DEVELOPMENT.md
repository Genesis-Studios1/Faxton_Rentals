# Faxton Rentals public website: code map

This repository is the public information website at `faxtonrentals.com`. It is a static HTML, CSS and JavaScript ES-module site with no frontend framework and no build step. The customer-facing rental application lives in the separate `Genesis-Studios1/Faxton-Rentals` repository.

## Where to look first

- `index.html` is the public homepage.
- `features/`, `about/`, `contact/`, `billing/` and `privacy/` contain the standalone public pages.
- `assets/js/main.js` coordinates page startup and shared behavior.
- `assets/js/nav.js` and `assets/js/spa.js` handle navigation and same-origin page transitions.
- `assets/js/download.js` and `download-core.js` handle the app download experience.
- `assets/js/waitlist.js` and `waitlist-core.js` handle the waitlist form and its validation/request logic.
- `assets/js/contact.js` handles the contact form.
- `assets/site-config.js` contains site-specific contact and destination settings.
- `assets/css/` contains the shared site styles and responsive/page-specific styles.
- `functions/` contains the Firebase Functions code used for server-side notifications.
- `tests/` and `tools/` contain regression tests and repository checks.

## Safe contribution rules

1. Keep the site static; do not introduce a framework or bundler as part of a readability change.
2. Keep the public site and authenticated web app as separate deployable projects.
3. Do not rename page paths, HTML IDs, CSS classes, data attributes, exported functions or URL configuration keys as part of formatting.
4. Do not change the relative asset paths: the site is served from both a custom domain and GitHub Pages paths.
5. Preserve CSP restrictions, form validation, request throttling, fallback behavior and the app download release lookup.
6. Add comments for non-obvious behavior, not for obvious individual statements.
7. Run the waitlist, download and local-link checks after changes. Run browser checks when a Chromium environment is available.

## Formatting

The repository uses `.editorconfig` and `.prettierrc.json` for consistent indentation, line wrapping and quote style. The dedicated readability branch formats tracked text sources without touching images, fonts or generated browser artifacts. Formatting-only commits must not contain logic changes.
