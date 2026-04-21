import { BasePage } from './BasePage.js';

export class SearchResultsPage extends BasePage {
  // Locators
  constructor(page) {
    super(page);
    this.searchResultsHeading = "h1:has-text('Results')";
    this.productItems = '[data-component-type="s-search-result"]';
    this.productTitles = '[data-component-type="s-search-result"] h2 a';
    this.productPrices = '[data-component-type="s-search-result"] .a-price-whole';
    this.ratingFilter = '.s-filter-breadcrumb';
    this.sortDropdown = '.s-result-list-view-options-unit select';
    this.applyFiltersButton = 'input[value="Apply"]';
    this.priceFilter = '.s-input-range';
    this.brandFilter = '.s-filter-item-control input[type="checkbox"]';
  }

  async getSearchResultsCount() {
    return await this.page.locator(this.productItems).count();
  }

  async getFirstProductTitle() {
    return await this.getText(this.productTitles);
  }

  async clickFirstProduct() {
    await this.click(this.productTitles);
  }

  async getFirstProductPrice() {
    return await this.getText(this.productPrices);
  }

  async sortByPriceLowToHigh() {
    await this.click(this.sortDropdown);
    await this.page.selectOption(this.sortDropdown, 'price-asc-rank');
  }

  async sortByPriceHighToLow() {
    await this.click(this.sortDropdown);
    await this.page.selectOption(this.sortDropdown, 'price-desc-rank');
  }

  async filterByPriceRange(minPrice, maxPrice) {
    const priceRangeInputs = await this.page.locator(this.priceFilter).all();
    if (priceRangeInputs.length >= 2) {
      await priceRangeInputs[0].fill(minPrice.toString());
      await priceRangeInputs[1].fill(maxPrice.toString());
    }
  }

  async getPageHeading() {
    return await this.getText(this.searchResultsHeading);
  }

  async isSearchResultsPageDisplayed() {
    return await this.isVisible(this.productItems);
  }
}
