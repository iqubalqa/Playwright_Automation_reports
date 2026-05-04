import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://blazedemo.com/');
  await page.locator('select[name="fromPort"]').selectOption('San Diego');
  await page.locator('select[name="toPort"]').selectOption('New York');
  await page.getByRole('button', { name: 'Find Flights' }).click();
  await page.getByRole('row', { name: 'Choose This Flight 234 United' }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('a');
  await page.getByRole('textbox', { name: 'Address' }).click();
  await page.getByRole('textbox', { name: 'Address' }).fill('b');
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('c');
  await page.getByRole('textbox', { name: 'State' }).click();
  await page.getByRole('textbox', { name: 'State' }).fill('d');
  await page.getByRole('textbox', { name: 'Zip Code' }).click();
  await page.getByRole('textbox', { name: 'Zip Code' }).fill('12345');
  await page.locator('#cardType').selectOption('amex');
  await page.getByRole('textbox', { name: 'Credit Card Number' }).click();
  await page.getByRole('textbox', { name: 'Credit Card Number' }).fill('45434365465767676676');
  await page.getByRole('textbox', { name: 'Credit Card Number' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Credit Card Number' }).fill('1093847635746253');
  await page.getByRole('textbox', { name: 'Name on Card' }).click();
  await page.getByRole('textbox', { name: 'Name on Card' }).fill('john doe');
  await page.getByRole('checkbox', { name: 'Remember me' }).check();
  await page.getByRole('button', { name: 'Purchase Flight' }).click();
  await page.getByRole('heading', { name: 'Thank you for your purchase' }).click();
});