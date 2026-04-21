// Base Page class - parent class for all page objects
export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async getTitle() {
    return await this.page.title();
  }

  async getUrl() {
    return this.page.url();
  }

  async click(locator) {
    await this.page.click(locator);
  }

  async fill(locator, text) {
    await this.page.fill(locator, text);
  }

  async getText(locator) {
    return await this.page.textContent(locator);
  }

  async waitForElement(locator) {
    await this.page.waitForSelector(locator);
  }

  async isVisible(locator) {
    return await this.page.isVisible(locator);
  }

  async press(key) {
    await this.page.press('body', key);
  }

  async waitForNavigation() {
    await this.page.waitForNavigation();
  }

  async goBack() {
    await this.page.goBack();
  }

  async reload() {
    await this.page.reload();
  }

  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }
}
