import { expect } from "@playwright/test";
import { Page } from "@playwright/test";

export class OpenNewAccountAssertions {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async successMessageIsVisible() {
        await expect(
            this.page.locator("text=Account Opened!")
        ).toBeVisible();
    }

    async newAccountIdIsCorrect(expectedId: string) {
        const displayedId = await this.page.locator("#newAccountId").innerText();
        expect(displayedId.trim()).toBe(expectedId);
    }

    async accountTypeDropdownContains(expected: string[]) {
        const options = this.page.locator("#type option");
        const count = await options.count();

        const dropdownValues: string[] = [];
        for (let i = 0; i < count; i++) {
            dropdownValues.push((await options.nth(i).innerText()).trim());
        }

        expect(dropdownValues).toEqual(expected);
    }

    async fundingAccountsContain(accounts: string[]) {
        const options = this.page.locator("#fromAccountId option");
        const count = await options.count();

        const values: string[] = [];
        for (let i = 1; i < count; i++) {
            values.push((await options.nth(i).innerText()).trim());
        }

        for (const acc of accounts) {
            expect(values).toContain(acc);
        }
    }
}