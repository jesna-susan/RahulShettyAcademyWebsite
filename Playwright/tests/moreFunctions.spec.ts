import {test, expect} from '@playwright/test';

//go forward and backward in browser history
//handle popups
//iframe
test('more actions',async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();
    page.on('dialog', async dialog => {
        console.log(dialog.message());
        await dialog.accept();
    });
    await page.locator('#confirmbtn').click();
    await page.locator('#mousehover').hover();
    const framesPage = page.frameLocator('#courses-iframe');
    await framesPage.locator('li a[href*="lifetime-access"]:visible').click();
    const text = await framesPage.locator('.text h2').textContent();
    //text content will wait till text is attached  
    console.log(text?.split(" ")[1]);
})