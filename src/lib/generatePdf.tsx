import { chromium } from "@playwright/test";

import { fileName } from "./utils";

export const generatePdf = async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto("http://localhost:3000/pdf", { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    return await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      path: `./public/${fileName}`,
    });
  } finally {
    await browser.close();
  }
};

await generatePdf();
