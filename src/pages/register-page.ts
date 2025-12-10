import { Page } from '@playwright/test';
import { BasePage } from './base-page';

export class RegisterPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private selectors: Record<string, string> = {
    firstName: '#customer\\.firstName',
    lastName: '#customer\\.lastName',
    address: '#customer\\.address\\.street',
    city: '#customer\\.address\\.city',
    state: '#customer\\.address\\.state',
    zipCode: '#customer\\.address\\.zipCode',
    phone: '#customer\\.phoneNumber',
    ssn: '#customer\\.ssn',
    username: '#customer\\.username',
    password: '#customer\\.password',
    confirm: '#repeatedPassword'
  };

  async fillForm(data: Record<string, string>) {
    for (const field in data) {
      await this.page.locator(this.selectors[field]).fill(data[field]);
    }
  }

  async submit() {
    await this.page.getByRole('button', { name: 'Register' }).click();
  }
}
