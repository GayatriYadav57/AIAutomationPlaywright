import { BasePage } from './BasePage.js';

export class FashionJewelryPage extends BasePage {
  // Locators
  constructor(page) {
    super(page);
    this.fashionLink = 'a[href*="fashion"], a:has-text("Fashion")';
    this.pageNumberLink = (pageNum) => `a:has-text("${pageNum}")`;
    this.jewelryLink = 'a:has-text("Jewellery")';
    this.banglesAndBraceletsLink = 'a:has-text("Bangles & Bracelets")';
    this.productImage = '.s-product-image-container';
    this.productCard = '.s-widget-container.s-spacing-small';
    this.productPrice = '#corePrice_feature_div';
  }

  async navigateToHome() {
    await this.goto('/');
  }

  async clickFashionCategory() {
    await this.click(this.fashionLink);
    await this.page.waitForLoadState('networkidle');
  }

  async selectPageNumber(pageNum) {
    await this.click(this.pageNumberLink(pageNum));
    await this.page.waitForLoadState('networkidle');
  }

  async clickJewelleryCategory() {
    await this.click(this.jewelryLink);
    await this.page.waitForLoadState('networkidle');
  }

  async clickBanglesAndBraceletsSubcategory() {
    await this.click(this.banglesAndBraceletsLink);
    await this.page.waitForLoadState('networkidle');
  }

  async clickProductByIndex(index = 0) {
    const productImages = await this.page.locator(this.productImage).all();
    if (productImages.length > index) {
      // Wait for popup and click
      const newPagePromise = this.page.waitForEvent('popup');
      await productImages[index].click();
      return await newPagePromise;
    }
    throw new Error(`Product at index ${index} not found`);
  }

  async getProductPriceFromProductPage(productPage) {
    const priceText = await productPage.locator(this.productPrice).textContent();
    return priceText;
  }

  async clickPriceElement() {
    await this.click(this.productPrice);
  }

  async getProductsCount() {
    return await this.page.locator(this.productCard).count();
  }

  async isJeweleryPageDisplayed() {
    return await this.isVisible(this.banglesAndBraceletsLink);
  }
}
