# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login-security.spec.js >> Login Security Scenarios >> SQL Injection Scenarios >> SEC_04: SQL command injection string in username
- Location: tests/login-security.spec.js:29:5

# Error details

```
TypeError: logger.testStart is not a function
```

# Test source

```ts
  1  | // const { test: base } = require('@playwright/test');
  2  | // const { LoginPage } = require('../pages/loginPage');
  3  | // const LoginDataClass = require('../test-data/login');
  4  | 
  5  | // const test = base.extend({
  6  | 
  7  | //   /**
  8  | //    * Custom loginPage fixture that provides an initialized LoginPage instance.
  9  | //    * Usage in tests: test('example', async ({ loginPage }) => { ... });
  10 | //    */
  11 | //   loginPage: async ({ page }, use) => {
  12 | //     const loginPage = new LoginPage(page);
  13 | //     await use(loginPage);
  14 | //   },
  15 | 
  16 | //   /**
  17 | //    * Custom loggedInPage fixture that navigates to the login page and performs
  18 | //    * a standard user login before yielding a LoginPage instance.
  19 | //    * Useful for tests that require an authenticated session.
  20 | //    */
  21 | //   loggedInPage: async ({ page, loginPage }, use) => {
  22 | //     const loginData = LoginDataClass.getPositiveData()[0];
  23 | //     await loginPage.navigateToLogin(process.env.Base_URL || '/');
  24 | //     await loginPage.login(loginData.username, loginData.password);
  25 | //     await use(new LoginPage(page));
  26 | //   },
  27 | 
  28 | // });
  29 | 
  30 | // module.exports = { test, expect: base.expect };
  31 | 
  32 | 
  33 | const { test: base, expect } = require('@playwright/test');
  34 | const { LoginPage } = require('../pages/loginPage');
  35 | const LoginDataClass = require('../test-data/login');
  36 | const logger = require('../utils/logger');
  37 | 
  38 | const test = base.extend({
  39 | 
  40 |   // LoginPage fixture
  41 |   loginPage: async ({ page }, use) => {
  42 |     const loginPage = new LoginPage(page);
  43 |     await use(loginPage);
  44 |   },
  45 | 
  46 |   // Logged-in user fixture
  47 |   loggedInPage: async ({ page, loginPage }, use) => {
  48 |     const loginData = LoginDataClass.getPositiveData()[0];
  49 | 
  50 |     await loginPage.navigateToLogin(process.env.Base_URL || '/');
  51 |     await loginPage.login(loginData.username, loginData.password);
  52 | 
  53 |     await use(loginPage);
  54 |   },
  55 | 
  56 |   // Automatic logger fixture
  57 |   logger: [async ({ }, use, testInfo) => {
> 58 |     logger.testStart(testInfo.title);
     |            ^ TypeError: logger.testStart is not a function
  59 | 
  60 |     await use();
  61 | 
  62 |     if (testInfo.status === 'passed') {
  63 |       logger.testPass(testInfo.title);
  64 |     } else {
  65 |       logger.testFail(testInfo.title);
  66 |     }
  67 | 
  68 |   }, { auto: true }]
  69 | 
  70 | });
  71 | 
  72 | module.exports = { test, expect };
  73 | 
```