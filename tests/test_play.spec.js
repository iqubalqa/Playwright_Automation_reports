const {test, expect} = require('@playwright/test');

test('test_play', async ({page}) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await expect(page).toHaveTitle('Test Login | Practice Test Automation');





})