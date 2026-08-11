# Project page — A Geodesic Cut-Cell Prior for Neural Skinning

A self-contained static page. No build step, no framework, no external network requests
(no CDN fonts, no MathJax) — the equations are laid out in HTML and CSS so the page renders
identically offline.

## Preview locally

```bash
cd CutCell.github.io
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly over `file://` also works, except that the copy-to-clipboard
button falls back to selecting the BibTeX text instead of copying it.

## Layout

```
CutCell.github.io/
├── index.html            # all page content
├── build_assets.sh       # regenerates static/images from the LaTeX figures
└── static/
    ├── css/style.css
    ├── js/main.js        # nav highlighting, result tabs, figure lightbox, copy button
    ├── favicon.svg
    ├── images/           # generated — see below
    └── videos/results.mp4
```

## Regenerating images

`build_assets.sh` reads `../Geodesic_Cut_Cell_Skinning_SIGGRAPH_ASIA/figures/` and writes
web-sized copies into `static/images/`. PDF figures are rasterized with `qlmanage` and kept as
PNG; the rendered galleries and qualitative comparisons are downscaled to JPEG. It uses only
macOS built-ins (`qlmanage`, `sips`), so no extra tooling is required.

```bash
./build_assets.sh
```

The video was transcoded from the 45 MB HEVC original to 720p H.264 for browser compatibility:

```bash
avconvert --source ../video.mp4 --output static/videos/results.mp4 \
          --preset Preset1280x720 --replace
```

## Before publishing

Each item below is marked with a `TODO` comment at the relevant place in `index.html`.

- **arXiv button.** Rendered in a disabled "soon" state. Set the real `href` and remove
  `is-disabled` once the preprint is live.
- **Venue badge.** A `.venue` element is commented out just above the title. Uncomment and fill
  it in once the venue is confirmed.
- ~~**`og:url`.**~~ Done — the page is published at
  <https://wenchao-m.github.io/CutCell.github.io/>, and `og:url`, `og:image`,
  `twitter:image`, plus a `canonical` link now use that absolute base.
- ~~**Author links.**~~ Done — every name links out. Personal sites where they exist
  (Wenchao Ma, Yizhak Ben-Shabat, Sharon X. Huang, Hsueh-Ti Derek Liu); LinkedIn for the
  three without one (Surya Dwarakanath, Dario Kneubühler, Haomiao Jiang). Swap in personal
  pages as they appear.
- **BibTeX.** Currently title, authors, and year only. Add the venue fields once known.
