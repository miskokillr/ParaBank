import { Given, When, Then, defineStep } from '@cucumber/cucumber';
import { RegisterAssertions } from '../assertions/register-assertions';
import type { CustomWorldType } from '../support/world';
import { RegisterPage } from '../pages/register-page';
import { expect } from 'playwright/test';
import { getDefaultRegistrationData } from '../test-data';

When('I fill in the registration form without entering one of the mandtory fields:',
  async function (this: CustomWorldType, dataTable) {
    const page = this.session!.page;
    this.registerPage = new RegisterPage(page);

    const formData = dataTable.rowsHash();

    await this.registerPage.fillForm(formData);
  }
);

When('I submit the registration form', async function (this: CustomWorldType) {

  this.registerPage = new RegisterPage(this.session!.page);

  await this.registerPage.submit();
});

Then('the required field error: {string} should be displayed', async function (this: CustomWorldType, message: string) {
  this.registrationAssertions = new RegisterAssertions(this.session!.page);
  await this.registrationAssertions.assertErrorMessage(message);

});

When('I fill in the registration form with mismatched passwords',
  async function (this: CustomWorldType) {

    this.formData ??= getDefaultRegistrationData();

    this.formData.password = "abc123";
    this.formData.confirm = "differentPassword";

    this.registerPage = new RegisterPage(this.session!.page);
    await this.registerPage.fillForm(this.formData);
  }
);

Given('a user already exists with username {string}', async function (this: CustomWorldType, username: string) {

  this.registerPage = new RegisterPage(this.session!.page);

  this.formData = getDefaultRegistrationData();
  this.formData.username = username;

  await this.registerPage.fillForm(this.formData);
  await this.registerPage.submit();

  const usernameError = this.session!.page.locator('#customer\\.username\\.errors');

  if (await usernameError.isVisible()) {
    console.log(`User "${username}" already exists — skip creation.`);
    return;
  }
  await expect(this.page.getByText('Welcome')).toBeVisible();

}
);

When('I try to register using the username {string}',
  async function (this: CustomWorldType, username: string) {

    this.formData ??= getDefaultRegistrationData();
    this.formData.username = username;

    this.registerPage = new RegisterPage(this.session!.page);
    await this.registerPage.fillForm(this.formData);
  }
);

When('I register a new user with a unique username', async function (this: CustomWorldType) {
  this.registerPage = new RegisterPage(this.session!.page);
  this.formData ??= getDefaultRegistrationData();

  const random = Math.random().toString(36).substring(2, 8);

  this.formData.username = `user_${random}`;
  console.log('usernameeeee: ' + this.formData.username);
  this.generatedUsername = this.formData.username;
  this.generatedPassword = this.formData.password;

  await this.registerPage.fillForm(this.formData)


});