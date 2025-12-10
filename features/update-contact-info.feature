@Update
Feature: Update Contact Information
    As a registered Parabank user
    I want to update my personal contact information
    So that my profile remains correct and up to date

    Background:
        Given I open the Parabank login page
        And I login with username "john" and password "demo"
        And I navigate to the Update Contact Info page

    Scenario: Contact fields are prefilled with existing data
        Then all contact fields should be pre-filled

    Scenario: User can successfully update all contact information fields
        When I update the contact information with:
            | First Name | John      |
            | Last Name  | Smith     |
            | Address    | Test St   |
            | City       | Skopje    |
            | State      | MK        |
            | Zip Code   | 1000      |
            | Phone #    | 070123456 |
        And I submit the update
        Then the profile should be updated successfully

    Scenario: Required field validation messages appear when empty
        When I clear all required fields
        And I submit the update
        Then the following error messages should appear:
            | First Name | First name is required. |
            | Last Name  | Last name is required.  |
            | Address    | Address is required.    |
            | City       | City is required.       |
            | State      | State is required.      |
            | Zip Code   | Zip Code is required.   |

    Scenario: Updating only one field keeps other fields unchanged
        Given I store the current contact information
        When I update the "City" field with "Bitola"
        And I submit the update
        Then only the "City" field should be updated

    Scenario: Phone number is optional
        When I clear the "Phone #" field
        And I submit the update
        Then no error should be shown
        And the profile should be updated successfully
