import { Page, Locator } from "playwright";
import { expect } from "@playwright/test"

export class BaseAssertions {
  private page: Page;
  private userDropdown: Locator;
  private navLogOutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userDropdown = this.page.locator(".oxd-userdropdown-tab");
    this.navLogOutLink = this.page.getByRole('link', { name: 'Log Out' });
  }

  get dropdown() {
    return this.userDropdown;
  }

  async loginLinkShouldBeVisibleAndEnabledInNavMenu() {
    await expect(this.navLogOutLink).toBeVisible();
    await expect(this.navLogOutLink).toBeEnabled();
  }

  async userDropdownIsVisible() {
    await expect(this.userDropdown).toBeVisible();
  }

  async userDropdownIsClickable() {
    await expect(this.userDropdown).toBeEnabled();
  }
}
