import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const registryPath = path.join(root, "components/widgets/course-widget-registry.tsx");
const indexPath = path.join(root, "lib/content/fullCourseIndex.ts");
const workspacePath = path.join(root, "components/game/course-learning-workspace.tsx");

const registrySource = fs.readFileSync(registryPath, "utf8");
const indexSource = fs.readFileSync(indexPath, "utf8");
const workspaceSource = fs.readFileSync(workspacePath, "utf8");

const requiredBespokeKeys = [
  "line-plane-explorer",
  "scalar-triple-volume",
  "point-plane-distance",
  "complex-roots-loci",
  "parameter-gaussian-trainer",
  "matrix-inverse-determinant",
  "function-inequality-refresher",
  "continuity-ivt",
  "mvt-optimization",
  "inverse-function",
  "curve-sketching",
  "integration-technique",
  "log-exp",
  "hyperbolic",
  "revision-gauntlet",
  "revision-inequality-simulator",
  "revision-trig-simulator",
  "revision-functions-simulator",
  "revision-rational-limit-simulator",
  "revision-differentiation-simulator",
  "revision-tangent-normal-simulator",
  "revision-stationary-points-simulator",
  "revision-integration-simulator",
  "revision-substitution-simulator",
  "revision-area-volume-simulator",
  "revision-logarithms-simulator",
  "revision-remainder-theorem-simulator",
  "revision-binomial-theorem-simulator"
];

const contentWidgetKeys = new Set(
  [...indexSource.matchAll(/widgetKey:\s*"([^"]+)"/g)].map((match) => match[1])
);

const failures = [];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function objectKeyPattern(widgetKey) {
  const escaped = escapeRegex(widgetKey);
  const canBeBareProperty = /^[A-Za-z_$][\w$]*$/.test(widgetKey);

  return canBeBareProperty ? `(?:"${escaped}"|${escaped})` : `"${escaped}"`;
}

for (const widgetKey of contentWidgetKeys) {
  if (
    !registrySource.includes(`"${widgetKey}"`) &&
    !registrySource.includes(`${widgetKey}:`)
  ) {
    failures.push(`Content widget key is not registered: ${widgetKey}`);
  }
}

for (const widgetKey of requiredBespokeKeys) {
  const definitionPattern = new RegExp(
    `${objectKeyPattern(widgetKey)}\\s*:\\s*\\{[\\s\\S]*?kind:\\s*"(bespoke|revision-gauntlet)"`,
    "m"
  );
  if (!definitionPattern.test(registrySource)) {
    failures.push(
      `Required exam widget is not mapped to a bespoke implementation: ${widgetKey}`
    );
  }
}

if (workspaceSource.includes("FullCourseTopicWidget")) {
  failures.push(
    "CourseLearningWorkspace still imports or renders FullCourseTopicWidget."
  );
}

if (failures.length > 0) {
  console.error("Widget fallback audit failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  `Widget fallback audit passed: ${contentWidgetKeys.size} content widget keys registered, ${requiredBespokeKeys.length} required exam widgets bespoke.`
);
