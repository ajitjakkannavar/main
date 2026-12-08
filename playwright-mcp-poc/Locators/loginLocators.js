const LoginLocators = {

  // Main login form elements
  usernameInput: 'input#user-name',
  passwordInput: 'input#password',
  loginButton: 'input#login-button',

  // Positive test case - home screen elements
  homeScreenAppLogo: '.app_logo',
  homeScreenInventoryContainer: '.inventory_container',
  homeScreenShoppingCart: '.shopping_cart_link',
  homeScreenMenuButton: '.bm-burger-button',
  homeScreenLogoutLink: '.logout_sidebar_link',

  // Negative test case - error elements
  errorMessage: '[data-test="error"]',
  errorMessageText: '[data-test="error"] h3',

  // Boundary test case - input attributes
  usernameMaxlength: 'input#user-name[maxlength]',
  passwordMaxlength: 'input#password[maxlength]',
  usernameRequired: 'input#user-name[required]',
  passwordRequired: 'input#password[required]',

  // Security test case elements
  scriptTags: 'script',
  alertDialog: '[role="alert"]',
  usernameInputValue: 'input#user-name',
  passwordInputValue: 'input#password',

  // SQL injection test case elements
  databaseError: '[data-test="error"]',
  unexpectedData: '.inventory_item',
  loginFailed: '[data-test="error"]',

  // Navigation elements
  pageTitle: 'title',
  body: 'body',
  mainContent: 'main, #root, #app, .app'
};

module.exports = LoginLocators;
