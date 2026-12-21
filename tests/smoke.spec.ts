import { expect, test, type Page } from "@playwright/test";

function dossierButton(page: Page, name: string) {
  return page.locator("#work article button").filter({ hasText: name }).first();
}

async function open(page: Page, path = "/") {
  const response = await page.goto(path);
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  return response;
}

test.describe("reduced motion baseline", () => {
  test.use({ reducedMotion: "reduce" });

  test("home renders concise sections and calm metadata", async ({ page }) => {
    const response = await open(page);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/VsadLabs/);
    await expect(page.locator("h1")).toContainText("Hard systems");
    for (const id of ["top", "work", "signals", "approach", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    // Removed sections should stay gone
    for (const id of ["lab", "ask", "capabilities", "method"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }
    // No WebGL under reduced motion; poster fallback rendered
    await expect(page.locator("canvas")).toHaveCount(0);
  });

  test("featured card opens a dossier dialog and Escape closes it", async ({ page }) => {
    await open(page);
    await dossierButton(page, "Sloter").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("h2")).toHaveText(/sloter/i);
    await expect(dialog.locator(".schematic")).toHaveCount(1);
    await expect(dialog).toContainText("Highlights");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("archive expands, filters, searches, resets, and paginates", async ({ page }) => {
    await open(page);
    const toggle = page.locator('button[aria-controls="archive"]');
    await expect(toggle).toHaveText(/Full archive/i);
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveText(/Hide archive/i);

    const archive = page.locator("#archive");
    const status = archive.locator('[aria-live="polite"]');
    const group = page.locator('[role="group"][aria-label="Filter builds by domain"]');

    await expect(status).toContainText(/showing 12 of 38/i);
    await group.getByRole("button", { name: /^AI/i }).click();
    await expect(status).toHaveText(/showing \d+ of \d+ builds? · filtered/i);

    await page.locator("#archive-search").fill("zzzz-no-match");
    await expect(page.getByText("No matching builds found.")).toBeVisible();
    await page.getByRole("button", { name: "Reset filters" }).first().click();
    await expect(status).toContainText(/showing 12 of 38/i);

    await page.getByRole("button", { name: /Show 12 more/i }).click();
    await expect(status).toContainText(/showing 24 of 38/i);
  });

  test("signals section renders real GitHub metrics and charts", async ({ page }) => {
    await open(page);
    const signals = page.locator("#signals");
    await expect(signals).toContainText("Public repos");
    await expect(signals).toContainText("Repository cadence");
    await expect(signals).toContainText("Language mix");
    await expect(signals).toContainText("Catalog domains");
    await expect(signals).toContainText("Rust");
  });

  test("approach accordion is single-open and toggles inert state", async ({ page }) => {
    await open(page);
    const metal = page.locator("#cap-trigger-metal");
    const systems = page.locator("#cap-trigger-systems");

    await expect(systems).toHaveAttribute("aria-expanded", "true");
    await metal.click();
    await expect(metal).toHaveAttribute("aria-expanded", "true");
    await expect(systems).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#cap-panel-metal")).not.toHaveAttribute("inert", /.*/);
    await expect(page.locator("#cap-panel-systems")).toHaveAttribute("inert", /.*/);
  });

  test("404 page is styled and routes home", async ({ page }) => {
    const response = await page.goto("/definitely-not-a-real-route");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/lab/i);
    await page.getByRole("link", { name: /Return home/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("h1")).toContainText("Hard systems");
  });
});

test.describe("motion enabled", () => {
  test.use({ reducedMotion: "no-preference" });

  test("copy email writes to the clipboard and shows a toast", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await open(page);
    await page.getByRole("button", { name: /Copy email/i }).click();
    await expect(page.getByRole("button", { name: /Copied/i })).toBeVisible();
    await expect(page.locator("[data-sonner-toast]")).toContainText("Email copied");
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe("vsad.pvt@gmail.com");
  });

  test("live 3D instrument mounts and floating header navigates smoothly", async ({ page }) => {
    test.setTimeout(90_000);
    await open(page);
    await expect.poll(() => page.locator("canvas").count(), { timeout: 30_000 }).toBe(1);
    await page.locator('nav[aria-label="Primary"] a[href="#signals"]').click();
    await expect
      .poll(
        () => page.evaluate(() => Math.round(document.querySelector("#signals")!.getBoundingClientRect().top)),
        { timeout: 15_000 },
      )
      .toBeLessThan(150);
  });
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  test("mobile navigation sheet and dossier fit viewport with zero overflow", async ({ page }) => {
    await open(page);
    await expect(page.locator("canvas")).toHaveCount(0);

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-nav")).toBeVisible();
    await page.locator('#mobile-nav a[href="#work"]').click();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect
      .poll(() => page.evaluate(() => Math.round(document.querySelector("#work")!.getBoundingClientRect().top)))
      .toBeLessThan(180);

    await dossierButton(page, "Sloter").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390.5);

    await dialog.getByRole("button", { name: "Close dossier" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
});
