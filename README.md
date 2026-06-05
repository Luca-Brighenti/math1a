# MATH1A Study Quest

Gamified, local-first study app for UNSW MATH1A algebra and calculus. The app is built as a primary study surface: interactive widgets, Maple-style typed answers, spaced repetition, boss fights, XP, achievements, and a strict coverage audit against the supplied course notes.

## Current Scope

- Stage 0: PDF notes ingested into `content/raw/math1a-course-notes.md`; 349 inventory leaves tagged in `content_inventory.md`.
- Stage 1: strict TypeScript data model, Dexie schema, Zustand stores, XP rules, and SM-2 SRS.
- Stage 2: responsive shell, KaTeX math components, step derivations, and question runner.
- Stage 3: algebra and calculus widgets for complex numbers, vectors, matrices, systems, limits, secants, Riemann sums, implicit differentiation, related rates, and bespoke full-course labs registered by `widgetKey`.
- Stage 4: progressive lesson unlocking, the guided five-step lesson flow, achievements (visible on the home screen and XP-awarding on unlock), local profiles, and progress backup. Correct practice answers create SM-2 SRS cards; cards are reviewed by re-attempting practice questions. The standalone timed boss-fight UI has been retired; `lib/game/bossFights.ts` keeps the `scoreBossFight` helper and the `BossFight` records remain in the data model and backup schema.
- Full product catalog: 349 inventory leaves generate chapter lessons, worked examples, practice sets, SRS-eligible mixed questions, widget challenges, and boss fights.
- Polish gate: an authored-overlay quality manifest marks all examinable leaves as exam-ready, with non-MCQ practice minimums enforced.
- Stage 5: tests, coverage audit, README, deployment notes, and Lighthouse verification.

The current audits are intentionally strict. `coverage_audit.md` maps every inventory leaf to UI/widget/question coverage and currently reports `349 covered, 0 partial, 0 gaps`. `npm run audit:quality` fails if an examinable leaf is still generated, if non-MCQ minimums are missed, or if boss fights draw generated recall-only questions.

## Setup

Prerequisites:

- Node.js 20+
- npm
- Python 3, used only for Stage 0 audit scripts

Install and run locally:

```powershell
npm ci
npm run dev -- -p 3001
```

Open `http://localhost:3001`.

Quality checks:

```powershell
npm run typecheck
npm run lint
npm run format:check
npm test
npm run build
npm run audit:content
npm run audit:coverage
npm run audit:quality
npm run audit:widgets
npm run test:e2e
```

## Architecture

```mermaid
flowchart TD
  PDFs["Course PDFs"] --> Ingest["scripts/stage0_ingest_notes.py"]
  Ingest --> RawNotes["content/raw/math1a-course-notes.md"]
  RawNotes --> Inventory["content_inventory.md"]
  Inventory --> CatalogGen["scripts/generate_full_course_catalog.mjs"]
  CatalogGen --> Catalog["lib/content/fullCourseCatalog.ts"]
  CatalogGen --> Bundles["lib/content/chapterBundles/*.ts"]
  CatalogGen --> Quality["lib/content/fullCourseQualityManifest.json"]
  Catalog --> Coverage["coverage_audit.md"]
  Quality --> QualityAudit["npm run audit:quality"]

  Content["lib/content/fullCourseIndex.ts"] --> AppShell["components/game/AppShell"]
  Bundles -. "served as public/content JSON" .-> AppShell
  Content --> Questions["QuestionRunner"]

  Widgets["components/widgets: registry + bespoke labs"] --> AppShell
  Math["components/math: KaTeX wrappers"] --> Questions
  Game["lib/game: XP, achievements, daily warmup"] --> AppShell
  SRS["lib/srs: SM-2"] --> Game
  State["lib/state: Zustand"] --> AppShell
  Storage["lib/storage: Dexie/IndexedDB"] --> State
```

Key design constraints:

- Local-first. Progress, SRS cards, profiles, and backups stay on the device.
- Records are pure JSON with IDs and `updatedAt` timestamps so a backend sync layer can be added later.
- KaTeX is used for math rendering through `react-katex`; MathJax is not used.
- Math.js validates numeric and symbolic answers.
- Three.js/react-three-fiber and function-plot are lazy-loaded where practical.
- Components are keyboard-accessible and sized for touch targets of at least 44px.

## File Layout

- `app`: Next.js App Router routes.
- `components/ui`: local shadcn-style primitives.
- `components/math`: KaTeX wrappers and math error boundaries.
- `components/widgets`: interactive topic widgets, shared answer inputs, registry-backed bespoke labs, and fallback audits.
- `components/game`: XP bar, tabbed course browser, achievements, course learning workspace, shell.
- `lib/content`: typed topics, questions, inventory parser, compact course index, and generated full-course catalog.
- `lib/game`: XP formulae, achievements, boss-fight scoring, daily warmup planning.
- `lib/srs`: SM-2 scheduling.
- `lib/state`: Zustand stores.
- `lib/storage`: Dexie schema and migrations.
- `content/raw`: normalized notes markdown.
- `scripts`: ingestion and audit tooling.
- `tests`: Vitest and React Testing Library coverage.

## Adding Content

1. Add or regenerate source material in `content/raw/math1a-course-notes.md`.
2. Update `content_inventory.md` with a leaf for each definition, theorem, proof, computation, and application.
3. Give every leaf the required tag:

```text
{ contentType: "definition" | "theorem" | "proof" | "computation" | "application", interactivityCandidate: "drag" | "step-fill" | "plot" | "match" | "compute" | "none", priority: 1-3 }
```

4. Regenerate the canonical catalog:

```powershell
npm run generate:content
```

5. Add or update authored-overlay records, bespoke widgets, and richer question types where a topic needs more than the default checkpoint.
6. Run:

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run audit:content
npm run audit:coverage
npm run audit:quality
npm run audit:widgets
npm test
npm run test:e2e
```

The coverage audit should stay at `349 covered, 0 partial, 0 gaps`, and the quality audit should report `0 generated exam leaves`. The catalog handles repeated inventory codes by stable leaf keys, so every leaf gets its own records and question IDs.

## Adding Widgets

1. Create `components/widgets/<widget-name>/<widget-name>-widget.tsx`.
2. Use `WidgetFrame` from `components/widgets/shared` for the title, explain panel, challenge, and XP award.
3. Put pure calculations in `lib/widgets/calculations.ts` or a nearby tested helper.
4. Make controls keyboard-accessible. Sliders, buttons, and inputs must have labels and touch-friendly sizing.
5. Respect reduced motion and avoid making animation required for understanding.
6. Lazy-load heavy plotting or 3D dependencies.
7. Register the widget in `components/widgets/course-widget-registry.tsx`; required exam widgets must not resolve to the generic fallback.
8. Add tests for calculations and completion criteria.
9. Run `npm run audit:widgets` and update `coverage_audit.md` through `npm run audit:coverage`.

## Local Profiles And Backups

- Create or rename profiles from the Settings page. Each profile is stored in browser local storage with a JSON progress backup.
- Export downloads a JSON file and also stores the latest backup for the active profile.
- Import accepts a JSON file or pasted JSON text. The parser validates schema version and recovers older v1 backups that do not yet contain SRS cards.
- Correct practice answers create local SM-2 SRS cards; Daily Warmup surfaces due cards first and adds one mastered-topic mixed question when available.

## Vercel Deployment

The requested target is local-only, so no hosted backend is required. If a hosted preview is still wanted:

1. Push the repository to GitHub.
2. Import it in Vercel as a Next.js project.
3. Use the default install command:

```text
npm ci
```

4. Use the default build command:

```text
npm run build
```

5. No environment variables are required.
6. Do not enable Supabase or external sync unless the local-first requirement changes.

User progress will remain browser-local because it lives in IndexedDB. A Vercel deployment does not create multi-device sync by itself.

## Notes For Future Stages

- The generated catalog remains the coverage spine; chapter bundles and quality manifests are the enforcement layer for authored, exam-ready content.
- Maple-style commands are local and math.js-backed only; do not add external CAS or AI services.
- Multi-device sync is intentionally excluded until a backend decision is made.
