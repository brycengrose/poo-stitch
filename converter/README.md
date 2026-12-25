# Poo-Stitch Converter

SVG in, DST out. A small offline web app that turns SVG artwork into an
embroidery machine file, entirely on the device that opens it.

Live: <https://brycengrose.github.io/poo-stitch/converter/>

Poo-Stitch Studio (the main web editor): <https://brycengrose.github.io/poo-stitch/>

Poo-Stitch Converter is a simpler SVG-to-DST tool built on ZigZag by simpsoka
(<https://github.com/simpsoka/zigzag>), which is the stitching engine at its
heart. Poo-Stitch itself is the web-based version of ZigZag, made to work on
mobile devices as well as desktop. Licensed under Apache-2.0.

## On an iPad

1. Open the link in Safari.
2. Share → **Add to Home Screen**.
3. Open **Poo-Stitch Converter** from the home screen, choose an SVG, set the width in
   millimetres, and tap **Convert to DST**.
4. Use **Download DST** or **Share** to hand the file to Files, Mail, or an
   embroidery app.

After the first visit the app works offline: the page and the converter are
cached by a service worker. Nothing is uploaded anywhere; the SVG is planned and
written inside the browser with WebAssembly.

## What it does

- Imports SVG art with ZigZag's satin/fill/run planner.
- Fits the design to the width you ask for (5–500 mm).
- Writes a DST (Tajima) file, the format most home and commercial machines read.
- Shows the stitch count, finished size, thread count, and thread length before
  you download.

DST stores no colour. The design is still planned in the SVG's colour blocks, in
sewing order, with trims and colour changes between them; the machine or your
embroidery software assigns the actual thread colours.

Text in an SVG is only as good as the fonts the converter carries. If a design
comes out with zero stitches, outline the text in your vector editor and try
again.

## Building

The converter is the wasm editor from the ZigZag project, built here and copied
into `pkg/editor`.

Requirements:

- Rust with the `wasm32-unknown-unknown` target
- `wasm-bindgen-cli` 0.2.130 exactly
- A ZigZag checkout (default `/Users/mcpbackuplaptop/zigzag-logo-satin`)

```sh
./build.sh /path/to/zigzag
```

The script runs the ZigZag wasm build, copies `wasm/pkg/editor` into this repo,
and reminds you to bump `CACHE` in `sw.js` before deploying.

## Running locally

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. A server is required: browsers do not run
WebAssembly modules from `file://`.

## Deploying

The site is plain static files on GitHub Pages, served from the root of `main`:

```sh
git add -A
git commit -m "Update Poo-Stitch Converter"
git push
```

Bump `CACHE` in `sw.js` in the same commit whenever `pkg/`, `app.js`, or the
stylesheet changes, so installed copies pick up the new files.

## Layout

| Path | What |
| --- | --- |
| `index.html`, `style.css`, `app.js` | The page and its logic |
| `pkg/editor/` | Built wasm converter (generated; do not edit) |
| `sw.js` | Offline cache |
| `manifest.webmanifest`, `icons/` | Installable-app metadata and art |
| `build.sh` | Rebuilds `pkg/editor` from ZigZag |
| `icons/make-icons.py` | Redraws the icon PNGs (needs Pillow) |

## Licence

Apache-2.0. The stitching engine is ZigZag (<https://github.com/simpsoka/zigzag>);
see `LICENSE` and `NOTICE`.
