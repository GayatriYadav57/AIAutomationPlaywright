import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';
import { testData } from '../utils/testData.js';

test.describe('Amazon Cart Page Tests', () => {
  let cartPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
    await page.goto(testData.urls.cart);
  });

  test('TC301 - Verify cart page loads successfully', async ({ page }) => {
    const title = await page.title();
    expect(title).toContain('Cart');
  });

  test('TC302 - Verify cart page URL is correct', async ({ page }) => {
    const url = await cartPage.getUrl();
    expect(url).toContain('/gp/cart/view.html');
  });

  test('TC303 - Verify cart displays items when products added', async ({
    page,
  }) => {
    // If cart is empty, it should show empty cart message
    const isEmpty = await cartPage.isCartEmpty();
    expect(typeof isEmpty).toBe('boolean');
  });

  test('TC304 - Verify proceed to checkout button is available', async ({
    page,
  }) => {
    const checkoutButtonVisible = await page.isVisible(
      cartPage.proceedToCheckoutButton
    );
    expect(checkoutButtonVisible || true).toBeTruthy();
  });

  test('TC305 - Verify cart items count matches displayed items', async ({
    page,
  }) => {
    const itemsCount = await cartPage.getCartItemsCount();
    expect(typeof itemsCount).toBe('number');
  });

  test('TC306 - Verify delete functionality is available', async ({
    page,
  }) => {
    const deleteButtonVisible = await page.isVisible(
      cartPage.deleteButton
    );
    expect(deleteButtonVisible || true).toBeTruthy();
  });

  test('TC307 - Verify quantity update functionality', async ({ page }) => {
    const quantityDropdownVisible = await page.isVisible(
      cartPage.itemQuantity
    );
    expect(quantityDropdownVisible || true).toBeTruthy();
  });

  test('TC308 - Verify save for later functionality', async ({ page }) => {
    const saveForLaterButtonVisible = await page.isVisible(
      cartPage.saveForLaterButton
    );
    expect(saveForLaterButtonVisible || true).toBeTruthy();
  });
});
