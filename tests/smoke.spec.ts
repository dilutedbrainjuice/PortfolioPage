import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdir } from "node:fs/promises";
import { projects } from "../src/content/projects";

const detail = "/projects/tournament-registration/";

test("project inventory stays grounded and has exactly four unique slugs", () => {
  expect(projects.map(({ slug }) => slug)).toEqual([
    "tournament-registration", "bout-chart-generation", "court-booking", "llm-agent-harness",
  ]);
  expect(projects.find(({ slug }) => slug === "llm-agent-harness")?.demo).toBeUndefined();
});

test("static routes, direct refresh, navigation and real 404s", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.locator("#work article")).toHaveCount(4);
  await expect(page.locator("main h2")).toHaveText(["Working experience", "Personal projects", "Contact information"]);
  await page.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole("heading", { name: "Ant International", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Huawei", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL(/#work$/);
  await page.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL(new RegExp(`${detail}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[0].title);
  expect((await page.reload())?.status()).toBe(200);
  expect(await page.title()).toContain(projects[0].title);
  await page.getByRole("link", { name: "All personal projects" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  for (const route of ["/missing/", "/projects/missing/", "/projects/court-booking/"]) {
    expect((await page.goto(route))?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "This page isn’t here." })).toBeVisible();
  }
  const redirect = await request.get(detail.slice(0, -1), { maxRedirects: 0 });
  expect([301, 307, 308]).toContain(redirect.status());
  expect(errors).toEqual([]);
});

test("system theme, persistent override, return to system and keyboard access", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(18, 20, 22)");
  await expect(page.locator(".static-heading > span")).toHaveCount(4);
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const theme = page.getByRole("button", { name: "Toggle light and dark theme" });
  await theme.click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(250, 250, 248)");
  await page.goto(detail);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await theme.click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(18, 20, 22)");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(18, 20, 22)");
  expect(await page.evaluate(() => localStorage.getItem("portfolio-theme"))).toBe("dark");
});

test("storage denial does not break the theme control", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.addInitScript(() => {
    for (const method of ["getItem", "setItem", "removeItem"]) {
      Object.defineProperty(Storage.prototype, method, { value: () => { throw new Error("Storage denied"); } });
    }
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle light and dark theme" }).click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(18, 20, 22)");
  expect(errors).toEqual([]);
});

test("content and system theme remain usable without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: "dark" });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:8787/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".static-heading > span")).toHaveCount(4);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(18, 20, 22)");
  await page.getByRole("link", { name: "Read case study" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(projects[0].title);
  await context.close();
});

for (const theme of ["light", "dark"] as const) {
  for (const width of [320, 375, 768, 1024, 1440]) {
    test(`${theme}, ${width}px: layout, accessibility and preview captures`, async ({ page }) => {
      await page.setViewportSize({ width, height: 960 });
      await page.emulateMedia({ colorScheme: theme });
      for (const [route, name] of [["/", "home"], [detail, "case-study"], ["/unknown/", "404"]]) {
        await page.goto(route);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        const frame = await page.locator("header.page-container").boundingBox();
        expect(frame?.x).toBeGreaterThanOrEqual(width < 768 ? 20 : width < 1024 ? 32 : 48);
        const accessibility = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
        expect(accessibility.violations).toEqual([]);
        if ([375, 1440].includes(width) && name !== "404") {
          await mkdir("artifacts/screenshots", { recursive: true });
          await page.screenshot({ path: `artifacts/screenshots/${name}-${theme}-${width}.png`, fullPage: true });
        }
      }
    });
  }
}
