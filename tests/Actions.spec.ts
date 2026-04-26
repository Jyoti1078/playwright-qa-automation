
import {test,expect,Locator} from '@playwright/test';

                            1.//text box /text input/ input box

test('text box actions',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');

const textbox:Locator = page.locator('#name'); //located name textbox element & stored in Texbox variable
await expect(textbox).toBeVisible();  //visible or not //textbox is element passed in expect(), so await is used
await expect(textbox).toBeEnabled();  //enabled or not 

const length: string | null = await textbox.getAttribute('maxlength');  //get value of passed attribute 
expect(length).toBe('15'); //maxlength is not element so await is not used
console.log(length);

await textbox.fill('Jyoti');
console.log('text content of name textbox' + await textbox.textContent()); //returns empty value
// textContent will return entered value of that field
const enteredValue: string = await textbox.inputValue()
console.log('text content of name textbox'+ enteredValue); //returns actual value of the textbox
expect(enteredValue).toBe('Jyoti');  //validate correct value showing or not

//await page.waitForTimeout(4000);
});


                                    2.//Raido button

test.only('radio button actions',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');

const maleRadio: Locator =page.locator('#male');
await expect(maleRadio).toBeVisible();
await expect(maleRadio).toBeEnabled();

//tocheck radio button is selected or not
const CheckStatusBefore: any = await maleRadio.isChecked();
expect(CheckStatusBefore).toBe(false); 
     //expect(maleRadio).not.toBeChecked();  //another way to validate radio button is not selected written in 37 & 38 row

await maleRadio.check();
const CheckStatusAfter: any =await maleRadio.isChecked();
expect(CheckStatusAfter).toBe(true); 
    //expect(maleRadio).toBeChecked();  //another way to validate radio button is selected written in 42,43 row
});


                                    3.//checkbox button
test('checkbox actions', async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');

//select specifit checkbox
const sundayCheckBox:Locator = await page.getByLabel('Sunday');
sundayCheckBox.check();
await expect(sundayCheckBox).toBeChecked();

//Capture all the checkboxe
});                    


                                 4. //dropdown
test('dropdown',async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');

//1.select dorpdown option by different ways
await page.locator('#country').selectOption('India');  //by visisble test
//await page.locator('#country').selectOption({value:'india'});  //by value
//await page.locator('#country').selectOption({index:9});  //by index
//await page.locator('#country').selectOption({label:'India'});  //by label

//2. Check no of options in dropdow
const DropdownOptions:Locator = await page.locator('#country>option');
expect(DropdownOptions).toHaveCount(10);

//3.Check an option present in dropdonw or not
const AllOptions:String[]=(await DropdownOptions.allTextContents()).map(text=>text.trim());
expect(AllOptions).toContain('India');
console.log(AllOptions);


//4.Printing options from dropdown
for(const optionText of AllOptions){
    console.log(optionText);
}
page.waitForTimeout(2000);
});


                               // 5. MultiSelect Dropdown
test('MultiSelect Drpdown', async({page})=>{

//1.select dorpdown option by different ways
await page.locator('#colors').selectOption(['Red','Blue','Green']);  //by visible text
await page.locator('#colors').selectOption(['red','blue','green']); // by value
await page.locator('#colors').selectOption([{label:'red'},{label:'blue'}]); // by label
await page.locator('#colors').selectOption([{index:0},{index:2}]); // by index


//2. Check no of options in dropdow
const Options = await page.locator('#colors>option');
expect(Options).toHaveCount(10);

//3.Check an option present in dropdonw or not
const AllOptionsText:String[]=await Options.allTextContents();
expect(AllOptionsText).toContain('Red');
console.log(AllOptionsText);

//4.Printing options from dropdown
for(const OptionText of AllOptionsText){
    console.log(OptionText);
}
page.waitForTimeout(2000);
});
