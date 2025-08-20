import { BasePage } from './basePage.js';

export class LogInPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"]'); // Locator for the username field
    this.passwordInput = page.locator('input[name="password"]'); // Locator for the password field
    this.loginButton = page.locator('button[type="submit"]'); // Locator for the login button
    this.errorMessage = page.locator('.oxd-alert-content'); // Locator for error messages (if any)
  }

  async navigateToLoginPage() {
    await this.page.goto('/web/index.php/auth/login');
  }

  async login(username, password) {
    await this.usernameInput.fill(username); // Fill in the username
    await this.passwordInput.fill(password); // Fill in the password
    await this.loginButton.click(); // Click the login button
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent(); // Retrieve the error message text
  }
}