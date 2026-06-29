import { test, expect, Page } from "playwright/test";
import {login} from "./base.js";

let userEmail="niti.tyagi@gmail.com";
let password="Testing@121";

// Author_Name-Niti Tygai

test("LogIn",async({page})=>{
    login(page,userEmail,password)
    await page.getByRole("link",{name:"Browse Events →"}).waitFor()
    await expect(page.locator(`span[title="${userEmail}"]`)).toBeVisible()
    await expect(page.locator(`#logout-btn`)).toBeVisible()
})

// Author_Name-Niti Tygai

test("Create a new event",async({page})=>{
    login(page,userEmail,password)
    await page.getByRole("button",{name:"Admin"}).click()
    await page.locator('a[href*="admin/events"]').first().click()
    await page.getByRole("button",{name:"+ Add Event"}).waitFor()
    await page.locator('#event-title-input').fill("Karaoke")
    await page.locator('div textarea').fill("Karaoke event for music lovers")
    await page.getByLabel("Category").selectOption("Concert")
    await page.getByRole("textBox",{name:"City"}).fill("New York");
    await page.getByRole("textBox",{name:"Venue"}).fill("Newyork Event Hall");
    await page.locator('div[class*="flex"] input[id="event-date-&-time"]').pressSequentially("12-12-2026-12:05")
    await page.locator('div[class*="flex"] input[id="price-($)"]').pressSequentially('150')
    await page.locator('#total-seats').pressSequentially('2')
    await page.getByRole("button",{name:"+ Add Event"}).click()

})

//seatsBeforeBooking
// Author_Name-Niti Tygai

test("seatsBeforeBooking",async({page})=>{
        login(page,userEmail,password)
        await page.locator("div[class*='items-center'] a[href*='events']").first().click();
        await page.locator("#event-card").first().waitFor()
        await page.locator(`//h3[contains(text(),"World Tech Summit")]`).click()
        const ticketPrice=await page.locator(`//h3[text()='World Tech Summit']//ancestor::*[@id="event-card"]//p[contains(text(),"$")]`).textContent()
        const availableSeats=await page.locator(`//h3[text()='World Tech Summit']//ancestor::*[@id="event-card"]//div[contains(@class,'tems-center')]//span`).textContent()
        await expect(ticketPrice).toContain("$")
        await expect(availableSeats).toContain("seats available")
        await page.locator(`//h3[text()='World Tech Summit']//ancestor::*[@id="event-card"]//div[contains(@class,'tems-center')]//a`).click();
})

