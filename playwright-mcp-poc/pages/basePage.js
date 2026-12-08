const { expect } = require('@playwright/test');

class BasePage {
  /**
   * Constructor for BasePage
   * @param {import('@playwright/test').Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigate to a given URL
   * @param {string} url - The URL to navigate to
   */
  async navigateTo(url) {
    await this.page.goto(url, { waitUntil: 'networkidle' });
  }

  /**
   * Click on an element
   * @param {string} selector - CSS or XPath selector
   * @param {Object} options - Additional options
   */
  async click(selector, options = {}) {
    await this.page.click(selector, {
      timeout: 10000,
      ...options,
    });
  }

  /**
   * Fill text into an input field
   * @param {string} selector - CSS or XPath selector
   * @param {string} text - Text to fill
   * @param {Object} options - Additional options
   */
  async fill(selector, text, options = {}) {
    await this.page.fill(selector, text, {
      timeout: 10000,
      ...options,
    });
  }

  /**
   * Clear and fill text into an input field
   * @param {string} selector - CSS or XPath selector
   * @param {string} text - Text to fill
   */
  async clearAndFill(selector, text) {
    await this.page.locator(selector).click({ clickCount: 3 });
    await this.page.keyboard.press('Backspace');
    await this.fill(selector, text);
  }

  /**
   * Get text content of an element
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<string>} - Text content of the element
   */
  async getText(selector) {
    return await this.page.textContent(selector);
  }

  /**
   * Get input value of an element
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<string>} - Input value
   */
  async getInputValue(selector) {
    return await this.page.inputValue(selector);
  }

  /**
   * Wait for an element to be visible
   * @param {string} selector - CSS or XPath selector
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElement(selector, timeout = 10000) {
    await this.page.waitForSelector(selector, {
      state: 'visible',
      timeout,
    });
  }

  /**
   * Wait for an element to be hidden
   * @param {string} selector - CSS or XPath selector
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElementHidden(selector, timeout = 10000) {
    await this.page.waitForSelector(selector, {
      state: 'hidden',
      timeout,
    });
  }

  /**
   * Check if an element is visible
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<boolean>} - True if element is visible
   */
  async isVisible(selector) {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Check if an element is hidden
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<boolean>} - True if element is hidden
   */
  async isHidden(selector) {
    try {
      await this.page.waitForSelector(selector, { state: 'hidden', timeout: 5000 });
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Select an option from a dropdown by value
   * @param {string} selector - CSS or XPath selector
   * @param {string} value - Value to select
   */
  async selectOption(selector, value) {
    await this.page.selectOption(selector, { value });
  }

  /**
   * Select an option from a dropdown by label
   * @param {string} selector - CSS or XPath selector
   * @param {string} label - Label text to select
   */
  async selectOptionByLabel(selector, label) {
    await this.page.selectOption(selector, { label });
  }

  /**
   * Hover over an element
   * @param {string} selector - CSS or XPath selector
   */
  async hover(selector) {
    await this.page.hover(selector);
  }

  /**
   * Double click on an element
   * @param {string} selector - CSS or XPath selector
   */
  async doubleClick(selector) {
    await this.page.dblclick(selector);
  }

  /**
   * Right click on an element
   * @param {string} selector - CSS or XPath selector
   */
  async rightClick(selector) {
    await this.page.click(selector, { button: 'right' });
  }

  /**
   * Press a keyboard key
   * @param {string} key - Key to press (e.g., 'Enter', 'Escape', 'Tab')
   */
  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  /**
   * Scroll to an element
   * @param {string} selector - CSS or XPath selector
   */
  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  /**
   * Scroll page by coordinates
   * @param {number} x - Horizontal scroll
   * @param {number} y - Vertical scroll
   */
  async scrollPage(x = 0, y = 0) {
    await this.page.evaluate((x, y) => window.scrollBy(x, y), x, y);
  }

  /**
   * Get attribute value of an element
   * @param {string} selector - CSS or XPath selector
   * @param {string} attributeName - Attribute name
   * @returns {Promise<string|null>} - Attribute value
   */
  async getAttribute(selector, attributeName) {
    return await this.page.getAttribute(selector, attributeName);
  }

  /**
   * Wait for navigation to complete
   * @param {Object} options - Wait options
   */
  async waitForNavigation(options = {}) {
    await this.page.waitForNavigation({
      waitUntil: 'networkidle',
      ...options,
    });
  }

  /**
   * Go back to previous page
   */
  async goBack() {
    await this.page.goBack();
  }

  /**
   * Go forward to next page
   */
  async goForward() {
    await this.page.goForward();
  }

  /**
   * Refresh the current page
   */
  async refresh() {
    await this.page.reload();
  }

  /**
   * Get the current page URL
   * @returns {Promise<string>} - Current URL
   */
  async getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get the page title
   * @returns {Promise<string>} - Page title
   */
  async getPageTitle() {
    return await this.page.title();
  }

  /**
   * Take a screenshot
   * @param {string} name - Screenshot name
   * @param {Object} options - Screenshot options
   */
  async takeScreenshot(name, options = {}) {
    await this.page.screenshot({
      path: `screenshots/${name}.png`,
      fullPage: true,
      ...options,
    });
  }

  /**
   * Accept a dialog/alert
   */
  async acceptDialog() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept();
    });
  }

  /**
   * Dismiss a dialog/alert
   */
  async dismissDialog() {
    this.page.once('dialog', async (dialog) => {
      await dialog.dismiss();
    });
  }

  /**
   * Switch to an iframe
   * @param {string} selector - Iframe selector
   * @returns {Promise<import('@playwright/test').FrameLocator>} - Frame locator
   */
  async switchToFrame(selector) {
    return this.page.frameLocator(selector);
  }

  /**
   * Switch to a new tab/window
   * @param {Function} callback - Callback to execute in new tab
   */
  async switchToNewTab(callback) {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      callback(),
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  /**
   * Close current tab
   */
  async closeTab() {
    await this.page.close();
  }

  /**
   * Upload a file
   * @param {string} selector - File input selector
   * @param {string} filePath - Path to the file
   */
  async uploadFile(selector, filePath) {
    await this.page.setInputFiles(selector, filePath);
  }

  /**
   * Wait for a specific timeout
   * @param {number} ms - Milliseconds to wait
   */
  async wait(ms) {
    await this.page.waitForTimeout(ms);
  }

  /**
   * Verify element contains text
   * @param {string} selector - CSS or XPath selector
   * @param {string} text - Expected text
   */
  async verifyElementContainsText(selector, text) {
    await expect(this.page.locator(selector)).toContainText(text);
  }

  /**
   * Verify element has exact text
   * @param {string} selector - CSS or XPath selector
   * @param {string} text - Expected exact text
   */
  async verifyElementHasText(selector, text) {
    await expect(this.page.locator(selector)).toHaveText(text);
  }

  /**
   * Verify element is visible
   * @param {string} selector - CSS or XPath selector
   */
  async verifyElementVisible(selector) {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  /**
   * Verify element is hidden
   * @param {string} selector - CSS or XPath selector
   */
  async verifyElementHidden(selector) {
    await expect(this.page.locator(selector)).toBeHidden();
  }

  /**
   * Verify element is enabled
   * @param {string} selector - CSS or XPath selector
   */
  async verifyElementEnabled(selector) {
    await expect(this.page.locator(selector)).toBeEnabled();
  }

  /**
   * Verify element is disabled
   * @param {string} selector - CSS or XPath selector
   */
  async verifyElementDisabled(selector) {
    await expect(this.page.locator(selector)).toBeDisabled();
  }

  /**
   * Verify page URL contains expected string
   * @param {string} urlPart - Expected URL part
   */
  async verifyUrlContains(urlPart) {
    await expect(this.page).toHaveURL(urlPart);
  }

  /**
   * Verify page title
   * @param {string} title - Expected page title
   */
  async verifyPageTitle(title) {
    await expect(this.page).toHaveTitle(title);
  }

  /**
   * Get all elements matching a selector
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<import('@playwright/test').Locator[]>} - Array of locators
   */
  async getAllElements(selector) {
    return await this.page.locator(selector).all();
  }

  /**
   * Count elements matching a selector
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<number>} - Count of elements
   */
  async countElements(selector) {
    return await this.page.locator(selector).count();
  }

  /**
   * Type text with delay (simulates human typing)
   * @param {string} selector - CSS or XPath selector
   * @param {string} text - Text to type
   * @param {number} delay - Delay between keystrokes in ms
   */
  async typeWithDelay(selector, text, delay = 100) {
    await this.page.type(selector, text, { delay });
  }

  /**
   * Drag and drop from one element to another
   * @param {string} sourceSelector - Source element selector
   * @param {string} targetSelector - Target element selector
   */
  async dragAndDrop(sourceSelector, targetSelector) {
    await this.page.dragTo(sourceSelector, targetSelector);
  }

  /**
   * Check a checkbox
   * @param {string} selector - Checkbox selector
   */
  async checkCheckbox(selector) {
    await this.page.check(selector);
  }

  /**
   * Uncheck a checkbox
   * @param {string} selector - Checkbox selector
   */
  async uncheckCheckbox(selector) {
    await this.page.uncheck(selector);
  }

  /**
   * Verify checkbox is checked
   * @param {string} selector - Checkbox selector
   */
  async verifyCheckboxChecked(selector) {
    await expect(this.page.locator(selector)).toBeChecked();
  }

  /**
   * Verify checkbox is unchecked
   * @param {string} selector - Checkbox selector
   */
  async verifyCheckboxUnchecked(selector) {
    await expect(this.page.locator(selector)).not.toBeChecked();
  }

  /**
   * Click and wait for navigation
   * @param {string} selector - Element selector to click
   */
  async clickAndWaitForNavigation(selector) {
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'networkidle' }),
      this.page.click(selector),
    ]);
  }

  /**
   * Get inner HTML of an element
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<string>} - Inner HTML
   */
  async getInnerHTML(selector) {
    return await this.page.innerHTML(selector);
  }

  /**
   * Get inner text of an element
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<string>} - Inner text
   */
  async getInnerText(selector) {
    return await this.page.innerText(selector);
  }

  /**
   * Press key on a specific element
   * @param {string} selector - Element selector
   * @param {string} key - Key to press
   */
  async pressKeyOnElement(selector, key) {
    await this.page.locator(selector).press(key);
  }

  /**
   * Wait for element to be detached from DOM
   * @param {string} selector - CSS or XPath selector
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElementDetached(selector, timeout = 10000) {
    await this.page.waitForSelector(selector, {
      state: 'detached',
      timeout,
    });
  }

  /**
   * Execute JavaScript on the page
   * @param {Function} fn - JavaScript function to execute
   * @param {any} arg - Argument to pass to the function
   * @returns {Promise<any>} - Result of execution
   */
  async evaluate(fn, arg) {
    return await this.page.evaluate(fn, arg);
  }

  /**
   * Set viewport size
   * @param {number} width - Viewport width
   * @param {number} height - Viewport height
   */
  async setViewportSize(width, height) {
    await this.page.setViewportSize({ width, height });
  }

  /**
   * Maximize window (set to large viewport)
   */
  async maximizeWindow() {
    await this.page.setViewportSize({ width: 1920, height: 1080 });
  }
}

module.exports = { BasePage };
