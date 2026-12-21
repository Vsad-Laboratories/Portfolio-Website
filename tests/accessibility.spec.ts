import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoViolations(page: import("@playwright/test").Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const summary = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    nodes: v.nodes.length,
    targets: v.nodes.slice(0, 4).map((n) => n.target.join(" ")),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

test.use({ reducedMotion: "reduce" });

test("home has no WCAG A/AA violations", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  await page.waitForTimeout(300);
  await expectNoViolations(page);
});

test("404 page has no WCAG A/AA violations", async ({ page }) => {
  await page.goto("/404.html");
  await expectNoViolations(page);
});

test("open dossier dialog has no WCAG A/AA violations", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  await page.locator("#work .work-row").filter({ hasText: "Sloter" }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.waitForTimeout(300);
  await expectNoViolations(page);
});

test("open archive has no WCAG A/AA violations", async ({ page }) => {
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  await page.locator('button[aria-controls="archive"]').click();
  await expect(page.locator("#archive")).not.toHaveAttribute("aria-hidden", "true");
  await page.waitForTimeout(500);
  await expectNoViolations(page);
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  test("mobile home has no WCAG A/AA violations", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
    await page.waitForTimeout(300);
    await expectNoViolations(page);
  });
});
