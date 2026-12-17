@ui @Execute
Feature: Home navigation

  Background:
    Given I am logged in as "pgudi" and "pgudi"

  Scenario Outline: Navigate using a home menu link
    Then the "<menuLink>" navigation menu link should be visible and navigable to "<expectedPath>"

    Examples:
      | menuLink        | expectedPath |
      | Home            | /home        |
      | Employees       | /employee    |
      | Customers       | /customer    |
      | Projects        | /project     |
      | Tasks           | /task        |
      | Import Employee | /import      |
