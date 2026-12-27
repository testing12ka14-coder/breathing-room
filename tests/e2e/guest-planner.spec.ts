import { test, expect, type Page } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const summaryValue = (page: Page, index: number) =>
  page.locator(".summary .metric strong").nth(index);

// The budget restore input and the toolkit restore input share a label, so
// scope to the panel that also contains the budget "Full data backup" button.
const budgetRestoreInput = (page: Page) =>
  page
    .locator("section.panel")
    .filter({ has: page.getByRole("button", { name: "Full data backup" }) })
    .locator('input[type="file"]');

async function waitForClientReady(page: Page) {
  // The analytics banner/privacy button only renders after the client
  // component hydrates, so their visibility proves React is interactive.
  await expect(
    page.getByRole("button", {
      name: /Reject analytics|Open analytics privacy choices/,
    }),
  ).toBeVisible();
}

async function openGuestPlanner(page: Page) {
  await page.goto("/");
  const reject = page.getByRole("button", { name: "Reject analytics" });
  await expect(reject).toBeVisible();
  await reject.click();
  await expect(
    page.getByRole("button", { name: "Open analytics privacy choices" }),
  ).toBeVisible();
  await expect(page.locator("#income")).toBeVisible();
}

test.beforeEach(async ({ page }) => {
  await openGuestPlanner(page);
});

test("calculates remaining cash flow from income, expenses and savings", async ({
  page,
}) => {
  await page.locator("#income").fill("5000");
  await page.locator("#savings").fill("500");
  await page.locator("#expense-housing").fill("1000");
  await page.locator("#expense-groceries").fill("500");

  await expect(summaryValue(page, 0)).toHaveText("$5,000.00");
  await expect(summaryValue(page, 1)).toHaveText("$1,500.00");
  await expect(summaryValue(page, 2)).toHaveText("$3,000.00");

  await expect(
    page.locator(".dashboard-kpi").first().locator("strong"),
  ).toHaveText("$3,000.00");
});

test("saves the guest budget to this device and restores it after reload", async ({
  page,
}) => {
  await page.locator("#income").fill("6200");
  await page.locator("#expense-housing").fill("1800");

  await page.getByRole("button", { name: "Save my budget" }).click();
  await expect(page.locator("div.toast")).toContainText(
    "Budget saved on this device",
  );

  await page.reload();
  await waitForClientReady(page);

  await expect(page.locator("#income")).toHaveValue("6200");
  await expect(page.locator("#expense-housing")).toHaveValue("1800");
  await expect(summaryValue(page, 2)).toHaveText("$4,400.00");
});

test("currency change updates display only and keeps stored numbers", async ({
  page,
}) => {
  await page.locator("#income").fill("5000");
  await page.locator("#expense-housing").fill("1200");

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByLabel("Display currency").selectOption("PKR");

  await expect(page.getByLabel("Display currency")).toHaveValue("PKR");
  await expect(page.locator("#income")).toHaveValue("5000");
  await expect(page.locator("#expense-housing")).toHaveValue("1200");
  await expect(page.locator("div.toast")).toContainText(
    "Existing numbers were not converted",
  );
  await expect(summaryValue(page, 0)).toContainText("PKR");
  await expect(summaryValue(page, 0)).toContainText("5,000");
});

test("exports a full backup and restores its budget values", async ({
  page,
}, testInfo) => {
  await page.locator("#income").fill("7100");
  await page.locator("#expense-housing").fill("2100");

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Full data backup" }).click(),
  ]);
  await expect(page.locator("div.toast")).toContainText(
    "backup has been downloaded",
  );

  const backupPath = join(testInfo.outputDir, download.suggestedFilename());
  await download.saveAs(backupPath);

  await page.locator("#income").fill("9900");
  page.once("dialog", (dialog) => dialog.accept());
  await budgetRestoreInput(page).setInputFiles(backupPath);

  await expect(page.locator("#income")).toHaveValue("7100", {
    timeout: 20_000,
  });
  await expect(page.locator("#expense-housing")).toHaveValue("2100");
});

test("rejects a malformed backup without changing the current budget", async ({
  page,
}, testInfo) => {
  await page.locator("#income").fill("5000");

  await mkdir(testInfo.outputDir, { recursive: true });
  const malformedPath = join(testInfo.outputDir, "malformed-backup.json");
  await writeFile(
    malformedPath,
    JSON.stringify({
      app: "MY MONEY FLOW",
      version: 1,
      data: { "br-budget": "not-json", "br-history": "[]" },
    }),
  );

  await budgetRestoreInput(page).setInputFiles(malformedPath);

  await expect(page.locator("div.toast")).toContainText("couldn't restore", {
    timeout: 10_000,
  });
  await expect(page.locator("#income")).toHaveValue("5000");
  await expect(summaryValue(page, 0)).toHaveText("$5,000.00");
});
