import { BasePage } from './BasePage.js';

export class ProductDetailsPage extends BasePage {
  // Locators
  constructor(page) {
    super(page);
    this.productTitle = '#productTitle';
    this.productPrice = '.a-price-whole';
    this.addToCartButton = '#add-to-cart-button';
    this.buyNowButton = '#buy-now-button';
    this.productImage = '#landingImage';
    this.productDescription = '#feature-bullets';
    this.ratingAndReviews = 'div[data-feature-name="acBadge_feature_div"]';
    this.quantityDropdown = '#quantity';
    this.stockStatus = '#availability span';
    this.reviewScore = '.a-icon-star span';
    this.wishListButton = '#wishlistButton';
    this.shareButton = '#a-autoid-4';
  }

  async getProductTitle() {
    return await this.getText(this.productTitle);
  }

  async getProductPrice() {
    return await this.getText(this.productPrice);
  }

  async addProductToCart() {
    await this.click(this.addToCartButton);
  }

  async buyNow() {
    await this.click(this.buyNowButton);
  }

  async selectQuantity(quantity) {
    await this.page.selectOption(this.quantityDropdown, quantity.toString());
  }

  async getStockStatus() {
    return await this.getText(this.stockStatus);
  }

  async isProductImageDisplayed() {
    return await this.isVisible(this.productImage);
  }

  async getReviewScore() {
    return await this.getText(this.reviewScore);
  }

  async addToWishList() {
    await this.click(this.wishListButton);
  }

  async getProductDescription() {
    return await this.getText(this.productDescription);
  }

  async isAddToCartButtonEnabled() {
    return await this.page.isEnabled(this.addToCartButton);
  }
}
