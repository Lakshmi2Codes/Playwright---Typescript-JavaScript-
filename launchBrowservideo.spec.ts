// ✅ Correct way — use page fixture
import { test, expect } from '@playwright/test';

test('launch browser', async ({ page }) => {
  await page.goto('https://leaftaps.com/opentaps/control/login')
  await page.waitForTimeout(3000)
})

test('launch firefox browser', async ({ page }) => {
  await page.goto('https://login.salesforce.com/')
})

test('launch webkit browser', async ({ page }) => {
  await page.goto('https://www.amazon.com/')
})