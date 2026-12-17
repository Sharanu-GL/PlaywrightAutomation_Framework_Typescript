@ui
Feature: User Authentication

  @smoke
  Scenario Outline: Successful login with valid credentials
    Given I am on the login page
    When I log in using "<username>" and "<password>" credentials
    Then I should be navigated to the dashboard

    Examples:
      | username | password |
      | pgudi    | pgudi    |

  @regression
  Scenario Outline: Unsuccessful login with invalid credentials
    Given I am on the login page
    When I log in using "<username>" and "<password>" credentials
    Then I should see a login error message

    Examples:
      | username  | password |
      | wronguser | Wrongpwd |
