import { test, expect } from "@playwright/test";
import { join } from "node:path";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.getByRole("heading", { name: "Free Monthly Budget Planner" })).toBeVisible();
});

test("calculates remaining cash flow from income, expenses and savings", async ({ page }) => {
  await page.locator("#income").fill("5000");
  await page.locator("#savings").fill("500");
  await page.locator("#expense-housing").fill("1000");
  await page.locator("#expense-groceries").fill("500");

  const metrics = page.locator(".summary .metric");
  await expect(metrics.nth(0)).toContainText("5,000");
  await expect(metrics.nth(1)).toContainText("1,500");
  await expect(metrics.nth(2)).toContainText("3,000");
});

test("saves guest budget to browser storage and restores it after reload", async ({ page }) => {
  await page.locator("#income").fill("6200");
  await page.locator("#expense-housing").fill("1800");
  await page.getByRole("button", { name: "Save my budget" }).click();

  await expect(page.getByRole("status")).toContainText("Budget saved on this device");
  await page.reload();

  await expect(page.locator("#income")).toHaveValue("6200");
  await expect(page.locator("#expense-housing")).toHaveValue("1800");
  await expect(page.locator(".summary .metric").nth(2)).toContainText("4,400");
});

test("currency display change leaves stored numeric amounts unchanged", async ({ page }) => {
  await page.locator("#income").fill("5000");
  await page.locator("#expense-housing").fill("1200");
  page.once("dialog", dialog => dialog.accept());

  await page.getByLabel("Display currency").selectOption("PKR");
  await expect(page.locator("#income")).toHaveValue("5000");
  await expect(page.locator("#expense-housing")).toHaveValue("1200");
  await expect(page.getByLabel("Display currency")).toHaveValue("PKR");
  await expect(page.getByRole("status")).toContainText("Existing numbers were not converted");
});

test("exports a full backup and restores its budget values", async ({ page }, testInfo) => {
  await page.locator("#income").fill("7100");
  await page.locator("#expense-housing").fill("2100");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Full data backup" }).click();
  const download = await downloadPromise;
  const backupPath = join(testInfo.outputDir, download.suggestedFilename());
  await download.saveAs(backupPath);

  await page.locator("#income").fill("9900");
  page.once("dialog", dialog => dialog.accept());
  await page.locator('input[type="file"][accept="application/json,.json"]').setInputFiles(backupPath);

  await expect(page.getByRole("status")).toContainText("Backup restored");
  await expect(page.locator("#income")).toHaveValue("7100");
  await expect(page.locator("#expense-housing")).toHaveValue("2100");
});
