# Antigravity Mark — Visual Analysis & Brand Spec

A static, zero-dependency website analyzing `antigravity-icon__full-color.png` (color spectrum, sampled HEX/RGB tokens, geometry, safe margins, symmetry, and multi-surface legibility). Built to upload directly to **GitHub** and publish with **GitHub Pages**.

## Repository Structure

```text
.
├── index.html
├── styles.css
├── script.js
├── assets/
│   └── antigravity-icon__full-color.png
├── README.md
├── .nojekyll
└── .gitignore
```

## Key Measured Metrics

| Metric | Value |
| --- | --- |
| Dimensions | `540 × 540 px` (1:1 square) |
| Format | PNG, 32-bit RGBA (transparent) |
| File size | `60,362 bytes` (`58.9 KB`) |
| Glyph bounds | `401 × 371 px` (`x: 68–468`, `y: 84–454`) |
| Outer margins | Top `84 px` · Bottom `85 px` · Left `68 px` · Right `71 px` |
| Fill ratio | `18.9%` opaque / `81.1%` transparent |
| Horizontal symmetry | `99.21%` alpha match |
| Dominant hue | Blue (`65.7%` of opaque pixels) |
| Mean opaque RGB | `#6089C1` (`rgb(96, 137, 193)`) |

## Upload to GitHub (Option 1: Web UI)

1. Create a new repository on [GitHub](https://github.com/new) (leave it empty or add no files).
2. Click **Add file → Upload files**.
3. Drag and drop all files and the `assets/` folder from this directory into the upload area.
4. Click **Commit changes**.

## Upload to GitHub (Option 2: Git CLI)

```bash
git init -b main
git add .
git commit -m "Initial commit: Antigravity Mark visual analysis site"
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Publish with GitHub Pages

1. Open your repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1 minute and open the live URL shown at the top of the Pages settings panel.
   (The included `.nojekyll` file ensures GitHub Pages serves static assets directly without Jekyll processing.)

## Run Locally

No build step is required. Open `index.html` directly in a browser, or run a quick local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
