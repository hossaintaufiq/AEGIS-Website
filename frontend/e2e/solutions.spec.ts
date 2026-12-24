import { expect, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("each stage explains itself and the decision is recorded", async ({ page }) => {
  await page.goto("/solutions");
  const stages = page.getByRole("group", { name: "Stages" });
  for (const [name, title] of [["Business", "Your business"], ["Threat", "Suspicious activity"], ["Investigation", "AI investigation"], ["Human approval", "Your decision"], ["Accountability", "The record"]]) {
    await stages.getByRole("button", { name }).click();
    await expect(page.getByRole("heading", { level: 3, name: title })).toBeVisible();
  }
  await expect(page.getByText("Still waiting for a person")).toBeVisible();
  for (const [verdict, record] of [["Approve", "Approved by the demo visitor"], ["Reject", "Rejected by the demo visitor"]]) {
    await stages.getByRole("button", { name: "Human approval" }).click();
    await expect(page.getByText("Security decision required")).toBeVisible();
    await page.getByRole("button", { name: verdict, exact: true }).press("Enter");
    await expect(page.getByText(record)).toBeVisible();
  }
});

test("the walkthrough waits for a decision, then finishes", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/solutions");
  await page.getByRole("button", { name: "Play walkthrough" }).click();
  await expect(page.getByText("waiting for your decision")).toBeVisible({ timeout: 30_000 });
  await page.waitForTimeout(6000);
  await expect(page.getByRole("heading", { level: 3, name: "Your decision" })).toBeVisible();
  await page.getByRole("button", { name: "Approve", exact: true }).click();
  await expect(page.getByRole("heading", { level: 3, name: "The record" })).toBeVisible();
  await page.getByRole("button", { name: "Restart" }).click();
  await expect(page.getByRole("button", { name: "Pause" })).toBeVisible();
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("button", { name: "Previous" }).click();
  await expect(page.getByRole("heading", { level: 3, name: "Your business" })).toBeVisible();
});

test("industries switch by click, keyboard and link", async ({ page }) => {
  await page.goto("/solutions");
  await page.getByRole("tab", { name: "Financial institutions" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("administrator role");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Enterprise technology teams" })).toHaveAttribute("aria-selected", "true");
  await page.goto("/");
  await page.locator('a[href="/solutions#financial"]').click();
  await expect(page.getByRole("tab", { name: "Financial institutions" })).toHaveAttribute("aria-selected", "true");
});

test("every required width fits, with and without WebGL", async ({ browser }) => {
  test.setTimeout(120_000);
  for (const webgl of [true, false]) {
    const page = await browser.newPage({ reducedMotion: "reduce", baseURL: "http://localhost:3102" });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    if (!webgl) await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
    for (const width of [360, 390, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/solutions");
      await page.getByRole("group", { name: "Stages" }).getByRole("button", { name: "Human approval" }).click();
      await expect(page.getByRole("button", { name: "Approve", exact: true })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `at ${width}`).toBeLessThanOrEqual(0);
    }
    if (!webgl) await expect(page.locator("canvas")).toHaveCount(0);
    expect(errors).toEqual([]);
    await page.close();
  }
  const page = await browser.newPage();
  await page.goto("http://localhost:3102/solutions");
  await expect(page.getByRole("link", { name: "Launch interactive demo" })).toHaveAttribute("href", /\/login$/);
  await expect(page.getByRole("link", { name: "Book a call" }).last()).toHaveAttribute("href", "/contact");
  await page.close();
});
