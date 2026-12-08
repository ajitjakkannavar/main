# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Login Business Scenarios >> Negative Scenarios >> NEG_01: Invalid username and invalid password
- Location: tests/login.spec.js:21:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | 
  3   | class BasePage {
  4   |   /**
  5   |    * Constructor for BasePage
  6   |    * @param {import('@playwright/test').Page} page - Playwright page object
  7   |    */
  8   |   constructor(page) {
  9   |     this.page = page;
  10  |   }
  11  | 
  12  |   /**
  13  |    * Navigate to a given URL
  14  |    * @param {string} url - The URL to navigate to
  15  |    */
  16  |   async navigateTo(url) {
> 17  |     await this.page.goto(url, { waitUntil: 'networkidle' });
      |                     ^ Error: page.goto: url: expected string, got undefined
  18  |   }
  19  | 
  20  |   /**
  21  |    * Click on an element
  22  |    * @param {string} selector - CSS or XPath selector
  23  |    * @param {Object} options - Additional options
  24  |    */
  25  |   async click(selector, options = {}) {
  26  |     await this.page.click(selector, {
  27  |       timeout: 10000,
  28  |       ...options,
  29  |     });
  30  |   }
  31  | 
  32  |   /**
  33  |    * Fill text into an input field
  34  |    * @param {string} selector - CSS or XPath selector
  35  |    * @param {string} text - Text to fill
  36  |    * @param {Object} options - Additional options
  37  |    */
  38  |   async fill(selector, text, options = {}) {
  39  |     await this.page.fill(selector, text, {
  40  |       timeout: 10000,
  41  |       ...options,
  42  |     });
  43  |   }
  44  | 
  45  |   /**
  46  |    * Clear and fill text into an input field
  47  |    * @param {string} selector - CSS or XPath selector
  48  |    * @param {string} text - Text to fill
  49  |    */
  50  |   async clearAndFill(selector, text) {
  51  |     await this.page.locator(selector).click({ clickCount: 3 });
  52  |     await this.page.keyboard.press('Backspace');
  53  |     await this.fill(selector, text);
  54  |   }
  55  | 
  56  |   /**
  57  |    * Get text content of an element
  58  |    * @param {string} selector - CSS or XPath selector
  59  |    * @returns {Promise<string>} - Text content of the element
  60  |    */
  61  |   async getText(selector) {
  62  |     return await this.page.textContent(selector);
  63  |   }
  64  | 
  65  |   /**
  66  |    * Get input value of an element
  67  |    * @param {string} selector - CSS or XPath selector
  68  |    * @returns {Promise<string>} - Input value
  69  |    */
  70  |   async getInputValue(selector) {
  71  |     return await this.page.inputValue(selector);
  72  |   }
  73  | 
  74  |   /**
  75  |    * Wait for an element to be visible
  76  |    * @param {string} selector - CSS or XPath selector
  77  |    * @param {number} timeout - Timeout in milliseconds
  78  |    */
  79  |   async waitForElement(selector, timeout = 10000) {
  80  |     await this.page.waitForSelector(selector, {
  81  |       state: 'visible',
  82  |       timeout,
  83  |     });
  84  |   }
  85  | 
  86  |   /**
  87  |    * Wait for an element to be hidden
  88  |    * @param {string} selector - CSS or XPath selector
  89  |    * @param {number} timeout - Timeout in milliseconds
  90  |    */
  91  |   async waitForElementHidden(selector, timeout = 10000) {
  92  |     await this.page.waitForSelector(selector, {
  93  |       state: 'hidden',
  94  |       timeout,
  95  |     });
  96  |   }
  97  | 
  98  |   /**
  99  |    * Check if an element is visible
  100 |    * @param {string} selector - CSS or XPath selector
  101 |    * @returns {Promise<boolean>} - True if element is visible
  102 |    */
  103 |   async isVisible(selector) {
  104 |     try {
  105 |       await this.page.waitForSelector(selector, { state: 'visible', timeout: 5000 });
  106 |       return true;
  107 |     } catch (error) {
  108 |       return false;
  109 |     }
  110 |   }
  111 | 
  112 |   /**
  113 |    * Check if an element is hidden
  114 |    * @param {string} selector - CSS or XPath selector
  115 |    * @returns {Promise<boolean>} - True if element is hidden
  116 |    */
  117 |   async isHidden(selector) {
```