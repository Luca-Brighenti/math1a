import { expect, test, type Page } from "@playwright/test";

const C4_TOPIC_ID = "00000002-0000-4000-8000-000000000009";
const TEST_PROGRESS_ID = "00000000-0000-4000-8000-000000000001";
// The original R1.9 (Integration by Substitution) is hidden from the revision
// dashboard because the same material is covered in the calculus track. The
// remaining post-R1.9 lessons are *displayed* with codes shifted down by one
// (so the original R1.10 displays as R1.9, original R1.11 as R1.10, etc.) via
// the displayRevisionCode helper. The first element below is the displayed
// dashboard code; the second is the simulator title currently rendered.
const REVISION_WIDGET_TITLES = [
  ["R1.1", "R1.1 Inequality Simulator"],
  ["R1.2", "R1.2 Trigonometry Simulator"],
  ["R1.3", "R1.3 Function Domain and Composition Simulator"],
  ["R1.4", "R1.4 Rational Limit Simulator"],
  ["R1.5", "R1.5 Differentiation Rule Simulator"],
  ["R1.6", "R1.6 Tangent and Normal Simulator"],
  ["R1.7", "R1.7 Stationary Point Classifier"],
  ["R1.8", "R1.8 Antiderivative Constant Simulator"],
  ["R1.9", "R1.9 Area and Volume Simulator"],
  ["R1.10", "R1.10 Logarithm Inverse Simulator"],
  ["R1.11", "R1.11 Remainder Theorem Simulator"],
  ["R1.12", "R1.12 Binomial Theorem Simulator"]
] as const;

test("home shows the tabbed course browser and runs a lesson end to end", async ({
  page
}) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Study Quest" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Course Map" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Revision" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Algebra" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Calculus" })).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1
  );
  expect(hasHorizontalOverflow).toBe(false);

  // A1 is a root algebra sector, unlocked on a fresh profile.
  await page.getByRole("tab", { name: "Algebra" }).click();
  await page.getByRole("button", { name: /^Open A1 sector:/ }).click();

  // Tier 2: the Topic Sub-Map Hub.
  await expect(page.getByRole("heading", { name: /Sector A1/ })).toBeVisible();
  await page.getByRole("button", { name: "Infiltrate sub-sector A1.1" }).click();

  // Tier 3: the focused 4-node micro-lesson workspace.
  await expect(page.getByText("Step 1 of 4 — The Big Idea")).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("Step 2 of 4 — The Visual Sandbox")).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("Step 3 of 4 — Interactive Walkthrough")).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("Step 4 of 4 — Quick Check")).toBeVisible();
  await expect(page.getByText("XP available on this question")).toBeVisible();

  await page.getByRole("button", { name: "Finish Steps" }).click();
  await expect(page.getByRole("dialog", { name: /Quest Complete/i })).toBeVisible();
  await page.getByRole("button", { name: "Continue", exact: true }).click();

  // Continue lands back on the sub-hub, not the primary dashboard.
  await expect(page.getByRole("heading", { name: /Sector A1/ })).toBeVisible();
  await page.getByRole("button", { name: "All sectors" }).click();
  await expect(page.getByRole("heading", { name: "Course Map" })).toBeVisible();
});

test("settings exposes the local backup flow and boss fights are absent", async ({
  page
}) => {
  await page.goto("/");

  await page.getByLabel("Settings").click();
  await expect(page).toHaveURL(/\/settings$/);
  await page.getByRole("button", { name: "Export JSON" }).click();
  await expect(page.getByLabel("Progress backup JSON")).toHaveValue(
    /"schemaVersion": 1/
  );

  await page.getByLabel("Progress backup JSON").fill("{ bad json");
  await page.getByRole("button", { name: "Import text" }).click();
  await expect(page.getByText(/Could not import this backup/)).toBeVisible();

  await page.getByRole("link", { name: "Back to quests" }).click();
  await expect(page).toHaveURL("/");
  // The standalone boss-fight surface was retired; the home is the course browser.
  await expect(page.getByRole("heading", { name: "Boss Fights" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Course Map" })).toBeVisible();
});

test("every revision lesson opens its custom visual sandbox", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Course Map" })).toBeVisible();

  for (const [code, widgetTitle] of REVISION_WIDGET_TITLES) {
    await page
      .getByRole("button", { name: new RegExp(`^Open revision lesson ${code}:`) })
      .click();
    await expect(page.getByRole("region", { name: "The Big Idea" })).toBeVisible();

    await expect(
      page.getByRole("button", { name: "Explain it like I'm 5" })
    ).toBeVisible();
    if (code === "R1.1") {
      await page.getByRole("button", { name: "Explain it like I'm 5" }).click();
      await expect(page.getByText(/long hallway/i)).toBeVisible();
      await page.getByRole("button", { name: "Explain it like I'm 5" }).click();
      await expect(page.getByText(/long hallway/i)).toHaveCount(0);
    }

    await page.getByRole("button", { name: "Next", exact: true }).click();
    await expect(page.getByRole("region", { name: "Visual Sandbox" })).toBeVisible();
    await expect(page.getByRole("heading", { name: widgetTitle })).toBeVisible();

    await page.getByRole("button", { name: "All revision" }).click();
    await expect(page.getByRole("heading", { name: "Course Map" })).toBeVisible();
  }
});

test("an unlocked C4 lesson embeds the secant-to-tangent derivative widget", async ({
  page
}) => {
  await page.goto("/");
  await importUnlockedC4Backup(page);

  await page.getByRole("tab", { name: "Calculus" }).click();
  await page.getByRole("button", { name: /^Open C4 sector:/ }).click();
  await expect(page.getByRole("heading", { name: /Sector C4/ })).toBeVisible();
  await page.getByRole("button", { name: "Infiltrate sub-sector C4.1" }).click();

  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByText("Step 2 of 4 — The Visual Sandbox")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Secant to Tangent Explorer" })
  ).toBeVisible();

  await page.getByRole("slider", { name: "h value" }).evaluate((element) => {
    const input = element as HTMLInputElement;
    const valueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype,
      "value"
    )?.set;
    valueSetter?.call(input, "0.05");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });

  await expect(page.getByTestId("difference-quotient-value")).toHaveText("2.050");
});

async function importUnlockedC4Backup(page: Page) {
  await page.getByLabel("Settings").click();
  await expect(page).toHaveURL(/\/settings$/);
  await page.getByLabel("Progress backup JSON").fill(makeUnlockedC4Backup());
  await page.getByRole("button", { name: "Import text" }).click();
  await expect(page.getByText("Progress backup imported.")).toBeVisible();
  await page.getByRole("link", { name: "Back to quests" }).click();
  await expect(page).toHaveURL("/");
}

function makeUnlockedC4Backup() {
  const now = "2026-05-21T00:00:00.000Z";

  return JSON.stringify(
    {
      schemaVersion: 1,
      exportedAt: now,
      activeProfileId: "e2e-c4",
      progress: {
        id: TEST_PROGRESS_ID,
        createdAt: now,
        updatedAt: now,
        totalXp: 0,
        level: 0,
        currentStreakDays: 0,
        masteredTopicIds: [],
        unlockedTopicIds: [C4_TOPIC_ID],
        completedQuestionIds: [],
        topicProgress: {}
      },
      attempts: [],
      srsCards: [],
      xpEvents: [],
      bossFightAttempts: []
    },
    null,
    2
  );
}
