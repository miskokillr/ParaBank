import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorldType } from "../support/world";
import { OpenNewAccountPage } from "../pages/open-new-account-page";
import { OpenNewAccountAssertions } from "../assertions/open-new-account-assertions";
import { BasePage } from "../pages/base-page";
import { expect } from "@playwright/test";
import { AccountOverviewPage } from "../pages/account-overview-page";

When(
    "I navigate to the Open new account page",
    async function (this: CustomWorldType) {
        this.openNewAccPage = new OpenNewAccountPage(this.session!.page);
        await this.openNewAccPage.navigateToOpenNewAccountPage();

    }
);

When(
    "I add a new account for the profile",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);

        const newAccountId = await this.openAccountPage.openDefaultNewAccount();

        this.newlyCreatedAccount = newAccountId;
    }
);

Then(
    "I should see the newly created account listed",
    async function (this: CustomWorldType) {
        this.overviewPage = new AccountOverviewPage(this.session!.page);
        await this.overviewPage.navigateToAccountOverviewPage();

        const accounts = await this.overviewPage.getAccountsNumbers();
        expect(accounts).toContain(this.newlyCreatedAccount);
    }
);

When(
    'I select "{word}" as the account type',
    async function (this: CustomWorldType, accountType: string) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        await this.openAccountPage.selectAccountType(accountType);
    }
);

When(
    "I choose an existing account as the funding source",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        await this.openAccountPage.selectFundingAccount();
    }
);

When(
    "I submit the new account request",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        const newlyCreated = await this.openAccountPage.submitNewAccount();

        this.newlyCreatedAccount = newlyCreated;
    }
);

Then(
    "I should see a success confirmation",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        await this.openAccountPage.assertSuccessMessageVisible();
    }
);

Then(
    "the new Checking account number should be displayed",
    async function (this: CustomWorldType) {
        expect(this.newlyCreatedAccount).toMatch(/^\d+$/);
    }
);

Then(
    "the new Savings account number should be displayed",
    async function (this: CustomWorldType) {
        expect(this.newlyCreatedAccount).toMatch(/^\d+$/);
    }
);

When(
    "I click on the newly created account",
    async function (this: CustomWorldType) {
        this.overviewPage = new AccountOverviewPage(this.session!.page);

        this.clickedAccountNumber = this.newlyCreatedAccount!;

        await this.overviewPage.openAccountByNumber(this.newlyCreatedAccount!);
    }
);

Then(
    "I should be redirected to the Account Activity page",
    async function (this: CustomWorldType) {
        expect(this.session!.page.url()).toContain("activity.htm");
    }
);

Given(
    "I store the balance of the funding account",
    async function (this: CustomWorldType) {
        const fundingId = await this.session!.page.locator('#fromAccountId').inputValue();

        this.fundingAccountId = fundingId;

        this.overviewPage = new AccountOverviewPage(this.session!.page);
        this.fundingStartBalance = await this.overviewPage.getBalanceByAccountId(fundingId);
    }
);

Then(
    "the balance of the funding account should decrease",
    async function (this: CustomWorldType) {
        this.overviewPage = new AccountOverviewPage(this.session!.page);

        const after = await this.overviewPage.getBalanceByAccountId(this.fundingAccountId!);
        const expected = this.fundingStartBalance! - 100;

        expect(after).toBeCloseTo(expected, 2);
    }
);

When(
    "I leave the account type empty",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        await this.openAccountPage.clearAccountTypeSelection();
    }
);

Then(
    "an error message should be displayed for missing account type",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        await this.openAccountPage.assertMissingAccountTypeError();
    }
);

Then(
    "an error message should be displayed for missing funding account",
    async function (this: CustomWorldType) {
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);
        await this.openAccountPage.assertMissingFundingAccountError();
    }
);


Then(
    "the account type dropdown should contain:",
    async function (this: CustomWorldType, table) {
        const expected = table.raw().flat();
        this.openAccountPage = new OpenNewAccountPage(this.session!.page);

        const actual = await this.openAccountPage.getAccountTypeOptions();

        expect(actual).toEqual(expected);
    }
);

Then(
    "the funding account dropdown should list existing user accounts",
    async function (this: CustomWorldType) {

        this.overviewPage = new AccountOverviewPage(this.session!.page);
        this.newAccountPage = new OpenNewAccountPage(this.session!.page);

        const actualAccounts = await this.overviewPage.getAccountsNumbers();

        const dropdownAccounts = await this.newAccountPage.getFundingDropdownOptions();

        console.log("ACCOUNTS FROM OVERVIEW: ", actualAccounts);
        console.log("ACCOUNTS FROM DROPDOWN: ", dropdownAccounts);

        for (const acc of actualAccounts) {
            expect(dropdownAccounts).toContain(acc);
        }
    }
);