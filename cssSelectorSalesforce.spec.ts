import test from "@playwright/test";

test('launch browser using page fixture',async({page})=>{
    await page.goto('https://login.salesforce.com/?locale=in')
    console.log(await page.title())
    console.log(page.url());
    //await page.waitForTimeout(12000)
    await page.waitForLoadState('domcontentloaded')
await page.locator('[id="username"]').fill('dilipkumar.rajendran@testleaf.com')
   await page.locator('input[id="password"]').fill('TestLeaf@2025')
   await page.locator('input[id="Login"]').click()
    await page.locator('.slds-icon-waffle').click()
})
