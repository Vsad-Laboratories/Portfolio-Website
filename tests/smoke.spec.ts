import { expect, test, type Page } from "@playwright/test";

async function open(page: Page, path = "/") {
  const response = await page.goto(path);
  await page.waitForFunction(() => document.documentElement.dataset.hydrated === "true");
  return response;
}

function dossierTrigger(page: Page, name: string) {
  return page.getByRole("button", { name: `Open dossier for ${name}` }).first();
}

test.describe("reduced motion baseline", () => {
  test.use({ reducedMotion: "reduce" });

  test("home renders the six sections with a static procedural pulsar", async ({ page }) => {
    await page.route("https://api.github.com/**", (route) => route.abort());
    const response = await open(page);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/VsadLabs/);
    await expect(page.locator("h1")).toContainText("Hard parts");

    for (const id of ["top", "who-am-i", "work", "contribution", "approach", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    for (const id of ["lab", "ask", "signals", "capabilities", "method"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(0);
    }

    await expect(page.locator(".hero").locator('svg[role="img"]')).toHaveAttribute(
      "aria-label",
      /pulsar/i,
    );
    await expect(page.locator("canvas")).toHaveCount(0);
    await expect(page.locator(".pulsar-poster, .pulsar-stage")).toHaveCount(0);

    const hero = page.locator("#top");
    await expect(hero.locator(".hero-stat")).toHaveCount(4);
    await expect(hero.locator(".hero-stats")).toContainText("38");
    await expect(hero.locator(".hero-stats")).toContainText("04");
    await expect(hero.locator(".hero-hud")).toContainText("28°");
    await expect(hero.locator(".hero-hud-br .hud-val")).toHaveText("000");
    await hero
      .getByRole("button", { name: "Emit a pulse from the pulsar" })
      .click();
    await expect(hero.locator(".hero-hud-br .hud-val")).toHaveText("001");
  });

  test("work stage switches previews with ticks and lists six featured builds", async ({
    page,
  }) => {
    await open(page);
    const work = page.locator("#work");
    await expect(work.locator(".work-row")).toHaveCount(6);
    await expect(work.locator(".stage-title")).toHaveText("Sloter");
    await expect(work.locator(".stage-tick")).toHaveCount(6);

    await work.getByRole("button", { name: "Preview VAM" }).click();
    await expect(work.locator(".stage-title")).toHaveText("VAM");
    await expect(work.locator(".stage-progress-count")).toHaveText(/02\s*\/\s*06/);

    await work.getByRole("button", { name: "Preview SkyTrace" }).click();
    await expect(work.locator(".stage-title")).toHaveText("SkyTrace");
    await expect(work.locator(".stage-progress-count")).toHaveText(/03\s*\/\s*06/);
  });

  test("featured card opens a dossier dialog, Escape closes it, and focus returns", async ({
    page,
  }) => {
    await open(page);
    await dossierTrigger(page, "Sloter").click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2, name: /Sloter/i })).toBeVisible();
    await expect(dialog.locator(".project-visual")).toHaveCount(1);
    await expect(dialog).toContainText("Highlights");
    await expect(dialog).toContainText("Stack");
    await expect(dialog).toContainText("Ask about Sloter");

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(dossierTrigger(page, "Sloter")).toBeFocused();
  });

  test("dossier browses builds with buttons and arrow keys", async ({ page }) => {
    await open(page);
    const trigger = page.locator("#work .work-row").first();
    await trigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Sloter");

    await dialog.getByRole("button", { name: /^Next/ }).click();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("VAM");

    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("SkyTrace");

    await page.keyboard.press("ArrowLeft");
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("VAM");

    await dialog.getByRole("button", { name: /^Previous/ }).click();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText("Sloter");

    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("archive expands, filters, searches, resets, and paginates", async ({ page }) => {
    await open(page);
    const toggle = page.locator("#work .archive-trigger button");
    await expect(toggle).toHaveText(/Full archive \(38\)/i);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveText(/Hide archive/i);

    const archive = page.locator("#archive");
    const status = archive.locator('[role="status"][aria-live="polite"]');
    const group = page.locator('[role="group"][aria-label="Filter builds by domain"]');

    await expect(status).toHaveText(/showing 12 of 38 builds/i);
    await expect(archive.locator(".archive-row")).toHaveCount(12);

    await group.getByRole("button", { name: /^AI/i }).click();
    await expect(group.getByRole("button", { name: /^AI/i })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(status).toHaveText(/showing 7 of 7 builds · filtered/i);

    await page.locator("#archive-search").fill("zzzz-no-match");
    await expect(page.getByText("No matching builds found.")).toBeVisible();
    await page.getByRole("button", { name: "Reset filters" }).click();
    await expect(status).toHaveText(/showing 12 of 38 builds/i);

    await page.getByRole("button", { name: /Show 12 more/i }).click();
    await expect(status).toHaveText(/showing 24 of 38 builds/i);
    await expect(archive.locator(".archive-row")).toHaveCount(24);
  });

  test("archive row opens the dossier for an archived build", async ({ page }) => {
    await open(page);
    await page.locator("#work .archive-trigger button").click();
    const firstRow = page.locator("#archive .archive-row").first();
    const rowName = await firstRow.locator(".archive-row-name").textContent();
    expect(rowName).toBeTruthy();
    await firstRow.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { level: 2 })).toHaveText(rowName!.trim());
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("who am I expands the bio panel and collapses on Escape", async ({ page }) => {
    await open(page);
    const section = page.locator("#who-am-i");
    const panel = page.locator("#bio-panel");
    const toggle = section.getByRole("button", { name: /Read full bio/i });

    await expect(panel).toContainText("Technical focus");
    await expect(section.locator(".whoami-now")).toContainText("Sloter");
    await expect(section.locator(".whoami-quote")).toContainText(
      "If I cannot explain why it works",
    );
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toHaveAttribute("aria-controls", "bio-panel");

    await toggle.click();
    const collapse = section.getByRole("button", { name: /Show less/i });
    await expect(collapse).toHaveAttribute("aria-expanded", "true");
    await expect(panel).toContainText("Selected builds");
    await expect(panel).toContainText("Sloter");

    await page.keyboard.press("Escape");
    await expect(panel).toContainText("Technical focus");
    await expect(section.getByRole("button", { name: /Read full bio/i })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  test("contribution renders the verified GitHub snapshot without fake activity", async ({
    page,
  }) => {
    await page.route("https://api.github.com/**", (route) => route.abort());
    await open(page);
    const section = page.locator("#contribution");

    await expect(section.getByRole("heading", { level: 2 })).toContainText("Signals in the open");
    await expect(section.locator(".stat-card")).toHaveCount(3);
    await expect(section.locator(".stat-label")).toHaveText([
      "Public repositories",
      "Stars earned",
      "Followers",
    ]);
    await expect(section.locator(".stat-value")).toHaveText(["11", "6", "3"]);

    const languageRows = section.locator(".lang-row");
    await expect(languageRows).toHaveCount(4);
    await expect(section.locator(".lang-list")).toContainText("Python");
    await expect(section.locator(".lang-list")).toContainText("JavaScript");
    await expect(section.locator(".lang-list")).toContainText("Rust");
    await expect(section.locator(".lang-list")).toContainText("Luau");

    await expect(section).not.toContainText("Total commits");
    await expect(section).not.toContainText("Activity over last 12 months");
    await expect(section).not.toContainText("Top languages");

    await expect(section.locator(".source-badge")).toContainText("Verified snapshot");
    await expect(section.locator(".console-source-note")).toContainText("Dec 2026");

    const ledgerLinks = section.locator(".ledger-row");
    await expect(ledgerLinks).toHaveCount(4);
    await expect(ledgerLinks.first()).toHaveAttribute(
      "href",
      /github\.com\/Vsad-Laboratories\//,
    );
    await expect(ledgerLinks.first()).toContainText("llm-prompt-redactor");

    const link = section.getByRole("link", { name: /@Vsad-Laboratories/i });
    await expect(link).toHaveAttribute("href", "https://github.com/Vsad-Laboratories");
    await expect(link).toHaveAttribute("target", "_blank");
  });

  test("contribution updates from a live GitHub API response", async ({ page }) => {
    await page.route("https://api.github.com/**", async (route) => {
      const url = route.request().url();
      if (url.endsWith("/repos?per_page=100&sort=pushed")) {
        await route.fulfill({
          json: [
            { stargazers_count: 3, language: "Rust" },
            { stargazers_count: 2, language: "Rust" },
            { stargazers_count: 1, language: "Python" },
          ],
        });
        return;
      }
      await route.fulfill({ json: { public_repos: 14, followers: 5 } });
    });

    await open(page);
    const section = page.locator("#contribution");
    await expect(section.locator(".stat-value")).toHaveText(["14", "6", "5"]);
    await expect(section.locator(".lang-row")).toHaveCount(2);
    await expect(section.locator(".lang-row").nth(0)).toContainText("Rust");
    await expect(section.locator(".lang-row").nth(0)).toContainText("2 repos · 67%");
    await expect(section.locator(".lang-row").nth(1)).toContainText("Python");
    await expect(section.locator(".lang-row").nth(1)).toContainText("1 repo · 33%");
    await expect(section.locator(".source-badge")).toContainText("Live API");
    await expect(section.locator(".console-source-note")).toContainText(
      "Cached 15 minutes",
    );
  });

  test("approach renders four capabilities and the four-step process only", async ({
    page,
  }) => {
    await open(page);
    const approach = page.locator("#approach");
    await expect(approach).toContainText("Method over noise");
    await expect(approach.locator(".capability")).toHaveCount(4);
    await expect(approach.locator(".capability-glyph svg")).toHaveCount(4);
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
    await expect(footer.getByRole("button", { name: /Copy email/i })).toBeVisible();
    await expect(footer.getByRole("link", { name: /Email directly/i })).toHaveAttribute(
      "href",
      /^mailto:vsad\.pvt@gmail\.com/,
    );
    await expect(footer.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/Vsad-Laboratories",
    );
    await expect(footer.getByRole("link", { name: /YouTube/i })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@thevsad",
    );
    await expect(footer.locator(".link-card")).toHaveCount(3);
    await expect(footer.locator(".footer-mark")).toHaveAttribute("aria-hidden", "true");
    await expect(footer.getByRole("link", { name: /Back to top/i })).toHaveAttribute(
      "href",
      "#top",
    );
    await expect(footer).not.toContainText("Open source");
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

  test("copy email writes to the clipboard, shows a toast, and resets", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await open(page);
    const copy = page.getByRole("button", { name: /Copy email/i });
    await copy.click();
    await expect(page.getByRole("button", { name: /Copied/i })).toBeVisible();
    await expect(page.locator("[data-sonner-toast]")).toContainText("Email copied");
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe("vsad.pvt@gmail.com");
    await expect(page.getByRole("button", { name: /Copy email/i })).toBeVisible({
      timeout: 5_000,
    });
  });

  test("hero pulsar drags to orbit and updates its readout", async ({ page }) => {
    await open(page);
    const tilt = page.locator(".hero-tilt");
    const box = await tilt.boundingBox();
    expect(box).not.toBeNull();
    const cx = box!.x + box!.width / 2;
    const cy = box!.y + box!.height / 2;

    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx + 72, cy - 28, { steps: 8 });
    await page.mouse.up();

    const hud = page.locator(".hero-hud-tr");
    await expect(hud).toContainText(/Yaw\s+[+−]\d{3}°/);
    await expect(hud).not.toContainText("Yaw +000°");
    await expect(hud).not.toContainText("Pitch +000°");
  });

  test("header navigates smoothly and tracks the active section", async ({ page }) => {
    await open(page);
    await page.locator('nav[aria-label="Primary"] a[href="#contribution"]').click();
    await expect
      .poll(
        () =>
          page.evaluate(() =>
            Math.round(document.querySelector("#contribution")!.getBoundingClientRect().top),
          ),
        { timeout: 15_000 },
      )
      .toBeLessThan(160);
    await expect(
      page.locator('nav[aria-label="Primary"] a[href="#contribution"]'),
    ).toHaveAttribute("aria-current", "location");
  });
});

test.describe("mobile", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  test("mobile navigation sheet and dossier fit the viewport with zero overflow", async ({
    page,
  }) => {
    await open(page);

    await expect(page.locator(".work-mobile-card")).toHaveCount(6);
    await expect(page.locator(".work-stage")).toBeHidden();

    await page.getByRole("button", { name: "Open menu" }).click();
    const sheet = page.locator("#mobile-nav");
    await expect(sheet).toBeVisible();
    await sheet.locator('a[href="#work"]').click();
    await expect(sheet).toBeHidden();
    await expect
      .poll(() =>
        page.evaluate(() => Math.round(document.querySelector("#work")!.getBoundingClientRect().top)),
      )
      .toBeLessThan(180);

    await dossierTrigger(page, "Sloter").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(450);
    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.y).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390.5);
    expect(box!.y + box!.height).toBeLessThanOrEqual(844.5);
    await expect(dialog.locator(".project-visual")).toHaveCount(1);

    await dialog.getByRole("button", { name: "Close dossier" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
});
