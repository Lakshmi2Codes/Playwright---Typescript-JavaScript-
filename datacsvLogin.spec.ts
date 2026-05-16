import { test } from "@playwright/test";
import { parse } from "csv-parse/sync";
import fs from 'fs';
import path from 'path';

// absolute path
let value:any[] = parse(
fs.readFileSync(
path.join(__dirname, "../../Utils/credentials.csv")
),
{columns: true, skip_empty_lines: true
});
test.describe.serial('Salesforce Login using CSV', () => {
for(let login of value)
test(`Learn to read CSV file ${login.testCaseId}`, async ({ page }) => {
await page.goto('https://login.salesforce.com/?locale=in');
await page.locator('#username').fill(login.username);
await page.locator('#password').fill(login.password);
await page.locator('#Login').click();
await page.waitForTimeout(2000); });

});
