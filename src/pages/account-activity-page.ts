import { Page } from '@playwright/test';

export class AccountActivityPage {
    constructor(private page: Page) { }

    async getDisplayedAccountNumber(): Promise<string> {
        await this.page.waitForSelector('#accountId');

        await this.page.waitForFunction(() => {
            const el = document.querySelector('#accountId');
            return el && el.textContent && el.textContent.trim().length > 0;
        }, null, { timeout: 5000 });

        const number = await this.page.locator('#accountId').innerText();
        console.log("DEBUG accountId innerText:", number);

        return number.trim();
    }

}
