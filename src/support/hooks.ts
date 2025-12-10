import { Before, After, BeforeAll } from '@cucumber/cucumber';
import type { CustomWorldType } from './world';
import { PlaywrightBrowserFactory } from '../factories/PlaywrightBrowserFactory';
import { BrowserTypesEnum } from '../factories/BrowserTypesEnum';
import { getDefaultRegistrationData } from '../test-data';
import { TestUser } from '../test-user';
import { RegisterPage } from '../pages/register-page';
import { expect } from 'playwright/test';
import { ParabankLoginPage } from '../pages/login-page';

Before(async function (this: CustomWorldType) {
  this.session = await PlaywrightBrowserFactory.createBrowserSession(
    BrowserTypesEnum.CHROMIUM,
    false
  );


  this.formData = getDefaultRegistrationData();
  const random = Math.random().toString(36).substring(2, 8);


  this.formData.username = `user_${random}`;
  this.formData.password = this.formData.password;

  TestUser.username = this.formData.username;
  TestUser.password = this.formData.password;


});

After(async function (this: CustomWorldType) {
  if (this.session) {
    await this.session.page.close();
    await this.session.browser.close();
  }
});
