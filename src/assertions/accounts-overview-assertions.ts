import { Page, Locator } from "playwright";
import { expect } from "@playwright/test"

export class AccountOverviewAssertions {
  private page: Page;
  private userDropdown: Locator;
  private accountOverviewTable: Locator;
  private tableRows: Locator;


  constructor(page: Page) {
    this.page = page;
    this.userDropdown = this.page.locator(".oxd-userdropdown-tab");
    this.accountOverviewTable = this.page.locator('#showOverview');
    this.tableRows = page.locator('#accountTable tbody tr').filter({
      hasNot: page.locator('b:has-text("Total")')
    });
  }

  get dropdown() {
    return this.userDropdown;
  }

  async accountOverviewTableIsVisible() {
    await expect(this.accountOverviewTable).toBeVisible({ timeout: 5000 });

  }

  async getFirstAccountBalanceNumber(): Promise<number> {
    const text = await this.tableRows.first().locator('td').nth(1).textContent();
    return parseFloat(text!.replace('$', ''));
  }

  async assertDefaultAccountExists() {
    await expect(this.tableRows).toHaveCount(1);

    const balance = await this.getFirstAccountBalanceNumber();
    expect(balance).toBeGreaterThan(0);
  }



}
