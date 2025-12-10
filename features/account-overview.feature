@hey
Feature: Accounts Overview
    As a registered Parabank user
    I want to view my accounts in the Accounts Overview page
    So that I can verify my account balances and available funds

    Background:
        Given I open the Parabank login page
        And I login with username "john" and password "demo"
        And I navigate to the Accounts Overview page

    Scenario: Accounts Overview remains consistent after page refresh
        When I refresh the page
        Then all previously displayed accounts should still be visible


    @failed
    Scenario: Total balance is calculated correctly
        Then the total balance should equal the sum of all account balances

    @failed
    Scenario: The accounts overview table displays correct column headers
        Then the table should contain the columns:
            | Account   |
            | Balance   |
            | Available |

    @failed
    Scenario: User can open account details by clicking on an account number
        When  I click on an account number
        Then I should be redirected to the Account Activity page
        And the correct account number should be displayed on the details page
