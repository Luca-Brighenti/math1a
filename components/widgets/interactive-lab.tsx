"use client";

import * as React from "react";
import {
  CourseWidgetRenderer,
  COURSE_WIDGET_DEFINITIONS,
  INTERACTIVE_LAB_WIDGET_KEYS,
  type CourseWidgetKey
} from "./course-widget-registry";

export function InteractiveLab() {
  const [activeKey, setActiveKey] = React.useState<CourseWidgetKey>("complex");
  const activeWidget = COURSE_WIDGET_DEFINITIONS[activeKey];

  return (
    <section aria-labelledby="interactive-lab-title" className="space-y-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-normal text-primary">
            Stage 3
          </p>
          <h2 id="interactive-lab-title" className="text-2xl font-semibold">
            Interactive Lab
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {activeWidget.strand} - immediate visual feedback - keyboard friendly controls
        </p>
      </div>

      <div
        aria-label="Interactive widgets"
        className="flex gap-2 overflow-x-auto rounded-lg border border-border bg-white/82 p-3 shadow-sm"
        role="tablist"
      >
        {INTERACTIVE_LAB_WIDGET_KEYS.map((widgetKey) => {
          const widget = COURSE_WIDGET_DEFINITIONS[widgetKey];

          return (
            <button
              aria-selected={widget.key === activeKey}
              className="min-h-11 shrink-0 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-selected:border-primary aria-selected:bg-primary aria-selected:text-primary-foreground"
              key={widget.key}
              onClick={() => setActiveKey(widget.key)}
              role="tab"
              type="button"
            >
              {widget.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel">
        <CourseWidgetRenderer widgetKey={activeKey} />
      </div>
    </section>
  );
}
