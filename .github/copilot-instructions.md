# Playwright Amazon Automation Testing Framework

## Project Overview

This is a comprehensive Playwright automation testing framework using the Page Object Model (POM) pattern for testing amazon.in website with JavaScript.

## Project Structure

- **pages/**: Page Object Model classes for different Amazon pages
- **tests/**: Test specifications organized by page/feature
- **utils/**: Utility functions and test data
- **playwright.config.js**: Playwright configuration
- **package.json**: Dependencies and scripts

## Getting Started

### Prerequisites
- Node.js 14+
- npm 6+

### Installation

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

### Running Tests

```bash
# Run all tests
npm test

# Run in headed mode (with browser UI)
npm run test:headed

# Run in debug mode
npm run test:debug

# Run with UI mode
npm run test:ui

# View test report
npm run test:report
```

## Key Features

- ✅ Page Object Model architecture
- ✅ Cross-browser testing (Chrome, Firefox, Safari)
- ✅ Mobile device testing support
- ✅ Automatic screenshots on failure
- ✅ Video recording on failure
- ✅ HTML report generation
- ✅ Parallel test execution
- ✅ Comprehensive test utilities

## Test Coverage

- **Home Page**: 7 test cases
- **Search Results**: 7 test cases
- **Product Details**: 10 test cases
- **Cart**: 8 test cases
- **Login**: 10 test cases

**Total: 42 test cases**

## Page Objects

1. **AmazonHomePage**: Navigate and search
2. **SearchResultsPage**: Browse and filter results
3. **ProductDetailsPage**: View product details
4. **CartPage**: Manage cart items
5. **LoginPage**: Handle user authentication

## Configuration

Update test data in `utils/testData.js`:

```javascript
validCredentials: { email, password }
searchQueries: { product names }
priceRange: { min, max }
urls: { endpoints }
```

## Troubleshooting

- **Selectors not found**: Run `npm run codegen` to verify locators
- **Timeouts**: Increase timeout in `playwright.config.js`
- **Browser issues**: Run `npx playwright install --with-deps`

## Additional Commands

```bash
# Record new tests interactively
npm run codegen

# Run specific test file
npx playwright test tests/homePageTests.spec.js

# Run tests on specific browser
npx playwright test --project=chromium

# Run tests on mobile
npx playwright test --project="Mobile Chrome"
```

## Important Notes

- All locators are defined in page classes
- Test data should be updated before running
- Screenshots and videos are saved only on failures
- HTML reports are generated after each test run

## Best Practices Applied

- Page Object Model pattern
- Explicit waits instead of hardcoded delays
- Reusable utility functions
- Independent test cases
- Descriptive test names
- Comprehensive documentation

---

For more details, see [README.md](../README.md)
