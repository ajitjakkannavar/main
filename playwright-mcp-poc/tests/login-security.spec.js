const { test, expect } = require('../fixtures/loginFixture');
const LoginDataClass = require('../test-data/login');
const { Logger } = require('../utils/logger');

const logger = new Logger('login-security.spec');

test.describe('Login Security Scenarios', () => {

  test.describe('SQL Injection Scenarios', () => {

    test('SEC_01: Basic SQL injection in username', async ({ loginPage }) => {
      logger.testStart('SEC_01: Basic SQL injection in username');
      const loginData = LoginDataClass.getSQLInjectionData()[0];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_01: Basic SQL injection in username');
    });

    test('SEC_02: SQL comment injection in username', async ({ loginPage }) => {
      logger.testStart('SEC_02: SQL comment injection in username');
      const loginData = LoginDataClass.getSQLInjectionData()[1];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_02: SQL comment injection in username');
    });

    test('SEC_03: Boolean-based SQL injection in username', async ({ loginPage }) => {
      logger.testStart('SEC_03: Boolean-based SQL injection in username');
      const loginData = LoginDataClass.getSQLInjectionData()[2];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_03: Boolean-based SQL injection in username');
    });

    test('SEC_04: SQL command injection string in username', async ({ loginPage }) => {
      logger.testStart('SEC_04: SQL command injection string in username');
      const loginData = LoginDataClass.getSQLInjectionData()[3];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_04: SQL command injection string in username');
    });

  });

  test.describe('Security-Related Scenarios', () => {

    test('SEC_05: XSS injection in username', async ({ loginPage }) => {
      logger.testStart('SEC_05: XSS injection in username');
      const loginData = LoginDataClass.getSecurityData()[0];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_05: XSS injection in username');
    });

    test('SEC_06: XSS injection in password', async ({ loginPage }) => {
      logger.testStart('SEC_06: XSS injection in password');
      const loginData = LoginDataClass.getSecurityData()[1];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_06: XSS injection in password');
    });

    test('SEC_07: Path traversal string in username', async ({ loginPage }) => {
      logger.testStart('SEC_07: Path traversal string in username');
      const loginData = LoginDataClass.getSecurityData()[2];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_07: Path traversal string in username');
    });

    test('SEC_08: Null character input in password', async ({ loginPage }) => {
      logger.testStart('SEC_08: Null character input in password');
      const loginData = LoginDataClass.getSecurityData()[3];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_08: Null character input in password');
    });

    test('SEC_09: Extremely long password', async ({ loginPage }) => {
      logger.testStart('SEC_09: Extremely long password');
      const loginData = LoginDataClass.getSecurityData()[4];

      await loginPage.navigateToLogin(process.env.Base_URL);
      await loginPage.verifyLoginPageLoaded();
      await loginPage.login(loginData.username, loginData.password);
      await loginPage.verifyLoginFailed();
      await loginPage.verifyErrorMessageVisible();
      logger.testPass('SEC_09: Extremely long password');
    });

  });

});