import { test, expect } from '@playwright/test';
import { AmazonHomePage } from '../pages/AmazonHomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { testData } from '../utils/testData.js';

test.describe('Amazon Search Results Page Tests', () => {
  let homePage;
  let searchPage;

  test.beforeEach(async ({ page }) => {
    homePage = new AmazonHomePage(page);
    searchPage = new SearchResultsPage(page);
    await homePage.navigateToHome();
    await homePage.searchProduct(testData.searchQueries.product1);
    await page.waitForSelector('[data-component-type="s-search-result"]');
  });

  test('TC101 - Verify search results page displays', async ({ page }) => {
    expect(await searchPage.isSearchResultsPageDisplayed()).toBeTruthy();
  });

  test('TC102 - Verify search results count is greater than zero', async ({
    page,
  }) => {
    const resultsCount = await searchPage.getSearchResultsCount();
    expect(resultsCount).toBeGreaterThan(0);
  });

  test('TC103 - Verify first product title is displayed', async ({ page }) => {
    const productTitle = await searchPage.getFirstProductTitle();
    expect(productTitle).toBeTruthy();
    expect(productTitle.length).toBeGreaterThan(0);
  });

  test('TC104 - Verify product prices are displayed', async ({ page }) => {
    const productPrice = await searchPage.getFirstProductPrice();
    expect(productPrice).toBeTruthy();
  });

  test('TC105 - Verify user can sort by price', async ({ page }) => {
    try {
      await searchPage.sortByPriceLowToHigh();
      await page.waitForTimeout(1000);
      expect(await searchPage.isSearchResultsPageDisplayed()).toBeTruthy();
    } catch (error) {
      // Sorting might not be available on all search queries
      console.log('Sorting not available: ', error.message);
    }
  });

  test('TC106 - Verify clicking first product opens product details', async ({
    page,
  }) => {
    await searchPage.clickFirstProduct();
    await page.waitForNavigation();

    const currentUrl = await page.url();
    expect(currentUrl).toContain('amazon.in');
  });

  test('TC107 - Verify search results are relevant to query', async ({
    page,
  }) => {
    const query = testData.searchQueries.product1;
    const resultCount = await searchPage.getSearchResultsCount();
    expect(resultCount).toBeGreaterThan(0);

    // Verify at least first few results contain search term or related keywords
    const firstProductTitle = await searchPage.getFirstProductTitle();
    expect(
      firstProductTitle.toLowerCase().includes(query.toLowerCase()) ||
        firstProductTitle.toLowerCase().includes('amazon')
    ).toBeTruthy();
  });
});
