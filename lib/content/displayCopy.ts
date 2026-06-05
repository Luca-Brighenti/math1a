import type { Topic } from "./types";

const STUDENT_TEXT_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bsource logistics\b/gi, "reference setup"],
  [/\bstudy logistics\b/gi, "study workflow"],
  [/\bback matter\b/gi, "reference material"],
  [/\bWorking target\b/g, "Today's Goal"],
  [/\bCore definition\b/g, "The Formula"],
  [/\bMastery dashboard\b/g, "Your Progress"],
  [/\bExam-ready leaves\b/gi, "exam-ready topics"],
  [/\blatex-with-guidance\b/gi, "guided maths"],
  [/\bTreat the leaf as\b/gi, "Treat this idea as"],
  [/\bthis leaf\b/gi, "this idea"],
  [/\beach leaf\b/gi, "each idea"],
  [/\bevery leaf\b/gi, "every idea"]
];

export function studentTopicTitle(topic: Pick<Topic, "title">) {
  return studentFacingText(topic.title);
}

export function studentTopicSummary(topic: Pick<Topic, "summary">) {
  return studentFacingText(topic.summary);
}

export function studentFacingText(text: string) {
  return STUDENT_TEXT_REPLACEMENTS.reduce(
    (cleanText, [pattern, replacement]) => cleanText.replace(pattern, replacement),
    text
  );
}

// R1.9 (Integration by Substitution) is hidden because the same material is
// covered in the calculus track. To avoid leaving a visible gap in the
// revision numbering, the lessons that originally sat at R1.10–R1.13 are
// *displayed* with codes one lower (R1.9–R1.12). The underlying lesson
// records keep their original codes so the catalog, bundles, and tests stay
// intact — this helper only changes what the student sees.
const REVISION_CODE_DISPLAY_MAP: Record<string, string> = {
  "R1.10": "R1.9",
  "R1.11": "R1.10",
  "R1.12": "R1.11",
  "R1.13": "R1.12"
};

export function displayRevisionCode(code: string): string {
  return REVISION_CODE_DISPLAY_MAP[code] ?? code;
}
