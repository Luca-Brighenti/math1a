/**
 * Shared overlay factory for the MATH1A content authoring overlays.
 *
 * Every chapter overlay file (a1..a5, c1..c10, r1) emits leaf overlays with an
 * identical shape; only the `reviewStatus` stamp differs per chapter. This
 * module owns that shape so the destructure logic is defined exactly once.
 */

/**
 * Input accepted by the per-chapter `overlay()` helper.
 *
 * @typedef {Object} OverlayInput
 * @property {string} conclusionMarkdown  Worked-example conclusion line.
 * @property {string} lessonBodyLatex     Display-LaTeX anchor for the leaf.
 * @property {string} lessonBodyMarkdown  Conversational lesson body (intuition beats).
 * @property {string} lessonTitle         Leaf title.
 * @property {string} promptMarkdown      Worked-example prompt.
 * @property {string[]} stepsMarkdown     Ordered worked-example steps.
 * @property {string} [visualDirective]   Interactive graph-widget instructions.
 * @property {string} workedExampleTitle  Worked-example title.
 */

/**
 * Worked example nested inside an authored overlay.
 *
 * @typedef {Object} OverlayWorkedExample
 * @property {string} conclusionMarkdown
 * @property {string} promptMarkdown
 * @property {string[]} stepsMarkdown
 * @property {string} title
 */

/**
 * Overlay record consumed by `generate_full_course_catalog.mjs`.
 *
 * @typedef {Object} AuthoredOverlay
 * @property {string} lessonBodyLatex
 * @property {string} lessonBodyMarkdown
 * @property {string} lessonTitle
 * @property {string} reviewStatus
 * @property {string|undefined} visualDirective
 * @property {OverlayWorkedExample} workedExample
 */

/**
 * Build a chapter-scoped `overlay()` helper.
 *
 * @param {string} reviewStatus  Review stamp recorded on every overlay the chapter emits.
 * @returns {(input: OverlayInput) => AuthoredOverlay}
 */
export function makeOverlay(reviewStatus) {
  /**
   * @param {OverlayInput} input
   * @returns {AuthoredOverlay}
   */
  return function overlay({
    conclusionMarkdown,
    lessonBodyLatex,
    lessonBodyMarkdown,
    lessonTitle,
    priorKnowledgeMarkdown,
    promptMarkdown,
    stepsMarkdown,
    visualDirective,
    workedExampleTitle
  }) {
    return {
      lessonBodyLatex,
      lessonBodyMarkdown,
      lessonTitle,
      priorKnowledgeMarkdown,
      reviewStatus,
      visualDirective,
      workedExample: {
        conclusionMarkdown,
        promptMarkdown,
        stepsMarkdown,
        title: workedExampleTitle
      }
    };
  };
}
