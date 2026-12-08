const { BasePage } = require('./basePage');
const LoginLocators = require('../Locators/loginLocators');

class LoginPage extends BasePage {
  /**
   * Constructor for LoginPage
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    super(page);
    this.locators = LoginLocators;
  }

  /**
   * Navigate to the login page
   * @param {string} url - Login page URL
   */
  async navigateToLogin(url) {
    await this.navigateTo(url);
  }

  /**
   * Enter username in the username input field
   * @param {string} username - Username to enter
   */
  async enterUsername(username) {
    await this.fill(this.locators.usernameInput, username);
  }

  /**
   * Enter password in the password input field
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.fill(this.locators.passwordInput, password);
  }

  /**
   * Click the login button
   */
  async clickLoginButton() {
    await this.click(this.locators.loginButton);
  }

  /**
   * Perform login with username and password
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();
  }

  /**
   * Clear and enter username
   * @param {string} username - Username to enter
   */
  async clearAndEnterUsername(username) {
    await this.clearAndFill(this.locators.usernameInput, username);
  }

  /**
   * Clear and enter password
   * @param {string} password - Password to enter
   */
  async clearAndEnterPassword(password) {
    await this.clearAndFill(this.locators.passwordInput, password);
  }

  /**
   * Get the username input value
   * @returns {Promise<string>} - Current username value
   */
  async getUsernameValue() {
    return await this.getInputValue(this.locators.usernameInput);
  }

  /**
   * Get the password input value
   * @returns {Promise<string>} - Current password value
   */
  async getPasswordValue() {
    return await this.getInputValue(this.locators.passwordInput);
  }

  /**
   * Verify login page is loaded
   */
  async verifyLoginPageLoaded() {
    await this.verifyElementVisible(this.locators.usernameInput);
    await this.verifyElementVisible(this.locators.passwordInput);
    await this.verifyElementVisible(this.locators.loginButton);
  }

  /**
   * Verify error message is visible
   */
  async verifyErrorMessageVisible() {
    await this.verifyElementVisible(this.locators.errorMessage);
  }

  /**
   * Get error message text
   * @returns {Promise<string>} - Error message text
   */
  async getErrorMessageText() {
    return await this.getText(this.locators.errorMessageText);
  }

  /**
   * Verify error message contains expected text
   * @param {string} expectedText - Expected error text
   */
  async verifyErrorMessageContains(expectedText) {
    await this.verifyElementContainsText(this.locators.errorMessage, expectedText);
  }

  /**
   * Verify home screen elements are visible after successful login
   */
  async verifyHomeScreenLoaded() {
    await this.verifyElementVisible(this.locators.homeScreenAppLogo);
    await this.verifyElementVisible(this.locators.homeScreenInventoryContainer);
    await this.verifyElementVisible(this.locators.homeScreenShoppingCart);
    await this.verifyElementVisible(this.locators.homeScreenMenuButton);
  }

  /**
   * Click the menu button on home screen
   */
  async clickMenuButton() {
    await this.click(this.locators.homeScreenMenuButton);
  }

  /**
   * Click the logout link
   */
  async clickLogout() {
    await this.click(this.locators.homeScreenLogoutLink);
  }

  /**
   * Click the shopping cart link
   */
  async clickShoppingCart() {
    await this.click(this.locators.homeScreenShoppingCart);
  }

  /**
   * Verify username input has maxlength attribute
   * @returns {Promise<string|null>} - Maxlength value
   */
  async getUsernameMaxlength() {
    return await this.getAttribute(this.locators.usernameMaxlength, 'maxlength');
  }

  /**
   * Verify password input has maxlength attribute
   * @returns {Promise<string|null>} - Maxlength value
   */
  async getPasswordMaxlength() {
    return await this.getAttribute(this.locators.passwordMaxlength, 'maxlength');
  }

  /**
   * Verify username input is required
   * @returns {Promise<string|null>} - Required attribute value
   */
  async getUsernameRequired() {
    return await this.getAttribute(this.locators.usernameRequired, 'required');
  }

  /**
   * Verify password input is required
   * @returns {Promise<string|null>} - Required attribute value
   */
  async getPasswordRequired() {
    return await this.getAttribute(this.locators.passwordRequired, 'required');
  }

  /**
   * Verify page title
   * @param {string} expectedTitle - Expected page title
   */
  async verifyPageTitle(expectedTitle) {
    await super.verifyPageTitle(expectedTitle);
  }

  /**
   * Get page title
   * @returns {Promise<string>} - Page title
   */
  async getPageTitle() {
    return await super.getPageTitle();
  }

  /**
   * Take login page screenshot
   * @param {string} name - Screenshot name
   */
  async takeLoginScreenshot(name) {
    await this.takeScreenshot(name);
  }

  /**
   * Wait for error message to appear
   */
  async waitForErrorMessage() {
    await this.waitForElement(this.locators.errorMessage);
  }

  /**
   * Wait for error message to disappear
   */
  async waitForErrorMessageHidden() {
    await this.waitForElementHidden(this.locators.errorMessage);
  }

  /**
   * Verify login failed state
   */
  async verifyLoginFailed() {
    await this.verifyElementVisible(this.locators.loginFailed);
  }

  /**
   * Verify login success by checking home screen elements
   */
  async verifyLoginSuccess() {
    await this.verifyHomeScreenLoaded();
  }

  /**
   * Logout from the application
   */
  async logout() {
    await this.clickMenuButton();
    await this.clickLogout();
  }
}

module.exports = { LoginPage };
