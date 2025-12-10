@opneacc
Feature: Open New Account
    As a registered Parabank user
    I want to open new bank accounts
    So that I can manage multiple accounts under my profile

    Background:
        Given I open the Parabank login page
        And I login with username "john" and password "demo"
        And I navigate to the Open new account page

    Scenario: The newly opened account appears in the Accounts Overview page
        When I add a new account for the profile
        And I navigate to the Accounts Overview page
        Then I should see the newly created account listed

    Scenario: Opening a new Checking account succeeds
        When I select "CHECKING" as the account type
        And I choose an existing account as the funding source
        And I submit the new account request
        Then I should see a success confirmation
        And the new Checking account number should be displayed

    Scenario: Opening a new Savings account succeeds
        When I select "SAVINGS" as the account type
        And I choose an existing account as the funding source
        And I submit the new account request
        Then I should see a success confirmation
        And the new Savings account number should be displayed

    Scenario: The Account Activity page opens when clicking the newly created account
        When I add a new account for the profile
        And I navigate to the Accounts Overview page
        And I click on the newly created account
        Then I should be redirected to the Account Activity page
        And the correct account number should be displayed on the details page

    Scenario: The Open New Account page displays correct default dropdown values
        Then the account type dropdown should contain:
            | CHECKING |
            | SAVINGS  |
