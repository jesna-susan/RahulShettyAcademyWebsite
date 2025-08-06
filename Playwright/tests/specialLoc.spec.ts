import {test,expect} from '@playwright/test';

test('playwright special locators', async ({page})=>{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel('Check me out if you Love IceCreams!').check();
    await page.getByLabel('Employed').click();
    await page.getByLabel("Gender").selectOption("Female"); //can use selectoption only when its under select tag
    await page.getByPlaceholder("Password").fill("*Aegon09");
    await page.getByRole('button', { name: 'Submit' }).click(); //button with name Submit on top
    await page.getByText('Success! The Form has been submitted successfully!').waitFor(); //wait for the text to appear
    const successMessage = await page.getByText('Success! The Form has been submitted successfully!').isVisible();
    expect(successMessage).toBeTruthy(); //check if the success message is present
    await page.getByRole('link',{name: 'Shop'}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();



})
    