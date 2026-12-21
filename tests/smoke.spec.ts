import { expect, test, type Page } from "@playwright/test";

function workRow(page: Page, name: string) {
  return page.locator("#work .work-row").filter({ hasText: name }).first();
}

async function open(page: Page, path = "/") {
  const response = await page.goto(path);
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  return response;
}

test.describe("reduced motion baseline", () => {
  test.use({ reducedMotion: "reduce" });

  test("home renders concise sections with a static pulsar poster", async ({ page }) => {
    const response = await open(page);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/VsadLabs/);
    await expect(page.locator("h1")).toContainText("Hard parts");
    for (const id of ["top", "work", "signals", "approach", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    // Removed sections should stay gone
    for (const id of ["lab", "ask", "capabilities", "method"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }
    // No WebGL under reduced motion; captured poster fallback rendered
    await expect(page.locator(".pulsar-canvas canvas")).toHaveCount(0);
    await expect
      .poll(() => page.locator(".pulsar-poster").evaluate((el) => getComputedStyle(el).opacity))
      .toBe("1");
    expect(
      await page.locator(".pulsar-poster").evaluate((el) => (el as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
  });

  test("featured row opens a dossier dialog and Escape closes it", async ({ page }) => {
    await open(page);
    await workRow(page, "Sloter").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("h2")).toHaveText(/sloter/i);
    await expect(dialog.locator(".project-visual")).toHaveCount(1);
    await expect(dialog).toContainText("Highlights");
    await expect(dialog).toContainText("Stack");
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

  test("signals section renders real GitHub metrics", async ({ page }) => {
    await open(page);
    const signals = page.locator("#signals");
    await expect(signals).toContainText("Public repositories");
    await expect(signals).toContainText("Stars earned");
    await expect(signals.locator(".stat")).toHaveCount(2);
    await expect(signals.getByRole("link", { name: /@Vsad-Laboratories/i })).toHaveAttribute(
      "href",
      "https://github.com/Vsad-Laboratories",
    );
  });

  test("approach renders capabilities and the four-step method", async ({ page }) => {
    await open(page);
    const approach = page.locator("#approach");
    await expect(approach).toContainText("Method over noise");
    await expect(approach.locator(".step")).toHaveCount(4);
    await expect(approach.locator(".capability")).toHaveCount(4);
    await expect(approach.locator("[aria-expanded]")).toHaveCount(0);
  });

  test("404 page is styled and routes home", async ({ page }) => {
    const response = await page.goto("/definitely-not-a-real-route");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/lab/i);
    await page.getByRole("link", { name: /Return home/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("h1")).toContainText("Hard parts");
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

  test("live 3D pulsar mounts, accepts drag, and header navigates smoothly", async ({ page }) => {
    test.setTimeout(90_000);
    await open(page);
    await expect
      .poll(() => page.locator(".pulsar-stage").getAttribute("data-live"), { timeout: 30_000 })
      .toBe("true");
    await expect.poll(() => page.locator(".pulsar-canvas canvas").count(), { timeout: 30_000 }).toBe(1);
    await expect(page.locator('.pulsar-stage[role="img"]')).toHaveAttribute(
      "aria-label",
      /Interactive pulsar/i,
    );

    const box = await page.locator(".pulsar-stage").boundingBox();
    expect(box).not.toBeNull();
    const cx = box!.x + box!.width / 2;
    const cy = box!.y + box!.height / 2;
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx + 70, cy - 24, { steps: 6 });
    await expect(page.locator(".pulsar-stage")).toHaveAttribute("data-dragging", "true");
    await page.mouse.up();
    await expect(page.locator(".pulsar-stage")).toHaveAttribute("data-dragging", "false");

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
    await expect(page.locator(".pulsar-canvas canvas")).toHaveCount(0);

    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator("#mobile-nav")).toBeVisible();
    await page.locator('#mobile-nav a[href="#work"]').click();
    await expect(page.locator("#mobile-nav")).toBeHidden();
    await expect
      .poll(() => page.evaluate(() => Math.round(document.querySelector("#work")!.getBoundingClientRect().top)))
      .toBeLessThan(180);

    await workRow(page, "Sloter").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(450);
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
