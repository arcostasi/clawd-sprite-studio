# Clawd Sprite Studio

A single-page, dependency-free pixel-art mascot editor. Pose Clawd, dress them up, pick an expression, and export a crisp transparent PNG sticker — all rendered live on an HTML canvas, with no build step and no backend.

**▶ Live demo: [arcostasi.github.io/clawd-sprite-studio](https://arcostasi.github.io/clawd-sprite-studio/)**

## Features

- **Live canvas preview** — every change redraws instantly on a 384×384 canvas.
- **5 animations** — idle, walk, wave, sleep, and celebrate.
- **8 themes / outfits** — none, chef, astronaut, programmer, ninja, detective, pirate, and scientist.
- **9 expressions** — happy, laugh, love, wink, cool, surprised, sleepy, angry, and sad.
- **Transparent PNG export** — save your mascot as a ready-to-use sticker.
- **8 languages** — English, 中文, हिन्दी, Español, Français, العربية, Português, and Русский, including right-to-left (RTL) layout support.
- **Accessible UI** — semantic markup, ARIA labels, live status updates, and keyboard-friendly controls.
- **Works offline** — open `index.html` straight from the file system; a `file://` fallback bundle keeps it running without a server.

## Quick Start

Clone the repository and open the app — no install required:

```bash
git clone https://github.com/arcostasi/clawd-sprite-studio.git
cd clawd-sprite-studio
```

Then either open `index.html` directly in your browser, or serve the folder to mirror the GitHub Pages path model:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173/`.

## Project Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Semantic page shell and the script loader. |
| `css/styles.css` | All styles: local fonts, responsive grids, hover states, and RTL-safe layout. |
| `js/data.js` | Animation, outfit, expression, and default-state data. |
| `js/i18n.js` | Language data, translations, and locale helpers. |
| `js/sprite.js` | Canvas drawing code and palette helpers. |
| `js/ui.js` | Renders the DOM from state and wires accessible controls. |
| `js/main.js` | Initializes state, animation frames, canvas redraws, and PNG export. |
| `js/offline.js` | `file://` fallback bundled from the ES module sources for direct opening. |
| `assets/fonts/` | Local `.woff2` font files used by CSS. |

## Deploying to GitHub Pages

This is a static app, so no build step is required:

1. Push the files to your repository's `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.
5. Save. The site goes live at `https://<user>.github.io/<repo>/`.

The `.nojekyll` file disables Jekyll processing so every asset is served as-is.

## License

Released under the MIT License.
