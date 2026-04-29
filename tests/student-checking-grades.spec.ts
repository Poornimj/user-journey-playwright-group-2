import { test, expect } from '@playwright/test';

test('Student checks grades flow', async ({ page }) => {
  // Step 3: Login
  await page.goto('https://www.saucedemo.com/');
  await page.fill('[data-test="username"]', 'standard_user');
  await page.fill('[data-test="password"]', 'secret_sauce');
  await page.click('[data-test="login-button"]');
  await expect(page).toHaveURL(/inventory/);

  // Step 4: View grades (products page)
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');

  // Step 5: Understand result
  await page.click('text=Sauce Labs Backpack');
  await expect(page.locator('[data-test="inventory-item-name"]')).toBeVisible();
});