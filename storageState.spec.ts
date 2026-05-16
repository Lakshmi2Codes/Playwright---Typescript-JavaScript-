import { test } from "@playwright/test";

test('Login to Salesforce and save storage state', async ({ page }) => {
    await page.goto('https://login.salesforce.com/');
    await page.locator('#username').fill('dilipkumar.rajendran@testleaf.com');
    await page.locator('#password').fill('TestLeaf@2025');
    await page.locator('#Login').click();
    await page.waitForTimeout(12000);
    // Save storage state to JSON file
    await page.context().storageState({ path: 'data/salesforce.json' });
});
