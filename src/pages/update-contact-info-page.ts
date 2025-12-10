import { Locator, Page } from "@playwright/test";
import { BasePage } from "./base-page";
export type ContactFieldLabel =
    | "First Name"
    | "Last Name"
    | "Address"
    | "City"
    | "State"
    | "Zip Code"
    | "Phone #";

export class UpdateContactInfoPage extends BasePage {

    constructor(page: Page) {
        super(page);

    }
    requiredFieldSelectors: Record<ContactFieldLabel, string> = {
        "First Name": "#customer\\.firstName",
        "Last Name": "#customer\\.lastName",
        "Address": "#customer\\.address\\.street",
        "City": "#customer\\.address\\.city",
        "State": "#customer\\.address\\.state",
        "Zip Code": "#customer\\.address\\.zipCode",
        "Phone #": "#customer\\.phoneNumber"
    };

    getInput(label: ContactFieldLabel) {
        return this.page.locator(this.requiredFieldSelectors[label]);
    }


    tableRows = this.page.locator("table.form2 tbody tr");
    updateButton = this.page.locator("input.button[value='Update Profile']");
    private updateContactInfoNavLink = this.page.getByRole('link', { name: 'Update Contact Info' });

    async navigateToUpdateInfoPage() {
        await this.updateContactInfoNavLink.click()
    }

    getError(label: string): Locator {
        return this.page.locator(`b:text("${label}")`)
            .locator("xpath=../../td[3]//span[contains(@class,'error')]");
    }
    getAllErrors(): Locator {
        return this.page.locator("table.form2 span.error");
    }
    async getAllFields(): Promise<Record<string, string>> {
        const fields: Record<string, string> = {};
        const rows = this.tableRows;
        const count = await rows.count();

        for (let i = 0; i < count; i++) {
            const row = rows.nth(i);

            // Extract label
            const labelEl = row.locator("td b");
            if (!(await labelEl.count())) continue;

            const label = (await labelEl.innerText())
                .replace(":", "")
                .trim();

            const input = row.locator("td input[type='text']");
            if (!(await input.count())) continue;

            const val = await input.inputValue();
            fields[label] = val;
        }

        return fields;
    }

    async fillForm(data: Record<ContactFieldLabel, string>) {
        for (const key of Object.keys(data) as ContactFieldLabel[]) {
            const input = this.getInput(key);
            await input.waitFor({ state: "visible", timeout: 2000 });
            await input.fill(data[key]);
        }
    }

    async clearForm() {
        for (const [label, selector] of Object.entries(this.requiredFieldSelectors)) {
            const input = this.page.locator(selector);

            await input.waitFor({ state: "visible", timeout: 2000 });
            await input.fill("");
            console.log("Cleared:", label);
        }
    }

}
