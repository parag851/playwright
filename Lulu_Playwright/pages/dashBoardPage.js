import { BasePage } from './basePage.js';

export class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;

    // Locators for dashboard elements
    this.dashboardHeader = page.locator('h6.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module'); // Dashboard header
    this.profileDropdown = page.locator('.oxd-userdropdown-name'); // Profile dropdown
    this.logoutButton = page.locator('a[href*="logout"]'); // Logout button
  }

  async isDashboardHeaderVisible() {
    return await this.dashboardHeader.isVisible(); // Check if the dashboard header is visible
  }

  async getDashboardHeaderText() {
    return await this.dashboardHeader.textContent(); // Get the text of the dashboard header
  }

  async logout() {
    await this.profileDropdown.click(); // Open the profile dropdown
    await this.logoutButton.click(); // Click the logout button
  }
}