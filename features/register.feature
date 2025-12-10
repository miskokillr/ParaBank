Feature: User Registration
  As a new user
  I want to create an account
  So that I can access ParaBank services

  Background:
    Given I open the Parabank login page
    And I click on the registration link

  @registering
  Scenario: Successful user registration
    When I register a new user with a unique username
    And I submit the registration form
    Then The Logout Link is visible and enabled in the nav menu proving that I am logged in

  Scenario Outline: Registration fails when a required field is missing
    When I fill in the registration form without entering one of the mandtory fields:
      | firstName | <firstName> |
      | lastName  | <lastName>  |
      | address   | <address>   |
      | city      | <city>      |
      | state     | <state>     |
      | zipCode   | <zipCode>   |
      | phone     | <phone>     |
      | ssn       | <ssn>       |
      | username  | <username>  |
      | password  | <password>  |
      | confirm   | <confirm>   |
    And I submit the registration form
    Then the required field error: "<errorMessage>" should be displayed

    Examples:
      | firstName | lastName | address | city | state | zipCode | phone | ssn | username | password | confirm | errorMessage                       |
      |           | John     | Main St | LA   | CA    | 90001   | 12345 | 111 | uiuiuu   | 123456   | 123456  | First name is required.            |
      | Mishko    |          | Main St | LA   | CA    | 90001   | 12345 | 111 | user123  | 123456   | 123456  | Last name is required.             |
      | Mishko    | test     |         | LA   | CA    | 90001   | 12345 | 111 | user123  | 123456   | 123456  | Address is required.               |
      | Mishko    | test     | Main St |      | CA    | 90001   | 12345 | 111 | user123  | 123456   | 123456  | City is required.                  |
      | Mishko    | test     | Main St | LA   |       | 90001   | 12345 | 111 | user123  | 123456   | 123456  | State is required.                 |
      | Mishko    | test     | Main St | LA   | CA    |         | 12345 | 111 | user123  | 123456   | 123456  | Zip Code is required.              |
      | Mishko    | test     | Main St | LA   | CA    | 90001   | 12345 | 111 |          | 123456   | 123456  | Username is required.              |
      | Mishko    | test     | Main St | LA   | CA    | 90001   | 12345 | 111 | user123  |          | 123456  | Password is required.              |
      | Mishko    | test     | Main St | LA   | CA    | 90001   | 12345 | 111 | user123  | 123456   |         | Password confirmation is required. |

  @register
  Scenario: Registration fails when passwords do not match
    When I fill in the registration form with mismatched passwords
    And I submit the registration form
    Then the required field error: "Passwords did not match." should be displayed

  Scenario: Registration fails when username already exists
    And a user already exists with username "Mishko"
    When I try to register using the username "Mishko"
    And I submit the registration form
    Then the required field error: "This username already exists." should be displayed

  @registering
  Scenario: A newly registered user sees a default account with 1000 USD
    And I register a new user with a unique username
    And I submit the registration form
    When I navigate to the Accounts Overview page
    Then a default account should be created with a positive balance
