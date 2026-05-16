import { test } from "@playwright/test";

test.use({ storageState: 'data/salesforce.json' });

test('Skip the login using storageState - Click on Leads', async ({ page }) => {
    // Replace with YOUR actual home page URL after login
    await page.goto('https://testleaf.lightning.force.com/lightning/o/UserAppMenuItem/home');
    await page.locator('(//span[text()="Leads"])[1]').click();
    await page.waitForTimeout(5000);
});

