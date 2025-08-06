

import {test, expect} from '@playwright/test';


//we are storing the login info as a javascript object we get it as a json object under the payload in network tab
//for javascript objs properties dont need double quotes
const loginPayLoad = {
    userEmail: 'anshika@gmail.com',
    userPassword: 'Iamking@000'
};
 
test.only( 'Api testing for login', async({request})=> //anonymous function
{
   const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
       data: loginPayLoad,
       headers: {
           'Content-Type': 'application/json'
       }
    });
    expect(loginResponse.ok()).toBeTruthy();
    // const loginResponseJson = await loginResponse.json(); //here an action is performing 
    // const token = loginResponseJson.token; //here we are just parsing so no need for await 
    // console.log(token);
   
    
 
});
 
 
test('End to end - Order Placement', async ({ page }) => {
    const products = page.locator('.card-body');
    const productName = 'IPHONE 13 PRO';
    const email = 'jesnasusan02@gmail.com';
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('[formcontrolname="userEmail"]').fill(email);
    await page.locator('[formcontrolname="userPassword"]').fill("*Aegon09");
    await page.locator('#login').click();
    await page.waitForLoadState('networkidle');
    console.log(await page.locator('.card-body b').allTextContents());
    const count = await products.count();
    for(let i=0;i<count;i++){
        if (await products.nth(i).locator('b').textContent() === productName){
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.getByRole('button', { name: '   Cart' }).click();
    await page.locator("div li").last().waitFor(); //wait for doesnt work for multiple elements so


    const bool = await page.locator("h3:has-text('IPHONE 13 PRO')").isVisible(); //isVisible doesn't have auto-wait mech so we need to explicitly wait till the page loads
    expect (bool).toBeTruthy();

    await page.locator('button:has-text("Checkout")').click();
    await expect(page.locator(".item__title:has-text('IPHONE 13 PRO')")).toBeVisible();

    await page.locator('input[type="text"]').nth(1).fill("890");
    await page.locator('input[type="text"]').nth(2).fill("Jesna Susan Reji");
    await page.locator('[placeholder*="Country"]').pressSequentially("ind");
    // wait for the dropdown box to come visible 
    const dropdown = page.locator('.ta-results')
    await dropdown.waitFor();
    const count3 = await dropdown.locator('button').count();
    for(let i=0;i<count3;i++){
        if(await dropdown.locator('button').nth(i).textContent()===' India'){
            await dropdown.locator('button').nth(i).click();
            break;
        } 
    }
    await expect(page.locator('.user__name [type="text"]').first()).toHaveText(email);
    await page.locator('text=Place Order ').click();
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    await expect(page.locator('.hero-primary')).toBeVisible();
    const orderID = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderID);

    //to go to orders tab and verify the order is present there 
    await page.locator('button[routerlink*="myorders"]').click();
    await page.locator('tbody').waitFor();
    const rows = await page.locator('tbody tr').count();
    let flag2: boolean = false;
    for (let i=0;i<rows;i++){
        const order = await page.locator('tbody tr').nth(i).locator('th').textContent() ?? "";
        if(orderID?.includes(order)){//trim did not work here
            flag2 = true;
            console.log("Order is present in the orders tab");
            break;
        }
    }
    expect(flag2).toBeTruthy(); 



 })