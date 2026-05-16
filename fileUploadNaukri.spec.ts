import { test } from '@playwright/test';
import path from 'path';

test('Upload resume in Naukri', async ({ page }) => {

  // Step 1: Login to URL
  await page.goto('https://www.naukri.com/registration/createAccount');
  // Step 2: Click on "I'm experienced"
  await page.getByText("I'm experienced").click();
  // Step 3: Upload file using setInputFiles()
 const filePath = path.join(__dirname,'../Utils/Lakshmi Mohan Resume.pdf');
  await page.setInputFiles('input[type="file"]', filePath);
  console.log(__dirname);
  // Wait to see upload result
  await page.waitForTimeout(5000);
});
