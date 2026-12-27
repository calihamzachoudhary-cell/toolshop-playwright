// Import Playwright's test runner (test) and assertion library (expect)
import { test, expect } from '@playwright/test';

// Define a test. ⚠️ The name says "homepage loads", but it tests search, so rename it

test('search with an invalid result', async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com');
    await expect(page).toHaveTitle(/Practice Software Testing - Toolshop - v5.0/);
    const searchbox = page.getByTestId("search-query")
    const invalid_name = "xynwssd"
    await searchbox.pressSequentially(invalid_name)
    const searchDone = page.waitForResponse(r => r.url().includes('/products/search'));
    const searchbutton = page.getByTestId("search-submit")
    searchbutton.click()

    await expect(page.getByTestId('search-result-count')).toContainText(` 0 products found for '${invalid_name}'`);



})

test('homepage loads', async ({ page }) => {

    // Open the site. ⚠️ Use '/' instead: baseURL is already set in the config
    await page.goto('https://practicesoftwaretesting.com');

    // Check the tab title. ⚠️ "v5.0" breaks when the site updates, so use /Toolshop/
    await expect(page).toHaveTitle(/Practice Software Testing - Toolshop - v5.0/);

    // Find the search box by its data-test="search-query" (no await: this only describes the element)
    const searchbox = page.getByTestId("search-query")

    // Type "pliers" one key at a time. ⚠️ fill("pliers") is faster and standard
    await searchbox.pressSequentially("pliers")

    // Start listening for the search API response BEFORE clicking, so it isn't missed
    const searchDone = page.waitForResponse(r => r.url().includes('/products/search'));

    // Find the search button by its data-test="search-submit"
    const searchbutton = page.getByTestId("search-submit")

    // Click search. ⚠️ Missing await, so it should be: await searchbutton.click();
    searchbutton.click();

    // Wait until the search API has responded (results data has arrived)
    await searchDone

    // Wait until the caption shows "Searched for: pliers" (the results are now on screen)
    await expect(page.getByTestId('search-caption')).toContainText('pliers');

    // Find the result counter, e.g. "4 products found for 'pliers'"
    const count = page.getByTestId("search-result-count");

    // Check the counter is visible. ⚠️ Not needed: toContainText already waits for visibility
    await expect(count).toBeVisible()

    // Check the counter text mentions the search term
    await expect(count).toContainText("products found for 'pliers'")

    // ⚠️ Duplicate of the visibility check above, so delete it
    await expect(count).toBeVisible()

    // Find all product name elements. ⚠️ Rename to productNames (camelCase, clearer)
    const total_products = page.getByTestId("product-name")

    // Check exactly 4 products are shown (retries until true or it times out)
    await expect(total_products).toHaveCount(4);

    // Read the text of every product name. This returns a Promise, which is awaited in the loop below
    const products = total_products.allInnerTexts()

    // Loop over each name (await the Promise to get the array of strings)
    for (const name of await products) {

        // Check the name contains "pliers", ignoring case (plain expect: no await needed on a string)
        expect(name.toLowerCase()).toContain("pliers")
    }
});