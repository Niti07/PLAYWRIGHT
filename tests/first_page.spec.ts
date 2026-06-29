import { test, expect, Page , request} from "playwright/test";
const payload={userEmail:"nitideepaktyagi@gmail.com",userPassword:"Iamking@1"};
let token:any;

test.beforeAll(async()=>{

    const apiConetxt=await request.newContext();
    const response=await apiConetxt.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
        data:payload
    })
    await expect(response.ok()).toBeTruthy();
    const resJson=await response.json();
    token=resJson.token;

})


// Author_Name-Niti Tygai
test("Login Page with Incorrect Credentials and Verify Error Message", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learn");
    await page.locator(`.checkmark`).first().click();
    await page.locator('input[name="signin"]').click();
    await expect(page.locator('div[style*="block"]')).toBeVisible();
    const errorMessage = await page.locator('div[style*="block"]').textContent();
    expect(errorMessage).toContain("Incorrect");
    await page.locator('#password').fill("Learning@830$3mK2");
    await page.locator('input[name="signin"]').click();
});

// Author_Name-Niti Tygai
test("Login Page with valid Credentials and get first Product name", async ({ page }) => {
    
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client/");
    // await page.locator('#username').fill("rahulshettyacademy");
    // await page.locator('#password').fill("Learning@830$3mK2");


    await page.locator(`.checkmark`).first().click();
    await page.locator('input[name="signin"]').click();
    await page.waitForLoadState('load');
    const firstProductName = await page.locator(`.card-body a`).first().textContent();
    console.log(firstProductName);
});

// Author_Name-Niti Tygai
test("UI Controls", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2");
    await page.locator(`.customradio span`).last().click();
    await page.locator(`#okayBtn`).click();
    await page.locator(`select.form-control`).selectOption("consult");
    await page.locator(`.checkmark`).first().click();
    await page.locator('#terms').click();
    await expect(page.locator(`#terms`)).toBeChecked();
    await page.locator('input[name="signin"]').click();
    await page.waitForLoadState('load');
    const firstProductName = await page.locator(`.card-body a`).first().textContent();
    console.log(firstProductName);
});

// Author_Name-Niti Tygai
test("Blinking Links", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await (expect(page.locator('a[href*="documents-request"]'))).toHaveAttribute("class", "blinkingText");
    await (expect(page.locator('a[href*="hire.com"]'))).toHaveAttribute("class", "blinkingText");   
});

// Author_Name-Niti Tygai
test("Handle child windows", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await (expect(page.locator('a[href*="documents-request"]'))).toHaveAttribute("class", "blinkingText");
    await (expect(page.locator('a[href*="hire.com"]'))).toHaveAttribute("class", "blinkingText");      
    const [newPage]=await Promise.all([
        page.waitForEvent('popup'),
        page.locator('a[href*="documents-request"]').click()
    ])
        await expect(newPage).toHaveTitle("RS Academy")
        const text = await newPage.locator("a[href*='mail']").textContent();
        const email=text?.split('@')[1].split(' ')[0];
        if(email!=null)
          await page.locator('#username').fill(email);
        await page.locator('#username').inputValue().then(text=>console.log(text));

});

