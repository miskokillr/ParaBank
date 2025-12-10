import { Page } from "playwright";
import { BasePage } from "./base-page";

export class ParabankLoginPage extends BasePage {

  private usernameInput = this.page.locator("input[name='username']");;
  private passwordInput = this.page.locator("input[name='password']");
  private loginButton = this.page.locator("input[value='Log In']");
  private registerLink = this.page.getByRole('link', { name: 'Register' });

  constructor(page: Page) {
    super(page);
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async goToLoginPage() {
    await this.open("http://localhost:8080/parabank/index.htm?ConnType=JDBC")
  }

  async clickOnRegserLink() {
    await this.registerLink.click();
  }
  async login(username: string, password: string) {
    console.log("▶ START login()");

    console.log("▶ Filling username...");
    await this.usernameInput.fill(username);

    console.log("▶ Filling password...");
    await this.passwordInput.fill(password);

    console.log("▶ Clicking login button...");
    await this.loginButton.click();

    console.log("▶ END login()");
  }

}
