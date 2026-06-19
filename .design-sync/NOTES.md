# .design-sync/NOTES.md — Editorial Kit sync notes

## Repo facts
- From-scratch React+TS component library built FOR design-sync (there was no prior repo). Package `@ggrigo/editorial-kit`, global `EditorialKit`, 15 components.
- Build: `npm run build` (tsup → `dist/index.mjs` ESM + `dist/index.d.ts`). Converter entry: `--entry ./dist/index.mjs`, `--node-modules ./node_modules`.
- `styles.css` + `fonts/` live at the package ROOT (not in dist). `cfg.cssEntry="styles.css"`. The converter emits it as `_ds_bundle.css` (component CSS) and rewires the 6 `@font-face` through a generated `fonts/fonts.css` — the **6 "dead @font-face dropped" lines in the build log are EXPECTED**, not an error.
- Fonts are latin-subset woff2: Newsreader + IBM Plex Sans are **variable** (one file each, weight-range `@font-face`); Courier Prime 400/700 + Special Elite 400 are static.

## Config decisions
- `provider = ThemeProvider` (wraps every preview; no required props, defaults auto/ochre).
- `overrides.RibbonRule.cardMode = "column"` — its previews are intentionally full-width ribbons; column stops `[GRID_OVERFLOW]`.
- `readmeHeader = .design-sync/conventions.md`.

## Known render warns
- None — validate exits 0 clean (0 bad / 0 thin / 0 variantsIdentical / 0 floor cards; all 15 authored & graded good).

## ✅ Upload status — UPLOADED 2026-06-19 (complete)
- **Synced to project "Editorial Kit"** — `projectId dbdab27b-7cf3-4dd9-b8d7-ccf1cfecd628` (owner Georgios, `type PROJECT_TYPE_DESIGN_SYSTEM` verified). URL: `https://claude.ai/design/p/dbdab27b-7cf3-4dd9-b8d7-ccf1cfecd628`. `projectId` now pinned in `config.json`.
- ⚠️ **History:** first upload went to a reused empty project "Design System" (`1e0ddcfe…`) — Georgios then **deleted that project** from the Claude Design UI, so it 404s and is dead. Re-created fresh as "Editorial Kit" via `create_project` (guarantees design-system type) and re-uploaded. **Lesson: on a first sync, prefer `create_project` over reusing a pre-existing empty project; if reusing, `get_project` FIRST to confirm `type: PROJECT_TYPE_DESIGN_SYSTEM` (immutable at creation).**
- **Auth:** the earlier `CLAUDE_CODE_OAUTH_TOKEN` scope wall is gone — `DesignSync(list_projects)` upgraded the claude.ai login to design scopes (`user:design:read` + `user:design:write`), and that upgrade persists on the login. Future `/design-sync` runs go straight to the plan, no `/login` needed.
- **What was uploaded (incremental path → empty project):** 90 files = 88 content (15 components × 4 + `_ds_bundle.{js,css}`, `styles.css`, `README.md`, `_preview/`×15, `_vendor/`×2, `fonts/`×7) + `_ds_needs_recompile` sentinel + `_ds_sync.json` anchor (written last). `_screenshots/` and dot-prefixed build-state files correctly stayed local. `tokens/` + `guidelines/` were empty → nothing to upload.
- **Gate (§4.5) all green:** render-check `total 15 / bad 0 / thin 0 / variantsIdentical 0 / floor 0`; no `[LEARNINGS_UNMERGED]`; README carries the conventions header. `DesignSync(report_validate)` receipt **sent** (the previously-deferred §4.5 call).
- **No rebuild this run:** the 2026-06-18 bundle was already green with `readmeHeader` wired, so the cached build was uploaded as-is (incremental close-out: sentinel → 88 writes → reconcile [none] → sentinel re-arm → `_ds_sync.json`).
- **Re-sync from here is one command:** `/design-sync` → driver diffs against the uploaded `_ds_sync.json`, re-verifies only changed components.

## Re-sync risks (what can silently go stale)
- **Fonts are latin-only** — non-latin content falls back. Add subsets to `fonts/` + `styles.css` if needed.
- **conventions.md enumerates token + component names** — all verified against the build 2026-06-18. If anything is renamed, re-validate: grep `--ek-*` against `ds-bundle/_ds_bundle.css` and names against `ds-bundle/components/<group>/<Name>/`.
- **Frame text override** (`.ek-card--frame .ek-heading/.ek-text → cream`) lives in `styles.css`. New text components won't inherit cream on the dark frame unless added to that rule.
- **COLORWAYS is duplicated**: `src/theme/tokens.ts` (runtime) AND the `ggrigo.xyz/design-system` page's inline JS are independent copies — keep in sync by hand if the palette changes.
- **playwright/chromium** is installed under `.ds-sync` (gitignored). A fresh clone must re-run `npx playwright install chromium` before the render check.
