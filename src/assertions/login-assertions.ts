import { Page, Locator } from "playwright";
import { expect } from "@playwright/test"

export class LoginAssertions {
  private page: Page;
  private errorHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.errorHeader = page.locator('p.error');
  }

  async internalErrorMessageIsLogged(errorMessage: string) {
    console.log('erooororororo' + await this.page.locator('p.error').innerText());

    await expect(this.errorHeader).toHaveText(errorMessage);
  }
}
