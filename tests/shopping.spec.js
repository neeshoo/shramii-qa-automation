const { test, expect } = require('@playwright/test');

// Portfolio extension after the original three-login-test recruitment assessment.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username', { exact: true }).fill('standard_user');
  await page.getByPlaceholder('Password', { exact: true }).fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page).toHaveURL(/\/inventory\.html$/);
});

test('add and remove a backpack from the shopping cart', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
});

test('sort inventory by ascending price', async ({ page }) => {
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  const prices = page.locator('[data-test="inventory-item-price"]');
  await expect(prices.first()).toHaveText('$7.99');
  const values = (await prices.allTextContents()).map(price => Number(price.replace('$', '')));
  expect(values.length).toBeGreaterThan(1);
  expect(values.every(Number.isFinite)).toBe(true);
  expect(values).toEqual([...values].sort((a, b) => a - b));
});

test('complete a checkout with synthetic customer information', async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Test');
  await page.locator('[data-test="lastName"]').fill('Customer');
  await page.locator('[data-test="postalCode"]').fill('12345');
  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
  await page.locator('[data-test="finish"]').click();
  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(page.getByText('Thank you for your order!', { exact: true })).toBeVisible();
});

test('logout returns to login and prevents direct inventory access', async ({ page }) => {
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await expect(page.getByPlaceholder('Username', { exact: true })).toBeVisible();
  await page.goto('/inventory.html');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByPlaceholder('Username', { exact: true })).toBeVisible();
});
