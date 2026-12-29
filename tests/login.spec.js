const { test, expect } = require('@playwright/test');

// These are public practice credentials displayed on Sauce Demo's login page.
const VALID_PASSWORD = 'secret_sauce';
const LOCKED_MESSAGE = 'Epic sadface: Sorry, this user has been locked out.';
const WRONG_PASSWORD_MESSAGE = 'Epic sadface: Username and password do not match any user in this service';

async function login(page, username, password) {
  await page.goto('/');
  await page.getByPlaceholder('Username', { exact: true }).fill(username);
  await page.getByPlaceholder('Password', { exact: true }).fill(password);
  await page.locator('input[type="submit"], button[type="submit"]').click();
}

async function expectRejectedLogin(page, expectedMessage) {
  // Match the actual visible error text exactly, not merely the presence of any error.
  await expect(page.getByText(expectedMessage, { exact: true })).toBeVisible();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.getByPlaceholder('Username', { exact: true })).toBeVisible();
}

test('standard_user reaches the product inventory', async ({ page }) => {
  await login(page, 'standard_user', VALID_PASSWORD);
  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
  await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
});

test('locked_out_user is refused with the locked-account message', async ({ page }) => {
  await login(page, 'locked_out_user', VALID_PASSWORD);
  await expectRejectedLogin(page, LOCKED_MESSAGE);
});

test('standard_user with a wrong password is refused with the credential error', async ({ page }) => {
  await login(page, 'standard_user', 'wrong_demo_password');
  await expectRejectedLogin(page, WRONG_PASSWORD_MESSAGE);
});
