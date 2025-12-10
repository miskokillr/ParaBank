import { BasePage } from "./base-page";
import { Locator, Page } from "playwright";


export class AccountOverviewPage extends BasePage {

    public totalRow: Locator;
    constructor(page: Page) {
        super(page);
        this.totalRow = this.page.locator('#accountTable tbody tr');
    }

    async getAccounts() {
        const rows = this.page.locator('table tr').nth(1).locator('xpath=../tr');
        const count = await rows.count();

        const accounts = [];

        for (let i = 0; i < count; i++) {
            const row = rows.nth(i);
            const name = await row.locator('td').nth(0).innerText();
            const balance = await row.locator('td').nth(2).innerText(); // adjust index!

            accounts.push({ name, balance });
        }

        return accounts;
    }

    async getAllBalances(): Promise<number[]> {
        console.log('DEBUG URL in getAllBalances:', this.page.url());

        try {
            await this.page.waitForSelector('#accountTable tbody tr', { timeout: 5000 });
        } catch (e) {
            throw new Error(
                ` Timed out waiting for #accountTable rows. ` +
                `Current URL: ${this.page.url()}`
            );
        }

        const rows = this.page.locator('#accountTable tbody tr');
        const count = await rows.count();
        console.log('DEBUG number of <tr> in tbody =', count);

        if (count <= 1) {
            throw new Error(
                ` Expected multiple account rows, but found ${count}. ` +
                `Are you sure you are on Accounts Overview and logged in?`
            );
        }

        const balances: number[] = [];

        for (let i = 0; i < count - 1; i++) {
            const row = rows.nth(i);
            const cell = row.locator('td').nth(1);

            const rawHtml = await cell.innerHTML();
            let balanceText = await cell.innerText();

            console.log(`DEBUG ROW ${i} => innerHTML="${rawHtml}", innerText="${balanceText}"`);

            balanceText = balanceText.replace(/[$,]/g, '').trim();
            const asNumber = Number(balanceText);

            console.log(`DEBUG ROW ${i} => parsed number =`, asNumber);

            balances.push(asNumber);
        }

        console.log('DEBUG balances array:', balances);

        return balances;
    }

    async getDisplayedTotal(): Promise<number> {
        const totalRow = this.page.locator('#accountTable tbody tr').last();
        let totalText = await totalRow.locator('td').nth(1).innerText();

        totalText = totalText.replace(/[$,]/g, '').trim();

        return Number(totalText);
    }

    async getColumnHeaders(): Promise<string[]> {
        const headerCells = this.page.locator('#accountTable thead th');
        const count = await headerCells.count();

        const headers: string[] = [];

        for (let i = 0; i < count; i++) {
            const text = (await headerCells.nth(i).innerText()).trim();
            headers.push(text);
        }

        return headers;
    }

    async clickFirstAccount(): Promise<string> {
        const accountLinks = this.page.locator('#accountTable tbody tr:not(:last-child) td a');

        const accountNumber = (await accountLinks.first().innerText()).trim();

        await accountLinks.first().click();

        return accountNumber;
    }
    async getAccountsNumbers(): Promise<string[]> {
        const rows = this.page.locator('#accountTable tbody tr');
        await rows.first().waitFor({ state: "visible" });

        const count = await rows.count();

        const accounts: string[] = [];

        for (let i = 0; i < count - 1; i++) {
            const account = await rows.nth(i).locator('td a').innerText();
            accounts.push(account.trim());
        }
        return accounts;
    }

    async openAccountByNumber(accountId: string) {
        await this.page.locator(`#accountTable a:text-is("${accountId}")`).click();
    }
    async getFirstAccountBalance(): Promise<number> {
        const value = await this.page.locator('#accountTable tbody tr td:nth-child(2)').first().innerText();

        return Number(value.replace(/[$,]/g, '').trim());
    }

}