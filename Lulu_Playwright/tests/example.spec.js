import { test, expect } from '@playwright/test';
import { LogInPage } from '../pages/loginPage.js';
import { DashboardPage } from '../pages/dashBoardPage.js';
import loginTestData from '../TestData/loginTestData.json'; // Import the JSON file



test.describe('Data-Driven Login Tests', () => {
  for (const data of loginTestData) {
    test(`Login test with username: ${data.username} and password: ${data.password}`, async ({ page }) => {
      const loginPage = new LogInPage(page);
      const dashboardPage = new DashboardPage(page);

      // Navigate to the login page
      await loginPage.navigateToLoginPage();

      // Perform login
      await loginPage.login(data.username, data.password);

      // Take a screenshot after login attempt
      await loginPage.takeScreenshot(page, `login-${data.username}`);

      if (data.expectedResult === 'success') {
        // Verify successful login
        await expect(page).toHaveURL(/dashboard/);
        await expect(dashboardPage.isDashboardHeaderVisible()).toBeTruthy();
      } else {
        // Verify error message for failed login
        const errorMessage = await loginPage.getErrorMessage();
        expect(errorMessage).toContain('Invalid credentials');
      }
    });
  }
});


test('Login with valid credentials', async ({ page }) => {
  const loginPage = new LogInPage(page);

  // Navigate to the login page
  await loginPage.navigateToLoginPage();

  // Perform login
  await loginPage.login('Admin', 'admin123');
  await loginPage.takeScreenshot(page, 'login-page'); // Take a screenshot of the login page
  // Verify successful login by checking the URL or dashboard element
  await expect(page).toHaveURL(/dashboard/);
});

test('Login with invalid credentials', async ({ page }) => {
  const loginPage = new LogInPage(page);

  // Navigate to the login page
  await loginPage.navigateToLoginPage();

  // Perform login with invalid credentials
  await loginPage.login('invalidUser', 'invalidPass');

  // Verify error message
  const errorMessage = await loginPage.getErrorMessage();
  expect(errorMessage).toContain('Invalid credentials');

});

test('Navigate to Dashboard and Logout', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const loginPage = new LogInPage(page);
  // Navigate to the login page
  await loginPage.navigateToLoginPage();
  await loginPage.takeScreenshot(page, 'login-page'); // Take a screenshot of the login page
  // Perform login
  await loginPage.login('Admin', 'admin123');
  // Check if the dashboard header is visible
  await expect(dashboardPage.isDashboardHeaderVisible()).toBeTruthy();
   // Perform logout
  await dashboardPage.logout();

  // Verify successful logout 
  await expect(page).toHaveURL(/index.php/);
});