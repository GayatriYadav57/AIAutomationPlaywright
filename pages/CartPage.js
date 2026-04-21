import { BasePage } from './BasePage.js';

export class CartPage extends BasePage {
  // Locators
  constructor(page) {
    super(page);
    this.cartItems = '[data-component-type="s-cart-item"]';
    this.itemTitle = '.sc-product-link';
    this.itemPrice = '.a-price-whole';
    this.itemQuantity = 'select[data-a-name="quantity"]';
    this.deleteButton = 'input[value="Delete"]';
    this.saveForLaterButton = 'input[value="Save for later"]';
    this.proceedToCheckoutButton = 'input[name="proceedToRetailCheckout"]';
    this.cartSubtotal = '.sc-subtotal-label';
    this.emptyCartMessage = '.sc-empty-cart-header';
    this.cartCount = '.sc-cart-header-count';
  }

  async getCartItemsCount() {
    return await this.page.locator(this.cartItems).count();
  }

  async getFirstItemTitle() {
    return await this.getText(this.itemTitle);
  }

  async getFirstItemPrice() {
    return await this.getText(this.itemPrice);
  }

  async updateQuantity(quantity, itemIndex = 0) {
    const quantitySelects = await this.page.locator(this.itemQuantity).all();
    if (quantitySelects.length > itemIndex) {
      await quantitySelects[itemIndex].selectOption(quantity.toString());
    }
  }

  async deleteItem(itemIndex = 0) {
    const deleteButtons = await this.page.locator(this.deleteButton).all();
    if (deleteButtons.length > itemIndex) {
      await deleteButtons[itemIndex].click();
    }
  }

  async saveForLater(itemIndex = 0) {
    const saveButtons = await this.page.locator(this.saveForLaterButton).all();
    if (saveButtons.length > itemIndex) {
      await saveButtons[itemIndex].click();
    }
  }

  async proceedToCheckout() {
    await this.click(this.proceedToCheckoutButton);
  }

  async getCartSubtotal() {
    return await this.getText(this.cartSubtotal);
  }

  async isCartEmpty() {
    return await this.isVisible(this.emptyCartMessage);
  }
}
