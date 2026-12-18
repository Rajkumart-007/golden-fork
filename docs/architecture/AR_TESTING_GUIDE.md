# THE GOLDEN FORK — Local Mobile AR & HTTPS Testing Guide

Real mobile AR (WebXR horizontal surface detection and camera permissions) requires a **secure HTTPS origin** (`window.isSecureContext === true`). Plain HTTP on a LAN IP (such as `http://10.232.76.227:3001`) will load the interactive 3D viewer, while WebXR AR remains blocked by mobile browsers.

---

## 1. 3D Assets Wired for `truffle-paneer-tikka`

- **Android / WebXR / Desktop:** `public/models/truffle-paneer-tikka.glb` (`~2.79 MB`)
- **iOS Safari Quick Look:** `public/models/truffle-paneer-tikka.usdz` (`~3.64 MB`)

*(The other 6 menu dishes remain image-based without 3D/AR models.)*

---

## 2. Recommended Temporary HTTPS Tunnel (Android + iPhone)

1. Start your Next.js app locally on port `3000`:
   ```bash
   npm run build && npm run start
   ```
2. Expose port `3000` over a temporary trusted HTTPS tunnel (not installed by default on this machine — install either `cloudflared` or `ngrok` when testing):
   - **Cloudflare Tunnel (no account required for quick tunnels):**
     ```bash
     cloudflared tunnel --url http://localhost:3000
     ```
   - **ngrok:**
     ```bash
     ngrok http 3000
     ```
3. Open the generated `https://...` URL on your phone and navigate to `/menu?table=1` → **Charred Truffle Paneer Tikka** → **View on Your Table** → **View on Your Table (AR)**.
4. Close the tunnel (`Ctrl+C`) as soon as testing is complete so the local server is not left publicly exposed.

---

## 3. Platform & Device Requirements

- **Android:** ARCore-supported phone + Google Chrome (latest) + **Google Play Services for AR** installed. Supports WebXR (`webxr` mode) with 3D ingredient callouts (`Grilled Paneer`, `Black Truffle`, `Red Bell Pepper`, `Purple Onion`, `Green Chutney`), falling back to Google Scene Viewer (`scene-viewer` mode).
- **iPhone / iPad:** iOS 12+ Safari + ARKit-compatible device. Launches native Apple AR Quick Look using `/models/truffle-paneer-tikka.usdz` (Apple Quick Look displays the anchored 3D dish; custom web HTML hotspots are shown in the web 3D viewer before/after Quick Look).
- **Desktop:** Shows the interactive 3D viewer with mouse rotation, zoom, reset, ingredient callouts, and the `"AR is not supported on this device..."` notice.
