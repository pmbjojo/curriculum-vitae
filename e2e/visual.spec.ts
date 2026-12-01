import { expect, type Page, test } from "@playwright/test";

const pages = [
  { name: "experience", url: "/" },
  { name: "education", url: "/education" },
  { name: "projects", url: "/projects" },
  // An A4 print layout, not a page meant for phones.
  { name: "pdf", url: "/pdf", desktopOnly: true },
];

// Regions that animate forever: the random background grid and the
// autoplaying skills carousel.
const MOVING_PARTS =
  '[data-slot="animated-grid-pattern"], [data-slot="carousel"]';

// Scroll through the page so every whileInView animation plays (they run
// once), then return to the top. Runs after hydration, otherwise the
// in-view observers are not attached yet and nothing is revealed.
async function revealInViewContent(page: Page) {
  await page.evaluate(async () => {
    const step = Math.floor(window.innerHeight / 2);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    window.scrollTo(0, 0);
  });
}

// Entrance animations (motion's opacity fades, delayed up to ~1s) must finish
// before masks are measured and the screenshot is taken. The moving parts
// never settle, so they are left out.
async function waitForAnimations(page: Page) {
  await page.waitForTimeout(1500);
  await page.waitForFunction((movingParts) => {
    return document.getAnimations().every((animation) => {
      const target =
        animation.effect instanceof KeyframeEffect
          ? animation.effect.target
          : null;
      return target?.closest(movingParts) || animation.playState !== "running";
    });
  }, MOVING_PARTS);
}

for (const { name, url, desktopOnly } of pages) {
  test(`${name} page`, async ({ page, isMobile }) => {
    test.skip(Boolean(desktopOnly) && isMobile, "Desktop-only page.");

    await page.clock.setFixedTime(new Date("2026-06-15T10:00:00+02:00"));
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await revealInViewContent(page);
    await waitForAnimations(page);
    // Hidden rather than masked so the layout around them is still compared.
    await page.addStyleTag({
      content: `${MOVING_PARTS} { visibility: hidden !important; }`,
    });

    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: true,
      // Computed from the date at build time (years of experience, age).
      mask: [
        page.getByText(/ans d'expérience en développement/),
        page.getByText(/^\d+ ans$/),
      ],
    });
  });
}
