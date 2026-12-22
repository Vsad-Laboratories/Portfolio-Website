import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectNoViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const summary = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    nodes: violation.nodes.length,
    targets: violation.nodes.slice(0, 4).map((node) => node.target.join(" ")),
  }));
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
}

async function openHome(page: Page) {
  await page.route("https://api.github.com/**", (route) => route.abort());
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
}

test.use({ reducedMotion: "reduce" });

test("home has no WCAG A/AA violations", async ({ page }) => {
  await openHome(page);
  await page.waitForTimeout(300);
  await expectNoViolations(page);
});

test("404 page has no WCAG A/AA violations", async ({ page }) => {
  await page.goto("/404.html");
  await expectNoViolations(page);
});

test("open dossier dialog has no WCAG A/AA violations", async ({ page }) => {
  await openHome(page);
  await page.getByRole("button", { name: "Open dossier for Sloter" }).first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.waitForTimeout(300);
  await expectNoViolations(page);
});

test("expanded bio panel has no WCAG A/AA violations", async ({ page }) => {
  await openHome(page);
  await page
    .locator("#who-am-i")
    .getByRole("button", { name: /Read full bio/i })
    .click();
  await expect(page.locator("#bio-panel")).toContainText("Selected builds");
  await page.waitForTimeout(300);
  await expectNoViolations(page);
});

test("open archive has no WCAG A/AA violations", async ({ page }) => {
  await openHome(page);
  await page.locator("#work .archive-trigger button").click();
  await expect(page.locator("#archive")).toBeVisible();
  await page.waitForTimeout(500);
  await expectNoViolations(page);
});

test("mobile menu has no WCAG A/AA violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openHome(page);
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-nav")).toBeVisible();
  await page.waitForTimeout(350);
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
    await openHome(page);
    await page.waitForTimeout(300);
    await expectNoViolations(page);
  });
});
