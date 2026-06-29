import { test, expect, request } from "playwright/test";

// Author_Name-Niti Tygai
test("GET API - Fetch User Data", async () => {
    const apiContext = await request.newContext();
    
    const response = await apiContext.get("https://jsonplaceholder.typicode.com/users/1");
    
    // Verify status code
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    // Parse response JSON
    const responseData = await response.json();
    
    // Verify response contains expected data
    expect(responseData).toHaveProperty('id');
    expect(responseData).toHaveProperty('name');
    expect(responseData).toHaveProperty('email');
    
    console.log("User Data:", responseData);
});

// Author_Name-Niti Tygai
test("GET API - Fetch Product List", async () => {
    const apiContext = await request.newContext();
    
    const response = await apiContext.get("https://jsonplaceholder.typicode.com/posts?userId=1");
    
    // Verify status code
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
    
    // Parse response JSON
    const responseData = await response.json();
    
    // Verify response is an array
    expect(Array.isArray(responseData)).toBeTruthy();
    expect(responseData.length).toBeGreaterThan(0);
    
    // Verify first item has expected properties
    expect(responseData[0]).toHaveProperty('userId');
    expect(responseData[0]).toHaveProperty('title');
    expect(responseData[0]).toHaveProperty('body');
    
    console.log("Posts Count:", responseData.length);
    console.log("First Post:", responseData[0]);
});

// Author_Name-Niti Tygai
test("GET API - Verify Response Headers", async () => {
    const apiContext = await request.newContext();
    
    const response = await apiContext.get("https://jsonplaceholder.typicode.com/users");
    
    // Verify status
    expect(response.ok()).toBeTruthy();
    
    // Verify headers
    const headers = response.headers();
    expect(headers['content-type']).toContain('application/json');
    
    console.log("Response Headers:", headers);
});
