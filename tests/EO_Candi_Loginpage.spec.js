const {test, expect} = require('@playwright/test')
test('EO-Candidate Login page', async({page})=>{

    await page.goto('https://qa-exam.hostexam.net/account/login?returnUrl=%2Fdashboard%2Fstatistics');
const logo = page.getText('EXAMONLINE');
await expect(logo).toBeVisible();

});