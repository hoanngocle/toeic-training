# Learning home — HTML preview

Scope: a disposable HTML prototype of the learning home from `../toeic-training-old`. It is copied to each repository's `public/previews/learning-home/` directory. It does not change either application's `/` route, the Rust `Home.tsx` demo, or the existing demo's product/design context.

Mode: Operate. The visitor chooses vocabulary, grammar, or ETS 2024 and reads their progression second.

## Direction contract

THESIS: A focused learning workspace with visible subject matter, rather than a promotional hero or six invented skill modules.

OWN-WORLD: Ink teal navigation, a cool daylight canvas, mint vocabulary, lavender grammar, a deep teal exam area, and locally hosted Be Vietnam Pro. A wide vocabulary feature leads two compact secondary learning areas. The only signature move is a working, reversible vocabulary word preview.

STORY: Recognize the three real learning areas, inspect their content inline, and choose where to start. The HTML demonstrates interaction without claiming to save learning progress.

FIRST VIEWPORT: Desktop uses a 216px navigation column, a modest page introduction, the learning area on the left, and a 276px progression column on the right. Mobile uses a short header, a single content column, and bottom navigation. Module filtering, inline lesson previews, theme switching, and keyboard controls work.

FORM: Code-first HTML preview requested by the user. Context/seed/screenshot launcher unavailable because the engine is absent and its default cache is outside writable roots; no engine installation or seed result is claimed. Existing code and the live old home supply product truth. CUA supplies rendered verification.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Evidence

- Live old home: English Space; 74 vocabulary lessons and 1,670 words; grammar; 10 ETS 2024 tests, 200 questions per test.
- Vocabulary examples and lesson counts: old `data/vocabulary/lessons.json`.
- Grammar subjects: old `data/grammar/book.json`.
- Initial progression: old `data/progression/nova-level-realms.v1.json`, level 1, 0/281 EXP, Phàm Nhân. Preview values are explicitly marked as illustrative.
- No raster assets are used. Fonts and their OFL license come from the old application's local font directory.

## Preview verification

- Opened both copies through the existing local servers: Rust at `https://toeic-training.test/previews/learning-home/index.html`, old source at `http://localhost:3000/previews/learning-home/index.html`.
- Browser checks at widths 320, 390, 768, 1280, and 1707: no horizontal overflow. Inspected desktop/mobile renders and light/dark themes.
- Checked all/knowledge/exam filtering, vocabulary switching, all three inline lesson lists, closing previews, Escape focus restoration, and progression expansion. Browser console reported no errors.
- Reviewer requested accessible names for the compact sidebar. Added explicit labels to all five navigation controls and hid decorative SVGs from assistive technology. At 768px, confirmed labels remain while visual text is hidden.
- HTML JavaScript parses and all local font assets resolve from disk. The six HTML/font/license files in the two repositories match byte for byte.
- Scoped design record: `docs/design/learning-home-preview/DESIGN.md` and its `.impeccable/design.json`. This remains a proposed direction awaiting preview feedback; root demo context is preserved.
- This deliverable is a static HTML prototype. It does not replace either app's home route or implement authentication, saved progress, lesson sessions, or exam playback.
