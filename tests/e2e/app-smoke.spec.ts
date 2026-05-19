import { expect, test } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

async function scrollUntilVisible(page: Page, locator: Locator) {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    try {
      const firstMatch = locator.first();
      if ((await locator.count()) > 0 && (await firstMatch.isVisible())) {
        await firstMatch.scrollIntoViewIfNeeded();
        if (await firstMatch.isVisible()) {
          return;
        }
      }
    } catch {
      // The page can re-render while lazy chapter panels mount; retry with a fresh locator.
    }

    await page.evaluate(() => {
      const nextY = window.scrollY + Math.floor(window.innerHeight * 0.85);
      window.scrollTo(0, nextY);
      window.dispatchEvent(new Event("scroll"));
    });
    await page.waitForTimeout(300);
  }
}

test("mobile shell has no horizontal overflow and exposes learning workflow", async ({
  page
}) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Study Quest" })).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "MATH1A skill tree" })
  ).toBeVisible();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1
  );
  expect(hasHorizontalOverflow).toBe(false);

  await page.getByRole("tab", { name: "Worked Examples" }).click();
  await expect(page.locator("[role='tabpanel'] article").first()).toBeVisible();
  await expect(page.locator("[role='tabpanel'] ol li").first()).toBeVisible();

  await page.getByRole("tab", { name: "Practice" }).click();
  await expect(page.getByText("Mixed exam-style practice")).toBeVisible();

  await page.getByLabel("Search course content").fill("matrix");
  await page.getByRole("button", { name: "Theorems" }).click();
  await expect(
    page.getByRole("button", { name: /exam-ready.*matrix/i }).first()
  ).toBeVisible();
});

test("widget, boss fight, and local backup flows are reachable", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Study Quest" })).toBeVisible();
  await page.getByLabel("Search course content").fill("C4");
  await expect(page.getByLabel("Search course content")).toHaveValue("C4");
  await page
    .getByRole("button", { name: /topic.*C4.*Differentiable Functions/i })
    .click();
  await page.getByRole("tab", { name: "Widget" }).click();
  await expect(page.getByText("Widget challenges")).toBeVisible();
  await expect(page.getByText(/Mini-challenge/).first()).toBeVisible();

  await page.getByRole("button", { name: "Export JSON" }).click();
  await expect(page.getByLabel("Progress backup JSON")).toHaveValue(
    /"schemaVersion": 1/
  );

  await page.getByLabel("Progress backup JSON").fill("{ bad json");
  await page.getByRole("button", { name: "Import text" }).click();
  await expect(page.getByText(/Could not import this backup/)).toBeVisible();

  const bossHeading = page.getByRole("heading", { name: "Boss Fights" });
  await scrollUntilVisible(page, bossHeading);
  await expect(bossHeading).toBeVisible();
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await expect(
    page.getByText("No hints or solutions during boss fights.")
  ).toBeVisible();
  await page.getByRole("button", { name: "Submit boss fight" }).click();
  await expect(page.getByText(/10 questions unanswered/)).toBeVisible();
  await page.getByRole("button", { name: "Submit boss fight" }).click();
  await expect(page.getByText(/Score 0% - retry anytime/)).toBeVisible();
});

test("interactive lab widgets load through the bespoke registry", async ({ page }) => {
  await page.goto("/");

  const labHeading = page.getByRole("heading", { name: "Interactive Lab" });
  await scrollUntilVisible(page, labHeading);
  await expect(labHeading).toBeVisible();

  const widgetTabs = page.getByRole("tablist", { name: "Interactive widgets" });
  for (const widgetName of ["Lines/planes", "Triple product", "Hyperbolic"]) {
    await widgetTabs.getByRole("tab", { name: widgetName, exact: true }).click();
    await expect(page.getByText("Mini-challenge").first()).toBeVisible();
  }
});
