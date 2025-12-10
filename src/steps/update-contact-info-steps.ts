import { Given, When, Then } from "@cucumber/cucumber";
import { CustomWorldType } from "../support/world";
import { UpdateContactInfoPage } from "../pages/update-contact-info-page";
import { UpdateContactInfoAssertions } from "../assertions/update-contact-info-assertions";

Given("I navigate to the Update Contact Info page", async function (this: CustomWorldType) {

    this.contactPage = new UpdateContactInfoPage(this.session!.page);
    await this.contactPage.navigateToUpdateInfoPage();
});

Then("all contact fields should be pre-filled", async function (this: CustomWorldType) {
    this.contactAssertions = new UpdateContactInfoAssertions(this.session!.page);
    await this.contactAssertions.contactFieldsArePrefilled();
});

When("I update the contact information with:", async function (this: CustomWorldType, table) {
    const data = table.rowsHash();
    await this.contactPage.fillForm(data);
});

When("I clear all required fields", async function (this: CustomWorldType) {
    await this.contactPage.clearForm();
});

Then("the following error messages should appear:", async function (this: CustomWorldType, table) {
    const errors = table.rowsHash();
    this.contactAssertions = new UpdateContactInfoAssertions(this.session!.page);
    await this.contactAssertions.errorsMatch(errors);
});

Given("I store the current contact information", async function (this: CustomWorldType) {
    this.contactPage = new UpdateContactInfoPage(this.session!.page);
    this.storedProfile = await this.contactPage.getAllFields();
});

When("I update the {string} field with {string}", async function (this: CustomWorldType, label, value) {
    await this.contactPage.getInput(label).fill(value);
});

Then("only the {string} field should be updated", async function (this: CustomWorldType, field) {
    this.contactPage = new UpdateContactInfoPage(this.session!.page);
    this.contactAssertions = new UpdateContactInfoAssertions(this.session!.page);
    const after = await this.contactPage.getAllFields();
    await this.contactAssertions.onlyFieldUpdated(this.storedProfile, after, field);
});

When("I clear the {string} field", async function (this: CustomWorldType, label) {
    this.contactPage = new UpdateContactInfoPage(this.session!.page);

    await this.contactPage.getInput(label).fill("");
});

Then("the profile should be updated successfully", async function (this: CustomWorldType) {
    await this.session!.page.waitForSelector("text=Your updated address and phone number have been added");
});

When("I submit the update", async function (this: CustomWorldType) {
    this.contactPage = new UpdateContactInfoPage(this.session!.page);
    await this.contactPage.updateButton.click();
});

Then("no error should be shown", async function (this: CustomWorldType) {
    this.contactPage = new UpdateContactInfoPage(this.session!.page);
    this.contactAssertions = new UpdateContactInfoAssertions(this.session!.page);
    await this.contactAssertions.noErrorsVisible();
});
