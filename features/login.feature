Feature: Parabank Login
  As a user of the Parabank website
  I want to authenticate with valid credentials
  So that I can access my account

  Background:
    Given I open the Parabank login page
  @spec
  Scenario: Login with valid credentials
    When I login with username "john" and password "demo"
    Then The AccountOverview table is visible
    And The Logout Link is visible and enabled in the nav menu proving that I am logged in

  Scenario: Login with credentials that are not registered
    When I login with username "uregisteredUser" and password "nonexistant password"
    Then I am denied access and an error message "The username and password could not be verified." is displayed

  Scenario: Login without entering any credentials
    When I login with username "" and password ""
    Then I am denied access and an error message "Please enter a username and password." is displayed

  Scenario: Navigating to registration page
    When I click on the registration link
    Then The registration form is displayed
