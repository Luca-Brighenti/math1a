import { describe, expect, it } from "vitest";
import {
  COURSE_WIDGET_DEFINITIONS,
  INTERACTIVE_LAB_WIDGET_KEYS,
  REQUIRED_BESPOKE_WIDGET_KEYS
} from "@/components/widgets";
import { fullCourseSearchIndex } from "@/lib/content/fullCourseIndex";

describe("course widget registry", () => {
  it("registers every content widget key", () => {
    const contentWidgetKeys = new Set(
      fullCourseSearchIndex.map((entry) => entry.widgetKey)
    );

    for (const widgetKey of contentWidgetKeys) {
      expect(COURSE_WIDGET_DEFINITIONS).toHaveProperty(widgetKey);
    }
  });

  it("maps required exam widgets to bespoke implementations", () => {
    for (const widgetKey of REQUIRED_BESPOKE_WIDGET_KEYS) {
      const definition = COURSE_WIDGET_DEFINITIONS[widgetKey];
      expect(definition.kind === "bespoke" || definition.kind === "revision-gauntlet").toBe(
        true
      );
    }
  });

  it("keeps the interactive lab navigation registered", () => {
    for (const widgetKey of INTERACTIVE_LAB_WIDGET_KEYS) {
      expect(COURSE_WIDGET_DEFINITIONS).toHaveProperty(widgetKey);
    }
  });
});
