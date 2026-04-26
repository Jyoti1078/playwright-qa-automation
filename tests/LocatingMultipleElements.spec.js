import {test,expect} from '@playwright/test';

test('Multiple elements', async ({page})=>{

    await page.goto('https://www.demoblaze.com/');
    

  /*
       //capture all the available links present on the webpage

    const Alllinks = await page.$$('a'); 
        //$$ is used to capture multiple elements
        //"a" tag is used to capture all the links present on the webpage
        //Print text of each link
     for(const link of Alllinks){
       const linkText = await link.textContent();
       console.log('linkText:',linkText);

        //'link of Alllinks' - addressing each links from Alllinks array
     }
        */

         //list all the products name present on the home page
         
    page.waitForSelector('//div[@id="tbodyid"]//h4/a'); //sometimes page load time is more so to avoid that we use waitForSelector method
    const Allproducts = await page.$$('//div[@id="tbodyid"]//h4/a');
    for(const product of Allproducts){
    const productName = await product.textContent();
    console.log('productName:',productName);              
    }

});