# The Bid Game

A two-player, Bridge-like trick-bidding scorer with a custom scoring system.
Runs entirely offline in the browser — no server, no build step.

## Files

- `index.html` — the whole app (markup, styling, logic)
- `manifest.json` — PWA metadata (name, colours, icons) so it can be "installed"
- `service-worker.js` — caches the app so it opens instantly and works with no signal
- `icon-192.png` / `icon-512.png` — the "BG" app icon (for Android/manifest use)
- `apple-touch-icon.png` — the "BG" icon iOS uses for the home-screen tile

## Putting it on GitHub Pages

1. Create a new GitHub repo (e.g. `BidGame`).
2. Add all the files in this folder to the repo root, and push to `main`.
3. In the repo, go to **Settings → Pages**, and under "Build and deployment"
   choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. GitHub will give you a URL like `https://<your-username>.github.io/BidGame/`.
   That's the live app.

## Adding it to your phone

- **iPhone**: open the Pages URL in Safari → Share → **Add to Home Screen**.
  It'll use the "BG" icon and open full-screen, like a normal app.
- **Android**: open the URL in Chrome → menu → **Add to Home screen** (or
  Chrome may prompt automatically, since the manifest is in place).

## Updating it later

Edit `index.html` (or the icons), commit, and push. If you change anything
that's cached (`index.html`, the icons, or the manifest), bump the
`CACHE_NAME` version string at the top of `service-worker.js` — e.g.
`bid-game-v1` → `bid-game-v2` — so phones that already installed it pick up
the new version instead of serving the old cached copy.
