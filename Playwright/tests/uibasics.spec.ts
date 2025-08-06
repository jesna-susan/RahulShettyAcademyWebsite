import {test, expect} from '@playwright/test';

test('title', async ({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.google.com/');
});

test('title2',async ({page})=>{
    await page.goto("https://www.google.com/");
    //verify title
    await expect(page).toHaveTitle("Google");
    //css selectors and fill option
    await page.locator("[title='Search']").fill("playwright");    

})

test('title3', async({page})=>{
    const password = page.locator('#password');
    await page.goto("https://www.saucedemo.com/") 
    await page.locator('#user-name').fill("standard_user");
    await page.locator('#password').fill("oops");
    await page.locator('[value=Login]').click();
    //if after login it will take a few seconds for error block to appear playwright will wait until the element becomes visible
    console.log(await page.locator('[data-test="error"]').textContent());
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface');
    //instead of writing the same locator again we can assign it to a variable
    await password.fill(""); //clear the existing content
    await password.fill("secret_sauce");
    await page.locator('[value=Login]').click();
    console.log(await page.locator('#item_4_title_link .inventory_item_name').textContent());
    //same selector multiple items then 
    console.log(await page.locator('.inventory_item_name').nth(2).textContent()); //third 
    console.log(await page.locator('.inventory_item_name').first().textContent());  //first
    console.log(await page.locator('.inventory_item_name').last().textContent()); //last
    //get all the product titles
    const productName = page.locator('.inventory_item_name');
    console.log(await productName.allTextContents());  //auto wait doesn't really work here if page takes time to load(reason in doc)
})

test('login', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("learning");
    await page.locator("[value='Sign In']").click();
    //to select from ststic drop downs 
    await page.locator("select.form-control").selectOption("consult");
    //to select radio buttons
    await page.locator("[type='radio']").nth(1).click();
    await page.locator('#okayBtn').click();
    await page.locator('#terms').click();
    await page.locator('#terms').uncheck();
    //await is needed while performing an action that is why we used await inside the expect in the below statement
    //tobefalsy is just true or false and not an action 
    expect (await page.locator('#terms').isChecked()).toBeFalsy();
    //assertion to check whether radio button is checked
    await expect(page.locator("[type='radio']").nth(1)).toBeChecked();
    //to print that as an output 
    console.log(await page.locator("[type='radio']").nth(1).isChecked());
    //that blinking text is due to the class that the developer gave so we check if it is present 
    await expect(page.locator('[href*="documents-request"]')).toHaveAttribute("class","blinkingText");
    await page.locator('#signInBtn').click();
    console.log(await page.locator('.card-title a').nth(0).textContent());
    //await page.pause(); //will wait before closing your application
 })

 test('window handling', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    //this is the original context for our original page now i want a new context for the new page 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator('[href*="documents-request"]');
    
    const [newPage] = await Promise.all( //[newPage] is the return element which is an array because we are not sure how many pages the click returns
    [
    //when a new page is created in our original context this is what we do:
    context.waitForEvent('page'), //this is a listener step so it must be implemented before the event happens
    documentLink.click()
    
    ])
    const message = (await newPage.locator(".red").textContent()) ?? "";
    console.log(message);
    //the array elements will keep iterating until all the promises return fulfilled 
    const email = message.split("@");
    //email will be an array 
    const domain =  email[1].split(" ")[0]
    console.log(domain);
    await page.locator("#username").fill(domain);
    //await page.pause();
    console.log(await page.locator("#username").textContent());
 })

 test.only('End to end - Order Placement', async ({ page }) => {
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

    //this
    const productsInCart = page.locator('.infoWrap')
    const count2 = await productsInCart.count();
    console.log(count2);
    let flag: boolean = false;
    for(let i=0;i<count2;i++){
        if(await productsInCart.nth(i).locator('h3').textContent()===productName){
            flag = true;
        } 
    }
    expect (flag).toBeTruthy();

    //or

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


    await page.pause();
 })

 //same test case as above with alternate locators
 test('@Webst Client App login', async ({ page }) => {
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   
   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();
 
   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
    //wait for the cart to load
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})