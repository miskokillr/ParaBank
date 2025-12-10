import { Given, When, Then, defineStep } from '@cucumber/cucumber';
import assert from 'assert';
import type { CustomWorldType } from '../support/world';
import { ParabankLoginPage } from '../pages/login-page';
import { BaseAssertions } from '../assertions/base-assertions';
import { AccountOverviewAssertions } from '../assertions/accounts-overview-assertions';
import { LoginAssertions } from '../assertions/login-assertions';
import { RegisterAssertions } from '../assertions/register-assertions';

console.log("the right ssssStep definitions loaded");

Given('I open the Parabank login page', async function (this: CustomWorldType) {
  this.loginPage = new ParabankLoginPage(this.session!.page);
  await this.loginPage.goToLoginPage();
});

When('I login with username {string} and password {string}',
  async function (this: CustomWorldType, username: string, password: string) {

    this.loginPage = new ParabankLoginPage(this.session!.page);

    await this.loginPage.login(username, password);
  }
);

defineStep('The Logout Link is visible and enabled in the nav menu proving that I am logged in', async function (this: CustomWorldType) {
  this.baseAssertions = new BaseAssertions(this.session!.page);
  await this.baseAssertions.loginLinkShouldBeVisibleAndEnabledInNavMenu();
});

Then('The AccountOverview table is visible', async function (this: CustomWorldType) {
  const accountOverviewAssertions = new AccountOverviewAssertions(this.session!.page);
  await accountOverviewAssertions.accountOverviewTableIsVisible();
});

Then('I am denied access and an error message {string} is displayed', async function (this: CustomWorldType, errorMessage: string) {
  const logInAssertions = new LoginAssertions(this.session!.page);
  await logInAssertions.internalErrorMessageIsLogged(errorMessage);
});

When("I click on the registration link", async function (this: CustomWorldType) {
  const loginPage = new ParabankLoginPage(this.session!.page);
  await loginPage.clickOnRegserLink();
})

Then("The registration form is displayed", async function (this: CustomWorldType) {
  const registerAssertions = new RegisterAssertions(this.session!.page)
  await registerAssertions.assertThatRegistrationformIsVisible();
})

When('I login with the newly registered user', async function (this: CustomWorldType) {
  this.loginPage = new ParabankLoginPage(this.session!.page);

  await this.loginPage.login(
    this.generatedUsername!,
    this.generatedPassword!
  );
});

