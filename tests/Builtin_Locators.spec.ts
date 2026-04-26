import {test, expect,Locator} from '@playwright/test';
import { text } from 'stream/consumers';

test('builin locatiors',async({page})=>{
await page.goto('https://www.nopcommerce.com/en');

//1. getbyAltText('alt text value')-
// defines image based on Alt Attribute
//Used only when image suports Alt text such as image, area Elements.
const logo:Locator=page.getByAltText('nopCommerce');
await expect(logo).toBeVisible();


//2.getbyText('text value')-
//Find element by text it contains, you can match by substring, exact string, or regular expression.
//Used this locator to find non interactive elements like div,span,p,h1-h6 etc.
/*
const text:Locator=page.getByText('Free and open-source eCommerce platform'); //Full tring
expect(text).toBeVisible();
*/
/*
const text:Locator=page.getByText('Free and open-source'); //Substring
expect(text).toBeVisible();
*/
expect(page.getByText(/Free and open-source eCommerce platform/i)).toBeVisible(); //Regular Expression


//3.getByRole(rolename,{any property name = 'value'})- Role is not an attribute but its an accessibility attribute.
//Role inclusdes buttons,links,checkbox,radiobutton, dropdown, list boxes etc(here we can perform an actions) elements then we can directly locate that element by using getByRole() method.
//For interactive elements like button,link,a,heading lists, table, lists input, select,textarea, we should prefer getByRole() locator.
 //page.getByRole("link",{name:'Register'}).click();
 //await expect(page.getByRole("heading",{name:'Register'})).toBeVisible();

//4.getByLabel('label text value')-
//Used to locate the form fields(input,textarea,select) which are associated with label element.

await page.getByLabel('First name:').fill("john");
await page.getByLabel('Last name:').fill("wick");
await page.getByLabel('Email:').fill("abc@gmail.com");


   
})