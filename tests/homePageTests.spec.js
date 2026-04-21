import { test, expect } from '@playwright/test';
import { AmazonHomePage } from '../pages/AmazonHomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { testData } from '../utils/testData.js';

test.describe('Amazon Home Page Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new AmazonHomePage(page);
    await homePage.navigateToHome();
  });

  test('TC001 - Verify Amazon home page loads successfully', async ({
    page,
  }) => {
    const title = await homePage.getTitle();
    expect(title).toContain('Amazon');
  });

  test('TC002 - Verify home page elements are visible', async ({ page }) => {
    expect(await homePage.isLogoDisplayed()).toBeTruthy();
    expect(await homePage.isSearchBoxVisible()).toBeTruthy();
  });

  test('TC003 - Verify user can search for a product', async ({ page }) => {
    const searchPage = new SearchResultsPage(page);
    await homePage.searchProduct(testData.searchQueries.product1);
    await page.waitForSelector('[data-component-type="s-search-result"]');

    expect(await searchPage.isSearchResultsPageDisplayed()).toBeTruthy();
    expect(await searchPage.getSearchResultsCount()).toBeGreaterThan(0);
  });

  test('TC004 - Verify search results contain the searched product', async ({
    page,
  }) => {
    const searchPage = new SearchResultsPage(page);
    const query = testData.searchQueries.product2;
    await homePage.searchProduct(query);
    await page.waitForSelector('[data-component-type="s-search-result"]');

    const firstProductTitle = await searchPage.getFirstProductTitle();
    expect(firstProductTitle.toLowerCase()).toContain(query.toLowerCase());
  });

  test('TC005 - Verify cart link is visible on home page', async ({
    page,
  }) => {
    const isCartLinkVisible = await homePage.isVisible(homePage.cartLink);
    expect(isCartLinkVisible).toBeTruthy();
  });

  test('TC006 - Verify account menu is accessible', async ({ page }) => {
    const isAccountMenuVisible = await homePage.isVisible(
      homePage.accountMenu
    );
    expect(isAccountMenuVisible).toBeTruthy();
  });

  test('TC007 - Verify multiple product searches', async ({ page }) => {
    const searchPage = new SearchResultsPage(page);
    const products = [
      testData.searchQueries.product1,
      testData.searchQueries.product2,
    ];

    for (const product of products) {
      await homePage.navigateToHome();
      await homePage.searchProduct(product);
      await page.waitForSelector('[data-component-type="s-search-result"]');
      expect(await searchPage.getSearchResultsCount()).toBeGreaterThan(0);
    }
  });
});
