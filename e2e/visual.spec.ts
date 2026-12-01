import path from "node:path";

import { expect, type Page, test } from "@playwright/test";

const pages = [
  { name: "experience", url: "/" },
  { name: "education", url: "/education" },
  { name: "projects", url: "/projects" },
  { name: "pdf", url: "/pdf" },
];

const hideMovingParts = path.join(__dirname, "hide-moving-parts.css");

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
// before masks are measured and the screenshot is taken.
async function waitForAnimations(page: Page) {
  await page.waitForTimeout(1500);
  await page.waitForFunction(() =>
    document.getAnimations().every((animation) => {
      const target =
        animation.effect instanceof KeyframeEffect
          ? animation.effect.target
          : null;
      // The grid and the carousel animate forever; they are hidden anyway.
      const endless = target?.closest(
        '[data-slot="animated-grid-pattern"], [data-slot="carousel"]',
      );
      return endless || animation.playState !== "running";
    }),
  );
}

for (const { name, url } of pages) {
  test(`${name} page`, async ({ page }, testInfo) => {
    test.skip(
      name === "pdf" && testInfo.project.name.startsWith("mobile"),
      "The PDF page is an A4 print layout, not a mobile page.",
    );

    await page.clock.setFixedTime(new Date("2026-06-15T10:00:00+02:00"));
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await revealInViewContent(page);
    await waitForAnimations(page);

    await expect(page).toHaveScreenshot(`${name}.png`, {
      fullPage: true,
      stylePath: hideMovingParts,
      // Computed from the date at build time (years of experience, age).
      mask: [
        page.getByText(/ans d'expérience en développement/),
        page.getByText(/^\d+ ans$/),
      ],
    });
  });
}
