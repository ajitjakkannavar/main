const { test, expect } = require('../fixtures/loginFixture');
const LoginDataClass = require('../test-data/login');
const { Logger } = require('../utils/logger');

const logger = new Logger('login.spec');

test.describe('Login Business Scenarios', () => {

  test.describe('Positive Scenarios', () => {

    test('POS_01: Valid login with correct credentials', async ({ loginPage }) => {
      logger.testStart('POS_01: Valid login with correct credentials');
      const loginData = LoginDataClass.getPositiveData()[0];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginSuccess();
      logger.testPass('POS_01: Valid login with correct credentials');
    });

  });

  test.describe('Negative Scenarios', () => {

    test('NEG_01: Invalid username and invalid password', async ({ loginPage }) => {
      logger.testStart('NEG_01: Invalid username and invalid password');
      const loginData = LoginDataClass.getNegativeData()[0];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('NEG_01: Invalid username and invalid password');
    });

    test('NEG_02: Empty username with valid password', async ({ loginPage }) => {
      logger.testStart('NEG_02: Empty username with valid password');
      const loginData = LoginDataClass.getNegativeData()[1];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('NEG_02: Empty username with valid password');
    });

    test('NEG_03: Valid username with empty password', async ({ loginPage }) => {
      logger.testStart('NEG_03: Valid username with empty password');
      const loginData = LoginDataClass.getNegativeData()[2];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('NEG_03: Valid username with empty password');
    });

    test('NEG_04: Locked out user login', async ({ loginPage }) => {
      logger.testStart('NEG_04: Locked out user login');
      const loginData = LoginDataClass.getNegativeData()[3];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('NEG_04: Locked out user login');
    });
  });
});