import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/platform", "/how-it-works", "/solutions", "/security", "/docs", "/docs/getting-started", "/docs/overview", "/docs/concepts", "/docs/workflow", "/docs/approvals", "/docs/demo-guide", "/docs/faq", "/pricing", "/companies", "/investors", "/contact", "/privacy", "/terms"];

test.use({ contextOptions: { reducedMotion: "reduce" } });

async function seriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes[0]?.target}`);
}

test("every page is accessible, fits every width and logs no errors", async ({ page }) => {
  test.setTimeout(240_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(`${page.url()} ${m.text()}`); });
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of PAGES) {
      await page.goto(path);
      await page.getByRole("heading", { level: 1 }).waitFor();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} at ${width}`).toBeLessThanOrEqual(0);
      expect(await seriousViolations(page), `${path} at ${width}`).toEqual([]);
    }
  }
  expect(errors).toEqual([]);
});

test("every internal link and in-page anchor resolves", async ({ page, request }) => {
  const links = new Set<string>(["/docs/start", "/docs/how-it-works", "/docs/connect", "/docs/roles", "/docs/data"]);
  for (const path of PAGES) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) links.add(href);
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
  for (const href of [...links].filter((l) => l.includes("#"))) {
    await page.goto(href);
    await expect(page.locator(`[id="${href.split("#")[1]}"]`), href).toHaveCount(1);
  }
});

test("menus work with the keyboard and on phones", async ({ page }) => {
  await page.goto("/");
  const resources = page.getByRole("button", { name: "Resources" });
  await resources.press("Enter");
  await expect(page.getByRole("link", { name: /Documentation Guides/ })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(resources).toHaveAttribute("aria-expanded", "false");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("button", { name: "Company" }).click();
  await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Investors" }).click();
  await expect(page).toHaveURL(/\/investors$/);
});

test("choosing a stage highlights its layer", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Explain/ }).click();
  await expect(page.getByText("Layer 3 of 5: Explain")).toBeVisible();
});

test("every demo button opens the application sign-in", async ({ page, request }) => {
  for (const path of PAGES) {
    await page.goto(path);
    for (const link of await page.getByRole("link", { name: /^(Launch|Open the) [Dd]emo$|^Demo$/ }).all()) await expect(link).toHaveAttribute("href", /\/login$/);
    await expect(page.locator('a[href="/demo"]')).toHaveCount(0);
  }
  const old = await request.get("/demo", { maxRedirects: 0 });
  expect(old.headers().location).toMatch(/\/login$/);
});

test("the contact form validates and never claims to have sent", async ({ page }) => {
  await page.goto("/contact?type=investor");
  await expect(page.getByLabel("What is this about?")).toHaveValue("investor");
  await page.getByRole("button", { name: /Prepare my message|Open in my email app/ }).click();
  await expect(page.getByText("Enter your name.")).toBeVisible();
  await page.getByLabel("Name").fill("Sam Example");
  await page.getByLabel("Email").fill("sam@example.com");
  await page.getByLabel("Message").fill("We would like to hear more.");
  await page.getByRole("button", { name: /Prepare my message|Open in my email app/ }).click();
  await expect(page.getByText(/not been sent|Not sent/)).toBeVisible();
});

test("documentation search narrows the sidebar", async ({ page }) => {
  await page.goto("/docs");
  const nav = page.getByRole("navigation", { name: "Documentation" });
  await page.getByRole("searchbox").fill("firewall");
  await expect(nav.getByRole("link")).toHaveCount(1);
});
