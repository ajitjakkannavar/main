const { test, expect } = require('../fixtures/loginFixture');
const LoginDataClass = require('../test-data/login');
const { Logger } = require('../utils/logger');

const logger = new Logger('login-boundary.spec');

test.describe('Login Boundary Scenarios', () => {

  test.describe('Boundary Scenarios', () => {

    test('BND_01: Minimum length input (1 character)', async ({ loginPage }) => {
      logger.testStart('BND_01: Minimum length input (1 character)');
      const loginData = LoginDataClass.getBoundaryData()[0];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('BND_01: Minimum length input (1 character)');
    });

    test('BND_02: Maximum length input (255 characters)', async ({ loginPage }) => {
      logger.testStart('BND_02: Maximum length input (255 characters)');
      const loginData = LoginDataClass.getBoundaryData()[1];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('BND_02: Maximum length input (255 characters)');
    });

    test('BND_03: Beyond maximum length input (256 characters)', async ({ loginPage }) => {
      logger.testStart('BND_03: Beyond maximum length input (256 characters)');
      const loginData = LoginDataClass.getBoundaryData()[2];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('BND_03: Beyond maximum length input (256 characters)');
    });

    test('BND_04: Leading and trailing spaces in credentials', async ({ loginPage }) => {
      logger.testStart('BND_04: Leading and trailing spaces in credentials');
      const loginData = LoginDataClass.getBoundaryData()[3];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('BND_04: Leading and trailing spaces in credentials');
    });

  });

});