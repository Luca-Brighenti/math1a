# MATH1A Study Quest

Gamified, local-first study app for UNSW MATH1A algebra and calculus. The app is built as a primary study surface: interactive widgets, typed LaTeX answers, spaced repetition, boss fights, XP, achievements, and a strict coverage audit against the supplied course notes.

## Current Scope

- Stage 0: PDF notes ingested into `content/raw/math1a-course-notes.md`; 357 inventory leaves tagged in `content_inventory.md`.
- Stage 1: strict TypeScript data model, Dexie schema, Zustand stores, XP rules, and SM-2 SRS.
- Stage 2: responsive shell, KaTeX math components, step derivations, and question runner.
- Stage 3: algebra and calculus widgets for complex numbers, vectors, matrices, systems, limits, secants, Riemann sums, implicit differentiation, and related rates.
- Stage 4: skill tree gating, boss fights, achievements, and daily warmup.
- Full product catalog: 357 inventory leaves generate chapter lessons, worked examples, practice sets, SRS-eligible questions, widgets, and boss fights.
- Stage 5: tests, coverage audit, README, deployment notes, and Lighthouse verification.

The current audit is intentionally strict. `coverage_audit.md` maps every inventory leaf to generated UI/widget/question coverage and currently reports `357 covered, 0 partial, 0 gaps`.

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
```

## Architecture

```mermaid
flowchart TD
  PDFs["Course PDFs"] --> Ingest["scripts/stage0_ingest_notes.py"]
  Ingest --> RawNotes["content/raw/math1a-course-notes.md"]
  RawNotes --> Inventory["content_inventory.md"]
  Inventory --> CatalogGen["scripts/generate_full_course_catalog.mjs"]
  CatalogGen --> Catalog["lib/content/fullCourseCatalog.ts"]
  Catalog --> Coverage["coverage_audit.md"]

  Content["lib/content"] --> AppShell["components/game/AppShell"]
  Content --> Questions["QuestionRunner"]
  Content --> Boss["BossFightArena"]

  Widgets["components/widgets"] --> AppShell
  Math["components/math: KaTeX wrappers"] --> Questions
  Game["lib/game: XP, achievements, boss fights"] --> AppShell
  SRS["lib/srs: SM-2"] --> Warmup["DailyReviewRail"]
  State["lib/state: Zustand"] --> AppShell
  Storage["lib/storage: Dexie/IndexedDB"] --> State
```

Key design constraints:

- Single-user, local-first. Progress is stored in IndexedDB through Dexie.
- Records are pure JSON with IDs and `updatedAt` timestamps so a backend sync layer can be added later.
- KaTeX is used for math rendering through `react-katex`; MathJax is not used.
- Math.js validates numeric and symbolic answers.
- Three.js/react-three-fiber and function-plot are lazy-loaded where practical.
- Components are keyboard-accessible and sized for touch targets of at least 44px.

## File Layout

- `app`: Next.js App Router routes.
- `components/ui`: local shadcn-style primitives.
- `components/math`: KaTeX wrappers and math error boundaries.
- `components/widgets`: interactive topic widgets, one folder per widget.
- `components/game`: XP bar, skill tree, achievements, daily review, boss fights, course learning workspace, shell.
- `lib/content`: typed topics, questions, inventory parser, and generated full-course catalog.
- `lib/game`: XP formulae, achievements, boss fights, daily warmup planning.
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

5. Add bespoke widgets or richer question types where a topic needs more than the generated active-recall scaffold.
6. Run:

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run audit:content
npm run audit:coverage
npm test
```

The coverage audit should stay at `357 covered, 0 partial, 0 gaps`. The generated catalog handles repeated inventory codes by stable leaf keys, so every leaf gets its own records and question IDs.

## Adding Widgets

1. Create `components/widgets/<widget-name>/<widget-name>-widget.tsx`.
2. Use `WidgetFrame` from `components/widgets/shared` for the title, explain panel, challenge, and XP award.
3. Put pure calculations in `lib/widgets/calculations.ts` or a nearby tested helper.
4. Make controls keyboard-accessible. Sliders, buttons, and inputs must have labels and touch-friendly sizing.
5. Respect reduced motion and avoid making animation required for understanding.
6. Lazy-load heavy plotting or 3D dependencies.
7. Add the widget to `components/widgets/interactive-lab.tsx`.
8. Add tests for calculations and completion criteria.
9. Update `coverage_audit.md` through `npm run audit:coverage`.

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

- The generated catalog is complete for coverage, but high-value topics can still be upgraded from active-recall scaffolds into richer bespoke lessons and widgets.
- Maple-style commands are local and math.js-backed only; do not add external CAS or AI services.
- Multi-device sync is intentionally excluded until a backend decision is made.
