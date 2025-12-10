import { Locator, Page } from "playwright";
import { BasePage } from "./base-page";
import { expect } from "playwright/test";

export class OpenNewAccountPage extends BasePage {

    public openNewAccountLink: Locator;
    private accountTypeDropdown: Locator;
    private fundingAccountDropdown: Locator;
    private openAccountButton: Locator;
    private successMessage: Locator;
    private newAccountIdLink: Locator;
    private missingAccountTypeError: Locator;
    private missingFundingAccountError: Locator;
    private accountFrom: Locator;


    constructor(page: Page) {
        super(page);
        this.openNewAccountLink = this.page.getByRole('link', { name: 'Open New Account' });
        this.accountTypeDropdown = this.page.locator("#type");
        this.fundingAccountDropdown = this.page.locator("#fromAccountId");
        this.openAccountButton = this.page.locator('input[value="Open New Account"]');
        this.successMessage = this.page.locator("text=Account Opened!");
        this.newAccountIdLink = this.page.locator("#newAccountId");
        this.missingAccountTypeError = this.page.locator("span#type.errors");
        this.missingFundingAccountError = this.page.locator("span#fromAccountId.errors");
        this.accountFrom = this.page.locator("#fromAccountId");

    }
    async navigateToOpenNewAccountPage(locator: string): Promise<void> {
        await this.openNewAccountLink.click();
    }
    async selectAccountType(type: string) {
        await this.accountTypeDropdown.selectOption(type.toUpperCase());
    }

    async selectFundingAccount() {
        const firstOption = await this.fundingAccountDropdown.locator("option").nth(1).getAttribute("value");
        await this.fundingAccountDropdown.selectOption(firstOption!);
    }

    async submitNewAccount() {
        await this.openAccountButton.click();
        await expect(this.successMessage).toBeVisible();

        return await this.newAccountIdLink.innerText();
    }

    async openDefaultNewAccount() {
        await this.selectAccountType("CHECKING");
        await this.selectFundingAccount();
        return await this.submitNewAccount();
    }

    async assertSuccessMessageVisible() {
        await expect(this.successMessage).toBeVisible();
    }

    async clearAccountTypeSelection() {
        await this.accountTypeDropdown.selectOption("");
    }

    async assertMissingAccountTypeError() {
        await expect(this.missingAccountTypeError).toBeVisible();
    }

    async assertMissingFundingAccountError() {
        await expect(this.page.locator("text=Please choose a funding account")).toBeVisible();
    }


    async getAccountTypeOptions(): Promise<string[]> {
        return await this.accountTypeDropdown.locator("option").allInnerTexts();
    }

    async getFundingAccountOptions(): Promise<string[]> {
        return await this.fundingAccountDropdown.locator("option").allInnerTexts();
    }
    async getBalanceByAccountId(id: string): Promise<number> {
        const row = this.page.locator(`#accountTable tbody tr:has(a[href*="${id}"])`);
        const balanceCell = row.locator('td').nth(1);
        const text = await balanceCell.innerText();

        return Number(text.replace(/[$,]/g, '').trim());
    }

}