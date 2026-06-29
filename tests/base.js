import { test, expect, Page } from "playwright/test";


export async function login(page,userEmail,password){
    await page.goto(" https://eventhub.rahulshettyacademy.com")
    await page.getByRole("link",{name:"Register"}).waitFor()
    await page.getByPlaceholder("you@email.com").fill(`${userEmail}`)
    await page.getByLabel("Password").fill(`${password}`)
    await page.getByRole("button",{name:"Sign In"}).click()
}


