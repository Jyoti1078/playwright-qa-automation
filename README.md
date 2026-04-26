# E-commerce Web Testing using Playwright (POM)
-----------------------------------------------

## Project Overview
-------------------

This project demonstrates basic automation testing of a web application using Playwright with TypeScript. It focuses on implementing a clean Page Object Model (POM) structure and automating a user signup flow.


## Tools & Technologies
-----------------------

* Playwright (TypeScript)
* Manual Testing
* Page Object Model (POM)


## Features Covered
-------------------

* User Signup flow automation
* Interaction with input fields and buttons
* Dynamic test data generation (unique email)
* Basic navigation validation

## Project Structure
--------------------

* `pages/` → Page classes (locators + methods)
* `tests/` → Test scripts


## How to Run
-------------

```bash
npm install
npx playwright install
npx playwright test --headed
```


## Key Highlights
-----------------

* Uses dynamic test data to avoid duplicate test failures
* Clean POM structure
* Easy to maintain and scale



## Future Improvements
* Add more scenarios (login, cart, checkout)
* Add API testing
* Integrate CI/CD pipeline



## Author
---------

Jyoti Patro
