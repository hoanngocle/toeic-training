# Home tiên hiệp — bản HTML theo ảnh

User request: another separate Home, faithfully using the supplied picture. Explicit requirement: use ImageGen and separate backgrounds, buttons, icons and other illustrated items.

## Direction contract

THESIS: Reproduce the supplied cultivation-themed learning home as a semantic interactive HTML prototype; do not place the screenshot behind clickable hotspots.

OWN-WORLD: User-pinned emerald and pale gold xianxia illustration, ivory mountain mist, scholar character, sculpted jade buttons and traditional framed panels. Every painted part comes from a separate ImageGen asset. Typography and data remain HTML.

STORY: Start learning through the three incumbent modules, inspect vocabulary/grammar/ETS content, and read a secondary illustrative cultivation state. All sample progression is explicitly identified as preview data.

FIRST VIEWPORT: Narrow scenic sidebar with pavilion wordmark and five links. Wide hero across the main column; scholar on the right, text and action on the left. Full-width progression panel below. Three skill cards in one row. On mobile, a compact header, stacked cards and bottom navigation preserve usable controls.

FORM: User-pinned world AND composition: “Coding lại 1 trang home nữa … Dùng ảnh này”, followed by the exact screenshot, and “cần phải dùng imagegen và tách toàn bộ các item như background, button, icon”. No direction round is needed. Impeccable engine remains unavailable from the session's first failed context call; no phase, detector, font-match or fidelity score is claimed. Screenshot is fixed as `.impeccable/reference/cultivation-home/approved-reference.png`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Measured reference

Canvas 1774 × 887. Sidebar x0–201. Hero x230–1735, y69–325. Progress panel x232–1733, y347–483. Skill heading y509–540. Skill cards: x233–714, x734–1212, x1230–1731, y562–808. Card actions y754–798. Scholar bleeds above hero and is cropped at its lower boundary. Main composition scales proportionately at desktop widths; mobile is an intentional single-column adaptation.

## Boundaries

Standalone HTML at `public/previews/cultivation-home/index.html`, copied to old source. No changes to existing `/` routes, demo Home, previous learning-home preview, root product context, or authentication/data services. The supplied picture is visual authority; demonstrated level/realm values do not alter the app's actual progression configuration.

## Assets

23 built-in ImageGen calls, one per asset. Exact prompts and original output paths in `generation-manifest.json`; delivered dimensions, alpha and prompt provenance in `assets.json`. Full Unicode prompts are embedded as XMP description metadata in both PNG and WebP delivery variants. The only mechanical processing is alpha-padding trim and size/encoding optimization, implemented in `prepare-assets.mjs`. No screenshot crops ship as art.

## Verification and review

- Opened Rust preview and asset gallery through the existing Herd server. All Home images loaded, no browser console errors.
- Checked widths 320, 390, 768, 1280 and actual desktop 1707: no horizontal overflow. Inspected desktop and mobile renders; mobile background uses the darker left region for copy contrast.
- Exercised vocabulary, grammar and ETS lists, progression disclosure, closing, primary anchor, mobile navigation, and Escape with focus restoration. Escape is consumed only when the preview handles it, preventing the local host's shortcut from also activating.
- Gallery exposes 23 loaded images and 46 individual PNG/WebP download links.
- Verified exact full Unicode prompt metadata and alpha in all 46 delivered images. Verified every one of the 23 assets is referenced by Home source. JavaScript syntax check passes.
- Verified all 50 preview files match byte for byte between Rust and old source.
- Fresh finish review disposition: **ship**, scoped to this standalone HTML preview. Reviewer found no material fixes in the supplied desktop/mobile captures and sampled implementation. Generated art differs in detail from reference; no measured pixel-match score is claimed.
- Existing Home routes, previous previews and root product/design context remain outside this change.
