import { test, expect } from "@playwright/test";

test.describe("Hooks and Groups demo", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://saucedemo.com/");

    // to see the actions in playwright inspector
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Home page test", async ({ page }) => {
    await page.click("data-test=add-to-cart-sauce-labs-backpack");
    await page.click("data-test=add-to-cart-sauce-labs-bike-light");
    await page.locator('[data-test="item-1-title-link"]').click();
    await page.locator('[data-test="add-to-cart"]').click();
    await page.click(".shopping_cart_link");
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
  });

  test("logout test", async ({ page }) => {
    await page.click("#react-burger-menu-btn");
    await page.click("#logout_sidebar_link");
    await expect(page).toHaveURL("https://www.saucedemo.com/");
  });
});
