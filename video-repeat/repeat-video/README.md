# RepEAT – 2D motion-graphic introduction (Motion Canvas)

~115 seconds, 1920×1080, 30 fps, 8 scenes. Built from the RepEAT app (`kantong-kejutan`):
brand colours come from `www/css/style.css`, the logo from `assets/logo-source.png`,
the screens/flows from `UJI_MANUAL.md`, `design.md`, `requirements.md`, `harmonize-report.md`.

| # | Scene | Length | What it shows |
|---|-------|--------|---------------|
| 1 | Intro | 8 s | Logo + tagline |
| 2 | Problem | 12 s | Unsold bread is binned, neighbours want cheap food, RepEAT connects them (SDG 12) |
| 3 | Overview | 10.5 s | 3 steps (list, order, pick up) + 3 roles |
| 4 | Buyer | 31.8 s | Role → browse → Surprise Pack → checkout (voucher SDG12, card/QRIS/cash) → pickup QR + code |
| 5 | Store | 23.3 s | Create listing → validation → scan QR → verified once / rejected |
| 6 | Driver | 12.3 s | Go online, accept, deliver, QR handoff |
| 7 | Impact | 10 s | Portions / rupiah / CO₂e (same formulas as `IMPACT_PARAMS`), expiry, offline, reset |
| 8 | Outro | 7 s | "Try it in three taps" |

## Run & render
```bash
npm install
npm start            # opens the editor at http://localhost:9000
```
In the editor open the **Render** tab (settings are preset to 1080p / 30 fps / "Video (FFmpeg)"),
press **Render**, and the MP4 is written to `output/`. FFmpeg must be installed on your PC
(`ffmpeg -version`). If you prefer PNG frames, switch the exporter to "Image sequence".

## Language
`src/copy.ts` → `export const LANG = 'en'` (change to `'id'` for Bahasa Indonesia).
All on-screen text is in that file.

## Structure
- `src/scenes/*.tsx`  one file per scene (timings are in the header comment)
- `src/screens.tsx`   the phone screens (buyer / store / driver)
- `src/lib.tsx`       palette, logo, bakery illustrations, phone mock-up, QR, caption panel, helpers
- `src/assets/logo.png` transparent version of the app logo

Step lengths inside scenes 4–6 are fixed with `holdUntil(...)`; change the number to speed up or slow down a step.


## GitHub Actions – render MP4

This repository includes `.github/workflows/render-video.yml`.

1. Upload/push the contents of this `repeat-video` folder to your GitHub repository (the folder containing `package.json` must be the repository root).
2. Open the repository's **Actions** tab.
3. Select **Render RepEAT MP4**.
4. Click **Run workflow**.
5. When it finishes, open the run and download the **RepEAT-MP4** artifact.

The workflow launches the Motion Canvas editor in Chromium and attempts to start its
Render control. The MP4 is expected under `output/`. If the editor UI changes or the
render action cannot be located, the run uploads a `RepEAT-render-debug` artifact
containing a screenshot and server log to help diagnose it.
