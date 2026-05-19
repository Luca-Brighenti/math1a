import { expect, test } from "@playwright/test";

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
  await expect(
    page.getByRole("button", { name: /exam-ready.*matrix/i }).first()
  ).toBeVisible();
});

test("widget, boss fight, and local backup flows are reachable", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("tab", { name: "Widget" }).click();
  await expect(page.getByText("Widget challenges")).toBeVisible();
  await expect(page.getByText(/Formal anchor/).first()).toBeVisible();

  await page.getByRole("button", { name: "Export" }).click();
  await expect(page.getByLabel("Progress backup JSON")).toHaveValue(
    /"schemaVersion": 1/
  );

  await page.getByLabel("Progress backup JSON").fill("{ bad json");
  await page.getByRole("button", { name: "Import" }).click();
  await expect(page.getByText(/Could not import this backup/)).toBeVisible();

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(page.getByRole("heading", { name: "Boss Fights" })).toBeVisible();
  await page.getByRole("button", { name: "Start", exact: true }).click();
  await expect(
    page.getByText("No hints or solutions during boss fights.")
  ).toBeVisible();
  await page.getByRole("button", { name: "Submit boss fight" }).click();
  await expect(page.getByText(/Score 0% - retry anytime/)).toBeVisible();
});
