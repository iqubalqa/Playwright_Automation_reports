import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/password-new');
  await page.getByRole('textbox', { name: 'Enter your email address' }).click();
  await page.getByRole('textbox', { name: 'Enter your email address' }).fill('email@example.com');
  await page.getByRole('textbox', { name: 'Passsword' }).click();
  await page.getByRole('textbox', { name: 'Passsword' }).fill('password123');
//   await page.getByRole('textbox', { name: 'Passsword' }).press('Tab');
  await page.getByRole('textbox', { name: 'Confirm Password' }).fill('password123');
  await page.getByRole('button', { name: 'Save New Password' }).click();
});