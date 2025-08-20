export class BasePage {
    constructor(page) {
      this.page = page;
    }
  
    async navigateTo(url) {
      await this.page.goto(url);
    }
  
    async getTitle() {
      return await this.page.title();
    }
     async takeScreenshot(page, fileName) {
     await page.screenshot({ path: `screenshots/${fileName}.png` });
    }
  }