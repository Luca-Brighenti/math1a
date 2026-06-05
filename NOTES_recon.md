# NOTES_recon.md — Phase 0 Reconnaissance (MATH1A STUDY_QUEST)

> Written after reading the codebase end-to-end + a deterministic inventory of the
> runtime JSON bundles (`scripts/_recon_inventory.mjs` → `NOTES_recon_data.json`).
> **Headline: the working tree is far more complete than the build brief assumes.**
> The brief is stale — most of Phase 1 is already done; the real remaining work is
> different (and, in one dimension, much larger) than described.

---

## 1. Stack & tooling

- **Next.js 16** (app router) · **React 19** · **TypeScript** (strict; `tsc --noEmit` passes today) · **Tailwind 3**.
- Math rendering: **KaTeX** via `react-katex` (`components/math/*`). JSX gotcha: math props need `={"...\\..."}` (doubled backslash).
- Expression equivalence: **mathjs** (numeric sampling). State: **zustand**. Local persistence: **dexie / IndexedDB**. 3D: **three / @react-three/fiber**.
- Commands: `npm run dev | build | typecheck | lint | test (vitest) | test:e2e (playwright)`.
- Content pipeline: `.ts` bundles in `lib/content/chapterBundles/*` are the authoring source; `scripts/*` generate the runtime `public/content/chapterBundles/*.json` the app actually fetches.

## 2. Architecture map

- `app/page.tsx` → `AppShell` (`components/game/app-shell.tsx`): top-level view state (`dashboard | sub-hub | lesson`), hydrates stores, fetches chapter JSON on demand.
  - Header = MATH1A badge + `XPBar` (Level/XP/streak) + Settings link. **The old "x/16 cleared / Breach the Foundation Vault" banner is gone from the header.**
- `CourseBrowser` (dashboard): strand tabs (Revision flat sub-lesson cards; Algebra/Calculus chapter cards). `CourseHero` shows the campaign objective + HUD readout incl. **`{masteredCount}/{totalCount} cleared`** (dynamic).
- `TopicSubHubMap`: sub-lesson list for an Algebra/Calculus chapter ("Infiltrate sub-sector").
- `CourseLearningWorkspace`: the **4-node cycle** —
  1. **The Big Idea** (`BigIdeaStep`) — `lessons[0].bodyMarkdown`, split into 6 teaching sections + beats. **ELI5 button here.**
  2. **The Visual Sandbox** (`VisualStep`) — renders `CourseWidgetRenderer` for the lesson's `widgetKey`.
  3. **Interactive Walkthrough** (`WorkedExampleStep`) — `examples[0]`, step-by-step reveal.
  4. **Quick Check** (`QuickCheckStep` → `QuestionRunner`) — Maple-syntax answers.
- Widget library: `components/widgets/course-widget-registry.tsx` maps `widgetKey → component`. ~20 bespoke widgets (`advanced-topic-widgets/*`, `revision-lesson-simulators.tsx`, plus standalone `vector-playground`, `complex-plane`, `riemann-sum`, etc.). `VectorGeometryLab` is variant-parameterized (`line-plane-explorer`, `point-plane-distance`, `scalar-triple-volume`).

## 3. State / XP / progress (single source of truth — already unified)

- `lib/state/progressStore.ts` holds `UserProgress { totalXp, level, currentStreakDays, completedQuestionIds, topicProgress{} }`. `addXp` recomputes `level = calculateLevelFromTotalXp(totalXp)` and persists.
- `lib/state/gameStore.ts` `addXPEvent` is **idempotent** (keyed by event id) → calls `progressStore.addXp`.
- `QuestionRunner.submitAnswer`: on correct & not-already-completed, fires `addXPEvent` (id = `xp-question-${id}`), `markQuestionCompleted`, updates streak, SRS. Replays award **0** XP.
- `XPBar` + `CourseHero` read `progress` reactively (zustand selector) → update immediately; persisted to IndexedDB (`lib/state/persistence.ts`).
- Mastery: per sub-lesson stored in `topicProgress[subLessonId].masteryPercent`; chapter card = average across its sub-lessons (`lib/game/mastery.ts`). Card status: `READY` (0) / `ACTIVE` (>0) / `CLEARED` (100).

## 4. Bug status vs. the brief (Phase 1)

| Brief bug | Reality in working tree | Action |
|---|---|---|
| **A** — banner XP/Level/cleared never move | **FIXED.** Unified store; `XPBar`/`CourseHero` reactive + persisted; idempotent XP. | Verify by click-through in Phase 4. |
| **B** — practice questions can be skipped | **OPEN.** `goToNextStep` on the last step calls `onLessonComplete()` (mastery→100, card→CLEARED) with **no gate** on quick-check correctness. | **Fix:** gate "Finish Steps" on all Node-4 questions answered correctly; track per-question correctness in the workspace. |
| **C** — cleared denominator hardcoded 16 | **FIXED.** `CourseHero` uses dynamic `{masteredCount}/{totalCount}`. | Note: revision shows 12 sub-lesson cards (R1.9 hidden) but the cleared count treats R1 as one topic — a scope nuance, not a bug. Confirm intended scope. |

Maple validation (`lib/math/validation.ts` + `plainInput.ts`): **robust** — normalization + mathjs numeric-sampling equivalence (≥6 agreeing samples), structured vector/matrix incl. Maple `<<1,3>|<1,2>>`, complex/interval/inequality equivalence, targeted misconception feedback, unlimited retries. Meets the brief.

## 5. Content inventory (ground truth — `NOTES_recon_data.json`)

**146 sub-lessons:** Revision **13**, Algebra **45** (A1–A5), Calculus **88** (C1–C10).
- Every sub-lesson HAS: ≥1 lesson block (6-section body, tested ≥120 words), ≥1 worked example, 3–40 questions (mostly Maple free-form, 3-hint ladder, tested), and a registered `widgetKey`.
- **Revision (R1.1–R1.13): the gold standard.** Each has `eli5Markdown` + a dedicated `revision-*-simulator`. Zero gaps. (R1.9 hidden in dashboard.)

### Gap 1 — ELI5 missing on ALL 133 Algebra/Calculus sub-lessons
- **Data:** `eli5Markdown` present on 0 / 133 Algebra+Calculus lesson blocks (vs. 13/13 revision).
- **Wiring:** `BigIdeaStep` (course-learning-workspace.tsx:285) hard-gates the toggle with `activeTopic.strand === "revision"`. Even with data, Algebra/Calculus would not show the button.
- **Fix:** (a) relax the strand gate; (b) author `eli5Markdown` for 133 sub-lessons.

### Gap 2 — Simulators are recycled, not per-sub-lesson bespoke (the big one)
Every sub-lesson renders *a* widget, but a few generic widgets are reused across dozens, and many are **topically mismatched**:

| widget | # sub-lessons | examples of misuse |
|---|---|---|
| `function-inequality-refresher` | **46** | C6.5 inverse-trig, C8.5 FTC, C9.3 exp — all show a generic "functions/inequalities" panel |
| `line-plane-explorer` | **26** | C8.4 integral properties, C8.7 indefinite integrals, C4.4 implicit diff |
| `maple-sandbox` | 24 | the `*.Maple notes` / `*.P Problems` sections (defensible) |
| `secant-tangent` | 15 | C8.6/C8.7 integration, C9.P |
| `complex-roots-loci` | 10 | all of A3 (on-topic, but one widget for 10 distinct ideas) |
| `limit-explorer` | 12, `proof-step-fill` 12, `active-recall` 13, `integration-technique` 7, `mvt-optimization` 6, `curve-sketching` 5, `matrix-inverse-determinant` 5, `parameter-gaussian-trainer` 5, `log-exp` 4, `hyperbolic` 3, `continuity-ivt` 3, `scalar-triple-volume` 2 | — |

**Architectural tension to resolve with the user:** the implemented design is a *shared library of ~20 bespoke widgets reused across sub-lessons*, and the project's **own tests endorse this** (`widgetRegistry.test.tsx` only checks each key is registered + a subset is bespoke-kind; `audit_widget_fallbacks.mjs` same). The brief instead demands **one unique simulator per sub-lesson** (≈107 concept sub-lessons, excluding the 26 Maple/Problems sections → 100+ new bespoke components). These cannot both be true; this is the central scope decision.

## 6. Other observations
- Workspace renders only `lessons[0]` (Big Idea) and `examples[0]`; sub-lessons with multiple lesson blocks don't surface blocks[1+]. Likely by design (first block = canonical concept) but worth confirming no teaching content is silently dropped.
- Working tree has a large uncommitted diff + many untracked new files (whole new widget library, settings page, persistence layer, tests). **Preserve it** — do not reset/clean. No commits unless asked.
- `.verify-r1-*` dirs are Playwright screenshot drives from prior verification of revision lessons — useful pattern to reuse for QA.

## 7. Prioritized plan (proposed)
1. **Phase 1 — Bug B gating** (small, clearly needed, matches brief). Verify A & C by click-through.
2. **ELI5 everywhere**: relax the strand gate + author `eli5Markdown` for 133 sub-lessons (fan-out workflow).
3. **Simulator de-genericization** — *pending scope decision*:
   - **B (recommended):** keep the shared-library model; reassign every topically-mismatched widget to a correct one; add the few missing concept widgets so no sub-lesson shows an off-topic panel; this is correct + shippable + matches the app's own tests.
   - **A (literal brief):** build 100+ unique bespoke simulators (multi-session effort).
4. **Phase 4 QA**: typecheck + lint + build + per-lesson click-through, zero console errors.
