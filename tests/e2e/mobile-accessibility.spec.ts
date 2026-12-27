import { test, expect } from "@playwright/test";

const publicRoutes = [
  "/",
  "/blog",
  "/budget-planner",
  "/50-30-20-budget-calculator",
  "/debt-payoff-calculator",
  "/emergency-fund-calculator",
  "/expense-tracker",
  "/savings-goal-calculator",
  "/about",
  "/privacy",
  "/terms",
];

test.describe("mobile layout and accessible controls", () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  for (const route of publicRoutes) {
    test(`${route} renders without horizontal overflow`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status(), `HTTP response for ${route}`).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      await expect
        .poll(() =>
          page.evaluate(
            () =>
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
          ),
        )
        .toBeLessThanOrEqual(1);
    });
  }

  test("visible form controls have accessible names", async ({ page }) => {
    const routesWithForms = [
      "/",
      "/budget-planner",
      "/50-30-20-budget-calculator",
      "/debt-payoff-calculator",
      "/emergency-fund-calculator",
      "/expense-tracker",
      "/savings-goal-calculator",
    ];

    for (const route of routesWithForms) {
      await page.goto(route);
      const unnamedControls = await page
        .locator("input:visible, select:visible, textarea:visible")
        .evaluateAll((elements) =>
          elements
            .filter((element) => {
              const control = element as HTMLInputElement;
              const hasLabel =
                Boolean(control.labels?.length) ||
                Boolean(control.getAttribute("aria-label")) ||
                Boolean(control.getAttribute("aria-labelledby"));
              return !hasLabel;
            })
            .map((element) => ({
              tag: element.tagName.toLowerCase(),
              type: (element as HTMLInputElement).type || "",
              id: element.id || "",
            })),
        );

      expect(unnamedControls, `Accessible names on ${route}`).toEqual([]);
    }
  });
});

test("keyboard navigation exposes a visible focus indicator", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1").first()).toBeVisible();

  await page.keyboard.press("Tab");
  const focused = page.locator(":focus");
  await expect(focused).toBeVisible();

  const focusStyle = await focused.evaluate((element) => {
    const style = window.getComputedStyle(element);
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: Number.parseFloat(style.outlineWidth),
    };
  });

  expect(focusStyle.outlineStyle).not.toBe("none");
  expect(focusStyle.outlineWidth).toBeGreaterThan(0);
});
