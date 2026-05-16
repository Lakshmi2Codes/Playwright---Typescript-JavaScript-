import { test, expect } from '@playwright/test';
import credentials from '../../Utils/credentials.json';
test.describe.serial('Salesforce Login Tests using JSON data', () => {
for (const user of credentials.users) {
  test(`${user.testCaseId} - Salesforce Login Test`, async ({ page }) => {
    console.log(`Executing Test Case: ${user.testCaseId}`);
    await page.goto(credentials.url);
    // Enter username
    await page.fill('#username', user.username);
    // Enter password
    await page.fill('#password', user.password);
    // Click login button
    await page.click('#Login');
    // Wait for navigation / result
    // await page.waitForTimeout(2000);
    console.log(`Completed Test Case: ${user.testCaseId}`);
  });
}
});