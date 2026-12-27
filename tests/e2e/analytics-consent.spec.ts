import { test, expect } from "@playwright/test";

test("does not request Google Analytics before a choice or after rejection", async ({
  page,
}) => {
  let analyticsScriptRequests = 0;
  let collectionRequests = 0;

  await page.route("https://www.googletagmanager.com/**", async (route) => {
    analyticsScriptRequests += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(Array.from(arguments));};",
    });
  });
  await page.route("https://www.google-analytics.com/**", async (route) => {
    collectionRequests += 1;
    await route.abort();
  });

  await page.goto("/");
  await expect(page.getByRole("button", { name: "Reject analytics" })).toBeVisible();
  expect(analyticsScriptRequests).toBe(0);
  expect(collectionRequests).toBe(0);

  await page.getByRole("button", { name: "Reject analytics" }).click();
  await expect(
    page.getByRole("button", { name: "Open analytics privacy choices" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Open analytics privacy choices" }),
  ).toBeVisible();

  expect(analyticsScriptRequests).toBe(0);
  expect(collectionRequests).toBe(0);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("mmf-analytics-consent-v1")))
    .toBe("denied");
});

test("loads analytics only after acceptance and records withdrawal as denied", async ({
  page,
}) => {
  let analyticsScriptRequests = 0;
  let collectionRequests = 0;

  await page.route("https://www.googletagmanager.com/**", async (route) => {
    analyticsScriptRequests += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(Array.from(arguments));};",
    });
  });
  await page.route("https://www.google-analytics.com/**", async (route) => {
    collectionRequests += 1;
    await route.abort();
  });

  await page.goto("/");
  await page.getByRole("button", { name: "Accept analytics" }).click();

  await expect.poll(() => analyticsScriptRequests).toBe(1);
  await expect
    .poll(() =>
      page.evaluate(() =>
        (window.dataLayer || []).some(
          (entry) =>
            Array.isArray(entry) &&
            entry[0] === "consent" &&
            entry[1] === "update" &&
            entry[2]?.analytics_storage === "granted",
        ),
      ),
    )
    .toBe(true);

  await page.getByRole("button", { name: "Open analytics privacy choices" }).click();
  await page.getByRole("button", { name: "Reject analytics" }).click();

  await expect
    .poll(() =>
      page.evaluate(() =>
        (window.dataLayer || []).some(
          (entry) =>
            Array.isArray(entry) &&
            entry[0] === "consent" &&
            entry[1] === "update" &&
            entry[2]?.analytics_storage === "denied",
        ),
      ),
    )
    .toBe(true);

  expect(collectionRequests).toBe(0);
  analyticsScriptRequests = 0;
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Open analytics privacy choices" }),
  ).toBeVisible();
  expect(analyticsScriptRequests).toBe(0);
  expect(collectionRequests).toBe(0);
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("mmf-analytics-consent-v1")))
    .toBe("denied");
});
