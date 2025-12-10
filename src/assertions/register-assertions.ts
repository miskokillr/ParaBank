import { Page, Locator } from "playwright";
import { expect } from "@playwright/test"

export class RegisterAssertions {
  private page: Page;
  private registrationForm: Locator;
  private errorMap: Record<string, string>;
  private errorPasswordDidntMatch: Locator;

  constructor(page: Page) {
    this.page = page;
    this.registrationForm = page.locator('#customerForm');
    this.errorPasswordDidntMatch = page.locator('#repeatedPassword\\.errors');
    this.errorMap = {
      'First name is required.': '#customer\\.firstName\\.errors',
      'Last name is required.': '#customer\\.lastName\\.errors',
      'Address is required.': '#customer\\.address\\.street\\.errors',
      'City is required.': '#customer\\.address\\.city\\.errors',
      'State is required.': '#customer\\.address\\.state\\.errors',
      'Zip Code is required.': '#customer\\.address\\.zipCode\\.errors',
      'Phone number is required.': '#customer\\.phoneNumber\\.errors',
      'Social Security Number is required.': '#customer\\.ssn\\.errors',
      'Username is required.': '#customer\\.username\\.errors',
      'Password is required.': '#customer\\.password\\.errors',
      'Password confirmation is required.': '#repeatedPassword\\.errors',
      'This username already exists.': '#customer\\.username\\.errors',
      'Passwords did not match.': '#repeatedPassword\\.errors',
    };
  }

  async assertThatRegistrationformIsVisible() {
    await this.registrationForm.isVisible();
  }

  async assertErrorMessage(errorMessage: string) {
    const selector = this.errorMap[errorMessage];

    if (!selector) {
      throw new Error(`Unknown error message: "${errorMessage}"`);
    }

    const errorLocator = this.page.locator(selector);

    await expect(errorLocator).toBeVisible();
    await expect(errorLocator).toHaveText(errorMessage);
  }
}