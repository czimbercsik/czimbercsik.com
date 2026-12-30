import { expect, test, type Page } from "@playwright/test";

const pages = [
  { path: "/hu", lang: "hu", name: "Czimbercsik Bence" },
  { path: "/en", lang: "en", name: "Bence Czimbercsik" },
];

for (const { path, lang, name } of pages) {
  test(`${path} renders in its own language without errors`, async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.locator('link[hreflang="x-default"]')).toHaveCount(1);
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  for (const width of [320, 360, 768, 1440]) {
    test(`${path} does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

test("navigation links lead to their sections", async ({ page }) => {
  await page.goto("/en");
  for (const id of ["work", "projects", "about", "contact"]) {
    await page.locator(`header a[href="#${id}"]`).click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test("language switch keeps the section and is remembered", async ({
  page,
}) => {
  await page.goto("/en");
  await page.locator("#contact").getByRole("link", { name: "Magyar" }).click();
  await expect(page).toHaveURL(/\/hu#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
  await page.goto("/");
  await expect(page).toHaveURL(/\/hu$/);
});

for (const [header, target] of [
  ["hu-HU,hu;q=0.9,en;q=0.8", "/hu"],
  ["en-US,en;q=0.9,hu;q=0.8", "/en"],
  ["de-DE,de;q=0.9", "/en"],
]) {
  test(`"/" sends "${header}" to ${target}`, async ({ request }) => {
    const response = await request.get("/", {
      headers: { "accept-language": header },
      maxRedirects: 0,
    });
    expect(response.status()).toBe(302);
    expect(response.headers().location).toBe(target);
  });
}

test("unknown addresses get the 404 page", async ({ page }) => {
  const response = await page.goto("/nope");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("404");
});

const freshTrack = (page: Page) =>
  page.locator("svg path[stroke-dasharray]").getAttribute("stroke-dasharray");

for (const width of [360, 1440]) {
  test(`the track grows with the scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/en");
    const length = async () => parseFloat((await freshTrack(page)) ?? "0");
    const start = await length();
    await page.locator("#about").scrollIntoViewIfNeeded();
    await expect.poll(length).toBeGreaterThan(start + 1000);
  });
}

test("nothing moves by itself with reduced motion", async ({ browser }) => {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto("/en");
  await page.evaluate(() => scrollTo(0, 1500));
  await page.waitForTimeout(100);
  const first = await freshTrack(page);
  await page.waitForTimeout(500);
  expect(await freshTrack(page)).toBe(first);
  await page.close();
});

for (const width of [360, 768, 1024, 1440]) {
  test(`choosing a hobby opens its text and redraws at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/hu");
    const drawing = page.locator("#about svg path").nth(1);
    const pageHeight = () =>
      page.evaluate(() => document.documentElement.scrollHeight);
    const before = await pageHeight();
    let shape = await drawing.getAttribute("d");

    for (const id of ["gym", "travel", "games", "cooking", "space"]) {
      const button = page.locator(`button[aria-controls="hobby-${id}"]`);
      await button.scrollIntoViewIfNeeded();
      const places = () =>
        page.evaluate(() =>
          [...document.querySelectorAll("#about svg, #about button")].map(
            (element) => Math.round(element.getBoundingClientRect().top),
          ),
        );
      const placesBefore = await places();
      await button.click();
      await expect(button).toHaveAttribute("aria-expanded", "true");
      // On narrow screens not even the names or the drawing may move.
      if (width <= 896) expect(await places()).toEqual(placesBefore);
      await expect(page.locator(`#hobby-${id}`)).toBeVisible();
      await expect(page.locator("#hobby-skiing")).toBeHidden();
      await expect.poll(() => drawing.getAttribute("d")).not.toBe(shape);
      await page.waitForTimeout(600);
      shape = await drawing.getAttribute("d");
      // The list reserves room for the longest text, so nothing below moves.
      expect(await pageHeight()).toBe(before);
    }
    // Names, drawing and text fit on one screen together.
    await page.locator("#about h3").evaluate((heading) => {
      const top = heading.getBoundingClientRect().top + scrollY - 60;
      scrollTo({ top, behavior: "instant" });
    });
    await expect(page.locator("#about svg")).toBeInViewport({ ratio: 1 });
    await expect(page.locator("#hobby-space")).toBeInViewport({ ratio: 1 });
  });
}

test("the portrait stays out of image search", async ({ page, request }) => {
  await page.goto("/en");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noimageindex/,
  );
  const src = await page.locator("header img").getAttribute("src");
  const response = await request.get(src ?? "");
  expect(response.headers()["x-robots-tag"]).toContain("noindex");
});

for (const { path, lang, name } of pages) {
  test(`${path} tells search engines what it is`, async ({ page }) => {
    await page.goto(path);
    const url = `https://czimbercsik.com${path}`;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      url,
    );
    await expect(page).toHaveTitle(new RegExp(name));
    const description = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    expect(description).toContain(name);
    // Longer ones are cut off in the results.
    expect(description?.length).toBeLessThanOrEqual(165);

    const json = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    const graph: Record<string, unknown>[] = JSON.parse(json ?? "")["@graph"];
    const find = (type: string) => graph.find((node) => node["@type"] === type);
    expect(find("ProfilePage")).toMatchObject({ url, inLanguage: lang });
    expect(find("Person")).toMatchObject({ name });
    // The portrait must stay out of search results.
    expect(json).not.toContain("portrait");
    expect(find("Person")).not.toHaveProperty("image");
  });
}

test("robots.txt and the sitemap list both languages", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://czimbercsik.com/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const { path } of pages) {
    expect(sitemap).toContain(`<loc>https://czimbercsik.com${path}</loc>`);
    const data = await request.get(`${path}.txt`);
    expect(data.headers()["x-robots-tag"]).toContain("noindex");
  }
});

test("no CV is linked", async ({ page }) => {
  for (const { path } of pages) {
    await page.goto(path);
    await expect(page.locator('a[href$=".pdf"]')).toHaveCount(0);
  }
});

// Phones on their side, less the browser's own bars.
for (const [width, height] of [
  [667, 320],
  [750, 340],
  [915, 340],
]) {
  test(`a hobby fits on a ${width} by ${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const { path } of pages) {
      await page.goto(path);
      const buttons = page.locator("#about button");
      const drawing = page.locator("#about svg");
      await buttons.first().evaluate((button) => {
        const top = button.getBoundingClientRect().top + scrollY;
        scrollTo({ top, behavior: "instant" });
      });
      const scrolled = await page.evaluate(() => scrollY);
      for (const button of await buttons.all()) {
        await button.click();
        const text = page.locator(
          `#${await button.getAttribute("aria-controls")}`,
        );
        await expect(text).toBeInViewport({ ratio: 1 });
        await expect(drawing).toBeInViewport({ ratio: 1 });
      }
      expect(await page.evaluate(() => scrollY)).toBe(scrolled);
    }
  });
}
