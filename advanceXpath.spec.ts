import test from "@playwright/test";

test('launch browser using page fixture',async({page})=>{
    await page.goto('https://login.salesforce.com/?locale=in')
    console.log(await page.title())
    console.log(page.url());
    //await page.waitForTimeout(12000)
await page.waitForLoadState('domcontentloaded')
    //  Elder Sibling to Younger Sibling
    await page.locator('//label[@for="username"]/following-sibling::div//input[@id="username"]')
  .fill('dilipkumar.rajendran@testleaf.com')
    //Younger Sibling to Younger Sibling
await page.locator('//input[@id="password"]/preceding-sibling::label[@for="password"]')
  .fill('TestLeaf@2025')  
  //  Elder Cousin to Younger Cousin
  await page.locator('//label[@for="password"]/following::input[@id="Login"]').click()
})