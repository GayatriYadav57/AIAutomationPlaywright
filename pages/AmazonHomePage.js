import { BasePage } from './BasePage.js';

export class AmazonHomePage extends BasePage {
  // Locators
  constructor(page) {
    super(page);
    this.searchBox = '#twotabsearchtextinput';
    this.searchButton = 'input[value="Go"]';
    this.logo = 'a[href="/"]';
    this.accountMenu = '#nav-link-accountList';
    this.cartLink = 'a[href="/gp/cart/view.html"]';
    this.hamburgerMenu = '#nav-hamburger-menu';
    this.dealsLink = 'a[href="/deals"]';
    this.bestSellersLink = 'a[href="/?node=3735659031"]';
    this.todaysDealsLink = "span:has-text(\"Today's Deals\")";
  }

  async navigateToHome() {
    await this.goto('/');
  }

  async searchProduct(productName) {
    await this.fill(this.searchBox, productName);
    await this.click(this.searchButton);
  }

  async clickAccount() {
    await this.click(this.accountMenu);
  }

  async clickCart() {
    await this.click(this.cartLink);
  }

  async clickHamburgerMenu() {
    await this.click(this.hamburgerMenu);
  }

  async getSearchBoxPlaceholder() {
    return await this.page.locator(this.searchBox).getAttribute('placeholder');
  }

  async isLogoDisplayed() {
    return await this.isVisible(this.logo);
  }

  async isSearchBoxVisible() {
    return await this.isVisible(this.searchBox);
  }
}
