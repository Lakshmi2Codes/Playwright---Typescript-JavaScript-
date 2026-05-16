import test, { expect } from "@playwright/test";

test('Learn to handle JS Prompt Alert', async ({ page }) => {
    page.on('dialog', async (alert) => {
        // page.on is an event listener to listen for user interaction like click to capture the alert
        const message = alert.message()
        console.log("Alert message:", message);
        const alertType = alert.type()
        console.log("Alert type:", alertType);
        if (alertType === 'confirm') {
            await alert.accept()  // to click OK button
        } else if (alertType === 'prompt') {
            await alert.accept('Playwright')  // enter text and click OK
        } else {
            await alert.accept()  // to click OK for simple alert
        }
    })
    // Navigate to the URL
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')

    // Click on JS Prompt button
    await page.locator("button[onclick='jsPrompt()']").click()
    await page.waitForTimeout(2000)

    // Verify the result message contains the entered text
    const result = page.locator('#result')
    await expect(result).toHaveText('You entered: Playwright')
    console.log("Result on page:", await result.textContent());

})
