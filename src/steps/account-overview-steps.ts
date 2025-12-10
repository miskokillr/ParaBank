import { expect } from "playwright/test";
import { AccountOverviewAssertions } from "../assertions/accounts-overview-assertions";
import { AccountOverviewPage } from "../pages/account-overview-page";
import { BasePage } from "../pages/base-page";
import { CustomWorldType } from "../support/world";
import { Given, When, Then, defineStep } from '@cucumber/cucumber';
import { AccountActivityPage } from "../pages/account-activity-page";


When('I navigate to the Accounts Overview page', async function (this: CustomWorldType) {
    this.basePage = new BasePage(this.session!.page);
    await this.basePage.navigateToAccountOverviewPage();
});

Then('a default account should be created with a positive balance',
    async function (this: CustomWorldType) {
        this.accountOverviewAssertions = new AccountOverviewAssertions(this.session!.page);
        await this.accountOverviewAssertions.assertDefaultAccountExists();
    });


When('I refresh the page',
    async function (this: CustomWorldType) {
        this.accountsOverviewPage = new AccountOverviewPage(this.session!.page);

        this.beforeReloadAccounts = await this.accountsOverviewPage.getAccounts();

        await this.session!.page.reload();

        this.afterReloadAccounts = await this.accountsOverviewPage.getAccounts();
    });

Then('all previously displayed accounts should still be visible',
    async function (this: CustomWorldType) {
        expect(this.afterReloadAccounts).toEqual(this.beforeReloadAccounts);
    });

Then('the total balance should equal the sum of all account balances',
    async function (this: CustomWorldType) {
        this.accountsPage = new AccountOverviewPage(this.session!.page);

        const balances = await this.accountsPage.getAllBalances();
        const displayedTotal = await this.accountsPage.getDisplayedTotal();

        const calculatedTotal = balances.reduce((sum: number, b: number) => sum + b, 0);

        console.log("Balances: ", balances);
        console.log("Calculated Total: ", calculatedTotal);
        console.log("Displayed Total: ", displayedTotal);

        expect(calculatedTotal).toBeCloseTo(displayedTotal, 2);
    }
);

Then('the table should contain the columns:', async function (this: CustomWorldType, dataTable) {
    const expectedHeaders = dataTable.raw().map((row: string[]) => row[0].trim());

    const accountsPage = new AccountOverviewPage(this.session!.page);
    const actualHeaders = await accountsPage.getColumnHeaders();

    console.log("Expected:", expectedHeaders);
    console.log("Actual:", actualHeaders);

    expectedHeaders.forEach((expected: string) => {
        const match = actualHeaders.some(actual =>
            actual.toLowerCase().includes(expected.toLowerCase())
        );

        expect(match).toBeTruthy();
    });
}
);

When(
    'I click on an account number',
    async function (this: CustomWorldType) {
        this.accountsPage = new AccountOverviewPage(this.session!.page);

        // Save the clicked number for later assertions
        this.clickedAccountNumber = await this.accountsPage.clickFirstAccount();
        console.log("DEBUG clicked account:", this.clickedAccountNumber);
    }
);

Then('the correct account number should be displayed on the details page',
    async function (this: CustomWorldType) {
        this.activityPage = new AccountActivityPage(this.session!.page);
        console.log("DEBUG URL before extraction:", this.session!.page.url());

        const displayed = await this.activityPage.getDisplayedAccountNumber();

        console.log("DEBUG displayed account:", displayed);

        expect(displayed).toBe(this.clickedAccountNumber);
    }
);
