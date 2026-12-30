// Redraws the link preview images from the live hero.
// The portrait is left out on purpose.
// Needs `npm run build` and a running `npm run preview`.
import { chromium } from "@playwright/test";

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: "reduce",
});

for (const lang of ["hu", "en"]) {
  await page.goto(`http://localhost:8788/${lang}`, {
    waitUntil: "networkidle",
  });
  await page.addStyleTag({
    content: "header nav, img { visibility: hidden !important }",
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `public/og-${lang}.png` });
}

await browser.close();
