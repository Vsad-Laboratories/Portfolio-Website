import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, path = "/") {
  const response = await page.goto(path);
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  return response;
}

function caseTrigger(page: Page, name: string) {
  return page.getByRole("button", { name: `Read case study: ${name}` }).first();
}

async function expectNoHorizontalOverflow(page: Page) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth);
}

test.describe("reduced motion baseline", () => {
  test.use({ reducedMotion: "reduce" });

  test("home renders the new section order and a restrained editorial hero", async ({
    page,
  }) => {
    const response = await open(page);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle("VsadLabs — Hard parts, built right.");
    await expect(page.locator("h1")).toContainText("Hard parts");
    await expect(page.locator("h1")).toContainText("built right");

    for (const id of ["top", "work", "about", "approach", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    for (const id of ["who-am-i", "contribution", "archive", "signals", "lab", "ask"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }

    const nav = page.locator('nav[aria-label="Primary"]');
    await expect(nav.locator("a")).toHaveText(["Work", "About", "Approach", "Contact"]);
    // Verify each nav link has a valid href pointing to a section ID
    const links = await nav.locator("a").all();
    for (const link of links) {
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^#(work|about|approach|contact)$/);
    }

    const hero = page.locator("#top");
    await expect(hero.locator(".kicker")).toContainText("VsadLabs");
    await expect(hero.locator(".hero-index-link")).toHaveCount(4);
    await expect(hero.locator(".hero-index")).toContainText("Sloter");
    await expect(hero.locator(".hero-index")).toContainText("VAM");
    await expect(hero.locator(".hero-index")).toContainText("PII Redaction Suite");
    await expect(hero.locator(".hero-index")).toContainText("Neurin");
    await expect(hero.locator(".hero-status")).toContainText("Sloter");
    await expect(hero.locator(".hero-fact")).toHaveCount(3);
    await expect(hero.getByRole("link", { name: /See selected work/i })).toHaveAttribute(
      "href",
      "#work",
    );
    await expect(hero.getByRole("link", { name: /Start a conversation/i })).toHaveAttribute(
      "href",
      "#contact",
    );

    // No retired interactive or decorative machinery.
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".pulsar-stage, .pulsar-poster, .hero-hud, .hero-tilt")).toHaveCount(0);
    await expect(page.locator(".section-rail, .scroll-progress, .backdrop-stars")).toHaveCount(0);
    await expect(hero.locator(".hero-reveal").first()).toHaveCSS("opacity", "1");
  });

  test("selected work curates four featured case studies and two compact entries", async ({
    page,
  }) => {
    await open(page);
    const work = page.locator("#work");

    const cards = work.locator(".project-card");
    await expect(cards).toHaveCount(4);
    await expect(work.locator(".project-title")).toHaveText([
      "Sloter",
      "VAM",
      "PII Redaction Suite",
      "Neurin",
    ]);
    await expect(work.locator(".project-card .project-visual svg")).toHaveCount(4);

    const also = work.locator(".also-item");
    await expect(also).toHaveCount(2);
    await expect(work.locator(".also-name")).toHaveText(["SkyTrace", "Leed Studio"]);

    for (const slug of [
      "sloter",
      "vam",
      "pii-redaction-suite",
      "neurin",
      "skytrace",
      "leed-studio",
    ]) {
      await expect(page.locator(`#work-${slug}`)).toBeAttached();
    }

    await expect(page.getByRole("button", { name: /^Read case study:/ })).toHaveCount(6);
    await expect(work.locator("input, select")).toHaveCount(0);
    await expect(work).not.toContainText("Full archive");
    await expect(work).not.toContainText("Archive");
    await expect(work).not.toContainText("38");

    await expect(caseTrigger(page, "Sloter")).toHaveAttribute(
      "aria-label",
      "Read case study: Sloter",
    );
  });

  test("case study dialog opens from featured and compact entries, closes on Escape, and restores focus", async ({
    page,
  }) => {
    await open(page);

    const sloterTrigger = caseTrigger(page, "Sloter");
    await sloterTrigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Sloter");
    await expect(dialog.locator(".project-visual svg")).toHaveCount(1);
    await expect(dialog).toContainText("Why it holds");
    await expect(dialog).toContainText("Highlights");
    await expect(dialog).toContainText("Stack");
    await expect(dialog).toContainText("Links");
    await expect(dialog.getByRole("link", { name: /Ask about Sloter/i })).toHaveAttribute(
      "href",
      /^mailto:vsad\.pvt@gmail\.com/,
    );

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(sloterTrigger).toBeFocused();

    const skyTrigger = caseTrigger(page, "SkyTrace");
    await skyTrigger.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("SkyTrace");
    await expect(dialog.getByRole("link", { name: /View SkyTrace on GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/Vsad-Laboratories/skyTrace",
    );

    await dialog.getByRole("button", { name: "Close case study" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(skyTrigger).toBeFocused();
  });

  test("case study dialog browses all six projects with buttons, arrow keys, and wrap-around", async ({
    page,
  }) => {
    await open(page);
    await caseTrigger(page, "Sloter").click();

    const dialog = page.getByRole("dialog");
    const heading = dialog.getByRole("heading", { level: 2 });
    await expect(heading).toHaveText("Sloter");
    await expect(dialog.locator(".case-index")).toHaveText("01 / 06");

    await dialog.getByRole("button", { name: "Next case study: VAM" }).click();
    await expect(heading).toHaveText("VAM");
    await expect(dialog.getByRole("link", { name: /View VAM on GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/Vsad-Laboratories/VAM",
    );

    await page.keyboard.press("ArrowRight");
    await expect(heading).toHaveText("PII Redaction Suite");
    await expect(dialog.getByRole("link", { name: /llm-prompt-redactor/i })).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(heading).toHaveText("Neurin");

    await page.keyboard.press("ArrowRight");
    await expect(heading).toHaveText("SkyTrace");

    await page.keyboard.press("ArrowRight");
    await expect(heading).toHaveText("Leed Studio");
    await expect(dialog.locator(".case-index")).toHaveText("06 / 06");

    await page.keyboard.press("ArrowRight");
    await expect(heading).toHaveText("Sloter");

    await page.keyboard.press("ArrowLeft");
    await expect(heading).toHaveText("Leed Studio");

    await dialog.getByRole("button", { name: "Previous case study: SkyTrace" }).click();
    await expect(heading).toHaveText("SkyTrace");

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("about section presents the builder, facts, principle, and public links", async ({
    page,
  }) => {
    const apiRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("api.github.com")) apiRequests.push(request.url());
    });

    await open(page);
    const about = page.locator("#about");

    await expect(about.getByRole("heading", { level: 2 })).toContainText(
      "The builder behind VsadLabs",
    );
    await expect(about.locator(".about-quote")).toContainText(
      "If I cannot explain why it works",
    );
    await expect(about.locator(".facts-row")).toHaveCount(4);
    await expect(about.locator(".facts-row dt")).toHaveText([
      "Role",
      "Focus",
      "Currently",
      "Practice",
    ]);
    await expect(about.locator(".about-facts")).toContainText("Building Sloter");

    const links = about.locator(".about-link");
    await expect(links).toHaveCount(3);
    await expect(links.nth(0)).toHaveAttribute("href", "https://github.com/Vsad-Laboratories");
    await expect(links.nth(1)).toHaveAttribute("href", "https://x.com/VsadTech");
    await expect(links.nth(2)).toHaveAttribute("href", "https://www.youtube.com/@thevsad");
    for (let index = 0; index < 3; index += 1) {
      await expect(links.nth(index)).toHaveAttribute("target", "_blank");
      await expect(links.nth(index)).toHaveAttribute("rel", "noopener noreferrer");
    }
    await expect(about.getByRole("link", { name: "vsad.pvt@gmail.com" })).toHaveAttribute(
      "href",
      "mailto:vsad.pvt@gmail.com",
    );
    await expect(about).not.toContainText("Open source");
    await expect(about).not.toContainText("Public repositories");

    expect(apiRequests).toEqual([]);
  });

  test("approach renders four capabilities, four process steps, and the doctrine", async ({
    page,
  }) => {
    await open(page);
    const approach = page.locator("#approach");

    await expect(approach.getByRole("heading", { level: 2 })).toContainText(
      "Method over noise",
    );
    await expect(approach.locator(".capability")).toHaveCount(4);
    await expect(approach.locator(".capability-name")).toHaveText([
      "Systems",
      "Intelligence",
      "Security",
      "Product",
    ]);
    await expect(approach.locator(".capability-tags")).toHaveCount(4);
    await expect(approach.locator(".process-step")).toHaveCount(4);
    await expect(approach.locator(".doctrine")).toContainText(
      "Evidence over intentions",
    );
    await expect(approach.locator(".stat-card")).toHaveCount(0);
    await expect(approach.locator("[aria-expanded]")).toHaveCount(0);
  });

  test("footer lists contact actions and public directory links without a private repo link", async ({
    page,
  }) => {
    await open(page);
    const footer = page.locator("#contact");

    await expect(footer.locator(".footer-title")).toHaveText("Have a hard problem?");
    await expect(footer.getByRole("button", { name: /Copy email/i })).toBeVisible();
    await expect(footer.getByRole("link", { name: /Email directly/i })).toHaveAttribute(
      "href",
      /^mailto:vsad\.pvt@gmail\.com/,
    );
    await expect(footer.locator(".footer-email")).toHaveText("vsad.pvt@gmail.com");

    await expect(footer.locator(".link-card")).toHaveCount(3);
    await expect(footer.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/Vsad-Laboratories",
    );
    await expect(footer.getByRole("link", { name: /^X/i })).toHaveAttribute(
      "href",
      "https://x.com/VsadTech",
    );
    await expect(footer.getByRole("link", { name: /YouTube/i })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@thevsad",
    );

    await expect(footer.locator(".footer-mark")).toHaveAttribute("aria-hidden", "true");
    await expect(footer.locator(".footer-nav a")).toHaveText([
      "Work",
      "About",
      "Approach",
      "Contact",
    ]);
    await expect(footer.getByRole("link", { name: /Back to top/i })).toHaveAttribute(
      "href",
      "#top",
    );
    await expect(footer).not.toContainText("Open source");
    await expect(footer.locator('a[href*="vsad-portfolio"]')).toHaveCount(0);
  });

  test("404 page is styled and routes home", async ({ page }) => {
    const response = await page.goto("/definitely-not-a-real-route");
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("This page isn't here");
    await expect(page).toHaveTitle(/404/);
    await page.getByRole("link", { name: /Return home/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("h1")).toContainText("Hard parts");
  });
});

test.describe("motion enabled", () => {
  test.use({ reducedMotion: "no-preference" });

  test("copy email writes to the clipboard, shows a toast, and resets", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await open(page);

    const copy = page.getByRole("button", { name: /Copy email/i });
    await copy.scrollIntoViewIfNeeded();
    await copy.click();

    await expect(page.getByRole("button", { name: /Copied/i })).toBeVisible();
    await expect(page.locator("[data-sonner-toast]")).toContainText("Email copied");
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe("vsad.pvt@gmail.com");
    await expect(page.getByRole("button", { name: /Copy email/i })).toBeVisible({
      timeout: 5_000,
    });
  });

  test("header navigates smoothly and tracks the active section", async ({ page }) => {
    await open(page);
    const header = page.locator(".site-header");
    await expect(header).not.toHaveClass(/is-scrolled/);

    const nav = page.locator('nav[aria-label="Primary"]');

    await nav.locator('a[href="#work"]').click();
    await expect
      .poll(
        () =>
          page.evaluate(() =>
            Math.round(document.querySelector("#work")!.getBoundingClientRect().top),
          ),
        { timeout: 15_000 },
      )
      .toBeLessThan(170);
    await expect(nav.locator('a[href="#work"]')).toHaveAttribute("aria-current", "location");
    await expect(header).toHaveClass(/is-scrolled/);

    await nav.locator('a[href="#about"]').click();
    await expect(nav.locator('a[href="#about"]')).toHaveAttribute("aria-current", "location");

    await nav.locator('a[href="#approach"]').click();
    await expect(nav.locator('a[href="#approach"]')).toHaveAttribute(
      "aria-current",
      "location",
    );

    await nav.locator('a[href="#contact"]').click();
    await expect(nav.locator('a[href="#contact"]')).toHaveAttribute(
      "aria-current",
      "location",
    );
  });

  test("home loads without console errors or external API calls", async ({ page }) => {
    const errors: string[] = [];
    const external: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      const url = request.url();
      if (!url.startsWith("http://127.0.0.1")) external.push(url);
    });

    await open(page);
    await page.waitForTimeout(300);

    expect(errors).toEqual([]);
    expect(external).toEqual([]);
  });
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  test("mobile navigation sheet opens, navigates, closes, and never overflows", async ({
    page,
  }) => {
    await open(page);
    await expectNoHorizontalOverflow(page);

    await expect(page.locator('nav[aria-label="Primary"]')).toBeHidden();
    await expect(page.locator(".work-stage")).toHaveCount(0);
    await expect(page.locator(".work-mobile-card")).toHaveCount(0);
    await expect(page.locator(".project-card")).toHaveCount(4);
    await expect(page.locator(".also-item")).toHaveCount(2);

    const menuButton = page.getByRole("button", { name: "Open menu" });
    await menuButton.click();
    const sheet = page.locator("#mobile-nav");
    await expect(sheet).toBeVisible();
    await expect(sheet.locator(".sheet-link")).toHaveCount(4);
    await expect(sheet.locator(".sheet-social")).toHaveCount(3);

    const sheetBox = await sheet.boundingBox();
    expect(sheetBox).not.toBeNull();
    // Sheet may have small negative x due to transform animation;
    // ensure no horizontal overflow beyond viewport
    expect(sheetBox!.x + sheetBox!.width).toBeLessThanOrEqual(391);

    await expectNoHorizontalOverflow(page);

    await sheet.locator('a[href="#work"]').click();
    await expect(sheet).toBeHidden();
    await expect
      .poll(() =>
        page.evaluate(() => Math.round(document.querySelector("#work")!.getBoundingClientRect().top)),
      )
      .toBeLessThan(180);

    await menuButton.click();
    await expect(sheet).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();

    await menuButton.click();
    await expect(sheet).toBeVisible();
    await sheet.getByRole("button", { name: "Close menu" }).click();
    await expect(sheet).toBeHidden();
  });

  test("mobile case study dialog fits the viewport and navigates", async ({ page }) => {
    await open(page);
    await caseTrigger(page, "Sloter").click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Sloter");

    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(391);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(845);
    await expectNoHorizontalOverflow(page);

    await dialog.getByRole("button", { name: "Next case study: VAM" }).click();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("VAM");

    await dialog.getByRole("button", { name: "Close case study" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
