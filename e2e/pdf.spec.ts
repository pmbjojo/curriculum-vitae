import { expect, test } from "@playwright/test";

// `bun run pdf` prints /pdf with Playwright, so the print layout must fit too.
for (const media of ["screen", "print"] as const) {
  test(`the CV fits on one A4 page without clipping (${media})`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "The PDF page is desktop-only.");

    await page.emulateMedia({ media });
    // When printing, the layout viewport is the A4 sheet (210mm × 297mm).
    if (media === "print")
      await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto("/pdf", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const a4 = page.locator('[data-slot="a4"]');
    const { clientHeight, scrollHeight } = await a4.evaluate((el) => ({
      clientHeight: el.clientHeight,
      scrollHeight: el.scrollHeight,
    }));
    expect(scrollHeight).toBe(clientHeight);
  });

  // Printing narrows the page (print:p-4), so a long title can wrap into
  // the name: no header block may reach into the next, overflow included.
  test(`the header's name, title and contact details do not overlap (${media})`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "The PDF page is desktop-only.");

    await page.emulateMedia({ media });
    if (media === "print")
      await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto("/pdf", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);

    const blocks = await page
      .locator('[data-slot="a4"] > :first-child > *')
      .evaluateAll((els) =>
        els.map((el) => {
          const { left, width } = el.getBoundingClientRect();
          return { left, right: left + Math.max(width, el.scrollWidth) };
        }),
      );
    expect(blocks).toHaveLength(3);
    for (let i = 1; i < blocks.length; i++)
      expect(blocks[i - 1].right).toBeLessThanOrEqual(blocks[i].left);
  });
}
