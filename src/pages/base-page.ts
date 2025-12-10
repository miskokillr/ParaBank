import { Locator, Page } from "playwright";

export class BasePage {
  protected page: Page;
  protected accountOverviewNavLink: Locator;


  constructor(page: Page) {
    this.page = page;
    this.accountOverviewNavLink = page.getByRole('link', { name: 'Accounts Overview' });
  }

  async open(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  async click(locator: string) {
    await this.page.click(locator);
  }

  async type(locator: string, text: string) {
    await this.page.fill(locator, text);
  }

  async getText(locator: string) {
    return await this.page.textContent(locator);
  }

  async navigateToAccountOverviewPage(locator: string) {
    await this.accountOverviewNavLink.click();
  }
}