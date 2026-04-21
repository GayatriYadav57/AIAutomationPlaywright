# Amazon Automation Testing Framework

A comprehensive Playwright-based automation testing framework using the **Page Object Model (POM)** design pattern for testing amazon.in website.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Page Objects](#page-objects)
- [Test Cases](#test-cases)
- [Utilities](#utilities)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

This framework is designed to automate end-to-end testing of the Amazon India website. It follows the **Page Object Model** pattern, which promotes maintainability, readability, and reusability of test code.

### Key Features

- ✅ Page Object Model (POM) architecture
- ✅ Cross-browser testing support (Chrome, Firefox, Safari)
- ✅ Mobile device testing
- ✅ Automatic screenshots and video recording on failures
- ✅ HTML report generation
- ✅ Parallel test execution
- ✅ Reusable utility functions
- ✅ Organized test data management

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Playwright** | ^1.40.0 | Automation framework |
| **JavaScript** | ES6+ | Programming language |
| **Node.js** | 14+ | Runtime environment |
| **npm** | Latest | Package manager |

---

## 📁 Project Structure

```
AutomationAIPractice/
├── pages/
│   ├── BasePage.js               # Base page class with common methods
│   ├── AmazonHomePage.js         # Home page object
│   ├── SearchResultsPage.js      # Search results page object
│   ├── ProductDetailsPage.js     # Product details page object
│   ├── LoginPage.js              # Login page object
│   └── CartPage.js               # Cart page object
├── tests/
│   ├── homePageTests.spec.js     # Home page test cases
│   ├── searchResultsTests.spec.js  # Search results test cases
│   ├── productDetailsTests.spec.js # Product details test cases
│   ├── cartPageTests.spec.js     # Cart page test cases
│   └── loginPageTests.spec.js    # Login page test cases
├── utils/
│   ├── testData.js               # Test data and constants
│   └── helperUtils.js            # Utility functions
├── screenshots/                  # Screenshots on test failure
├── playwright-report/            # HTML test reports
├── package.json                  # Dependencies and scripts
├── playwright.config.js          # Playwright configuration
└── README.md                     # This file
```

---

## ⚙️ Prerequisites

Before you start, ensure you have the following installed:

- **Node.js**: Version 14 or higher
- **npm**: Version 6 or higher
- **Git**: For version control

### Verify Installation

```bash
node --version
npm --version
```

---

## 📦 Installation

### Step 1: Clone/Download the Project

```bash
cd AutomationAIPractice
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install Playwright and all required dependencies as specified in `package.json`.

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

---

## ⚙️ Configuration

### Playwright Configuration (playwright.config.js)

The `playwright.config.js` file contains configuration for:

- **Test Directory**: `./tests` - Where all test files are located
- **Browsers**: Chrome, Firefox, Safari
- **Devices**: Desktop and Mobile configurations
- **Timeouts**: 30 seconds for navigation and global timeout
- **Screenshots**: Captured only on failures
- **Videos**: Recorded on test failures in headless mode
- **Reports**: Generated in HTML format

### Updating Base URL

To change the base URL, modify the `baseURL` in `playwright.config.js`:

```javascript
use: {
  baseURL: 'https://www.amazon.in',
  // ... other config
}
```

### Test Data

Modify test data in `utils/testData.js`:

```javascript
export const testData = {
  validCredentials: {
    email: 'your-email@example.com',
    password: 'your-password',
  },
  searchQueries: {
    product1: 'laptop',
    product2: 'headphones',
    product3: 'mobile phone',
  },
  // ... more data
};
```

---

## ▶️ Running Tests

### 1. Run All Tests

```bash
npm test
```

### 2. Run Tests in Headed Mode (with UI)

```bash
npm run test:headed
```

### 3. Run Tests in Debug Mode

```bash
npm run test:debug
```

### 4. Run Tests with Test Runner UI

```bash
npm run test:ui
```

### 5. Run Specific Test File

```bash
npx playwright test tests/homePageTests.spec.js
```

### 6. Run Tests Matching a Pattern

```bash
npx playwright test homePageTests
```

### 7. Run Tests on Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### 8. Run Tests on Mobile Device

```bash
npx playwright test --project="Mobile Chrome"
```

### 9. View Test Report

```bash
npm run test:report
```

### 10. Generate Test Code (Codegen)

```bash
npm run codegen
```

This will open a browser for recording new test steps.

---

## 📄 Page Objects

### BasePage.js

Base class containing common methods used across all pages:

```javascript
// Example usage
await page.click(locator);
await page.fill(locator, text);
await page.getText(locator);
await page.isVisible(locator);
await page.waitForElement(locator);
```

### AmazonHomePage.js

Home page object methods:

```javascript
await homePage.navigateToHome();
await homePage.searchProduct(productName);
await homePage.clickAccount();
await homePage.clickCart();
await homePage.isLogoDisplayed();
```

### SearchResultsPage.js

Search results page methods:

```javascript
await searchPage.getSearchResultsCount();
await searchPage.getFirstProductTitle();
await searchPage.clickFirstProduct();
await searchPage.sortByPriceLowToHigh();
await searchPage.filterByPriceRange(min, max);
```

### ProductDetailsPage.js

Product details page methods:

```javascript
await productDetailsPage.getProductTitle();
await productDetailsPage.getProductPrice();
await productDetailsPage.addProductToCart();
await productDetailsPage.selectQuantity(quantity);
await productDetailsPage.getStockStatus();
```

### CartPage.js

Cart page methods:

```javascript
await cartPage.getCartItemsCount();
await cartPage.deleteItem(itemIndex);
await cartPage.updateQuantity(quantity, itemIndex);
await cartPage.proceedToCheckout();
await cartPage.getCartSubtotal();
```

### LoginPage.js

Login page methods:

```javascript
await loginPage.login(email, password);
await loginPage.enterEmail(email);
await loginPage.enterPassword(password);
await loginPage.clickLogin();
await loginPage.getErrorMessage();
```

---

## 🧪 Test Cases

### Home Page Tests (homePageTests.spec.js)

| Test Case | Description |
|-----------|-------------|
| TC001 | Verify Amazon home page loads successfully |
| TC002 | Verify home page elements are visible |
| TC003 | Verify user can search for a product |
| TC004 | Verify search results contain the searched product |
| TC005 | Verify cart link is visible on home page |
| TC006 | Verify account menu is accessible |
| TC007 | Verify multiple product searches |

### Search Results Tests (searchResultsTests.spec.js)

| Test Case | Description |
|-----------|-------------|
| TC101 | Verify search results page displays |
| TC102 | Verify search results count is greater than zero |
| TC103 | Verify first product title is displayed |
| TC104 | Verify product prices are displayed |
| TC105 | Verify user can sort by price |
| TC106 | Verify clicking first product opens product details |
| TC107 | Verify search results are relevant to query |

### Product Details Tests (productDetailsTests.spec.js)

| Test Case | Description |
|-----------|-------------|
| TC201 | Verify product details page loads |
| TC202 | Verify product title is displayed |
| TC203 | Verify product image is displayed |
| TC204 | Verify product price is displayed |
| TC205 | Verify add to cart button is visible and enabled |
| TC206 | Verify user can add product to cart |
| TC207 | Verify stock status is displayed |
| TC208 | Verify quantity selector is available |
| TC209 | Verify user can change product quantity |
| TC210 | Verify wishlist button is available |

### Cart Page Tests (cartPageTests.spec.js)

| Test Case | Description |
|-----------|-------------|
| TC301 | Verify cart page loads successfully |
| TC302 | Verify cart page URL is correct |
| TC303 | Verify cart displays items when products added |
| TC304 | Verify proceed to checkout button is available |
| TC305 | Verify cart items count matches displayed items |
| TC306 | Verify delete functionality is available |
| TC307 | Verify quantity update functionality |
| TC308 | Verify save for later functionality |

### Login Page Tests (loginPageTests.spec.js)

| Test Case | Description |
|-----------|-------------|
| TC401 | Verify login page loads successfully |
| TC402 | Verify email input field is visible |
| TC403 | Verify continue button is visible |
| TC404 | Verify create new account link is visible |
| TC405 | Verify forgot password link is visible |
| TC406 | Verify user can enter email |
| TC407 | Verify remember me checkbox is available |
| TC408 | Verify Amazon logo is visible |
| TC409 | Verify user can proceed with valid email |
| TC410 | Verify error handling for invalid credentials |

---

## 🛠️ Utilities

### testData.js

Contains all test data constants:

```javascript
testData.validCredentials       // Login credentials
testData.searchQueries          // Product search terms
testData.priceRange             // Min and max prices
testData.urls                   // Important URLs
```

### helperUtils.js

Reusable utility functions:

```javascript
HelperUtils.delay(ms)                      // Wait for specific time
HelperUtils.generateRandomEmail()          // Generate random email
HelperUtils.generateRandomString(length)   // Generate random string
HelperUtils.extractNumberFromString(str)   // Extract numbers from text
HelperUtils.formatCurrency(amount)         // Format currency
HelperUtils.retryAsync(fn, retries, delay) // Retry function with delay
HelperUtils.getCurrentDate()                // Get current date
```

---

## ✨ Best Practices

### 1. Use Page Object Model

- Keep all locators in page classes
- Business logic should be in page methods
- Tests should be concise and readable

### 2. Naming Conventions

- Test files: `*Tests.spec.js` or `*.test.js`
- Test cases: Descriptive names starting with `test()`
- Constants: UPPERCASE_WITH_UNDERSCORES
- Methods: camelCase

### 3. Error Handling

```javascript
try {
  await someAction();
} catch (error) {
  console.log('Error occurred:', error.message);
}
```

### 4. Wait Strategies

```javascript
// Explicit wait
await page.waitForSelector(locator);

// Wait for navigation
await page.waitForNavigation();

// Fixed delay (use sparingly)
await page.waitForTimeout(1000);
```

### 5. Test Independence

- Each test should be independent
- Use `beforeEach` for setup
- Use `afterEach` for cleanup
- Avoid test dependencies

### 6. Locator Best Practices

- Prefer stable locators (IDs, data-attributes)
- Avoid complex XPath selectors
- Use positive selectors when possible

---

## 🐛 Troubleshooting

### Issue: Browser installation failed

**Solution:**
```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

### Issue: Tests are timing out

**Solution:**
- Increase timeout in `playwright.config.js`
- Adjust `navigationTimeout` and `actionTimeout`
- Add explicit waits where needed

### Issue: Selectors not found

**Solution:**
- Run codegen to verify locators: `npm run codegen`
- Update locators in page object classes
- Check if elements are within iframes

### Issue: Authentication failing

**Solution:**
- Update credentials in `utils/testData.js`
- Implement proper wait strategies
- Use explicit waits for dynamic elements

### Issue: Tests pass locally but fail in CI/CD

**Solution:**
- Run in headless mode locally with `npm test`
- Increase timeouts for CI environment
- Add proper waits for network requests

---

## 📊 Test Reports

After running tests, HTML reports are generated in the `playwright-report/` directory.

View the report:
```bash
npm run test:report
```

Reports include:
- Test execution timeline
- Pass/Fail status
- Screenshots and videos
- Detailed test logs

---

## 🔄 CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Playwright Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npm test
```

---

## 📝 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Page Object Model Guide](https://www.saucesoftware.com/page-object-model)
- [Amazon.in Website](https://www.amazon.in)

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch for your feature
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

This project is licensed under the ISC License.

---

## 📧 Support

For issues, questions, or suggestions, please reach out or create an issue in the repository.

---

**Happy Testing! 🎉**
