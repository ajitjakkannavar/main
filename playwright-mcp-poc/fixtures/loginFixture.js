const { test: base } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const LoginDataClass = require('../test-data/login');

const test = base.extend({

  /**
   * Custom loginPage fixture that provides an initialized LoginPage instance.
   * Usage in tests: test('example', async ({ loginPage }) => { ... });
   */
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  /**
   * Custom loggedInPage fixture that navigates to the login page and performs
   * a standard user login before yielding the page. Useful for tests that
   * require an authenticated session.
   */
  loggedInPage: async ({ page, loginPage }, use) => {
    const loginData = LoginDataClass.getPositiveData()[0];
    await loginPage.navigateToLogin(process.env.Base_URL || '/');
    await loginPage.login(loginData.username, loginData.password);
    await use(page);
  },

});

module.exports = { test, expect: base.expect };