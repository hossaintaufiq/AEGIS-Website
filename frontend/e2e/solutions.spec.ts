import { expect, test } from "@playwright/test";

test.use({ contextOptions: { reducedMotion: "reduce" } });

test("stages are selectable and a decision reaches the record", async ({ page }) => {
  await page.goto("/solutions");
  const stages = page.getByRole("group", { name: "Workflow stages" });
  for (const name of ["Watch", "Investigate", "Explain", "Approve", "Record"]) await expect(stages.getByRole("button", { name })).toBeVisible();
  await stages.getByRole("button", { name: "Record" }).click();
  await expect(page.getByText("No decision yet")).toBeVisible();
  for (const [verdict, record] of [["Approve", "Approved"], ["Reject", "Rejected"]]) {
    await stages.getByRole("button", { name: "Approve" }).press("Enter");
    await expect(page.getByText(/Awaiting human decision|Decision: approved/)).toBeVisible();
    await page.getByRole("button", { name: verdict, exact: true }).press("Enter");
    await expect(stages.getByRole("button", { name: "Record" })).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("definition").filter({ hasText: record })).toBeVisible();
  }
});

test("segments switch by click, keyboard and link", async ({ page }) => {
  await page.goto("/solutions");
  await page.getByRole("tab", { name: "Financial institutions" }).click();
  await expect(page.getByRole("tabpanel")).toContainText("administrator role");
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Enterprise technology teams" })).toHaveAttribute("aria-selected", "true");
  await page.goto("/");
  await page.locator('a[href="/solutions#financial"]').click();
  await expect(page.getByRole("tab", { name: "Financial institutions" })).toHaveAttribute("aria-selected", "true");
});

test("it works without WebGL, at phone and tablet widths", async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  for (const width of [360, 390, 768, 1024]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/solutions");
    await page.getByRole("button", { name: "Explain" }).click();
    await expect(page.getByRole("heading", { name: "AEGIS summarizes what happened and recommends a response." })).toBeVisible();
    await expect(page.locator("canvas")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `at ${width}`).toBeLessThanOrEqual(0);
  }
  await expect(page.getByRole("link", { name: "Launch interactive demo" })).toHaveAttribute("href", /\/login$/);
  await expect(page.getByRole("link", { name: "Book a call" }).last()).toHaveAttribute("href", "/contact");
});
