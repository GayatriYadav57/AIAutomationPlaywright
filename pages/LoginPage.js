import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  // Locators
  constructor(page) {
    super(page);
    this.emailInput = '#ap_email';
    this.passwordInput = '#ap_password';
    this.loginButton = '#signInSubmit';
    this.continueButton = '#continue';
    this.rememberMeCheckbox = '#rememberMe';
    this.needAccountLink = 'a[href*="ap_customer_registration"]';
    this.forgotPasswordLink = 'a[href*="ap_password_reset"]';
    this.errorMessage = '.a-alert-content';
    this.amazonLogo = 'a[href="/"]';
  }

  async login(email, password) {
    await this.fill(this.emailInput, email);
    await this.click(this.continueButton);
    await this.page.waitForSelector(this.passwordInput);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async enterEmail(email) {
    await this.fill(this.emailInput, email);
  }

  async clickContinue() {
    await this.click(this.continueButton);
  }

  async enterPassword(password) {
    await this.fill(this.passwordInput, password);
  }

  async clickLogin() {
    await this.click(this.loginButton);
  }

  async checkRememberMe() {
    await this.click(this.rememberMeCheckbox);
  }

  async clickForgotPassword() {
    await this.click(this.forgotPasswordLink);
  }

  async clickCreateNewAccount() {
    await this.click(this.needAccountLink);
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async isLoginPageDisplayed() {
    return await this.isVisible(this.emailInput);
  }
}
