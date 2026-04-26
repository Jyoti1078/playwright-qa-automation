//List of all builtin locators

/*
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/


import {test,expect} from '@playwright/test';

test('buildin locators',async({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

//getByAltText('AltText-attribute value')- Identifies images and other elements by their alt text.
// any element having Alt attribute then we can directly locate that element by using getByAltText() method.
    const logo = await page.getByAltText('company-branding');
        await expect(logo).toBeVisible();

//getByPlaceholder('placeholder attribute text')- 
// any input field having placeholder attribute then we can directly locate that element by using getByPlaceholder() method.
await page.getByPlaceholder('Username').fill('Admin');
await page.getByPlaceholder('Password').fill('admin123');

//getByRole(rolename,{any property name = 'value'})- 
// we have buttons,links,checkbox,radiobutton etc(here we can perform an actions) elements then we can directly locate that element by using getByRole() method.
//For interactive elements like button,link,a, input, select,textarea, we should prefer getByRole() locator.
await page.getByRole('button', {type:'submit'}).click();

//getByText('text value')-
// any element having text then we can directly locate that element by using getByText() method.
//Find an element by the text it contains, you can match by substring, exact string, or regular expression.
// Used this locator to find non interactive elements like div,span,p,h1-h6 etc.
/*
const name=await page.locator('//p[@class="oxd-userdropdown-name"]').textContent();
await page.getByText(name).toBeVisible();
*/



})
