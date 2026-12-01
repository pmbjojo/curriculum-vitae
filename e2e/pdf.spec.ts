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
}
