# Intra Cluster Place Linker

A lightweight Manifest V3 browser extension for the 42 Intranet that turns a student's active cluster seat badge (e.g., `c1r13s7`) on their profile page into a clickable link. Clicking it opens the Meta Clusters map in a new tab, automatically switches to the right cluster tab, scrolls to the workstation, and highlights it.

Compatible with **Firefox**, **Chrome**, **Brave**, **Edge**, and other Chromium-based browsers.

---

## Features

- **Profile Location Link:** Converts valid seat IDs (`c<cluster>r<row>s<seat>`) in the profile header badge into a link to `https://meta.intra.42.fr/clusters#<placeId>` while leaving `"unavailable"` untouched.
- **SPA-Aware:** Automatically re-applies when navigating between profiles or when React updates the DOM.
- **Auto-Switch & Highlight:** On `meta.intra.42.fr/clusters#<placeId>`, switches to the matching cluster tab (`c1`, `c2`, `c3`, etc.), centers the workstation in view, and highlights it.
- **Zero Data Collection:** Runs 100% locally via content scripts with no background workers, tracking, or external requests.

---

## Installation

### Option 1: Firefox (Temporary Load for Testing)
1. Clone or download and unzip this repository.
2. Open `about:debugging` in Firefox.
3. Click **This Firefox** in the left sidebar.
4. Click **Load Temporary Add-on…** and select `manifest.json` inside the repository folder.

> **Note:** Firefox removes temporary add-ons when the browser restarts. For permanent installation in standard Firefox releases, package and sign the `.zip` via [addons.mozilla.org](https://addons.mozilla.org/developers/).

### Option 2: Firefox permanent
1. Click the latest released xpi file.
2. Click **Continue to Installation** in the popup.
3. Allow or not the extension to work in private windows.
4. Click **Add**

### Option 3: Chrome / Brave / Edge / Chromium
1. Clone or download and unzip this repository.
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the repository folder.

---

## Usage

1. Visit any student's profile on `profile.intra.42.fr` or `profile-v3.intra.42.fr`.
2. If they are logged into a cluster workstation (for example, `c1r13s7`), click the underlined location badge in the top-right corner of their profile header.
3. A new tab opens on `meta.intra.42.fr/clusters#c1r13s7` with the corresponding cluster tab selected and their workstation highlighted.

---

## Project Structure

- `manifest.json` — Manifest V3 configuration and cross-browser content script rules.
- `source.js` — Detects and linkifies cluster seat badges on 42 profile pages.
- `clusters.js` — Reads the URL hash on the Clusters page, switches tabs, and highlights the target station.
- `highlight.css` — Visual highlight style applied to the target SVG workstation.

---

## Packaging for Distribution

To create a clean archive for sharing or uploading to browser add-on stores:

```bash
zip -r intra-cluster-linker.zip manifest.json source.js clusters.js highlight.css
```
