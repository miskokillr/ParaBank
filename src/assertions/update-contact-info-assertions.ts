import { expect, Page } from "@playwright/test";

export class UpdateContactInfoAssertions {
    constructor(private page: Page) { }
    errorSelectors: Record<string, string> = {
        "First Name": "#firstName-error",
        "Last Name": "#lastName-error",
        "Address": "#street-error",
        "City": "#city-error",
        "State": "#state-error",
        "Zip Code": "#zipCode-error",
    };

    async contactFieldsArePrefilled() {
        const rows = this.page.locator("table.form2 tbody tr");
        const count = await rows.count();

        for (let i = 0; i < count; i++) {
            const row = rows.nth(i);

            const labelEl = row.locator("td b");
            if (!(await labelEl.count())) continue;

            const rawLabel = await labelEl.innerText();
            const label = rawLabel.replace(":", "").trim();

            if (label === "Phone #") {
                console.log(`Skipping optional field: ${label}`);
                continue;
            }

            const input = row.locator("td input[type='text']");
            if (!(await input.count())) continue;

            const value = await input.inputValue();
            console.log(`Checking ${label}: '${value}'`);

            expect(value, `${label} should be pre-filled`).not.toBe("");
        }
    }

    async errorsMatch(expected: Record<string, string>) {
        for (const [label, message] of Object.entries(expected)) {
            const selector = this.errorSelectors[label as string];

            const error = this.page.locator(selector);

            await expect(error, `${label} error should be visible`).toBeVisible();
            await expect(error, `${label} error message should match`).toHaveText(message);
        }
    }

    async onlyFieldUpdated(
        before: Record<string, string>,
        after: Record<string, string>,
        updatedField: string
    ) {
        if (!before) throw new Error("'before' (storedProfile) is undefined!");
        if (!after) throw new Error("'after' (fields after update) is undefined!");
        for (const key of Object.keys(before)) {
            if (key === updatedField) {
                expect(after[key]).not.toBe(before[key]);
            } else {
                expect(after[key]).toBe(before[key]);
            }
        }
    }

    async noErrorsVisible() {
        const errors = this.page.locator("table.form2 span.error");
        const count = await errors.count();

        for (let i = 0; i < count; i++) {
            const isVisible = await errors.nth(i).isVisible();
            expect(isVisible).toBeFalsy();
        }
    }
}
