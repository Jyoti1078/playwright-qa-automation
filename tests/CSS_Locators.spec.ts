/* 
Types of CSS locators-

1. Relative CSS locators - directly can locate the element
2. Absolute CSS locators - have to write from root to locate the element

                       1) Relative css locators different syntax-
tag With Id-       tag#id     /    #id
tag with class-    tag.class   /   .class
tag with any other Attribute-    tag[attribute='value']          /   [attribute='value']
tag with class & attribute-      tag.class[attribute='value']    /   .class[attribute='value']


css locators & x pathlocators are universal in all automation tools
*/
import {test, expect, Locator} from '@playwright/test';
test('CSS locators',async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
  
    //CSS Locators by id

    //type -1 
    const searchBox:Locator = page.locator('input#small-searchterms');    
    //Here used css locator by id
    //its not an action so not used "Await"
    await searchBox.fill("tshirts");    //its an action so used "Await"

    //type -2
   // await page.locator('input#small-searchterms').fill('tshirts'); // one line statement of 20 & 23

   //type -3
   //await page.locator('#small-searchterms').fill('tshirts');   //without tag name also works

   //pause the execution for some time


   // CSS locators by class
   await page.locator('input.search-box-text').fill('tshirts'); //css locator by class name
  //await page.locator('.search-box-text').fill('tshirts');  //without tag name also works


   //css locator by any other attributes
   await page.locator("input[name=q]").fill('tshirts'); //css locator by attribute
  //await page.locator("[name='q']").fill('tshirts');  //without tag name also works


   //css locator by tag with class & attribute
   await page.locator("input.search-box-text[value='Search store']").fill('tshirts'); //css locator by class & attribut
  
    await page.waitForTimeout(3000);
});