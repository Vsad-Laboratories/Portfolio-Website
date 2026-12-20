import { expect, test, type Page } from "@playwright/test";

/**
 * Skip the one-time classified boot sequence so tests land on the page.
 */
function dossierButton(page: Page, name: string) {
  return page.locator("#work article button").filter({ hasText: name }).first();
}

async function open(page: Page, path = "/") {
  const response = await page.goto(path);
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  return response;
}

async function skipBoot(page: Page) {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("vsad-booted", "1");
    } catch {
      /* ignore */
    }
  });
}

/**
 * Most interaction tests run under reduced motion: native scrolling and no
 * WebGL keeps them deterministic. Dedicated tests below opt back into motion.
 */
test.beforeEach(async ({ page }) => {
  await skipBoot(page);
});

test.describe("reduced motion baseline", () => {
  test.use({ reducedMotion: "reduce" });

  test("home renders the core sections and metadata", async ({ page }) => {
    const response = await open(page);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/VsadLabs/);
    await expect(page.locator("h1")).toContainText("We build");
    await expect(page.locator("h1")).toContainText("the hardest");
    for (const id of ["top", "lab", "work", "capabilities", "method", "ask"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    await expect(page.locator("footer")).toContainText("Build in silence.");
    // No WebGL under reduced motion; hero shows the captured poster and the lab the 2D map.
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator('#lab svg[role="img"]')).toHaveCount(1);
    const poster = page.locator('img[src="/images/vortex-poster.jpg"]');
    await expect(poster).toHaveCSS("opacity", "1");
    const naturalWidth = await poster.evaluate((img: HTMLImageElement) => img.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(400);
  });

  test("principles ticker is static and its pause control is removed", async ({ page }) => {
    await open(page);
    const track = page.locator(".marquee-track");
    await expect(track).toHaveCSS("animation-name", "none");
    await expect(page.getByRole("button", { name: /ticker/i })).toBeHidden();
  });

  test("command palette opens with Ctrl+K, filters, and jumps to a section", async ({ page }) => {
    await open(page);
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByPlaceholder(/Jump to a section/)).toBeFocused();

    await page.keyboard.type("method");
    const items = page.locator("[cmdk-item]");
    await expect(items).toHaveCount(1);
    await expect(items.first()).toContainText("Method");

    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect
      .poll(() => page.evaluate(() => Math.round(document.querySelector("#method")!.getBoundingClientRect().top)))
      .toBeGreaterThan(60);
    await expect
      .poll(() => page.evaluate(() => Math.round(document.querySelector("#method")!.getBoundingClientRect().top)))
      .toBeLessThan(140);
  });

  test("command palette shows an empty state and closes with Escape", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: /open command palette/i }).first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.type("zzzz-no-match");
    await expect(page.getByText("Nothing matches that query.")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // "/" opens it too, outside inputs.
    await page.locator("body").click({ position: { x: 600, y: 500 } });
    await page.keyboard.press("/");
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("featured card opens a dossier with schematic and Escape closes it", async ({ page }) => {
    await open(page);
    await dossierButton(page, "Sloter").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("h2")).toHaveText(/sloter/i);
    await expect(dialog.locator(".schematic")).toHaveCount(1);
    await expect(dialog).toContainText("Highlights");
    await expect(dialog).toContainText("Stack");

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("archive filters, searches, resets, and paginates", async ({ page }) => {
    await open(page);
    const archive = page.locator("#archive");
    const status = archive.locator('[aria-live="polite"]');
    const group = page.locator('[role="group"][aria-label="Filter builds by domain"]');

    await expect(status).toContainText(/showing 12 of 38/i);

    await group.getByRole("button", { name: /^AI/i }).click();
    await expect(status).toHaveText(/showing \d+ of \d+ builds? · filtered/i);
    await expect(status).not.toContainText(/of 38/);

    await page.locator("#archive-search").fill("zzzz-no-match");
    await expect(page.getByText("No matches")).toBeVisible();
    await page.getByRole("button", { name: "Reset filters" }).first().click();
    await expect(status).toContainText(/showing 12 of 38/i);

    await page.locator("#archive-search").fill("rust");
    await expect(status).toContainText(/filtered/i);
    await expect(status).not.toContainText(/of 38/);
    await archive.locator('button[data-cursor="OPEN"]').first().click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("dialog").getByRole("button", { name: "Close dossier" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await page.locator("#archive-search").fill("");
    await page.getByRole("button", { name: /Show 12 more/i }).click();
    await expect(status).toContainText(/showing 24 of 38/i);
  });

  test("capabilities accordion is single-open and toggles inert state", async ({ page }) => {
    await open(page);
    const metal = page.locator("#cap-trigger-metal");
    const systems = page.locator("#cap-trigger-systems");

    await expect(metal).toHaveAttribute("aria-expanded", "true");
    await systems.click();
    await expect(systems).toHaveAttribute("aria-expanded", "true");
    await expect(metal).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#cap-panel-systems")).not.toHaveAttribute("inert", /.*/);
    await expect(page.locator("#cap-panel-metal")).toHaveAttribute("inert", /.*/);
    await systems.click();
    await expect(systems).toHaveAttribute("aria-expanded", "false");
  });

  test("letter dialog opens from The Ask and closes cleanly", async ({ page }) => {
    await open(page);
    await page.getByRole("button", { name: "Read the full letter" }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("h2")).toContainText("A Letter to Elon");
    await page.getByRole("dialog").getByRole("button", { name: "Close letter" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("division field updates on click and keyboard focus", async ({ page }) => {
    await open(page);
    const buttons = page.locator('[aria-label="VSAD divisions"] button');
    await buttons.filter({ hasText: "Aerospace" }).click();
    await expect(buttons.filter({ hasText: "Aerospace" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#lab").getByRole("heading", { level: 4 })).toHaveText(/Aerospace/i);
    await buttons.filter({ hasText: "Propulsion" }).focus();
    await expect(page.locator('#lab svg[role="img"]')).toHaveAttribute("aria-label", /Highlighted: Propulsion/);
  });

  test("404 page is styled and routes home", async ({ page }) => {
    const response = await page.goto("/definitely-not-a-real-route");
    expect(response?.status()).toBe(404);
    await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
    await expect(page.locator("h1")).toContainText(/isn.t in the lab/i);
    await page.getByRole("link", { name: /Return to base/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("h1")).toContainText("We build");
  });
});

test.describe("motion enabled", () => {
  test.use({ reducedMotion: "no-preference" });

  test("copy email writes to the clipboard and shows a toast", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await open(page);
    const copy = page.getByRole("button", { name: /Copy email/i });
    await copy.click();
    await expect(page.getByRole("button", { name: /Copied/i })).toBeVisible();
    await expect(page.locator("[data-sonner-toast]")).toContainText("Email copied");
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe("vsad.pvt@gmail.com");
  });

  test("principles ticker pauses and resumes", async ({ page }) => {
    test.setTimeout(90_000);
    await open(page);
    const track = page.locator(".marquee-track");
    const toggle = page.getByRole("button", { name: /ticker/i });
    // Center the ticker block, then keep the pointer away from the marquee so
    // :hover never masks the explicit pause state.
    await toggle.evaluate((el) => el.scrollIntoView({ block: "center" }));
    await expect(page.locator(".marquee-wrap")).toBeInViewport();
    await page.mouse.move(640, 690);
    await expect(track).toHaveAttribute("data-paused", "false");
    await expect(track).toHaveCSS("animation-play-state", "running");

    await toggle.click();
    await page.mouse.move(640, 690);
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(track).toHaveAttribute("data-paused", "true");
    await expect(track).toHaveCSS("animation-play-state", "paused");

    await toggle.click();
    await page.mouse.move(640, 690);
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(track).toHaveAttribute("data-paused", "false");
    await expect(track).toHaveCSS("animation-play-state", "running");
  });

  test("live WebGL stages mount and the command palette jumps with Lenis", async ({ page }) => {
    test.setTimeout(90_000);
    await open(page);
    await expect.poll(() => page.locator("canvas").count(), { timeout: 30_000 }).toBe(2);
    await expect(page.getByText(/Live WebGL/i)).toHaveCount(2);

    await page.keyboard.press("Control+k");
    await page.keyboard.type("work");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect
      .poll(() => page.evaluate(() => Math.round(document.querySelector("#work")!.getBoundingClientRect().top)), {
        timeout: 20_000,
      })
      .toBeGreaterThan(60);
    await expect
      .poll(() => page.evaluate(() => Math.round(document.querySelector("#work")!.getBoundingClientRect().top)), {
        timeout: 20_000,
      })
      .toBeLessThan(140);
    await expect(page.locator('nav[aria-label="Primary"] a[aria-current="location"]')).toContainText(/work/i);
  });
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  test("mobile navigation sheet, fallback poster, and dossier fit the viewport", async ({ page }) => {
    await open(page);
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator('img[src="/images/vortex-poster.jpg"]')).toHaveCSS("opacity", "1");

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
