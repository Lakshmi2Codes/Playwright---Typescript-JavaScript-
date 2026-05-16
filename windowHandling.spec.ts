import { test, expect } from '@playwright/test';

test('Handle windows in LeafGround', async ({ page, context }) => {
    // Open website
    await page.goto('https://www.leafground.com/window.xhtml');
    let parentWindow = context.waitForEvent('page');
    console .log("Parent page title:", await page.title());
    // 1. Click Open button and wait for child window
    await page.locator("//span[text()='Open']").click();
    const childWindow = await parentWindow;
    // 2. Switch to child page
    await childWindow.waitForLoadState();
    console.log("Child page title:", await childWindow.title());
    // 3. Enter message in child page
    await childWindow.getByPlaceholder('Search...').fill('Hello Playwright');
    // 4. Close child page
    await childWindow.close();
    // 5. Bring focus back to parent page
    await page.bringToFront();
    // 6. Click Open Multiple in main page
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.locator("//span[text()='Open Multiple']").click()
    ]);
    await page.waitForTimeout(3000);
    console.log("Total pages opened:", context.pages().length);
});