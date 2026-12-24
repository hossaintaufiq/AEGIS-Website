import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/demo", "/contact", "/how-it-works", "/security", "/investors", "/docs", "/docs/start", "/docs/approvals", "/docs/connect", "/docs/roles", "/docs/data"];

async function seriousViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes[0]?.target}`);
}

test("public pages are accessible and fit every width", async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of PAGES) {
      await page.goto(path);
      await page.getByRole("heading", { level: 1 }).waitFor();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} at ${width}`).toBeLessThanOrEqual(0);
      expect(await seriousViolations(page), `${path} at ${width}`).toEqual([]);
    }
  }
});

test("approving on the home page needs a name", async ({ page }) => {
  await page.goto("/");
  await page.locator("form").getByRole("button", { name: "Approve" }).click();
  await expect(page.getByText("Type your name to sign.")).toBeVisible();
  await page.getByLabel("Your name").fill("Sam Example");
  await page.locator("form").getByRole("button", { name: "Approve" }).click();
  await expect(page.getByText("approved blocking 14 addresses")).toBeVisible();
});

for (const attack of ["Login attack", "SQL injection"]) {
  test(`${attack}: the demo waits for a signed decision`, async ({ page }) => {
    await page.goto("/demo");
    await page.getByRole("button", { name: attack }).click();
    for (const next of ["See what the agents found", "Read the explanation", "Decide what to do"]) await page.getByRole("button", { name: next }).click();
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await expect(page.getByText("Type your name before you decide.")).toBeVisible();
    await page.getByLabel("Your name").fill("Sam Example");
    expect(await seriousViolations(page)).toEqual([]);
    await page.getByRole("button", { name: "Approve", exact: true }).click();
    await expect(page.getByText("Sam Example approved")).toBeVisible();
    expect(await seriousViolations(page)).toEqual([]);
  });
}

test("every internal link on the site resolves", async ({ page, request }) => {
  const links = new Set<string>(["/docs/how-it-works"]);
  for (const path of PAGES) {
    await page.goto(path);
    for (const href of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) links.add(href);
  }
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});
